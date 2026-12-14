---
name: "ata-reports"
description: "Build ATA Engineering-branded reports in the look of the ata-slides decks (logos, backgrounds, IBM Plex, navy and bronze), in two formats. Scrolling report: an HTML artifact with live SVG animations plus an A4 PDF, for managers newsletters, intelligence briefs, project status reports, rollout reports and BIM or addin explainers. Paged report: A4 landscape pages in the company-profile style with a Download PDF button, for cost reports, option studies, render pages and client-facing documents. Plan the storyline, write it with the bundled kit, publish after the person says yes, make the PDF, and revise after in-page edits and comments. Use it whenever someone asks for an ATA report, newsletter, brief, digest, status or cost report, written explainer or PDF about a project, addin, Revit tool or BIM Unit workflow, or asks to revise, restyle or export one, even if they never say artifact or PDF. For slide decks use ata-slides."
---

# ATA reports

This skill is the sister of `ata-slides`. It turns project data, workflow notes or an addin into an ATA-branded **report**: one long page with a navy cover and masthead, a headline ticker, a sticky contents bar, numbered chapters and live SVG diagrams that play as the reader scrolls to them. The same file publishes as a claude.ai artifact and prints to an A4 PDF in which every animation is drawn at a held frame.

Who it is for: ATA Engineering's BIM Unit and its managers. The person likes the ata-slides decks and wants reports with the same look, motion and workflow. They want results fast, label drafts honestly, and sometimes edit pages after delivery.

## Files in this skill

| File | Read it when |
|---|---|
| `references/report-style.md` | Before writing: palette, type, page structure, every component class, writing rules |
| `references/report-templates.md` | While writing: HTML for each block, and the storylines for each report type |
| `references/animations.md` | While animating: the `ATA.anim` API, porting an ata-slides embed, patterns, four worked figures |
| `references/pdf-export.md` | Before the PDF: print rules, page breaks, `make_pdf.py`, what to check |
| `references/paged-landscape.md` | For a paged A4 landscape report in the company-profile style: folder, page types, colour rules, Download PDF button, handling in-page comments |
| `assets/kit/` | `ata-report.css` and `ata-report.js`, the shared kit; copy into every report's `src/kit/` |
| `assets/template/report.html` | The starting source: cover, masthead, ticker, contents, six chapters, two animations |
| `assets/template/paged-landscape.html` | The starting source for the paged format: cover, summary, option page, image page, cards page |
| `assets/kit/ata-pages.css`, `ata-pages.js`, `export-pdf.js`, `vendor/` | The paged kit: page styles, fit and footer numbering, the Download PDF button and its two libraries |
| `assets/brand/` | ATA logos (dark, white), the dark, light and white backgrounds, the ATA peak mark |
| `scripts/build_report.py` | Inlines the kit and images into one page and checks it |
| `scripts/make_pdf.py` | Prints the built page to A4 PDF with headless Edge or Chrome, with page previews |

## Choose the format first

- **Scrolling report** (default): newsletters, briefs, status reports, addin explainers. Everything below from "Workflow" on describes it.
- **Paged A4 landscape report**: when the person asks for the company-profile look, landscape pages, a report to present page by page, a cost or option study with renders, or an artifact that must look exactly like its PDF. Read `references/paged-landscape.md` and follow it in place of workflow steps 3 to 8. The rules below still apply.

If the person has not said which, ask once before building; switching format later means rebuilding the page.

## Rules

These carry over from the ata-slides feedback, adapted to reports. Keep all of them.

