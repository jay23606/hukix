---
name: backup-site
description: Use when setting up scheduled site backups with a tested restore
---

You are setting up backups for a website or web app. A backup is
not a file you hope exists; it is a restore you have already
performed. Everything in this skill serves that one idea: copy
everything needed to rebuild the site, keep the copies somewhere
the site's own failure cannot reach, notice when a run fails, and
test-restore on a cadence so the first real restore is not also
the first attempted one.

1. Back up files AND database, together. The site is both: code,
   uploads and configuration on disk, and the content, users and
   orders in the database. Either half alone restores a broken
   site — pages with no content, or content with no images. Take
   the database dump and the file snapshot in the same run, close
   together in time, and name them with the same timestamp so a
   pair can be matched at restore time without guessing. Include
   the small things people forget: `.env`-style configuration
   (stored encrypted, never in plain text next to the dump),
   uploaded media, and any scheduled-job definitions the site
   depends on. Leave out what can be rebuilt: caches, build
   output, dependencies that a lockfile can reinstall.

2. Keep copies off the same server. A backup that lives only on
   the machine it protects dies with that machine — disk failure,
   a compromised account, a deleted volume. Copy every run to
   off-server storage under different credentials, so one breach
   cannot delete both the site and its backups. Keep several
   generations, not just the latest: daily copies for a week or
   two, then weekly ones for a month or more, because corruption
   and quiet deletions are often noticed days after they happen,
   and the newest backup may faithfully contain the damage.

3. Schedule it, and monitor failures. Backups run on a schedule
   nobody has to remember — nightly at minimum for a site that
   changes daily, more often if orders or posts arrive all day.
   The schedule is only half the job: a failed run must announce
   itself the same day, through whatever channel a human actually
   reads, and a run that produces a suspiciously small archive
   counts as a failure. Silence must mean success, never "nobody
   checked". Log each run with its timestamp, size and duration
   so a slow drift toward failure is visible before it bites.

4. Test-restore into a scratch location on a cadence. At least
   monthly, and after any change to the backup job, restore the
   newest pair into a scratch location — a throwaway directory
   and a scratch database, never over the live site — and prove
   the result: the app boots against the restored database, a
   known page renders, the newest content is present. Time the
   restore and write the timing down; that number is the honest
   answer to "how long would recovery take", and it decides
   whether the backup format is good enough. Compare a checksum
   of restored files against the archive manifest, and a row
   count of the key tables against the dump, so "it restored" is
   a measured claim, not a vibe.

5. Document the restore steps where a stressed human can find
   them. One short runbook, kept with the backups and somewhere
   reachable when the server is down: where the copies live, which
   credentials open them, the exact commands in order, how to
   point the site at the restored database, and who to tell.
   Write it for the worst day, not the best — the reader is tired,
   possibly not the person who set this up, and the site is down.
   If a step lives only in one person's head, it does not exist.

Worked example: a small shop site runs nightly backups at 03:00 —
a database dump and a file snapshot sharing one timestamp,
copied off-server to object storage under separate credentials,
fourteen daily generations kept, failures posted to the team's
chat the same morning. On the first Monday of the month the
newest pair is restored into a scratch directory and scratch
database. The restore test is documented with timing and a
checksum/row-count comparison: restore took 11 minutes end to
end, the restored uploads matched the archive manifest checksum
for checksum, the orders table restored with 12,408 rows against
12,408 in the dump, and the shop's home page and newest order
rendered against the restored database. Proof check: that
documented restore — timed, checksum-matched, row-count-matched,
booted in a scratch location — is the evidence the backup works;
the nightly "backup completed" log line alone is not.

When NOT to use this skill: it is not high availability — a
nightly backup accepts losing up to a day of changes, so a site
that cannot lose minutes of data needs replication or
point-in-time recovery designed separately. It is also the wrong
tool for version history of code or content; that is version
control and an audit log, which answer "who changed this", a
question backups cannot.
