# Web and APIs skills batch (next 50)

Detailing the next 50 web and APIs skills from the 200 plan (fixes #398):
API design, web platform, performance and data know-how, written as
triggers a skill can fire on.

Each entry is a skill to detail as its own `.hukix/skills/<name>/SKILL.md`
(see [writing-skills.md](writing-skills.md)): the trigger is the one-line
`description` the model matches on, and the deliverable column is what the
skill body must produce and how its work is verified before it is called
done. Skills are detailed one per PR, in order, so this batch stays a
checklist rather than fifty half-written skills.

| # | Skill | Use when | Deliverable / verification |
|---|---|---|---|
| 1 | `api-contract-review` | reviewing an API before clients build on it | contract findings on naming, status codes, errors and pagination; each finding tied to a concrete request/response |
| 2 | `rest-resource-design` | designing REST resources and URLs | resource map with methods per resource; check nouns-not-verbs, nesting depth and idempotency of writes |
| 3 | `pagination-design` | a list endpoint needs paging | cursor vs offset decision with ordering guarantees; test first/last/empty pages and inserts during paging |
| 4 | `filtering-sorting-spec` | adding filters or sorting to a list endpoint | allow-listed fields, operators and defaults documented; unknown parameters rejected or ignored by explicit rule |
| 5 | `api-versioning-plan` | changing an API without breaking existing clients | versioning and deprecation plan with timelines and migration notes; old version behaviour pinned by tests |
| 6 | `auth-flow-design` | adding login/session/token auth to a web app | flow diagram covering expiry, refresh, logout and revocation; secrets never in URLs or logs |
| 7 | `oauth-scope-design` | defining OAuth scopes/permissions | least-privilege scope list mapped to endpoints; check a read-only token cannot write anywhere |
| 8 | `api-key-rotation` | rotating API keys without downtime | dual-key overlap plan with revocation step; verify old key fails and new key works after cutover |
| 9 | `rate-limit-policy` | protecting an API from abuse or overload | limits per key/IP with headers and 429 behaviour documented; test the limit and the retry guidance |
| 10 | `webhook-design` | sending webhooks to customer systems | event catalogue, payload shape, signing and delivery semantics; receiver can verify signature from the docs alone |
| 11 | `webhook-retry-idempotency` | webhook deliveries fail or duplicate | retry schedule, idempotency keys and dedupe guidance; simulate duplicate and out-of-order deliveries |
| 12 | `error-envelope-design` | API errors are inconsistent across endpoints | single error shape with code, message and details; every endpoint's failures mapped to it with examples |
| 13 | `openapi-lint-review` | an OpenAPI spec drifts from the real API | lint findings plus spot-checks of spec vs live responses; examples in the spec actually validate |
| 14 | `api-changelog` | communicating API changes to developers | changelog entries split breaking/non-breaking with migration steps; dates and versions on every entry |
| 15 | `sdk-usage-examples` | writing SDK/client-library examples | runnable examples for the top tasks with error handling shown; each example executed against a stub or sandbox |
| 16 | `curl-cookbook` | documenting an API with copy-paste examples | curl examples per endpoint with placeholders for keys; run each against a test server before publishing |
| 17 | `api-collection-spec` | building a Postman/Insomnia-style request collection | collection covering happy paths and key errors, environments separated; no real secrets committed |
| 18 | `contract-testing-plan` | provider/consumer teams keep breaking each other | contract tests for the interactions that matter, run in CI; a deliberate breaking change proves the tests bite |
| 19 | `mock-server-fixtures` | frontend work is blocked on a real backend | fixtures/mock responses matching the contract, including error and empty states; regenerate when the contract changes |
| 20 | `api-load-test-plan` | checking an API under realistic load | load profile, targets and pass/fail thresholds agreed first; results reported with percentiles, not just averages |
| 21 | `cache-header-audit` | pages/APIs are slow or serve stale data | header audit per response type with TTL rationale; verify HIT/MISS and invalidation behaviour live |
| 22 | `etag-conditional-requests` | adding ETag/If-None-Match support | conditional-request behaviour with 304 handling; test that changed resources never return 304 |
| 23 | `cors-policy-review` | browser calls fail or CORS is wide open | origin allow-list with credentials rules; verify preflight and actual responses for allowed and denied origins |
| 24 | `csp-header-review` | adding or tightening a Content-Security-Policy | policy built from the site's real asset sources, report-only first; check console violations on every page type |
| 25 | `security-headers-audit` | hardening a site's response headers | header-by-header findings (HSTS, frame, referrer, permissions) with values; re-scan after changes |
| 26 | `form-validation-ux` | forms lose users or accept bad data | validation spec: inline errors, preserved input, accessible messages; test empty, malformed and boundary submissions |
| 27 | `file-upload-flow` | adding uploads to a web app | flow covering type/size limits, progress, failure retry and virus/type checks; test oversized and disguised files |
| 28 | `image-optimisation-audit` | pages are heavy with unoptimised images | per-image findings (format, size, lazy-loading, dimensions); measure page weight before and after |
| 29 | `core-web-vitals-plan` | improving LCP/CLS/INP on a real site | plan from measured field/lab data, biggest lever first; re-measure the same pages after each change |
| 30 | `seo-meta-audit` | titles/descriptions/canonicals need a pass | per-page meta findings with duplicates and missing tags listed; verify rendered HTML, not just templates |
| 31 | `structured-data-plan` | adding schema.org markup for rich results | markup matched to visible page content only; validate with a structured-data tester and fix every error |
| 32 | `sitemap-robots-review` | search engines index the wrong pages | sitemap/robots findings cross-checked against real routes; no private or duplicate URLs advertised |
| 33 | `heading-landmark-audit` | page structure confuses assistive tech | heading outline and landmark map per template; navigate by headings/landmarks to verify the fix |
| 34 | `responsive-layout-review` | a layout breaks at some screen sizes | breakpoint findings with screenshots at phone/tablet/desktop; no horizontal scroll or overlapping text anywhere |
| 35 | `design-token-audit` | colours/spacing drift across a UI codebase | token inventory with near-duplicate values merged deliberately; visual diff check after consolidation |
| 36 | `component-api-design` | designing a reusable UI component's props | prop/event/slot contract with defaults and misuse cases; example usage for the common and edge cases |
| 37 | `state-management-review` | frontend state is tangled or duplicated | state map: server vs client vs URL vs local, single source per datum; stale-state bugs traced to their owner |
| 38 | `routing-deep-link-plan` | URLs must survive refresh, sharing and back/forward | route table with deep-link and 404 behaviour; test refresh and shared links on every route |
| 39 | `offline-pwa-plan` | making a web app work offline | cache strategy per resource type with update/rollback behaviour; test airplane-mode load and reconnect sync |
| 40 | `websocket-event-design` | adding realtime updates over WebSockets | event catalogue with auth, heartbeat, reconnect and ordering rules; simulate drop/reconnect mid-stream |
| 41 | `sse-stream-design` | server push via Server-Sent Events | stream format, retry and last-event-id behaviour; test client reconnect without lost or duplicated events |
| 42 | `graphql-schema-review` | reviewing a GraphQL schema before launch | schema findings on naming, nullability, pagination and deprecations; introspect the real schema, not the docs |
| 43 | `graphql-n-plus-one` | GraphQL resolvers hammer the database | query-count evidence per field and a batching/dataloader fix; re-measure counts on the same queries |
| 44 | `grpc-service-design` | designing a gRPC service and its protos | proto review: field numbering, compatibility rules, deadlines and error codes; old clients tested against new protos |
| 45 | `database-migration-plan` | changing a live database schema safely | expand/contract migration steps with backfill and rollback; rehearsed on a copy with production-like volume |
| 46 | `query-performance-review` | slow queries or missing indexes | findings from EXPLAIN plans with row counts; re-measure the same queries after indexing changes |
| 47 | `background-job-design` | moving slow work out of request handling | job design with retries, idempotency, dead-letter handling and visibility; kill a worker mid-job to verify recovery |
| 48 | `email-deliverability-setup` | transactional email lands in spam | SPF/DKIM/DMARC checklist verified in DNS, plus bounce/complaint handling; send test mail to major providers |
| 49 | `analytics-event-taxonomy` | product analytics events are a mess | event catalogue with names, properties and owners; every event verified firing once with correct properties |
| 50 | `feature-flag-rollout` | shipping behind a flag safely | rollout plan: targeting, percentage ramp, kill switch and cleanup date; verify flag-off path equals old behaviour |

## Rules for every skill in this batch

- Original writing only: describe the procedure in Hukix's own words,
  following the format in [writing-skills.md](writing-skills.md).
- Evidence over assertion: a skill that reports numbers, prices or
  findings must show where they came from and re-check them.
- No secrets in a skill file: reference environment variables or config,
  never paste keys, tokens or customer data.
- Advice boundaries stay explicit where they apply (legal, tax, medical):
  the skill prepares and organises, a qualified human decides.
