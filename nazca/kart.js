'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Diego Delso, CC BY-SA 4.0, Wikimedia Commons"], ["Taşlar", "Niklas König"], ["Çizim zemini", "Joshua Hoehne"], ["Havadan sinek kuşu", "PsamatheM, CC BY-SA 4.0, Wikimedia Commons"], ["Astronot", "Diego Delso, CC BY-SA 4.0, Wikimedia Commons"], ["Uçak", "Joshua Kettle"], ["Ova", "Unukorno, CC BY 3.0, Wikimedia Commons"], ["Yamaç", "PsamatheM, CC BY-SA 4.0, Wikimedia Commons"], ["Tepeler", ", CC BY-SA 2.5 es, Wikimedia Commons"]],OY=2;
const S=[
['kapak','<svg class="ad" viewBox="0 0 330 92" role="img" aria-label="Nazca"><text x="165" y="76" text-anchor="middle">nazca</text></svg><p>Çöldeki bu kuş 93 metre boyunda. Yanından geçsen fark edemezsin.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yüksel</button>','a',''],
['tas','<h2>Boya yok, süpürge var</h2><p>Çölün üstü pas rengi taşlarla kaplı, altı açık renk kum. Nazcalılar taşları kenara çekti, kum ortaya çıktı. Bütün sır bu.</p>','a','linear-gradient(#0000 46%,#24161af2 76%)'],
['','','a',''],
['astro','<h2>El sallayan adam</h2><p>Bir tepenin yamacında duruyor. Kocaman gözleri yüzünden ona “Astronot” diyorlar. Kimi gösterdiğini kimse bilmiyor.</p>','a','linear-gradient(#0000 50%,#2a1c2cf2 78%)'],
['ucak','<h2>Uçaklar gelince fark edildi</h2><p>1930’larda üstünden uçaklar geçmeye başladı. Pilotlar aşağı bakınca dünya bu dev çizimleri konuştu.</p>','a','linear-gradient(#0000 50%,#4a2c1cf0 78%)'],
['koru','<h2>Çölü süpüren kadın</h2><p>Maria Reiche hayatını bu çizgilere verdi. Çölde küçük bir evde yaşadı, çizgileri tek tek ölçtü ve süpürgeyle temizledi.</p>','a','linear-gradient(#0000 50%,#1d1b1ff2 78%)'],
['yeni','<h2>Yapay zekâ 303 tane daha buldu</h2><p>2024’te bilgisayarlar uçaktan çekilmiş fotoğrafları taradı. İnsanın gözünden kaçan yüzlerce yeni şekil çıktı.</p>','a','linear-gradient(#0000 48%,#1f1a0ff2 77%)'],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Neden yaptılar?</dt><dd>Kesin bilinmiyor. Törenlerde üstünde yürünen yollar olabilir.</dd></div><div><dt>Kaç yaşındalar?</dt><dd>Çoğu 1.500 ile 2.500 yaş arasında.</dd></div><div><dt>Nasıl silinmedi?</dt><dd>Burası dünyanın en kuru yerlerinden biri. Yağmur neredeyse hiç yağmaz, rüzgâr zayıftır.</dd></div><div><dt>Uzaylılar mı yaptı?</dt><dd>Hayır. İp, kazık ve sabırla insanlar yaptı.</dd></div></dl>','u',''],
['son','<h2>Hâlâ yenisi çıkıyor</h2><p>Bu tepelerin arasında bulunmamış başka çizimler de olabilir.</p><div class="ikili"><button data-git="2">Yine çiz</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 44%,#251c12f2 76%)']];
const sah=$('#sahne'),yol=$('#yol'),L=[];
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x));let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n);
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`nazca/${l.f}.webp`;const ac=i===n||i===n+1&&e>.001,g=ac&&e>.001;l.z.style.visibility=ac?'visible':'hidden';l.z.classList.toggle('uzak',g&&i===n);if(!ac)return;
    // her geçişte yükselirsin: bu sayfa aşağıda küçülür, sıradaki çevresinde açılır
    if(!g){l.z.style.transform='none';l.z.style.opacity=1}
    else if(i===n){const k=Math.pow(.07,e);l.z.style.transform=`scale(${k})`;l.z.style.opacity=sin(0,1,(1-e)*3.2)}
    else l.z.style.transform=`scale(${Math.pow(3.4,1-e)})`;
    l.t.style.opacity=g?i===n?sin(0,1,1-e*4):sin(0,1,(e-.72)*3.6):1});
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h2>Fotoğraflar</h2><p>Kaynağı yazmayanlar Unsplash’ten. Çizim sahnesinde senin çizgin, havadan çekilmiş gerçek fotoğrafın üstüne yerleştirilir.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
/* ---- taşları süpürüp çiz, sonra havalan: çizgin gerçek çölün üstünde, gerçek kuşun yanında ---- */
const O=L[OY].m,ox=O.getContext('2d'),im=a=>{const i=new Image;i.src=`nazca/${a}.webp`;return i},KOYU=im('koyu'),KUM=im('kum'),HAVA=im('hava');
const U=KB.u={mod:'bekle',c:[],t:0,boy:0,kes:0};let W=0,H=0,gd=1,tas,tx,parca=[],toz=[],hazirTas=false;
const KU={x:52,y:150,w:330}; // çizimin havadan fotoğraftaki yeri (fotoğraf 886×1920)
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;tas=document.createElement('canvas');tas.width=W*gd;tas.height=H*gd;tx=tas.getContext('2d');hazirTas=false;if(U.c.length&&U.mod==='ciz')temizle()}
const ort=(x,i)=>{const k=Math.max(W*gd/i.naturalWidth,H*gd/i.naturalHeight);x.drawImage(i,0,0,i.naturalWidth*k,i.naturalHeight*k)};
function serTas(){if(!KOYU.naturalWidth)return;tx.setTransform(1,0,0,1,0,0);tx.globalCompositeOperation='source-over';tx.clearRect(0,0,tas.width,tas.height);ort(tx,KOYU);hazirTas=true;
  if(!parca.length)for(let i=0;i<14;i++){const c=document.createElement('canvas'),n=16+i%5*3;c.width=c.height=n+4;const x=c.getContext('2d');x.beginPath();for(let a=0;a<7;a++){const r=n/2*(.68+Math.random()*.32);x.lineTo(n/2+2+Math.cos(a/7*6.28)*r,n/2+2+Math.sin(a/7*6.28)*r*.86)}x.closePath();x.save();x.clip();x.drawImage(KOYU,60+i*60,90+i*83,26,26,0,0,n+4,n+4);x.fillStyle=i%2?'#0002':'#ffcf9a18';x.fillRect(0,0,n+4,n+4);x.restore();parca.push(c)}}
