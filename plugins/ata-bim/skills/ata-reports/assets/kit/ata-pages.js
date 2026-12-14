/* ATA paged report: fits each A4 landscape page to the window, numbers the footers, adds the second logo */
(function(){
  function fit(){
    var ws=document.querySelectorAll('.pw');
    for(var i=0;i<ws.length;i++){
      var w=ws[i],pg=w.firstElementChild,s=Math.min(1,w.clientWidth/1123);
      pg.style.transform='scale('+s+')';w.style.height=(794*s)+'px';
    }
  }
  /* footers: the last span of every .pfoot becomes "NN / NN", so adding or removing a page needs no renumbering */
  var ps=document.querySelectorAll('.page'),p2=function(n){return (n<10?'0':'')+n;};
  for(var k=0;k<ps.length;k++){var q=ps[k].querySelector('.pfoot span:last-child');if(q)q.textContent=p2(k+1)+' / '+p2(ps.length);}
  /* second logo: <body data-logo-white="assets/img/x-white.png" data-logo-dark="assets/img/x-navy.png" data-logo-alt="Name"> */
  var b=document.body,lw=b.getAttribute('data-logo-white'),ld=b.getAttribute('data-logo-dark');
  if(lw&&ld){var hs=document.querySelectorAll('.ctop,.phead');for(var i=0;i<hs.length;i++){if(hs[i].querySelector('.plogo'))continue;var g=document.createElement('img');g.className='plogo';g.alt=b.getAttribute('data-logo-alt')||'';g.src=hs[i].classList.contains('ctop')?lw:ld;hs[i].appendChild(g);}}
  window.addEventListener('resize',fit);window.addEventListener('load',fit);fit();
  window.addEventListener('beforeprint',function(){var p=document.querySelectorAll('.page');for(var i=0;i<p.length;i++)p[i].style.transform='none';});
})();
