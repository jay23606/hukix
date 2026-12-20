- `search_code`: catastrophic-backtracking patterns such as `(a+)+$`
  are now refused up front with the same nested-quantifier guard
  `grep` already had (#169), instead of hanging the pure-Python
  fallback scan (used when ripgrep is unavailable or the search is
  rooted in another workspace). Adds 1 selftest.
