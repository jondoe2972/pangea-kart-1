'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, Hatşepsut’un oturan heykeli", ", CC0, Wikimedia Commons"], ["Senenmut ve Neferure", ", CC BY-SA 3.0, Wikimedia Commons"], ["Sakallı Hatşepsut heykeli", "M abnodey, Unsplash"], ["Punt’a giden askerler", "Σταύρος, CC BY 2.0, Wikimedia Commons"], ["Deyr el-Bahri", "Tom Podmore, Unsplash"], ["Karnak’taki dikilitaş", "Andrea Ferrario, Unsplash"], ["Kazınmış kabartma", "Warren LeMay from Chicago, IL, United States, CC0, Wikimedia Commons"], ["Hatşepsut heykeli, granit", "rob koopman from Leiderdorp, netherlands, CC BY-SA 2.0, Wikimedia Commons"], ["Geçişteki dikilitaş", "Olaf Tausch, CC BY 3.0, Wikimedia Commons"]],OY=-1,NOT='Heykellerin ve dikilitaşın çevresi silinip renkli zemine yerleştirildi. Bazı fotoğraflar ekrana göre kırpıldı, alt kısımları fotoğrafın kendi renkleriyle uzatıldı.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['turkuaz','<h1>Hatşepsut</h1><img class="hy" src="hatsepsut/heykel.webp" alt="Hatşepsut’un firavun başlıklı taş heykeli"><div class="alt"><b>Hatşepsut, eski Mısır’ı yirmi yıldan uzun süre yöneten kadın firavundu.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['kumsari','<h2>Kraliçeydi, firavun oldu</h2><p>Kocası II.&nbsp;Thutmose ölünce taht, başka bir eşinden olan oğluna kaldı. Ama çocuk çok küçüktü.</p><p>Hatşepsut önce onun yerine ülkeyi yönetti. Birkaç yıl sonra, MÖ&nbsp;1473 dolaylarında kendisi firavun unvanını aldı.</p><p>Bu heykelde kızı Neferure, onu yetiştiren Senenmut’un kucağında.</p><img class="kc" src="hatsepsut/kucak.webp" alt="Senenmut’un kucağında Neferure’yi gösteren siyah heykel">','x','none'],
['kizil','<h2>Heykellerinde neden sakal var?</h2><p>Firavunlar hep erkek olarak çizilirdi. Takma sakal, başlık ve kısa etek bu görevin üniformasıydı.</p><p>Hatşepsut da kendini böyle yaptırdı. Halkı kandırmıyordu, çünkü yazılarda kendinden çoğu zaman kadın olarak söz ediliyordu.</p><img class="sk" src="hatsepsut/sakal.webp" alt="Yanağında kırmızı boya kalmış, sakallı Hatşepsut heykeli">','x','none'],
['punt','<h2>Uzak ülkeye beş gemi</h2><p>Hatşepsut, Punt denen uzak bir ülkeye gemiler yolladı. Punt’un Kızıldeniz’in güneyinde, Afrika kıyısında olduğu sanılıyor.</p><p>Gemiler altın, fildişi, tütsü ve canlı hayvanlarla döndü. Kökleri sepetlere konmuş 31 mür ağacı da getirdiler.</p><p>Yolculuğu duvarlara resmettirdi. Üstteki askerler, ellerinde dallarla dönüşü kutluyor.</p>','a','linear-gradient(#2a0f0800 38%,#2a0f08d8 53%,#2a0f08)'],
['tapinak','<h2>Dağın dibindeki anıt</h2><p>Adı yaşasın diye Luksor’da, 300 metrelik kayalığın dibine üç katlı bir yapı kurdurdu. Bugün de Mısır’ın en çok gezilen yerlerinden.</p>','x','linear-gradient(#063a7ccc 0,#063a7c99 26%,#063a7c00 42%)'],
['dikili','<h2>Tek parça taştan dikilitaş</h2><p>Bu dikilitaş Karnak’ta 3.500 yıldır ayakta ve neredeyse 30 metre. İkizi yıkıldı.</p><p>Üstündeki yazıya göre kesilmesi yedi ay sürdü. Güneydeki Asvan’dan Nil üzerinde, dev bir tekneyle getirildi.</p><p>Asvan’da çatlayınca yarım bırakılmış, 42 metrelik bir taş daha var. Onun da Hatşepsut için kesildiği düşünülüyor.</p>','a','linear-gradient(#3a140800 44%,#3a1408d0 60%,#3a1408)'],
['silik','<h2>Adını kim sildi?</h2><p>Hatşepsut MÖ 1458 dolaylarında öldü. Yıllar sonra III.&nbsp;Thutmose, onun adını ve resimlerini duvarlardan kazıttı.</p><p>Uzun süre bunun bir öfke olduğu sanıldı. 2025’te yayımlanan bir çalışma, heykellerin çoğunun kırılıp yapı taşı olarak yeniden kullanıldığını öne sürdü.</p><p>Belki de asıl amaç, taht sırasını hep erkek göstermekti. Kesin nedenini bilmiyoruz.</p>','a','linear-gradient(#40180700 36%,#401807d8 52%,#401807)'],
['acik','<h2>Mumyası bulundu mu?</h2><p>Üstünde adı yazan bir kutunun içinden kırık bir diş çıktı.</p><img class="gr" src="hatsepsut/granit.webp" alt="Hatşepsut’un benekli granit heykeli"><p>2007’de araştırmacılar bu dişin, 1903’te bulunan adsız bir mumyanın ağzındaki boşluğa uyduğunu açıkladı.</p><p>Bazı uzmanlar bunu yeterli bulmuyor. DNA ile kesinleşmiş bir sonuç da yok.</p><p>Yani o mumya Hatşepsut olabilir, ama emin değiliz.</p><div class="ikili son"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','x','none']];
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
/* geçiş: yerde yatan gerçek dikilitaş iplerle ayağa kaldırılır; süpürdüğü yerden yeni sayfa açılır */
const DT=new Image;DT.src='hatsepsut/dikilitas.webp';
const du=(e,W,H)=>{const t=sin(0,1,e),q=t*t*(3-2*t)*.75+t*.25;return{a:(-9+q*112)*Math.PI/180,x:-W*.03-W*.16*sin(0,1,(e-.8)/.2),y:H*1.02,u:Math.hypot(W,H)*1.02}};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',.2*Math.min(1,e*3));return}const d=du(e,W,H),R=4*H,f=v=>v.toFixed(1),c=Math.cos(d.a),s=Math.sin(d.a);z.style.clipPath=e>.985?'none':e<.02?'inset(100% 0 0 0)':`polygon(${f(d.x)}px ${f(d.y)}px,${f(d.x+R*c)}px ${f(d.y-R*s)}px,${d.a<1.2?f(R)+'px '+f(-R*Math.tan(Math.min(1.2,Math.max(0,d.a))))+'px,':''}${R}px ${-R}px,${R}px ${R}px,${f(d.x)}px ${R}px)`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){if(!DT.naturalWidth||e<.02)return;const d=du(e,W,H),k=d.u,g=W*.3,s=1-sin(0,1,(e-.93)/.07),tx=d.x+Math.cos(d.a)*k*.86,ty=d.y-Math.sin(d.a)*k*.86;c.globalAlpha=s;
/* halatlar */
c.lineCap='round';for(let i=0;i<4;i++){const hx=-W*.1+i*W*.05,hy=-H*(.02+i*.07),o=8+(1-e)*50;for(const[r,l]of[['#3a1a08',4.4],['#d9b26a',2.6]]){c.strokeStyle=r;c.lineWidth=l;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo((tx+hx)/2,(ty+hy)/2+o,hx,hy);c.stroke()}}
c.save();c.translate(d.x,d.y);c.rotate(-d.a+Math.PI/2);
/* gölge: süpürülen tarafa düşer */
let l=c.createLinearGradient(g*.3,0,g*1.25,0);l.addColorStop(0,'#1a0803aa');l.addColorStop(1,'#1a080300');c.fillStyle=l;c.beginPath();c.moveTo(0,0);c.lineTo(g*1.25,0);c.lineTo(g*.7,-k*.97);c.lineTo(0,-k);c.fill();
c.drawImage(DT,-g/2,-k,g,k);
l=c.createLinearGradient(-g/2,0,g/2,0);l.addColorStop(0,'#ffe9b000');l.addColorStop(.3,'#ffe9b033');l.addColorStop(1,'#40140600');c.globalCompositeOperation='source-over';
/* halat bağı */
for(let i=0;i<5;i++){const y=-k*(.845+i*.007);c.strokeStyle='#5a3312';c.lineWidth=5;c.beginPath();c.moveTo(-g*.36,y);c.quadraticCurveTo(0,y+5,g*.32,y);c.stroke();c.strokeStyle='#dcb873';c.lineWidth=3;c.stroke()}
c.restore();
/* dökülen kum */
for(let i=0;i<70;i++){const u=rast(i)*.95,v=(e*2.2+rast(i+7))%1,x=d.x+Math.cos(d.a)*k*u+(rast(i+3)-.2)*26,y=d.y-Math.sin(d.a)*k*u+v*v*H*.3;c.globalAlpha=s*(1-v)*.9;c.fillStyle=i%2?'#f0cf8a':'#c98f4c';c.beginPath();c.arc(x+16,y+g*.2,1+rast(i+5)*2.6,0,7);c.fill()}c.globalAlpha=1}
hazir=s=>{const a=[0,1,7].includes(s);$('#kapat').style.color=a?'#4a160b':'';$('#kapat').style.filter=a?'none':''};(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
