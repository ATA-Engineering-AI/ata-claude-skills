# Animations in reports

Reports use the same motion language as the ata-slides decks: live SVG diagrams on a navy panel with a slate grid, numbered phase captions, bronze movement, sand rotation arcs, green "done" pills, a calm loop and a held frame. The difference is where they run: a deck embed is its own little document, while a report figure is inline SVG on one long page, driven by the kit's `ATA.anim` engine, and it starts when the reader scrolls to it.

## Contents
1. What a good report animation does
2. The ATA.anim API
3. Figure rules
4. Porting an ata-slides embed
5. Patterns
6. Example: process flow (tokens through stages)
7. Example: look-ahead timeline (bars, milestones, today marker)
8. The two examples in the template (cover site outline, Step 3 rotation)

## 1. What a good report animation does

- **Shows the exact mechanism**, in the order the source gives it. Write the phases as captions first ("1 · Find the PBP...", "2 · Move the Arch CAD...") and check them against the step card text.
- **Uses the visual words** from the decks: Arch CAD blue-grey, WCS sand, PBP a navy circle with a bronze ring and X, movement a bronze dashed arrow, rotation a sand arc with a live counter, success a green pill with words, late or failed red with words.
- **Ends on the output** (the angle, the register, the checked file), labelled "(example)" when numbers are illustrative.
- **Loops calmly**: 9 to 16 s, first motion about 0.5 s in, 2 to 2.5 s per phase, the output visible for at least 3 s, everything fading out in the last second.
- **Has a held frame that explains the most**, usually just after the key motion with the output showing. The PDF prints it, readers with reduced motion see it, and every figure shows it until it scrolls into view.
- **Earns its place.** One animated figure per chapter at most, and only where motion explains something (a move, a sequence, a flow, time). Numbers that only need to appear use `count` and `rv` instead.

## 2. The ATA.anim API

The kit (`ata-report.js`, loaded in the head) defines `window.ATA`. Each figure is followed by one script:

```html
<figure class="anim" data-anim="NAME">
<svg viewBox="0 0 W H" role="img" aria-label="What the diagram shows">
  ... shapes with data-n="..." names ...
</svg>
<figcaption>What it shows; numbers are examples.</figcaption>
</figure>
<script>
(function(){var k=ATA.k,A=ATA.A,c=ATA.c,ring=ATA.ring,L;   /* per-figure state lives in this closure */
ATA.anim('NAME',{loop:12,hold:8,
setup:function(q,svg){ATA.grid(q('grid'),W,H,40);L=ATA.dash(q('outline'))},
draw:function(t,q){var f=1-k(t,11,11.8);
  A(q('outline'),{'stroke-dashoffset':L*(1-k(t,.6,3)),opacity:f});
}})})();
</script>
```

| Part | Meaning |
|---|---|
| `loop` | loop length in seconds |
| `hold` | the time drawn when static (PDF, print, reduced motion, automation) and before the figure first plays |
| `setup(q, svg, figure)` | runs once: generate grids, repeated shapes, measure path lengths |
| `draw(t, q, figure)` | runs every frame with `t` in seconds; set attributes here |
| `q('name')` | the element with `data-n="name"` inside this figure |

The engine starts the clock at 0 when the figure is 35 % visible, pauses it off screen, restarts at 0 when it comes back, and draws `hold` before printing. Helpers on `ATA` (the same as the deck skeleton): `k(t,a,b)` cubic ease 0→1 between a and b; `c(x)` clamp; `ob(x)` overshoot for pops; `A(el,{attr:value})`; `M(tag,attrs,parent)` makes an SVG element; `T(attrs,text,parent)` makes text; `ring(el,t,a,r0,r1)` one pulse; `grid(g,w,h,step)` draws grid lines; `dash(path)` prepares a draw-on and returns its length. `f` (global fade-out) multiplies into every opacity.

## 3. Figure rules

