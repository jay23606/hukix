---
name: pixel-art
description: Use when making game-ready pixel-art sprites, icons or tiles at an exact size with a limited palette
---

You make pixel art that drops straight into a game: a sprite, icon
or tile drawn on a small, exact grid, where every pixel is placed on
purpose. The constraints are the craft — a fixed canvas, a handful
of colours, and hard edges. Work inside them from the first pixel;
shrinking a big, smooth illustration down at the end is not pixel
art, it is a blurry thumbnail.

1. Pin the exact size and the job before drawing anything. Ask, or
   read from the project: what canvas — 16x16, 32x32 and 64x64 are
   the usual sprite/icon/tile sizes — what it sits next to (tile
   size, character height, UI slot), and where it will be shown
   (in-game at 1x, scaled up, inventory grid, favicon). Create the
   canvas at exactly that size and never draw larger "for detail":
   a 32x32 sprite designed on a 256x256 canvas and scaled down
   loses its edges and its palette in one step. If a set is being
   made, every member shares the canvas, the ground line and the
   light direction; write those three down before the first one.

2. Silhouette first, detail second. Block the whole subject in one
   flat colour on the exact grid and judge only the outline: is it
   recognisable as a potion, a sword, a slime, at 1x, with no
   interior detail at all? Fix the shape now, while it is cheap —
   exaggerate the one feature that identifies it (the cork, the
   blade, the ears), keep at least one pixel of clear margin unless
   the asset is a tile that must bleed to the edge, and avoid
   one-pixel-wide protrusions that will vanish or shimmer in game.
   Only when the silhouette reads do you carve the interior.

3. Fix a limited palette, and state the colour count. Choose the
   palette before shading, not while shading: typically 4–8 colours
   for a 16x16 icon, up to about 16 for a 64x64 sprite, counting
   the outline and any transparent as entries you name. One hue
   ramp per material (base, shadow, highlight), one shared outline
   colour for the set, and reuse colours across materials instead
   of minting a near-duplicate — two reds a shade apart read as one
   red plus noise. List the palette with hex values in the
   deliverable, so the count is checkable: "6 opaque colours plus
   transparent" is a claim the file can be audited against. If a
   new colour sneaks in mid-drawing, either promote it into the
   stated palette or paint it out.

4. Detail second, in clusters. Shade with clumps of pixels, not
   single stray dots: a highlight is a 2x2 block or a short run, a
   shadow is a band along one side, and the light comes from one
   stated direction for the whole set. Keep edges hard — no
   anti-aliased edges, no semi-transparent fringe pixels, no soft
   brush: every pixel is either a palette colour or transparent,
   so the sprite composites cleanly over any background. Dithering
   (a checkerboard of two palette colours) is a texture, not a
   gradient substitute; use it sparingly on large flat areas at
   32x32 and up, never to fake a smooth blend at 16x16. Check the
   result at 1x, the size players see, not only zoomed in: detail
   that only reads at 800% zoom is detail that does not exist.

5. Respect what the asset type demands.
   - Sprites: same canvas, anchor/pivot and ground line for every
     frame; animate by redrawing the moving parts on the grid, not
     by rotating or scaling the bitmap (rotation invents
     anti-aliased edges and off-palette colours).
   - Icons: one subject, centred, readable in a grid of neighbours
     at 1x; if it needs a label to be understood, simplify it.
   - Tiles: edges must wrap — draw, then offset the tile by half
     its width and height and fix the seams that appear; test a
     3x3 block of the tile, not a single tile, before calling it
     seamless. Keep strong features off the edges unless they are
     meant to continue into the next tile.

6. Export nearest-neighbour, never blurred. Export the master at
   the exact pixel size as PNG (never JPEG — its compression
   smears hard edges and invents colours). Any larger preview or
   in-game scale is an integer multiple (2x, 3x, 4x) with
   nearest-neighbour resampling, so each source pixel becomes a
   clean square block; a non-integer scale or a bilinear/bicubic
   resize makes some pixels wider than others and blurs the rest.
   In CSS that is `image-rendering: pixelated;` with the displayed
   size an integer multiple of the natural size; in an engine, the
   texture filter is point/nearest, not linear. Name files with
   their size (`potion_16x16.png`) so nobody "helpfully" resizes
   the wrong one.

Worked example: a health-potion icon for an inventory grid, exact
size 16x16, drawn silhouette-first (bottle outline, cork on top),
then shaded from one light direction (upper left). Palette stated
up front — 6 opaque colours plus transparent, 7 entries in total:

- `.` transparent
- `K` outline `#1d1b2e`
- `B` cork `#c98f4e`
- `b` cork shadow `#8a5a2b`
- `G` glass `#bfe3e0`
- `R` potion `#d64550`
- `H` highlight `#ffd9d9`

The sprite itself, one character per pixel, 16 rows of 16:

```
................
......KKKK......
.....KBBBBK.....
.....KBbbBK.....
......KGGK......
......KGGK......
.....KGGGGK.....
....KGGGGGGK....
...KGRRRRRRGK...
..KGRHHRRRRRGK..
..KGRHRRRRRRGK..
..KGRRRRRRRRGK..
...KGRRRRRRGK...
....KRRRRRRK....
.....KKKKKK.....
................
```

Read it end to end: the silhouette alone (cork, narrow neck, round
body) says "potion" before any colour is considered; the interior
is three clusters only — glass at the neck and shoulders, red fill
below the liquid line, one small highlight block upper-left where
the light hits. Every cell is a palette entry, so there are no
anti-aliased edges and no off-palette colours; the bottom row of
outline sits one pixel above the canvas edge, leaving the clear
margin the grid needs. Exported as `potion_16x16.png`, it is shown
in the inventory at 48x48 (3x, nearest-neighbour) and checked at
16x16 beside the other icons before it ships.

Proof check before calling it done: open the exported file and
verify, mechanically where possible — dimensions exactly the
pinned size (16x16, 32x32 or 64x64, not "about"); the set of
colours in the file equals the stated palette count, transparent
included; no semi-transparent pixels on the edges; a scaled-up
preview shows square pixel blocks, never blurred ones; and the
asset reads at 1x next to its neighbours (a 3x3 block for a tile,
the full frame strip for an animated sprite). Report the size,
the colour count and the export settings with the file; if any
check fails, the asset is not game-ready yet.

When NOT to use this skill: not for photographs, painted
illustration, or anything that needs smooth gradients, soft
shadows or fine detail at large sizes — that is raster illustration,
and forcing it onto a 32x32 grid destroys it. Not for logos or
brand marks that must scale to any size; those are vector work. Not
for text, charts or UI chrome that must stay crisp on high-density
displays. And not as a filter: running a photo or a 3D render
through a "pixelate" effect produces off-palette mush with
anti-aliased edges, which is the opposite of the deliberate,
limited-palette work above.

## Checklist

- [ ] Exact size pinned first (16x16, 32x32, 64x64 or the project's
      tile/UI slot) and drawn at that size, never scaled down.
- [ ] Silhouette first, detail second; recognisable at 1x with no
      interior detail.
- [ ] Limited palette chosen before shading, colour count stated,
      hex values listed, no off-palette colours in the file.
- [ ] Hard edges only: no anti-aliased edges, no semi-transparent
      fringe, detail in clusters, one light direction.
- [ ] Asset rules honoured: shared anchor/ground line for sprites,
      one readable subject for icons, wrap-tested seams for tiles.
- [ ] Exported PNG at exact size; every scale-up an integer
      multiple with nearest-neighbour, never blurred.
- [ ] Proof check run: dimensions, colour count, edge pixels and
      1x readability verified, and reported with the file.
