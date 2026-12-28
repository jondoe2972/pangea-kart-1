'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapaktaki istasyon, 2010", "NASA, telifsiz"], ["İstasyondan gün doğumu", "NASA, telifsiz"], ["Su topuyla oynayan astronot Terry Virts", "NASA, telifsiz"], ["Uyku tulumunda Samantha Cristoforetti", "NASA, telifsiz"], ["Espresso içen Samantha Cristoforetti", "NASA, telifsiz"], ["Film gecesi, 27 Ocak 2024", "NASA, telifsiz"], ["Gece İstanbul, istasyondan", "NASA, telifsiz"], ["Oyundaki Dragon kapsülü", "NASA, telifsiz"], ["Son sayfadaki istasyon, 2021", "NASA, telifsiz"]],OY=7,NOT='Bütün fotoğraflar NASA’dan. Uyku tulumundaki astronot ve oyundaki kapsül kendi fotoğraflarından kesildi. Oyunun arkasındaki Dünya, kapaktaki fotoğraftan bir parça. Bazı fotoğraflar biraz aydınlatıldı, üst ve alt kısımları kendi renkleriyle uzatıldı.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['kapak','<h1>Uluslararası Uzay İstasyonu</h1><div class="alt"><b>Başımızın üstünde, 26 yıldır hiç boş kalmayan bir ev dolaşıyor.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','linear-gradient(#04070f99,#04070f00 34%,#04070f00 62%,#04070fe8 82%)'],
['dogus','<h2>Günde 16 gün doğumu</h2><p>Yerden 400 kilometre yukarıda, saatte 28 bin kilometre hızla uçuyor. Dünya’nın çevresini 90 dakikada dolaşıyor.</p><p>İçindekiler güneşin doğuşunu her gün 16 kez görüyor.</p>','a','linear-gradient(#04070f00 54%,#04070fd0 68%)'],
['su','<h2>Aslında hep düşüyor</h2><p>Orada yerçekimi yok sanılır. Oysa yerdekinin onda dokuzu kadar var.</p><p>İstasyon durmadan düşüyor ama o kadar hızlı ilerliyor ki yere hiç varmıyor. İçindekiler de onunla birlikte düştüğü için havada süzülüyor.</p><p>Su da akmıyor, böyle top oluyor.</p>','a','linear-gradient(#04070fb0,#04070f00 15%),linear-gradient(#04070f00 38%,#04070fe0 51%,#04070f 61%)'],
['acik','<h2>Duvarda uyuyorlar</h2><img class="tulum" src="iss/k-uyku.avif" alt="Uyku tulumunun içinde bir astronot"><p>Burada yukarı da yok, aşağı da.</p><p>Uyku tulumunu duvara bağlayıp içine giriyorlar.</p><p>Bağlamazlarsa uyurken sürüklenip bir yere çarparlar.</p><p>Her gün iki saat de spor yapıyorlar. Yoksa kemikleri zayıflıyor.</p>','x','none'],
['kahve','<h2>Dünkü kahve, yarının kahvesi</h2><p>Ter, nefesteki nem ve idrar toplanıp temizleniyor, yeniden içme suyu oluyor. Suyun yüzde 98’i böyle geri kazanılıyor.</p><p>2015’te istasyona espresso makinesi bile gitti. Uzaydaki ilk fincanı İtalyan astronot Samantha Cristoforetti içti.</p>','a','linear-gradient(#04070fb0,#04070f00 15%),linear-gradient(#04070f00 40%,#04070fe0 53%,#04070f 63%)'],
['film','<h2>Orada bir Türk de yaşadı</h2><p>Alper Gezeravcı 20 Ocak 2024’te istasyona vardı, 18 gün kaldı. Uzaya çıkan ilk Türk oldu.</p><p>Orada 13 deney yaptı. Arada film gecesi de vardı. Turkuaz tişörtlü kişi o.</p>','a','linear-gradient(#04070fb0,#04070f00 15%),linear-gradient(#04070f00 40%,#04070fe0 53%,#04070f 63%)'],
['istanbul','<h2>Burası İstanbul</h2><p>İstasyondan gece böyle görünüyor. Ortadaki karanlık çizgi Boğaz.</p><p>Sen de onu görebilirsin. Gün batımından sonra yıldız gibi parlak, yanıp sönmeyen, gökte hızla ilerleyen bir nokta ararsan büyük ihtimalle odur.</p>','a','linear-gradient(#04070ff2 20%,#04070fc8 38%,#04070f00 58%)'],
['oyunbg','','o','none'],
['son','<h2>Sonu okyanusta</h2><p>İlk parçası 1998’de gitti. Gerisi parça parça taşınıp uzayda birleştirildi. Bugün neredeyse bir futbol sahası boyunda.</p><p>Ama yaşlanıyor. Plana göre 2030’dan sonra bir uzay aracı onu aşağı itecek ve Büyük Okyanus’un en ıssız yerine düşürecek.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#04070f00 46%,#04070fe0 58%,#04070f 68%)']];
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
/* yazı katmanındaki resimler kart açılırken yüklenip çözülür; sayfaya yaklaşınca yeniden çözülür ki hızlı geçişte boş kalmasın */
const ONC=[];sah.querySelectorAll('article img').forEach(x=>{x.decoding='sync';x.fetchPriority='high';const q=new Image;q.fetchPriority='high';q.src=x.src;ONC.push(q);q.decode().catch(()=>{})});
const coz=s=>{for(const i of[s,s+1,s+2,s-1])if(L[i])L[i].t.querySelectorAll('img').forEach(x=>x.decode&&x.decode().catch(()=>{}))};
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);coz(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* geçiş: yeni sayfa Dünya'nın kavisli ufku gibi alttan yükselir; kenarında mavi hava tabakası, üstünde doğan güneş gezer */
const ufuk=(e,W,H)=>{const R=W*1.5,sg=R-Math.sqrt(R*R-W*W*.36),t=yum(e),y=H+4-(H+sg+44)*t;return{R,x:W*(.5+.16*(1-2*t)),y:y+R,ust:y}};
const YZ=Array.from({length:46},(_,i)=>[rast(i*7+1),rast(i*13+2),.5+rast(i*5+3)*1.4,rast(i*3+9)]);
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',Math.min(1,e*2.2));return}z.style.setProperty('--k',0);if(e>.985)return;const u=ufuk(e,W,H);z.style.clipPath=`circle(${u.R.toFixed(1)}px at ${u.x.toFixed(1)}px ${u.y.toFixed(1)}px)`}
function ust(c,e,n,W,H){if(e<.01||e>.985)return;const u=ufuk(e,W,H),g=Math.min(1,e*7)*Math.min(1,(1-e)*9);
/* eski sayfa kararırken yıldızlar */c.save();c.beginPath();c.rect(0,0,W,H);c.moveTo(u.x+u.R,u.y);c.arc(u.x,u.y,u.R,0,6.2832,true);c.closePath();c.clip('evenodd');c.fillStyle='#fff';YZ.forEach(([x,y,r,q])=>{c.globalAlpha=g*Math.min(1,e*2.6)*(.35+.65*q);c.beginPath();c.arc(x*W,y*H,r,0,7);c.fill()});
/* hava tabakası */const hk=100,hq=c.createRadialGradient(u.x,u.y,u.R-4,u.x,u.y,u.R+hk);for(const[o,r]of[[0,'#ffffff'],[.05,'#e8f6ff'],[.12,'#7cc8ffd8'],[.28,'#2a86ff96'],[.55,'#0f45d64a'],[1,'#0a2a9a00']])hq.addColorStop(o,r);c.globalAlpha=g;c.fillStyle=hq;c.fillRect(0,Math.max(0,u.ust-hk-4),W,H);c.restore();
/* güneş */const a=-1.5708+(-.30+.62*e),x=u.x+Math.cos(a)*u.R,y=u.y+Math.sin(a)*u.R,b=.75+.35*Math.sin(e*3.14);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=g;
c.save();c.translate(x,y);c.rotate(a+1.5708);c.scale(1,.17);let q=c.createRadialGradient(0,0,0,0,0,W*.95*b);q.addColorStop(0,'#ffb45af0');q.addColorStop(.35,'#ff5a1f80');q.addColorStop(1,'#ff3a0000');c.fillStyle=q;c.beginPath();c.arc(0,0,W*.95*b,0,7);c.fill();c.restore();
q=c.createRadialGradient(x,y,0,x,y,W*.42*b);q.addColorStop(0,'#fffdf2');q.addColorStop(.13,'#fff3c8');q.addColorStop(.3,'#ffcf7a66');q.addColorStop(1,'#ff7a2000');c.fillStyle=q;c.beginPath();c.arc(x,y,W*.42*b,0,7);c.fill();
c.translate(x,y);for(let i=0;i<12;i++){const l=W*(i%3?.30:.55)*b,h=i%3?1.6:2.6;c.save();c.rotate(i*.5236+e*.5);q=c.createLinearGradient(0,0,l,0);q.addColorStop(0,'#fff6d8');q.addColorStop(1,'#ffd9a000');c.fillStyle=q;c.beginPath();c.moveTo(0,-h);c.lineTo(l,0);c.lineTo(0,h);c.fill();c.restore()}c.restore();c.globalAlpha=1}
/* oyun: kapsül kendi kendine kayarak yaklaşır, parmakla itip halkada tutulur; son anda ortadaysa kenetlenir */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',x:0,y:0,t:0,f:0,ok:false,ic:0};let W=0,H=0,gd=1,tut=null,kir=1,snk=0;const SURE=15,DR=new Image;DR.src='iss/k-dragon.avif';DR.decode().then(()=>kir=1).catch(()=>{});
const DX=.553,DY=.537,DO=820/597;
function mod(m){U.mod=K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':'';kir=1}
KB.gec=()=>{if(U.mod==='oyna'){U.t=0;U.x=U.y=0;mod('bekle');KB.git(OY+1,1);return true}};
K.addEventListener('click',e=>{if(!e.target.closest('.basla,.tekrar'))return;e.stopPropagation();const a=Math.random()*6.28;Object.assign(U,{x:Math.cos(a)*W*.16,y:Math.sin(a)*W*.16,t:0,f:Math.random()*9,ok:false,ic:0});KB.git(OY);mod('oyna')});
const kk=$('#k');kk.addEventListener('pointerdown',e=>{if(U.mod==='oyna'&&!e.target.closest('button'))tut=[e.clientX,e.clientY]});
kk.addEventListener('pointermove',e=>{if(!tut||U.mod!=='oyna')return;U.x=sin(-W*.48,W*.48,U.x+(e.clientX-tut[0])*.8);U.y=sin(-H*.33,H*.4,U.y+(e.clientY-tut[1])*.8);tut=[e.clientX,e.clientY]});for(const a of['pointerup','pointercancel'])addEventListener(a,()=>tut=null);
const HL=()=>W*.17;
function adim(d){U.t+=d;const p=U.t/SURE,h=W*(.07+.085*p),f=U.f;U.x+=(Math.sin(U.t*.83+f)+.7*Math.sin(U.t*1.9+f*2))*h*d;U.y+=(Math.cos(U.t*.71+f*1.7)+.7*Math.sin(U.t*1.6+f*3))*h*d;U.x=sin(-W*.48,W*.48,U.x);U.y=sin(-H*.33,H*.4,U.y);if(Math.hypot(U.x,U.y)<HL()*.55)U.ic+=d;
 if(p>=1){const r=Math.hypot(U.x,U.y);U.ok=r<HL()*.55;U.b=performance.now();U.x0=U.x;U.y0=U.y;$('.sb',K).textContent=U.ok?'Kenetlendi':'Yuvaya oturmadı';$('.sy',K).textContent=U.ok?'Gerçekte bunu çoğu zaman bilgisayar yapıyor. İkisi de saatte 28 bin kilometre hızla giderken birbirine yürüyen bir insandan yavaş yaklaşıyor.':'Biraz yana kaydı, kapsül geri çekildi. Gerçekte de böyle olur, hiza bozulursa durup baştan yaklaşırlar.';mod('son');setTimeout(()=>{if(U.mod==='son')mod('bitti')},900)}}
function oyunCiz(){const s=performance.now(),d=Math.min(.05,(s-snk)/1000);snk=s;if(U.mod==='oyna')adim(d);else if(!kir&&!(U.mod==='son'||U.mod==='bitti'&&s-U.b<2200||U.mod==='bekle'))return;kir=0;const c=ox;c.setTransform(gd,0,0,gd,0,0);c.clearRect(0,0,W,H);const mx=W/2,my=H*(U.mod==='bitti'||U.mod==='bekle'?.33:.40);U.my=U.my==null?my:U.my+(my-U.my)*.14;const M=[mx,U.my];
 let p=U.mod==='bekle'?.55:Math.min(1,U.t/SURE),b=W*(.16+.92*Math.pow(p,2.1)),x=U.x,y=U.y;
 if(U.mod==='bekle'){b=W*.52;x=Math.sin(s/1700)*W*.025;y=Math.cos(s/1300)*W*.02}
 if(U.mod==='son'||U.mod==='bitti'){const q=Math.min(1,(s-U.b)/500);if(U.ok){x=U.x0*(1-q);y=U.y0*(1-q);b*=1+.02*Math.sin(q*3.14)}else{const w=Math.min(1,(s-U.b)/2200);x=U.x0*(1+.4*w);y=U.y0*(1+.4*w);b*=1-.55*yum(w)}}
 if(DR.naturalWidth)c.drawImage(DR,M[0]+x-b*DX,M[1]+y-b*DO*DY,b,b*DO);
 if(U.mod==='bekle')return;const r=HL(),ic=Math.hypot(x,y)<r*.55,bit=U.mod!=='oyna',R=bit?(U.ok?'#7dffb0':'#ff5436'):ic?'#7dffb0':'#ffffff';
 c.strokeStyle='#04070f99';c.lineWidth=8;c.beginPath();c.arc(M[0],M[1],r,0,7);c.stroke();c.strokeStyle=R;c.lineWidth=4;c.beginPath();c.arc(M[0],M[1],r,0,7);c.stroke();c.lineWidth=3;for(let i=0;i<4;i++){const a=i*1.5708,C=Math.cos(a),s_=Math.sin(a);c.beginPath();c.moveTo(M[0]+C*r*1.12,M[1]+s_*r*1.12);c.lineTo(M[0]+C*r*1.42,M[1]+s_*r*1.42);c.stroke()}
 if(!bit){c.fillStyle='#fff';c.textAlign='center';c.font=`700 ${W*.085}px Goldman,sans-serif`;c.shadowColor='#04070f';c.shadowBlur=12;c.fillText(Math.max(0,Math.ceil(60*(1-p)))+' metre',M[0],H*.105);c.shadowBlur=0;
  /* ortası nerede */c.fillStyle=R;c.beginPath();c.arc(M[0]+x,M[1]+y,6,0,7);c.fill();if(!ic){c.strokeStyle='#ffffffaa';c.lineWidth=2;c.setLineDash([3,7]);c.beginPath();c.moveTo(M[0]+x,M[1]+y);c.lineTo(M[0],M[1]);c.stroke();c.setLineDash([])}}
 else if(U.ok){const q=Math.min(1,(s-U.b)/900);c.globalAlpha=1-q;c.strokeStyle='#7dffb0';c.lineWidth=6;c.beginPath();c.arc(M[0],M[1],r*(1+q*1.6),0,7);c.stroke();c.globalAlpha=1}}
function olc(){gd=Math.min(2,devicePixelRatio||1);const w=yol.clientWidth,h=yol.clientHeight;if(U.mod!=='bekle'&&W&&(Math.abs(w-W)>2||Math.abs(h-H)>90))mod('bekle');W=w;H=h;O.width=W*gd;O.height=H*gd;kir=1}
mod('bekle');olc();addEventListener('resize',olc);document.fonts?.ready.then(()=>kir=1);
hazir=s=>{if(U.mod==='oyna'&&s!==OY)mod('bekle');const a=s===3;$('#kapat').style.color=a?'#04070f':'';$('#kapat').style.filter=a?'none':''};
(function don(){ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1)oyunCiz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
