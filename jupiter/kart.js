'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "NASA/JPL-Caltech/SwRI/MSSS/Björn Jónsson"], ["Gezegenin tamamı", "NASA/JPL/University of Arizona"], ["Dönen harita", "NASA/JPL/Space Science Institute"], ["Bulutlar", "NASA/JPL-Caltech/SwRI/MSSS/Jason Major"], ["Kırmızı Leke", "NASA/JPL-Caltech/SwRI/MSSS/Jason Major"], ["İo", "NASA/JPL/USGS"], ["Europa", "NASA/JPL-Caltech/SETI Institute"], ["Gölge", "NASA/JPL-Caltech/SwRI/MSSS/Thomas Thomopoulos, CC BY"], ["Orman", "Artem Balashevsky, Unsplash"], ["Dünya", "NASA/Apollo 17"]],OY=2,NOT='Düşüş canlandırmadır. İçinden geçtiğin bulutlar Juno uzay aracının fotoğraflarından yapıldı, derinlikler yaklaşıktır. Kırmızı Leke’nin önünden geçen Dünya yaklaşık ölçektedir. Son sayfadaki parlak nokta temsilidir. Uzay fotoğraflarında renkler belirginleştirilmiş olabilir.';
const S=[
['kapak','<h1>Jüpiter</h1><p>Öbür gezegenlerin hepsini toplasan, bunun yarısı etmez. Üstünde duracak bir yer de yok.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#07070df2 78%)'],
['kure','<canvas id="kure" aria-label="Dönen Jüpiter"></canvas><div class="alt"><h2>10 saatlik gün</h2><p>İçine 1.300 Dünya sığar ama kendi çevresinde en hızlı dönen gezegen de bu. Bir günü 10 saat bile sürmez.</p><p>Parmağınla yana it, sen döndür.</p></div>','x','none'],
['','','a',''],
['leke','<img class="dny" src="jupiter/dunya.webp" alt="Aynı ölçekte Dünya"><div class="alt"><h2>Dünya’dan büyük fırtına</h2><p>Büyük Kırmızı Leke bir kasırga. En az 150 yıldır hiç durmadı, çünkü altında onu yavaşlatacak kara yok.</p><p>Ama küçülüyor. 1800’lerin sonunda içine üç Dünya sığardı, bugün bir tane sığıyor.</p></div>','x','none'],
['kilo','<div class="alt"><h2>Orada kaç kilosun?</h2><div class="kg"><b id="kgj">168</b><small>kilo</small></div><label class="kgs"><span>Dünya’da <b id="kgd">70</b> kiloysan</span><input type="range" id="kgi" min="20" max="150" value="70" aria-label="Dünya’daki kilon"></label><p>Bulutların tepesinde seni 2,4 kat güçlü çeker. Tartıyı koyacak yer bulabilirsen tabii.</p></div>','x','none'],
['leke','<div class="uy"><img class="io" src="jupiter/io.webp" alt="İo"><h2>İo</h2><p>400’den fazla yanardağı var. Jüpiter onu çekip esnetir, içi bu yüzden hep sıcak kalır.</p><h2>Europa</h2><p>Buzunun altındaki okyanusta, Dünya’nın bütün denizlerinden fazla su var. Bir uzay aracı yolda, 2030’da varıp yaşama uygun mu diye bakacak.</p><div class="eu"><img src="jupiter/avrupa.webp" alt="Europa"></div></div>','x','none'],
['golge','<h2>Bir de bunlar</h2><dl><div><dt>Kaç uydusu var?</dt><dd>Bilinen 100’den fazla. Fotoğraftaki kara leke de birinin gölgesi.</dd></div><div><dt>Çizgileri ne?</dt><dd>Ters yönlere esen rüzgârların taşıdığı bulut kuşakları.</dd></div><div><dt>Yıldız olabilir miydi?</dt><dd>Hayır. Güneş gibi yanması için 80 kat daha ağır olması gerekirdi.</dd></div></dl>','a','linear-gradient(#0000 45%,#07070dc8 57%,#07070df7 67%)'],
['gece','<h2>Bu gece bakabilirsin</h2><p>Göründüğü dönemlerde gökteki en parlak noktalardan biridir, teleskop istemez.</p><p>Dürbünü bir yere dayayıp bak, yanında dizilmiş minik noktalar göreceksin. Galileo 1610’da onları izledi ve gördü ki her şey Dünya’nın çevresinde dönmüyor.</p><div class="ikili"><button data-git="2">Yeniden düş</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#07070df7 66%)']];
/* geçiş: Jüpiter'in gerçek bulut kuşakları, bir sağa bir sola akar; yeni sayfa arkalarından çıkar */
const JB=[0,.10,.19,.31,.40,.53,.61,.73,.83,.92,1],JH=new Image;JH.src='jupiter/harita.webp';let JT=null;
const jw=(i,e,W)=>-.56*W+sin(0,1,e*1.5-.5*rast(i*3+2))*2.14*W;
function serit(W,H){if(JT&&JT.w===W&&JT.h===H)return JT;if(!JH.naturalWidth)return null;JT=[];JT.w=W;JT.h=H;const d=1.5,g=W*1.16;for(let i=0;i<10;i++){const b=(JB[i+1]-JB[i])*H,q=document.createElement('canvas');q.width=g*d;q.height=Math.ceil(b*d)+2;const x=q.getContext('2d'),sy=JH.naturalHeight*(.17+.66*JB[i]),sh=JH.naturalHeight*.66*(JB[i+1]-JB[i]),sw=Math.min(JH.naturalWidth,sh*g/b);x.drawImage(JH,(JH.naturalWidth-sw)*rast(i+4),sy,sw,sh,0,0,q.width,q.height);x.globalCompositeOperation='destination-in';const n=x.createLinearGradient(0,0,q.width,0);n.addColorStop(0,'#0000');n.addColorStop(.34,'#000');n.addColorStop(.60,'#000');n.addColorStop(1,'#0000');x.fillStyle=n;x.fillRect(0,0,q.width,q.height);JT.push(q)}return JT}
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.4);return}z.style.zIndex=40;if(e>.985){z.style.clipPath='none';return}let d='';for(let i=0;i<10;i++){const w=sin(0,W,jw(i,e,W));if(w<=0)continue;const s=i%2,a=JB[i]*H-.5,b=JB[i+1]*H+.5;d+=s?`M${W-w} ${a}H${W+2}V${b}H${W-w}Z`:`M-2 ${a}H${w}V${b}H-2Z`}z.style.clipPath=d?`path("${d}")`:'inset(100%)';z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){const T=serit(W,H),g=W*1.16;if(!T)return;for(let i=0;i<10;i++){const w=jw(i,e,W),s=i%2,x=s?W-w-g*.53:w-g*.47;if(x>W||x+g<0)continue;c.drawImage(T[i],x,JB[i]*H-.5,g,(JB[i+1]-JB[i])*H+1.2)}}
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
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,u:0,v:0,k:.5,fn:0,f0:-9,bas:false};let W=0,H=0,gd=1;
const resim=a=>{const i=new Image;i.src=KLS+'/'+a+'.webp';return i},yus=(a,b,x)=>yum(sin(0,1,(x-a)/(b-a)));
/* ---- dönen gezegen: Cassini haritası küreye sarılır, yana itince hızlanır ---- */
const G=KB.kure={a:.36,v:-.045,x:null,z:0,ok:0};{const k=$('#kure'),g=k.getContext('webgl',{premultipliedAlpha:true,antialias:false});
if(g){const s=(t,q)=>{const x=g.createShader(t);g.shaderSource(x,q);g.compileShader(x);return x},p=g.createProgram();
g.attachShader(p,s(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
g.attachShader(p,s(g.FRAGMENT_SHADER,'precision highp float;uniform sampler2D t;uniform vec2 c;uniform float r,a;void main(){vec2 p=(gl_FragCoord.xy-c)/r;p=mat2(.9986,-.0523,.0523,.9986)*p;p.y/=.937;float d=length(p),m=1.-smoothstep(1.-2.4/r,1.,d);if(m<=0.){gl_FragColor=vec4(0.);return;}vec3 n=vec3(p,sqrt(max(0.,1.-d*d)));vec3 q=texture2D(t,vec2(atan(n.x,n.z)/6.2831853+a,asin(clamp(n.y,-1.,1.))/3.1415927+.5)).rgb;float l=dot(n,normalize(vec3(-.50,.20,.84)));q=pow(q,vec3(1.18))*smoothstep(-.06,.90,l)*1.26*(.52+.48*pow(n.z,.45));gl_FragColor=vec4(q*m,m);}'));
g.linkProgram(p);if(g.getProgramParameter(p,g.LINK_STATUS)){g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'p');g.vertexAttribPointer(g.getAttribLocation(p,'p'),2,g.FLOAT,false,0,0);const u=n=>g.getUniformLocation(p,n);
const yukle=()=>{g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,JH);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4);G.ok=1;L[1].m.style.opacity=0};
JH.complete&&JH.naturalWidth?yukle():JH.addEventListener('load',yukle);k.addEventListener('webglcontextlost',()=>{G.ok=0;L[1].m.style.opacity=1});
G.ciz=()=>{const d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(k.width!==w||k.height!==h){k.width=w;k.height=h}g.viewport(0,0,w,h);G.r=Math.min(W*.465,H*.29);g.uniform2f(u('c'),w/2,h*(1-.335));g.uniform1f(u('r'),G.r*d);g.uniform1f(u('a'),G.a);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}}}}
yol.addEventListener('pointerdown',e=>{if(Math.round(KB.p)===1){G.x=e.clientX;G.z=e.timeStamp}});
yol.addEventListener('pointermove',e=>{if(G.x===null)return;const d=(e.clientX-G.x)/(G.r||180)/6.283,s=Math.max(4,e.timeStamp-G.z)/1000;G.a-=d;G.v=G.v*.55-sin(-3,3,d/s)*.45;G.x=e.clientX;G.z=e.timeStamp});
for(const q of['pointerup','pointercancel'])yol.addEventListener(q,()=>{G.x=null});
/* ---- kilo ---- */
const KI=$('#kgi');KI.oninput=()=>{$('#kgd').textContent=KI.value;$('#kgj').textContent=Math.round(KI.value*2.4)};
/* ---- basılı tut, düş: ortası delik bulut katmanlarının içinden ---- */
const BL=['b0','b1','b2','b3','b4','b5'].map(resim),NK=6,SURE=17,LV=new Map,dok=u=>u<.10?0:u<.20?1:u<.33?2:u<.54?3:u<.80?4:5;
const DR=[[0,0],[.31,150],[.55,1000],[.78,20000],[1,70000]],km=u=>{for(let i=1;i<DR.length;i++)if(u<=DR[i][0]){const[a,b]=DR[i-1],[c,d]=DR[i],f=(u-a)/(c-a);return b?b*Math.pow(d/b,f):d*f*f}return 70000};
const SZ=[[0,'Bulutların tepesindesin. Hava eksi 100 dereceden soğuk.'],[.13,'Bulutlar amonyaktan. Kokusu burnunu yakardı.'],[.23,'Burada da şimşek çakıyor.'],[.31,'150 kilometre. İnsan yapımı bir araç en fazla buraya kadar indi.'],[.47,'Gaz koyulaşıyor, sıvıya dönüyor. Yüzey yok, fark etmiyorsun.'],[.67,'Yağmur yağıyor. Su değil, helyum.'],[.80,'Basınç öyle büyük ki hidrojen metal gibi davranıyor.'],[.93,'Merkez. Güneş’in yüzeyinden bile sıcak.']];
const RN=[[0,[120,74,52]],[.16,[128,66,30]],[.30,[52,28,30]],[.50,[24,16,34]],[.68,[22,28,74]],[.84,[66,88,160]],[.95,[178,202,250]],[1,[236,243,255]]],renk=u=>{for(let i=1;i<RN.length;i++)if(u<=RN[i][0]){const[a,p]=RN[i-1],[b,q]=RN[i],f=(u-a)/(b-a);return p.map((x,j)=>Math.round(x+(q[j]-x)*f))}return RN[RN.length-1][1]};
function mod(m){U.mod=m;K.dataset.mod=m;yol.style.overflowY=m==='oyna'?'hidden':'';yol.style.touchAction=m==='oyna'?'none':'';if(m!=='oyna'){U.bas=false;sesl(0)}}
let AC=null,GN=null,FL=null;function ses(){try{if(!AC){AC=new AudioContext;const n=AC.sampleRate*3,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let y=0;for(let i=0;i<n;i++){y+=(Math.random()*2-1-y)*.12;d[i]=y*2.4}for(let i=0;i<4000;i++)d[i]=d[i]*(i/4000)+d[n-4000+i]*(1-i/4000);const s=AC.createBufferSource();FL=AC.createBiquadFilter();s.buffer=b;s.loop=true;s.loopEnd=(n-4000)/AC.sampleRate;FL.type='lowpass';FL.frequency.value=900;GN=AC.createGain();GN.gain.value=0;s.connect(FL).connect(GN).connect(AC.destination);s.start()}AC.resume()}catch(_){}}
function sesl(v){if(GN)GN.gain.setTargetAtTime(v,AC.currentTime,.18)}
function basla(){ses();LV.clear();U.u=0;U.v=0;U.bir=0;U.son=0;U.s=-1;mod('oyna')}
KB.gec=()=>{if(U.mod!=='oyna')return false;U.u=1;LV.clear();mod('bitti');return true};
yol.addEventListener('pointerdown',e=>{if(U.mod!=='oyna')return;U.bas=true;U.bir=1;try{yol.setPointerCapture(e.pointerId)}catch(_){}});
for(const q of['pointerup','pointercancel'])yol.addEventListener(q,()=>{U.bas=false});yol.addEventListener('contextmenu',e=>{if(U.mod==='oyna')e.preventDefault()});
K.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&(b.id==='dusb'||b.matches('.baska')))basla()});
function oyunCiz(){const c=ox,F=renk(U.u),sis=`rgb(${F})`,D=Math.hypot(W,H)/2,KK=2.35*D,tit=U.v*(1.2+5*U.u),cx=W/2+(Math.random()-.5)*tit,cy=H*.43+(Math.random()-.5)*tit,ilk=Math.floor(U.k)+1;
c.setTransform(gd,0,0,gd,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle=sis;c.fillRect(0,0,W,H);
/* dip: ortada koyulaşan uçurum, merkeze yaklaşınca aydınlanır */
const dip=1-yus(.66,.86,U.u);if(dip>0){const r=D*.46,q=c.createRadialGradient(cx,cy,0,cx,cy,r),k=F.map(v=>Math.round(v*.16));q.addColorStop(0,`rgba(${k},${.96*dip})`);q.addColorStop(.45,`rgba(${k},${.82*dip})`);q.addColorStop(1,`rgba(${k},0)`);c.fillStyle=q;c.fillRect(cx-r,cy-r,r*2,r*2)}
/* şimşek: katmanların arkasından yanar */
let fl=0;if(U.u>.19&&U.u<.47){if(U.t>U.fn){U.f0=U.t;U.fn=U.t+.45+Math.random()*.8;U.fx=W*(.12+.76*Math.random());U.fy=H*(.16+.5*Math.random())}const s=U.t-U.f0;fl=s<.07?1:s<.12?.25:s<.18?.9:Math.max(0,1-(s-.18)/.2)*.8}
const isik=g=>{if(fl<.02)return;c.globalCompositeOperation='lighter';c.globalAlpha=1;const r=W*1.05,q=c.createRadialGradient(U.fx,U.fy,0,U.fx,U.fy,r);q.addColorStop(0,`rgba(228,236,255,${fl*g})`);q.addColorStop(.22,`rgba(150,176,255,${fl*g*.55})`);q.addColorStop(1,'rgba(90,110,220,0)');c.fillStyle=q;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'};
for(let j=NK-1;j>=0;j--){const n=ilk+j,z=n-U.k;let q=LV.get(n);if(!q){q={i:dok(sin(0,1,U.u+z*.045)),r:rast(n*3+1)*6.283,x:(rast(n*3+2)-.5)*.12,y:(rast(n*3+3)-.5)*.12,m:rast(n+9)>.5?-1:1};LV.set(n,q);LV.delete(ilk-3)}
const im=BL[q.i],h=KK/z;if(!im.naturalWidth||.13*h>D)continue;const o=960/2;c.globalAlpha=sin(0,1,(z-.24)/.36)*sin(0,1,NK-z);c.setTransform(gd,0,0,gd,(cx+q.x*h)*gd,(cy+q.y*h)*gd);c.rotate(q.r+U.k*.045*q.m);c.scale(h/o*q.m,h/o);c.drawImage(im,-o,-o);c.setTransform(gd,0,0,gd,0,0);
if(j){c.globalAlpha=.16;c.fillStyle=sis;c.fillRect(0,0,W,H);if(j===2)isik(1);if(j===1)isik(.35)}}
c.globalAlpha=1;
/* yanından geçen buz, damla, helyum */
const pr=U.u<.17?['255,255,255',.75,.05]:U.u<.46?['208,222,246',.42,.17]:U.u>.63&&U.u<.84?['255,224,140',.85,.12]:0;if(pr&&U.v>.04){c.lineCap='round';for(let g=0;g<3;g++){c.strokeStyle=`rgba(${pr[0]},${pr[1]*U.v*(.45+.28*g)})`;c.lineWidth=.9+g*.9;c.beginPath();for(let i=0;i<16;i++){const m=g*40+i,a=rast(m)*6.283,f=(rast(m+300)+U.k*(.30+.10*g))%1,r=f*f*D*1.05+W*(.26+.10*g),l=r*pr[2]*(.6+U.v);c.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.lineTo(cx+Math.cos(a)*(r+l),cy+Math.sin(a)*(r+l))}c.stroke()}}
/* köşe karanlığı ve merkez ışığı */
let g=c.createRadialGradient(cx,cy,W*.30,cx,cy,D*1.12);g.addColorStop(0,'rgba(6,4,14,0)');g.addColorStop(1,`rgba(6,4,14,${.62*(1-yus(.86,1,U.u)*.7)})`);c.fillStyle=g;c.fillRect(0,0,W,H);
const b=yus(.84,1,U.u);if(b>0){const n=1+.03*Math.sin(U.t*1.7);g=c.createRadialGradient(cx,cy,0,cx,cy,D*(.35+.75*b)*n);g.addColorStop(0,`rgba(255,255,255,${b})`);g.addColorStop(.28,`rgba(238,245,255,${b*.82})`);g.addColorStop(1,'rgba(180,204,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}}
function olc(){gd=Math.min(1.6,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd}
hazir=i=>{if(i!==OY&&U.mod==='oyna'){U.u=0;LV.clear();mod('bekle')}if(U.mod!=='oyna')yol.style.touchAction=i===1?'pan-y':''};
mod('bekle');olc();addEventListener('resize',olc);let once=0;const DE=$('#der'),AT=$('#alt_');
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden){
if(G.ok&&Math.abs(KB.p-1)<1){if(G.x===null){G.v+=(-.045*(G.v>0?-1:1)-G.v)*(1-Math.exp(-d*.9));G.a+=G.v*d}G.ciz()}
if(Math.abs(KB.p-OY)<1){U.t+=d;const oy=U.mod==='oyna';U.v+=((oy&&U.bas?1:0)-U.v)*(1-Math.exp(-d*3.2));U.k+=d*(oy?1.95*U.v:U.mod==='bitti'?.22:.10);
if(oy){U.u=Math.min(1,U.u+d*U.v/SURE);sesl(U.v*(.25+.35*U.u));if(FL)FL.frequency.value=1100-850*U.u;const k=km(U.u);DE.innerHTML=(k<1000?Math.round(k):Math.round(k/100)*100).toLocaleString('tr-TR')+'<small>km</small>';let s=0;SZ.forEach((q,i)=>{if(U.u>=q[0])s=i});const m=U.bir?s:-2;if(m!==U.s){U.s=m;AT.textContent=m===-2?'Basılı tut':SZ[m][1];AT.animate([{opacity:0},{opacity:1}],{duration:400});if(m===SZ.length-1)try{navigator.vibrate?.(200)}catch(_){}}if(U.u>=1){U.son=(U.son||0)+d;if(U.son>1.1)mod('bitti')}}
if(Math.abs(KB.p-OY)<.002||!((U.kare=(U.kare||0)+1)&3))oyunCiz()}}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
