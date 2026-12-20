- Blast Radius preview (fixes #344): editing or overwriting a shared
  file first lists its importers/callers (grep-based: Python
  `import`/`from` and JS/TS `from`/`require`/`import()` forms) with a
  count and the top files, printed before the write lands and appended
  to the tool result. Leaf files with no importers stay silent.
  3 new selftests.
