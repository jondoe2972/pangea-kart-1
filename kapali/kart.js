'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, lambalar", "Hala Al-Asadi, Unsplash"], ["Çarşının damı", "Aleksandr Galichkin, Unsplash"], ["Pazarlık edilen kilim", "Aslı Yaren Peker Kaya, Unsplash"], ["Kilim dükkânı", "Linus Mimietz, Unsplash"], ["Altınlar", "Aslı Yaren Peker Kaya, Unsplash"], ["Lambacı", "Ashley Trethowan, Unsplash"], ["Halı yığını", "Amir Tohi, Unsplash"], ["Çarşı sokağı", "Linus Mimietz, Unsplash"]],OY=2,NOT='Dükkân, sokak ve kapı sayısı kaynaktan kaynağa biraz değişir. Pazarlıktaki satıcı ve fiyatlar oyun için uyduruldu, fiyat her oyunda yeniden belirlenir. Kapaktaki lambaların sönük hâli aynı fotoğrafın karartılmışıdır.';
const S=[
['kapak','<h1>Kapalıçarşı</h1><p>Kapalıçarşı, dünyanın en eski ve en büyük kapalı çarşılarından biridir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#090e2cf2 78%)'],
['cati','<svg id="kub" viewBox="0 0 1080 2340" aria-hidden="true"><path pathLength="1" d="M232 598 H838 V1000 H222 Z"/></svg><div class="alt"><h2>Çatısının altında bir şehir var</h2><p>Yaklaşık 4.000 dükkân ve 60’tan fazla sokak aynı çatının altındadır. İçeri 22 kapıdan girilir.</p><p>Ortadaki gri kubbeler en eski bölümdür. Fatih Sultan Mehmed burayı İstanbul’u aldıktan birkaç yıl sonra yaptırdı. Çarşı bu yapının çevresinde büyüdü.</p></div>','x','none'],
['','','a',''],
['dolap','<h2>Dükkânlar eskiden dolaptı</h2><p>Eski çarşıda vitrin yoktu. Duvar boyunca dolaplar dizilirdi. Satıcı dolabın önündeki sedirde oturur, müşterisini de yanına oturturdu.</p><p>Aynı işi yapanlar aynı sokakta toplanırdı. Kalpakçılar, Aynacılar ve Fesçiler gibi sokak adları o günlerden kaldı.</p>','a','linear-gradient(#0000 45%,#090e2cc8 57%,#090e2cf7 67%)'],
['altin','<h2>Şehrin kasası buradaydı</h2><p>Banka yokken insanlar parasını ve değerli eşyasını çarşının ortasındaki bedestene bırakırdı. Duvarları kalın, pencereleri az, kapıları demirdendi.</p><p>1701 yangını çarşının büyük bölümünü yaktı, ama bedesten ayakta kaldı.</p><p>Çarşı bugün de Türkiye’de altın ticaretinin merkezidir.</p>','a','linear-gradient(#0000 45%,#090e2cc8 57%,#090e2cf7 67%)'],
['lamba','<h2>Defalarca yıkıldı, yine açıldı</h2><p>Çarşının ilk sokakları ahşaptı ve sık sık yanıyordu. 1701 yangınından sonra bugünkü taş ve tuğla kemerler yapılmaya başlandı.</p><p>1894 depremi çarşıyı kullanılamaz hâle getirdi. 1954’teki yangın da dükkânların büyük bölümünü yok etti. Çarşı iki seferde de onarılıp yeniden açıldı.</p>','a','linear-gradient(#0000 45%,#090e2cc8 57%,#090e2cf7 67%)'],
['yigin','<div id="yig"><h2><span>Halıyı arala, cevabı oku</span></h2><button type="button" aria-expanded="false"><span>Pazar günü açık mı?</span></button><div><p>Hayır. Çarşı pazar günleri ve dinî bayramlarda kapalıdır.</p></div><button type="button" aria-expanded="false"><span>Günde kaç kişi gelir?</span></button><div><p>Kesin bir sayım yok. Yoğun günlerde yüz binden fazla kişinin geldiği tahmin ediliyor.</p></div><button type="button" aria-expanded="false"><span>Halı ile kilim aynı şey mi?</span></button><div><p>Hayır. Halıda ilmekler tek tek düğümlenir ve yüzeyi tüylüdür. Kilim düz dokunur, incedir ve iki yüzü de kullanılır.</p></div><button type="button" aria-expanded="false"><span>Mısır Çarşısı burası mı?</span></button><div><p>Hayır. Mısır Çarşısı Eminönü’nde, baharatıyla ünlü ayrı bir çarşıdır.</p></div></div>','x','none'],
['sokak','<h2>Kirası Ayasofya’ya giderdi</h2><p>Fatih Sultan Mehmed çarşıyı yalnız alışveriş için kurmadı. Dükkânların kirası Ayasofya’nın bakımına ve giderlerine harcanıyordu.</p><p>Çarşı o günden beri büyüdü. Bugün burada kuyumcular, halıcılar, dericiler ve lambacılar yan yana çalışıyor.</p><div class="ikili"><button data-git="2">Yeniden pazarlık et</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#090e2cb0,#0000 15%,#0000 42%,#090e2cf7 66%)']];
/* geçiş: rulo hâlindeki kilim yukarıdan aşağı açılır */
const RU=new Image;RU.src='kapali/rulo.avif';
const rul=(e,H)=>{const r=Math.min(58,H*.07);return[r,-2*r+(H+2.6*r)*(e<0?0:e)]};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.4);return}const[r,y]=rul(e,H);z.style.clipPath=`inset(0 0 ${Math.max(0,H-y-r).toFixed(1)}px 0)`}
function ust(c,e,n,W,H){if(e<=0||e>=1)return;const[r,y]=rul(e,H),N=22,iw=RU.naturalWidth,ih=RU.naturalHeight,k=iw?W/iw:1,sh=c.createLinearGradient(0,y+2*r-6,0,y+2*r+70);sh.addColorStop(0,'#000c');sh.addColorStop(1,'#0000');c.fillStyle=sh;c.fillRect(0,y+2*r-6,W,76);
 if(iw)for(let i=0;i<N;i++){const a=Math.acos(1-2*i/N),b=Math.acos(1-2*(i+1)/N),t=((y*1+a*r)/k%ih+ih)%ih,h=Math.min((b-a)*r/k,ih-t);c.drawImage(RU,0,t,iw,Math.max(1,h),0,y+2*r*i/N-.5,W,2*r/N+1)}
 const g=c.createLinearGradient(0,y,0,y+2*r);g.addColorStop(0,'#000b');g.addColorStop(.28,'#0000');g.addColorStop(.42,'#ffffff3d');g.addColorStop(.6,'#0000');g.addColorStop(1,'#000d');c.fillStyle=g;c.fillRect(0,y,W,2*r)}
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
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);if(L[s+1])L[s+1].t.querySelectorAll('img').forEach(r=>r.decode?.().catch(()=>{}))}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* kartların ortak araçları: ses, nota, webgl, boyut */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let SE=null,HS=null;const ses=()=>{if(SE){SE.resume?.();return SE}try{SE=new(window.AudioContext||webkitAudioContext);const n=SE.sampleRate*2,b=SE.createBuffer(1,n,SE.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const q=SE.createBufferSource(),f=SE.createBiquadFilter();HS=SE.createGain();q.buffer=b;q.loop=true;f.type='bandpass';f.frequency.value=2600;f.Q.value=.7;HS.gain.value=0;q.connect(f).connect(HS).connect(SE.destination);q.start()}catch(e){}return SE};
function nota(f,g,s,t0=0,tip='sine',f1){if(!SE)return;const t=SE.currentTime+t0,o=SE.createOscillator(),k=SE.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+s*.7);k.gain.setValueAtTime(1e-4,t);k.gain.exponentialRampToValueAtTime(g,t+.012);k.gain.exponentialRampToValueAtTime(1e-4,t+s);o.connect(k).connect(SE.destination);o.start(t);o.stop(t+s+.03)}
/* küçük webgl yardımcısı: bir parça gölgelendirici, adları hazır */
function gl_(cv,fs,ek){const g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g)return null;const T={g,u:{},hz:0,D:[]};
 T.kur=()=>{T.hz=0;const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,'precision highp float;'+fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(h));g.attachShader(pr,h)}g.linkProgram(pr);g.useProgram(pr);T.u={};for(let i=0,c=g.getProgramParameter(pr,g.ACTIVE_UNIFORMS)||0;i<c;i++){const a=g.getActiveUniform(pr,i).name;T.u[a]=g.getUniformLocation(pr,a)}
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);ek?.(g,T.u);T.D.forEach(yuk)};
 const yuk=([i,m,pow,pre])=>{if(!m.naturalWidth||g.isContextLost())return;const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(pow)g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,pow?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);const w=pow===2?g.MIRRORED_REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);T.hz++};
 T.doku=(i,src,pow,pre)=>{const m=new Image,d=[i,m,pow,pre];T.D.push(d);m.onload=()=>yuk(d);m.src=src};
 // ekran kartı görüntüyü bırakırsa (arka plana atılınca olur) kendini yeniden kurar
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();T.hz=0});cv.addEventListener('webglcontextrestored',()=>T.kur());T.kur();return T}
const boyut=(cv,W,H,d)=>{const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return[w,h]};
const sap=(W,H)=>{const s=Math.max(W/1080,H/2340);return[u=>(u-.5)*1080*s+W/2,v=>(v-.5)*2340*s+H/2,1080*s,2340*s]};
const yol_yer=e=>{const r=yol.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
/* dokunma: kaydırma değilse çağırır */
const dokun=(sayfa,f)=>{let b=null;yol.addEventListener('pointerdown',e=>{b=Math.abs(KB.p-sayfa)<.02?[...yol_yer(e),performance.now()]:null});yol.addEventListener('pointerup',e=>{if(!b)return;const[x,y]=yol_yer(e);if(Math.hypot(x-b[0],y-b[1])<12&&performance.now()-b[2]<600)f(x,y);b=null});yol.addEventListener('pointercancel',()=>{b=null})};
/*+ortak2*/
/* oyun: satıcı fiyat söyler, sen teklif verirsin; kilim her indirimde biraz daha açılır */
const K=L[OY].t,C=L[OY].m,U=KB.u={mod:'bekle'},SZ=$('#soz'),FY=$('#fy'),TK=$('#tek'),KY=$('#kay'),AL=$('#al'),VR=$('#ver'),GT=$('#git');
const mod=m=>{U.mod=m;K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':'';if(o)KB.git(OY)};
const tl=n=>n.toLocaleString('tr-TR'),ILK=12000,KL=document.createElement('div'),RL=document.createElement('div');KL.id='kil';RL.id='rul';C.style.display='none';C.after(KL,RL);
const ac_=h=>{KL.style.height=RL.style.top=h+'cqh';RL.style.backgroundPosition=`0 0,0 ${-h*9}px`};
const yer=()=>{U.mod==='bekle'?ac_(56):U.mod==='bitti'?ac_(U.p?58:14):ac_(24+22*sin(0,1,(ILK-U.p)/(ILK*.5)))};
let SO=-1;const sec=a=>{let i;do i=Math.floor(Math.random()*a.length);while(i===SO&&a.length>1);SO=i;return a[i]},de=s=>{SZ.textContent='“'+s+'”'};
const cin=(...f)=>f.forEach((q,i)=>nota(q,.05,.5,i*.07));
function goster(){FY.textContent=tl(U.p)+' lira';KY.max=U.p;if(+KY.value>U.p)KY.value=U.p;KY.oninput();yer()}
KY.oninput=()=>{const v=+KY.value;TK.textContent=tl(v)+' lira';KY.style.setProperty('--d',((v-KY.min)/(KY.max-KY.min)*100||0)+'%')};
function basla(){ses();U.p=ILK;U.dip=Math.round(ILK*(.44+Math.random()*.16)/100)*100;U.sabir=4;U.tur=0;U.kalk=0;U.ver=0;U.dt=0;VR.disabled=false;GT.textContent='Kalk git';KY.value=6000;de('Hoş geldin! Bu kilim el emeği. Sana 12.000 lira olur.');mod('oyna');goster()}
VR.onclick=()=>{const o=+KY.value;U.tur++;if(o>=U.p)return anlas(U.p);
 if(o<U.dip*.6){U.sabir-=2;U.ver=o;cin(196,185);if(U.sabir>0)de(sec(['Bu paraya ipini bile alamam!','Şaka yapıyorsun herhâlde. Bu el dokuması.','O fiyata makine halısı bile yok.']))}
 else{U.sabir--;const yuk=o>U.ver;U.ver=Math.max(o,U.ver);if(o>=U.dip&&(o>=U.p*.92||U.tur>1&&o>=U.dip*1.12))return anlas(o);
  const y=Math.max(U.dip,o,Math.round((U.p-(U.p-Math.max(o,U.dip))*(yuk?.34+Math.random()*.2:.12))/100)*100),d=U.p-y;U.p=y;cin(523,659);
  if(U.sabir>0)de(d<=100?'Kardeşim, bundan aşağısı beni kurtarmaz.':sec([`Hadi senin için ${tl(y)} lira olsun.`,`Biraz da sen çık. ${tl(y)} lira diyelim.`,`Çayını iç, düşün. ${tl(y)} liraya bırakırım.`,`Siftah senden olsun, ${tl(y)} lira.`]))}
 if(U.sabir<=0){VR.disabled=true;de(`Son fiyatım ${tl(U.p)} lira. Altına inmem.`)}goster()};
AL.onclick=()=>anlas(U.p);
GT.onclick=()=>{if(!U.kalk&&U.tur>0){U.kalk=1;U.p=Math.max(U.dip,Math.round((U.p-(U.p-U.dip)*(.55+Math.random()*.45))/100)*100);VR.disabled=true;de(`Dur, nereye gidiyorsun? ${tl(U.p)} lira, son!`);GT.textContent='Yine de git';cin(659,784,988);goster()}
 else{U.p=0;bitti()}};
function anlas(f){U.p=f;cin(523,659,784,1047);bitti()}
function bitti(){const y=U.p?Math.round((1-U.p/ILK)*100):0;U.y=y;$('#yuz').textContent=U.p?'%'+y:'Eli boş';$('#sz').textContent=U.p?`12.000 liralık kilimi ${tl(U.p)} liraya aldın. `+(U.p<=U.dip*1.04?'Satıcının inebileceği en düşük fiyatı buldun.':`Satıcı ${tl(U.dip)} liraya kadar inebilirdi.`)+(U.kalk?' Kalkıp gidince fiyatın düştüğünü gördün.':' Bir dahaki sefere kalkıp gitmeyi de dene.'):`Satıcı arkandan seslenmedi. Kilimi ${tl(U.dip)} liraya kadar indirebilirdin.`;$('.paylas',K).style.display=U.p?'':'none';mod('bitti');yer()}
KB.gec=()=>{if(U.mod!=='oyna')return false;bitti();return true};
$('#bas').onclick=basla;$('.baska',K).onclick=basla;
$('.paylas',K).onclick=async()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),al=s=>new Promise(r=>{const m=new Image;m.onload=()=>r(m);m.onerror=()=>r(null);m.src=s}),m=await al('kapali/hali.avif');await document.fonts.load('400 200px "Rakkas"','%4ı');x.fillStyle='#090e2c';x.fillRect(0,0,1080,1920);if(m)x.drawImage(m,0,-520);ust(x,(1130+0)/(1920+2.6*58)+.055,OY,1080,1920);x.fillStyle='#090e2c';x.fillRect(0,1230,1080,690);
 x.textAlign='center';x.fillStyle='#5ff0dc';x.font='400 330px "Rakkas"';x.fillText('%'+U.y,540,1530);x.fillStyle='#fff';x.font='400 60px "Rakkas"';x.fillText(`12.000 liralık kilimi ${tl(U.p)} liraya aldım`,540,1660);x.fillStyle='#c4caf2';x.font='700 46px "Reddit Sans"';x.fillText('Sen kaça indirebilirsin?',540,1780);KB.paylas(c,{dosya:'kapalicarsi-pazarlik',metin:`Kapalıçarşı’da kilimi yüzde ${U.y} ucuza aldım. Sen kaça indirebilirsin?`,alt:`Yüzde ${U.y} indirim`})};
