- New `ownership_map` tool (fixes #419): shows an ownership map of the
  project, reporting each file's path, size, the tools that can
  understand it, whether loophalt rules apply, and whether it is
  gitignored. Registered in the tool specs and funcs, with selftest
  coverage for the basic map, ignored files, and large files.
