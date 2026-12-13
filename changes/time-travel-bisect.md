- New `/bisect <good-ref> <bad-ref> [path]` command (fixes #358).
  Time travel for bug hunting: plans a `git bisect` between a
  known-good and a known-bad ref — candidate commit count, expected
  bisect steps, the exact midpoint commit to test next, the
  `git bisect` commands to run, and the candidate list (oldest
  first, capped when long), optionally scoped to one path.
  Read-only; clean errors for an unknown ref, an empty range, a
  good ref that is not an ancestor of the bad ref, a path outside
  the project, and a non-repository directory. New
  `TestBisectHelper` selftests cover the plan, path scoping, and
  the errors.
