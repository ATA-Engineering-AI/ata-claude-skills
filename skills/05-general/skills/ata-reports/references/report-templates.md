# Report templates

Storylines for each kind of ATA report, then the HTML for every block. `assets/template/report.html` holds the full page (cover with its animation, masthead, dateline, contents, six chapters, footer); copy it, then swap or add blocks from here. Classes are explained in `report-style.md`, animation code in `animations.md`.

## Contents
1. Storylines
2. Cover and masthead
3. Dateline, as-of strip, contents
4. Chapter opener
5. Blocks: 30-second read, KPI tiles, step block, issue strip, story card, table, bar chart, numbered rows, check list, figure, Draft pill, record annex
6. Footer

## 1. Storylines

Stretch or shrink these to the material. One message per chapter.

**Managers newsletter** (daily or weekly, for the director and managers)

| # | Chapter | Main blocks |
|---|---|---|
| 1 | Front page · the period in four numbers | 30-second read, KPI tiles, one figure |
| 2 | What moved · sent, partly sent, not sent | table with RAG chips |
| 3 | Project stories · top five | story cards with issue strips |
| 4 | Reply speed · client vs ATA | bar chart or animated chart, reading note |
| 5 | Other projects · one line each | table |
| 6 | Patterns and numbers | KPI tiles, bars, short insight paragraphs |
| 7 | Technical teaching | step block with an animation |
| 8 | Management, gates and look-ahead | table, timeline animation |
| 9 | Lessons and ideas | three-column cards |
| 10 | Decisions and actions | action table |
| 11 | Director's read | 30-second read, numbered rows |
| 12 | Record annex | details lists |

**Intelligence brief** (the executive layer above a newsletter; five chapters, read in five minutes)

1 Priority signals (table: RAG, signal, who writes it) · 2 Project stories condensed (story cards) · 3 Numbers (KPI tiles, bars) · 4 Decisions and 60-second read (numbered rows) · 5 Sources and record (annex). Say in the cover subtitle which newsletter edition it sits on.

**Project status report** (one project, for the client lead or management)

1 Summary (30-second read, KPIs: progress, open RFIs, clashes, overdue actions) · 2 Progress by discipline (bars) · 3 Model health and coordination (table, animated clash or check figure) · 4 Risks and issues (story-style cards with RAG chips) · 5 Look-ahead (timeline animation) · 6 Actions (table) · 7 Record.

**Addin or workflow explainer** (the report version of an ata-slides deck)

1 Overview (lead paragraph, an animated overview figure of the parts) · then one chapter per part with a step block per step (issue strip where a real project exposed a problem, a note block for unit or data traps) · Part result (figure + check list) · Naming (table + Draft pill) · Open points (numbered rows) · Record.

**Rollout or audit report** (an addin across projects)

1 Front page (KPIs: projects, files, issues found, time saved) · 2 What the addin does (one step block) · 3 Project by project (story cards) · 4 Issues found (table) · 5 Open points · 6 Record.

## 2. Cover and masthead

```html
<header class="cover">
<img class="bg" src="assets/brand/bg_dark.jpg" alt="">
<div class="cover-top">
<img src="assets/brand/ATA_logo_white.png" alt="ATA Engineering">
<span class="bar"></span>
<span class="kicker">BIM Unit · rollout report</span>
<span class="chip">Edition v1</span>
</div>
<div class="cover-title">
<h1><b>WCS Setup</b> Addin rollout</h1>
<p class="promise">Where the addin is in use, what it caught, and what we need to decide.</p>
<p class="when">November 2026 · Confidential · ATA internal</p>
</div>
<figure class="anim cover-fig" data-anim="cover" aria-hidden="true"> ... </figure>
<script> ATA.anim('cover', ...) </script>
<dl class="meta">
<div><dt>Edition</dt><dd>v1 · 12/11/2026</dd></div>
<div><dt>For</dt><dd>Engineering Director</dd></div>
<!-- Project, Client, Stage, Scope, Sources, Classification, Read time -->
</dl>
</header>
```

Pick masthead fields that the reader actually uses; six to eight fit on two rows. The cover figure can be any animation (see `animations.md`); keep it free of small text.

## 3. Dateline, as-of strip, contents

```html
<div class="dateline">
<span class="place">Riyadh · Cairo</span>
<div class="ticker" aria-label="Headlines"><div class="track">
<span class="r">Project 2514: WCS CAD still missing on ACC</span>
<span class="a">Naming convention needs a decision by 20/11</span>
<span class="g">Six projects now set up with the addin</span>
</div></div>
<span class="pill">12/11/2026</span>
</div>
<div class="asof">
<span><span class="k">Data as of</span>12/11/2026 09:00</span>
<span><span class="k">Sources</span>BIM register, ACC audit</span>
<span><span class="k">Limits</span>Live projects only</span>
</div>
<nav class="toc" aria-label="Contents">
<a href="#front"><b>1</b>Front page</a>
<a href="#workflow"><b>2</b>Workflow</a>
<span class="prog"></span>
</nav>
<div class="print-toc"><p class="label">Contents</p><ol><li>Front page</li><li>Workflow</li></ol></div>
```

Ticker items: short, factual, start with the project; `r` late or blocked, `a` needs a decision, `g` moved. Keep the contents bar, the print contents and the chapter ids in step.

## 4. Chapter opener

```html
<section class="chapter" id="status">
<div class="divider"><span class="no">03</span><span class="sep"></span><h2><b>Project status</b> · six live projects</h2><span class="src">BIM register · 12/11</span></div>
<!-- blocks -->
</section>
```

Add `newpage` to the section class to start it on a fresh PDF page (use it for the chapter after the front page and before long tables, not everywhere).

