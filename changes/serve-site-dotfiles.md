- `serve_site` static preview no longer serves dotfiles or directory
  listings (fixes #638): the preview handler refuses dotfile and
  dot-directory paths such as `.env`, `.hukix.json` and `.git/config`
  (`.well-known/` still serves), disables listings, refuses symlinks
  that resolve outside the served directory or onto a dotfile, and
  rejects non-loopback `Host` headers so a DNS-rebinding page cannot
  read the preview. Covered by three new `TestServeSite` selftests
  requesting `/.env`, a listing, symlink escapes and a foreign Host.
