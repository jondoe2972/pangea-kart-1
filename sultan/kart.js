'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Fatih Yürür, Unsplash"], ["Altı minare", "Paul Bill, Unsplash"], ["Kubbe içi", "Rosa Ferreira, Unsplash"], ["Mahya teli ve gece", "Lewis J Goetz, Unsplash"], ["Dışarıdan kubbe", "Paul Bill, Unsplash"], ["Merak edilenler", "Max van den Oetelaar, Unsplash"], ["Son sayfa", "Ivelina Valchanova, Unsplash"]],OY=4,NOT='Gece sahnesi gerçek bir gündüz fotoğrafından karartıldı. Yıldızları ve kandilleri bilgisayar çiziyor.';
const G='linear-gradient(#0000 46%,#0b1030f0 78%)',S=[
['kapak','<h1 aria-label="Sultanahmet"><span>Sultan</span><span>ahmet</span></h1><p>İstanbul’un altı minareli camisi. Dünya onu Mavi Cami diye tanır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 48%,#0b1030f2 80%)'],
['alti','<h2>Sekiz yılda bitti</h2><p>Sultan I. Ahmed yaptırdı. İnşaat 1609’da başladı, 1617’de tamamlandı. Mimarı Sedefkâr Mehmed Ağa.</p>','a',G],
['mavi','<h2>Neden mavi?</h2><p>Dışı gri, içi mavi. Rengini duvarlarındaki 20 binden fazla İznik çinisinden ve kubbedeki boyamalardan alır.</p>','a',G],
['mahya','<h2>Gökyüzüne yazı</h2><p>Ramazan gecelerinde iki minare arasına ışıklı yazı asılır. Adı mahya. Bu fotoğrafta bile iki minare arasındaki tel görünüyor.</p>','a',G],
['','','a',''],
['kubbe','<h2>43 metre yukarıda</h2><p>Ana kubbe yerden 43 metre yükselir, genişliği 23,5 metredir. Yükünü çevresindeki yarım kubbelere dağıtır.</p>','a','linear-gradient(#0000 40%,#0b1030f2 74%)'],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Altı minare olay oldu mu?</dt><dd>Mekke’deki camiyle yarışıyor diye tepki çektiği çok anlatılır. Tarihçiler bu hikâyeyi doğru saymaz.</dd></div><div><dt>Mahya eskiden nasıl yanardı?</dt><dd>Ustalar zeytinyağı dolu kandilleri iplere tek tek dizerdi. Bugün ampul kullanılıyor.</dd></div><div><dt>Hâlâ cami mi?</dt><dd>Evet. Uzun bir onarımdan sonra 2023’te yeniden açıldı.</dd></div></dl>','u','linear-gradient(#0b1030f5,#0b1030d8 58%,#0b103030)'],
['son','<h2>Işığı sende kalsın</h2><p>Dört yüz yıldır ayakta. Her Ramazan yeni bir cümle söylüyor.</p><div class="ikili"><button data-git="4">Bir mahya daha</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#0b1030f4 72%)']];
/* geçiş: soğan kemerli çiniler ortadan dışa doğru büyüyüp birleşir */
const cini=(W,H)=>{const n=4,w=W/n,h=w*1.28,o=[];for(let r=-1;r*h*.5<H+h;r++)for(let i=-1;i<=n;i++)o.push([(i+.5+(r&1?.5:0))*w,r*h*.5]);return[o,w,h]};
const bic=(x,y,a,b)=>`M${x} ${y-b}C${x+a*.10} ${y-b*.62} ${x+a} ${y-b*.52} ${x+a} ${y}C${x+a} ${y+b*.52} ${x+a*.10} ${y+b*.62} ${x} ${y+b}C${x-a*.10} ${y+b*.62} ${x-a} ${y+b*.52} ${x-a} ${y}C${x-a} ${y-b*.52} ${x-a*.10} ${y-b*.62} ${x} ${y-b}Z`;
function yolu(e,W,H){const[o,w,h]=cini(W,H),R=Math.hypot(W,H)/2;let s='';for(const[x,y]of o){const d=Math.hypot(x-W/2,y-H*.5)/R,k=Math.max(0,Math.min(1,(e*1.7-d*.8)/.8)),q=k*k*(3-2*k);if(q>.01)s+=bic(+x.toFixed(1),+y.toFixed(1),+(w*.5*q*1.02).toFixed(1),+(h*.5*q*1.02).toFixed(1))+(q>.86?`M${x-w*.5} ${y-h*.5}h${w}v${h}h${-w}Z`:'')}return s||'M0 0Z'}
function kes(z,yeni,e,n,W,H){if(yeni){z.style.zIndex=40;z.style.clipPath=`path("${yolu(e,W,H)}")`;z.style.setProperty('--k',0)}else z.style.setProperty('--k',e*.4)}
function ust(c,e,n,W,H){const[o,w,h]=cini(W,H),R=Math.hypot(W,H)/2;c.lineWidth=2;for(const[x,y]of o){const d=Math.hypot(x-W/2,y-H*.5)/R,k=Math.max(0,Math.min(1,(e*1.7-d*.8)/.8)),q=k*k*(3-2*k);if(q<.02||q>.995)continue;const a=1-Math.max(0,(q-.75)/.25);c.globalAlpha=a;c.strokeStyle='#ffd08a';c.stroke(new Path2D(bic(x,y,w*.5*q,h*.5*q)));c.strokeStyle='#8fb0ff';c.stroke(new Path2D(bic(x,y,w*.40*q,h*.40*q)))}c.globalAlpha=1}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.webp`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- mahya: yazı, iki minare arasında kandil kandil yanar ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,g:0,l:[],yanik:0},FP='"Jersey 10"';let W=0,H=0,gd=1;
const gc=new Image;gc.src=KLS+'/gece.webp';const TS=.1329,TG=.8671,TY=.334;
const YIL=Array.from({length:150},(_,i)=>[rast(i),rast(i+300),rast(i+600)]);
/* ışık lekesi */
const isk=document.createElement('canvas');isk.width=isk.height=64;{const c=isk.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,244,205,1)');g.addColorStop(.10,'rgba(255,220,140,.95)');g.addColorStop(.24,'rgba(255,176,72,.34)');g.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd}
/* yazıyı kandil noktalarına çevir */
function noktalar(s){const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),B=8;c.width=1600;c.height=22*B;x.font=`${B/.0535714}px ${FP}`;const w=Math.ceil(x.measureText(s).width);x.fillStyle='#fff';x.textBaseline='alphabetic';x.fillText(s,B,16*B);const d=x.getImageData(0,0,c.width,c.height).data,o=[];for(let j=0;j<22;j++)for(let i=0;i<(w+2*B)/B;i++){if(d[((j*B+4)*c.width+i*B+4)*4+3]>120)o.push([i,j])}if(!o.length)return null;const a=Math.min(...o.map(q=>q[0])),b=Math.max(...o.map(q=>q[0]));return{n:o.map(q=>[q[0]-a,q[1]-5]),w:b-a+1}}
function bol(s){s=s.trim().replace(/\s+/g,' ');const k=s.split(' ');if(s.length<=9||k.length<2)return[s];let iyi=null;for(let i=1;i<k.length;i++){const a=k.slice(0,i).join(' '),b=k.slice(i).join(' '),m=Math.max(a.length,b.length);if(!iyi||m<iyi[0])iyi=[m,a,b]}return[iyi[1],iyi[2]]}
function kur(s){const L=bol(s).map(noktalar).filter(Boolean);if(!L.length)return false;const en=Math.max(...L.map(q=>q.w)),say=L.length*16,p=Math.min(.88/en,.0185,.335/say),o=[];L.forEach((q,j)=>q.n.forEach(([x,y])=>o.push({u:.5+(x-q.w/2+.5)*p,v:(y+5+j*16-say)*p,f:rast(o.length)*6,b:0,x})));const son=Math.max(...o.map(q=>q.u+q.v*.35)),ilk=Math.min(...o.map(q=>q.u+q.v*.35));o.forEach(q=>q.z=(q.u+q.v*.35-ilk)/(son-ilk));U.l=o;U.p=p;U.sat=L.length;return true}
/* sahne ölçüsü: w genişlik, ty telin yüksekliği */
function sahne(c,w,h,ty){const g=c.createLinearGradient(0,0,0,h*.72);g.addColorStop(0,'#050720');g.addColorStop(.55,'#101a4e');g.addColorStop(1,'#33306e');c.fillStyle=g;c.fillRect(0,0,w,h);for(const[a,b,k]of YIL){c.fillStyle=`rgba(220,228,255,${(.25+.6*k)*(.75+.25*Math.sin(U.t*(1+k*2)+k*40))*(1-b)})`;const r=(.5+k*k*1.1)*w/390;c.fillRect(a*w,b*h*.55,r,r)}
  const iw=w,ih=gc.naturalWidth?iw*gc.naturalHeight/gc.naturalWidth:0,iy=ty-ih*TY;c.fillStyle='#0b1030';c.fillRect(0,iy+ih-1,w,h);if(ih)c.drawImage(gc,0,iy,iw,ih);
  const q=c.createLinearGradient(0,iy+ih*.62,0,iy+ih);q.addColorStop(0,'#0b103000');q.addColorStop(1,'#0b1030');c.fillStyle=q;c.fillRect(0,iy+ih*.62,w,h);
  const xs=w*TS,xg=w*TG,ac=xg-xs,sar=u=>ac*.052*(1-(2*u-1)**2),r=t=>Math.sin(U.t*.9+t*3)*ac*.004,uy=0,us=U.l.length?-U.sat*16*U.p*ac-ac*.01:-ac*.2;
  /* teller */
  c.strokeStyle='#b9c2ea55';c.lineWidth=w/390*.8;c.beginPath();for(const k of[0,us]){for(let i=0;i<=30;i++)c[i?'lineTo':'moveTo'](xs+ac*i/30,ty+k+sar(i/30)+r(i/30))}c.stroke();
  if(U.l.length){c.strokeStyle='#b9c2ea1c';c.lineWidth=w/390*.5;c.beginPath();for(const u of new Set(U.l.map(l=>l.u))){const x=xs+ac*u,y=ty+sar(u)+r(u);c.moveTo(x,y);c.lineTo(x,y+us)}c.stroke()}
  c.globalCompositeOperation='lighter';let par=0;const b0=Math.max(ac*U.p*2.5,4*w/390);
  for(const l of U.l){if(!l.b){continue}const y0=ty+sar(l.u)+r(l.u),x=xs+ac*l.u,y=y0+l.v*ac,t=.86+.14*Math.sin(U.t*7+l.f*9)*Math.sin(U.t*3.1+l.f),b=b0*(1+Math.max(0,1-l.b)*1.6);par+=t;c.globalAlpha=Math.min(1,l.b*3)*t;c.drawImage(isk,x-b/2,y-b/2,b,b)}
  c.globalAlpha=1;const pn=U.l.length?Math.min(1,par/U.l.length):0;if(pn>.01){const g=c.createRadialGradient(w/2,ty-ac*.12,0,w/2,ty-ac*.12,ac*.8);g.addColorStop(0,`rgba(255,160,60,${.17*pn})`);g.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}
  /* şerefe kandilleri */
  for(const[mx,g]of[[TS,.0165],[TG,.0165]])for(const sy of[.334,.424,.515])for(let i=-3;i<=3;i++){const x=w*(mx+g*i/3*1.15),y=iy+ih*(sy+.0045*Math.cos(i*.45)),b=7*w/390;c.globalAlpha=.75+.25*Math.sin(U.t*5+i*3+sy*50+mx*9);c.drawImage(isk,x-b/2,y-b/2,b,b)}
  c.globalAlpha=1;c.globalCompositeOperation='source-over'}
function oyunCiz(){const c=ox;c.setTransform(gd,0,0,gd,0,0);c.imageSmoothingQuality='high';sahne(c,W,H,H*.30)}
/* ---- ses: her kandilde kısa bir çıtırtı ---- */
let AC=null,sonSes=0;function cit(){if(!AC||U.t-sonSes<.055)return;sonSes=U.t;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=[523,587,659,784,880][Math.random()*5|0]*2;g.gain.setValueAtTime(.022,t);g.gain.exponentialRampToValueAtTime(.0004,t+.35);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.36)}
/* ---- akış ---- */
function mod(m){U.mod=m;K.dataset.mod=m;yol.style.overflowY=m==='oyna'?'hidden':''}
function ornek(){kur('Sevelim sevilelim');U.l.forEach(l=>l.b=1);mod('bekle')}
K.addEventListener('submit',e=>{e.preventDefault();const g=$('#ad'),a=g.value.trim();if(!a||!kur(a)){g.value='';g.placeholder='Önce bir söz yaz';g.focus();return}g.blur();U.soz=a;try{AC??=new AudioContext;AC.resume()}catch(_){}U.g=0;U.sure=Math.min(4.2,1.6+U.l.length*.012);mod('oyna')});
K.addEventListener('click',e=>{if(e.target.closest('.baska')){$('#ad').value='';ornek()}if(e.target.closest('.paylas'))resim()});
KB.gec=()=>{if(U.mod!=='oyna')return false;U.l.forEach(l=>l.b=1);mod('bitti');return true};
async function resim(){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');x.imageSmoothingQuality='high';sahne(x,1080,1920,640);x.textAlign='center';x.fillStyle='#fff';x.font='700 92px Philosopher';x.fillText('Bu gece gökte bu yazıyor',540,1610,980);x.fillStyle='#ffd08a';x.font='700 48px Philosopher';x.fillText('Sen ne yazardın? Pangea’da mahyanı as.',540,1700);await KB.paylas(c,{dosya:'mahyam',metin:'Sultanahmet’in minareleri arasına bunu yazdım. Sen ne yazardın?',alt:'İki minare arasında ışıkla yazılmış: '+U.soz})}
hazir=i=>{if(i!==OY&&U.mod!=='bekle')ornek()};
olc();document.fonts.load('60px '+FP,'AğşİıÇ').then(ornek);document.fonts.load('700 40px Philosopher','Aağşİ');addEventListener('resize',()=>{if(document.activeElement?.id!=='ad')olc()});
let once=0;(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1&&!document.hidden){U.t+=d;if(U.mod==='oyna'){U.g+=d;let h=true;for(const l of U.l){if(l.z*U.sure<U.g){if(!l.b)cit();l.b=Math.min(1,l.b+d*2.4)}if(l.b<1)h=false}if(h)mod('bitti')}if(Math.abs(KB.p-OY)<.002||!(U.kare=(U.kare||0)+1&3))oyunCiz()}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
