- `read_file`: an invalid line range (end before start, zero/negative,
  boolean or non-integer bounds) is now refused with a clear error
  instead of silently returning `(empty file)` or the wrong lines, and
  a range starting past the last line reports the file's real line
  count instead of claiming it is empty. Adds 1 selftest.
