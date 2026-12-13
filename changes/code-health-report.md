- Living Code health report on demand (fixes #360): new read-only
  `code_health` tool, `hukix health [path]` subcommand and `/health`
  REPL command list a tree's weak parts strongest first from file
  evidence only (oversized files, TODO/FIXME/HACK/XXX markers with line
  numbers, long lines; for Python, long functions, deep nesting, wide
  parameter lists, bare or pass-only except blocks, unparseable files;
  and files of 50+ lines with no matching test file), with the
  thresholds and points printed in the report itself. Six new
  selftests cover the report, the CLI subcommand and the REPL command.
