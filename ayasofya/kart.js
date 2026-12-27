(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),Y=$('#yol'),CV=$('#cv'),C=CV.getContext('2d'),R=Math.random,PI=Math.PI;
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
let W=0,H=0,D=1,p=0,son=0,saat=0;
const SON_S=11,Z=Array.from({length:12},(_,n)=>$('#z'+n));
const yaz=(e,t)=>{if(e.textContent!==t)e.textContent=t};
const resim=(s,f)=>{const m=new Image;m.alt='';if(f)m.onload=f;m.src=s;return m};
const bos=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const yerel=e=>{const r=K.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
// parmak "tut(x,y)" derse sürükleme bizim, demezse sayfa kayar
function surukle(s,tut,git,birak,yatay){let b=0;s.addEventListener('pointerdown',e=>{const[x,y]=yerel(e);b=!e.target.closest('button')&&tut(x,y);if(b)git(x,y,1)});s.addEventListener('pointermove',e=>{if(b)git(...yerel(e))});for(const o of['pointerup','pointercancel','pointerleave'])s.addEventListener(o,()=>{if(b&&birak)birak();b=0});if(!yatay)s.addEventListener('touchmove',e=>{if(b)e.preventDefault()},{passive:false})}

/* ---------- ses ---------- */
let AC=null,YAN=null;
function ac(){try{AC??=new(window.AudioContext||webkitAudioContext);AC.resume();return AC}catch(e){return null}}
addEventListener('pointerdown',()=>ac(),{capture:true});
function cin(f,sure,guc,tip='sine',ne=0,hedef){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+ne;o.type=tip;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(guc,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+sure);o.connect(g).connect(hedef||AC.destination);o.start(t);o.stop(t+sure+.05)}
function gurultu(sure,guc,frek,q,tip='bandpass',ne=0,hedef){if(!AC)return;const n=AC.sampleRate*sure|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,2.4);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type=tip;f.frequency.value=frek;f.Q.value=q;g.gain.value=guc;s.connect(f).connect(g).connect(hedef||AC.destination);s.start(AC.currentTime+ne)}
function yanki(){if(YAN||!AC)return YAN;const S=AC.sampleRate,n=S*11|0,b=AC.createBuffer(2,n,S);for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){const t=i/S,a=.75*Math.exp(-t*.55)+.035;y+=((R()*2-1)-y)*a;d[i]=y*Math.exp(-6.9*t/11)*Math.min(1,t/.03)/Math.sqrt(a)}}YAN=AC.createConvolver();YAN.buffer=b;const g=AC.createGain();g.gain.value=1.5;YAN.connect(g).connect(AC.destination);return YAN}
const alkis=h=>{for(const[t,g]of[[0,.9],[.011,.6],[.021,1.3]])gurultu(.05,g,1250,1.1,'bandpass',t,h)};

/* ---------- ortak ışık: yumuşak kenarlı huzme, parıltı, toz ---------- */
const HUZ=(()=>{const n=320,c=bos(n,n),x=c.getContext('2d'),d=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=(i-n/2)/n,v=(j+6)/n,a=Math.abs(Math.atan2(u,v)),r=Math.hypot(u,v),s=.78+.22*Math.sin(Math.atan2(u,v)*46)*Math.sin(Math.atan2(u,v)*19+1),k=j*n+i;d.data[k*4]=d.data[k*4+1]=d.data[k*4+2]=255;d.data[k*4+3]=255*(1-yum(.2,.43,a))*(1-yum(.35,1,r))*s}x.putImageData(d,0,0);return c})();
const PAR=(()=>{const c=bos(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.18,'#ffffffb0');g.addColorStop(.45,'#ffffff30');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128);return c})();
const boya=(k,r)=>{const c=bos(k.width,k.height),x=c.getContext('2d');x.drawImage(k,0,0);x.globalCompositeOperation='source-in';x.fillStyle=r;x.fillRect(0,0,c.width,c.height);return c};
const HMAVI=boya(HUZ,'#cfe0ff'),HALTIN=boya(HUZ,'#ffe7b0'),PALTIN=boya(PAR,'#ffd98a'),PMAVI=boya(PAR,'#dbe8ff');
const huzme=(c,s,x,y,aci,boy,en=1,o=1)=>{c.save();c.globalAlpha=o;c.translate(x,y);c.rotate(aci-PI/2);c.drawImage(s,-boy*en/2,0,boy*en,boy);c.restore()};
const parla=(c,s,x,y,r,o)=>{c.globalAlpha=o;c.drawImage(s,x-r,y-r,r*2,r*2);c.globalAlpha=1};
const TOZ=Array.from({length:150},()=>({x:R(),y:R(),z:.3+R()*.9,f:R()*7}));
const huzDeg=(x,y,ax,ay,aci,boy,en)=>{const u=x-ax,v=y-ay,r=Math.hypot(u,v)/boy,a=Math.abs(Math.atan2(Math.sin(Math.atan2(v,u)-aci),Math.cos(Math.atan2(v,u)-aci)))/en;return(1-yum(.16,.42,a))*(1-yum(.35,1,r))};

