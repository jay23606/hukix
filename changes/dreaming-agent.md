- Dreaming Agent (fixes #361): a deterministic nightly repo improvement
  list — new read-only `dream` tool plus `hukix dream` (`--path`,
  `--limit`, `--output DREAMING.md` for cron) and a `dreaming` skill.
  It ranks stale TODO/FIXME/HACK/XXX markers (in comments or at line
  start — the word inside code or mid-prose does not count) first, then
  Python modules no test file mentions, then files over 500 lines, and
  never scans its own report file DREAMING.md. 9 new selftests.