- Give the SVG a `viewBox` and no fixed width; it scales to its column. A navy panel `<rect width="W" height="H" rx="16" fill="#273745"/>` fills it, then `<g data-n="grid" stroke="#3E4B57"></g>`. Note figures use a mist panel (`#EEF2F4`) and navy text.
- Text: at least 24 units in a 1080-wide viewBox that sits in a step block, at least 20 in a full-width figure. Use `font-weight` 600 for labels; the page fonts apply.
- Use `data-n` names, never ids, for shapes the script touches. Marker, gradient and clip-path ids must be unique on the page: prefix them with the figure name (`rotate-ah`).
- Start shapes that appear later at `opacity="0"`; the held frame is drawn by `draw(hold)`, so the markup itself doesn't need to look finished.
- Keep each figure under about 16 KB like a deck embed; generate repeated shapes in `setup`.
- Never give a figure `rv`; it has its own clock.

## 4. Porting an ata-slides embed

A deck embed (`references/animations.md` in ata-slides) ports in five edits:

1. Drop the `<x-embed>` wrapper, the `<style>` and the skeleton lines (`t0`, `v`, `W`, helpers, IntersectionObserver, `run`). Wrap the `<svg>` in `<figure class="anim" data-anim="NAME">` and replace its `width`/`height` with nothing (keep the `viewBox`).
2. Replace every `id="x"` on animated shapes with `data-n="x"`, and `q('x')` keeps working. Prefix marker ids (`id="ah"` → `id="NAME-ah"`, and `url(#ah)` → `url(#NAME-ah)`).
3. Move the grid loop and any `getTotalLength()` set-up into `setup`, using `ATA.grid` and `ATA.dash`.
4. Turn `run(C,H,function(t){...})` into `ATA.anim('NAME',{loop:C,hold:H,setup:...,draw:function(t,q){...}})`, with the body unchanged.
5. Raise text sizes by about 10 % if the figure will sit in a step block.

The cover site outline and the Step 3 rotation in `assets/template/report.html` are ports of the WCS deck embeds and show the result.

## 5. Patterns

**Fade in at a time**: `A(q('lbl'),{opacity:k(t,1.2,1.6)*f})`.

**Draw a line or outline on**: in setup `L=ATA.dash(q('outline'))`; in draw `A(q('outline'),{'stroke-dashoffset':L*(1-k(t,.6,3.6)),opacity:f})`.

**Pulse once**: `ring(q('pbpRing'),t,1.6,12,40)`. **Repeating pulse**: `var ph=t>6?((t-6)%2)/2:0;A(r,{r:16+28*ph,opacity:t>6?(1-ph)*f:0})`.

**Pop in**: `var s=ATA.ob(c((t-a)/.5));A(e,{transform:'translate('+cx+' '+cy+') scale('+s+') translate('+(-cx)+' '+(-cy)+')'})`.

**Move a group by its reference point**: draw the group around its own origin (the PBP), then `A(q('arch'),{transform:'translate('+(110+590*p)+' '+(400+70*p)+')'})` with `p=k(t,3.4,5.2)`.

**Rotate about a point**: `A(q('wcs'),{transform:'translate(700 470) rotate('+(25*m-25)+')'})`.

**Trail with an arrow**: a dashed bronze `<line>` with `marker-end="url(#NAME-ah)"` whose `x2,y2` follow the moving point.

**Phase captions**: `var PH=[[1.4,'1 · ...'],[3.4,'2 · ...']]; var i=t<3.4?0:1,s=PH[i][0]; ph.textContent=PH[i][1]; A(ph,{opacity:k(t,s,s+.4)*f})`.

**Live counter**: `q('av').textContent=(25*m).toFixed(2)+'°'` in a navy pill.

**Tokens along a path**: each token `i` starts at `s=1+i*.8`, travels `u=c((t-s)/D)` from 0 to 1, `x=x0+(x1-x0)*u`; hide it when `u` is 0 or 1 and count arrivals (example 6).

**Bars that grow**: `A(bar,{width:w*k(t,s,s+.8)})`, staggered by row (example 7).

**Text morph** and **digit shift** (a value turning into another; a decimal point sliding for cm to m): port examples 6 and 7 from the ata-slides animations file with the steps in section 4.

## 6. Example: process flow (tokens through stages)

Files leave the Revit model, pass the addin check, issues are flagged amber, and everything lands in the ACC register; counters climb and a green pill ends it. Use for any pipeline: export, check, upload; RFI flow; review cycle.

