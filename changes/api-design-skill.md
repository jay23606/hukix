- New shipped skill `api-design` (fixes #392): adapted from the ECC
  `api-design` skill and rewritten for Hukix, it walks the agent
  through designing or reviewing a REST API in the project at hand:
  inventory the existing routes, manifest and response shape first,
  write the endpoint contract before coding, then resource naming,
  status codes, one success/error envelope, boundary validation,
  pagination, auth and versioning, safe retries, and proof by the
  project's own tests plus a live request and `loophalt_scan` per
  route. Listed with the other worked examples in
  `docs/writing-skills.md` and the README.
