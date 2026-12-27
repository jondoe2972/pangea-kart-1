'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Dalında iki çilek (kapak)", "rumpleteaser from Nagoya, Japan, Wikimedia Commons, CC BY 2.0"], ["Çilek kabuğu (kapaktaki harfler ve geçiş)", "grendelkhan, Flickr, CC BY-SA 2.0"], ["Tek bir nokta, çok yakından", "Tony Wills, iNaturalist, CC BY-SA 4.0"], ["Dilimlenmiş çilek", "jeri leandera, Flickr, CC BY 2.0"], ["Çilek çiçeğinde yaban arısı (oyunda da)", "linsepatron, Flickr, CC BY 2.0"], ["Çilek çiçeği (oyunda)", "Dominicus Johannes Bergsma., Wikimedia Commons, CC BY-SA 4.0"], ["Yaban çileği", "James McNally, Wikimedia Commons, CC BY-SA 3.0"], ["Frézier’nin Şili haritası", "Amédée Frézier, (scan, Jeffdelonge ( talk )), Wikimedia Commons, kamu malı"], ["Şili çileği", "Nicolás Villaseca Merino, iNaturalist, CC BY-SA 4.0"], ["Kol atan çilek", "Randal, iNaturalist, CC0"], ["Olmamış ve olmuş çilekler", "phot0geek from SW Ontario, Canada, Wikimedia Commons, CC BY-SA 2.0"], ["Çilek sepeti", "ewan traveler, Flickr, CC BY 2.0"], ["Beyaz çilek", "Grendelkhan, Wikimedia Commons, CC BY-SA 4.0"], ["Yakından çilek", "Grendelkhan, Wikimedia Commons, CC BY-SA 3.0"], ["Çilek (oyunda ve geçişte)", "jo from toyokawa, japan, Wikimedia Commons, CC BY-SA 2.0"]],OY=4,NOT='';
const S=[
['kapak','<h1 aria-label="Çilek"><img src="cilek/g_tac.webp" alt=""><span>Çilek</span></h1><div class="alt"><p>Çileğin üstündeki küçük noktaların her biri ayrı bir meyvedir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['nokta','<h2>O noktalar çekirdek değil</h2><p>Bu, bir noktanın çok yakından hâli. Her nokta <b>kuru, minik bir meyve</b>. Asıl çekirdek onun içinde saklı.</p><p>Bir çilekte yaklaşık 200 tane var.</p>','a',''],
['dilim','<h2>Peki kırmızı kısım ne?</h2><p>Yediğin kısım, <b>çiçeğin şişip büyümüş tabanı</b>.</p><p>Noktaların içindeki çekirdekler büyüdükçe çiçeğin tabanı da onlarla birlikte şişer.</p>','a',''],
['ari','<h2>Çileği arılar büyütür</h2><p>Çiçeğin sarı göbeğinde yüzlerce minik uç var. <b>Her birine ayrı ayrı çiçek tozu</b> değmesi gerekiyor.</p><p>Toz değmeyen yer büyümez. Çilekler çoğu zaman bu yüzden yamuk olur.</p>','a',''],
['oyun','','say','acik'],
['yaban','<h2>Eskiden tırnak kadardı</h2><p>Avrupa’da yüzyıllar boyunca ormandan toplanan <b>minik yaban çileği</b> yendi.</p><p>Kokusu çok güzeldi ama avucu doldurmak için onlarca tane gerekiyordu.</p>','a',''],
['casus','<h2>Büyüğünü bir casus getirdi</h2><p>Fransız subay Frézier, 1712’de Şili’ye <b>İspanyol kalelerini gizlice incelemeye</b> gitti. Bu haritayı da o çizdi.</p><p>Orada iri çilekler gördü. 1714’te beş fideyi canlı canlı Fransa’ya getirdi.</p>','a',''],
['disi','<h2>Fideler meyve vermedi</h2><p>Şili çilekleri Fransa’da büyüdü ama meyve tutmadı. Çünkü getirdiği fidelerin <b>hepsi dişiydi</b>.</p><p>Bahçıvanlar yanlarına Kuzey Amerika’dan gelen çileği dikti. İkisinin yavrusu, bugün yediğimiz çilek oldu.</p>','a',''],
['kol','<h2>Kendini kopyalar</h2><p>Çilek toprağın üstünden <b>uzun kırmızı kollar</b> uzatır. Kolun ucu toprağa değince kök salar ve yeni bir çilek olur.</p><p>Yeni bitki, annesinin birebir aynısıdır.</p>','a',''],
['dal','<h2>Koparınca olgunlaşmaz</h2><p>Muz evde olgunlaşır, çilek olgunlaşmaz. <b>Dalından koptuğu gün</b> ne kadar tatlıysa o kadar kalır.</p><p>Alırken sapının dibine bak. Orası da kırmızıysa olgundur.</p>','a',''],
['vitamin','<h2>C vitamininde portakalı geçer</h2><p>100 gram çilekte yaklaşık <b>59 miligram</b> C vitamini var. Aynı ağırlıkta portakalda 53 miligram.</p><p>Üstelik çileğin onda dokuzu sudur.</p>','a',''],
['beyaz','<h2>Beyaz çilek de var</h2><p>Bu çilek olgunlaşınca bile <b>beyaz kalır</b>, yalnız noktaları kızarır.</p><p>Tadı ananası andırdığı için İngilizcede adı ananas çileğidir.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>En büyük çilek kaç gramdı?</dt><dd>289 gram. 2021’de İsrail’de yetişti. İri bir çilek 20 gram kadardır.</dd></div><div><dt>Hangi çiçeğin akrabası?</dt><dd>Gülün. İkisi aynı ailedendir.</dd></div><div><dt>En çok nerede yetişiyor?</dt><dd>Çin’de. Türkiye de ilk beşte.</dd></div><div><dt>Kilo aldırır mı?</dt><dd>Zor. 100 gramı 33 kalori.</dd></div><div><dt>Alerji yapar mı?</dt><dd>Bazılarında yapar. Ağız kaşınması ve kurdeşen görülebilir.</dd></div></dl>','u','gece'],
['son','<h2>Yemeden hemen önce yıka</h2><p>Islak çilek <b>çabuk küflenir</b>. Yıkamadan buzdolabına koy.</p><p>Yaprağını da yıkadıktan sonra kopar. Yoksa içine su dolar ve tadı kaçar.</p><div class="ikili"><button data-git="4">Çilek büyüt</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: çilek büyüyüp ekranı kaplar, sonra kabuğundaki noktalar açılır ve yeni sayfa oradan görünür */
const TAU=Math.PI*2,GC=new Image(),GD=new Image();GC.src='cilek/g_cilek.webp';GD.src='cilek/g_doku.webp';
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;s.clipPath=e<.5?'inset(0 0 100% 0)':'none'}
const temiz=()=>{};
const ND=[];for(let i=0;i<9;i++)for(let j=0;j<6;j++){const r=Math.sin(i*12.9+j*78.2)*43758.5;ND.push([(j+(i%2?.5:0)+(r-Math.floor(r)-.5)*.3)/5.4,(i+.5+Math.sin(i*7+j*3)*.15)/9,.5+.5*Math.sin(i*2.1+j*4.7)])}
function ust(c,e,n,W,H){if(e<=.004||e>=.996||!GC.naturalWidth||!GD.naturalWidth)return;
 const k=Math.max(W/GD.naturalWidth,H/GD.naturalHeight)*1.04,dw=GD.naturalWidth*k,dh=GD.naturalHeight*k,doku=()=>c.drawImage(GD,(W-dw)/2,(H-dh)/2,dw,dh);
 if(e<.5){const q=e/.5,b=Math.pow(q,2.1),w=W*(.12+3.3*b),h=w*GC.naturalHeight/GC.naturalWidth,y=H*(1.12-.62*yu(kos(0,1,q*1.35)));c.save();c.translate(W/2,y);c.rotate((1-q)*.7);c.drawImage(GC,-w/2,-h*.52,w,h);c.restore();const d=kad(.74,.97,q);if(d>0){c.save();c.globalAlpha=d;doku();c.restore()}return}
 const q=(e-.5)/.5;c.save();doku();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.beginPath();
 for(const[x,y,g]of ND){const p=kos(0,1,(q-g*.28)/.72),r=W*.21*Math.pow(p,1.6);if(r<.4)continue;c.moveTo(x*W+r,y*H);c.ellipse(x*W,y*H,r,r*(1.45-.1*p),0,0,TAU)}
 c.fill();c.restore()}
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
/* ---- ortak ---- */
S.forEach((s,i)=>{if(s[3])L[i].z.classList.add(s[3])});
/* ---- arıyı çiçeğe kondur, çilek ona göre büyüsün ---- */
const C=L[OY].m,c2=C.getContext('2d'),CI=new Image(),AR=new Image();CI.src='cilek/g_cicek.webp';AR.src='cilek/g_ari.webp';
const YN=$('#yn'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent;
/* göbeğin yeri: çiçek resminin genişliğine göre */
const GX=.5,GY=.565,GR=.142,DOK=4;
let on='',V=[],B=null,bz=0,hal=0,SA=null,ac=null;
const viz=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const t=ac.currentTime,g=ac.createGain(),o=ac.createOscillator(),f=ac.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(205,t);o.frequency.linearRampToValueAtTime(180,t+.5);f.type='lowpass';f.frequency.value=700;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.08);g.gain.linearRampToValueAtTime(.0001,t+.6);o.connect(f);f.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.62)}catch(_){}};
const olc=()=>{const W=yol.clientWidth,H=yol.clientHeight,w=Math.min(W*1.16,H*.60*CI.naturalWidth/CI.naturalHeight*1.12),x=(W-w)/2;return{W,H,w,x,cx:x+GX*w,cy:GY*w*.9999,r:GR*w}};
const kon=(px,py)=>{const z=performance.now(),o=olc();if(hal||(B&&z-B.z<620)||V.length>=DOK)return;let dx=(px-o.cx)/o.r,dy=(py-o.cy)/o.r,d=Math.hypot(dx,dy);if(d>2.1){yaz('Sarı göbeğe dokun. Arı oraya konacak.');return}if(d>.92){dx*=.92/d;dy*=.92/d}
 const s=B?[B.x,B.y]:[-1.6*o.W/o.r*.35-2,-4];B={x:dx,y:dy,sx:s[0],sy:s[1],z};V.push([dx,dy]);viz();const k=DOK-V.length;if(k)yaz(`Bir de başka yere kondur. ${['','Bir','İki','Üç'][k]} dokunuş kaldı.`);else{hal=1;bz=z+1150;yaz('Arı işini bitirdi. Yapraklar dökülüyor.');hesap()}};