/* kapak: karanlıkta lambalar tek tek yanar, dokunulan yerden yeniden yayılır */
const LK=document.createElement('canvas');LK.className='tuv';L[0].m.after(LK);const MS=document.createElement('canvas');MS.width=138;MS.height=299;const PR=new Image;PR.src='kapali/isik.avif';
const LB=[[17,25,38],[100,25,40],[100,95,46],[165,75,34],[165,10,30],[208,25,18],[232,60,18],[265,22,30],[33,178,36],[47,233,24],[97,268,23],[140,248,25],[197,214,23],[250,208,27],[258,250,25],[60,360,30],[88,320,21],[129,312,27],[165,297,23],[150,392,28],[181,378,30]].map(([x,y,r])=>({x:x/276,y:y/598,r:r/276,t:1e12,g:0}));let LT=0,LD=1;
function yak_(ox,oy){const n=performance.now()+(ox==null?500:380);LT=n;LD=1;LB.forEach((b,i)=>{const d=ox==null?rast(i*7+3)*2.2:Math.hypot(b.x-ox,(b.y-oy)*2.17)*1.7;b.t=n+d*1e3;b.c=1;if(ox!=null)b.t0=performance.now()})}
dokun(0,(x,y)=>{if(y>yol.clientHeight*.66)return;ses();const[X,Y,sw,sh]=sap(yol.clientWidth,yol.clientHeight),u=(x-X(0))/sw,v=(y-Y(0))/sh;yak_(u,v);const N=[523,587,659,784,880,1047,1175];LB.map(b=>b.t-performance.now()).sort((a,b)=>a-b).forEach((d,i)=>nota(N[(i*3)%7]*(i%4?1:2),.03,.7,d/1e3))});
function lambaCiz(t){if(!PR.naturalWidth)return;let ha=0;const m=MS.getContext('2d');m.globalCompositeOperation='source-over';m.clearRect(0,0,138,299);m.globalCompositeOperation='lighter';for(const b of LB){let g=RM?1:sin(0,1,(t-b.t)/420);if(b.t0&&t<b.t)g=1-sin(0,1,(t-b.t0)/300);if(g>0&&g<1)ha=1;if(t<b.t)ha=1;if(g<=0)continue;const ti=t-b.t<700&&t>b.t?.75+.25*Math.sin(t*.09+b.x*40):1;g*=ti;const x=b.x*138,y=b.y*299,r=b.r*138*1.55,G=m.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(255,255,255,${g})`);G.addColorStop(.55,`rgba(255,255,255,${g*.85})`);G.addColorStop(1,'rgba(255,255,255,0)');m.fillStyle=G;m.fillRect(x-r,y-r,2*r,2*r)}
 if(!ha&&!LD)return;LD=ha;const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1);boyut(LK,W,H,d);const c=LK.getContext('2d'),[X,Y,sw,sh]=sap(W,H);c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.imageSmoothingQuality='high';c.drawImage(MS,X(0),Y(0),sw,sh);c.globalCompositeOperation='source-in';c.drawImage(PR,X(0),Y(0),sw,sh)}
addEventListener('resize',()=>{LD=1});PR.onload=()=>{LD=1};
/* halı yığını */
const YG=$('#yig'),DG=[...YG.querySelectorAll('button')],KS=[0,.145,.30,.465,.635,.815];
function yigYer(){const[X,Y,sw,sh]=sap(yol.clientWidth,yol.clientHeight),H=yol.clientHeight,o=Y(0);[YG.querySelector('h2'),...DG].forEach((e,i)=>{const a=i?KS[i]*H:0,b=KS[i+1]*H;e.style.height=(b-a)+'px';e.style.backgroundImage='url(kapali/yigin.avif)';e.style.backgroundSize=`${sw}px ${sh}px`;e.style.backgroundPosition=`${X(0)}px ${o-a}px`});YG.style.background=`url(kapali/yigin.avif) ${X(0)}px ${o}px/${sw}px ${sh}px`}
const arala=(i)=>DG.forEach((b,j)=>{const a=b.nextElementSibling,o=j===i&&!(b.getAttribute('aria-expanded')==='true');b.setAttribute('aria-expanded',o);a.style.height=o?a.firstChild.offsetHeight+'px':'0'});
yigYer();addEventListener('resize',yigYer);DG.forEach((b,i)=>{b.onclick=()=>{arala(i);ses();nota(160,.05,.18,0,'triangle',90)}});
const KU=$('#kub'),kuYer=()=>{const[,,sw,sh]=sap(yol.clientWidth,yol.clientHeight);KU.style.cssText=`width:${sw}px;height:${sh}px;margin:${-sh/2}px 0 0 ${-sw/2}px`};kuYer();addEventListener('resize',kuYer);
hazir=i=>{KU.classList.toggle('c',i===1);if(i===6){arala(-1);setTimeout(()=>{if(KB.p===6)arala(0)},500)}if(i!==OY&&U.mod!=='bekle'){mod('bekle');yer()}};
mod('bekle');yer();yak_();
(function don(t){ciz();if(KB.p<1)lambaCiz(t);requestAnimationFrame(don)})(performance.now());yol.focus({preventScroll:true});
