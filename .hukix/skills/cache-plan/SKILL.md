---
name: cache-plan
description: Use when deciding what a site caches, for how long, and what clears it
---

You are writing a cache plan for a website or web app. Caching is
a promise that a stored copy is still true; every entry in the
plan needs a reason it can be trusted and a named event that
breaks it. If you cannot state when a cached thing becomes
wrong, you are not ready to cache it.

1. Inventory before headers. List what the site actually serves:
   fingerprinted assets (JS, CSS, fonts, images), HTML pages,
   API responses, and anything per-user. For each, note who may
   see it (everyone, or one signed-in person), how often it
   changes, and what a stale copy costs — a wrong price and a
   slightly old blog index are not the same failure.

2. Cache static assets aggressively, with hashed names. Put a
   content hash in the filename (`app.9f31c2.js`) so a changed
   file is a new URL, then serve it with a long TTL and
   `Cache-Control: public, max-age=31536000, immutable`. The
   invalidation trigger is the deploy itself: new hash, new
   URL, old copy simply stops being referenced. Never give a
   long TTL to an unhashed name — you will be begging users to
   hard-refresh.

3. Cache pages by freshness need, not by habit. A marketing page
   that changes weekly can sit in a shared cache for minutes to
   hours; a page showing stock, prices or a balance needs a
   short TTL, stale-while-revalidate, or no shared caching at
   all. Prefer a short TTL plus background revalidation over a
   long TTL you have to purge perfectly: bounded staleness you
   chose beats unbounded staleness you discover.

4. Never cache private or authenticated responses publicly. Any
   response that depends on who is asking — account pages,
   carts, dashboards, anything with a `Set-Cookie` — gets
   `Cache-Control: private, no-store` (or at most a private,
   short browser cache), and must never land in a shared/CDN
   cache where the next visitor could be served someone else's
   page. Check the `Vary` header too: if the response changes
   with `Accept-Language` or a cookie, either vary on it or do
   not share the cache entry.

5. State the invalidation trigger for every cached thing. Each
   row of the plan names the event that clears or replaces it:
   deploy (new hash), content publish (purge that URL and its
   listings), price/stock change (purge or short TTL), user
   sign-out (private entries dropped), manual purge as the
   documented escape hatch. "It expires eventually" is a TTL,
   not a trigger — write both down.

6. Prove it with response headers, not intentions. Fetch each
   resource twice and read `Cache-Control`, `Age`, and the
   CDN's hit/miss header; confirm a private page is a miss (or
   `no-store`) for a second, different session, and that
   publishing a change actually replaces the cached copy
   within the stated trigger.

## Worked example

A small shop site, cache table:

| Resource | Cache | TTL | Invalidation trigger |
| --- | --- | --- | --- |
| `/assets/app.9f31c2.js`, fonts, product photos | public, immutable | 1 year | deploy mints a new hash |
| Home and category pages | shared (CDN) | 10 min, stale-while-revalidate 1 h | product publish/edit purges the URL |
| Product page (price + stock) | shared | 60 s | price/stock change purges; TTL bounds the rest |
| `/account`, `/cart`, checkout | private, no-store | none | sign-out; never shared |
| Search results | shared, vary on query | 5 min | catalogue publish purges |

Checking it: two requests for the home page show `Age` rising
and a CDN hit; editing a product price and re-fetching shows
the new price after the purge; requesting `/account` with a
second session returns that session's own page with
`Cache-Control: private, no-store`, never the first user's.

## Proof check

- Every resource class has a row: cache scope, TTL, and a named
  invalidation trigger.
- Hashed assets carry the long immutable TTL; nothing unhashed
  does.
- A private/authenticated response is `private, no-store` and
  a second session never receives the first session's copy.
- Publishing a change replaces the cached copy via the stated
  trigger, verified by re-fetching, not assumed.

## When NOT to use

- The site is tiny and uncached pages are already fast: a cache
  plan adds invalidation bugs to buy speed nobody needs.
- Correctness is regulated or safety-critical (medical, legal,
  financial records): default to no shared caching and get a
  specialist review instead of tuning TTLs.
