'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Osman Köycü"], ["Sokak", "Nihal Demirci"], ["Kule", "Nedim Vural"], ["Martılar", "Federico Scarionati"], ["Saray ve oyunun göğü", "ekrem osmanoglu"], ["Boğaz", "Ozgu Ozden"], ["Gece", "Fatih Beki"], ["Kız Kulesi", "Ibrahim Uzun"], ["Gece manzarası", "ERDi UĞURLU"], ["Vapur ve martılar", "Süheyl Burak"]],OY=4;
// [fotoğraf, yazı, yer (u: üst, a: alt), gölge]
const S=[
['kapak','<p>Derler ki bir adam bu kuleden uçup karşı kıtaya indi.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#fff0 60%,#2b1d1ce6 92%)'],
['sokak','<h2>Sokağın ucunda 1348</h2><p>Kuleyi Cenevizliler yaptı. Galata o zaman surlarla çevrili ayrı bir şehirdi.</p>','a','linear-gradient(#fff0 48%,#1f1512f0 80%)'],
['dev','<h2>63 metre taş</h2><p>Duvarları neredeyse 4 metre kalın. Yüzyıllarca şehrin en yüksek yapılarından biriydi.</p>','a','linear-gradient(#fff0 55%,#10221ef2 84%)'],
['marti','<h2>Kanatlı adam</h2><p>Evliya Çelebi anlatır: 1630’larda Hezarfen Ahmed Çelebi kartal kanatları yapmış. Önce Okmeydanı’nda, sert rüzgârda defalarca denemiş. Sonra bu kuleye çıkmış.</p>','u','linear-gradient(#5b4a1fd9,#5b4a1f00 44%)'],
['oyun','','a',''],
['saray','<h2>Padişah izliyordu</h2><p>Hikâyeye göre IV. Murad uçuşu Sarayburnu’ndan seyretmiş. Hezarfen’e bir kese altın vermiş, sonra da “bu adamdan korkulur” diye onu Cezayir’e sürmüş.</p>','u','linear-gradient(#6d3a14d0,#6d3a1400 50%)'],
['bogaz','<h2>Gerçekten uçtu mu?</h2><p>Bunu yazan tek kişi Evliya Çelebi. Kuleden Üsküdar’daki Doğancılar’a 3.200 metre var. Bugünün iyi bir yelken kanadı bile düz havada yolun yarısı civarında suya inerdi. Karşıya varmak için yükselen hava lazım.</p>','a','linear-gradient(#fff0 38%,#071a38f0 72%)'],
['gece','<h2>Zindan, sonra yangın kulesi</h2><p>Kule bir ara zindan oldu. 1717’den sonra gözcüler şehirde yangın var mı diye buradan baktı. 1875’te fırtına külahını yıktı, bugünkü külah 1960’larda kondu.</p>','a','linear-gradient(#0000 50%,#0b0703f5 78%)'],
['kiz','<h2>Karşı kıyıdaki sevgili</h2><p class="dar">İstanbul’da bir efsane anlatılır: Galata Kulesi, Kız Kulesi’ne âşıktır. Mektuplarını da uçarken Hezarfen götürmüş.</p>','u','linear-gradient(#10212eea,#10212e00 52%)'],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Hezarfen ne demek?</dt><dd>Bin fen bilen, yani elinden her iş gelen kişi.</dd></div><div><dt>Neden tam buraya yapıldı?</dt><dd>Buradan Haliç de Boğaz da görünür. Gelen gemiler uzaktan fark edilirdi.</dd></div><div><dt>Tepesine çıkılıyor mu?</dt><dd>Evet, kule bugün müze.</dd></div></dl>','u','linear-gradient(#0a1024f2,#0a1024d0 40%,#0a102400 58%)'],
['son','<h2>Bir daha uç</h2><div class="ikili"><button data-git="4">Kuleye çık</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#fff0 55%,#1b2038e8 88%)']];
const sah=$('#sahne'),yol=$('#yol'),yz=$('#yazi'),L=[],A=[],KC=$('#kus'),kx=KC.getContext('2d');
S.forEach(([f,h,yer,g],i)=>{
  const z=document.createElement('div'),t=document.createElement('article');z.className='z';let m;
  if(i===OY){m=document.createElement('canvas');m.id='oyun'}else{m=new Image;m.alt=''}
  z.append(m);if(g)z.style.setProperty('--g',g);
  if(!i){const h1=document.createElement('h1'),k=new Image;h1.textContent='Galata';k.src='galata/kule.avif';k.alt='';k.className='on';z.append(h1,k);z.classList.add('kap')}
  sah.append(z);L.push({z,m,f,g});yol.append(document.createElement('i'));
  t.className=yer;t.innerHTML=i===OY?$('#oyunyazi').innerHTML:`<div>${h}</div>`;yz.append(t);A.push(t)});
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),yum=t=>t*t*(3-2*t);let son=-1;
const rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
/* martı: gövde ve iki kanat. k: kanat çırpma (-1..1) */
function marti(c,x,y,s,k,d=0){
  const co=Math.cos(d)*s,si=Math.sin(d)*s,P=(a,b)=>[x+a*co-b*si,y+a*si+b*co],m=(a,b)=>c.moveTo(...P(a,b)),q=(a,b,e,f)=>c.quadraticCurveTo(...P(a,b),...P(e,f));
  const u=-.34*k,v=.1-.5*k;
  m(-.09,.02);q(-.3,-.16+u,-.52,-.1+u);q(-.78,-.04+(u+v)/2,-1,.12+v);q(-.72,.1+(u+v)/2,-.5,.06+u);q(-.28,.05+u*.7,-.1,.13);
  q(-.06,.22,0,.24);q(.06,.22,.1,.13);q(.28,.05+u*.7,.5,.06+u);q(.72,.1+(u+v)/2,1,.12+v);q(.78,-.04+(u+v)/2,.52,-.1+u);q(.3,-.16+u,.09,.02);q(.05,-.1,0,-.11);q(-.05,-.1,-.09,.02);c.closePath()}