/* ---------- 0: kapak. Karanlık; huzme nereye vurursa orası ve yazı görünür ---------- */
const kap={x:.5,y:.86,hx:.5,hy:.86,kendi:1,yazi:null};
function kapKur(){
  if(!W)return;kap.k=bos(W*D,H*D);kap.t=bos(W*D,H*D);const c=kap.yazi=bos(W*D,H*D),x=c.getContext('2d');x.scale(D,D);x.textAlign='center';x.fillStyle='#fff';
  x.font='400 100px Metamorphous,serif';const f1=Math.min(W*.86/x.measureText('AYA').width*100,H*.17),f2=W*.9/x.measureText('SOFYA').width*100;x.font=`400 ${f2}px Metamorphous,serif`;x.fillText('SOFYA',W/2,H*.79);x.font=`400 ${f2*1.06}px Metamorphous,serif`;x.fillText('AYA',W/2,H*.79-f2*.86);
}
document.fonts?.load('400 100px Metamorphous','AYSOF').then(kapKur);
surukle($('#s0'),()=>false,()=>{});
$('#s0').addEventListener('pointermove',e=>{const[x,y]=yerel(e);kap.hx=x/W;kap.hy=Math.max(.56,y/H);kap.kendi=0});$('#s0').addEventListener('pointerdown',e=>{const[x,y]=yerel(e);if(e.target.closest('button'))return;kap.hx=x/W;kap.hy=Math.max(.56,y/H);kap.kendi=0});
function kapCiz(dt,o){
  if(!kap.yazi||o<.01)return;if(kap.kendi&&!sakin){kap.hx=.52+Math.sin(saat*.42)*.24;kap.hy=.9}const e=1-Math.exp(-dt*5);kap.x+=(kap.hx-kap.x)*e;kap.y+=(kap.hy-kap.y)*e;
  const s=Math.max(W/1111,H/2405),ox=(W-1111*s)/2,ax=ox+388*s,ay=(H-2405*s)/2+1172*s,aci=Math.atan2(kap.y*H-ay,kap.x*W-ax),boy=H*.78,en=1.28,gir=sakin?1:yum(.2,1.6,saat);
  const k=kap.k.getContext('2d');k.setTransform(D,0,0,D,0,0);k.globalCompositeOperation='source-over';k.globalAlpha=1;k.clearRect(0,0,W,H);k.fillStyle='rgba(3,6,24,.84)';k.fillRect(0,0,W,H);k.globalCompositeOperation='destination-out';huzme(k,HUZ,ax,ay-14,aci,boy,en,gir);huzme(k,HUZ,ax,ay-14,aci,boy,en,gir*.7);parla(k,PAR,ax,ay-26*s,W*.42,gir);
  C.globalAlpha=o;C.drawImage(kap.k,0,0,W,H);
  const t=kap.t.getContext('2d');t.setTransform(D,0,0,D,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);for(const q of[1,1,.6])huzme(t,HALTIN,ax,ay-14,aci,boy*1.12,en*1.12,gir*q);t.globalCompositeOperation='destination-in';t.drawImage(kap.yazi,0,0,W,H);
  C.globalAlpha=.17*o;C.drawImage(kap.yazi,0,0,W,H);C.globalAlpha=o;C.drawImage(kap.t,0,0,W,H);
  C.globalCompositeOperation='lighter';huzme(C,HMAVI,ax,ay-14,aci,boy,en,.30*gir*o);tozlar(o*gir,(x,y)=>huzDeg(x,y,ax,ay-14,aci,boy,en));C.globalCompositeOperation='source-over';C.globalAlpha=1;
}
function tozlar(o,f){const t=sakin?0:saat;for(const q of TOZ){const x=((q.x+t*.006*q.z+Math.sin(t*.3+q.f)*.012)%1)*W,y=((q.y+t*.011*q.z)%1)*H,a=f(x,y);if(a>.04)parla(C,PMAVI,x,y,1.1+q.z*2,a*o*(.55+.45*Math.sin(t*1.4+q.f)))}}

/* ---------- 1: kırk pencere. Yerleri fotoğraftan ölçüldü ---------- */
const PEN=[18,70,123,173,222,270,319,364,412,460,507,552,598,642,690,738,788,838,886,934,982,1030,1078,1125,1170,1216,1264,1310,1358,1408,1460,1512,1563,1613,1666,1720,1772,1824,1876,1927].map(x=>x/1960*2*PI),PR=[470,480,450,450,450,455,460,455,470,470,470,480,490,500,500,480,480,480,485,490,500,490,515,520,505,470,460,470,470,470,470,460,450,430,425,430,420,430,440,465].map(y=>480+y/2);
const pen={g:-PI/2,h:-PI/2,yan:new Set,o:PEN.map(()=>0),k:0,bit:0};
const penYer=()=>{const s=W*1.04/1600,x0=-W*.02,y0=H*.47-2000*s*.492;return{s,cx:x0+815*s,cy:y0+985*s,r:720*s}};
surukle($('#s1'),(x,y)=>{const q=penYer(),r=Math.hypot(x-q.cx,y-q.cy);return r>q.r*.45&&r<q.r*1.28},(x,y)=>{const q=penYer();pen.h=Math.atan2(y-q.cy,x-q.cx);pen.el=1});
function penCiz(dt,o){
  const q=penYer();if(!pen.el&&!sakin)pen.h=-PI/2+saat*.22;let f=Math.atan2(Math.sin(pen.h-pen.g),Math.cos(pen.h-pen.g));const e=f*(1-Math.exp(-dt*9)),adim=Math.max(1,Math.ceil(Math.abs(e)/.1));
  for(let a=0;a<adim;a++){pen.g+=e/adim;if(pen.el&&!pen.bit)PEN.forEach((w,i)=>{if(Math.abs(Math.atan2(Math.sin(w-pen.g),Math.cos(w-pen.g)))<.085&&!pen.yan.has(i)){pen.yan.add(i);cin([523,587,659,784,880][i%5]*(i%2?1:2),1.4,.035);if(pen.yan.size===40){pen.bit=1;[523,659,784,1046].forEach((n,j)=>cin(n,3.4,.06,'sine',j*.12))}}})}
  pen.k+=((pen.bit?1:0)-pen.k)*(1-Math.exp(-dt*1.4));
  if(pen.el)yaz($('#kyaz'),pen.bit?'Kırkı da yandı. Tarihçi Prokopios bu kubbe için “taşa oturmuyor, gökten altın bir zincirle sarkıyor” demişti.':`${pen.yan.size} pencere yandı, ${40-pen.yan.size} tane kaldı.`);
  C.globalAlpha=o;const g=C.createRadialGradient(q.cx,q.cy,q.r*.1,q.cx,q.cy,q.r*1.5);const a=lerp(.58,.0,pen.k);g.addColorStop(0,`rgba(4,8,32,${a*.9})`);g.addColorStop(.62,`rgba(4,8,32,${a*.8})`);g.addColorStop(1,`rgba(4,8,32,${a})`);C.fillStyle=g;C.fillRect(0,0,W,H);C.globalCompositeOperation='lighter';
  PEN.forEach((w,i)=>{const d=Math.abs(Math.atan2(Math.sin(w-pen.g),Math.cos(w-pen.g))),yak=Math.exp(-d*d*16),h=Math.max(yak,pen.yan.has(i)?.42:0,pen.k*(.6+.25*Math.sin(saat*.8+i)));pen.o[i]+=(h-pen.o[i])*(1-Math.exp(-dt*7));const v=pen.o[i];if(v<.02)return;const x=q.cx+Math.cos(w)*PR[i]*q.s,y=q.cy+Math.sin(w)*PR[i]*q.s;parla(C,PMAVI,x,y,q.r*(.09+v*.10),Math.min(1,v*1.25)*o);huzme(C,HALTIN,x,y,w+PI,q.r*(.72+yak*1.1),.5,(yak*.62+(v-yak*.6)*.26)*o)});
  const sx=q.cx+Math.cos(pen.g)*q.r*1.15,sy=q.cy+Math.sin(pen.g)*q.r*1.15;parla(C,PALTIN,sx,sy,q.r*.42,(1-pen.k)*o);parla(C,PAR,sx,sy,q.r*.13,(1-pen.k)*o);tozlar(o*.7,(x,y)=>1-yum(.2,1,Math.hypot(x-q.cx,y-q.cy)/q.r));C.globalCompositeOperation='source-over';C.globalAlpha=1;
}

