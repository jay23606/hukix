- State files are written atomically (fixes #636): a new
  `_atomic_write_json` helper (temp file + fsync + rename,
  via `_atomic_write_text`) now backs session saves,
  automation specs, detached run records, silent-helper
  state, the MCP tool cache and servers file, the wiki
  cache, the semantic index and run reports — a crash
  mid-save can no longer truncate the only copy.
  Sessions also keep one `<name>.json.bak` generation;
  loading a corrupt session falls back to it, and
  delete/rename carry it along.
