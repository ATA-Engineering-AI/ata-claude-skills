#!/usr/bin/env python3
"""Build one self-contained ATA report page from its source.

    python -I build_report.py <report folder>/src/report.html <report folder>/dist/<Name>.html

Inlines the kit (<link href="kit/ata-report.css">, <script src="kit/ata-report.js">) and every
local image (src="assets/...", url(assets/...)) as data: URIs, so the same file works as the
claude.ai artifact, as a file you can email, and as the input for make_pdf.py.
Then checks the things that broke reports before; problems print as ERROR or WARN.
Exit code 1 when there is an ERROR.
"""
import base64, mimetypes, os, re, sys

ALLOWED_SCRIPT_HOSTS = ("https://cdnjs.cloudflare.com/", "https://cdn.jsdelivr.net/npm/", "https://unpkg.com/",
                        "https://cdn.tailwindcss.com/", "https://code.jquery.com/")
ALLOWED_STYLE_HOSTS = ("https://fonts.googleapis.com/",)
MIME = {".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
        ".webp": "image/webp", ".gif": "image/gif", ".woff2": "font/woff2", ".ttf": "font/ttf"}


def data_uri(path):
    ext = os.path.splitext(path)[1].lower()
    mime = MIME.get(ext) or mimetypes.guess_type(path)[0] or "application/octet-stream"
    with open(path, "rb") as f:
        return "data:%s;base64,%s" % (mime, base64.b64encode(f.read()).decode("ascii"))


def build(src, dst):
    base = os.path.dirname(os.path.abspath(src))
    html = open(src, encoding="utf-8").read()
    problems, sizes = [], {}

    def local(rel):
        p = os.path.normpath(os.path.join(base, rel))
        if not os.path.isfile(p):
            problems.append(("ERROR", "missing file: %s" % rel))
            return None
        return p

    def css_link(m):
        p = local(m.group(1))
        return "<style>\n%s\n</style>" % open(p, encoding="utf-8").read() if p else m.group(0)

    def js_src(m):
        p = local(m.group(1))
        return "<script>\n%s\n</script>" % open(p, encoding="utf-8").read() if p else m.group(0)

    html = re.sub(r'<link\s+rel="stylesheet"\s+href="((?!https?:)[^"]+\.css)"\s*/?>', css_link, html)
    html = re.sub(r'<script\s+src="((?!https?:)[^"]+\.js)"\s*>\s*</script>', js_src, html)

    def img(m):
        rel = m.group(2)
        p = local(rel)
        if not p:
            return m.group(0)
        sizes[rel] = os.path.getsize(p)
        return m.group(1) + data_uri(p) + m.group(3)

    html = re.sub(r'(\ssrc=")((?!https?:|data:|#)[^"]+\.(?:png|jpe?g|svg|webp|gif))(")', img, html)
    html = re.sub(r'(url\(["\']?)((?!https?:|data:|#)[^"\')]+\.(?:png|jpe?g|svg|webp|gif))(["\']?\))', img, html)

    # ---- checks ----
    if not re.search(r"<title>[^<]{2,}</title>", html[:8192]):
        problems.append(("ERROR", "no <title> in the first 8 KB"))
    if re.search(r"<(!doctype|html|head|body)\b", html, re.I):
        problems.append(("WARN", "the artifact adds its own doctype/html/head/body; leave them out of the source"))
    ids = re.findall(r'\sid="([^"]+)"', html)
    dup = sorted({i for i in ids if ids.count(i) > 1})
    if dup:
        problems.append(("ERROR", "duplicate ids (prefix marker and gradient ids with the animation name): %s" % ", ".join(dup)))
    figs = re.findall(r'<figure[^>]*class="[^"]*\banim\b[^"]*"[^>]*data-anim="([^"]+)"', html)
    regs = re.findall(r"ATA\.anim\(\s*['\"]([^'\"]+)['\"]", html)
    for f in figs:
        if f not in regs:
            problems.append(("ERROR", "figure data-anim=%s has no ATA.anim('%s', ...) script" % (f, f)))
    for r in regs:
        if r not in figs:
            problems.append(("ERROR", "ATA.anim('%s') has no <figure class=\"anim\" data-anim=\"%s\">" % (r, r)))
    for src_url in re.findall(r'<script[^>]+src="(https?:[^"]+)"', html):
        if not src_url.startswith(ALLOWED_SCRIPT_HOSTS):
            problems.append(("ERROR", "script host not allowed in artifacts: %s" % src_url))
        elif re.search(r"@latest|/latest/", src_url):
            problems.append(("ERROR", "pin an exact library version: %s" % src_url))
    for href in re.findall(r'<link[^>]+rel="stylesheet"[^>]+href="(https?:[^"]+)"', html):
        if not href.startswith(ALLOWED_STYLE_HOSTS):
            problems.append(("ERROR", "stylesheet host not allowed in artifacts: %s" % href))
    for m in re.finditer(r'<img\b(?![^>]*\balt=)[^>]*>', html):
        problems.append(("WARN", "image without alt text near: %s" % m.group(0)[:60]))
    for rel, n in sizes.items():
        if n > 600_000:
            problems.append(("WARN", "large image %s (%d KB); resize to about 1600 px wide" % (rel, n // 1024)))
    if "window.print" in html:
        problems.append(("WARN", "window.print() does nothing inside an artifact; make the PDF with make_pdf.py"))

    os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
    with open(dst, "w", encoding="utf-8", newline="\n") as f:
        f.write(html)
    total = len(html.encode("utf-8"))
    if total > 15 * 1024 * 1024:
        problems.append(("ERROR", "page is %.1f MB; the artifact limit is 16 MB" % (total / 1048576)))

    print("built %s  (%d KB, %d animations, %d images inlined)" % (dst, total // 1024, len(regs), len(sizes)))
    for level, msg in problems:
        print("%s  %s" % (level, msg))
    return 1 if any(l == "ERROR" for l, _ in problems) else 0


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    sys.exit(build(sys.argv[1], sys.argv[2]))
