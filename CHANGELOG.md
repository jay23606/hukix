# Changelog

## Unreleased

- Run-before-ship gate (fixes #349): new `run_before_ship` tool
  executes generated code before the work is declared done. It runs
  an explicit `command`, else the `run_before_ship_command` config
  key, else a discovered test/build command (package.json
  test/build script, Makefile test/check target, `go test ./...`,
  `cargo test`, or Python unittest discovery / `main.py`) under the
  same approval and timeout as `run_shell`, and returns PASS/FAIL
  with the output; nothing runnable is an honest error, never a
  pass. With `--require-run-before-ship` (or
  `require_run_before_ship: true` in `.hukix.json`) the turn loop
  enforces it: a turn that changed code without a successful run
  since the last change has its final answer held back (twice, then
  finished with an unverified warning) until the code actually runs.
  Off by default. 12 new selftests.

- Run reports preserve partial work on fatal failure (fixes #80). When a run ends abnormally — step/budget/token cap, loop detection, provider outage, crash, malformed-call stop, or Ctrl-C — Hukix writes a run report next to the session (`~/.hukix/sessions/<name>.run-report.json`) with the task, the stop reason, the files changed in the session with a diff summary, and the last known todo state, and saves the transcript so far; the next `--resume` / `--continue` (or `/resume`) surfaces it ("last run ended abnormally — run report available"). A provisional report is written before the turn runs and refreshed after every tool step, so even a SIGKILL mid-turn leaves one behind; normal completions write no failure report (and clear a stale one), and the machine-readable result reports the path as `run_report`. 14 new selftests (853 total).

- New `repo_style` tool (fixes #345): samples the repo and returns a
  short style summary inferring naming conventions, formatting, and
  test placement from the existing code — layout and root files,
  Python naming, `.editorconfig` / Black / Ruff / mypy config, test
  placement, and CI workflows — with every fact verified on disk.
  No summary when the repo is empty, and the summary is also loaded
  into the system prompt. 6 new selftests.

- Loop detection (fixes #7). The agent loop now counts identical
  (tool, arguments) calls per run — arguments are canonicalised, so
  dict key order does not disguise a repeat, and interleaving different
  calls does not reset a count. The 3rd identical call still runs but
  its result carries a system observation telling the model it is
  looping and must change approach; the 5th is not executed and stops
  the run with a clear message (outcome `loop_detected`, exit code 3
  in one-shot mode). Sub-agent runs get their own counters, so a
  child's repeats never count against the parent or a sibling.
  7 new selftests.

- `backend-patterns` skill adapted for Hukix (fixes #375): a third
  worked example ships in `.hukix/skills/backend-patterns/`, adapted
  from the ECC backend-patterns skill (affaan-m/ECC) for the Flask,
  FastAPI, Express and Next.js scaffolds Hukix ships. It covers
  resource-based API design with pagination and one JSON error
  shape, handler/service/repository layering, boundary validation
  with centralised errors, query discipline (needed columns only,
  N+1 batch-fetch, indexes, parameterised queries, transactions),
  per-resource auth checks, cache-aside with invalidation and
  shared-store rate limiting, idempotent background jobs with
  bounded backoff, and secret-free structured logging, ending with
  a Hukix verification step (project tests, endpoint error paths,
  `loophalt_scan`). `docs/writing-skills.md` and the README list it
  alongside `release-notes` and `test-writing`, and the shipped-
  examples selftests load it and run it through `use_skill`.
