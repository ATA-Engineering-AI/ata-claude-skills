# ATA style for reports

The house style of the ata-slides decks, translated to a scrolling page and an A4 PDF. All of it lives in `assets/kit/ata-report.css`; this page says what each piece is for. Use the classes as they are: consistency across editions matters more than novelty in one.

## Contents
1. Palette
2. Type
3. Page structure
4. Components
5. Motion classes
6. Icons
7. Brand assets
8. Writing

## 1. Palette

The same tokens as the decks, as CSS variables:

| Token | Hex | Use in reports |
|---|---|---|
| `--navy` | `#273745` | cover, dateline, divider bands, step cards, table heads, story heads, footer; title text |
| `--bluegrey` | `#C5CFD6` | page ground around the sheet; secondary text on navy; Arch CAD in diagrams |
| `--bronze` | `#A87754` | chapter numbers and open-point numbers on navy (large only), PBP, movement arrows, reading-progress bar |
| `--sand` | `#F3D3AB` | labels on navy (Input, Issue:), ticker dots, contents numbers, WCS in diagrams |
| `--slate` | `#5E6B77` | dividers on navy, muted notes, "No data" chip |
| `--deep` | `#3E4B57` | contents bar, secondary text on paper, diagram grid lines |
| `--mist` | `#EEF2F4` | text on navy, 30-second-read panel, as-of strip |
| `--line` | `#A8AAAC` | the rule beside the cover logo |
| `--green` | `#26704A` | Green, Done, up trends, always with words |
| `--amber` | `#D9A21B` | Amber, Due, Draft pill, warning icon; navy text on it |
| `--red` | `#B3261E` | Red, Late, down trends, critical rows, always with words |

Surfaces: `--paper` (`#FBFCFD`, the sheet), `--rule` (`#D5DCE1`, card borders and table lines), `--zebra` (`#F4F6F8`, even table rows). The sheet is a printed document and stays paper in both themes; only the ground around it turns dark (`#16202A`) in dark mode.

Contrast: on navy use mist for body text and sand for labels; on paper use navy and deep. Never put bronze body text on paper.

## 2. Type

**IBM Plex Sans Arabic** (weights 200 to 700) for everything, **IBM Plex Mono** for metadata, codes, dates and ids, both from Google Fonts. Inline SVG figures use the page fonts too (unlike deck embeds).

| Role | Size / weight | Class |
|---|---|---|
| Cover title | 34 to 54 px / 300, key words in `<b>` (600) | `.cover h1` |
| Chapter title in the divider | 20 to 26 px / 300, `<b>X</b> · Y` | `.divider h2` |
| Chapter number | 34 px / 600, bronze | `.divider .no` |
| Sub-heading | 20 px / 300, `<b>Step 3</b> · Verb phrase` | `h3.t` |
| Lead paragraph | 17 px | `.lead` |
| Body | 16 px / 1.6 | default |
| Card body | 16 px / 300 | `.card p` |
| Label | 12 px / 600, uppercase, 2.5 px tracking | `.label` |
| Metadata, ids, dates | 11 to 13 px Plex Mono, uppercase for keys | `.mono`, `.note`, `dt` |

Nothing smaller than 11 px on screen. In the PDF the body prints at 10.5 pt.

## 3. Page structure

Top to bottom, every report has:

1. **Cover** `header.cover`: dark background image, white logo, kicker, edition chip, h1, one-line promise, "Month YYYY · Confidential · ATA internal", an animated cover figure on the right, and the masthead `dl.meta` across the bottom. In the PDF the cover fills page 1 edge to edge.
2. **Dateline** `.dateline`: place, the headline **ticker** (`.ticker .track span` with `r`, `a` or `g` for the dot colour), date pill. The ticker scrolls on screen and pauses on hover; in the PDF it prints as a list.
3. **As-of strip** `.asof`: data as of, sources, limits.
4. **Contents bar** `nav.toc`: sticky; numbered links to chapter ids, the current chapter underlined in sand, a bronze reading-progress line. `.print-toc` replaces it in the PDF.
5. **Chapters** `section.chapter` with an `id`, each opened by a `.divider` band (number, rule, title, optional source note on the right; the ATA peak mark sits faintly in the corner). Add `newpage` to start a chapter on a new PDF page.
6. **Footer** `footer.foot`: white logo, report name, edition, date, classification.

The sheet is at most 1120 px wide; below 820 px everything stacks to one column.

