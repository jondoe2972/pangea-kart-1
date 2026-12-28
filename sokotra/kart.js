'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Ejderha kanı ağacı (kapak)", "Alex38, Wikimedia Commons, CC BY 4.0"], ["Adanın güney kıyısı, uzay istasyonundan", "NASA"], ["Ejderha kanı ağaçları ve keçiler", "Hardscarf, Wikimedia Commons, CC BY-SA 4.0"], ["Yan yana iki ejderha kanı ağacı", "Rod Waddington from Kergunyah, Australia, Wikimedia Commons, CC BY-SA 2.0"], ["Fırtına öncesi ejderha kanı ağacı", "Rod Waddington from Kergunyah, Australia, Wikimedia Commons, CC BY-SA 2.0"], ["Kurumuş ejderha kanı reçinesi", "Rod Waddington from Kergunyah, Australia, Wikimedia Commons, CC BY-SA 2.0"], ["Çöl gülü", "Павлик Лисицын, iNaturalist, CC BY 4.0"], ["Mısır akbabası (Kazakistan)", "Kudaibergen Amirekul, iNaturalist, CC BY-SA 4.0"], ["Hoq Mağarası’nın ağzı", "Email4mobile, Wikimedia Commons, kamu malı"], ["Adada bir köy ve keçiler", "Gerry & Bonni, Wikimedia Commons, CC BY 2.0"], ["Kayalara tırmanan kumullar", "Rod Waddington from Kergunyah, Australia, Wikimedia Commons, CC BY-SA 2.0"], ["Delişa kumsalı", "Valerian Guillot, Wikimedia Commons, CC BY 2.0"], ["Gün batımında ejderha kanı ağacı", "Rod Waddington from Kergunyah, Australia, Wikimedia Commons, CC BY-SA 2.0"]],OY=4,NOT='Akbaba fotoğrafı aynı türden bir kuşu gösteriyor ama Kazakistan’da çekildi. Gövdeden akan reçine bilgisayarda çizildi.';
const S=[
['kapak','<h1>Sokotra</h1><img class="onde" src="sokotra/on.avif" alt=""><div class="alt"><p>Bitkilerinin üçte birinden fazlası dünyanın başka hiçbir yerinde yetişmeyen bir Hint Okyanusu adasıdır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['nerede','<h2>Haritada bulması zor</h2><p>Sokotra Yemen’e bağlıdır ama <b>Afrika’ya daha yakındır.</b> Somali kıyısına yaklaşık 230 kilometre uzakta durur.</p><p>Boyu 130 kilometre kadardır. Üzerinde yaklaşık 60 bin kişi yaşar.</p>','a',''],
['neden','<h2>Neden başka bir gezegene benziyor?</h2><p>Ada milyonlarca yıl önce Arabistan’dan koptu. Üzerindeki canlılar denizin ortasında <b>yalnız kaldı</b> ve zamanla başkalarına benzemez oldu.</p><p>Bitkilerinin yüzde 37’si, sürüngenlerinin yüzde 90’ı yalnız burada bulunur.</p>','a',''],
['sis','<h2>Bu ağaç sisi topluyor</h2><p>Adı ejderha kanı ağacıdır. Şemsiye gibi tepesi <b>sisi ve yağmuru yakalar,</b> suyu dibindeki toprağa indirir.</p><p>Gölgesi de toprağın kurumasını geciktirir. Çevresindeki küçük bitkiler o suyla yaşar.</p>','a',''],
['oyun','','kan',''],
['recine','<h2>Ejderha kanı ruj da oldu, ilaç da</h2><p>Akan şey kan değil, <b>kırmızı bir reçinedir.</b> Kuruyunca böyle taş gibi sertleşir.</p><p>Eski Yunanlar ve Romalılar onu yaralara sürdü. Adalılar yün boyadı, kırık çömlek yapıştırdı ve dudaklarını renklendirdi.</p>','a','koyu'],
['gul','<h2>Şişman gövdesi bir su deposu</h2><p>Çöl gülü, yağmur yağınca gövdesini suyla doldurur. <b>Kurak aylarda bu suyla yaşar.</b></p><p>Adada salatalığın bir akrabası da ağaç olarak büyür. Kabakgillerde ağaç olan tek tür odur.</p>','a',''],
['akbaba','<h2>Bu akbabaya “çöp kovası” diyorlar</h2><p>Dünyanın en kalabalık Mısır akbabası topluluklarından biri burada yaşar. Kuşlar köylerin çevresinde insanların attığı artıkları yer.</p><p>Bir araştırmaya göre kasabalarda çürüyen çöpün <b>yaklaşık beşte birini</b> onlar temizliyor.</p>','a','koyu'],
['magara','<h2>Denizciler mağaraya adını yazdı</h2><p>Hoq Mağarası’nın derininde 200’den fazla eski yazı bulundu. En eskileri <b>yaklaşık 2.000 yıllık.</b></p><p>Hindistan’dan, Yunan dünyasından, Etiyopya’dan ve Suriye’den gelen gemiciler adını, şehrini ve mesleğini bırakmış.</p>','a','koyu'],
['dil','<h2>Adanın kendi dili var</h2><p>Adalılar Sokotrice konuşur. Bu dil Arapçanın bir ağzı değil, <b>ondan ayrı bir dildir.</b></p><p>Kendine ait bir yazısı yoktu. Masallar ve şiirler yüzyıllarca ağızdan ağıza aktarıldı.</p>','a',''],
['kum','<h2>Rüzgâr kumu dağa tırmandırıyor</h2><p>Yazın aylarca süren sert rüzgâr kıyıdaki kumu savurur. Kayalıkların dibinde <b>kar gibi beyaz</b> tepeler oluşur.</p><p>Gezmek için en uygun aylar ekim ile nisan arasıdır.</p>','a',''],
['tehlike','<h2>Ağaçların yavrusu büyüyemiyor</h2><p>Ejderha kanı ağacı yılda 2-3 santim uzar. <b>Keçiler fidanları büyümeden yiyor.</b></p><p>2015’te iki büyük fırtına binlerce ağacı devirdi. Aralarında 500 yaşını geçenler vardı. Adalılar şimdi fidanları çitle koruyor.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Sokotra’ya gidilir mi?</dt><dd>Gidenler var ama yılda birkaç bin kişiyi geçmez. Yemen’deki savaş yüzünden yolculuk risklidir ve uçuşlar sık sık durur.</dd></div><div><dt>Ağaç neden şemsiyeye benziyor?</dt><dd>Her dal ikiye ayrılarak büyür. Yapraklar yalnız uçlarda çıkar.</dd></div><div><dt>Dünyanın başka yerinde var mı?</dt><dd>Bu tür yabani olarak yalnız Sokotra’da yetişir. Benzer akrabaları başka yerlerde de vardır.</dd></div><div><dt>Ada koruma altında mı?</dt><dd>Evet. 2008’den beri UNESCO Dünya Mirası listesinde.</dd></div></dl>','u',''],
['bitis','<h2>Dünyada başka bir Sokotra yok</h2><p>Bu ağaçlar yok olursa onları <b>yabani olarak görebileceğimiz</b> başka bir yer kalmayacak.</p><div class="ikili"><button data-git="4">Ağaca dön</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','koyu']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: koyu kırmızı reçine yukarıdan süzülüp ekranı kaplar, sonra aşağı akıp gider */
function kes(z,yeni,e,n,W,H){const s=z.style;if(!yeni){s.setProperty('--k','0');return}s.setProperty('--k',(.3*(1-kad(.55,1,e))).toFixed(3));s.clipPath=e<.5?'inset(0 0 100% 0)':'none'}
const temiz=()=>{};
const DM=[[.03,.075,.42],[.20,.052,.86],[.335,.085,.30],[.50,.060,.62],[.645,.045,1],[.79,.080,.38],[.95,.065,.74]];
/* kenarın yüksekliği: düz bir örtü, altında ucu yuvarlak kalın damlalar */
function kenar(x,W,H,b,k,n){let m=0;for(let i=0;i<DM.length;i++){const d=DM[(i+n*2)%DM.length],w=d[1]*W,q=Math.abs(x-DM[i][0]*W)/w,L=k*d[2]*H*.36;if(q<1.7){const uc=q<1?L-w*(1-Math.sqrt(1-q*q))+w*.2:0,et=q>=.9?Math.max(0,L*.16*Math.pow((1.7-q)/.8,2.2)):0;m=Math.max(m,uc,et)}}return b+m}
function ust(c,e,n,W,H){if(e<=.004||e>=.996)return;const a=kad(0,.49,e),b=kad(.51,1,e),D=2,A=[],U=[];c.save();
 const ab=-.04*H+a*H*1.10,ak=Math.sin(Math.min(1,a*1.15)*2.6),ub=-.42*H+b*H*1.46,uk=.35+.65*Math.sin(b*3.1416);
 for(let x=-D;x<=W+D;x+=D){A.push([x,a>=1?H+60:kenar(x,W,H,ab,ak,n)]);U.push([x,b<=0?-60:kenar(W-x,W,H,ub,uk,n+3)])}
 c.beginPath();c.moveTo(-D,U[0][1]);for(const p of U)c.lineTo(p[0],p[1]);for(let i=A.length-1;i>=0;i--)c.lineTo(A[i][0],Math.max(A[i][1],U[i][1]));c.closePath();
 const g=c.createLinearGradient(0,0,W*.3,H);g.addColorStop(0,'#6d0512');g.addColorStop(.5,'#960a1d');g.addColorStop(1,'#b50f27');c.fillStyle=g;c.shadowColor='#0008';c.shadowBlur=20;c.shadowOffsetY=7;c.fill();c.shadowColor='transparent';c.clip();
 for(const[x,w,o]of[[.16,.30,.20],[.70,.36,.16]]){const h=c.createLinearGradient((x-w)*W,0,(x+w)*W,W*.25);h.addColorStop(0,'rgba(255,110,100,0)');h.addColorStop(.5,`rgba(255,110,100,${o})`);h.addColorStop(1,'rgba(255,110,100,0)');c.fillStyle=h;c.fillRect(0,0,W,H)}
 const hat=(L,dy,r,w)=>{c.beginPath();L.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]+dy));c.strokeStyle=r;c.lineWidth=w;c.lineJoin='round';c.stroke()};
 if(a<1){hat(A,0,'rgba(70,0,10,.55)',16);hat(A,-9,'rgba(235,60,70,.55)',7);for(let i=0;i<DM.length;i++){const d=DM[(i+n*2)%DM.length],w=d[1]*W,x=DM[i][0]*W-w*.42,y=ab+ak*d[2]*H*.36-w*.75;if(ak*d[2]>.12){c.beginPath();c.moveTo(x,y-Math.min(90,ak*d[2]*H*.16));c.lineTo(x,y);c.lineCap='round';c.lineWidth=w*.17;c.strokeStyle='rgba(255,235,228,.62)';c.stroke()}}}
 if(b>0){hat(U,0,'rgba(255,120,115,.65)',5);hat(U,9,'rgba(60,0,8,.35)',12)}c.restore()}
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
const KOYU=S.map((_,i)=>i);S.forEach((s,i)=>{if(s[3]==='koyu')L[i].z.classList.add('koyu')});
/* ---- ağacın gövdesi: dokununca çizik açılır, reçine süzülür ---- */
const C=L[OY].m,K=L[OY].t,c2=C.getContext('2d'),BG=new Image();BG.src='sokotra/oyun.avif';let CZ=[],kirli=1,on='';
const YAZ=[['Ağacın gövdesine dokun','Adalılar gövdeye küçük çizikler atar. Dokun ve ne aktığını gör.'],['Kan gibi bir şey aktı','Ağaç yaralandığı yeri bu koyu kırmızı sıvıyla kapatır. Bir yere daha dokun.'],['Adı da buradan geliyor','İnsanlar bunun bir ejderhanın kanı olduğunu düşünmüş. Sıvı kuruyunca gövdeden kazınarak toplanır.']];
function yaz(i){if($('#kb').textContent===YAZ[i][0])return;$('#kb').textContent=YAZ[i][0];$('#ky').textContent=YAZ[i][1];for(const e of[$('#kb'),$('#ky')])e.animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})}
const govde=(s,y)=>s?.62+(y-.10)*(.44-.62)/.31:.15+(y-.165)*(.32-.15)/.205;
function olcu(){const W=yol.clientWidth,H=yol.clientHeight,s=Math.max(W/1080,H/2340);return{W,H,w:1080*s,h:2340*s,x:(W-1080*s)/2,y:(H-2340*s)/2}}
yol.addEventListener('click',ev=>{if(Math.abs(KB.p-OY)>.05)return;const o=olcu(),r=yol.getBoundingClientRect();let u=(ev.clientX-r.left-o.x)/o.w,v=(ev.clientY-r.top-o.y)/o.h;if(v>.62)return;v=kos(.09,.50,v);const a=Math.abs(u-govde(0,v)),b=Math.abs(u-govde(1,v)),s=v<.15||b<=a?1:0,m=govde(s,v);u=kos(m-.05,m+.05,u);
 if(CZ.length>13)CZ.shift();CZ.push({u,v,s,t:performance.now(),n:Math.random()*9,l:.10+Math.random()*.13,g:.8+Math.random()*.5});navigator.vibrate?.(10);kirli=1;yaz(CZ.length<3?1:2);$('.yine',K).hidden=false});
