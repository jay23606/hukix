- New `thinking_compiler` tool (fixes #367): predict obvious
  runtime errors in Python code before running it. Parses with
  `ast`, never executes; reports with file/line and a certain /
  likely / warning label: syntax errors, division by a literal
  zero, names loaded but never defined in the file, wrong-arity
  calls to same-file functions, out-of-range literal indexes,
  mutable default arguments, `== None` comparisons and
  unreachable code. Accepts a `code` snippet or a `path` to a
  `.py` file/directory (root-confined, 200-file cap). Read-only,
  so plan mode and the read-only sub-agent roles keep it; a clean
  report is stated as a floor, not a proof. README Tools table,
  cli-reference and 4 new selftests included.
