/* 'O senin yaşındayken' sayfası: ortak yaş motoru (yas.js) bu kartın iskeletine uyarlandı */
'use strict';
{const $=(s,e=document)=>e.querySelector(s),kis=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,dal=(e,s)=>{if(e.textContent!==s)e.textContent=s},tuval=(c,M,o)=>{const d=Math.min(o,devicePixelRatio||1);c.width=Math.round(M.W*d);c.height=Math.round(M.H*d)};
const Ses={c:null,b:null,
  ac(){try{this.c=this.c||new(window.AudioContext||window.webkitAudioContext)();if(this.c.state!=='running')this.c.resume()}catch(e){}return this.c},
  get var(){return this.c&&this.c.state==='running'},
  gur(){if(!this.b){const n=this.c.sampleRate*2,b=this.c.createBuffer(1,n,this.c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.b=b}return this.b},
  /* tek vuruş: süzülmüş gürültü */
  vur(f,q,g,s,tip='bandpass',gec=0,f2=0){if(!this.var)return;const c=this.c,t=c.currentTime+gec,b=c.createBufferSource(),k=c.createBiquadFilter(),a=c.createGain();b.buffer=this.gur();b.loop=true;k.type=tip;k.frequency.setValueAtTime(f,t);if(f2)k.frequency.exponentialRampToValueAtTime(f2,t+s);k.Q.value=q;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.012,s*.2));a.gain.exponentialRampToValueAtTime(.0001,t+s);b.connect(k).connect(a).connect(c.destination);b.start(t,Math.random()*1.5);b.stop(t+s+.02)},
  ton(f,g,s,tip='sine',gec=0,f2=0){if(!this.var)return;const c=this.c,t=c.currentTime+gec,o=c.createOscillator(),a=c.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.02,s*.25));a.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(a).connect(c.destination);o.start(t);o.stop(t+s+.02)},
  /* sürekli gürültü: {f,g} ayarlanır */
  akis(f,q,tip='bandpass'){if(!this.var)return null;const c=this.c,b=c.createBufferSource(),k=c.createBiquadFilter(),a=c.createGain();b.buffer=this.gur();b.loop=true;k.type=tip;k.frequency.value=f;k.Q.value=q;a.gain.value=0;b.connect(k).connect(a).connect(c.destination);b.start();return{k,a,koy(g,f,h=.08){const t=c.currentTime;a.gain.setTargetAtTime(g,t,h);if(f)k.frequency.setTargetAtTime(f,t,h)},kes(){a.gain.setTargetAtTime(0,c.currentTime,.1);setTimeout(()=>b.stop(),700)}}},
  dosya:{},async cal(u,g=1,hiz=1){if(!this.var)return null;const c=this.c;try{let b=this.dosya[u];if(!b)b=this.dosya[u]=await c.decodeAudioData(await(await fetch(u)).arrayBuffer());const s=c.createBufferSource(),a=c.createGain();s.buffer=b;s.playbackRate.value=hiz;a.gain.value=g;s.connect(a).connect(c.destination);s.start();return{s,a}}catch(e){return null}}};
['pointerup','touchend','click','keydown'].forEach(n=>addEventListener(n,()=>Ses.ac(),{passive:true}));

