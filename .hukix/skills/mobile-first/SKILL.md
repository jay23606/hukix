---
name: mobile-first
description: Use when building or reviewing a page layout for small screens: 360px first, 44px tap targets, no horizontal scroll
---

You are building or checking the small-screen layout of a page in
this project. Most visitors arrive on a phone, so the narrow layout
is the real design and the wide one is the enhancement — not the
other way round. Work at 360px first: that width covers the common
small Android phones, and a page that holds together there almost
always stretches up gracefully, while a desktop page squeezed down
usually breaks in ways nobody notices until a visitor complains.

1. Set the viewport and the base size. Every page carries
   `<meta name="viewport" content="width=device-width,
   initial-scale=1">`; without it phones render a shrunken desktop
   page and every measurement below lies. Write the base CSS for the
   narrow screen — single column, stacked blocks, full-width media —
   and add wider layouts with `min-width` media queries. Avoid
   fixed pixel widths on containers; use `max-width` with
   `width: 100%` so boxes shrink instead of overflowing.

2. Kill horizontal scroll. Nothing may push the page wider than the
   screen: no element wider than the viewport, no negative margins
   pulling content off-canvas, no long unbroken words or URLs
   forcing a line out (`overflow-wrap: anywhere` on prose and code,
   `max-width: 100%` on images, tables and embeds, with wide tables
   wrapped in their own scrollable box rather than scrolling the
   whole page). Check with numbers, not eyeballs:
   `document.documentElement.scrollWidth` must equal the viewport
   width at 360px. If it is larger, find the widest element and fix
   that, never hide the symptom with `overflow-x: hidden` on the
   body — that clips content and masks the real culprit.

3. Make every tap target at least 44px. Buttons, nav links, menu
   toggles, form controls and icon links get a hit area of at least
   44×44px, with a few pixels of clear space between neighbouring
   targets so a thumb does not hit two at once. Grow the padding,
   not just the font: a 14px link with 15px of vertical padding is a
   comfortable target, the same link bare is a coin toss. Inline
   links inside a paragraph are the one exception — they follow the
   text — but standalone links in lists, cards and footers are not.

4. Keep type readable without zooming. Body text starts at 16px
   with a line height around 1.5; smaller than that and visitors
   pinch-zoom to read, and form inputs under 16px make some phones
   auto-zoom on focus, which throws the layout sideways. Headings
   scale down but keep a clear hierarchy, line length stays short
   by construction in a single column, and contrast holds up in
   daylight, not just on a calibrated monitor indoors.

5. Test the nav and the primary CTA on the small viewport. The
   navigation must collapse to something a thumb can operate — a
   menu button with a 44px target that opens a list of full-width,
   44px-tall links, closable without hunting for a tiny × — and the
   page's one primary call to action must be visible, full-width or
   near it, and tappable without scrolling sideways or zooming.
   Walk the whole primary flow at 360px: open the menu, follow the
   CTA, submit the form. If any step needs a pinch, a sideways
   swipe or a precise fingertip, that step is broken.

6. Then widen, step by step. Raise the viewport through the
   breakpoints (roughly 600px, 900px, 1200px) and confirm each
   `min-width` query only adds room — columns appear, the nav
   unfolds, type steps up — without anything jumping, overlapping
   or reintroducing horizontal scroll at an in-between width.
   Check one width just below and just above each breakpoint;
   that seam is where half-applied layouts hide.

Worked example: a bakery's homepage was designed on a laptop —
three-column menu cards, a horizontal nav, 13px footer links. At
360px the cards forced the page 720px wide, the nav links sat 28px
tall shoulder to shoulder, and the "Order ahead" button was cut off
at the right edge. Reworked mobile-first: base CSS stacks the cards
in one column with `max-width: 100%` images, the nav collapses
behind a 44px menu button opening full-width links, body text goes
to 16px, and "Order ahead" becomes a full-width 48px button under
the heading; `min-width: 900px` restores the three columns and the
horizontal nav. Proof check: at a 360px viewport,
`scrollWidth` measures 360 (no horizontal scroll), the smallest
tap target on the page — menu button, nav links, CTA, footer
links — measures at least 44px tall, body text computes to 16px,
and a screenshot at 360px shows the heading, the CTA and the first
card stacked without overlap; the same checks at 1280px show the
three-column layout with no sideways scroll either.

When NOT to use this skill: it does not design a native app or a
dense data tool — an admin grid or a trading dashboard may
legitimately need a wide canvas and its own small-screen strategy
rather than a stacked column. It is also not a performance audit:
a page can fit 360px perfectly and still load slowly, which is a
separate check.
