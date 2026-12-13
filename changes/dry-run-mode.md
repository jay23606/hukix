- Dry-run mode (fixes #413): `--dry-run` (or `/dry-run` in the REPL)
  shows the plan and the diffs without writing. Every mutating tool
  call is intercepted and answered with a preview — a capped unified
  diff for `write_file` / `edit_file` / `delete_file`, a would-run
  line for shell, scaffold, spawn, serve and MCP tools — while reads
  run normally against the real tree, so previews are exact and
  would-have-failed calls (missing file, non-unique `old_text`)
  still error. Tool hooks do not run in dry-run, sub-agents inherit
  the mode, and each preview is logged for an end-of-run summary.
  Distinct from plan mode, which refuses writes outright instead of
  previewing them. 7 new selftests.
