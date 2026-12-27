'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Paweł Wielądek"], ["Güneş rüzgârı", "Vincent Guth"], ["Renkler", "Jonny Gios"], ["Oyunun dağı ve fırtına", "Jussi Hellsten"], ["Halka", "Federico Bottos"], ["Işık tacı", "Kush Dwivedi"], ["Merak edilenler", "Johny Goerend"], ["Son sayfa", "Johny Goerend"]],OY=3,NOT='Fotoğrafların hepsi gerçek ve Unsplash’ten. Oyundaki ışık ve yıldızlar bilgisayarda çizildi.';
const G='linear-gradient(#0000 50%,#050d18ee 80%)',S=[
['kapak','<h1 aria-label="Kuzey Işıkları"><span>Kuzey</span><span>Işıkları</span></h1><p>Güneş’ten kopan parçacıklar havaya çarpar ve gece gökyüzü tutuşur.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 44%,#050d18f2 76%)'],
['ruzgar','<h2>Güneş’ten gelen yağmur</h2><p>Güneş sürekli elektrikli parçacık saçar. Dünya’nın manyetik alanı onları tutar ve kutuplara doğru yönlendirir.</p>','a',G],
['renk','<h2>Rengi hava verir</h2><p>Yeşil de kırmızı da oksijenden gelir. Kırmızı çok daha yüksekte, 200 kilometrenin üstünde yanar. Mavi ve mor ise azottan.</p>','a',G],
['','','a',''],
['halka','<h2>Kutbun çevresinde bir halka</h2><p>Işıklar tam kutupta değil, onu saran bir halkada parlar. Norveç’in kuzeyi ve İzlanda bu halkanın altında kalır.</p>','a',G],
['tac','<h2>Tam altında durursan</h2><p>Işınlar aslında yan yana iner. Altlarında durunca hepsi tepende tek noktadan fışkırıyor gibi görünür.</p>','a',G],
['firtina','<h2>Fırtına büyürse halka da büyür</h2><p>Güçlü bir Güneş patlamasından sonra ışıklar her zamankinden çok daha güneyde de görülebilir.</p>','a',G],
['koy','<h2>Merak edilenler</h2><dl><div><dt>Ne zaman görülür?</dt><dd>Gökyüzü karanlık ve açık olmalı. Kuzeyde yazın gece kararmadığı için sonbahar ve kış uygundur.</dd></div><div><dt>Gözle de bu kadar renkli mi?</dt><dd>Çoğu zaman daha soluk. Fotoğraf makinesi ışığı uzun süre topladığı için renkler canlı çıkar.</dd></div><div><dt>Güneyde de var mı?</dt><dd>Var. Antarktika’nın çevresinde aynı ışıklar yanar, adı güney ışıklarıdır.</dd></div></dl>','u','linear-gradient(#050d18f5,#050d18e6 60%,#050d1830)'],
['son','<h2>Bir gece kuzeye git</h2><p>Şehir ışığından uzaklaş, gözlerin karanlığa alışsın, sonra yukarı bak.</p><div class="ikili"><button data-git="3">Yine boya</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 46%,#050d18f2 74%)']];
/* geçiş: ufuktan yükselen ışık perdesi; altındaki yeni sayfayı açar */
const isinYap=(d)=>{const c=document.createElement('canvas');c.width=16;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,256,0,0);d.forEach(([o,r])=>g.addColorStop(o,r));x.fillStyle=g;x.fillRect(0,0,16,256);x.globalCompositeOperation='destination-in';const y=x.createLinearGradient(0,0,16,0);y.addColorStop(0,'#0000');y.addColorStop(.5,'#000');y.addColorStop(1,'#0000');x.fillStyle=y;x.fillRect(0,0,16,256);return c};
const ISIN=[isinYap([[0,'#5bffb000'],[.045,'#d8ffe8'],[.12,'#4dffa6'],[.42,'#1fcf8f88'],[1,'#0c6b7a00']]),isinYap([[0,'#ff6fc800'],[.03,'#ffa6dc'],[.08,'#bfffd9'],[.2,'#3df79a'],[.45,'#2fae9a77'],[.68,'#a0409088'],[1,'#c0204800']]),isinYap([[0,'#5bffb000'],[.05,'#aef7ff'],[.2,'#36d6c4'],[.55,'#5a63e077'],[1,'#7a2fc000']])];
const kenar=(x,e,n,W,H)=>H*(1.07-e*1.14)+Math.sin(x/W*5+n*1.7+e*5)*H*.04+Math.sin(x/W*13-e*7+n)*H*.014;
function kes(z,yeni,e,n,W,H){if(yeni){const q=[];for(let k=0;k<=40;k++){const x=W*k/40;q.push(x.toFixed(1)+'px '+kenar(x,e,n,W,H).toFixed(1)+'px')}z.style.clipPath=`polygon(${q.join()},100% 101%,0 101%)`}z.style.setProperty('--k',yeni?0:e*.6)}
function ust(c,e,n,W,H){const s=Math.sin(Math.PI*e);c.globalCompositeOperation='lighter';for(let i=0,x=-6;x<W+6;x+=4,i++){const y=kenar(x,e,n,W,H),a=.5+.5*Math.sin(i*.21+e*9+n)*Math.sin(i*.57-e*5),h=H*(.16+.34*a);c.globalAlpha=(.3+.6*a)*Math.min(1,s*2.4);c.drawImage(ISIN[(i>>4)%3],x-9,y-h+H*.03,18,h)}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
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
/* ---- göğü boya: çizdiğin yol boyunca ışınlar yükselir, göle yansır ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,DAG=new Image;DAG.src='aurora/dag.webp';
const U=KB.u={mod:'bekle',n:[],t:0,top:0,metre:0};let W=0,H=0,gd=1,q,qx,yil,su=0;
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;su=Math.round(H*.68);q=document.createElement('canvas');q.width=Math.ceil(W*.6);q.height=Math.ceil(su*.6);qx=q.getContext('2d');
  yil=document.createElement('canvas');yil.width=W*gd;yil.height=su*gd;const c=yil.getContext('2d');c.scale(gd,gd);const g=c.createLinearGradient(0,0,0,su);g.addColorStop(0,'#030818');g.addColorStop(.6,'#081a30');g.addColorStop(1,'#12304a');c.fillStyle=g;c.fillRect(0,0,W,su);for(let i=0;i<420;i++){const r=Math.pow(rast(i+9),6)*1.3+.35;c.fillStyle=`rgba(${200+rast(i)*55|0},${215+rast(i+3)*40|0},255,${.25+rast(i+50)*.7})`;c.beginPath();c.arc(rast(i+100)*W,rast(i+200)*su,r,0,7);c.fill()}
  if(U.mod==='bekle')ornek()}
const nokta=(x,y,h,tur)=>{U.n.push({x,y,h,tur,t:U.t,f:U.n.length,o:1});if(U.n.length>760)U.n.shift()};
function ornek(){U.n=[];U.metre=0;for(let i=0;i<=150;i++){const u=i/150;nokta(W*(.06+.88*u+.07*Math.sin(u*11)),su*(.60-.26*u+.10*Math.sin(u*7.5)),su*(.30+.16*Math.sin(u*9)),u>.62?1:u<.2?2:0)}for(const a of U.n)a.t=-9}
function gokCiz(){const c=qx,k=q.width/W,t=U.t;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,q.width,q.height);c.scale(k,k);c.globalCompositeOperation='lighter';let top=0;
  for(const a of U.n){const dg=sin(0,1,(t-a.t)*1.6),i=a.f;if(a.sil){a.o-=.02;if(a.o<=0)continue}const n1=.5+.5*Math.sin(i*.17+t*.9)*Math.cos(i*.071-t*.55),n2=.5+.5*Math.sin(i*.83-t*1.7+Math.sin(i*.2)*2),al=(.08+.27*n1*n2+.08*n1)*dg*a.o,h=a.h*(.6+.6*n1)*(.35+.65*dg),x=a.x+Math.sin(i*.045+t*.5)*9+Math.sin(i*.11-t*.8)*3,y=a.y+Math.sin(i*.06+t*.4)*6;c.globalAlpha=al;c.drawImage(ISIN[a.tur],x-10,y-h,20,h);top+=al}
  U.n=U.n.filter(a=>a.o>0);U.top+=(Math.min(1,top/45)-U.top)*.08}
let us,uc;function oyunCiz(){if(!DAG.naturalWidth)return;if(!us||us.width!==Math.ceil(W*1.5)){us=document.createElement('canvas');us.width=Math.ceil(W*1.5);us.height=Math.ceil(su*1.5);uc=us.getContext('2d')}gokCiz();const kd=gd;gd=1.5;let c=uc;c.setTransform(gd,0,0,gd,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(yil,0,0,W,su);
  c.globalCompositeOperation='lighter';c.drawImage(q,0,0,W,su);const pr=c.createLinearGradient(0,su*.3,0,su);pr.addColorStop(0,'#1fd08a00');pr.addColorStop(1,'#1fd08a');c.globalAlpha=.32*U.top;c.fillStyle=pr;c.fillRect(0,0,W,su);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const dw=W*1.16,dh=dw*DAG.naturalHeight/DAG.naturalWidth,dx=-W*.12,dy=su-dh*.72;c.drawImage(dagRenk(),dx,dy,dw,dh);
  gd=kd;c=ox;c.setTransform(gd,0,0,gd,0,0);c.globalAlpha=1;c.drawImage(us,0,0,W,su);c.fillStyle='#030a14';c.fillRect(0,su,W,H-su);const yk=H-su,sr=3;for(let y=0;y<yk;y+=sr){const u=y/yk,ka=Math.sin(y*.5+U.t*2.1)*(.6+u*5)+Math.sin(y*.17-U.t*1.3)*(.4+u*4),sy=su-1-(y*1.35);if(sy<sr)break;c.globalAlpha=.78-.45*u;c.drawImage(us,0,sy*1.5,W*1.5,sr*1.35*1.5,ka-6,su+y,W+12,sr+.6)}c.globalAlpha=1}
let dc;function dagRenk(){if(!dc){dc=document.createElement('canvas');dc.width=900;dc.height=Math.round(900*DAG.naturalHeight/DAG.naturalWidth)}const x=dc.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(DAG,0,0,dc.width,dc.height);x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(4,12,24,${.80-.42*U.top})`;x.fillRect(0,0,dc.width,dc.height);x.globalCompositeOperation='overlay';x.fillStyle=`rgba(60,255,160,${.5*U.top})`;x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(30,190,120,${.16*U.top})`;x.fillRect(0,0,dc.width,dc.height);return dc}
function mod(m){U.mod=m;K.dataset.mod=m;$('#el').hidden=m!=='oyna';yol.style.overflowY=m==='oyna'?'hidden':''}
K.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('.basla')){for(const a of U.n)a.sil=1;U.metre=0;U.kir=0;mod('oyna');$('.ust span',K).hidden=false}else if(b.matches('.sil')){for(const a of U.n)a.sil=1;U.metre=0;U.kir=0}
  else if(b.matches('.tamam')){const k=U.kir/(U.metre||1);$('.sonuc p',K).textContent=U.metre<W*.4?'Gök hâlâ karanlık. Parmağını biraz daha gezdir, ışık göle de vuracak.':k>.45?'Perdelerin tepesi kızardı. Gerçekte bu kırmızı, 200 kilometreden yukarıdaki oksijenden gelir.':'Yeşil bir gece oldu. Gerçekte de en sık görülen renk budur. Hızlı çekersen kırmızıya ulaşırsın.';mod('bitti')}});
const el=$('#el');let sn=null;el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture?.(e.pointerId);sn={x:e.clientX-O.getBoundingClientRect().left,y:e.clientY,t:e.timeStamp,h:.24};$('.ust span',K).hidden=true};
el.onpointermove=e=>{if(!sn)return;const x=e.clientX-O.getBoundingClientRect().left,y=Math.min(e.clientY,su*.93),dx=x-sn.x,dy=y-sn.y,m=Math.hypot(dx,dy);if(m<4)return;const hz=m/Math.max(4,e.timeStamp-sn.t),hh=sin(.2,.62,.2+hz*.42);const n=Math.min(40,Math.ceil(m/3.6));for(let i=1;i<=n;i++){sn.h+=(hh-sn.h)*.06;nokta(sn.x+dx*i/n,sn.y+dy*i/n,su*sn.h,sn.h>.36?1:sn.h<.25?0:(U.n.length>>5)%3===1?2:0)}U.metre+=m;if(sn.h>.36)U.kir=(U.kir||0)+m;sn.x=x;sn.y=y;sn.t=e.timeStamp};
el.onpointerup=el.onpointercancel=()=>{sn=null};
hazir=i=>{if(i!==OY&&U.mod!=='bekle'){ornek();mod('bekle')}};
olc();mod('bekle');addEventListener('resize',olc);
let once=0;(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1&&!document.hidden){U.t+=d;oyunCiz()}requestAnimationFrame(don)})(0);
KB.gecYok=1;/* bu oyunda zaten “Bitti” düğmesi var */
yol.focus({preventScroll:true});
