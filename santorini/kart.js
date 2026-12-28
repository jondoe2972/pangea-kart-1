'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Oia köyünün mavi kubbeleri (kapak)", "Danbu14, Wikimedia Commons, CC BY-SA 3.0"], ["Körfez ve Nea Kameni adası", "Norbert Nagel, Wikimedia Commons, CC BY-SA 3.0"], ["Uzaydan Santorini, ASTER", "NASA, Wikimedia Commons, kamu malı"], ["Körfezin uçurumları", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["Safran toplayan kız, Akrotiri duvar resmi", "Zde, Wikimedia Commons, CC BY-SA 4.0"], ["Boks yapan çocuklar, Akrotiri duvar resmi", "Carole Raddato from FRANKFURT, Germany, Wikimedia Commons, CC BY-SA 2.0"], ["Gece Santorini", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["Nea Kameni’de kükürt", "Holger Uwe Schmitt, Wikimedia Commons, CC BY-SA 4.0"], ["Oia köyü", "Giles Laurent, Wikimedia Commons, CC BY-SA 4.0"], ["Kırmızı Plaj", "Anthony Baratier, Wikimedia Commons, CC BY-SA 4.0"], ["Santorini üzüm bağı", "Norbert Nagel, Wikimedia Commons, CC BY-SA 3.0"], ["Oia’da ev ve begonvil", "Mustang Joe, Wikimedia Commons, CC0"], ["Uçurum kenarında teras", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["Mavi kubbe", "Kevin Poh, Wikimedia Commons, CC BY 2.0"]],OY=2,NOT='Haritada adanın patlamadan önceki kısmı bizim çizimimizdir. O günkü biçimi kesin olarak bilinmiyor.';
const S=[
['kapak','<h1 aria-label="Santorini">Santorini</h1><img class="onde" src="santorini/on.avif" alt=""><div class="alt"><p>Dev bir yanardağ patlamasının ortasını yuttuğu ve insanların kalan uçurumların tepesine bembeyaz köyler kurduğu adadır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['cukur','<h2>Gemiler bir yanardağın içinde</h2><p>Bu körfez aslında çökmüş bir yanardağın <b>dev çukurudur.</b> Deniz çukura dolmuş, kenarları da bugünkü ada olarak kalmış.</p><p>Ortadaki kara ada ise yanardağın hâlâ çalışan kısmıdır.</p>','a',''],
['oyun','','harita',''],
['ucurum','<h2>Uçurumlar 300 metre yüksekte</h2><p>Denizden dimdik yükselen bu duvar, patlamada çöken dağın <b>iç yüzüdür.</b></p><p>Duvardaki renkli katmanlar daha eski patlamalardan kaldı. Yanardağ yüz binlerce yıl boyunca defalarca patlamış.</p>','a',''],
['sehir','<h2>Külün altından şehir çıktı</h2><p>Patlama, Akrotiri adlı şehri metrelerce külle örttü. Kazılarda <b>üç katlı evler,</b> kanalizasyon ve duvar resimleri bulundu.</p><p>Bu resim yaklaşık 3.600 yaşında. Kül onu ışıktan ve havadan korudu.</p>','a',''],
['kacis','<h2>Şehirde kimse bulunamadı</h2><p>Pompeii’nin aksine burada külün altında kalmış <b>tek bir insan bulunmadı.</b> Kazılarda bulunan altın eşya da yalnız bir taneydi.</p><p>Araştırmacılara göre halk tehlikeyi erken fark etti ve değerli eşyasını alıp kaçtı. Nereye gittikleri bilinmiyor.</p>','a',''],
['efsane','<h2>Atlantis burası mıydı?</h2><p>Platon, bir gecede denize gömülen zengin bir ada anlatmıştı. Santorini’nin hikâyesi buna <b>çok benziyor.</b></p><p>Bazı araştırmacılar efsanenin bu patlamadan doğduğunu düşünüyor. Pek çoğu ise Atlantis’in tamamen uydurma olduğunu söylüyor.</p>','a','gece'],
['canli','<h2>Yanardağ hâlâ canlı</h2><p>Körfezin ortasındaki Nea Kameni adasında en son <b>1950’de</b> patlama oldu. Yerden bugün de sıcak gaz çıkıyor. Bu sarı lekeler kükürttür.</p><p>Tekneyle gelen turistler kraterin kenarında yürüyebiliyor.</p>','a',''],
['beyaz','<h2>Evler neden bembeyaz?</h2><p>Beyaz kireç güneşi geri yansıtır ve evi serin tutar. 1938’de kolera salgını çıkınca evlerin <b>mikrop kırsın diye</b> kireçlenmesi de istendi.</p><p>Kubbelerin neden mavi olduğu ise kesin bilinmiyor. Mavi boyanın ucuz ve bol olduğu anlatılır.</p>','a',''],
['kirmizi','<h2>Bu plaj neden kırmızı?</h2><p>Kayalar yanardağdan çıkan <b>demirli taşlardır.</b> Demir havayla buluşunca paslanıp kızarmış. Plajdaki çakıllar da bu kayalardan kopuyor.</p><p>Yamaçtan sık sık taş düştüğü için plaj zaman zaman kapatılıyor.</p>','a',''],
['bag','<h2>Üzümler yerde sepet gibi büyür</h2><p>Adada rüzgâr sert, yağmur azdır. Çiftçiler bu yüzden asmayı <b>sepet biçiminde</b> yere doğru örer. Üzüm sepetin içinde korunur.</p><p>Bitki suyunun bir kısmını geceleri denizden gelen nemden alır.</p>','a',''],
['deprem','<h2>11 bin kişi adadan ayrıldı</h2><p>Şubat 2025’te adanın yakınında binlerce deprem oldu. Halkın çoğu <b>bir hafta içinde</b> gemi ve uçakla gitti. Büyük bir yıkım yaşanmadı.</p><p>1956’daki büyük depremde ise en az 53 kişi ölmüştü.</p>','a',''],
['kalabalik','<h2>15 bin kişiye 3 milyon turist</h2><p>Adada yaklaşık 15 bin kişi yaşıyor. Yılda gelen turist sayısı ise belediyeye göre <b>3 milyonu geçiyor.</b></p><p>En kalabalık günlerde gemilerden 17 bin kişi iniyordu. Belediye bunu 8 binle sınırlamak istedi.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Santorini nerede?</dt><dd>Yunanistan’da, Ege Denizi’nin güneyindedir. Yunanistan ana karasına yaklaşık 200 kilometre uzaktadır.</dd></div><div><dt>Patlama ne kadar büyüktü?</dt><dd>Son birkaç bin yılın en büyük patlamalarından biriydi. Kül sütunu 30 kilometreden yükseğe çıktı.</dd></div><div><dt>Tekrar patlar mı?</dt><dd>Küçük patlamalar yine olabilir. Bilim insanları yanardağı aletlerle sürekli izliyor.</dd></div><div><dt>Adı nereden geliyor?</dt><dd>Adadaki eski Santa Irini Kilisesi’nin adından geliyor. Yunanlar adaya Thira da der.</dd></div></dl>','u','mavi'],
['bitis','<h2>Felaketten doğan manzara</h2><p>Bu manzarayı var eden şey tarihin en büyük patlamalarından biri. Beyaz evler bugün <b>o yaranın kenarında</b> duruyor.</p><div class="ikili"><button data-git="2">Zamanı ilerlet</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: aşağıdan mavi bir kubbe yükselir, yeni sayfa kubbenin içinde açılır */
const TAU=Math.PI*2;function kub(e,W,H){const t=kos(0,1,e),g=t*t*.55+t*.45,R=W*.46+(H*1.06-W*.46)*Math.pow(g,1.7),b=W*.16*(1-kad(.62,1,t));return{X:W/2,R,Y:H*1.03-H*1.17*g+R,b}}
const yolu=(o,r,H)=>{const y=Math.max(o.Y,o.Y),d=Math.max(H+4,y+1);return`M${o.X-r} ${d}V${y}A${r} ${r} 0 0 1 ${o.X+r} ${y}V${d}Z`};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.999){s.clipPath='none';return}if(e<=.001){s.clipPath='inset(0 0 100% 0)';return}const o=kub(e,W,H);s.clipPath=`path("${yolu(o,o.R-o.b*1.26+1,H)}")`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.003||e>=.997)return;const o=kub(e,W,H),{X,Y,R,b}=o,h=(a,i,f)=>{const p=new Path2D(yolu(o,a,H));p.addPath(new Path2D(yolu(o,i,H)));c.fillStyle=f;c.fill(p,'evenodd')};if(b<.6)return;
 c.save();c.shadowColor='#04246066';c.shadowBlur=24;c.shadowOffsetY=-4;h(R,R-b,'#1560d8');c.restore();
 const g=c.createRadialGradient(X,Y,R-b,X,Y,R);g.addColorStop(0,'#0a3aa0');g.addColorStop(.35,'#1258cf');g.addColorStop(.8,'#2b86f4');g.addColorStop(1,'#64b0ff');h(R,R-b,g);
 const l=c.createLinearGradient(X-R,0,X+R,0);l.addColorStop(0,'rgba(255,255,255,.12)');l.addColorStop(.3,'rgba(255,255,255,.34)');l.addColorStop(.46,'rgba(255,255,255,0)');l.addColorStop(1,'rgba(0,14,70,.42)');h(R,R-b,l);
 const w=c.createLinearGradient(X-R,0,X+R,0);w.addColorStop(0,'#fff');w.addColorStop(.6,'#f3f6fa');w.addColorStop(1,'#c3cfde');h(R-b,R-b*1.26,w)}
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
/* ---- zaman sürgüsü: gerçek uydu fotoğrafı üstünde ada değişir ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['bos','yeni','eski']){R_[a]=new Image();R_[a].src='santorini/'+a+'.avif'}
const Z=$('#zam');let he=0,t=0,on='',elle=0;Z.addEventListener('input',()=>{he=Z.value/100;elle=1});
const D=[['Patlamadan önce','Sürgüyü sağa çek ve adanın başına gelenleri izle.'],['Patlamadan önce','Körfezin yerinde kara vardı. Güneyde kalabalık bir liman şehri kurulmuştu.'],['3.600 yıl önce','Yanardağ patlıyor. Kül göğe yükseliyor ve boşalan dağ kendi içine çöküyor.'],['Çukura deniz doldu','Dağın ortası yok oldu. Geriye bugünkü adanın halka biçimi kaldı.'],['2.000 yıl önce','Denizin altından lav çıktı ve ortada küçük bir ada doğdu.'],['1707 yılı','Hemen yanında yeni bir ada daha yükseldi ve patlamalarla büyüdü.'],['Bugün','Uzaydan bakınca eski dağın kenarını hâlâ görebilirsin. Ortadaki adalar da büyümeye devam edebilir.']];
let yz=-1;function yaz(){const f=t<.05?(elle?1:0):t<.55?1:t<1.45?2:t<2?3:t<2.8?4:t<3.65?5:6;if(f===yz)return;yz=f;$('#yil').textContent=D[f][0];$('#ky').textContent=D[f][1]}
/* kül bulutu parçaları önceden çizilir */
const PF=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const a=r()*TAU,d=r()*34,X=64+Math.cos(a)*d,Y=64+Math.sin(a)*d,q=10+r()*16,g=x.createRadialGradient(X-q*.3,Y-q*.35,0,X,Y,q),v=150+r()*80|0;g.addColorStop(0,`rgba(${v+20},${v+8},${v-4},.5)`);g.addColorStop(.6,`rgba(${v-50},${v-60},${v-66},.32)`);g.addColorStop(1,'rgba(60,50,50,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,q,0,7);x.fill()}return c})();
const PU=Array.from({length:30},(_,i)=>{const a=i*2.39996,d=Math.sqrt((i+.5)/30);return[a,d,.65+((i*37)%17)/17*.7,(i*53)%19/19]});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.bos.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 t+=(he-t)*.09;if(Math.abs(he-t)<.002)t=he;yaz();const c=c2;c.setTransform(d,0,0,d,0,0);c.fillStyle='#01003d';c.fillRect(0,0,W,H);
 const iw=Math.min(W*1.04,H*.56),k=iw/1191,ih=1230*k,x0=(W-iw)/2,y0=H*.055,P=(a,b)=>[x0+a*k,y0+b*k];const sal=t>.55&&t<1.45?Math.sin(z*.05)*2.2*Math.sin((t-.55)/.9*Math.PI):0;
 c.save();c.translate(sal,sal*.6);c.drawImage(R_.bos,x0,y0,iw,ih);
 /* eski kara */
 const es=1-kad(.85,1.45,t);if(es>.002&&R_.eski.naturalWidth){c.globalAlpha=es;c.drawImage(R_.eski,x0,y0,iw,ih);c.globalAlpha=1}
 /* sonradan doğan iki ada */
 const dog=(a,X,Y,q,sx,sy,sw,sh)=>{if(a<=0||!R_.yeni.naturalWidth)return;const[u,v]=P(X,Y),r=q*k*(.18+.95*a);const pr=Math.sin(Math.min(1,a)*Math.PI);c.save();c.beginPath();c.arc(u,v,r,0,7);c.clip();c.filter='none';c.drawImage(R_.yeni,sx-390,sy-540,sw,sh,...P(sx,sy),sw*k,sh*k);c.restore();if(pr>.02){const g=c.createRadialGradient(u,v,0,u,v,r*1.5);g.addColorStop(0,`rgba(255,190,80,${.85*pr})`);g.addColorStop(.4,`rgba(255,80,20,${.55*pr})`);g.addColorStop(1,'rgba(255,60,0,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.arc(u,v,r*1.5,0,7);c.fill();c.restore();c.globalAlpha=.55*pr;for(let i=0;i<5;i++){const o=(z/2600+i/5)%1,s=q*k*(.5+o*1.1);c.globalAlpha=.5*pr*(1-o)*Math.min(1,o*5);c.drawImage(PF,u-s/2+o*q*k*.7,v-s/2-o*q*k*1.0,s,s)}c.globalAlpha=1}};
 dog(kad(2.0,2.6,t),446,697,62,392,640,112,112);dog(kad(2.9,3.55,t),535,632,100,455,540,160,175);
 /* patlama */
 const p=kos(0,1,(t-.55)/.95);if(p>0&&p<1){const[u,v]=P(470,600),gu=Math.sin(p*Math.PI),ge=560*k*yu(Math.min(1,p*1.7)),so=1-kad(.62,1,p);
  let g=c.createRadialGradient(u,v,0,u,v,240*k*(.4+gu));g.addColorStop(0,`rgba(255,236,170,${gu})`);g.addColorStop(.3,`rgba(255,120,30,${.85*gu})`);g.addColorStop(1,'rgba(255,40,0,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.arc(u,v,240*k*(.4+gu),0,7);c.fill();c.restore();
  for(const[a,q,b,f]of PU){const r=q*ge,s=(150+150*b)*k*(.45+p*1.5),X=u+Math.cos(a+z*.00005)*r,Y=v+Math.sin(a+z*.00005)*r;c.save();c.globalAlpha=so*Math.min(1,p*6)*.92;c.translate(X,Y);c.rotate(f*6+z*.00012*(f>.5?1:-1));c.drawImage(PF,-s/2,-s/2,s,s);c.restore()}
  if(p<.5){g=c.createRadialGradient(u,v,0,u,v,120*k*(.6+gu));g.addColorStop(0,`rgba(255,220,130,${.9*(1-p*2)})`);g.addColorStop(1,'rgba(255,90,10,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.arc(u,v,120*k*(.6+gu),0,7);c.fill();c.restore()}
  c.lineWidth=2;c.strokeStyle=`rgba(255,255,255,${.35*so})`;c.beginPath();c.arc(u,v,ge*1.35,0,7);c.stroke()}
 c.restore()}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
