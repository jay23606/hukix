- `repo_digest` remote mode (fixes #300): the optional `url`
  argument digests a public `https://github.com/owner/repo`
  (optional `/tree/<branch>/<subdir>`) by shallow-cloning it to a
  temp dir that is always removed, then running the exact local
  digest path — same format, secret/binary skips, and `max_chars`
  budget with omitted files named. The GitHub API size is checked
  unauthenticated before download and oversized repos are refused;
  private/missing repos fail clearly, no token is sent, and the
  clone transport is pinned to https. The public argument is
  https://github.com only — `file://` is reachable solely through
  the internal fixture helper the selftests use, so a supplied URL
  can never digest a local repo outside the project root. 1 new
  selftest, plus local/remote digest-equality and oversized-clone
  cleanup assertions in the existing bare-repo fixture test.
