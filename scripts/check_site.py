#!/usr/bin/env python3
"""Check local internal links and essential structure of the static GitHub Pages site."""
from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

DOCS = Path(__file__).resolve().parents[1] / "docs"


class PageLinks(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.refs: list[str] = []
        self.h1_count = 0
        self.has_main = False
        self.has_viewport = False
        self.has_description = False
        self.critical_count = 0
        self.critical_open = 0
        self.has_noindex = False
        self.critical_parts: list[str | None] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "details" and "data-critical" in values:
            self.critical_count += 1
            self.critical_parts.append(values.get("data-part"))
            self.critical_open += int("open" in values)
        if tag == "meta" and values.get("name") == "robots" and "noindex" in (values.get("content") or ""):
            self.has_noindex = True
        if tag == "h1":
            self.h1_count += 1
        if tag == "main" and values.get("id") == "main":
            self.has_main = True
        if tag == "meta" and values.get("name") == "viewport":
            self.has_viewport = True
        if tag == "meta" and values.get("name") == "description":
            self.has_description = True
        if tag in ("a", "link", "img", "script"):
            value = values.get("href") or values.get("src")
            if value:
                self.refs.append(value)


def check() -> int:
    errors: list[str] = []
    pages = sorted(DOCS.rglob("*.html"))
    # The premiere is split into two independently protected viewing boundaries.
    season_three = {f"seasons/season-03/episode-{i:02}.html": count
                    for i, count in enumerate((5, 4, 7, 7, 7, 8), start=1)}
    for label in season_three:
        if not (DOCS / label).is_file():
            errors.append(f"{label}: missing Season 3 companion")
    if not pages:
        print("No HTML pages found in docs/", file=sys.stderr)
        return 1

    root = DOCS.resolve()
    for page in pages:
        parser = PageLinks()
        parser.feed(page.read_text(encoding="utf-8"))
        label = str(page.relative_to(DOCS))
        if label == "seasons/season-01/episode-13.html":
            if parser.critical_count != 8 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected eight closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-01.html":
            if parser.critical_count != 9 or parser.critical_open or not parser.has_noindex or parser.critical_parts.count("1") != 1 or parser.critical_parts.count("2") != 8:
                errors.append(f"{label}: expected nine closed disclosures, chapter separation and noindex")
        if label == "seasons/season-02/episode-02.html":
            if parser.critical_count != 10 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected ten closed critical disclosures and noindex")
        if label in ("seasons/season-02/episode-03.html", "seasons/season-02/episode-04.html"):
            if parser.critical_count != 7 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected seven closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-05.html":
            if parser.critical_count != 11 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected eleven closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-06.html":
            if parser.critical_count != 11 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected eleven closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-07.html":
            if parser.critical_count != 9 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected nine closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-08.html":
            if parser.critical_count != 8 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected eight closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-09.html":
            if parser.critical_count != 9 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected nine closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-10.html":
            if parser.critical_count != 10 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected ten closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-11.html":
            if parser.critical_count != 9 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected nine closed critical disclosures and noindex")
        if label == "seasons/season-02/episode-12.html":
            if parser.critical_count != 11 or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected eleven closed critical disclosures and noindex")
        if label in season_three:
            expected = season_three[label]
            if parser.critical_count != expected or parser.critical_open or not parser.has_noindex:
                errors.append(f"{label}: expected {expected} closed critical disclosures and noindex")
        if parser.h1_count != 1:
            errors.append(f"{label}: expected exactly one h1, got {parser.h1_count}")
        if not (parser.has_main and parser.has_viewport and parser.has_description):
            errors.append(f"{label}: missing main, viewport or description")
        for ref in parser.refs:
            parsed = urlsplit(ref)
            if parsed.scheme or parsed.netloc or ref.startswith(("#", "//")):
                continue
            target = (page.parent / unquote(parsed.path)).resolve()
            if target != root and root not in target.parents:
                errors.append(f"{label}: link escapes docs/: {ref}")
            elif not target.exists():
                errors.append(f"{label}: broken link: {ref}")

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"OK: {len(pages)} HTML pages; all local links and basic page structure valid.")
    return 0


if __name__ == "__main__":
    raise SystemExit(check())
