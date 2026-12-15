from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "write-japanese-research-paper"


class PaperSkillPackageTests(unittest.TestCase):
    def test_frontmatter_and_display(self):
        text = (SKILL / "SKILL.md").read_text(encoding="utf-8")
        _, front, _ = text.split("---", 2)
        self.assertRegex(front, r"(?m)^name: write-japanese-research-paper$")
        self.assertRegex(front, r"(?m)^description: .{1,1024}$")
        self.assertRegex(front, r'(?m)^  version: "[0-9]+\.[0-9]+\.[0-9]+"$')
        ui = (SKILL / "agents" / "openai.yaml").read_text(encoding="utf-8")
        self.assertIn("$write-japanese-research-paper ", ui)

    def test_distribution_files(self):
        self.assertEqual((ROOT / "LICENSE").read_bytes(), (SKILL / "LICENSE").read_bytes())
        notice = (SKILL / "NOTICE").read_text(encoding="utf-8")
        self.assertIn("AGPL-3.0-only", notice)
        self.assertIn("/skills/write-japanese-research-paper", notice)
        self.assertTrue((SKILL / "OUTPUT-PERMISSION.md").is_file())

    def test_reference_routing(self):
        text = (SKILL / "SKILL.md").read_text(encoding="utf-8")
        links = set(re.findall(r"\]\((references/[^)]+)\)", text))
        self.assertEqual(links, {"references/visuals-math-length.md",
                                 "references/audit-and-feedback.md", "references/sources.md"})
        for link in links:
            self.assertTrue((SKILL / link).is_file(), link)
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.assertIn("skills/write-japanese-research-paper/SKILL.md", readme)

    def test_evaluation_cases_are_packaged(self):
        file = ROOT / "evaluations" / "write-japanese-research-paper" / "cases.md"
        text = file.read_text(encoding="utf-8")
        self.assertEqual(len(re.findall(r"(?m)^\| [A-F]：", text)), 6)
        self.assertIn("実在する研究・未公開の原稿・実測データは使わない。", text)