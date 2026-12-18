import shutil
import subprocess
from pathlib import Path
import tempfile
import unittest

from scripts.skill_receipt import feedback, record


@unittest.skipUnless(shutil.which("git"), "Git is required for version receipt tests")
class SkillReceiptTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.repo = Path(self.temp.name)
        self.used = self.repo / "skills" / "example"
        self.used.mkdir(parents=True)
        self.doc = self.used / "SKILL.md"
        (self.used / "references").mkdir()
        self.reference = self.used / "references" / "one.md"
        self.reference.write_bytes(b"reference\n")
        self.doc.write_bytes(b"first\n")
        self.git("init")
        self.git("add", ".")
        self.commit("first")

    def git(self, *args):
        return subprocess.run(
            ["git", "-C", str(self.repo), *args],
            stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True,
        ).stdout.decode().strip()

    def commit(self, message):
        self.git("-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid",
                 "commit", "-m", message)

    def test_record_pins_commit_and_tree_but_contains_no_local_path(self):
        receipt = record(self.repo, "example", "HEAD", self.used)
        self.assertEqual(receipt["commit"], self.git("rev-parse", "HEAD"))
        self.assertEqual(receipt["tree"], self.git("rev-parse", "HEAD:skills/example"))
        self.assertNotIn(str(self.repo), repr(receipt))
        self.doc.write_bytes(b"second\n")
        self.git("add", ".")
        self.commit("second")
        self.assertNotEqual(receipt["commit"], self.git("rev-parse", "HEAD"))

    def test_crlf_text_is_same_snapshot_but_edits_are_not(self):
        self.doc.write_bytes(b"first\r\n")
        self.assertEqual(record(self.repo, "example", "HEAD", self.used)["skill"], "example")
        self.reference.write_bytes(b"changed\n")
        with self.assertRaisesRegex(ValueError, "differs"):
            record(self.repo, "example", "HEAD", self.used)

    def test_untracked_resource_not_marked_as_original(self):
        (self.used / "extra.md").write_bytes(b"other\n")
        with self.assertRaisesRegex(ValueError, "Untracked"):
            record(self.repo, "example", "HEAD", self.used)

    def test_feedback_preserves_pinned_version_and_formats_separate_expected(self):
        receipt = record(self.repo, "example", "HEAD", self.used)
        draft = feedback(receipt, "直したい", dict(observed="手順が曖昧", expected="完了条件を明記"))
        self.assertIn(receipt["commit"], draft)
        self.assertIn(receipt["use_id"], draft)
        self.assertIn("> 完了条件を明記", draft)
        with self.assertRaises(ValueError):
            feedback(dict(receipt, commit="main"), "直したい", dict(observed="x", expected="y"))
        with self.assertRaises(ValueError):
            feedback(receipt, "直したい", dict(observed="x", expected=""))
