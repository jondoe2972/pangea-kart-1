'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Graham Wise from Brisbane, Australia, CC BY 2.0, Wikimedia Commons"], ["Karınca, müze örneği", "Didier Descouens, CC BY-SA 4.0, Wikimedia Commons"], ["Oyun zemini, tören eldiveni", "Joelma Monteiro de Carvalho, CC BY-SA 4.0, Wikimedia Commons"], ["Tören eldiveni", "Joelma Monteiro de Carvalho, CC BY-SA 4.0, Wikimedia Commons"], ["Yaprakta", "Graham Wise from Brisbane, Australia, CC BY 2.0, Wikimedia Commons"], ["Dalda", "Bernard DUPONT from FRANCE, CC BY-SA 2.0, Wikimedia Commons"], ["Son sayfa", "Graham Wise from Brisbane, Australia, CC BY 2.0, Wikimedia Commons"]],OY=2,NOT='Fotoğraflar kırpıldı, kenarları uzatıldı. Müze örneğinin arka planı silindi, oyunda ve sayfa geçişinde o karınca kullanıldı.';
const S=[
['kapak','<h1><span>Mermi</span><span>karıncası</span></h1><div class="alt"><b>Sokunca vurulmuş gibi olursun</b><p>Adı şaka değil, tarif.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x','none'],
['duz','<div class="boy"><img src="mermi/karinca.webp" alt="Mermi karıncası"><p>Telefonda gördüğün, aşağı yukarı gerçek boyu. Arkasındaki iğneyi buldun mu?</p></div><div class="not2"><div class="kar2"><div><b>2</b>bal arısı</div><div class="k"><b>4+</b>mermi karıncası</div></div><h2>Bir iğne, 24 saat acı</h2><p>Böcek bilimci Justin Schmidt onlarca böceğe sokuldu, her acıya not verdi. En yükseği bu aldı.</p><p>“Topuğuna çivi batmışken korda yürümek gibi” diye anlattı. Venezuela’da adı “24 saat karıncası”.</p></div>','x','none'],
['','','a',''],
['ayin','<h2>10 dakika. 20 kez.</h2><p>Brezilya’daki Sateré-Mawé halkında savaşçı olmanın yolu bu eldivenden geçer.</p><p>Karıncalar uyutulur, iğneleri içe bakacak şekilde yaprak eldivene örülür. Uyandıklarında genç elini sokar, bağırmadan bekler.</p><p>Kolu geçici olarak tutmaz olur, günlerce titreyebilir. Tören aylara, bazen yıllara yayılır ve 20 kez tamamlanır.</p>','a','linear-gradient(#16060a00 34%,#16060ae0 54%,#16060afa 74%)'],
['yuva','<h2>Bağırıyorsa uzaklaş</h2><dl><div><dt>Saldırgan mı?</dt><dd>Yuvasına yaklaşmazsan hayır. Yaklaşırsan önce cırlar, sonra sokar.</dd></div><div><dt>Nerede yaşar?</dt><dd>Orta ve Güney Amerika’nın yağmur ormanlarında. Yuvası ağacın dibinde, içinde birkaç yüz karınca.</dd></div><div><dt>Ne yer?</dt><dd>En çok nektar. Damlayı çenesinin arasında yuvaya taşır. Bir de küçük böcekler.</dd></div><div><dt>Nerede avlanır?</dt><dd>Yuvanın tam üstünde, ağacın tepesine kadar.</dd></div></dl>','a','linear-gradient(#16060a00 26%,#16060ae0 46%,#16060afa 66%)'],
['sinek','<h2>Onu 2 milimlik bir sinek yener</h2><p>Komşu yuvalar sık sık kavga eder, geriye yaralılar kalır. Minik bir sinek yaralı karıncanın kokusunu alıp gelir.</p><p>Üstüne yumurtlar. Tek bir karıncadan 20 kurtçuk çıkabilir. Sağlam olana pek bulaşmaz, yaralıyı seçer.</p>','a','linear-gradient(#16060a00 36%,#16060ae0 56%,#16060afa 78%)'],
['son','<h2>Neden saatlerce sürer?</h2><p>Zehri sinirlerin düğmesini açık bırakır. Yara küçücüktür ama sinir durmadan “acıyor” diye haber yollar.</p><p>Yine de peşinden koşmaz. Yuvasına dokunulmadıkça işine bakar.</p><div class="ikili"><button data-git="2">Kıpırdama</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#16060a00 36%,#16060ae0 58%,#16060afa 80%)']];
/* geçiş: karıncalar eski sayfayı alttan yukarı ısırıp götürür */
const KRN=new Image;KRN.src='mermi/karinca.webp';const IS=9;
const isir=(e,i,H)=>{const g=rast(i+2)*.22,x=Math.min(1,Math.max(0,(e-g)/(1-.22)));const a=x*5,b=Math.floor(a),f=a-b;return H+34-(b+Math.min(1,f*2.2))/5*(H+80)};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.25);return}const w=W/IS;let p=`M0 ${H+2}`;for(let i=0;i<IS;i++){const y=isir(e,i,H).toFixed(1);p+=`L${(i*w).toFixed(1)} ${y}A${(w*.5).toFixed(1)} ${(w*.62).toFixed(1)} 0 0 1 ${((i+1)*w).toFixed(1)} ${y}`}z.style.clipPath=`path("${p}L${W} ${H+2}Z")`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){const w=W/IS,g=Math.min(1,(1-e)*8);c.strokeStyle=`rgba(255,226,61,${.95*g})`;c.lineWidth=3;for(let i=0;i<IS;i++){const y=isir(e,i,H);c.beginPath();c.ellipse((i+.5)*w,y,w*.5,w*.62,0,Math.PI,0);c.stroke()}if(!KRN.naturalWidth)return;c.globalAlpha=Math.min(1,e*8)*g;for(let i=0;i<IS;i+=2){const y=isir(e,i,H),h=74+rast(i)*34;c.save();c.translate((i+.5)*w,y-w*.62-h*.36);c.rotate((rast(i+5)-.5)*.7+Math.sin(e*90+i)*.09);c.drawImage(KRN,-h*.267,-h/2,h*.533,h);c.restore()}c.globalAlpha=1}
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
/* ---- kıpırdama: parmak basılı dururken karıncalar üstüne yürür ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,p:null,s:null,z:0,kiz:0,A:[]};let W=0,H=0,gd=1,cx,cy;const BG=new Image;BG.src=KLS+'/oyun.webp';const SURE=12,PAY=13,HR=52;
function sur_(){U.A=[];for(let i=0;i<8;i++){const a=i/8*6.28+.4,r=Math.max(W,H)*.52;U.A.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r,h:a+3.14,a,r:150,b:92+rast(i)*42,v:62+rast(i+3)*44,f:i*2.1})}}
function mod(m){U.mod=K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':''}
function basla(){Object.assign(U,{t:0,p:null,s:null,kiz:0});$('#sn').textContent=SURE;$('#ipu').textContent='halkaya bas ve tut';sur_();KB.git(OY);mod('oyna')}
const say=t=>t.toFixed(1).replace('.',',');
function bitir(ok,gec){if(U.mod==='bitti')return;mod('bitti');U.s=null;const s=$('.sonuc',K);$('h2',s).textContent=gec?'10 dakika düşün':ok?'Taş gibisin':`${say(U.t)} saniyede soktu`;$('p',s).textContent=gec?'Sırada bunu gerçekten yapanlar var. İğneler ellerinin içindeyken, 10 dakika.':ok?'12 saniye kıpırdamadın, karıncalar seni dal sandı. Şimdi 10 dakika olduğunu düşün, üstelik sokarlarken. Bunu gerçekten yapanlar var.':'Parmağın oynadı, karıncalar tehlike sandı. Gerçekte bu iğnenin acısı ertesi güne kadar sürerdi.'}
KB.gec=()=>{if(U.mod==='oyna'){bitir(0,1);return true}};
K.addEventListener('click',e=>{if(e.target.closest('.basla'))basla()});
const yer=e=>{const r=O.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function soktu(){if(U.mod!=='oyna')return;U.kiz=1;if(navigator.vibrate)navigator.vibrate([60,30,160]);bitir(0)}
document.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||U.s||e.target.closest('button'))return;const y=yer(e);if(Math.hypot(y[0]-cx,y[1]-cy)>HR*1.5)return;U.s=y;U.id=e.pointerId;U.t=0;$('#ipu').textContent='kıpırdama'});
document.addEventListener('pointermove',e=>{if(U.mod!=='oyna'||!U.s||e.pointerId!==U.id)return;const y=yer(e);if(Math.hypot(y[0]-U.s[0],y[1]-U.s[1])>PAY)soktu()});
for(const a of['pointerup','pointercancel'])document.addEventListener(a,e=>{if(U.mod==='oyna'&&U.s&&e.pointerId===U.id){if(U.t<.6){U.s=null;$('#ipu').textContent='basılı tut'}else soktu()}});
document.addEventListener('contextmenu',e=>{if(U.mod==='oyna')e.preventDefault()});
function oyunCiz(d){const c=ox;U.z+=d;c.setTransform(gd,0,0,gd,0,0);if(!BG.naturalWidth)return;const sa=U.kiz*9;c.save();c.translate((Math.random()-.5)*sa,(Math.random()-.5)*sa);const k=Math.max(W/BG.naturalWidth,H/BG.naturalHeight)*1.03;c.drawImage(BG,(W-BG.naturalWidth*k)/2,(H-BG.naturalHeight*k)/2,BG.naturalWidth*k,BG.naturalHeight*k);
const o=U.mod==='oyna';if(o&&U.s){U.t+=d;$('#sn').textContent=Math.max(0,Math.ceil(SURE-U.t));if(U.t>=SURE)bitir(1)}
if(U.mod!=='bitti'||U.kiz>0){const n=.5+.5*Math.sin(U.z*4);c.lineWidth=5;c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(cx,cy,HR,0,7);c.stroke();c.fillStyle=`rgba(255,226,61,${U.s?.32:.12+.12*n})`;c.beginPath();c.arc(cx,cy,HR-6,0,7);c.fill();if(U.s){c.strokeStyle='#ffe23d';c.lineWidth=7;c.lineCap='round';c.beginPath();c.arc(cx,cy,HR,-1.57,-1.57+6.283*Math.min(1,U.t/SURE));c.stroke()}}
for(const q of U.A){const y=U.s?1:0,R=y?Math.max(12+(q.f%3)*13,150-U.t*24):165+20*Math.sin(q.f);q.a+=d*(y?.5:.22)*(q.f%2>1?1:-1);const tx=cx+Math.cos(q.a)*R,ty=cy+Math.sin(q.a)*R*1.1,dx=tx-q.x,dy=ty-q.y,m=Math.hypot(dx,dy);let h=Math.atan2(dy,dx),f=((h-q.h+9.4248)%6.2832)-3.1416;q.h+=f*Math.min(1,d*3.2);const hz=U.mod==='bitti'&&!U.kiz?q.v*.25:Math.min(q.v,m*2.4+16)*(y?1.15:1);q.x+=Math.cos(q.h)*hz*d;q.y+=Math.sin(q.h)*hz*d;if(KRN.naturalWidth){c.save();c.translate(q.x,q.y);c.rotate(q.h+1.5708+Math.sin(U.z*hz*.34+q.f)*.055);c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=6;c.shadowOffsetY=5;c.drawImage(KRN,-q.b*.267*(1+.03*Math.sin(U.z*hz*.34)),-q.b/2,q.b*.533,q.b);c.restore()}}
c.restore();if(U.kiz>0){c.fillStyle=`rgba(214,14,40,${U.kiz*.75})`;c.fillRect(0,0,W,H);U.kiz=Math.max(0,U.kiz-d*1.5)}
if(o){const g=c.createLinearGradient(0,0,0,H*.22);g.addColorStop(0,'#16060ad8');g.addColorStop(1,'#16060a00');c.fillStyle=g;c.fillRect(0,0,W,H*.22)}}
hazir=i=>{if(U.mod==='oyna'&&i!==OY)mod('bekle')};
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;cx=W/2;cy=H*.47;sur_()}
mod('bekle');olc();addEventListener('resize',olc);let once=0;
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1)oyunCiz(d);requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
