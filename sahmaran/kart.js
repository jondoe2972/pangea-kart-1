'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Mardin’de satılan camaltı Şahmaran resimleri (kapak ve renkli sayfalar)", "Oystercard, Wikimedia Commons, CC BY-SA 4.0"], ["Taze bal peteği", "Vraj Acharya, Wikimedia Commons, CC BY-SA 4.0"], ["Avanos’ta Alaaddin Hamamı", "DiliyaKhazigalievaGul, Wikimedia Commons, CC BY-SA 4.0"], ["Su pitonunun pulları", "Ethmostigmus, Wikimedia Commons, CC BY-SA 4.0"], ["Tarsus’ta Yeni Hamam’ın kubbeleri", "Dosseman, Wikimedia Commons, CC BY-SA 4.0"], ["Yılankale, Ceyhan", "Dosseman, Wikimedia Commons, CC BY-SA 4.0"]],OY=5,NOT='Şahmaran masalının pek çok anlatımı var. Burada en yaygın olanlardan biri anlatılıyor. Renkli sayfalardaki resimlerin çevresi, camın kendi rengiyle sürdürüldü. Bal, hamam ve yılan fotoğrafları masalı canlandırmak için seçildi, masalın geçtiği yerler değildir.';
const S=[
['kapak','<h1 aria-label="Şahmaran">'+[...'Şahmaran'].map((c,i)=>`<i style="--n:${i}">${c}</i>`).join('')+'</h1><div class="alt"><p>Anadolu’nun en ünlü masallarından birinin kahramanı olan, yarısı kadın yarısı yılan bir kraliçedir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['ad','<h2>Adı “yılanların şahı” demek</h2><p>Farsçada şah hükümdar, maran ise yılanlar anlamına gelir.</p><p>Yüzü bir kadın, gövdesi bir yılandır. Kuyruğunun ucunda <b>ikinci bir baş</b> vardır. Resimlerde iki başı da taçlıdır.</p>','a',''],
['bal','<h2>Her şey bal dolu bir kuyuyla başladı</h2><p>Yoksul genç Cemşab bu kuyuyu arkadaşlarıyla buldu. Balı çıkarmak için aşağı o indi.</p><p>Arkadaşları daha çok pay almak istedi ve <b>onu kuyuda bırakıp kaçtı.</b></p>','a',''],
['bahce','<h2>Kuyunun dibinde gizli bir bahçe vardı</h2><p>Cemşab duvardaki bir delikten ışık sızdığını gördü. Deliği bıçağıyla büyüttü ve öbür tarafa geçti.</p><p>Yüzlerce yılanın ortasında <b>Şahmaran</b> tahtında oturuyordu. Ona korkmamasını söyledi.</p>','a',''],
['soz','<h2>Ondan tek bir söz istedi</h2><p>Şahmaran onu yıllarca konuk etti ve <b>şifalı otların sırlarını</b> öğretti.</p><p>Cemşab ailesini özleyince gitmesine izin verdi. Karşılığında, yerini kimseye söylemeyeceğine dair söz aldı.</p>','a',''],
['oyun','','karar',''],
['hamam','<h2>Sırrını su ele verdi</h2><p>Masala göre Şahmaran’ı gören kişinin derisinde suya girince pullar belirir. Vezir bu yüzden herkesi hamama soktu.</p><p>Cemşab yıkanırken <b>pulları göründü.</b> Zorlanınca kuyunun yerini gösterdi.</p>','a',''],
['son','<h2>Ölürken bile onu korudu</h2><p>Şahmaran, kaynatıldığı ilk suyu içmemesi için Cemşab’ı uyardı. O suyu vezir içti ve öldü.</p><p>Padişah iyileşti. İkinci suyu içen Cemşab’a ise <b>Şahmaran’ın bütün bilgisi geçti.</b> O artık büyük bir hekimdi.</p>','a',''],
['tarsus','<h2>Yılanlar öldüğünü bilmiyor</h2><p>Tarsus’ta anlatılana göre yılanlar bu ölümden hâlâ habersiz. Öğrendikleri gün <b>şehri basacaklar.</b></p><p>Tarsus’ta onun adını taşıyan eski bir hamam var. Halk, masalın sonunun orada geçtiğini söyler.</p>','a',''],
['kale','<h2>Birçok şehir onu sahiplenir</h2><p>Adana Ceyhan’daki bu kalenin adı <b>Yılankale.</b> Şahmaran’ın burada yaşadığı da anlatılır.</p><p>Tarsus’un ve Mardin’in de kendi anlatımları var. Yılanlar şahı İran ve Özbek masallarında da geçer.</p>','a',''],
['usta','<h2>Resmi cama tersten yapılır</h2><p>Mardin’de ustalar onu hâlâ elle çiziyor. Camın arkasına önce siyah çizgiler, sonra renkler sürülür. <b>Zemin en son boyanır.</b></p><p>Eve uğur ve bolluk getirdiği söylenir, bu yüzden duvara asılır.</p>','a',''],
['eski','<h2>Binbir Gece Masalları’nda da var</h2><p>Orada çok benzer bir masal anlatılır. Yılanların kraliçesinin adı <b>Yemliha’dır.</b></p><p>1400’lerde Musa Abdi adlı bir şair bu masalı Türkçe bir şiir kitabına dönüştürdü.</p>','a','sari'],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Gerçekten yaşadı mı?</dt><dd>Hayır. O bir masal kahramanıdır.</dd></div><div><dt>Şahmaran mı, Şahmeran mı?</dt><dd>İkisi de kullanılır.</dd></div><div><dt>Hep kadın mıdır?</dt><dd>Hayır. Bazı anlatımlarda yılanların erkek hükümdarıdır.</dd></div><div><dt>Neden iki başı var?</dt><dd>Ustalar kuyruğun ucunu da yılan başı olarak çizer. Bunun kesin bir açıklaması bilinmiyor.</dd></div></dl>','u',''],
['bitis','<h2>Bugün Mardin’in duvarlarında yaşıyor</h2><p>Şahmaran ihanete uğradı ama bilgisini yine de paylaştı. Onu <b>unutulmaz yapan</b> belki de budur.</p><div class="ikili"><button data-git="5">Tekrar karar ver</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: camaltı resimdeki pullar sıra sıra büyüyüp ekranı kaplar, sonra aynı sırayla küçülür */
const RN=[['#174a26','#f0c62e'],['#2f7fd0','#9fd0f5'],['#c4572f','#f2b134'],['#0f6a49','#e8f0dc'],['#7a3f8c','#a9c65a'],['#b81d3c','#f2a7bd'],['#2b5aa8','#f0c62e']];
function kes(z,yeni,e,n,W,H){const s=z.style;if(!yeni){s.setProperty('--k','0');return}s.setProperty('--k',(.35*(1-kad(.55,1,e))).toFixed(3));s.clipPath=e<.5?'inset(0 0 100% 0)':'none'}
const temiz=()=>{};
function pul(c,x,y,g,q,a,b){c.save();c.translate(x,y);c.scale(q,q);const r=g/2;c.beginPath();c.moveTo(-r,-r*.95);c.lineTo(-r,r*.1);c.bezierCurveTo(-r*.95,r*.85,-r*.4,r*1.18,0,r*1.2);c.bezierCurveTo(r*.4,r*1.18,r*.95,r*.85,r,r*.1);c.lineTo(r,-r*.95);c.closePath();c.fillStyle=a;c.fill();c.lineWidth=g*.075;c.strokeStyle='#160709';c.stroke();
 c.beginPath();c.moveTo(-r*.74,r*.12);c.bezierCurveTo(-r*.68,r*.68,-r*.3,r*.92,0,r*.93);c.bezierCurveTo(r*.3,r*.92,r*.68,r*.68,r*.74,r*.12);c.lineWidth=g*.085;c.strokeStyle=b;c.stroke();c.beginPath();c.arc(0,r*.42,g*.075,0,7);c.fillStyle=b;c.fill();c.restore()}
const HP={};function hazPul(g,kk){const a=kk[0]+kk[1]+Math.round(g);if(HP[a])return HP[a];const b=g*1.4,d=Math.min(2,devicePixelRatio||1),c=document.createElement('canvas');c.width=c.height=Math.ceil(b*d);const x=c.getContext('2d');x.scale(d,d);pul(x,b/2,b/2,g,1,kk[0],kk[1]);return HP[a]={c,b}}
function ust(c,e,n,W,H,al=H){if(e<=.004||e>=.996)return;const g=W/5,dy=g*.60,R=Math.ceil(al/dy)+1,K=RN[n%RN.length],K2=RN[(n+3)%RN.length];
 for(let j=R;j>=0;j--)for(let i=0;i<=6;i++){const x=(i-.0)*g+(j%2?g/2:0)-g/2,y=j*dy,d=(1-j/R)*.72+Math.abs(x/W-.5)*.42,t=kos(0,1,(e/.47-d*.62)/.36),u=kos(0,1,((e-.53)/.47-d*.62)/.36),q=(t>=1?1:1-Math.pow(1-t,3)*(1-0)+Math.sin(t*3.14)*.12)*(1-yu(u));if(q<.02)continue;const kk=(j%4===1)?K2:K;const P=hazPul(g*1.02,kk),Q=P.b*q;c.drawImage(P.c,x-Q/2,y-Q/2,Q,Q)}}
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
const KOYU=S.map((_,i)=>i);S.forEach((s,i)=>{if(s[3]==='sari')L[i].z.classList.add('sari')});
/* ---- karar sayfası ---- */
const C=L[OY].m,K=L[OY].t,c2=C.getContext('2d'),BG=new Image();BG.src='sahmaran/oyun.avif';let dal=0,sonC='';
function sec(x,ses){K.dataset.mod=x;if(ses){dal=performance.now();navigator.vibrate?.(12)}}
K.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>sec(b.dataset.c,1));K.querySelectorAll('.yine').forEach(b=>b.onclick=()=>sec('bekle'));sec('bekle');
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2.5,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth)return;const e=dal?(z-dal)/1500:1;if(e>=1)dal=0;const im=w+'x'+h+(e<1?z:'');if(im===sonC)return;sonC=im;if(C.width!==w||C.height!==h){C.width=w;C.height=h}c2.imageSmoothingQuality='high';const s=Math.max(w/BG.naturalWidth,h/BG.naturalHeight);c2.setTransform(1,0,0,1,0,0);c2.drawImage(BG,(w-BG.naturalWidth*s)/2,(h-BG.naturalHeight*s)/2,BG.naturalWidth*s,BG.naturalHeight*s);
 if(e<1){c2.setTransform(d,0,0,d,0,0);c2.save();c2.beginPath();c2.rect(0,0,W,H);c2.clip();ust(c2,e,K.dataset.mod==='sus'?1:5,W,H);c2.restore()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(z){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(z||0);requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
