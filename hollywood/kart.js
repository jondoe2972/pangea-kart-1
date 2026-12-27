'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Yazı ve yamaç (kapak ve şaka sayfası)", "Carol M. Highsmith, Wikimedia Commons, kamu malı"], ["Hollywoodland, 1920’ler", "Unknown, Wikimedia Commons, kamu malı"], ["Hollywoodland havadan, 1920’ler (ışıklar eklendi)", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Bugünkü yazı", "466654, Wikimedia Commons, CC0"], ["Harflerin arka yüzü", "Robert Barlow, Wikimedia Commons, CC BY 3.0"], ["Havadan yazı", "Jnellisnc, Wikimedia Commons, CC BY-SA 4.0"], ["Alacakaranlıkta arkadan", "Jeremy Bishop tidesinourveins, Wikimedia Commons, CC0"], ["Helikopter ve yazı", "Coast Guard, Wikimedia Commons, kamu malı"], ["Zirveyi kurtarın yazısı, 2010", "SAVETHEPEAK.jpg : Ian Rutherford derivative work: Monkeynutbar at en.wikipedia, Wikimedia Commons, CC BY 2.0"], ["Uzay mekiği Endeavour, 2012", "NASA Armstrong Flight Research Center / NASA/Tom Tschida, Wikimedia Commons, kamu malı"], ["Yamaçta yazı", "Jon Sullivan, Wikimedia Commons, kamu malı"], ["Palmiyeli sokak", "Caleb George seemoris, Wikimedia Commons, CC0"]],OY=7,NOT='';
const S=[
['kapak','<h1 aria-label="Hollywood Yazısı"><span class="tam"><i></i><i></i><i></i><i></i><i></i><i></i></span></h1><div class="alt"><p>Sinemanın en ünlü yazısı aslında bir arsa reklamıydı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['ilan','<h2>Sonunda LAND yazıyordu</h2><p>1923’te bu tepede ev arsaları satılıyordu. Mahallenin adı <b>Hollywoodland</b> idi, tepeye de adını yazdılar.</p><p>Bir buçuk yıl sonra sökülecekti. Sinema büyüyünce kimse sökmeye kıyamadı.</p>','a',''],
['isik','<span class="tam" aria-hidden="true"><i class="is is1"></i><i class="is is2"></i><i class="is is3"></i></span><div class="alt"><h2>4.000 ampulle yanıp sönerdi</h2><p>Önce HOLLY, sonra WOOD, en son LAND yanardı. Ardından <b>bütün yazı birden</b> parlardı.</p><p>On yıl kadar sürdü. Yeni sahipleri elektriği pahalı bulup kapattı.</p></div>','a','isikli'],
['land','<h2>LAND 1949’da söküldü</h2><p>Yazı bakımsız kaldı, H harfi yıkıldı. Komşular <b>“çirkin duruyor, kaldırın”</b> diye şikâyet etti.</p><p>Belediyeyle anlaşıldı. Harfler onarıldı, LAND kısmı söküldü ve geriye bugünkü ad kaldı.</p>','a',''],
['harf','<h2>Dokuz kişi birer harf aldı</h2><p>1978’de fırtına O’ları parçaladı. Yeni yazı için <b>her harfe bir bağışçı</b> bulundu, harf başına yaklaşık 28 bin dolar verdiler.</p><p>Rock şarkıcısı Alice Cooper bir O aldı. Onu komedyen Groucho Marx’ın anısına bağışladı.</p>','a',''],
['buyuk','<h2><em>13,7 m</em>Bir harfin boyu bu kadar</h2><p>Her biri <b>dört beş katlı bir bina</b> yüksekliğinde. En genişi 12 metreye yaklaşıyor.</p><p>Harfler eğri büğrü görünür, çünkü ilk yazı yamacın kıvrımına göre dizilmişti. Yenisi de öyle yapıldı.</p>','a','dev'],
['arka','<h2>Arkası böyle</h2><p>Önden bembeyaz, arkadan <b>çelik iskelet</b>. Harfler betona gömülü direklerin üstünde duruyor.</p><p>Arkasındaki tepeye yürüyerek çıkılıyor. Şehir oradan ayaklarının altında kalıyor.</p>','a',''],
['oyun','','say','acik'],
['heli','<h2>Dokunmaya kalkma</h2><p>Etrafında <b>kameralar ve hareket algılayıcılar</b> var. Yaklaşanı önce hoparlörden uyarıyorlar.</p><p>Gitmeyen için polis geliyor. Bu alarm sistemini 2000 yılında kurdular.</p>','a',''],
['peak','<h2>2010’da başka bir şey yazdı</h2><p>Arkasındaki tepeye villa yapılacaktı. Harfler <b>“zirveyi kurtarın”</b> yazısıyla kapatıldı ve para toplandı.</p><p>12,5 milyon dolar bulundu. Arazi satın alındı ve parka katıldı.</p>','a',''],
['mekik','<h2>Uzay mekiği de geçti</h2><p>2012’de emekliye ayrılan Endeavour, <b>bir uçağın sırtında</b> müzeye taşınıyordu.</p><p>Yolda bu tepenin üstünden de uçtu. Fotoğrafı NASA çekti.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Geceleri ışıklı mı?</dt><dd>Hayır, gece karanlıkta kalır. Yalnız 1984 Olimpiyatları gibi çok özel günlerde aydınlatıldı.</dd></div><div><dt>En iyi nereden görünür?</dt><dd>Griffith Gözlemevi’nin önünden. Giriş ücretsiz.</dd></div><div><dt>Filmlerde yıkılan gerçek yazı mı?</dt><dd>Hayır. O sahneler maket ya da bilgisayarla yapılıyor.</dd></div><div><dt>İlk harfler nerede?</dt><dd>2005’te internette satıldı. Bir ressam sacların üstüne eski film yıldızlarını çizdi.</dd></div></dl>','u','gece'],
['son','<h2>Şimdi sokaktan bak</h2><p>Los Angeles’ta yürürken <b>ağaçların arasından</b> birden karşına çıkar. Bu fotoğrafta da var, bulabildin mi?</p><div class="ikili"><button data-git="7">Şakaları bul</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: film klaketi yeni sayfanın üst kenarında yükselir, yolda şak diye kapanır */
const TAU=Math.PI*2,KL=46;
const ky=(e,H)=>H+KL*2.6-(H+KL*4.4)*(e<.5?yu(e*2)*.5:.5+yu((e-.5)*2)*.5);
const aci=e=>{const a=.34*kad(.02,.22,e);if(e<.40)return a;if(e<.47)return .34*(1-Math.pow((e-.40)/.07,2));const t=(e-.47)/.10;return t<1?Math.abs(Math.sin(t*Math.PI*2))*.045*(1-t):0};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}const y=kos(0,H,ky(e,H)+KL*.5);s.clipPath=`inset(${y.toFixed(1)}px 0 0 0)`}
const temiz=()=>{};
const cubuk=(c,W,ters)=>{c.fillStyle='#fff';c.fillRect(-12,-KL,W+90,KL);c.save();c.beginPath();c.rect(-12,-KL,W+90,KL);c.clip();c.fillStyle='#0b0d14';const g=W/6.2;for(let i=-2;i<10;i++){const x=i*g*1;c.beginPath();if(ters){c.moveTo(x,-KL);c.lineTo(x+g*.5,-KL);c.lineTo(x+g*.5+KL*.8,0);c.lineTo(x+KL*.8,0)}else{c.moveTo(x+KL*.8,-KL);c.lineTo(x+g*.5+KL*.8,-KL);c.lineTo(x+g*.5,0);c.lineTo(x,0)}c.fill()}c.restore();c.strokeStyle='#0b0d14';c.lineWidth=3;c.strokeRect(-12,-KL+1.5,W+90,KL-3)};
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const y=ky(e,H);c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=14;c.shadowOffsetY=3;c.fillStyle='#0b0d14';c.fillRect(-4,y,W+8,KL);c.restore();
 c.save();c.translate(0,y+KL);cubuk(c,W,false);c.restore();
 c.save();c.translate(14,y);c.rotate(-aci(e));c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=10;c.fillStyle='#fff';c.fillRect(-26,-KL,W+100,KL);c.shadowColor='transparent';c.translate(-14,0);cubuk(c,W,true);c.restore();
 c.save();c.fillStyle='#c9ced8';for(const[x,q]of[[14,y+KL*.5],[14,y-KL*.5]]){c.beginPath();c.arc(x,q,5,0,TAU);c.fill();c.strokeStyle='#0b0d14';c.lineWidth=1.5;c.stroke()}c.restore()}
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
/* ---- şaka: harflerin üstüne yamaç renginde örtü iner. Oyuklu O'lar küçük e olur ---- */
const C=L[OY].m,c2=C.getContext('2d'),BG=new Image(),BO=new Image();BG.src='hollywood/oyun.webp';BO.src='hollywood/g_bos.webp';
const YN=$('#yn'),yaz=t=>{$('#ps').innerHTML=t},ILK=$('#ps').textContent;
/* 1080'lik sayfada harf kutuları: x, en, üst, alt */
const SY=540,SH=199,O_=.55158,X0=752,HY=151,kx_=(a,b,u,v)=>[(a-X0)*O_,(b-a)*O_,(u-HY)*O_,(v-HY)*O_];
const HR=[kx_(818,1014,1168,1450),kx_(1034,1232,1160,1440),kx_(1258,1434,1155,1412),kx_(1426,1604,1160,1412),kx_(1548,1744,1165,1425),kx_(1738,1960,1190,1442),kx_(1966,2160,1198,1452),kx_(2180,2378,1208,1462),kx_(2412,2612,1200,1455)],AD='HOLLYWOOD';
let ort=[0,0,0,0,0,0,0,0,0],an=ort.map(()=>0),bul_=new Set,on='',ts=0,ac=null;
const ses=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const n=ac.sampleRate*.22|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(i/n*Math.PI);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=.7;g.gain.value=.16;s.buffer=b;s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}catch(_){}};
const HK={H:['OLLYWOOD','<b>OLLYWOOD.</b> Gerçekten oldu. 1987’de siyasi bir protesto için H harfini örttüler.'],L:['HOLYWOOD','<b>HOLYWOOD.</b> Gerçekten oldu. 1976’da ve 1987’de L harflerinden biri örtüldü.'],E:['HOLLYWEED','<b>HOLLYWEED.</b> 1976’da bir öğrenci perdelerle yaptı. Weed, esrar demek. O gün esrar yasası yumuşamıştı.']};
const bak=()=>{const a=ort.map((v,i)=>v?i:-1).filter(i=>i>=0),k=a.join();let h=k==='0'?'H':k==='2'||k==='3'?'L':k==='6,7'?'E':'';if(h){bul_.add(h);YN.hidden=false;const n=bul_.size;yaz(HK[h][1]+(n<3?` <span>${n}/3</span>`:' <span>Üçünü de buldun!</span>'));YN.textContent=n<3?'Örtüleri kaldır':'Baştan başla';navigator.vibrate?.(14)}
 else if(!a.length){yaz(ILK);YN.hidden=true}else{YN.hidden=false;YN.textContent='Örtüleri kaldır';const w=[...AD].map((c,i)=>ort[i]?(i===6||i===7?'e':'·'):c).join('');yaz(`Şimdi <b>${w}</b> yazıyor. ${k==='6'||k==='7'?'Öteki O’yu da değiştirmeyi dene.':'Bunu kimse yapmadı.'}`)}};
