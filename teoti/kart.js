'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Ölüler Yolu ve Güneş Piramidi (kapak)", "Polimerek, Wikimedia Commons, CC BY-SA 3.0"], ["Kaktüslerin arkasında kalıntılar", "Alexey Komarov, Wikimedia Commons, CC BY-SA 4.0"], ["Pişmiş topraktan küçük yüzler", "User:Helvetiker, Wikimedia Commons, kamu malı"], ["Güneş Piramidi", "Alexey Komarov, Wikimedia Commons, CC BY-SA 4.0"], ["Ölüler Yolu", "Polimerek, Wikimedia Commons, CC BY-SA 3.0"], ["Konut kalıntıları", "Juan Carlos Fonseca Mata, Wikimedia Commons, CC BY-SA 4.0"], ["Papağanlı duvar resmi", "Dennis G. Jarvis, Wikimedia Commons, CC BY-SA 2.0"], ["Tüylü Yılan Piramidi", "Gerd Eichmann, Wikimedia Commons, CC BY-SA 4.0"], ["Şehrin altındaki mağara", "uncredited, Wikimedia Commons, kamu malı"], ["Bulutlu gökyüzü", "Anyul Rivas from Los Teques, Venezuela, Wikimedia Commons, CC BY 2.0"], ["Velasco’nun tablosu, 1878", "José María Velasco, Wikimedia Commons, kamu malı"], ["Piramitlerin üstünde balonlar", "Ralibreros112, Wikimedia Commons, CC BY-SA 4.0"], ["Taş maske (geçişte)", "Daderot, Wikimedia Commons, CC0"], ["Obsidyen bıçak (oyunda)", "Wolfgang Sauber, Wikimedia Commons, CC BY-SA 3.0"], ["Ham obsidyen (oyunda)", "Karelj, Wikimedia Commons, kamu malı"]],OY=5,NOT='Cıva sayfasındaki eski fotoğraf, şehrin altındaki başka bir mağarayı gösteriyor.';
const S=[
['kapak','<h1><span>Teoti</span><span>huacán</span></h1><div class="alt"><p>1.500 yıl önce Amerika kıtasının en büyük şehri burasıydı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['buyuk','<h2>100 bin kişilik şehir</h2><p>En kalabalık hâlinde burada <b>yaklaşık 100 bin insan</b> yaşıyordu. O yıllarda dünyada bu kadar büyük çok az şehir vardı.</p><p>Bugünkü Mexico City’ye 40 kilometre uzakta.</p>','a',''],
['kim','<h2>Kimin kurduğunu bilmiyoruz</h2><p>Halkından geriye binlerce küçük yüz kaldı ama okuyabildiğimiz <b>tek bir yazı</b> kalmadı.</p><p>Şehrin kendi adını da bilmiyoruz. Bugünkü adını yüzyıllar sonra gelen Aztekler verdi.</p>','a',''],
['gunes','<h2>Bir kenarı iki futbol sahası</h2><p>Güneş Piramidi’nin her kenarı <b>220 metreden</b> uzun. Boyu ise yaklaşık 65 metre.</p><p>Tabanı Mısır’daki Büyük Piramit kadar geniş, yüksekliği onun yarısı kadar.</p>','a',''],
['yol','<h2>Ölüler Yolu’nda mezar yok</h2><p>Aztekler geldiğinde yol kenarındaki toprak yığınlarını mezar sandı ve yola bu adı verdi.</p><p>Oysa altından <b>basamaklı platformlar</b> çıktı.</p>','a',''],
['oyun','','say','pembe'],
['ev','<h2>Halk apartmanda oturuyordu</h2><p>Şehirde yaklaşık <b>2.000 taş konut</b> vardı. Her birinde 60 ile 100 kişi birlikte yaşıyordu.</p><p>Evlerin avlusu, sıvalı zemini ve su gideri bile vardı.</p>','a',''],
['renk','<h2>Bu gri şehir rengârenkti</h2><p>Duvarlar kırmızı, yeşil ve sarı resimlerle kaplıydı. Bu papağan <b>yaklaşık 1.500 yıldır</b> duvarda duruyor.</p><p>Başka duvarlarda tüylü jaguarlar geziyor.</p>','a',''],
['yilan','<h2>Duvardan yılan başları çıkıyor</h2><p>Tüylü Yılan Piramidi’nin her katında taştan başlar sıralanıyor.</p><p>Eskiden hepsi boyalıydı. Arkalarındaki zemin <b>maviydi</b>, üstünde deniz kabukları vardı.</p>','a',''],
['tunel','<h2>Piramidin altında sıvı cıva</h2><p>2003’te bu piramidin altında, <b>1.800 yıldır kapalı</b> bir tünel bulundu.</p><p>Ucundaki odalardan yeşim heykeller, lastik toplar ve bol miktarda cıva çıktı. Cıvanın neden orada olduğu hâlâ tartışılıyor.</p>','a',''],
['yangin','<h2>Bir gün merkezi yandı</h2><p>550 yılı civarında ana caddedeki büyük yapılar ateşe verildi, heykeller kırıldı.</p><p>Dışarıdan gelen bir ordunun izi yok. Bu yüzden birçok uzman, şehri <b>kendi halkının</b> yaktığını düşünüyor.</p>','a',''],
['tepe','<h2>Piramitler tepeye dönüştü</h2><p>Ressam Velasco bu tabloyu 1878’de yaptı. Piramitler o zaman <b>toprak ve çalıyla</b> kaplıydı.</p><p>Büyük kazılar 1900’lerin başında başladı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Nasıl okunuyor?</dt><dd>Te-o-ti-va-kan.</dd></div><div><dt>Aztekler mi yaptı?</dt><dd>Hayır. Aztekler geldiğinde şehir yüzyıllardır harabeydi.</dd></div><div><dt>Piramitlere çıkılıyor mu?</dt><dd>Güneş Piramidi’ne çıkmak yasak. Ay Piramidi’nin yalnız ilk katı 2025’te yeniden açıldı.</dd></div><div><dt>Kralı kimdi?</dt><dd>Bilinmiyor. Kesin olarak tanınan bir kral mezarı ya da kral heykeli bulunamadı.</dd></div></dl>','u','pembe'],
['son','<h2>Bugün üstünde balonlar uçuyor</h2><p>Sabah erkenden kalkan balonlar <b>piramitlerin üstünden</b> geçiyor.</p><p>Toprağın altında hâlâ kazılmamış mahalleler var.</p><div class="ikili"><button data-git="5">Bıçağı yont</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: taş maske yaklaşır, sol gözünün içinden geçilir */
const TAU=Math.PI*2,MA=new Image();MA.src='teoti/maske.avif';
/* maske karesi 695x810; göz ve ağız delikleri */
const DL=[[[101,276],[118,257],[150,249],[190,250],[228,256],[252,266],[268,282],[262,298],[240,307],[205,309],[160,306],[120,300],[103,291]],[[405,280],[416,264],[448,251],[485,249],[530,251],[562,264],[583,288],[570,300],[530,309],[480,310],[440,305],[412,296]],[[186,618],[200,606],[240,599],[300,598],[360,598],[420,596],[465,595],[492,604],[478,622],[440,638],[380,648],[310,650],[250,646],[208,634]]];
const mk=(e,W,H)=>{const g=kos(0,1,e),s=(W*.94/695)*(g<.36?.12+.88*yu(g/.36):Math.exp(Math.pow((g-.36)/.64,1.35)*4.9)),t=yu(kos(0,1,(g-.12)/.5)),fx=347+(185-347)*t,fy=405+(279-405)*t;return{s,x:W/2-fx*s,y:H*.47-fy*s+(1-kad(0,.34,g))*H*.5}};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.96){s.clipPath='none';return}if(e<=.02){s.clipPath='inset(0 0 100% 0)';return}
 const m=mk(e,W,H);s.clipPath=`path("${DL.map(p=>'M'+p.map(q=>(m.x+q[0]*m.s).toFixed(1)+' '+(m.y+q[1]*m.s).toFixed(1)).join('L')+'Z').join('')}")`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985||!MA.naturalWidth)return;const m=mk(e,W,H),q=MA.naturalWidth/695;
 c.globalAlpha=kad(.0,.14,e)*.5*(1-kad(.5,.8,e));c.fillStyle='#0e0c12';c.beginPath();c.rect(0,0,W,H);for(const p of DL){p.forEach((k,i)=>{const X=m.x+k[0]*m.s,Y=m.y+k[1]*m.s;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath()}c.fill('evenodd');
 c.globalAlpha=kad(.01,.10,e)*(1-kad(.88,.97,e));
 /* yalnız ekranda görünen parçayı çiz */
 const x0=Math.max(0,-m.x/m.s),y0=Math.max(0,-m.y/m.s),x1=Math.min(695,(W-m.x)/m.s),y1=Math.min(810,(H-m.y)/m.s);if(x1>x0&&y1>y0)c.drawImage(MA,x0*q,y0*q,(x1-x0)*q,(y1-y0)*q,m.x+x0*m.s,m.y+y0*m.s,(x1-x0)*m.s,(y1-y0)*m.s);
 c.globalAlpha=1}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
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
/* ---- obsidyen yontma ---- */
const C=L[OY].m,c2=C.getContext('2d'),TS=new Image(),BC=new Image();TS.src='teoti/g_tas.avif';BC.src='teoti/g_bicak.avif';
const BT=$('#tas'),YN=$('#yn'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent;
let on='',T=null,tx=null,hal=0,PR=[],R=null,kal=[],top_=1,ac=null,zb=0;
const ses=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const t=ac.currentTime,g=ac.createGain();g.connect(ac.destination);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);for(const f of[2900,4300,6100]){const o=ac.createOscillator();o.frequency.value=f*(.9+Math.random()*.2);o.connect(g);o.start(t);o.stop(t+.22)}}catch(_){}};
/* taşın ekrandaki yeri */
const olc=(W,H)=>{const h=Math.min(H*.56,W*1.22),w=h*TS.naturalWidth/TS.naturalHeight;return{x:(W-w)/2,y:H*.075,w,h}};
const kur=(W,H,d)=>{R=olc(W,H);T=document.createElement('canvas');T.width=Math.round(R.w*d);T.height=Math.round(R.h*d);tx=T.getContext('2d',{willReadFrequently:true});tx.drawImage(TS,0,0,T.width,T.height);const g=tx.getImageData(0,0,T.width,T.height).data,k=11*d;kal=[];for(let y=k/2;y<T.height;y+=k)for(let x=k/2;x<T.width;x+=k)if(g[((y|0)*T.width+(x|0))*4+3]>120)kal.push([x,y]);top_=kal.length;PR=[]};
/* bir yonga kopar: x,y taş tuvali içinde */
const kop=(x,y,r,z)=>{const P=[],n=11,a0=Math.random()*TAU;for(let i=0;i<n;i++){const a=a0+i/n*TAU,q=r*(.78+Math.random()*.36);P.push([x+Math.cos(a)*q*1.12,y+Math.sin(a)*q])}
 const s=document.createElement('canvas'),b=Math.ceil(r*2.6);s.width=s.height=b;const c=s.getContext('2d');c.translate(b/2-x,b/2-y);const yol2=k=>{k.beginPath();P.forEach((p,i)=>i?k.lineTo(...p):k.moveTo(...p));k.closePath()};yol2(c);c.clip();c.drawImage(T,0,0);PR.push({s,x,y,r,z,vx:(x-T.width/2)/T.width*260+(Math.random()-.5)*90,vy:-120-Math.random()*90,w:(Math.random()-.5)*7});
 tx.save();tx.globalCompositeOperation='source-atop';yol2(tx);tx.lineWidth=5;tx.strokeStyle='rgba(225,230,245,.42)';tx.stroke();tx.restore();
 tx.save();tx.globalCompositeOperation='destination-out';yol2(tx);tx.fill();tx.restore();
 kal=kal.filter(q=>Math.hypot((q[0]-x)/1.1,q[1]-y)>r*.93)};
