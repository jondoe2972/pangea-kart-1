'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak ve göl", "Joan, Unsplash"], ["Bir ülkelik su", "Johnny Briggs, Unsplash"], ["Karanlık su", "Simonetta Sambiase, Unsplash"], ["Sisli su", "Rux Centea, Unsplash"], ["Kale", "Ramon Vloon, Unsplash"], ["Merak edilenler", "Chris Barbalis, Unsplash"], ["Son sayfa", "Robin Canfield, Unsplash"]],OY=4,NOT='Manzaralar İskoçya’dan ve başka sisli göllerden. Sudaki gölgeyi, kütüğü ve gazeteyi bilgisayar çiziyor; manşetler şaka.';
const G='linear-gradient(#0000 44%,#0c1114f0 77%)',S=[
['kapak','<h1 aria-label="Loch Ness"><span>Loch</span><span>Ness</span></h1><p>İskoçya’da, suyunun içi görünmeyen derin bir göl. Bir de içinde yaşadığı söylenen o şey.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#0c1114f2 78%)'],
['buyuk','<h2>Bir ülkelik su</h2><p>İngiltere ile Galler’deki bütün göllerin toplamından daha çok su tutar. En derin yeri 230 metreye yaklaşır.</p>','a',G],
['koyu','<h2>Suyu neden karanlık?</h2><p>Çevredeki toprak turba dolu. Yağmur onu göle taşır, su çay gibi koyulaşır. Altında ne var, bakınca görünmez.</p>','a',G],
['sahte','<h2>En ünlü kanıt oyuncaktı</h2><p>1934’te bir gazetenin bastığı uzun boyunlu canavar, oyuncak bir denizaltıya macundan yapılmış bir boyundu. Sahte olduğu ancak onlarca yıl sonra anlaşıldı.</p>','a','linear-gradient(#0000 36%,#0c1114f2 70%)'],
['','','a',''],
['dna','<h2>Gölün DNA’sına baktılar</h2><p>2018’de bilim insanları suda kalan canlı izlerini topladı. Sürüngen izi çıkmadı. Bol bol yılan balığı izi çıktı.</p>','a',G],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Efsane ne zaman başladı?</dt><dd>Bugünkü hâli 1933’te. Bir çift, arabalarının önünden dev bir hayvan geçtiğini anlattı, gazeteler yazdı.</dd></div><div><dt>Dinozor çağından kalmış olabilir mi?</dt><dd>Hayır. Göl yalnız 10.000 yıl kadar yaşında.</dd></div><div><dt>Hiç arandı mı?</dt><dd>1987’de 24 tekne gölü ses dalgalarıyla taradı. Kesin bir şey çıkmadı.</dd></div></dl>','u','linear-gradient(#0c1114f5,#0c1114d8 58%,#0c111430)'],
['son','<h2>Göl susuyor</h2><p>Kanıt yok. Yine de kıyıda duran herkes bir kez suya bakıyor.</p><div class="ikili"><button data-git="4">Bir daha dene</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#0c1114f4 72%)']];
/* geçiş: suyun altından geçen sırtlar yeni sayfayı yukarı iter */
const sirt=(x,e,W,H)=>{const y0=H*(1.10-1.32*e),f=x/W-e*.55,h=(m,g,b)=>b*Math.pow(Math.max(0,1-((f-m)/g)**2),.62);return y0-H*Math.max(h(-.02,.15,.085),h(.27,.15,.062),h(.53,.12,.040))-Math.sin(x*.05+e*22)*2.2};
const cizgi=(e,W,H)=>Array.from({length:61},(_,i)=>[W*i/60,sirt(W*i/60,e,W,H)]);
function kes(z,yeni,e,n,W,H){if(yeni){z.style.zIndex=40;z.style.clipPath='polygon('+cizgi(e,W,H).map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join()+`,${W}px ${H*1.1}px,0 ${H*1.1}px)`;z.style.setProperty('--k',0)}else z.style.setProperty('--k',e*.45)}
function ust(c,e,n,W,H){const q=cizgi(e,W,H);c.beginPath();q.forEach(p=>c.lineTo(p[0],p[1]));for(let i=60;i>=0;i--)c.lineTo(q[i][0],q[i][1]+H*.034+Math.sin(i*.7+e*16)*3);c.closePath();const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#05080a');g.addColorStop(1,'#16201f');c.fillStyle=g;c.fill();c.beginPath();q.forEach(p=>c.lineTo(p[0],p[1]));c.lineWidth=2.4;c.strokeStyle='#dcebe7';c.stroke();c.beginPath();q.forEach((p,i)=>c.lineTo(p[0],p[1]+H*.034+Math.sin(i*.7+e*16)*3));c.lineWidth=5;c.strokeStyle='#e9f3f0a0';c.stroke()}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- göl: üç poz, bir gölge, bir manşet ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,g:0,olay:[],kare:[],flas:0,gir:0},HY=.578,FB='Gloock';let W=0,H=0,gd=1;
const gl=new Image;gl.src=KLS+'/gol.avif';
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd}
/* omurga boyunca kalınlığı değişen gövde */
function govde(c,n,k){c.beginPath();for(let i=0;i<n.length-1;i++)for(let j=0;j<=10;j++){const u=j/10,a=n[i],b=n[i+1],p=n[i-1]||a,q=n[i+2]||b,cr=(w,x,y,z)=>.5*(2*x+(y-w)*u+(2*w-5*x+4*y-z)*u*u+(3*x-w-3*y+z)*u*u*u),x=cr(p[0],a[0],b[0],q[0]),y=cr(p[1],a[1],b[1],q[1]),r=Math.max(.6,cr(p[2],a[2],b[2],q[2]));c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.fill()}
const SEK={nes(c,t){const s=Math.sin(t*1.7)*3;govde(c,[[-12,26,19],[-9,-6,14.5],[-1,-38,9.5],[6+s*.4,-68,7],[14+s,-90,6.6],[25+s,-97,8.4],[37+s,-94,6.2],[47+s,-90,3.6]]);c.beginPath();c.ellipse(-62,11,34,24,-.05,Math.PI,0);c.fill();c.beginPath();c.ellipse(-122,9,25,15,-.05,Math.PI,0);c.fill();c.beginPath();c.ellipse(-168,7,15,8,0,Math.PI,0);c.fill()},
kutuk(c){govde(c,[[-62,2,5],[-30,-1,8],[10,0,9],[52,1,7],[66,2,4]]);govde(c,[[14,-4,4],[20,-20,2.8],[29,-34,1.6]])},
ordek(c,t){const s=Math.sin(t*3);govde(c,[[-20,-5,1.5],[-10,-3,6],[2,-2,8],[11,-5,5],[14,-13,3.1],[17,-18+s,4.3],[24,-17+s,1.5]])}};
const BOY={nes:98,kutuk:36,ordek:24};
function nesne(c,o,t){const e=yum(sin(0,1,Math.min((o.a-1.1)/.5,(o.son-o.a)/.45))),s=o.s;
  c.save();c.translate(o.x*W,o.y*H);
  for(let i=0;i<4;i++){const r=((o.a*.55+i*.25)%1),gu=Math.min(1,o.a*1.5)*Math.min(1,(o.son+.8-o.a)*1.4);if(gu<=0)continue;c.strokeStyle=`rgba(214,230,226,${(1-r)*.42*gu})`;c.lineWidth=(1-r)*2.6*s+.4;c.beginPath();c.ellipse(-24*s,3*s,(26+r*150)*s,(5+r*22)*s,0,0,7);c.stroke()}
  if(e>0){const b=BOY[o.tur]+14,g=c.createLinearGradient(0,-b*s,0,0);c.save();c.beginPath();c.rect(-260*s,-b*1.3*s,520*s,b*1.3*s+2*s);c.clip();c.scale(s,s);c.translate(0,(1-e)*b);c.fillStyle='#9fb3b0';c.save();c.translate(-1.1,-1.4);SEK[o.tur](c,t);c.restore();c.fillStyle='#0a0f11';SEK[o.tur](c,t);c.restore();
    c.save();c.beginPath();c.rect(-260*s,2*s,520*s,70*s);c.clip();c.globalAlpha=.42*e;c.scale(s,-s*.42);c.translate(Math.sin(t*2.4)*1.6,(1-e)*b-3);c.fillStyle='#070b0c';SEK[o.tur](c,t);c.restore();
    c.strokeStyle='#e4efec';c.globalAlpha=.55*e;c.lineWidth=1.6*s;c.beginPath();c.ellipse(o.tur==='nes'?-58*s:0,3*s,(o.tur==='nes'?92:o.tur==='kutuk'?70:26)*s,3.6*s,0,0,7);c.stroke()}
  c.restore()}
const SIS=Array.from({length:9},(_,i)=>({x:rast(i),y:HY-.02+rast(i+20)*.16,r:.34+rast(i+40)*.4,h:.006+rast(i+60)*.014}));
function gol(c,t){const w=gl.naturalWidth;if(w){const k=Math.max(W/w,H/gl.naturalHeight);c.drawImage(gl,(W-w*k)/2,0,w*k,gl.naturalHeight*k)}else{c.fillStyle='#39464a';c.fillRect(0,0,W,H)}
  for(let i=0;i<30;i++){const y=H*(HY+.03+Math.pow(i/30,1.5)*.5),q=(rast(i)+t*.012*(1+i*.05))%1,l=(20+i*4)*(0.6+rast(i+9));c.fillStyle=`rgba(220,236,232,${.05+.05*Math.sin(t*1.3+i*2)})`;c.fillRect(q*(W+l)-l,y,l,1+i*.05)}
  U.olay.filter(o=>o.a>0&&o.a<o.son+.8).sort((a,b)=>a.y-b.y).forEach(o=>nesne(c,o,t));
  for(const s of SIS){const x=((s.x+t*s.h)%1.6-.3)*W,r=s.r*W,g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(206,218,216,.17)');g.addColorStop(1,'rgba(206,218,216,0)');c.save();c.translate(x,s.y*H);c.scale(1,.3);c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore()}}
/* ---- poz: dokunulan yer siyah beyaz, grenli bir kareye dönüşür ---- */
const KW=.56,KO=.72;
function cek(px,py){const kw=W*KW,kh=kw*KO,x=sin(0,W-kw,px-kw/2),y=sin(0,H-kh,py-kh/2),c=document.createElement('canvas');c.width=720;c.height=Math.round(720*KO);const q=c.getContext('2d',{willReadFrequently:true}),k=720/kw;q.save();q.scale(k,k);q.translate(-x,-y);gol(q,U.t);q.restore();const im=q.getImageData(0,0,c.width,c.height),d=im.data,w=c.width,h=c.height;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=(j*w+i)*4,v=Math.hypot((i-w/2)/w,(j-h/2)/h),l=(d[n]*.3+d[n+1]*.59+d[n+2]*.11);let g=(l-92)*1.55+128+(Math.random()-.5)*46;g*=1.12-v*v*1.5;d[n]=d[n+1]=d[n+2]=g}q.putImageData(im,0,0);
  let en=null;for(const o of U.olay){if(o.a<1.3||o.a>o.son-.1)continue;const ox_=o.x*W,oy_=o.y*H-(o.tur==='nes'?45*o.s:8*o.s),ic=ox_>x&&ox_<x+kw&&oy_>y&&oy_<y+kh,u=Math.hypot((ox_-x-kw/2)/kw,(oy_-y-kh/2)/kh),p=(o.tur==='nes'?3:1)-u;if(ic&&(!en||p>en.p))en={p,tur:o.tur,u}}
  U.kare.push({c,p:en?en.p:0,tur:en?en.tur:'yok',u:en?en.u:1});U.flas=1;U.cer={x,y,w:kw,h:kh,o:1};ses(1)}
let AC=null;function ses(k){if(!AC)return;const t=AC.currentTime,n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.16,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.exp(-i/(k?700:2600));n.buffer=b;const g=AC.createGain(),f=AC.createBiquadFilter();f.type=k?'highpass':'lowpass';f.frequency.value=k?1900:620;g.gain.value=k?.32:.2;n.connect(f).connect(g).connect(AC.destination);n.start(t)}
/* ---- gazete ---- */
const MAN={nes:['GÖRÜLDÜ!','Göldeki gölge bu kez kaçamadı.'],kiyi:['BİR ŞEY VAR!','Karenin kenarında uzun bir boyun.'],kutuk:['KÜTÜK ÇIKTI','Uzmanlar baktı: dalı var, dişi yok.'],ordek:['ÖRDEKMİŞ','Canavar sanılan kuş açıklama yapmadı.'],yok:['YİNE YOK','Göl sakin, muhabir ıslak.']};
const tarih=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
function gazete(){const c=document.createElement('canvas');c.width=900;c.height=1240;const x=c.getContext('2d'),k=U.sec,m=MAN[k.tur==='nes'&&k.u>.36?'kiyi':k.tur],yz=(s,y,b,f,w=820,a='center')=>{x.textAlign=a;let q=b;do x.font=f.replace('#',q);while(x.measureText(s).width>w&&--q>10);x.fillText(s,a==='center'?450:40,y);return q};
  x.fillStyle='#dfe1df';x.fillRect(0,0,900,1240);for(let i=0;i<5200;i++){x.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'60,64,64'},${Math.random()*.10})`;x.fillRect(Math.random()*900,Math.random()*1240,1+Math.random()*3,1)}
  x.fillStyle='#14181a';yz('Göl Postası',98,96,`#px ${FB}`);x.fillRect(40,122,820,3);x.fillRect(40,129,820,1);yz('LOCH NESS, İSKOÇYA   •   '+tarih().toLocaleUpperCase('tr')+'   •   ŞAKA BASKISI',160,22,'700 #px "Old Standard TT"');x.fillRect(40,176,820,1.5);
  const b=yz(m[0],176+150,176,`#px ${FB}`),y=350;x.drawImage(k.c,40,y,820,820*KO);x.strokeStyle='#14181a';x.lineWidth=2;x.strokeRect(40,y,820,820*KO);const a=y+820*KO;yz('Fotoğraf: '+(U.ad||'Adsız muhabir'),a+38,28,'700 #px "Old Standard TT"',820,'left');yz(m[1],a+104,48,`#px ${FB}`,820,'left');
  x.textAlign='left';x.font='400 25px "Old Standard TT"';const M='Loch Ness, İngiltere ile Galler’deki bütün göllerin toplamından çok su tutar. Suyu turba yüzünden koyudur. 2018’de sudaki DNA izleri incelendi; sürüngen çıkmadı, bol bol yılan balığı çıktı. Göl nöbeti sürüyor. Muhabirimiz ıslak çoraplarına rağmen kıyıdan ayrılmadı ve yeni bir kare için film istiyor.'.split(' ');let st='',sx=40,sy=a+148;for(const q of M){if(x.measureText(st+q).width>395){x.fillText(st,sx,sy);st='';sy+=30;if(sy>1222){sx=465;sy=a+148}}st+=q+' '}x.fillText(st,sx,sy);
  const g=x.createLinearGradient(0,0,900,0);g.addColorStop(0,'#0002');g.addColorStop(.49,'#0000');g.addColorStop(.5,'#0000001c');g.addColorStop(.52,'#ffffff18');g.addColorStop(1,'#0001');x.fillStyle=g;x.fillRect(0,0,900,1240);return c}
function kagitCiz(c,e){const w=Math.min(W*.88,H*.70*900/1240),h=w*1240/900,q=1-Math.pow(1-e,3),y=H*.06+h/2+(H*.80-h)*.35;c.save();c.fillStyle=`rgba(8,12,14,${.72*q})`;c.fillRect(0,0,W,H);c.translate(W/2,y);c.rotate((1-q)*9-.022);c.scale(.05+.95*q,.05+.95*q);c.shadowColor='#000b';c.shadowBlur=34*gd;c.shadowOffsetY=16*gd;c.drawImage(U.kagit,-w/2,-h/2,w,h);c.restore()}
function oyunCiz(d){const c=ox;c.setTransform(gd,0,0,gd,0,0);c.imageSmoothingQuality='high';gol(c,U.t);if(U.cer){const q=U.cer;q.o-=d*1.6;if(q.o>0){c.globalAlpha=q.o;c.strokeStyle='#fff';c.lineWidth=2.5;const l=22;c.beginPath();for(const[x,y,a,b]of[[q.x,q.y,1,1],[q.x+q.w,q.y,-1,1],[q.x,q.y+q.h,1,-1],[q.x+q.w,q.y+q.h,-1,-1]]){c.moveTo(x+a*l,y);c.lineTo(x,y);c.lineTo(x,y+b*l)}c.stroke();c.globalAlpha=1}}
  if(U.flas>0){c.fillStyle=`rgba(255,255,255,${U.flas*.85})`;c.fillRect(0,0,W,H);U.flas-=d*4.5}if(U.kagit)kagitCiz(c,sin(0,1,U.gir))}
/* ---- akış ---- */
function mod(m){U.mod=m;K.dataset.mod=m;$('#el').hidden=m!=='oyna';yol.style.overflowY=m==='oyna'?'hidden':''}
const yeniOlay=(tur,bas,x,y,sure)=>({tur,a:-bas,x,y,son:1.1+sure,s:(.62+(y-HY)*3.6)*W/390});
function sifirla(){U.kagit=U.sec=U.cer=null;U.kare=[];U.gir=0;U.olay=[yeniOlay('nes',1.5,.62,HY+.035,3.2)];mod('bekle')}
function basla(){const r=Math.random,sag=r()<.5,yer=[.2,.36,.52].sort(()=>r()-.5).map(q=>q+r()*.14+.14),yem=r()<.5?['kutuk','ordek']:['ordek','kutuk'];U.olay=[yeniOlay(yem[0],.5,yer[0],HY+.10+r()*.09,1.9),yeniOlay('nes',2.9+r()*.5,yer[1],HY+.06+r()*.07,1.75),yeniOlay(yem[1],5.4,yer[2],HY+.05+r()*.12,1.7),yeniOlay('nes',7.4+r()*.5,sag?.34:.72,HY+.10+r()*.08,1.55)];U.g=0;U.kare=[];U.kagit=null;mod('oyna');yaz()}
function yaz(){const k=3-U.kare.length;$('.var',K).textContent=k+' poz';$('.ust span',K).textContent=k===3?'Suyu izle, halkalara dikkat et':k?'Devam, daha iyisi çıkabilir':''}
function bitir(){U.sec=U.kare.slice().sort((a,b)=>b.p-a.p)[0];if(!U.sec){cek(W*.55,H*(HY+.08));U.sec=U.kare[0]}U.kagit=gazete();U.gir=0;ses(0);mod('bitti')}
K.addEventListener('submit',e=>{e.preventDefault();$('#ad').blur();U.ad=$('#ad').value.trim();try{AC??=new AudioContext;AC.resume()}catch(_){}basla()});
K.addEventListener('click',e=>{if(e.target.closest('.baska')){basla()}if(e.target.closest('.paylas'))resim()});
KB.gec=()=>{if(U.mod!=='oyna')return false;bitir();return true};
$('#el').onpointerdown=e=>{if(U.mod!=='oyna'||U.kare.length>2||U.flas>.2)return;const r=O.getBoundingClientRect();cek(e.clientX-r.left,e.clientY-r.top);yaz();if(U.kare.length===3)U.bek=.7};
async function resim(){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),k=gl.naturalWidth?1920/gl.naturalHeight:1;x.fillStyle='#0c1114';x.fillRect(0,0,1080,1920);if(gl.naturalWidth)x.drawImage(gl,(1080-gl.naturalWidth*k*1.25)/2,0,gl.naturalWidth*k*1.25,1920*1.25);x.fillStyle='#0c1114a8';x.fillRect(0,0,1080,1920);x.save();x.translate(540,830);x.rotate(-.022);x.shadowColor='#000c';x.shadowBlur=70;x.shadowOffsetY=34;x.drawImage(U.kagit,-472,-650,944,1301);x.restore();x.textAlign='center';x.fillStyle='#fff';x.font=`64px ${FB}`;x.fillText('Sen yakalayabilir misin?',540,1740);x.font='700 42px "Old Standard TT"';x.fillStyle='#b9d6cf';x.fillText('Pangea’da Loch Ness',540,1812);await KB.paylas(c,{dosya:'gol-postasi',metin:'Loch Ness’te bunu çektim. Sen yakalayabilir misin?',alt:'Çektiğin fotoğrafla şaka gazetesi'})}
hazir=i=>{if(i!==OY&&U.mod!=='bekle')sifirla()};
olc();sifirla();document.fonts.load('40px '+FB,'Aağşİ');document.fonts.load('700 20px "Old Standard TT"','Aağşİ');document.fonts.load('400 20px "Old Standard TT"','Aağşİ');addEventListener('resize',()=>{if(document.activeElement?.id!=='ad')olc()});
let once=0;(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1&&!document.hidden){U.t+=d;U.olay.forEach(o=>o.a+=d);if(U.mod==='bekle'&&U.olay[0].a>U.olay[0].son+1.5)U.olay=[yeniOlay('nes',1.2,.3+rast(U.t|0)*.45,HY+.03+rast((U.t|0)+5)*.02,3)];if(U.mod==='oyna'){U.g+=d;if(U.bek){U.bek-=d;if(U.bek<=0){U.bek=0;bitir()}}else if(U.g>11.2)bitir()}if(U.mod==='bitti')U.gir+=d*1.25;if(Math.abs(KB.p-OY)<.002||!(U.kare_=(U.kare_||0)+1&3))oyunCiz(d)}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
