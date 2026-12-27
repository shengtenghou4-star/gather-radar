"""Build one self-contained page from a fixed file list. Python 3.10+."""
import base64
import hashlib
import json
from pathlib import Path
import re

root = Path(__file__).resolve().parent
def read(name):
    p = root/name
    if p.is_symlink() or root not in p.resolve().parents:
        raise ValueError(name)
    return p.read_text(encoding="utf-8")

def digest(data):
    return "sha256-" + base64.b64encode(hashlib.sha256(data.encode()).digest()).decode()

texts = {}
for line in read("src/locale.txt").splitlines():
    if not line: continue
    k, v = line.split("=", 1)
    if k in texts or len(v.split("|")) != 11 or not all(v.split("|")):
        raise ValueError(k)
    texts[k] = v
config = "const TEXT=" + json.dumps(texts,ensure_ascii=False).replace("</","<\\/") + ";\n"
js = config + read("src/common.js") + "\n" + re.sub(r"(?m)^export ", "", read("src/core.js")) + "\n" + read("src/app.js") + "\nstart();\n"
css = read("src/style.css")
if "</script" in js.lower() or "</style" in css.lower(): raise ValueError("inline closing tag")
html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src '{digest(js)}'; style-src '{digest(css)}'; connect-src 'none'; img-src data:; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'; worker-src 'none'">
<meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="data:,"><title>Gather Radar</title><style>{css}</style></head>
<body><header></header><main></main><dialog id="modal"></dialog><div id="toast" role="status"></div><script>{js}</script></body></html>
"""
(root/"index.html").write_bytes(html.encode("utf-8"))

