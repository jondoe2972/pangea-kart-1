'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapaktaki kızıl kanguru", "Dmytro Koplyk, Unsplash"], ["Yeni doğan yavru, renklendirildi", "Ederic Slater, CSIRO, Wikimedia Commons, CC BY 3.0"], ["Kese ağzı, renklendirildi", "Ederic Slater, CSIRO, Wikimedia Commons, CC BY 3.0"], ["Tüyler", "Kiwihug, Unsplash"], ["Keseden bakan yavru", "Nihar Reddy Jangam, Unsplash"], ["Tabela", "Thomas Claeys, Unsplash"], ["Zıplayan kanguru", "Charles J. Sharp, Wikimedia Commons, CC BY-SA 4.0"], ["Boks yapanlar", "Ellephant, Unsplash"], ["Sahildeki üç kanguru", "𝕡𝕒𝕨𝕤 𝕒𝕟𝕕 𝕡𝕣𝕚𝕟𝕥𝕤, Unsplash"], ["Kesedeki yavru", "Enguerrand Photography, Unsplash"], ["Gri kanguru", "David Clode, Unsplash"], ["Gün batımı", "𝕡𝕒𝕨𝕤 𝕒𝕟𝕕 𝕡𝕣𝕚𝕟𝕥𝕤, Unsplash"]],OY=2,NOT='Yeni doğan yavrunun ve kese ağzının fotoğrafları siyah beyazdı, renklendirildi. Yavrunun ekrandaki boyu telefondan telefona biraz değişir. Oyundaki tüyler bir kedinin yakın çekimidir, yavrunun hareketi canlandırmadır. Zıplayan kanguru genç bir Doğu gri kangurusudur, tabeladan atlaması canlandırmadır. Kulakların dönüşü de öyle. Sarı levhalar çizimdir.';
const S=[
['kapak','<h1>Kanguru</h1><p>Fasulye kadar doğan yavru, büyüyünce tek sıçrayışta dokuz metre atlar.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#2a0c08f2 78%)'],
['zem','<div class="boy"><img src="kanguru/boy.webp" alt="Yeni doğmuş kanguru yavrusu annesinin tüylerinde"><svg viewBox="-113 -113 226 226" aria-hidden="true"><defs><path id="hal" d="M-91,0a91,91 0 1,1 182,0a91,91 0 1,1 -182,0"/></defs><circle r="82"/><text><textPath href="#hal" textLength="566">1 LİRA BU KADAR   •   1 LİRA BU KADAR   •   </textPath></text></svg></div><div class="alt"><h2>Doğduğunda bu kadar</h2><p>Karında yalnız 33 gün kalır. 2,5 santimdir, bir gram bile gelmez. Gözleri kapalı, arka bacakları daha tomurcuk.</p><p>Ekranda gerçek boyuna yakın duruyor. Ve bu hâliyle, hemen şimdi, bir yolculuğa çıkması gerek.</p></div>','x','none'],
['','','a',''],
['tabela','<canvas id="tab" aria-label="Tabeladaki kanguru atlayıp gerçek kanguruya dönüşür"></canvas><div class="alt"><h2>Dokuz metre atlar</h2><p>Bir sıçrayışta iki arabanın boyu. Hızlanınca da daha çok yorulmaz: bacağındaki kirişler yay gibi gerilir, onu geri fırlatır.</p><p>En hızlısı saatte 65 kilometreyi bulur. Tabela şaka değil: 64 kilometre boyunca yola kanguru atlayabilir. Tabelaya dokun.</p></div>','x','none'],
['boks','<h2>Kuyruğuna oturup tekme atar</h2><p>Erkekler dişi için kapışır. Önce itişirler, sonra biri kuyruğuna yaslanır ve iki ayağını birden savurur.</p><p>Yavaş yürürken de kuyruk beşinci bacaktır. Onu iten gücün yarısı kuyruktan, kalanı dört bacağından gelir.</p>','a','linear-gradient(#0000 45%,#2a0c08c8 57%,#2a0c08f7 67%)'],
['zem','<div class="uc"><div class="lv a"><span><img src="kanguru/uc-1.webp" alt="Annesinin yanında duran genç kanguru"></span></div><div class="lv b"><span><img src="kanguru/uc-2.webp" alt="Keseden bakan yavru"></span></div><div class="lv c"><span><i class="nk"></i></span></div><p class="lb a">Biri yanında gezer</p><p class="lb b">Biri kesede emer</p><p class="lb c">Biri karnında bekler<small>O nokta kadar, gerçek boyu bu.</small></p></div><div class="alt"><h2>Aynı anda üç yavru</h2><p>Karnındaki, kesedeki büyüyene kadar durur. Büyümeden aylarca bekler.</p><p>İki meme iki ayrı süt verir: büyüğe yağlı, küçüğe sulu.</p></div>','x','none'],
['soru','<h2>Bunu da sorarlar</h2><dl><div><dt>Geri geri gidebilir mi?</dt><dd>Neredeyse hiç. Uzun ayakları ve kalın kuyruğu yolu kapatır.</dd></div><div><dt>Adı “bilmiyorum” mu demek?</dt><dd>Hayır, o bir efsane. Yerli Guugu Yimithirr halkı bir türüne “gangurru” derdi. Oradan geliyor.</dd></div><div><dt>Avustralya’da insandan çok mu?</dt><dd>Evet. 28 milyon insana karşı 30 ile 50 milyon arası kanguru.</dd></div><div><dt>Seni nereden duyar?</dt><dd>Her yerden. Kulakları ayrı ayrı döner. Birine dokun.</dd></div></dl>','a','linear-gradient(#0000 45%,#2a0c08c8 57%,#2a0c08f7 67%)'],
['son','<h2>Büyür, yine annesine döner</h2><p>Sekiz aylıkken keseden son kez çıkar. Ama bir yaşına kadar, acıkınca başını içeri sokup emer.</p><p>O sırada içeride, fasulye kadar yeni bir kardeş çoktan yerini almıştır.</p><div class="ikili"><button data-git="2">Yine yol aç</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#2a0c08f7 66%)']];
/* geçiş: yeni sayfa kanguru gibi üç kez zıplayarak gelir, her inişte kızıl toz kalkar */
const HOP=[[0,.36,1,.60,.17],[.36,.67,.60,.25,.12],[.67,.90,.25,0,.065]],hop=e=>{for(const[a,b,x,y,h]of HOP)if(e<b){const u=(e-a)/(b-a);return[x+(y-x)*u,-h*4*u*(1-u),(u-.5)*h]}return[0,0,0]},ini=e=>HOP.reduce((s,h)=>s+Math.exp(-(((e-h[1])/.032)**2)),0),TZ=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(206,104,58,.95)');g.addColorStop(.45,'rgba(180,80,42,.55)');g.addColorStop(1,'rgba(150,60,30,0)');q.fillStyle=g;q.fillRect(0,0,128,128);return c})();
const yer_=(e,W,H)=>{const[x,y,r]=hop(e);return[x*W,y*H,r*1.15,1-.055*Math.min(1,ini(e))*(e<.97?1:(1-e)/.03)]};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.55);z.style.transformOrigin='50% 100%';z.style.transform=`translateY(${(ini(e)*(e<.97?1:0)*7).toFixed(1)}px)`;return}const[x,y,r,s]=yer_(e,W,H);z.style.setProperty('--k',0);z.style.transformOrigin='50% 100%';z.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(4)}rad) scale(${(1+(1-s)*.5).toFixed(4)},${s.toFixed(4)})`}
function ust(c,e,n,W,H){const[x,y,r]=yer_(e,W,H),C_=Math.cos(r),S_=Math.sin(r),k=[[-W/2,-H],[W/2,-H],[W/2,0],[-W/2,0]].map(([u,v])=>[W/2+x+u*C_-v*S_,H+y+u*S_+v*C_]);
if(e<.97){c.save();c.beginPath();c.rect(-9,-9,W+18,H+18);k.forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));c.closePath();c.clip('evenodd');c.shadowColor='#000c';c.shadowBlur=40*Math.min(2,devicePixelRatio||1);c.fillStyle='#000';c.beginPath();k.forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));c.fill();c.restore()}
HOP.forEach((h,j)=>{const u=(e-h[1]+.012)/.26;if(u<=0||u>=1)return;const o=1-(1-u)*(1-u);for(let i=0;i<15;i++){const a=rast(i+j*31),b=rast(i+j*31+90),q=(26+W*.20*b)*(.45+o*.9),X=h[3]*W+(a-.22)*W*.95+(a-.4)*W*.22*o,Y=H+10-H*.13*b*o;c.globalAlpha=(1-u)*(1-u)*.85*Math.min(1,(1-e)*14);c.drawImage(TZ,X-q,Y-q*.72,q*2,q*1.44)}c.globalAlpha=1})}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src){l.m.src=`${KLS}/${l.f}.webp`;l.m.decode?.().catch(()=>{})}const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);if(L[s+1])L[s+1].t.querySelectorAll('img').forEach(r=>r.decode?.().catch(()=>{}))}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* oyun: tüyler parmakla aralanır, yeni doğan yavru açılan yoldan keseye tırmanır */
const K=L[OY].t,C=L[OY].m,U=KB.u={mod:'bekle',ne:'yol',a:0,faz:0,hiz:0,gir:0,z:0,iz:null,bos:0},soz=$('#soz'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let SE=null,HS=null;const ses=()=>{if(SE){SE.resume?.();return SE}try{SE=new(window.AudioContext||webkitAudioContext);const n=SE.sampleRate*2,b=SE.createBuffer(1,n,SE.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const q=SE.createBufferSource(),f=SE.createBiquadFilter();HS=SE.createGain();q.buffer=b;q.loop=true;f.type='bandpass';f.frequency.value=2600;f.Q.value=.7;HS.gain.value=0;q.connect(f).connect(HS).connect(SE.destination);q.start()}catch(e){}return SE};
function nota(f,g,s,t0=0,tip='sine',f1){if(!SE)return;const t=SE.currentTime+t0,o=SE.createOscillator(),k=SE.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+s*.7);k.gain.setValueAtTime(1e-4,t);k.gain.exponentialRampToValueAtTime(g,t+.012);k.gain.exponentialRampToValueAtTime(1e-4,t+s);o.connect(k).connect(SE.destination);o.start(t);o.stop(t+s+.03)}
const mod=m=>{U.mod=m;K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':'';if(!o&&HS)HS.gain.value=0;if(o)KB.git(OY)},de=(b,k='')=>{soz.innerHTML=b+(k?`<small>${k}</small>`:'')};
/* küçük webgl yardımcısı: bir parça gölgelendirici, adları hazır */
function gl_(cv,fs,ek){const g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g)return null;const T={g,u:{},hz:0,D:[]};
 T.kur=()=>{T.hz=0;const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,'precision highp float;'+fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(h));g.attachShader(pr,h)}g.linkProgram(pr);g.useProgram(pr);T.u={};for(let i=0,c=g.getProgramParameter(pr,g.ACTIVE_UNIFORMS)||0;i<c;i++){const a=g.getActiveUniform(pr,i).name;T.u[a]=g.getUniformLocation(pr,a)}
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);ek?.(g,T.u);T.D.forEach(yuk)};
 const yuk=([i,m,pow,pre])=>{if(!m.naturalWidth||g.isContextLost())return;const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(pow)g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,pow?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);const w=pow===2?g.MIRRORED_REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);T.hz++};
 T.doku=(i,src,pow,pre)=>{const m=new Image,d=[i,m,pow,pre];T.D.push(d);m.onload=()=>yuk(d);m.src=src};
 // ekran kartı görüntüyü bırakırsa (arka plana atılınca olur) kendini yeniden kurar
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();T.hz=0});cv.addEventListener('webglcontextrestored',()=>T.kur());T.kur();return T}
const boyut=(cv,W,H,d)=>{const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return[w,h]};
/* tüy alanı: her hücrede ne kadar açık (A) ve tüy hangi yana yattı (X,Y) */
const GX=72,GY=176,A=new Float32Array(GX*GY),FX=new Float32Array(GX*GY),FY=new Float32Array(GX*GY),PX_=new Uint8Array(GX*GY*4);let EN=1,BO=1;
const YR=()=>Math.min(EN*.205,84);
function ara(x0,y0,x1,y1,R,g){const kx=EN/GX,ky=BO*1.15/GY,a0=Math.max(0,Math.floor((Math.min(x0,x1)-R)/kx)),a1=Math.min(GX-1,Math.ceil((Math.max(x0,x1)+R)/kx)),b0=Math.max(0,Math.floor((Math.min(y0,y1)-R)/ky)),b1=Math.min(GY-1,Math.ceil((Math.max(y0,y1)+R)/ky)),dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1;
 for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const x=(i+.5)*kx,y=(j+.5)*ky,t=sin(0,1,((x-x0)*dx+(y-y0)*dy)/l),u=x-x0-dx*t,v=y-y0-dy*t,d=Math.hypot(u,v);if(d>=R)continue;const a=(1-d/R)*g,n=j*GX+i;if(a>A[n]){const q=Math.max(d,7),m=sin(0,1,a/(A[n]+.12)*.6);FX[n]+=(u/q-FX[n])*m;FY[n]+=(v/q-FY[n])*m;A[n]=a}}}
const acik=(x,y)=>{const i=Math.floor(x/EN*GX),j=Math.floor(y/(BO*1.15)*GY);return i<0||j<0||i>=GX||j>=GY?0:A[j*GX+i]};
const G=gl_(C,`uniform vec2 ol,kf,ka;uniform float d,kz,t,rz,ba,faz,gir;uniform vec2 bp,bb,ag;uniform sampler2D kurk,yav,alan;
 float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}
 vec2 tu(vec2 p){float s=max(ol.x/1024.,ol.y/2048.);return vec2((p.x-ol.x*.5)/(1024.*s)+.5,(p.y-ol.y*.5)/(2048.*s)+.5);}
 void main(){vec2 e=vec2(gl_FragCoord.x,ol.y*d-gl_FragCoord.y)/d,p=(e-ka)/kz+kf;
 vec4 f=texture2D(alan,p/vec2(ol.x,ol.y*1.15));float a=f.r;vec2 y=(f.gb-.5)*2.;float yl=length(y);y/=max(yl,.35);
 // nefes ve rüzgâr
 vec2 n=vec2(sin(p.y*.021+t*1.15)*1.5+sin(p.x*.05-t*2.1+p.y*.03)*.8,sin(p.x*.02+t*.9)*1.2);
 vec3 k=texture2D(kurk,tu(p+n-y*rz*.74*a)).rgb;float l=lu(k);
 float te=smoothstep(.50,.66,a+(l-.36)*.42);
 // tüyün yatışı: kenarda gölge, yana dönen yüzde ışık
 float yon=dot(y,vec2(-.55,-.83));k*=1.+a*(1.-te)*(yon*.42-.06);k*=1.-smoothstep(.36,.58,a)*(1.-te)*.42;
 // deri
 float g2=lu(texture2D(kurk,tu(p*1.9)).rgb);vec3 de=mix(vec3(.25,.085,.06),vec3(.80,.47,.38),smoothstep(.52,.84,a))*(.82+g2*.42);
 // yavru: başı yola dönük, kıvrılarak ilerler
 float c=cos(-ba),s=sin(-ba);vec2 q=p-bp;q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);float v=q.y/bb.y+.5;q.x-=sin(v*3.6-faz)*bb.x*.085*(.35+v);q.y-=cos(faz*2.)*bb.y*.012;
 vec2 w=q/bb+.5;float ic=step(0.,w.x)*step(w.x,1.)*step(0.,w.y)*step(w.y,1.);vec4 b=texture2D(yav,clamp(w,0.,1.))*ic;
 vec2 w2=(q-vec2(5.,8.))/bb+.5;float go=texture2D(yav,clamp(w2,0.,1.),3.).a*step(0.,w2.x)*step(w2.x,1.)*step(0.,w2.y)*step(w2.y,1.);
 // kese ağzından içeri: üst dudağın arkasında kaybolur
 float gz=mix(1.,smoothstep(ag.y-10.,ag.y+16.,p.y),step(.001,gir));b*=gz;go*=gz;b.rgb*=1.-.45*gir;
 de*=1.-go*.55;vec3 o=mix(k,de,te);float gr=max(smoothstep(.36,.56,a+(l-.36)*.3),step(.001,gir)*.95);o=mix(o,b.rgb/max(b.a,.001)*(.93+.1*sin(v*7.)),b.a*gr);
 // araya düşen tek tük teller
 vec3 k2=texture2D(kurk,tu(p+n*1.6-y*rz*.30*a)).rgb;float st=smoothstep(.50,.68,lu(k2))*(1.-smoothstep(.60,.92,a))*step(.3,a);o=mix(o,k2*1.08,st*.72);
 float kr=length((e-ol*.5)/ol);o*=1.-kr*kr*.62;gl_FragColor=vec4(o,1.);}`,(g,u)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,t);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.uniform1i(u.kurk,0);g.uniform1i(u.yav,1);g.uniform1i(u.alan,2)});if(G){G.doku(0,'kanguru/kurk.webp',2);G.doku(1,'kanguru/yavru.webp',1,1)}
const KES=()=>[EN/2,BO/2+(.205-.5)*2048*Math.max(EN/1024,BO/2048)],BAS=()=>[EN*.5,BO*.745];
function sifir(){A.fill(0);FX.fill(0);FY.fill(0);[U.x,U.y]=BAS();U.a=0;U.hiz=0;U.gir=0;U.ne='yol';U.t0=0;U.bos=performance.now();U.iz=null}
function basla(){ses();sifir();de('Önünü aç','Yavru, açtığın yoldan keseye gider.');mod('oyna')}
function bitti(g_){$('#ysu').textContent=(g_||!U.t0?'':`Sen yolu açınca ${Math.max(1,Math.round((U.ts-U.t0)/1e3))} saniye sürdü. `)+'Gerçekte üç dakika kadar sürer. Göremez, yolu kokudan bulur.';mod('bitti')}
KB.gec=()=>{if(U.mod!=='oyna')return false;U.iz=null;bitti(1);return true};$('#yba').onclick=basla;$('.baska',K).onclick=basla;
{const yer=e=>{const r=yol.getBoundingClientRect();return[(e.clientX-r.left-U.kx[0])/U.kz+U.kf[0],(e.clientY-r.top-U.kx[1])/U.kz+U.kf[1]]};
yol.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||U.ne!=='yol'||!U.kf)return;U.iz=yer(e);U.t0||(U.t0=performance.now());ara(...U.iz,...U.iz,YR(),1);U.bos=performance.now()+1e9;try{yol.setPointerCapture(e.pointerId)}catch(_){}});
yol.addEventListener('pointermove',e=>{if(!U.iz)return;for(const o of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const p=yer(o);ara(...U.iz,...p,YR(),1);U.sur=(U.sur||0)+Math.hypot(p[0]-U.iz[0],p[1]-U.iz[1]);U.iz=p}});
for(const n of['pointerup','pointercancel'])yol.addEventListener(n,()=>{if(U.iz){U.iz=null;U.bos=performance.now()}})}
function yuru(t,dt){const[gx,gy]=KES(),hd=Math.atan2(gx-U.x,-(gy-U.y)),uz=Math.hypot(gx-U.x,gy-U.y);
 if(U.ne==='gir'){U.gir=Math.min(1,U.gir+dt/1.05);U.x+=(gx-U.x)*Math.min(1,dt*4);U.y-=dt*92;U.a+=(0-U.a)*Math.min(1,dt*5);U.faz+=dt*9;ara(gx,gy,gx,gy+14,62,.98);if(U.gir>=1&&U.mod==='oyna'&&!U.bk){U.bk=1;setTimeout(()=>{U.bk=0;if(U.mod==='oyna'&&U.ne==='gir')bitti()},650)}return}
 // en açık ve keseye en yakın yön
 let en=0,ey=U.a;for(let i=-9;i<=9;i++){const y=hd+i*.19;let m=1;for(const r of[30,46,62])m=Math.min(m,Math.max(acik(U.x+Math.sin(y)*r,U.y-Math.cos(y)*r),Math.hypot(U.x+Math.sin(y)*r-gx,U.y-Math.cos(y)*r-gy)<46?1:0));let f=Math.abs(y-U.a)%(2*Math.PI);f=Math.min(f,2*Math.PI-f);const p=sin(0,1,(m-.40)/.25)*(1.25-.30*Math.abs(i*.19)-.10*f);if(p>en){en=p;ey=y}}
 const git=en>.12&&U.mod==='oyna';let f=(ey-U.a+Math.PI*3)%(2*Math.PI)-Math.PI;if(git)U.a+=f*Math.min(1,dt*4.2);else U.a+=(sin(-.9,.9,hd)*.5+Math.sin(t/520)*.20-U.a)*Math.min(1,dt*2.2);
 U.hiz+=((git?BO*.098*(1-.5*Math.min(1,Math.abs(f))):0)-U.hiz)*Math.min(1,dt*5);U.x+=Math.sin(U.a)*U.hiz*dt;U.y-=Math.cos(U.a)*U.hiz*dt;U.x=sin(34,EN-34,U.x);U.faz+=dt*(2.2+U.hiz*.105);
 ara(U.x-Math.sin(U.a)*20,U.y+Math.cos(U.a)*20,U.x+Math.sin(U.a)*30,U.y-Math.cos(U.a)*30,Math.min(62,YR()*.86),.93);
 if(uz<40&&U.mod==='oyna'){U.ne='gir';U.ts=t;U.iz=null;soz.innerHTML='';[392,494,587,784].forEach((f,i)=>nota(f,.12,1.3-.1*i,.12+i*.1))}}
function kurkCiz(t,dt){if(!G||G.hz<2)return;const{g,u}=G,W=yol.clientWidth,H=yol.clientHeight,d=Math.min(1.75,devicePixelRatio||1);if(EN!==W||BO!==H){EN=W;BO=H;sifir();U.kf=null}
 const[w,h]=boyut(C,W,H,d);yuru(t,dt);const[gx,gy]=KES();
 for(let n=0;n<A.length;n++){let a=A[n];if(a>0){const y=(Math.floor(n/GX)+.5)*BO*1.15/GY,ar=y>U.y+BO*.09?2.3:1;a-=dt*(a>.56?.105:.42)*ar;A[n]=a>0?a:0}const k=n*4;PX_[k]=A[n]*255;PX_[k+1]=127.5+FX[n]*127;PX_[k+2]=127.5+FY[n]*127;PX_[k+3]=255}
 // kamera: önce yavrunun dibinde, oyunda bütün karın, sonunda keseye dalar
 const b=U.mod==='bekle',s=U.mod==='bitti'||U.ne==='gir'&&U.gir>.55,hf=b?[W*.5,H*.745]:s?[gx,gy]:[W/2,H/2],hx=b?[W/2,H*.335]:s?[W/2,H*.36]:[W/2,H/2],hz=b?1.62:s?3.1:1;if(!U.kf||KB.p!==OY&&b){U.kf=hf;U.kx=hx;U.kz=hz}const q=Math.min(1,dt*(s?2.6:3.1));for(const i of[0,1]){U.kf[i]+=(hf[i]-U.kf[i])*q;U.kx[i]+=(hx[i]-U.kx[i])*q}U.kz+=(hz-U.kz)*q;
 if(HS){const v=Math.min(1,(U.sur||0)/Math.max(dt,.008)/900);HS.gain.value+=(v*.13-HS.gain.value)*.3}U.sur=0;
 g.viewport(0,0,w,h);g.activeTexture(g.TEXTURE2);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,GX,GY,0,g.RGBA,g.UNSIGNED_BYTE,PX_);
 const by=Math.min(H*.175,W*.385);g.uniform2f(u.ol,W,H);g.uniform2f(u.kf,...U.kf);g.uniform2f(u.ka,...U.kx);g.uniform1f(u.d,d);g.uniform1f(u.kz,U.kz);g.uniform1f(u.t,RM?0:t/1e3);g.uniform1f(u.rz,YR());g.uniform1f(u.ba,U.a);g.uniform1f(u.faz,U.faz);g.uniform1f(u.gir,U.gir);g.uniform2f(u.bp,U.x,U.y);g.uniform2f(u.bb,by*.5,by);g.uniform2f(u.ag,gx,gy-BO*.030);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
/* ---- kapak: başlığın harfleri kanguru gibi sırayla zıplar ---- */
const BH=$('h1',L[0].t);BH.setAttribute('aria-label','Kanguru');BH.innerHTML=[...'Kanguru'].map(c=>`<span aria-hidden="true">${c}</span>`).join('');const HA=[...BH.children];let HZ=0;
const zip=(b=1,ilk=0)=>{if(RM)return;HA.forEach((h,i)=>{const y=(34+10*rast(i))*b;h.animate([{transform:'none',easing:'ease-out'},{transform:'scale(1.13,.78)',offset:.16,easing:'cubic-bezier(.15,.6,.4,1)'},{transform:`translateY(${-y}px) scale(.92,1.13) rotate(${(rast(i+3)-.5)*14}deg)`,offset:.46,easing:'cubic-bezier(.6,0,.85,.4)'},{transform:'scale(1.12,.80)',offset:.74,easing:'ease-out'},{transform:'scale(.97,1.05)',offset:.88},{transform:'none'}],{duration:640,delay:ilk+i*92})})};
{let b=null;yol.addEventListener('pointerdown',e=>{const r=yol.getBoundingClientRect();b=[e.clientX-r.left,e.clientY-r.top,performance.now(),KB.p]});yol.addEventListener('pointerup',e=>{if(!b)return;const r=yol.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,k=Math.hypot(x-b[0],y-b[1])<10&&performance.now()-b[2]<500&&KB.p===b[3],s=KB.p;b=null;if(!k)return;
 if(s===0){ses();zip(1.5);HZ=performance.now()+3600;[0,1,2].forEach(i=>nota(150+i*24,.16,.16,i*.13,'sine',330+i*40))}
 if(s===3&&y<r.height*.60){ses();atla()}
 if(s===6&&y<r.height*.52)kulak(x<r.width/2?0:1,x,y)})}
/* ---- 3: tabeladaki kanguru atlar; levhanın içinde siyah çizim, dışında gerçek ---- */
const TC=$('#tab'),tx=TC.getContext('2d'),im=a=>{const i=new Image;i.src='kanguru/'+a+'.webp';return i},SI=im('siluet'),ZI=im('zipla');let ZK=null;const T3={b:-1};
const sap=(W,H)=>{const s=Math.max(W/1080,H/2340);return[(u)=>(u-.5)*1080*s+W/2,(v)=>(v-.5)*2340*s+H/2,s*1080,s*2340]};
function atla(){const t=performance.now();if(T3.b>=0&&t-T3.b<3300)return;T3.b=t;T3.s=0}
const KOS=(m,x0,y0,x1,y1,h,a0,a1)=>[x0+(x1-x0)*m,y0+(y1-y0)*m-h*4*m*(1-m),a0+(a1-a0)*m];
function tabCiz(t){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1);boyut(TC,W,H,d);const x=tx;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);if(!SI.naturalWidth||!ZI.naturalWidth)return;
 if(!ZK){ZK=document.createElement('canvas');ZK.width=500;ZK.height=327;const q=ZK.getContext('2d');q.drawImage(ZI,0,0,500,327);q.globalCompositeOperation='source-in';q.fillStyle='#101010';q.fillRect(0,0,500,327)}
 const[X,Y,sw,sh]=sap(W,H),cx=X(.4879),cy=Y(.2713),w0=.49625*sw,h0=.13962*sh,el=[[.5,.1128],[.850,.2727],[.5,.4307],[.154,.2727]].map(([a,b])=>[X(a),Y(b)]),yo=()=>el.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b)),g=T3.b<0?-1:(t-T3.b)/1e3;
 // poz: [x,y,açı,ölçek,ezilme,çizim->gerçek]
 let P=[cx,cy,0,1,1,0];const w1=w0*1.12,yer=Y(.470);
 if(g>=0&&g<.30){const m=yum(g/.30);P=[cx-6*m,cy+7*m,-.05*m,1,1-.10*Math.sin(m*Math.PI*.5),sin(0,1,m*1.6)]}
 else if(g<0||g>=3.35){}
 else if(g<1.28){const m=(g-.30)/.98,[a,b,c]=KOS(m,cx-6,cy+7,W+w1*.9,cy+H*.02,H*.125,-.24,.20);P=[a,b,c,1+.42*m,1+.05*(1-m),1]}
 else if(g<1.55)P=null;
 else if(g<2.28){const m=(g-1.55)/.73,[a,b,c]=KOS(m,-w1*.95,Y(.40),W*.17,yer,H*.10,-.20,.22);P=[a,b,c,1.30,1,1]}
 else if(g<2.40){const m=(g-2.28)/.12;P=[W*.17,yer+5*Math.sin(m*Math.PI),.22-.44*m,1.30,1-.13*Math.sin(m*Math.PI),1]}
 else if(g<3.08){const m=(g-2.40)/.68,[a,b,c]=KOS(m,W*.17,yer,cx,cy,H*.075,-.22,.06);P=[a,b,c,1.30-.30*yum(m),1,1]}
 else{const m=(g-3.08)/.27;P=[cx,cy+5*Math.sin(m*Math.PI),.06*(1-m),1,1-.11*Math.sin(m*Math.PI),1-yum(m)]}
 for(const[s,ne]of[[.30,()=>nota(150,.2,.22,0,'sine',360)],[2.28,()=>nota(110,.3,.13,0,'sine',50)],[2.40,()=>nota(150,.18,.2,0,'sine',330)],[3.08,()=>{nota(1180,.05,.5,0,'triangle');nota(120,.25,.12,0,'sine',55)}]])if(g>=s&&T3.s<s){T3.s=s;if(g<3.4)ne()}
 if(P){const[a,b,c,o,e,r]=P,ko=()=>{x.translate(a,b);x.rotate(c);x.scale(o*(1+(1-e)*.5),o*e)},wz=w0*1.10,hz=wz*.654;
  x.save();x.beginPath();yo();x.closePath();x.clip();ko();if(r<1){x.globalAlpha=1-r;x.drawImage(SI,-w0/2,-h0/2,w0,h0)}if(r>0){x.globalAlpha=r;x.drawImage(ZK,-wz*.49,-hz*.44,wz,hz)}x.restore();
  if(r>=1){x.save();x.beginPath();x.rect(0,0,W,H);yo();x.closePath();x.clip('evenodd');ko();x.imageSmoothingQuality='high';x.drawImage(ZI,-wz*.49,-hz*.44,wz,hz);x.restore()}}
 // inişte toz
 for(const[s,X0,Y0]of[[2.28,W*.10,yer+w1*.40]]){const m=(g-s)/.62;if(m>0&&m<1)for(let i=0;i<13;i++){const a=(rast(i)-.42)*2,q=(9+20*rast(i+30))*(.5+m);x.globalAlpha=(1-m)*(1-m)*.75;x.drawImage(TZ,X0+a*W*.20*(1-(1-m)**2)+W*.02-q,Y0-rast(i+60)*H*.045*m-q*.7,q*2,q*1.4)}x.globalAlpha=1}}
/* ---- 6: kulaklar ayrı ayrı döner ---- */
const KC=document.createElement('canvas');L[6].m.after(KC);const KU=[{a:0,h:0,s:0,k:0},{a:0,h:0,s:0,k:0}];
const G6=gl_(KC,`uniform vec2 ol;uniform float d;uniform vec4 ku;uniform sampler2D r;
 vec2 don(vec2 p,vec2 t,vec2 e,float a,float s){vec2 q=p-t;float n=length(e),y=dot(q,e)/n,l=length(q);float w=smoothstep(.05,.62,y/n)*smoothstep(.30,.62,y/max(l,1.));if(w<=0.)return p;float o=-a*w,c=cos(o),z=sin(o);q=vec2(q.x*c-q.y*z,q.x*z+q.y*c);vec2 u=e/n,v=vec2(-u.y,u.x);return t+u*dot(q,u)+v*dot(q,v)/(1.-s*w);}
 void main(){vec2 e=vec2(gl_FragCoord.x,ol.y*d-gl_FragCoord.y)/d;float s=max(ol.x/1080.,ol.y/2340.);vec2 p=(e-ol*.5)/s+vec2(540.,1170.);p=p.x<540.?don(p,vec2(443.,356.),vec2(-218.,-236.),ku.x,ku.y):don(p,vec2(655.,360.),vec2(262.,-205.),ku.z,ku.w);gl_FragColor=vec4(texture2D(r,clamp(p/vec2(1080.,2340.),0.,1.)).rgb,1.);}`);
if(G6)G6.doku(0,'kanguru/soru.webp',0);
const kulak=(i,x,y)=>{const k=KU[i],W=yol.clientWidth,H=yol.clientHeight;let u=.20+.12*Math.random();if(y!=null){const[X,Y]=sap(W,H),b=i?[X(.606),Y(.154)]:[X(.41),Y(.152)],e=i?[262,-205]:[-218,-236];let f=Math.atan2(y-b[1],x-b[0])-Math.atan2(e[1],e[0]);f=(f+3*Math.PI)%(2*Math.PI)-Math.PI;u=sin(-.34,.40,f);if(Math.abs(u)<.14)u=.30}else if(Math.random()<.5)u=-u*.8;k.h=u;k.sh=.10+.26*Math.random();k.g=performance.now()+(y!=null?1500:650+500*Math.random())};
function kulakCiz(t,dt){if(!G6||G6.hz<1)return;const{g,u}=G6,W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),[w,h]=boyut(KC,W,H,d);if(!RM&&t>(U.ku||0)){if(U.ku)kulak(Math.random()<.5?0:1);U.ku=t+900+1700*Math.random()}
 for(const k of KU){if(t>(k.g||0)){k.h=0;k.sh=0}k.v=(k.v||0)+((k.h-k.a)*210-(k.v||0)*17)*dt;k.a+=k.v*dt;k.s+=((k.sh||0)-k.s)*Math.min(1,dt*11)}
 g.viewport(0,0,w,h);g.uniform2f(u.ol,W,H);g.uniform1f(u.d,d);g.uniform4f(u.ku,KU[0].a,KU[0].s,KU[1].a,KU[1].s);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
hazir=i=>{const t=performance.now();if(i===0)HZ=t+700;if(i===3){T3.b=-1;U.t3=t+750}if(i===6)U.ku=t+500;if(i!==OY){if(U.mod==='oyna'){U.iz=null;soz.innerHTML=''}if(U.mod!=='bekle'){sifir();U.kf=null;mod('bekle')}}};
sifir();mod('bekle');
const yak=i=>Math.abs(KB.p-i)<1&&(Math.abs(KB.p-i)<.01||!((U.kr=(U.kr||0)+1)&3));
/* kapakta beklerken ağır sayfaları birer kez çizip ısıtır, geçişte takılma olmaz */
const ISIN=[t=>kurkCiz(t,.016),tabCiz,t=>kulakCiz(t,.016)];ISIN.t=performance.now()+1300;
(function don(t){ciz();if(KB.p===0&&ISIN.length&&t>ISIN.t){ISIN.shift()(t);ISIN.t=t+380}const dt=Math.min(.05,(t-(U.son||t))/1e3);if(KB.p===0&&HZ&&t>HZ){zip();HZ=t+4200}if(KB.p===3&&U.t3&&t>U.t3){U.t3=0;atla()}if(yak(3))tabCiz(t);if(yak(6))kulakCiz(t,dt);if(yak(OY))kurkCiz(t,dt);U.son=t;requestAnimationFrame(don)})(performance.now());yol.focus({preventScroll:true});
