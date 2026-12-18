- `view_image` now handles SVG, BMP and TIFF (fixes #670):
  SVG (most logos/icons) is rasterised to PNG when cairosvg
  or rsvg-convert is available and otherwise returned as
  markup text with a note, instead of being refused; BMP
  and TIFF screenshots are converted to PNG with Pillow
  (first frame/page, thumbnailed to the long-edge limit),
  with a clear per-format error when Pillow is missing —
  no vision provider accepts those formats directly.
  BMP/TIFF/SVG dimensions parse from the header with the
  stdlib only, and renamed non-images are still refused.
