'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kafatası (kapak, av sayfası)", "Didier Descouens, Wikimedia Commons, CC BY-SA 4.0"], ["İskelet, yandan (kapak, yüzme)", "3blindMies, Wikimedia Commons, CC BY-SA 4.0"], ["Chicago’daki iskelet", "Gage Skidmore, Wikimedia Commons, CC BY-SA 4.0"], ["Sırt kemikleri", "Ryan Somma from Occoquan, USA, Wikimedia Commons, CC BY 2.0"], ["Burun ucu", "Bramfab, Wikimedia Commons, CC BY-SA 4.0"], ["İlk kemiklerin çizimi", "Ernst Stromer, Wikimedia Commons, kamu malı"], ["İskelet, önden", "Didier Descouens, Wikimedia Commons, CC BY-SA 4.0"], ["Yeni türün çizimi", "Connor Ashbridge, Wikimedia Commons, CC BY 4.0"], ["Nehirdeki yaşam, çizim", "ABelov2014, Wikimedia Commons, CC BY 3.0"], ["Japonya’daki iskelet", "★Kumiko★, Wikimedia Commons, CC BY-SA 2.0"], ["Fukui’deki iskelet", "Palaeotaku, Wikimedia Commons, CC BY 4.0"]],OY=5,NOT='';
const HRF=[...'SPINOSAURUS'].map((u,i)=>`<i style="--i:${Math.abs(i-5)};left:${(4.5+8.02*i).toFixed(2)}%;background-position:${i*10}% 0;--r:${((i-5)*1.45).toFixed(2)}deg"></i>`).join('');
const S=[
['kapak',`<h1 aria-label="Spinosaurus"><span class="tam">${HRF}</span></h1><div class="alt"><p>Bilinen en uzun etçil dinozor en çok balık yiyordu.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>`,'x',''],
['boy','<h2>T. rex’ten daha uzundu</h2><p>Boyu <b>14 metreyi</b> bulabiliyordu. Chicago’daki bu iskeletin yanında ziyaretçilere ve arkadaki file bak.</p><p>T. rex yine de ondan <b>daha ağırdı</b>. Spinosaurus uzun ve alçak gövdeliydi.</p>','a',''],
['yelken','<h2>Sırtında insan boyunda kemikler</h2><p>Omurgasından yukarı uzanan kemiklerin en uzunu <b>1 metre 65 santim</b>. Üstleri deriyle kaplıydı ve yelken gibi duruyordu.</p><p>Ne işe yaradığı kesin bilinmiyor. En güçlü tahmin <b>gösteriş</b>: rakibini korkutmak, eşini etkilemek.</p>','a',''],
['kafa','<h2>Kafası timsahı andırıyor</h2><p>Öteki etçil dinozorların dişi bıçak gibi yassıydı. Onunki <b>koni gibi sivri</b>, tam kaygan balığı tutmalık.</p><p>Yine de yalnız balık yemiyordu. Karada bulduğunu da <b>kaçırmazdı</b>.</p>','a',''],
['burun','<h2>Burnunun ucu delik deşik</h2><p>Timsahların ağzında da böyle delikler var. İçlerindeki sinirler <b>sudaki en ufak kıpırtıyı</b> hissediyor.</p><p>Bilim insanlarına göre Spinosaurus da burnunu suya değdirip <b>balığı görmeden</b> bulmuş olabilir.</p>','a',''],
['oyun','','say','avda'],
['bomba','<h2>İlk kemikler bombayla yok oldu</h2><p>1912’de Mısır’da bulundular ve Münih’te bir müzeye kondular. Kemikleri inceleyen Ernst Stromer, savaş çıkınca taşınmalarını istedi. <b>Müdür izin vermedi.</b></p><p>1944’te müze bombalandı. Geriye <b>bu çizimler</b> ve birkaç fotoğraf kaldı.</p>','a',''],
['adam','<h2>Aranan kişi: bıyıklı bir adam</h2><p>Araştırmacı Nizar Ibrahim, 2008’de Fas’ta birinden bir kutu kemik aldı. Sonra aynı iskeletin kalanını <b>İtalya’da bir müzede</b> gördü.</p><p>Satıcının adını bilmiyordu. Tek hatırladığı bıyığı ve beyaz giysisiydi. Umudunu kestiği gün bir kafede otururken <b>adam önünden geçti</b>.</p>','a',''],
['yuzme','<h2>Yüzüyor muydu?</h2><p>2020’de kuyruğu bulundu. Yassı ve yüksekti, <b>kürek gibiydi</b>. Bir ekip suya dalıp avlandığını söyledi.</p><p>Başka bir ekip karşı çıktı: kötü bir yüzücüydü, <b>balıkçıl kuşu gibi</b> sığ suda bekliyordu. Tartışma sürüyor.</p>','a',''],
['yeni','<h2>2026’da yeni bir türü çıktı</h2><p>Nijer’de, çölün ortasında bulundu. Başında <b>kılıç gibi kıvrık</b> bir ibik taşıyordu.</p><p>Yaşadığı yer o çağda bile denizden en az <b>500 kilometre</b> içerideydi. Demek ki nehir kıyısında da rahattı.</p>','a',''],
['nehir','<h2>Balıklar da devdi</h2><p>95 milyon yıl önce Sahra’nın kuzeyi <b>nehirler ve bataklıklarla</b> kaplıydı. Suda metrelerce uzunlukta, testere burunlu balıklar yüzüyordu.</p><p>Aynı yerde dev timsahlar ve T. rex kadar büyük <b>başka bir etçil</b> de yaşıyordu.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>T. rex’le dövüştü mü?</dt><dd>Hayır. T. rex, ondan yaklaşık 25 milyon yıl sonra ve başka bir kıtada yaşadı.</dd></div><div><dt>Kaç ayak üstünde yürürdü?</dt><dd>Bir ara dört denildi. Yeni hesaplar iki ayak diyor.</dd></div><div><dt>Adı ne demek?</dt><dd>Dikenli kertenkele.</dd></div><div><dt>Rengi nasıldı?</dt><dd>Bilinmiyor. Çizimlerdeki renkler tahmin.</dd></div></dl>','u',''],
['son','<h2>Hâlâ yarım bir hikâye</h2><p>Bugüne kadar <b>tek bir tam iskeleti</b> bile bulunmadı. Müzelerde gördüklerinin eksikleri tahminle tamamlandı.</p><p>Çölden çıkacak bir sonraki kemik her şeyi yine değiştirebilir.</p><div class="ikili"><button data-git="5">Balık avına dön</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: sırt dikenleri yükselir, aralarına deri gerilir */
const TAU=Math.PI*2,DN=9;
function diken(e,W,H){const D=[];for(let i=0;i<DN;i++){const u=i/(DN-1)*2-1,g=kad(0,1,(e-Math.abs(u)*.16)/.80),x0=W*(.5+u*.56),h=H*(1.34*g+.10*Math.sin(g*Math.PI)*(1-u*u)),x1=x0+u*W*.16*g;D.push({x0,x1,y:H+20-h,g})}return D}
const sark=(a,b,H)=>{const m=Math.max(a.g,b.g);return[(a.x1+b.x1)/2,(a.y+b.y)/2+H*(.13*(1-m)+.035)]};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}if(e<=.004){s.clipPath='inset(100% 0 0 0)';return}const D=diken(e,W,H),f=v=>v.toFixed(1);let p=`M${f(D[0].x0-W*.2)} ${H+30}L${f(D[0].x1-W*.25)} ${f(D[0].y+H*.05)}L${f(D[0].x1)} ${f(D[0].y)}`;for(let i=1;i<DN;i++){const q=sark(D[i-1],D[i],H);p+=`Q${f(q[0])} ${f(q[1])} ${f(D[i].x1)} ${f(D[i].y)}`}p+=`L${f(D[DN-1].x1+W*.25)} ${f(D[DN-1].y+H*.05)}L${f(D[DN-1].x0+W*.2)} ${H+30}Z`;s.clipPath=`path("${p}")`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const D=diken(e,W,H),so=1-kad(.66,.95,e);c.save();c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.moveTo(D[0].x1,D[0].y);for(let i=1;i<DN;i++){const q=sark(D[i-1],D[i],H);c.quadraticCurveTo(q[0],q[1],D[i].x1,D[i].y)}c.lineWidth=16;c.strokeStyle='rgba(8,26,22,.35)';c.stroke();c.lineWidth=6;c.strokeStyle='#ff6b57';c.stroke();
 if(so>0){c.globalAlpha=so;for(const d of D){const a=Math.atan2(d.y-H,d.x1-d.x0),px=-Math.sin(a),py=Math.cos(a),K=(u,l,r)=>{c.beginPath();c.moveTo(d.x0+px*u*1.5,H+20+py*u*1.5);c.lineTo(d.x1+px*u,d.y+py*u);c.quadraticCurveTo(d.x1+(d.x1-d.x0)*.02,d.y-l,d.x1-px*u,d.y-py*u);c.lineTo(d.x0-px*u*1.5,H+20-py*u*1.5);c.closePath();c.fillStyle=r;c.fill()};K(11,16,'#5d5242');K(8.5,13,'#efe4c8');c.beginPath();c.moveTo(d.x0+px*5,H+20);c.lineTo(d.x1+px*4,d.y+8);c.lineWidth=2.5;c.strokeStyle='rgba(120,100,74,.7)';c.stroke()}}c.restore()}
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
/* ---- ortak ---- */
S.forEach((s,i)=>{if(s[3])L[i].z.classList.add(s[3])});
/* ---- bulanık suda av: balık görünmez, yaydığı halkadan bulunur ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_=ad=>{const i=new Image();i.src='spino/'+ad+'.avif';return i},BG=R_('oyun'),UC=R_('g_ust'),AC=R_('g_alt');
const YN=$('#yn'),yaz=t=>{$('#ps').innerHTML=t},ILK=$('#ps').textContent;
const SEV=[{a:.95,v:.00022,g:210,h:850},{a:.72,v:.00036,g:240,h:980},{a:.5,v:.0005,g:270,h:1150}];
let ts=0,sev=0,bal=null,hal=[],sonH=0,vur=null,bit=0;
const yeniB=()=>{bal={x0:300+Math.random()*420,y0:1420+Math.random()*340,f:Math.random()*TAU,d:Math.random()<.5?1:-1}};
const yer_=t=>{const s=SEV[Math.min(2,sev)],f=bal.f+t*s.v*TAU*.5*bal.d;return{x:bal.x0+Math.cos(f)*s.g,y:bal.y0+Math.sin(f*1.6)*150,a:-Math.sin(f)*bal.d}};
const bas_=()=>{sev=0;hal=[];vur=null;bit=0;YN.hidden=true;yeniB();yaz(ILK)};yeniB();
const DEDI=['<b>Yakaladın.</b> Sıradaki balık daha hızlı.','<b>İki oldu.</b> Sonuncusu suda çok az iz bırakıyor.'];
const bas2=(x,y)=>{if(bit||vur)return;const t=performance.now(),b=yer_(t),o=Math.hypot(b.x-x,(b.y-y)*1.25)<165;vur={x:o?b.x:kos(150,930,x),y:o?b.y:kos(1120,2050,y),o,t,s:0,b};navigator.vibrate?.(o?[10,40,24]:10)};
$('#adm').addEventListener('click',e=>{const r=yol.getBoundingClientRect(),W=r.width,H=r.height,k=Math.max(W/1080,H/2340);if(!e.clientX&&!e.clientY){const b=yer_(performance.now());return bas2(b.x,b.y)}bas2((e.clientX-r.left-(W-1080*k)/2)/k,(e.clientY-r.top-(H-2340*k)/2)/k)});YN.addEventListener('click',bas_);
/* kafatası: ağzın ortası (x,y), aci: alt çenenin kapanma açısı */
const MX=215,MY=590,HX=800,HY=362;
function kafa(c,x,y,b,don,ac){c.save();c.translate(x,y);c.rotate(don);c.scale(b,b);c.translate(-MX,-MY);c.save();c.translate(HX,HY);c.rotate(ac);c.translate(-HX,-HY);c.drawImage(AC,315,335);c.restore();c.drawImage(UC,80,75);c.restore()}
function balik(c,x,y,b,a,al){c.save();c.translate(x,y);c.rotate(a);c.scale(b,b);c.globalAlpha=al;c.fillStyle='#d9e6c4';c.beginPath();c.moveTo(-96,0);c.bezierCurveTo(-60,-44,40,-46,84,-8);c.lineTo(136,-44);c.quadraticCurveTo(118,0,136,44);c.lineTo(84,8);c.bezierCurveTo(40,46,-60,44,-96,0);c.fill();c.fillStyle='#4c6a4e';c.beginPath();c.moveTo(-96,0);c.bezierCurveTo(-60,-44,40,-46,84,-8);c.lineTo(136,-44);c.quadraticCurveTo(120,-16,122,-6);c.bezierCurveTo(60,-14,-40,-16,-96,0);c.fill();c.fillStyle='#10201c';c.beginPath();c.arc(-64,-8,6,0,TAU);c.fill();c.restore()}
const SUY=980;
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth||!UC.naturalWidth||!AC.naturalWidth)return;ts=z;if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 const c=c2,k=Math.max(W/1080,H/2340);c.setTransform(d*k,0,0,d*k,d*(W-1080*k)/2,d*(H-2340*k)/2);c.drawImage(BG,0,0);
 const s=SEV[Math.min(2,sev)],b=yer_(z);if(!bit&&!vur&&z-sonH>s.h){sonH=z;hal.push({x:b.x,y:b.y,t:z,a:s.a,r:1})}
 hal=hal.filter(q=>z-q.t<2300);c.lineCap='round';for(const q of hal)for(let j=0;j<3;j++){const t=(z-q.t)/2300-j*.13;if(t<=0)continue;const R=(20+230*t)*q.r,al=q.a*(1-t)*(1-t)*(j?0.65:1);c.lineWidth=10-6*t;c.strokeStyle=`rgba(232,246,196,${al.toFixed(3)})`;c.beginPath();c.ellipse(q.x,q.y,R,R*.42,0,0,TAU);c.stroke();c.lineWidth=5;c.strokeStyle=`rgba(10,30,24,${(al*.6).toFixed(3)})`;c.beginPath();c.ellipse(q.x,q.y+7,R,R*.42,0,0,TAU);c.stroke()}
 const RX=430,RY=SUY+20,nef=Math.sin(z/900);let x=RX,y=RY+nef*8,don=.02+nef*.012,ac=.02,dal=0,tut=0;
 if(vur){const t=z-vur.t,i=kos(0,1,t/190),g=kad(190,300,t),cik_=kad(520,1150,t);const q=i*i;x=RX+(vur.x-RX)*q;y=RY+(vur.y-RY)*q;don=-.10*q;ac=.02+.40*g;if(t>190&&!vur.s){vur.s=1;for(let j=0;j<2;j++)hal.push({x:vur.x,y:vur.y,t:z+j*120,a:.9,r:1.5})}
  if(cik_>0){x=vur.x+(RX-vur.x)*cik_;y=vur.y+(RY-40-vur.y)*cik_;don=-.10+.12*cik_;ac=vur.o?.36:.42-.40*kad(.4,1,cik_)}dal=t>90&&cik_<.75?1:0;tut=vur.o&&t>190;
  if(t>(vur.o?1900:1200)){if(vur.o){sev++;if(sev>=3){bit=1;yaz('<b>Üç balığı da görmeden buldun.</b> Burnunu suya değdirip bekleyen bir Spinosaurus da belki tam böyle avlanıyordu.');YN.hidden=false}else yaz(DEDI[sev-1]);yeniB()}else yaz('Kaçırdın. Halkaların <b>tam ortasına</b> dokun.');vur=null;tut=0;dal=0;ac=.02}}
 const cz=()=>{if(tut)balik(c,x-8,y-44,1.25,.22+Math.sin(z/60)*.10*(1-kad(700,1700,z-vur.t)),1);kafa(c,x,y,.98,don,ac)};
 cz();const sy=vur&&dal?Math.max(SUY+30,vur.y-70):SUY+44;c.save();c.beginPath();c.rect(0,sy,1080,2340-sy);c.clip();c.globalAlpha=.62;c.drawImage(BG,0,0);c.restore();
 if(vur){const t=(z-vur.t-150)/600;if(t>0&&t<1){c.fillStyle=`rgba(236,248,214,${(.85*(1-t)).toFixed(3)})`;for(let j=0;j<26;j++){const a=-Math.PI*(j+.5)/26,v=260+((j*73)%170);c.beginPath();c.arc(vur.x+Math.cos(a)*v*t,vur.y-50+Math.sin(a)*v*1.5*t+430*t*t,(10-(j%4)*2)*(1-t*.6),0,TAU);c.fill()}}}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&(sev||bit||vur))bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
