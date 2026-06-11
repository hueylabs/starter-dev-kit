#!/usr/bin/env python3
"""Verify kickoff MVE before app bootstrap (same gate as BUILD)."""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    yaml = None  # type: ignore


def parse_manifest_minimal(text: str) -> dict:
    """Parse kickoff-manifest.yaml without PyYAML (status + p0_features only)."""
    data: dict = {}
    status_m = re.search(r"^status:\s*(\S+)", text, re.MULTILINE)
    if status_m:
        data["status"] = status_m.group(1).strip().strip('"').strip("'")

    p0_features: list[dict] = []
    in_p0 = False
    current: dict = {}
    for line in text.splitlines():
        stripped = line.strip()
        if stripped == "p0_features:":
            in_p0 = True
            continue
        if not in_p0:
            continue
        if stripped.startswith("- "):
            if current:
                p0_features.append(current)
            current = {}
            continue
        if stripped and not line.startswith((" ", "\t")):
            if current:
                p0_features.append(current)
                current = {}
            in_p0 = False
            continue
        m = re.match(r"^\s+(slug|threat_model|threat_model_exists):\s*(.+)$", line)
        if m:
            key = m.group(1)
            val = m.group(2).strip().strip('"').strip("'")
            if key == "threat_model_exists":
                current[key] = val.lower() == "true"
            else:
                current[key] = val
    if current:
        p0_features.append(current)
    if p0_features:
        data["p0_features"] = p0_features
    return data


def load_yaml(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    if yaml is not None:
        data = yaml.safe_load(text)
        return data if isinstance(data, dict) else {}
    return parse_manifest_minimal(text)


def frontmatter_status(path: Path) -> str | None:
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---"):
        return None
    end = text.find("\n---", 3)
    if end == -1:
        return None
    block = text[3:end]
    for line in block.splitlines():
        m = re.match(r"^status:\s*(.+)$", line.strip())
        if m:
            return m.group(1).strip().strip('"').strip("'")
    return None


def check_gate(kit_root: Path, profile: str) -> list[str]:
    if profile == "governance-only":
        return []

    errors: list[str] = []
    brief_path = kit_root / "docs/setup/artifacts/project-brief/project-brief.md"
    manifest_path = kit_root / "docs/setup/artifacts/kickoff-manifest.yaml"
    tm_dir = kit_root / "docs/setup/artifacts/threat-models"

    if not brief_path.is_file():
        errors.append(
            f"missing project brief: {brief_path} (complete kickoff; set status: active)"
        )
    else:
        status = frontmatter_status(brief_path)
        if status != "active":
            errors.append(
                f"brief status is '{status or 'unknown'}'; required 'active' before bootstrap"
            )

    stack_path = kit_root / "docs/setup/artifacts/STACK.md"
    if not stack_path.is_file():
        errors.append(
            f"missing STACK.md: {stack_path} (run stack-definition kickoff skill)"
        )

    if not manifest_path.is_file():
        errors.append(
            f"missing kickoff manifest: {manifest_path} (run guardrail-validator; need build_ready)"
        )
        return errors

    manifest = load_yaml(manifest_path)
    km_status = str(manifest.get("status", "")).strip()
    if km_status != "build_ready":
        errors.append(
            f"kickoff-manifest.yaml status is '{km_status or 'unknown'}'; required 'build_ready'"
        )

    p0_features = manifest.get("p0_features") or []
    if not isinstance(p0_features, list) or not p0_features:
        errors.append("kickoff-manifest.yaml has no p0_features — list each P0 with threat_model path")
    else:
        for item in p0_features:
            if not isinstance(item, dict):
                continue
            slug = item.get("slug") or "(unnamed)"
            tm_rel = (item.get("threat_model") or "").strip()
            tm_exists_flag = item.get("threat_model_exists")
            if tm_rel:
                tm_path = kit_root / tm_rel
            else:
                tm_path = tm_dir / f"{slug}.md"
            if not tm_path.is_file():
                errors.append(
                    f"P0 '{slug}' missing threat model at {tm_path.relative_to(kit_root)}"
                )
            elif tm_exists_flag is False:
                errors.append(
                    f"P0 '{slug}' threat_model_exists is false in kickoff-manifest.yaml"
                )

    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Check kickoff MVE before bootstrap")
    parser.add_argument("--kit-root", required=True, type=Path)
    parser.add_argument("--profile", required=True)
    args = parser.parse_args()

    errors = check_gate(args.kit_root.resolve(), args.profile)
    if not errors:
        print("kickoff gate: PASS (brief active, manifest build_ready, P0 threat models present)")
        return 0

    print("bootstrap blocked — kickoff gate not satisfied:", file=sys.stderr)
    for err in errors:
        print(f"  - {err}", file=sys.stderr)
    print(
        "\nDo not bootstrap until brief is active, manifest is build_ready, "
        "and each P0 has a threat model.",
        file=sys.stderr,
    )
    print(
        "Maintainers: --skip-kickoff-gate for dry-run testing only.",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    sys.exit(main())
