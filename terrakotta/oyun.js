/* kazı: toprağı sil, çıkan boyanın üstünden bir daha geçip sabitle. Nem bitince sabitlenmeyen boya dökülür */
'use strict';
const KZ={hal:'yok',mw:104,mh:200};KZ.mk=new Uint8Array(KZ.mw*KZ.mh);KZ.y=new Float32Array(KZ.mw*KZ.mh);
const SURE=45;
/* pul.boya: maskede boya olan pullar */
function kzKur(P,al){const n=P.n;Object.assign(KZ,{hal:'bekle',nem:1,t:0,son:0,P,ac:new Float32Array(n),doz:new Float32Array(n),dus:new Float32Array(n),sab:new Uint8Array(n),kir:[],sis:[],el:null,alan:al,esik:Float32Array.from({length:n},()=>3.6+R()*3.6),cik:0,ses:0});
  KZ.y.fill(1);for(let i=0;i<n;i++)P.dv.set([0,0,0,1],i*4);KZ.top=al.reduce((s,v)=>s+v,0);
  /* saçın tepesi baştan görünür: nereye sileceği belli olsun */
  kzSil(.50,.135,.075,.75)}
function kzSil(x,y,r,g){const{mw,mh}=KZ,as=M_as();const x0=Math.max(0,Math.floor((x-r/as)*mw)),x1=Math.min(mw-1,Math.ceil((x+r/as)*mw)),y0=Math.max(0,Math.floor((y-r)*mh)),y1=Math.min(mh-1,Math.ceil((y+r)*mh));let c=0;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const u=Math.hypot(((i+.5)/mw-x)*as,(j+.5)/mh-y)/r;if(u<1){const k=j*mw+i,e=KZ.y[k];const d=g*(1-u*u)*(.75+.5*Math.sin(i*12.9+j*78.2)**2);KZ.y[k]=Math.max(0,e-d);c+=e-KZ.y[k]}}return c}
const M_as=()=>KZ.P.c.width/KZ.P.c.height;
function kzFirca(x,y,hz,dt,yol=0){const as=M_as(),P=KZ.P,r=.066;const c=kzSil(x,y,r,.09+hz*.30);
  if(c>1.2){for(let i=0;i<Math.min(5,c*.5);i++)KZ.kir.push([x+(R()-.5)*r*1.6/as,y+(R()-.5)*r*1.6,(R()-.5)*.35,-.25-R()*.3,.9,1.5+R()*3.5,R()]);if(KZ.ses<=0){Ses.vur(1700+R()*900,.7,.09,.10,'bandpass');KZ.ses=.055}}
  /* ıslatma */
  let s=0;const R2=r*1.15;for(let i=0;i<P.n;i++){if(!KZ.alan[i]||KZ.sab[i]||KZ.dus[i]||KZ.ac[i]<=0)continue;const m=P.mz[i],u=Math.hypot((m[0]-x)*as,m[1]-y);if(u<R2&&KZ.ac[i]>.2){KZ.doz[i]+=(dt*2.4+yol*12.5)*(1-.62*u/R2);s=1;if(KZ.doz[i]>=1){KZ.sab[i]=1;KZ.kurt=(KZ.kurt||0)+1}}}
  if(s){for(let i=0;i<2;i++)KZ.sis.push([x+(R()-.5)*r*2/as,y+(R()-.5)*r*2,.4,3+R()*7]);if(KZ.ses<=0){Ses.vur(5200,.5,.05,.12,'highpass');KZ.ses=.07}}}
function kzHer(dt){const P=KZ.P,{mw,mh}=KZ;KZ.t+=dt;KZ.ses-=dt;
  if(KZ.hal==='kazi'){KZ.nem=Math.max(0,KZ.nem-dt/SURE);if(KZ.nem<=0){KZ.hal='bitis';KZ.t=0}}
  let ka=0,ac=0,bek=0;const hiz=KZ.hal==='bitis'?9:1;
  for(let i=0;i<P.n;i++){if(!KZ.alan[i]){P.dv[i*4+3]=0;continue}const m=P.mz[i],k=kis(Math.floor(m[1]*mh),0,mh-1)*mw+kis(Math.floor(m[0]*mw),0,mw-1),q=i*4;
    if(KZ.dus[i]){ac++;KZ.dus[i]+=dt;P.dv[q+1]=KZ.dus[i];if(KZ.dus[i]>1.6)P.dv[q+3]=0;continue}
    const e=KZ.y[k]<.30;if(e)ac++;
    if(KZ.sab[i]){ka++;P.dv[q]+=(0-P.dv[q])*Math.min(1,dt*9);P.dv[q+2]+=(1-P.dv[q+2])*Math.min(1,dt*6);if(KZ.hal==='bitti')P.dv[q+2]*=.97;continue}
    if(e&&KZ.hal!=='bekle'){KZ.ac[i]+=dt*hiz*(KZ.hal==='bitis'?.4+R():1);bek++;const o=KZ.ac[i]/KZ.esik[i];P.dv[q]=Math.max(0,o-.35)/.65*(1-KZ.doz[i]*.6);P.dv[q+2]=KZ.doz[i]*.7;if(o>=1){KZ.dus[i]=.001;if(R()<.35)Ses.vur(2600+R()*2500,3,.05,.03)}}
    else if(!e&&KZ.hal==='bitis'){KZ.dus[i]=.001;P.dv[q+3]=0}}
  KZ.ka=ka;KZ.bek=bek;KZ.oran=ka/KZ.top;
  if(KZ.hal==='kazi'&&ac>=KZ.top*.96&&!bek&&!KZ.dus.some(v=>v>0&&v<1))KZ.hal='bitis',KZ.t=0;
  if(KZ.hal==='bitis'){for(let i=0;i<KZ.y.length;i++)if(KZ.y[i]>0)KZ.y[i]=Math.max(0,KZ.y[i]-dt*(.8+R()*1.4));if(KZ.t>1.7){KZ.hal='bitti';KZ.t=0}}
  for(let i=0;i<KZ.mk.length;i++)KZ.mk[i]=KZ.y[i]*255;
  for(const q of KZ.kir){q[3]+=dt*2.2;q[0]+=q[2]*dt;q[1]+=q[3]*dt;q[4]-=dt*1.5}KZ.kir=KZ.kir.filter(q=>q[4]>0).slice(-160);for(const q of KZ.sis)q[2]-=dt;KZ.sis=KZ.sis.filter(q=>q[2]>0).slice(-60)}
function kzToz(x,w,h){x.clearRect(0,0,w,h);for(const[a,b,,,o,r,s]of KZ.kir){x.fillStyle=`rgba(${70+s*50|0},${48+s*34|0},${30+s*22|0},${Math.min(1,o*2)})`;x.beginPath();x.ellipse(a*w,b*h,r,r*.7,s*6,0,7);x.fill()}x.fillStyle='#dff1ff';for(const[a,b,o,r]of KZ.sis){x.globalAlpha=o*.5;x.beginPath();x.arc(a*w,b*h,r*(1.6-o),0,7);x.fill()}x.globalAlpha=1}
