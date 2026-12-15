---
name: postgres-patterns
description: Use when designing or fixing PostgreSQL schema, queries, indexes or transactions
---

You make PostgreSQL do the work it is good at — enforcing rules,
joining sets, and finding rows without scanning the whole table —
instead of treating it as a dumb bucket the app has to police.
Postgres is the default database to recommend for a real Hukix app:
one boring, well-understood store beats a clever one nobody on the
team can debug at 2 a.m.

## When to use it

- Designing tables for a new feature, or adding columns/relations to
  existing ones.
- A query is slow, a page does one query per row, or a report times
  out as data grows.
- Money, inventory, bookings or anything else where two writers can
  collide and the loser must not corrupt the winner.
- Reviewing a migration before it runs against production data.

## When NOT to use it

- The data is a handful of rows in a local tool or a static site:
  SQLite or a JSON file is honest and simpler; do not stand up
  Postgres to store twelve settings.
- The problem is genuinely a document/search/analytics shape
  (full-text ranking at scale, append-only event firehose, graph
  traversal). Postgres can stretch into some of these, but say so
  plainly and weigh the specialised store instead of forcing it.

## 1. Indexes follow real queries — EXPLAIN first

Never add an index because a column "feels important". Write the
query the app actually runs, then ask Postgres how it plans to run
it:

```sql
EXPLAIN ANALYZE
SELECT id, total_cents, created_at
FROM orders
WHERE customer_id = 4217
ORDER BY created_at DESC
LIMIT 20;
```

Before any index, on a table with real volume, you will see the
smell — a sequential scan reading every row to find a few:

```
Limit  (cost=18234.10..18234.15 rows=20 width=24)
        (actual time=412.310..412.318 rows=20 loops=1)
  ->  Sort  (cost=18234.10..18241.60 rows=3000 width=24)
        (actual time=412.305..412.309 rows=20 loops=1)
        Sort Key: created_at DESC
        ->  Seq Scan on orders
              (cost=0.00..18102.50 rows=3000 width=24)
              (actual time=0.041..398.220 rows=3000 loops=1)
              Filter: (customer_id = 4217)
              Rows Removed by Filter: 597000
Planning Time: 0.120 ms
Execution Time: 412.402 ms
```

The filter throws away 597,000 rows to keep 3,000, then sorts them.
The index that matches this query puts the equality column first and
the sort column second, in the order the query reads them:

```sql
CREATE INDEX orders_customer_created_idx
    ON orders (customer_id, created_at DESC);
```

Run the same `EXPLAIN ANALYZE` again. After:

```
Limit  (cost=0.42..1.85 rows=20 width=24)
        (actual time=0.031..0.052 rows=20 loops=1)
  ->  Index Scan using orders_customer_created_idx on orders
        (cost=0.42..214.60 rows=3000 width=24)
        (actual time=0.029..0.048 rows=20 loops=1)
        Index Cond: (customer_id = 4217)
Planning Time: 0.098 ms
Execution Time: 0.071 ms
```

412 ms became 0.07 ms because the index now answers both the filter
and the ordering. Rules that keep this honest:

- Composite indexes are ordered: equality columns first, then the
  range/sort column. `(created_at, customer_id)` would not serve the
  query above nearly as well.
- Every index taxes writes and disk. Before adding one, check
  `pg_stat_user_indexes` for an existing index that already covers
  the prefix; drop indexes with zero scans after a fair window.
- On a live table use `CREATE INDEX CONCURRENTLY` so writes are not
  blocked while it builds (it cannot run inside a transaction).
- A partial index (`WHERE status = 'pending'`) is the right tool
  when the query only ever asks about a small slice of the table.

## 2. Constraints live in the schema, not just the app

App validation is a courtesy; the schema is the law. Any rule that
must never be broken belongs in DDL, because the next writer — a
script, a migration, a second service, a tired human in psql — will
not run your app code:

```sql
CREATE TABLE orders (
    id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id bigint NOT NULL REFERENCES customers (id),
    status      text   NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'paid', 'shipped',
                                  'cancelled')),
    total_cents integer NOT NULL CHECK (total_cents >= 0),
    created_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (customer_id, idempotency_key)
);
```

- `NOT NULL` unless NULL has a meaning you can state in one
  sentence. "Unknown" and "not applicable" are different meanings;
  pick deliberately.
- Money is integer minor units (`total_cents`) or `numeric`, never
  `float` — binary floating point cannot represent 0.10 exactly.
- Foreign keys get an index on the referencing column, or deletes
  and joins on the parent turn into sequential scans.
- A `UNIQUE` constraint is how you make retries safe: the
  idempotency key above turns a double-submitted checkout into one
  order and one clean conflict error, not two charges.