/* ---------- 2: mozaik taşlarından kubbe; sallanınca yıkılır, dikleştirince dayanır ---------- */
const mo={t:[],r:.36,h:.36,sal:0,dus:0,tur:0,tam:0};                      // r: kubbenin dikliği (yükseklik / yarı genişlik)
const moYer=()=>({cx:W/2,by:H*.53,s:W*.345,e:Math.max(6.4,W*.0178)});
const moHedef=(a,sira,q)=>{const t=PI*(1-a),e=(sira-1)*q.e*1.06,x=Math.cos(t),y=Math.sin(t),n=Math.hypot(x*mo.r,y)||1;return[q.cx+x*q.s+x*mo.r/n*e,q.by-y*q.s*mo.r-y/n*e,Math.atan2(-(x*mo.r)/n,-(y)/n)]};
const ALT=['#f7d579','#e9b94d','#ffe9a8','#d9a236','#f3c65e','#c98d2b','#fff3cc'],MAV=['#0c1a4c','#10225c','#0a1540','#142a6e','#0d1d55','#091236'],TAS=['#8e93b5','#a9adca','#767ca6','#bcbfd6','#6a6f99'],YES=['#17474f','#1d5a5c','#12393f','#256a66'];
function tas(c,x,y,e,a,r){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=r;c.fillRect(-e*.45,-e*.45,e*.9,e*.9);c.fillStyle='#ffffff2e';c.fillRect(-e*.45,-e*.45,e*.9,e*.16);c.restore()}
function moKur(){
  if(!W)return;const q=moYer(),c=$('#taban');c.width=W*D;c.height=H*D;const x=c.getContext('2d');x.scale(D,D);x.fillStyle='#050a24';x.fillRect(0,0,W,H);const e=q.e,sec=l=>l[R()*l.length|0];
  for(let j=0;j*e<H;j++)for(let i=0;i*e<W+e;i++){const X=i*e+(j%2)*e*.4+R()*.9,Yy=j*e+R()*.9,u=Math.abs(X-q.cx),v=Yy-q.by;let r=sec(MAV);const kd=v<q.s*.98?Math.hypot(u,v-q.s*.98):u,kemer=kd<q.s*.66&&v>0,yk=Math.hypot(u-q.s*1.12,v-q.s*1.02),pcr=kemer&&v>q.s*.55&&[0,.27,.5].some(z=>Math.abs(u-q.s*z)<q.s*.075)&&(v<q.s*.8||(v>q.s*.95&&v<q.s*1.25));
    if(v>0&&v<e*3&&u<q.s*1.16)r=sec(ALT);else if(v>=0&&u<q.s*1.12&&v<H&&!kemer)r=sec(TAS);else if(v>q.s*.35&&u<q.s*1.75&&u>=q.s*1.12)r=yk<q.s*.66||v>q.s*1.02?(yk>q.s*.57&&v<q.s*1.02?sec(ALT):sec(TAS)):sec(MAV);else if(pcr)r='#eaf3ff';else if(kemer)r=kd>q.s*.57?sec(ALT):R()<.05?sec(ALT):sec(YES);if(v>q.s*1.9)r=sec(YES);
    if(v<-q.s*.3&&R()<.012)r=sec(ALT);tas(x,X,Yy,e,(R()-.5)*.16,r)}
  mo.t=[];const L=Math.floor(PI*q.s*.86/(e*.98));for(let s=0;s<4;s++)for(let i=0;i<=L;i++){const a=i/L,pc=s===1&&(a<.17||a>.83)&&i%3===1,h=moHedef(a,s,q);mo.t.push({a,s,pc,x:h[0],y:h[1],d:h[2],vx:0,vy:0,vd:0,yer:1,r:pc?'#eaf3ff':s===3?sec(TAS):sec(ALT),g:R()})}
}
surukle($('#s2'),(x,y)=>{const q=moYer(),t=q.by-q.s*(mo.dus?.36:mo.r);return mo.tur>0&&Math.abs(x-q.cx)<W*.3&&Math.abs(y-t)<H*.13},(x,y)=>{const q=moYer();mo.h=kis((q.by-y)/q.s,.3,.92);if(mo.dus){mo.dus=0;mo.t.forEach(t=>t.yer=0)}if(mo.h>.6){mo.dik=1;yaz($('#cyaz'),'Tamam, bu dik oldu. Şimdi yeri salla.')}else yaz($('#cyaz'),'Biraz daha yukarı çek.')});
$('#deprem').onclick=()=>{ac();if(mo.dus||mo.sal>0)return;mo.sal=1.9;gurultu(2.4,1.4,70,.6,'lowpass');for(let i=0;i<9;i++)gurultu(.25,.4,130+R()*200,.8,'bandpass',R()*1.6);navigator.vibrate?.([60,40,90,40,140])};
function moYik(){mo.dus=1;mo.tur++;mo.dik=0;mo.t.forEach(t=>{t.vx=(t.a-.5)*W*.9*(.3+R())+(R()-.5)*60;t.vy=-R()*140;t.vd=(R()-.5)*9;t.yer=0});for(let i=0;i<26;i++)gurultu(.12+R()*.2,.35,300+R()*1400,1.4,'bandpass',R()*1.1);yaz($('#cbas'),'7 Mayıs 558');yaz($('#cyaz'),'Depremler çatlattı, kubbe çöktü. Yenisini sen yap: kubbeyi tepesinden tut, yukarı çek.')}
function moCiz(dt,o){
  if(!mo.t.length||o<.01)return;const q=moYer();mo.r+=(mo.h-mo.r)*(1-Math.exp(-dt*8));let sx=0,sy=0;if(mo.sal>0){mo.sal-=dt;const g=Math.min(1,mo.sal)*6;sx=Math.sin(saat*47)*g;sy=Math.cos(saat*39)*g*.5;if(mo.sal<1.1&&!mo.dus&&mo.r<.6)moYik();if(mo.sal<=0&&!mo.dus&&mo.r>=.6){yaz($('#cbas'),'Yenisi dayandı');yaz($('#cyaz'),'562’de açılan kubbe yaklaşık 6 metre daha yüksekti. Sonra da birkaç kez onarıldı ama biçimi hiç değişmedi.');[392,523,659].forEach((n,i)=>cin(n,2.6,.06,'sine',i*.14))}}
  $('#taban').style.transform=`translate(${sx}px,${sy}px) scale(1.02)`;C.save();C.globalAlpha=o;C.translate(sx,sy);const zem=q.by+q.s*1.9,ayak=!mo.dus;
  if(ayak){C.globalCompositeOperation='lighter';parla(C,PALTIN,q.cx,q.by-q.s*mo.r*.3,q.s*1.25,.34*o);C.globalCompositeOperation='source-over';C.globalAlpha=o}
  for(const t of mo.t){
    if(mo.dus){t.vy+=1500*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.d+=t.vd*dt;const z=zem+q.e*(t.g*9-4)-Math.max(0,1-Math.abs(t.x-q.cx)/(q.s*1.1))*q.e*7*t.g;if(t.y>z){t.y=z;t.vy*=-.22;t.vx*=.6;t.vd*=.5}if(t.x<4||t.x>W-4){t.vx*=-.5;t.x=kis(t.x,4,W-4)}}
    else{const h=moHedef(t.a,t.s,q),e=t.yer?1:1-Math.exp(-dt*(3+t.g*5));t.x+=(h[0]-t.x)*e;t.y+=(h[1]-t.y)*e;t.d+=Math.atan2(Math.sin(h[2]-t.d),Math.cos(h[2]-t.d))*e;if(!t.yer&&Math.hypot(h[0]-t.x,h[1]-t.y)<.6)t.yer=1}
    tas(C,t.x,t.y,q.e,t.d,t.r);if(!t.pc&&t.s<3){const v=Math.sin(saat*1.3+t.g*40);if(v>.985){C.globalAlpha=(v-.985)/.015*o;C.fillStyle='#fff';C.fillRect(t.x-q.e*.4,t.y-q.e*.4,q.e*.8,q.e*.8);C.globalAlpha=o}}
  }
  C.globalCompositeOperation='lighter';if(ayak)mo.t.forEach(t=>{if(t.pc)huzme(C,HMAVI,t.x,t.y,t.a<.5?.55:PI-.55,q.s*1.2,.4,.2*o)});
  if(mo.tur>0&&!mo.dik){const ty=q.by-q.s*(mo.dus?.36:mo.r)-q.e*2,n=(saat*.8)%1;parla(C,PALTIN,q.cx,ty-n*H*.05,W*.10,(1-n)*o);parla(C,PAR,q.cx,ty-n*H*.05,W*.035,(1-n)*o)}
  C.restore();
}

