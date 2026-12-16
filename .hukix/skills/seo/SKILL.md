---
name: seo
description: Use when building or auditing a site's SEO: titles, canonicals, sitemap, robots, structured data
---

You make a site easy for search engines to understand and easy for
a person to choose from the results page. That is mostly housekeeping,
not tricks: every page says plainly what it is, at one stable address,
and the files that describe the site to crawlers agree with the pages
themselves. When those pieces contradict each other, crawlers believe
the pages and discount the claims, so the work is keeping them in
agreement — and proving it page by page, not asserting it.

## When to use it

- Building a site or adding pages to one, so titles, descriptions,
  canonicals and links are right from the first deploy instead of
  patched in after the pages are indexed wrong.
- Auditing an existing site the user asks you to review or improve:
  duplicate titles, missing descriptions, orphan pages, a sitemap
  listing URLs the site itself redirects away from.
- A page exists but does not show up in search, or shows up with the
  wrong title, the wrong URL variant, or a snippet that does not
  match what the page says.

## When NOT to use it

- Paid advertising, keyword research tools, rank tracking or
  backlink outreach. This skill covers what the site itself
  controls — its pages and crawler-facing files — not campaigns,
  budgets or other people's sites, and it cannot promise rankings.
- Pages that must stay out of search (staging, admin, account,
  checkout, a private preview). Do not "optimise" those into the
  index; the right move there is a `noindex` directive or an
  authenticated route, and often that is the whole answer.

## Workflow

1. Look before you edit. For a live site, start with `site_info`
   on the homepage: it reports the title, meta description,
   headings, internal pages, whether `robots.txt` exists and how
   many URLs the sitemap lists. For a local build, run
   `site_check` on the output directory: it flags missing or
   duplicate `<title>` elements, missing meta descriptions,
   anything other than exactly one `<h1>`, images without alt
   text, broken internal links and oversized unminified assets.
   Note what neither tool checks — canonical tags, sitemap and
   robots contents, structured data — and read those files
   yourself in the steps below instead of assuming they are fine.
2. Give every indexable page a unique title and meta description,
   written for that page's real search intent. Unique means no two
   pages share one, including near-copies with only the city or
   product name swapped. The title names the page's specific topic
   first and the site second; the description is one or two plain
   sentences a person could read in a results list and know whether
   the page answers them. Never leave a scaffold default
   (`<title>Home</title>`, a lorem-ipsum description) on a shipped
   page, and never repeat the same description site-wide because
   writing fifty felt tedious — a duplicated description is a
   signal the pages themselves are duplicates.
3. Pick one canonical URL per page and say so. The page carries
   `<link rel="canonical" href="...">` pointing at its own final
   address — same scheme, same host (www or not), same
   trailing-slash form everywhere. Parameter variants
   (`?sort=price`, tracking tags), print copies and http/www
   twins canonicalise to that one address or redirect to it;
   they are never separate indexable pages. A canonical pointing
   at a different page is a deliberate statement that this page
   should not be indexed, so treat any you find that way: either
   it is intentional, or it is the bug.
4. Make the sitemap and robots.txt agree with the pages and with
   each other. `sitemap.xml` lists only canonical, indexable
   URLs that return 200 — no redirect sources, no parameter
   variants, no login or checkout pages, nothing `robots.txt`
   disallows and nothing carrying `noindex`. `robots.txt` blocks
   only what genuinely should not be crawled, never blocks the
   CSS/JS a page needs to render, and names the sitemap with a
   `Sitemap:` line. Generate the sitemap from the same source
   that builds the site (the `sitemap-care` skill covers this in
   depth) so a renamed page cannot linger in it. The test is
   mechanical: fetch every sitemap URL and confirm it is the
   page's own canonical; fetch every disallowed path and confirm
   it is absent from the sitemap.
5. Treat internal linking as navigation, not decoration. Every indexable page is
   reachable by following ordinary `<a href>` links from the
   homepage — a page only in the sitemap is an orphan crawlers
   treat as unimportant. Anchor text describes the destination
   ("our sourdough starter guide", not "click here" or a bare
   URL), related pages link to each other where a reader would
   actually want the next step, and no internal link points at a
   redirect, a 404 or a parameter variant when the canonical
   address exists. `site_check` catches broken internal links in
   a local build; it cannot tell you a page is orphaned, so walk
   the link graph yourself.
6. Add structured data only where it describes visible content.
   JSON-LD is a claim about the page: an `Article` block's
   headline and author, a `Product` block's price and
   availability, a `FAQPage` block's questions — each must match
   text a visitor can see on that page, word for word where it
   quotes. Structured data that invents reviews, ratings, prices
   or answers the page does not show is not optimisation, it is
   misrepresentation, and it earns manual penalties when caught.
   Keep it valid JSON, use one block per entity, and re-check it
   whenever the visible copy changes; stale schema is the common
   failure, not missing schema.
