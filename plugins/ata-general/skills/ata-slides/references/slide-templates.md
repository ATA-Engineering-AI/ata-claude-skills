# Slide templates

Full HTML for each slide type in an ATA addin deck, taken from the WCS Setup Addin deck. Replace the placeholders (`LOGO_DARK`, `LOGO_WHITE`, `BG_LIGHT`, `BG_DARK`, `SCREENSHOT`) with this deck's `/_blob/...` URLs, and the sample text with your content. Component snippets and the palette are in `ata-style.md`; animation code is in `animations.md`.

## Contents
1. Cover (dark)
2. Overview (light, illustrated)
3. Part divider (dark)
4. Step slide (light): plain layout and issue-strip layout
5. Note slide (light)
6. Part result (light)
7. Reference slide: link tree, table and issue banner (light)
8. Open points (light)
9. Closing (dark)

Coordinates: the slide is 1920 × 1080 with 128px side margins, so content spans x 128 to 1792. The title row ends near y 150; content starts at y 184 to 200; keep pinned boxes above y 952 because the footer sits at bottom 64px.

## 1. Cover (dark)

The embed draws a rotated site outline, its zones and street, then shows the PBP with a pulse and a north arrow. For an addin that isn't about sites, swap the drawing and keep the structure (grid, draw-on, loop, held frame).

```html
<section id="cover" data-transition="fade" style="background:#273745;color:#EEF2F4;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:24px">
<img src="BG_DARK" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_WHITE" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">BIM addin workflow</p>
</div>
<div style="flex:1"></div>
<h1 style="width:860px;font-size:96px;font-weight:300;line-height:1.1;color:#EEF2F4"><b>WCS Setup</b> Addin</h1>
<p style="width:780px;font-size:36px;font-weight:300;line-height:1.35;color:#C5CFD6">From site coordinates to named, linked Revit files for every zone and building.</p>
<p style="font-size:24px;letter-spacing:3px;text-transform:uppercase;color:#C5CFD6">November 2026 · Confidential · ATA internal</p>
<x-embed style="position:absolute;left:1000px;top:150px;width:792px;height:720px">
<style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block}text{font-family:"Segoe UI",Arial,sans-serif}</style>
<svg width="792" height="720" viewBox="0 0 792 720">
<g id="g" stroke="#3E4B57" stroke-width="1" opacity="0"></g>
<g transform="translate(396 380) rotate(-25)">
<polygon id="f" points="-330,-160 300,-160 330,120 120,170 -300,170" fill="#F3D3AB" opacity="0"/>
<polygon id="o" points="-330,-160 300,-160 330,120 120,170 -300,170" fill="none" stroke="#F3D3AB" stroke-width="3" stroke-linejoin="round"/>
<path id="z" d="M -40 -160 L -20 170 M 140 -160 L 160 160 M -40 10 Q -170 40 -315 2" fill="none" stroke="#C5CFD6" stroke-width="2"/>
<polygon id="s" points="-300,195 120,195 330,145 340,175 125,222 -295,222" fill="none" stroke="#C5CFD6" stroke-width="2" stroke-linejoin="round"/>
<g id="p" opacity="0"><circle id="r" cx="-300" cy="170" r="16" fill="none" stroke="#A87754" stroke-width="2"/><circle cx="-300" cy="170" r="16" fill="#273745" stroke="#A87754" stroke-width="4"/><path d="M-310,160 L-290,180 M-290,160 L-310,180" stroke="#A87754" stroke-width="4"/></g>
</g>
<g id="n" opacity="0"><path d="M712,48 L728,102 L712,92 L696,102 Z" fill="#F3D3AB"/><text x="712" y="136" font-size="28" font-weight="600" fill="#F3D3AB" text-anchor="middle">N</text></g>
<text id="l" x="172" y="670" font-size="24" fill="#C5CFD6" text-anchor="end" opacity="0">PBP</text>
</svg>
<script>
var t0=performance.now(),v=1,W=navigator.webdriver,NS='http://www.w3.org/2000/svg';
function q(i){return document.getElementById(i)}
function c(x){return x<0?0:x>1?1:x}
function k(t,a,b){var x=c((t-a)/(b-a));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function A(e,o){for(var n in o)e.setAttribute(n,o[n])}
var g=q('g');
for(var i=24;i<792;i+=48){var a=document.createElementNS(NS,'line');A(a,{x1:i,y1:0,x2:i,y2:720});g.appendChild(a)}
for(var j=24;j<720;j+=48){var b=document.createElementNS(NS,'line');A(b,{x1:0,y1:j,x2:792,y2:j});g.appendChild(b)}
var o=q('o'),z=q('z'),s=q('s'),L=[o,z,s].map(function(e){var l=e.getTotalLength();A(e,{'stroke-dasharray':l,'stroke-dashoffset':l});return l});
try{new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!v)t0=performance.now();v=e.isIntersecting?1:0})}).observe(document.documentElement)}catch(e){}
function D(t,el){var f=1-k(t,14.6,15.6);
A(g,{opacity:.7*k(el,0,1.2)});
A(q('n'),{opacity:k(el,1,1.8)});
A(o,{'stroke-dashoffset':L[0]*(1-k(t,.6,3.6)),opacity:f});
A(z,{'stroke-dashoffset':L[1]*(1-k(t,3.2,5)),opacity:f});
A(s,{'stroke-dashoffset':L[2]*(1-k(t,3.6,5.2)),opacity:f});
A(q('f'),{opacity:.1*k(t,4.6,5.6)*f});
A(q('p'),{opacity:k(t,5.4,5.9)*f});
var ph=t>6?((t-6)%2)/2:0;A(q('r'),{r:16+28*ph,opacity:t>6?(1-ph)*f:0});
A(q('l'),{opacity:k(t,5.8,6.3)*f});
}
(function F(n){if(v){var el=W?8:(n-t0)/1000;D(el%16,el)}requestAnimationFrame(F)})(performance.now());
</script>
</x-embed>
<div style="position:absolute;left:128px;bottom:64px;width:1664px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #5E6B77;padding:14px 0 0 0">
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">ATA Engineering</p>
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">Introduction</p>
<p style="font-size:24px;letter-spacing:4px;color:#C5CFD6">01 / 26</p>
</div>
</section>
```