/* geçiş: martılar yeni sahneyi aşağıdan yukarı taşır. Sahne sürünün arkasında ve kanatların içinde görünür */
const SR=Array.from({length:46},(_,i)=>({x:rast(i),y:rast(i+90),s:.5+rast(i+40)*.9,h:rast(i+7),d:rast(i+3)-.5})),ON=Array.from({length:14},(_,i)=>({x:rast(i+200),y:rast(i+230),s:.3+rast(i+260)*.7,h:rast(i+9)}));
let kW=0,kH=0,kd=1,temiz=true;
function kapla(m,W,H){const w=m.naturalWidth||m.width,h=m.naturalHeight||m.height;if(!w)return;const o=Math.max(W/w,H/h);kx.drawImage(m,(W-w*o)/2,(H-h*o)/2,w*o,h*o)}
function suru(e,i){
  const W=kW,H=kH,t=performance.now()/1000;kx.setTransform(kd,0,0,kd,0,0);kx.clearRect(0,0,W,H);if(!e){temiz=true;return}temiz=false;
  const b=W*.3,on=H+b*1.1-(H+b*2.6)*e,z=L[i];
  kx.save();kx.beginPath();kx.moveTo(0,on+b*.16);kx.lineTo(0,H*3);kx.lineTo(W,H*3);kx.lineTo(W,on+b*.16);kx.closePath();
  SR.forEach(r=>{const y=on+b*(r.y*.95-.5);marti(kx,((r.x*1.3-.15)+Math.sin(t*.7+r.h*6)*.02)*W,y,b*r.s,Math.sin(t*(7+r.h*3)+r.h*9)*.62,r.d*.5)});
  kx.clip();kapla(z.m,W,H);
  if(z.g){kx.globalAlpha=1;kx.fillStyle=z.gr||(z.gr=grad(z.g,H));kx.fillRect(0,0,W,H)}
  kx.restore();
  kx.fillStyle='#1d2030';kx.beginPath();ON.forEach(r=>marti(kx,((r.x*1.2-.1)+(e-.5)*.24*(r.h-.5))*W,on-b*(.2+r.y*2.1),b*.42*r.s,Math.sin(t*(8+r.h*4)+r.h*9)*.7,(r.h-.5)*.4));kx.fill();
}
function grad(g,H){const l=kx.createLinearGradient(0,0,0,H),d=[...g.matchAll(/#([0-9a-f]{3,8})(?:\s+([\d.]+)%)?/gi)];d.forEach((r,j)=>l.addColorStop(r[2]?r[2]/100:j?1:0,'#'+r[1]));return l}
let hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,p=yol.scrollTop/H,n=Math.floor(p+1e-4),e=sin(0,1,p-n),gec=e>.001;
  if(gec)suru(e,n+1);else if(!temiz)suru(0,0);
  if(p===KB.p)return;KB.p=p;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`galata/${l.f}.avif`;l.z.style.visibility=i===n?'visible':'hidden'});
  L[n].m.style.transform=`scale(${1+.05*e})`;
  A.forEach((a,i)=>{const d=Math.abs(p-i),ac=d<.5;a.style.visibility=ac?'visible':'hidden';if(ac)a.style.opacity=1-sin(0,1,(d-.06)/.3)});
  const s=Math.round(p);if(s!==son){son=s;A.forEach((a,i)=>{a.classList.toggle('on',i===s);a.inert=i!==s});hazir(s)}
}
function olc(){kd=Math.min(2,devicePixelRatio||1);kW=yol.clientWidth;kH=yol.clientHeight;KC.width=kW*kd;KC.height=kH*kd;L.forEach(l=>l.gr=0);KB.p=-1}
olc();addEventListener('resize',olc);
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h2>Fotoğraflar</h2><p>Hepsi Unsplash’ten. Kapakta kule ayrı katmana alındı, uçuştaki siluetler kodla çizildi. Saray fotoğrafındaki kule Topkapı’nın Adalet Kulesi.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
/* ---- uçuş: basılı tut = burnu kaldır, bırak = dal. Martıların döndüğü yerde hava yükselir ---- */
const O=L[OY].m,ox=O.getContext('2d'),GOK=new Image;GOK.src='galata/gok.avif';
const U=KB.u={mod:'bekle',x:0,h:98,v:72,a:0,bas:false,t:0,en:0},HED=3200,KIY=2960,YER=14;
// [x, yükseklik, yarıçap, güç]
const HAVA=[[430,92,112,38],[880,128,100,38],[1330,92,86,38],[1760,140,84,38],[2190,98,80,38],[2620,128,78,38]];
let gW=0,gH=0,gd=1,px=1,py=2,uf=0;
const isik='#ffcf8a',koyu='#231c2c';
function golc(){gd=Math.min(2,devicePixelRatio||1);gW=yol.clientWidth;gH=yol.clientHeight;O.width=gW*gd;O.height=gH*gd;px=gW/430;uf=gH*.74;py=(uf-gH*.13)/265;sehirler=null}
/* siluetler bir kez çizilir, sonra resim gibi kaydırılır */
let sehirler;
function tuval(w,h){const c=document.createElement('canvas');c.width=w*gd;c.height=h*gd;const x=c.getContext('2d');x.scale(gd,gd);return[c,x]}
function cami(c,x,y,s,min=2){c.beginPath();c.rect(x-s*.5,y-s*.34,s,s*.34);c.ellipse(x,y-s*.34,s*.33,s*.36,0,Math.PI,0);c.ellipse(x-s*.36,y-s*.26,s*.15,s*.17,0,Math.PI,0);c.ellipse(x+s*.36,y-s*.26,s*.15,s*.17,0,Math.PI,0);c.rect(x-.7,y-s*.84,1.4,s*.2);c.fill();
  for(let i=0;i<min;i++){const m=x+(i%2?1:-1)*s*(.6+(i>1?.22:0)),w=s*.036,h=s*(i>1?.95:1.12);c.beginPath();c.rect(m-w,y-h*.86,w*2,h*.86);c.rect(m-w*2,y-h*.62,w*4,s*.03);c.moveTo(m-w*1.2,y-h*.86);c.lineTo(m,y-h*1.08);c.lineTo(m+w*1.2,y-h*.86);c.fill()}}
