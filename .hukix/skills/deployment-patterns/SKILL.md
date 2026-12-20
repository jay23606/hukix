---
name: deployment-patterns
description: Use when deploying a built site or app to preview or production, with rollback and smoke checks
---

A deploy is not done when the upload finishes; it is done when a
real visitor can load the new version and you could undo it in
minutes if they cannot. Hukix builds sites that go live, so treat
every production deploy as a small release: preview first, say how
you would roll back before you start, and prove the live site
works afterwards instead of assuming the platform's green tick
means the pages are right.

1. Preview deploy before production, always. Ship the exact build
   you intend to release to a preview URL first — same commit,
   same build command, same output directory. Open it yourself:
   the home page, one deep page, one form or interactive element,
   at a phone width as well as desktop. A preview that only gets
   a glance at the hero section catches nothing; walk the flows a
   visitor would. Only promote a preview you have actually
   loaded, and promote that build rather than rebuilding for
   production, so what you tested is byte-for-byte what goes live.

2. Environment parity: preview and production should differ only
   in the values that must differ. Same runtime version, same
   build settings, same feature flags unless a flag is the point
   of the release. List the environment variables each side needs
   by name (never by value in a repo or a log) and check the
   production set is complete before deploying — a missing
   variable that preview had is the classic "worked on preview,
   500 in production". Where a variable must differ, such as a
   database URL or a public site URL, write down that it differs
   and why, so the next person does not "fix" the difference.

3. State the rollback plan before deploying. One or two sentences,
   written in the PR, the release note, or the deploy log before
   you press the button: what the previous known-good version is
   (commit, build id, or release tag), the exact action that
   restores it (promote the previous build, revert the commit and
   redeploy, flip the traffic alias back), and how long that
   takes. If rolling back needs a database restore or a manual
   data fix, say so now, not during the incident. A deploy with
   no stated rollback is a one-way door; do not walk through it
   on a Friday afternoon or five minutes before a demo.

4. Order migrations around the deploy, never inside it blindly.
   Schema changes and code changes rarely land at the same
   instant, so sequence them so both the old and new code can run
   against the database during the switch: add the new column or
   table first (expand), deploy code that writes both shapes or
   reads the new one with a fallback, backfill, and only drop
   the old shape in a later release (contract). A migration that
   renames or drops something the still-running old code needs
   turns a routine deploy into downtime. Take a backup or
   snapshot before a destructive migration, and know the restore
   command before you run it.

5. Smoke test after deploy, against production itself. Within
   minutes of the deploy finishing, load the live URL — not the
   preview, not localhost — and check the handful of things that
   prove the release: home page returns 200 and shows the new
   content, a deep page loads, assets (CSS, JS, images) are not
   404ing, the main form or login path works, and the version or
   build marker you shipped is the one being served. Watch the
   error log or platform logs for the first minutes; a spike of
   500s right after a deploy is the deploy until proven
   otherwise. If the smoke test fails, roll back first and debug
   on preview — production is not the debugging environment.

6. Announce and record. Note what went live, when, from which
   commit, and who deployed it, wherever the project keeps that
   record (CHANGELOG, release notes, deploy log). If the deploy
   changed behaviour users can see, the note says what changed in
   their words, not the commit subject. This record is what makes
   the next rollback plan possible: you cannot name the previous
   known-good version if nobody wrote it down.

Worked example: a Hukix-built shop site gets a new checkout page
and a database column for discount codes. The deploy checklist,
in order:

- [ ] Build from commit `a1b2c3d`; preview deploy at the preview
      URL; opened `/`, `/products`, and `/checkout` on desktop
      and phone widths; test order with a test card succeeded.
- [ ] Environment parity checked: preview and production have
      the same variable names; only `DATABASE_URL` and
      `PUBLIC_SITE_URL` differ, as intended.
- [ ] Rollback plan stated before deploying: previous build is
      commit `9f8e7d6`; rollback = promote that build in the
      platform dashboard (about two minutes); the discount-code
      column is additive, so the old code ignores it safely.
- [ ] Migration ordered first: `discount_codes` table added
      (expand step) while the old code is still live; snapshot
      taken before running it.
- [ ] Production deploy of the tested preview build.
- [ ] Smoke test on the live URL, expected output:

```text
$ curl -s -o /dev/null -w "%{http_code}\n" https://shop.example/
200
$ curl -s https://shop.example/checkout | grep -c "Discount code"
1
```

      Both match, a test order completes, and the error log stays
      quiet for ten minutes. Deploy recorded in the CHANGELOG
      with commit `a1b2c3d`.

Proof check: the preview was loaded and walked before
production, environment parity was checked by variable name, the
rollback plan (previous version plus the exact restore action)
was written down before deploying, any migration was ordered so
old and new code both survive the switch, and the post-deploy
smoke test against the live URL produced the expected output —
with `loophalt_scan` and the project tests
(`python3 -m unittest tests.selftest` in this repo) passing on
the change being deployed.

When NOT to use this skill: it covers releasing a built site or
app, not choosing a hosting platform, provisioning servers, or
designing infrastructure — those decisions come first and have
their own trade-offs. It is also not incident response: if
production is already down, restore service first and write the
checklist afterwards.

---
Inspired by the ECC `deployment-patterns` skill (affaan-m/ECC,
MIT); rewritten from scratch for Hukix, no ECC text copied.