/* arının değdiği yön ne kadar tozlandı */
const hesap=()=>{SA=[];let en=0;for(let i=0;i<96;i++){const a=i/96*TAU;let q=1;for(const[x,y]of V){const d=Math.hypot(x,y),b=Math.atan2(y,x);let f=Math.abs(((a-b)%TAU+TAU*1.5)%TAU-Math.PI);const u=Math.exp(-Math.pow(f/1.0,2)),o=kos(0,1,(d-.12)/.4);q*=1-(u*o+.34*(1-o))}const s=.5+.5*kad(.12,.62,1-q);SA.push(s);en+=s}SA.ort=en/96;SA.az=Math.min(...SA)};
$('#cic').addEventListener('click',e=>{const b=yol.getBoundingClientRect();if(e.detail===0){const a=V.length*TAU/DOK-1.2,o=olc();kon(o.cx+Math.cos(a)*o.r*.8,o.cy+Math.sin(a)*o.r*.8)}else kon(e.clientX-b.left,e.clientY-b.top)});
const bas_=()=>{V=[];B=null;hal=0;SA=null;YN.hidden=true;yaz(ILK)};YN.addEventListener('click',bas_);
/* çileği dilim dilim çiz: her dilim kendi yönündeki toz kadar büyür */
const meyve=(c,x,y,w,b)=>{const h=w*GC.naturalHeight/GC.naturalWidth,ox=w*.5,oy=h*.53,R=Math.hypot(w,h),N=96,ol=i=>{const u=Math.max(0,-Math.sin(i/N*TAU));return(SA[i%N]*(1-u*.75)+u*.75)*b};
 for(let i=0;i<N;i++){const a=i/N*TAU,e=(i+1)/N*TAU,s0=ol(i),s1=ol(i+1),ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e),D=ca*se-sa*ce,p=(s0*ca*se-s1*ce*sa)/D,q=(s0*sa*se-s1*se*sa)/D,r=(s1*ce*ca-s0*ca*ce)/D,t=(s1*se*ca-s0*sa*ce)/D;c.save();c.translate(x,y);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a-.012)*R,Math.sin(a-.012)*R);c.lineTo(Math.cos(e+.012)*R,Math.sin(e+.012)*R);c.closePath();c.clip();c.transform(p,q,r,t,0,0);c.drawImage(GC,-ox,-oy,w,h);c.restore()}};