function evler(c,x0,x1,y,h,t){for(let x=x0,i=0;x<x1;i++){const w=7+rast(i+t)*13,b=h*(.45+rast(i*3+t)*.55);c.fillRect(x,y-b,w+.6,b+4);if(rast(i*5+t)>.45){c.beginPath();c.moveTo(x-1,y-b);c.lineTo(x+w/2,y-b-4-rast(i+t)*3);c.lineTo(x+w+1,y-b);c.fill()}if(rast(i*7+t)>.8)c.fillRect(x+w*.7,y-b-7,1.6,7);x+=w}}
function kuleCiz(c,x,y,h){const w=h*.128;c.beginPath();c.moveTo(x-w*1.06,y);c.lineTo(x-w,y-h*.66);c.lineTo(x-w*1.14,y-h*.68);c.lineTo(x-w*1.14,y-h*.71);c.lineTo(x-w*.93,y-h*.715);c.lineTo(x-w*.93,y-h*.76);c.lineTo(x-w*1.02,y-h*.765);c.lineTo(x,y-h*.985);c.lineTo(x+w*1.02,y-h*.765);c.lineTo(x+w*.93,y-h*.76);c.lineTo(x+w*.93,y-h*.715);c.lineTo(x+w*1.14,y-h*.71);c.lineTo(x+w*1.14,y-h*.68);c.lineTo(x+w,y-h*.66);c.lineTo(x+w*1.06,y);c.fill();c.fillRect(x-.8,y-h*1.06,1.6,h*.09);
  c.fillStyle='#ffb765';for(let i=-2;i<3;i++){c.beginPath();c.ellipse(x+i*w*.38,y-h*.6,w*.11,h*.028,0,Math.PI,0);c.rect(x+i*w*.38-w*.11,y-h*.6,w*.22,h*.022);c.fill()}}
