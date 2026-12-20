- New `code_doctor` tool (fixes #399): a diagnosis / cure /
  prevention report over the project's Python files. Pure `ast`
  inspection (scanned code is never imported or run, nothing is
  written, so it works in plan mode): syntax errors, bare excepts,
  swallowed exceptions, mutable default arguments, over-long
  functions, too many parameters, and TODO/FIXME markers, each with
  file:line, the fix, and how to stop it coming back. Respects
  `.gitignore`; files scanned and findings shown are capped with
  the elision stated. 6 new selftests.
