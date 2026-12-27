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

const SAHNE=[["liman","Doğduğu şehir Trabzon, 1800’lerden bir resim",{"c":[0.4,0.4],"p":0.55}],["nine","Babaannesi Gülbahar Hatun’un türbesi, Trabzon, bugün",{"c":[0.5,0.45]}],["kuyum","Elinde yakut bir kâseyle, 1558 tarihli minyatür",{"c":[0.42,0.35],"p":0.55}],["kefe","Yönettiği Kefe’nin surları, Kırım, bugün",{"c":[0.5,0.4]}],["kefe2","Kefe Kalesi, Kırım, bugün",{"c":[0.5,0.45]}],["kefe3","Kefe, 1622’den bir baskı",{"c":[0.5,0.3],"p":0.55}],["selim","Babası Selim tahtta, 1584 dolaylarından minyatür",{"c":[0.45,0.35],"p":0.55}],["manisa","Annesi için yapılan cami, Manisa, bugün",{"c":[0.5,0.45]}],["caldiran","Çaldıran Savaşı, 1525 dolaylarından minyatür",{"c":[0.5,0.45],"p":0.55}],["manisa2","Annesi için yapılan cami, Manisa, bugün",{"c":[0.5,0.5]}],["mercidabik","Mercidabık Savaşı, Osmanlı minyatürü",{"c":[0.5,0.4],"p":0.55}],["misir","Babası Mısır seferinde, sonradan yapılmış bir tablo",{"c":[0.5,0.3],"p":0.55}],["taht","Tahta çıkış töreni, Osmanlı minyatürü",{"c":[0.6,0.25],"p":0.55}],["belgrad","Belgrad alındıktan sonra çadırında, 1558 tarihli minyatür",{"c":[0.5,0.4],"p":0.55}],["rodos","Rodos kuşatmasında, 1558 tarihli minyatür",{"c":[0.5,0.35],"p":0.55}],["rodos2","Rodos kuşatması, 1558 tarihli minyatür",{"c":[0.5,0.5],"p":0.55}],["ibrahim","İbrahim Paşa’nın sarayı, İstanbul, bugün müze",{"c":[0.5,0.45]}],["fransuva","Fransa Kralı ve Süleyman, 1530’lardan iki tablo yan yana",{"c":[0.5,0.42],"p":0.45,"yuz":1}],["mohac","Mohaç Savaşı, 1588 tarihli minyatür",{"c":[0.5,0.45],"p":0.55}],["isyan","İsyanı bastıran İbrahim Paşa, 1530 dolayı Alman baskısı",{"c":[0.55,0.35],"p":0.55}],["harita","Süleyman, 1528 tarihli bir İtalyan haritasında",{"c":[0.5,0.5],"p":0.55}],["viyana","Viyana kuşatması, 1588 tarihli minyatür",{"c":[0.5,0.5],"p":0.55}],["sunnet","Şehzadeler şenliğe gelirken, 1588 tarihli minyatür",{"c":[0.5,0.5],"p":0.55}],["portre","Portresi, Venedik, 1530 dolayı",{"c":[0.47,0.42],"p":0.45,"yuz":1}],["elci","Fransız elçisini kabulü, 1558 tarihli minyatür",{"c":[0.4,0.4],"p":0.55}],["meydan","At Meydanı’ndan geçerken, 1533’te çizildi",{"c":[0.5,0.4],"p":0.55}],["barbaros","Barbaros’u kabulü, 1558 tarihli minyatür",{"c":[0.5,0.35],"p":0.55}],["bagdat","Bağdat, Matrakçı Nasuh’un çizimi, 1537",{"c":[0.5,0.5],"p":0.55}],["pargali","İbrahim Paşa padişahın önünde, 1558 tarihli minyatür",{"c":[0.5,0.35],"p":0.55}],["istanbul","İstanbul, Matrakçı Nasuh’un çizimi, 1537",{"c":[0.5,0.4],"p":0.55}],["kirkuc","Portresi. Üstünde Latince “43 yaşında” yazıyor",{"c":[0.38,0.46],"p":0.45,"yuz":1}],["haseki","Hürrem için yapılan külliye, İstanbul, bugün",{"c":[0.5,0.45]}],["preveze","Preveze Savaşı’nın haritası, 1500’ler",{"c":[0.5,0.5],"p":0.55}],["budin","Budin’de Kraliçe Isabella ile bebeği, minyatür",{"c":[0.5,0.5],"p":0.55}],["hint","Hint Okyanusu’ndaki Osmanlı gemileri, 1500’ler",{"c":[0.5,0.5],"p":0.55}],["estergon","Estergon kuşatması, 1500’lerden minyatür",{"c":[0.5,0.4],"p":0.55}],["pera","Fransız kadırgaları İstanbul’da, Ağustos 1544",{"c":[0.5,0.5],"p":0.55}],["sehzade","Oğlu Mehmed için yapılan Şehzade Camii, bugün",{"c":[0.5,0.55]}],["hayreddin","Barbaros Hayreddin Paşa, 1500’lerden portre",{"c":[0.5,0.25],"p":0.55}],["elkas","İranlı şehzade Elkas Mirza’nın gelişi, 1558 tarihli minyatür",{"c":[0.5,0.45],"p":0.55}],["van","Van Kalesi, bugün",{"c":[0.5,0.4]}],["halep","Halep Kalesi, savaştan önce",{"c":[0.5,0.4],"p":0.55}],["suley","Süleymaniye Camii, bugün",{"c":[0.5,0.4]}],["giray","Kırım Hanı Devlet Giray ile, 1551",{"c":[0.55,0.3],"p":0.55}],["egri","Eğri kuşatması, 1800’lerden bir tablo",{"c":[0.5,0.45],"p":0.55}],["mustafa","Şehzade Mustafa’nın idamı, 1588 tarihli minyatür",{"c":[0.5,0.35],"p":0.55}],["nahcivan","Nahçıvan seferinde, 1558 tarihli minyatür",{"c":[0.5,0.4],"p":0.55}],["amasya","İran elçisini kabulü, 1558 tarihli minyatür",{"c":[0.5,0.35],"p":0.55}],["hamam","Hürrem için yapılan hamam, Ayasofya’nın yanında, bugün",{"c":[0.5,0.45]}],["kubbe","Süleymaniye Camii’nin içi, bugün",{"c":[0.5,0.4]}],["hurrem","Hürrem Sultan, onu görmeyen bir ressamdan",{"c":[0.5,0.28],"p":0.45,"yuz":1}],["lorck","Danimarkalı ressam Melchior Lorck’un çizimi, 1559",{"c":[0.5,0.6],"p":0.45,"yuz":1}],["cerbe","Cerbe Kalesi’nin kuşatılması, 1560 dolaylarından harita",{"c":[0.5,0.5],"p":0.55}],["rustem","Rüstem Paşa Camii (önde), İstanbul, bugün",{"c":[0.5,0.4]}],["busbecq","Avusturya elçisi Busbecq, 1557’de İstanbul’da çizildi",{"c":[0.4,0.3],"p":0.55}],["kopru","Selden sonra yapılan Büyükçekmece Köprüsü, bugün",{"c":[0.5,0.4]}],["maglova","Mağlova su kemeri, bugün",{"c":[0.5,0.4]}],["malta","Malta kuşatması, 1500’lerin sonundan tablo",{"c":[0.5,0.4],"p":0.55}],["son","Son seferinde, 1568 tarihli minyatür",{"c":[0.5,0.3],"p":0.55}],["cenaze","Cenazesi Belgrad yolunda, 1500’lerden minyatür",{"c":[0.5,0.4],"p":0.55}]],
YAS={"5":["liman","O, 5 yaşında Trabzon’da büyüyordu. Babası Selim şehri yöneten şehzadeydi.","1499-1500"],
"6":["liman","O, 6 yaşında Trabzon’daydı. Çocukluğundan çok az şey biliniyor.","1500-1501"],
"7":["liman","O, 7 yaşında Trabzon’da öğretmeni Hayreddin Efendi’den ders alıyordu.","1501-1502"],
"8":["nine","O, 8 yaşında Trabzon’da ailesiyle yaşıyordu. Babaannesi Gülbahar Hatun da oradaydı.","1502-1503"],
"9":["nine","O, 9 yaşında Trabzon’da büyümeye devam ediyordu.","1503-1504"],
"10":["kuyum","O, 10 yaşlarında Trabzon’da bir ustadan kuyumculuk öğrendi diye anlatılır.","Kesin yılı bilinmiyor"],
"11":["kuyum","O, 11 yaşında bir şehzadeydi. Her şehzadenin bir el işi öğrenmesi beklenirdi.","1505-1506"],
"12":["nine","O, 12 yaşında Trabzon’da son yıllarını geçiriyordu. Yakında bir şehir yönetecekti.","1506-1507"],
"13":["liman","O, 13 yaşında hâlâ Trabzon’daydı. Bir yıl sonra buradan gemiyle ayrılacaktı.","1507-1508"],
"14":["kefe","O, 14 yaşında Kırım’daki Kefe şehrinin yöneticisi oldu. Annesi ve öğretmeni de yanındaydı.","Yaz 1509"],
"15":["kefe2","O, 15 yaşında Karadeniz’in kuzeyindeki Kefe’yi yönetiyordu.","1510"],
"16":["kefe3","O, 16 yaşında Kefe’deydi. Babası taht için kardeşleriyle savaşırken ona destek verdi.","1511"],
"17":["selim","O, 17 yaşındayken babası Selim padişah oldu.","Nisan 1512"],
"18":["manisa","O, 18 yaşında Manisa’yı yönetmeye gitti. Orada yedi yıl kaldı.","Nisan 1513"],
"19":["caldiran","O, 19 yaşındayken babası Çaldıran’da İran şahını yendi.","Ağustos 1514"],
"20":["manisa2","O, 20 yaşında Manisa’daydı. Oğlu Mustafa bu yıllarda doğdu.","1515"],
"21":["mercidabik","O, 21 yaşında Manisa’yı yönetirken babası Suriye’yi aldı.","Ağustos 1516"],
"22":["misir","O, 22 yaşındayken babası Mısır’ı aldı.","1517"],
"23":["manisa","O, 23 yaşında Manisa’da devlet yönetmeyi öğreniyordu.","1518"],
"24":["manisa2","O, 24 yaşında hâlâ Manisa’daydı. Tahta geçmesine bir yıl vardı.","1519"],
"25":["taht","O, 25 yaşında padişah oldu.","30 Eylül 1520"],
"26":["belgrad","O, 26 yaşında ilk seferine çıktı ve Belgrad’ı aldı.","Ağustos 1521"],
"27":["rodos","O, 27 yaşında Rodos Adası’nı kuşattı.","Temmuz 1522"],
"28":["rodos2","O, 28 yaşında Rodos’u teslim aldı. Yenilen şövalyelerin gitmesine izin verdi.","Aralık 1522"],
"29":["ibrahim","O, 29 yaşında en yakın dostu Sadrazam İbrahim Paşa’nın düğününe katıldı.","Mayıs 1524"],
"30":["fransuva","O, 30 yaşındayken Fransa Kralı savaşta esir düştü. Fransızlar yardım için ona yazdı.","1525"],
"31":["mohac","O, 31 yaşında Mohaç’ta Macar ordusunu yendi. Savaş birkaç saat sürdü.","29 Ağustos 1526"],
"32":["isyan","O, 32 yaşındayken Anadolu’da büyük bir isyan çıktı. İsyanı İbrahim Paşa bastırdı.","1527"],
"33":["harita","O, 33 yaşındayken ünü İtalya’ya ulaştı. Orada çizilen bir haritaya resmi kondu.","1528 dolayı"],
"34":["viyana","O, 34 yaşında Viyana’yı kuşattı ama alamadı. Kış yaklaşıyordu.","Eylül-Ekim 1529"],
"35":["sunnet","O, 35 yaşında oğulları için İstanbul’da haftalarca süren bir sünnet şenliği yaptı.","Haziran 1530"],
"36":["portre","O, 36 yaşındayken Avrupalı ressamlar onu görmeden portrelerini yapıyordu.","1530 dolayı"],
"37":["elci","O, 37 yaşında Avusturya seferine giderken yolda Fransız elçisini kabul etti.","5 Temmuz 1532"],
"38":["meydan","O, 38 yaşındayken İstanbul’a gelen bir ressam onu at üstünde çizdi.","1533"],
"39":["barbaros","O, 39 yaşında donanmanın başına Barbaros’u geçirdi.","1533-1534"],
"40":["bagdat","O, 40 yaşında Bağdat’a girdi.","30 Kasım 1534"],
"41":["pargali","O, 41 yaşında, yıllarca en yakın dostu olan İbrahim Paşa’yı idam ettirdi.","Mart 1536"],
"42":["istanbul","O, 42 yaşında Korfu’yu kuşattı, alamadan İstanbul’a döndü. Şehir o yıl böyle çizildi.","1537"],
"43":["kirkuc","O, 43 yaşındayken donanması Preveze’de Avrupa’nın birleşik donanmasını yendi.","28 Eylül 1538"],
"44":["haseki","O, 44 yaşındayken eşi Hürrem için İstanbul’da cami, okul ve aşevi yapılıyordu.","1539"],
"45":["preveze","O, 45 yaşında, Preveze’de yendiği Venedik ile barış yaptı.","1540"],
"46":["budin","O, 46 yaşında Budin’i aldı. Bebek kralı ve annesini çadırında kabul etti.","Ağustos 1541"],
"47":["hint","O, 47 yaşında Portekiz kralına barış şartlarını yazdı. İki ülke Hint Okyanusu’nda çekişiyordu.","Mayıs 1542"],
"48":["estergon","O, 48 yaşında Macaristan’da Estergon Kalesi’ni aldı.","Ağustos 1543"],
"49":["pera","O, 49 yaşındayken Fransız gemileri İstanbul’a geldi. İki ülke artık müttefikti.","Ağustos 1544"],
"50":["sehzade","O, 50 yaşındayken genç yaşta ölen oğlu Mehmed için bir cami yükseliyordu.","1545"],
"51":["hayreddin","O, 51 yaşında ünlü denizcisi Barbaros’u kaybetti.","1546"],
"52":["elkas","O, 52 yaşında İran şahının kaçan kardeşini sarayında ağırladı.","1547"],
"53":["van","O, 53 yaşında Van’ı aldı.","Ağustos 1548"],
"54":["halep","O, 54 yaşında İran seferindeydi. Kışı Halep’te geçirdi.","1548-1549"],
"55":["suley","O, 55 yaşında Süleymaniye Camii’nin inşaatını başlattı.","13 Haziran 1550"],
"56":["giray","O, 56 yaşında genç Devlet Giray’ı Kırım’ın başına geçirdi.","1551"],
"57":["egri","O, 57 yaşındayken ordusu Eğri Kalesi’ni alamadı. İçeridekiler haftalarca direndi.","Eylül-Ekim 1552"],
"58":["mustafa","O, 58 yaşında kendi oğlu Mustafa’yı idam ettirdi.","Ekim 1553"],
"59":["nahcivan","O, 59 yaşında ordusuyla İran topraklarındaki Nahçıvan’a yürüdü.","Yaz 1554"],
"60":["amasya","O, 60 yaşında Amasya’da İran ile barış yaptı.","1 Haziran 1555"],
"61":["hamam","O, 61 yaşındayken Hürrem için Ayasofya’nın yanına yapılan hamam açıldı.","1556-1557"],
"62":["kubbe","O, 62 yaşında Süleymaniye Camii’ni açtı.","7 Haziran 1557"],
"63":["hurrem","O, 63 yaşında eşi Hürrem’i kaybetti.","Nisan 1558"],
"64":["lorck","O, 64 yaşındayken iki oğlu taht için savaştı. Bu yüz o yıl çizildi.","1559"],
"65":["cerbe","O, 65 yaşındayken donanması Tunus açıklarında, Cerbe’de İspanyol donanmasını yendi.","Mayıs 1560"],
"66":["rustem","O, 66 yaşında damadı ve sadrazamı Rüstem Paşa’yı kaybetti.","Temmuz 1561"],
"67":["busbecq","O, 67 yaşında Avusturya ile barış yaptı. Anlaşmayı bu elçi görüştü.","1562"],
"68":["kopru","O, 68 yaşında İstanbul yakınında sele yakalandı ve zor kurtuldu. Yıkılan köprünün yerine bu yapıldı.","1563"],
"69":["maglova","O, 69 yaşındayken selin yıktığı dev su kemeri yeniden yapıldı.","1564"],
"70":["malta","O, 70 yaşındayken ordusu Malta’yı kuşattı ama alamadı.","Mayıs-Eylül 1565"],
"71":["son","O, 71 yaşında son seferine çıktı. Zigetvar önünde, çadırında öldü.","Eylül 1566"]};
window.kanuniYas=()=>YasKur({id:'yas',renk:Array.from({length:10},(_,i)=>`kanuni/yas${i+1}.webp`),derin:'kanuni/yasderin.webp',sahne:SAHNE,bas:18,ilk:5,son:99,zemin:[13,35,80],yas:n=>n>71?['cenaze',`O bu yaşı göremedi. 71 yaşında öldü, senden ${n-71} yaş küçüktü.`,'']:YAS[n]})}
