- `.gitignore` backslash escapes now work as in git: `\#...` and
  `\!...` ignore files literally starting with `#` / `!` instead of
  being read as a comment / negation (and compiled with the backslash
  as a path separator, so they never matched), and `\ ` keeps a
  trailing space in the pattern. Adds 1 selftest.
