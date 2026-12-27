'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak ve dişler", "Glen Carrie, Unsplash"], ["Çene", "Peter Brooker, Unsplash"], ["Suda", "Danny Rienecker, Unsplash"], ["Göz", "James Lo, Unsplash"], ["Yavru", "David Clode, Unsplash"], ["Merak edilenler", "Joshua J. Cotten, Unsplash"], ["Son sayfa", "Bernd 📷 Dittrich, Unsplash"]],OY=1,NOT='Kapaktaki hayvan ile öbür sayfalardakiler farklı timsahlardır. Isırık sayısı ölçülen kuvvetin ağırlık karşılığıdır. Bazı fotoğrafların altı ve üstü uzatıldı.';
const S=[
['kapak','<h1>Timsah</h1><p>Bu ağza dokunmaya cesaretin var mı?</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#0a1710f2 78%)'],
['','','a',''],
['cene','<b class="ton">2 TON</b><div class="alt"><h2>Isırığı dev, açması zor</h2><p>Isırırken çenesi 2 tonluk bir ağırlık gibi basar. Hayvanlarda ölçülen en güçlü ısırıklardan biri.</p><p>Ağzını açan kasları ise çok güçsüz. Kalın bir bant onu kapalı tutmaya yeter.</p></div>','x','linear-gradient(#0a171080,#0000 15%)'],
['su','<div class="alt"><h2>Görebildiğin bu kadar</h2><p>Gözü, burnu ve kulağı başının en üstünde. Gerisi suyun altında, hiç kıpırdamadan bekler.</p><div class="boylar"><div>Ölçülen en büyüğü, 6,17 metre<b></b></div><div>Sen<b style="width:27.5%"></b></div></div></div>','x','linear-gradient(#0a171090,#0000 15%)'],
['goz','<div class="damla"><div><h2>Ağlar mı?</h2><p>Gözü yaşarır ama üzüntüden değil. Yaş gözünü nemli tutar, yemek yerken de taşar.</p></div></div>','x','linear-gradient(#0a171090,#0000 15%,#0000 50%,#0a1710d0)'],
['yavru','<h2>Kız mı, erkek mi?</h2><div class="isi"><div><b>30°</b>kız</div><div><b>33°</b>erkek</div></div><p>Yumurtanın sıcaklığı karar verir. 30 derece ve altında çoğu dişi çıkar, 32–33 derecede çoğu erkek.</p><p>Anne, yumurtadan çıkanları ağzına alıp suya taşır. O çeneyle, canlarını yakmadan.</p>','a','linear-gradient(#0000 26%,#0a1710ea 58%,#0a1710fa 80%)'],
['soru','<h2>Bir de bunlar</h2><dl><div><dt>Timsah mı, aligatör mü?</dt><dd>Ağzı kapalıyken alt dişi de görünüyorsa timsahtır. Burnu da daha sivridir.</dd></div><div><dt>Neden ağzı açık bekler?</dt><dd>Terleyemez, ağzını açarak serinler.</dd></div><div><dt>Avını nasıl yer?</dt><dd>Çiğneyemez. Isırır, suda kendi ekseninde döner, kopardığını bütün yutar. Balık da yer, zebra da.</dd></div><div><dt>Kaç yıl yaşar?</dt><dd>Çoğu 35 ile 75 yıl arası.</dd></div></dl>','a','linear-gradient(#0000 26%,#0a1710ea 58%,#0a1710fa 80%)'],
['son','<h2>O seni önce görür</h2><p>18 türü var, çoğu insandan kaçar. Ama Nil timsahı her yıl yüzlerce insanı öldürüyor. Kıyı sakinse bir daha bak.</p><div class="ikili"><button data-git="1">Yine dene</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#0a1710f7 66%)']];
/* geçiş: yeni sayfa bir çenenin iki yarısı gibi kapanır, dişler iç içe geçer */
const DN=7,cn=(e,W,H)=>{const A=W*.13,E=e*e*(3-2*e),b=(1-E)*(H*.5+A);return[A,b]};
const zg=(i,W,H,A)=>[W*(i-.5)/DN*1,H*.5+(i&1?A:-A)];
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.5);return}z.style.zIndex=40;if(e>.99){z.style.clipPath='none';return}const[A,b]=cn(e,W,H);let u=`M0 0`,d=`M0 ${H}`;for(let i=0;i<=DN+1;i++){const[x,y]=zg(i,W,H,A);u+=`L${x.toFixed(1)} ${(y-b).toFixed(1)}`;d+=`L${x.toFixed(1)} ${(y+b).toFixed(1)}`}z.style.clipPath=`path("${u}L${W} 0Z${d}L${W} ${H}Z")`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){const[A,b]=cn(e,W,H),s=Math.min(1,(1-e)*7);c.globalAlpha=s;for(const y of[-1,1])for(let i=0;i<=DN+1;i++){if((i&1)===(y<0?0:1))continue;const[x,v]=zg(i,W,H,A),w=W/DN*.86,t=v+y*b,k=t+y*A*1.75;if(y<0?t<-2:t>H+2)continue;const g=c.createLinearGradient(0,t,0,k);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#f3ecd2');g.addColorStop(1,'#b99a5c');c.fillStyle=g;c.beginPath();c.moveTo(x-w/2,k);c.bezierCurveTo(x-w*.46,t+y*A*.9,x-w*.16,t+y*A*.3,x,t);c.bezierCurveTo(x+w*.16,t+y*A*.3,x+w*.46,t+y*A*.9,x+w/2,k);c.quadraticCurveTo(x,k+y*A*.28,x-w/2,k);c.fill();c.fillStyle='#ffffff90';c.beginPath();c.ellipse(x-w*.14,t+y*A*1.05,w*.05,A*.42,y*.12,0,7);c.fill()}c.globalAlpha=1}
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
/* ---- dişlere bas: biri çeneyi kapatır ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,bas:[],tet:0,ka:0};let W=0,H=0,gd=1;const YK=480;
const DI=new Image;DI.src=KLS+'/dis.webp';const UI=new Image;UI.src=KLS+'/ust.webp';
const DS=[[264,1310],[270,1575],[306,1695],[374,1655],[494,1690],[580,1715],[650,1640],[732,1570],[777,1500],[803,1415],[826,1350],[914,1285]].map(([x,y])=>[x,y-YK]);
/* üst çenenin alt kenarı (fotoğraftan) */
const UC=[[0,1080],[150,1100],[200,1185],[240,1312],[262,1225],[300,1285],[335,1242],[375,1190],[415,1250],[440,1205],[468,1266],[498,1200],[530,1256],[560,1200],[592,1302],[632,1215],[655,1318],[695,1210],[720,1250],[745,1265],[760,1220],[790,1306],[830,1190],[865,1130],[930,1040],[1080,960]].map(([x,y])=>[x,y-YK]);
const olcek=()=>Math.max(W/1080,H/2340),KP=(x,y)=>{const k=olcek();return[W/2+(x-540)*k,H/2+(y-1170)*k]};
let AC=null;const ses=()=>{try{AC??=new AudioContext;AC.resume()}catch(_){}};
function tik(f){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+.06);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.0005,t+.09);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.1)}
function kap(){if(!AC)return;const t=AC.currentTime,n=AC.sampleRate*.35|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(AC.sampleRate*.028));const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=1500;g.gain.value=.9;s.connect(f).connect(g).connect(AC.destination);s.start(t)}
function mod(m){U.mod=m;K.dataset.mod=m;yol.style.overflowY=m==='oyna'?'hidden':''}
function sifir(){U.bas=[];U.ka=0;U.tet=2+Math.floor(Math.random()*(DS.length-2));$('#say').textContent='0'}
function kapat_(){if(U.ka)return;U.ka=U.t;kap();try{navigator.vibrate?.([70,40,120])}catch(_){}}
KB.gec=()=>{if(U.mod!=='oyna')return false;kapat_();return true};
yol.addEventListener('click',e=>{if(Math.abs(KB.p-OY)>.02||U.mod==='bitti'||U.ka)return;const r=yol.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let en=46,s=-1;DS.forEach((q,i)=>{if(U.bas.some(b=>b[0]===i))return;const[a,b]=KP(...q),d=Math.hypot(a-x,b-y);if(d<en){en=d;s=i}});if(s<0)return;ses();if(U.mod==='bekle')mod('oyna');U.bas.push([s,U.t]);$('#say').textContent=U.bas.length;if(U.bas.length>=U.tet)kapat_();else{tik(500+U.bas.length*60);try{navigator.vibrate?.(12)}catch(_){}}});
K.addEventListener('click',e=>{if(e.target.closest('.baska')){sifir();mod('bekle')}});
function oyunCiz(){const c=ox,k=olcek(),[x0,y0]=KP(0,0);c.setTransform(gd,0,0,gd,0,0);c.fillStyle='#0a1710';c.fillRect(0,0,W,H);if(!DI.naturalWidth)return;const t=U.ka?U.t-U.ka:0,s=U.ka?Math.max(0,1-t/.5)*(t>.08?1:0):0,kr=1+U.bas.length*.008+(U.ka?.05*Math.min(1,t/.09):0);c.save();c.translate(W/2+Math.sin(t*95)*15*s,H*.42+Math.cos(t*80)*20*s);c.scale(kr,kr);c.translate(-W/2,-H*.42);c.drawImage(DI,x0,y0,1080*k,2340*k);
U.bas.forEach(([i,b],n)=>{const[x,y]=KP(...DS[i]),p=Math.min(1,(U.t-b)/.18),r=13*(p<.6?p/.6*1.25:1.25-.25*(p-.6)/.4);c.fillStyle='#c4ff3a';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#0a1710';c.font='400 15px "Dela Gothic One"';c.textAlign='center';c.textBaseline='middle';c.fillText(n+1,x,y+1)});
if(U.ka){const p=Math.min(1,t/.09),dy=400*p*p*k;c.save();c.translate(0,dy);c.beginPath();c.moveTo(x0,y0-900*k);for(const[a,b]of UC)c.lineTo(x0+a*k,y0+b*k);c.lineTo(x0+1080*k,y0-900*k);c.closePath();c.shadowColor='#000c';c.shadowBlur=30;c.fillStyle='#0a1710';c.fill();c.shadowBlur=0;c.clip();c.drawImage(UI,x0,y0-YK*k,1080*k,1400*k);c.restore()}c.restore();const g=c.createLinearGradient(0,H*.55,0,H*.78);g.addColorStop(0,'#0a171000');g.addColorStop(1,'#0a1710');c.fillStyle=g;c.fillRect(0,H*.55,W,H*.45);if(U.ka&&t<.16){c.fillStyle=`rgba(255,255,255,${.7*(1-t/.16)})`;c.fillRect(0,0,W,H)}}
hazir=()=>{};
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd}
sifir();mod('bekle');olc();addEventListener('resize',olc);let once=0;
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1){U.t+=d;if(U.ka&&U.mod==='oyna'&&U.t-U.ka>.95){$('#vad').textContent=U.bas.length>7?`${U.bas.length} diş dayandın, helal`:`${U.bas.length}. dişte kapandı`;mod('bitti')}if(Math.abs(KB.p-OY)<.002||!(U.kare=(U.kare||0)+1&3))oyunCiz()}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