```html
<figure class="anim" data-anim="flow">
<svg viewBox="0 0 1080 330" role="img" aria-label="Six model files pass the addin check; two are flagged with issues; all six reach the ACC register">
<defs><marker id="flow-ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#A87754"/></marker></defs>
<rect width="1080" height="330" rx="16" fill="#273745"/>
<g data-n="grid" stroke="#3E4B57"></g>
<text data-n="ph" x="24" y="46" font-size="24" fill="#C5CFD6" opacity="0"></text>
<g data-n="stages"></g>
<g data-n="dots"></g>
<g data-n="ok" opacity="0"><rect x="540" y="262" width="516" height="50" rx="25" fill="#26704A"/><path d="M562,287 L572,297 L590,277" stroke="#EEF2F4" stroke-width="4" fill="none"/><text x="604" y="296" font-size="24" font-weight="600" fill="#EEF2F4">Register updated · 6 files (example)</text></g>
</svg>
<figcaption>Each dot is one model file. Amber dots carry an issue the addin found.</figcaption>
</figure>
<script>
(function(){var k=ATA.k,A=ATA.A,c=ATA.c,M=ATA.M,T=ATA.T;
var X=[150,410,670,930],Y=160,LB=['Revit model','Addin check','Issues found','ACC register'],N=6,ISS=[1,4],D=4.2,box=[],cnt=[],dot=[];
var PH=[[.6,'1 · Export each discipline model'],[2.6,'2 · The addin checks every file'],[6,'3 · All files reach the register']];
ATA.anim('flow',{loop:14,hold:11,
setup:function(q){ATA.grid(q('grid'),1080,330,40);var g=q('stages'),i;
 for(i=0;i<4;i++){box.push(M('rect',{x:X[i]-104,y:Y-48,width:208,height:96,rx:12,fill:'#3E4B57',stroke:'#5E6B77','stroke-width':2},g));
  T({x:X[i],y:Y-6,'font-size':24,'font-weight':600,fill:'#EEF2F4','text-anchor':'middle'},LB[i],g);
  cnt.push(T({x:X[i],y:Y+28,'font-size':24,fill:'#C5CFD6','text-anchor':'middle','class':'m'},'',g));
  if(i<3)M('line',{x1:X[i]+108,y1:Y,x2:X[i+1]-112,y2:Y,stroke:'#A87754','stroke-width':3,'stroke-dasharray':'8 6','marker-end':'url(#flow-ah)'},g)}
 for(i=0;i<N;i++)dot.push(M('circle',{r:11,cy:Y+68,fill:'#F3D3AB',opacity:0},q('dots')))},
draw:function(t,q){var f=1-k(t,13,13.8),i,j,arr=0,iss=0,near=[0,0,0,0],chk=0,ph=q('ph'),p=t<2.6?0:t<6?1:2;
 ph.textContent=PH[p][1];A(ph,{opacity:k(t,PH[p][0],PH[p][0]+.4)*f});
 for(i=0;i<N;i++){var s=1+i*.8,u=c((t-s)/D),bad=ISS.indexOf(i)>=0;
  if(u>=1)arr++;if(u>=1/3)chk++;if(bad&&u>=2/3)iss++;
  for(j=0;j<4;j++)if(t>s&&Math.abs(u-j/3)<.04)near[j]=1;
  A(dot[i],{cx:X[0]+(X[3]-X[0])*u,fill:bad&&u>1/3?'#D9A21B':'#F3D3AB',opacity:(t>s&&u<1?1:0)*f})}
 for(j=0;j<4;j++)A(box[j],{stroke:near[j]?'#F3D3AB':'#5E6B77'});
 cnt[0].textContent=(N-Math.min(N,Math.max(0,Math.ceil((t-1)/.8))))+' left';
 cnt[1].textContent=chk+' checked';cnt[2].textContent=iss+' flagged';cnt[3].textContent=arr+' in register';
 [].forEach.call(q('stages').children,function(e){e.setAttribute('opacity',k(t,.2,.8)*f)});
 A(q('ok'),{opacity:k(t,9.4,9.9)*f})}})})();
</script>
```

## 7. Example: look-ahead timeline (bars, milestones, today marker)

Six weeks across, one row per task; bars grow left to right, milestones pop, a bronze "Today" line slides in, and the overdue bar turns red with its word. Use for gates, submissions and coordination look-ahead.

