- Code map command (fixes #393). New read-only `code_map` tool, `/map`
  REPL command (alias `/codemap`), and `hukix map [path]` CLI show the
  repo structure in one view: summary (file/directory counts, total
  bytes), language breakdown by extension, entry points and manifests,
  top-level layout with per-directory file counts, and a depth-capped
  directory tree (deeper directories collapsed with a file count).
  Respects `.gitignore`, skips secret-looking files, and reads no file
  contents. Selftests cover the one-view summary, depth/subdir/errors,
  the CLI command, and the REPL command.
