- New read-only `code_diet` tool (fixes #372): finds dead-code
  candidates in Python files (unused imports, top-level
  definitions/variables with zero references, unreachable statements)
  and reports each one with file:line and the reference count that
  proves it, across every scanned file. String literals, attribute
  uses and cross-file imports count as references, and decorated
  definitions, `main`, `test_*` functions, TestCase subclasses and
  `__init__.py` re-export imports are never flagged, so dynamic
  dispatch suppresses a candidate instead of producing a false hit.
  The tool deletes nothing: the safe-removal proof is deleting one
  candidate at a time (checkpointed for `/undo`), running the project
  tests, and re-running `code_diet` to confirm the candidate is gone.
  Run against this repo, the scan flagged four genuinely unused
  variables (`_WIKI_TEXT_SUFFIXES`, `OLLAMA_CONTEXT_BUDGET`,
  `_COMPLETION_SHELLS`, `RUN_STATUSES`); all four are removed here,
  along with the unused `_default_root` test helper, and a re-scan
  comes back clean. 8 new selftests.
