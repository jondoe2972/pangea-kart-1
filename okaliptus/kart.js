'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, soyulan kabuk", "David Clode, Unsplash"], ["Ağacın dibi ve kökleri", "LukaszBel, CC BY-SA 4.0, Wikimedia Commons"], ["Kabuktaki renkler", "Occy, Unsplash"], ["Aşağıdan bakınca gövde", "Chamaemelum, CC BY-SA 4.0, Wikimedia Commons"], ["Bahçedeki ağaçlar", "Jaida Stewart, Unsplash"], ["Çiçekleri ve bir arı", "Forest & Kim Starr, CC BY 3.0, Wikimedia Commons"], ["Gövdeden yakın çekim", "Robert Linsdell from St. Andrews, Canada, CC BY 2.0, Wikimedia Commons"], ["Gövdeye sarılan kadın", "Eddie Kopp, Unsplash"], ["Eski ve yeni kabuk, geçişteki şeritler", "Ng Jun Xian, Unsplash"]],OY=-1,NOT='Fotoğraflar ekrana göre kırpıldı, bazılarının altı uzatıldı. Ağacın dibi ve çiçekler fotoğraflarından kesildi. Renklerle oynanmadı, ama fotoğrafçılar kendi çekimlerini canlandırmış olabilir. Geçişteki şeritlerin dokusu gerçek kabuk fotoğrafından.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['kapak','<h1><span style="--i:0">Gökkuşağı</span><span style="--i:1">Okaliptüsü</span></h1><div class="alt"><b>Bu ağacın gövdesinde yeşil, turuncu, kırmızı ve mor aynı anda görülebiliyor.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','linear-gradient(#22104a00 38%,#22104aa8 60%,#22104a 84%)'],
['beyaz','<h2>Renkler gerçek, <br>boya değil</h2><p>Okaliptüs eski kabuğunu ince şeritler hâlinde döküyor. Altından parlak yeşil, yepyeni bir kabuk çıkıyor.</p><p>Yeşil zamanla mora, kırmızıya, turuncuya ve kahverengiye dönüyor.</p><p>Şeritler aynı gün soyulmuyor. Bu yüzden yeni ve eski renkler gövdede yan yana duruyor.</p><img class="kok" src="okaliptus/kok.avif" alt="Gökkuşağı okaliptüsünün renkli gövdesi ve kökleri">','x','none'],
['renk','<h2>Yeşil nereye gidiyor?</h2><p>Yeni kabuğun en üstü saydam ve incecik. Altındaki yeşil, yapraklara da rengini veren maddeden, yani klorofilden geliyor.</p><p>Zaman geçtikçe klorofil azalıyor, kabukta tanen birikiyor. Tanen, demli çayda da bulunan kızıl kahverengi bir madde.</p><p>Bunu bitki bilimci David Lee inceledi. Ağacın renklerini araştıran çok az çalışma var.</p>','a','linear-gradient(#22104a00 36%,#22104ad8 54%,#22104a)'],
['uzun','<h2>20 katlı bina boyunda</h2><p>Boyu 60 metreyi geçebiliyor, gövdesi iki metreden kalın olabiliyor.</p><p>Çok da hızlı büyüyor. Uygun yerde genç bir ağaç bir yılda bir metreden fazla uzuyor.</p><p>Bu boyu ayakta tutmak için dibinde kanat gibi açılan kökler oluşuyor. Bu kökler 4 metre yüksekliğe çıkabiliyor.</p>','a','linear-gradient(#22104a00 38%,#22104ad8 57%,#22104a)'],
['orman','<h2>Yağmur ormanında yaşıyor</h2><p>Yüzlerce okaliptüs türünün hemen hepsi Avustralya’dan. Bu tür ise Filipinler, Endonezya ve Papua Yeni Gine’de yetişiyor.</p><p>Sık ve çok yağmurlu ormanları seviyor, bu da okaliptüsler arasında ender görülüyor.</p><p>Ekvatorun kuzeyine kendiliğinden geçen tek okaliptüs olarak biliniyor.</p>','a','linear-gradient(#0f260f00 34%,#0f260fd8 53%,#0f260f)'],
['mor','<h2>Çiçeği rengârenk değil</h2><p>Gövdesi bu kadar renkliyken çiçekleri beyaz ve açık sarı. Püskül gibi duran bu ince teller çiçek tozunu taşıyor.</p><p>Tomurcuğun küçük bir kapağı var, çiçek açarken düşüyor.</p><p>Sonra 5 milimetreyi geçmeyen odunsu meyveler oluşuyor. Birinin içine onlarca minik tohum sığıyor.</p><img class="cic" src="okaliptus/cicek.avif" alt="Açık sarı okaliptüs çiçekleri ve üstünde bir arı">','x','none'],
['kagit','<h2>Renkli ağaçtan beyaz kâğıt</h2><p>Hızlı büyüdüğü için pek çok ülkede tarlalara dikiliyor. Odunu kâğıt hamuruna, oradan da beyaz kâğıda dönüşüyor.</p><p>Filipinler’de kâğıt için en çok dikilen ağaç bu.</p><p>Renkler yalnız dıştaki ince kabukta, kâğıda geçmiyor.</p>','a','linear-gradient(#22104a00 33%,#22104ad8 51%,#22104a)'],
['sarilan','<h2>Her yerde bu kadar parlak mı?</h2><p>Hayır. Renkler en canlı hâline sıcak ve bol yağışlı yerlerde ulaşıyor. Kuru havada gövde daha soluk kalıyor.</p><p>Hawaii’de, Florida’da ve Kaliforniya’da parklara dikiliyor. Dona dayanamıyor.</p><p>İnternetteki bazı fotoğrafların rengi bilgisayarda artırılmış. Gerçeği de renkli, ama neon gibi parlamıyor.</p>','a','linear-gradient(#10182600 32%,#101826d8 50%,#101826)'],
['son','<h2>Ormandakiler azalıyor</h2><p>Bahçelerde çok görülse de yabani olanlar parçalara ayrılmış ormanlarda kaldı. 2019’da nesli tehlikeye açık türler arasına alındı.</p><p>Doğadaki sayısının son 210 yılda yaklaşık üçte bir azaldığı tahmin ediliyor.</p><p>Bilimsel adındaki deglupta, Latincede soyulmuş demek. Bu adı 1850’de aldı.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#22104a00 28%,#22104ad8 46%,#22104a)']];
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
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);coz(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* geçiş: sayfa, ağacın kabuğu gibi dikey şeritler hâlinde alttan yukarı soyulur; kıvrılan şeritler gerçek kabuk dokusunda, kenarda taze yeşil */
const SE=new Image;SE.src='okaliptus/serit.avif';
const NS=6,SB=[0,.15,.335,.49,.68,.83,1],SG=[.12,.0,.2,.06,.26,.1],yu=x=>x*x*(3-2*x);
const kn=(j,y,W,H)=>j===0?-4:j===NS?W+4:SB[j]*W+W*(.022*Math.sin(y/H*9+j*2.1)+.012*Math.sin(y/H*23+j*5)+.005*Math.sin(y/H*71+j));
const yk=(i,e,H)=>{const x=sin(0,1,(e-SG[i])/(1-.26));return H*1.04-(x*.6+yu(x)*.4)*H*1.5};
/* i. şeridin soyulmuş bölgesi; komşu kenarlar aynı noktalardan geçer ki arada kıymık kalmasın */
function bol(i,y0,H,W,t=0){const p=[],D=46;const a=kn(i,y0,W,H)-t,b=kn(i+1,y0,W,H)+t,G=[];for(let q=0;q<=6;q++){const u=q/6;p.push([a+(b-a)*u,y0-t-Math.sin(u*Math.PI)*8])}
for(let y=Math.ceil((y0+2)/D)*D;y<H+D*2;y+=D)G.push(y);for(const y of G)p.push([kn(i+1,y,W,H)+t,y]);for(const y of G.reverse())p.push([kn(i,y,W,H)-t,y]);return p}
const yz=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',.12*Math.min(1,e*3));return}let d='';for(let i=0;i<NS;i++){const y=yk(i,e,H);if(y<H)d+=yz(bol(i,y,H,W))}z.style.clipPath=d?`path("${d}")`:'inset(100% 0 0 0)';z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){if(!SE.naturalWidth)return;const Y=[...Array(NS)].map((_,i)=>yk(i,e,H));
c.save();c.shadowColor='#1a0a3a99';c.shadowBlur=12;c.fillStyle='#8fd62a';Y.forEach((y,i)=>{if(y<H)c.fill(new Path2D(yz(bol(i,y,H,W,4))))});c.restore();
c.globalCompositeOperation='destination-out';c.fillStyle='#000';Y.forEach((y,i)=>{if(y<H)c.fill(new Path2D(yz(bol(i,y,H,W))))});c.globalCompositeOperation='source-over';
Y.forEach((y,i)=>{if(y>=H+10||y<-H*.5)return;const a=kn(i,y,W,H),b=kn(i+1,y,W,H),g=b-a,x=Math.min(1,(H-y)/(H*.55)),L=H*(.1+.27*x)*(1+.25*rast(i+3)),yon=i%2?1:-1,sal=yon*W*.09*x,m=14;
const sol=[],sag=[],sr=[];for(let q=0;q<=m;q++){const u=q/m,w=g*(1.04-.1*u)*(1-Math.pow(u,2.6)*.93)/2,cx=(a+b)/2+sal*u*u+Math.sin(u*5+i)*W*.012*u,yy=y-16+u*L;sr.push([cx,yy,w]);sol.push([cx-w-(q%2?3:0),yy]);sag.push([cx+w+(q%3?0:4),yy])}
const tepe=[];for(let q=1;q<8;q++){const u=q/8;tepe.push([sol[0][0]+(sag[0][0]-sol[0][0])*u,y-16-Math.sin(u*Math.PI)*g*.13-Math.sin(u*9+i)*2])}
const yo=new Path2D(yz(sol.reverse().concat(tepe,sag)));
c.save();c.shadowColor='#12062cb0';c.shadowBlur=20;c.shadowOffsetX=yon*7;c.shadowOffsetY=12;c.fillStyle='#8a4630';c.fill(yo);c.restore();
c.save();c.clip(yo);const s=SE.naturalWidth,h=SE.naturalHeight,dx=(i*.137*s)%(s*.62);c.drawImage(SE,dx,0,s*.36,h*.9,a-g*.35,y-34,g*1.7,L+40);
let l=c.createLinearGradient(0,y-30,0,y+L);l.addColorStop(0,'#1c0a10cc');l.addColorStop(.07,'#ffe9c988');l.addColorStop(.16,'#ffe9c922');l.addColorStop(.5,'#2a0e1400');l.addColorStop(1,'#2a0e1488');c.fillStyle=l;c.fillRect(a-g,y-36,g*3,L+46);
l=c.createLinearGradient(a+sal*.3,0,b+sal*.3,0);l.addColorStop(0,'#1c0a10aa');l.addColorStop(.25,'#fff0d033');l.addColorStop(.6,'#00000000');l.addColorStop(1,'#1c0a1099');c.fillStyle=l;c.fillRect(a-g,y-36,g*3,L+46);c.restore();
c.strokeStyle='#3a140f88';c.lineWidth=1;c.stroke(yo)})}
hazir=s=>{const a=s===1;$('#kapat').style.color=a?'#3a1b80':'';$('#kapat').style.filter=a?'none':''};(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