## 2. Overview (light, illustrated)

One navy tile per step (194 × 252, x = 128 + i × 210), a row per part, and each part's output beside or below its row. With 5 steps in Part 1 the output tile fills the rest of the row (x 1178, width 614); with 8 steps in Part 2 the output becomes a full-width banner under the row. Give Part 1's tiles ids (`ov-1` ...) and the slide `data-transition="magic"` if the next slide reuses them.

Builds: row label fade, tiles pop one by one, output rises, then the next row.

```html
<section id="overview" data-transition="magic" style="background:#C5CFD6;color:#273745;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:40px">
<img src="BG_LIGHT" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_DARK" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<h2 style="font-size:56px;font-weight:300;line-height:1.15;color:#273745"><b>How it works</b> · two parts, thirteen steps</h2>
</div>
<p data-build-in="fade 1 auto" style="position:absolute;left:128px;top:178px;width:1040px;font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#3E4B57">Part 1 · Masterplan WCS · Steps 1–5</p>

<!-- one tile per step; repeat with left = 128 + i*210 and the next build number -->
<div id="ov-1" data-build-in="pop 2 auto" style="position:absolute;left:128px;top:218px;width:194px;height:252px;background:#273745;border-radius:16px;padding:14px 12px;display:flex;flex-direction:column;gap:8px">
<p style="font-size:26px;font-weight:600;line-height:1.1;color:#F3D3AB">01</p>
<svg width="162" height="88" viewBox="0 0 162 88" fill="none" stroke-linecap="round" stroke-linejoin="round" style="align-self:center"><path d="M10,82 H154 M10,82 V6 M40,82 V77 M70,82 V77 M100,82 V77 M130,82 V77 M10,58 H15 M10,34 H15" stroke="#5E6B77" stroke-width="2"/><path d="M38,58 L100,14 L148,42 L124,72 L58,78 Z" fill="#F3D3AB" fill-opacity=".15" stroke="#F3D3AB" stroke-width="3"/><circle cx="50" cy="64" r="8" fill="#273745" stroke="#A87754" stroke-width="3"/><path d="M45,59 L55,69 M55,59 L45,69" stroke="#A87754" stroke-width="2.5"/></svg>
<p style="font-size:24px;line-height:1.25;color:#EEF2F4">Create the WCS in CAD</p>
</div>

<!-- Part 1 output tile, after the last Part 1 tile -->
<div data-build-in="rise 7 auto" style="position:absolute;left:1178px;top:218px;width:614px;height:252px;background:#EEF2F4;border-radius:16px;padding:16px 20px;display:flex;align-items:center;gap:20px">
<img src="SCREENSHOT" alt="Masterplan WCS in CAD: every site outline and the PBP" style="width:277px;height:220px;border-radius:8px;object-fit:cover">
<div style="width:277px;display:flex;flex-direction:column;gap:8px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#3E4B57">Output</p>
<p style="font-size:32px;font-weight:600;line-height:1.2;color:#273745">Masterplan WCS</p>
<p style="font-size:24px;line-height:1.35;color:#3E4B57">Every site outline and the PBP, as defined by the project lead.</p>
</div>
</div>

<p data-build-in="fade 8 auto" style="position:absolute;left:128px;top:488px;width:1040px;font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#3E4B57">Part 2 · Segregated files · Steps 6–13</p>
<!-- Part 2 tiles at top 526, builds pop 9 ... -->

<!-- Part 2 output banner -->
<div data-build-in="rise 17 auto" style="position:absolute;left:128px;top:794px;width:1664px;height:140px;background:#EEF2F4;border-radius:16px;padding:14px 20px;display:flex;align-items:center;gap:24px">
<img src="SCREENSHOT" alt="Example site plan split into zones and buildings" style="width:401px;height:112px;border-radius:8px;object-fit:cover">
<div style="display:flex;flex-direction:column;gap:4px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#3E4B57">Output</p>
<p style="font-size:30px;font-weight:600;line-height:1.2;color:#273745">Named, linked files for every zone, building and discipline</p>
<p style="font-size:24px;line-height:1.3;color:#3E4B57">Each one on the masterplan WCS, with its coordinates, elevation and PBP checked.</p>
</div>
</div>
<!-- light footer: "Introduction", "02 / NN" -->
</section>
```

