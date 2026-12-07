"""Wraps each tools/<id>.part.html into a full page at apps/<id>.html.
Part file format: first line = JSON meta {"t":title,"s":subtitle,"acc":"#hex","on":"#hex"}; rest = body HTML + <script>."""
import json, os, glob, html
HEAD = """<!DOCTYPE html>
<html lang="en" style="--acc:{acc};--on:{on}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="kit.css"><script src="kit.js"></script></head><body><div class="wrap">
<div class="top"><h1>{t}</h1><div class="sub">{s} · by SSXDE_Dler</div></div>
"""
for p in sorted(glob.glob(os.path.join(os.path.dirname(__file__), "tools", "*.part.html"))):
    meta, body = open(p, encoding="utf-8").read().split("\n", 1)
    m = json.loads(meta)
    out = HEAD.format(t=html.escape(m["t"]), s=html.escape(m["s"]), acc=m["acc"], on=m.get("on", "#fff")) + body + "\n</div></body></html>\n"
    name = os.path.basename(p).replace(".part.html", ".html")
    open(os.path.join(os.path.dirname(__file__), "apps", name), "w", encoding="utf-8").write(out)
    print("built", name)
