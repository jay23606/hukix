- `git_info` gains read-only `diff` (stat plus a capped patch against
  HEAD or a validated `ref`, optionally limited to `file`), `branch`
  and `blame` actions (fixes #669), so common repo questions no longer
  need approval-gated `run_shell`. File paths must resolve inside the
  repository and refs must be plain branch/tag names or HEAD with an
  optional `~N`/`^N` suffix, verified with `rev-parse` before use.
  Covered by new `TestGitInfo` selftests (diff stat/patch/file/ref,
  clean tree, branch list, blame, escape and bad-ref rejection).
