#!/usr/bin/env python3
"""Verify the two version strings agree, optionally with a tag.

The release version lives in two places — ``version`` in
``pyproject.toml`` and ``VERSION`` in ``hukix.py`` — and a release
tag must match both. The release workflow runs this before building
anything, so a tag pushed against an unbumped tree fails fast
instead of publishing mismatched artefacts (issue #666).

Usage:
    python3 scripts/check_version_sync.py [--tag vX.Y.Z]
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as fh:
        return fh.read()


def versions():
    """(pyproject version, hukix.py VERSION), either may be None."""
    match = re.search(r'^version\s*=\s*"([^"]+)"',
                      _read("pyproject.toml"), re.MULTILINE)
    pyproject = match.group(1) if match else None
    match = re.search(r'^VERSION\s*=\s*"([^"]+)"',
                      _read("hukix.py"), re.MULTILINE)
    module = match.group(1) if match else None
    return pyproject, module


def main(argv):
    tag = None
    if "--tag" in argv:
        index = argv.index("--tag")
        if index + 1 >= len(argv):
            print("--tag needs a value like v0.10.7")
            return 2
        tag = argv[index + 1].strip()
        if tag.startswith("v"):
            tag = tag[1:]
    pyproject, module = versions()
    problems = []
    if not pyproject:
        problems.append("no version found in pyproject.toml")
    if not module:
        problems.append("no VERSION found in hukix.py")
    if pyproject and module and pyproject != module:
        problems.append(
            "version mismatch: pyproject.toml says %s, hukix.py "
            "VERSION says %s" % (pyproject, module))
    if tag and pyproject and tag != pyproject:
        problems.append(
            "tag v%s does not match version %s — bump pyproject.toml "
            "and hukix.py VERSION first" % (tag, pyproject))
    if problems:
        for problem in problems:
            print(problem)
        return 1
    print("version sync OK: %s%s"
          % (pyproject, " (tag v%s)" % tag if tag else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
