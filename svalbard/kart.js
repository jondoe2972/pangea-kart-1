'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Deponun girişi (kapak)", "Dag Endresen, Wikimedia Commons, CC BY 3.0"], ["Uzaktan depo", "Miksu, Wikimedia Commons, CC BY-SA 3.0"], ["Karanlık günlerde Longyearbyen", "Bjørn Christian Tørrissen, Wikimedia Commons, CC BY-SA 3.0"], ["Depo tüneli (oyunda)", "Dag Endresen, Wikimedia Commons, CC BY 3.0"], ["Buz tutmuş kapı (oyunda)", "Dag Endresen, Wikimedia Commons, CC BY 3.0"], ["Rafların arası (oyunda da)", "Dag Endresen, Wikimedia Commons, CC BY 3.0"], ["Tohum paketleri kutusu", "Dag Endresen, Wikimedia Commons, kamu malı"], ["Raflar", "Dag Endresen, Wikimedia Commons, kamu malı"], ["Pirinç taneleri (geçişte de)", "Gaurav_Dhwaj_Khadka, Wikimedia Commons, CC BY-SA 4.0"], ["Vavilov Enstitüsü, St. Petersburg", "Dag Endresen, Wikimedia Commons, CC BY 3.0"], ["Açılıştaki nöbetçi", "Dag Endresen, Wikimedia Commons, CC BY 3.0"], ["Tünelde açılış süsleri", "Dag Endresen, Wikimedia Commons, CC BY 3.0"], ["Öğle vakti dolunay", "PaterMcFly, Wikimedia Commons, CC BY 3.0"]],OY=3,NOT='Oyundaki tünel, buzlu kapı ve raflar deponun gerçek fotoğrafları. Metreler yaklaşıktır.';
const S=[
['kapak','<h1><small>Svalbard</small><span>Tohum</span><span>Deposu</span></h1><div class="alt"><p>Dünyanın dört bir yanından gelen 1,4 milyondan fazla tohum örneği bu buzlu dağın içinde saklanıyor.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['uzak','<h2>Neden dünyanın bu ucunda?</h2><p>Burası Norveç’in Svalbard adaları. Kuzey Kutbu’na uzaklığı yaklaşık <b>1.300 kilometre</b>.</p><p>Dağ yıl boyu donmuş, hava kuru, zemin sağlam. Depo denizden 130 metre yukarıda, yani deniz yükselse bile ona ulaşamaz.</p>','a',''],
['gece','<h2>Güneş 111 gün doğmuyor</h2><p>Deponun yanındaki kasabada güneş ekim sonunda batıyor ve <b>şubat ortasına kadar</b> görünmüyor.</p><p>Bu fotoğraf o karanlık günlerden birinde çekildi.</p>','a',''],
['oyun','','yur',''],
['kutu','<h2>Bir pakette yaklaşık 500 tohum</h2><p>Tohumlar kurutulup hava geçirmeyen <b>alüminyum paketlere</b> konuyor. Her paketin sahibi ve içindeki tohum kayıtlı.</p><p>Paketler eksi 18 derecede bekliyor. Elektrik kesilse bile donmuş dağ onları soğuk tutuyor.</p>','a',''],
['raf','<h2>Kutuyu yalnız sahibi açabiliyor</h2><p>Burası bir banka kasası gibi çalışıyor. Norveç binanın sahibi, <b>tohumların sahibi değil</b>.</p><p>Kutuyu hangi kurum gönderdiyse yalnız o geri alabiliyor.</p>','a',''],
['pirinc','<h2>150 binden fazla pirinç örneği</h2><p>Buğday da bir o kadar. Pirincin kimi çeşidi sıcağa, kimi hastalığa <b>daha iyi dayanıyor</b>.</p><p>Bir çeşit yok olursa o özelliği de gidebilir. Bu yüzden hepsinin yedeği saklanıyor.</p>','a',''],
['raf2','<h2>Bir kez gerçekten gerekti</h2><p>Suriye’deki savaş yüzünden Halep yakınındaki tohum bankası çalışamaz oldu. 2015’te <b>yedekleri buradan geri istediler</b>.</p><p>Tohumları Lübnan ve Fas’ta ekip çoğalttılar. Sonra yenilerini buraya geri gönderdiler.</p>','a',''],
['enstitu','<h2>Açlıktan öldüler, tohuma dokunmadılar</h2><p>Leningrad 1941’de kuşatılınca şehir aç kaldı. Bu enstitü ise pirinç, buğday ve patates örnekleriyle doluydu.</p><p>Çalışanlar onları gelecek için korudu. <b>En az dokuzu</b> yiyeceklerin yanında açlıktan öldü.</p>','a',''],
['bekci','<h2>İçeride çalışan kimse yok</h2><p>Depo yalnız <b>yeni kutular gelince</b> açılıyor. Kalan zamanda içeride kimse olmuyor.</p><p>Bu görevli 2008’deki açılışta nöbet tutuyordu. Soldaki kutup ayısı buzdan yapılmış.</p>','a',''],
['tunel','<h2>İçeri bir kez su girdi</h2><p>Ekim 2016 çok sıcak ve yağmurluydu. Su tünelin <b>ilk 15 metresine</b> girip orada dondu.</p><p>Tohumlara ulaşmadı. Norveç yine de tüneli su geçirmez yaptı ve dışına hendek kazdı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Tohum burada kaç yıl dayanır?</dt><dd>Hesaplara göre arpa burada 2.000 yıl dayanabilir. Kesin cevap için 2020’de 100 yıl sürecek bir deney başladı.</dd></div><div><dt>Kaça mal oldu?</dt><dd>Yaklaşık 45 milyon Norveç kronuna. Parayı Norveç devleti ödedi.</dd></div><div><dt>İçi gezilebiliyor mu?</dt><dd>Hayır. Ziyaretçiler kapının önünde fotoğraf çekiyor. İçini internetteki sanal turda görebilirsin.</dd></div><div><dt>Ne kadar yer kaldı?</dt><dd>Çok. Üç salonun toplamı 4,5 milyon örnek alıyor.</dd></div></dl>','u','levha'],
['ay','<h2>Umarız hiç gerekmez</h2><p>Bu depo, başka hiçbir yedek kalmadığında açılacak <b>son çare</b> olarak yapıldı.</p><p>En güzel haber, kutuların çoğunun hiç açılmaması olur.</p><div class="ikili"><button data-git="3">Tünelde yürü</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: pirinç taneleri yağıp ekranı doldurur, sonra alttan boşalır */
const TAU=Math.PI*2,DOKU=new Image();DOKU.src='svalbard/tane.webp';
let SP=null,rr=11;const rs=()=>(rr=(rr*16807)%2147483647)/2147483647;
const KEN=Array.from({length:120},(_,i)=>[i/119,rs(),rs()*Math.PI,.8+rs()*.6,rs()]),YAG=Array.from({length:110},()=>[rs(),rs(),rs()*Math.PI,.75+rs()*.6,rs()*2-1]);
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(yeni)s.clipPath=e>=.5?'none':'inset(0 0 100% 0)'}
const temiz=()=>{};
/* 14 ayrı tane, bir kez hazırlanır */
const taneler=()=>{SP=[];for(let i=0;i<14;i++){const k=document.createElement('canvas');k.width=88;k.height=32;const c=k.getContext('2d');c.beginPath();c.ellipse(44,16,41,13.5,0,0,TAU);c.save();c.clip();c.drawImage(DOKU,40+i*47,60+i*113,110,40,0,0,88,32);const g=c.createLinearGradient(0,0,0,32);g.addColorStop(0,'rgba(255,240,200,.28)');g.addColorStop(1,'rgba(40,24,4,.35)');c.fillStyle=g;c.fillRect(0,0,88,32);c.restore();c.lineWidth=2;c.strokeStyle='rgba(66,45,16,.7)';c.stroke();SP.push(k)}};
const yuzey=(x,n,c)=>Math.sin(x*5.1+n*1.7)*13+Math.sin(x*11.3+n*2.9)*6+c*Math.cos((x-.5)*Math.PI)*-34;
function ust(c,e,n,W,H){if(e<=.004||e>=.996||!DOKU.naturalWidth)return;if(!SP)taneler();
 const dol=e<.5,k=dol?kad(.04,.47,e):0,q=dol?0:kos(0,1,(e-.52)/.46),dus=q*q*(1.5-.5*q),pay=70,lev=dol?H+pay-(H+pay*2)*k:-pay+(H+pay*2)*dus,o=.5*W/390,kay=-pay*2*o*2+(dol?0:lev+pay);
 const bas=(i,x,y,r,s)=>{const q=Math.cos(r),w=Math.sin(r),t=c.getTransform();c.transform(q,w,-w,q,x,y);c.drawImage(SP[i%14],-15*s,-5.5*s,30*s,11*s);c.setTransform(t)};
 /* yağan taneler */
 const y0=dol?kad(0,.1,e)*(1-kad(.42,.5,e)):0;if(y0>0){c.globalAlpha=Math.min(1,y0*2);YAG.forEach(([a,b,r,s,u],i)=>{const y=((b+e*5.2)%1)*(H+60)-30;if(y<lev+20)bas(i,a*W,y,r+e*14*u,s)});c.globalAlpha=1}
 /* yığın */
 const cu=dol?1:-1.2;c.beginPath();c.moveTo(-5,H+5);for(let i=0;i<=40;i++){const x=i/40;c.lineTo(x*W,lev+yuzey(x,n,cu))}c.lineTo(W+5,H+5);c.closePath();c.save();c.clip();c.drawImage(DOKU,0,kay,840*o,2100*o);
 const g=c.createLinearGradient(0,lev-30,0,lev+150);g.addColorStop(0,'rgba(255,244,205,.20)');g.addColorStop(.4,'rgba(40,24,4,0)');g.addColorStop(1,'rgba(30,18,4,.20)');c.fillStyle=g;c.fillRect(0,lev-60,W,H-lev+60);c.restore();
 /* üstteki tek tek taneler */
 KEN.forEach(([a,b,r,s],i)=>{const y=lev+yuzey(a,n,cu)+(b-.4)*20;if(y>-30&&y<H+30)bas(i+5,a*W,y,r+(dol?0:q*2*(b-.5)),s)})}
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
/* ---- ortak ---- */
S.forEach((s,i)=>{if(s[3])L[i].z.classList.add(s[3])});
/* ---- dağın içine yürü ---- */
const C=L[OY].m,c2=C.getContext('2d'),G={};for(const a of['g_tunel','g_kapi','g_raf']){G[a]=new Image;G[a].src='svalbard/'+a+'.webp'}
const YR=$('#yr'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent,SON=8;
let on='',ad=0,m=0,ta=-9999,m0=0;
const MET=[0,15,30,45,60,75,90,105,130],DE={2:'Dağın kendisi eksi 3-4 derece. Burası hiç ısıtılmıyor.',4:'Üstünde metrelerce kaya var.',6:'Hava kuru ve çok soğuk. Az kaldı.',7:'Buz tutmuş kapıya geldin. Arkası eksi 18 derece.',8:'İşte tohumlar. Bu siyah kutular dünyanın dört bir yanından geldi.'};
YR.addEventListener('click',()=>{if(ad>=SON){ad=0;m=0;m0=0;ta=-9999;yaz(ILK);YR.textContent='Yürü';return}m0=m;ad++;ta=performance.now();if(DE[ad])yaz(DE[ad]);YR.textContent=ad===7?'Kapıyı aç':ad===8?'Baştan yürü':'Yürü';navigator.vibrate?.(ad===7?25:12)});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!G.g_tunel.naturalWidth||!G.g_kapi.naturalWidth||!G.g_raf.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const c=c2,su=ad===8?1500:620,t=kos(0,1,(z-ta)/su);m=m0+(ad-m0)*yu(t);const bob=t<1&&ad<8?Math.sin(t*TAU)*5:0,sal=t<1&&ad<8?Math.sin(t*Math.PI)*(ad%2?4:-4):0;
 c.setTransform(d,0,0,d,0,0);c.fillStyle='#0b1218';c.fillRect(0,0,W,H);
 const r=(im,s,ox,oy)=>{const b=Math.max(W/im.naturalWidth,H/im.naturalHeight)*s,iw=im.naturalWidth*b,ih=im.naturalHeight*b,X=W/2+sal-iw*ox,Y=H*oy+bob-ih*oy;c.drawImage(im,X,Y,iw,ih)};
 const kp=kad(6.15,6.95,m),ac_=kad(7.12,7.95,m);
 if(kp<1){r(G.g_tunel,1.04*Math.pow(1.17,m),.5,.39);c.fillStyle=`rgba(4,10,16,${.10+.03*m})`;c.fillRect(0,0,W,H)}
 if(kp>0&&ac_<1){if(ac_>0){r(G.g_raf,1.03+.18*(1-ac_),.5,.42)}
  c.globalAlpha=kp;const im=G.g_kapi,b=Math.max(W/im.naturalWidth,H/im.naturalHeight)*(1.03+.12*kp+.10*ac_),iw=im.naturalWidth*b,ih=im.naturalHeight*b,X=W/2-iw*.5,Y=H*.4-ih*.4,sx=im.naturalWidth*.5,acil=ac_*W*.62;
  c.drawImage(im,0,0,sx,im.naturalHeight,X-acil,Y,iw*.5+.5,ih);c.drawImage(im,sx,0,im.naturalWidth-sx,im.naturalHeight,X+iw*.5+acil,Y,iw*.5,ih);
  if(ac_>0){const q=c.createLinearGradient(W/2-acil-26,0,W/2-acil,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=q;c.fillRect(W/2-acil-26,0,26,H);const q2=c.createLinearGradient(W/2+acil+26,0,W/2+acil,0);q2.addColorStop(0,'rgba(0,0,0,0)');q2.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=q2;c.fillRect(W/2+acil,0,26,H)}c.globalAlpha=1}
 if(ac_>=1)r(G.g_raf,1.03,.5,.42);
 /* soğuk nefes */
 const ns=kad(4,7,m);if(ns>0){const q=(z/3200)%1,al=Math.sin(q*Math.PI)*.30*ns,R=W*(.18+.5*q),gx=c.createRadialGradient(W/2,H*(.70-.18*q),0,W/2,H*(.70-.18*q),R);gx.addColorStop(0,`rgba(225,240,255,${al})`);gx.addColorStop(1,'rgba(225,240,255,0)');c.fillStyle=gx;c.fillRect(0,0,W,H)}
 const g=c.createLinearGradient(0,H*.50,0,H*.80);g.addColorStop(0,'rgba(23,36,47,0)');g.addColorStop(.6,'rgba(23,36,47,.92)');g.addColorStop(1,'rgb(23,36,47)');c.fillStyle=g;c.fillRect(0,H*.5,W,H*.5);
 const a=Math.floor(m),mt=Math.round(MET[a]+(MET[Math.min(8,a+1)]-MET[a])*(m-a)),e=$('#mt');if(e.textContent!==mt+' m')e.textContent=mt+' m'}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
