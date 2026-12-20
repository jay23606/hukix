- New `notebook_edit` tool (fixes #672): cell-aware
  `.ipynb` editing — replace / insert / delete a cell by
  1-based index (as `read_file` renders it) or by cell id
  (now shown in the render), preserving every other cell,
  notebook metadata and nbformat. A replaced code cell's
  stale outputs/execution_count are cleared; new cells get
  an id on nbformat 4.5+. Prior-read rule, checkpointing
  (/undo), plan-mode/dry-run gates and the after_write
  hook apply exactly as for `edit_file`.
