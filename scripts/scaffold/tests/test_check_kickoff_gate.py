#!/usr/bin/env python3
"""Tests for check-kickoff-gate.py scaffold vs build modes."""
from __future__ import annotations

import importlib.util
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODULE_PATH = ROOT / "check-kickoff-gate.py"


def load_module():
    spec = importlib.util.spec_from_file_location("check_kickoff_gate", MODULE_PATH)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class KickoffGateTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.mod = load_module()

    def _kit(self, brief_status: str = "draft", with_stack: bool = True) -> Path:
        root = Path(tempfile.mkdtemp())
        (root / "docs/setup/_artifacts/project-brief").mkdir(parents=True)
        (root / "docs/setup/_artifacts/project-brief/project-brief.md").write_text(
            f"---\nstatus: {brief_status}\n---\n\n# Brief\n",
            encoding="utf-8",
        )
        if with_stack:
            (root / "docs/setup/_artifacts/STACK.md").write_text(
                "profile: sveltekit-neon-kinde-do\n",
                encoding="utf-8",
            )
        return root

    def test_scaffold_passes_with_draft_brief_and_stack(self) -> None:
        kit = self._kit("draft")
        errors = self.mod.check_gate(kit, "sveltekit-neon-kinde-do", "scaffold")
        self.assertEqual(errors, [])

    def test_scaffold_fails_without_rate_limits_not_required(self) -> None:
        """scaffold must not require rate-limits.yaml."""
        kit = self._kit("active")
        errors = self.mod.check_gate(kit, "sveltekit-neon-kinde-do", "scaffold")
        self.assertEqual(errors, [])
        self.assertFalse((kit / "docs/setup/_artifacts/rate-limits.yaml").exists())

    def test_build_requires_rate_limits_and_build_ready(self) -> None:
        kit = self._kit("active")
        errors = self.mod.check_gate(kit, "sveltekit-neon-kinde-do", "build")
        self.assertTrue(any("rate-limits.yaml" in e for e in errors))
        self.assertTrue(any("manifest" in e.lower() or "build_ready" in e for e in errors))

    def test_scaffold_rejects_archived_brief(self) -> None:
        kit = self._kit("archived")
        errors = self.mod.check_gate(kit, "sveltekit-neon-kinde-do", "scaffold")
        self.assertTrue(any("archived" in e for e in errors))

    def test_governance_only_skips(self) -> None:
        kit = self._kit("draft", with_stack=False)
        self.assertEqual(
            self.mod.check_gate(kit, "governance-only", "scaffold"),
            [],
        )
        self.assertEqual(
            self.mod.check_gate(kit, "governance-only", "build"),
            [],
        )


if __name__ == "__main__":
    unittest.main()
