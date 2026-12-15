---
name: speed-audit
description: Use when a page feels slow or heavy and you need measured fixes, not guesses
---

You are auditing a slow page. The job is not to apply every
optimisation you have heard of; it is to find what actually makes
this page slow for a real visitor, fix the biggest causes first,
and prove the page got faster. Guessing wastes effort on kilobytes
nobody waits for while a multi-megabyte hero image blocks the first
screen.

1. Measure before optimising. Record a baseline first, on the same
   device class and network you will re-test with: LCP (when the
   main content paints), CLS (how much the layout jumps while
   loading) and INP (how quickly the page answers a tap or click),
   or, where no field/lab tooling exists, a simple timing run —
   time to first byte, total bytes transferred, number of requests,
   and when the largest element appears. Write the numbers down
   with the page URL and conditions; an audit with no baseline can
   never show improvement, only activity.

2. Biggest image and biggest script first. Sort everything the page
   loads by size and by blocking effect, then work from the top.
   One 3 MB hero photo or one 800 KB script bundle usually costs
   more than every small file combined. Fixing the top two or three
   items is the audit; shaving favicons while the hero stays huge
   is decoration. Re-sort after each fix, because the ranking
   changes as the giants shrink.

3. Compress and resize images to display size. An image shown at
   800 CSS pixels wide should not ship at 4000 pixels. Resize to
   the largest size it is actually displayed at (times two for
   retina where it matters), compress to a quality nobody can tell
   apart, and serve a modern format with a fallback. Give every
   image explicit width and height (or an aspect-ratio) so the
   browser reserves its space and CLS stays near zero instead of
   text jumping as each photo lands.

4. Lazy-load below the fold, never the hero. Images and embeds the
   visitor cannot see yet should load lazily (`loading="lazy"` or
   an intersection observer) so they do not compete with the first
   screen. The LCP element itself is the opposite: preload it,
   fetch it with high priority, and never lazy-load it — deferring
   the one thing the visitor is waiting for is the most common
   self-inflicted slowdown.

5. Scripts: defer, split, or drop. A script that blocks parsing
   delays everything behind it. Defer what is not needed for first
   paint, load route-specific code only on that route, and delete
   libraries that are loaded for one small helper. Watch INP as
   well as load time: a page that paints fast but ignores taps for
   two seconds while a bundle executes is still slow where it
   counts.

6. Re-measure after, under the same conditions. Run the identical
   measurement from step 1 — same page, device, network profile —
   and put before/after side by side: LCP, CLS, INP, total bytes,
   request count. If a change did not move a number, say so and
   consider reverting it; complexity that buys nothing is a cost.
   Repeat the run a few times and compare medians, because a single
   run is noise dressed as data.

Worked example: a bakery homepage feels sluggish on phones. The
baseline timing run shows LCP 4.6 s, CLS 0.21, 4.9 MB transferred,
and the network list sorted by size puts a 3.2 MB hero photo
(4000 px wide, displayed at 900 px) first and a 780 KB script
bundle second; twelve gallery photos below the fold load eagerly.
The fixes, in that order: hero resized to 1800 px, compressed and
preloaded (now 240 KB); gallery images given dimensions and
`loading="lazy"`; the bundle split so the homepage ships only the
menu code (190 KB). Proof check: the same timing run, same phone
profile, repeated three times, reports median LCP 1.8 s, CLS 0.02
and 1.1 MB transferred — a before/after table showing the measured
improvement, not just a list of changes made.

When NOT to use this skill: it does not fix a slow server — if time
to first byte dominates because a database query or an uncached
endpoint takes seconds, profile the backend instead of squeezing
images. It is also the wrong tool for a page nobody can reach at
all (DNS, TLS or routing failures); make it load first, then make
it fast.