$('.yine',K).onclick=()=>{CZ=[];kirli=1;yaz(0);$('.yine',K).hidden=true};
function akit(c,k,o,z){const t=(z-k.t)/1000,B=o.w/390,q=1-Math.pow(1-kos(0,1,t/3.4),2.6),n=26,P=[],x0=o.x+k.u*o.w,y0=o.y+k.v*o.h,eg=(k.s?-.18/.31:.17/.205)*o.w/o.h,son_=Math.min(k.v+k.l,.60)-k.v;
 c.lineCap='round';c.lineJoin='round';const ac=kos(0,1,t/.18);c.strokeStyle='#2c0308';c.lineWidth=4.2*B;c.beginPath();c.moveTo(x0-9*B*ac,y0-3*B*ac);c.lineTo(x0+9*B*ac,y0+3*B*ac);c.stroke();c.strokeStyle='#c4132a';c.lineWidth=2*B;c.stroke();
 for(let i=0;i<=n;i++){const f=i/n*q,dy=f*son_*o.h;P.push([x0+dy*eg*(k.v+f*son_>.42?.35:1)+Math.sin(f*9+k.n)*2.6*B,y0+dy])}
 const cz=(w,r,dx)=>{for(let i=1;i<=n;i++){c.beginPath();c.moveTo(P[i-1][0]+dx,P[i-1][1]);c.lineTo(P[i][0]+dx,P[i][1]);c.lineWidth=w*(1.15-.5*i/n);c.strokeStyle=r;c.stroke()}};if(q<=0)return t<3.6;cz(9.4*k.g*B,'rgba(40,0,6,.55)',1.6*B);cz(7.6*k.g*B,'#8d0618',0);cz(4.4*k.g*B,'#c01228',-.6*B);cz(1.3*B,'rgba(255,205,195,.75)',-1.9*k.g*B);
 const e=P[n],r=5.6*k.g*B*(.6+.4*q);c.beginPath();c.ellipse(e[0],e[1]+r*.3,r,r*1.3,0,0,7);const g=c.createRadialGradient(e[0]-r*.3,e[1]-r*.2,r*.1,e[0],e[1],r*1.5);g.addColorStop(0,'#f0475a');g.addColorStop(.5,'#a90b20');g.addColorStop(1,'#5a020e');c.fillStyle=g;c.fill();c.beginPath();c.arc(e[0]-r*.32,e[1]-r*.15,r*.2,0,7);c.fillStyle='#ffe9e4';c.fill();return t<3.6}
function oyunCiz(z){const o=olcu(),d=Math.min(2.5,devicePixelRatio||1),w=Math.round(o.W*d),h=Math.round(o.H*d);if(!BG.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h;kirli=1}if(!kirli)return;kirli=0;c2.setTransform(d,0,0,d,0,0);c2.imageSmoothingQuality='high';c2.drawImage(BG,o.x,o.y,o.w,o.h);for(const k of CZ)if(akit(c2,k,o,z))kirli=1}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(z){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
