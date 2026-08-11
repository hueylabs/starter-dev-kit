#!/usr/bin/env python3
"""Apply a profile scaffold manifest to an app directory.

Fail-closed: requires PyYAML. Never executes shell strings.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

try:
    import yaml
except ImportError:
    print(
        "error: PyYAML is required for scaffold generation.\n"
        "  Install: python3 -m pip install pyyaml\n"
        "  Or use the supported bootstrap path documented in docs/setup/README.md",
        file=sys.stderr,
    )
    sys.exit(1)

# Package name / optional version: @scope/name, name, name@^1.2.3, name@1.2.3, etc.
PACKAGE_SPEC_RE = re.compile(
    r"^(@[a-z0-9-~][a-z0-9-._~]*/)?[a-z0-9-~][a-z0-9-._~]*"
    r"(@[\w.^~>=<*|,\s-]+)?$",
    re.IGNORECASE,
)
SHELL_META_PREFIXES = ("|", "&", ";", ">", "<", "`", "$", "(", ")", "\n", "\r")

KIT_SCRIPTS = {
    "bootstrap": "bash scripts/bootstrap-app.sh",
    "buildproject": "bash scripts/build-project.sh",
    "setup:github-security": "bash scripts/setup/github-repo-security.sh",
    "verify:github-security": "bash scripts/ci/verify-github-secret-scanning.sh",
}


def load_manifest(path: Path) -> dict[str, Any]:
    text = path.read_text(encoding="utf-8")
    data = yaml.safe_load(text)
    if not isinstance(data, dict):
        raise ValueError(f"manifest root must be a mapping: {path}")
    return data


def _require_string_list(m: dict[str, Any], key: str) -> list[str]:
    raw = m.get(key)
    if raw is None:
        return []
    if not isinstance(raw, list):
        raise ValueError(f"{key} must be a list of strings")
    out: list[str] = []
    for i, item in enumerate(raw):
        if not isinstance(item, str) or not item.strip():
            raise ValueError(f"{key}[{i}] must be a non-empty string")
        out.append(item.strip())
    return out


def validate_package_spec(spec: str, path: str) -> None:
    if not spec or any(spec.startswith(p) for p in SHELL_META_PREFIXES) or " " in spec.strip() and not spec.startswith("@"):
        # allow scoped packages; reject embedded whitespace shell tricks
        if re.search(r"[\s;&|`$]", spec):
            raise ValueError(f"{path}: invalid package spec (shell metacharacters or spaces): {spec!r}")
    if not PACKAGE_SPEC_RE.match(spec):
        raise ValueError(f"{path}: invalid package spec: {spec!r}")


def safe_rel_path(app: Path, rel: str, path_label: str) -> Path:
    if not rel or rel.startswith("/") or ".." in Path(rel).parts:
        raise ValueError(f"{path_label}: path must be a safe relative path without '..': {rel!r}")
    target = (app / rel).resolve()
    app_resolved = app.resolve()
    if not str(target).startswith(str(app_resolved) + os.sep) and target != app_resolved:
        raise ValueError(f"{path_label}: path escapes app root: {rel!r}")
    return target


def validate_manifest(m: dict[str, Any], app: Path) -> None:
    if not isinstance(m.get("profile"), str) or not m["profile"].strip():
        raise ValueError("profile must be a non-empty string")

    for key in ("dependencies", "dev_dependencies", "mkdir", "post_bootstrap", "required_after_copy"):
        items = _require_string_list(m, key)
        m[key] = items

    for i, dep in enumerate(m["dependencies"]):
        validate_package_spec(dep, f"dependencies[{i}]")
    for i, dep in enumerate(m["dev_dependencies"]):
        validate_package_spec(dep, f"dev_dependencies[{i}]")
    for i, d in enumerate(m["mkdir"]):
        safe_rel_path(app, d, f"mkdir[{i}]")

    framework_cli = m.get("framework_cli")
    if framework_cli is None or framework_cli == "" or framework_cli is False:
        m["framework_cli"] = None
    elif isinstance(framework_cli, list):
        if not framework_cli:
            raise ValueError("framework_cli list must not be empty")
        argv: list[str] = []
        for i, part in enumerate(framework_cli):
            if not isinstance(part, str) or part == "":
                raise ValueError(f"framework_cli[{i}] must be a non-empty string")
            argv.append(part)
        m["framework_cli"] = argv
    elif isinstance(framework_cli, str):
        raise ValueError(
            "framework_cli must be a YAML list of argv strings (shell strings are not allowed). "
            "Example:\n  framework_cli:\n    - pnpm\n    - dlx\n    - create-svelte@5.0.0\n    - ."
        )
    else:
        raise ValueError("framework_cli must be a list of strings or omitted")


def merge_package_json(existing_path: Path, incoming_path: Path) -> dict[str, Any]:
    """Merge scaffold package.json onto existing, preserving kit scripts."""
    incoming = json.loads(incoming_path.read_text(encoding="utf-8"))
    if existing_path.is_file():
        try:
            existing = json.loads(existing_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            existing = {}
    else:
        existing = {}

    merged = {**existing, **incoming}
    existing_scripts = existing.get("scripts") if isinstance(existing.get("scripts"), dict) else {}
    incoming_scripts = incoming.get("scripts") if isinstance(incoming.get("scripts"), dict) else {}
    scripts = {**existing_scripts, **incoming_scripts}
    for name, cmd in KIT_SCRIPTS.items():
        scripts.setdefault(name, cmd)
    merged["scripts"] = scripts

    if "packageManager" in existing and "packageManager" not in incoming:
        merged["packageManager"] = existing["packageManager"]
    elif "packageManager" in incoming:
        merged["packageManager"] = incoming["packageManager"]

    if isinstance(existing.get("pnpm"), dict) or isinstance(incoming.get("pnpm"), dict):
        merged["pnpm"] = {
            **(existing.get("pnpm") if isinstance(existing.get("pnpm"), dict) else {}),
            **(incoming.get("pnpm") if isinstance(incoming.get("pnpm"), dict) else {}),
        }

    return merged


def copy_tree(src: Path, dst: Path, dry_run: bool) -> None:
    if not src.exists():
        return
    for root, _dirs, files in os.walk(src):
        rel = Path(root).relative_to(src)
        target_dir = dst / rel
        if not dry_run:
            target_dir.mkdir(parents=True, exist_ok=True)
        for name in files:
            if name in (".DS_Store",):
                continue
            s = Path(root) / name
            t = target_dir / name
            # Merge package.json instead of blind overwrite
            if name == "package.json" and (dst / "package.json").is_file() and rel == Path("."):
                print(f"  merge package.json -> {t}")
                if not dry_run:
                    merged = merge_package_json(dst / "package.json", s)
                    t.write_text(json.dumps(merged, indent=2) + "\n", encoding="utf-8")
                continue
            print(f"  copy {s.relative_to(src.parent.parent)} -> {t}")
            if not dry_run:
                shutil.copy2(s, t)


def resolve_pnpm() -> list[str]:
    if shutil.which("sfw"):
        return ["sfw", "pnpm"]
    pnpm = shutil.which("pnpm")
    if not pnpm:
        raise RuntimeError("pnpm not found on PATH")
    return [pnpm]


def run_argv(argv: list[str], cwd: Path, dry_run: bool) -> None:
    print(f"run: {argv!r}")
    if not dry_run:
        subprocess.run(argv, cwd=cwd, check=True)


def assert_required_after_copy(app: Path, required: list[str]) -> None:
    missing = [p for p in required if not (app / p).exists()]
    if missing:
        raise RuntimeError(
            "scaffold incomplete after copy — missing required files:\n  - "
            + "\n  - ".join(missing)
            + "\nCheck the profile files/ pack (framework_cli alone is not enough)."
        )


def warn_if_stub(m: dict[str, Any], files_dir: Path) -> None:
    maturity = m.get("maturity", "")
    if maturity == "full":
        return
    file_count = 0
    if files_dir.is_dir():
        for _root, _dirs, files in os.walk(files_dir):
            file_count += len([f for f in files if f != ".DS_Store"])
    if maturity == "lean" or file_count < 20:
        print(
            "WARNING: this profile is a lean/stub scaffold — not a full working app.\n"
            "  You still wire auth, DB, and routes yourself after bootstrap.\n"
            "  Day-1 / weekend path: choose profile sveltekit-neon-kinde-do (maturity: full).\n"
            "  Docs: docs/setup/_resources/guides/weekend-path.md · docs/setup/_resources/stack/profiles/README.md · docs/setup/_resources/faq.md",
            file=sys.stderr,
        )


def main() -> int:
    parser = argparse.ArgumentParser(description="Apply profile scaffold manifest")
    parser.add_argument("--kit-root", required=True, type=Path)
    parser.add_argument("--app-root", required=True, type=Path)
    parser.add_argument("--profile", required=True)
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--skip-cli", action="store_true")
    parser.add_argument("--skip-install", action="store_true")
    args = parser.parse_args()

    kit = args.kit_root.resolve()
    app = args.app_root.resolve()
    scaffold_dir = kit / "docs/setup/_resources/stack/scaffolds" / args.profile
    manifest_path = scaffold_dir / "manifest.yaml"

    if not manifest_path.is_file():
        print(f"error: no manifest at {manifest_path}", file=sys.stderr)
        return 1

    try:
        m = load_manifest(manifest_path)
        validate_manifest(m, app)
    except (ValueError, yaml.YAMLError) as err:
        print(f"error: invalid manifest: {err}", file=sys.stderr)
        return 1

    skip_if_src = m.get("skip_if_src_exists", True)
    src_dir = app / "src"

    if skip_if_src and src_dir.is_dir() and not args.force:
        print(
            f"error: {src_dir} exists — use --force to overwrite or bootstrap in empty dir",
            file=sys.stderr,
        )
        return 1

    print(f"profile: {args.profile}")
    print(f"app root: {app}")
    print(f"manifest: {manifest_path}")

    if args.dry_run:
        print("[dry-run]")

    app.mkdir(parents=True, exist_ok=True)

    files_dir = scaffold_dir / "files"
    warn_if_stub(m, files_dir)

    framework_cli = m.get("framework_cli")
    if framework_cli and not args.skip_cli:
        try:
            run_argv(framework_cli, app, args.dry_run)
        except subprocess.CalledProcessError as err:
            print(f"error: framework_cli failed with exit {err.returncode}", file=sys.stderr)
            return 1
    elif framework_cli:
        print(f"skip cli: {framework_cli!r}")

    for d in m.get("mkdir") or []:
        target = safe_rel_path(app, d, "mkdir")
        print(f"mkdir {target}")
        if not args.dry_run:
            target.mkdir(parents=True, exist_ok=True)

    if files_dir.is_dir():
        print(f"copy files/ from {files_dir}")
        copy_tree(files_dir, app, args.dry_run)

    for item in m.get("copy_kit") or []:
        if not isinstance(item, dict):
            continue
        src = kit / str(item.get("from", ""))
        dst_rel = str(item.get("to", ""))
        try:
            dst = safe_rel_path(app, dst_rel, "copy_kit.to") if dst_rel else app
        except ValueError as err:
            print(f"error: {err}", file=sys.stderr)
            return 1
        if src.is_file():
            print(f"copy kit {src} -> {dst}")
            if not args.dry_run:
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, dst)
        elif src.is_dir():
            print(f"copy kit dir {src} -> {dst}")
            if not args.dry_run:
                shutil.copytree(src, dst, dirs_exist_ok=True)

    for scripts_sub in ("ci", "setup"):
        src = kit / "scripts" / scripts_sub
        dst = app / "scripts" / scripts_sub
        if src.is_dir():
            print(f"copy kit scripts/{scripts_sub} -> {dst}")
            if not args.dry_run:
                shutil.copytree(src, dst, dirs_exist_ok=True)

    env_example = kit / ".env.example"
    env_dst = app / ".env.example"
    if env_example.is_file() and not env_dst.exists():
        print("copy .env.example")
        if not args.dry_run:
            shutil.copy2(env_example, env_dst)

    if not args.dry_run:
        try:
            assert_required_after_copy(app, m.get("required_after_copy") or [])
        except RuntimeError as err:
            print(f"error: {err}", file=sys.stderr)
            return 1

    deps = m.get("dependencies") or []
    dev_deps = m.get("dev_dependencies") or []
    if (deps or dev_deps) and not args.skip_install:
        if not (app / "package.json").is_file():
            print(
                "error: no package.json after scaffold copy — cannot install dependencies",
                file=sys.stderr,
            )
            return 1
        try:
            pnpm = resolve_pnpm()
        except RuntimeError as err:
            print(f"error: {err}", file=sys.stderr)
            return 1
        if deps:
            run_argv([*pnpm, "add", *deps], app, args.dry_run)
        if dev_deps:
            run_argv([*pnpm, "add", "-D", *dev_deps], app, args.dry_run)

    print("\npost_bootstrap:")
    for step in m.get("post_bootstrap") or []:
        print(f"  - {step}")

    snippets = m.get("snippets", "")
    if snippets:
        print(f"\nsnippets: {snippets}")

    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except subprocess.CalledProcessError as err:
        print(f"error: command failed with exit {err.returncode}", file=sys.stderr)
        sys.exit(err.returncode)
