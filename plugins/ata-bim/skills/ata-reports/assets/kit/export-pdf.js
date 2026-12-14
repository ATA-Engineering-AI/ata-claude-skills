/* Download PDF: captures each A4 page as it is shown and saves one landscape PDF */
(function(){
  if(!(window.claude&&window.claude.use))return;
  window.claude.use('downloads').then(function(dl){
    if(!dl||!window.jspdf||!window.modernScreenshot)return;
    var b=document.createElement('button');b.type='button';b.id='pdfbtn';b.textContent='Download PDF';
    document.body.appendChild(b);
    b.addEventListener('click',function(){
      if(b.disabled)return;b.disabled=true;
      window.__makeReportPdf(function(i,n){b.textContent='Building PDF '+i+' / '+n;}).then(function(blob){
        var d=new Date(),p=function(x){return (x<10?'0':'')+x;};
        return dl.save({filename:(document.body.getAttribute('data-pdf-name')||document.title||'ATA report')+' - '+d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'.pdf',data:blob});
      }).then(function(){b.textContent='PDF saved';},function(e){b.textContent=(e&&e.code==='declined')?'Download cancelled':'PDF could not be saved';})
      .then(function(){setTimeout(function(){b.disabled=false;b.textContent='Download PDF';},2500);});
    });
  });
})();
window.__makeReportPdf=async function(progress){
  var W=1123,H=794,pages=[].slice.call(document.querySelectorAll('.page'));
  var pdf=new window.jspdf.jsPDF({orientation:'landscape',unit:'px',format:[W,H],hotfixes:['px_scaling'],compress:true});
  if(document.fonts&&document.fonts.ready)await document.fonts.ready;
  for(var i=0;i<pages.length;i++){
    if(progress)progress(i+1,pages.length);
    var url=await window.modernScreenshot.domToJpeg(pages[i],{width:W,height:H,scale:2,quality:0.92,backgroundColor:'#ffffff',style:{transform:'none',boxShadow:'none',margin:'0'}});
    if(i)pdf.addPage([W,H],'landscape');
    pdf.addImage(url,'JPEG',0,0,W,H,undefined,'FAST');
  }
  return pdf.output('blob');
};
