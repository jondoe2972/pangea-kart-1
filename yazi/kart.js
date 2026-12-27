'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, bira dağıtımını yazan tablet, yaklaşık 5.000 yıllık", "BabelStone, CC BY-SA 3.0, Wikimedia Commons"], ["Hesap taşları, Susa", "Marie-Lan Nguyen, Kamu malı, Wikimedia Commons"], ["Arpa hesabı tableti, yaklaşık MÖ 3000", ", CC0, Wikimedia Commons"], ["İşaretlerin değişimi, 1900’lerin başından bir çizelge", "Budge, E. A. Wallis (Ernest Alfred Wallis), Sir, 1857-1934; King, L. W. (Leonard, Kamu malı, Wikimedia Commons"], ["Enheduanna Diski", "Mefman00, CC BY 4.0, Wikimedia Commons"], ["Ea-nasir’e şikâyet mektubu", "Geni, CC BY-SA 4.0, Wikimedia Commons"], ["Mezopotamya, hesap tableti", ", CC0, Wikimedia Commons"], ["Mısır, Narmer Paleti", "anonymous, Kamu malı, Wikimedia Commons"], ["Çin, yazılı kehanet kemiği", "Null1234567890, CC0, Wikimedia Commons"], ["Orta Amerika, Maya yazı işareti", "Gary Todd from Xinzheng, China, CC0, Wikimedia Commons"], ["Sina’dan ilk alfabeyle yazılmış sfenks", "Onceinawhile, CC BY-SA 4.0, Wikimedia Commons"]],OY=4,NOT='Kapaktaki tablet ve şikâyet mektubu fotoğraflarından kesildi. Kil zemin ve oyundaki yuvarlak tablet bilgisayarda çizildi. İşaretlerin değişimi 1900’lerin başında hazırlanmış bir çizelgeden alındı. Maya işareti bu yazının ilk dönemlerinden değil, daha sonraki bir dönemden.';
const S=[
['kapak','<h1><span>Yazının</span><span>İcadı</span></h1><div class="alt"><b>Bildiğimiz en eski yazılar masal ya da şiir değil, arpa ve bira hesabıydı.</b><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x','none'],
['jeton','<div class="y b koyu"><h2>Önce parmak kadar taşlar vardı</h2><p>Yazıdan binlerce yıl önce insanlar hesabı kilden küçük parçalarla tutuyordu. Bir koyun için bir parça, bir küp yağ için başka bir parça.</p><p>Bunları bazen kilden bir topun içine kapatıp üstünü mühürlüyorlardı. Birçok araştırmacı yazının bu alışkanlıktan doğduğunu düşünüyor. Hepsi aynı fikirde değil.</p></div>','a','none'],
['kusim','<div class="y b"><h2>Adını bildiğimiz ilk kişi bir muhasebeci olabilir</h2><p>Irak’ta bulunan 5.000 yıllık bir tablette kabaca şu yazıyor: 37 ayda yaklaşık 29 bin ölçü arpa, Kuşim.</p><p>Bu tür hesaplar büyük olasılıkla bira yapımı içindi. Kuşim bir insanın adı mıydı, yoksa bir görevin adı mı, kesin bilinmiyor. Fotoğraftaki tablet de aynı çağdan kalma bir arpa hesabı.</p></div>','a','none'],
['kama','<div class="y t koyu"><h2>Resimler çiviye dönüştü</h2><p>İlk işaretler küçük resimlerdi. Ama yaş kile kıvrımlı çizmek zordu. Yazanlar kamışın ucunu bastırmaya başladı ve resimler yüzyıllar içinde bu izlere dönüştü.</p><p>Zamanla işaretler sesleri de göstermeye başladı. Artık her şey yazılabiliyordu.</p></div>'+[['Balık',50.4],['Başak',62],['Baş',73.5],['Yıldız',85]].map(([a,y])=>`<b class="et" style="left:6.5cqw;top:${y}%">${a}</b>`).join('')+[['İlk hali',32.4],['Sonra',58.3],['En son',84]].map(([a,x])=>`<b class="et o" style="left:${x}%;top:94%">${a}</b>`).join(''),'u','none'],
['','','u','none'],
['enhed','<div class="y b"><h2>Adını bildiğimiz ilk yazar bir kadın</h2><p>Enheduanna, yaklaşık 4.300 yıl önce Ur şehrinin en etkili kişilerinden biriydi. Babası, büyük bir krallık kuran Sargon’du. Bu diskte kat kat elbisesiyle ortada duruyor.</p><p>Ona ait olduğu söylenen şiirlerde kendi adını söylüyor ve şehirden kovuluşunu anlatıyor. Bazı araştırmacılar bu şiirlerin onun ağzından sonradan yazılmış olabileceğini düşünüyor.</p></div>','a','none'],
['camgobegi','<div class="sar"><i></i><h2>3.750 yıllık bir şikâyet mektubu</h2><p>Nanni adlı bir müşteri, bakır satıcısı Ea-nasir’e çok kızmış.</p><p>Bakır kötü çıkmış, para geri gelmemiş, gönderdiği haberci de terslenmiş. Hepsini kile yazıp yollamış.</p><p>Mektup, Ur şehrinde Ea-nasir’in olduğu sanılan evde bulundu. Yanında başka müşterilerin şikâyetleri de vardı.</p></div><img class="mek" src="yazi/mektup.webp" alt="">','a','none'],
['dort',[['Mezopotamya','5.200 yıldan eski',0,29.2],['Mısır','aynı çağlarda',50.5,29.2],['Çin','3.200 yıl önce',0,59],['Orta Amerika','2.500 yıldan eski',50.5,59]].map(([a,b,x,y])=>`<div class="yer4" style="left:${x}%;top:${y}%">${a}<span>${b}</span></div>`).join('')+'<div class="y b"><h2>Birden çok kez icat edildi</h2><p>Birbirinden habersiz insanlar yazıyı en az dört yerde ayrı ayrı buldu. Mısır’ın fikri komşusundan almış olabileceğini düşünenler de var.</p><p>Çin’de krallar geleceği sormak için soruları kemiğe ve kaplumbağa kabuğuna kazıtıyordu.</p></div>','a','none'],
['son','<div class="y b"><h2>A harfini ters çevir, öküzü göreceksin</h2><p>Yaklaşık 3.800 yıl önce Mısır resimlerinden sade bir yazı türedi. Her işaret yalnız bir sesi gösteriyordu. Sina Çölü’ndeki bir madende bulunan bu sfenksin yanında o ilk harfler var.</p><p>A harfi bir öküz başından geliyor. Bugün kullandığımız harflerin çoğu o yazının torunu. Çivi yazısı ise yaklaşık iki bin yıl önce unutuldu ve ancak 1800’lerde yeniden okunabildi.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div></div>','a','none']];
/* bir kama izi: başı geniş üçgen, kuyruğu ince */
const KY=(c,x,y,a,l,w)=>{const s=Math.sin(a),o=Math.cos(a),p=(u,v)=>[x+u*o-v*s,y+u*s+v*o],P=[p(0,-w/2),p(w*.1,0),p(0,w/2),p(w*.72,w*.09),p(l,0),p(w*.72,-w*.09)];if(c){c.beginPath();P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()}return P};
/* kile basılmış kama: üç yüzü ışığa göre ayrı koyulukta */
function kama(c,x,y,x2,y2,w,al=1){const a=Math.atan2(y2-y,x2-x),l=Math.max(w*.8,Math.hypot(x2-x,y2-y));c.save();c.globalAlpha=al;c.save();c.translate(1.2,1.8);KY(c,x,y,a,l,w);c.strokeStyle='rgba(255,250,238,.75)';c.lineWidth=2;c.stroke();c.restore();KY(c,x,y,a,l,w);c.fillStyle='#6d5f56';c.fill();
c.translate(x,y);c.rotate(a);const g=[w*.34,0],yz=(p,n)=>{const d=Math.cos(a+n)*-.55+Math.sin(a+n)*-.83,k=Math.round(84+46*-d);c.fillStyle=`rgb(${k+14},${k},${k-8})`;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.fill()};
yz([[0,-w/2],[w*.72,-w*.09],[l,0],g],Math.PI/2);yz([[0,w/2],[w*.72,w*.09],[l,0],g],-Math.PI/2);yz([[0,-w/2],[w*.1,0],[0,w/2],g],0);c.restore()}
/* geçiş: altı satır, her satırın başında bir kama izi soldan sağa yazar, arkasında yeni sayfa kalır */
const NS=6,ON=(r,e,W,H)=>{const h=H/NS,L=h*2.1,p=yum(sin(0,1,(e-.02-r*.075)/.58));return{h,L,y:r*h,x:-L+p*(W+L+h*.2)}};
function kes(z,yeni,e,n,W,H){z.style.transformOrigin='50% 50%';if(!yeni){z.style.setProperty('--k',.25*e);return}z.style.setProperty('--k',0);if(e>.985){z.style.clipPath='none';return}let d='';for(let r=0;r<NS;r++){const o=ON(r,e,W,H),x=o.x+o.h*.12;if(x>0)d+=`M0 ${o.y.toFixed(1)}H${x.toFixed(1)}V${(o.y+o.h+.6).toFixed(1)}H0Z`}z.style.clipPath=d?`path("${d}")`:'inset(50%)'}
function ust(c,e,n,W,H){for(let r=0;r<NS;r++){const o=ON(r,e,W,H);if(o.x>W||o.x<=-o.L+1)continue;const y=o.y+o.h/2;
/* izin yeni sayfaya düşen gölgesi */if(o.x>0){const g=c.createLinearGradient(o.x-26,0,o.x+o.h*.1,0);g.addColorStop(0,'rgba(24,16,20,0)');g.addColorStop(1,'rgba(24,16,20,.5)');c.fillStyle=g;c.fillRect(Math.max(0,o.x-26),o.y,26+o.h*.1,o.h)}
kama(c,o.x,y,o.x+o.L,y,o.h*1.04)}}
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
/* ---- Sümer okulu: öğretmenin işaretini alta kopyala ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',is:0,iz:[],cek:null,t:0,sal:0,bek:0,hata:[]},TB=new Image;TB.src=KLS+'/tablet.webp';let W=0,H=0,gd=1;
const IS=[['Su','Bu işaret su demek. Aşağıdaki kesik çizginin başına bastır, noktanın gittiği yöne çek.',[[.14,0,.14,1],[.78,0,.78,.46],[.78,.5,.78,1]]],['Yıldız','Bu işaret yıldız demek. Gök için de aynı işaret kullanılıyordu.',[[.5,0,.5,1],[0,.5,1,.5],[.13,.13,.87,.87],[.13,.87,.87,.13]]]];
function mod(m){U.mod=K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':''}
function isaret(i){U.is=i;U.iz=[];U.cek=null;U.bek=0;U.t=0;$('.ad',K).textContent=IS[i][0];$('.not',K).textContent=IS[i][1]}
function basla(){U.hata=[];isaret(0);KB.git(OY);mod('oyna')}
function bitir(gectim){if(U.mod==='bitti')return;const o=U.hata.reduce((a,b)=>a+b,0)/(U.hata.length||1);if(gectim){U.is=1;U.iz=[];}$('.sonuc h2',K).textContent=gectim?'Okulda dayak da vardı':o<.13?'Elin çok güzel!':o<.24?'Fena değil, biraz çalış':'Öğretmen değneğine uzandı';U.cek=null;mod('bitti')}
KB.gec=()=>{if(U.mod==='oyna'){bitir(1);return true}};
K.addEventListener('click',e=>{if(e.target.closest('.basla,.tekrar')){e.stopPropagation();basla()}});
/* tabletin yeri ve işaret kutuları */
const YR=()=>{const D=Math.min(W*1.02,H*.56),cy=U.cy||H*.5;return{D,cy,b:D*.29,ox:W/2-D*.145,oy:cy-D*.375,sy:cy+D*.075}};
const HD=()=>{const y=YR(),k=IS[U.is][2][U.iz.length];return k&&{x:y.ox+k[0]*y.b,y:y.sy+k[1]*y.b,x2:y.ox+k[2]*y.b,y2:y.sy+k[3]*y.b}};
const kk=$('#k');kk.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||U.bek||e.target.closest('button'))return;const h=HD();if(!h)return;const b=YR().b;/* parmak kabaca yakınsa yeter */if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<b*.62)U.cek={x:e.clientX,y:e.clientY,x2:e.clientX,y2:e.clientY};else U.sal=1});
kk.addEventListener('pointermove',e=>{if(U.cek){U.cek.x2=e.clientX;U.cek.y2=e.clientY}});
function birak(){const c=U.cek,h=HD();U.cek=null;if(!c||!h||U.mod!=='oyna')return;const b=YR().b,l=Math.hypot(c.x2-c.x,c.y2-c.y),L0=Math.hypot(h.x2-h.x,h.y2-h.y);let a=Math.atan2(c.y2-c.y,c.x2-c.x)-Math.atan2(h.y2-h.y,h.x2-h.x);a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(l<L0*.45||a>.75){U.sal=1;return}
const y=YR(),k=Math.min(1,L0*1.35/l);U.iz.push([(c.x-y.ox)/b,(c.y-y.sy)/b,(c.x+(c.x2-c.x)*k-y.ox)/b,(c.y+(c.y2-c.y)*k-y.sy)/b]);U.hata.push(Math.hypot(c.x-h.x,c.y-h.y)/b*.6+a*.35+Math.abs(l*k-L0)/b*.25);navigator.vibrate?.(12);if(U.iz.length===IS[U.is][2].length)U.bek=.9}
for(const a of['pointerup','pointercancel'])addEventListener(a,birak);
function oyunCiz(d,z){const c=ox;U.t+=d;U.sal=Math.max(0,U.sal-d*3);if(U.mod==='oyna'&&U.bek){U.bek-=d;if(U.bek<=0){U.bek=0;if(U.is===0)isaret(1);else bitir()}}
const he=U.mod==='oyna'?H*.58:H*.36;U.cy=U.cy?U.cy+(he-U.cy)*Math.min(1,d*5):he;c.setTransform(gd,0,0,gd,0,0);const zg=c.createLinearGradient(0,0,0,H);zg.addColorStop(0,'#35306b');zg.addColorStop(1,'#1f1c3d');c.fillStyle=zg;c.fillRect(0,0,W,H);const y=YR(),D=y.D,b=y.b,kx=Math.sin(U.sal*18)*U.sal*7;
c.save();c.translate(kx,0);if(TB.naturalWidth){c.fillStyle='rgba(8,6,22,.4)';c.beginPath();c.ellipse(W/2,y.cy+D*.05,D*.475,D*.475,0,0,7);c.fill();c.drawImage(TB,W/2-D/2,y.cy-D/2,D,D)}
/* satır çizgisi */const cz=(q)=>{c.strokeStyle='rgba(70,56,52,.6)';c.lineWidth=2.4;c.beginPath();c.moveTo(W/2-D*.43,q);c.quadraticCurveTo(W/2,q+3,W/2+D*.43,q-1);c.stroke();c.strokeStyle='rgba(255,250,238,.6)';c.lineWidth=1.4;c.beginPath();c.moveTo(W/2-D*.43,q+2.4);c.quadraticCurveTo(W/2,q+5.4,W/2+D*.43,q+1.4);c.stroke()};cz(y.cy+D*.005);
const w=b*.3,kl=IS[U.mod==='bekle'?1:U.is][2];for(const q of kl)kama(c,y.ox+q[0]*b,y.oy+q[1]*b,y.ox+q[2]*b,y.oy+q[3]*b,w);
if(U.mod==='bekle'){/* boş alt satır */}else{for(const q of U.iz)kama(c,y.ox+q[0]*b,y.sy+q[1]*b,y.ox+q[2]*b,y.sy+q[3]*b,w);
if(U.mod==='oyna'&&!U.bek){const h=HD();if(h){const a=Math.atan2(h.y2-h.y,h.x2-h.x),l=Math.hypot(h.x2-h.x,h.y2-h.y);if(!U.cek){KY(c,h.x,h.y,a,l,w);c.fillStyle='rgba(42,38,120,.16)';c.fill();c.strokeStyle='rgba(42,38,120,.8)';c.lineWidth=1.8;c.setLineDash([5,4]);c.stroke();c.setLineDash([]);const t=(U.t*.75)%1.35,q=yum(Math.min(1,t)),gx=h.x+(h.x2-h.x)*q,gy=h.y+(h.y2-h.y)*q;c.globalAlpha=t>1?1-(t-1)/.35:Math.min(1,t*6);c.fillStyle='#2a2678';c.beginPath();c.arc(gx,gy,11,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();c.globalAlpha=1}}}
if(U.cek)kama(c,U.cek.x,U.cek.y,U.cek.x2,U.cek.y2,w)}
c.restore()}
const KR=['#2a2678','#2a2678','#fff','#2a2678','#fff','#fff','#fff','#fff','#fff'];
hazir=i=>{$('#kapat').style.color=KR[i];if(U.mod==='oyna'&&i!==OY)mod('bekle')};
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;U.cy=0}
mod('bekle');olc();addEventListener('resize',olc);let once=0;
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1)oyunCiz(d,z||0);requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
