'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapaktaki püskürme, 31 Ağustos 2012", "NASA, telifsiz"], ["Güneş diski, 2010", "NASA, telifsiz"], ["Güneş ve Dünya boy karşılaştırması", "NASA, telifsiz"], ["Dünya", "NASA, telifsiz"], ["Güneş lekesi", "NSO/NSF/AURA, CC BY 4.0, Wikimedia Commons"], ["Artemis II’den Güneş ve Ay", "NASA, telifsiz"], ["Parker uzay aracı, çizim", "NASA/Johns Hopkins APL/Ben Smith, telifsiz"], ["Güneş’te ateş yarığı", "NASA, telifsiz"], ["Kırmızı Güneş", "Javid Naderi, Unsplash"]],OY=-1,NOT='Güneş’in resimleri gerçektir. Çoğu gözün göremediği ışıkta çekildi, renkleri sonradan verildi. Kapaktaki resim çevrildi, üstü ve altı uzatıldı. Uzay aracı bir çizimdir. Güneş ile Dünya’nın sayfalardaki boyları ve araları gerçek ölçüde değildir, yalnız üçüncü sayfadaki boy karşılaştırması ölçülüdür.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>',AL='linear-gradient(#0a051000 34%,#0a0510e0 50%,#0a0510 60%)';
const S=[
['kapak','<div class="par"></div><h1 aria-label="Güneş"><span aria-hidden="true">G<span class="u">u<i></i><i></i></span>neş</span></h1><div class="alt"><b>Güneş bize en yakın yıldız ve Dünya’daki hayat onun ışığıyla ayakta duruyor.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['mor','<img class="gu" src="gunes/k-gunes.webp" alt="Güneş’in uzaydan çekilmiş resmi"><h2>Yanan bir ateş değil</h2><p>Güneş’te odun gibi yanan bir şey yok. O kızgın gazdan bir top ve ortası 15 milyon derece.</p><p>Bu sıcakta hidrojen helyuma dönüşüyor, ışık da bu sırada çıkıyor. Dört buçuk milyar yıldır böyle parlıyor.</p>','x','none'],
['gece','<div class="boy"><b>Dünya</b></div><div class="met"><h2>Şu mavi nokta Dünya</h2><p>NASA, Güneş’in boyu anlaşılsın diye Dünya’yı bu resme ekledi. Güneş’in bir ucundan öbürüne 109 Dünya dizilir, içine bir milyondan fazlası sığar.</p><p>Uzaya uzanan kızgın gaz 31 Ağustos 2012’de fışkırdı. Saniyede 1.400 kilometreden hızlı gidiyordu.</p></div>','x','none'],
['gece','<img class="gok" src="gunes/k-gunes.webp" alt=""><div class="yl"><s></s><u></u></div><img class="dun" src="gunes/k-dunya.webp" alt="Dünya"><div class="met"><h2>8 dakikada burada</h2><p>Güneş 150 milyon kilometre uzakta. Şu an gördüğün gün ışığı oradan 8 dakika 20 saniye önce çıktı.</p><p>Güneş birden sönse bunu 8 dakika sonra fark ederdik.</p><p class="say"></p></div>','x','none'],
['dkist','<h2>Bu lekeye Dünya sığar</h2><p>Lekeler çevrelerinden daha serin olduğu için koyu görünür. O serin yer bile 4.000 dereceden sıcak.</p><p>Resmi 2020’de Hawaii’deki dev Güneş teleskobu çekti. Kenardaki taneler kaynayan gaz.</p><p>Lekeler 11 yılda bir çoğalır, sonra yine azalır.</p>','a',AL],
['art','<h2>Çevresi daha sıcak</h2><p>Güneş’in yüzeyi 5.500 derece. Dışındaki ince gaz ise 2 milyon dereceye çıkıyor. Nedeni hâlâ tam çözülmedi.</p><p>Bu gazı görmek için Güneş’in örtülmesi gerekir. Artemis II astronotları bu resmi 6 Nisan 2026’da, Ay Güneş’in önündeyken çekti. Işığın bir kısmı uzaydaki tozdan geliyor olabilir.</p>','a',AL],
['parker','<h2>En çok o yaklaştı</h2><p>Parker uzay aracı 24 Aralık 2024’te Güneş’in yüzeyine 6,1 milyon kilometre kadar sokuldu. Ondan önce hiçbir araç bu kadar yaklaşmamıştı.</p><p>Saatte 692 bin kilometreyle insanların yaptığı en hızlı araç oldu. Bu resim bir çizim.</p>','a',AL],
['kanyon','<h2>Fırtınası bize ulaşır</h2><p>Güneş bazen uzaya kızgın gaz püskürtür. Bize gelirse uydular aksar, telsizler susar.</p><p>Son yirmi yılın en güçlüsü Mayıs 2024’te geldi. Kuzey ışıkları Trabzon’dan bile görüntülendi.</p><p>Resimdeki ateş yarığı 2013’te açıldı, boyu 300 bin kilometreyi geçiyordu.</p>','a',AL],
['gece','<h2>5 milyar yıl sonra</h2><p>Güneş’in yakıtı azalınca şişip kızaracak. Merkür’ü ve Venüs’ü yutacak. Dünya’yı da yutar mı, kesin bilinmiyor.</p><p>Sonunda Dünya kadar küçülüp yavaş yavaş soğuyacak. Ama bugün daha ömrünün ortasında.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div><img class="dev" src="gunes/k-dev.webp" alt="Kırmızı Güneş">','x','none']];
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
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.webp`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);coz(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* geçiş: Güneş'in ufku alttan doğar, üstünde ışıktan ilmekler büyür; yeni sayfa ilmeklerin içinde açılır */
const UF=new Image;UF.src='gunes/k-gunes.webp';UF.decode().catch(()=>{});
/* ilmek: [orta, en büyük yarı genişlik, yükseklik, başlangıç, süre, eğim] ekran payı */
const IL=[[.50,1.35,2.35,.10,.80,-.05],[.13,.62,1.15,.16,.72,-.16],[.90,.60,1.0,.22,.70,.15]];
const boy=(e,l)=>Math.pow(yum(sin(0,1,(e-l[3])/l[4])),1.05);
function kemer(l,o,W,H,s){const w=l[1]*W*(.08+.92*o)*(o>0?1:0)*s,h=l[2]*H*o*(s*1.0),x=l[0]*W,y=H*1.03,k=l[5]*W*o;return[x-w,y,x-w*1.12+k,y-h*1.02,x+w*1.12+k,y-h*1.02,x+w,y]}
function kes(z,yeni,e,n,W,H){z.style.setProperty('--k',0);if(!yeni||e>.9)return;let s='';for(const l of IL){const o=boy(e,l);if(o<=.002)continue;const a=kemer(l,o,W,H,1);s+=`M${a[0]} ${a[1]}C${a[2]} ${a[3]} ${a[4]} ${a[5]} ${a[6]} ${a[7]}Z`}z.style.clipPath=s?`path("${s}")`:'inset(100% 0 0 0)'}
const nok=(a,t)=>{const u=1-t,b=u*u*u,c=3*u*u*t,d=3*u*t*t,f=t*t*t;return[b*a[0]+c*a[2]+d*a[4]+f*a[6],b*a[1]+c*a[3]+d*a[5]+f*a[7]]};
const RK=['#fff7d0','#ffd94a','#ff9a1f','#ff5a12','#ff2d10'];
function ust(c,e,n,W,H){if(e<.004||e>.996)return;const say=sin(0,1,e/.1)*sin(0,1,(1-e)/.14);c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
 IL.forEach((l,i)=>{const o=boy(e,l);if(o<=.003)return;const son=1-sin(0,1,(o-.55)/.4);if(son<=0)return;
  /* tel tel ışık */for(let j=0;j<20;j++){const r=rast(i*41+j*3.7),q=j/19,s=.985+q*q*.34*(.6+.6*r),a=kemer(l,o,W,H,s),k=(r-.5)*W*.05;c.globalAlpha=say*son*(1-q*.75)*(.35+.6*rast(j*9+i));c.strokeStyle=RK[Math.min(4,q*5|0)];c.lineWidth=(j<2?5:j<7?2.6:1.5)*(.7+.8*r);c.beginPath();c.moveTo(a[0]+k,a[1]);c.bezierCurveTo(a[2]+k*2,a[3],a[4]-k,a[5],a[6]-k,a[7]);c.stroke()}
  /* geniş hale */const g=kemer(l,o,W,H,1.05);for(const[w,al]of[[W*.10,.10],[W*.055,.16],[W*.024,.30]]){c.globalAlpha=say*son*al;c.strokeStyle='#ff7a18';c.lineWidth=w;c.beginPath();c.moveTo(g[0],g[1]);c.bezierCurveTo(g[2],g[3],g[4],g[5],g[6],g[7]);c.stroke()}
  /* ilmek boyunca akan kızgın gaz */for(let j=0;j<16;j++){const r=rast(i*13+j*5.1),t=(r+e*(j&1?1.7:-1.7)+4)%1,[x,y]=nok(kemer(l,o,W,H,1+rast(j*3+i)*.14),t),b=W*(.007+.016*rast(j*7));c.globalAlpha=say*son*.9;const q=c.createRadialGradient(x,y,0,x,y,b*2.6);q.addColorStop(0,'#fffbe0');q.addColorStop(.35,'#ffcf3f');q.addColorStop(1,'#ff5a0000');c.fillStyle=q;c.beginPath();c.arc(x,y,b*2.6,0,7);c.fill()}});c.restore();
 /* ufuk: gerçek Güneş resminin kenarı doğup batar */const u=Math.sin(Math.PI*sin(0,1,e/.96));if(u>.01&&UF.naturalWidth){const b=W*4.2,r=b/2/1.32;c.save();c.translate(W/2,H+r-u*H*.17);c.rotate(e*.10-.3);c.drawImage(UF,-b/2,-b/2,b,b);c.restore()}}
/* gerçek zamanlı ışık: kart açıldığında yola çıkar, 499 saniye sonra Dünya'ya varır */
const T0=performance.now(),YL=$('.yl'),SY=$('.say');let sf=0;
const isik=()=>{const t=(performance.now()-T0)/1000,o=Math.min(1,t/499);YL.style.setProperty('--y',o.toFixed(5));const km=Math.min(150,t*.299792),s=Math.floor(t),d=Math.floor(s/60);SY.textContent=o<1?`Sen kartı açınca bir ışık yola çıktı. ${d?d+' dakika ':''}${s%60} saniyede ${km.toFixed(1).replace('.',',')} milyon kilometre geldi.`:'Sen kartı açınca yola çıkan ışık Dünya’ya vardı.'};
isik();setInterval(()=>{if(sf>1&&sf<5&&!document.hidden)isik()},250);
hazir=s=>{sf=s;isik();const k=$('#kapat').style;k.background=s===4||s===7?'radial-gradient(#0a0510b0 40%,#0a051000 70%)':''};
(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