function kizCiz(c,x,y,s){c.beginPath();c.ellipse(x,y+1,s*.62,s*.1,0,Math.PI,0);c.rect(x-s*.42,y-s*.26,s*.84,s*.24);c.rect(x-s*.17,y-s*.78,s*.34,s*.6);c.rect(x-s*.22,y-s*.8,s*.44,s*.04);c.rect(x-s*.12,y-s*.95,s*.24,s*.16);c.ellipse(x,y-s*.95,s*.14,s*.15,0,Math.PI,0);c.rect(x-.7,y-s*1.4,1.4,s*.36);c.fill();c.fillStyle='#ffb765';c.fillRect(x-s*.04,y-s*.62,s*.08,s*.1)}
function sehirKur(){
  // uzak tepeler (Üsküdar tarafı, sisin içinde)
  const uz=tuval(gW*1.7,130),c=uz[1];c.fillStyle='#8a4a48';c.beginPath();c.moveTo(0,130);for(let x=0;x<=gW*1.7;x+=8)c.lineTo(x,96-26*Math.sin(x/170+1)-13*Math.sin(x/61)-4*Math.sin(x/19));c.lineTo(gW*1.7,130);c.fill();[[.2,34],[.62,42],[1.05,38],[1.4,46]].forEach(([a,s],i)=>cami(c,gW*a,102-20*Math.sin(gW*a/170+1),s,2));
  // Galata yakası
  const gw=390*px,gl=tuval(gw,py*106+30),g=gl[1],gy=py*106+30;g.fillStyle=koyu;
  g.beginPath();g.moveTo(0,gy);g.lineTo(0,gy-py*36);g.quadraticCurveTo(170*px,gy-py*40,240*px,gy-py*18);g.quadraticCurveTo(290*px,gy-py*4,360*px,gy);g.fill();
  for(let i=0;i<7;i++)evler(g,-8+i*3,(200+i*22)*px,gy-py*(33-i*5.2),20-i*.6,i*31);
  g.fillStyle=koyu;kuleCiz(g,152*px,gy-py*30,py*68);
  // Üsküdar yakası
  const uw=560*px,us=tuval(uw,150),u=us[1];u.fillStyle=koyu;u.beginPath();u.moveTo(0,150);u.quadraticCurveTo(26*px,146-py*6,70*px,150-py*YER);u.lineTo(uw,150-py*(YER+20));u.lineTo(uw,150);u.fill();
  evler(u,60*px,214*px,150-py*8,24,400);evler(u,300*px,uw,150-py*16,28,460);evler(u,330*px,uw,150-py*8,24,480);cami(u,150*px,150-py*9,62,2);cami(u,430*px,150-py*18,74,4);
  sehirler={uz:uz[0],gl:gl[0],us:us[0],gy,gw,uw}
}
/* kartal kanatlı adam; sola bakmaz, hep doğuya uçar. k: kanat açıklığı titreşimi */
function adam(c,x,y,a,k,s){
  c.save();c.translate(x,y);c.rotate(-a);c.scale(s,s);
  const kanat=(oy,renk,kis)=>{c.save();c.scale(1,oy);c.fillStyle=renk;c.beginPath();c.moveTo(11,-2);c.quadraticCurveTo(4,-17-k*3,-13,-35-k*7);c.quadraticCurveTo(-20,-42-k*8,-30,-45-k*9);
    // açık tüyler: arka kenar boyunca
    const T=[[-37,-41],[-30,-37],[-39,-33],[-29,-30],[-38,-25],[-27,-23],[-35,-17],[-24,-16],[-31,-9.500],[-20,-9.500],[-25,-3.500],[-13,-3]];T.forEach(([p,q],i)=>c.lineTo(p*kis,q-k*(i<4?8:i<8?4:1.4)));c.quadraticCurveTo(-4,1,11,-2);c.fill();
    c.strokeStyle='#ffc98a66';c.lineWidth=.9;c.beginPath();c.moveTo(11,-2);c.quadraticCurveTo(4,-17-k*3,-13,-35-k*7);c.quadraticCurveTo(-20,-42-k*8,-30,-45-k*9);c.stroke();c.restore()};
  kanat(.62,'#4a3036',.92);
  // gövde: kaftan, kuşak, sarık
  c.fillStyle='#7d2f2a';c.beginPath();c.moveTo(18,-2.500);c.quadraticCurveTo(6,-7.500,-12,-4.500);c.quadraticCurveTo(-30,-4,-47,-1+k*3);c.lineTo(-52,-3+k*4);c.lineTo(-53,1.500+k*4);c.lineTo(-45,2.500+k*3);c.lineTo(-54,5+k*4);c.lineTo(-52,8+k*4);c.quadraticCurveTo(-34,8,-14,7);c.quadraticCurveTo(14,6,18,-2.500);c.fill();
  c.fillStyle='#c98f6a';c.beginPath();c.arc(20.500,-3.500,3.900,0,7);c.fill();c.fillStyle='#e8d6bd';c.beginPath();c.ellipse(20,-6.700,4.900,2.900,-.12,0,7);c.fill();c.fillStyle='#b8402f';c.beginPath();c.ellipse(20.500,-9.200,2.100,1.700,0,0,7);c.fill();
  c.fillStyle='#e9b45c';c.fillRect(-9,-5,3.400,12);
  kanat(-.9,'#2a1d29',1);
  c.restore()}
