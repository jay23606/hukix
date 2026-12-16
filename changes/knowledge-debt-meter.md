- Knowledge Debt Meter (fixes #373). The new `knowledge_debt` tool
  measures unexplained code: it scans a directory's Python files,
  counts the public units (module, class, function, method) and reports
  the share that no docstring explains, overall and per file, with the
  worst files and the unexplained units as `file:line`. Private names
  (leading underscore) are not counted and `.gitignore` rules are
  respected. An optional `threshold` adds a within-budget /
  over-budget verdict, and `hukix knowledge-debt [path]` runs the same
  meter from the shell: `--threshold N` makes it exit 1 when the debt
  exceeds N percent, `--limit N` caps each list. The tool is read-only,
  so the explore and plan sub-agent roles can use it too. Selftests
  cover the meter, the threshold verdict, the CLI and the read-only
  registration.
