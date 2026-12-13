# Security skills batch — the next 50, detailed

This is the detailed catalogue for the Security batch of the
skills-1000 plan (issue #407): the next 50 security skills to add,
each with the trigger that should fire it and what it must check.
It is a specification, not 50 installed skills — a skill only ships
as `.hukix/skills/<name>/SKILL.md` (see
[writing-skills.md](writing-skills.md)) when someone implements it
from its row here, with a one-line `description` taken from the
trigger column and selftest coverage that loads it through the real
loader. Detailing the batch first keeps names unique, triggers
non-overlapping, and every skill scoped to checks Hukix can actually
run or read in the project (code, config, `loophalt_scan`, tests).

Rules every skill in this batch follows:

- Authorized scope only: review code and systems the user owns or is
  explicitly permitted to test; never probe third parties.
- Evidence over opinion: cite `file:line` for every finding, mark
  anything unproven as unverified, and run the project tests plus
  `loophalt_scan` before calling a fix done.
- No secrets in output: name the variable or file, never print the
  value; recommend rotation when a secret was exposed.
- Smallest fix first: prefer the framework's built-in control over a
  new dependency, and add a regression test for each fix.

## Authentication and access (1–10)

| # | Skill | Trigger | Detail |
|---|-------|---------|--------|
| 1 | `auth-session-review` | Use when login, logout, or session handling changes | Check session creation, rotation on login, expiry, cookie flags, and logout invalidation; output a finding per gap with the route and file |
| 2 | `password-storage-audit` | Use when passwords are stored, hashed, or verified | Confirm a slow salted hash (argon2, bcrypt, scrypt), per-user salt, constant-time compare, and no plaintext in logs or fixtures |
| 3 | `mfa-enrollment-review` | Use when two-factor or passkey support is added | Check enrollment proof, recovery codes (hashed, single-use), replay resistance, and lockout on repeated failures |
| 4 | `oauth-flow-review` | Use when an OAuth or OIDC login flow is built or changed | Verify authorization-code flow with PKCE, exact redirect-URI matching, state and nonce checks, and token storage location |
| 5 | `jwt-validation-audit` | Use when JWTs are issued or accepted | Check algorithm pinning, signature and expiry validation, audience and issuer checks, and that `none` and key-confusion are rejected |
| 6 | `rbac-permission-matrix` | Use when roles or permissions are designed or reviewed | Build a role-by-action matrix from the code, find actions with no check, and flag privilege-escalation paths between roles |
| 7 | `tenant-isolation-check` | Use when a multi-tenant query or endpoint is added | Verify every query and cache key is tenant-scoped and test cross-tenant IDs (IDOR) on read, write, and delete paths |
| 8 | `account-recovery-review` | Use when password reset or account recovery changes | Check token entropy, single use, short expiry, rate limits, and that responses do not reveal whether an account exists |
| 9 | `rate-limit-and-lockout` | Use when login, signup, or an expensive endpoint is exposed | Confirm per-account and per-IP limits, backoff, lockout that cannot be used to DoS the owner, and alerting on bursts |
| 10 | `api-key-lifecycle` | Use when API keys or tokens are issued to users or services | Check scoped permissions, hashed storage, rotation and revocation, last-used tracking, and expiry defaults |

## Input handling and injection (11–20)

| # | Skill | Trigger | Detail |
|---|-------|---------|--------|
| 11 | `sql-injection-audit` | Use when SQL is built or a query layer changes | Find string-built queries, require bound parameters, check dynamic table or column names against an allowlist |
| 12 | `xss-output-encoding` | Use when user content is rendered in HTML | Verify context-appropriate encoding, framework autoescaping left on, and any raw-HTML sink justified and sanitized |
| 13 | `command-injection-review` | Use when shell commands are constructed from input | Require argument arrays over shell strings, allowlist commands, and check quoting on every interpolated value |
| 14 | `path-traversal-audit` | Use when a file path comes from user input | Resolve and confine paths to the intended root, reject `..` and absolute paths, and check symlink escapes |
| 15 | `ssrf-defense-review` | Use when the server fetches a user-supplied URL | Allowlist schemes and hosts, block private and metadata addresses, and re-validate redirects |
| 16 | `xxe-and-deserialization` | Use when XML, YAML, or serialized objects are parsed | Disable external entities, use safe loaders only, and never deserialize untrusted data into code-bearing types |
| 17 | `template-injection-review` | Use when templates render user-controlled strings | Confirm templates are code, data is data, sandboxing is on, and error pages do not leak template internals |
| 18 | `file-upload-safety` | Use when file upload is added or changed | Check type by content not extension, size caps, storage outside the web root, random names, and malware scanning where available |
| 19 | `input-validation-boundary` | Use when a new endpoint or form accepts input | Validate type, length, range, and format at the boundary, reject unknown fields, and return one consistent error shape |
| 20 | `graphql-abuse-review` | Use when a GraphQL API is exposed | Check query depth and complexity limits, introspection in production, per-field authorization, and batching abuse |

## Data protection and cryptography (21–30)

| # | Skill | Trigger | Detail |
|---|-------|---------|--------|
| 21 | `secrets-management-audit` | Use when credentials are configured or a leak is suspected | Find secrets in code, history, and logs, move them to env or a secret store, and list what must rotate |
| 22 | `encryption-at-rest-review` | Use when sensitive data is stored in a database or files | Confirm encryption coverage, key separation from data, and that backups and replicas inherit the same protection |
| 23 | `tls-configuration-review` | Use when HTTPS, certificates, or service-to-service calls change | Check protocol versions, certificate validation left on, HSTS, and expiry monitoring |
| 24 | `pii-minimisation-review` | Use when personal data is collected or a new field is stored | Justify each field, set a retention period, and find copies in logs, analytics, and test fixtures |
| 25 | `data-retention-and-deletion` | Use when delete, export, or retention features are built | Verify deletion reaches backups, caches, search indexes, and third parties, and that export is complete |
| 26 | `backup-encryption-check` | Use when backups are set up or restored | Confirm backups are encrypted, access-controlled, restore-tested, and cannot be deleted by the same credential that writes them |
| 27 | `crypto-agility-review` | Use when cryptography is chosen or upgraded | Prefer standard library primitives, record algorithm choices in one place, and plan migration off weak or deprecated options |
| 28 | `secure-randomness-audit` | Use when tokens, IDs, or codes are generated | Require a CSPRNG, enough entropy for the guessing budget, and no seeding from time or counters |
| 29 | `log-redaction-review` | Use when logging is added around auth, payments, or PII | Check redaction of tokens, passwords, and personal data, and that debug logs cannot be enabled silently in production |
| 30 | `privacy-by-design-check` | Use when a feature collects new user data | Map what is collected, why, who sees it, and how the user opts out, before code is written |

## Web and browser security (31–40)

| # | Skill | Trigger | Detail |
|---|-------|---------|--------|
| 31 | `csrf-protection-review` | Use when state-changing web endpoints are added | Confirm anti-CSRF tokens or SameSite cookies on every mutating route, including API routes that accept cookies |
| 32 | `cors-policy-audit` | Use when CORS is configured or a browser client is added | Reject wildcard origins with credentials, allowlist exact origins, and check preflight caching |
| 33 | `security-headers-audit` | Use when a web app or its headers change | Check CSP, X-Content-Type-Options, Referrer-Policy, frame protection, and HSTS on every response class |
| 34 | `cookie-flags-review` | Use when cookies are set | Require Secure, HttpOnly where script access is unneeded, SameSite, scoped Path and Domain, and sane expiry |
| 35 | `clickjacking-defense` | Use when pages can be framed or embed widgets | Set frame-ancestors or X-Frame-Options, and check sensitive actions cannot be framed |
| 36 | `websocket-auth-review` | Use when websockets or realtime channels are added | Authenticate the upgrade, authorize each channel or room, and validate message shape and size |
| 37 | `cache-poisoning-review` | Use when CDN or HTTP caching is configured | Check cache keys cover auth-varying headers, private responses are uncacheable, and purge paths work |
| 38 | `open-redirect-audit` | Use when redirects take a target from input | Allowlist relative paths or known hosts, and check login and logout return-to parameters |
| 39 | `subdomain-takeover-check` | Use when DNS records or hosted subdomains change | Find dangling CNAMEs to deprovisioned services and remove or reclaim them |
| 40 | `content-security-policy` | Use when CSP is added or inline scripts change | Start report-only, remove unsafe-inline with nonces or hashes, and wire violation reporting |

## Supply chain and operations (41–50)

| # | Skill | Trigger | Detail |
|---|-------|---------|--------|
| 41 | `dependency-vulnerability-triage` | Use when a dependency alert or audit report arrives | Rank by reachability in this codebase, upgrade or pin with a test run, and record accepted risks with expiry |
| 42 | `sbom-and-provenance` | Use when releases or build artifacts are published | Generate an SBOM, sign artifacts, and verify build provenance before publishing |
| 43 | `ci-pipeline-hardening` | Use when CI workflows change | Pin actions by SHA, scope tokens to least privilege, and keep secrets out of pull-request jobs from forks |
| 44 | `container-image-hardening` | Use when a Dockerfile or image is added | Use a minimal pinned base, non-root user, no secrets in layers, and scan the image in CI |
| 45 | `infrastructure-as-code-scan` | Use when Terraform, Kubernetes, or cloud config changes | Scan for public buckets, open security groups, and unencrypted storage before apply |
| 46 | `cloud-iam-least-privilege` | Use when cloud roles or policies are written | Remove wildcard actions and resources, scope to the exact resource, and check unused permissions |
| 47 | `network-segmentation-review` | Use when services, VPCs, or firewall rules change | Confirm only required ports are reachable, databases are private, and admin access is bastioned or VPN-only |
| 48 | `incident-response-playbook` | Use when an incident process is written or rehearsed | Define severity levels, first-hour steps, evidence preservation, and who communicates what, with contact paths tested |
| 49 | `vulnerability-disclosure-process` | Use when a security contact or policy is published | Add a SECURITY.md with reporting address, response targets, and safe-harbor wording |
| 50 | `security-regression-tests` | Use when a security bug is fixed | Add a test that fails on the vulnerable code, keep it in the suite, and name it after the bug class |

## Implementing a row

Pick one row, create `.hukix/skills/<name>/SKILL.md` with the trigger
as its one-line `description`, expand the detail column into numbered
steps that name the Hukix tools to use (`search_code`, `read_file`,
`loophalt_scan`, the project test command), keep the body under
16,000 characters, and add selftest coverage that loads it through
`load_skills` and asserts on its key steps — the same treatment the
shipped examples get in `TestSkills`. When a row ships, note it here
so the batch stays an accurate map of what exists.