Pictogram ideas that worked (all 162 × 88, no text): axes plus a sand outline plus the PBP (create WCS); file, arrow, cube (acquire coordinates); two north arrows 25° apart with a bronze arc (project north); dashed outline with one sand edge and a cursor (pick outlines); ground hatch, level line and up arrow (elevation); coloured zones with a check (zones and types); stacked layers with a lock (template); outlines with a pencil (user draws); file with a check and a warning triangle (validate); crosshair at a building corner (0,0 point); three files (create files); tree of boxes (link chart); stacked files with a PBP and a big check (acquire and validate all).

## 3. Part divider (dark)

```html
<section id="part2" data-transition="push" style="background:#273745;color:#EEF2F4;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:24px">
<img src="BG_DARK" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_WHITE" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">Part 2 of 2</p>
</div>
<div style="height:150px"></div>
<h1 style="font-size:96px;font-weight:300;line-height:1.1;color:#EEF2F4"><b>Segregated</b> files</h1>
<p style="font-size:36px;font-weight:300;line-height:1.35;color:#C5CFD6;width:1300px">Steps 6–13 · from the masterplan to checked, linked files for every zone, building and discipline</p>
<!-- one chip per step: left = 128 + i*210, top 690, pop 1..N -->
<div data-build-in="pop 1 auto" style="position:absolute;left:128px;top:690px;width:190px;height:160px;background:#3E4B57;border:1px solid #5E6B77;border-radius:16px;padding:18px 20px;display:flex;flex-direction:column;gap:6px">
<p style="font-size:44px;font-weight:600;line-height:1;color:#A87754">06</p>
<p style="font-size:24px;line-height:1.25;color:#EEF2F4">Zones and types</p>
</div>
<div style="position:absolute;left:128px;bottom:64px;width:1664px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #5E6B77;padding:14px 0 0 0">
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">ATA Engineering</p>
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">Part 2 · Segregated files</p>
<p style="font-size:24px;letter-spacing:4px;color:#C5CFD6">12 / 26</p>
</div>
</section>
```

