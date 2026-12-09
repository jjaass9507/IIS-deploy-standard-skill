"""Check the links, portable SVG assets, 12 interactive tactile presets, contrast, and anti-slop compliance."""

import json
import re
import subprocess
import sys
import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


SKILL_DIR = Path(__file__).resolve().parents[2]
ASSETS = SKILL_DIR / "assets"
DEVIBE = SKILL_DIR / "scripts" / "devibe_scan.py"
SLOP = SKILL_DIR / "scripts" / "slop_checker.py"
SVG_NAMESPACE = "{http://www.w3.org/2000/svg}"


def _relative_luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))

    def channel(v: float) -> float:
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4

    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)


def _contrast_ratio(fg: str, bg: str) -> float:
    l1, l2 = _relative_luminance(fg), _relative_luminance(bg)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)


def _parse_presets(css_text: str) -> dict[str, dict[str, str]]:
    presets: dict[str, dict[str, str]] = {}
    for match in re.finditer(r'\[data-ui-style="([\w-]+)"\]\s*\{([^}]*)\}', css_text, re.S):
        name, body = match.group(1), match.group(2)
        tokens = dict(re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", body))
        presets[name] = {k: v.strip() for k, v in tokens.items()}
    return presets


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

    def test_visual_preview_covers_each_preset_structure_and_interactivity(self):
        preset_css = (ASSETS / "styles/presets.css").read_text(encoding="utf-8")
        preview = (ASSETS / "style-preview.html").read_text(encoding="utf-8")
        guide = (SKILL_DIR / "references/visual-presets.md").read_text(encoding="utf-8")
        defined = [m.group(1) for m in re.finditer(r'\[data-ui-style="([\w-]+)"\]\s*\{', preset_css)]
        shown = re.findall(r'data-ui-style="([\w-]+)"', preview)
        self.assertEqual(len(defined), 24)
        self.assertEqual(len(set(defined)), len(defined))
        self.assertCountEqual(shown, defined)
        self.assertIn('href="styles/presets.css"', preview)
        for slug in defined:
            with self.subTest(preset=slug):
                self.assertIn(f"`{slug}`", guide)
                structural_rules = re.findall(rf'\[data-ui-style="{re.escape(slug)}"\]\s+\.ui-', preset_css)
                self.assertGreaterEqual(len(structural_rules), 5, f"{slug} lacks structural .ui-* rules")
                hover_rules = re.findall(rf'\[data-ui-style="{re.escape(slug)}"\][^\{{]*:hover', preset_css)
                active_rules = re.findall(rf'\[data-ui-style="{re.escape(slug)}"\][^\{{]*:active', preset_css)
                self.assertGreaterEqual(len(hover_rules), 2, f"{slug} lacks dedicated :hover mechanics")
                self.assertGreaterEqual(len(active_rules), 1, f"{slug} lacks dedicated :active mechanics")

    def test_visual_presets_meet_wcag_aa_contrast(self):
        preset_css = (ASSETS / "styles/presets.css").read_text(encoding="utf-8")
        presets = _parse_presets(preset_css)
        self.assertEqual(len(presets), 24)
        pairs = (
            ("--ui-ink", "--ui-canvas"),
            ("--ui-ink", "--ui-surface"),
            ("--ui-ink-secondary", "--ui-surface"),
            ("--ui-muted", "--ui-surface"),
            ("--ui-muted", "--ui-canvas"),
            ("--ui-header-ink", "--ui-header"),
            ("--ui-action-ink", "--ui-action"),
            ("--ui-warn-ink", "--ui-warn-bg"),
            ("--ui-alert-ink", "--ui-alert-bg"),
        )
        for name, tokens in presets.items():
            check_pairs = list(pairs)
            if "--ui-lcd-bg" in tokens:
                check_pairs.extend([
                    ("--ui-lcd-ink", "--ui-lcd-bg"),
                    ("--ui-lcd-muted", "--ui-lcd-bg"),
                ])
            for fg_key, bg_key in check_pairs:
                with self.subTest(preset=name, pair=f"{fg_key}/{bg_key}"):
                    self.assertIn(fg_key, tokens)
                    self.assertIn(bg_key, tokens)
                    ratio = _contrast_ratio(tokens[fg_key], tokens[bg_key])
                    self.assertGreaterEqual(ratio, 4.5, f"{name} {fg_key}/{bg_key} contrast {ratio:.2f} < 4.5")

    def test_tactile_motion_library_coverage(self):
        motion_css = (ASSETS / "motion/tactile-motion.css").read_text(encoding="utf-8")
        motion_js = (ASSETS / "motion/tactile-motion.js").read_text(encoding="utf-8")
        gallery = (ASSETS / "motion-gallery.html").read_text(encoding="utf-8")
        guide = (SKILL_DIR / "references/tactile-motion.md").read_text(encoding="utf-8")
        classes = (
            ".tm-odometer", ".tm-splitflap", ".tm-gauge", ".tm-detent",
            ".tm-scrubber", ".tm-hold-guard", ".tm-toggle-guard", ".tm-knob",
            ".tm-fader", ".tm-drawer-stack", ".tm-toast-stack", ".tm-punch-list",
            ".tm-vu-bar", ".tm-stamp", ".tm-slide-lock", ".tm-thumbwheel",
            ".tm-rocker", ".tm-rail-stepper", ".tm-tab-bar", ".tm-curtain",
            ".tm-slide-panel", ".tm-flip-card", ".tm-copy-key", ".tm-liquid-bar",
            ".tm-spark-tape", ".tm-annunciator", ".tm-pin-keypad", ".tm-dual-key",
            ".tm-drum-picker", ".tm-matrix-pad", ".tm-command-bar", ".tm-crumb-trail",
            ".tm-split-pane", ".tm-file-drop", ".tm-progress-strip", ".tm-tag-rack",
            ".tm-dock", ".tm-magnetic", ".tm-morph-bar", ".tm-reorder-list",
            ".tm-tilt-plate", ".tm-radial-dial", ".tm-scramble", ".tm-icon-morph",
            ".tm-scroll-fade", ".tm-sort-table", ".tm-gantt-scrub", ".tm-tree-view",
            ".tm-flow-beam", ".tm-ring-gauge", ".tm-heatmap", ".tm-bar-chart",
            ".tm-diff-ledger", ".tm-pin-map", ".tm-terminal", ".tm-inline-edit",
            ".tm-otp-cells", ".tm-countdown", ".tm-undo-bar", ".tm-ticker-strip",
            ".tm-card-deck", ".tm-loupe-zoom", ".tm-code-block", ".tm-kanban-mini",
            ".tm-mini-cal", ".tm-kbd-hud", ".tm-letter-swap", ".tm-underline-sweep",
            ".tm-swatch-bar", ".tm-waveform", ".tm-currency-flow", ".tm-avatar-pile",
            ".tm-folder-peek", ".tm-pin-list", ".tm-exposure-ruler", ".tm-hover-rail",
            ".tm-duration-dial", ".tm-elastic-slider", ".tm-context-meter", ".tm-accordion-strip",
            ".tm-status-btn", ".tm-matrix-pulse", ".tm-count-badge", ".tm-ticket-stub",
            ".tm-uptime-track", ".tm-bullet-chart", ".tm-funnel-steps", ".tm-radar-sweep",
            ".tm-ecg-trace", ".tm-delta-pill", ".tm-chrono-watch", ".tm-patch-matrix",
            ".tm-compass-dial", ".tm-dip-bank", ".tm-eq-bank", ".tm-contact-sheet",
            ".tm-minimap", ".tm-toc-rail", ".tm-search-hl", ".tm-footnote-pop",
            ".tm-redaction", ".tm-hotkey-seq", ".tm-strength-bar", ".tm-tri-check",
            ".tm-rate-scale", ".tm-chip-input", ".tm-split-btn", ".tm-sig-pad",
            ".tm-spotlight-card", ".tm-marquee-3d", ".tm-slice-scrubber", ".tm-audit-trail",
            ".tm-resizer-box", ".tm-glass-shutter",
        )
        attrs = (
            "data-tm-odometer", "data-tm-splitflap", "data-tm-gauge", "data-tm-detent",
            "data-tm-scrubber", "data-tm-hold", "data-tm-toggle-guard", "data-tm-knob",
            "data-tm-fader", "data-tm-drawer-stack", "data-tm-toast-stack", "data-tm-punch-list",
            "data-tm-vu-bar", "data-tm-stamp", "data-tm-slide-lock", "data-tm-thumbwheel",
            "data-tm-rocker", "data-tm-rail-stepper", "data-tm-tab-bar", "data-tm-curtain",
            "data-tm-slide-panel", "data-tm-flip-card", "data-tm-copy-key", "data-tm-liquid-bar",
            "data-tm-spark-tape", "data-tm-annunciator", "data-tm-pin-keypad", "data-tm-dual-key",
            "data-tm-drum-picker", "data-tm-matrix-pad", "data-tm-command-bar", "data-tm-crumb-trail",
            "data-tm-split-pane", "data-tm-file-drop", "data-tm-progress-strip", "data-tm-tag-rack",
            "data-tm-dock", "data-tm-magnetic", "data-tm-morph-bar", "data-tm-reorder-list",
            "data-tm-tilt-plate", "data-tm-radial-dial", "data-tm-scramble", "data-tm-icon-morph",
            "data-tm-scroll-fade", "data-tm-sort-table", "data-tm-gantt-scrub", "data-tm-tree-view",
            "data-tm-flow-beam", "data-tm-ring-gauge", "data-tm-heatmap", "data-tm-bar-chart",
            "data-tm-diff-ledger", "data-tm-pin-map", "data-tm-terminal", "data-tm-inline-edit",
            "data-tm-otp-cells", "data-tm-countdown", "data-tm-undo-bar", "data-tm-ticker-strip",
            "data-tm-card-deck", "data-tm-loupe-zoom", "data-tm-code-block", "data-tm-kanban-mini",
            "data-tm-mini-cal", "data-tm-kbd-hud", "data-tm-letter-swap", "data-tm-underline-sweep",
            "data-tm-swatch-bar", "data-tm-waveform", "data-tm-currency-flow", "data-tm-avatar-pile",
            "data-tm-folder-peek", "data-tm-pin-list", "data-tm-exposure-ruler", "data-tm-hover-rail",
            "data-tm-duration-dial", "data-tm-elastic-slider", "data-tm-context-meter", "data-tm-accordion-strip",
            "data-tm-status-btn", "data-tm-matrix-pulse", "data-tm-count-badge", "data-tm-ticket-stub",
            "data-tm-uptime-track", "data-tm-bullet-chart", "data-tm-funnel-steps", "data-tm-radar-sweep",
            "data-tm-ecg-trace", "data-tm-delta-pill", "data-tm-chrono-watch", "data-tm-patch-matrix",
            "data-tm-compass-dial", "data-tm-dip-bank", "data-tm-eq-bank", "data-tm-contact-sheet",
            "data-tm-minimap", "data-tm-toc-rail", "data-tm-search-hl", "data-tm-footnote-pop",
            "data-tm-redaction", "data-tm-hotkey-seq", "data-tm-strength-bar", "data-tm-tri-check",
            "data-tm-rate-scale", "data-tm-chip-input", "data-tm-split-btn", "data-tm-sig-pad",
            "data-tm-spotlight-card", "data-tm-marquee-3d", "data-tm-slice-scrubber", "data-tm-audit-trail",
            "data-tm-resizer-box", "data-tm-glass-shutter",
        )
        self.assertEqual(len(classes), 114)
        self.assertEqual(len(attrs), 114)
        for cls in classes:
            with self.subTest(widget=cls):
                self.assertIn(cls, motion_css)
                self.assertIn(cls.lstrip("."), gallery)
                self.assertIn(cls, guide)
        for attr in attrs:
            self.assertIn(attr, motion_js)
            self.assertIn(attr, gallery)
        self.assertIn("createSpring", motion_js)
        self.assertIn("createSpring", guide)
        self.assertIn("prefers-reduced-motion", motion_css)
        self.assertIn("prefers-reduced-motion", motion_js)

    def test_visual_presets_and_preview_pass_strict_scanners(self):
        targets = (
            ASSETS / "styles/presets.css",
            ASSETS / "style-preview.html",
            ASSETS / "motion/tactile-motion.css",
            ASSETS / "motion/tactile-motion.js",
            ASSETS / "motion-gallery.html",
        )
        for target in targets:
            with self.subTest(scanner="devibe", target=target.name):
                proc = subprocess.run(
                    [sys.executable, str(DEVIBE), str(target), "--json", "--strict"],
                    capture_output=True, text=True, check=False,
                )
                self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
                report = json.loads(proc.stdout)
                self.assertEqual(report["vibe_score"], 0, report)
            if target.suffix in {".css", ".html"}:
                with self.subTest(scanner="slop_checker", target=target.name):
                    proc = subprocess.run(
                        [sys.executable, str(SLOP), "--json", "--strict", str(target)],
                        capture_output=True, text=True, check=False,
                    )
                    self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
                    report = json.loads(proc.stdout)
                    self.assertEqual(report["overall"], "PASS", report)
                    self.assertEqual(report["summary"]["fail"], 0)
                    self.assertEqual(report["summary"]["warn"], 0)