/* ---------- 3: yankı ---------- */
const ses={t:99,sure:11,hal:[]};
function cirp(uzun){ac();ses.t=0;ses.sure=uzun?11:.5;ses.hal=uzun?[0,.16,.36,.62,.95,1.4,2,2.8,3.8,5,6.5]:[0];alkis();if(uzun&&AC)alkis(yanki());yaz($('#eyaz'),uzun?'Dinle. Duvarlar ve kubbe sesi birbirine atıyor. İlahiler bu yüzden burada kat kat duyulurdu.':'Bu kadar. Halı, koltuk ve perde sesi yutar.')}
$('#cirp').onclick=()=>cirp(1);$('#evde').onclick=()=>cirp(0);
function sesCiz(dt,o){
  ses.t+=dt;const k=kis(1-ses.t/ses.sure);yaz($('#san b'),(ses.t>20&&ses.sure>1?11:ses.sure*k).toFixed(1).replace('.',','));if(ses.t>ses.sure+1&&ses.sure>1)ses.t=99;if(k<=0&&ses.sure>1){C.globalAlpha=o*.25;C.fillStyle='#04081c';C.fillRect(0,0,W,H);C.globalAlpha=1;return}
  const g=ses.sure>1?Math.pow(k,1.6):k,cx=W/2,cy=H*.62;C.globalAlpha=o*(.25-.25*g);C.fillStyle='#04081c';C.fillRect(0,0,W,H);C.globalCompositeOperation='lighter';parla(C,PALTIN,cx,cy,W*(.6+g*.5),g*.5*o);
  ses.hal.forEach((b,i)=>{const t=ses.t-b;if(t<0)return;const r=t*W*(ses.sure>1?.62:.8)*(1+i*.02),a=(ses.sure>1?Math.exp(-t*.55):1-yum(0,.5,t))*(1-i*.075)*o;if(a<.01||r>H*1.3)return;for(const[w,q]of[[14,.12],[5,.3],[1.6,.85]]){C.globalAlpha=a*q;C.strokeStyle='#ffe9b8';C.lineWidth=w;C.beginPath();C.ellipse(cx,cy,r,r*.94,0,0,7);C.stroke()}});C.globalAlpha=1;C.globalCompositeOperation='source-over'}

