---
name: database-migrations
description: Use when adding, changing or reviewing a database migration or schema change
---

You change a live schema with zero downtime, without breaking the code that is running
against it right now. A migration is not just DDL: it is a sequence
of deploys, each of which must work with both the schema before it
and the schema after it, because during a rollout old and new code
run side by side.

1. Use expand-migrate-contract for anything that is not purely
   additive. Split one logical change into three deploys:
   **Expand** — add the new shape alongside the old (a new nullable
   column, a new table, a new index) and ship code that writes both
   shapes but still reads the old one. **Migrate** — backfill the
   new shape from the old (step 3), then ship code that reads the
   new shape and still writes both. **Contract** — only once no
   running code touches the old shape, drop it in its own migration.
   Renaming a column is the classic trap: a bare `RENAME COLUMN`
   breaks every old instance still selecting the old name, so rename
   becomes add-new, dual-write, backfill, switch reads, drop-old.
   The same applies to changing a column's type, splitting a table,
   and tightening a constraint (`NOT NULL`, a new `CHECK`, a unique
   index): add it in a form existing rows already satisfy, clean the
   data, then enforce it.

2. Make every migration reversible, and write the `down` before you
   ship the `up`. The down migration restores the previous schema
   shape: drop what the up added, in reverse order (index before
   column, column before table). Say out loud what a rollback loses:
   dropping a column the up added loses only derived data, but
   rolling back a contract step cannot resurrect a dropped column's
   values — that is exactly why contract ships last, alone, after
   the new shape has proven itself. If a step truly cannot be
   reversed (a destructive data transform with no inverse), the down
   must fail loudly with an explanation instead of silently doing
   nothing, and the PR must name the restore-from-backup plan.

3. Backfill in batches, never in one giant `UPDATE`. A single
   statement over a big table holds locks and bloats the transaction
   log for its whole run; instead walk the primary key in bounded
   ranges, commit between batches, and make each batch idempotent
   (only touch rows still needing the new value) so a crashed
   backfill can simply be re-run. Pause or slow down if replication
   lag or lock waits climb — the backfill is background work, the
   live traffic is not. Keep the backfill out of the DDL migration
   itself when the framework allows it: schema change first, data
   movement as its own resumable job.

4. Never edit a shipped migration. Once a migration has run
   anywhere you do not fully control — production, a teammate's
   machine, a released scaffold — its file is history. Editing it
   makes environments disagree about what "version N" means, and
   most runners checksum applied migrations and will refuse or,
   worse, silently diverge. Fix forward instead: add a new
   migration that corrects the previous one. The only safe edit is
   to a migration that has never left your own working copy.

5. Test the rollback, not just the apply. On a scratch database:
   load a small fixture with realistic rows (including NULLs and
   edge cases), run `up`, assert the new shape and the backfilled
   values, run `down`, and assert the schema and the original data
   are back exactly. Then run `up` again — a migration that cannot
   be re-applied after its own rollback will strand a real rollback
   halfway. Also check the application test suite against the
   expanded-but-not-contracted schema, since that is the state old
   and new code share during the rollout.

Worked example: normalise user emails for case-insensitive lookup.
The expand step adds `email_lower`, backfills it in batches, and
indexes it; the contract step (dropping reliance on raw `email`,
or a later unique index) ships separately once reads have switched.
This up/down pair runs as-is against scratch SQLite:

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)",
               [(1, "Ada@Example.com"), (2, "GRACE@example.com"),
                (3, None)])

def up(db):
    # Expand: new nullable column beside the old one.
    db.execute("ALTER TABLE users ADD COLUMN email_lower TEXT")
    # Migrate: backfill in bounded, idempotent batches by id.
    last = 0
    while True:
        rows = db.execute(
            "SELECT id FROM users WHERE id > ? AND email_lower IS NULL"
            " AND email IS NOT NULL ORDER BY id LIMIT 2",
            (last,)).fetchall()
        if not rows:
            break
        for (row_id,) in rows:
            db.execute(
                "UPDATE users SET email_lower = lower(email)"
                " WHERE id = ?", (row_id,))
        last = rows[-1][0]
        db.commit()
    db.execute(
        "CREATE INDEX idx_users_email_lower ON users (email_lower)")

def down(db):
    # Reverse order: index first, then the column it covers.
    db.execute("DROP INDEX idx_users_email_lower")
    db.execute("ALTER TABLE users DROP COLUMN email_lower")

up(db)
print(db.execute(
    "SELECT id, email_lower FROM users ORDER BY id").fetchall())
down(db)
print([r[1] for r in db.execute("PRAGMA table_info(users)")])
print(db.execute("SELECT * FROM users ORDER BY id").fetchall())
up(db)  # re-apply after rollback must also work
print(db.execute(
    "SELECT count(*) FROM users WHERE email_lower IS NOT NULL"
).fetchone()[0])
```

It prints the backfilled lower-case emails (the `NULL` row stays
`NULL`), then the original two-column schema with the original rows
intact after `down`, then `2` after re-applying `up`. Note what the
rollback loses: only the derived `email_lower` values, which the
backfill can always recompute — no source data is destroyed in
either direction.

Proof check: run the example above with `python3` and confirm all
three outputs; then, for a real change, run the project's own
migration tool up, down and up again against a scratch copy of the
schema (never production), run the project tests at the expanded
state, and `loophalt_scan` on the files you touched. In this repo,
also run `python3 -m unittest tests.selftest` so the shipped-skill
loader test stays green.

When NOT to use this skill: a brand-new database with no deployed
code and no data worth keeping does not need expand-migrate-contract
— just edit the initial schema and recreate it. It is also the
wrong tool for one-off data fixes that change no schema (write a
reviewed, batched script with its own audit trail instead), for
choosing a database or modelling a new domain (that is schema
design, e.g. `postgres-patterns`), and as a substitute for a backup:
a tested rollback is not a restore plan for data loss.

---

Adapted for Hukix from the ECC `database-migrations` skill
(affaan-m/ECC, MIT licence), rewritten from scratch in original
wording; ECC is credited as the inspiration, no ECC text is copied.