const GL={
  ac(c,o={}){return c.getContext('webgl2',Object.assign({alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'},o))},
  prog(g,v,f){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;\n'+s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);const u={};const n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name.replace('[0]','');u[a]=g.getUniformLocation(p,a)}return{p,u}},
  doku(g,i,o={}){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!o.alfa);if(i)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);const w=o.tekrar?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(o.mip){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);return t},
  tam:'out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}',
  yuk(u){return new Promise((o,x)=>{const i=new Image;i.onload=()=>i.decode?i.decode().then(()=>o(i),()=>o(i)):o(i);i.onerror=()=>x(new Error(u));i.src=u})}
};
/* yas.js: "O senin yaşındayken" sayfasının ortak motoru. Kişiye özel hiçbir şey içermez; kullanımı yas_nasil.md dosyasında.
   Yaş yana çekilerek değişir. Bakış, eski fotoğrafın derinliğinden geçip yeni fotoğrafa varır; yaş küçülürken aynı yol geri gidilir. */

const YasFs=`in vec2 v;uniform sampler2D A,B,dA,dB;uniform float u,t,sk;uniform vec2 yz,en,ka,kb,ba,bb;uniform vec3 oa,ob,ze;uniform vec4 yr,fa,fb,fc,fd,su;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb2(vec2 q){return .55*gur(q)+.3*gur(q*2.1+7.)+.15*gur(q*4.3+3.);}vec2 ay(vec2 k){return clamp(1.-abs(1.-abs(k)),.002,.998);}
/* bayrak: verilen elipsin içinde kumaş dalgalanır */
vec2 bay(vec2 q,vec4 f){if(f.z<=0.)return vec2(0.);vec2 e=(q-f.xy)/f.zw;float r=dot(e,e);if(r>1.)return vec2(0.);float w=(1.-r)*(1.-r),s=e.x*4.2+e.y*1.7-t*3.1;return w*vec2(.006*sin(s*1.3+1.),.011*sin(s))*min(1.,f.z*7.);}
/* derinlik haritasında ışın yürüt: z ileri gidiş, s yana kayış, bl hız bulanıklığı */
vec3 vur(sampler2D C,sampler2D D,vec2 q,vec2 c,float z,vec2 s,vec4 f1,vec4 f2,float bl,out float dr){
  float d=1.,h=0.;vec2 k=q,kp=q;float hp=0.,dp=1.;
  for(float i=0.;i<=28.;i++){d=1.-i/28.;k=c+(q-c)/max(.2,1.+z*(.30+1.20*d))-s*(d-.42);h=texture(D,ay(k)).r;if(h>=d)break;kp=k;hp=h;dp=d;}
  /* iki adımın arasını yarılayarak ince kesişimi bul: kenarlarda basamak kalmaz */
  for(int i=0;i<5;i++){float m=(d+dp)*.5;vec2 km=c+(q-c)/max(.2,1.+z*(.30+1.20*m))-s*(m-.42);float hm=texture(D,ay(km)).r;if(hm>=m){d=m;k=km;h=hm;}else{dp=m;kp=km;hp=hm;}}
  float a=dp-hp,b=max(h-d,0.);k=mix(kp,k,clamp(a/(a+b+1e-4),0.,1.));dr=h;
  vec2 e=k+bay(k,f1)+bay(k,f2),gx=dFdx(q),gy=dFdy(q);vec3 r=textureGrad(C,ay(e),gx,gy).rgb;
  if(bl>.001){float j=h1(q*en+t);for(float i=1.;i<8.;i++)r+=textureGrad(C,ay(e-(e-c)*bl*h*(i-j)/7.),gx,gy).rgb;r/=8.;}return r;}
void main(){vec2 P=v*en,q=(P-yr.xy)/yr.zw;float ust=smoothstep(su.x,su.y,P.y),alt=smoothstep(su.z,su.w,P.y);if(ust*alt<=0.){o=vec4(ze,1.);return;}
  float da=0.,db=0.;vec3 r,a,b;vec2 qa=oa.xy+(q-oa.xy)/oa.z,qb=ob.xy+(q-ob.xy)/ob.z;
  if(u<=0.)r=vur(A,dA,qa,ka,0.,ba,fa,fb,0.,da);
  else if(sk>.5){/* sakin sahne: yakınlaşma yok, bir fotoğraf ötekine yavaşça karışır */r=mix(vur(A,dA,qa,ka,0.,ba,fa,fb,0.,da),vur(B,dB,qb,kb,0.,bb,fc,fd,0.,db),u);}
  else{float g=fb2(q*vec2(5.,6.)+3.)-.5,w=1.-u;
    /* havanın rengi varılan fotoğrafın kendisinden gelir */
    vec3 ha=mix(ze,textureLod(B,vec2(.5,.30),7.).rgb,.35)*1.03;
    /* eski sahnenin içinden geçilir: uzaklar önce erir, yakındakiler büyüyüp yanımızdan geçer. yz.x: eski sahnede gerçek yüz var; az büyür, bükülmeden bir bütün olarak erir */
    a=vur(A,dA,qa,ka,yz.x>.5?.55*pow(u,1.5):5.2*pow(u,1.55),ba,fa,fb,.20*u*(1.-yz.x),da);
    b=vur(B,dB,qb,kb,(yz.y>.5?-.10:-.24)*w*w,bb,fc,fd,0.,db);
    float o1=mix(.22,.60,smoothstep(.04,.85,da)),pa=1.-smoothstep(o1,o1+.24,u+g*.12);
    a=mix(a,ha,smoothstep(.10,.55,u)*.45*(1.-da));b=mix(ha,b,yz.x+yz.y>.5?smoothstep(.34,.80,u):smoothstep(.18+.14*(1.-db),.56+.18*(1.-db),u));
    if(yz.x>.5){a=mix(a,ha,smoothstep(.10,.46,u));pa=1.-smoothstep(.40,.50,u);}
    r=mix(b,a,pa);}
  r=mix(ze,r,ust);r=mix(ze,r,alt);r+=(h1(P+fract(t)*7.)-.5)*.014*ust*alt;o=vec4(r,1.);}`;
class YasSahne{
  constructor(c,D){this.c=c;this.D=D;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!this.g)this.x=c.getContext('2d');this.T=new Map;this.im=[];this.u=0;this.yn=1;this.t=0;this.o={a:[.5,.5,1],b:[.5,.5,1]};
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.T.clear();this.P=null});c.addEventListener('webglcontextrestored',()=>this.kur())}
  kur(){const g=this.g;if(!g||this.P)return;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',YasFs);this.va=g.createVertexArray()}
  /* dosyalar gerektikçe iner: ilk sahnenin dosyası sayfa açılmadan, ötekiler arkadan */
  dosya(f){return this.im[f]?.p||(this.im[f]={},this.im[f].p=GL.yuk(this.D.renk[f]).then(i=>{this.im[f].i=i}).catch(()=>{delete this.im[f]}))}
  async yukle(ad){this.kur();if(!this.dr)this.dr=await GL.yuk(this.D.derin);await this.dosya(this.D.s[ad].f);if(!this.a)this.a=ad;(async()=>{for(let f=0;f<this.D.renk.length;f++)await this.dosya(f)})()}
  var(ad){const f=this.D.s[ad].f;if(!this.im[f])this.dosya(f);return!!this.im[f]?.i&&!!this.dr}
  /* sahneyi ekran kartına koy; en çok beş sahne durur */
  al(ad){const g=this.g,s=this.D.s[ad];let T=this.T.get(ad);if(T){this.T.delete(ad);this.T.set(ad,T);return T}
    const kes=(im,x,y,w,h,mip)=>{const k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(im,x*w,y*h,w,h,0,0,w,h);const d=GL.doku(g,k,mip?{mip:true}:undefined);k.width=0;return d};
    const im=this.im[s.f].i,w=im.naturalWidth/3;T=[kes(im,s.x,s.y,w,w*1.25,1),kes(this.dr,s.dx,s.dy,240,300)];this.T.set(ad,T);if(this.T.size>5)for(const[k,E]of this.T)if(k!==this.a&&k!==this.b&&k!==ad){E.forEach(d=>g.deleteTexture(d));this.T.delete(k);break}return T}
  /* od: bakışın sahnedeki yeri [x,y,yakınlık] */
  git(ad,yn,od,hemen){if(hemen){if(!this.var(ad)){this.bek=[ad,yn,od,1];return}this.a=ad;this.b=null;this.u=0;this.bek=null;this.o.a=[...od];this.h=od;return}
    if(this.b||!this.var(ad)){this.bek=[ad,yn,od];return}this.bek=null;if(ad===this.a){this.h=od;return}this.b=ad;this.yn=yn;this.u=0;this.o.b=[...od];this.hb=od}
  sakinMi(){const S=this.D.s;return!!(S[this.a]?.sakin||this.b&&S[this.b].sakin)}
  adim(dt,t){this.t=t;if(this.b){const ac=this.bek&&this.bek[0]!==this.b;this.u+=dt/(ac?.55:this.sakinMi()?2.6:1.6);if(this.u>=1){this.a=this.b;this.b=null;this.u=0;this.o.a=this.o.b;this.h=this.hb}}
    else if(this.h){const k=1-Math.exp(-dt*(this.sakinMi()?.9:2.4));for(let i=0;i<3;i++)this.o.a[i]+=(this.h[i]-this.o.a[i])*k}
    if(!this.b&&this.bek){const b=this.bek;this.bek=null;this.git(...b)}}
  ciz(W,H,yr,su,ze,sal=1){if(!this.a||!this.var(this.a))return;if(!this.g)return this.duz(W,H,yr,su,ze);const g=this.g,P=this.P;if(!P||g.isContextLost())return;const n=P.u,S=this.D.s,A=S[this.a],B=S[this.b||this.a],tb=this.al(this.b||this.a),ta=this.al(this.a),t=this.t;
    g.viewport(0,0,this.c.width,this.c.height);g.useProgram(P.p);g.bindVertexArray(this.va);
    /* yaş küçülürken aynı yolculuk geriye oynar */
    const sk=this.sakinMi(),ge=!sk&&this.b&&this.yn<0,u=this.b?(ge?1-this.u:this.u):0,e=lerp(u,u*u*(3-2*u),sk?1:.6),x=.034*Math.sin(t*.42)*sal,y=.016*Math.sin(t*.31+1)*sal,o=[0,0,0,0],X=ge?B:A,Z=ge?A:B,ox=this.o.a,oz=this.b?this.o.b:this.o.a;
    (ge?[tb,ta]:[ta,tb]).forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d[0]);g.activeTexture(g.TEXTURE2+i);g.bindTexture(g.TEXTURE_2D,d[1])});['A','B','dA','dB'].forEach((k,i)=>g.uniform1i(n[k],i));
    g.uniform1f(n.u,this.b?kis(e,.0011,.9995):0);g.uniform1f(n.sk,sk?1:0);g.uniform2f(n.yz,X.yuz?1:0,Z.yuz?1:0);g.uniform1f(n.t,t%400);g.uniform2f(n.en,W,H);g.uniform2f(n.ka,...X.c);g.uniform2f(n.kb,...Z.c);g.uniform2f(n.ba,x*X.p,y*X.p);g.uniform2f(n.bb,x*Z.p,y*Z.p);g.uniform3f(n.oa,...(ge?oz:ox));g.uniform3f(n.ob,...(ge?ox:oz));
    g.uniform4f(n.yr,...yr);g.uniform4f(n.su,...su);g.uniform4f(n.fa,...(X.b?.[0]||o));g.uniform4f(n.fb,...(X.b?.[1]||o));g.uniform4f(n.fc,...(Z.b?.[0]||o));g.uniform4f(n.fd,...(Z.b?.[1]||o));g.uniform3f(n.ze,...ze);g.drawArrays(g.TRIANGLES,0,3)}
  /* WebGL yoksa: aynı fotoğraflar düz, yumuşak geçişle */
  duz(W,H,yr,su,ze){const x=this.x,o=this.c.width/W,k=(ad,al,od)=>{const s=this.D.s[ad],im=this.im[s.f].i,b=im.naturalWidth/3,w=b/od[2],h=w*1.25;x.globalAlpha=al;x.drawImage(im,s.x*b+od[0]*(b-w),s.y*b*1.25+od[1]*(b*1.25-h),w,h,...yr);x.globalAlpha=1},z=a=>`rgba(${ze.map(v=>Math.round(v*255))},${a})`;x.setTransform(o,0,0,o,0,0);x.fillStyle=z(1);x.fillRect(0,0,W,H);k(this.a,1,this.o.a);if(this.b)k(this.b,this.u,this.o.b);
    for(const[a,b]of[[su[0],su[1]],[su[2],su[3]]]){const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,z(1));g.addColorStop(.5,z(.5));g.addColorStop(1,z(0));x.fillStyle=g;b>a?x.fillRect(0,0,W,b):x.fillRect(0,b,W,H-b)}}
}
/* sayfanın gövdesi (Kur listesine konur) */
const yasBolum=(id,ad,giris,not,etiket)=>[id,ad,{ek:'bel yas',html:`<div class="yo" data-tut="yan"><canvas class="ys" role="img" aria-label="${etiket}"></canvas><p class="yg">${giris}${not?`<small>${not}</small>`:''}</p><div class="yy" aria-live="polite"><p class="y1"></p><p class="y2"></p><small class="y3"></small></div><div class="yk" role="slider" tabindex="0" aria-label="Yaşın" aria-valuemin="5" aria-valuemax="99" aria-valuenow="0"></div></div><small class="et ye"></small>`}];
/* v: {id, renk:[dosya], derin, sahne:[[ad,alt yazı,{c:[x,y] bakış noktası,p:kayma gücü,b:bayrak elipsleri,yuz:1 gerçek yüz var,sakin:1 yavaş ve düz karışma}]], yas:n=>[sahne,cümle,tarih,x,y,yakınlık], bas, ilk, son, zemin:[r,g,b], ust:üstteki boşluk} */
function YasKur(v){const K=$('#'+v.id),q=s=>$(s,K),LV={};v.sahne.forEach(([a,et,o],i)=>LV[a]={f:i/6|0,x:i%3,y:(i%6)/3|0,dx:i%5,dy:i/5|0,c:[.5,.45],p:1,et,...o});
 const tv=q('.ys'),Sh=new YasSahne(tv,{renk:v.renk,derin:v.derin,s:LV}),kad=q('.yk'),yz=q('.yy'),gir=q('.yg'),EN=v.ilk??5,EB=v.son??99,ZE=v.zemin.map(a=>a/255);kad.setAttribute('aria-valuemin',EN);kad.setAttribute('aria-valuemax',EB);
 const NB=Array.from({length:9},()=>{const b=document.createElement('b');b.setAttribute('aria-hidden','true');kad.append(b);return b}),saat=()=>performance.now()/1000%600;let M=null;
 const O={v:v.bas,h:v.bas,n:v.bas,ys:v.bas,son:0,ac:0,dok:0,olcek:2,sy:0,to:0,alt:0,oy:0,Sh,
  /* sayıları diz: ortadaki büyük, yandakiler küçük */
  sayi(don){const W=M?M.W:393,by=don?parseFloat(getComputedStyle(NB[0]).fontSize):0,A=W*.275,C=W*.15,m=Math.round(this.v);NB.forEach((b,i)=>{const n=m+i-4,d=n-this.v-(this.it||0),a=Math.abs(d),g=n>=EN&&n<=EB&&a<2.5;b.style.visibility=g?'':'hidden';if(!g)return;dal(b,String(n));const k=Math.min(a,1),x=Math.sign(d)*(k*A+Math.max(a-1,0)*C),s=lerp(1,.40,k)*(1-Math.max(a-1,0)*.10);b.style.fontSize=don?by*s+'px':'';b.style.transform=`translateX(${x.toFixed(1)}px)`+(don?'':` scale(${s.toFixed(3)})`);b.style.opacity=(a<1?lerp(1,.62,a):Math.max(0,.62-(a-1)*.22-Math.max(0,a-2)*.8)).toFixed(2);b.classList.toggle('o',a<.5)})},
  yaz(n,hemen){const y=v.yas(n),k=()=>{dal(q('.y1'),`Sen ${n} yaşındasın.`);dal(q('.y2'),y[1]);dal(q('.y3'),y[2]||'');q('.y3').hidden=!y[2];q('.ye').innerHTML=LV[y[0]].et;yz.classList.remove('git');this.olc()};kad.setAttribute('aria-valuenow',n);kad.setAttribute('aria-valuetext',`${n} yaş. ${y[1]}`);clearTimeout(this.zm);if(hemen||sakin)k();else{yz.classList.add('git');this.zm=setTimeout(k,170)}},
  /* sayfa resmi çekilmeden önce çağrılır: büyütme yerine gerçek yazı boyu kullanılır */
  don(){NB.forEach(b=>b.style.fontSize='');this.sayi(1)},
  olc(){if(!M)return;this.hAlt=yz.getBoundingClientRect().top-M.K.getBoundingClientRect().top;if(!this.alt)this.alt=this.hAlt},
  sec(n,hemen){if(n===this.ys&&!hemen)return;const y=v.yas(n),yn=n>=this.ys?1:-1;this.ys=n;this.yaz(n,hemen);Sh.git(y[0],yn,[y[3]??.5,y[4]??.5,y[5]??1],hemen||sakin);if(!hemen){this.oy=1;gir.style.opacity=0;if(!sakin&&y[0]!==Sh.a&&!LV[y[0]].sakin&&!LV[Sh.a]?.sakin)Ses.vur(320,.5,.05,1.2,'bandpass',0,yn>0?900:140)}},
  git(n){this.h=kis(Math.round(n),EN,EB)},
  /* girişte fotoğrafın bakış noktası (yüz) giriş yazısı ile alttaki yazının ortasına oturur; dokununca fotoğraf tepeye kadar açılır */
  yer(){const W=M.W,ac=sakin?this.oy:this.ac,B=this.alt,w=Math.max(W*1.10,(B+64)*.8),h=w*1.25,u0=gir.offsetTop+gir.offsetHeight-6,bos=Math.max(40,B-u0),s=LV[Sh.a||v.yas(this.ys)[0]],o=Sh.o.a,fy=o[1]+(s.c[1]-o[1])*o[2],y0=Math.min(u0+6,u0+bos*.42-fy*h),ust=lerp(u0,0,ac);
   return[[-(w-W)/2,lerp(y0,-6,ac),w,h],[lerp(ust,-70,ac),lerp(ust+Math.min(70,bos*.30),-20,ac),B+4,B-lerp(Math.min(v.sis??70,bos*.36),v.sis??70,ac)]]},
  adim(dt,z=0){/* dokunulmadıysa sayılar bir kez hafifçe oynar: yana çekilir */const r=(z-1.6)/1.5;this.it=!this.oy&&!this.dok&&!sakin&&r>0&&r<1?Math.sin(r*6.283)*.30*Math.sin(r*3.1416):0;if(!this.dok){const e=this.h-this.v;this.v+=Math.abs(e)<.002?e:e*(1-Math.exp(-dt*(sakin?60:8.5)))}
    const n=kis(Math.round(this.v),EN,EB);if(n!==this.n){this.n=n;this.son=0;Ses.vur(1900+n*12,5,.05,.035)}else this.son+=dt;
    /* sayı durunca ya da yavaşlayınca sahne değişir */if(n!==this.ys&&this.son>(this.dok?.16:.07))this.sec(n);
    this.ac+=((this.oy?1:0)-this.ac)*(1-Math.exp(-dt*3));this.alt+=((this.hAlt||this.alt)-this.alt)*(1-Math.exp(-dt*7));this.sayi()},
  ciz(){if(!M)return;const[y,s]=this.yer();Sh.ciz(M.W,M.H,y,s,ZE,sakin?0:1)},
  boyut(){if(!M)return;tuval(tv,M,this.olcek);this.olc();this.alt=this.hAlt;this.sayi();this.ciz()},
  motor(m){M=m;this.boyut()}};
 /* yana çekme, savurma ve dokunma */
 {const e=$('#yol');let p=null;e.addEventListener('pointerdown',r=>{if(!r.isPrimary||!O.acik)return;p={x:r.clientX,y:r.clientY,v:O.v,X:r.clientX,T:r.timeStamp,hz:0,o:0}});
  addEventListener('pointermove',r=>{if(!p||!r.isPrimary)return;const x=r.clientX-p.x,y=r.clientY-p.y;if(!p.o){if(Math.abs(x)<7&&Math.abs(y)<7)return;if(Math.abs(y)>Math.abs(x)*1.2){p=null;return}p.o=1;O.dok=1;p.x=r.clientX;p.v=O.v;return}
   const d=r.timeStamp-p.T;if(d>0){p.hz=lerp(p.hz,(r.clientX-p.X)/d,.5);p.X=r.clientX;p.T=r.timeStamp}O.v=kis(p.v-(r.clientX-p.x)/(M.W*.135),EN-.3,EB+.3)});
  const bit=r=>{if(!p||!r.isPrimary)return;const s=p;p=null;if(s.o){O.dok=0;const h=r.timeStamp-s.T<90?s.hz:0;O.git(O.v-h*240/(M.W*.135));return}if(r.type!=='pointerup')return;const k=M.K.getBoundingClientRect(),x=r.clientX-k.left-M.W/2,a=Math.abs(x)/M.W;if(r.clientY-k.top>M.H-58||a<.10)return;O.git(Math.round(O.h)+Math.sign(x)*(r.clientY>kad.getBoundingClientRect().top?(a>.38?2:1):1))};
  addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
 kad.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];if(d){e.preventDefault();e.stopPropagation();O.git(O.h+d)}});
 /* motorun sayfa işleyicisi */
 O.sn={oyun:1,async yukle(){await Sh.yukle(v.yas(O.ys)[0]).catch(()=>{});O.boyut()},gir(){O.oy=0;O.ac=0;O.dok=0;O.h=O.v=O.n=v.bas;O.son=0;gir.style.opacity=1;O.sec(v.bas,1);O.boyut()},boyut(){O.boyut()},
  her(z,dt){dt=Math.min(dt,.1);O.adim(dt,z);Sh.adim(sakin?0:dt,sakin?1.2:saat());O.ciz();if(dt>0&&z>.8&&!sakin&&Sh.g){O.sy++;O.to+=dt;if(O.sy>=40){const r=O.to/O.sy;O.sy=O.to=0;if(r>.027&&O.olcek>.9){O.olcek*=.8;tuval(tv,M,O.olcek)}}}}};
 return O}

