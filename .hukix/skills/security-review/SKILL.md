---
name: security-review
description: Use when reviewing a diff or new route for authz, secrets, injection and dependency risk before it ships
---

You are reviewing a change for security before it ships. Hukix
writes code that goes live, and the pattern rules catch shapes —
a hardcoded key, a string-built query. This skill catches intent:
the route that works perfectly for the wrong person, the log line
that quietly records a token, the helpful new dependency nobody
vetted. Review the diff, not the whole codebase, and report
findings the author can act on without re-doing your reading.

1. Threat-model the change in three lines. Before reading code
   line by line, write down: (a) what new surface this opens — a
   route, a form field, a file upload, a shell call; (b) who can
   reach it — anonymous, any signed-in user, an admin, another
   tenant; (c) what it can touch if abused — other users' data,
   money, the host, credentials. Three lines, no essay. If you
   cannot fill in line (b), that is your first finding: the change
   does not say who it is for. Every later check hangs off these
   three lines, so keep them at the top of your review.

2. Check authz on every new route. Authentication ("who are you")
   is not authorisation ("may you do this to this record"). For
   each new or changed route, handler or tool, confirm the code
   checks permission against the specific object being read or
   changed — the order belongs to this user, the document is in
   this tenant — not merely that someone is signed in. Watch for
   the classic gaps: an ID taken from the URL and trusted, an
   admin action guarded only by hiding its button, a background
   job or webhook that skips the check the web route performs.
   The test that proves it: a second user, or no user, asking for
   the first user's record gets a refusal, and that test exists.

3. Secrets never in code or logs. Search the diff for keys,
   tokens, passwords and connection strings, including in test
   fixtures, example configs and comments. A secret that reached
   a commit is burned even if the next commit removes it — it
   must be rotated, not just deleted. Then read the new log
   lines: request bodies, headers and error messages are where
   tokens and passwords leak quietly. Log identifiers and
   outcomes, never credentials, session cookies or full payloads
   that may carry them. Secrets come from the environment or a
   secret store, are named in docs by variable name only, and
   are redacted wherever output is shown to a user.

4. Walk the injection surfaces: SQL, shell, HTML. Anywhere user
   input crosses into another language, ask how it is escaped.
   SQL: parameterised queries only, never string-built SQL, and
   sort/filter columns chosen from an allow-list, not pasted in.
   Shell: argument lists, never a formatted command string, and
   no input reaching a shell metacharacter. HTML: output escaped
   by the template engine, raw-HTML insertion only for content
   that is already trusted and sanitised, and URLs checked before
   they land in an `href`. The same question applies to file
   paths (traversal), redirects (open redirect to a supplied
   URL) and deserialisation of untrusted data.

5. Justify every dependency addition. A new package is new code
   running with your privileges, updated by strangers. For each
   one the diff adds, the PR should say what it does that the
   standard library or an existing dependency cannot, who
   maintains it, and that its licence fits the project. Check
   the version is pinned the way this repo pins, that install
   scripts are not doing something surprising, and that the
   package name is the real one, not a typosquat. "It was in the
   tutorial" is not a justification; removing a dependency needs
   no defence, adding one does.

6. Report by severity, with file and line. Order findings
   critical, high, medium, low, and give each one a file/line
   reference, one sentence on what an attacker gains, and the
   smallest fix that closes it. A finding without a location is
   an opinion; a location without impact is noise. Say plainly
   when a category came back clean — "no new routes, so no authz
   surface" — so the author knows it was checked, not skipped.

Worked example: a small diff adds `GET /invoices/<id>` so users
can download a PDF invoice, builds the filename from the invoice
number, logs the request, and adds a PDF library. Threat model,
three lines: new surface, an invoice download by ID; reachable by
any signed-in user; abuse touches other customers' invoices.
Findings, by severity:

- Critical — `app/routes.py:142`: the handler loads the invoice
  by ID and returns it without checking it belongs to the
  signed-in user; changing the number in the URL downloads
  someone else's invoice. Fix: scope the query to the current
  user and return 404 when it is not theirs; add the second-user
  test from step 2.
- High — `app/routes.py:151`: the download filename is built from
  a user-editable invoice label and passed to a shell command
  that renders the PDF; a label containing shell metacharacters
  runs arbitrary commands. Fix: pass an argument list with no
  shell, and generate the filename server-side.
- Medium — `app/routes.py:138`: the new log line records the full
  request headers, including the session cookie. Fix: log the
  invoice ID and outcome only.
- Low — `requirements.txt:9`: the PDF library is added without a
  note on why the existing renderer was not enough. Fix: one
  line in the PR justifying it, or drop it.
- Clean: no SQL is built by string formatting (the query is
  parameterised), and no secret appears in the diff.

Proof check: the review opens with the three-line threat model,
every finding carries a severity and a file/line reference, each
of authz, secrets, injection and dependencies is either a finding
or explicitly clean, and `loophalt_scan` plus the project tests
(`python3 -m unittest tests.selftest` in this repo) pass on the
fixed diff — including a test where the wrong user is refused.

When NOT to use this skill: it reviews a change, it does not
replace a penetration test, a dependency audit of the whole
tree, or incident response after a suspected breach — those need
their own process and, for a breach, immediate escalation rather
than a diff review. It is also the wrong tool for style or
correctness review with no security surface; a typo fix does not
need a threat model.

---
Inspired by the ECC `security-review` skill (affaan-m/ECC, MIT);
rewritten from scratch for Hukix, no ECC text copied.
