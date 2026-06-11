#!/usr/bin/env python3
"""Apply a profile scaffold manifest to an app directory."""
from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    yaml = None  # type: ignore


def load_manifest(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    if yaml is not None:
        data = yaml.safe_load(text)
        return data if isinstance(data, dict) else {}
    # Minimal fallback parser for simple manifests
    data: dict = {}
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        if line.endswith(":") and ": " not in line:
            continue
        if ": " in line:
            key, val = line.split(": ", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if val == "":
                continue
            if key in ("dependencies", "dev_dependencies", "mkdir", "post_bootstrap"):
                data.setdefault(key, [])
            else:
                data[key] = val
    return data


def copy_tree(src: Path, dst: Path, dry_run: bool) -> None:
    if not src.exists():
        return
    for root, dirs, files in os.walk(src):
        rel = Path(root).relative_to(src)
        target_dir = dst / rel
        if not dry_run:
            target_dir.mkdir(parents=True, exist_ok=True)
        for name in files:
            if name in (".DS_Store",):
                continue
            s = Path(root) / name
            t = target_dir / name
            print(f"  copy {s.relative_to(src.parent.parent)} -> {t}")
            if not dry_run:
                shutil.copy2(s, t)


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
    scaffold_dir = kit / "docs/setup/stack/scaffolds" / args.profile
    manifest_path = scaffold_dir / "manifest.yaml"

    if not manifest_path.is_file():
        print(f"error: no manifest at {manifest_path}", file=sys.stderr)
        return 1

    m = load_manifest(manifest_path)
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

    framework_cli = (m.get("framework_cli") or "").strip()
    if framework_cli and not args.skip_cli:
        print(f"run: {framework_cli}")
        if not args.dry_run:
            subprocess.run(framework_cli, shell=True, cwd=app, check=True)
    elif framework_cli:
        print(f"skip cli: {framework_cli}")

    for d in m.get("mkdir") or []:
        target = app / d
        print(f"mkdir {target}")
        if not args.dry_run:
            target.mkdir(parents=True, exist_ok=True)

    files_dir = scaffold_dir / "files"
    if files_dir.is_dir():
        print(f"copy files/ from {files_dir}")
        copy_tree(files_dir, app, args.dry_run)

    for item in m.get("copy_kit") or []:
        if isinstance(item, dict):
            src = kit / item.get("from", "")
            dst = app / item.get("to", "")
        else:
            continue
        if src.is_file():
            print(f"copy kit {src} -> {dst}")
            if not args.dry_run:
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, dst)
        elif src.is_dir():
            print(f"copy kit dir {src} -> {dst}")
            if not args.dry_run:
                shutil.copytree(src, dst, dirs_exist_ok=True)

    # Default kit copies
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
        print(f"copy .env.example")
        if not args.dry_run:
            shutil.copy2(env_example, env_dst)

    deps = m.get("dependencies") or []
    dev_deps = m.get("dev_dependencies") or []
    if (deps or dev_deps) and not args.skip_install:
        if not (app / "package.json").is_file():
            print("warn: no package.json — skip pnpm add (run framework_cli first)", file=sys.stderr)
        else:
            pnpm = shutil.which("sfw") and "sfw pnpm" or "pnpm"
            if deps:
                cmd = f"{pnpm} add {' '.join(deps)}"
                print(f"run: {cmd}")
                if not args.dry_run:
                    subprocess.run(cmd, shell=True, cwd=app, check=True)
            if dev_deps:
                cmd = f"{pnpm} add -D {' '.join(dev_deps)}"
                print(f"run: {cmd}")
                if not args.dry_run:
                    subprocess.run(cmd, shell=True, cwd=app, check=True)

    print("\npost_bootstrap:")
    for step in m.get("post_bootstrap") or []:
        print(f"  - {step}")

    snippets = m.get("snippets", "")
    if snippets:
        print(f"\nsnippets: {snippets}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
