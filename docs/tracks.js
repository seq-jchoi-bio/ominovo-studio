// An illustrative landscape of signal tracks. All positions are synthetic.
(() => {
 const canvas = document.querySelector('#tracks');
 const ctx = canvas.getContext('2d');
 const W=840,H=500;
 const bell=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
 const tau=2*Math.PI;
 function paint() {
   const w=canvas.getBoundingClientRect().width;
   if (!w) return;
   const scale=Math.max(1.5,Math.min(3.2,w/W*(window.devicePixelRatio||1)*1.65));
   canvas.width=Math.round(W*scale);
   canvas.height=Math.round(H*scale);
   ctx.scale(scale,scale);
   let seed=947;
   const rand=()=> (seed=Math.imul(seed,16807)>>>0)/4294967296;
   function dot(x,y,r,col) {
     ctx.beginPath(); ctx.arc(x,y,r,0,tau);
     ctx.fillStyle=col;ctx.fill();
   }
   function line(x,y,X,Y,col,width=1){
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);
     ctx.lineWidth=width;ctx.strokeStyle=col;ctx.stroke();
   }
   const fade=(x)=>Math.max(0,Math.min(1,(x-36)/168));
   // Sparse measurement grid
   for(let x=26;x<W;x+=17)for(let y=5;y<448;y+=17){
     const a=.22*fade(x)*Math.min(1,y/79,(448-y)/74);
     dot(x,y,.77,'rgba(30,107,82,'+a+')');
   }
   for(let x=106;x<W;x+=102){
     line(x,66,x,398,'#33866916',.8);
     for(const y of [66,168,270,372]){
       line(x-3.4,y,x+3.4,y,'#45877364',.9);line(x,y-3.4,x,y+3.4,'#45877364',.9);
     }
   }
   // Ridges follow a mixture of peaks at successively displaced depths.
   const layers=[
     {base:288, offset:78, dx:94, color:[117,165,50],front:[172,206,99],
       peaks:[[152,24,27],[231,64,46],[270,59,29],[317,33,19],[411,64,70],[518,207,63],[576,49,37],[709,110,73],[790,33,42]],n:58},
     {base:325, offset:67, dx:90, color:[19,155,133],front:[39,170,139],
       peaks:[[124,31,44],[193,20,31],[254,55,54],[337,186,57],[390,42,27],[441,95,51],[548,15,28],[600,56,43],[675,110,64],[785,72,46]],n:56},
     {base:356, offset:51, dx:77, color:[5,100,93],front:[5,80,76],
       peaks:[[103,11,34],[167,29,32],[216,54,48],[262,14,30],[349,51,47],[436,25,33],[510,139,69],[583,48,45],[668,19,58],[729,59,46],[811,35,59]],n:53}
   ];
   function ridge(s,j,x,t){
     let h=0;
     for (let k=0;k<s.peaks.length;k++){
       const [c,a,sw]=s.peaks[k];
       const d=c+s.dx*t*(.8+.2*Math.sin(k*5)) + 12*Math.sin(t*4+k*3.3)*t;
       h+=a*bell(x,d,sw*(1+.3*t))*(1+.13*Math.sin(t*5+k*2.3)*t);
     }
     const f=x*.036+t*5+j*7;
     const wave=5.4*Math.sin(f)+3*Math.cos(f*1.76+t*3)+1.6*Math.sin(x*.135+t*8)+.65*Math.cos(.262*x-t*11);
     return s.base+s.offset*t-(h+wave+6)*(.99-.94*t**1.55)*fade(x);
   }
   layers.forEach((s,j)=>{
     const rgb=(t)=>s.color.map((v,i)=>Math.round(v*(1-t)+s.front[i]*t)).join(',');
     const ridgeLine=(t)=>{
       ctx.beginPath();
       for(let i=0;i<=W;i+=1.5){
         const y=ridge(s,j,i,t); if(i===0)ctx.moveTo(i,y);else ctx.lineTo(i,y)
       }
     }
     ridgeLine(0);
     ctx.lineTo(W,414);ctx.lineTo(0,414);ctx.closePath();
     const fill=ctx.createLinearGradient(0,s.base-158,0,s.base+s.offset);
     fill.addColorStop(0,'rgba('+rgb(0)+',.20)');fill.addColorStop(1,'rgba('+rgb(.8)+',.015)');
     ctx.fillStyle=fill;ctx.fill();
     for(let i=0;i<s.n;i++){
       const t=i/(s.n-1);
       ridgeLine(t);
       ctx.strokeStyle='rgba('+rgb(t)+','+(.72-.36*t)+')';ctx.lineWidth=.84;
       ctx.stroke();
     }
     for(let i=0;i<2350;i++){
       const x=rand()*W,t=rand()**2;
       const y=ridge(s,j,x,t)-Math.pow(rand(),4)*51;
       dot(x,y,(.3+rand()**2*1.48)*fade(x),'rgba('+rgb(t)+','+(.18+rand()*.5)+')');
     }
   });
   const mask=ctx.createLinearGradient(0,0,164,0);
   mask.addColorStop(0,'rgba(0,0,0,0)');mask.addColorStop(.35,'rgba(0,0,0,.12)');mask.addColorStop(1,'rgba(0,0,0,1)');
   ctx.globalCompositeOperation='destination-in';ctx.fillStyle=mask;ctx.fillRect(0,0,W,H);
   ctx.globalCompositeOperation='source-over';
   // Ticks and exon blocks
   const ink='#256a5a';
   for(let x=72;x<W;x+=8.5){
     const d=Math.round((x-72)/8.5);
     ctx.globalAlpha=fade(x)*.7;
     line(x,416,x,416+(d%12===4?11:d%6===4?7:4),ink,.8);
   }
   ctx.globalAlpha=1;
   const gene=(x,end,blocks,color,dir)=>{
     line(x,447,end,447,color,1.25);
     for(let a=x+10;a<end-3;a+=19){
       line(a-3*dir,444,a+dir,447,color,1.15);line(a-3*dir,450,a+dir,447,color,1.15);
     }
     ctx.fillStyle=color;
     for (const [pos,len] of blocks)ctx.fillRect(pos,441,len,12);
   }
   gene(111,297,[[111,20],[162,8],[198,26],[263,9],[284,13]],'#578e78',1);
   gene(334,560,[[334,11],[354,28],[423,9],[451,16],[513,8],[531,29]],'#0d675d',-1);
   gene(619,811,[[619,36],[686,10],[721,18],[792,19]],'#82a84a',1);
   ctx.textAlign='center';ctx.fillStyle='#487063';ctx.font=(w<540?17:12)+'px Mono,monospace';
   for (let x=106,k=0;x<=(w<540?620:748);x+=204,k++)ctx.fillText((1.20+.05*k).toFixed(2)+' Mb',x-2,481);
   function pin(j,x,top,label,c) {
     const y=ridge(layers[j],j,x,0);
     line(x,top+10,x,y,c,1.15);
     dot(x,y,9,c+'24');dot(x,y,5.8,'#fbfefa');dot(x,y,4.2,c);
     ctx.font=(w<540?21:15.5)+'px Mono,monospace';ctx.fillStyle=c;ctx.textAlign='center';
     ctx.fillText(label,x,top);
   }
   pin(0,517,34,'RNA-seq','#618a2c');
   pin(1,335,82,'ChIP-seq','#067c68');
   pin(2,201,142,'ATAC-seq','#07534b');
 }
 const resize=new ResizeObserver(paint);
 resize.observe(canvas);
 document.fonts.ready.then(paint);
})();