function oyunCiz(){
  if(!sehirler)sehirKur();
  const c=ox,W=gW,H=gH,t=performance.now()/1000,cam=U.x-118*(430/430),X=m=>(m-cam)*px,Y=h=>uf-h*py;c.setTransform(gd,0,0,gd,0,0);
  // gökyüzü: gerçek fotoğraf, ufka doğru aydınlanır
  if(GOK.naturalWidth){const o=Math.max((W*1.18)/GOK.naturalWidth,uf/GOK.naturalHeight),w=GOK.naturalWidth*o,h=GOK.naturalHeight*o;c.drawImage(GOK,-(w-W)*sin(0,1,.15+U.x/HED*.7),uf-h,w,h)}else{c.fillStyle='#d98a55';c.fillRect(0,0,W,uf)}
  let g=c.createLinearGradient(0,0,0,uf);g.addColorStop(0,'#2b2a57cc');g.addColorStop(.42,'#7a3f5c66');g.addColorStop(.8,'#ff9a5230');g.addColorStop(1,'#ffd39a99');c.fillStyle=g;c.fillRect(0,0,W,uf);
  const gx=W*(.86-.16*U.x/HED),gy2=uf-30-26*U.x/HED;g=c.createRadialGradient(gx,gy2,4,gx,gy2,W*.62);g.addColorStop(0,'#fff3cfee');g.addColorStop(.08,'#ffe0a0b0');g.addColorStop(.4,'#ffb46a3c');g.addColorStop(1,'#ffb46a00');c.fillStyle=g;c.fillRect(0,0,W,uf);c.fillStyle='#fff6dd';c.beginPath();c.arc(gx,gy2,21,0,7);c.fill();
  c.globalAlpha=.62;c.drawImage(sehirler.uz,-(W*.7)*U.x/HED,uf-128,W*1.7,130);c.globalAlpha=1;
  // deniz ve güneş yolu
  g=c.createLinearGradient(0,uf,0,H);g.addColorStop(0,'#f0a368');g.addColorStop(.16,'#a4595a');g.addColorStop(.55,'#4a2f4b');g.addColorStop(1,'#1f1a33');c.fillStyle=g;c.fillRect(0,uf,W,H-uf);
  for(let i=0;i<120;i++){const q=rast(i),d=q*q,yy=uf+2+d*(H-uf),gen=8+d*70,sv=(rast(i+500)-.5)*2,yol2=i<74;let xx=yol2?gx+sv*(9+d*96):((rast(i+800)*W*1.4-(cam*px*(.25+d*.9)))%(W*1.4)+W*1.4)%(W*1.4)-W*.2;const par=.5+.5*Math.sin(t*(1.6+rast(i+60)*2.4)+i);c.globalAlpha=par*(yol2?.8-d*.4:.22);c.fillStyle=yol2?'#ffe2ac':'#ffc79a';c.fillRect(xx-gen/2,yy,gen*(.5+par*.5),1+d*2.2)}c.globalAlpha=1;
  // Galata, Üsküdar, Kız Kulesi ve suya düşen gölgeleri
  const yans=(im,x,w,h)=>{if(x>W||x+w<0)return;c.save();c.globalAlpha=.34;c.translate(0,uf+1);c.scale(1,-.55);c.drawImage(im,x,-h,w,h);c.restore();c.drawImage(im,x,uf-h+2,w,h)};
  yans(sehirler.gl,X(-152),sehirler.gw,sehirler.gy);yans(sehirler.us,X(KIY),sehirler.uw,150);
  const kz=X(2790);if(kz>-60&&kz<W+60){c.fillStyle=koyu;c.save();c.globalAlpha=.34;c.translate(0,uf+4);c.scale(1,-.55);kizCiz(c,kz,0,46);c.restore();c.fillStyle=koyu;kizCiz(c,kz,uf+4,46)}
  // yelkenliler
  [[640,.9],[1130,1.25],[1560,.8],[2060,1.15],[2460,.95]].forEach(([m,s],i)=>{const x=X(m+t*3),y=uf+16+i%3*13+Math.sin(t*1.2+i)*1.2;if(x<-60||x>W+60)return;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#2a1c2b';c.beginPath();c.moveTo(-22,-4);c.quadraticCurveTo(-18,5,0,5);c.quadraticCurveTo(18,5,25,-6);c.lineTo(-22,-4);c.moveTo(-5,-4);c.lineTo(-4,-39);c.quadraticCurveTo(17,-26,18,-7);c.lineTo(-5,-6);c.moveTo(-7,-5);c.lineTo(-7,-33);c.quadraticCurveTo(-18,-20,-19,-6);c.fill();c.globalAlpha=.22;c.fillRect(-18,6,38,2);c.fillRect(-11,11,24,2);c.restore()});
  // yükselen hava: dönen martılar
  HAVA.forEach(([m,h,r],i)=>{const x=X(m),y=Y(h);if(x<-150||x>W+150)return;
    for(let j=0;j<8;j++){const f=((t*.42+j/8)%1),yy=y+(.5-f)*r*py*1.7,xx=x+(rast(i*9+j)-.5)*r*px*1.3;c.globalAlpha=Math.sin(f*Math.PI)*.2;c.strokeStyle='#fff0d2';c.lineWidth=3.200;c.lineCap='round';c.beginPath();c.moveTo(xx,yy+26);c.bezierCurveTo(xx+13,yy+12,xx-13,yy-4,xx+2,yy-20);c.stroke()}c.globalAlpha=1;
    c.fillStyle='#2b2130';for(let j=0;j<7;j++){const f=t*1.25+j*.9,yy=y+(j-3)*r*py*.22;c.beginPath();marti(c,x+Math.cos(f)*r*px*.62,yy+Math.sin(f)*9,9+3.4*Math.sin(f),Math.sin(t*5+j*2)*.32,Math.sin(f)*.3);c.fill()}});
  if(U.mod==='sicra'){const s=U.sic;c.strokeStyle='#ffe9cc';for(let i=0;i<16;i++){const a=-Math.PI*(.12+.76*rast(i)),v=30+rast(i+20)*70,q=Math.min(1.4,s);c.globalAlpha=sin(0,1,1.1-q);c.lineWidth=2.200;const x=X(U.x)+Math.cos(a)*v*q,y=uf+14+Math.sin(a)*v*q*1.7+92*q*q;c.beginPath();c.moveTo(x,y);c.lineTo(x-Math.cos(a)*6,y-Math.sin(a)*8);c.stroke()}for(let i=0;i<3;i++){const q=s-i*.22;if(q<0)continue;c.globalAlpha=sin(0,.8,.9-q*.6);c.beginPath();c.ellipse(X(U.x),uf+16,16+q*62,3+q*11,0,0,7);c.stroke()}c.globalAlpha=1;
    c.fillStyle='#e8d6bd';c.beginPath();c.ellipse(X(U.x),uf+15+Math.sin(t*2.2)*1.6,5.600,3.600,0,0,7);c.fill();c.fillStyle='#b8402f';c.beginPath();c.ellipse(X(U.x),uf+11.500+Math.sin(t*2.2)*1.6,2.400,2,0,0,7);c.fill()}
  else adam(c,X(U.x),Y(U.h)-(U.mod==='bekle'?6:0),U.a,U.mod==='indi'?.1:Math.sin(t*2.300)*.22+(U.bas?.55:-.25)+(U.kal||0)*.5,W/390*1.2);
}
/* fizik: hız ile yükseklik birbirine döner, hava durmadan biraz enerji yer */
const G=47;
function adim(d){
  U.t+=d;const hiz=U.v,hed=U.bas?.44:-.4,dur=sin(0,1,(hiz-40)/20);U.a+=((U.bas?hed*dur-.42*(1-dur):hed)-U.a)*Math.min(1,d*3.200);
  let kal=0;for(const[m,h,r,g]of HAVA){const u=Math.hypot(U.x-m,(U.h-h)*1.12)/r;if(u<1)kal=Math.max(kal,g*(1-u*u))}U.kal=kal/38;
  U.v+=(-G*Math.sin(U.a)-.0006*hiz*hiz*(1+(64/hiz)**6))*d;U.v=sin(30,132,U.v);if(U.v<46)U.h-=(46-U.v)*2.2*d;U.x+=U.v*Math.cos(U.a)*d;U.h+=(U.v*Math.sin(U.a)+kal)*d;
  if(U.h>258){U.h=258;U.a=Math.min(U.a,0)}
  if(U.x>=KIY+20&&U.h<=YER+4||U.x>=HED)return bitir(true);if(U.h<=0)bitir(U.x>=KIY)}
function bitir(ok){U.mod=ok?'indi':'sicra';U.sic=0;U.bas=false;const eski=U.en;U.en=Math.max(U.en,ok?HED:U.x);try{localStorage.setItem('galata-en',U.en)}catch(e){}
  if(ok){U.h=YER+34;U.a=0;U.x=Math.min(U.x,HED)}else U.h=0;
  const kalan=Math.max(10,Math.round((HED-U.x)/10)*10).toLocaleString('tr-TR'),K=A[OY];K.dataset.mod=ok?'indi':'dustu';$('.sonuc h2',K).textContent=ok?'Üsküdar’dasın!':`${kalan} metre kaldı`;
  $('.sonuc p',K).textContent=ok?`Boğaz’ı ${Math.round(U.t)} saniyede geçtin. Hezarfen de hikâyede tam buraya, Doğancılar’a iner.`:U.x<eski-20?(eski>=HED?'Boğaz’a düştün. Ama daha önce karşıya varmıştın.':`Boğaz’a düştün. En iyi uçuşun ${(Math.round(eski/10)*10).toLocaleString('tr-TR')} metre.`):'Boğaz’a düştün. Martıların döndüğü yerde hava yükselir, aralarından geçmeye bak.';
  setTimeout(()=>{$('#tut').hidden=true;yol.style.overflowY=''},300)}
function basla(){Object.assign(U,{mod:'ucus',x:0,h:98,v:74,a:.1,bas:false,t:0});A[OY].dataset.mod='ucus';$('#tut').hidden=false;yol.style.overflowY='hidden'}
try{U.en=+localStorage.getItem('galata-en')||0}catch(e){}
A[OY].dataset.mod='bekle';A[OY].addEventListener('click',e=>{if(e.target.closest('.uc'))basla()});
const tut=$('#tut'),bs=v=>e=>{e.preventDefault();U.bas=v};tut.onpointerdown=bs(true);tut.onpointerup=tut.onpointercancel=tut.onpointerleave=bs(false);tut.oncontextmenu=e=>e.preventDefault();
addEventListener('keydown',e=>{if(e.code==='Space'&&U.mod==='ucus'){e.preventDefault();U.bas=true}});addEventListener('keyup',e=>{if(e.code==='Space')U.bas=false});
hazir=s=>{if(s!==OY&&U.mod!=='bekle'){U.mod='bekle';U.x=0;U.h=98;U.a=0;U.v=74;U.kal=0;A[OY].dataset.mod='bekle';tut.hidden=true;yol.style.overflowY=''}};
golc();addEventListener('resize',golc);GOK.onload=oyunCiz;
let once=0;(function don(z){const d=Math.min(.04,(z-once)/1000||0);once=z;ciz();
  if(Math.abs(KB.p-OY)<1.02){if(U.mod==='ucus'&&!document.hidden){for(let i=0;i<2;i++)if(U.mod==='ucus')adim(d/2);const n=$('.sayac',A[OY]);n.textContent=Math.max(0,Math.round((HED-U.x)/10)*10).toLocaleString('tr-TR')+' m'}else if(U.mod==='sicra')U.sic+=d;oyunCiz()}
  requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
