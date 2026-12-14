# PDF export

Every report ships as an A4 portrait PDF made from the same built page. Viewers can't print from inside a claude.ai artifact (its frame blocks the print dialog and downloads), so the PDF always comes from `scripts/make_pdf.py` on the person's PC and is handed over as a file.

## Contents
1. How it works
2. Making the PDF
3. Page rules in the kit
4. Controlling page breaks
5. What to check
6. Troubleshooting

## 1. How it works

`make_pdf.py` opens `dist/<Name>.html?pdf` in headless Edge (or Chrome) and prints it. The `?pdf` flag puts the kit in static mode:

- every `ATA.anim` figure is drawn once at its `hold` time (the static fallback for the animations);
- scroll reveals, count-ups and growing bars show their final state;
- the record annex `<details>` open;
- the ticker prints as a wrapped list of headlines, the sticky contents bar is replaced by the printed contents list.

The same static mode switches on when a reader prefers reduced motion, when the browser is automated, and (through `beforeprint`) when someone prints the built file from a normal browser tab.

## 2. Making the PDF

```bash
python -I scripts/make_pdf.py "<folder>/dist/<Name>.html" --preview "<folder>/dist/preview"
```

- The PDF lands next to the HTML (`<Name>.pdf`) unless a second path is given.
- `--preview <folder>` writes 80 dpi PNGs of pages 1, 2, 3 and the last page (needs PyMuPDF: `pip install pymupdf`); `--pages 1,4,7` picks others. Read them with the Read tool.
- It prints the page count and A4 size, and warns about blank pages.
- Set `ATA_BROWSER` to a browser path if Edge and Chrome are not in their usual places.
- Fonts load from Google Fonts during printing, so stay online; offline the PDF falls back to Segoe UI.

Name the file like the report: `ATA-ENGINEERING <REPORT NAME> - v<N> - YYYY-MM-DD.pdf` for numbered editions.

## 3. Page rules in the kit

From `ata-report.css`:

- `@page { size: A4; margin: 14mm 12mm 16mm }`, with a footer in the bottom margin: "ATA Engineering" on the left and "page / pages" on the right (Chromium 131 or later; Edge and Chrome on the BIM PCs are newer).
- `@page :first { margin: 0 }`: the cover fills page 1 edge to edge, with no footer.
- Each report sets its own footer text in the source: `@page{@bottom-left{content:"ATA Engineering · <Report name> · Confidential"}}`.
- Colours print exactly (`print-color-adjust: exact`), so navy bands and chips keep their colour.
- Step blocks stack (three cards in a row above a full-width figure) so diagram text stays readable.
- Cards, story cards, figures, issue strips, numbered rows, table rows and annex groups don't split across pages; dividers stay with the content after them; table heads repeat on each page.

## 4. Controlling page breaks

- Add `newpage` to a `section.chapter` to start it on a new page. Good places: the first chapter after the front page, a long table, the record annex. Don't add it to every chapter; half-empty pages read badly.
- A block taller than a page will still split. Break long tables into groups with their own sub-heading, or move detail to the annex.
- To keep a heading with the figure or table under it, wrap both in `<div class="keep">` (it never splits across pages). Sub-headings `h3.t` already ask not to be left alone at a page foot, but Chromium does not always honour that, so use `keep` for a heading followed by a figure.
- For a print-only line (for example "Live version: <artifact link>"), use a `<p class="note">` inside `.print-toc`; it is hidden on screen.

## 5. What to check

Look at the previews and confirm:

1. The cover fills page 1, with the title, the cover figure and the whole masthead visible, and no white edge.
2. Page 2 starts with the dateline, the headlines and the contents list.
3. Each animated figure shows its held frame: the output and the green pill visible, no half-drawn shapes, no caption from the wrong phase.
4. No block is cut across pages in a way that hides content; no page is mostly empty except where `newpage` intends it.
5. The footer shows the report name and "page / pages" on every page except the cover.
6. Status chips and bars have their colours; text on navy is readable.

Fix in the source, rebuild, print again. Two rounds are usually enough.

## 6. Troubleshooting

| Symptom | Cause and fix |
|---|---|
| A figure is blank or half-drawn in the PDF | The `hold` time falls before shapes appear or after the fade-out. Pick a time inside the output phase. A script error also leaves it blank: open the built page in the browser pane and read the console. |
| Content invisible in the PDF | A custom `opacity:0` style outside the kit. Use `rv` instead, which the print rules reset. |
| Cover spills onto page 2 | Too many masthead fields or a very long title. Trim to eight fields, shorten the promise. |
| Wrong font | Offline, or the Google Fonts link was removed from the source. |
| No page numbers | Browser older than Chromium 131; update Edge, or accept the PDF without them. |
| "PDF not written" | Edge was blocked or still starting. Close other headless Edge processes and run again; set `ATA_BROWSER` to Chrome as a fallback. |
