'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Vidar Nordli-Mathisen, Unsplash"], ["Yüzgeç", "Mike Doherty, Unsplash"], ["Aile", "Stephen Walker, Unsplash"], ["Dalga", "Rudi De Meyer, Unsplash"], ["Sürü", "Nitesh Jain, Unsplash"], ["Sualtı", "Iewek Gnos, Unsplash"], ["Son sayfa", "Thomas Lipke, Unsplash"]],OY=-1,NOT='Bazı fotoğrafların suyu ve gökyüzü, hayvan bütün görünsün diye yukarı ve aşağı uzatıldı.';
const G='linear-gradient(#0000 46%,#04090df0 78%)',S=[
['kapak','<h1>Orka</h1><p>Adı katil balinaya çıkmış. Aslında yunus ailesinden, hem de en büyüğü.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 48%,#04090df2 80%)'],
['yuzgec','<h2>İnsan boyu yüzgeç</h2><p>Erkeğin sırt yüzgeci 1,8 metreye ulaşır. Dişininki bunun yarısından kısadır.</p>','a',G],
['dil','<h2>Her aile başka konuşur</h2><p>Gruplar birbirinden farklı sesler kullanır. Bir grubun ses dağarcığında 7 ile 17 arası çağrı vardır ve yıllarca aynı kalır.</p>','a',G],
['dalga','<h2>Dalga yapıp avlanır</h2><p>Antarktika’da birkaç orka yan yana hızla yüzer. Çıkan dalga buzun üstündeki foku suya düşürür.</p>','a',G],
['buyuk','<h2>Aileyi anne yönetir</h2><p>Altı kuşak birlikte gezebilir, başlarında yaşlı bir dişi olur. Dişiler 90 yaşını görebilir.</p>','a',G],
['kopek','<h2>Köpekbalığını ters çevirir</h2><p>Sırtüstü dönen köpekbalığı donup kalır. Orka bunu bilir ve büyük beyazın karaciğerini yer.</p>','a',G],
['soru','<h2>Merak edilenler</h2><dl><div><dt>İnsana saldırır mı?</dt><dd>Doğada ölümle biten bir saldırı kaydı yok.</dd></div><div><dt>Ne kadar büyük?</dt><dd>Erkekler 6 ile 8 metre arası. En irileri 10 tonu geçer.</dd></div><div><dt>Ne kadar hızlı?</dt><dd>Saatte 56 kilometreye kadar çıkar.</dd></div></dl>','u','linear-gradient(#04090df5,#04090dd8 58%,#04090d30)'],
['son','<h2>Denizin en tepesinde</h2><p>Onu avlayan bir hayvan yok. Yavrusuna avlanmayı yıllarca öğretir.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 46%,#04090df4 76%)']];
/* geçiş: sırt yüzgeci ekranı boydan boya yarar, arkasındaki iz açılıp yeni sayfa olur */
const YZ=(e,W,H)=>{const q=e*e*(3-2*e);return{x:W*(-.25+1.75*Math.min(1,e*1.25)),y:H*.50,k:q}};
const izi=(x,d,W,H)=>{const m=Math.max(0,d.x-x)/W;return Math.pow(m,.72)*H*(.10+.62*d.k)};
function kes(z,yeni,e,n,W,H){if(yeni){const d=YZ(e,W,H),u=[],a=[];for(let i=0;i<=40;i++){const x=W*i/40,h=izi(x,d,W,H),s=Math.sin(i*.9+e*20)*Math.min(5,h*.2);u.push(x.toFixed(1)+'px '+(d.y-h+s).toFixed(1)+'px');a.unshift(x.toFixed(1)+'px '+(d.y+h+s).toFixed(1)+'px')}z.style.zIndex=40;z.style.clipPath=e>.985?'none':'polygon('+u.concat(a).join()+')';z.style.setProperty('--k',0)}else z.style.setProperty('--k',e*.4)}
function ust(c,e,n,W,H){const d=YZ(e,W,H);for(const s of[-1,1])for(const[f,l,o]of[[0,5,.95],[9,2,.5],[17,1.2,.3]]){c.beginPath();for(let i=0;i<=40;i++){const x=W*i/40,h=izi(x,d,W,H);if(x>d.x)break;const y=d.y+s*(h+f*Math.min(1,h/30))+Math.sin(i*.9+e*20)*Math.min(5,h*.2);i?c.lineTo(x,y):c.moveTo(x,y)}c.lineWidth=l;c.strokeStyle=`rgba(236,248,255,${o})`;c.stroke()}
  const b=H*.20,x=d.x,y=d.y+4;c.beginPath();c.moveTo(x+b*.30,y);c.bezierCurveTo(x+b*.10,y-b*.30,x-b*.06,y-b*.78,x-b*.22,y-b);c.bezierCurveTo(x-b*.20,y-b*.62,x-b*.22,y-b*.30,x-b*.34,y);c.closePath();const g=c.createLinearGradient(x-b*.3,0,x+b*.3,0);g.addColorStop(0,'#05090c');g.addColorStop(.72,'#1b2a33');g.addColorStop(1,'#5d7683');c.fillStyle=g;c.fill();c.beginPath();c.ellipse(x-b*.02,y,b*.46,b*.035,0,0,7);c.fillStyle='#eaf7ffcc';c.fill()}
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
(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