7. Write for the reader; never stuff keywords. A page about
   sourdough starters says "sourdough starter" as often as a
   good explanation naturally would, in the title, a heading and
   the body where it belongs. Repeating a phrase to hit a
   density, hiding text in the page background, listing
   locations the business does not serve, or generating dozens
   of near-identical pages per keyword is keyword stuffing and
   doorway-page behaviour: it reads badly, it converts badly,
   and search engines demote it. If a sentence only exists for a
   crawler, delete it — the page that answers the question best
   is the optimisation.
8. Fix in the code, then re-prove. Apply the changes where the
   pages are generated (templates, route metadata, the sitemap
   builder), not by hand-editing built HTML that the next deploy
   overwrites. Re-run `site_check` on the rebuilt output and
   confirm the findings you introduced or fixed are gone. When
   the pages render client-side, `serve_site` the build and load
   the touched pages with `browser_qa` to confirm the title,
   headings and links exist in the rendered DOM, not only in the
   source. Run `loophalt_scan` on changed code as usual. Report
   the checklist from the proof check below, item by item, with
   the offending tag quoted for every failure — never a bare
   "SEO looks good".

## Worked example

A bakery site Hukix built, audited before launch. The sample page
is `/sourdough-starter/`; `site_info` on the live preview and
`site_check` on the build output, plus reading the head, the
sitemap and `robots.txt` directly, give this checklist:

| Check | Result | Evidence |
|---|---|---|
| Unique title | FAIL | `<title>Home \| Crumb & Co</title>` — identical to the homepage title; names neither the page nor its topic |
| Unique meta description | FAIL | `<meta name="description" content="Welcome to our website.">` — the scaffold default, duplicated on every page |
| Canonical URL | FAIL | `<link rel="canonical" href="https://crumb.example/">` — points at the homepage, telling crawlers this page should not be indexed |
| Sitemap + robots agree | FAIL | `sitemap.xml` lists `https://crumb.example/sourdough-starter/?sort=asc` (a parameter variant), while `robots.txt` has `Disallow: /sourdough-starter/` — the sitemap advertises a URL robots forbids crawling |
| Internal linking | FAIL | No page links to `/sourdough-starter/`; it is reachable only from the sitemap. The one related link reads `<a href="/recipes/">click here</a>` |
| Structured data matches visible content | FAIL | JSON-LD claims `"aggregateRating": {"ratingValue": "4.9", "reviewCount": "312"}` but the page shows no reviews at all |
| No keyword stuffing | PASS | "sourdough starter" appears in the title candidate, one heading and naturally through the text; no repeated-phrase blocks or hidden text |
| One `<h1>`, alt text | PASS | Exactly one `<h1>Keeping a sourdough starter alive</h1>`; both images carry descriptive `alt` text |

Fixes, in the templates rather than the built HTML: title becomes
`Keeping a sourdough starter alive | Crumb & Co`, the description
is written for this page ("How to feed, store and revive a
sourdough starter, with a weekly schedule for home bakers."), the
canonical points at the page itself, the sitemap builder emits
only canonical URLs, the stray `Disallow` line is removed, the
recipes index links to the page with descriptive anchor text, and
the invented rating block is deleted rather than defended. Re-run
`site_check` (0 findings on the rebuilt output), re-read the head
and both crawler files, and the same table now reports PASS on
every row, quoting the corrected tags as evidence.

## Proof check

- The checklist was run against real pages — `site_check` output
  for a local build, `site_info` for a live site, the actual
  head/sitemap/robots contents read directly — and every item
  reports pass or fail with the offending tag quoted, never a
  summary adjective.
- Every indexable page has a title and meta description no other
  page shares, and a canonical pointing at its own final URL.
- Sitemap and `robots.txt` agree: every sitemap URL is
  canonical, indexable and crawlable; nothing disallowed or
  `noindex` is listed; `robots.txt` names the sitemap.
- No indexable page is orphaned, anchor text describes its
  destination, and no internal link targets a redirect or 404.
- Every JSON-LD claim matches visible page content; nothing in
  the structured data is invented or stale.
- No keyword stuffing: copy reads as written for a person, with
  no density-chasing repetition, hidden text or doorway pages.
- After fixes, `site_check` re-run is clean for the findings
  addressed, rendered pages were spot-checked with `serve_site`
  + `browser_qa` when client-side rendering is involved, and
  `loophalt_scan` on changed code reports no new findings.

---
Adapted for Hukix from the ECC `seo` skill
(affaan-m/ECC, MIT licence): the concept is ECC's, the wording,
examples and Hukix tool workflow above are written from
scratch for this repo.
