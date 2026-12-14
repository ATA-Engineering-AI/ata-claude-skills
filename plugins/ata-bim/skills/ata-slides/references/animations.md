# Animations

Every step slide in an ATA addin deck has a live diagram in an `<x-embed>`: a small HTML document (a `<style>`, an `<svg>` and a `<script>`) that loops while the slide is on screen. This file holds the skeleton every embed shares, the patterns built on it, and three complete examples from the WCS deck.

## Contents
1. What a good step animation does
2. Embed rules
3. The skeleton
4. Patterns
5. Example: Step 3, measure the site rotation (move, then rotate)
6. Example: naming comparison (text morph)
7. Example: unit note (digit shift)

## 1. What a good step animation does

- **Shows the exact mechanism**, in the order the notes give it. Before drawing, write the phases as captions ("1 · Find the PBP...", "2 · Move the Arch CAD by its PBP onto the WCS PBP", "3 · Rotate the WCS about the PBP...") and check them against the "What the addin does" card. The person will spot a wrong direction of movement at once; it happened on Step 3.
- **Uses the deck's visual words**: Arch CAD in blue-grey, WCS in sand, PBP as a navy circle with a bronze ring and X, movement as a bronze dashed arrow, rotation as a sand arc with a live angle counter, success as a green pill with words (table in `ata-style.md`).
- **Ends on the output**: the angle, the file, the checked result, labelled "(example)" when the numbers are illustrative.
- **Loops calmly**: 9 to 16 seconds; first motion about 0.5 s in; 2 to 2.5 s per phase; the output stays visible for at least 3 s; everything fades out in the last second so the loop restarts cleanly.
- **Has a held frame**: when `navigator.webdriver` is true (PDF or PPTX export), draw one fixed moment that explains the most, usually just after the key motion with the output showing.

## 2. Embed rules

