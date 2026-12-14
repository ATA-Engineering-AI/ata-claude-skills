# ATA style for Slides decks

The house style of the WCS Setup Addin deck. Copy the snippets as they are; consistency across slides matters more than novelty on any one slide.

## Contents
1. Palette
2. Type
3. Slide shells (light and dark)
4. Title row and footer
5. Components: card, issue strip, issue banner, output tile, numbered row, step chip, check list, Draft pill, table, connector
6. Diagram vocabulary
7. Icons
8. Brand assets
9. Writing

## 1. Palette

| Name | Hex | Use |
|---|---|---|
| Navy | `#273745` | dark slide background; cards and panels on light slides; title text on light slides |
| Blue-grey | `#C5CFD6` | light slide background; secondary text on dark slides; Arch CAD in diagrams |
| Bronze | `#A87754` | PBP markers, movement arrows, big numbers on navy (text only at 44px or more) |
| Sand | `#F3D3AB` | card labels on navy, "Issue:" label, highlights, WCS in diagrams, north arrow |
| Slate | `#5E6B77` | footer rule and dividers on dark slides, muted strokes |
| Deep slate | `#3E4B57` | secondary text on light slides; chip fill on dark slides; diagram grid lines |
| Mist | `#EEF2F4` | body text on navy; light panels (output tiles, embed panels) |
| Line | `#A8AAAC` | title divider; footer rule on light slides |
| Green | `#26704A` | success pill, always with words ("Layouts match") |
| Amber | `#D9A21B` | Warning icon, Draft pill |
| Red | `#B3261E` | errors, always with words |

Contrast: on navy use mist for body text and sand for labels; on blue-grey or mist use navy and deep slate. Never put bronze body text on a light background.

## 2. Type

Font: **IBM Plex Sans Arabic**, loaded once through `faces` in deck.json (weights 200 to 700). Embeds can't see deck fonts, so their SVG text uses `"Segoe UI", Arial, sans-serif`, and codes use `Consolas, "Courier New", monospace`.

| Role | Size / weight | Extra |
|---|---|---|
| Cover and divider title (h1) | 96px / 300, key words in `<b>` | line-height 1.1 |
| Slide title (h2) | 56px / 300, `<b>X</b> · Y` | line-height 1.15 |
| Subtitle | 36px / 300 | line-height 1.35 |
| Big statement (note slides) | 44px / 300 | line-height 1.3 |
| Card body | 28px / 300 | line-height 1.35 |
| Card label | 24px / 600 | uppercase, letter-spacing 3px, sand on navy |
| Kicker and footer | 24px / 400 | uppercase, letter-spacing 4px |
| Small print, captions | 24px / 400 | deep slate on light slides |

Nothing is ever smaller than 24px.

## 3. Slide shells

Light slide (most content slides):

```html
<section id="SLIDE-ID" data-transition="fade" style="background:#C5CFD6;color:#273745;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:40px">
<img src="BG_LIGHT" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<!-- title row, content, footer -->
</section>
```

Dark slide (cover, part dividers, closing):

```html
<section id="SLIDE-ID" data-transition="push" style="background:#273745;color:#EEF2F4;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:24px">
<img src="BG_DARK" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<!-- logo row, title block, footer -->
</section>
```

Replace `BG_LIGHT`, `BG_DARK`, `LOGO_DARK` and `LOGO_WHITE` with this deck's `/_blob/...` URLs. Transitions: `fade` for content, `push` into a part divider, `magic` when consecutive slides share element ids.

## 4. Title row and footer

Title row on light slides (logo, thin line, title). There is **no** bronze bar above it.

```html
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_DARK" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<h2 style="font-size:56px;font-weight:300;line-height:1.15;color:#273745"><b>Step 3</b> · Measure the site rotation</h2>
</div>
```

On dark slides use `LOGO_WHITE` and put a kicker in place of the h2:

```html
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">Part 2 of 2</p>
```

Footer, light slides:

```html
<div style="position:absolute;left:128px;bottom:64px;width:1664px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #A8AAAC;padding:14px 0 0 0">
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#3E4B57">ATA Engineering</p>
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#3E4B57">Part 1 · Masterplan WCS</p>
<p style="font-size:24px;letter-spacing:4px;color:#3E4B57">07 / 26</p>
</div>
```

Footer, dark slides: same markup with `border-top:1px solid #5E6B77` and text colour `#C5CFD6`.

## 5. Components

**Step card** (three per step slide, stacked on the left; label Input, What the addin does, Output):