let son_=0;
function oyunCiz(z){const d=Math.min(2,devicePixelRatio||1);if(![CI,AR,GC].every(m=>m.naturalWidth))return;const o=olc(),{W,H}=o,w=Math.round(W*d),h=Math.round(H*d);if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h;son_=0}
 if(hal===2&&son_)return;son_=hal===2?1:0;
 const c=c2,p=hal?kos(0,1,(z-bz)/2600):0;c.setTransform(d,0,0,d,0,0);c.fillStyle='#d9f2c2';c.fillRect(0,0,W,H);
 const s=kad(0,.45,p);if(s<1){c.save();c.globalAlpha=1-s;c.translate(o.cx,o.cy);c.scale(1+s*.12,1+s*.12);c.translate(-o.cx,-o.cy);c.drawImage(CI,o.x,0,o.w,o.w*CI.naturalHeight/CI.naturalWidth);c.restore()}
 /* toz değen yerler */
 if(s<1)for(let i=0;i<V.length;i++){if(i===V.length-1&&B&&z-B.z<560)continue;const g=c.createRadialGradient(o.cx+V[i][0]*o.r,o.cy+V[i][1]*o.r,0,o.cx+V[i][0]*o.r,o.cy+V[i][1]*o.r,o.r*.62);g.addColorStop(0,`rgba(226,30,40,${.62*(1-s)})`);g.addColorStop(1,'rgba(226,30,40,0)');c.fillStyle=g;c.beginPath();c.arc(o.cx+V[i][0]*o.r,o.cy+V[i][1]*o.r,o.r*.62,0,TAU);c.fill()}
 if(p>.18){const q=kad(.18,1,p),b=.12+.88*q;c.save();c.globalAlpha=kad(.18,.4,p);meyve(c,W/2,o.cy*.98,Math.min(W*.80,H*.40),b);c.restore()}
 if(hal===1&&p>=1){hal=2;YN.hidden=false;yaz(SA.az>.8?'Arı her yanı dolaştı. Çileğin dolgun ve düzgün oldu.':'Arının uğramadığı yer büyümedi. Çileğin yamuk oldu.');navigator.vibrate?.(25)}
 /* arı */
 if(B&&(hal!==2)){const t=kos(0,1,(z-B.z)/560),e=yu(t),aw=o.r*1.75,ah=aw*AR.naturalHeight/AR.naturalWidth;let x=B.sx+(B.x-B.sx)*e,y=B.sy+(B.y-B.sy)*e-Math.sin(e*Math.PI)*1.1,u=0;if(hal===1){u=kad(-900,0,z-bz);x+=u*7;y-=u*7}const sa=t>=1&&!u?Math.sin(z/45)*.05:Math.sin(z/28)*.035;c.save();c.globalAlpha=1-kad(.8,1,u);c.translate(o.cx+x*o.r,o.cy+y*o.r);if(u>0||B.x>B.sx&&t<1)c.scale(-1,1);c.rotate(sa);c.shadowColor='rgba(20,40,10,.4)';c.shadowBlur=(t<1||u)?18:7;c.shadowOffsetY=(t<1||u)?20:5;c.drawImage(AR,-aw*.4,-ah*.55,aw,ah);c.restore()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&hal===2)bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