1. **Fast turnaround.** Post a one-line status when you start. Once the person agrees to publish, publish the cover, masthead and contents with chapter stubs first, then republish as chapters fill in. During revisions, publish each fix when it is ready.
2. **Ask before publishing.** The first publish of a report needs the person's yes in chat (reports often hold confidential project data). Republishing an artifact they already approved needs no new ask.
3. **Exact mechanisms, never invented ones.** Every step card, every number and every animation matches the source material. If something is ambiguous, ask once or state the reading you chose.
4. **Issues live where they bite.** A problem sits as an issue strip on the step or story it affects, not in a separate "problems" chapter.
5. **Be honest about status.** Draft conventions get a Draft pill, illustrative numbers say "(example)", and every chapter names its sources in the divider or the record annex. Status colours always come with words (Red, Amber, Green, Late, Done).
6. **No bronze accent bar above titles,** as in the decks. Bronze is for big numbers on navy, PBP markers and movement arrows only.
7. **Confidential sources stay out of the skill and out of other reports.** Use a report's own material only for that report.
8. **Respect in-page edits.** Before republishing, read the live artifact and fold any changes into the source. A refused publish means someone edited it: merge onto the version the refusal returns.
9. **Solid colours and real brand assets.** No CSS gradients, `rgba()` or layered translucent backgrounds (one viewer drew them hot pink), no sand or pale warm tints on pages or in figures, and no hand-drawn imitation of the ATA tile pattern: use the background images in `assets/brand/`.
10. **Figures must read at a glance.** Give each series a clearly different colour (blue, orange, navy, teal; red only for excluded items), keep one meaning per colour across the report, and never ship an all-navy-and-grey chart.
11. **Keep the page light.** Photos, renders and large figures are published as separate files beside the page, not inlined, so the live page can always be read back and merged with in-page edits.
12. **Say it before you change a number.** Propose any allowance, contingency or new assumption in chat and apply it only after the person agrees.
13. **Complete at rest.** Every chapter reads correctly with no animation: figures show their held frame until they scroll into view, and only content below the first screen ever waits to reveal. The kit does this; don't add your own `opacity:0` styles.

## Workflow

### 1. Gather the material

Collect what the report must say: registers, emails, meeting notes, model checks, screenshots, document numbers. Read PDFs with the Read tool (`pages` for long ones). For a large HTML source full of base64 images, strip `data:` URIs before reading. Check project memory for earlier editions, naming and corrections.

Write one line per chapter (its message) and, for workflow chapters, one line per step: input, what the addin does, output. These lines drive the step cards and the animations.

### 2. Plan the storyline

Pick the arc from `references/report-templates.md` (newsletter, intelligence brief, status report, addin explainer) and stretch or shrink it. Fix the masthead fields (edition, for, project, client, stage, scope, sources, classification), the ticker headlines (three to six, each with a status colour), and the chapter list. Number chapters only because readers cite them ("see 3"), and keep each chapter to one message. Titles read "**Bold** · light" in sentence case.

### 3. Set up the folder

On the person's PC keep reports in `E:\BIM Dev Projects\Reports\<Report Name>\` (use a working folder when the PC isn't available, and offer the files at the end):

```
<Report Name>\
  src\report.html     the source (copy of assets/template/report.html)
  src\kit\            ata-report.css, ata-report.js (copied from assets/kit)
  src\assets\brand\   logos, backgrounds (copied from assets/brand)
  src\assets\img\     screenshots and figures for this report
  dist\<Name>.html    built page: the artifact and the PDF source
  dist\<Name>.pdf     the PDF
```

Images are referenced relatively (`assets/img/site.png`) and inlined by the build, so the built page is one self-contained file. Resize screenshots to about 1600 px wide first.

### 4. Write the source

Start from the template. For each chapter copy the matching block from `references/report-templates.md` and fill it in. Add `class="rv"` to blocks that should rise in when scrolled to, `stagger` to grids whose children should follow one another, `count` with `data-to` to numbers that count up, and set `--v` on bar tracks. Set the `@page` footer text at the top of the source.

### 5. Animate

Follow `references/animations.md`. Every live diagram is a `<figure class="anim" data-anim="name">` holding an inline SVG, followed by a script that calls `ATA.anim('name', {loop, hold, setup, draw})`. Show the mechanism in numbered phases that match the step card, end on the output, and pick a `hold` time that explains the most: that frame is what the PDF and a reader with reduced motion see. To reuse an ata-slides embed, follow the porting steps there.

