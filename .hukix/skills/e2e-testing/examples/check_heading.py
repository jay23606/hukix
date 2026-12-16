#!/usr/bin/env python3
"""Worked e2e minimum for the e2e-testing skill (fixes #514).

Serves a fixture page from a local preview server (standard library
only), loads it over HTTP the way a visitor's browser would request
it, and asserts the heading is present. Exits 1 with a loud message
naming the expected heading when it is missing, so removing the
<h1> from the fixture turns this check red.
"""
import argparse
import functools
import http.server
import re
import sys
import threading
import urllib.request
from pathlib import Path


def main():
    here = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fixture", default=str(here / "fixture.html"),
                        help="HTML file to serve and check")
    parser.add_argument("--heading", default="Welcome to the fixture shop",
                        help="heading text the page must show")
    args = parser.parse_args()

    fixture = Path(args.fixture).resolve()
    if not fixture.is_file():
        print("FAIL: fixture not found: %s" % fixture, file=sys.stderr)
        return 1
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    handler = functools.partial(QuietHandler, directory=str(fixture.parent))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    url = "http://127.0.0.1:%d/%s" % (server.server_address[1], fixture.name)
    try:
        with urllib.request.urlopen(url, timeout=10) as response:
            html = response.read().decode("utf-8", "replace")
    finally:
        server.shutdown()
        server.server_close()
    headings = [re.sub(r"<[^>]+>", "", h).strip()
                for h in re.findall(r"<h1[^>]*>(.*?)</h1>", html,
                                    re.IGNORECASE | re.DOTALL)]
    if args.heading not in headings:
        print("FAIL: expected heading %r at %s, found headings %r"
              % (args.heading, url, headings), file=sys.stderr)
        return 1
    print("PASS: heading %r found at %s" % (args.heading, url))
    return 0


if __name__ == "__main__":
    sys.exit(main())
