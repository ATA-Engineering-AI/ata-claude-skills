/* ATA Engineering report kit · v1 runtime
   - live SVG animations (ATA.anim) that start when scrolled into view, pause off screen,
     and draw a held frame for PDF, print, reduced motion and automation
   - scroll reveals, count-ups and growing bars for content below the first screen
   - ticker, contents scroll-spy and reading progress, icon sprite */
(function(){
var R=document.documentElement,NS='http://www.w3.org/2000/svg';
var PDF=/[?&]pdf\b/.test(location.search)||/(^|#)pdf$/.test(location.hash);
var RM=false;try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var STATIC=PDF||!!navigator.webdriver||RM;
R.classList.add('js');if(STATIC)R.classList.add('static');if(PDF)R.classList.add('pdf');

/* helpers, the same as the ata-slides embed skeleton */
function c(x){return x<0?0:x>1?1:x}
function k(t,a,b){var x=c((t-a)/(b-a));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function ob(x){var s=1.70158;return x<=0?0:x>=1?1:1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)}
function A(e,o){for(var n in o)e.setAttribute(n,o[n]);return e}
function M(n,o,p){return p.appendChild(A(document.createElementNS(NS,n),o))}
function T(o,s,p){var e=M('text',o,p);e.textContent=s;return e}
function ring(e,t,a,r0,r1){var z=c(t-a);A(e,{r:r0+(r1-r0)*z,opacity:z>0&&z<1?1-z:0})}
function grid(p,w,h,s,m){m=m||8;for(var x=s;x<w;x+=s)M('line',{x1:x,y1:m,x2:x,y2:h-m},p);for(var y=s;y<h;y+=s)M('line',{x1:m,y1:y,x2:w-m,y2:y},p)}
function dash(e){var L=e.getTotalLength();A(e,{'stroke-dasharray':L,'stroke-dashoffset':L});return L}

/* ---------- animation engine ---------- */
var anims=[],io=null;
function frame(a,t){try{a.draw(t,a.q,a.el)}catch(e){if(!a.err){a.err=1;console.error('ATA.anim '+a.name,e)}}}
function anim(name,o){
  var el=document.querySelector('figure.anim[data-anim="'+name+'"]');
  if(!el){console.warn('ATA.anim: no figure for '+name);return}
  var a={name:name,el:el,loop:o.loop||12,hold:o.hold==null?(o.loop||12)*.7:o.hold,draw:o.draw,play:false,t0:0,
    q:function(n){return el.querySelector('[data-n="'+n+'"]')}};
  if(o.setup)try{o.setup(a.q,el.querySelector('svg'),el)}catch(e){console.error('ATA.anim setup '+name,e)}
  frame(a,a.hold);                       /* complete at rest: the held frame shows before anything plays */
  anims.push(a);
  if(!STATIC&&io)io.observe(el);
}
if(!STATIC&&'IntersectionObserver' in window){
  io=new IntersectionObserver(function(es){es.forEach(function(e){
    var a=null;for(var i=0;i<anims.length;i++)if(anims[i].el===e.target)a=anims[i];
    if(!a)return;
    if(e.isIntersecting&&!a.play){a.play=true;a.t0=performance.now()}
    else if(!e.isIntersecting&&a.play){a.play=false}
  })},{threshold:.35});
  (function L(n){for(var i=0;i<anims.length;i++){var a=anims[i];if(a.play)frame(a,((n-a.t0)/1000)%a.loop)}requestAnimationFrame(L)})(performance.now());
}
function holdAll(){anims.forEach(function(a){a.play=false;frame(a,a.hold)})}

/* ---------- icons (stroke icons, 24 grid) ---------- */
var ICONS={
 warning:'<path d="M12 3 2 21h20L12 3z"/><path d="M12 10v5M12 18h.01"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h14"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
 tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-.7-.7-2.8 2.5-2.5z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 doc:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8"/>'
};
function icons(){
  var s='<svg xmlns="'+NS+'" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
  for(var n in ICONS)s+='<symbol id="i-'+n+'" viewBox="0 0 24 24">'+ICONS[n]+'</symbol>';
  document.body.insertAdjacentHTML('afterbegin',s+'</svg>');
}

/* ---------- page behaviours ---------- */
function countUp(el){
  var to=parseFloat(el.getAttribute('data-to')),dp=(el.getAttribute('data-to').split('.')[1]||'').length,t0=performance.now(),D=1200;
  (function S(n){var p=k(n-t0,0,D);el.firstChild.nodeValue=(to*p).toFixed(dp);if(p<1)requestAnimationFrame(S)})(t0);
}
function reveals(){
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if(STATIC||!('IntersectionObserver' in window))return;
  function show(el){if(!el.classList.contains('rv-wait'))return;rio.unobserve(el);
    el.classList.remove('rv-wait');el.classList.add('rv-in');
    [].forEach.call(el.querySelectorAll('.count[data-to]'),countUp)}
  var vh=innerHeight,rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)show(e.target)})},
    {threshold:.15,rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){if(el.getBoundingClientRect().top>vh*.92){el.classList.add('rv-wait');rio.observe(el)}else el.classList.add('rv-in')});
  /* safety net: whatever is on screen when scrolling stops is shown, even if the observer missed it */
  var st;addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(function(){
    [].forEach.call(document.querySelectorAll('.rv-wait'),function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)show(el)})},250)},{passive:true});
}
function ticker(){
  [].forEach.call(document.querySelectorAll('.ticker'),function(tk){
    var tr=tk.querySelector('.track');if(!tr||STATIC)return;
    tr.innerHTML+=tr.innerHTML;                         /* duplicate for a seamless loop */
    [].forEach.call(tr.children,function(x,i){if(i>=tr.children.length/2)x.setAttribute('aria-hidden','true')});
    tk.style.setProperty('--dur',Math.max(20,tr.scrollWidth/2/55)+'s');tk.classList.add('go');
  });
}
function toc(){
  var nav=document.querySelector('nav.toc');if(!nav)return;
  var links=[].slice.call(nav.querySelectorAll('a[href^="#"]')),prog=nav.querySelector('.prog');
  if('IntersectionObserver' in window){
    var sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-20% 0px -70% 0px'});
    links.forEach(function(l){var s=document.getElementById(l.getAttribute('href').slice(1));if(s)sio.observe(s)});
  }
  if(prog){var up=function(){var h=R.scrollHeight-innerHeight;prog.style.setProperty('--p',h>0?Math.min(1,scrollY/h):0)};addEventListener('scroll',up,{passive:true});up()}
}
function openDetails(v){[].forEach.call(document.querySelectorAll('details'),function(d){if(v){d.dataset.was=d.open?'1':'';d.open=true}else if(d.dataset.was!=null){d.open=!!d.dataset.was}})}
addEventListener('beforeprint',function(){holdAll();openDetails(true)});
addEventListener('afterprint',function(){openDetails(false)});
function ready(){icons();reveals();ticker();toc();if(PDF)openDetails(true)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();

window.ATA={anim:anim,holdAll:holdAll,static:STATIC,pdf:PDF,c:c,k:k,ob:ob,A:A,M:M,T:T,ring:ring,grid:grid,dash:dash,NS:NS};
})();
