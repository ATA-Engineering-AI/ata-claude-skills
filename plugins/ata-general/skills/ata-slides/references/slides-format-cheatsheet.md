# Slides type cheat sheet

A reminder of the Slides artifact rules that mattered while building the WCS deck. **The Slides type's own instructions and reference pages win** whenever they differ from this page; read them each time you create a deck (they arrive with the create result).

## Files

```
project/deck.json          index: order, sections, fonts (keep the keys the type created)
project/slides/<id>.html   one <section id="<id>"> per file
```

Never publish `index.html`, `SKILL.md` or anything under `artifact-type/`; those belong to the type.

deck.json as used in the WCS deck (keep `v`, `createdOnFiles` and `designSystems` exactly as the type wrote them):

```json
{"v":4,"createdOnFiles":{"v":1,"at":"2026-11-10T08:41:28Z"},"lists":"css","title":"WCS Setup Addin","cover":"cover",
 "order":["cover","overview","part1","step1","step2","cm-note","step3-angle","step3-methods","step4","step5","masterplan","part2","rugban","step6","step7","step8","step9","step10","step11","step12","step13","naming","example-files","naming-compare","open-points","closing"],
 "sections":{
  "intro":{"description":"How the thirteen steps of the WCS setup addin fit together, in two parts.","start":"cover"},
  "part1":{"description":"Steps 1–5 build the masterplan WCS: coordinates, project north, site outlines and elevation.","start":"part1"},
  "part2":{"description":"Steps 6–13 turn the masterplan into checked, linked files for every zone, building and discipline.","start":"part2"},
  "naming":{"description":"The current draft naming convention, an applied example and how it differs from Al Rugban.","start":"naming"},
  "close":{"description":"Open points to agree, then questions.","start":"open-points"}},
 "faces":{"ibm-plex-sans-arabic":{"family":"IBM Plex Sans Arabic","href":"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@200;300;400;500;600;700&display=swap"}},
 "designSystems":[]}
```

## Slide format

- Canvas 1920 × 1080; use px units.
- Text 24px or larger everywhere.
- Pinned (absolutely positioned) boxes: left + width ≤ 1792 and top + height ≤ 952. Footers sit at `bottom:64px`.
- At most 200 elements per slide. More than 24 pinned children only directly on the `<section>`.
- Builds: `data-build-in="<effect> <step> auto"`, effects `fade`, `rise`, `drop`, `left`, `right`, `scale`, `pop`. Same step number means they appear together; `auto` plays them without clicks.
- Transitions on the section: `data-transition="fade"`, `"push"` or `"magic"` (magic morphs elements with matching ids on consecutive slides).
- Inline `<svg>` on a slide: no `<text>` inside, and `width`/`height` equal to the viewBox size.
- `<x-embed>`: a small HTML document (style, svg, script) that runs live; at most 16 KB each and 8 per slide; draw a held frame when `navigator.webdriver` is true.
- `<x-icon name="...">`: only the names listed in `ata-style.md`.
- `<x-connector x1 y1 x2 y2 route="vh">`: lines and elbows between boxes, in slide pixels; style with `color`, `border-width`, `border-style`.
- Tables: plain `<table>`; style the header row; the type styles the body.
- Images: only `/_blob/<id>` URLs from this deck's asset store (or `project/ds/...` paths).
- Speaker notes: one `<aside>` as the section's last child, up to 4000 characters.

## Publish calls

All publishes after the create use `url` (the deck) and `root` (the local deck folder):

| Goal | Call |
|---|---|
| Start a deck | `action:"quickstart"`, `intent:"slides"`; then `publish` with `type_url`, `title`, `auto_open:"after_first_write"` |
| First content | `publish` with `file_path:"<root>\\project\\deck.json"` and `files:{"project/deck.json":"project/deck.json","project/slides/cover.html":"project/slides/cover.html"}` |
| More slides | `publish` with `file_path` set to one of the files and `files` mapping up to 15 `project/slides/<id>.html` paths to themselves; add `project/deck.json` last only if the order, titles or sections changed |
| Delete a slide | `files:{"project/slides/<id>.html":null,"project/deck.json":"project/deck.json"}` with the id removed from `order` |
| Upload images | `publish` with `url`, `asset:true`, `file_paths:[...]` (up to 25); use the returned `/_blob/<id>` URLs |
| Copy images from another deck | `action:"list"`, `scope:"assets"`, `url:<other deck>` for ids; then `publish` with `url`, `asset:true`, `from_url:<other deck>`, `asset_ids:[...]` |
| Read a live slide | `action:"read"`, `url`, `path:"project/slides/<id>.html"` |
| Refused publish | the person edited in the page: merge your change onto the version the refusal returns and publish again, never resend unchanged |

Link a slide as `<deck url>#slide-N` (N counts from 1 in `order`).

## Talking to the person

Describe what happens to the deck ("slide 7 now shows the corrected rotation"), not the mechanism (files, JSON, blobs, publishes). Don't render, screenshot or verify the deck unless they ask.
