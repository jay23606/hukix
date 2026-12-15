- New `image-optimize` skill (fixes #537): shipped skill at
  `.hukix/skills/image-optimize/SKILL.md` covering right-sized,
  right-format, lazy-loaded images — WebP/AVIF with JPEG/PNG
  fallback through `<picture>`, `srcset`/`sizes` matched to the
  displayed slot, `width`/`height` attributes against layout
  shift, `loading="lazy"` below the fold with the hero kept eager
  and `fetchpriority="high"`, and alt text that describes rather
  than decorates. Worked example reports a bakery page's image
  weight before/after (4.6 MB to 361 KB) with formats and
  dimensions. Registered in `docs/writing-skills.md` and asserted
  by the shipped-examples selftest.
