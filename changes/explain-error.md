- Error Teacher mode (fixes #350): explain why an error happened.
  New read-only `explain_error` tool takes error text (traceback,
  build or test failure, shell error) plus optional context of what
  was running, and returns what happened, why, where it was raised
  when the text names a file, and what to try next. `/explain
  <error>` runs the same explanation in the REPL with no model
  call. Deterministic pattern matching only: secrets are redacted,
  and an error matching no known pattern is reported as
  unclassified instead of being given an invented cause. The
  system prompt now tells the agent to teach from a failure
  (explain, then fix the cause) before fixing it. 8 new selftests.