```html
<div data-build-in="rise 1 auto" style="position:absolute;left:128px;top:200px;width:520px;height:222px;background:#273745;border-radius:16px;padding:24px 30px;display:flex;flex-direction:column;gap:10px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#F3D3AB">Input</p>
<p style="font-size:28px;font-weight:300;line-height:1.35;color:#EEF2F4">The site coordinates and the PBP, entered by the user.</p>
</div>
```

Card positions: without an issue strip, tops 200 / 442 / 684 at 222px tall. With an issue strip, tops 268 / 495 / 722 at 208px tall and `padding:22px 30px`.

**Issue strip** (one line, full width, under the title, first build):

```html
<div data-build-in="rise 1 auto" style="position:absolute;left:128px;top:184px;width:1664px;height:64px;background:#273745;border-radius:16px;padding:0 28px;display:flex;align-items:center;gap:20px">
<x-icon name="Warning" style="color:#D9A21B;width:40px;height:40px"></x-icon>
<p style="font-size:28px;line-height:1.2;color:#EEF2F4"><span style="color:#F3D3AB"><b>Issue:</b></span> no project document gives the PBP coordinates, so the user has to enter them.</p>
</div>
```

Keep the sentence short enough for one line (about 95 characters after "Issue:").

**Issue banner** (longer text, lower on a reference slide):

```html
<div data-build-in="rise 6 auto" style="position:absolute;left:128px;top:788px;width:1664px;background:#273745;border-radius:16px;padding:22px 32px;display:flex;align-items:center;gap:24px">
<x-icon name="Warning" style="color:#D9A21B;width:48px;height:48px"></x-icon>
<p style="font-size:28px;line-height:1.35;color:#EEF2F4;width:1500px"><span style="color:#F3D3AB"><b>Issue on Al Rugban:</b></span> the WCS CAD couldn’t be found on ACC, so we couldn’t verify which site outline belongs to which zone.</p>
</div>
```

**Output tile** (mist panel with a screenshot, for the overview and results):

```html
<div data-build-in="rise 7 auto" style="position:absolute;left:1178px;top:218px;width:614px;height:252px;background:#EEF2F4;border-radius:16px;padding:16px 20px;display:flex;align-items:center;gap:20px">
<img src="SCREENSHOT" alt="Masterplan WCS in CAD: every site outline and the PBP" style="width:277px;height:220px;border-radius:8px;object-fit:cover">
<div style="width:277px;display:flex;flex-direction:column;gap:8px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#3E4B57">Output</p>
<p style="font-size:32px;font-weight:600;line-height:1.2;color:#273745">Masterplan WCS</p>
<p style="font-size:24px;line-height:1.35;color:#3E4B57">Every site outline and the PBP.</p>
</div>
</div>
```

**Numbered row** (open points; tops 196, 340, 484, 628, 772):

```html
<div data-build-in="rise 1 auto" style="position:absolute;left:128px;top:196px;width:1664px;height:128px;background:#273745;border-radius:16px;padding:0 40px;display:flex;align-items:center;gap:32px">
<p style="font-size:64px;font-weight:600;line-height:1;color:#A87754;width:96px">01</p>
<div style="width:2px;height:72px;background:#5E6B77"></div>
<div style="width:1260px;display:flex;flex-direction:column;gap:6px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#F3D3AB">Naming convention</p>
<p style="font-size:28px;font-weight:300;line-height:1.3;color:#EEF2F4">The naming is a draft. Agree the final fields and codes before files are created.</p>
</div>
<x-icon name="Book" style="color:#C5CFD6;width:48px;height:48px"></x-icon>
</div>
```

**Step chip** (part dividers; 190 × 160 at top 690, x = 128 + i × 210):

```html
<div data-build-in="pop 1 auto" style="position:absolute;left:128px;top:690px;width:190px;height:160px;background:#3E4B57;border:1px solid #5E6B77;border-radius:16px;padding:18px 20px;display:flex;flex-direction:column;gap:6px">
<p style="font-size:44px;font-weight:600;line-height:1;color:#A87754">06</p>
<p style="font-size:24px;line-height:1.25;color:#EEF2F4">Zones and types</p>
</div>
```

**Check list** (result slides; CheckCircle for done, Clock for later):

```html
<div data-build-in="rise 3 auto" style="position:absolute;left:128px;top:320px;width:790px;display:flex;flex-direction:column;gap:14px">
<div style="display:flex;align-items:center;gap:16px">
<x-icon name="CheckCircle" style="color:#273745;width:40px;height:40px"></x-icon>
<p style="font-size:28px;color:#273745">Site outlines at their real coordinates</p>
</div>
</div>
```

**Draft pill** (top right of a slide whose content is not agreed yet):

