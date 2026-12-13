- CSV-aware `read_file` (fixes #470). A `.csv`/`.tsv` read with no line
  range now returns a compact summary — column names with count, total
  data-row count, and the first sample rows — instead of burning the
  tool-result budget on raw rows, mirroring the notebook path. The
  dialect is sniffed (comma/tab fallback), columns/sample rows/cell
  length are capped with elisions stated, and ragged rows, quoted
  commas/newlines, empty and header-only files are handled without
  crashing; an unparseable table falls back to the raw-text read with
  a note. A ranged read still returns raw lines, and the read-tracking
  contract is identical to the notebook branch. 7 new selftests.
