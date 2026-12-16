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