/* ---------- 4: sıvayı kazı, mozaik parmağın ışığıyla parlasın ---------- */
const moz={gl:null,x:.4,y:.35,hx:.4,hy:.35,al:new Set,bit:0,ac:0};
function mozKur(){
  const c=$('#mozcv');if(!W)return;c.width=W*D;c.height=H*D;if(moz.gl||moz.yok)return;moz.ms=bos(128,256);const mx=moz.ms.getContext('2d');mx.fillStyle='#fff';mx.fillRect(0,0,128,256);moz.mx=mx;[[50,88,13],[60,92,11],[42,95,9],[96,150,7],[28,170,6]].forEach(([a,b,r])=>{const q=mx.createRadialGradient(a,b,1,a,b,r);q.addColorStop(0,'#000');q.addColorStop(.6,'#000000d0');q.addColorStop(1,'#0000');mx.fillStyle=q;mx.fillRect(a-r,b-r,r*2,r*2)});
  const g=c.getContext('webgl',{alpha:false});if(!g){moz.yok=1;c.remove();Z[4].append(resim('ayasofya/mozaik.webp'));return}
  const P=g.createProgram();[[g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*vec2(.5,-.5)+.5;gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D r,m;uniform vec2 b,l,q;uniform float t,z;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float s(vec2 p){return n(p)*.5+n(p*2.1)*.25+n(p*4.3)*.15+n(p*9.)*.1;}
float M(vec2 p){vec2 w=vec2(s(p*vec2(9.,19.)+3.)-.5,s(p*vec2(9.,19.)+9.)-.5)*.05;float k=texture2D(m,p+w).r;return k+(n(p*vec2(60.,125.))-.5)*.3*smoothstep(1.,.75,k);}
void main(){vec2 u=(v-.5)*q*.93+vec2(.5,.468);vec3 c=texture2D(r,u).rgb;float en=b.x/b.y;
vec2 e=u*vec2(98.,169.)*1.02,i=floor(e);vec2 nn=vec2(h(i),h(i+7.3))-.5;vec2 L=(l-v)*vec2(1.,1./en);float d=length(L);
float alt=smoothstep(.10,.34,c.r-c.b)*smoothstep(.28,.5,c.r);float dir=dot(normalize(L+.0001),normalize(nn+.0001));
float sp=pow(max(0.,1.-abs(length(nn)*1.6-d*1.25)),7.)*smoothstep(.35,1.,dir);sp+=.55*pow(h(i+floor(t*1.6+h(i)*9.)),34.);
vec3 moz=c*(.34+1.05*exp(-d*d*4.2)+z*.34)+alt*sp*vec3(1.5,1.18,.62)*(.35+1.4*exp(-d*d*2.6));
float k=M(v),k2=M(v+vec2(.006,.0035)),yu=smoothstep(.46,.52,k);float dok=s(v*vec2(6.,13.))*.62+n(v*vec2(120.,260.))*.16+s(v*vec2(30.,65.))*.16;float ca=abs(s(v*vec2(2.6,5.6)+31.)-.5);
vec3 si=mix(vec3(.50,.53,.62),vec3(.80,.82,.88),dok)*(.42+.72*exp(-d*d*3.));si*=1.-.45*smoothstep(.007,.0,ca)*smoothstep(.45,.62,n(v*vec2(5.,9.)+4.));
si+=clamp((k-k2)*1.6,-.25,.3)*step(k,.98);float gol=smoothstep(.52,.40,k)*smoothstep(.30,.46,k);moz*=1.-.55*gol;
gl_FragColor=vec4(mix(moz,si,yu*(1.-z)),1.);}`]].forEach(([t,s])=>{const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(h));g.attachShader(P,h)});
  g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);moz.u=Object.fromEntries(['r','m','b','l','q','t','z'].map(n=>[n,g.getUniformLocation(P,n)]));
  const dk=(b,s)=>{g.activeTexture(g.TEXTURE0+b);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[q,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,q,v);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,s)};
  const m=resim('ayasofya/mozaik.webp',()=>{dk(0,m);dk(1,moz.ms);g.uniform1i(moz.u.r,0);g.uniform1i(moz.u.m,1);moz.hazir=1});moz.gl=g;
}
function mozSur(x,y){
  moz.hx=x/W;moz.hy=y/H;if(moz.bit||!moz.mx)return;const c=moz.mx,o=moz.es||[x,y],n=Math.ceil(Math.hypot(x-o[0],y-o[1])/(W*.03))+1;c.fillStyle='#000';for(let i=1;i<=n;i++){const a=lerp(o[0],x,i/n)/W*128,b=lerp(o[1],y,i/n)/H*256,r=13;const g=c.createRadialGradient(a,b*1,2,a,b,r);g.addColorStop(0,'#000');g.addColorStop(.55,'#000000c0');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(a-r,b-r,r*2,r*2);moz.al.add((a/128*7|0)+(b/256*13|0)*7)}
  moz.es=[x,y];moz.kir=1;if(AC&&saat-(moz.ses||0)>.07){moz.ses=saat;gurultu(.09,.16,2100+R()*1600,1.6)}
}
{const b=$('#kazi'),temiz=()=>{if(moz.bit)return;moz.bit=1;b.classList.add('bitti');yaz($('#mbas'),'Yedi yüz yıllık');yaz($('#myaz'),'Bu yüz minik cam ve taş parçalarından yapıldı. 1930’larda bir ekip sıvayı elle, yavaş yavaş temizledi. Parmağını gezdir, altınlar parlasın.');[392,494,587,784].forEach((n,i)=>cin(n,2.8,.05,'sine',i*.13))};$('#gecsiva').onclick=temiz;let bas=0;b.addEventListener('pointerdown',e=>{bas=1;moz.es=null;mozSur(...yerel(e));try{b.setPointerCapture(e.pointerId)}catch(_){}});b.addEventListener('pointermove',e=>{if(bas)for(const o of e.getCoalescedEvents?.()||[e])mozSur(...yerel(o));else if(moz.bit){const[x,y]=yerel(e);moz.hx=x/W;moz.hy=y/H}});for(const o of['pointerup','pointercancel'])b.addEventListener(o,()=>{bas=0;moz.es=null;if(moz.al.size>26)temiz()})}
function mozCiz(dt){
  const g=moz.gl;if(!g||!moz.hazir)return;if(!sakin&&!moz.es){moz.hx+=Math.sin(saat*.7)*dt*.10;moz.hy+=Math.cos(saat*.55)*dt*.07;moz.hx=kis(moz.hx,.1,.9);moz.hy=kis(moz.hy,.15,.75)}const e=1-Math.exp(-dt*7);moz.x+=(moz.hx-moz.x)*e;moz.y+=(moz.hy-moz.y)*e;moz.ac+=(moz.bit-moz.ac)*(1-Math.exp(-dt*1.5));
  if(moz.kir){g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,moz.ms);moz.kir=0}
  const u=moz.u,a=W/H,b=980/1691;g.viewport(0,0,g.canvas.width,g.canvas.height);g.uniform2f(u.b,g.canvas.width,g.canvas.height);g.uniform2f(u.l,moz.x,moz.y);g.uniform2f(u.q,a<b?a/b:1,a<b?1:b/a);g.uniform1f(u.t,sakin?1:saat);g.uniform1f(u.z,moz.ac);g.drawArrays(g.TRIANGLES,0,3);
}

/* ---------- 5: meleğin yüzündeki örtü ---------- */
const mel={v:0,sal:0,dus:0,y:0,vy:0,d:0,isik:0};
function melKur(){const o=$('#ortu img');if(!o.src)o.src=o.dataset.s5;const s=Math.max(W/1000,H/1602)*1.06,m=$('#mel');m.style.width=1000*s+'px';const x=kis(W/2-513*s,W-1000*s,0),y=kis(H*.45-876*s,H-1602*s,0);m.style.transform=`translate(${x}px,${y}px)`;mel.cx=x+510*s;mel.cy=y+872*s;const g=214*s,b=$('#ortu');b.style.width=g+'px';b.style.left=mel.cx-g/2+'px';b.style.top=mel.cy-g*.631+'px'}
$('#ortu').onclick=()=>{ac();if(mel.dus)return;mel.v++;mel.sal=1;[880,1320,2090,2890].forEach((f,i)=>cin(f*(.97+R()*.06),.7-i*.12,.09/(i+1),'triangle'));gurultu(.04,.7,2600,1);navigator.vibrate?.(15);if(mel.v<3)yaz($('#ayaz'),mel.v===1?'Gevşedi. Bir daha.':'Az kaldı.');else{mel.dus=1;mel.vy=-160;[.55,.8,.95,1.04].forEach((t,i)=>{cin(700+R()*500,.5,.08/(i+1),'triangle',t);gurultu(.05,.4/(i+1),1800,1,'bandpass',t)});yaz($('#abas'),'160 yıl sonra');yaz($('#ayaz'),'2009’da metal örtüyü ve altındaki sıvayı söktüler, bu yüz çıktı. 1840’lardan beri onu kimse görmemişti.');$('#ortu').style.pointerEvents='none';$('#ortu').tabIndex=-1}};
function melCiz(dt,o){
  mel.sal*=Math.exp(-dt*2.6);const b=$('#ortu');if(mel.dus&&mel.y<H*1.2){mel.vy+=1500*dt;mel.y+=mel.vy*dt;mel.d+=dt*150}b.style.transform=`translateY(${mel.y}px) rotate(${mel.d+Math.sin(saat*21)*mel.sal*13+(mel.v>1?-9:0)}deg)`;b.style.visibility=mel.y>H?'hidden':'visible';mel.isik+=(mel.dus-mel.isik)*(1-Math.exp(-dt*1.6));
  if(!mel.cx)return;const g=C.createRadialGradient(mel.cx,mel.cy,W*.16,mel.cx,mel.cy,H*.6);g.addColorStop(0,'#04081c00');g.addColorStop(1,'#04081c');C.globalAlpha=o*lerp(.8,.42,mel.isik);C.fillStyle=g;C.fillRect(0,0,W,H);C.globalCompositeOperation='lighter';huzme(C,HALTIN,W*1.02,-H*.06,Math.atan2(mel.cy+H*.06,mel.cx-W*1.02),H*.95,.9,.42*mel.isik*o);tozlar(o*mel.isik,(x,y)=>huzDeg(x,y,W*1.02,-H*.06,Math.atan2(mel.cy+H*.06,mel.cx-W*1.02),H*.95,.9));C.globalCompositeOperation='source-over';C.globalAlpha=1}

/* ---------- 6: dört dönem, ışık süpürerek değiştirir ---------- */
const CAG=[['537','916 yıl kilise oldu. Yaklaşık bin yıl boyunca dünyanın en büyük katedraliydi. Bu mozaik 9. yüzyıldan.'],['1453','Fetihten sonra 481 yıl cami oldu. Bu resim 1852’den.'],['1934','85 yıl müze kaldı. Halılar kalktı, altından bu mermer zemin çıktı.'],['2020','Yeniden cami. Namaz vakitleri dışında gezilebiliyor.']];
const cag={k:0,m:[],t:1,on:0};
function cagKur(){if(cag.m.length)return;CAG.forEach((c,i)=>{const m=resim(`ayasofya/y${c[0]}.webp`);m.style.visibility=i?'hidden':'inherit';Z[6].append(m);cag.m.push(m);const b=document.createElement('button');b.textContent=c[0];b.onclick=()=>cagSec(i);$('#yillar').append(b)});cagSec(0,1)}
function cagSec(i,ilk){if(i===cag.k&&!ilk)return;cag.on=cag.k;cag.yon=i>cag.k?1:-1;cag.k=i;cag.t=ilk||sakin?1:0;cag.m.forEach((m,n)=>{m.style.zIndex=n===i?2:n===cag.on?1:0;m.style.visibility=n===i||n===cag.on?'inherit':'hidden';m.style.maskImage=m.style.webkitMaskImage='none'});yaz($('#yil'),CAG[i][0]);yaz($('#yyaz'),CAG[i][1]);$$('#yillar button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));if(!ilk)[330,440,554].forEach((n,j)=>cin(n*(1+i*.12),1.6,.035,'sine',j*.09))}
{let x0=0;surukle($('#s6'),()=>true,(x,y,b)=>{if(b)x0=x;else if(Math.abs(x-x0)>W*.16){cagSec(kis(cag.k+(x<x0?1:-1),0,3));x0=x}},null,1);}
function cagCiz(dt,o){
  if(cag.t>=1)return;cag.t=Math.min(1,cag.t+dt/1.15);const e=yum(0,1,cag.t),m=cag.m[cag.k],y=cag.yon,a=y>0?100-e*150:e*150-50+0,s=y>0?`linear-gradient(100deg,#0000 ${a}%,#000 ${a+50}%)`:`linear-gradient(100deg,#000 ${a}%,#0000 ${a+50}%)`;m.style.maskImage=m.style.webkitMaskImage=cag.t>=1?'none':s;
  C.globalCompositeOperation='lighter';const x=(y>0?1.15-e*1.4:e*1.4-.2)*W;huzme(C,HALTIN,x+W*.1,-H*.12,PI/2+.12,H*1.35,.62,Math.sin(PI*cag.t)*.95*o);C.globalCompositeOperation='source-over'}

/* ---------- 7: Viking yazısı ---------- */
const run={x:.15,h:.15,y:.47,hy:.47};
surukle($('#s7'),(x,y)=>y<H*.74,(x,y,b)=>{if(b)run.bx=x,run.b0=y;run.el=1;run.h=kis(x/W);run.hy=kis(y/H,.18,.66)},null,1);
function runCiz(dt,o){
  if(!run.el&&!sakin)run.h=.5-.46*Math.cos(saat*.32);const e=1-Math.exp(-dt*4);run.x+=(run.h-run.x)*e;run.y+=(run.hy-run.y)*e;const b=H*.60,g=b*2700/958;$('#runi').style.transform=`translateX(${-(g-W)*run.x}px)`;const x=W*lerp(.2,.8,run.x),y=run.y*H,c=run.c??=bos(1,1);if(c.width!==Math.round(W*D/2)){c.width=Math.round(W*D/2);c.height=Math.round(H*D/2)}
  const k=c.getContext('2d');k.setTransform(D/2,0,0,D/2,0,0);k.globalCompositeOperation='source-over';k.globalAlpha=1;k.clearRect(0,0,W,H);k.fillStyle='rgba(4,8,30,.80)';k.fillRect(0,0,W,H);k.globalCompositeOperation='destination-out';k.save();k.translate(x,y);k.scale(1.35,1);parla(k,PAR,0,0,W*.74,1);parla(k,PAR,0,0,W*.8,1);parla(k,PAR,0,0,W*.6,.8);k.restore();C.globalAlpha=o;C.drawImage(c,0,0,W,H);
  C.globalCompositeOperation='lighter';parla(C,PALTIN,x,y,W*.5,.16*o);C.globalCompositeOperation='source-over';C.globalAlpha=1}

/* ---------- 8: kedi ---------- */
const ked={g:0,m:0};let mir=null;
function mirSes(v){if(!AC)return;if(!mir){const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let y=0;for(let i=0;i<n;i++){const t=i/AC.sampleRate,f=(t*25)%1,z=Math.pow(1-f,3.2)*(Math.floor(t)%2?1:.72);y+=((R()*2-1)-y)*.13;d[i]=y*z*2.6}const s=AC.createBufferSource();mir=AC.createGain();s.buffer=b;s.loop=true;mir.gain.value=0;s.connect(mir).connect(AC.destination);s.start()}mir.gain.setTargetAtTime(v,AC.currentTime,.18)}
{const s=$('#sev'),v=e=>{if(e.pointerType==='mouse'&&!e.buttons&&e.type==='pointermove')return;const[x,y]=yerel(e);ked.x=x;ked.y=y;ked.g=1;if(++ked.m===14)yaz($('#gyaz'),'Mırlıyor. Gli’nin Instagram hesabı bile vardı. 2009’da ABD başkanı Obama da onu burada sevmişti.')};s.addEventListener('pointerdown',v);s.addEventListener('pointermove',v)}
function kedCiz(dt,o){ked.g*=Math.exp(-dt*.75);mirSes(Math.round(p)===8?kis(ked.g*1.5)*.85:0);const g=ked.g;C.globalCompositeOperation='lighter';huzme(C,HALTIN,W*.62,H*.10,PI*.60,H*.85,.8,(.13+.22*g)*o);tozlar(o*(.4+.6*g),(x,y)=>huzDeg(x,y,W*.62,H*.10,PI*.60,H*.85,.8));if(g>.05&&ked.x)parla(C,PALTIN,ked.x,ked.y,W*.24,g*.3*o);C.globalCompositeOperation='source-over';C.globalAlpha=1}

/* ---------- 9: kubbeler aynı ölçekte ---------- */
const KUB=[['aya','Ayasofya',31,'İstanbul, 537','Yana kaydır, öteki kubbeleri aynı ölçekte yanına getir.'],['panteon','Pantheon',43.3,'Roma, yaklaşık 125','Hepsinden eski, hepsinden geniş: 43 metre. Ortası delik, yağmur içeri yağar.'],['pietro','San Pietro',41.5,'Vatikan, 1590','41 buçuk metre. Çizen Michelangelo’ydu, bittiğini göremedi.'],['selimiye','Selimiye',31.2,'Edirne, 1575','Mimar Sinan’ın gözü Ayasofya’daydı. Bin yıl sonra onunla aynı genişliğe ulaştı.'],['suley','Süleymaniye',26.5,'İstanbul, 1557','26 buçuk metre. Sinan burada Ayasofya’nın planını alıp kendince düzeltti.']];
const kub={x:0,h:0,k:-1,m:[]};
function kubKur(){if(!kub.m.length)KUB.forEach(k=>{const m=resim(`ayasofya/k-${k[0]}.webp`);Z[9].append(m);kub.m.push(m)});const o=Math.min(W*.94,H*.5)/43.3;kub.o=o;KUB.forEach((k,i)=>{const g=k[2]*o;kub.m[i].style.width=kub.m[i].style.height=g+'px';kub.m[i].style.margin=`${-g/2}px`});const c=$('#cember'),g=31*o;c.style.width=c.style.height=g+'px';c.style.margin=`${-g/2}px`}
{let x0=0,h0=0;surukle($('#s9'),()=>true,(x,y,b)=>{if(b){x0=x;h0=kub.h}kub.h=kis(h0-(x-x0)/W*1.15,-.2,4.2)},()=>{const f=kub.h-h0;kub.h=kis(Math.abs(f)>.12?Math.round(h0)+Math.sign(f)*Math.max(1,Math.round(Math.abs(f))):Math.round(h0),0,4)},1)}
function kubCiz(dt){
  if(!kub.m.length)return;kub.x+=(kub.h-kub.x)*(sakin?1:1-Math.exp(-dt*8));kub.m.forEach((m,i)=>{const f=i-kub.x,a=Math.abs(f);m.style.visibility=a<1.6?'inherit':'hidden';m.style.transform=`translateX(${f*W*.55}px) scale(${1-.6*Math.min(1,a)}) rotate(${f*70}deg)`;m.style.opacity=1-.45*Math.min(1,a);m.style.zIndex=a<.5?2:1});
  const k=kis(Math.round(kub.x),0,4);if(k!==kub.k){if(kub.k>=0)cin(9000/KUB[k][2],1.8,.08);kub.k=k;yaz($('#dad'),KUB[k][1]);const d=$('#dyaz');d.innerHTML='<b></b><span></span>';d.firstChild.textContent=KUB[k][3];d.lastChild.textContent=KUB[k][4];$('#cember').classList.toggle('ilk',k===0)}}

/* ---------- 10: kandiller ---------- */
[['Sütunlar nereden geldi?','Efes’ten, Baalbek’ten söküldüğü anlatılır ama kanıtı yok. Mor taş kesin: porfir, yalnız Mısır’da çıkıyordu.'],['Kaç yılda bitti?','Beş yıl on ayda. 23 Şubat 532’de başladı, 27 Aralık 537’de açıldı.'],['Yuvarlak yazılar ne kadar büyük?','Çapları 7 buçuk metre, iki katlı ev kadar. 1840’larda asıldılar.'],['Kubbe tam yuvarlak mı?','Değil. Depremler ve onarımlar yüzünden bir yönde 30,9, öbür yönde 31,2 metre.'],['Minareler hep var mıydı?','Hayır, dördü de camiye çevrildikten sonra farklı zamanlarda eklendi. O yüzden birbirine benzemezler.']].forEach(([s,c])=>{const b=document.createElement('button'),q=document.createElement('p');b.innerHTML='<i></i><span></span>';b.lastChild.textContent=s;q.innerHTML='<span></span>';q.firstChild.textContent=c;b.setAttribute('aria-expanded','false');b.onclick=()=>{const a=q.classList.contains('ac');$$('#kandiller p').forEach(e=>e.classList.remove('ac'));$$('#kandiller button').forEach(e=>e.setAttribute('aria-expanded','false'));if(!a){q.classList.add('ac');b.setAttribute('aria-expanded','true');if(!b.classList.contains('yandi')){b.classList.add('yandi');gurultu(.35,.3,900,.7)}const n=$$('#kandiller .yandi').length;$('#z10 img').style.filter=`brightness(${.62+n*.11})`}};$('#kandiller').append(b,q)});

/* ---------- 11: son ---------- */
$('#yas').textContent=(new Date().getFullYear()-537).toLocaleString('tr-TR');
const MARTI=Array.from({length:7},(_,i)=>({f:i*1.7,h:.12+R()*.2,v:.02+R()*.018,b:.7+R()*.7}));
function sonCiz(o){C.globalCompositeOperation='lighter';huzme(C,HALTIN,-W*.1,H*.02,.62,H*1.1,.9,.26*o);C.globalCompositeOperation='source-over';C.strokeStyle='#2b2450';C.lineCap='round';if(!sakin)for(const m of MARTI){const x=((saat*m.v+m.f*.17)%1.2-.1)*W,y=(m.h+Math.sin(saat*.4+m.f)*.02)*H+H*.06,k=Math.sin(saat*5+m.f)*3.4*m.b,b=8*m.b;C.globalAlpha=o*.8;C.lineWidth=1.7*m.b;C.beginPath();C.moveTo(x-b,y-k);C.quadraticCurveTo(x-b*.4,y-3*m.b-k*.3,x,y);C.quadraticCurveTo(x+b*.4,y-3*m.b-k*.3,x+b,y-k);C.stroke()}C.globalAlpha=1}

/* ---------- künye, kapat, gezinme ---------- */
const FOT=[["Kapak", "Haroon Ameer", "Unsplash"], ["Kırk pencere", "Enis Can Ceyhan", "Unsplash"], ["Yankı", "Faiz Malkani", "Unsplash"], ["Mozaik", "Dianelos Georgoudis", "CC BY-SA 3.0"], ["Kanatlı figür", "Osama Shukir Muhammed Amin FRCP(Glasg)", "CC BY-SA 4.0"], ["Metal örtü", "Osama Shukir Muhammed Amin FRCP(Glasg)", "CC BY-SA 4.0"], ["537", "engin akyurt", "Unsplash"], ["1852 resmi", "Louis Haghe, Gaspard Fossati", "telifsiz"], ["Müze yılları", "Jorge Láscar from Australia", "CC BY 2.0"], ["2020", "Haroon Ameer", "Unsplash"], ["Viking yazısı", "Hermann Junghans", "CC BY-SA 3.0 de"], ["Kedi", "Safa Hovinen", "CC BY 2.0"], ["Pantheon", "MatthiasKabel", "CC BY-SA 3.0"], ["San Pietro", "MatthiasKabel", "CC BY-SA 3.0"], ["Selimiye", "Prætor", "CC BY-SA 4.0"], ["Süleymaniye", "İhsan Deniz Kılıçoğlu", "CC BY-SA 3.0"], ["Kandiller", "Gamze", "Unsplash"], ["Gün batımı", "Dmitry Limonov", "Unsplash"]];
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h3>Fotoğraflar</h3><p>Hepsi gerçek fotoğraf ya da dönemin resmi; kenarından kırpıldı, renkleri biraz soğutuldu. Işık huzmeleri, sıva ve taşlardan yapılan kubbe kodla çizildi. CC lisanslılar Wikimedia Commons’tan.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=`${f[0]}: ${f[1]} (${f[2]})`;$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}mirSes(0);if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
$$('[data-git]').forEach(b=>b.onclick=()=>git(+b.dataset.git));
function git(i){Y.scrollTo({top:i*H,behavior:sakin||Math.abs(i-p)>3?'auto':'smooth'})}
addEventListener('keydown',e=>{const n=Math.round(p),t=e.key,y=t=='ArrowRight'?1:t=='ArrowLeft'?-1:0;if(t=='Escape')$('#kapat').click();else if(t=='ArrowDown'||t=='PageDown'){e.preventDefault();git(Math.min(SON_S,n+1))}else if(t=='ArrowUp'||t=='PageUp'){e.preventDefault();git(Math.max(0,n-1))}else if(y){if(n===1){pen.el=1;pen.h=pen.g+y*.32}if(n===2&&mo.tur){mo.dus=0;mo.t.forEach(t=>t.yer=0);mo.h=kis(mo.h+y*.1,.3,.92);if(mo.h>.6)mo.dik=1}if(n===6)cagSec(kis(cag.k+y,0,3));if(n===7){run.el=1;run.h=kis(run.h+y*.12)}if(n===9)kub.h=kis(Math.round(kub.h)+y,0,4)}});

/* ---------- döngü ---------- */
function yukle(n){const z=Z[n];if(!z||z.hz)return;z.hz=1;$$('img[data-s]',z).forEach(m=>m.src=m.dataset.s);({2:moKur,4:mozKur,5:melKur,6:cagKur,9:kubKur})[n]?.()}
let eski=-1;
function kare(z){
  const dt=Math.min(.05,(z-son)/1000||.016);son=z;saat+=dt;p=Y.scrollTop/H;const i=Math.floor(p+.0001);if(i!==eski){eski=i;[i,i+1,i-1,i+2].forEach(yukle);if(i!==8)mirSes(0)}
  C.setTransform(D,0,0,D,0,0);C.clearRect(0,0,W,H);const gc=n=>{const a=Math.abs(p-n);return 1-yum(.3,.62,a)};
  // iki sahne arasında kısa karanlık: ışık sönüp yeniden yanar
  for(let n=0;n<=SON_S;n++){const g=gc(n),s=Z[n];s.style.visibility=g>.003?'visible':'hidden';if(g>.003)s.style.opacity=g}
  [[0,()=>kapCiz(dt,gc(0))],[1,()=>penCiz(dt,gc(1))],[2,()=>moCiz(dt,gc(2))],[3,()=>sesCiz(dt,gc(3))],[4,()=>mozCiz(dt)],[5,()=>melCiz(dt,gc(5))],[6,()=>cagCiz(dt,gc(6))],[7,()=>runCiz(dt,gc(7))],[8,()=>kedCiz(dt,gc(8))],[9,()=>kubCiz(dt)],[11,()=>sonCiz(gc(11))]].forEach(([n,f])=>{if(Math.abs(p-n)<.62)f()});
  requestAnimationFrame(kare);
}
function olc(){W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,2);CV.width=W*D;CV.height=H*D;kapKur();if(Z[2].hz)moKur();if(Z[4].hz)mozKur();if(Z[5].hz)melKur();if(Z[9].hz)kubKur()}
addEventListener('resize',()=>{const o=Math.round(p);olc();Y.scrollTop=o*H});
olc();[0,1,2].forEach(yukle);const bas=+(location.hash.match(/s(\d+)/)||[])[1];if(bas)Y.scrollTop=bas*H;requestAnimationFrame(kare);
window.KB={git,get p(){return p},kap,pen,mo,moYik,ses,cirp,moz,mozSur,mel,cag,cagSec,run,ked,kub};
})();