BT.addEventListener('click',e=>{if(!T||hal===2)return;const b=C.getBoundingClientRect(),d=C.width/b.width;let x=(e.clientX-b.left-R.x)*d,y=(e.clientY-b.top-R.y)*d;if(!e.detail||x<-30*d||y<-30*d||x>T.width+30*d||y>T.height+30*d){const q=kal[Math.random()*kal.length|0]||[0,0];x=q[0];y=q[1]}
 const z=performance.now();hal=1;kop(x,y,52*d,z);ses();navigator.vibrate?.(12);zb=z;const o=kal.length/top_;
 if(o<.22){hal=2;kal.slice().forEach((q,i)=>i%5===0&&kop(q[0],q[1],30*d,z+i*9));kal=[];tx.clearRect(0,0,T.width,T.height);yaz('Bu bıçak gerçek. Teotihuacán’da bulundu, bugün oradaki müzede duruyor.');YN.hidden=false}
 else yaz(o>.6?'Güzel. Kenarlardan devam et.':'Altından bir şey görünüyor. Kalan parçaları da kopar.')});
const bas2=()=>{hal=0;on='';YN.hidden=true;yaz(ILK)};YN.addEventListener('click',bas2);
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!TS.naturalWidth||!BC.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h;if(hal<2)hal=0;kur(W,H,d);if(hal===2)tx.clearRect(0,0,T.width,T.height)}
 const c=c2;c.setTransform(d,0,0,d,0,0);c.fillStyle="#f08d7e";c.fillRect(0,0,W,H);const sa=Math.exp(-(z-zb)/70)*3,sx=hal===1?Math.sin(z/9)*sa:0;
 const bh=R.h*.90,bw=bh*BC.naturalWidth/BC.naturalHeight,bx=R.x+R.w*.5-bw/2,by=R.y+R.h*.05;
 c.fillStyle='rgba(60,14,16,.20)';c.beginPath();c.ellipse(R.x+R.w*.52,R.y+R.h*1.0,R.w*(hal===2?.2:.42),R.h*.028,0,0,TAU);c.fill();
 if(hal)c.drawImage(BC,bx+sx,by,bw,bh);c.drawImage(T,R.x+sx,R.y,R.w,R.h);
 PR=PR.filter(p=>z-p.z<1500);for(const p of PR){const t=Math.max(0,(z-p.z)/1000),b=p.s.width/d;c.save();c.translate(R.x+p.x/d+p.vx*t,R.y+p.y/d+p.vy*t+620*t*t);c.rotate(p.w*t);c.globalAlpha=1-kad(.9,1.5,t);c.drawImage(p.s,-b/2,-b/2,b,b);c.restore()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&hal===2)bas2()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
