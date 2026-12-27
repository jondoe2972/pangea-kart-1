'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Işık festivalinde çatı (kapak)", "Robyn Jay from Sydney, Australia, Wikimedia Commons, CC BY-SA 2.0"], ["Havadan görünüş", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["İnşaat, 1965", "Len Stone photograph collection, Wikimedia Commons, CC BY 4.0"], ["Denizden görünüş (oyunda)", "Bengt Nyman from Vaxholm, Sweden, Wikimedia Commons, CC BY 2.0"], ["Çatının karoları", "Jorge Láscar from Melbourne, Australia, Wikimedia Commons, CC BY 2.0"], ["Ana merdiven", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["Çatının yakından görünüşü", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"], ["Çatının beton kaburgaları", "Jorge Láscar from Melbourne, Australia, Wikimedia Commons, CC BY 2.0"], ["Konser salonu", "BennyG3255, Wikimedia Commons, CC BY-SA 4.0"], ["Giriş salonu", "Larry Koester, Wikimedia Commons, CC BY 2.0"], ["Işık festivali", "Robyn Jay from Sydney, Australia, Wikimedia Commons, CC BY-SA 2.0"], ["Limandan görünüş", "Dietmar Rabich, Wikimedia Commons, CC BY-SA 4.0"]],OY=3,NOT='Oyundaki bina gerçek fotoğraf. Çatı parçaları oyun için geçici olarak silindi, sen kurdukça fotoğraftaki hâline dönüyor.';
const S=[
['kapak','<h1><span>Sidney</span><span>Opera</span><span>Binası</span></h1><div class="alt"><p>Çatısının bütün parçaları aynı kürenin dilimleridir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['hava','<h2>Onu çizen kişi Sidney’i hiç görmemişti</h2><p>Bina için açılan yarışmaya 32 ülkeden 233 proje geldi. Kazanan, Danimarkalı mimar <b>Jørn Utzon</b> oldu.</p><p>Çizerken kuş kanatlarından, bulutlardan ve deniz kabuklarından esinlendi. Şehre ilk kez kazandıktan sonra gitti.</p>','a',''],
['insaat','<h2>Çatının nasıl yapılacağını kimse bilmiyordu</h2><p>İnşaat 1959’da, çatı hesabı bitmeden başladı. Ekip yıllarca uğraştı ve <b>en az 12 farklı çatı</b> denedi.</p><p>Çözüm 1961’de bulundu. Bütün parçaları tek bir küreden keseceklerdi.</p>','a',''],
['oyun','','kur',''],
['fayans','<h2>Bir milyondan fazla karo</h2><p>Çatıda tam <b>1.056.006 karo</b> var. Uzaktan bembeyaz görünür ama iki renktir: parlak beyaz ve mat krem.</p><p>Karolar İsveç’te üretildi. Mimarın istediği parlaklığı bulmak üç yıl sürdü.</p>','a',''],
['para','<h2>4 yıl sürecekti, 14 yıl sürdü</h2><p>Bina 7 milyon dolara bitecekti. Sonunda <b>102 milyon dolar</b> harcandı.</p><p>Paranın büyük bölümünü bilet alan halk ödedi. Devlet bu bina için özel bir piyango çekilişi düzenledi.</p>','a',''],
['utzon','<h2>Mimarı bittiğini hiç görmedi</h2><p>Yeni hükûmetle para ve tasarım yüzünden kavga eden Utzon, 1966’da işi bırakıp ülkesine döndü. <b>Avustralya’ya bir daha gitmedi.</b></p><p>1973’teki açılışa da katılmadı. Ama 2003’te mimarlığın en büyük ödülünü bu eseriyle aldı.</p>','a',''],
['robeson','<h2>İlk konser inşaatta verildi</h2><p>1960’ta ünlü şarkıcı <b>Paul Robeson</b> inşaata geldi ve iskeleye tırmandı.</p><p>Öğle yemeğini yiyen işçilere şarkı söyledi. Bina açılmadan 13 yıl önce ilk sanatçısını böyle ağırladı.</p>','a',''],
['salon','<h2>En büyük salonu 2.679 kişilik</h2><p>Arkada görünen dev orgun <b>10.000’den fazla borusu</b> var.</p><p>Binada tek salon yok. Opera, tiyatro, bale ve konser için ayrı sahnelerde yılda 1.800’den fazla gösteri yapılıyor.</p>','a',''],
['tavuk','<h2>Sahneden tavuk düştü</h2><p>1980’lerde bir operada sahneye canlı tavuklar çıkarıldı. Biri yürüyüp <b>aşağıdaki çellocunun üstüne</b> düştü.</p><p>O günden sonra müzisyenlerin üstüne koruyucu bir ağ gerildi.</p>','a',''],
['gece','<h2>Geceleri dev bir ekrana dönüşür</h2><p>Her yıl düzenlenen ışık festivalinde çatıya <b>hareketli resimler</b> yansıtılır.</p><p>Gördüğün desenlerde bir damla boya yok. Hepsi yalnız ışık.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>İçi gezilebilir mi?</dt><dd>Evet. Her yıl yaklaşık 350.000 kişi rehberle geziyor.</dd></div><div><dt>Ne kadar yüksek?</dt><dd>67 metre. 22 katlı bir bina kadar.</dd></div><div><dt>Yazın nasıl serinliyor?</dt><dd>Limandan çekilen deniz suyuyla. Suyu taşıyan borular 35 kilometre uzunluğunda.</dd></div><div><dt>Yalnız opera mı izleniyor?</dt><dd>Hayır. Arnold Schwarzenegger bile son vücut geliştirme şampiyonluğunu 1980’de burada kazandı.</dd></div></dl>','u','pem'],
['bitis','<h2>On yıl geç bitti, bir ülkenin simgesi oldu</h2><p>2007’de Dünya Mirası Listesi’ne girdi. <b>Utzon bu haberi hayattayken aldı.</b> Bugün binaya her yıl 10 milyondan fazla insan geliyor.</p><div class="ikili"><button data-git="3">Çatıyı kur</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: kadife sahne perdesi yanlardan kapanır, sonra yukarı toplanır */
const TAU=Math.PI*2,PER=document.createElement('canvas');PER.width=560;PER.height=420;{const c=PER.getContext('2d'),d=c.createImageData(560,420),D=d.data;let r=7;const rs=()=>(r=(r*16807)%2147483647)/2147483647;
 for(let x=0;x<560;x++){const u=x/560,f=u*8.5+.32*Math.sin(u*21)+.2*Math.sin(u*47+1);for(let y=0;y<420;y++){const v=y/420,p=(f+.05*Math.sin(v*5+x*.03))%1,l=Math.pow(Math.sin(p*Math.PI),1.35),pr=Math.pow(Math.max(0,Math.sin((p+.13)*Math.PI)),14),n=(rs()-.5)*9,a=.17+.83*l,k=(y*560+x)*4;D[k]=196*a+58*pr+n+6;D[k+1]=16*a+48*pr+n*.5;D[k+2]=92*a+60*pr+n*.8+4;D[k+3]=255}}c.putImageData(d,0,0)}
const DL=5,evre=e=>[kad(0,.44,e),kad(.50,1,e)];
const kenar=(q,W,H)=>{const y=H*(1.10-1.32*q),A=H*(.03+.055*Math.sin(Math.min(1,q*1.25)*Math.PI));return[y,A]};
/* fistolu alt kenar: soldan sağa ya da sağdan sola */
const fisto=(W,y,A,ters)=>{let s='';for(let i=0;i<DL;i++){const a=ters?W-(i*W/DL):i*W/DL,b=ters?W-((i+1)*W/DL):(i+1)*W/DL;s+=`Q${((a+b)/2).toFixed(1)} ${(y+A).toFixed(1)} ${b.toFixed(1)} ${(y-A*.5).toFixed(1)}`}return s};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.995){s.clipPath='none';return}const[,q]=evre(e);if(q<=0){s.clipPath='inset(0 0 100% 0)';return}const[y,A]=kenar(q,W,H);s.clipPath=`path("M0 ${(y-A*.5).toFixed(1)}${fisto(W,y,A)}L${W} ${H+60}L0 ${H+60}Z")`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.002||e>=.995)return;const[p,q]=evre(e);
 if(q<=0){const w=W*.52*p,dal=Math.sin(e*26)*W*.012*(1-p);for(const s of[0,1]){c.save();if(s){c.translate(W,0);c.scale(-1,1)}const g=c.createLinearGradient(w,0,w+W*.12,0);g.addColorStop(0,'#000a');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(w-2,0,W*.12,H);c.beginPath();c.moveTo(-4,-4);c.lineTo(w,-4);c.bezierCurveTo(w-W*.05*(1-p)+dal,H*.35,w+W*.04*(1-p)+dal,H*.7,w-dal+W*.05*(1-p),H+4);c.lineTo(-4,H+4);c.closePath();c.clip();c.drawImage(PER,0,0,560,420,-6,0,w+W*.06+6,H);c.restore()}
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(20,4,30,${.55*p})`);g.addColorStop(.35,'rgba(20,4,30,0)');g.addColorStop(1,`rgba(20,4,30,${.45*p})`);c.fillStyle=g;c.fillRect(0,0,W,H);return}
 const[y,A]=kenar(q,W,H);c.save();c.shadowColor='#000b';c.shadowBlur=22;c.shadowOffsetY=12;const P=new Path2D(`M0 -10L0 ${y-A*.5}${fisto(W,y,A)}L${W} -10Z`);c.fillStyle='#4a0626';c.fill(P);c.restore();c.save();c.clip(P);
 c.drawImage(PER,0,0,560,420,-W*.03,Math.min(0,y-H*1.02),W*1.06,H*1.10);
 /* toplanan kumaşın yatay kıvrımları */
 const k=Math.min(1,q*2.2);for(let r=0;r<7;r++){const yy=y-(r+.5)*H*.052*(1+r*.12),al=.5*k*(1-r/7);if(al<=0)continue;for(let i=0;i<DL;i++){const a=i*W/DL,b=(i+1)*W/DL,m=(a+b)/2;c.lineCap='round';c.lineWidth=H*.018;c.strokeStyle=`rgba(30,0,18,${al})`;c.beginPath();c.moveTo(a,yy-A*.5);c.quadraticCurveTo(m,yy+A,b,yy-A*.5);c.stroke();c.lineWidth=H*.010;c.strokeStyle=`rgba(255,120,190,${al*.42})`;c.beginPath();c.moveTo(a,yy-A*.5-H*.017);c.quadraticCurveTo(m,yy+A-H*.017,b,yy-A*.5-H*.017);c.stroke()}}
 for(let i=0;i<=DL;i++){const g=c.createLinearGradient(i*W/DL-16,0,i*W/DL+16,0);g.addColorStop(0,'#0000');g.addColorStop(.5,`rgba(20,0,14,${.6*k})`);g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(i*W/DL-16,0,32,y+A)}
 const g=c.createLinearGradient(0,0,0,Math.max(1,y));g.addColorStop(0,'rgba(20,4,30,.55)');g.addColorStop(.5,'rgba(20,4,30,0)');c.fillStyle=g;c.fillRect(0,0,W,Math.max(0,y));c.restore();
 /* sırma saçak */
 const s=`M0 ${y-A*.5}${fisto(W,y,A)}`;c.lineWidth=5;c.strokeStyle='#ffd7a8';c.stroke(new Path2D(s));c.save();c.setLineDash([2.2,2.4]);c.lineWidth=11;c.strokeStyle='#f0b878';c.translate(0,7);c.stroke(new Path2D(s));c.restore()}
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
/* ---- küreden çatı kurma ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['bos','bina'])(R_[a]=new Image()).src='sidney/'+a+'.webp';
/* çatı parçaları, bina görselinde 0-1 */
const KBK=/*KBK*/[[[0.0564,0.6713],[0.094,0.6672],[0.1391,0.6672],[0.2008,0.6794],[0.218,0.7315],[0.2233,0.7885],[0.2233,0.8373],[0.2143,0.821],[0.2045,0.8064],[0.1398,0.7942],[0.1353,0.8113],[0.1195,0.8096],[0.094,0.7478]],[[0.1842,0.6062],[0.2218,0.6086],[0.2669,0.62],[0.3195,0.642],[0.3346,0.7071],[0.3496,0.7722],[0.3534,0.8454],[0.3436,0.8576],[0.3368,0.8243],[0.2579,0.8153],[0.2489,0.8422],[0.2338,0.8422],[0.218,0.7803],[0.2053,0.7071],[0.1947,0.6501]],[[0.2774,0.515],[0.3195,0.5231],[0.3722,0.5467],[0.4248,0.5793],[0.4699,0.6192],[0.5075,0.6639],[0.5361,0.7071],[0.5278,0.7193],[0.4398,0.8096],[0.3947,0.8552],[0.3647,0.8552],[0.3511,0.8373],[0.3436,0.7641],[0.3271,0.6745],[0.3045,0.5931]],[[0.7459,0.6664],[0.718,0.7315],[0.688,0.8047],[0.6692,0.8438],[0.6504,0.8454],[0.6203,0.8129],[0.5263,0.8308],[0.4398,0.8096],[0.5278,0.7193],[0.5361,0.7071],[0.5752,0.6827],[0.6203,0.6664],[0.6729,0.6591]],[[0.9556,0.7437],[0.9135,0.7803],[0.8684,0.821],[0.8293,0.8674],[0.8105,0.865],[0.7992,0.8373],[0.7504,0.8349],[0.7436,0.8438],[0.7286,0.8438],[0.7105,0.7966],[0.6917,0.7527],[0.7331,0.7592],[0.7797,0.7746],[0.8308,0.7543],[0.891,0.7453]]];
const KU=$('#ku'),yaz=t=>{$('#ps').textContent=t},BASLA=$('#ps').textContent;let on='',kop=[],aci=0,basZ=0;
const SOZ=['Bir dilim yerine oturdu. Dört parça kaldı.','Eğrisi aynı, boyu farklı. Üç parça kaldı.','En büyük parça da aynı küreden çıktı. İki parça kaldı.','Son bir dilim kaldı.','Çatı tamam! Bütün parçalar aynı küreden çıktığı için eğrileri aynı. Böylece hepsini aynı kalıplarla dökebildiler.'];
const ornek=(P,n)=>{const U=[0];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];U.push(U[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const T=U[P.length],o=[];let j=0;for(let i=0;i<n;i++){const s=T*i/n;while(U[j+1]<s)j++;const k=(s-U[j])/(U[j+1]-U[j]||1),a=P[j],b=P[(j+1)%P.length];o.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}return o};
const NN=56;let HD=null;
/* küre üstünde bir nokta: boylam, enlem; kutup biraz öne eğik */
const nok=(b,e)=>{const x=Math.cos(e)*Math.sin(b),y0=Math.sin(e),z0=Math.cos(e)*Math.cos(b),t=.52,r=-.30,y=y0*Math.cos(t)-z0*Math.sin(t),z=y0*Math.sin(t)+z0*Math.cos(t);return[x*Math.cos(r)-y*Math.sin(r),-(x*Math.sin(r)+y*Math.cos(r)),z]};
const dilim=i=>{const w=Math.PI/5.6,b0=(i-2)*w-w/2+aci,b1=b0+w,o=[];for(let j=0;j<=18;j++)o.push(nok(b1-.03,Math.PI/2-.03-j/18*1.75));for(let j=0;j<=6;j++)o.push(nok(b1-.03-(w-.06)*j/6,Math.PI/2-1.78));for(let j=18;j>=0;j--)o.push(nok(b0+.03,Math.PI/2-.03-j/18*1.75));return o};
const yolla=(c,P)=>{c.beginPath();for(const p of P)c.lineTo(p[0],p[1]);c.closePath()};
KU.addEventListener('click',()=>{if(kop.length>=5)return;const z=performance.now();if(kop.length&&z-kop[kop.length-1]<380)return;kop.push(z);const n=kop.length;yaz(SOZ[n-1]);if(n===5){KU.style.pointerEvents='none';$('#ye').hidden=false}});
$('#ye').addEventListener('click',()=>{kop=[];KU.style.pointerEvents='';$('#ye').hidden=true;yaz(BASLA)});
const SIRA=[2,1,3,0,4],YERI=[2,0,1,3,4];/* kaçıncı dokunuşta hangi dilim, hangi çatı */
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.bos.naturalWidth||!R_.bina.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h;HD=null}
 const c=c2,oran=R_.bina.naturalHeight/R_.bina.naturalWidth,BW=Math.max(W,H*.36/oran),BH=BW*oran,X=(W-BW)/2,Y=0;c.setTransform(d,0,0,d,0,0);c.fillStyle='#1c0a2c';c.fillRect(0,0,W,H);c.drawImage(R_.bos,X,Y,BW,BH);
 if(!HD)HD=KBK.map(P=>ornek(P.map(p=>[X+p[0]*BW,Y+p[1]*BH]),NN));
 const yer=i=>YERI[i];/* i. dokunuşun çatısı */
 for(let i=0;i<5;i++){const t=kop[i]?(z-kop[i])/1000:-1,P=HD[yer(i)];if(t<.95){c.save();yolla(c,P);c.fillStyle='#ffffff1c';c.fill();c.setLineDash([5,5]);c.lineWidth=1.6;c.strokeStyle=i===kop.length?'#fff':'#ffffffb0';c.stroke();c.restore()}}
 for(let i=0;i<kop.length;i++){const t=(z-kop[i])/1000;if(t<.9)continue;c.save();yolla(c,HD[yer(i)]);c.clip();c.globalAlpha=Math.min(1,(t-.9)/.45);c.drawImage(R_.bina,X,Y,BW,BH);c.restore()}
 /* küre */
 const bit=kop.length>=5?kad(.6,1.6,(z-kop[4])/1000):0,Rr=Math.min(W*.27,H*.125)*(1-.12*bit),KX=W/2,KY=H*.545,sek=kop.length<5?1+.012*Math.sin(z/420):1,R=Rr*sek;aci=0;c.save();c.translate(KX,KY);
 let g=c.createRadialGradient(0,R*1.08,2,0,R*1.08,R);g.addColorStop(0,'#000a');g.addColorStop(1,'#0000');c.save();c.scale(1,.22);c.translate(0,R*3.95);c.fillStyle=g;c.fillRect(-R*1.2,-R,R*2.4,R*3.2);c.restore();
 c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();g=c.createRadialGradient(-R*.38,-R*.46,R*.06,0,0,R*1.12);g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#f1e9e4');g.addColorStop(.82,'#a995ad');g.addColorStop(1,'#5a3f6b');c.fillStyle=g;c.fillRect(-R,-R,R*2,R*2);
 /* karo derzleri */
 c.lineWidth=.8;c.strokeStyle='#6b51782e';for(let b=-13;b<=13;b++){c.beginPath();for(let j=0;j<=30;j++){const p=nok(b*Math.PI/22,Math.PI/2-j/30*2.6);if(p[2]<0){c.stroke();c.beginPath();continue}c.lineTo(p[0]*R,p[1]*R)}c.stroke()}
 for(let e=1;e<13;e++){c.beginPath();for(let j=0;j<=104;j++){const b=-Math.PI/2+j/104*Math.PI,p=nok(b,Math.PI/2-e*.2+(j%4<2?j%2:2-j%2)*.035);if(p[2]<0){c.stroke();c.beginPath();continue}c.lineTo(p[0]*R,p[1]*R)}c.stroke()}
 for(let i=0;i<5;i++){const P=dilim(SIRA[i]).map(p=>[p[0]*R,p[1]*R]);if(kop[i]){yolla(c,P);g=c.createRadialGradient(R*.3,R*.4,R*.1,0,0,R*1.1);g.addColorStop(0,'#5b2a6e');g.addColorStop(1,'#1c0a2c');c.fillStyle=g;c.fill();c.lineWidth=2;c.strokeStyle='#fff8';c.stroke()}else if(i===kop.length){yolla(c,P);c.fillStyle=`rgba(255,110,190,${.30+.18*Math.sin(z/300)})`;c.fill();c.lineWidth=2;c.strokeStyle='#ff4fae';c.stroke()}else{yolla(c,P);c.lineWidth=1.2;c.strokeStyle='#8a4a8c66';c.stroke()}}
 c.restore();c.restore();
 /* uçan dilim */
 for(let i=0;i<kop.length;i++){const t=(z-kop[i])/1000;if(t>1.35)continue;const A=ornek(dilim(SIRA[i]).map(p=>[KX+p[0]*R,KY+p[1]*R]),NN),B=HD[yer(i)],k=kad(.08,.95,t),yy=Math.sin(k*Math.PI)*H*.035,bu=1+.22*Math.sin(k*Math.PI),mx=A.reduce((s,p,j)=>s+p[0]+(B[j][0]-p[0])*k,0)/NN,my=A.reduce((s,p,j)=>s+p[1]+(B[j][1]-p[1])*k,0)/NN,P=A.map((p,j)=>[mx+(p[0]+(B[j][0]-p[0])*k-mx)*bu,my+(p[1]+(B[j][1]-p[1])*k-my)*bu-yy]);
  c.save();c.globalAlpha=1-Math.max(0,(t-1)/.35);c.save();c.translate(0,10*Math.sin(k*Math.PI)+2);yolla(c,P);c.fillStyle='#0005';c.fill();c.restore();yolla(c,P);g=c.createLinearGradient(mx-60,my-60,mx+60,my+70);g.addColorStop(0,'#fff');g.addColorStop(1,'#d9cbd6');c.fillStyle=g;c.fill();c.clip();c.lineWidth=1;c.strokeStyle='#8a6d8f55';const q=P[0];for(let j=8;j<NN-8;j+=3){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(P[j][0],P[j][1]);c.stroke()}c.restore()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
