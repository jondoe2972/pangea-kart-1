'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Üç pençeli tembel hayvan (kapak)", "Rafael Rodrigues Camargo, Wikimedia Commons, CC BY-SA 4.0"], ["Ağaçta tembel hayvan", "Thomas Galewski, iNaturalist, CC BY 4.0"], ["Dala asılı tembel hayvan", "Roger A. Morales-Flores, iNaturalist, CC BY 4.0"], ["Bambuların önünde tembel hayvan", "Joao Quental, iNaturalist, CC BY 4.0"], ["Yaprak yiyen tembel hayvan", "Irene, iNaturalist, CC0"], ["Yosunlu tüyler", "Bernard DUPONT from FRANCE, Wikimedia Commons, CC BY-SA 2.0"], ["Ağaç gövdesinde tembel hayvan", "Daniella Maraschiello, Wikimedia Commons, CC BY-SA 4.0"], ["Harpia kartalı", "Hugo Hulsberg, iNaturalist, CC0"], ["Yol geçen tembel hayvan", "Ian D. Keating, Wikimedia Commons, CC BY 2.0"], ["Baş aşağı duran tembel hayvan", "Brian Gratwicke, iNaturalist, CC BY 4.0"], ["Yeni doğmuş yavru ve annesi", "Aitor, iNaturalist, CC BY 4.0"], ["Dev tembel hayvan iskeleti", "Emőke Dénes, Wikimedia Commons, CC BY-SA 4.0"], ["Gülümser gibi duran tembel hayvan", "Nortondefeis, Wikimedia Commons, CC BY-SA 4.0"]],OY=2,NOT='Oyundaki sahne gerçek fotoğraflardan birleştirildi. Pençe ve tüyler de gerçek fotoğraftan kesildi.';
const S=[
['kapak','<h1 aria-label="Tembel hayvan"><i>Tembel</i><i>hayvan</i></h1><div class="alt"><p>Dünyanın en yavaş memelisi olan ve tam da bu yavaşlığı sayesinde yırtıcılardan saklanan ağaç canlısıdır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['yavas','<h2>Neden bu kadar yavaş?</h2><p>Tembel hayvan neredeyse yalnız yaprak yer. Yaprak çok az enerji verir. Bu yüzden vücudu <b>her hareketten tasarruf eder.</b></p><p>Yerde dakikada yaklaşık 2 metre gider. Kasları da aynı boydaki bir hayvandan beklenenin üçte biri kadardır.</p>','a',''],
['oyun','','gecek',''],
['yemek','<h2>Bir yaprağı haftalarca sindirir</h2><p>Yediği yaprak midesinde günlerce, bazen <b>haftalarca</b> kalır. Memeliler arasında sindirimi en yavaş hayvan odur.</p><p>Vücut sıcaklığı da bizimki gibi sabit durmaz. Gün içinde birkaç derece düşüp çıkar.</p>','a',''],
['yesil','<h2>Sırtında küçük bir orman var</h2><p>Tüylerindeki minik çatlaklarda <b>yosun</b> yetişir. Yeşil kürk onu yaprakların arasında gizler.</p><p>Kürkün içinde bir de güve yaşar. Bu güve türü yalnız tembel hayvanların üzerinde bulunur.</p>','a',''],
['iner','<h2>Haftada bir tuvalete iner</h2><p>Tembel hayvan yaklaşık haftada bir ağaçtan inip <b>yerde tuvaletini yapar.</b> Sonra yavaş yavaş geri tırmanır.</p><p>Neden yukarıdan bırakmadığını kimse kesin bilmiyor. Bilim insanlarının en az beş farklı açıklaması var.</p>','a',''],
['avci','<h2>En büyük düşmanı gökte</h2><p>Harpia kartalı tembel hayvanı ağaçtan <b>pençesiyle söküp alır.</b> Jaguar da onu avlar.</p><p>İkisi de avını gözüyle arar. Kıpırdamadan duran yeşil bir top ise yaprak yığını gibi görünür.</p>','a',''],
['yerde','<h2>Yerde yürüyemez, suda yüzer</h2><p>Arka bacakları gövdesini taşıyamaz. Yerdeyken pençelerini bir yere takıp <b>kendini sürükler.</b> Yol geçmek onun için çok tehlikelidir.</p><p>Suda ise şaşırtıcı derecede iyidir. Nehirleri yüzerek geçer ve karadakinden daha hızlıdır.</p>','a',''],
['uyku','<h2>Aslında o kadar uyumuyor</h2><p>Hayvanat bahçesindekiler günün büyük kısmını uyuyarak geçirir. Ormandakiler ise günde <b>8 ila 10 saat</b> uyur. Yani uykusu bizimkine yakındır.</p><p>Pençeleri kanca gibidir. Uyurken dala tutunmak için güç harcamaz.</p>','a',''],
['boyun','<h2>Hayatı baş aşağı geçer</h2><p>Tembel hayvan çoğu zaman dala asılı yer, uyur ve dolaşır. İç organları <b>kaburgalarına tutunur</b> ve ciğerlerini ezmez.</p><p>Üç pençeli türlerin boynunda fazladan kemik vardır. Başlarını 270 dereceye kadar çevirebilirler.</p>','a',''],
['yavru','<h2>Yavrusu ağacın tepesinde doğar</h2><p>Anne yaklaşık altı ay sonra <b>tek yavru</b> doğurur. Fotoğraftaki yavru yeni doğmuş gibi görünüyor.</p><p>Yavru aylarca annesinin karnına tutunur. Hangi yaprağın yenebileceğini de annesinden öğrenir.</p>','a',''],
['dev','<h2>Eski akrabası fil kadardı</h2><p>Megateryum adlı dev tembel hayvan 6 metre boyundaydı ve <b>4 tona yakın</b> ağırlıktaydı. Ağaca çıkmaz, yerde yürürdü.</p><p>Yaklaşık 12 bin yıl önce yok oldu. İnsanların avlaması ve değişen iklim bunda rol oynamış olabilir.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Nerede yaşar?</dt><dd>Orta ve Güney Amerika’nın yağmur ormanlarında yaşar.</dd></div><div><dt>Kaç yıl yaşar?</dt><dd>Üç pençeli türler 25 ila 30 yıl yaşayabilir. Hayvanat bahçesinde 49 yaşına ulaşan iki pençeli bir tembel hayvan oldu.</dd></div><div><dt>Gerçekten gülümsüyor mu?</dt><dd>Hayır, yüzünün biçimi öyle. Korktuğunda bile gülümsüyor gibi görünür.</dd></div><div><dt>Sarılmayı sever mi?</dt><dd>Hayır, insan dokunuşu onu strese sokar. Turistlerle fotoğraf için kullanılanların çoğu ormandan yakalanmıştır.</dd></div></dl>','u','sef'],
['bitis','<h2>Yavaş olmak da işe yarıyor</h2><p>Herkes hızlı koşmaya çalışırken o az yiyip az kıpırdadı. Bu yöntem <b>milyonlarca yıldır</b> çalışıyor.</p><div class="ikili"><button data-git="2">Yavaşça çek</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: iki pençe uzanır, arkasından tüylü sırt yukarı tırmanır */
const TAU=Math.PI*2,KU=new Image(),PE=new Image();KU.src='tembel/kurk.webp';PE.src='tembel/pence.webp';
const yy_=(e,H)=>H*1.24-H*1.52*(e+.018*Math.sin(e*TAU*2));
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;const y=yy_(e,H)+H*.10;s.clipPath=y>=H?'inset(0 0 100% 0)':y<=0?'none':`inset(${y}px 0 0 0)`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.002||e>=.998||!KU.naturalWidth||!PE.naturalWidth)return;const y=yy_(e,H),h=H*.22;
 const pc=(x,b,ay,k)=>{const g=Math.sin(e*TAU*2+k*2.4)*H*.018;c.save();c.translate(x,y+g);c.scale(ay,1);c.rotate(.10);c.shadowColor='#0009';c.shadowBlur=16;c.drawImage(PE,-b*.5,-b*1.24,b,b*680/450);c.restore()};
 pc(W*.27,W*.34,1,0);pc(W*.74,W*.34,-1,1);c.save();c.shadowColor='#0008';c.shadowBlur=18;c.drawImage(KU,-W*.02,y,W*1.04,h);c.restore()}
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
/* ---- yavaşça çek, kartal görmesin ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['oyun','ben','dal','yaprak','goz']){R_[a]=new Image();R_[a].src='tembel/'+a+'.webp'}
const M=$('#cek');let yo=0,al=0,hiz=0,tut=0,ex=0,ez=0,on='',za=0,sal=0,sv=0,dur=0,dz=0,bas=0,den=0;
const YZ=['Tembel hayvanı parmağınla yaprağa kadar çek. Hızlanırsan kartal fark eder.','Çok hızlısın! Kartal başını çevirdi.','Aferin, böyle yavaş yavaş devam et.','Kartal seni gördü! Başa döndün, bu kez daha yavaş dene.','Yaprağa vardın! Gerçeği yerde senden çok daha yavaş, dakikada 2 metre gider.'];let yn=0;
const yaz=i=>{if(i===yn)return;yn=i;$('#ky').textContent=YZ[i]};
const git=(dx,dt)=>{if(dur)return;const v=Math.abs(dx)/dt*1000;hiz+=(v-hiz)*Math.min(1,dt/60);if(dx>0||yo>0)yo=kos(0,1,yo+dx/(yol.clientWidth*1.75));sv+=dx*.0009;if(!bas)bas=performance.now()};
M.addEventListener('pointerdown',ev=>{if(dur===2){yo=0;dur=0;al=0;yaz(0)}tut=1;ex=ev.clientX;ez=performance.now();try{M.setPointerCapture(ev.pointerId)}catch(e){}});
M.addEventListener('pointermove',ev=>{if(!tut)return;const z=performance.now(),dt=Math.max(5,z-ez);git(ev.clientX-ex,dt);ex=ev.clientX;ez=z});
const bir=()=>{tut=0};M.addEventListener('pointerup',bir);M.addEventListener('pointercancel',bir);
M.addEventListener('keydown',ev=>{if(ev.key==='ArrowRight'||ev.key===' '||ev.key==='Enter'){if(dur===2){yo=0;dur=0;al=0}git(9,110);ev.preventDefault()}});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.oyun.naturalWidth||!R_.ben.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=Math.min(50,z-za||16)/1000;za=z;if(z-ez>70)hiz*=Math.exp(-dt*9);
 if(!dur){const c=hiz-125;al=kos(0,1,al+(c>0?Math.min(2.4,c/150):-.42)*dt);if(al>=1){dur=1;dz=z;den++;yaz(3)}else if(yo>=.995){dur=2;dz=z;yaz(4)}else if(al>.34)yaz(1);else if(yo>.12&&al<.12)yaz(2)}
 if(dur===1){const t=(z-dz)/1000;if(t>.75)yo=Math.max(0,yo-dt*1.6);if(t>2.1){dur=0;al=.0;hiz=0}}
 sv+=(-sal*38-sv*3.4)*dt;sal+=sv*dt;sal=kos(-.16,.16,sal);
 const c=c2;c.setTransform(d,0,0,d,0,0);const g=Math.max(W/1080,H/2340);c.fillStyle='#080c0b';c.fillRect(0,0,W,H);c.drawImage(R_.oyun,(W-1080*g)/2-yo*W*.05,(H-2340*g)/2,1080*g*1.08,2340*g);
 /* kartal karanlıktan çıkar */
 const ka=dur===1?1:kad(.0,1,al)*.92+.10,sc=dur===1?1+kad(0,.5,(z-dz)/1000)*.75*(1-kad(.8,1.6,(z-dz)/1000)):1,eh=H*.27*sc*(1+al*.12),ew=eh*564/720,ey=H*.15+(sc-1)*H*.10;c.save();c.globalAlpha=ka;c.filter=`brightness(${.45+al*1.05})`;c.drawImage(R_.goz,W*.5-ew*.52,ey-eh*.5,ew,eh);c.restore();
 /* dal */
 const bw=Math.min(W*.80,H*.37),k=bw/950,dy=H*.315,tw=590*k,th=230*k,kay=yo*W*1.15,ty=dy-112*k;for(let x=-((kay)%tw)-tw;x<W+tw;x+=tw-1)c.drawImage(R_.dal,x,ty,tw,th);
 /* yaprak */
 const sx=W*.39,hx=sx+bw*.5+W*1.15*(1-yo)-W*.13,yw=W*.38,ys=1-(dur===2?kad(0,1.6,(z-dz)/1000)*.55:0);if(hx<W+yw){c.save();c.translate(hx+yw*.06,dy+48*k);c.rotate(.30+Math.sin(z*.0013)*.05);c.scale(ys,ys);c.drawImage(R_.yaprak,0,0,yw,yw*285/415);c.restore()}
 /* tembel hayvan */
 c.save();c.translate(sx,dy);c.rotate(sal*.6);const nef=1+Math.sin(z*.0016)*.006;c.scale(1,nef);c.drawImage(R_.ben,-bw/2,-150*k,bw,900*k);c.restore();
 /* yol ve kulak kesilme çizgisi */
 const lx=W*.07,lw=W*.86,ly=H*.70;c.lineCap='round';c.lineWidth=7;c.strokeStyle='#ffffff26';c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+lw,ly);c.stroke();c.strokeStyle=al>.34?`rgb(255,${190-150*al|0},${160-150*al|0})`:'#a8cf6a';if(yo>.004){c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+lw*yo,ly);c.stroke()}
 if(!bas){const t=(z/2600)%1,x=W*.30+W*.34*yu(t);c.globalAlpha=Math.sin(t*Math.PI);c.fillStyle='#ffffff33';c.beginPath();c.arc(x,H*.47,24,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();c.globalAlpha=1}
 if(dur===1&&z-dz<420){c.fillStyle=`rgba(255,60,30,${.34*(1-(z-dz)/420)})`;c.fillRect(0,0,W,H)}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
