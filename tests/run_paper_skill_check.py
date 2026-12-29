"""Run exactly the registered paper checks; a missing or skipped check must fail."""
import importlib.util
import sys
import unittest
from pathlib import Path


def main(names):
    target = Path(__file__).with_name("test_paper_skill_package.py")
    spec = importlib.util.spec_from_file_location("paper_checks", target)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    loader = unittest.TestLoader()
    expected = {"PaperSkillPackageTests." + name
                for name in loader.getTestCaseNames(module.PaperSkillPackageTests)}
    if len(names) != 5 or len(set(names)) != 5 or set(names) != expected:
        sys.exit("Expected the five distinct named PaperSkillPackageTests")
    suite = loader.loadTestsFromNames(names, module)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    return 0 if (result.testsRun == 5 and result.wasSuccessful()
                 and not result.skipped and not result.expectedFailures) else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