function temizle(){U.c=[];U.boy=0;U.kes=0;serTas();dugme()}
/* bir adım süpür: koyu taş kalkar, taşlar iki yana yığılır */
function supur(x,y,aci){
  tx.setTransform(gd,0,0,gd,0,0);tx.globalCompositeOperation='destination-out';for(let k=0;k<3;k++){tx.beginPath();tx.arc(x+(Math.random()-.5)*5,y+(Math.random()-.5)*5,7.5+Math.random()*2.6,0,7);tx.fill()}
  tx.globalCompositeOperation='source-over';for(const s of[-1,1])for(let k=0;k<2;k++){const u=s*(10+Math.random()*5),p=parca[Math.random()*parca.length|0],r=2.6+Math.random()*3.4,a=x-Math.sin(aci)*u,b=y+Math.cos(aci)*u;tx.fillStyle='#1a0e0a70';tx.beginPath();tx.ellipse(a+1.3,b+1.8,r,r*.8,0,0,7);tx.fill();tx.save();tx.translate(a,b);tx.rotate(Math.random()*6);tx.drawImage(p,-r,-r,r*2,r*2);tx.restore()}
  if(Math.random()<.5)toz.push({x,y,vx:(Math.random()-.5)*46,vy:-12-Math.random()*26,o:1})}