## 4. Step slide (light)

Three cards on the left (520 wide), the animation on the right (1080 wide). Cards build first, one by one; the embed animates on its own.

**Plain layout** (no issue): cards at tops 200 / 442 / 684, 222 tall; embed at left 712, top 200, 1080 × 706.

```html
<section id="step4" data-transition="fade" style="background:#C5CFD6;color:#273745;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:40px">
<img src="BG_LIGHT" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_DARK" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<h2 style="font-size:56px;font-weight:300;line-height:1.15;color:#273745"><b>Step 4</b> · Pick the site outlines</h2>
</div>
<div data-build-in="rise 1 auto" style="position:absolute;left:128px;top:200px;width:520px;height:222px;background:#273745;border-radius:16px;padding:24px 30px;display:flex;flex-direction:column;gap:10px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#F3D3AB">Input</p>
<p style="font-size:28px;font-weight:300;line-height:1.35;color:#EEF2F4">ONE SENTENCE: what the step starts from.</p>
</div>
<div data-build-in="rise 2 auto" style="position:absolute;left:128px;top:442px;width:520px;height:222px;background:#273745;border-radius:16px;padding:24px 30px;display:flex;flex-direction:column;gap:10px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#F3D3AB">What the addin does</p>
<p style="font-size:28px;font-weight:300;line-height:1.35;color:#EEF2F4">ONE SENTENCE: the exact mechanism, as the notes describe it.</p>
</div>
<div data-build-in="rise 3 auto" style="position:absolute;left:128px;top:684px;width:520px;height:222px;background:#273745;border-radius:16px;padding:24px 30px;display:flex;flex-direction:column;gap:10px">
<p style="font-size:24px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#F3D3AB">Output</p>
<p style="font-size:28px;font-weight:300;line-height:1.35;color:#EEF2F4">ONE SENTENCE: what the next step receives.</p>
</div>
<x-embed style="position:absolute;left:712px;top:200px;width:1080px;height:706px">
<!-- style + svg (width 1080, height 706, navy panel rect rx 16) + script: see animations.md -->
</x-embed>
<div style="position:absolute;left:128px;bottom:64px;width:1664px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #A8AAAC;padding:14px 0 0 0">
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#3E4B57">ATA Engineering</p>
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#3E4B57">Part 1 · Masterplan WCS</p>
<p style="font-size:24px;letter-spacing:4px;color:#3E4B57">09 / 26</p>
</div>
</section>
```

**Issue-strip layout**: add the issue strip (from `ata-style.md`) at top 184 with build `rise 1`, renumber the cards to `rise 2` to `rise 4`, move them to tops 268 / 495 / 722 at 208 tall with `padding:22px 30px`, and move the embed to top 268 at 1080 × 662 (its svg, panel rect and grid shrink to 662 tall as well).

## 5. Note slide (light)

For a pitfall that needs its own moment, such as units.

