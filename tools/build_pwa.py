#!/usr/bin/env python3
"""Build the installable web app in docs/ from game/index.html.

game/index.html is the single source (it is also published as a Claude artifact,
which supplies its own <html>/<head> wrapper). This script wraps it in a full
document with the PWA manifest, icons and service-worker registration.

Run: python3 tools/build_pwa.py
"""
import pathlib, re, hashlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / "game" / "index.html").read_text(encoding="utf-8")

split = src.index('<div class="studio"')
head_part, body_part = src[:split], src[split:]
head_part = head_part.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', "")

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="A quiz show that teaches Articulating Design Decisions by Tom Greever: 15 questions, a ₹1 Crore ladder, lifelines and a principle behind every answer.">
<meta name="theme-color" content="#05061A">
<meta name="color-scheme" content="dark">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Review Room">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
"""

SW_REG = """
<script>
if ("serviceWorker" in navigator) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
</script>
"""

html = HEAD + head_part + "</head>\n<body>\n" + body_part + SW_REG + "</body>\n</html>\n"
(ROOT / "docs" / "index.html").write_text(html, encoding="utf-8")

# Stamp the service worker cache name with a content hash so updates roll out.
version = hashlib.sha1(html.encode("utf-8")).hexdigest()[:10]
sw_tpl = (ROOT / "tools" / "sw.template.js").read_text(encoding="utf-8")
(ROOT / "docs" / "sw.js").write_text(sw_tpl.replace("__VERSION__", version), encoding="utf-8")
print("built docs/index.html and docs/sw.js, cache version", version)
