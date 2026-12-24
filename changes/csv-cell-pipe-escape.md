- CSV summary cells now escape a literal `|` as `\|`, so a pipe inside
  a cell can no longer be mistaken for the ` | ` separator between
  sample-row fields in the `read_file` CSV/TSV summary. Covered by a
  new selftest.
