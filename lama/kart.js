'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Alpaka (kapak)", "Cbuske46, Wikimedia Commons, CC BY-SA 4.0"], ["Machu Picchu’da bir lama", "Alexandre Buisse ( Nattfodd ), Wikimedia Commons, CC BY-SA 3.0"], ["Kahverengi alpaka", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["Dişlek alpaka (dokunma sayfası)", "Benjamin Janecke ( Rectifier99 ), Wikimedia Commons, CC BY-SA 3.0"], ["Burnunu kaldıran lama", "Christopher Walker from Krakow, Poland, Wikimedia Commons, CC BY 2.0"], ["Yük lamaları", "AlonsoParedes, Wikimedia Commons, CC BY-SA 4.0"], ["Vikunya", "Steffen Prößdorf, Wikimedia Commons, CC BY-SA 4.0"], ["Laguna Colorada’da anne ve yavru", "kallerna, Wikimedia Commons, CC BY-SA 4.0"], ["Yavrusunu emziren alpaka", "Roland zh, Wikimedia Commons, CC BY-SA 3.0"], ["Dinlenen lama", "AnRo0002, Wikimedia Commons, CC0"], ["Beyaz alpaka", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["Atacama’da gün batımı", "Luca Galuzzi ( Lucag ), Wikimedia Commons, CC BY-SA 2.5"], ["Tepede genç lama", "Luc Viatour, Wikimedia Commons, CC BY-SA 3.0"]],OY=2,NOT='';
const S=[
['kapak','<h1 aria-label="Lama ve Alpaka"><span class="tam"><img src="lama/g_harf.webp" alt=""></span></h1><div class="alt"><p>Biri yük taşır, öteki dünyanın en yumuşak yünlerinden birini verir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['fark','<div class="tam"><div class="orta"><h2>Hangisi hangisi?</h2><p><b>Üstteki lama.</b> Kulağı muz gibi kıvrık, yüzü uzun. Alpakadan yaklaşık iki kat ağır.</p><p><b>Alttaki alpaka.</b> Kulağı kısa ve sivri, yüzü yassı, başı kabarık tüylü.</p></div></div>','x','iki'],
['oyun','','say','sev'],
['kizgin','<h2>Tükürmeden önce uyarır</h2><p>Önce <b>kulaklarını arkaya yatırır</b>, sonra burnunu havaya kaldırır. Bunu görürsen geri çekil.</p><p>Attığı şey yalnız tükürük değil, midesinden gelen yarı sindirilmiş ottur. Çok kötü kokar. Çoğu zaman da insana değil, yemeğine göz diken başka bir lamaya atar.</p>','a',''],
['kervan','<h2>Fazla yükü kabul etmez</h2><p>And Dağları’nda yükü yüzyıllarca lamalar taşıdı. Ağırlığının dörtte biri kadar yükle günde <b>10 kilometre</b> kadar yürür.</p><p>Daha fazlasını koyarsan <b>yere oturur</b>. Yükü hafifleyene kadar kalkmaz.</p>','u',''],
['vikuna','<h2>Alpakanın yabani atası</h2><p>Bu bir <b>vikunya</b>. Alpakalar onun soyundan geliyor. Yünü dünyanın en ince yünlerinden biri.</p><p>İnkalar zamanında bu yünü <b>yalnız soylular</b> giyebilirdi. Bir kırkımda yarım kilodan az yün çıktığı için bugün de çok pahalı.</p>','u',''],
['golla','<h2>Develerin hörgüçsüz akrabası</h2><p>İkisi de deve ailesinden. Ataları milyonlarca yıl önce <b>Kuzey Amerika’da</b> yaşıyordu.</p><p>Bugün 4.000 metrede, bizim nefes nefese kaldığımız yerde rahatça dolaşırlar. Kanları ince havadan bile yeterince oksijen toplar.</p>','a',''],
['yavru','<h2>Bir saat içinde ayakta</h2><p>Anne onu yaklaşık <b>11 ay</b> karnında taşır. Yavru çoğunlukla gündüz doğar, böylece gece soğuğu bastırmadan kuruyacak vakti olur.</p><p>Bir saat dolmadan kalkıp süt emer. Annesiyle <b>hafif hafif mırıldanarak</b> anlaşır.</p>','a',''],
['bekci','<h2>Koyunların koruması</h2><p>Lama köpeğe ve çakala kafa tutar. Bu yüzden bazı çiftçiler sürünün yanına <b>tek bir lama</b> koyar.</p><p>ABD’de böyle 145 çiftliğe soruldu. Yılda ortalama 26 koyun kaybediyorlardı, lama geldikten sonra bu sayı <b>8’e indi</b>.</p>','a',''],
['nano','<h2>Kanı ilaç araştırmalarında</h2><p>Kanlarında mikropla savaşan <b>çok küçük parçalar</b> var. Bizimkilerden küçük oldukları için dar yerlere de tutunabiliyorlar.</p><p>Belçika’da yaşayan <b>Winter</b> adlı lama, korona araştırmalarında bu yüzden ünlendi.</p>','u',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Kaç yıl yaşarlar?</dt><dd>Genellikle 15 ile 25 yıl arası.</dd></div><div><dt>Ne yerler?</dt><dd>Ot, saman ve çalı. Az suyla idare edebilirler.</dd></div><div><dt>Düşmanı kim?</dt><dd>Doğada en çok puma.</dd></div><div><dt>Lamaya binilir mi?</dt><dd>Yetişkin insanı taşıyamaz. Sırtına yalnız eşya yüklenir.</dd></div><div><dt>Alpaka yünü boyanmak zorunda mı?</dt><dd>Hayır. Kendiliğinden yirmiden fazla rengi var.</dd></div></dl>','u',''],
['son','<h2>Önce kulaklarına bak</h2><p>Bir gün karşına çıkarsa kulakları sana her şeyi söyler. <b>Dikse</b> seni merak ediyordur. <b>Arkaya yattıysa</b> bir adım geri çekil.</p><div class="ikili"><button data-git="2">Yine sevmeyi dene</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: örgü şeridi şişle birlikte aşağıdan yukarı çıkar */
const TAU=Math.PI*2,OG=new Image();OG.src='lama/g_orgu.webp';const oh=W=>W*(OG.naturalHeight||440)/1080,sy=(e,W,H)=>{const h=oh(W)+30;return (H+h)*(1-e)};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}s.clipPath=`inset(${kos(0,H,sy(e,W,H)-3).toFixed(1)}px 0 0 0)`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985||!OG.naturalWidth)return;const h=oh(W),b=sy(e,W,H),t=b-h,iw=W/45,f=(e*13)%1;c.save();
 for(const[y0,y1]of[[t,t-26],[b,b+26]]){const q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,'rgba(30,8,60,.42)');q.addColorStop(1,'rgba(30,8,60,0)');c.fillStyle=q;c.fillRect(0,Math.min(y0,y1),W,26)}c.drawImage(OG,0,t,W,h);
 /* alt kenarda püsküller */
 for(let i=0;i<15;i++){const x=W*(i+.5)/15,s=Math.sin(e*20+i)*4;c.strokeStyle=['#e22474','#ffd43a','#2676e2'][i%3];c.lineCap='round';for(let q=-2;q<3;q++){c.lineWidth=2.4;c.beginPath();c.moveTo(x,b-3);c.quadraticCurveTo(x+q*1.5,b+12,x+q*3+s,b+27);c.stroke()}}
 /* şişteki ilmekler */
 c.lineWidth=iw*.36;for(let i=0;i<45;i++){const x=iw*(i+.5),y=t-(x/W<f?7:0);c.strokeStyle=x/W<f?'#e22474':'#2a1254';c.beginPath();c.moveTo(x-iw*.3,t+3);c.quadraticCurveTo(x-iw*.42,y-10,x,y-11);c.quadraticCurveTo(x+iw*.42,y-10,x+iw*.3,t+3);c.stroke()}
 const g=c.createLinearGradient(0,t-13,0,t-3);g.addColorStop(0,'#f6e3bf');g.addColorStop(.5,'#d3a96a');g.addColorStop(1,'#8b6231');c.strokeStyle=g;c.lineWidth=8;c.beginPath();c.moveTo(-10,t-6);c.lineTo(W-26,t-8);c.stroke();c.fillStyle='#ffd43a';c.beginPath();c.arc(W-20,t-8,10,0,TAU);c.fill();
 /* örülen ip */
 const u=W*f;c.strokeStyle='#e22474';c.lineWidth=3.4;c.beginPath();c.moveTo(u,t-13);c.bezierCurveTo(u+20,t-60,W*.8,t-20,W*.84,t-64);c.stroke();c.fillStyle='#e22474';c.beginPath();c.arc(W*.84,t-84,24,0,TAU);c.fill();c.strokeStyle='#a90f52';c.lineWidth=1.8;c.save();c.translate(W*.84,t-84);c.rotate(e*16);for(const r of[0,1,2])for(const q of[6,13,20]){c.save();c.rotate(r*1.05);c.beginPath();c.ellipse(0,0,23,q,0,0,TAU);c.stroke();c.restore()}c.restore();c.restore()}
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
/* ---- sevmeyi dene: her dokunuşta kulaklar biraz daha yatar, dördüncüde tükürür; beklersen sakinleşir ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_=ad=>{const i=new Image();i.src='lama/'+ad+'.webp';return i},BG=R_('oyun'),KL=R_('g_kl'),KR=R_('g_kr'),BA=R_('g_bas');
const YN=$('#yn'),yaz=t=>{$('#ps').innerHTML=t},ILK=$('#ps').textContent;
let ofk=0,gor=0,son_=0,ts=0,tuk=0,D_=[],enc=0,bit=0,tik=-9e9;
const bas_=()=>{ofk=0;enc=0;bit=0;tuk=0;D_=[];YN.hidden=true;yaz(ILK)};
const rnd=(a,b)=>a+Math.random()*(b-a);
const ses=()=>{try{const a=ses.a||(ses.a=new(window.AudioContext||window.webkitAudioContext)());a.resume?.();const n=a.sampleRate*.35|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/n*7);const q=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type='lowpass';f.frequency.value=1500;g.gain.value=.5;q.buffer=b;q.connect(f);f.connect(g);g.connect(a.destination);q.start()}catch(_){}};
const bas2=()=>{if(bit)return;const z=performance.now();son_=z;tik=z;ofk++;enc=Math.max(enc,ofk);navigator.vibrate?.(10);
 if(ofk===1)yaz('Kulakları yana açıldı. <b>Bundan pek hoşlanmadı.</b>');
 else if(ofk===2)yaz('Kulakları yattı. <b>Bu bir uyarı.</b> Beklersen sakinleşir.');
 else if(ofk===3)yaz('Burnunu havaya kaldırdı. <b>Bu son uyarı.</b>');
 else{bit=1;tuk=z;ses();navigator.vibrate?.([30,40,60]);D_=Array.from({length:17},(_,i)=>{const r=i<6?rnd(60,120):rnd(16,48);return{x:rnd(110,970),y:rnd(1000,2130),r,g:rnd(140,330),h:rnd(.2,1),p:Array.from({length:9},()=>rnd(.78,1.22)),s:Array.from({length:4},()=>[rnd(0,TAU),rnd(1.15,1.7),rnd(.1,.24)]),t:i%3}});yaz('<b>Uyarmıştı.</b> Bu, midesinden gelen yarı sindirilmiş ot. Kokusu kolay kolay çıkmaz.');setTimeout(()=>{if(bit===1)YN.textContent='Camı sil',YN.hidden=false},900)}};
$('#adm').addEventListener('click',bas2);YN.addEventListener('click',bas_);
const RNK=[['#8a9a35','#5c6a1a'],['#a3a845','#6f7422'],['#76893a','#4b5a1c']];
function leke(c,o,k,ak){c.save();c.translate(o.x,o.y);c.scale(k,k);const ciz_=(dx,dy,m)=>{c.beginPath();for(let i=0;i<=9;i++){const a=i/9*TAU,a2=(i+.5)/9*TAU,q=o.r*o.p[i%9]*m,q2=o.r*o.p[i%9]*m*1.16;i?c.quadraticCurveTo(Math.cos(a-TAU/18)*q2+dx,Math.sin(a-TAU/18)*q2+dy,Math.cos(a)*q+dx,Math.sin(a)*q+dy):c.moveTo(Math.cos(a)*q+dx,Math.sin(a)*q+dy)}c.fill();if(ak>0){c.beginPath();c.roundRect(-o.r*.2+dx,dy,o.r*.4,o.r+ak*o.g,o.r*.2);c.fill();c.beginPath();c.arc(dx,o.r+ak*o.g+dy,o.r*.25,0,TAU);c.fill()}for(const s of o.s){c.beginPath();c.arc(Math.cos(s[0])*o.r*s[1]+dx,Math.sin(s[0])*o.r*s[1]+dy,o.r*s[2],0,TAU);c.fill()}};
 c.fillStyle='rgba(20,24,4,.35)';ciz_(5,9,1.03);c.fillStyle=RNK[o.t][1];ciz_(0,0,1);c.fillStyle=RNK[o.t][0];ciz_(-3,-5,.88);c.fillStyle='rgba(255,255,226,.6)';c.beginPath();c.ellipse(-o.r*.34,-o.r*.42,o.r*.2,o.r*.1,-.6,0,TAU);c.fill();c.fillStyle='rgba(58,70,14,.65)';for(let i=0;i<4;i++){c.save();c.rotate(o.s[i][0]);c.fillRect(o.r*.1,-2,o.r*.4,5);c.restore()}c.restore()}
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth||!BA.naturalWidth)return;const dt=Math.min(60,z-ts);ts=z;if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 if(!bit&&ofk>0&&z-son_>3300){ofk--;son_=z-1500;if(!ofk){if(enc>1){bit=2;yaz('<b>Geri çekildin, o da sakinleşti.</b> Lamalarla iyi geçinmenin yolu bu.');YN.textContent='Yeniden dene';YN.hidden=false}else{enc=0;yaz('Kulakları yine dikildi. <b>Seni merak ediyor.</b>')}}else yaz('Bekledin, <b>yumuşamaya başladı.</b>')}
 const he=bit===1?3.2:ofk;gor+=(he-gor)*(1-Math.exp(-dt/(he>gor?110:420)));
 const c=c2,k=Math.max(W/1080,H/2340);c.setTransform(d*k,0,0,d*k,d*(W-1080*k)/2,d*(H-2340*k)/2);c.drawImage(BG,0,0);
 const sar=Math.max(0,1-(z-tik)/380),nef=Math.sin(z/900),kal=kos(0,1,gor-2),at=bit===1?Math.max(0,1-(z-tuk)/300):0,yat=[0,.52,1.12,1.42,1.5],q=Math.min(3.99,gor),a=yat[q|0]+(yat[Math.min(4,(q|0)+1)]-yat[q|0])*(q%1),tw=ofk?0:Math.max(0,Math.sin(z/1700))**24*.22;
 c.save();c.beginPath();c.rect(0,1000-(gor<.4?100:0),1080,1340);if(gor>=.4)c.clip();
 c.translate(540,2340);c.rotate(Math.sin(sar*18)*.018*sar);c.scale(1+.05*kal+.05*at,1+.03*kal+.004*nef+.05*at);c.translate(-540,-2340);
 for(const[im,x,yn]of[[KL,43,-1],[KR,628,1]]){const px=yn<0?272:812,py=1452;c.save();c.translate(px,py+16*Math.sin(Math.min(1.5,a)));c.rotate(yn*(a+(yn>0?tw:0)));c.scale(1-.12*Math.min(1,a),1-.16*Math.min(1,a));c.translate(-px,-py);c.drawImage(im,x,900);c.restore()}
 c.save();c.translate(0,-26*kal);c.drawImage(BA,189,1226,709,1144);c.restore();c.restore();
 if(bit===1){const t=(z-tuk)/1000;D_.forEach((o,i)=>{const g=kos(0,1,(t-i*.016)/.24);if(g<=0)return;if(g<1){const e=g*g,ox=569,oy=1850;leke(c,{...o,x:ox+(o.x-ox)*e,y:oy+(o.y-oy)*e},.12+.88*e,0)}else leke(c,o,1+.12*Math.exp(-(t-.24)*9)*Math.cos((t-.24)*24),o.h*(1-Math.exp(-Math.max(0,t-.5)/2.2)))})}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&(ofk||bit))bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
