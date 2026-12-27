'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Uçan kaleci (kapak)", "Master Sgt. Lance Cheung of U.S. Air Force, Wikimedia Commons, kamu malı"], ["Cuju oyununu gösteren maket", "Windmemories, Wikimedia Commons, CC BY-SA 4.0"], ["Eski bir kitaptan kaleci", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["1924’ten deri top", "Frobles, Wikimedia Commons, CC BY-SA 4.0"], ["1941’den deri top", "Haeferl, Wikimedia Commons, CC BY-SA 3.0"], ["Topa uzanan kaleci", "Jabby1, Wikimedia Commons, CC BY-SA 3.0"], ["Çimdeki top (oyundaki top ve çim de bundan)", "Mith, Wikimedia Commons, CC BY-SA 4.0"], ["Dolu stadyum", "ticketsluxury, Wikimedia Commons, CC0"], ["Sarı kart gösteren hakem", "Pilgab, Wikimedia Commons, CC BY-SA 3.0"], ["1914’te buluşan askerler, sonradan renklendirildi", "Cassowary Colorizations, Wikimedia Commons, CC BY 2.0"], ["Fuat Hüsnü maçta, Türkiye İdman Mecmuası, 1923", "HalitBaris, Wikimedia Commons, kamu malı"], ["Sokakta futbol", "Mohamed Hozyen Ahmed, Wikimedia Commons, CC BY-SA 4.0"], ["Son sayfadaki kaleci (oyundaki eldiven de bundan)", "Victor Armenta, Wikimedia Commons, CC BY-SA 3.0"], ["Tribün (oyunda ve geçişte)", "Ohsuch181 at English Wikipedia, Wikimedia Commons, CC BY-SA 3.0"]],OY=6,NOT='Oyundaki top, eldiven, çim ve tribün gerçek fotoğraflardan kesildi. Geçişteki seyirciler de gerçek fotoğraf.';
const S=[
['kapak','<h1 aria-label="Futbol"><i style="--i:5">F</i><i style="--i:4">u</i><i style="--i:3">t</i><i style="--i:2">b</i><i style="--i:1">o</i><i style="--i:0">l</i></h1><div class="onde"></div><div class="alt"><p>Bir top ve biraz boş yer bulan herkesin oynayabildiği, dünyanın en sevilen sporudur.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['cuju','<h2>2.000 yıl önce Çin’de oynanıyordu</h2><p>Oyunun adı <b>cuju</b> idi. Elini kullanmak yasaktı. İlk topların içi tüyle doluydu.</p><p>Askerler formda kalmak için oynardı, saraylarda özel sahaları vardı. FIFA, futbolun bilinen en eski atalarından biri olarak bu oyunu gösteriyor.</p>','a',''],
['kural','<h2>Kurallar bir kavgayla yazıldı</h2><p>1863’te Londra’daki kulüpler ortak kural koymak için toplandı. Bazıları rakibin <b>bacağına tekme atmak</b> serbest kalsın istiyordu.</p><p>Tekme yasaklandı, isteyenler çekip gitti. Gidenler sonradan ragbinin kurucuları arasında yer aldı.</p>','a',''],
['eskitop','<h2>Topun içinde domuz mesanesi vardı</h2><p>Bilinen en eski futbol topu İskoçya’da bir kalenin <b>çatısında</b> bulundu. Yaklaşık 470 yaşında ve küçük bir kavun kadar.</p><p>Deri toplar yağmurda su çekip ağırlaşırdı. O topa kafa vurmak can acıtırdı. Fotoğraftaki top 1924’ten.</p>','a',''],
['ikitop','<h2>İlk Dünya Kupası finali iki topla oynandı</h2><p>1930’da Uruguay ve Arjantin kimin topuyla oynanacağında anlaşamadı. İlk yarı Arjantin’in, ikinci yarı Uruguay’ın topu kullanıldı.</p><p>Arjantin kendi topuyla <b>2-1</b> öne geçti. Top değişince Uruguay üç gol attı ve kupayı <b style="white-space:nowrap">4-2</b> kazandı.</p>','a',''],
['penalti','<h2>Kaleci topu görüp atlarsa geç kalır</h2><p>Sert bir penaltı kaleye <b>yarım saniyede</b> ulaşır. Kalecinin bir yana uzanması ise en az 0,6 saniye sürer.</p><p>Bu yüzden kaleciler top ayaktan çıkmadan yön seçer. Yani her penaltıda biraz tahmin vardır.</p>','a',''],
['oyun','','kale',''],
['telstar','<h2>Top neden siyah beyaz oldu?</h2><p>1970 Dünya Kupası’nı insanların çoğu <b>siyah beyaz televizyonda</b> izliyordu. Tek renk top ekranda zor seçiliyordu.</p><p>Çözüm 12 siyah beşgen ve 20 beyaz altıgen oldu. Topun adı da buradan gelir: Telstar, yani televizyon yıldızı.</p>','a',''],
['stat','<h2>Kadın futbolu 50 yıl yasaklandı</h2><p>1920’de İngiltere’de iki kadın takımının maçına <b>53.000 kişi</b> geldi. Bu sayı onlarca yıl rekor kaldı.</p><p>Bir yıl sonra İngiltere Futbol Federasyonu kadınların kulüp sahalarında oynamasını yasakladı. Yasak 1971’e kadar sürdü.</p>','a',''],
['sari','<h2>Kartların fikri trafik ışığından çıktı</h2><p>1966’da oyuncular hakemin kime ceza verdiğini anlamadı. İngiliz hakem Ken Aston eve dönerken <b>kırmızı ışıkta</b> durdu ve aklına bu fikir geldi.</p><p>Sarı “yavaşla”, kırmızı “dur” demekti. Kartlar ilk kez 1970 Dünya Kupası’nda kullanıldı.</p>','a',''],
['ateskes','<h2>Savaşta top oynadılar mı?</h2><p>1914 kışında bazı İngiliz ve Alman askerler silahı bırakıp <b>siperlerin arasında</b> buluştu. Yiyecek değiştirdiler, sohbet ettiler.</p><p>Bazı mektuplarda top oynandığı yazıyor. Tarihçiler büyük bir maçın kanıtını bulamadı, ama konserve kutusuyla oynanan küçük maçlar olabilir.</p>','a',''],
['fuat','<h2>İlk Türk futbolcu takma ad kullandı</h2><p>1900’lerin başında İstanbul’da Türk gençlerinin futbol oynaması <b>yasaktı</b>. Fuat Hüsnü yine de 1901’de bir takım kurdu. İlk maçı 5-1 kaybettiler ve takım kapatıldı.</p><p>Fuat Hüsnü vazgeçmedi. Üç yıl sonra İngilizlerin takımına girdi ve sahaya <b>“Bobby”</b> adıyla çıktı. Fotoğrafta soldaki oyuncu odur, yıl 1923.</p>','a',''],
['sokak','<h2>Bir top herkese yetiyor</h2><p>Futbolu 200’den fazla ülkede yaklaşık <b>250 milyon</b> kişi oynuyor.</p><p>Kale için iki taş, saha için boş bir sokak yeterli. Pahalı malzeme istememesi onu dünyanın her yerine taşıdı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Futbol nerede doğdu?</dt><dd>Topa ayakla vurulan oyunlar çok eski. Bugünkü kurallar 1863’te İngiltere’de yazıldı.</dd></div><div><dt>Eskiden topa elle dokunulur muydu?</dt><dd>Evet. 1863 kurallarında havadan gelen topu elle yakalamak serbestti.</dd></div><div><dt>En eski futbol kulübü hangisi?</dt><dd>1857’de İngiltere’de kurulan Sheffield FC. Hâlâ maç yapıyor.</dd></div><div><dt>Bir top kaç gram?</dt><dd>Maç başında 410 ile 450 gram arasında olmalı.</dd></div><div><dt>Kaleci ortada dursa daha iyi olmaz mı?</dt><dd>Penaltıları sayan araştırmalara göre ortada kalan daha çok kurtarıyor. Yine de çoğu kaleci atlıyor.</dd></div></dl>','u','sef'],
['bitis','<h2>Topun peşinde herkes aynı</h2><p>Çin sarayından toprak sahaya kadar oyun hep aynı şeyi istedi: <b>bir top ve onu isteyen birileri.</b></p><div class="ikili"><button data-git="6">Penaltı kurtar</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: tribünde Meksika dalgası, seyirciler yan yana ayağa kalkar */
const TAU=Math.PI*2,TR=new Image();TR.src='futbol/dalga.webp';const SU=26;
const kenar=(i,e,W,H)=>{const t=i/(SU-1),y=H*(1.10-1.28*yu(e)),g=c=>Math.exp(-Math.pow((t-c)/.13,2));return y-H*.115*(g(e*2.5-.25)+g(e*2.5-1.25))*Math.min(1,e*8)*Math.min(1,(1-e)*6)};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>.985){s.clipPath='none';return}let p=`M0 ${H+400}`;for(let i=0;i<SU;i++){const y=(kenar(i,e,W,H)+W*.05).toFixed(1);p+=`L${(i*W/SU).toFixed(1)} ${y}L${((i+1)*W/SU).toFixed(1)} ${y}`}s.clipPath=`path("${p}L${W} ${H+400}Z")`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.002||e>=.985||!TR.naturalWidth)return;const w=W/SU,h=W*1.55*320/1400,sw=1400/1.55/SU,o=(n*137)%(1400-1400/1.55);for(let i=0;i<SU;i++){const y=kenar(i,e,W,H);c.drawImage(TR,o+i*sw,0,sw,320,i*w-.3,y-W*.02,w+.8,h)}}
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
/* ---- penaltı: kalecinin gözünden ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['saha','top','eldiven']){R_[a]=new Image();R_[a].src='futbol/'+a+'.webp'}
const UC=.5,SUR=.30,DY=[...document.querySelectorAll('.yon [data-y]')],HZ=$('#hz'),yaz=t=>{$('#ps').textContent=t};
let on='',za=0,ev='bos',t0=0,bek=0,yn=1,yk=0,se=-1,st=0,no=0,kur=0,kk=0,ex=0,ey=0;const SC=[];
const topla=()=>{ev='bekle';t0=performance.now();bek=1100+Math.random()*1300;yn=Math.floor(Math.random()*3);yk=Math.random();kk=(Math.random()-.5)*.08;se=-1;yaz(`${no+1}. penaltı. Vuruşu bekle…`)};
HZ.addEventListener('click',()=>{no=0;kur=0;SC.length=0;HZ.hidden=true;DY.forEach(b=>b.hidden=false);DY[1].focus({preventScroll:true});topla()});
DY.forEach(b=>b.addEventListener('pointerdown',()=>sec(+b.dataset.y)));DY.forEach(b=>b.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat)sec(+b.dataset.y)}));
function sec(y){if(se>=0||(ev!=='bekle'&&ev!=='ucus'))return;se=y;st=performance.now();
 /* çok erken atlarsan vuran görür ve öbür yana atar */
 if(ev==='bekle'&&t0+bek-st>380){yn=(y+1+Math.floor(Math.random()*2))%3;yaz('Erken atladın! Vuran bunu gördü…')}}
