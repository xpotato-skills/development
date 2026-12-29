"""Structural checks for the two existing public skill packages."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASELINE = {
    "japanese-release-notes": {"references/template.md"},
    "write-project-readme": {"references/research.md", "references/writing-guide.md"},
}


def regular(relative):
    path = ROOT / relative
    if path.resolve(strict=True) != path or not path.is_file():
        raise ValueError(f"Expected an ordinary repository file: {relative}")
    return path


class ExistingSkillPackagesTests(unittest.TestCase):
    def test_distribution_metadata_and_entrypoints(self):
        readme = regular("README.md").read_text(encoding="utf-8")
        for name in BASELINE:
            with self.subTest(skill=name):
                prefix = f"skills/{name}"
                entry = regular(f"{prefix}/SKILL.md").read_text(encoding="utf-8")
                before, front, _ = entry.split("---", 2)
                self.assertEqual(before, "")
                self.assertIn(f"name: {name}", front.splitlines())
                self.assertRegex(front, r"(?m)^description: .+$")
                for filename in ("LICENSE", "OUTPUT-PERMISSION.md"):
                    self.assertEqual(regular(f"{prefix}/{filename}").read_bytes(),
                                     regular(filename).read_bytes())
                notice = regular(f"{prefix}/NOTICE").read_text(encoding="utf-8")
                self.assertEqual(notice.splitlines()[0], name)
                self.assertIn("AGPL-3.0-only", notice)
                self.assertIn("OUTPUT-PERMISSION.md", notice)
                ui = regular(f"{prefix}/agents/openai.yaml").read_text(encoding="utf-8")
                self.assertIn(f"${name} ", ui)
                for leaf in ("SKILL.md", "NOTICE", "OUTPUT-PERMISSION.md"):
                    self.assertIn(f"]({prefix}/{leaf})", readme)

    def test_local_reference_routing(self):
        for name, required in BASELINE.items():
            with self.subTest(skill=name):
                prefix = f"skills/{name}"
                entry = regular(f"{prefix}/SKILL.md").read_text(encoding="utf-8")
                refs = set(re.findall(r"\]\((references/[^)]+)\)", entry))
                self.assertLessEqual(required, refs)
                for ref in refs:
                    self.assertTrue(all(part not in ("", ".", "..")
                                        for part in ref.split("/")), ref)
                    regular(f"{prefix}/{ref}")


if __name__ == "__main__":
    unittest.main()
