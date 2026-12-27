'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Bilinmeyen bitki (kapak)", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Yalnız yazıdan oluşan sayfa", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Oyundaki yazı parçası", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Karışık bitki", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Güneş çizimi", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Yıldız işaretli sayfa", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Kitabın üstten görünüşü", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Deri kapak", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Wilfrid Voynich kitaplarının arasında", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Bitki sayfası", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Daire çizimi", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Bitki sayfası", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Bitki sayfası (geçişte)", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Beinecke Kütüphanesi, Yale", "Gunnar Klack, Wikimedia Commons, CC BY-SA 2.0"], ["Kütüphanenin kitap kulesi", "Karlfonza, Wikimedia Commons, CC BY-SA 4.0"]],OY=2,NOT='Oyundaki parça ve kapaktaki bilinmeyen harfler kitabın gerçek sayfasından alındı.';
const S=[
['kapak','<h1><i class="esk a"></i><i class="esk b"></i><span>Voynich</span><span>El Yazması</span></h1><div class="alt"><p>Yaklaşık 600 yaşında olan ve bugüne kadar kimsenin okuyamadığı bir kitaptır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['dil','<h2>Bu harfler hiçbir yerde yok</h2><p>Kitapta yaklaşık <b>38.000 kelime</b> var ama alfabesi bilinen hiçbir alfabeye uymuyor. Aynı yazı başka hiçbir kitapta görülmedi.</p><p>Rastgele karalamaya da benzemiyor. Yazan kişi duraksamadan, neredeyse hiç düzeltme yapmadan yazmış.</p>','a',''],
['oyun','','av',''],
['bitki','<h2>Dünyada olmayan bitkiler</h2><p class="et e1">Çiçeği bir bitkiden</p><p class="et e2">Yaprağı başka bitkiden</p><p class="et e3">Kökü bambaşka bir bitkiden</p><p class="dip">Kitabın yarısı böyle bitkilerle dolu. Uzmanlar <b>birkaçı dışında</b> hangi bitki olduklarında anlaşamıyor.</p>','x','bit'],
['gunes','<h2>Güneşler, yıldızlar, katlanan sayfalar</h2><p>Kitabın ortasında yüzü olan güneşler, yıldızlar ve on iki burcun resimleri var.</p><p>Bazı sayfalar harita gibi katlanıyor. En büyüğü <b>altı sayfa genişliğinde</b> açılıyor ve üstünde küçük kaleler çizili.</p>','a',''],
['konu','<h2>Peki ne anlatıyor?</h2><p>Kesin bilen yok. Bitkilere, kavanozlara ve kısa tariflere benzeyen sayfalara bakanlar onu bir <b>şifa kitabı</b> sanıyor.</p><p>Son bölümde resim yok. Yalnız başına küçük yıldızlar konmuş yüzlerce kısa yazı var.</p>','a',''],
['yas','<h2>Yaşını dana derisi söyledi</h2><p>Sayfaları kâğıt değil, dana derisi. Bilim insanları 2009’da dört sayfadan minik parçalar kesip yaşını ölçtü.</p><p>Deri <b>1404 ile 1438</b> arasından çıktı. Yani İstanbul’un fethinden bile önce hazırlanmıştı.</p>','a',''],
['kral','<h2>Bir servete satıldığı söyleniyor</h2><p>1660’lardan kalan bir mektuba göre İmparator Rudolf bu kitap için <b>600 altın</b> ödedi.</p><p>Bilinen ilk kesin sahibi Praglı bir simyacıydı. Yıllarca uğraştı, okuyamadı ve kitabın rafında boşuna yer kapladığını yazdı.</p>','a',''],
['adam','<h2>Adını bir kitapçıdan aldı</h2><p>Eski kitap satıcısı <b>Wilfrid Voynich</b> onu 1912’de İtalya’da, satılık eski kitapların arasında buldu.</p><p>Ömrünün kalan 18 yılında yazıyı çözdürmeye çalıştı ama tek satırını bile okuyamadan öldü.</p>','a',''],
['savas','<h2>Savaş şifrelerini kıran da çözemedi</h2><p>William Friedman, İkinci Dünya Savaşı’nda Japonların en gizli şifresini kıran ekibin başındaydı.</p><p>Sonra bu kitaba yıllarını verdi. <b>O da başaramadı.</b></p>','a',''],
['cozdum','<h2>Her yıl biri “çözdüm” diyor</h2><p>Kimi Latince dedi, kimi İbranice. Bir Türk mühendis de 2018’de oğullarıyla birlikte kitabın <b>eski Türkçe</b> olduğunu öne sürdü.</p><p>Hiçbiri uzmanları ikna edemedi. Çünkü yöntemleri bütün kitabı anlamlı biçimde okumaya yetmedi.</p>','a',''],
['sahte','<h2>Koca bir şaka olabilir mi?</h2><p>Bazı araştırmacılar yazının anlamsız olabileceğini düşünüyor. Ama harfleri inceleyen bir uzman kitapta <b>beş ayrı kişinin</b> el yazısını buldu.</p><p>Beş kişinin 200’den fazla sayfayı yalnız şaka için doldurması zor görünüyor.</p>','a',''],
['bugun','<h2>Bugün nerede?</h2><p>1969’dan beri ABD’deki Yale Üniversitesi’nin bu özel kütüphanesinde saklanıyor.</p><p>Duvarları, kitapları güneşten koruyan ince mermerden. Voynich’in <b>bütün sayfaları internette ücretsiz.</b> İsteyen herkes çözmeyi deneyebilir.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Kim yazdı?</dt><dd>Bilinmiyor. Kitabın hiçbir yerinde okunabilen bir imza yok.</dd></div><div><dt>Kaç sayfa?</dt><dd>Yaklaşık 240. En az 28 sayfası da kayıp.</dd></div><div><dt>Voynich kendisi uydurmuş olabilir mi?</dt><dd>Çok zor. Kitaptan söz eden 1639 tarihli bir mektup var.</dd></div><div><dt>Büyük mü?</dt><dd>Hayır. Bir okul defteri kadar.</dd></div><div><dt>Yapay zekâ çözemez mi?</dt><dd>Denendi. Elde aynı yazıyla yazılmış başka bir örnek olmadığı için o da takılıyor.</dd></div></dl>','u','yes'],
['bitis','<h2>Son söz hâlâ söylenmedi</h2><p>Birileri bu kitabı özenle yazdı ve içine bir şey sakladı ya da saklamış gibi yaptı. <b>Cevabı bulan ilk kişi sen de olabilirsin.</b></p><div class="ikili"><button data-git="2">Kelimeyi ara</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: üçe katlanmış parşömen gelir, önce üst sonra alt kapağı açılır */
const TAU=Math.PI*2,KA={};for(const a of['kat','ic']){KA[a]=new Image();KA[a].src='voynich/'+a+'.webp'}
const evre=e=>[kad(0,.30,e),kad(.27,.62,e)*Math.PI,kad(.58,.96,e)*Math.PI];
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>.975){s.clipPath='none';return}const[,a,b]=evre(e),h=H/3,ca=Math.cos(a),cb=Math.cos(b);
 let P=[];const ua=ca<0?h+ca*h:h,ga=ca<0?Math.sin(a)*W*.09:0;
 const alt=b>0?h*2-cb*h:h;if(ca>=0&&b<=0){s.clipPath='inset(0 0 100% 0)';return}
 const gb=cb<0?Math.sin(b)*W*.09:0;P.push([-ga,ua],[W+ga,ua],[W,h]);if(b>0){P.push([W,Math.min(alt,h*2)]);if(cb<0)P.push([W+gb,alt],[-gb,alt]);P.push([0,Math.min(alt,h*2)])}P.push([0,h]);
 s.clipPath='polygon('+P.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')'}
const temiz=()=>{};
/* menteşesi y'de olan kapak: boy>0 aşağı, <0 yukarı açılır */
const kapak=(c,m,W,h,y,boy,ge,ters)=>{const n=30,mw=m.naturalWidth,mh=m.naturalHeight;for(let i=0;i<n;i++){const t=i/n,g=ge*t*2,yy=y+boy*t,dy=boy/n,sy=ters?1-(i+1)/n:t;c.drawImage(m,0,sy*mh,mw,mh/n,-g/2,Math.min(yy,yy+dy)-.4,W+g,Math.abs(dy)+.9)}};
function ust(c,e,n,W,H){if(e<=.002||e>=.975||!KA.kat.naturalWidth||!KA.ic.naturalWidth)return;const[g,a,b]=evre(e),h=H/3,ca=Math.cos(a),cb=Math.cos(b),kay=(1-g)*H*.75;
 const ol=.62*g*(1-kad(.80,.97,e));/* gelen kâğıdın çevresi kararır */
 const u=ca<0?h+ca*h:h,al=cb<0?h*2-cb*h:h*2;c.fillStyle=`rgba(5,10,18,${ol})`;c.fillRect(0,0,W,u+kay);c.fillRect(0,al+kay,W,H);
 c.save();if(g<1){c.translate(W/2,h*1.5+kay);c.rotate((1-g)*-.16);c.translate(-W/2,-h*1.5)}
 let gr=c.createLinearGradient(0,u-26,0,u);gr.addColorStop(0,'#0000');gr.addColorStop(1,'#0007');c.fillStyle=gr;c.fillRect(0,u-26,W,26);gr=c.createLinearGradient(0,al,0,al+34);gr.addColorStop(0,'#0009');gr.addColorStop(1,'#0000');c.fillStyle=gr;c.fillRect(0,al,W,34);
 /* alt kapak: kapalıyken orta bölmeyi örter */
 if(b<=0)kapak(c,KA.ic,W,h,h*2,-h,0,1);else if(cb>=0){kapak(c,KA.ic,W,h,h*2,-h*cb,Math.sin(b)*W*.09,1);c.fillStyle=`rgba(8,6,4,${.5*Math.sin(b)})`;c.fillRect(-W*.1,h*2-h*cb,W*1.2,h*cb)}else{const q=c.createLinearGradient(0,h*2,0,al);q.addColorStop(0,`rgba(8,6,4,${.55*Math.sin(b)})`);q.addColorStop(1,`rgba(255,250,235,${.18*Math.sin(b)})`);c.fillStyle=q;c.fillRect(0,h*2,W,al-h*2)}
 /* üst kapak */
 if(ca>=0){if(ca>.004){kapak(c,KA.kat,W,h,h,h*ca,Math.sin(a)*W*.09,0);c.fillStyle=`rgba(8,6,4,${.55*Math.sin(a)})`;c.fillRect(-W*.1,h,W*1.2,h*ca);const q=c.createLinearGradient(0,h+h*ca,0,h+h*ca+40*Math.sin(a)+1);q.addColorStop(0,'#0008');q.addColorStop(1,'#0000');c.fillStyle=q;if(a>0)c.fillRect(0,h+h*ca,W,40)}}else{const q=c.createLinearGradient(0,h,0,u);q.addColorStop(0,`rgba(8,6,4,${.55*Math.sin(a)})`);q.addColorStop(1,`rgba(255,250,235,${.18*Math.sin(a)})`);c.fillStyle=q;c.fillRect(0,u,W,h-u)}
 /* kat izleri */
 const iz=1-kad(.86,.97,e);for(const[y,v]of[[h,ca<0],[h*2,cb<0]])if(v){const q=c.createLinearGradient(0,y-9,0,y+9);q.addColorStop(0,'#0000');q.addColorStop(.48,`rgba(0,0,0,${.45*iz})`);q.addColorStop(.52,`rgba(255,248,225,${.4*iz})`);q.addColorStop(1,'#0000');c.fillStyle=q;c.fillRect(0,y-9,W,18)}
 c.restore()}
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
/* ---- aynı kelimeyi bul ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['parca','oyun'])(R_[a]=new Image()).src='voynich/'+a+'.webp';
/* parçadaki yerleri: orta x, orta y, yarı en, yarı boy (0-1) */
const YER=[[.760,.066,.125,.052],[.413,.150,.125,.050],[.620,.745,.142,.052],[.164,.925,.146,.050]],YAKIN=[.215,.632,.165,.045];
const AB=$('#ab'),yaz=t=>{$('#ps').textContent=t},BASLA=$('#ps').textContent;let bul_=[],on='',ipu=0,yan=[],sonDok=0,acik=false,tamamZ=0;
const alan=()=>{const W=yol.clientWidth,H=yol.clientHeight,w=Math.min(W,H*.50);return[(W-w)/2,H*.075,w,w*1240/1300]};
AB.addEventListener('click',e=>{if(bul_.length>=4)return;const a=L[OY].z.getBoundingClientRect(),[X,Y,w,h]=alan(),u=(e.clientX-a.left-X)/w,v=(e.clientY-a.top-Y)/h,z=performance.now();sonDok=z;
 if(!e.clientX&&!e.clientY){const i=YER.findIndex((_,k)=>!bul_.some(b=>b[0]===k));if(i>=0)ekle(i,z);return}
 const i=YER.findIndex(([x,y,p,q])=>Math.abs(u-x)<p+.02&&Math.abs(v-y)<q+.012);if(i>=0){if(!bul_.some(b=>b[0]===i))ekle(i,z);return}
 yan.push([u,v,z]);if(yan.length>5)yan.shift();const[x,y,p,q]=YAKIN;yaz(Math.abs(u-x)<p&&Math.abs(v-y)<q?'Çok yaklaştın! O kelimenin başında fazladan bir harf var.':'O başka bir kelime. Baştaki 4’e benzeyen harfi ve uzun iki direği ara.')});
const ekle=(i,z)=>{bul_.push([i,z]);const k=4-bul_.length;yaz(k?['Buldun! Son bir tane kaldı.','Buldun! İki tane daha var.','Buldun! Üç tane daha var.'][k-1]:'Hepsini buldun! Gerçek dillerde de kelimeler böyle tekrar eder. Bu yüzden birçok araştırmacı yazının bir anlamı olduğunu düşünüyor.');if(!k){tamamZ=z;$('#ye').hidden=false}};
$('#ye').addEventListener('click',()=>{bul_=[];yan=[];$('#ye').hidden=true;yaz(BASLA);sonDok=performance.now()});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.parca.naturalWidth||!R_.oyun.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}if(!acik){acik=true;sonDok=z}
 const c=c2,[X,Y,B,E]=alan();c.setTransform(d,0,0,d,0,0);c.drawImage(R_.oyun,0,0,W,H);c.drawImage(R_.parca,X-B*.04,Y-E*.05,B*1.08,E*1.10);
 /* ipucu: uzun süre dokunulmazsa bir tanesi hafifçe parlar */
 if(bul_.length<4&&z-sonDok>9000){const i=YER.findIndex((_,k)=>!bul_.some(b=>b[0]===k)),[x,y,p,q]=YER[i],k=.5+.5*Math.sin(z/330);c.save();c.globalCompositeOperation='multiply';const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(150,215,90,${.75*k})`);g.addColorStop(1,'rgba(150,215,90,0)');c.translate(X+x*B,Y+y*E);c.scale(p*B*1.25,q*E*1.9);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
 for(const[i,t]of bul_){const[x,y,p,q]=YER[i],k=yu(Math.min(1,(z-t)/480));c.save();c.translate(X+x*B,Y+y*E);c.rotate(-.03+i*.02);c.strokeStyle='#1c7a45';c.lineCap='round';c.lineWidth=3.2;c.beginPath();const n=60;for(let j=0;j<=n*k;j++){const a=-2.2+j/n*(TAU*1.07),r=1+.05*Math.sin(j*.21+i)+j/n*.06;c.lineTo(Math.cos(a)*p*B*1.02*r,Math.sin(a)*q*E*1.12*r)}c.stroke();c.restore()}
 yan=yan.filter(q=>z-q[2]<700);for(const[u,v,t]of yan){const k=(z-t)/700;c.strokeStyle=`rgba(160,40,40,${1-k})`;c.lineWidth=3;const r=9+k*5,x=X+u*B,y=Y+v*E;c.beginPath();c.moveTo(x-r,y-r);c.lineTo(x+r,y+r);c.moveTo(x+r,y-r);c.lineTo(x-r,y+r);c.stroke()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
