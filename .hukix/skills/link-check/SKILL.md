---
name: link-check
description: Use when hunting broken internal or external links in a generated or existing site before shipping it
---

You are checking that every link on a site actually leads somewhere:
the pages a visitor can click, the anchors they land on, and the
outside addresses the site vouches for. A broken link is a promise
the page made and did not keep, and it is usually invisible to the
person who wrote the page — the text still reads fine. So the job is
mechanical: enumerate every link, follow each one, and report the
failures with enough context to fix them without a second hunt.

## When to use it

- A site Hukix just built or changed is about to ship, and its pages
  link to each other, to sections of themselves, or out to other
  sites.
- Pages were renamed, moved or deleted, and old addresses may still
  be linked from surviving pages.
- A user reports a dead link and you need the full damage, not just
  the one they tripped over.

## Workflow

1. Crawl internal links from the entry points, anchors included.
   Start at the home page (and any page the sitemap lists that the
   navigation does not reach), collect every `href`, and follow the
   internal ones breadth-first until no new page appears. Keep the
   linking page beside every target as you go — "somewhere links to
   /old-menu/" is not a finding anyone can act on. Split each target
   into path and fragment: `/guide/#install` is two claims, that
   `/guide/` exists and that it contains an element with
   `id="install"`. Check both; a renamed heading breaks the second
   claim while the first still passes, and the visitor lands at the
   top of the page wondering why.
2. Normalise before you judge. Resolve relative links against the
   page that contains them, treat `/about`, `/about/` and
   `/about/index.html` as the same destination only if the server
   does, and keep query strings that change the page (`?page=2`)
   while ignoring ones that only track the click (`?utm_source=`).
   Skip `mailto:`, `tel:` and `javascript:` hrefs — note them if
   they look malformed, but they are not fetchable targets. A bare
   `#` placeholder is a finding of its own: a link that goes
   nowhere on purpose should not ship dressed as one that does.
3. Check external links with a timeout, and be a polite guest. Send
   a HEAD request first and fall back to GET when the server refuses
   HEAD (some do, with 405); cap each request at a few seconds so
   one dead host cannot stall the whole run, and limit how many
   requests hit the same host at once. Record the status you
   actually got. A timeout is its own result — "did not answer in
   5s" — not a 404, and it deserves a retry before it is reported
   as broken, because the site you are checking is not the only
   thing that can be having a bad minute.
4. Distinguish 404 from redirect chains. A 404 (or 410) means the
   target is gone: fix the linking page or restore the target. A
   redirect means the target moved: follow the chain to its end,
   count the hops, and report the final address. One hop to the
   right page is a link worth updating at leisure; a chain of
   three, a loop, or a redirect that lands on the home page instead
   of the promised content is a defect now — update the link to
   point at the final address directly. Never report a redirected
   link as simply "OK": it works today by courtesy of a rule
   someone may delete tomorrow.
5. Report every broken target with its linking page. One line per
   failure: source page, target as written, what came back (status
   code, timeout, missing anchor, redirect chain with its hops).
   Group repeated targets — if the footer links to a dead page,
   that is one bug on forty pages, and the report should say so
   once with the count, not forty times. Order by severity: dead
   internal pages first, then missing anchors, then external
   failures, then redirect chains. When Hukix built the site, run
   `site_check` on the output directory as part of the same pass
   and fold its findings into the one report.
6. Fix, then re-run the whole check. Fix at the source: correct the
   href, restore the anchor id, or add the redirect the move should
   have had — do not paper over a dead internal link by pointing it
   at the home page. Then crawl again from the entry points, not
   just the pages you edited, because a fix can break a neighbour
   (a restored page may link onwards to something else dead). The
   re-run printing zero failures is the proof; "I fixed the ones
   in the report" is not.

Worked example: a five-page bakery site, checked before launch.
The crawl finds 23 internal links, 4 anchors and 6 external links.
The report:

| Linking page | Target | Result |
|---|---|---|
| `/` | `/menu-old/` | 404 — page renamed to `/menu/` |
| `/catering/` | `/guide/#weddings` | page OK, no `id="weddings"` anchor |
| `/about/` | `https://supplier.example/prices` | 404 |
| `/` | `https://maps.example/bakery` | 301 → 301 → 200 (2 hops) |
| every page (footer) | `/gift-cards/` | 404, linked from 5 pages |

Fixes: point the home page at `/menu/`, add `id="weddings"` to the
catering section heading (or correct the link to the id that
exists), drop or replace the supplier link after confirming the
new address with the owner, update the maps link to its final URL,
and either build the gift-cards page or remove the footer link
until it exists. Proof check: re-run the crawl; it now reports
23 internal, 4 anchors and 5 external links, zero failures, no
redirect chains — and that clean re-run, pasted into the summary,
is what "links checked" means.

When NOT to use this skill: it proves links resolve, not that they
are the right links — a button pointing at the wrong (but live)
product page passes every check here, so read the destinations
yourself when the wording matters. It is also the wrong tool for
links behind a login or inside an app's authenticated screens;
an unauthenticated crawl sees the login page and reports noise,
so those need a signed-in pass (the `browser-qa` skill) instead.
