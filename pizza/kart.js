'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapaktaki margarita pizza", "Alfonso Scarpa, Unsplash"], ["Geçişteki pizza", "Fernando Andrade, Unsplash"], ["Napoli’de bir sokak", "Ariel Automat, Unsplash"], ["Kraliçe Margherita", "File:Margherita of Savoy, Queen of Italy.jpg: Unknown authorUnknown author deriv, Kamu malı, Wikimedia Commons"], ["Hamuru havada açan pizzacı", "Revolve Pizza Oven, Unsplash"], ["Odun fırınında pizza", "Fabrizio Pullara, Unsplash"], ["Ananaslı pizza", "Parker Hilton, Unsplash"], ["Uzay istasyonunda pizza, astronot Jessica Watkins", "NASA/Bob Hines, Kamu malı, Wikimedia Commons"], ["Kutusunda pizza", "Girl with red hat, Unsplash"]],OY=-1,NOT='Pizzaların hepsi gerçek fotoğraf. Kapaktaki ve geçişteki pizzanın, kraliçenin fotoğrafının arka planı silindi. Bazı fotoğraflar ekrana göre kırpıldı, üst ve alt kısımları kendi renkleriyle uzatıldı.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['beyaz','<h1>Pizza</h1><div class="ort"></div><img class="pz" src="pizza/marg.webp" alt="Fesleğenli margarita pizza"><div class="kir"><b>Pizza, Napoli sokaklarında yoksulların ayakta yediği ucuz bir yemekti.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['sokak','<h2>Kim buldu?</h2><p>Belli bir kişi değil. Üstüne bir şeyler konan yassı ekmek çok eski bir yemek. “Pizza” sözü 997 yılında yazılmış bir İtalyan belgesinde bile geçiyor.</p><p>Bugünkü hâlini Napoli’de aldı. Domates Amerika’dan geldi, 1700’lerin sonunda pizzanın üstüne girdi.</p>','a','linear-gradient(#2a0a0800 40%,#2a0a08d8 55%,#2a0a08 69%)'],
['yesil','<h2>Margarita bir kraliçenin adı mı?</h2><p>Anlatılana göre 1889’da Napolili bir pizzacı, İtalya kraliçesi Margherita için domates, mozzarella ve fesleğenle bir pizza yaptı. Renkleri bayrakla aynıydı.</p><p>Ama bu malzemelerle pizza ondan önce de yapılıyordu. Bazı tarihçiler hikâyenin sonradan süslendiğini düşünüyor.</p><img class="krl" src="pizza/kralice.webp" alt="Kraliçe Margherita, eski fotoğraf">','x','none'],
['hamur','<h2>Hamuru neden havaya atarlar?</h2><p>Dönen hamur kendi ağırlığıyla genişler, ortası incelir, kenarı kalın kalır. Biraz da gösteridir.</p><p>Napoli usulünde merdane kullanılmaz. Merdane hamurun içindeki havayı söndürür, kenarlar kabarmaz.</p>','a','linear-gradient(#1a0f0800 40%,#1a0f08d8 55%,#1a0f08 70%)'],
['firin','<h2>Bir buçuk dakikada pişer</h2><p>Napoli pizzası odun ateşinde, 485 derecelik fırında en çok 90 saniye kalır.</p><p>Evdeki fırın 250 derece civarında kaldığı için aynı pizza orada çok daha uzun sürede pişer ve daha kuru olur. Kenardaki siyah kabarcıklar yüksek ateşin izidir.</p>','a','linear-gradient(#1f080200 40%,#1f0802d8 55%,#1f0802 70%)'],
['ananas','<h2>Ananaslısı İtalyan değil</h2><p>Hawaii’den de gelmiyor. 1962’de Kanada’da lokanta işleten Yunan asıllı Sam Panopoulos denedi.</p><p>Adını, kullandığı konserve ananasın markasından aldı. Pizzaya ananas olur mu tartışması o günden beri bitmedi.</p>','a','linear-gradient(#1c0f0a00 42%,#1c0f0ad8 57%,#1c0f0a 71%)'],
['uzay','<h2>Uzaya da gitti</h2><p>2001’de Uluslararası Uzay İstasyonu’na paket pizza gönderildi. Üstünde salam vardı, çünkü sucuk türü bazı malzemeler yolculuğa uzun süre dayanmıyordu.</p><p>Bugün astronotlar yassı ekmek, sos ve peynirle kendi pizzalarını yapıyor.</p>','a','linear-gradient(#170d0d00 40%,#170d0dd8 55%,#170d0d 69%)'],
['kutu','<h2>Yuvarlak pizza neden kare kutuda?</h2><p>Kare kutu tek bir kartondan kolayca katlanır, yuvarlağını yapmak daha zor ve pahalıdır. Hamur ise top hâlinden açıldığı için yuvarlak olur.</p><p>Napoli’deki pizza ustalığı 2017’de UNESCO’nun kültür mirası listesine girdi.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#d3161c00 38%,#d3161ce0 51%,#d3161c 63%)']];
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
/* geçiş: gerçek pizza dönerek gelip ekranı kaplar, sekiz dilimi kendi kesik yerlerinden ayrılıp dışarı çekilir */
const PZ=new Image;PZ.src='pizza/dilim.webp';
const MX=.513,MY=.488,AC=[-5.6,40.3,83.2,127.6,174.4,218,264.4,305.4].map(a=>a*Math.PI/180),KAP=.47;
function kes(z,yeni,e,n,W,H){z.style.setProperty('--k',yeni?0:.35*sin(0,1,e/KAP));if(yeni&&e<KAP)z.style.clipPath='inset(100% 0 0 0)'}
function ust(c,e,n,W,H){if(e<.01||e>.99||!PZ.naturalWidth)return;const D=Math.hypot(W,H),R=PZ.naturalHeight/PZ.naturalWidth,t=sin(0,1,e/KAP),g=D*(.28+.86*Math.pow(t,1.6))*1.0,h=g*R,x=W/2,y=H*.5+H*.75*Math.pow(1-t,2),q=(1-t)*-2.1,a=sin(0,1,(e-KAP)/(1-KAP)),b=g/2;
if(!a){c.save();c.translate(x,y);c.rotate(q);c.shadowColor='#0009';c.shadowBlur=22;c.shadowOffsetY=12;c.drawImage(PZ,-g*MX,-h*MY,g,h);c.restore();return}
AC.forEach((u,i)=>{const v=AC[(i+1)%8]+(i===7?6.28319:0),o=(u+v)/2,s=sin(0,1,(a-rast(i+3)*.16)/.84),m=(s*s*(1.6-.6*s))*(b+D*.5);if(m>b+D*.52)return;
c.save();c.translate(x+Math.cos(o)*m,y+Math.sin(o)*m);c.rotate((rast(i)-.5)*.55*s);
/* dilimin hamur kalınlığı ve gölgesi */const yol2=d=>{c.beginPath();c.moveTo(Math.cos(o)*d,Math.sin(o)*d);c.arc(0,0,b*1.06,u+.004,v-.004);c.closePath()};
c.save();c.shadowColor='#000a';c.shadowBlur=16;c.shadowOffsetY=9;c.fillStyle='#c98645';yol2(2);c.restore();c.save();yol2(2);c.clip();c.drawImage(PZ,-g*MX,-h*MY,g,h);
/* kesik kenarda peynir ve hamur çizgisi */c.lineWidth=5;c.strokeStyle='#e9b568';c.beginPath();c.moveTo(Math.cos(u)*b,Math.sin(u)*b);c.lineTo(0,0);c.lineTo(Math.cos(v)*b,Math.sin(v)*b);c.globalAlpha=Math.min(1,s*6)*.85;c.stroke();c.restore();c.restore()})}
hazir=s=>{const a=s===0;$('#kapat').style.color=a?'#d3161c':'';$('#kapat').style.filter=a?'none':''};(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
