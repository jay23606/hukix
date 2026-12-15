---
name: seo-basics
description: Use when building or reviewing titles, descriptions, canonical URLs, crawler access and share previews for public pages
---

## Workflow

1. List the public routes the site wants indexed and their final HTTPS URLs. Check the response and rendered page. Each indexable page should return `200`, explain a distinct topic and have one descriptive title and one page-specific meta description. Fix shared template defaults when individual pages repeat them.
2. Use one absolute `rel="canonical"` in the HTML head. Point an indexable page to its final URL and genuine duplicates to the preferred page. When both the delivered HTML and the rendered head specify a canonical, verify that they agree. Check that internal links and the sitemap use the same host, path and trailing slash as the target. Follow redirects and confirm the canonical target returns `200` and permits indexing.
3. Build the sitemap from the indexable route list. Omit redirects, duplicate URLs and pages with an applicable `noindex` directive in a robots meta tag or an `X-Robots-Tag` header. Read the published `robots.txt` for the applicable crawler group. Confirm the group can fetch each indexable page and the CSS and JavaScript the page needs to render. Also fetch those assets to verify they return `200`. A crawler needs access to a page to read its `noindex` directive. Use authentication for private pages.
4. Read the Open Graph tags in the delivered HTML. Use the same page topic for `og:title`, `og:description` and the visible content. Set `og:url` to the canonical and choose an accurate `og:type`. Fetch the absolute `og:image` URL anonymously and check that its content is an image relevant to the page. On sites that stream metadata, check the response to the intended share crawler too. Inspect a real share preview if the platform provides one.
5. Run Hukix `site_check` on the built directory to find local title, description and link defects. After deployment, check the evidence that depends on HTTP or the rendered page. Record each final URL, the exact tags and any coverage gaps. Repeat after fixing the page template or routing rule.

## Worked example

A fictional bicycle workshop has a home page and a separate repairs page. The home page title is `Cedar Bikes workshop` with the description `Find our workshop hours and plan a visit.` The repairs page uses the following head and a visible heading of `Bike repairs`.

```html
<title>Bike repairs | Cedar Bikes</title>
<meta name="description" content="See the repairs we offer and how to book a workshop visit.">
<link rel="canonical" href="https://cedar-bikes.example/repairs/">
<meta property="og:title" content="Bike repairs | Cedar Bikes">
<meta property="og:description" content="See the repairs we offer and how to book a workshop visit.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://cedar-bikes.example/repairs/">
<meta property="og:image" content="https://cedar-bikes.example/assets/repair-bench.jpg">
<meta property="og:image:alt" content="A bicycle on the repair stand at Cedar Bikes">
<link rel="stylesheet" href="/assets/site.css">
<script defer src="/assets/site.js"></script>
```

The home page canonical is `https://cedar-bikes.example/`. A legacy `/service/` URL redirects to `/repairs/`. This is the resulting sitemap.

```xml
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://cedar-bikes.example/</loc></url>
  <url><loc>https://cedar-bikes.example/repairs/</loc></url>
</urlset>
```

`robots.txt` allows the pages and their assets and points crawlers to the sitemap.

```text
User-agent: *
Disallow:
Sitemap: https://cedar-bikes.example/sitemap.xml
```

### Proof check

Repeat this check on the actual deployed host. Capture the same evidence as in the repairs example.

- Fetch `/service/` and record its redirect to `/repairs/`. The repairs page returns `200` with its visible `Bike repairs` heading and no applicable `noindex` directive in the delivered HTML, rendered page or response headers.
- Read `<title>` and `<meta name="description">` once each. Compare the displayed title and description in the example with those on the home page to confirm both are distinct.
- Read `<link rel="canonical">` once, with `href="https://cedar-bikes.example/repairs/"`. Confirm the rendered head has the same value and that both sitemap entries resolve to their own canonical URLs.
- Check that the rules allow `/repairs/`, `/assets/site.css` and `/assets/site.js`. The two assets return `200` without signing in.
- Read `og:title`, `og:description` and `og:type` exactly as in the head above. `og:url` matches the canonical. Fetch `og:image` and confirm the response is a JPEG of the repair stand. Check that `og:image:alt` describes what is in the preview.

These checks establish the site's signals. Use URL Inspection when you need to know whether Google indexed the page or selected a different canonical.

## Scope limits

Use `redirect-map` for planning URL migrations and `sitemap-care` for sitemap coverage or indexing investigations. Keep search metadata work focused on public pages. Protecting private routes belongs in the authorization layer.

[Google's JavaScript SEO guide](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) · [Sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Robots metadata and headers](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) · [Open Graph protocol](https://ogp.me/) · [Next.js streaming metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images#streaming-metadata)