```html
<div data-build-in="pop 1 auto" style="position:absolute;left:1452px;top:92px;width:340px;height:44px;background:#D9A21B;border-radius:22px;display:flex;align-items:center;justify-content:center;gap:10px">
<x-icon name="Warning" style="color:#273745;width:26px;height:26px"></x-icon>
<p style="font-size:24px;font-weight:600;color:#273745">Draft · open to change</p>
</div>
```

**Table** (navy header row; the type styles the body rows):

```html
<table data-build-in="fade 1 auto" style="position:absolute;left:128px;top:196px;width:1664px;font-size:24px;color:#273745">
<tr style="background:#273745"><th style="width:22%;text-align:left;color:#EEF2F4">Field</th><th style="width:78%;text-align:left;color:#EEF2F4">Value</th></tr>
<tr><td>Project number</td><td>2319</td></tr>
</table>
```

**Connector** (link trees; `route="vh"` makes an elbow; dashed means overlay, solid means attachment):

```html
<x-connector data-build-in="fade 2 auto" x1="338" y1="336" x2="404" y2="242" route="vh" style="color:#273745;border-width:2px;border-style:dashed"></x-connector>
```

## 6. Diagram vocabulary

Use the same visual words on every slide so the audience learns them once:

| Thing | Drawing |
|---|---|
| Arch CAD | blue-grey `#C5CFD6` outline, faint fill (`fill-opacity .1`) |
| WCS CAD | sand `#F3D3AB` outline, faint fill |
| PBP | navy circle with a 4px bronze ring and a bronze X |
| Survey point or corner | small filled dot in the file's colour |
| Movement | bronze dashed line with an arrowhead marker |
| Rotation | sand arc that draws on, with a live angle counter in a navy pill |
| Success | green pill with a check mark and words |
| Grid | deep slate `#3E4B57` lines on a navy panel |
| North | sand arrow with an "N" |
| Highlight | sand fill at reduced opacity, or a pulse ring |

Overview pictograms (inline `<svg>` 162 × 88, `fill="none"`, round caps and joins, no `<text>`): strokes in sand for the thing the step produces, blue-grey for context, slate for axes and ground lines, bronze for the PBP.

## 7. Icons

`<x-icon name="...">` accepts only: Activity, Book, Chart, Chat, Check, CheckCircle, Clock, Cloud, Code, Database, Globe, GraduationCap, Home, Key, Lightbulb, Lightning, Link, Lock, PaperPlane, Play, Search, Settings, Star, ThumbsUp, Tool, Trust, Users, Verified, Warning, Wrench.

Size icons with `width` and `height`, and colour them with `color`.

## 8. Brand assets

`assets/brand/` in this skill:

| File | Use |
|---|---|
| `ATA_logo_dark.png` | logo on light slides (`LOGO_DARK`), shown at 152 × 60, `object-fit:contain` |
| `ATA_logo_white.png` | logo on dark slides (`LOGO_WHITE`) |
| `bg_light.jpg` | light slide background (`BG_LIGHT`) |
| `bg_dark.jpg` | dark slide background (`BG_DARK`) |

The same files already live in the WCS deck (https://claude.ai/artifact/1zDxmw6NFPmc5R4KxHkrvd). Their URLs there are below; they only work inside that deck, so use them when revising it, or copy the assets into a new deck with `from_url` and `asset_ids`:

| Asset | URL in the WCS deck |
|---|---|
| LOGO_DARK | `/_blob/1cf2728afb0aaa80a20a1a1752884cb3` |
| LOGO_WHITE | `/_blob/5a8f47872a747f32b3808b4badf2ba1d` |
| BG_DARK | `/_blob/ce8ba161da706b2b085a82490ad787bb` |
| BG_LIGHT | `/_blob/fd60178bd9aa1fac6cea5f6d8d78fee3` |
| Masterplan screenshot | `/_blob/8d1b5159d85bf55ba71683d26120fa99` |
| 2514 segregation site plan | `/_blob/b074ed0fea1511d81e15c30dfbfc8a79` |

## 9. Writing

- Titles: "**Bold** · light", sentence case, a verb phrase on step slides ("**Step 4** · Pick the site outlines").
- Card text: one plain sentence, about 110 characters at most.
- Use "·" as the separator in titles, kickers and footers. Type labels in normal case; CSS uppercases them.
- Use the team's own words: PBP, WCS, Arch CAD, survey point, project north, zone, building type, discipline, overlay, attachment, ACC.
- Mark examples "(example)" and drafts "Draft". Credit people and documents as the source material names them.
- Short sentences, no em dashes, no hype.