const SAHNE=[["porb","Porbandar’da doğduğu ev",{"c":[0.5,0.62]}],["rajkot","Rajkot’ta büyüdüğü ev, bugün",{"c":[0.42,0.45]}],["yedi","7 yaşındayken",{"c":[0.52,0.25],"p":0.45,"yuz":1}],["alfred","Rajkot’ta okuduğu lise",{"c":[0.5,0.45]}],["evli","Eşi Kasturba ile, 1915",{"c":[0.32,0.11],"p":0.45,"yuz":1}],["abi","Ağabeyi Laksmidas ile, 1886 (sağda)",{"c":[0.72,0.31],"p":0.45,"yuz":1}],["hukuk","Londra’da hukuk öğrencisiyken",{"c":[0.52,0.28],"p":0.45,"yuz":1}],["londraev","Londra’da öğrenciyken kaldığı ev, bugün",{"c":[0.35,0.45]}],["maritz","Trenden atıldığı istasyon, 1898",{"c":[0.42,0.5]}],["y1900","1900 yılında",{"c":[0.45,0.19],"p":0.45,"yuz":1}],["ambul","Hasta taşıma birliğinden, 1899-1900 dolayı",{"c":[0.5,0.42]}],["y1902","1902 yılında",{"c":[0.52,0.42],"p":0.45,"yuz":1}],["jo05","Johannesburg’da avukatken, 1905 dolayı",{"c":[0.52,0.28],"p":0.45,"yuz":1}],["ofis","Johannesburg’daki bürosunun önünde (ortada)",{"c":[0.43,0.43],"p":0.45,"yuz":1}],["phoenix","Phoenix çiftliğinde yaşayanlar",{"c":[0.45,0.45]}],["amb06","Hasta taşıma birliğinin başında",{"c":[0.52,0.42],"p":0.45,"yuz":1}],["lon06","Londra, 1906",{"c":[0.45,0.3],"p":0.45,"yuz":1}],["lon09","Londra, 1909",{"c":[0.45,0.33],"p":0.45,"yuz":1}],["grup12","Güney Afrika’da, 1912",{"c":[0.5,0.55]}],["kallen","Güney Afrika, 1913 (ayakta)",{"c":[0.49,0.14],"p":0.45,"yuz":1}],["yuru13","Güney Afrika’da, 1913-1914",{"c":[0.52,0.13],"p":0.45,"yuz":1}],["y1915","Hindistan’a dönünce, 1915",{"c":[0.51,0.36],"p":0.45,"yuz":1}],["kheda","Kheda’da, 1918",{"c":[0.6,0.27],"p":0.45,"yuz":1}],["y1921","1920’lerin başında",{"c":[0.47,0.38],"p":0.45,"yuz":1}],["ofis24","Mektup okurken, 1924",{"c":[0.36,0.3]}],["indira","21 günlük orucunda, 1924. Yanındaki çocuk: Indira Gandi",{"c":[0.42,0.38],"p":0.45,"yuz":1}],["cark25","Çıkrık başında, 1925",{"c":[0.55,0.2],"p":0.45,"yuz":1}],["bardoli","Bardoli, 1928",{"c":[0.42,0.42]}],["yuruyus","Tuz Yürüyüşü, 1930",{"c":[0.5,0.28],"p":0.45,"yuz":1}],["dandi","Dandi, Nisan 1930",{"c":[0.28,0.52],"p":0.45,"yuz":1}],["naidu","Sarocini Naidu ile, 1930",{"c":[0.3,0.13],"p":0.45,"yuz":1}],["chaplin","Charlie Chaplin ile, Londra, 1931",{"c":[0.71,0.35],"p":0.45,"yuz":1}],["hapis","1930’ların başında",{"c":[0.5,0.42]}],["bihar","Depremden sonra Bihar’da, 1934",{"c":[0.45,0.3],"p":0.45,"yuz":1}],["hut","Sevagram’daki kulübesi",{"c":[0.5,0.5]}],["nehru","Nehru ile, 1937 (sağda)",{"c":[0.63,0.26],"p":0.45,"yuz":1}],["bose","Subhas Çandra Bose ile, 1938",{"c":[0.45,0.31],"p":0.45,"yuz":1}],["mektup","Hitler’e yazdığı mektup, 1939",{"c":[0.5,0.4],"p":0.12}],["tagore40","Şair Tagore ile, 1940 (sağda)",{"c":[0.8,0.29],"p":0.45,"yuz":1}],["yaz40","Yazarken, 1940",{"c":[0.62,0.22],"p":0.45,"yuz":1}],["quit","Nehru ile kongrede, 1942",{"c":[0.34,0.23],"p":0.45,"yuz":1}],["agakhan","Tutulduğu Ağa Han Sarayı, Pune",{"c":[0.5,0.5]}],["kastur","Eşi Kasturba ile, 1942 dolayı",{"c":[0.6,0.32],"p":0.45,"yuz":1}],["simla","Simla’da, 1945",{"c":[0.5,0.17],"p":0.45,"yuz":1}],["lawrence","İngiliz bakan Pethick-Lawrence ile, 1946",{"c":[0.72,0.17],"p":0.45,"yuz":1}],["noakhali","Noakhali yollarında, 1946-1947",{"c":[0.57,0.17],"p":0.45,"yuz":1}],["abha","Yeğen torunlarıyla, 1947",{"c":[0.5,0.1],"p":0.45,"yuz":1}],["son","Son yürüyüşünün izleri, Delhi, bugün",{"c":[0.4,0.4]}]],
YAS={"5":["porb","Onun 5 yaşı hakkında çok az şey biliniyor. Kıyı kenti Porbandar’da büyüyordu.",""],
"6":["porb","O, 6 yaşında Porbandar’da okula gidiyordu. Çarpım tablosunu zor öğrendiğini sonradan yazdı.","1875-1876"],
"7":["yedi","O, 7 yaşında ailesiyle Rajkot’a taşındı. Bu fotoğraf o yaştan kalma.","1876"],
"8":["rajkot","O, 8 yaşında Rajkot’ta büyüyordu. Babası küçük bir devletin baş yöneticisiydi.","1877-1878"],
"9":["rajkot","O, 9 yaşında Rajkot’ta ilkokula gidiyordu.","1878-1879"],
"10":["rajkot","O, 10 yaşında kendi deyişiyle orta halli bir öğrenciydi.","1879-1880"],
"11":["alfred","O, 11 yaşında liseye başladı. Öyle utangaçtı ki okul biter bitmez kimseyle konuşmadan eve koşardı.","1881 dolayı"],
"12":["alfred","O, 12 yaşında bir lise öğrencisiydi. Öğretmeni kopya çekmesini işaret etti, o çekmedi.","1881-1882"],
"13":["evli","O, 13 yaşında Kasturba ile evlendirildi. Kasturba da çocuktu.","1883"],
"14":["alfred","O, 14 yaşında evli bir lise öğrencisiydi. Evlilik yüzünden okulda bir yıl kaybetti.","1883-1884"],
"15":["abi","O, 15 yaşında ağabeyinin bileziğinden altın çaldı. Sonra her şeyi babasına yazıp itiraf etti.","1884-1885"],
"16":["abi","O, 16 yaşında babasını kaybetti.","Kasım 1885"],
"17":["abi","O, 17 yaşında lisede okuyordu. Fotoğrafta sağda, ağabeyi Laksmidas’ın yanında.","1886"],
"18":["hukuk","O, 18 yaşında hukuk okumak için gemiyle Londra’ya gitti.","4 Eylül 1888"],
"19":["hukuk","O, 19 yaşında Londra’da İngiliz gibi görünmeye çalıştı. Dans ve keman dersi bile aldı.","1888-1889"],
"20":["londraev","O, 20 yaşında Londra’daki vejetaryenlere katıldı ve giderlerini yarıya indirdi.","1890"],
"21":["hukuk","O, 21 yaşında avukat oldu. İki gün sonra Hindistan’a doğru yola çıktı.","10-12 Haziran 1891"],
"22":["y1900","O, 22 yaşında Bombay’daki ilk davasında heyecandan tek soru soramadı ve parayı geri verdi.","1891-1892"],
"23":["maritz","O, 23 yaşında Güney Afrika’da trenden atıldı. Biletine bakmadılar, tenine baktılar.","Haziran 1893"],
"24":["y1900","O, 24 yaşında Güney Afrika’daki Hintlileri bir araya getiren bir örgüt kurdu.","22 Ağustos 1894"],
"25":["y1900","O, 25 yaşında Durban’da avukatlık yapıyor, haksızlığa uğrayan işçileri savunuyordu.","1894-1895"],
"26":["y1900","O, 26 yaşında Hindistan’a gelip Güney Afrika’da olanları anlatan yeşil kapaklı bir kitapçık bastırdı.","14 Ağustos 1896"],
"27":["y1900","O, 27 yaşında Durban’da öfkeli bir kalabalığın saldırısına uğradı. Saldıranlardan şikâyetçi olmadı.","13 Ocak 1897"],
"28":["y1900","O, 28 yaşında ayrımcı yasalara karşı dilekçe üstüne dilekçe yazıyordu.","1898"],
"29":["y1900","O, 29 yaşında Durban’da avukattı ve yeni yasalara karşı yazmayı sürdürüyordu.","1898-1899"],
"30":["ambul","O, 30 yaşında savaşta yaralı taşıyan binden çok gönüllüyü örgütledi.","Aralık 1899"],
"31":["y1902","O, 31 yaşında Durban’da avukattı. Bir yıl önce en küçük oğlunun doğumunu kendisi yaptırmıştı.","1900-1901"],
"32":["y1902","O, 32 yaşında kendisine armağan edilen mücevherleri almadı, halkın işine kullanılsın diye bıraktı.","Ekim 1901"],
"33":["jo05","O, 33 yaşında Johannesburg’da büro açtı ve bir gazete çıkarmaya başladı.","1903"],
"34":["ofis","O, 34 yaşında Johannesburg’daki veba salgınında hastalara baktı.","1904"],
"35":["phoenix","O, 35 yaşında bir kitaptan etkilenip herkesin birlikte çalıştığı bir çiftlik kurdu.","1904"],
"36":["amb06","O, 36 yaşında Johannesburg’da büyük bir toplantıda haksız yasaya uymama yemini etti.","11 Eylül 1906"],
"37":["lon06","O, 37 yaşında bu yasayı durdurmak için Londra’ya gidip bakanlarla görüştü.","Ekim-Kasım 1906"],
"38":["ofis","O, 38 yaşında ilk kez hapse girdi.","Ocak 1908"],
"39":["ofis","O, 39 yaşında yine hapisteydi. Bu kez ağır işlerde çalıştırıldı.","Ekim 1908"],
"40":["lon09","O, 40 yaşında Londra’dan dönen gemide bir kitap yazdı. Sağ eli yorulunca sol eliyle sürdürdü.","Kasım 1909"],
"41":["kallen","O, 41 yaşında arkadaşı Kallenbach’ın verdiği çiftlikte yaşıyor, sandalet dikmeyi öğreniyordu.","1910-1911"],
"42":["grup12","O, 42 yaşında çiftlikteki çocuklara ders veriyordu.","1911-1912"],
"43":["grup12","O, 43 yaşında Avrupalı giysilerini bıraktı.","1912"],
"44":["yuru13","O, 44 yaşında iki binden çok işçiyle sınırı yürüyerek geçti ve tutuklandı.","Kasım 1913"],
"45":["y1915","O, 45 yaşında 21 yıllık Güney Afrika döneminin ardından Hindistan’a döndü.","9 Ocak 1915"],
"46":["y1915","O, 46 yaşında Benares’te mücevherli prenslere “Bunları çıkarıp halka verin” dedi. Toplantı yarıda kaldı.","Şubat 1916"],
"47":["kheda","O, 47 yaşında Çamparan’da zorla çivit ektirilen köylülerin hakkını aradı.","Nisan 1917"],
"48":["kheda","O, 48 yaşında Kheda’da ürünü yanan köylülerin vergi vermeme direnişine öncülük etti.","1918"],
"49":["kheda","O, 49 yaşında bütün Hindistan’ı bir günlüğüne iş bırakmaya çağırdı.","6 Nisan 1919"],
"50":["y1921","O, 50 yaşında İngilizlerin verdiği madalyaları geri yolladı.","1 Ağustos 1920"],
"51":["y1921","O, 51 yaşında gömleğini ve başlığını bıraktı. Ömrünün sonuna kadar tek parça bez giydi.","Eylül 1921"],
"52":["y1921","O, 52 yaşında altı yıl hapse mahkûm edildi.","18 Mart 1922"],
"53":["ofis24","O, 53 yaşında hapisteydi. Bol bol okudu ve yazdı.","1922-1923"],
"54":["indira","O, 54 yaşında dinler arası kavga dursun diye 21 gün aç kaldı.","Eylül 1924"],
"55":["indira","O, 55 yaşında ilk ve tek kez Hindistan Ulusal Kongresi’nin başkanı oldu.","Aralık 1924"],
"56":["cark25","O, 56 yaşında hayatını yazmaya başladı. Yazılar her hafta gazetede çıktı.","Kasım 1925"],
"57":["cark25","O, 57 yaşında elde dokunan bezi yaymak için Hindistan’ı baştan başa dolaştı.","1927"],
"58":["bardoli","O, 58 yaşında Bardoli köylülerini destekledi. Köylüler vergi zammını geri aldırdı.","1928"],
"59":["cark25","O, 59 yaşında yabancı kumaş yaktığı için bir rupi para cezası aldı.","Mart 1929"],
"60":["dandi","O, 60 yaşında denize kadar yürüdü ve yerden bir avuç tuz alıp yasayı çiğnedi.","6 Nisan 1930"],
"61":["chaplin","O, 61 yaşında Londra’da Charlie Chaplin ile buluştu.","22 Eylül 1931"],
"62":["hapis","O, 62 yaşında hapisteyken açlık orucuna başladı. Altı gün sonra istediği anlaşma çıktı.","Eylül 1932"],
"63":["hapis","O, 63 yaşında 21 günlük bir oruç daha tuttu.","Mayıs 1933"],
"64":["bihar","O, 64 yaşında büyük depremin yıktığı Bihar’ı dolaştı.","Mart 1934"],
"65":["bihar","O, 65 yaşında parti üyeliğini bıraktı. Artık köylerle uğraşmak istiyordu.","Ekim 1934"],
"66":["hut","O, 66 yaşında Sevagram köyünde bir kulübeye yerleşti.","30 Nisan 1936"],
"67":["nehru","O, 67 yaşında köylere ucuz ve işe yarar bir eğitim getirmenin yolunu arıyordu.","1937"],
"68":["bose","O, 68 yaşında ülkeyi dolaşmayı ve bağımsızlık için görüşmeyi sürdürdü.","1938"],
"69":["mektup","O, 69 yaşında savaşı durdurması için Hitler’e mektup yazdı. İngilizler mektubu yollatmadı.","23 Temmuz 1939"],
"70":["tagore40","O, 70 yaşında dostu şair Tagore’u son kez ziyaret etti.","Şubat 1940"],
"71":["yaz40","O, 71 yaşında savaşa karşı tek tek kişilerle yürüyen yeni bir direniş başlattı.","Ekim 1940"],
"72":["quit","O, 72 yaşında İngilizlere “Hindistan’ı terk edin” dedi. Ertesi sabah tutuklandı.","8-9 Ağustos 1942"],
"73":["agakhan","O, 73 yaşında tutulduğu sarayda 21 gün aç kaldı.","Şubat 1943"],
"74":["kastur","O, 74 yaşında birlikte tutuldukları sarayda eşi Kasturba’yı kaybetti.","22 Şubat 1944"],
"75":["simla","O, 75 yaşında Simla’daki bağımsızlık görüşmelerine gitti.","Haziran 1945"],
"76":["lawrence","O, 76 yaşında İngiliz bakanlarla Hindistan’ın geleceğini konuştu.","1946"],
"77":["noakhali","O, 77 yaşında çatışmaları durdurmak için köy köy, çoğu zaman çıplak ayakla yürüdü.","1946-1947"],
"78":["son","O, 78 yaşında Delhi’de duaya yürürken öldürüldü.","30 Ocak 1948"]};
window.gandiYas=()=>YasKur({id:'yas',renk:[1,2,3,4,5,6,7,8].map(i=>`gandi/yas${i}.webp`),derin:'gandi/yasderin.webp',sahne:SAHNE,bas:18,ilk:5,son:99,zemin:[238,241,246],yas:n=>n>78?['son',`O bu yaşı göremedi. 78 yaşında öldü, senden ${n-78} yaş küçüktü.`,'']:YAS[n]})}
