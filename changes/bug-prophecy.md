- New read-only `bug_prophecy` tool (fixes #374): names the likely
  next bug with file and line from a deterministic scan of visible
  risk signals (bare or swallowing `except`, mutable default
  arguments, `eval`/`exec`, `TODO`/`FIXME`/`HACK` markers,
  `type: ignore`, empty `catch`, a file that no longer parses, an
  overlong Python function), ranked strongest first as `file:line`
  with the reason and a score. With no signals it reports that
  plainly instead of inventing a prediction, and nothing is written
  or run. 7 new selftests.
