- Multi-repo workspace support (fixes #387). Declare sibling
  repositories with the repeatable `--workspace-root PATH` flag or
  `"workspace_roots": [...]` in `.hukix.json` (relative paths are
  taken relative to the project root), and the file tools — read,
  write, edit, delete, move, list, search and `git_info` with a
  `path` — may address those roots too, still confined to the
  declared set (undeclared paths and symlink escapes are refused).
  Config-declared roots only take effect in a trusted folder; the
  flag always applies. The startup banner and system prompt list
  the roots, sub-agents inherit them, and detached run records
  carry them through. Selftest coverage added.
