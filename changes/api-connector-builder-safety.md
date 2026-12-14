- The shipped `api-connector-builder` skill now also carries the
  safety contract from the parallel #435 version, folded into the
  merged skill instead of shipping a second copy: pinning the
  provider contract from official docs/OpenAPI, least-privilege
  scopes with credentials kept out of logs, URLs and errors,
  explicit read/write separation, bounded idempotent retries with
  read-back before re-trying a write, pagination and payload caps,
  a hermetic fake-transport test matrix, and live verification
  starting from a harmless authenticated read. The shipped-skill
  selftest asserts the new guidance is present.
