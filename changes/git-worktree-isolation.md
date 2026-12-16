- Git worktree isolation for parallel detached runs (fixes #391):
  `hukix run --detach --worktree "<task>"` runs the task in its own
  temporary git worktree on a `hukix/run-<id>` scratch branch
  (starting at HEAD), so several detached runs in flight at once
  cannot corrupt each other's files or the main checkout, the same
  way sub-agent `isolation: "worktree"` already isolates parallel
  children (issue #62). The run record gains `worktree`,
  `worktree_stat`, `patch` and `worktree_removed`; on completion,
  `runs stop`, or a worker that died without its report, the
  run's changes are harvested to `.hukix/runs/<id>/changes.patch`
  (apply with `git apply` in the project root) and the worktree
  and branch are removed. Outside a git repository (or with no
  commits) it fails cleanly with exit 2 and leaves no run behind;
  `--worktree` without `--detach` is a usage error. 9 new selftests.
