#!/usr/bin/env python3
"""Verify kickoff artifacts before scaffold or feature BUILD.

Modes:
  scaffold — enough to generate an app skeleton (STACK + brief draft|active)
  build    — full MVE before implementing protected features (default)
"""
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


def check_scaffold_gate(kit_root: Path, profile: str) -> list[str]:
    """Minimal gate: STACK + brief (draft or active). Enough to generate skeleton."""
    if profile == "governance-only":
        return []

    errors: list[str] = []
    brief_path = kit_root / "docs/setup/_artifacts/project-brief/project-brief.md"
    stack_path = kit_root / "docs/setup/_artifacts/STACK.md"

    if not stack_path.is_file():
        errors.append(
            f"missing STACK.md: {stack_path} (run stack-definition kickoff skill)"
        )

    if not brief_path.is_file():
        errors.append(
            f"missing project brief: {brief_path} "
            "(start kickoff; status may be draft or active for scaffold)"
        )
    else:
        status = frontmatter_status(brief_path)
        if status not in ("draft", "active"):
            errors.append(
                f"brief status is '{status or 'unknown'}'; "
                "required 'draft' or 'active' before scaffold"
            )

    return errors


def check_build_gate(kit_root: Path, profile: str) -> list[str]:
    """Full MVE before feature BUILD: active brief, build_ready, threat models, rate-limits."""
    if profile == "governance-only":
        return []

    errors: list[str] = []
    brief_path = kit_root / "docs/setup/_artifacts/project-brief/project-brief.md"
    manifest_path = kit_root / "docs/setup/_artifacts/kickoff-manifest.yaml"
    tm_dir = kit_root / "docs/setup/_artifacts/threat-models"

    if not brief_path.is_file():
        errors.append(
            f"missing project brief: {brief_path} (complete kickoff; set status: active)"
        )
    else:
        status = frontmatter_status(brief_path)
        if status != "active":
            errors.append(
                f"brief status is '{status or 'unknown'}'; required 'active' before BUILD"
            )

    stack_path = kit_root / "docs/setup/_artifacts/STACK.md"
    if not stack_path.is_file():
        errors.append(
            f"missing STACK.md: {stack_path} (run stack-definition kickoff skill)"
        )

    rate_limits_path = kit_root / "docs/setup/_artifacts/rate-limits.yaml"
    if not rate_limits_path.is_file():
        errors.append(
            f"missing rate-limits.yaml: {rate_limits_path} "
            "(copy docs/setup/_resources/stack/rate-limits.yaml.example and fill in tiers per feature). "
            "Gate checks file presence + headers only — not coverage quality."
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
        errors.append(
            "kickoff-manifest.yaml has no p0_features — list each P0 with threat_model path"
        )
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
            else:
                tm_text = tm_path.read_text(encoding="utf-8")
                lower = tm_text.lower()
                # Presence of STRIDE column headers only — not a quality audit of residual risk.
                has_stride = all(
                    keyword in lower for keyword in ("category", "mitigation", "residual")
                )
                if not has_stride:
                    stub_note = (
                        " — looks like a stub/TODO-only file"
                        if len(tm_text.strip()) < 100
                        else ""
                    )
                    errors.append(
                        f"P0 '{slug}' threat model at {tm_path.relative_to(kit_root)} "
                        f"missing STRIDE table headers (Category, Mitigation, Residual risk)"
                        f"{stub_note}"
                    )

    return errors


def check_gate(kit_root: Path, profile: str, mode: str) -> list[str]:
    if mode == "scaffold":
        return check_scaffold_gate(kit_root, profile)
    return check_build_gate(kit_root, profile)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Check kickoff artifacts (scaffold vs full BUILD MVE)"
    )
    parser.add_argument("--kit-root", required=True, type=Path)
    parser.add_argument("--profile", required=True)
    parser.add_argument(
        "--mode",
        choices=("scaffold", "build"),
        default="build",
        help="scaffold = Step 5 skeleton; build = full MVE before protected features (default)",
    )
    args = parser.parse_args()

    errors = check_gate(args.kit_root.resolve(), args.profile, args.mode)
    if not errors:
        if args.mode == "scaffold":
            print(
                "kickoff gate: PASS scaffold mode "
                "(STACK present, brief draft|active) — "
                "complete threat models + rate-limits + build_ready before first protected feature"
            )
        else:
            print(
                "kickoff gate: PASS build mode "
                "(brief active, manifest build_ready, rate-limits file, P0 threat model headers present)"
            )
        return 0

    label = "scaffold" if args.mode == "scaffold" else "BUILD"
    print(f"{label} blocked — kickoff gate not satisfied:", file=sys.stderr)
    for err in errors:
        print(f"  - {err}", file=sys.stderr)
    if args.mode == "scaffold":
        print(
            "\nNeed STACK.md and a project brief with status draft or active "
            "before generating the app skeleton.",
            file=sys.stderr,
        )
    else:
        print(
            "\nDo not BUILD protected features until brief is active, "
            "manifest is build_ready, rate-limits.yaml exists, "
            "and each P0 has a threat model with STRIDE headers.",
            file=sys.stderr,
        )
    print(
        "Maintainers: --skip-kickoff-gate for dry-run testing only.",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    sys.exit(main())
