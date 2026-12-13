---
name: api-design
description: Design or review REST APIs when adding endpoints, resources, pagination, status codes, or error shapes
---

You design or review a REST API in the project Hukix is building or
editing. Follow the contract steps in order; do not code endpoints
before step 2 has a shape to code to.

1. Inventory what is there first. Search for existing routes
   (`search_code` for `@app.get`, `@app.route`, `app.get(`, `router.`)
   and read the manifest (`requirements.txt`, `package.json`) and a
   neighbouring handler. Match that framework, its validation style
   and its response shape. Do not add a framework or a dependency for
   one endpoint, and leave an existing health route (`/health`,
   `/api/health` in the flask/fastapi/express scaffolds) returning its
   flat `{"status": "ok"}` unless the user asked to change it.
2. Write the contract before the code: one row per endpoint with
   method, path, request fields, success status and response fields,
   in the `todo_write` plan or the reply summary. For a change to an
   endpoint that exists, name what current clients would see break.
3. Name resources, not actions: plural lowercase kebab-case nouns
   (`/api/v1/team-members`), `GET` list/detail, `POST` create,
   `PUT` replace, `PATCH` partial update, `DELETE` remove. Nest only
   real ownership (`/users/{id}/orders`, at most two levels); reserve
   a verb for non-CRUD actions (`POST /orders/{id}/cancel`). No verbs,
   singular names or snake_case in paths.
4. Use HTTP status codes for errors, never `200` with an error body:
   `201` created (with a `Location` header naming the new resource),
   `204` deleted with no body, `400` malformed JSON or request,
   `401` unauthenticated, `403` authenticated but not allowed,
   `404` no such resource, `409` duplicate or state conflict,
   `422` valid JSON with invalid values, `429` rate limited. A `500`
   is only for unexpected server failure and carries no stack trace,
   SQL text or exception detail.
5. Keep one response shape per project. Success:
   `{"data": {...}}`, with a `meta` object added on lists (step 7).
   Error: `{"error": {"code": "...", "message": "...", "details":
   [{"field": "...", "message": "...", "code": "..."}]}}` where
   `code` is a stable snake_case machine string and `message` is for
   humans. If the project already returns flat resources, stay flat
   for successes but use the same error object everywhere. IDs are
   strings, timestamps are ISO 8601 UTC, and a field is null or absent
   consistently, never both.
6. Validate at the boundary, once: parse the body, then check type,
   format, range and length per field, and decide explicitly whether
   unknown fields are rejected or ignored. Malformed JSON is `400`;
   well-formed JSON with bad values is `422` with one detail per
   field. Never trust client-supplied ownership, prices or totals:
   derive them from the authenticated user or the database. Pass
   filters and sorts through an allowlist and parameterize queries;
   never interpolate request input into SQL, a shell command or a
   filesystem path.
7. Paginate every list. Offset (`?page=1&per_page=20`, with `total`
   and `total_pages` in `meta`) suits small datasets and admin pages;
   cursor (`?cursor=...&limit=20`, with `next_cursor` and `has_next`
   in `meta`) suits feeds and large sets. Cap the page size (default
   20, maximum 100), give lists a stable default sort
   (`?sort=-created_at`), filter by equality query parameter and
   search with `?q=`. An empty list is `200` with `[]`, not `404`.
8. Authenticate and version deliberately. Check credentials on every
   non-public route (Bearer token or API key read from the
   environment, never hardcoded): missing or invalid is `401`, wrong
   owner or role is `403` (use `404` when the resource's existence
   must not leak). Start public APIs at `/api/v1`. Adding fields,
   endpoints or optional parameters needs no new version; removing,
   renaming or retyping a field, or changing the auth method, is
   breaking and gets a new version while the old one keeps working.
9. Make retries safe and abuse bounded. `GET` never mutates; `PUT`
   and `DELETE` behave the same when repeated; `POST` creation is
   guarded by a unique constraint so a retry earns `409`, not a second
   row. Rate-limit public and auth endpoints with the means the
   project already has, and answer `429` with a `Retry-After` header.
10. Prove the contract, then document it. Add or extend tests in the
    project's own harness (its test client if it has none) covering
    success, validation failure, not found, auth failure and a second
    page; run them with the command from the manifest or README via
    `run_shell` and fix what fails. Start the server (`serve_site` or
    its dev script) and request each new route once. Before calling
    the work done, run `loophalt_scan` and update the project's README
    or existing API docs with the endpoint table and one example
    request and error response per resource.
