---
name: ata-slides
description: Build ATA Engineering-branded, animated slide decks that explain a BIM, Revit or CAD addin or workflow, as a claude.ai Slides artifact with live SVG animations plus a local source copy. Follows the workflow used for the WCS Setup Addin deck. Plan the storyline (cover, illustrated overview, part dividers, one slide per step with Input, What the addin does, Output and an animated diagram, issue strips, naming, open points, closing), upload the ATA logos and backgrounds, write deck.json and slide HTML in the ATA style, animate each step, publish fast in batches, and revise after in-page edits. Use this skill whenever someone asks for a presentation, slides, deck, walkthrough or explainer about an addin, plugin, Revit tool, BIM process, WCS or PBP coordinates, model segregation, file naming or any ATA BIM Unit workflow, or asks to revise, extend or restyle an ATA deck, even if they never say Slides artifact.
---

# ATA addin workflow decks

This skill turns an addin or BIM workflow into an ATA-branded, animated presentation: a claude.ai **Slides artifact** where each step has a live diagram, plus a source copy on the person's PC. It is the workflow that produced the *WCS Setup Addin* deck (26 slides, https://claude.ai/artifact/1zDxmw6NFPmc5R4KxHkrvd), including everything the person corrected along the way.

Who it is for: ATA Engineering's BIM Unit, which builds Revit and CAD addins and presents their workflows to engineers and management. They chose a Slides artifact over PowerPoint because animation explains coordinate moves and rotations far better than static shapes. They want results fast, and they edit decks directly in the page after delivery.

## Files in this skill

| File | Read it when |
|---|---|
| `references/ata-style.md` | Before writing any slide: palette, type scale, title row, footer, cards, issue strip, diagram colours, icons |
| `references/slide-templates.md` | While writing slides: full HTML for cover, overview, part divider, step, note, result, reference, open points, closing |
| `references/animations.md` | While animating a step: the embed skeleton, reusable patterns and a full worked example |
| `references/slides-format-cheatsheet.md` | As a quick reminder of the Slides type's limits and publish calls (the type's own docs win) |
| `assets/brand/` | ATA logos (dark and white) and the two slide backgrounds, to upload into a new deck |

## Rules the person set

Each rule came from feedback on the WCS deck, so it reflects what the person actually wants. Keep all of them.

1. **Fast turnaround.** Post a short status as soon as you start. Publish the cover the moment it exists, then the rest in batches. During revisions, publish each fix as soon as it is done instead of saving them up. (They said a revision was "taking too long".)
2. **Exact mechanisms, never invented ones.** Every "What the addin does" card and every animation must match the notes. If a step is ambiguous, ask once, or state the reading you chose. (The person corrected Step 3: the Arch CAD moves by its PBP onto the WCS PBP, then the WCS rotates about the PBP to match the Arch CAD, not the other way round.)
3. **Issues live on the step they affect.** Show each problem on the step slide that solves it, as a navy issue strip with an amber Warning icon. Don't make a separate "why we need the addin" slide.
4. **Slide 2 is an illustrated overview** of the whole workflow: a pictogram tile per step, grouped by part, with each part's output shown as a screenshot. It is not a list of problems.
5. **No bronze accent bar** above titles. The person deleted it from the deck; don't bring it back.
6. **Be honest about status.** Label draft conventions as drafts, example values as "(example)", and credit sources (people as the notes name them, document numbers) on the slide or on the closing slide.
7. **Pitfalls get a note slide.** A unit or data trap (Revit shows PBP coordinates in cm) gets its own short slide right after the step where it bites.
8. **Respect in-page edits.** Before republishing a slide, read the live version and build on it. A refused publish means the person edited the deck: merge your change onto the version the refusal returns.
9. **Don't render, screenshot or "verify" the deck** unless asked. It costs time the person doesn't want spent, and the Slides type says not to.

## Workflow

### 1. Gather the material

Collect what the deck has to explain: workflow notes (steps, inputs, outputs, who does what), issues found on real projects, screenshots (masterplan, site plans) and reference documents (naming convention appendices, segregation plans). Read PDFs with the Read tool (`pages` for long ones) and note document numbers for the sources line. Check project memory for earlier decks, naming references and corrections.

Then write one line per step: input, what the addin does, output. These lines become the step cards and drive the animations, so get them right before designing anything. Where the notes leave a mechanism unclear, this is the moment to ask.

### 2. Plan the storyline

Default arc; stretch or shrink it to the material:

