from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "write-paper-jp"


class PaperSkillPackageTests(unittest.TestCase):
    def test_frontmatter_and_display(self):
        text = (SKILL / "SKILL.md").read_text(encoding="utf-8")
        _, front, _ = text.split("---", 2)
        self.assertRegex(front, r"(?m)^name: write-paper-jp$")
        self.assertRegex(front, r"(?m)^description: .{1,1024}$")
        self.assertRegex(front, r'(?m)^  version: "[0-9]+\.[0-9]+\.[0-9]+"$')
        ui = (SKILL / "agents" / "openai.yaml").read_text(encoding="utf-8")
        self.assertIn("$write-paper-jp ", ui)

    def test_distribution_files(self):
        self.assertEqual((ROOT / "LICENSE").read_bytes(), (SKILL / "LICENSE").read_bytes())
        notice = (SKILL / "NOTICE").read_text(encoding="utf-8")
        self.assertIn("AGPL-3.0-only", notice)
        self.assertIn("/skills/write-paper-jp", notice)
        self.assertTrue((SKILL / "OUTPUT-PERMISSION.md").is_file())

    def test_reference_routing(self):
        text = (SKILL / "SKILL.md").read_text(encoding="utf-8")
        links = set(re.findall(r"\]\((references/[^)]+)\)", text))
        self.assertEqual(links, {"references/visuals-math-length.md",
                                 "references/audit-and-feedback.md", "references/sources.md", "references/reader-and-concision.md"})
        for link in links:
            self.assertTrue((SKILL / link).is_file(), link)
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.assertIn("skills/write-paper-jp/SKILL.md", readme)

    def test_evaluation_cases_are_packaged(self):
        file = ROOT / "evaluations" / "write-paper-jp" / "cases.md"
        text = file.read_text(encoding="utf-8")
        self.assertEqual(len(re.findall(r"(?m)^\| [A-I]：", text)), 9)
        self.assertIn("実在する研究・未公開の原稿・実測データは使わない。", text)
    def test_reader_prerequisites_are_explicit(self):
        entry = (SKILL / "SKILL.md").read_text(encoding="utf-8")
        guide = (SKILL / "references" / "reader-and-concision.md").read_text(encoding="utf-8")
        for required in ("学部4年生以上", "分野の標準知識", "この研究固有の定義"):
            self.assertIn(required, entry)
        for required in ("教科書", "付録", "簡潔さの検査"):
            self.assertIn(required, guide)
