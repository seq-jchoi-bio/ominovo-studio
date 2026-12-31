'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const symbols={
 github:'<path fill="currentColor" stroke="none" d="M12 .9A11.3 11.3 0 0 0 8.43 22.9c.56.1.77-.24.77-.54v-2.14c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.95.1-.73.4-1.24.72-1.52-2.51-.28-5.15-1.25-5.15-5.58 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .96-.31 3.12 1.16a10.83 10.83 0 0 1 5.69 0c2.15-1.47 3.1-1.16 3.1-1.16.63 1.56.24 2.71.12 3 .73.79 1.16 1.8 1.16 3.04 0 4.34-2.64 5.29-5.16 5.57.4.36.77 1.05.77 2.12v3.1c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .9Z"/>',
 external:'M6 18 18 6M6 6h12v12',down:'M12 3v17M5 13l7 7 7-7',arrow:'M3 12h17m-7-7 7 7-7 7',right:'M9 5l7 7-7 7',menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',
 book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 rna:'M8 2c10 4-2 7-1 12s10 4 9 8M11 5l5-2M10 9l6 2M7 14l-4 2m9 2-4 3',
 chip:'m6 3 6 6 6-6M12 9v6M2 17h20M2 21h20M6 17v4m6-4v4m6-4v4',
 atac:'<circle cx="5" cy="16" r="3"/><circle cx="19" cy="16" r="3"/><path d="M8 16h8M3 8h6m-6 0 3-3M3 8l3 3m15-3h-6m6 0-3-3m3 3-3 3"/>',
 motif:'M5 2c0 10 14 10 14 20M19 2C19 12 5 12 5 22M6 5h12M6 19h12M9 9h6M9 15h6',
 integrated:'m12 2 10 5-10 5L2 7l10-5Zm10 10-10 5-10-5m20 5-10 5-10-5',
 heatmap:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18M3 15h18"/>',
 converter:'M3 7h17l-4-4M21 17H4l4 4',
 check:'m5 12 4 4L19 6',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
 zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7 10.5h7m-3.5-3.5v7"/>',
 reduce:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7 10.5h7"/>',
 windows:'<path fill="currentColor" stroke="none" d="M2 2h9v9H2zM13 2h9v9h-9zM2 13h9v9H2zM13 13h9v9h-9z"/>',
 apple:'<path fill="currentColor" stroke="none" d="M17.4 1C17.3 3.6 15.5 6 12.7 6c-.1-2.7 2.1-4.8 4.7-5ZM16 6.3c1.8-.2 3.3.5 4.5 2-4 2.5-2.9 7.3.7 8.6-.7 2-2.8 6.1-5.2 6.1-1.4 0-2-1-3.8-1-1.7 0-2.4 1-3.8 1C5.6 23 2.5 17.1 2.5 12.9c0-3.7 2.4-6.6 5.6-6.6 1.5 0 3.1 1.1 4 1.1 1 0 2.5-1.1 3.9-1.1Z"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4a1 1 0 0 0-1-1H5Q3 3 3 5v9q0 1 1 1"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
 project:'M2 6q0-2 2-2h5l2 3h9q2 0 2 2v10q0 1-2 1H4q-2 0-2-2Z',
};
function icon(key) {
 const d=symbols[key];
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(d.startsWith('<')?d:'<path d="'+d+'"/>')+'</svg>';
}
$$('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const tools=[
 ['rna','RNA-seq','Gene expression','Find genes that change between conditions. Start with a count table or bring in differential expression results from another study.', ['Sample quality and replicate correlation','Differential expression with edgeR or DESeq2','Heatmaps and GO enrichment'],'Differential expression · Volcano plot'],
 ['chip','ChIP-seq','Protein binding','Find regions enriched for a transcription factor or histone mark. Compare peak calls across samples and link them to nearby genes.', ['Peak calling with MACS2','Replicate agreement, IDR and consensus peaks','Feature annotation and differential peaks'],'Peak calling · Signal at a selected peak'],
 ['atac','ATAC-seq','Chromatin accessibility','Compare open chromatin across conditions. Inspect each sample’s signal around transcription start sites and relate peaks to genomic features.', ['Tn5 shift settings for each input','Peak quality and TSS enrichment','Differential accessibility and annotation'],'Peak annotation · Genomic feature distribution'],
 ['motif','Motif analysis','Sequence patterns','Search peak regions or promoters for recurring sequences. Compare known and newly discovered motifs and inspect their positions relative to peak summits.', ['De novo discovery with STREME or MEME','Known motif enrichment and scanning','Tomtom matches and CentriMo profiles'],'Distribution · Distance from the peak summit'],
 ['integrated','Integrated analysis','Multi-omics','Connect expression, binding and accessibility results across projects. Align condition names, match gene IDs and explore evidence for each gene.', ['Gene-level integration and peak details','Concordance and signal scatter plots','Combined heatmaps and saved gene sets'],'Integrated heatmap · RNA expression and ATAC signal'],
 ['heatmap','Heatmap Maker','Standalone tool','Turn a single CSV file into an interactive heatmap. Group the columns by experiment, adjust each color scale and label the genes you care about.', ['Shared or group-specific transformations','Clustering and custom group labels','Figure and table export without a project'],'Heatmap Maker · Grouped measurements'],
 ['converter','ID Converter','Standalone tool','Translate rice gene identifiers between RAP-DB and MSU. Review one-to-one matches separately from ambiguous and unmatched entries.', ['Mixed lists of rice gene identifiers','One-to-one and multiple matches','Copy mapped IDs or save the complete CSV'],'ID Converter · Rice gene identifiers']
].map(([id,name,label,summary,checks,caption])=>({id,name,label,summary,checks,caption}));
const screenshot=name=>"assets/views/"+name+".png";
const shot=(name,caption)=>'<button class="shot" type="button" data-shot="'+name+'" aria-label="Enlarge '+caption+'"><img src="'+screenshot(name)+'" alt="'+caption+'" width="1420" height="914"><span class="enlarge">'+icon('expand')+'</span></button>';
$('.tabs').innerHTML=tools.map(t=>'<button role="tab" id="tab-'+t.id+'" class="tab" aria-controls="feature-panel" data-key="'+t.id+'">'+icon(t.id)+t.name+'</button>').join('');
let activeTool='rna';
function feature(key,move=false) {
 const t=tools.find(t=>t.id===key)||tools[0];activeTool=t.id;
 const tab=$('#tab-'+t.id);
 $$('.tab').forEach(el=>{el.setAttribute('aria-selected',el===tab);el.tabIndex=el===tab?0:-1});
 const panel=$('#feature-panel');
 const sample=t.id==='converter'||t.id==='heatmap'?'Built-in example':'Illustrative preview with simulated data';
 const caption=t.caption+' · '+sample;
 panel.setAttribute('aria-labelledby',tab.id);
 panel.innerHTML='<div class="summary"><div class="kicker">'+t.label+'</div><h2>'+t.name+'</h2><p>'+t.summary+'</p><ul class="checks">'+t.checks.map(c=>'<li>'+icon('check')+c+'</li>').join('')+'</ul></div><figure>'+shot(t.id,caption)+'<figcaption class="shot-caption">'+icon('monitor')+caption+'</figcaption></figure>';
 if(move){
   const list=$('.tabs');list.scrollLeft=tab.offsetLeft-(list.clientWidth-tab.offsetWidth)/2;
 }
}
feature(activeTool);
$('.tabs').onclick=e=>{
 const b=e.target.closest('.tab');if(b) switchTab(b);
};
function switchTab(tab){
 feature(tab.dataset.key,true);
 history.replaceState(null,'','#features/'+activeTool);
 if($('#features').getBoundingClientRect().top>window.innerHeight*.50)$('#features').scrollIntoView({behavior:motion()});
}
$('.tabs').onkeydown=e=>{
 const list=$$('.tab'),i=list.indexOf(e.target);
 const next={ArrowLeft:(i+list.length-1)%list.length,ArrowRight:(i+1)%list.length,Home:0,End:list.length-1}[e.key];
 if(next===undefined)return;
 e.preventDefault();list[next].focus({preventScroll:true});switchTab(list[next]);
};
function motion(){return matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}
const viewer=$('#viewer'),zoom=$('[data-action=zoom]');
function zoomTo(big) {
 $('.viewer-body').classList.toggle('full',big);
 zoom.title=big?'Fit to window':'Zoom in';
 zoom.setAttribute('aria-label',zoom.title);
 zoom.innerHTML=icon(big?'reduce':'zoom');
}
function changeZoom(e) {
 const holder=$('.viewer-body'),r=holder.getBoundingClientRect(),photo=holder.querySelector('img').getBoundingClientRect();
 const x=e?.target.tagName==='IMG' ? (e.clientX-photo.left)/photo.width:.5;
 const y=e?.target.tagName==='IMG' ? (e.clientY-photo.top)/photo.height:.5;
 zoomTo(!holder.classList.contains('full'));
 holder.scrollLeft=x*holder.scrollWidth-r.width/2;
 holder.scrollTop=y*holder.scrollHeight-r.height/2;
}
zoom.onclick=changeZoom;
$('.viewer-body img').onclick=changeZoom;
$('[data-action=close]').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer) viewer.close()};
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-shot]');
 if(!btn)return;
 const src=btn.querySelector('img'),img=$('.viewer-body img');
 $('#caption').textContent=src.alt;img.src=src.src;img.alt=src.alt;
 zoomTo(false);viewer.showModal();$('.viewer-body').scrollTo(0,0);
});
function toggleMenu(force) {
 const open=$('.mast').classList.toggle('open',force);
 const btn=$('.nav-toggle');btn.innerHTML=icon(open?'close':'menu');
 btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
$('.nav-toggle').onclick=()=>toggleMenu();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.mast').classList.contains('open')){toggleMenu(false);$('.nav-toggle').focus()}});
document.addEventListener('click',e=>{if($('.mast').classList.contains('open')&&!e.composedPath().includes($('.nav-toggle')))toggleMenu(false)});
function activeNav(area){
 $$('#navigation a').forEach(a=>{
  if(a.hash==='#'+area)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
}
const home=$('#home'),manual=$('#manual');
function navPosition(){
 if(!home.hidden)activeNav($('#features').getBoundingClientRect().top<$('.mast').offsetHeight+85?'features':'overview');
}
window.addEventListener('scroll',navPosition,{passive:true});
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(smooth=false){
 if(viewer.open)viewer.close();
 const [raw,part]=location.hash.slice(1).split('/');
 if(raw==='main'){$('#main').focus();return}
 const area=['features','installation','tutorials','documentation','about'].includes(raw)?raw:'overview';
 const isHome=area==='overview'||area==='features';
 const staying=!home.hidden&&isHome;
 home.hidden=!isHome;manual.hidden=isHome;
 const behavior=smooth&&staying?motion():'instant';
 if(isHome){
   manual.replaceChildren();
   if(area==='features'){
     feature(part||activeTool,true);
     $('#features').scrollIntoView({behavior});
   }else window.scrollTo({top:0,behavior});
   document.title='OmiNovo Studio | Sequencing data analysis';
 }else{
   manual.innerHTML=guide(area,part);
   document.title=manual.querySelector('h1').textContent+' | OmiNovo Studio';
   window.scrollTo({top:0,behavior:'instant'});
 }
 activeNav(area);
 if(smooth){
   const target=area==='features'?$('.tab[aria-selected=true]'):$(isHome?'#home h1':'#manual h1');
   if(target){if(target.tagName==='H1')target.tabIndex=-1;target.focus({preventScroll:true})}
 }
}
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && a.hash!=='#main'){
   e.preventDefault();
   if(location.hash!==a.hash)history.pushState(null,'',a.hash);
   route(true);return;
 }
 const btn=e.target.closest('button[data-copy]');
 if(!btn)return;
 const content=btn.closest('.code-box').querySelector('code');
 let success=false;
 try{await navigator.clipboard.writeText(content.textContent);success=true}
 catch{
   const range=document.createRange();range.selectNodeContents(content);
   const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
   try{success=document.execCommand('copy')}catch{}
   if(success)selection.removeAllRanges();
 }
 const label=btn.querySelector('span');label.textContent=success?'Copied':'Text selected';
 clearTimeout(btn.restore);btn.restore=setTimeout(()=>{label.textContent='Copy'},2000);
});
window.addEventListener('hashchange',()=>route());
route();