```html
<section id="cm-note" data-transition="fade" style="background:#C5CFD6;color:#273745;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:40px">
<img src="BG_LIGHT" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_DARK" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<h2 style="font-size:56px;font-weight:300;line-height:1.15;color:#273745"><b>Note</b> · PBP coordinates in Revit are in cm</h2>
</div>
<p data-build-in="fade 1 auto" style="position:absolute;left:128px;top:196px;width:1560px;font-size:44px;font-weight:300;line-height:1.3;color:#273745">Revit shows the PBP coordinates in <b>centimetres</b>, not metres. Divide by 100 before comparing them with the WCS.</p>
<x-embed style="position:absolute;left:128px;top:352px;width:1664px;height:420px">
<!-- mist panel (#EEF2F4, rx 16) with the before/after: see animations.md, "Digit shift" -->
</x-embed>
<p style="position:absolute;left:128px;top:796px;width:1200px;font-size:24px;color:#3E4B57">Example values: the PBP from step 1.</p>
<!-- light footer -->
</section>
```

## 6. Part result (light)

Screenshot on the right, the claim and check items on the left, and where the file is saved.

```html
<section id="masterplan" data-transition="fade" style="background:#C5CFD6;color:#273745;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:40px">
<img src="BG_LIGHT" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_DARK" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<h2 style="font-size:56px;font-weight:300;line-height:1.15;color:#273745"><b>Result</b> · The masterplan WCS</h2>
</div>
<img data-build-in="fade 1 auto" src="SCREENSHOT" alt="DESCRIBE THE SCREENSHOT" style="position:absolute;left:972px;top:200px;width:820px;height:651px;object-fit:contain">
<p style="position:absolute;left:972px;top:866px;width:820px;font-size:24px;color:#3E4B57">Example masterplan: all site outlines, no building types yet.</p>
<p data-build-in="fade 2 auto" style="position:absolute;left:128px;top:200px;width:790px;font-size:36px;font-weight:300;line-height:1.3;color:#273745">One CAD file with <b>every site outline and the PBP</b>.</p>
<div data-build-in="rise 3 auto" style="position:absolute;left:128px;top:320px;width:790px;display:flex;flex-direction:column;gap:14px">
<div style="display:flex;align-items:center;gap:16px"><x-icon name="CheckCircle" style="color:#273745;width:40px;height:40px"></x-icon><p style="font-size:28px;color:#273745">Site outlines at their real coordinates</p></div>
<div style="display:flex;align-items:center;gap:16px"><x-icon name="CheckCircle" style="color:#273745;width:40px;height:40px"></x-icon><p style="font-size:28px;color:#273745">PBP at its real position and elevation</p></div>
<div style="display:flex;align-items:center;gap:16px"><x-icon name="Clock" style="color:#273745;width:40px;height:40px"></x-icon><p style="font-size:28px;color:#273745">No building types yet: those come in Part 2</p></div>
</div>
<div data-build-in="rise 4 auto" style="position:absolute;left:128px;top:530px;width:790px;background:#EEF2F4;border-radius:16px;padding:28px;display:flex;flex-direction:column;gap:14px">
<div style="display:flex;align-items:center;gap:16px"><x-icon name="Cloud" style="color:#273745;width:40px;height:40px"></x-icon><p style="font-size:28px;font-weight:600;color:#273745">Saved on ACC</p></div>
<p style="font-size:24px;line-height:1.4;color:#3E4B57">Project Files › 00_PROJECT_RESOURCES › 00_PROJECT_SETUP ›</p>
<div style="display:flex;gap:12px">
<p style="font-size:24px;color:#3E4B57;border:1px solid #A8AAAC;border-radius:8px;padding:6px 12px">00_SURVEY DATA</p>
<p style="font-size:24px;font-weight:600;color:#273745;background:#F3D3AB;border-radius:8px;padding:6px 12px">02_WCS_FILE</p>
</div>
</div>
<!-- light footer -->
</section>
```

## 7. Reference slide (light)

A real project's file structure as a link tree on the left (navy boxes for containers and main links, mist boxes with a navy border for linked files, italic labels "overlay" or "attachment" on the connectors), a table on the right, and the issue banner along the bottom.

