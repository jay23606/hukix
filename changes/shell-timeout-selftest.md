- Selftest coverage for shell tool timeouts (fixes #379). New
  `TestBackgroundShell.test_shell_timeout_raises_tool_error` runs
  `run_shell` with `shell_timeout=1` against a command that sleeps
  longer than the timeout and asserts the result reports
  `timed out after 1s`.