const kesisir=(a,b,c,d)=>{const f=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return f(a,b,c)*f(a,b,d)<0&&f(c,d,a)*f(c,d,b)<0};
function ekle(x,y){const s=U.c[U.c.length-1],o=s[s.length-1],m=Math.hypot(x-o[0],y-o[1]);if(m<6)return;const a=Math.atan2(y-o[1],x-o[0]),n=Math.ceil(m/4);for(let i=1;i<=n;i++)supur(o[0]+(x-o[0])*i/n,o[1]+(y-o[1])*i/n,a);
  const yn=[x,y];for(const q of U.c)for(let i=1;i<q.length-(q===s?1:0);i++)if(kesisir(q[i-1],q[i],o,yn))U.kes++;s.push(yn);U.boy+=m;dugme()}
const dugme=()=>{$('.uc',K).hidden=U.boy<170;$('.sil',K).hidden=!U.c.length;$('.ipucu',K).hidden=U.boy>40};
function iz(c,k){ // çizgiler: açık kum, iki yanında ince taş gölgesi
  for(const[g,r,o]of[[4.2,'#3a2412',.42],[2.2,'#f3e3b4',.95]]){c.strokeStyle=r;c.globalAlpha=o;c.lineWidth=g/k;c.lineJoin=c.lineCap='round';for(const s of U.c){c.beginPath();s.forEach((q,i)=>{if(!i)c.moveTo(...q);else if(i<s.length-1)c.quadraticCurveTo(q[0],q[1],(q[0]+s[i+1][0])/2,(q[1]+s[i+1][1])/2);else c.lineTo(...q)});c.stroke()}}c.globalAlpha=1}
function oyunCiz(d){
  const c=ox;c.setTransform(1,0,0,1,0,0);if(!hazirTas)serTas();if(!hazirTas||!KUM.naturalWidth)return;
  if(U.mod==='bekle'||U.mod==='ciz'){ort(c,KUM);c.drawImage(tas,0,0);c.setTransform(gd,0,0,gd,0,0);if(U.mod==='bekle'&&!U.on){U.on=1;ornek()}}
  else{U.t=Math.min(1,U.t+d/5.2);const t=U.t,e=t*t*t*(t*(6*t-15)+10),v0=W/KU.w,v1=Math.max(W/886,H/1920),v=v0*Math.pow(v1/v0,e);
    // görüntünün sabit noktası: başta çizim ekranı doldurur, sonda bütün ova
    const sx=(1-v1/v)/(1-v1/v0),x0=KU.x,y0=KU.y,ex=(886-W/v1)/2,ey=(1920-H/v1)/2,px=ex+(x0-ex)*(v/v0*0+ (1/v-1/v1)/(1/v0-1/v1)),py=ey+(y0-ey)*((1/v-1/v1)/(1/v0-1/v1));
    c.setTransform(gd*v,0,0,gd*v,-px*v*gd,-py*v*gd);c.drawImage(HAVA,0,0,886,1920);const o=sin(0,1,1-e*3.4),k=KU.w/W;c.translate(KU.x,KU.y);c.scale(k,k);
    if(o>0){if(!U.kat)U.kat=katman();c.globalAlpha=o;c.drawImage(U.kat[1],0,0,W,H);const o2=sin(0,1,1-e*16);if(o2>0){c.globalAlpha=o2;c.drawImage(U.kat[0],0,0,W,H)}c.globalAlpha=1}
    c.globalAlpha=1;if(o<1){c.save();iz(c,Math.max(.8,1.1)*v*k);c.restore()}
    c.setTransform(gd,0,0,gd,0,0);bulut(c,t);golge(c,t);if(t>=1&&U.mod==='uc'&&(U.dur=(U.dur||0)+d)>1.700)sonuc()}
  toz=toz.filter(q=>{q.o-=d*1.9;q.vy+=70*d;q.x+=q.vx*d;q.y+=q.vy*d;if(q.o<=0)return false;c.globalAlpha=q.o*.8;c.fillStyle='#8a5a43';c.beginPath();c.arc(q.x,q.y,1.7,0,7);c.fill();c.globalAlpha=1;return true})}