- Size the `<svg>` exactly to the embed box (`width`, `height` and `viewBox` all equal to the `<x-embed>` size).
- Under 16 KB per embed, at most 8 embeds per slide. Generate repeated shapes (grid lines, digits, tiles) in the script instead of writing them out.
- SVG text is 24px or larger, in `"Segoe UI", Arial` (embeds can't load the deck font); codes in `Consolas`.
- On a step slide, draw a navy panel (`<rect rx="16" fill="#273745">`) filling the embed, with a deep slate grid. On note slides use a mist panel (`#EEF2F4`).
- The embed animates on its own clock; don't give the `<x-embed>` a `data-build-in`.
- Pause when the slide is off screen and restart from 0 when it comes back (the IntersectionObserver line in the skeleton does this).

## 3. The skeleton

Paste this at the top of every embed script. `run(C, H, D)` calls `D(t)` every frame with `t` the time in seconds, looping every `C` seconds, or fixed at `H` for exports.

```html
<style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block}text{font-family:"Segoe UI",Arial,sans-serif}</style>
<svg width="1080" height="706" viewBox="0 0 1080 706">
<rect width="1080" height="706" rx="16" fill="#273745"/>
<g id="grid" stroke="#3E4B57"></g>
<!-- shapes with ids, initial opacity 0 -->
</svg>
<script>
var t0=performance.now(),v=1,W=navigator.webdriver,NS='http://www.w3.org/2000/svg';
function q(i){return document.getElementById(i)}
function c(x){return x<0?0:x>1?1:x}
function k(t,a,b){var x=c((t-a)/(b-a));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function ob(x){var s=1.70158;return x<=0?0:x>=1?1:1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)}
function A(e,o){for(var n in o)e.setAttribute(n,o[n]);return e}
function M(n,o,p){return p.appendChild(A(document.createElementNS(NS,n),o))}
function T(o,s,p){var e=M('text',o,p);e.textContent=s;return e}
try{new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!v)t0=performance.now();v=e.isIntersecting?1:0})}).observe(document.documentElement)}catch(e){}
function run(C,H,D){(function L(n){if(v)D(W?H:((n-t0)/1000)%C);requestAnimationFrame(L)})(performance.now())}
var g=q('grid'),x,y;for(x=40;x<1080;x+=40)M('line',{x1:x,y1:8,x2:x,y2:698},g);for(y=40;y<706;y+=40)M('line',{x1:8,y1:y,x2:1072,y2:y},g);
run(12,8,function(t){var f=1-k(t,11,11.8);
  /* A(q('id'),{opacity:k(t,.4,1)*f}); ... */
});
</script>
```

Helpers: `k(t,a,b)` eases from 0 to 1 between seconds a and b (cubic in-out); `ob(x)` overshoots for a pop; `A` sets attributes; `M` creates an SVG element; `T` creates a text element; `f` is the global fade-out, multiplied into every opacity.

## 4. Patterns

**Fade in at a time**: `A(q('lbl'),{opacity:k(t,1.2,1.6)*f})`.

**Draw a line or outline on**:
```js
var o=q('outline'),L=o.getTotalLength();A(o,{'stroke-dasharray':L,'stroke-dashoffset':L});
// in D:
A(o,{'stroke-dashoffset':L*(1-k(t,.6,3.6)),opacity:f});
```

**Pulse ring** (draws attention to a point once, starting at second a):
```js
function ring(e,t,a,r0,r1){var z=c(t-a);A(e,{r:r0+(r1-r0)*z,opacity:z>0&&z<1?1-z:0})}
ring(q('pbpRing'),t,1.6,12,40);
```

**Repeating pulse** (cover PBP): `var ph=t>6?((t-6)%2)/2:0; A(r,{r:16+28*ph,opacity:t>6?(1-ph)*f:0})`.

**Pop in**: `var s=ob(c((t-a)/.5)); A(e,{transform:'translate('+cx+' '+cy+') scale('+s+') translate('+(-cx)+' '+(-cy)+')'})`.

**Move a group**: `var p=k(t,3.4,5.2); A(q('arch'),{transform:'translate('+(110+590*p)+' '+(400+70*p)+')'})`. Draw the group's shapes around its own origin (the PBP) so moving "by the PBP" is literally a translate.

**Rotate a group about a point**: `var m=k(t,6,8.2); A(q('wcs'),{transform:'translate(700 470) rotate('+(25*m-25)+')'})`.

**Trail with an arrow**: a dashed bronze `<line>` with `marker-end` whose `x2,y2` follow the moving point:
```html
<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#A87754"/></marker></defs>
<line id="tr" x1="110" y1="400" x2="110" y2="400" stroke="#A87754" stroke-width="3" stroke-dasharray="10 7" marker-end="url(#ah)" opacity="0"/>
```

**Phase captions** (top left of the panel, numbered like the card):
```js
var PH=[[1.4,'1 · ...'],[3.4,'2 · ...'],[5.6,'3 · ...']];
var i=t<3.4?0:t<5.6?1:2,s=PH[i][0]; ph.textContent=PH[i][1]; A(ph,{opacity:k(t,s,s+.4)*f});
```

**Live counter**: `av.textContent=(25*m).toFixed(2)+'°'` in a navy pill next to the arc.

**Status pill**: a green `rect` with `rx` equal to half its height, a white check path and a word ("Layouts match"), faded in after the motion.

**Text morph** (one value turning into another): two `<text>` elements in the same place; crossfade them while sliding 18px vertically (example 6).

## 5. Example: Step 3, measure the site rotation

The canonical step animation. Phases: find the PBP and a corner in both files; move the Arch CAD by its PBP onto the WCS PBP; rotate the WCS about the PBP until it matches; show the angle as the output. Embed box 1080 × 662 (issue-strip layout).

```html
<x-embed style="position:absolute;left:712px;top:268px;width:1080px;height:662px">
<style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block}text{font-family:"Segoe UI",Arial,sans-serif}</style>
<svg width="1080" height="662" viewBox="0 0 1080 662">
<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#A87754"/></marker></defs>
<rect width="1080" height="662" rx="16" fill="#273745"/>
<g id="grid" stroke="#3E4B57"></g>
<text id="ph" x="24" y="48" font-size="24" fill="#C5CFD6" opacity="0"></text>
<text id="al" x="86" y="186" font-size="26" font-weight="600" fill="#C5CFD6" opacity="0">Arch CAD</text>
<text id="wl" x="580" y="300" font-size="26" font-weight="600" fill="#F3D3AB" text-anchor="end" opacity="0">WCS CAD</text>
<circle id="ts" cx="110" cy="400" r="7" fill="none" stroke="#A87754" stroke-width="2" opacity="0"/>
<line id="tr" x1="110" y1="400" x2="110" y2="400" stroke="#A87754" stroke-width="3" stroke-dasharray="10 7" marker-end="url(#ah)" opacity="0"/>
<g id="ag" transform="translate(110 400)" opacity="0">
<polygon points="-24,-196 300,-196 322,-8 200,18 -12,18" fill="#C5CFD6" fill-opacity=".1" stroke="#C5CFD6" stroke-opacity=".75" stroke-width="6" stroke-linejoin="round"/>
<path d="M140,-196 L148,18 M148,-80 L314,-80" stroke="#C5CFD6" stroke-width="2" stroke-dasharray="8 6" fill="none"/>
<circle id="ar1" r="12" fill="none" stroke="#F3D3AB" stroke-width="3" opacity="0"/>
<circle id="ar2" cx="300" cy="-196" r="7" fill="none" stroke="#F3D3AB" stroke-width="3" opacity="0"/>
<circle r="12" fill="#273745" stroke="#A87754" stroke-width="4"/>
<path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke="#A87754" stroke-width="3"/>
<circle id="ac" cx="300" cy="-196" r="7" fill="#C5CFD6" opacity="0"/>
</g>
<g id="wg" transform="translate(700 470) rotate(-25)" opacity="0">
<polygon points="-24,-196 300,-196 322,-8 200,18 -12,18" fill="#F3D3AB" fill-opacity=".08" stroke="#F3D3AB" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M140,-196 L148,18 M148,-80 L314,-80" stroke="#F3D3AB" stroke-width="1.5" stroke-dasharray="8 6" fill="none"/>
<line id="cr" x1="0" y1="0" x2="250" y2="0" stroke="#F3D3AB" stroke-width="2" opacity="0"/>
<circle id="wr1" r="12" fill="none" stroke="#F3D3AB" stroke-width="3" opacity="0"/>
<circle id="wr2" cx="300" cy="-196" r="7" fill="none" stroke="#F3D3AB" stroke-width="3" opacity="0"/>
<circle r="12" fill="#273745" stroke="#A87754" stroke-width="4"/>
<path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke="#A87754" stroke-width="3"/>
<circle id="wc" cx="300" cy="-196" r="7" fill="#F3D3AB" opacity="0"/>
</g>
<circle id="lr" cx="700" cy="470" r="12" fill="none" stroke="#A87754" stroke-width="3" opacity="0"/>
<line id="gr" x1="700" y1="470" x2="926.6" y2="364.3" stroke="#F3D3AB" stroke-width="2" stroke-dasharray="6 6" opacity="0"/>
<path id="arc" d="M817.8,415.1 A130,130 0 0 1 830,470" fill="none" stroke="#F3D3AB" stroke-width="3"/>
<g id="an" opacity="0"><rect x="864" y="414" width="112" height="40" rx="8" fill="#273745" fill-opacity=".85"/><text id="av" x="876" y="443" font-size="28" font-weight="600" fill="#F3D3AB">0.00°</text></g>
<text id="ml" x="676" y="252" font-size="24" font-weight="600" opacity="0"><tspan fill="#C5CFD6">Arch CAD</tspan><tspan fill="#EEF2F4"> + </tspan><tspan fill="#F3D3AB">WCS CAD</tspan></text>
<g id="ok" opacity="0"><rect x="676" y="558" width="250" height="52" rx="26" fill="#26704A"/><path d="M698,584 L708,594 L726,574" stroke="#EEF2F4" stroke-width="4" fill="none"/><text x="740" y="593" font-size="24" font-weight="600" fill="#EEF2F4">Layouts match</text></g>
<g id="ob" opacity="0"><rect x="24" y="550" width="340" height="88" rx="12" fill="#EEF2F4"/><text x="44" y="584" font-size="24" fill="#3E4B57">Output · rotation angle</text><text x="44" y="620" font-size="28" font-weight="600" fill="#273745">25.00° (example)</text></g>
</svg>
<script>
var t0=performance.now(),v=1,W=navigator.webdriver,NS='http://www.w3.org/2000/svg';
function q(i){return document.getElementById(i)}
function c(x){return x<0?0:x>1?1:x}
function k(t,a,b){var x=c((t-a)/(b-a));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function A(e,o){for(var n in o)e.setAttribute(n,o[n]);return e}
function M(n,o,p){return p.appendChild(A(document.createElementNS(NS,n),o))}
try{new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!v)t0=performance.now();v=e.isIntersecting?1:0})}).observe(document.documentElement)}catch(e){}
function run(C,H,D){(function L(n){if(v)D(W?H:((n-t0)/1000)%C);requestAnimationFrame(L)})(performance.now())}
var g=q('grid'),x,y;for(x=40;x<1080;x+=40)M('line',{x1:x,y1:8,x2:x,y2:654},g);for(y=40;y<662;y+=40)M('line',{x1:8,y1:y,x2:1072,y2:y},g);
var arc=q('arc'),AL=arc.getTotalLength(),ph=q('ph'),av=q('av');A(arc,{'stroke-dasharray':AL,'stroke-dashoffset':AL});
var PH=[[1.4,'1 · Find the PBP and a corner in both files (auto or manual pick)'],[3.4,'2 · Move the Arch CAD by its PBP onto the WCS PBP'],[5.6,'3 · Rotate the WCS about the PBP to match the Arch CAD']];
function ring(e,t,a,r0,r1){var z=c(t-a);A(e,{r:r0+(r1-r0)*z,opacity:z>0&&z<1?1-z:0})}
run(15,10.5,function(t){var f=1-k(t,13.6,14.4),p=k(t,3.4,5.2),m=k(t,6,8.2),d=k(t,2.6,2.9),h=k(t,5.6,6),i=t<3.4?0:t<5.6?1:2,s=PH[i][0];
ph.textContent=PH[i][1];A(ph,{opacity:k(t,s,s+.4)*f});
A(q('ag'),{opacity:k(t,.2,.8)*f,transform:'translate('+(110+590*p)+' '+(400+70*p)+')'});
A(q('wg'),{opacity:k(t,.6,1.2)*f,transform:'translate(700 470) rotate('+(25*m-25)+')'});
A(q('al'),{opacity:k(t,.2,.8)*(1-k(t,3.4,3.8))*f});A(q('wl'),{opacity:k(t,.6,1.2)*(1-k(t,3.4,3.8))*f});
ring(q('ar1'),t,1.6,12,40);ring(q('wr1'),t,1.6,12,40);ring(q('ar2'),t,2.6,7,30);ring(q('wr2'),t,2.6,7,30);
A(q('ac'),{opacity:d});A(q('wc'),{opacity:d});
A(q('ts'),{opacity:k(t,3.4,3.7)*f});A(q('tr'),{x2:110+572.1*p,y2:400+67.9*p,opacity:(p>0?1:0)*f});
ring(q('lr'),t,5.2,12,44);
A(q('gr'),{opacity:.8*h*f});A(q('cr'),{opacity:h});A(q('an'),{opacity:h*f});
A(arc,{'stroke-dashoffset':AL*(1-m),opacity:f});av.textContent=(25*m).toFixed(2)+'°';
var e=k(t,8.4,8.9);A(q('ml'),{opacity:e*f});A(q('ok'),{opacity:e*f});A(q('ob'),{opacity:k(t,8.8,9.3)*f})});
</script>
</x-embed>
```

How it maps to the phases: the Arch group `ag` is drawn around its PBP, so phase 2 is a plain translate from (110, 400) to (700, 470), the WCS PBP, with the trail following it. Phase 3 rotates the WCS group `wg` about its PBP from -25° to 0° while the arc draws and the counter climbs. The held frame (10.5 s) shows the matched layouts, the green pill and the output box.

## 6. Example: naming comparison (text morph)

An older file name morphs field by field into the draft convention. Fields that are the same stay put; changed ones slide and crossfade, with a sand highlight passing over each field in turn and a pill naming which convention is showing.

```html
<x-embed style="position:absolute;left:128px;top:640px;width:1664px;height:200px">
<style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block}text{font-family:"Segoe UI",Arial,sans-serif}.m{font-family:Consolas,"Courier New",monospace}</style>
<svg width="1664" height="200" viewBox="0 0 1664 200">
<rect width="1664" height="200" rx="16" fill="#EEF2F4"/>
<rect id="tr" x="24" y="14" width="220" height="40" rx="20"/>
<text id="tt" x="134" y="42" font-size="24" font-weight="600" text-anchor="middle"></text>
<g id="sg"></g>
</svg>
<script>
/* skeleton lines (t0 ... run) here */
var O=['2319','ATA','ZNA','ZZZ','PIM','AR','00010'],N=['2319','ATA','ZA','ZZ','PI','A','00100'],LB=['Project','Originator','Volume','Level','Type','Role','Number'],SW=180,GP=44,X0=(1664-(7*SW+6*GP))/2,S=[],sg=q('sg'),i;
for(i=0;i<7;i++){var cx=X0+i*(SW+GP)+SW/2,o={};
o.h=M('rect',{x:cx-SW/2,y:64,width:SW,height:78,rx:10,fill:'#F3D3AB',opacity:0},sg);
o.a=T({x:cx,y:124,'font-size':56,'font-weight':600,'class':'m',fill:'#273745','text-anchor':'middle'},O[i],sg);
o.b=T({x:cx,y:124,'font-size':56,'font-weight':600,'class':'m',fill:'#273745','text-anchor':'middle',opacity:0},N[i],sg);
T({x:cx,y:180,'font-size':24,fill:'#3E4B57','text-anchor':'middle'},LB[i],sg);
if(i<6)T({x:cx+SW/2+GP/2,y:124,'font-size':56,'class':'m',fill:'#5E6B77','text-anchor':'middle'},'-',sg);
o.s=O[i]==N[i];S.push(o)}
run(10,7.5,function(t){var r=k(t,8.6,9.4),j;
for(j=0;j<7;j++){var s=1.4+j*.7,p=k(t,s,s+.45)*(1-r),e=S[j];
A(e.h,{opacity:t>=s&&t<s+.7?.85*Math.sin(Math.PI*(t-s)/.7):0});
if(!e.s){A(e.a,{opacity:1-p,transform:'translate(0 '+(-18*p)+')'});A(e.b,{opacity:p,transform:'translate(0 '+(18*(1-p))+')'})}}
var nw=t>=6.2&&t<8.9;A(q('tr'),{fill:nw?'#273745':'#5E6B77'});A(q('tt'),{fill:nw?'#F3D3AB':'#EEF2F4'});q('tt').textContent=nw?'Current draft':'Al Rugban'});
</script>
</x-embed>
```

Put a caption under it saying it is an illustration, not an issued name.

## 7. Example: unit note (digit shift)

Two coordinates written in centimetres; the decimal point slides two places left, a bronze arc shows the jump, the moved digits turn bronze, and the unit pill flips from "cm" to "m" while a "÷ 100" panel pulses.

```html
<x-embed style="position:absolute;left:128px;top:352px;width:1664px;height:420px">
<style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block}text{font-family:"Segoe UI",Arial,sans-serif}.m{font-family:Consolas,"Courier New",monospace}</style>
<svg width="1664" height="420" viewBox="0 0 1664 420">
<rect width="1664" height="420" rx="16" fill="#EEF2F4"/>
<text id="la" x="40" y="70" font-size="28" font-weight="600" fill="#273745">As shown in Revit (cm)</text>
<text id="lb" x="40" y="70" font-size="28" font-weight="600" fill="#273745" opacity="0">In metres</text>
<text x="40" y="214" font-size="28" fill="#3E4B57">N/S</text>
<text x="40" y="350" font-size="28" fill="#3E4B57">E/W</text>
<path id="a1" d="M598,150 Q554,100 510,150" fill="none" stroke="#A87754" stroke-width="3"/>
<path id="h1" d="M523,145 L510,150 L513,136" fill="none" stroke="#A87754" stroke-width="3" opacity="0"/>
<path id="a2" d="M554,286 Q510,236 466,286" fill="none" stroke="#A87754" stroke-width="3"/>
<path id="h2" d="M479,281 L466,286 L469,272" fill="none" stroke="#A87754" stroke-width="3" opacity="0"/>
<g id="r1"></g><g id="r2"></g>
<rect x="700" y="156" width="120" height="64" rx="32" fill="#F3D3AB"/>
<text id="c1" x="760" y="199" font-size="32" font-weight="600" fill="#273745" text-anchor="middle">cm</text>
<text id="m1" x="760" y="199" font-size="32" font-weight="600" fill="#273745" text-anchor="middle" opacity="0">m</text>
<rect x="700" y="292" width="120" height="64" rx="32" fill="#F3D3AB"/>
<text id="c2" x="760" y="335" font-size="32" font-weight="600" fill="#273745" text-anchor="middle">cm</text>
<text id="m2" x="760" y="335" font-size="32" font-weight="600" fill="#273745" text-anchor="middle" opacity="0">m</text>
<g id="dv"><rect x="960" y="76" width="664" height="268" rx="16" fill="#273745"/>
<text x="1292" y="230" font-size="96" font-weight="600" fill="#F3D3AB" text-anchor="middle">÷ 100</text>
<text x="1292" y="296" font-size="28" fill="#EEF2F4" text-anchor="middle">Move the decimal point two places left</text></g>
</svg>
<script>
/* skeleton lines (t0 ... run) here */
var X0=180,S=44,E=[],LA=[];
[['2730920000',214,9,7,'r1'],['674450000',350,8,6,'r2']].forEach(function(d,i){var g=q(d[4]),o={t:[],a:d[2],b:d[3]},j;
for(j=0;j<d[0].length;j++)o.t.push(T({y:d[1],'font-size':72,fill:'#273745','text-anchor':'middle','class':'m'},d[0][j],g));
o.p=M('circle',{r:8,cy:d[1]-6,fill:'#A87754'},g);E.push(o);
var a=q('a'+(i+1)),l=a.getTotalLength();A(a,{'stroke-dasharray':l});LA.push(l)});
run(9,5,function(t){var u=t<8.4?k(t,1.8,3.2):0,f=t<8.4?1-k(t,7.8,8.4):k(t,8.4,9),w=t<8.4?k(t,2.8,3.2):0;
E.forEach(function(o,i){var p=o.a-(o.a-o.b)*u;
o.t.forEach(function(e,j){A(e,{x:X0+(j+c(j-p+1))*S+22,opacity:f,fill:j>=o.b&&j<o.a&&u>0?'#A87754':'#273745'})});
A(o.p,{cx:X0+p*S+22,opacity:f});
A(q('a'+(i+1)),{'stroke-dashoffset':LA[i]*(1-u),opacity:u>0?f:0});A(q('h'+(i+1)),{opacity:f*c((u-.9)/.1)});
A(q('c'+(i+1)),{opacity:(1-w)*f});A(q('m'+(i+1)),{opacity:w*f})});
A(q('la'),{opacity:(1-w)*f});A(q('lb'),{opacity:w*f});
var s=1+.06*Math.sin(c((t-1.8)/1.4)*Math.PI);A(q('dv'),{transform:'translate(1292 210) scale('+s+') translate(-1292 -210)'})});
</script>
</x-embed>
```

Each number is a string of digits plus the index of the decimal point before (`a`) and after (`b`) the shift; the digits make room for the point as it slides.
