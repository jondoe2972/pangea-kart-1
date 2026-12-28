'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Sonaal Bangera"], ["Nehir", "Omer Nezih Gerek"], ["Katmanlar", "Quinn Nietfeld"], ["Karlı kenar", "Brad Weaver"], ["Şelale", "Evan Sanchez"], ["Derinlik", "JC Falcon"], ["Samanyolu", "Parsa Mahmoudi"], ["Akşam ışığı", "Ernest Karchmit"]],OY=2;
const S=[
['kapak','<h1>Büyük Kanyon</h1><p>Bunu kazan bir nehir. Hâlâ da kazıyor.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 50%,#1f0f0cf2 80%)'],
['genis','<h2>Eskiden düz ovaydı</h2><p>Colorado Nehri 5-6 milyon yıl önce bu ovayı kesmeye başladı. Su, taşıdığı kum ve çakılla kayayı zımpara gibi aşındırdı.</p>','a','linear-gradient(#0000 48%,#331108f2 78%)'],
['','','a',''],
['katman','<h2>Aşağı indikçe geçmiş</h2><p>Kenardaki kaya 270 milyon yaşında. En dipteki kayaların en yaşlısı 1 milyar 840 milyon yaşında. Her renk ayrı bir çağ.</p>','a','linear-gradient(#0000 48%,#2c0f16f2 78%)'],
['kar','<h2>Tepesi deniz dibiydi</h2><p>Bugün üstüne kar yağan bu kenar, bir zamanlar okyanusun dibinde oluştu. Sonra bütün bölge yavaş yavaş yükseldi.</p>','a','linear-gradient(#0000 50%,#141a26f2 79%)'],
['havasu','<h2>Çölde turkuaz su</h2><p>Kanyonun yan vadilerinden birinde bu şelale akar. Suyun rengi, içinde erimiş kireçten gelir.</p>','a','linear-gradient(#0000 56%,#0a2422f0 82%)'],
['derin','<h2>Beş Eyfel yetmez</h2><p>En derin yeri 1.857 metre. Dibine beş Eyfel Kulesi’ni üst üste koysan tepesi yine kenara ulaşmaz.</p>','a','linear-gradient(#0000 52%,#24190ff2 80%)'],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Ne kadar uzun?</dt><dd>446 kilometre. Aşağı yukarı İstanbul’dan Ankara’ya kadar.</dd></div><div><dt>Dinozor fosili var mı?</dt><dd>Hayır. Bu kayalar dinozorlardan da yaşlı.</dd></div><div><dt>Yürüyerek inilir mi?</dt><dd>Evet. Ama dönüş hep yokuş yukarı, inmek işin kolay yanı.</dd></div><div><dt>Kazı bitti mi?</dt><dd>Hayır. Nehir hâlâ akıyor ve çok yavaş da olsa derine iniyor.</dd></div></dl>','u','linear-gradient(#0d0b10ee,#0d0b10d8 56%,#0d0b1000 80%)'],
['son','<h2>Akşam ışığı kayayı boyar</h2><p>Güneş alçaldıkça aynı kaya önce altın, sonra kırmızı, en son mor olur.</p><div class="ikili"><button data-git="2">Yine oy</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 46%,#120b08f2 78%)']];
const sah=$('#sahne'),yol=$('#yol'),L=[];
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const kiyi=document.createElement('canvas'),kx=kiyi.getContext('2d');kiyi.id='kiyi';sah.append(kiyi);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};let son=-1,hazir=()=>{};
const KAT=['#cdb68d','#bfa27a','#a5795a','#8f5f47','#7b4c3a','#6d5a48','#544a40','#3b312d'];
/* geçiş: sayfanın ortasından kıvrılan bir nehir açılır, kıyısında kaya katmanları basamak basamak iner */
const HAM=Array.from({length:9},(_,k)=>Array.from({length:61},(_,i)=>(rast(i*3.1+k*71)-.5)+(rast((i>>2)*9.7+k*13)-.5)*1.4));
function kivrim(e,k,n,W,H,ek=0){const g=Math.pow(e,1.5)*W*.86-W*.03+k*(3+9*Math.sin(Math.PI*Math.min(1,e*1.15))),so=[],sa=[];for(let i=0;i<=60;i++){const y=H*i/60,m=W*(.5+(.17*Math.sin(i/60*5.4+n*1.9)+.05*Math.sin(i/60*13+n))*(1-e*.5)),r=g+HAM[k][i]*(5+k*1.5)+ek;if(r<=0){so.push([m,y]);sa.push([m,y]);continue}so.push([m-r,y]);sa.push([m+r+HAM[8-k][i]*4,y])}return so.concat(sa.reverse())}
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`kanyon/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;
    l.z.style.clipPath=y?`polygon(${kivrim(e,0,n,W,H).map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join()})`:'none';l.z.style.setProperty('--k',y?(1-e)*.35:e*.5)});
  kiyi.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(kiyi.width!==Math.round(W*d)||kiyi.height!==Math.round(H*d)){kiyi.width=Math.round(W*d);kiyi.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);
    for(let k=8;k>0;k--)for(const w of k===8?[13,7,3,0]:[3,0]){const q=kivrim(e,k,n,W,H,w);kx.beginPath();for(const a of q)kx.lineTo(a[0],a[1]);kx.closePath();kx.fillStyle=w?'#1a0c082e':KAT[8-k];kx.fill()}}
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h2>Fotoğraflar</h2><p>Hepsi Unsplash’ten. Oyduğun kanyon bir çizimdir; katmanların sırası ve kalınlığı gerçeğe yakın tutuldu.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
/* ---- parmağın nehir: düz ovayı oyar, yamaçlar kayanın sertliğine göre çöker ---- */
const O=L[OY].m,gl=O.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:false}),K=L[OY].t;
const NX=168,NZ=352,DX=.075,WX=NX*DX,WZ=NZ*DX,D=2.5,N=NX*NZ,h=new Float32Array(N),su=new Uint8Array(N),nk=new Float32Array(N),rg=new Float32Array(N*2),nehir=[];
// [derinlik oranı, eğim sınırı, yaş]; dik sınır uçurum, yatık sınır yamaç yapar
const T=[[0,5,'270 milyon'],[.055,6,'280 milyon'],[.15,.5,'285 milyon'],[.2,1.15,'300 milyon'],[.355,7,'340 milyon'],[.44,.6,'504 milyon'],[.51,.26,'506 milyon'],[.57,5,'508 milyon'],[.61,1.45,'1 milyar 750 milyon']],egim=new Float32Array(512);
for(let i=0;i<512;i++){const f=i/511;let k=0;while(k<T.length-1&&f>=T[k+1][0])k++;let e=T[k][1];if(k===3)e=((f-.2)*30%1)<.45?3:.42;egim[i]=e*DX}
const U=KB.u={mod:'bekle',il:0,son:0,tur:0,t:0,ox:0,ara:0};
const gur=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,s=u*u*(3-2*u),t=v*v*(3-2*v),r=(i,j)=>rast(i*17.13+j*91.7);return(r(a,b)*(1-s)+r(a+1,b)*s)*(1-t)+(r(a,b+1)*(1-s)+r(a+1,b+1)*s)*t};
for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++)nk[z*NX+x]=.5+1.05*(gur(x/17,z/17)*.5+gur(x/7+50,z/7)*.32+gur(x/3,z/3+90)*.18)*1.25;
function sifirla(){h.fill(0);su.fill(0);nehir.length=0;U.il=0}
function isle(wx,wz){const cx=wx/DX+NX/2,cz=wz/DX+NZ/2,r=1.9;for(let z=Math.ceil(cz-r);z<=cz+r;z++)for(let x=Math.ceil(cx-r);x<=cx+r;x++){if(x<2||z<2||x>NX-3||z>NZ-3||(x-cx)**2+(z-cz)**2>r*r)continue;const i=z*NX+x;if(!su[i]){su[i]=1;nehir.push(i)}}}
/* su dibi aşındırır, yamaç fazla dikse çöker */
function asindir(){const hed=-D*U.il-.035;for(const i of nehir)h[i]+=(hed-h[i])*.09;
  U.ara^=1;for(let z=1;z<NZ-1;z++){const a=U.ara?z:NZ-1-z;for(let x=1;x<NX-1;x++){const i=a*NX+x,v=h[i],m=Math.min(h[i-1],h[i+1],h[i-NX],h[i+NX]);if(v-m<.008)continue;const l=egim[Math.min(511,Math.max(0,(-v/D*511)|0))]*nk[i];if(v-m>l)h[i]=v-(v-m-l)*.8}}}
/* ---- çizim ---- */
const VS=`#version 300 es
precision highp float;uniform sampler2D H;uniform mat4 M;out vec3 P;
void main(){ivec2 c=ivec2(gl_VertexID%${NX},gl_VertexID/${NX});float y=texelFetch(H,c,0).r;vec2 w=(vec2(c)-vec2(${NX/2},${NZ/2}))*${DX};
if(c.y==0)w.y-=160.;if(c.x==0)w.x-=120.;if(c.x==${NX-1})w.x+=120.;if(c.y==${NZ-1})w.y+=30.;P=vec3(w.x,y,w.y);gl_Position=M*vec4(P,1.);}`;
const FS=`#version 300 es
precision highp float;uniform sampler2D H;uniform vec3 G,E,GR,SR;uniform float ak,zm,dp;in vec3 P;out vec4 o;
vec2 hh(ivec2 c){return texelFetch(H,clamp(c,ivec2(0),ivec2(${NX-1},${NZ-1})),0).rg;}
vec2 al(vec2 w){vec2 q=w/${DX}+vec2(${NX/2},${NZ/2});vec2 f=floor(q),u=q-f;ivec2 c=ivec2(f);return mix(mix(hh(c),hh(c+ivec2(1,0)),u.x),mix(hh(c+ivec2(0,1)),hh(c+ivec2(1,1)),u.x),u.y);}
float r(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
vec3 kat(float d){vec3 c=vec3(.80,.71,.54);
c=mix(c,vec3(.93,.86,.70),smoothstep(.052,.058,d));c=mix(c,vec3(.62,.23,.14),smoothstep(.147,.155,d));c=mix(c,vec3(.72,.36,.23),smoothstep(.197,.205,d));
c=mix(c,vec3(.70,.29,.18),smoothstep(.352,.358,d));c=mix(c,vec3(.66,.58,.44),smoothstep(.437,.445,d));c=mix(c,vec3(.50,.52,.38),smoothstep(.505,.52,d));c=mix(c,vec3(.52,.34,.24),smoothstep(.567,.575,d));c=mix(c,vec3(.30,.25,.27),smoothstep(.607,.615,d));return c;}
void main(){vec2 a=al(P.xz);float e=${DX}*.9;vec3 nn=normalize(vec3(al(P.xz-vec2(e,0)).r-al(P.xz+vec2(e,0)).r,2.*e,al(P.xz-vec2(0,e)).r-al(P.xz+vec2(0,e)).r));
float g=n(P.xz*9.),g2=n(P.xz*34.),d=-P.y/${D}+(n(P.xz*1.3)-.5)*.012;float dik=1.-nn.y;
vec3 c=kat(d);c*=.84+.32*n(vec2(d*210.,P.x*.6+P.z*.6))*smoothstep(.05,.4,dik)+.16*g2;
float ust=smoothstep(.012,.0,d);c=mix(c,mix(vec3(.76,.61,.43),vec3(.60,.42,.28),n(P.xz*.55)*.7+n(P.xz*2.6)*.4),ust);float cali=smoothstep(.70,.80,n(P.xz*17.)*.75+.3*n(P.xz*2.1))*max(ust,smoothstep(.505,.53,d)*smoothstep(.575,.55,d)*.7);c=mix(c,vec3(.36,.37,.22),cali*.7);
nn=normalize(nn+vec3(g2-.5,0.,g-.5)*.22);float go=1.;if(P.y<-.012)for(int i=1;i<=12;i++){float s=float(i)*float(i)*.02+.05;vec3 q=P+G*s;go=min(go,1.-smoothstep(0.,.10+s*.05,al(q.xz).r-q.y));}
float is=max(0.,dot(nn,G))*go,or=.5+.5*nn.y;float cuk=exp(-max(0.,-P.y)*.16);vec3 L=GR*is*1.55+SR*or*(.66+.24*ak)*cuk;vec3 k=c*L;
float w=smoothstep(.35,.7,a.g)*smoothstep(.10,.03,P.y+dp);if(w>.01){float dl=n(P.xz*vec2(7.,3.)+vec2(0.,zm*1.6))*.6+n(P.xz*15.+vec2(zm*.7,zm*2.))*.4;vec3 V=normalize(E-P);vec3 sc=mix(vec3(.10,.27,.26),vec3(.24,.42,.38),dl)*(.55+.6*go);sc+=SR*pow(1.-max(V.y,0.),2.)*.5+GR*smoothstep(.72,.9,dl)*.35*go;k=mix(k,sc,w);}
float uz=length(E-P);k=mix(k,SR*1.02,1.-exp(-pow(uz/mix(75.,38.,ak),2.2)));k=k/(k*.32+.82);o=vec4(pow(k,vec3(.92)),1.);}`;
let pr,uy={},hazirGL=false;
function kur(){if(!gl)return;const s=(t,k)=>{const q=gl.createShader(t);gl.shaderSource(q,k);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(q));return q};pr=gl.createProgram();gl.attachShader(pr,s(gl.VERTEX_SHADER,VS));gl.attachShader(pr,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
  for(const a of['H','M','G','E','GR','SR','ak','zm','dp'])uy[a]=gl.getUniformLocation(pr,a);const ix=new Uint32Array((NX-1)*(NZ-1)*6);let k=0;for(let z=0;z<NZ-1;z++)for(let x=0;x<NX-1;x++){const i=z*NX+x;ix[k++]=i;ix[k++]=i+NX;ix[k++]=i+1;ix[k++]=i+1;ix[k++]=i+NX;ix[k++]=i+NX+1}
  gl.bindVertexArray(gl.createVertexArray());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);U.ns=ix.length;gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RG32F,NX,NZ,0,gl.RG,gl.FLOAT,null);for(const q of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.NEAREST);gl.enable(gl.DEPTH_TEST);hazirGL=true}
let W=0,H=0,gd=1;function olc(){W=yol.clientWidth;H=yol.clientHeight;gd=Math.min(1.75,devicePixelRatio||1);O.width=W*gd;O.height=H*gd}
const cx=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nr=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},ic=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kar=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),FOV=Math.tan(25*Math.PI/180);
let goz=[0,14,8],yz,sg,yk;
function kamera(){const t=U.son,e=t*t*(3-2*t),s=performance.now()/1000,bx=U.ox;goz=kar([0,14.2,8.6],[bx+Math.sin(s*.16)*1.1*e,5.6,10.2],e);const hd=kar([0,0,.3],[U.ox2||0,-2.6,-.4],e);yz=nr([hd[0]-goz[0],hd[1]-goz[1],hd[2]-goz[2]]);sg=nr(cx(yz,[0,1,0]));yk=cx(sg,yz);
  const a=W/H,f=1/FOV,n=.3,u=400,A=(u+n)/(n-u),B=2*u*n/(n-u),R=[sg,yk,yz.map(v=>-v)],m=new Float32Array(16),v=R.map(r=>[...r,-ic(r,goz)]);for(let i=0;i<4;i++){m[i*4]=f/a*v[0][i];m[i*4+1]=f*v[1][i];m[i*4+2]=A*v[2][i]+(i===3?B:0);m[i*4+3]=-v[2][i]}
  if(e>0){const y=(50-50*(-yz[1]/Math.hypot(yz[0],yz[2]))/FOV).toFixed(1);O.style.background=`linear-gradient(#3b4b80,#8c7d9f ${(y*.55).toFixed(1)}%,#d8a08c ${(y*.9).toFixed(1)}%,#b8969e ${y}%)`}return m}
const yerde=(x,y)=>{const a=(x/W*2-1)*FOV*W/H,b=(1-y/H*2)*FOV,d=yz.map((v,i)=>v+sg[i]*a+yk[i]*b),t=-goz[1]/d[1];return[goz[0]+d[0]*t,goz[2]+d[2]*t]};
function goster3(){for(let i=0;i<N;i++){rg[i*2]=h[i];rg[i*2+1]=su[i]}gl.viewport(0,0,O.width,O.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,NX,NZ,gl.RG,gl.FLOAT,rg);const e=U.son*U.son*(3-2*U.son);
  gl.uniformMatrix4fv(uy.M,false,kamera());gl.uniform3fv(uy.G,nr(kar([-.62,.62,-.28],[-.80,.34,-.42],e)));gl.uniform3fv(uy.E,goz);gl.uniform3fv(uy.GR,kar([1.0,.93,.80],[1.12,.70,.42],e));gl.uniform3fv(uy.SR,kar([.62,.70,.82],[.74,.56,.60],e));gl.uniform1f(uy.ak,e);gl.uniform1f(uy.zm,performance.now()/1000);gl.uniform1f(uy.dp,D*U.il+.035);gl.drawElements(gl.TRIANGLES,U.ns,gl.UNSIGNED_INT,0)}
/* ---- akış ---- */
function mod(m){U.mod=m;K.dataset.mod=m;$('#oy').hidden=m!=='oy';yol.style.overflowY=m==='oy'||m==='bitiyor'?'hidden':''}
function yazi(){const f=U.il;let k=0;while(k<T.length-1&&f>=T[k+1][0])k++;$('.derin',K).textContent=Math.round(f*1857).toLocaleString('tr-TR')+' m';$('.zaman',K).textContent=f>=1?'Bugün':((1-f)*6).toLocaleString('tr-TR',{minimumFractionDigits:1,maximumFractionDigits:1})+' milyon yıl önce';$('.yas',K).textContent=f>.01?`Şu an ${T[k][2]} yaşındaki kayadasın`:'Parmağını sürükle, su aksın'}
function ilerle(m){U.il=Math.min(1,U.il+m/66);yazi();if(U.il>=1&&U.mod==='oy'){const o=(a,b)=>{let s=0,n=0;for(const i of nehir){const z=((i/NX|0)-NZ/2)*DX;if(z>=a&&z<b){s+=(i%NX-NX/2)*DX;n++}}return n?s/n:null};U.ox=o(3,7)??o(-13,13);U.ox2=o(-3,1)??U.ox;U.bek=1.1;el=null;mod('bitiyor')}}
function ornekYol(d){U.tur+=d;const z=-WZ/2+U.tur*5;if(z<WZ/2)for(let k=0;k<6;k++){const q=z+d*5*k/6;isle(1.5*Math.sin(q*.55)+.7*Math.sin(q*1.3+1),q)}if(U.il<.98)U.il+=d/7}
function adim(d){if(U.mod==='bekle')ornekYol(d);else if(U.mod==='bitiyor'){if((U.bek-=d)<0){U.son=Math.min(1,U.son+d/4);if(U.son>=1&&(U.bek<-5.2)){$('.sonuc h2',K).textContent='Bu senin kanyonun';mod('bitti')}}}asindir();asindir()}
let el=null;const oy=$('#oy'),yer=e=>{const r=O.getBoundingClientRect();return yerde(e.clientX-r.left,e.clientY-r.top)};
K.addEventListener('click',e=>{if(e.target.closest('.basla')){sifirla();U.son=0;yazi();mod('oy')}});
oy.onpointerdown=e=>{if(el)return;e.preventDefault();oy.setPointerCapture(e.pointerId);el={n:e.pointerId,q:yer(e)};isle(...el.q)};
oy.onpointermove=e=>{if(!el||e.pointerId!==el.n)return;for(const c of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){if(!el)return;const q=yer(c),m=Math.hypot(q[0]-el.q[0],q[1]-el.q[1]);if(m<.03)continue;const n=Math.ceil(m/.07);for(let i=1;i<=n;i++)isle(el.q[0]+(q[0]-el.q[0])*i/n,el.q[1]+(q[1]-el.q[1])*i/n);el.q=q;ilerle(m)}};
oy.onpointerup=oy.onpointercancel=()=>{el=null};oy.oncontextmenu=e=>e.preventDefault();
hazir=i=>{if(i===OY&&U.mod==='bekle'&&U.tur>5)return;if(i!==OY&&U.mod!=='bekle'){sifirla();U.son=U.tur=0;mod('bekle')}};
kur();olc();mod('bekle');yazi();addEventListener('resize',olc);
let once=0;(function don(z){const d=Math.min(.04,(z-once)/1000||0);once=z;ciz();if(hazirGL&&Math.abs(KB.p-OY)<1&&!document.hidden&&(Math.abs(KB.p-OY)<.002||!(U.kare=(U.kare||0)+1&3)||U.kare<3)){adim(d);goster3()}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
