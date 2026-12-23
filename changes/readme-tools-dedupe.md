- Docs: merge the duplicated rows in the README Tools table — the
  file-tools row appeared three times and `remember` / `git_info`
  twice each. The merged file-tools row keeps every unique detail
  (`notebook_edit`, CSV/TSV summary, `write_file` purpose header,
  workspace roots), and the kept `remember` / `git_info` rows are
  the supersets (project/user scope; `path` for another workspace
  repo). Docs-only; no selftests added.
