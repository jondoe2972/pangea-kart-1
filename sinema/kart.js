'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Ay’a Yolculuk filminin elle boyanmış karesi (kapak)", "Georges Méliès, Wikimedia Commons, kamu malı"], ["Dönen resim kutusu", "Photograph by Clem Rutter, Rochester, Kent. ( www.clemrutter.net )., Wikimedia Commons, CC BY-SA 3.0"], ["Yürüyen at, Eadweard Muybridge", "Eadweard J. Muybridge, Wikimedia Commons, kamu malı"], ["Sinematograf", "Victorgrigas, Wikimedia Commons, CC BY-SA 4.0"], ["Lumière kardeşler", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Sinematograf afişi, Marcellin Auzolle", "Auzolle, Marcellin (1842-1942). Illustrateur, Wikimedia Commons, kamu malı"], ["Ay’a Yolculuk filmindeki dev top", "Georges Méliès, Wikimedia Commons, kamu malı"], ["Ay’a Yolculuk filminde roket yapımı", "Georges Méliès, Wikimedia Commons, kamu malı"], ["Film makarası", "mannyisdead on Deviantart, Wikimedia Commons, CC BY 3.0"], ["Perdenin önünde sahne ışığı", "David Prasad from Fresno, CA., United States, Wikimedia Commons, CC BY-SA 2.0"], ["New York’ta eski bir sinema salonu", "Beyond My Ken, Wikimedia Commons, kamu malı"], ["Sinema koltukları", "David Prasad from Fresno, CA., United States, Wikimedia Commons, CC BY-SA 2.0"], ["Kırmızı ışıklı salon avizesi", "David Prasad from Fresno, CA., United States, Wikimedia Commons, CC BY-SA 2.0"]],OY=2,NOT='At fotoğraflarını Eadweard Muybridge 1880’lerde çekti. Kolu çevrilen makine bizim çizimimizdir.';
const S=[
['kapak','<h1 aria-label="Sinema">SİNEMA</h1><div class="alt"><p>Hareketsiz fotoğrafları arka arkaya gösterip gözümüzü kandıran ve insanlara aynı karanlıkta aynı hikâyeyi yaşatan sanattır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['oyuncak','<h2>Her şey bir oyuncakla başladı</h2><p>1800’lerde evlerde böyle dönen kutular vardı. İçindeki şeritte aynı atın <b>birbirinden biraz farklı</b> resimleri dururdu.</p><p>Kutuyu döndürüp yarıklardan bakınca at koşmaya başlardı. Sinema bugün de aynı numarayla çalışıyor.</p>','a',''],
['oyun','','kollu',''],
['makine','<h2>Tek kutu üç iş yapıyordu</h2><p>Lumière kardeşlerin 1895’te tanıttığı bu tahta kutu filmi çekiyor, çoğaltıyor ve <b>perdeye yansıtıyordu.</b></p><p>Elektrik gerekmiyordu, biri kolunu çeviriyordu. Adı sinematograftı. Sinema sözcüğü buradan geldi.</p>','a',''],
['kardes','<h2>İlk gösteride 40 kişi vardı</h2><p>Lumière kardeşler 28 Aralık 1895’te Paris’te bir kafenin bodrumunda biletli gösteri yaptı. Salonda yaklaşık <b>40 kişi</b> vardı ve on kısa film izlediler.</p><p>Bu gün çoğu zaman sinemanın doğum günü sayılıyor. Berlin’de iki kardeş ise benzer bir gösteriyi iki ay önce yapmıştı.</p>','a',''],
['tren','<h2>Seyirciler trenden kaçtı mı?</h2><p>Ünlü hikâyeye göre perdede üstlerine gelen treni gören seyirciler çığlık atıp <b>salondan kaçtı.</b></p><p>Tarihçiler bunun büyük olasılıkla efsane olduğunu düşünüyor. O film ilk gösteride yer bile almıyordu.</p>','a',''],
['top','<h2>Ay’a ilk kez filmle gidildi</h2><p>Sihirbaz Georges Méliès 1902’de Ay’a Yolculuk filmini çekti. Kahramanlar <b>dev bir topla</b> Ay’a fırlatılıyordu.</p><p>Dekorların hepsi elle yapıldı. Gerçek insanlar Ay’a bundan 67 yıl sonra ayak bastı.</p>','a',''],
['boya','<h2>Renkler tek tek elle sürüldü</h2><p>Bu film siyah beyaz çekildi. Paris’teki bir atölyede yaklaşık <b>200 kadın,</b> minik kareleri fırçayla boyadı. Herkes yalnız bir renkten sorumluydu.</p><p>Renkli kopya kayboldu sanılıyordu. 1993’te bulundu ve 2011’de onarıldı.</p>','a',''],
['kare','<h2>İki saatlik film 3 kilometreydi</h2><p>Filmler saniyede <b>24 fotoğraf</b> gösterir. İki saatlik bir filmde 170.000’den fazla fotoğraf vardır.</p><p>Eskiden bunların hepsi uzun bir şeritteydi. Şerit açılsa üç kilometreyi geçerdi. Bugün salonların çoğu dijital kopya kullanıyor.</p>','a',''],
['ses','<h2>Sessiz film hiç sessiz değildi</h2><p>İlk filmlerde ses kaydı yoktu. Ama salonlarda çoğu zaman <b>piyano ya da orkestra</b> canlı çalardı.</p><p>1927’de The Jazz Singer filminde oyuncunun sesi perdeden duyuldu. Birkaç yıl içinde sessiz film dönemi kapandı.</p>','a',''],
['saray','<h2>Salonlar saray gibi yapılırdı</h2><p>1920’lerde sinemalar altın yaldızlı tavanlar, dev avizeler ve kadife perdelerle süslenirdi. İnsanlar <b>binayı görmek için</b> bile bilet alırdı.</p><p>New York’taki bu salon 1930’da açıldı ve bugün hâlâ ayakta.</p>','a',''],
['turkiye','<h2>İstanbul bir yıl sonra izledi</h2><p>Sinema 1896’da İstanbul’a geldi. İlk gösterinin Yıldız Sarayı’nda, halka açık gösterinin de <b>Galatasaray’daki bir birahanede</b> yapıldığı anlatılır.</p><p>Türkiye’de 2023’te 31,5 milyon sinema bileti satıldı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>İlk filmler ne kadar sürerdi?</dt><dd>Lumière kardeşlerin filmleri yaklaşık 50 saniye sürerdi.</dd></div><div><dt>İlk Türk filmi hangisi?</dt><dd>Çoğunlukla Fuat Uzkınay’ın 1914’te çektiği söylenen kısa belgesel sayılır. Film kayıptır ve bazı tarihçiler çekildiğinden emin değildir.</dd></div><div><dt>Eski filmlerde herkes neden hızlı yürür?</dt><dd>O filmler daha az kareyle çekildi. Hızlı oynatılınca insanlar koşar gibi görünür.</dd></div><div><dt>Film şeridi neden tehlikeliydi?</dt><dd>Eski şeritler çok kolay alev alırdı. Bu yüzden pek çok film yanıp yok oldu.</dd></div></dl>','u','sari'],
['bitis','<h2>Işıklar sönünce sihir başlar</h2><p>Perdede gerçekte hiçbir şey hareket etmez. Fotoğraflar değişir, <b>hareketi beynin tamamlar.</b></p><div class="ikili"><button data-git="2">Kolu çevir</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: eski filmlerin başındaki geri sayım; ibre bir tur döner, geçtiği yerde yeni sayfa açılır */
const TAU=Math.PI*2,ac_=e=>TAU*kos(0,1,(e-.07)/.86);
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;const a=ac_(e);if(a<=.001){s.clipPath='inset(0 0 100% 0)';return}if(a>=TAU-.001){s.clipPath='none';return}const X=W/2,Y=H*.44,R=Math.hypot(W,H),p=[`${X}px ${Y}px`];for(let i=0;i<=14;i++){const t=a*i/14-Math.PI/2;p.push(`${X+R*Math.cos(t)}px ${Y+R*Math.sin(t)}px`)}s.clipPath=`polygon(${p.join()})`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.996)return;const g=kad(.0,.07,e)*(1-kad(.93,1,e)),a=ac_(e)-Math.PI/2,X=W/2,Y=H*.44,R=W*.36,B=Math.hypot(W,H);c.save();c.globalAlpha=g;
 c.save();c.beginPath();c.moveTo(X,Y);c.arc(X,Y,B,a-.42,a);c.closePath();c.clip();for(let i=0;i<6;i++){c.fillStyle='rgba(20,14,10,.13)';c.beginPath();c.moveTo(X,Y);c.arc(X,Y,B,a-.42*(1-i/6),a);c.fill()}c.restore();
 const d=c.createRadialGradient(X,Y,0,X,Y,R);d.addColorStop(0,'#efe9dc');d.addColorStop(.75,'#d8cfbd');d.addColorStop(1,'#b3a892');c.fillStyle=d;c.beginPath();c.arc(X,Y,R,0,7);c.fill();
 c.fillStyle='rgba(40,30,22,.24)';c.beginPath();c.moveTo(X,Y);c.arc(X,Y,R,-Math.PI/2,a);c.closePath();c.fill();
 c.strokeStyle='#1d1512';c.lineWidth=3;c.beginPath();c.arc(X,Y,R*.93,0,7);c.stroke();c.beginPath();c.arc(X,Y,R*.80,0,7);c.stroke();c.lineWidth=1.6;c.beginPath();c.moveTo(X-R,Y);c.lineTo(X+R,Y);c.moveTo(X,Y-R);c.lineTo(X,Y+R);c.stroke();
 c.strokeStyle='#f3ecdd66';c.lineWidth=1.4;c.beginPath();c.moveTo(0,Y);c.lineTo(X-R,Y);c.moveTo(X+R,Y);c.lineTo(W,Y);c.moveTo(X,0);c.lineTo(X,Y-R);c.moveTo(X,Y+R);c.lineTo(X,H);c.stroke();
 c.strokeStyle='#1d1512';c.lineWidth=4.5;c.beginPath();c.moveTo(X,Y);c.lineTo(X+B*Math.cos(a),Y+B*Math.sin(a));c.stroke();
 const u=kos(0,.999,(e-.07)/.86),r=3-Math.floor(u*3);c.fillStyle='#1d1512';c.font=`400 ${R*1.18}px "Alfa Slab One",serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(r,X,Y+R*.05);
 c.fillStyle='#1d151266';for(let i=0;i<5;i++){const q=Math.sin((Math.floor(e*40)+i*7.3)*91.7)*.5+.5,w=Math.sin((Math.floor(e*40)+i*3.1)*47.3)*.5+.5;c.fillRect(q*W,w*H,1.6,8+q*22)}c.restore()}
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
/* ---- kol: çevirdikçe fotoğraflar değişir ---- */
const C=L[OY].m,c2=C.getContext('2d'),BG=new Image(),AT=new Image();BG.src='sinema/oyun.avif';AT.src='sinema/at.avif';
const KA=8,TUR=9;let ta=-.9,hz=0,ka=0,tut=0,ea=0,ez=0,fps=0,on='',za=0,enc=0,ac=null,dk=0;
const KO=$('#kol');function tik(){try{const n=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=170+Math.random()*40;g.gain.setValueAtTime(.035,n);g.gain.exponentialRampToValueAtTime(.0001,n+.03);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+.04)}catch(e){}}
const acS=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};
const acO=ev=>{const r=yol.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height*.53,ev.clientX-r.left-r.width/2)};
KO.addEventListener('pointerdown',ev=>{acS();tut=1;ea=acO(ev);ez=performance.now();try{KO.setPointerCapture(ev.pointerId)}catch(e){}ev.preventDefault()});
KO.addEventListener('pointermove',ev=>{if(!tut)return;const a=acO(ev);let d=a-ea;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;const z=performance.now(),dt=Math.max(4,z-ez);ta+=d;dk+=Math.abs(d);ka+=Math.abs(d)/TAU*TUR;hz+=(d/dt*1000-hz)*Math.min(1,dt/70);ea=a;ez=z});
const bir=()=>{tut=0};KO.addEventListener('pointerup',bir);KO.addEventListener('pointercancel',bir);
KO.addEventListener('click',ev=>{if(ev.detail===0||dk<.15){acS();hz+=hz<0?-3.2:3.2}dk=0});
let yz=-1;function yaz(){const f=fps<.6?(enc?3:0):fps<8.5?1:2;if(f===yz)return;yz=f;$('#ky').textContent=['Parmağınla sarı kolu daire çizerek çevir.','Yavaş çevirince fotoğrafları tek tek görüyorsun. Biraz hızlan.','At yürüyor! Aslında hâlâ yalnız fotoğraf görüyorsun. Aradaki hareketi beynin tamamlıyor.','Durunca geriye yalnız bir fotoğraf kaldı. Bütün filmler böyle çalışır.'][f]}
let sonK=-1;function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=Math.min(50,z-za||16)/1000;za=z;if(tut){if(z-ez>90)hz*=.8}else{ta+=hz*dt;ka+=Math.abs(hz)*dt/TAU*TUR;hz*=Math.exp(-dt*.85);if(Math.abs(hz)<.12)hz=0}
 fps+=(Math.abs(hz)/TAU*TUR-fps)*.12;if(fps>9)enc=1;const kn=Math.floor(ka)%KA;if(kn!==sonK){if(sonK>=0&&ac&&Math.abs(KB.p-OY)<.3)tik();sonK=kn}yaz();
 const c=c2;c.setTransform(d,0,0,d,0,0);const g=Math.max(W/1080,H/2340);c.drawImage(BG,(W-1080*g)/2,(H-2340*g)/2,1080*g,2340*g);
 /* perde */
 const sw=Math.min(W*.88,H*.40),sh=sw*571/760,sx=(W-sw)/2,sy=H*.105;const l=c.createRadialGradient(W/2,sy+sh/2,sw*.3,W/2,sy+sh/2,sw*.95);l.addColorStop(0,'rgba(255,226,170,.34)');l.addColorStop(1,'rgba(255,226,170,0)');c.fillStyle=l;c.fillRect(0,0,W,H*.6);c.fillStyle='#120305';c.fillRect(sx-7,sy-7,sw+14,sh+14);
 const tt=fps>1?(Math.sin(z*.05)*.5+Math.sin(z*.013))*.05:0,oy=fps>1?Math.sin(z*.021)*.8:0;c.save();c.beginPath();c.rect(sx,sy,sw,sh);c.clip();if(AT.naturalWidth)c.drawImage(AT,(kn%4)*760+2,Math.floor(kn/4)*571+2,756,567,sx-2,sy-2+oy,sw+4,sh+4);c.fillStyle=`rgba(0,0,0,${.06+Math.max(0,tt)})`;c.fillRect(sx,sy,sw,sh);const v=c.createRadialGradient(W/2,sy+sh/2,sh*.45,W/2,sy+sh/2,sw*.66);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,4,0,.55)');c.fillStyle=v;c.fillRect(sx,sy,sw,sh);c.restore();
 /* kol */
 const X=W/2,Y=H*.53,R=Math.min(W*.56,H*.25)/2*.80,hx=X+Math.cos(ta)*R*.86,hy=Y+Math.sin(ta)*R*.86;KO.style.left=hx+'px';KO.style.top=hy+'px';c.save();c.shadowColor='#000a';c.shadowBlur=18;c.shadowOffsetY=7;let q=c.createLinearGradient(X-R,Y-R,X+R,Y+R);q.addColorStop(0,'#5b2a20');q.addColorStop(1,'#2a0d0c');c.fillStyle=q;c.beginPath();c.arc(X,Y,R,0,7);c.fill();c.restore();
 c.lineWidth=R*.09;q=c.createLinearGradient(X-R,Y-R,X+R,Y+R);q.addColorStop(0,'#ffe9a0');q.addColorStop(.5,'#c98f22');q.addColorStop(1,'#7c4d0c');c.strokeStyle=q;c.beginPath();c.arc(X,Y,R*.95,0,7);c.stroke();
 for(let i=0;i<KA;i++){const t=i/KA*TAU-Math.PI/2,s=i===kn;c.fillStyle=s?'#ffd24a':'#ffffff2e';c.beginPath();c.arc(X+Math.cos(t)*R*.60,Y+Math.sin(t)*R*.60,s?R*.075:R*.05,0,7);c.fill()}
 c.lineCap='round';c.strokeStyle='#1c0808';c.lineWidth=R*.25;c.beginPath();c.moveTo(X,Y);c.lineTo(hx,hy);c.stroke();c.strokeStyle='#d9a43a';c.lineWidth=R*.17;c.beginPath();c.moveTo(X,Y);c.lineTo(hx,hy);c.stroke();c.fillStyle='#8a5a12';c.beginPath();c.arc(X,Y,R*.17,0,7);c.fill();c.fillStyle='#ffe39a';c.beginPath();c.arc(X,Y,R*.09,0,7);c.fill();
 c.save();c.shadowColor='#000a';c.shadowBlur=10;c.shadowOffsetY=4;q=c.createRadialGradient(hx-R*.09,hy-R*.11,R*.02,hx,hy,R*.30);q.addColorStop(0,'#fff3c0');q.addColorStop(.35,'#ffd24a');q.addColorStop(1,'#d08a12');c.fillStyle=q;c.beginPath();c.arc(hx,hy,R*.27,0,7);c.fill();c.restore();
 if(!enc&&!tut&&fps<.3){const t=(z/1500)%1,a=ta+t*1.9;c.strokeStyle=`rgba(255,255,255,${.85*(1-t)})`;c.lineWidth=3;c.beginPath();c.arc(X,Y,R*1.16,ta+.35,Math.max(ta+.36,a+.35));c.stroke()}
 c.fillStyle='#fff';c.textAlign='center';c.font='700 15px "Public Sans"';c.fillText('Saniyede '+Math.round(fps)+' fotoğraf',W/2,H*.66)}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