| Slide | Background | Content |
|---|---|---|
| Cover | dark | kicker "BIM addin workflow", "**Name** Addin", one-line promise, "Month YYYY · Confidential · ATA internal", animated site outline |
| Overview | light | a pictogram tile per step, one row per part, each part's output beside or below its row |
| Part divider | dark | "Part N of M", part title, one chip per step; push transition |
| Step slides | light | "**Step N** · verb phrase"; issue strip if any; Input / What the addin does / Output cards on the left; animation on the right |
| Note slides | light | one statement plus a small animation, for pitfalls |
| Part result | light | the part's output (for example the masterplan screenshot) with check items |
| Reference | light | a real project example (link tree plus table) with its issue banner |
| Naming | light | draft convention with a Draft pill, applied example files, comparison with the older convention |
| Open points | light | numbered rows of decisions still needed |
| Closing | dark | "**Questions** and discussion", sources line, the cover animation again |

Group slides into sections (`intro`, `part1`, `part2`, ..., `naming`, `close`), each with a one-sentence description. Keep one message per slide. Titles read "**Bold** · light" in sentence case.

### 3. Create the deck from the Slides type

1. Call `Artifact` with `action: "quickstart"`, `intent: "slides"`. Skip the design systems it lists: the ATA style in this skill is the brand.
2. Create the deck: `publish` with the Slides `type_url`, a `title` and `auto_open: "after_first_write"`, with no files.
3. The result names the type's instructions and reference pages (craft, deck-files, format, fonts, diagrams, diagram-recipes). Read them. Where they disagree with this skill, the type wins; the cheat sheet here is only a reminder.

### 4. Set up the local folder

On the person's PC, keep the source in `E:\BIM Dev Projects\<Deck Name>\`:

```
<Deck Name>\
  assets\            logos, backgrounds, screenshots (copy the brand files from this skill's assets\brand)
  project\deck.json  the index: order, sections, fonts
  project\slides\    one <id>.html per slide
```

Every publish uses `root` set to that folder, so published paths are `project/...`. When the PC isn't available, use a working folder and offer the files at the end.

### 5. Put the images in the deck

Blob URLs belong to one artifact, so a new deck needs its own copies of every image:

- Upload: `publish` with `url`, `asset: true` and `file_paths` (up to 25 per call). Each result gives a `/_blob/<id>` URL.
- Or copy the brand files server-side from the WCS deck: list its assets (`action: "list"`, `scope: "assets"`, its `url`), then `publish` with your `url`, `asset: true`, `from_url` and `asset_ids`.

Write the blob URLs into `blobs.md` in the deck folder so every slide uses the same ones.

### 6. Index and cover first

Write `project/deck.json` with the complete order, the sections and the IBM Plex Sans Arabic face (example in the cheat sheet), and `project/slides/cover.html` from the template. Publish both in one call. The person can open the deck while you write the rest.

### 7. Write and publish the other slides

Copy the matching template from `references/slide-templates.md`, then fill in the content. For each step slide:

- Cards: Input / What the addin does / Output, one sentence each, in the team's own terms (PBP, WCS, Arch CAD, zone, building type, discipline, ACC).
- Issue strip, when a real project exposed a problem this step solves.
- Animation: follow `references/animations.md`. Show the mechanism in numbered phases that match the card text, label example numbers "(example)", and end on the output.
- Footer: section name and "NN / total".

Publish in batches of up to 15 files; each call carries only new or changed files. Send `deck.json` only when the order, titles or sections change, and put it in the last call of the batch.

### 8. Hand over

Reply with the deck link and the local folder path, plus one line on what's inside. Link a specific slide as `<deck url>#slide-N`. Talk about slides by number and title, never by file names, blobs or JSON. Then save to project memory: deck link, folder, structure, style decisions and any corrections the person made.

## Revising a deck

- Read the live slide first (`Artifact`, `action: "read"`, `path: "project/slides/<id>.html"`) and refresh the local copy from it.
- Post a one-line status, then publish each fix as soon as it is ready.
- To add, remove or reorder slides, change `order` (and `sections`) in deck.json in the same call. Delete a slide with `"project/slides/<id>.html": null`.
- When the slide count changes, renumber every footer "NN / total" with the Edit tool; a regex over these lines easily hits the wrong number.
- To move an issue onto a step slide, add the issue strip at top 184 and shift the cards and embed down (the issue-strip layout in `references/slide-templates.md`).

## Pitfalls that cost time last time

- An inline `<svg>` on a slide may not contain `<text>`, and its width and height must equal its viewBox. Put labels in HTML, or draw inside an `<x-embed>`.
- Text is 24px minimum everywhere, inside embeds too.
- Pinned boxes stay inside 1792 × 952 (left + width ≤ 1792, top + height ≤ 952). The footer sits at bottom 64px.
- An `<x-embed>` is at most 16 KB and a slide holds at most 8. Each must draw a held frame when `navigator.webdriver` is true, or PDF and PPTX exports come out blank.
- Only the listed `x-icon` names exist (see `references/ata-style.md`).
- Bronze text only at 44px or larger on navy. Status colours always come with words.
- On Windows, globbing `E:\BIM Dev Projects` can time out; use PowerShell `Get-ChildItem` instead.
- Read slide files as UTF-8 (`Get-Content -Encoding UTF8`); the default console encoding turns "·" into mojibake.
