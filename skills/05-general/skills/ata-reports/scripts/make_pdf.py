#!/usr/bin/env python3
"""Print a built ATA report page to an A4 PDF with headless Edge or Chrome.

    python -I make_pdf.py <dist>/<Name>.html [<dist>/<Name>.pdf] [--preview <folder>] [--pages 1,2,5]

The page is opened with ?pdf, so the kit draws every animation at its held frame, shows all
scroll-revealed content, opens the record annex and hides the ticker and contents bar.
Page size, margins, the full-bleed cover and the page footer come from the kit's @page rules.

With PyMuPDF installed (pip install pymupdf) it also prints the page count and, with
--preview, writes PNGs of the chosen pages (default: first three and last) so they can be looked at.
"""
import os, pathlib, shutil, subprocess, sys, tempfile

CANDIDATES = [
    os.path.expandvars(r"%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"),
    os.path.expandvars(r"%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"),
    os.path.expandvars(r"%ProgramFiles%\Google\Chrome\Application\chrome.exe"),
    os.path.expandvars(r"%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"),
    os.path.expandvars(r"%LocalAppData%\Google\Chrome\Application\chrome.exe"),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
]


def find_browser():
    env = os.environ.get("ATA_BROWSER")
    if env and os.path.isfile(env):
        return env
    for c in CANDIDATES:
        if os.path.isfile(c):
            return c
    for name in ("msedge", "google-chrome", "chromium", "chromium-browser", "chrome"):
        p = shutil.which(name)
        if p:
            return p
    sys.exit("No Edge or Chrome found. Set ATA_BROWSER to the browser's .exe path.")


def main(argv):
    args, opts, i = [], {}, 0
    while i < len(argv):
        if argv[i].startswith("--") and i + 1 < len(argv):
            opts[argv[i]] = argv[i + 1]
            i += 2
        else:
            args.append(argv[i])
            i += 1
    if not args:
        sys.exit(__doc__)
    html = pathlib.Path(args[0]).resolve()
    pdf = pathlib.Path(args[1]).resolve() if len(args) > 1 else html.with_suffix(".pdf")
    browser = find_browser()
    url = html.as_uri() + "?pdf"
    profile = tempfile.mkdtemp(prefix="ata-pdf-")
    cmd = [browser, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
           "--user-data-dir=" + profile, "--no-pdf-header-footer", "--run-all-compositor-stages-before-draw",
           "--virtual-time-budget=15000", "--print-to-pdf=" + str(pdf), url]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    finally:
        shutil.rmtree(profile, ignore_errors=True)
    if not pdf.is_file() or pdf.stat().st_size == 0:
        sys.exit("PDF not written.\n" + (r.stderr or "")[-2000:])
    print("wrote %s (%d KB) with %s" % (pdf, pdf.stat().st_size // 1024, os.path.basename(browser)))

    try:
        import pymupdf as fitz
    except ImportError:
        try:
            import fitz
        except ImportError:
            print("PyMuPDF not installed: skipped the page check and previews.")
            return
    doc = fitz.open(str(pdf))
    w, h = doc[0].rect.width / 72 * 25.4, doc[0].rect.height / 72 * 25.4
    print("pages: %d  size: %.0f x %.0f mm" % (doc.page_count, w, h))
    blank = [i + 1 for i, p in enumerate(doc) if not p.get_text().strip() and not p.get_images()]
    if blank:
        print("WARN  pages with no text and no images: %s" % blank)
    if "--preview" in opts:
        out = pathlib.Path(opts["--preview"]).resolve()
        out.mkdir(parents=True, exist_ok=True)
        if "--pages" in opts:
            pages = [int(x) for x in opts["--pages"].split(",") if x.strip()]
        else:
            pages = sorted({1, 2, 3, doc.page_count} & set(range(1, doc.page_count + 1)))
        for n in pages:
            pix = doc[n - 1].get_pixmap(dpi=80)
            f = out / ("page-%02d.png" % n)
            pix.save(str(f))
            print("preview %s" % f)


if __name__ == "__main__":
    main(sys.argv[1:])
