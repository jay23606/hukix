- `repo_diagram` no longer merges a root file with a same-named
  directory (`foo.py` plus `foo/`): diagram components are keyed by
  path, so both render as separate nodes with their own import edges
  (fixes #643). Adds 1 selftest with a `foo.py` + `foo/` fixture.
