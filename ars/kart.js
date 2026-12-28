'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapaktaki tablo (Domenico Fetti, 1620)", "Domenico Fetti, Kamu malı, Wikimedia Commons"], ["Hamamdaki Arşimet, 1850’lerden bir mizah çizimi", "John Leech, Kamu malı, Wikimedia Commons"], ["Yük gemisi", "Haydn, Unsplash"], ["Siraküza savunması tablosu (Thomas Ralph Spence)", "Thomas Ralph Spence, Kamu malı, Wikimedia Commons"], ["Aynayla gemi yakma, 1600 yılı civarından duvar resmi", "Giulio Parigi, Kamu malı, Wikimedia Commons"], ["Su çeken vida, İsveç", "Bengt Oberger, CC BY-SA 4.0, Wikimedia Commons"], ["Arşimet’in ölümü tablosu", "Thomas Degeorge, Kamu malı, Wikimedia Commons"], ["Silinmiş kitabın sayfası", "Ryan Baumann, CC BY 2.0, Wikimedia Commons"]],OY=3,NOT='Arşimet’in yaşarken yapılmış bir resmi yok. Tabloları yüzyıllar sonra ressamlar hayal ederek yaptı. Kapaktaki tablonun arka planı silindi, çizimin kâğıdı çıkarılıp rengi değiştirildi. Silinen kitabın fotoğrafındaki renkleri bilim insanları bilgisayarda ayırdı. Bazı resimler ekrana göre kırpıldı, üst ve alt kısımları kendi renkleriyle uzatıldı.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['turkuaz','<h1>Arşimet</h1><img class="adam" src="ars/adam.avif" alt="Masasında düşünen Arşimet, tablo"><div class="zem"></div><div class="alt"><b>Bu matematikçi yaptığı makinelerle Roma ordusunu uzun süre şehrine sokmadı.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['acik','<h2>Hamamdan bağırarak mı çıktı?</h2><p>Kral, tacının saf altın olup olmadığını merak ediyordu. Anlatılana göre Arşimet cevabı hamamda, küvetten taşan suya bakarken buldu.</p><p>“Evreka”, yani “Buldum” diye bağırıp sokağa fırlamış. Bu hikâye ondan yaklaşık iki yüz yıl sonra yazıldı.</p><img class="hmm" src="ars/hamam.avif" alt="Küvette elinde taçla Arşimet, eski bir mizah çizimi">','x','none'],
['gemi','<h2>Demir gemi neden batmaz?</h2><p>Demir bir top suya bırakınca batar. Koca gemi ise yüzer, çünkü içi büyük ölçüde boştur.</p><p>Gemi suya girince yer açmak için suyu iter. İttiği su kendi ağırlığına ulaşınca daha fazla batmaz. Bunu ilk açıklayan Arşimet’ti.</p>','a','linear-gradient(#08255a00 42%,#08255ad8 57%,#08255a 72%)'],
['','','x','none'],
['kusatma','<h2>Roma ordusuna karşı makineler</h2><p>Arşimet, Sicilya’daki Siraküza şehrinde yaşadı. Romalılar şehri kuşatınca savunma makinelerini o yaptı.</p><p>Mancınıkları uzağa da yakına da taş atıyordu. Demir bir pençenin gemileri burnundan tutup kaldırdığı anlatılır.</p><p>Şehir ancak iki yıla yakın bir kuşatmanın sonunda düştü.</p>','a','linear-gradient(#200d0800 38%,#200d08d8 53%,#200d08 67%)'],
['ayna','<h2>Aynalarla gemi yaktı mı?</h2><p>Güneşi aynalarla toplayıp Roma gemilerini yaktığı anlatılır. Ama kuşatmayı yazan en eski kaynaklarda böyle bir şey yok.</p><p>2005’te Amerikalı öğrenciler 127 aynayla denedi. Yerinde duran tahta gemi tutuştu. Suda sallanan gerçek bir teknede ise pek işe yaramadı.</p>','a','linear-gradient(#31150b00 38%,#31150bd8 53%,#31150b 68%)'],
['vida','<h2>Vidası hâlâ su taşıyor</h2><p>Borunun içindeki büyük vida döndükçe su yukarı tırmanır. Buna Arşimet vidası denir.</p><p>Tarla sulamada, atık su tesislerinde ve biçerdöverlerin içinde bugün de aynı vida var.</p><p>Belki ondan önce de biliniyordu, ama onun adıyla ünlendi.</p>','a','linear-gradient(#0d1a1000 42%,#0d1a10d8 57%,#0d1a10 71%)'],
['olum','<h2>Son sözü neydi?</h2><p>Şehir düştüğünde bir Roma askeri onu öldürdü. O sırada yere şekiller çiziyormuş.</p><p>Askere “Çemberlerimi bozma” dediği anlatılır. Ama en eski kaynaklarda bu söz geçmez.</p><p>Mezarına bir silindir ile içine tam sığan bir küre konmuştu. En çok bu hesabıyla gurur duyardı.</p>','a','linear-gradient(#0e060500 36%,#0e0605d8 51%,#0e0605 65%)'],
['kitap','<h2>Silinen kitabı bulundu</h2><p>Bu fotoğrafta kırmızı görünen yazılar Arşimet’in. 1200’lü yıllarda biri onları kazıyıp üstüne başka bir kitap yazdı. Siyah yazılar o kitabın.</p><p>1906’da İstanbul’da bir uzman alttaki yazıyı fark etti. Kitap 1998’de 2 milyon dolara satıldı. Silinen satırlar özel ışıklarla okundu.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Resimler</button></div>','a','linear-gradient(#08255a00 38%,#08255ad8 52%,#08255a 66%)']];
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
/* yazı katmanındaki resimler kart açılırken yüklenip çözülür; sayfaya yaklaşınca yeniden çözülür ki hızlı geçişte boş kalmasın */
const ONC=[];sah.querySelectorAll('article img').forEach(x=>{x.decoding='sync';x.fetchPriority='high';const q=new Image;q.fetchPriority='high';q.src=x.src;ONC.push(q);q.decode().catch(()=>{})});
const coz=s=>{for(const i of[s,s+1,s+2,s-1])if(L[i])L[i].t.querySelectorAll('img').forEach(x=>x.decode&&x.decode().catch(()=>{}))};
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);coz(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* geçiş: Arşimet sarmalı ortadan açılarak büyür, turları arasındaki boşluk kapanınca yeni sayfa tamamlanır */
const TUR=5,sar=(e,W,H)=>{const R=Math.hypot(W,H)*.53,b=R/TUR/6.2832,t=yum(sin(0,1,e/.94));return{x:W/2,y:H*.5,b,T:t*(TUR+1)*6.2832,kal:.34+.66*yum(sin(0,1,(e-.42)/.5)),d:-e*2.2}};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',.3*Math.min(1,e*2));return}z.style.setProperty('--k',0);if(e>.985)return;const o=sar(e,W,H);if(o.T<.2){z.style.clipPath='inset(100% 0 0 0)';return}
const g=o.b*6.2832*o.kal,A=[],B=[],N=Math.max(8,Math.ceil(o.T/.13));for(let i=0;i<=N;i++){const a=o.T*i/N,r=o.b*a,c=Math.cos(a+o.d),s=Math.sin(a+o.d),q=Math.max(0,r-g-1);A.push((o.x+c*r).toFixed(1)+' '+(o.y+s*r).toFixed(1));B.push((o.x+c*q).toFixed(1)+' '+(o.y+s*q).toFixed(1))}
z.style.clipPath=`path("M${A.join('L')}L${B.reverse().join('L')}Z")`}
function ust(c,e,n,W,H){if(e<.01||e>.985)return;const o=sar(e,W,H),k=1-yum(sin(0,1,(e-.8)/.17)),g=o.b*6.2832*o.kal;c.lineCap='round';c.lineJoin='round';
for(const[q,r,w]of[[0,'#ffe14a',5],[g,'#1cc4d0',2.5]]){c.globalAlpha=k;c.strokeStyle=r;c.lineWidth=w;c.beginPath();for(let a=q/o.b;a<=o.T;a+=.09){const R=o.b*a-q,x=o.x+Math.cos(a+o.d)*R,y=o.y+Math.sin(a+o.d)*R;a===q/o.b?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}
/* çizen uç */const R=o.b*o.T,x=o.x+Math.cos(o.T+o.d)*R,y=o.y+Math.sin(o.T+o.d)*R;c.fillStyle='#fff';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.globalAlpha=1}
/* oyun: tek seferde daire çiz, ne kadar yuvarlak olduğu ölçülür; sonuçta içine çokgenler yerleşir */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',iz:[],kir:1,puan:0,t:0,en:0};let W=0,H=0,gd=1,ciziyor=false;
const SOZ='Parmağını kaldırmadan büyük bir daire çiz.',soz=s=>{$('.soz',K).textContent=s};
function mod(m){U.mod=K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':'';U.kir=1}
KB.gec=()=>{if(U.mod==='oyna'){U.iz=[];U.puan=0;mod('bekle');KB.git(OY+1,1);return true}};
K.addEventListener('click',e=>{if(!e.target.closest('.basla,.tekrar'))return;e.stopPropagation();U.iz=[];U.puan=0;soz(SOZ);KB.git(OY);mod('oyna')});
/* en küçük karelerle merkez */
function olcum(z){let n=z.length,mx=0,my=0;z.forEach(p=>{mx+=p[0]/n;my+=p[1]/n});let a=0,b=0,c=0,d=0,f=0;z.forEach(p=>{const x=p[0]-mx,y=p[1]-my,q=x*x+y*y;a+=x*x;b+=x*y;c+=y*y;d+=x*q/2;f+=y*q/2});const D=a*c-b*b||1e-6,cx=mx+(d*c-f*b)/D,cy=my+(a*f-b*d)/D,r=z.reduce((s,p)=>s+Math.hypot(p[0]-cx,p[1]-cy),0)/n;
let sap=0,don=0;z.forEach((p,i)=>{sap+=(Math.hypot(p[0]-cx,p[1]-cy)-r)**2/n;if(i){let t=Math.atan2(p[1]-cy,p[0]-cx)-Math.atan2(z[i-1][1]-cy,z[i-1][0]-cx);if(t>3.1416)t-=6.2832;if(t<-3.1416)t+=6.2832;don+=t}});
const bos=Math.hypot(z[0][0]-z[n-1][0],z[0][1]-z[n-1][1])/r,puan=100-Math.sqrt(sap)/r*210-Math.max(0,bos-.12)*14;return{cx,cy,r,don:Math.abs(don),puan:Math.round(sin(1,100,puan))}}
function esit(z){/* noktaları eşit aralığa getir */const o=[z[0]];let k=0;for(let i=1;i<z.length;i++){let[a,b]=z[i-1],[x,y]=z[i],u=Math.hypot(x-a,y-b);if(!u)continue;let t=4-k;while(t<=u){o.push([a+(x-a)*t/u,b+(y-b)*t/u]);t+=4}k=u-(t-4)}return o}
const kk=$('#k'),yr=e=>{const b=O.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]};
kk.addEventListener('pointerdown',e=>{if(U.mod==='oyna'&&!e.target.closest('button')){ciziyor=true;U.iz=[yr(e)];soz('Güzel, başladığın yere dön.');U.kir=1}});
kk.addEventListener('pointermove',e=>{if(!ciziyor)return;const p=yr(e),q=U.iz[U.iz.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>1.5){U.iz.push(p);U.kir=1}});
for(const a of['pointerup','pointercancel'])addEventListener(a,()=>{if(!ciziyor)return;ciziyor=false;const z=U.iz.length>8?esit(U.iz):[],o=z.length>20?olcum(z):null;if(!o||o.don<5){U.iz=[];soz('Daire kapanmadı. Bir daha dene.');U.kir=1;return}if(o.r<W*.13){U.iz=[];soz('Biraz daha büyük çiz.');U.kir=1;return}U.o=o;U.puan=o.puan;U.en=Math.max(U.en,o.puan);U.t=performance.now();mod('bitti')});
function oyunCiz(){const an=U.mod==='bitti'&&performance.now()-U.t<4200;if(!U.kir&&!an)return;U.kir=0;const c=ox;c.setTransform(gd,0,0,gd,0,0);const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0d3f86');bg.addColorStop(.62,'#08255a');c.fillStyle=bg;c.fillRect(0,0,W,H);c.lineCap=c.lineJoin='round';
const M=[W/2,H*.35],R=Math.min(W*.36,H*.2);
if(U.mod==='bekle'){c.setLineDash([2,13]);c.lineWidth=5;c.strokeStyle='#1cc4d0';c.beginPath();c.arc(M[0],M[1],R,0,7);c.stroke();c.setLineDash([]);c.fillStyle='#ffe14a';c.beginPath();c.arc(M[0],M[1]-R,11,0,7);c.fill();c.font=`700 ${R*.62}px Comfortaa,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('%?',M[0],M[1]+4);return}
if(U.mod==='oyna'&&!U.iz.length){c.fillStyle='#1cc4d0';c.beginPath();c.arc(M[0],M[1],5,0,7);c.fill();return}
const o=U.o,b=U.mod==='bitti',t=b?(performance.now()-U.t)/1000:0,j=b?yum(sin(0,1,t/.7)):0;c.save();
if(b){/* çizilen daire sonuç yazısının üstünde dursun */const s=1+(Math.min(1.25,R/o.r)-1)*j;c.translate(o.cx+(M[0]-o.cx)*j,o.cy+(M[1]-o.cy)*j);c.scale(s,s);c.translate(-o.cx,-o.cy)}
if(b){/* 6, 12, 24, 48, 96 kenar */const q=[6,12,24,48,96][Math.min(4,Math.floor(sin(0,9,(t-.7)/.62)))];if(t>.5){c.globalAlpha=sin(0,1,(t-.5)/.3);c.fillStyle='#1cc4d026';c.strokeStyle='#1cc4d0';c.lineWidth=3;c.beginPath();for(let i=0;i<q;i++){const a=i/q*6.28319-1.5708;c.lineTo(o.cx+Math.cos(a)*o.r,o.cy+Math.sin(a)*o.r)}c.closePath();c.fill();c.stroke();c.globalAlpha=1}}
c.strokeStyle='#ffe14a';c.lineWidth=7;c.beginPath();U.iz.forEach((p,i)=>{const q=U.iz[i-1];if(!i)c.moveTo(p[0],p[1]);else c.quadraticCurveTo(q[0],q[1],(p[0]+q[0])/2,(p[1]+q[1])/2)});c.stroke();c.restore();
if(b){c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`700 ${R*.66}px Comfortaa,sans-serif`;c.fillText('%'+Math.round(U.puan*yum(sin(0,1,t/1))),M[0],M[1]-R*.02);c.font=`800 ${Math.min(17,W*.043)}px "Nunito Sans",sans-serif`;c.fillStyle='#ffe14a';c.fillText(U.puan>=94?'Neredeyse kusursuz':U.puan>=85?'Çok iyi':U.puan>=70?'Fena değil':'Biraz yamuk oldu',M[0],M[1]+R*.46)}}
function olc(){gd=Math.min(2,devicePixelRatio||1);const w=yol.clientWidth,h=yol.clientHeight;if(U.mod!=='bekle'&&W&&(Math.abs(w-W)>2||Math.abs(h-H)>90)){U.iz=[];mod('bekle')}W=w;H=h;O.width=W*gd;O.height=H*gd;U.kir=1}
mod('bekle');olc();addEventListener('resize',olc);document.fonts?.ready.then(()=>U.kir=1);
hazir=s=>{if(U.mod==='oyna'&&s!==OY)mod('bekle');const a=[0,1,8].includes(s);$('#kapat').style.color=a?'#08255a':'';$('#kapat').style.filter=a?'none':''};
(function don(){ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1)oyunCiz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