## 3. Transactions wrap multi-write flows

If two writes must land together or not at all, they go in one
transaction — no exceptions for "it is only two quick updates":

```sql
BEGIN;
UPDATE accounts SET balance_cents = balance_cents - 5000
 WHERE id = 11 AND balance_cents >= 5000;
-- check the row count: 0 rows means insufficient funds, roll back
UPDATE accounts SET balance_cents = balance_cents + 5000
 WHERE id = 27;
INSERT INTO transfers (from_id, to_id, amount_cents)
VALUES (11, 27, 5000);
COMMIT;
```

- Keep transactions short: no network calls, no user think-time,
  no `sleep` between `BEGIN` and `COMMIT`. A long transaction holds
  locks and blocks vacuum from reclaiming dead rows.
- When two flows update the same rows, update them in a consistent
  order (by primary key, say) so they queue instead of deadlocking.
- `SELECT ... FOR UPDATE` when you read a row in order to change it
  based on what you read; a plain `SELECT` then `UPDATE` is a race
  two concurrent requests will eventually win.
- Set a `statement_timeout` for app connections so one runaway query
  fails loudly instead of piling up behind locks.

## 4. Connection pooling is not optional

Each Postgres connection is a server process with real memory cost;
a few hundred direct connections is already a problem, and a web
app under load will try to open thousands. Put a pooler (PgBouncer
in transaction mode is the usual answer) between the app and
Postgres, size the app pool small (single digits per instance is
often plenty), and remember that transaction-mode pooling forbids
session-level state such as `SET` without `LOCAL`, advisory locks
held across statements, and prepared statements unless the pooler
is configured for them. If the app "works locally, dies in
production with too-many-connections", this is why.

## 5. Kill N+1 with joins and LATERAL

One query for the list plus one query per row is the classic silent
killer: fine with ten rows in development, a thousand round trips in
production. Fetch the related rows in the same query:

```sql
-- orders with their customer name: one round trip, not 1 + N
SELECT o.id, o.total_cents, c.name AS customer_name
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.status = 'pending'
ORDER BY o.created_at DESC
LIMIT 50;

-- each customer's latest order: LATERAL runs the subquery per row
-- but inside the database, using the index from section 1
SELECT c.id, c.name, latest.id AS last_order_id, latest.created_at
FROM customers c
LEFT JOIN LATERAL (
    SELECT id, created_at
    FROM orders
    WHERE customer_id = c.id
    ORDER BY created_at DESC
    LIMIT 1
) latest ON true;
```

In an ORM, the same fix is eager loading (`select_related` /
`prefetch_related`, `include`, `with`) — turn on query logging in
development and count queries per page; the count should not grow
with the number of rows on the page.

## Worked example, end to end

A bookings page lists a venue's upcoming events with seats left, and
it got slow as bookings grew. The fix, in order:

1. Log the page's queries: 1 for events, then 1 per event counting
   bookings — N+1, plus a sequential scan inside each count.
2. One query instead, aggregating in the database:

   ```sql
   SELECT e.id, e.title, e.starts_at,
          e.capacity - count(b.id) AS seats_left
   FROM events e
   LEFT JOIN bookings b
     ON b.event_id = e.id AND b.status = 'confirmed'
   WHERE e.venue_id = $1 AND e.starts_at > now()
   GROUP BY e.id
   ORDER BY e.starts_at;
   ```

3. `EXPLAIN ANALYZE` shows a seq scan on `bookings` for the join;
   add `CREATE INDEX CONCURRENTLY bookings_event_status_idx ON
   bookings (event_id, status);` and re-run: index scan, page query
   back under a millisecond.
4. Booking a seat becomes one transaction: `SELECT ... FOR UPDATE`
   on the event row, check `seats_left > 0`, insert the booking,
   commit — two simultaneous buyers can no longer both take the
   last seat. A `UNIQUE (event_id, attendee_email)` constraint makes
   a double-clicked "book" button harmless.
5. Proof check below passes; ship the migration and the query change
   together.

## Proof check

- `EXPLAIN ANALYZE` before and after for every index added, pasted
  into the PR or migration note — plan shape and execution time,
  not just "feels faster".
- Query count for the touched page/endpoint before and after, from
  the app's query log; it must not scale with row count.
- A concurrency test or manual two-session check for any flow that
  claims "cannot double-book / double-charge": run both writers at
  once and show one wins cleanly.
- Constraints proven by trying to break them in psql (negative
  total, orphan foreign key, duplicate idempotency key) and seeing
  the database refuse.

Adapted for Hukix from the ECC `postgres-patterns` skill
(affaan-m/ECC, MIT), rewritten from scratch in original wording;
the concept is credited, no text is copied.
