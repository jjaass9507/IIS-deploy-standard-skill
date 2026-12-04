"""Check the links and portable SVG assets shipped with the skill."""

import re
import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


SKILL_DIR = Path(__file__).resolve().parents[2]
ASSETS = SKILL_DIR / "assets"
SVG_NAMESPACE = "{http://www.w3.org/2000/svg}"


class LocalLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = set()

    def handle_starttag(self, tag, attrs):
        for attribute, value in attrs:
            if attribute in {"href", "src"} and value:
                url = urlsplit(value)
                if not url.scheme and not url.netloc and url.path:
                    self.paths.add(url.path)


class TestBundledAssets(unittest.TestCase):
    def test_icon_gallery_covers_each_icon(self):
        groups = sorted(path for path in (ASSETS / "icons").iterdir() if path.is_dir())
        self.assertGreaterEqual(len(groups), 5)
        gallery = LocalLinks()
        gallery.feed((ASSETS / "icon-gallery.html").read_text(encoding="utf-8"))
        indexed = (SKILL_DIR / "references/icon-library.md").read_text(encoding="utf-8")

        for group in groups:
            icons = sorted(group.glob("*.svg"))
            self.assertGreaterEqual(len(icons), 6, group.name)
            for path in icons:
                with self.subTest(icon=path.name):
                    relative = path.relative_to(ASSETS).as_posix()
                    self.assertIn(relative, gallery.paths)
                    self.assertIn(f"../assets/{relative}", indexed)
                    svg = ET.parse(path).getroot()
                    self.assertEqual(svg.tag, f"{SVG_NAMESPACE}svg")
                    self.assertEqual(svg.get("viewBox"), "0 0 48 48")
                    self.assertTrue(svg.findtext(f"{SVG_NAMESPACE}title"))

    def test_preview_links_resolve(self):
        references = set()
        for page in ASSETS.glob("*.html"):
            links = LocalLinks()
            links.feed(page.read_text(encoding="utf-8"))
            for target in sorted(links.paths):
                with self.subTest(page=page.name, target=target):
                    path = (page.parent / target).resolve()
                    self.assertTrue(path.is_file())
                    if page.name == "template-preview.html":
                        references.add(path)
        self.assertEqual(len(references), 6)
        skill_text = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8")
        for path in references:
            self.assertIn(path.relative_to(SKILL_DIR).as_posix(), skill_text)
        for relative in re.findall(r"\]\(([^):#]+)\)", skill_text):
            self.assertTrue((SKILL_DIR / relative).is_file(), relative)

    def test_visual_preview_covers_each_preset(self):
        preset_css = (ASSETS / "styles/presets.css").read_text(encoding="utf-8")
        preview = (ASSETS / "style-preview.html").read_text(encoding="utf-8")
        defined = re.findall(r'\[data-ui-style="([\w-]+)"\]', preset_css)
        shown = re.findall(r'data-ui-style="([\w-]+)"', preview)
        self.assertEqual(len(defined), 6)
        self.assertEqual(len(set(defined)), len(defined))
        self.assertCountEqual(shown, defined)
        self.assertIn('href="styles/presets.css"', preview)
