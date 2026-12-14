# Paged A4 landscape report (company-profile style)

Use this format when the person asks for a report "like the company profile", for landscape pages, for a document to present page by page, or for an artifact that must look exactly like its PDF. Each page is a fixed 1123 × 794 px sheet (A4 landscape at 96 dpi). The scrolling format in `report-style.md` stays the default for newsletters and explainers.

Start from `assets/template/paged-landscape.html` with `assets/kit/ata-pages.css`, `ata-pages.js`, `export-pdf.js` and `kit/vendor/`.

## Folder and publishing

```
<Report Name>\src\
  index.html            copy of assets/template/paged-landscape.html
  kit\                  ata-pages.css, ata-pages.js, export-pdf.js, vendor\
  assets\brand\         logos, bg_dark.jpg, bg_white.jpg
  assets\img\           renders, figures, the second logo
```

Publish the `src` folder as a multi-file artifact: `index.html` plus every file under `kit` and `assets`, each at its relative path. Do not run `build_report.py` and do not inline images. A page with inlined renders passes 4 MB quickly, and then it can no longer be read back whole to merge the person's in-page edits or to print it. Keep `index.html` text only.

Declare the `downloads` capability on the artifact so the Download PDF button appears.

## Page anatomy

- Every page is `<div class="pw"><section class="page">…</section></div>`. The first child is the background, an `<img class="pbg">`: `bg_dark.jpg` on the cover, `bg_white.jpg` inside.
- Header `.phead`: dark ATA logo, grey rule `.vr`, chapter number `.no`, title `<h2><b>Bold</b> · light</h2>`, optional `.src` label at the right. No bronze bar.
- Footer `.pfoot`: three spans. Leave the last one empty; `ata-pages.js` writes "NN / NN", so pages can be added or removed without renumbering.
- Second logo (client or partner): set `data-logo-white`, `data-logo-dark` and `data-logo-alt` on `<body>`. It goes at the right end of every header, white on the cover and navy inside. Take the logo from a file the person names. If it exists in one colour only, make the other from its alpha channel and say so.

## Page types in the template

| Page | Classes | Use |
|---|---|---|
| Cover | `.page.cover`, `.ctop`, `.cbody`, `.cfig` | Title left, one image right. Prefer a real render to a diagram. |
| Summary | `.totrow` of `.bigstat`, `.tbl.wide` | Headline numbers on navy cards, one comparison table. |
| Option | `.opt`, `.phbox` + `img.render`, `.optside` | One page per option: image left; total, three `.mini` figures and the cost table right. |
| Image | `.page.rpage`, `figure.rbig` | One large render or drawing shown whole. One image per page. |
| Cards | `.g3` of `.ncard` | Assumptions and notes. |
| Figure | `figure.big` | One chart or diagram with a caption. |

Keep one page per option. Do not merge options onto shared pages or split an option's image and numbers across pages unless the person asks for that layout.

## Colour and background rules (each one came from a rejected draft)

- **Solid colours only.** No CSS gradients, no `rgba()`, no stacked translucent layers. One desktop viewer drew a translucent layered background as hot pink. A background is one opaque image; a tint is a solid hex.
- **Use the real brand backgrounds.** `bg_dark.jpg` and `bg_white.jpg` are the ATA tile pattern. Never draw a look-alike pattern in CSS. `bg_white.jpg` is the light pattern on white with a soft grey; if the person wants it lighter still, rebake it from `bg_light.jpg` with a lower gain instead of adding an overlay.
- **No sand (#F3D3AB) and no pale warm tints** on pages or in figures. They read as pink on screen. Bronze stays for small accents on navy.
- **Figures need colours that differ at a glance.** An all-navy-and-grey chart is unreadable. Use blue #1F6FB2 and orange #D98200 for the two main series, navy #273745 and teal #2A9D8F for the next two, red #C62828 only for excluded or failed items. Keep one meaning per colour across all figures in the report, and name the colours in the legend.
- Tables: white and #EEF2F4 rows, navy header, vertical lines between columns.

## Print and PDF

- `@page{size:A4 landscape;margin:0}`; each `.page` breaks after itself. Screen-only layout rules sit inside `@media screen`, because a narrow-window rule fires in print and stacks the grids.
- **Download PDF button** (`export-pdf.js`): captures every `.page` as shown and saves one A4 landscape PDF through the `downloads` capability. This is the PDF that always matches the live artifact, including the person's in-page edits. Its pages are images, so the text is not selectable; say that once.
- **Local PDF** with selectable text: `python -I scripts/make_pdf.py "<folder>/src/index.html" "<folder>/dist/<Name>.pdf"`. It matches the artifact only while the local source matches it.

## Working with in-page edits and comments

The person edits these reports through artifact comments, often many in a few minutes, and the page's own assistant applies them.

- Before any change, get the live version. Make small changes with a targeted edit of `index.html` against that version. Never republish the whole page from a local copy that may be behind.
- New or replaced images go in as separate files, then one small edit points the page at them.
- After a batch of comments, read the live `index.html` back (it is small when images are files) and update the local source before printing a PDF from it.
- When a comment asks for a change to one figure, check whether sibling comments ask the same for the others and handle them together.
- When the person rejects a restructure ("back to the previous one"), restore the earlier layout exactly; do not offer a third variant.

## Before a number or assumption changes

State any allowance, contingency or assumption you want to add in the chat first, and apply it only after the person agrees. Remove an assumption line when asked without rewording the rest.