const bas_=()=>{ort=ort.map(()=>0);if(bul_.size===3)bul_=new Set;yaz(ILK);YN.hidden=true};YN.addEventListener('click',()=>{ses();bas_()});
const vur=i=>{ort[i]=ort[i]?0:1;ses();bak()};
$('#hrf').innerHTML=HR.map((h,i)=>`<button data-h="${i}" aria-label="${AD[i]} harfi" style="left:${(h[0]/10.8).toFixed(2)}%;width:${(h[1]/10.8).toFixed(2)}%"></button>`).join('');
$('#hrf').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b)vur(+b.dataset.h)});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2.5,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth||!BO.naturalWidth)return;const dt=Math.min(50,z-ts);ts=z;let hare=false;for(let i=0;i<9;i++){const f=ort[i]-an[i];if(Math.abs(f)>.002){an[i]+=Math.sign(f)*Math.min(Math.abs(f),dt/300);hare=true}}
 if(on===w+'x'+h&&!hare)return;on=w+'x'+h;if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 const k=Math.max(w/1080,h/2340),c=c2;c.setTransform(k,0,0,k,(w-1080*k)/2,(h-2340*k)/2);c.drawImage(BG,0,0);
 for(let i=0;i<9;i++){const a=yu(an[i]);if(!a)continue;const[x,g,u,v]=HR[i],y=u,b=v-u;
  if(i===6||i===7){/* O -> e: sağ alt oyulur, ortaya beyaz çubuk iner */
   const L_=g*.80,x0=x+g*.10;c.save();c.beginPath();c.rect(x0+L_*.52,y+b*.60,L_*.62*a,b*.17);c.clip();c.drawImage(BO,0,SY);c.restore();c.fillStyle='#f1f0ec';c.fillRect(x0+L_*.16,y+b*.45,L_*.72*a,b*.15)}
  else{c.save();c.beginPath();c.rect(x,y-3,g,(b+8)*a);c.clip();c.drawImage(BO,0,SY);c.restore();if(a<1){c.fillStyle='rgba(20,16,10,.5)';c.fillRect(x,y-3+(b+8)*a,g,3)}}}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&ort.some(Boolean))bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
