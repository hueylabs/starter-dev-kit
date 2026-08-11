#!/usr/bin/env python3
"""Unit tests for apply-manifest.py (fail-closed YAML, argv, validation)."""
from __future__ import annotations

import importlib.util
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODULE_PATH = ROOT / "apply-manifest.py"


def load_module():
    spec = importlib.util.spec_from_file_location("apply_manifest", MODULE_PATH)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class ApplyManifestTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.mod = load_module()

    def test_load_real_do_manifest(self) -> None:
        kit = ROOT.parents[1]
        path = kit / "docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/manifest.yaml"
        m = self.mod.load_manifest(path)
        self.mod.validate_manifest(m, Path("/tmp/app-test"))
        self.assertEqual(m["profile"], "sveltekit-neon-kinde-do")
        self.assertIn("zod@^3.24.0", m["dependencies"])
        self.assertIsNone(m["framework_cli"])
        self.assertTrue(len(m["required_after_copy"]) >= 3)

    def test_malformed_dependencies_type(self) -> None:
        with self.assertRaises(ValueError):
            self.mod.validate_manifest(
                {"profile": "x", "dependencies": "zod"},
                Path("/tmp/app"),
            )

    def test_path_traversal_rejected(self) -> None:
        with self.assertRaises(ValueError):
            self.mod.safe_rel_path(Path("/tmp/app"), "../etc/passwd", "mkdir[0]")

    def test_framework_cli_string_rejected(self) -> None:
        with self.assertRaises(ValueError) as ctx:
            self.mod.validate_manifest(
                {"profile": "x", "framework_cli": "pnpm create svelte"},
                Path("/tmp/app"),
            )
        self.assertIn("list of argv", str(ctx.exception))

    def test_framework_cli_argv_ok(self) -> None:
        m = {
            "profile": "x",
            "framework_cli": ["pnpm", "dlx", "sv@0.8.0", "create", ".", "--template", "minimal"],
        }
        self.mod.validate_manifest(m, Path("/tmp/app"))
        self.assertEqual(m["framework_cli"][0], "pnpm")

    def test_package_spec_shell_meta_rejected(self) -> None:
        with self.assertRaises(ValueError):
            self.mod.validate_package_spec("zod; rm -rf /", "dependencies[0]")

    def test_merge_package_json_preserves_kit_scripts(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            existing = t / "existing.json"
            incoming = t / "incoming.json"
            existing.write_text(
                json.dumps(
                    {
                        "scripts": {
                            "bootstrap": "bash scripts/bootstrap-app.sh",
                            "setup:github-security": "bash scripts/setup/github-repo-security.sh",
                        }
                    }
                ),
                encoding="utf-8",
            )
            incoming.write_text(
                json.dumps({"scripts": {"dev": "vite dev", "build": "vite build"}, "name": "app"}),
                encoding="utf-8",
            )
            merged = self.mod.merge_package_json(existing, incoming)
            self.assertEqual(merged["scripts"]["dev"], "vite dev")
            self.assertEqual(merged["scripts"]["bootstrap"], "bash scripts/bootstrap-app.sh")
            self.assertIn("setup:github-security", merged["scripts"])

    def test_whitespace_argv_stays_one_arg(self) -> None:
        """Regression: shell=False keeps a single argument with spaces intact."""
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            script = t / "echo_args.py"
            script.write_text(
                "import sys, json; print(json.dumps(sys.argv[1:]))\n",
                encoding="utf-8",
            )
            out = subprocess.check_output(
                [sys.executable, str(script), "hello world"],
                text=True,
            )
            self.assertEqual(json.loads(out), ["hello world"])


if __name__ == "__main__":
    unittest.main()
