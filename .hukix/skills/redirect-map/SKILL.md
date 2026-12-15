---
name: redirect-map
description: Use when planning or reviewing URL redirects for a site move, rename or restructure
---

You are building or reviewing a redirect map: the table that sends
every old URL to its new home when a site moves, renames pages or
restructures. Done well, visitors and search engines land exactly
where they meant to go and nothing that earned links or rankings is
lost. Done badly, chains of hops slow every arrival, loops strand
people entirely, and old pages quietly 404 while the map claims
otherwise.

1. One hop from old to final. Every entry points straight at the
   final live URL, never at another redirect. When a page moves
   twice, update the original entry to the newest destination instead
   of adding a second hop — chains (`/a` → `/b` → `/c`) waste crawl
   budget, add latency, and eventually a browser or crawler gives up
   and treats the URL as dead. The map is a function from old to
   final, and "final" means a page that answers 200.

2. 301 for permanent moves. A page that has moved for good answers
   `301 Moved Permanently` (or 308, its method-preserving sibling),
   which passes ranking signals to the new URL and tells browsers to
   update bookmarks. Reserve 302/307 for genuinely temporary moves —
   a maintenance page, a short-lived campaign — because a temporary
   redirect left in place for a year keeps the old URL indexed and
   splits signals between the two. Never use meta-refresh or
   JavaScript redirects for a move; crawlers handle them poorly and
   visitors see a flash of the wrong page.

3. Keep the redirect table in version control. The map is code:
   one reviewed file (the server config, a routes table, a CSV the
   deploy turns into rules) that changes through the same review as
   everything else, with a note per batch saying why the move
   happened. A map scattered across a CMS plugin, a CDN panel and
   someone's memory cannot be audited, and the first person to ask
   "why does this URL go there?" gets silence. Version control also
   gives you the diff when a redirect suddenly points somewhere new.

4. Check for loops and chains mechanically. Before shipping, run
   the whole map through a check, not a spot test: follow each entry
   and assert it reaches a 200 in exactly one hop, assert no entry's
   destination is another entry's source (a chain), and assert no
   cycle exists (`/a` → `/b` → `/a` is a loop that browsers abort
   with an error page). Include the variants people actually type —
   trailing slash or not, `www` or not, `http` or `https`, upper-case
   paths — and make each land in one hop too, not via a host redirect
   followed by a path redirect.

5. Update internal links to point at final URLs. Redirects are for
   arrivals from outside — bookmarks, other sites, search results.
   Your own navigation, body links, canonical tags and sitemap must
   link directly to the new addresses; a site that links to its own
   redirects is telling crawlers the old URLs still matter and
   paying a hop on every internal click. After the map ships, crawl
   the site and treat any internal link that answers with a redirect
   as a bug to fix at the source.

6. Map pages to their real equivalents, not the homepage. Each old
   URL goes to the new page that serves the same intent — the renamed
   product to its new product page, the merged article to the article
   that absorbed it. Dumping everything unmatched on the homepage
   reads as a soft-404 to search engines and strands visitors who
   wanted a specific thing. Where nothing equivalent exists, let the
   URL answer an honest 404 (with a helpful error page) rather than
   faking a destination; a truthful 404 is recoverable, a misleading
   redirect is not.

7. Watch the old URLs after launch. For the weeks after a move,
   check server logs and Search Console for old URLs still being hit
   and answering 404 — those are entries the map missed, usually
   deep pages nobody remembered. Add them to the table in version
   control, one hop to their final home, and re-run the chain/loop
   check over the whole map each time.

Worked example: a shop renames `/products/sourdough-loaf/` to
`/bakery/sourdough/` and merges `/about-us/` and `/our-story/` into
`/about/`. The map in version control gains three entries —
`/products/sourdough-loaf/` → `/bakery/sourdough/`,
`/about-us/` → `/about/`, `/our-story/` → `/about/`, all 301 — and
the navigation, canonical tags and sitemap are updated to the new
addresses in the same change. Proof check: a script loads the map,
follows every entry, and reports each chain length and status; it
shows one hop and a final 200 for all three, no destination that is
itself a redirect source, and no loop — and `curl -sI` on an old URL
shows a single `301` with `Location:` pointing straight at the final
page.

When NOT to use this skill: redirects do not fix a page that should
simply be deleted or a URL that never existed — those deserve an
honest 404, not an invented destination. It is also the wrong tool for
moving visitors between languages or regions based on who they are;
that is content negotiation or a language switcher, and forcing it
through permanent redirects traps people in the wrong version.