## 5. Blocks

**30-second read**

```html
<div class="read rv"><p class="label">30-second read</p><p>Three sentences: what changed, what is at risk, what we need from you.</p></div>
```

**KPI tiles** (three to five; colour the edge only when the number carries a status)

```html
<div class="kpis stagger rv">
<div class="kpi g"><span class="k">Projects set up</span><span class="v"><span class="count" data-to="6">6</span></span><span class="d"><span class="trend up">▲ 2</span> since October</span></div>
<div class="kpi"><span class="k">Time per setup</span><span class="v"><span class="count" data-to="1.5">1.5</span><small>h</small></span><span class="d">was about 2 days (example)</span></div>
</div>
```

**Step block** (sub-heading, optional issue strip, three cards, animated figure; full figure in the template)

```html
<h3 class="t rv"><b>Step 3</b> · Measure the site rotation</h3>
<div class="issue rv"><svg class="ic"><use href="#i-warning"/></svg><p><b class="l">Issue:</b> no project document gives the PBP coordinates, so the user enters them.</p></div>
<div class="step rv">
<div class="cards">
<div class="card"><p class="label">Input</p><p>The Arch CAD and the WCS CAD, each with its PBP.</p></div>
<div class="card"><p class="label">What the addin does</p><p>Moves the Arch CAD by its PBP onto the WCS PBP, then rotates the WCS about the PBP to match.</p></div>
<div class="card"><p class="label">Output</p><p>The site rotation angle, stored for the next steps.</p></div>
</div>
<figure class="anim" data-anim="rotate"> ... </figure>
<script> ATA.anim('rotate', ...) </script>
</div>
```

**Note block** (a unit or data trap, right after the step where it bites): a `.read.amber` with the statement, followed by a small mist-panel figure (`animations.md`, digit-shift pattern).

**Story card** (one per project; RAG chips always carry the word)

```html
<article class="story rv">
<div class="story-h"><span class="n">2514</span><h3>Residential masterplan</h3><span class="cli">Client · Concept</span></div>
<div class="story-b">
<div><h5>Where it stands</h5><p>Two sentences.</p></div>
<div><h5>Exposure</h5><div class="exposure">
<span>Programme <i class="rag r">Red</i></span><span>Design <i class="rag a">Amber</i></span>
<span>Coordination <i class="rag g">Green</i></span><span>Quality <i class="rag n">No data</i></span></div></div>
<div><h5>Next move</h5><p><b>Owner</b> does what by <b>DD/MM</b>.</p></div>
</div>
</article>
```

Put an `.issue` strip directly under `.story-h` (inside the article) when the story has a live problem.

**Table** (actions, decisions, registers)

```html
<div class="tbl rv"><table>
<thead><tr><th>#</th><th>Action</th><th>Owner</th><th>Due</th><th>Status</th></tr></thead>
<tbody>
<tr class="crit"><td class="id">A-01</td><td>Upload the WCS CAD to ACC</td><td>Project BIM lead</td><td class="date">14/11</td><td><span class="badge late">Late</span></td></tr>
<tr><td class="id">A-02</td><td>Agree the naming fields</td><td>BIM Unit</td><td class="date">20/11</td><td><span class="badge due">Due this week</span></td></tr>
</tbody></table></div>
```

Decision table columns: Decision · In force since · Owner · Evidence. Register tables: keep to five or six columns; long text goes in the annex.

**Bar chart**

```html
<div class="bars rv">
<p class="label">Setup steps automated · per project</p>
<div class="row g"><span>2514</span><span class="track"><i style="--v:92%"></i></span><span class="val">92%</span></div>
<div class="row a"><span>2319</span><span class="track"><i style="--v:64%"></i></span><span class="val">64%</span></div>
</div>
```

The value text and `--v` must agree; the scale runs 0 to 100 %. For a chart that needs axes or time, draw an animated SVG instead (`animations.md`, timeline pattern).

**Numbered rows** (open points, decisions to take)

```html
<div class="rows stagger rv">
<div class="nrow"><span class="no">01</span><span class="sep"></span><div class="tx"><p class="label">Naming convention</p><p>The naming is a draft. Agree the final fields before files are created.</p></div></div>
</div>
```

**Check list**

```html
<ul class="checks rv">
<li><svg class="ic"><use href="#i-check"/></svg>Site outlines at their real coordinates</li>
<li class="later"><svg class="ic"><use href="#i-clock"/></svg>Zone files linked (Part 2)</li>
</ul>
```

**Figure** (screenshots: resized, captioned, alt text that says what it shows)

```html
<figure class="rv"><img src="assets/img/masterplan.png" alt="Masterplan WCS in CAD with every site outline and the PBP"><figcaption>Masterplan WCS after Part 1 (project 2514).</figcaption></figure>
```

**Draft pill**

```html
<span class="draft"><svg class="ic"><use href="#i-warning"/></svg>Draft · open to change</span>
```

**Record annex**

```html
<section class="chapter annex" id="record">
<div class="divider"><span class="no">06</span><span class="sep"></span><h2><b>Record annex</b> · sources behind every line</h2></div>
<details><summary>Registers · 3</summary><ol>
<li>BIM register, rows 12 to 40 <span class="src">ATA-BIM-REG · 12/11/2026</span></li>
</ol></details>
</section>
```

## 6. Footer

```html
<footer class="foot">
<img src="assets/brand/ATA_logo_white.png" alt="ATA Engineering">
<p><b>ATA Engineering</b> · WCS Setup Addin rollout · v1 · 12/11/2026<br>Confidential · ATA internal · Prepared by the BIM Unit</p>
</footer>
```