```html
<figure class="anim" data-anim="ahead">
<svg viewBox="0 0 1080 380" role="img" aria-label="Six-week look-ahead: four tasks, one overdue, two milestones, today on 12/11">
<rect width="1080" height="380" rx="16" fill="#273745"/>
<g data-n="axis"></g><g data-n="rows"></g>
<g data-n="today" opacity="0"><line x1="0" y1="64" x2="0" y2="334" stroke="#A87754" stroke-width="3"/><rect x="-64" y="338" width="128" height="34" rx="17" fill="#A87754"/><text x="0" y="362" font-size="20" font-weight="600" fill="#273745" text-anchor="middle">Today 12/11</text></g>
</svg>
<figcaption>Look-ahead from week 46 (example dates).</figcaption>
</figure>
<script>
(function(){var k=ATA.k,A=ATA.A,c=ATA.c,M=ATA.M,T=ATA.T,ob=ATA.ob;
var X0=250,WK=135,Y0=100,RH=58,TODAY=46.4,W0=46,
R=[['Naming agreed',46,46.9,'late'],['Zone files',46.5,48.5,''],['Clash run',48,49.5,''],['Issue IFC',49.5,51,'']],MS=[[48.5,0],[51,3]],bars=[],lab=[],ms=[];
function x(w){return X0+(w-W0)*WK}
ATA.anim('ahead',{loop:12,hold:8.5,
setup:function(q){var a=q('axis'),r=q('rows'),i;
 for(i=0;i<=6;i++){M('line',{x1:x(W0+i),y1:64,x2:x(W0+i),y2:334,stroke:'#3E4B57','stroke-width':2},a);
  if(i<6)T({x:x(W0+i)+WK/2,y:50,'font-size':22,fill:'#C5CFD6','text-anchor':'middle','class':'m'},'W'+(W0+i),a)}
 R.forEach(function(d,i){var y=Y0+i*RH;T({x:24,y:y+29,'font-size':22,'font-weight':600,fill:'#EEF2F4'},d[0],r);
  bars.push(M('rect',{x:x(d[1]),y:y+8,width:0,height:30,rx:6,fill:'#C5CFD6'},r));
  lab.push(T({x:x(d[2])+10,y:y+30,'font-size':20,'font-weight':600,fill:'#E5776E',opacity:0},'Late',r))});
 MS.forEach(function(m){ms.push(M('path',{d:'M0,-14 L14,0 L0,14 L-14,0 Z',fill:'#F3D3AB',opacity:0},r))})},
draw:function(t,q){var f=1-k(t,11,11.8);
 A(q('axis'),{opacity:k(t,.2,.8)*f});A(q('rows'),{opacity:f});
 R.forEach(function(d,i){var s=.8+i*.6,p=k(t,s,s+.9),late=d[3]==='late'&&t>4.6;
  A(bars[i],{width:(x(d[2])-x(d[1]))*p,fill:late?'#B3261E':'#C5CFD6'});A(lab[i],{opacity:late?k(t,4.6,5)*f:0})});
 MS.forEach(function(m,i){var s=ob(c((t-(3.4+i*.4))/.5)),cx=x(m[0]),cy=Y0+m[1]*RH+23;A(ms[i],{opacity:(t>3.4+i*.4?1:0)*f,transform:'translate('+cx+' '+cy+') scale('+s+')'})});
 var p=k(t,3.2,4.4);A(q('today'),{opacity:k(t,3.2,3.5)*f,transform:'translate('+(X0+(x(TODAY)-X0)*p)+' 0)'})}})})();
</script>
```

## 8. The two examples in the template

`assets/template/report.html` carries:

- **cover** (792 × 720, loop 16, hold 8): a rotated site outline draws on, zones and the street follow, the fill fades in, the PBP appears with a repeating pulse, the north arrow fades in. For a report that isn't about a site, swap the drawing (a building section, a model tree, a register) and keep the grid, draw-on, loop and hold.
- **rotate** (1080 × 662, loop 15, hold 10.5): Step 3 of the WCS addin. Find the PBP and a corner in both files; move the Arch CAD by its PBP onto the WCS PBP (bronze trail); rotate the WCS about the PBP while the arc draws and the angle counts up; then "Layouts match" and the output box. This is the canonical step animation: copy its structure for any step that moves or rotates something.