/* yükselirken taş zemini kenarlarından erir */
function katman(){const y=()=>{const c=document.createElement('canvas');c.width=tas.width;c.height=tas.height;const x=c.getContext('2d');ort(x,KUM);x.drawImage(tas,0,0);return[c,x]},[a]=y(),[b,x]=y();x.globalCompositeOperation='destination-in';x.scale(b.width,b.height);const g=x.createRadialGradient(.5,.5,.18,.5,.5,.5);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,1,1);return[a,b]}
const BU=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');for(let i=0;i<46;i++){const a=70+Math.random()*372,b=90+Math.random()*76,r=26+Math.random()*52,g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'#ffffff30');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}return c})();
function bulut(c,t){for(let i=0;i<5;i++){const z=(t*1.5-.12-i*.19)/.42;if(z<=0||z>=1)continue;const w=W*(4.2-3.3*z);c.globalAlpha=Math.sin(z*Math.PI)*.75;c.drawImage(BU,W*(.5+(i%2?.42:-.42)*(1.5-z))-w/2,H*(.2+i*.15)-w/4,w,w/2)}c.globalAlpha=1}
function golge(c,t){const z=(t-.5)/.5;if(z<=0||z>=1)return;const x=-60+(W+120)*z,y=H*(.78-.46*z);c.save();c.translate(x,y);c.rotate(-.62);c.scale(.8,.8);c.fillStyle='#1c100a66';c.beginPath();c.ellipse(0,0,27,3.6,0,0,7);c.ellipse(5,0,5,36,0,0,7);c.ellipse(-23,0,3.4,12,0,0,7);c.fill();c.restore()}
/* başlangıç ekranında kendiliğinden çizilen sarmal */
function ornek(){let i=0;const f=()=>{if(U.mod!=='bekle')return;for(let k=0;k<3&&i<230;k++,i++){const a=i/230*Math.PI*5.2,r=W*(.04+.27*i/230),x=W/2+Math.cos(a)*r,y=H*.3+Math.sin(a)*r;supur(x,y,a+1.57)}if(i<230)setTimeout(f,16)};f()}
const K=L[OY].t,cz=$('#cizim');let el=null;
function mod(m){U.mod=m;K.dataset.mod=m;cz.hidden=m!=='ciz';yol.style.overflowY=m==='ciz'||m==='uc'?'hidden':''}
function sonuc(){const n=U.c.length,m=Math.round(U.boy*KU.w/W/10.1),q=$('.sonuc',K);let b,p;
  if(n===1&&!U.kes){b='Nazcalı gibi çizdin';p=`Tek çizgi, hiç kesişmeden. Çölde ${m} metre yürümen gerekirdi. Aşağıdaki kuş da böyle yapıldı.`}
  else if(n===1){b='Tek çizgide bitti';p=`Ama çizgin kendini ${U.kes} kez kesti. Aşağıdaki kuşun çizgisi hiç kesişmez. Sen de dene.`}
  else{b='Çölde bir iz bıraktın';p=`${n} ayrı çizgi kullandın. Aşağıdaki kuş tek çizgiden oluşur. Parmağını kaldırmadan dene.`}
  $('h2',q).textContent=b;$('p',q).textContent=p;mod('bitti')}
K.addEventListener('click',e=>{if(e.target.closest('.basla')){U.t=0;temizle();mod('ciz')}if(e.target.closest('.sil'))temizle();if(e.target.closest('.uc')){U.t=U.dur=0;U.kat=null;mod('uc')}});
cz.onpointerdown=e=>{if(el!==null)return;e.preventDefault();cz.setPointerCapture(e.pointerId);el=e.pointerId;const r=O.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;U.c.push([[x,y]]);supur(x,y,0);dugme()};
cz.onpointermove=e=>{if(e.pointerId!==el)return;const r=O.getBoundingClientRect();for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])ekle(q.clientX-r.left,q.clientY-r.top)};
cz.onpointerup=cz.onpointercancel=e=>{if(e.pointerId!==el)return;el=null;if(U.c[U.c.length-1].length<3)U.c.pop();dugme()};cz.oncontextmenu=e=>e.preventDefault();
hazir=i=>{if(i!==OY&&U.mod!=='bekle'){U.t=0;U.on=0;temizle();mod('bekle')}};
olc();mod('bekle');dugme();addEventListener('resize',olc);
let once=0;(function don(z){const d=Math.min(.04,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(document.hidden?0:d);requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