## 4. Components

| Component | Class | Use it for |
|---|---|---|
| 30-second read | `.read` (`.amber`, `.red`, `.green` change the rule) | the summary at the top of a chapter, a director's question, a "so what" |
| KPI tiles | `.kpis > .kpi` (`.r`, `.a`, `.g` colour the top edge) | three to five headline numbers; `.v` value, `.k` key, `.d` delta with `.trend` |
| Status chip | `i.rag.r/.a/.g/.n` with the word inside | RAG exposure: Red, Amber, Green, No data |
| Badge | `.badge.done/.due/.late/.open` | action status in tables |
| Trend | `.trend.up/.down/.flat` with ▲ ▼ ● and a number | change since the last edition |
| Draft pill | `.draft` with the warning icon | anything not agreed yet |
| Issue strip | `.issue` (`.crit` adds a red edge) | the real-project problem a step or story solves; "Issue:" in sand |
| Step block | `.step > .cards > .card` ×3 + `figure.anim` | Input / What the addin does / Output with the animated diagram |
| Story card | `article.story` with `.story-h` and three `.story-b` columns | one project: Where it stands / Exposure (RAG chips) / Next move |
| Table | `.tbl > table` (`tr.crit` tints a critical row; `td.id`, `td.date` set mono) | actions, decisions, registers, comparisons |
| Bar chart | `.bars > .row` (`.g/.a/.r` colour) with `.track i` and `--v:NN%` | progress or share per item; bars grow on scroll |
| Numbered rows | `.rows > .nrow` | open points and decisions; bronze numbers on navy |
| Check list | `ul.checks > li` (`.later` greys it) with the check or clock icon | what a part delivers, acceptance checks |
| Figure | `figure > img + figcaption` | screenshots, always with a caption and alt text |
| Record annex | `section.annex > details > summary + ol` | sources behind every line; opens fully in the PDF |
| Two and three columns | `.g2`, `.g3` | side-by-side cards or figures |
| Keep together | `.keep` | a sub-heading and the figure or table under it, kept on one PDF page |

## 5. Motion classes

| Class | Effect | Static (PDF, reduced motion) |
|---|---|---|
| `rv` | rises and fades in when scrolled to, if it starts below the first screen | shown at once |
| `stagger` (with `rv`) | children rise one after another | shown at once |
| `count` + `data-to="12"` | the number counts up from 0 when its block reveals; write the final number as the text | final number |
| `.bars` inside or as an `rv` block | bars grow from 0 to `--v` | full length |
| `figure.anim` + `ATA.anim` | live SVG diagram that starts when 35 % visible and pauses off screen | held frame |
| `.ticker` | scrolling headlines | wrapped list |

## 6. Icons

The kit injects a small stroke-icon sprite. Use `<svg class="ic"><use href="#i-NAME"/></svg>`; size it with `width`/`height`, colour it with `color`. Names: `warning`, `check`, `clock`, `book`, `users`, `bolt`, `link`, `up`, `down`, `tool`, `search`, `doc`. Add a name to `ICONS` in `ata-report.js` only when a report needs it.

## 7. Brand assets

| File | Use |
|---|---|
| `ATA_logo_white.png` | cover and footer (on navy), 40 to 46 px tall |
| `ATA_logo_dark.png` | on paper, if a chapter needs a logo |
| `bg_dark.jpg` | the cover background (`img.bg` inside `.cover`) |
| `bg_light.jpg` | optional light band behind a chapter opener or a full-width figure |
| `ata_peak.svg` | the ATA peak mark; the kit already uses it as the `--peak` watermark on dividers and the footer |

The same logos and backgrounds are in the ata-slides skill and in the WCS deck, so decks and reports match.

## 8. Writing

- Titles "**Bold** · light", sentence case; step headings "**Step 4** · Pick the site outlines".
- Card text: one plain sentence, about 110 characters at most. Story columns: two or three sentences.
- "·" as the separator in titles, kickers, metadata and footers. Labels in normal case; CSS uppercases them.
- The team's own words: PBP, WCS, Arch CAD, survey point, project north, zone, building type, discipline, overlay, attachment, ACC, IFC, clash, LOD.
- Dates as DD/MM/YYYY, times 24 h. Mark examples "(example)" and drafts "Draft". Credit people and documents as the sources name them.
- Short sentences, no em dashes, no hype. Every number says where it came from.
