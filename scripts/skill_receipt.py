"""Record the skill version used for an output; draft feedback locally."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import sys
import uuid

ROOT = Path(__file__).resolve().parent.parent
REPOSITORY = "https://github.com/xpotato-skills/development"
SKILL = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
OBJECT = re.compile(r"[0-9a-f]{40}|[0-9a-f]{64}")
KINDS = ("役立った", "直したい", "指示が衝突した", "版が違う", "その他")


def git(root, *args):
    return subprocess.run(
        ["git", "-C", str(root), *args], check=True,
        stdout=subprocess.PIPE, stderr=subprocess.PIPE,
    ).stdout


def comparable(data):
    # Treat a text-only CRLF checkout as the same source; keep binary bytes exact.
    try:
        data.decode("utf-8")
    except UnicodeDecodeError:
        return data
    return data if b"\0" in data else data.replace(b"\r\n", b"\n")


def record(root, skill, ref, used_dir):
    if not SKILL.fullmatch(skill) or len(skill) > 64:
        raise ValueError("Invalid skill name")
    # Do not record a ref as the version: a branch or tag can move.
    revision = git(root, "rev-parse", "--verify", "--end-of-options", ref + "^{commit}").decode().strip()
    if not OBJECT.fullmatch(revision):
        raise ValueError("Invalid Git commit identity")
    prefix = "skills/" + skill
    tree = git(root, "rev-parse", "--verify", revision + ":" + prefix).decode().strip()
    if not OBJECT.fullmatch(tree):
        raise ValueError("Invalid skill tree")
    used_dir = used_dir.resolve(strict=True)
    if not used_dir.is_dir():
        raise ValueError("Used snapshot must be a directory")
    expected = set()
    for row in git(root, "ls-tree", "-rz", tree).split(b"\0"):
        if not row:
            continue
        meta, name = row.split(b"\t", 1)
        mode, kind, blob = meta.decode("ascii").split()
        relative = name.decode("utf-8")
        if kind != "blob" or mode not in ("100644", "100755") or not OBJECT.fullmatch(blob):
            raise ValueError("Unsupported non-file entry in skill snapshot: " + relative)
        expected.add(relative)
        path = used_dir / relative
        if not path.resolve().is_relative_to(used_dir) or not path.is_file() or path.is_symlink():
            raise ValueError("Source snapshot is missing or has an indirect path: " + relative)
        if comparable(path.read_bytes()) != comparable(git(root, "cat-file", "blob", blob)):
            raise ValueError("Source snapshot differs from the requested version: " + relative)
    if "SKILL.md" not in expected:
        raise ValueError("SKILL.md is missing")
    actual = {p.relative_to(used_dir).as_posix() for p in used_dir.rglob("*")
              if p.is_file() or p.is_symlink()}
    if actual != expected:
        raise ValueError("Untracked or missing files in source snapshot")
    return dict(schema=1, use_id=str(uuid.uuid4()), skill=skill, commit=revision, tree=tree)


def feedback(receipt, kind, detail):
    if not isinstance(receipt, dict) or receipt.get("schema") != 1:
        raise ValueError("Unsupported receipt")
    skill, commit, tree, use_id = (receipt[k] for k in ("skill", "commit", "tree", "use_id"))
    if (not isinstance(skill, str) or not SKILL.fullmatch(skill) or len(skill) > 64
            or not isinstance(commit, str) or not OBJECT.fullmatch(commit)
            or not isinstance(tree, str) or not OBJECT.fullmatch(tree)
            or not isinstance(use_id, str) or str(uuid.UUID(use_id)) != use_id):
        raise ValueError("Invalid receipt identity")
    if kind not in KINDS or not isinstance(detail, dict):
        raise ValueError("Invalid feedback")
    parts = [f"- 種別: {kind}", f"- スキル: [{skill}]({REPOSITORY}/tree/{commit}/skills/{skill})",
             f"- Gitコミット: {commit}", f"- スキルのツリー: {tree}", f"- 利用記録: {use_id}"]
    for key, label in (("observed", "実際に起きたこと"), ("expected", "こうなってほしかったこと")):
        value = detail.get(key)
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f"Feedback requires {key}")
        parts.extend(["", f"### {label}", *(f"> {line}" for line in value.strip().splitlines())])
    return "\n".join(parts)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    capture = commands.add_parser("record")
    capture.add_argument("skill")
    capture.add_argument("--ref", default="HEAD")
    capture.add_argument("--used-dir", required=True, type=Path)
    draft = commands.add_parser("feedback")
    draft.add_argument("receipt", type=Path)
    draft.add_argument("--kind", choices=KINDS, required=True)
    draft.add_argument("details", type=Path, help="Private UTF-8 JSON: observed and expected")
    args = parser.parse_args()
    try:
        if args.command == "record":
            result = record(ROOT, args.skill, args.ref, args.used_dir)
            print(json.dumps(result, ensure_ascii=False, indent=2))
        else:
            print(feedback(json.loads(args.receipt.read_text(encoding="utf-8-sig")), args.kind,
                           json.loads(args.details.read_text(encoding="utf-8-sig"))))
    except (OSError, ValueError, TypeError, KeyError, subprocess.CalledProcessError) as exc:
        parser.exit(2, f"{exc}\n")


if __name__ == "__main__":
    main()
