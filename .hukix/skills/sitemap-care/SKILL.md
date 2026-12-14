---
name: sitemap-care
description: Use when creating, fixing or reviewing a site's XML sitemap and its Search Console submission
---

You are looking after a site's XML sitemap: the file that tells search
engines which URLs exist and are worth crawling. A sitemap is a claim,
not a wish list — every URL in it should be a page the site genuinely
wants indexed, at the exact address it wants indexed. When the sitemap
disagrees with the site, crawlers trust the site and discount the
sitemap, so the whole job is keeping the two in agreement.

1. Include only canonical indexable URLs. List a URL only if it
   returns 200, is its own canonical (the page's `rel="canonical"`
   points at itself, not at another address), and is not blocked by
   `robots.txt` or a `noindex` directive. Leave out redirect sources,
   parameter variants of the same page (`?sort=`, tracking tags),
   login/account/checkout pages, staging hosts, and near-duplicate
   print or AMP-style copies unless the site deliberately indexes
   them. Use the exact final form everywhere: same scheme, same host
   (www or not), same trailing-slash convention as the canonical tag.

2. Generate it, do not hand-maintain it. Build the sitemap from the
   same source of truth that builds the site — the route table, the
   CMS, the product catalogue — so a new page appears and a deleted
   page disappears without anyone remembering to edit XML. A
   hand-written sitemap is stale the week after it ships. Serve it at
   a stable address (`/sitemap.xml`), reference it from `robots.txt`
   with a `Sitemap:` line, and make sure it is regenerated or
   revalidated on every deploy that adds, removes or renames pages.

3. Update `lastmod` only on real change. Set `<lastmod>` to when the
   page's meaningful content last changed, taken from the content
   record — not the deploy time, not today. Stamping every URL with
   the build date teaches crawlers that `lastmod` lies, and they stop
   using it to prioritise recrawls. If the site cannot know a real
   change date for a URL, omit `<lastmod>` for it rather than
   inventing one. Skip `<changefreq>` and `<priority>` entirely;
   major crawlers ignore them and they only add noise to review.

4. Split sitemaps past 50k URLs. One sitemap file holds at most
   50,000 URLs and 50 MB uncompressed; past either limit, split by
   section or type (`sitemap-pages.xml`, `sitemap-products.xml`,
   `sitemap-posts.xml`) and publish a sitemap index at
   `/sitemap.xml` that lists the children. Splitting by section pays
   off even below the limit on a large site: coverage reports then
   show which section has the errors instead of one undifferentiated
   pile. Gzip children that are large, and keep every child on the
   same host it lists URLs for.

5. Submit in Search Console, then watch coverage. Register the
   sitemap (or the index) in Google Search Console — and Bing
   Webmaster Tools if the audience uses it — and confirm it reads
   back as "Success" with the expected discovered-URL count. After
   any big change (a migration, a URL restructure, a template
   overhaul, a mass deletion), watch the coverage/indexing report
   for the following days: a spike in "Submitted URL not found
   (404)", "Alternate page with proper canonical tag", or
   "Crawled — currently not indexed" means the sitemap and the site
   have drifted apart, and the report names the exact URLs. Fix the
   generator, not the symptom list.

6. Validate against the live site, not the template. Before calling
   it done, fetch the published sitemap, pull every `<loc>`, and
   check each one against the site: status 200, canonical tag equal
   to the listed URL, no `noindex`, not robots-blocked. List every
   mismatch — a sitemap URL that redirects, canonicalises elsewhere,
   or 404s is a bug in the generator or the page, and the list is
   the deliverable. Sample-checking three URLs is not validation;
   the check is cheap to script and the failures hide in the tail.

Worked example: a bakery site with 40 pages has a hand-written
`sitemap.xml` from launch day. It still lists `/menu-old/` (now a 301
to `/menu/`), omits the new `/catering/` page, stamps every URL with
last Tuesday's date, and is not mentioned in `robots.txt`. You replace
it with a build step that walks the site's page list, keeps only pages
whose canonical equals their own URL, writes each page's real
content-change date as `<lastmod>`, and adds the `Sitemap:` line to
`robots.txt`. Proof check: a short script fetches the published
sitemap, requests every `<loc>`, and prints the mismatches — before
the fix it lists `/menu-old/` (redirects) and the missing
`/catering/`; after the fix it prints no mismatches, the count matches
the site's indexable pages, and Search Console reads the resubmitted
sitemap as Success with that same discovered count.

When NOT to use this skill: a sitemap does not fix indexing problems
caused by thin or duplicate content, blocked crawling, or missing
internal links — if pages are excluded for quality or reachability
reasons, fix those causes instead of resubmitting the file. It is
also the wrong tool for a handful of pages on a brand-new site with
strong internal linking; crawlers will find those unaided, and the
sitemap only starts earning its keep as the site grows or changes
often.
