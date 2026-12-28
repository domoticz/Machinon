#!/usr/bin/env python3
"""Guard the published site against loading anything from an unapproved host.

Reads the built tree, because the docs theme adds markup of its own that never
appears in this repo's sources. Links a visitor clicks are fine; what counts is
anything the browser fetches by itself: resource attributes in HTML, url() and
@import in CSS, and URLs written into inline or first-party scripts.

The docs theme's own script bundle is skipped, because it names hosts for optional
features most sites never use. This check therefore cannot see a request that the
bundle makes itself; only opening the built pages in a browser shows those.

Run: python3 scripts/check-external-hosts.py build
"""
from __future__ import annotations

import pathlib
import re
import sys
from html.parser import HTMLParser
from urllib.parse import urlsplit

# The visit counter: docs/javascripts/analytics.js and site/index.html's <head>.
# Any addition here is a decision about visitors' privacy, not a build fix.
ALLOWED_HOSTS = frozenset({"codstats.nl"})
# The site's own address, written out in full where scrapers need it.
OWN_HOST = "domoticz.github.io"

# An identifier that looks like an address; browsers never fetch it.
NAMESPACE_HOST = "www.w3.org"
# GLightbox fetches its video player only for video slides. Do not add a video
# to the manual while this entry stands.
DORMANT_HOSTS = {"docs/javascripts/glightbox.min.js": {"cdn.plyr.io"}}

VENDORED_SCRIPTS = "docs/assets/javascripts/"

_LOADING_LINK_RELS = frozenset(
    {"stylesheet", "icon", "preload", "prefetch", "modulepreload",
     "preconnect", "dns-prefetch", "manifest", "apple-touch-icon"}
)
_CSS_URL = re.compile(
    r"""url\(\s*['"]?((?:https?:)?//[^'")\s]+)|@import\s+['"]((?:https?:)?//[^'"]+)""",
    re.I,
)
# Only quoted literals: a URL in a comment is documentation, not a request.
_JS_URL = re.compile(r"""['"`]((?:https?:)?//[A-Za-z0-9][^'"`\s]*)""", re.I)


def css_urls(text: str) -> list[str]:
    """Return the external URLs a stylesheet loads."""
    return [a or b for a, b in _CSS_URL.findall(text)]


def js_urls(text: str) -> list[str]:
    """Return the external URLs written as string literals in a script."""
    return _JS_URL.findall(text)


class _ResourceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.urls: list[str] = []
        self._raw: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {name: value or "" for name, value in attrs}
        if tag in ("script", "style"):
            self._raw = tag
        for name in ("src", "poster"):
            if name in values:
                self.urls.append(values[name])
        for candidate in values.get("srcset", "").split(","):
            if candidate.strip():
                self.urls.append(candidate.split()[0])
        if tag == "object" and "data" in values:
            self.urls.append(values["data"])
        if tag == "link" and _LOADING_LINK_RELS & set(values.get("rel", "").lower().split()):
            self.urls.append(values.get("href", ""))
        self.urls.extend(css_urls(values.get("style", "")))

    def handle_endtag(self, tag: str) -> None:
        if tag == self._raw:
            self._raw = None

    def handle_data(self, data: str) -> None:
        if self._raw == "script":
            self.urls.extend(js_urls(data))
        elif self._raw == "style":
            self.urls.extend(css_urls(data))


def html_urls(text: str) -> list[str]:
    """Return every URL a page loads by itself, relative ones included."""
    parser = _ResourceParser()
    parser.feed(text)
    parser.close()
    return parser.urls


def unapproved_hosts(urls: list[str]) -> list[str]:
    """Return the distinct hosts in urls that the site may not contact."""
    hosts = {(urlsplit(url).hostname or "") for url in urls}
    return sorted(hosts - ALLOWED_HOSTS - {OWN_HOST, NAMESPACE_HOST, ""})


def scan(root: pathlib.Path) -> list[tuple[str, str]]:
    """Return (file, host) for every unapproved host in a built tree."""
    readers = {".html": html_urls, ".css": css_urls, ".js": js_urls}
    found = []
    for path in sorted(root.rglob("*")):
        reader = readers.get(path.suffix)
        if reader is None or not path.is_file():
            continue
        relative = path.relative_to(root).as_posix()
        if path.suffix == ".js" and relative.startswith(VENDORED_SCRIPTS):
            continue
        for host in unapproved_hosts(reader(path.read_text(encoding="utf-8"))):
            if host not in DORMANT_HOSTS.get(relative, ()):
                found.append((relative, host))
    return found


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print("usage: check-external-hosts.py <built site>", file=sys.stderr)
        return 2
    root = pathlib.Path(argv[1])
    if not (root / "index.html").is_file():
        print("{}: no built site here".format(root), file=sys.stderr)
        return 2
    found = scan(root)
    for relative, host in found:
        print("{}: loads from unapproved host {}".format(relative, host), file=sys.stderr)
    if not found:
        print("the built site loads only from its own host and: "
              + ", ".join(sorted(ALLOWED_HOSTS)))
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
