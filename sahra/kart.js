'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Audrius Sutkus, Unsplash"], ["Kayalar", "Azzedine Rouichi, Unsplash"], ["Kum", "Alexey O, Unsplash"], ["Yeşil Sahra", "Curioso Photography, Unsplash"], ["Deve gölgeleri", "Hasmik Ghazaryan Olson, Unsplash"], ["Uçan kum", "Yang, Unsplash"], ["Kervan", "Mehdi El marouazi, Unsplash"], ["Gece", "David Billings, Unsplash"]],OY=2,NOT='Yeşil manzara bugünün Senegal’inden bir hava fotoğrafıdır, eski Sahra’yı düşündürmek için kullanıldı. Uçan kum canlandırmadır. Bazı fotoğrafların altı ve üstü uzatıldı.';
const S=[
['kapak','<h1>Sahra</h1><p>Dünyanın en büyük sıcak çölü. Çoğu kum değil.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#0a0f33f2 78%)'],
['tas','<div class="kl"><div style="--i:0;left:0%"><img src="sahra/tas.webp" alt="" style="left:-0%;width:300%"><b>taş</b></div><div style="--i:1;left:25%"><img src="sahra/tas.webp" alt="" style="left:-100%;width:300%"><b>taş</b></div><div style="--i:2;left:50%"><img src="sahra/tas.webp" alt="" style="left:-200%;width:300%"><b>taş</b></div><div style="--i:4;left:75%"><img src="sahra/kum.webp" alt="" style="left:0;width:100%"><b>kum</b></div></div><div class="alt"><h2>Dörtte biri kum</h2><p>Filmlerdeki uçsuz bucaksız kumul, Sahra’nın küçük parçası. Gerisi çıplak kaya, çakıl ve dağ.</p><p>En yüksek tepesi 3.400 metre. Ağrı Dağı’nın üçte ikisi.</p></div>','x','linear-gradient(#0a0f33,#0a0f33)'],
['','','a',''],
['deve','<h2>Kamburunda su yok</h2><p>Yağ var. Yiyecek bulamayınca oradan harcar, kambur söner.</p><p>Suyu bulunca acısını çıkarır: bir oturuşta 100 litre içebilir. Senin bir ayda içtiğin kadar.</p>','a','linear-gradient(#0a0f33b0,#0000 15%,#0000 26%,#0a0f33ea 58%,#0a0f33fa 80%)'],
['toz','<canvas id="uc"></canvas><div class="alt"><h2>Amazon’u besliyor</h2><p>Rüzgâr Sahra’nın tozunu okyanusun öbür yakasına taşır. Her yıl 27 milyon tondan fazlası Amazon’a iner.</p><p>O tozun içinde bir zamanlar göl olan yerin gübresi var. Çöl, dünyanın en büyük ormanını doyuruyor.</p></div>','x','none'],
['soru','<h2>Bir de bunlar</h2><dl><div><dt>Ne kadar büyük?</dt><dd>9 milyon kilometrekareden fazla. Türkiye’nin on katından büyük.</dd></div><div><dt>Kar yağar mı?</dt><dd>Nadiren. Cezayir’in Ain Sefra kasabasında kumullar 1979’da bembeyaz oldu, sonra da birkaç kez tuttu.</dd></div><div><dt>Kumullar ses çıkarır mı?</dt><dd>Bazıları çıkarır. Kum yamaçtan kayarken uçak gibi uğuldar, dakikalarca sürebilir.</dd></div></dl>','a','linear-gradient(#0000 26%,#0a0f33ea 58%,#0a0f33fa 80%)'],
['son','<h2>Yine yeşerecek</h2><p>Dünya’nın ekseni topaç gibi yalpalar. Yaklaşık 20 bin yılda bir muson yağmurları Sahra’ya döner. Sıradaki yeşil dönem 10 bin yıldan fazla uzakta.</p><div class="ikili"><button data-git="2">Kumu yeniden sil</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#0a0f33f7 66%)']];
/* geçiş: bir kumul sırtı yürüyerek ekranı örter, tepesinden kum uçar */
const sy=(x,e,W,H)=>{const b=H*1.16-e*H*1.42;return b+W*.20*Math.sin(x/W*2.6+e*1.6+.4)-(x/W-.5)*W*.35*(1-e)};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.45);return}z.style.zIndex=40;if(e>.985){z.style.clipPath='none';return}const o=[];for(let i=0;i<=22;i++)o.push(`${(W*i/22).toFixed(1)}px ${sy(W*i/22,e,W,H).toFixed(1)}px`);z.style.clipPath=`polygon(${o.join()},100% 101%,0 101%)`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){const s=Math.min(1,(1-e)*4),g=26*s;c.globalAlpha=s;c.beginPath();for(let i=0;i<=22;i++)c.lineTo(W*i/22,sy(W*i/22,e,W,H));for(let i=22;i>=0;i--)c.lineTo(W*i/22,sy(W*i/22,e,W,H)+g*(.4+rast(i)*.9));c.fillStyle='#c9572a';c.fill();for(let i=0;i<620;i++){const f=(rast(i)+e*(.7+rast(i+300)*1.6))%1,x0=W*rast(i+900)*1.25-W*.05,x=x0+f*W*.42,y=sy(Math.min(W,Math.max(0,x0)),e,W,H)-Math.pow(f,.7)*H*.13*rast(i+77)+f*f*H*.03,r=.7+1.5*rast(i+41);c.globalAlpha=s*(1-f)*.95;c.fillStyle=i%3?'#e2733a':'#ffc89a';c.fillRect(x,y,r*2.2,r)}c.globalAlpha=1}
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
/* ---- kumu sil, altından yeşil Sahra çıksın ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,bas:0,uc:0,T:[],M:null,n:0,p:null};let W=0,H=0,gd=1;
const YS=new Image,KM=new Image;YS.src=KLS+'/yesil.webp';KM.src=KLS+'/kum.webp';const Q=document.createElement('canvas'),qx=Q.getContext('2d'),GX=12,GY=22;let F=null,FC=null;
/* fırça: kenarı kum gibi dağınık */
function firca(){const s=180;F=document.createElement('canvas');F.width=F.height=s;const c=F.getContext('2d'),g=c.createRadialGradient(90,90,20,90,90,72);g.addColorStop(0,'#000');g.addColorStop(.72,'#000e');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,s,s);for(let i=0;i<900;i++){const a=rast(i)*6.283,r=52+rast(i+1000)*36;c.fillStyle=`rgba(0,0,0,${1-(r-52)/38})`;c.fillRect(90+r*Math.cos(a),90+r*Math.sin(a),1+rast(i+7)*2.4,1+rast(i+9)*2.4)}
FC=document.createElement('canvas');FC.width=FC.height=s;const f=FC.getContext('2d'),h=f.createRadialGradient(90,90,50,90,90,88);h.addColorStop(0,'rgba(70,28,10,.0)');h.addColorStop(.55,'rgba(70,28,10,.20)');h.addColorStop(1,'rgba(70,28,10,0)');f.fillStyle=h;f.fillRect(0,0,s,s)}
const ort=(c,m,w,h)=>{if(!m.naturalWidth)return;const k=Math.max(w/m.naturalWidth,h/m.naturalHeight),a=m.naturalWidth*k,b=m.naturalHeight*k;c.drawImage(m,(w-a)/2,(h-b)/2,a,b)};
function ort_(){Q.width=O.width;Q.height=O.height;qx.globalCompositeOperation='source-over';ort(qx,KM,Q.width,Q.height);U.M=new Uint8Array(GX*GY);U.n=0;U.uc=0;U.T=[]}
function mod(m){U.mod=m;K.dataset.mod=m;yol.style.overflowY=m==='oyna'?'hidden':'';yol.style.touchAction=m==='oyna'?'none':''}
let AC=null,GN=null;function hisir(){try{if(!AC){AC=new AudioContext;const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=3400;f.Q.value=.6;GN=AC.createGain();GN.gain.value=0;s.connect(f).connect(GN).connect(AC.destination);s.start()}AC.resume()}catch(_){}}
const sesl=v=>{if(GN)GN.gain.setTargetAtTime(v,AC.currentTime,.05)};
function sur(x,y){const r=W*.30,s=r/180*gd*2;for(const[g,f]of[['source-atop',FC],['destination-out',F]]){qx.globalCompositeOperation=g;qx.save();qx.translate(x*gd,y*gd);qx.rotate(Math.random()*6.3);qx.drawImage(f,-90*s*(f===FC?1.12:1),-90*s*(f===FC?1.12:1),180*s*(f===FC?1.12:1),180*s*(f===FC?1.12:1));qx.restore()}
const c=W/GX,h=H/GY;for(let i=0;i<GX;i++)for(let j=0;j<GY;j++)if(!U.M[j*GX+i]&&Math.hypot((i+.5)*c-x,(j+.5)*h-y)<r*.72){U.M[j*GX+i]=1;U.n++}
for(let i=0;i<7&&U.T.length<420;i++){const a=Math.random()*6.283;U.T.push({x:x+Math.cos(a)*r*.7,y:y+Math.sin(a)*r*.7,vx:60+Math.random()*190,vy:-90+Math.random()*120,o:1,b:.8+Math.random()*1.9,k:Math.random()})}}
function cizgi(a,b){const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(W*.05)));for(let i=1;i<=n;i++)sur(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)}
const nok=e=>{const r=yol.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function savur(){if(U.uc)return;U.uc=.001;$('#ssl').hidden=true;U.p=null;sesl(.10);for(let i=0;i<300;i++)U.T.push({x:Math.random()*W,y:Math.random()*H,vx:200+Math.random()*420,vy:-60+Math.random()*90,o:1.2,b:1+Math.random()*2,k:Math.random()})}
KB.gec=()=>{if(U.mod!=='oyna'||U.uc)return false;savur();return true};
yol.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||U.uc)return;U.p=nok(e);sur(...U.p);sesl(.05);try{yol.setPointerCapture(e.pointerId)}catch(_){}});
yol.addEventListener('pointermove',e=>{if(!U.p)return;const n=nok(e);cizgi(U.p,n);U.p=n;if(U.n>GX*GY*.62)savur()});
for(const q of['pointerup','pointercancel'])yol.addEventListener(q,()=>{U.p=null;if(!U.uc)sesl(0)});
K.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='silk'||b.matches('.baska')){hisir();ort_();$('#ssl').hidden=false;U.bas=U.t;mod('oyna')}});
function tane(c,d,T){for(const q of T){q.x+=q.vx*d;q.y+=q.vy*d;q.vy+=60*d;q.o-=d*.85;if(q.o<=0)continue;c.globalAlpha=Math.min(1,q.o);c.fillStyle=q.k<.6?'#d68a5c':'#ffdcbd';c.fillRect(q.x,q.y,q.b*2,q.b)}c.globalAlpha=1;return T.filter(q=>q.o>0)}
function oyunCiz(d){const c=ox;c.setTransform(1,0,0,1,0,0);ort(c,YS,O.width,O.height);const a=1-Math.min(1,U.uc/1.3);if(a>0&&U.mod!=='bitti'){c.globalAlpha=a;c.drawImage(Q,U.uc*O.width*.10,0);c.globalAlpha=1}c.setTransform(gd,0,0,gd,0,0);U.T=tane(c,d,U.T)}
/* ---- uçan toz ---- */
const UC=$('#uc'),ux=UC.getContext('2d');let TZ=[];
function tozCiz(t,d){const c=ux;c.setTransform(gd,0,0,gd,0,0);c.clearRect(0,0,W,H);for(let i=0;i<260;i++){const v=.10+.34*rast(i+20),f=((rast(i)+t*v)%1+1)%1,x=W*(1.08-f*1.2),y=H*(.02+.62*rast(i+60))+Math.sin(t*1.3+i)*9-f*H*.05,b=.6+2.1*Math.pow(rast(i+90),3);c.globalAlpha=Math.sin(f*Math.PI)*(.25+.65*rast(i+33));c.fillStyle=i%4?'#ffcf9f':'#fff';c.fillRect(x,y,b*(2+v*9),b)}c.globalAlpha=1}
function olc(){const e=U.mod;gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;for(const q of[O,UC]){q.width=W*gd;q.height=H*gd}if(e!=='bitti')ort_()}
KM.onload=()=>{if(!U.n)ort_()};firca();hazir=i=>{if(i!==OY&&U.mod==='oyna'){sesl(0);mod('bekle');ort_()}};
mod('bekle');olc();addEventListener('resize',olc);let once=0;
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden){if(Math.abs(KB.p-4)<1)tozCiz(z/1000,d);if(Math.abs(KB.p-OY)<1){U.t+=d;if(U.mod==='oyna'){if(U.uc){U.uc+=d;if(U.uc>1.7){sesl(0);mod('bitti')}}else if(U.t-U.bas>28)savur()}if(Math.abs(KB.p-OY)<.002||!(U.kare=(U.kare||0)+1&3))oyunCiz(d)}}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