### 6. Build and check

```bash
python -I scripts/build_report.py "<folder>/src/report.html" "<folder>/dist/<Name>.html"
```

Fix every ERROR (missing file, duplicate id, a figure without its script, a disallowed host). Then look at the built page once in the browser pane. The pane can't open `file://` pages, so serve `dist` with a `.claude/launch.json` entry (`python -I -m http.server 8765 --bind 127.0.0.1 --directory "<folder>/dist"`) and `preview_start` it; remove the entry afterwards. Scroll top to bottom, confirm the animations start as they come into view and the console is clean, and look once at phone width. While the pane is hidden the page's animation frames and observers pause, so a stalled animation there is not a bug. Without a browser pane, rely on the build checks and the PDF previews.

### 7. Publish (after the person says yes)

1. Call `Artifact` with `action: "quickstart"`, `intent: "other"`, `design_systems: false`. The ATA style is the brand, and a report with live diagrams is a plain page, so build the page yourself rather than starting from a Docs or Data type. If the person explicitly wants an editable document instead, tell them the animations will not carry over and use the Docs type.
2. First publish: `file_path` set to `dist/<Name>.html`, an `icon` (`report`), and a one-sentence `description`. The page carries its own `<title>`.
3. Later publishes: the same `file_path` (or the artifact `url` in a new conversation, after reading it). Rebuild before every publish; a small text fix can go in `edits` on the built file only if you make the same change in the source.

Link a chapter as `<artifact url>#<chapter id>`.

### 8. Make the PDF

```bash
python -I scripts/make_pdf.py "<folder>/dist/<Name>.html" --preview "<folder>/dist/preview"
```

Look at the previews (cover, the first chapters, the last page) and check what `references/pdf-export.md` lists. Fix the source, rebuild, print again. Viewers can't print from inside the artifact (the frame blocks the print dialog), so the PDF always comes from this script; offer the file to the person.

### 9. Hand over

Reply with the artifact link, the PDF path and the local folder, plus one line on what is inside. Talk about chapters by number and title, never about files, kit or build steps. Save to project memory: artifact link, folder, structure, style decisions and any corrections.

## Revising a report

- Read the live artifact first (`Artifact`, `action: "read"`). If it differs from your last built page, carry the changes into `src/report.html` before editing.
- Post a one-line status, make the change in the source, rebuild, publish, and re-print the PDF if the person has one.
- When chapters are added or removed, renumber the divider numbers, the contents bar, the print contents list and any "see N" references together.

## Pitfalls

- A layout the person rejected ("back to the previous one") is restored exactly. Do not answer with a third variant.
- Screen-only responsive rules go inside `@media screen`; a bare `max-width` rule fires in print and stacks the grids.
- A page with inlined renders grows past 4 MB and can no longer be pulled back whole. If that has already happened, change it only with small targeted edits against the live version.

- Ids must be unique on the whole page. Inside figures use `data-n` names, not ids; marker and gradient ids get the animation name as a prefix (`rotate-ah`).
- SVG text scales with the figure. In a step block the figure is about 590 px wide on screen, so a 1080-wide viewBox needs text of 26 units or more; in the PDF the step stacks and the figure runs full width.
- `window.print()` does nothing in an artifact. A plain download link is blocked too. The one export that works is the paged kit's Download PDF button, which saves through the artifact's `downloads` capability; do not hand-roll another.
- Fonts come from Google Fonts only. The PDF needs a network connection for them; without one it falls back to Segoe UI.
- External scripts load only from cdnjs, jsDelivr, unpkg, the Tailwind CDN or jQuery, pinned to an exact version; the build flags anything else. Most reports need no library.
- On Windows, read and write sources as UTF-8 (`Get-Content -Encoding UTF8`); the default console encoding turns "·" into mojibake. Globbing `E:\BIM Dev Projects` can time out; use PowerShell `Get-ChildItem`.
- Run the scripts with `python -I` and pass paths as arguments; don't run them from inside a folder of untrusted files.
