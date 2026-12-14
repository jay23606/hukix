---
name: schema-markup
description: Use when adding or reviewing structured data (JSON-LD schema) on a site's pages
---

You are adding or reviewing structured data: the machine-readable
description of a page, usually JSON-LD in a
`<script type="application/ld+json">` block, that tells search engines
what the page is about in typed fields instead of prose. The markup is
a promise about the page. Everything in it must be true of what a
visitor can already see, or it stops being description and becomes
decoration — and search engines treat decorated markup as spam.

1. Choose the schema type that matches the page. Pick the most
   specific type the page genuinely is: `Product` for a page selling
   one item, `Recipe` for a recipe, `Article`/`BlogPosting` for a
   post, `LocalBusiness` (or its specific subtype) for a business
   location, `FAQPage` only for a page whose main content is
   questions and answers, `BreadcrumbList` for the trail the page
   shows. One main entity per page, plus supporting ones it really
   contains. Do not stack types hoping one sticks, and do not mark a
   category listing up as a single `Product`.

2. Mark up only what a visitor can see. Every field must correspond
   to content rendered on the page: the name, image, price,
   description, dates, author and ratings a person reading the page
   would find. Hidden text, off-screen blocks and fields copied from
   a different page all break the rule. If the page does not show it,
   the JSON-LD does not say it — that one test settles most arguments.

3. Keep prices and availability in sync with the page. For `Product`
   offers, `price`, `priceCurrency` and `availability` must match
   what the buy box shows right now, generated from the same data
   that renders the page — never typed by hand into a template where
   they can rot. A sold-out item marked `InStock`, or last season's
   price in the markup, misleads shoppers in search results and gets
   the rich result withdrawn. The same goes for event dates, opening
   hours and review counts: one source of truth, rendered twice.

4. No review markup for reviews that do not exist. `aggregateRating`
   and `review` entries must come from real reviews collected on the
   page (or clearly attributed to it), with the count and average the
   page displays. Invented five-star ratings, ratings for the
   business pasted onto every product, and self-serving reviews of
   your own organisation are the fastest way to a manual action.
   If the page shows no reviews, it carries no rating markup.

5. Generate it from page data, then validate with a rich-results
   test. Build the JSON-LD in code from the same record that renders
   the HTML, escaping values properly so a quote in a product name
   cannot break the JSON. Then run the page (or its saved HTML)
   through Google's Rich Results Test and the Schema.org validator:
   fix every error, and read the warnings — a missing recommended
   field is often the difference between eligible and ignored. Keep
   required fields for the type complete; half a `Recipe` earns
   nothing.

6. Check the rendered page, not the template. Client-side rendering,
   tag managers and CMS plugins can all duplicate, override or drop
   the block. Fetch the page as a crawler would, extract every
   `application/ld+json` block, parse each one as JSON, and compare
   field by field against the visible content: name, price,
   availability, dates, rating. Two conflicting blocks for the same
   entity is a bug even if each is valid alone.

Worked example: a shop's product page for a sourdough loaf shows the
name, a photo, the price £4.50, "In stock", and 12 customer reviews
averaging 4.8 stars — but carries no structured data. You add a
`Product` JSON-LD block generated from the product record: `name`,
`image`, an `offers` entry with `price: "4.50"`,
`priceCurrency: "GBP"` and `availability` driven by the same stock
flag as the buy button, and `aggregateRating` computed from the 12
reviews the page lists. Proof check: the saved page passes the Rich
Results Test as a valid Product with no errors, a script extracts the
JSON-LD and confirms every field matches the visible page (price,
stock state, 4.8 from 12 reviews), and flipping the product to sold
out changes both the page and the markup to out of stock in the same
deploy.

When NOT to use this skill: structured data does not rescue a page
whose content is thin, duplicated or not yet indexable — fix the page
first, then describe it. It is also the wrong tool for internal or
login-walled pages that search engines never see, and it never
guarantees a rich result; it only makes the page eligible for one.
