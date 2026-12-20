---
name: image-optimize
description: Use when adding or fixing images on a web page so they are right-sized, modern-format and lazy-loaded
---

You are making a page's images cost what they are worth: no visitor
should download a 4000-pixel photograph to fill a 400-pixel slot, and
no layout should jump because an image arrived late. The work is
mechanical and measurable — every image gets the right format, the
right size for the slot it fills, a reserved box so the page does
not shift, and a loading order that puts the visible images first.

## When to use it

- A site Hukix just built or changed ships photos, hero images,
  product shots, avatars or illustrations, and nobody has checked
  what they weigh.
- A page feels slow or jumps while loading, and images are the
  largest thing on it (they usually are).
- New images are being added to an existing page and should follow
  the same rules as the ones already there instead of arriving raw
  from a camera or a stock site.

## Workflow

1. Inventory before touching anything. List every image on the page
   with its file, format, intrinsic dimensions, file weight and the
   size it is actually displayed at (the slot, in CSS pixels, at the
   widest layout and on a phone). The gap between intrinsic and
   displayed size is the waste you are hunting: a 2400x1600 JPEG
   shown at 600x400 is sending sixteen times the pixels anyone sees.
   Note which images are above the fold — those are the ones the
   visitor waits for — and which only appear after scrolling.
2. Serve WebP/AVIF with a fallback. Modern formats typically cut a
   photographic image's weight by a third to a half at the same
   visible quality. Offer them through `<picture>` so older browsers
   still get a JPEG or PNG they understand, in this order:

   ```html
   <picture>
     <source type="image/avif" srcset="hero-1200.avif 1200w, hero-800.avif 800w">
     <source type="image/webp" srcset="hero-1200.webp 1200w, hero-800.webp 800w">
     <img src="hero-800.jpg" srcset="hero-1200.jpg 1200w, hero-800.jpg 800w"
          sizes="(max-width: 700px) 100vw, 1200px"
          width="1200" height="800" alt="...">
   </picture>
   ```

   Keep PNG for images that need transparency or crisp line art, and
   SVG for icons and logos — never rasterise a logo into a heavy PNG.
   Check the converted image at full size before shipping it: heavy
   compression shows first in skies, skin and gradients, and a
   banded hero image is worse than a slightly heavier clean one.
3. Right-size with `srcset` and `sizes`. Generate the widths the
   layout actually uses (a phone width, a tablet width, the desktop
   slot, and at most one step up for high-density screens) instead
   of one giant file for everyone. `srcset` with `w` descriptors
   tells the browser what each candidate really is; `sizes` tells it
   how wide the slot will be, so it can pick before downloading.
   Without `sizes` the browser assumes the image spans the whole
   viewport and over-downloads on desktop. Never upscale: a candidate
   wider than the source adds weight and no detail.
4. Reserve the box: `width` and `height` attributes on every
   `<img>`, matching the image's real aspect ratio. The browser uses
   the pair to hold the correct space before the file arrives, which
   is what prevents layout shift — text jumping down as each image
   loads. In fluid layouts pair them with `max-width: 100%` and
   `height: auto` so the reserved ratio survives resizing. An image
   cropped by CSS (`object-fit: cover`) still needs the attributes;
   they describe the box, not the crop.
5. Load in the order the visitor looks. Images below the fold get
   `loading="lazy"` so the browser fetches them as scrolling
   approaches them, not in competition with the first screen. The
   one hero image above the fold is the opposite: never lazy-load
   it, and give it `fetchpriority="high"` when it is the largest
   thing on the first screen, because it usually decides when the
   page feels loaded. Add `decoding="async"` so decoding a large
   image does not block the main thread. Lazy-loading everything,
   hero included, is the common way this step is done wrong.
6. Alt text describes, or is honestly empty. Every content image
   gets alt text that carries what a visitor who cannot see the
   image needs: the subject and the point, in a short sentence —
   "the bakery's sourdough loaves cooling on a rack", not "image"
   and not the filename. Purely decorative images get `alt=""` so
   screen readers skip them instead of announcing noise; a missing
   `alt` attribute is neither, and is always a defect. Do not stuff
   keywords into alt text — it is read aloud to people, and search
   engines can tell.

Worked example: a bakery home page whose hero and three menu photos
arrive as camera JPEGs. The inventory and the fix:

| Image | Before | After | Displayed |
|---|---|---|---|
| hero | JPEG 2400x1600, 1.9 MB | AVIF/WebP 1200x800, 148 KB (JPEG fallback 260 KB) | 1200x800 |
| menu x3 | JPEG 1800x1200, 900 KB each | WebP 800x533, 71 KB each (JPEG fallback 118 KB) | 400x267 |

The hero keeps `fetchpriority="high"` and no lazy loading; the three
menu photos sit below the fold, so they get `loading="lazy"`. All
four gain `width`/`height` and real alt text (the hero's was the
filename, one menu photo had none). Page image weight before/after:
4.6 MB down to 361 KB for a modern browser, with the same pictures
at the same displayed sizes. Proof check: reload the page with the
network panel open and confirm the browser fetched the AVIF or WebP
candidates at the widths the layout needed (not the largest file),
the hero arrived first, the menu photos only loaded on scroll, and
the text did not move as images landed. Report the before/after
totals with formats and dimensions, as in the table — "images
optimised" without numbers is not a result.

When NOT to use this skill: it does not choose or art-direct images —
which photo belongs on the page, how it is cropped for meaning, and
whether it should exist at all are design decisions this procedure
assumes are already made. It is also the wrong tool for images whose
exact pixels are the content (a medical scan, a chart that must stay
legible, an image a user uploaded and expects back unchanged); there,
serve the original and optimise only the page around it.
