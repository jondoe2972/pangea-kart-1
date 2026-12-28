'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, Moynak’taki gemiler", "Arian Zwegers, CC BY 2.0, Wikimedia Commons"], ["Pamuk hasadı, Özbekistan", "w0zny, CC BY-SA 3.0, Wikimedia Commons"], ["Çizim sayfası, 1964 ve 2026 uydu görüntüleri", "National Aeronautics and Space Administration (NASA), collage by Dylan240., Kamu malı, Wikimedia Commons"], ["Kumda kalan pervane", "Land Rover MENA, CC BY 2.0, Wikimedia Commons"], ["Uzaydan göl, 1997", "NASA, Kamu malı, Wikimedia Commons"], ["Aral kentinde bir çalı", "Zhanat Kulenov, CC BY-SA 3.0 igo, Wikimedia Commons"], ["Kuruyan taban ve falezler", "Danrafaliya, CC BY-SA 4.0, Wikimedia Commons"], ["Aralsk’ta balıkçı, 2011", "dpp_emye, CC BY-SA 2.0, Wikimedia Commons"]],OY=2,NOT='Fotoğraflar ekrana göre kırpıldı, bazılarının üst ve alt kenarı uzatıldı. Çizim sayfasındaki 1964 görüntüsü siyah beyazdı, su maviye boyandı ve bugünkü görüntünün üstüne oturtuldu. Bulutun altında kalan kıyı elle tamamlandı.';
const S=[
['kapak','<h1><span>Aral</span><span>Gölü</span></h1><div class="alt"><b>Dünyanın dördüncü büyük gölü, elli yılda gemilerin kumda yattığı bir çöle döndü.</b><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x','none'],
['pamuk','<h2>Göl nereye gitti?</h2><p>Gölün suyu pamuk tarlalarına gitti. 1960’larda Sovyetler gölü besleyen iki nehri, çölü sulamak için kanallara çevirdi. Kanallar toprağa su kaçırıyordu, bir kısmında suyun yarısı yolda kayboldu.</p><p>Bunu yapanlar sonucu biliyordu. 1968’de bir Sovyet uzmanı “Aral’ın buharlaşacağı herkes için açık” dedi.</p><p>Nehirler kesilince güneş geri kalanı içti.</p>','a','none'],
['','','a',''],
['pervane','<h2>Bu gemilerin çölde işi ne?</h2><p>Gemiler yerinden kıpırdamadı, altlarından su çekildi. Moynak, Özbekistan’ın balıkçı limanıydı. Balıkçılar kaçan suya yetişmek için kanal kazdı ama yetişemedi.</p><p>2023’te en yakın kıyı Moynak’tan 150 kilometre uzaktaydı.</p><p>Balıklar da gitti. Göl küçüldükçe su tuzlandı ve yerli balıkların neredeyse hepsi öldü. Balıkçılık bir zamanlar 40 bin kişiye iş veriyordu.</p>','a','none'],
['ada','<h2>Gölün ortasında ne saklıyorlardı?</h2><p>Sovyetler göldeki bir adada gizlice mikrop silahı denedi. Şarbon, veba ve çiçek mikrobunu oraya götürdüler. Adanın adı Yeniden Doğuş’tu.</p><p>Fotoğraf 1997’den. Suyun içindeki beyaz kara parçası o ada. Göl çekildikçe büyüdü ve 2001’de karaya bağlandı.</p><p>Bir yıl sonra Amerikalılar ile Özbekler oraya gömülmüş şarbonu temizledi.</p>','a','none'],
['tuz','<h2>Rüzgâr neden tuz taşıyor?</h2><p>Kuruyan taban artık bir çöl ve adı Aralkum. Üstünde tuz ile tarlalardan akan gübre ve böcek ilacı birikti. Rüzgâr çıkınca bunların hepsi köylere ve ekinlere uçuyor.</p><p>Toza karşı tabana saksaul denen bir çalı dikiyorlar. Çalının kökleri kumu yerinde tutuyor.</p>','a','none'],
['turbe','<h2>Göl daha önce de kurudu mu?</h2><p>Evet, kurudu. 2001’de çıplak kalan tabanda tuğladan bir türbe bulundu. Türbe 14. yüzyıldan kalma, yanında da köy kalıntıları var.</p><p>Demek ki o yıllarda burada insanlar yaşıyordu. Sonra göl yeniden doldu ve su hepsini örttü.</p><p>O zaman göl geri gelmişti. Şimdi herkes aynı soruyu soruyor.</p>','a','none'],
['umut','<h2>Göl geri gelir mi?</h2><p>Kuzeydeki küçük parça geri geliyor. Kazakistan 2005’te araya bir set çekti. Su yükseldi, tuz azaldı, balıkçılar ağlarını yeniden attı.</p><p>Güneydeki büyük parça için umut az, çünkü nehir suyu oraya neredeyse hiç ulaşmıyor.</p><div class="ikili"><button data-git="2">Gölü çiz</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','none']];
/* geçiş: su kabarıp ekranı doldurur, sonra göl gibi küçülür; ardında tuz halkaları kalır */
let GZ=null;function izgara(W,H){const w=220,h=Math.round(180*H/W);if(GZ&&GZ.h===h)return GZ;const q=document.createElement('canvas');q.width=w;q.height=h;const c=q.getContext('2d'),d=c.createImageData(w,h),A=new Float32Array(w*h),B=new Float32Array(w*h),
r=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},n=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,p=u*u*(3-2*u),k=v*v*(3-2*v);return(r(a,b)*(1-p)+r(a+1,b)*p)*(1-k)+(r(a,b+1)*(1-p)+r(a+1,b+1)*p)*k},f=(x,y)=>n(x,y)*.55+n(x*2.1,y*2.1)*.28+n(x*4.4,y*4.4)*.17;
for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=i/w,y=j/h*H/W,u=f(x*3.2+7,y*3.2+3)-.5;A[j*w+i]=(1-j/h)*.86+.07+u*.3;const dx=(x-.44)/.62,dy=(j/h-.42)/.66,a=Math.hypot(dx*1.05+dy*.25,dy);B[j*w+i]=Math.min(1.2,a*.86+u*.5+.06)}return GZ={q,c,d,A,B,w,h}}
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',0);return}z.style.clipPath=e<.47?'inset(100% 0 0 0)':'none';z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){const g=izgara(W,H),D=g.d.data,gir=e<.47,F=gir?g.A:g.B,t=gir?-.12+1.3*yum(e/.44):1.32-1.5*yum((e-.5)/.5),kr=gir?0:Math.min(1,(1-e)*3.2);
for(let i=0,o=0;i<F.length;i++,o+=4){const v=t-F[i];if(v>0){const s=v<.10?v/.10:1,b=v<.022?1-v/.022:0,p=.34*Math.max(0,1-Math.abs(v-.052)/.011),a0=gir?.3:.62*kr,m=Math.max(b,p);const q=.8+.42*(gir?g.B[i]:g.A[i]);D[o]=(142*(1-s)+17*q*s)*(1-m)+255*m;D[o+1]=(209*(1-s)+84*q*s)*(1-m)+255*m;D[o+2]=(198*(1-s)+94*q*s)*(1-m)+252*m;D[o+3]=v<.012?(a0+(1-a0)*v/.012)*255:255}
else{const u=-v;let a=0;if(!gir&&u<.62){const h=Math.abs((u*13+F[i]*.0)%1-.5)*2;a=(h>.80?(h-.80)*5:0)*(1-u/.62)*.95+Math.max(0,1-u/.16)*.62}else if(gir&&u<.05)a=(1-u/.05)*.3;D[o]=250;D[o+1]=252;D[o+2]=249;D[o+3]=gir?a*255:a*kr*255}}
g.c.putImageData(g.d,0,0);c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(g.q,0,0,W,H);c.restore()}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}${UZANTI_(l.f)}`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- 1964 kıyısını çiz: bugünkü uydu görüntüsünün üstüne, sonra gerçek göl büyüyerek gelir ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',evre:'',C:[],t:0,z:0,id:null,yuz:0};let W=0,H=0,gd=1,Q={x:0,y:0,s:1};
const res=f=>{const i=new Image;i.src=KLS+'/'+f+UZANTI_(f);return i},BU=res('bugun'),ES=res('eski'),SI=res('sira'),YO=150;let SR=null;
function mod(m){U.mod=K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':''}
const yaz=s=>{$('#tyz').textContent=s};
/* büyüme haritası: her nokta, göl bugünkü sudan dışa büyürken kaçıncı sırada ıslanır */
function hazirla(){const w=SI.naturalWidth,h=SI.naturalHeight,q=document.createElement('canvas');q.width=w;q.height=h;const c=q.getContext('2d',{willReadFrequently:true});c.drawImage(SI,0,0);const d=c.getImageData(0,0,w,h),F=new Float32Array(w*h);let n=0;for(let i=0;i<F.length;i++){F[i]=d.data[i*4]/255;if(F[i]<.985)n++}
const k=document.createElement('canvas');k.width=ES.naturalWidth;k.height=ES.naturalHeight;return SR={w,h,F,n,q,c,d,k,kc:k.getContext('2d'),son:-1}}
function basla(){Object.assign(U,{evre:'ciz',C:[],t:0,id:null,yuz:0,sis:0});if(SR)SR.son=-1;yaz('Parmağını kaldırmadan çevresini dolaş');KB.git(OY);mod('oyna')}
function olc2(){if(!SR)hazirla();if(U.C.length<6)return 0;const q=document.createElement('canvas');q.width=SR.w;q.height=SR.h;const c=q.getContext('2d'),k=SR.w/(1080*Q.s);c.beginPath();for(const[x,y]of U.C)c.lineTo((x-Q.x)*k,(y-Q.y-YO*Q.s)*k);c.closePath();c.fill();const a=c.getImageData(0,0,SR.w,SR.h).data;let i=0,s=0;for(let j=0;j<SR.F.length;j++)if(a[j*4+3]>127){s++;if(SR.F[j]<.985)i++}U.dis=(s-i)/SR.n;return i/SR.n}
function bitir(){if(U.mod==='bitti')return;const cz=U.C.length>5,y=Math.round(U.yuz*100);U.evre='son';mod('bitti');$('.sonuc h2',K).textContent=!cz?'Göl 1964’te bu kadardı':U.dis>.45?'Gölü fazla büyük çizdin':y>=93?'Neredeyse tamamını bildin':`Gölün yüzde ${y}’${ek(y)} çizdin`;
$('.sonuc p',K).textContent='Mavi göl, 22 Ağustos 1964’te bir Amerikan casus uydusunun çektiği gerçek fotoğraftır. Altındaki çöl 25 Ağustos 2026’da çekildi. Geriye gölün yaklaşık onda biri kaldı.'}
/* yüzde 34'ünü, yüzde 60'ını ... */
const ek=n=>{const b=n%10,o=Math.floor(n/10)%10;return b?['','ini','sini','ünü','ünü','ini','sını','sini','ini','unu'][b]:n===0?'ını':n===100?'ünü':['','unu','sini','unu','ını','sini','ını','ini','ini','ını'][o]};
KB.gec=()=>{if(U.mod==='oyna'){U.C=[];bitir();return true}};
K.addEventListener('click',e=>{if(e.target.closest('.basla')){e.stopPropagation();basla()}});
const yer=e=>{const r=O.getBoundingClientRect();return[e.clientX-r.x,e.clientY-r.y]};
document.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||U.evre!=='ciz'||U.id!==null||e.target.closest('button'))return;U.id=e.pointerId;U.C=[yer(e)]});
addEventListener('pointermove',e=>{if(U.id!==e.pointerId)return;const p=yer(e),s=U.C[U.C.length-1];if(Math.hypot(p[0]-s[0],p[1]-s[1])>3)U.C.push(p)});
const birak=e=>{if(U.id!==e.pointerId)return;U.id=null;let u=0;for(let i=1;i<U.C.length;i++)u+=Math.hypot(U.C[i][0]-U.C[i-1][0],U.C[i][1]-U.C[i-1][1]);if(u<W*.35){U.C=[];yaz('Biraz daha büyük bir çevre çiz');return}U.yuz=olc2();U.evre='dol';U.t=0;yaz('1964’teki su geri geliyor');if(navigator.vibrate)navigator.vibrate(20)};
addEventListener('pointerup',birak);addEventListener('pointercancel',e=>{if(U.id===e.pointerId){U.id=null;U.C=[]}});
/* su p oranında geri gelmiş halde 1964 görüntüsü */
function gol(c,p){if(!SR)hazirla();const S=SR;if(Math.abs(p-S.son)>.0005){const D=S.d.data,t=p*1.06;for(let i=0;i<S.F.length;i++){const v=t-S.F[i];D[i*4]=D[i*4+1]=D[i*4+2]=255;D[i*4+3]=v<=0?0:v<.03?v/.03*255:255}S.c.putImageData(S.d,0,0);const k=S.kc,w=S.k.width,h=S.k.height;k.globalCompositeOperation='copy';k.drawImage(ES,0,0);if(p<1){k.globalCompositeOperation='destination-in';k.drawImage(S.q,0,0,w,h)}S.son=p}
c.drawImage(S.k,Q.x,Q.y+YO*Q.s,S.k.width*Q.s,S.k.height*Q.s)}
function cizgi(c,a){const C=U.C;if(C.length<2)return;c.save();c.lineJoin=c.lineCap='round';c.beginPath();c.moveTo(...C[0]);for(let i=1;i<C.length-1;i++)c.quadraticCurveTo(C[i][0],C[i][1],(C[i][0]+C[i+1][0])/2,(C[i][1]+C[i+1][1])/2);if(a)c.closePath();c.strokeStyle='#08282c';c.lineWidth=7;c.stroke();c.strokeStyle='#fff';c.lineWidth=3.6;c.stroke();if(a){c.fillStyle='#ffffff1c';c.fill()}c.restore()}
function oyunCiz(d){const c=ox;c.setTransform(gd,0,0,gd,0,0);if(!BU.naturalWidth||!ES.naturalWidth||!SI.naturalWidth)return;U.z+=d;U.t+=d;c.drawImage(BU,Q.x,Q.y,1080*Q.s,2340*Q.s);
if(U.mod==='bitti'){gol(c,1);if(U.C.length>5)cizgi(c,1);return}
if(U.mod==='oyna'){if(U.evre==='dol'){const p=sin(0,1,(U.t-.35)/2.6);if(p>0)gol(c,p*p*(3-2*p));cizgi(c,1);if(U.t>3.5)bitir()}else cizgi(c,0)}}
hazir=i=>{if(U.mod==='oyna'&&i!==OY)mod('bekle')};
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;const s=Math.min(W/1080,H*.62/1240);Q={s:Math.max(s,W/1080),x:0,y:0};Q.x=(W-1080*Q.s)/2;Q.y=Math.min(0,H-2340*Q.s)*.5;U.C=[]}
mod('bekle');olc();addEventListener('resize',()=>{if(yol.clientWidth!==W)olc()});let once=0;
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1)oyunCiz(d);requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