const son1=(z)=>{const ok=se===yn&&z-st>=SUR*1000*.45;ev=ok?'tut':'gol';t0=z;no++;if(ok)kur++;SC.push(ok);const er=se>=0&&se!==yn;
 yaz(ok?'Kurtardın!':se<0?'Gol. Top geldiğinde hâlâ yerindeydin.':er?`Gol. Sen ${['sola','ortaya','sağa'][se]} gittin, top ${['sola','ortaya','sağa'][yn]} geldi.`:'Gol. Doğru yöndü ama geç kaldın.')};
const bitir=()=>{ev='bos';DY.forEach(b=>b.hidden=true);HZ.hidden=false;HZ.textContent='Yeniden dene';yaz(`Beş penaltının ${kur} tanesini kurtardın. ${kur>1?'Gerçek kaleciler ortalama beşte birini kurtarıyor, sen onları geçtin.':kur===1?'Gerçek kalecilerin ortalaması da bu kadar.':'Üzülme, gerçek kaleciler bile beşte dördünü yiyor.'}`)};
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.saha.naturalWidth||!R_.top.naturalWidth||!R_.eldiven.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=Math.min(50,z-za||16)/1000;za=z;const c=c2;c.setTransform(d,0,0,d,0,0);
 if(ev==='bekle'&&z-t0>=bek){ev='ucus';t0=z;if(se<0)yaz('Vurdu!')}
 let u=0;if(ev==='ucus'){u=(z-t0)/1000/UC;if(u>=1){u=1;son1(z)}}
 if((ev==='tut'||ev==='gol')&&z-t0>1500){if(no>=5)bitir();else topla()}
 /* eller seçilen yöne gider, kamera da biraz döner */
 const he=se<0?0:(se-1),kc=Math.min(1,dt/SUR*3.2);ex+=(he-ex)*kc;ey+=((se===1?1:se<0?0:.55)-ey)*kc;
 const sh=H*.62,sw=sh*1080/1449,ow=Math.max(W*1.16,sw),oh=ow*1449/1080,ox=(W-ow)/2-ex*W*.05,oy=H*.60-oh+Math.sin(z*.0012)*1.5;c.fillStyle='#0d3a28';c.fillRect(0,0,W,H);c.drawImage(R_.saha,ox,oy,ow,oh);
 let g=c.createLinearGradient(0,H*.44,0,H*.585);g.addColorStop(0,'#0d3a2800');g.addColorStop(1,'#0d3a28');c.fillStyle=g;c.fillRect(0,H*.44,W,H*.17);c.fillRect(0,H*.585,W,H*.42);
 /* top */
 const bx=ox+ow*.5,by=oy+oh*(648/1449),hx=W*(.5+(yn-1)*.33+kk),hy=H*(yn===1?.30:.20+.20*yk),r0=W*.021,r1=W*.155;let x=bx,y=by-r0*.8,r=r0,a=1;
 const e=Math.pow(u,2.1);if(ev==='ucus'){x=bx+(hx-bx)*(.35*u+.65*e);y=by+(hy-by)*(.35*u+.65*e)-Math.sin(u*Math.PI)*H*.045;r=r0+(r1-r0)*e}
 if(ev==='tut'){x=W*(.5+(yn-1)*.33+kk);y=hy+Math.sin(Math.min(1,(z-t0)/180)*Math.PI)*-8;r=r1}
 if(ev==='gol'){const q=(z-t0)/1000;x=hx+(yn-1)*W*q*2.2;y=hy-(yn===1?q*H*.9:q*H*.1);r=r1*(1+q*3.4);a=Math.max(0,1-q*4)}
 const top=()=>{if(a<=0)return;if(ev==='bekle'||ev==='bos'){c.fillStyle='#0006';c.beginPath();c.ellipse(bx,by+r0*.15,r0*1.1,r0*.35,0,0,7);c.fill()}if(ev==='ucus'&&u<1){c.fillStyle=`rgba(0,0,0,${.28*(1-u)})`;c.beginPath();c.ellipse(x,by+(H*.52-by)*e,r*.9,r*.25,0,0,7);c.fill()}c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(ev==='bekle'||ev==='bos'?0:(ev==='ucus'?u*7:7));c.drawImage(R_.top,-r,-r,2*r,2*r);c.restore()};
 /* eldivenler */
 const gw=W*.335,gh=gw*446/360,ta=ev==='tut'?1:0;const el=()=>{for(const s of[-1,1]){let gx=W*.5+s*W*(.215-.035*Math.abs(ex)-.03*ta)+ex*W*.30,gy=H*.40-ey*H*.045-Math.abs(ex)*H*.075+Math.sin(z*.0026+s)*H*.004;if(ev==='bekle')gy+=Math.sin(z*.011+s*1.5)*H*.003;if(ta){gx=x+s*r*.98;gy=y+r*.28}c.save();c.translate(gx,gy);c.rotate(s*.14+ex*.36);c.scale(s,1);c.drawImage(R_.eldiven,-gw*.5,-gh*.5,gw,gh);c.restore()}};
 if(ev==='gol'){el();top()}else{top();el()}
 /* sonuç topları */
 const n=5,q=W*.066;for(let i=0;i<n;i++){const X=W*.07+q*.5+i*q*1.18,Y=Math.max(34,H*.052);c.fillStyle='#04190f99';c.beginPath();c.arc(X,Y,q*.52,0,7);c.fill();if(i<SC.length){c.lineWidth=4;c.lineCap='round';c.strokeStyle=SC[i]?'#ffe24a':'#ffffffb0';c.beginPath();if(SC[i]){c.moveTo(X-q*.2,Y+1);c.lineTo(X-q*.04,Y+q*.17);c.lineTo(X+q*.22,Y-q*.17)}else{c.moveTo(X-q*.16,Y-q*.16);c.lineTo(X+q*.16,Y+q*.16);c.moveTo(X+q*.16,Y-q*.16);c.lineTo(X-q*.16,Y+q*.16)}c.stroke()}}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
