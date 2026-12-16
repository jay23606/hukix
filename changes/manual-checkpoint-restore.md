- Manual checkpoints (fixes #380): `/checkpoint [label]` marks the
  file state before risky edits, `/checkpoints` lists them, and
  `/restore [id|label]` reverts every file change since the
  checkpoint in one command (conversation kept), reusing the
  existing file-checkpoint stack. Documented in
  `docs/cli-reference.md`; adds 2 selftests.
