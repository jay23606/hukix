- VS Code extension is marketplace-packaging ready (fixes #471): an
  `icon.png` (256x256, converted from the repo-root `logo.webp` with
  Pillow — resize to fit 256x256 and centre on a transparent square
  canvas, artwork unchanged) declared in `package.json`, a
  `.vscodeignore` excluding tests and dev files from the `.vsix`, and
  an extension `CHANGELOG.md` documenting 0.1.0. A package test asserts
  the icon, ignore rules and changelog so packaging cannot regress.