```html
<!-- inside a light shell with title "<b>Reference</b> · Al Rugban segregation plan" -->
<x-connector data-build-in="fade 2 auto" x1="338" y1="336" x2="404" y2="242" route="vh" style="color:#273745;border-width:2px;border-style:dashed"></x-connector>
<x-connector data-build-in="fade 3 auto" x1="624" y1="476" x2="624" y2="288" style="color:#273745;border-width:2px"></x-connector>
<div data-build-in="pop 1 auto" style="position:absolute;left:404px;top:196px;width:440px;height:92px;background:#273745;border-radius:12px;padding:12px 16px;display:flex;flex-direction:column;justify-content:center;gap:2px">
<p style="font-size:24px;font-weight:600;line-height:1.25;color:#F3D3AB">Masterplan container</p>
<p style="font-size:24px;line-height:1.25;color:#EEF2F4">2319-ATA-ARG-ZZZ-2DM-AR-00001</p>
</div>
<div data-build-in="fade 2 auto" style="position:absolute;left:128px;top:336px;width:420px;height:92px;background:#EEF2F4;border:2px solid #273745;border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;justify-content:center;gap:2px">
<p style="font-size:24px;font-weight:600;line-height:1.25;color:#273745">Landscape</p>
<p style="font-size:24px;line-height:1.25;color:#3E4B57">2319-ATA-ARG-ZZZ-PIM-LA-00001</p>
</div>
<p data-build-in="fade 2 auto" style="position:absolute;left:348px;top:294px;width:96px;font-size:24px;font-style:italic;color:#3E4B57">overlay</p>
<table data-build-in="fade 5 auto" style="position:absolute;left:1220px;top:196px;width:572px;font-size:24px;color:#273745">
<tr style="background:#273745"><th style="width:22%;text-align:left;color:#EEF2F4">Zone</th><th style="width:78%;text-align:left;color:#EEF2F4">Main link file</th></tr>
<tr><td>A</td><td>2319-ATA-ZNA-ZZZ-PIM-AR-00010</td></tr>
</table>
<!-- issue banner at top 788 (ata-style.md), then the light footer -->
```

Connector coordinates are slide pixels: start at the child box's top edge and end at the parent box's bottom edge.

## 8. Open points (light)

Up to five numbered rows (component in `ata-style.md`) at tops 196, 340, 484, 628 and 772, builds `rise 1` to `rise 5`, title "**Open points** · To agree before we build", footer section "Discussion". Each row: number, label (the decision), one sentence (what must be agreed and why), and a fitting icon (Book for naming, Settings for a method choice, Search for a missing source, Cloud for ACC, Link for link rules).

## 9. Closing (dark)

The cover's shell and embed, with a different text block:

```html
<section id="closing" data-transition="fade" style="background:#273745;color:#EEF2F4;font-family:'IBM Plex Sans Arabic', Arial, sans-serif;padding:80px 128px 160px;display:flex;flex-direction:column;gap:24px">
<img src="BG_DARK" alt="" style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover">
<div style="display:flex;align-items:center;gap:28px">
<img src="LOGO_WHITE" alt="ATA Engineering" style="width:152px;height:60px;object-fit:contain">
<div style="width:2px;height:64px;background:#A8AAAC"></div>
<p style="font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#C5CFD6">BIM addin workflow</p>
</div>
<div style="flex:1"></div>
<h1 style="font-size:96px;font-weight:300;line-height:1.1;color:#EEF2F4;width:860px"><b>Questions</b> and discussion</h1>
<p style="font-size:36px;font-weight:300;line-height:1.35;color:#C5CFD6;width:780px">WCS Setup Addin · from site coordinates to linked Revit files.</p>
<p style="font-size:24px;line-height:1.45;color:#C5CFD6;width:800px">Sources: workflow notes · Al Rugban model segregation, 2319-ATA-ARG-XXX-DOC-AR-00001 · Appendix A naming convention, 2419-ATA-ZZ-XX-IE-BX-00002</p>
<!-- the cover's x-embed, unchanged -->
<!-- dark footer: "Discussion", "NN / NN" -->
</section>
```
