'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Jackie Best, Unsplash"], ["Tırtıl ve dut", "Gorkaazk, Wikimedia Commons, CC BY 3.0"], ["Koza", "David Clode, Unsplash"], ["Krizalit", "Krishna satya 333, Wikimedia Commons, CC BY-SA 4.0"], ["Kelebekler", "David Clode, Unsplash"], ["Tırtıllar", "Kuebi = Armin Kübelbeck, Wikimedia Commons, CC BY-SA 3.0"], ["Koza Han", "Musa Ortaç, Unsplash"], ["Tezgâh", "Sergio Gonzalez, Unsplash"], ["Son sayfa ve geçişteki kumaş", "Jatin Gajjar, Unsplash"]],OY=2,NOT='Oyundaki metre, parmağının çizdiği yolla artar. Bir kozadaki ip kaynaklara göre 600 ile 1.500 metre arasında değişir. Koza ile içinden çıkan krizalit ayrı fotoğraflardır. Geçişteki altın kumaş, son sayfadaki ipeğin rengi değiştirilmiş halidir.';
const S=[
['kapak','<h1>İpekböceği</h1><p>Uçamaz, yemek yiyemez, birkaç gün yaşar. Ama ipi iki kıtayı birbirine bağladı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#071c16f2 78%)'],
['tirtil','<h2>Tek işi yemek</h2><p>Dut yaprağından başka bir şey istemez. Yaklaşık bir ay durmadan yer, derisi dar geldikçe değiştirir.</p><p>Yumurtadan bir iğne ucu kadar çıkar, serçe parmağın kadar olunca yemeyi bırakıp örmeye başlar.</p>','a','linear-gradient(#071c16b0,#0000 15%,#0000 45%,#071c16c8 57%,#071c16f7 67%)'],
['','','a',''],
['kelebek','<h2>Kanadı var, uçamaz</h2><p>İnsan onu 5.000 yıldır en iri koza için seçti. Kelebek de zamanla uçmayı unuttu, doğada tek başına yaşayamaz.</p><p>Ağzı da işe yaramaz. Birkaç günü var: eşini bulur, yüzlerce yumurta bırakır, ölür.</p>','a','linear-gradient(#071c16b0,#0000 15%,#0000 26%,#071c16ea 58%,#071c16fa 80%)'],
['kumas','<h2>İpeğin bedeli</h2><p>Kelebek çıkarken kozayı deler, ip parça parça olur. Bu yüzden kozalar, içindeki daha çıkmadan sıcak suya atılır.</p><p>Bir gömlek için yüzlercesi gerekir. Kelebeğin çıkmasını bekleyen üreticiler de var, ama ipi daha kısa ve mat olur.</p>','a','linear-gradient(#0000 45%,#071c16c8 57%,#071c16f7 67%)'],
['han','<h2>Sır İstanbul<i>’</i>a kaçtı</h2><p>Çin ipeğin nasıl yapıldığını yüzyıllarca sakladı. 550’lerde keşişler yumurtaları İstanbul’a getirdi. Anlatılana göre bastonun içinde.</p><p>Sonra Bursa ipek şehri oldu. Fotoğraftaki Koza Han 1491’de açıldı, dükkânlarında bugün hâlâ ipek satılıyor.</p>','a','linear-gradient(#071c16b0,#0000 15%,#0000 45%,#071c16c8 57%,#071c16f7 67%)'],
['soru','<h2>Bir de bunlar</h2><dl><div><dt>Neden parlar?</dt><dd>Telin kesiti yuvarlak değil, üçgene yakındır. Işığı küçük bir prizma gibi geri verir.</dd></div><div><dt>Sağlam mı?</dt><dd>İncecik ama çok güçlü. Eskiden cerrahlar yarayı ipekle dikerdi.</dd></div><div><dt>En çok kim üretiyor?</dt><dd>Yine Çin. Hemen arkasında Hindistan.</dd></div></dl>','a','linear-gradient(#0000 45%,#071c16c8 57%,#071c16f7 67%)'],
['son','<h2>Bir tırtılın yolu</h2><p>Çin’den Akdeniz’e uzanan yola İpek Yolu dendi. O yoldan kumaşla birlikte kâğıt, baharat ve hastalık da geçti.</p><p>Hepsi, dut yaprağı yiyen bir tırtılın kendine ördüğü evle başladı.</p><div class="ikili"><button data-git="2">Yine çek</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#071c16f7 66%)']];
/* geçiş: ekranın üstünden kayan altın renkli ipek kumaş (ipek fotoğrafı, ince dilimlerle dalgalanır) */
const AL=new Image;AL.src='ipek/altin.avif';let AK=null;
const ik=(t,e,W,H)=>{const E=e*e*(3-2*e);return W*1.42-E*W*1.86+W*.12*Math.sin(t*4.2+e*5)+W*.045*Math.sin(t*9+e*8+1)+(t-.5)*W*.40},ig=(t,e,W)=>W*(.66+.10*Math.sin(t*5+e*4+2));
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.4);return}z.style.zIndex=40;if(e>.985){z.style.clipPath='none';return}const o=[];for(let i=0;i<=30;i++)o.push(`${(ik(i/30,e,W,H)-W*.03).toFixed(1)}px ${(H*i/30).toFixed(1)}px`);z.style.clipPath=`polygon(${o.join()},${W*3}px ${H}px,${W*3}px 0)`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){if(!AL.naturalWidth)return;const w=Math.round(W*1.1),h=Math.round(w*1.6);if(!AK||AK.width!==w){AK=document.createElement('canvas');AK.width=w;AK.height=h;const x=AK.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(AL,0,0,w,h)}const yol_=q=>{c.beginPath();for(let i=0;i<=30;i++){const t=i/30,x=ik(t,e,W,H)-(q?ig(t,e,W):0);i?c.lineTo(x,H*t):c.moveTo(x,0)}};
c.lineJoin='round';for(const[l,a]of[[44,.08],[20,.13],[8,.16]]){c.strokeStyle=`rgba(0,0,0,${a})`;c.lineWidth=l;yol_(0);c.stroke();yol_(1);c.stroke()}
const D=3,dk=D*h/H*.62;for(let y=0;y<H;y+=D){const t=y/H,x=ik(t,e,W,H),g=ig(t,e,W),s=((t*.62+e*.36)%1)*(h-dk-1);if(x<0||x-g>W)continue;c.drawImage(AK,0,s,w,dk+.4,x-g,y,g,D+.6)}
c.lineWidth=2.4;c.strokeStyle='#fff0bd';yol_(0);c.stroke();c.strokeStyle='#8a5a14';yol_(1);c.stroke()}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src){l.m.src=`${KLS}/${l.f}.avif`;l.m.decode?.().catch(()=>{})}const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- kozanın ipini çek; koza inceldikçe içindeki krizalit görünür ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,m:0,g:0,p:null,v:0,son:0,dus:0};let W=0,H=0,gd=1;
const resim=a=>{const i=new Image;i.src=KLS+'/'+a+'.avif';return i},yus=(a,b,x)=>yum(sin(0,1,(x-a)/(b-a))),KZ=resim('koza'),KR=resim('krizalit');const Q=document.createElement('canvas'),qx=Q.getContext('2d'),ME=$('#met');
function mod(m){U.mod=m;K.dataset.mod=m;yol.style.overflowY=m==='oyna'?'hidden':'';yol.style.touchAction=m==='oyna'?'none':''}
function temiz(){qx.setTransform(1,0,0,1,0,0);qx.clearRect(0,0,Q.width,Q.height);qx.setTransform(gd,0,0,gd,0,0);qx.lineCap=qx.lineJoin='round'}
function basla(){temiz();U.m=U.g=0;U.p=U.o=null;U.v=0;U.son=0;U.hh='';U.t0=U.t;mod('oyna')}
KB.gec=()=>{if(U.mod!=='oyna'||U.son)return false;U.m=1000;U.son=.001;U.p=null;return true};
const KY=()=>[W*.5,H*.33];
/* her parmak yolu yan yana akan ince teller bırakır */
function tel(a,b){const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;if(U.o){const[u,v]=U.o,l=Math.hypot(x-u,y-v)||1,nx=-(y-v)/l,ny=(x-u)/l;for(let i=0;i<9;i++){const s=(i-4)*3.1+Math.sin(U.m*.045+i*1.3)*4.6,s0=(i-4)*3.1+Math.sin((U.mo||0)*.045+i*1.3)*4.6,n0=U.n0||[nx,ny],p=.35+.65*Math.pow(.5+.5*Math.sin(U.m*.03+i*.9+Math.atan2(ny,nx)*2),2);qx.strokeStyle=`rgba(${Math.round(196+59*p)},${Math.round(140+98*p)},${Math.round(30+140*p*p)},${.34+.5*p})`;qx.lineWidth=.7+.8*p;qx.beginPath();qx.moveTo(u+n0[0]*s0,v+n0[1]*s0);qx.quadraticCurveTo(a[0]+(n0[0]+nx)*.25*(s0+s),a[1]+(n0[1]+ny)*.25*(s0+s),x+nx*s,y+ny*s);qx.stroke()}U.n0=[nx,ny];U.mo=U.m}U.o=[x,y]}
const nok=e=>{const r=yol.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
yol.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||U.son)return;U.p=nok(e);U.o=null;U.n0=null;try{yol.setPointerCapture(e.pointerId)}catch(_){}});
yol.addEventListener('pointermove',e=>{if(!U.p||U.son)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const n=nok(q),l=Math.hypot(n[0]-U.p[0],n[1]-U.p[1]);if(l<5)continue;U.m=Math.min(1000,U.m+l*62/W);U.v=Math.min(1,U.v+l/160);tel(U.p,n);U.p=n}if(U.m>=1000){U.son=.001;U.p=null;try{navigator.vibrate?.([20,30,60])}catch(_){}}});
for(const q of['pointerup','pointercancel'])yol.addEventListener(q,()=>{U.p=null});
K.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&(b.id==='cekb'||b.matches('.baska')))basla()});
function oyunCiz(){const c=ox,[kx_,ky_]=KY(),f=U.mod==='bekle'?0:U.g/1000,bit=U.mod==='bitti'?1:sin(0,1,U.son/1.1);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const g=c.createRadialGradient(O.width/2,O.height*.33,0,O.width/2,O.height*.33,O.height*.75);g.addColorStop(0,'#1f5b49');g.addColorStop(.5,'#0c2d23');g.addColorStop(1,'#051410');c.fillStyle=g;c.fillRect(0,0,O.width,O.height);c.globalAlpha=1-.45*bit;c.drawImage(Q,0,0);c.globalAlpha=1;c.setTransform(gd,0,0,gd,0,0);
const hh=Math.min(H*.36,W*.78),ww=hh*595/900,sal=.05*Math.sin(U.t*1.5)+U.v*.16*Math.sin(U.t*21);
/* parmağa giden canlı tel */
const uc=U.p;if(uc){const x=kx_+Math.sin(U.t*21)*ww*.2*U.v,y=ky_+hh*.40;for(const[w,a,r]of[[6,.18,'#ffe06b'],[1.6,1,'#fff6cf']]){c.strokeStyle=r;c.lineWidth=w;c.globalAlpha=a;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+uc[0])/2+Math.sin(U.t*17)*8*U.v,(y+uc[1])/2+30*(1-U.v),uc[0],uc[1]);c.stroke()}c.globalAlpha=1}
c.save();c.translate(kx_,ky_-hh*.46);c.rotate(sal);c.translate(0,hh*.46);
/* krizalit: önce gölge gibi, koza açıldıkça kendi rengiyle */
const gor=yus(.22,.62,f);if(KR.naturalWidth&&gor>0){const kh=hh*(.60+.10*yum(bit)),kw=kh*KR.naturalWidth/KR.naturalHeight,z=1+.05*Math.sin(Math.min(1,bit)*Math.PI);c.save();c.globalAlpha=gor;if(bit>0){c.shadowColor='#000a';c.shadowBlur=26*bit;c.shadowOffsetY=18*bit}c.scale(z,z);c.drawImage(KR,-kw/2,-kh/2,kw,kh);c.restore()}
if(KZ.naturalWidth&&bit<1){const s=1-.16*f;c.globalAlpha=(1-.72*yus(.25,1,f))*(1-bit);if(f<.4){c.shadowColor='#000a';c.shadowBlur=26;c.shadowOffsetY=16}c.drawImage(KZ,-ww/2*s,-hh/2*s,ww*s,hh*s)}c.restore();c.globalAlpha=1;
if(U.mod==='oyna'&&U.g>1){const v=c.createLinearGradient(0,0,0,H*.24);v.addColorStop(0,'rgba(7,28,22,.92)');v.addColorStop(1,'rgba(7,28,22,0)');c.fillStyle=v;c.fillRect(0,0,W,H*.24)}}
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;let e=null;if(Q.width&&U.m>0){e=document.createElement('canvas');e.width=Q.width;e.height=Q.height;e.getContext('2d').drawImage(Q,0,0)}for(const q of[O,Q]){q.width=W*gd;q.height=H*gd}temiz();if(e){qx.setTransform(1,0,0,1,0,0);qx.drawImage(e,0,0,Q.width,Q.height);qx.setTransform(gd,0,0,gd,0,0)}}
hazir=i=>{if(i!==OY&&U.mod==='oyna'){temiz();U.m=U.g=U.son=0;U.p=null;mod('bekle')}};
mod('bekle');olc();addEventListener('resize',olc);let once=0;const YZ=[[0,'Çekmeye başla'],[4,'Çek, bitmedi'],[63,'Galata Kulesi’nin boyunu geçti'],[330,'Eyfel Kulesi’ni geçti'],[828,'Dünyanın en yüksek binasını geçti'],[1000,'Koza bitti']];
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1){U.t+=d;U.v=Math.max(0,U.v-d*2.4);if(U.mod==='oyna'){U.g+=(U.m-U.g)*(1-Math.exp(-d*12));if(U.m-U.g<.6)U.g=U.m;let s='';for(const[a,b]of YZ)if(U.g>=a)s=b;const h=Math.round(U.g).toLocaleString('tr-TR')+' m<small>'+s+'</small>';if(h!==U.hh){U.hh=h;ME.innerHTML=h}if(U.son){U.son+=d;if(U.son>1.9)mod('bitti')}else if(U.t-U.t0>40&&U.m>200){U.m=1000;U.son=.001;U.p=null}}
if(Math.abs(KB.p-OY)<.002||!((U.kare=(U.kare||0)+1)&3))oyunCiz()}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
