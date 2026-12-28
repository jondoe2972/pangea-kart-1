/* kalip.js: kalıp kartların ortak motoru. Konuya özel hiçbir şey içermez; veri kalip/veri/<ad>.js, imza sahnesi kalip/<kalıp>.js içindedir.
   Kullanım: ../../kalip/KALIP.md, "Motorun kullanımı". Dayandığı dosyalar: motor.js, kur.js, gecgl.js. */
'use strict';
const KALIP=window.KALIP={},KY='kalip/';window.KV=window.KV||{};
/* ---------- renk: OKLCH, karşıtlık, fotoğraftan palet ---------- */
const Renk={
  sl:v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,ls:v=>255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055),
  lum(c){return .2126*this.sl(c[0])+.7152*this.sl(c[1])+.0722*this.sl(c[2])},
  oran(a,b){a=this.lum(a);b=this.lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)},
  lch(c){const[r,g,b]=c.map(this.sl),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360]},
  /* renk ekranın gösteremeyeceği kadar canlıysa canlılığı düşürülür, tonu değişmez */
  rgb(L,C,H){for(;;C*=.93){const a=C*Math.cos(H*Math.PI/180),b=C*Math.sin(H*Math.PI/180),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3,o=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
    if(C<.002||o.every(v=>v>-.002&&v<1.002))return o.map(v=>Math.round(kis(this.ls(kis(v)),0,255)))}},
  hex:c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join(''),coz:h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),
  /* tonu koruyarak zemine göre en az n karşıtlık */
  yeter(c,z,n=4.6){let[L,C,H]=this.lch(c);const yon=this.lum(z)<.2?1:-1;for(let i=0;i<60;i++){const o=this.rgb(L,C,H);if(this.oran(o,z)>=n)return o;L=kis(L+yon*.015);if(L<=0||L>=1)break}return yon>0?[255,255,255]:[12,12,12]},
  /* mini: küçük resmin pikselleri. Yaygın ton zemine, en canlı ayrı ton vurguya gider. sabit: [zemin,vurgu] elle verilmişse o kullanılır */
  palet(F,ton,sabit){const h=new Float32Array(36),alan=new Float32Array(36);let C1=0,n=0;F.forEach((px,f)=>{const a=new Float32Array(36),b=new Float32Array(36),ag=f?1:3;let A=0,B=0;for(const c of px){const[L,C,H]=this.lch(c);n++;C1+=C;if(L<.12||L>.97)continue;const k=(H/10|0)%36,p=Math.min(C,.09)+(C>.02?.01:0);a[k]+=p;A+=p;if(L>.35&&C>.07){const g=C**5;b[k]+=g;B+=g}}
      /* zeytin ve hardal tonları koyu zeminde çamur gibi durur */const cam=k=>ton!=='acik'&&k>5&&k<12?.4:1;for(let k=0;k<36;k++){alan[k]+=ag*a[k]/(A||1)*cam(k);h[k]+=ag*b[k]/(B+.003)}});
    const yum2=a=>a.map((v,i)=>v*.5+(a[(i+1)%36]+a[(i+35)%36])*.25),A=yum2(alan),B=yum2(h),tepe=a=>a.indexOf(Math.max(...a));const uz=(a,b)=>{const d=Math.abs(a-b)%360;return d>180?360-d:d};
/* önce vurgu: fotoğrafların en canlı rengi (kapak ağır basar); zemin ondan ayrı, en yaygın ton */let hv=Math.max(...B)>.02?tepe(B)*10+5:-1;const A2=hv<0?A:A.map((v,i)=>v*(uz(i*10+5,hv)>55?1:.28));let hz=tepe(A2)*10+5;if(hv<0)hv=(hz+70)%360;let cz=kis(C1/n*1.1,.035,.11);if(sabit){const z=this.lch(this.coz(sabit[0])),v=this.lch(this.coz(sabit[1]));hz=z[2];cz=Math.max(.03,z[1]);hv=v[2]}
    const z=ton==='acik'?this.rgb(.915,Math.min(cz,.055),hz):ton==='canli'?this.rgb(.43,Math.max(cz,.085),hz):this.rgb(.30,Math.max(cz,.05),hz),koyu=this.lum(z)<.2;
    const o={z,y:this.yeter(this.rgb(koyu?.97:.25,koyu?.014:.05,hz),z,7),v:this.yeter(this.rgb(koyu?.76:.5,.19,hv),z,4.6),
      /* fotoğraf üstü: koyu örtü + açık yazı, açık örtü + koyu yazı */
      kd:this.rgb(.17,Math.min(cz,.05),hz),ky:this.rgb(.985,.008,hz),kv:this.rgb(.74,.19,hv),ad:this.rgb(.955,Math.min(cz,.03),hz),ay:this.rgb(.21,.04,hz),av:this.rgb(.40,.15,hv),hz,hv};
    o.kv=this.yeter(o.kv,o.kd,7.4);o.av=this.yeter(o.av,o.ad,6.5);return o}};
/* ---------- sahne: tek WebGL tuvali, bütün sayfaların arkasında ---------- */
const SahFs=`in vec2 v;uniform sampler2D A,B,dA,dB,Y;uniform float u,t,md,yn,ya,yo;uniform vec2 en,ka,kb,ba,bb,gs;uniform vec4 oa,ob,yr;uniform vec3 ha;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb2(vec2 q){return .55*gur(q)+.3*gur(q*2.1+7.)+.15*gur(q*4.3+3.);}vec2 ay(vec2 k){return clamp(1.-abs(1.-abs(k)),.002,.998);}
/* derinlik haritasında ışın yürüt (yas.js'ten): z ileri gidiş, s yana kayış, bl hız bulanıklığı; dm = derinlik, özne maskesi, yer */
vec3 vur(sampler2D C,sampler2D D,vec2 q,vec2 c,float z,vec2 s,float bl,out vec4 dm){
  float d=1.,h=0.;vec2 k=q,kp=q;float hp=0.,dp=1.;
  for(float i=0.;i<=24.;i++){d=1.-i/24.;k=c+(q-c)/max(.2,1.+z*(.30+1.20*d))-s*(d-.42);h=texture(D,ay(k)).r;if(h>=d)break;kp=k;hp=h;dp=d;}
  for(int i=0;i<5;i++){float m=(d+dp)*.5;vec2 km=c+(q-c)/max(.2,1.+z*(.30+1.20*m))-s*(m-.42);float hm=texture(D,ay(km)).r;if(hm>=m){d=m;k=km;h=hm;}else{dp=m;kp=km;hp=hm;}}
  float a=dp-hp,b=max(h-d,0.);k=mix(kp,k,clamp(a/(a+b+1e-4),0.,1.));dm=vec4(h,texture(D,ay(k)).g,ay(k));
  vec2 gx=dFdx(q),gy=dFdy(q);vec3 r=textureGrad(C,ay(k),gx,gy).rgb;
  if(bl>.001){float j=h1(q*en+t);for(float i=1.;i<8.;i++)r+=textureGrad(C,ay(k-(k-c)*bl*h*(i-j)/7.),gx,gy).rgb;r/=8.;}return r;}
vec3 yuzey(sampler2D D,vec2 k){vec2 e=vec2(.007,.0046);return normalize(vec3((texture(D,ay(k-vec2(e.x,0))).r-texture(D,ay(k+vec2(e.x,0))).r)*7.,(texture(D,ay(k-vec2(0,e.y))).r-texture(D,ay(k+vec2(0,e.y))).r)*7.,1.));}
/* günün ışığı: gs.x 0 şafak, .5 öğle, 1 gece; gs.y güç. Yüzey eğimi derinlikten bulunur, güneş ve ay yandan vurur */
vec3 isik(vec3 r,vec3 n,float d){float h=gs.x,s0=1.-smoothstep(.08,.44,h),ak=smoothstep(.54,.70,h)*(1.-smoothstep(.72,.92,h)),ge=smoothstep(.68,.97,h),w=max(s0,ak);
  vec3 L=normalize(mix(mix(vec3(.05,-.75,.65),vec3(s0>ak?-.85:.85,-.22,.48),w),vec3(.55,-.6,.55),ge));float g=1.+(dot(n,L)-L.z)*mix(.30,.85,max(w,ge));
  vec2 e=vec2(en.x/en.y,1.),su=s0>ak?vec2(-.04,.40-.2*h):vec2(1.04,.10+.45*(h-.5));float m=exp(-pow(distance(v*e,su*e),2.)*3.4)*(1.-.35*d);
  vec3 q=r*g*mix(vec3(1.),vec3(1.08,.85,.70)*.86,w);q=1.-(1.-clamp(q,0.,1.))*(1.-vec3(1.,.50,.20)*m*.62*w);
  float l=dot(r,vec3(.3,.59,.11));vec3 nr=pow(mix(vec3(l),r,.40),vec3(1.30))*vec3(.30,.42,.68)*(.55+.6*max(g-.35,0.));nr+=vec3(.32,.45,.72)*pow(max(dot(n,L),0.),4.)*l*.42*smoothstep(.1,.5,d);
  nr+=vec3(.20,.30,.52)*exp(-pow(distance(v*e,vec2(.86,.06)*e),2.)*5.)*(1.-.8*d)*.55;return mix(r,mix(q,nr,ge),gs.y);}
void main(){vec2 qa=oa.xy+(v-.5)*oa.zw,qb=ob.xy+(v-.5)*ob.zw;vec4 da=vec4(0.),db=vec4(0.);vec3 r,a,b;float pa=1.;
  if(u<=0.)r=vur(A,dA,qa,ka,0.,ba,0.,da);
  else{float g=fb2(v*vec2(5.,9.)+3.)-.5,w=1.-u;
    if(md<.5){/* içinden geç: uzaklar erir, yakındakiler büyüyüp yandan geçer (yas.js) */vec3 z=ha*1.02;a=vur(A,dA,qa,ka,5.2*pow(u,1.55),ba,.20*u,da);b=vur(B,dB,qb,kb,-.09*w*w,bb,0.,db);
      float o1=mix(.22,.60,smoothstep(.04,.85,da.x));pa=1.-smoothstep(o1,o1+.24,u+g*.12);a=mix(a,z,smoothstep(.10,.55,u)*.45*(1.-da.x));b=mix(z,b,smoothstep(.18+.14*(1.-db.x),.56+.18*(1.-db.x),u));}
    else if(md<1.5){/* perde: önce arka plan değişir, özne en son gider */a=vur(A,dA,qa,ka,.34*u*u,ba,0.,da);b=vur(B,dB,qb,kb,-.08*w*w,bb,0.,db);float e=da.x*.62+da.y*.28+g*.16;pa=1.-smoothstep(e-.10,e+.10,u*1.32-.14);b=mix(ha,b,smoothstep(.0,.6,u));}
    else if(md<2.5){/* kayma: yeni kare aşağıdan ya da yukarıdan gelir, dikiş yakındaki şekillerin kenarından geçer */vec2 k=vec2(0.,yn);a=vur(A,dA,qa+k*oa.w*.22*u,ka,0.,ba+k*.10*u,0.,da);b=vur(B,dB,qb-k*ob.w*.30*w*w,kb,0.,bb-k*.12*w,0.,db);
      float y=yn>0.?v.y:1.-v.y,e=u*1.5-.25,c=1.-y;pa=smoothstep(e-.045,e+.045,c+(da.x-.35)*.26+g*.10);}
    else if(md<3.5){/* ışık: parlak yerler önce açılır */a=vur(A,dA,qa,ka,.10*u,ba,0.,da);b=vur(B,dB,qb,kb,-.06*w*w,bb,0.,db);float l=dot(a,vec3(.3,.59,.11)),e=1.12-u*1.34;pa=1.-smoothstep(e-.16,e+.10,l*.82+g*.34);a=1.-(1.-a)*(1.-ha*.55*smoothstep(0.,.6,u));b=mix(1.-(1.-b)*(1.-ha*.5),b,smoothstep(.35,1.,u));}
    else{/* sakin karışma */a=vur(A,dA,qa,ka,0.,ba,0.,da);b=vur(B,dB,qb,kb,0.,bb,0.,db);pa=1.-u;}
    r=mix(b,a,pa);}
  float d=mix(db.x,da.x,pa),m=mix(db.y,da.y,pa);
  if(gs.y>.002){vec3 n=pa>.5?yuzey(dA,da.zw):yuzey(dB,db.zw);r=isik(r,n,d);}
  /* dev yazı: arka planla öznenin arasında durur */
  if(ya>.002){vec2 q=(v*en-yr.xy)/yr.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 y=texture(Y,q);float k=ya*(1.-yo*smoothstep(.40,.62,m));r=r*(1.-y.a*k)+y.rgb*k;}}
  r+=(h1(v*en+fract(t)*7.)-.5)*.012;o=vec4(r,1.);}`;
class KSahne{
  constructor(c,v){this.c=c;this.v=v;this.N=v.foto.length;this.g=GL.ac(c,{alpha:false});if(!this.g)this.x=c.getContext('2d');this.T=[];this.D=[];this.kare=[];this.im=[];this.der=[];this.yz=null;
    this.h={a:0,b:null,u:0,od:v.foto[0].poz,ob:null,md:0,yn:1,gs:[0,0]};this.by=[0,0];this.hz=0;this.olcek=3;this.agir=0;this.sy=this.to=0;this.t=0;
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.P=null;this.T=[];this.D=[]});c.addEventListener('webglcontextrestored',()=>{this.kur();for(let i=0;i<this.N;i++)this.koy(i)})}
  async kur(){const g=this.g;if(!this.mini)try{this.mini=await GL.yuk(this.v.mini)}catch(e){}
    if(!this.kp){/* küçük kareler: palet, örtü hesabı ve yükleme bitene kadar görünen renk */const k=document.createElement('canvas');k.width=24*this.N;k.height=36;const x=k.getContext('2d',{willReadFrequently:true});if(this.mini)x.drawImage(this.mini,0,0);else{x.fillStyle='#5a5148';x.fillRect(0,0,k.width,36)}this.mk=k;this.kp=[...Array(this.N)].map((_,i)=>({w:24,h:36,d:x.getImageData(i*24,0,24,36).data}))}
    if(g&&!this.P){this.yk=null;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',SahFs);this.va=g.createVertexArray();const b=document.createElement('canvas');b.width=b.height=1;const x=b.getContext('2d');x.fillStyle='rgb(110,0,0)';x.fillRect(0,0,1,1);this.dz=GL.doku(g,b);this.yt=GL.doku(g,b);
      for(let i=0;i<this.N;i++){const m=document.createElement('canvas');m.width=24;m.height=36;m.getContext('2d').drawImage(this.mk,-i*24,0);this.T[i]=this.T[i]||GL.doku(g,m)}}}
  /* dosyalar: [fotoğraflar…, derinlik]. İlk dosya ile derinlik sayfa açılmadan, ötekiler arkadan iner. İnmezse küçük renkli kare kalır, kart çalışır */
  async yukle(){await this.kur();const d=this.v.dosya,F=d.slice(0,-1),bol=this.v.bol,al=async(f,i0)=>{try{const im=await GL.yuk(KY+'veri/'+f),n=Math.min(this.N-i0,i0?this.N-bol:bol);for(let i=0;i<n;i++)this.im[i0+i]=[im,i,n]}catch(e){console.warn('görsel yok',f)}};
    const dr=(async()=>{try{const im=await GL.yuk(KY+'veri/'+d[d.length-1]),w=im.naturalWidth/this.N,h=im.naturalHeight/2,k=document.createElement('canvas');k.width=w;k.height=h*2;const x=k.getContext('2d',{willReadFrequently:true});
      for(let i=0;i<this.N;i++){x.drawImage(im,-i*w,0);const q=x.getImageData(0,0,w,h*2).data,o=new Uint8ClampedArray(w*h*4),m=new Uint8Array(w*h);for(let p=0;p<w*h;p++){o[p*4]=q[p*4];m[p]=o[p*4+1]=q[(p+w*h)*4];o[p*4+3]=255}this.der[i]={w,h,o,m}}}catch(e){console.warn('derinlik yok')}})();
    await Promise.all([al(F[0],0),dr]);for(let i=0;i<bol;i++)this.koy(i);if(F[1])al(F[1],bol).then(async()=>{for(let i=bol;i<this.N;i++){await bekle(90);this.koy(i)}this.hazir2?.()})}
  koy(i){const g=this.g,im=this.im[i];if(im){const w=im[0].naturalWidth/im[2],h=im[0].naturalHeight,k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(im[0],-im[1]*w,0);
      const m=document.createElement('canvas');m.width=66;m.height=99;const x=m.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(k,0,0,66,99);this.kp[i]={w:66,h:99,d:x.getImageData(0,0,66,99).data};
      if(g&&this.P){if(this.T[i])g.deleteTexture(this.T[i]);this.T[i]=GL.doku(g,k,{mip:true})}k.width=0}
    const d=this.der[i];if(g&&this.P&&d&&!this.D[i])this.D[i]=GL.doku(g,new ImageData(d.o,d.w,d.h))}
  /* bakış penceresi: od=[x,y,yakınlık,ekranda dikey yer] → fotoğrafın görünen bölümü [ortaX,ortaY,en,boy] */
  pen(od,W=this.W,H=this.H){const s=W/H/(2/3),z=Math.max(od[2]||1,1)*1.07,w=Math.min(1,s)/z,h=Math.min(1,1/s)/z,e=.006;return[kis(od[0],w/2+e,1-w/2-e),kis(od[1]-((od[3]??.42)-.5)*h,h/2+e,1-h/2-e),w,h]}
  /* ekran dikdörtgenindeki (px) fotoğraf pikselleri / özne payı */
  piksel(i,od,r){const p=this.pen(od),k=this.kp[i],L=[];for(let a=0;a<14;a++)for(let b=0;b<14;b++){const X=kis(p[0]+((r[0]+r[2]*(a+.5)/14)/this.W-.5)*p[2],0,.999),Y=kis(p[1]+((r[1]+r[3]*(b+.5)/14)/this.H-.5)*p[3],0,.999),j=((Y*k.h|0)*k.w+(X*k.w|0))*4;L.push([k.d[j],k.d[j+1],k.d[j+2]])}return L}
  pay(i,od,r){const d=this.der[i];if(!d)return 0;const p=this.pen(od);let n=0;for(let a=0;a<20;a++)for(let b=0;b<12;b++){const X=kis(p[0]+((r[0]+r[2]*(a+.5)/20)/this.W-.5)*p[2],0,.999),Y=kis(p[1]+((r[1]+r[3]*(b+.5)/12)/this.H-.5)*p[3],0,.999);n+=d.m[(Y*d.h|0)*d.w+(X*d.w|0)]>127}return n/240}
  boy(m){this.W=m.W;this.H=m.H;const o=Math.min(devicePixelRatio||1,this.olcek);this.c.width=Math.round(m.W*o);this.c.height=Math.round(m.H*o)}
  /* dev yazı: {c:tuval, yer:[x,y,en,boy], a:saydamlık, o:öznenin arkasında mı} */
  yazi(y){this.yz=y}/* hangi tuvalin yüklendiği çizerken tutulur: sayfa iki kez kurulunca eski yazı ekranda kalmasın */
  adim(dt,t){this.t=t;const k=1-Math.exp(-dt*3);this.hz*=1-k;/* kendi kendine salınım + parmağın itişi */this.by=sakin?[0,0]:[.030*Math.sin(t*.42)+kis(this.hz,-.05,.05),.014*Math.sin(t*.31+1)];
    if(dt>0&&!sakin&&this.g){this.sy++;this.to+=dt;if(this.sy>=40){const r=this.to/this.sy;this.sy=this.to=0;/* art arda iki yavaş ölçüm: açılıştaki takılma çözünürlüğü düşürmesin */this.agir=r>.028?this.agir+1:0;if(this.agir>1&&this.olcek>2){this.agir=0;this.olcek=Math.max(2,Math.min(this.olcek,devicePixelRatio||1)*.82);this.boy(this)}}}}
  ort(i){const k=this.kp[i];if(!k.o){let r=0,g=0,b=0,n=k.d.length/4;for(let j=0;j<n;j++){r+=k.d[j*4];g+=k.d[j*4+1];b+=k.d[j*4+2]}k.o=[r/n/255,g/n/255,b/n/255]}return k.o}
  ciz(){if(!this.kp||!this.W)return;const g=this.g,h=this.h,A=h.a,B=h.b??h.a;if(!g)return this.duz();const P=this.P;if(!P||g.isContextLost())return;const n=P.u,F=this.v.foto,pa=this.pen(h.od),pb=this.pen(h.ob||h.od),y=this.yz;
    g.viewport(0,0,this.c.width,this.c.height);g.useProgram(P.p);g.bindVertexArray(this.va);
    if(y&&(y.yeni||y.c!==this.yk)){y.yeni=0;this.yk=y.c;g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,this.yt);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,y.c);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
    [this.T[A],this.T[B],this.D[A]||this.dz,this.D[B]||this.dz,this.yt].forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});['A','B','dA','dB','Y'].forEach((k,i)=>g.uniform1i(n[k],i));
    const[bx,by]=this.by;g.uniform1f(n.u,h.b==null?0:kis(h.u,.0011,.9995));g.uniform1f(n.t,this.t%400);g.uniform1f(n.md,sakin?4:h.md);g.uniform1f(n.yn,h.yn);g.uniform2f(n.en,this.W,this.H);g.uniform2f(n.ka,F[A].poz[0],F[A].poz[1]);g.uniform2f(n.kb,F[B].poz[0],F[B].poz[1]);g.uniform2f(n.ba,bx,by);g.uniform2f(n.bb,bx,by);g.uniform4f(n.oa,...pa);g.uniform4f(n.ob,...pb);g.uniform2f(n.gs,...h.gs);g.uniform3f(n.ha,...this.ort(B));
    g.uniform1f(n.ya,y?y.a:0);g.uniform1f(n.yo,y?y.o:0);g.uniform4f(n.yr,...(y?[y.yer[0]+bx*260,y.yer[1]+by*200,y.yer[2],y.yer[3]]:[0,0,1,1]));g.drawArrays(g.TRIANGLES,0,3)}
  /* WebGL yoksa: aynı kareler düz, yumuşak geçişle */
  duz(){const x=this.x,h=this.h,o=this.c.width/this.W;x.setTransform(o,0,0,o,0,0);const k=(i,od,al)=>{const p=this.pen(od),im=this.im[i];x.globalAlpha=al;const X=p[0]-p[2]/2,Y=p[1]-p[3]/2;if(im){const w=im[0].naturalWidth/im[2],q=im[0].naturalHeight;x.drawImage(im[0],(im[1]+X)*w,Y*q,p[2]*w,p[3]*q,0,0,this.W,this.H)}else x.drawImage(this.mk,(i+X)*24,Y*36,p[2]*24,p[3]*36,0,0,this.W,this.H);x.globalAlpha=1};k(h.a,h.od,1);if(h.b!=null)k(h.b,h.ob,h.u);
    if(h.gs[1]>.01){const s=h.gs[0],[c,a]=s<.44?['255,150,90',(1-s/.44)*.75]:s>.6?['38,56,104',kis((s-.6)/.35)*.92]:['0,0,0',0];if(a){x.globalCompositeOperation='multiply';x.fillStyle=`rgba(${c},${a*h.gs[1]})`;x.fillRect(0,0,this.W,this.H);x.globalCompositeOperation='source-over'}}}
}
/* ---------- yazı ---------- */
const Yazi={
  /* başlığı kutusuna sığdırır: en uzun sözcük bölünmez, en çok n satır */
  sigdir(e,az,cok,n){const s=e.style,uy=()=>{if(e.scrollWidth>e.clientWidth+1)return 0;return e.offsetHeight<=parseFloat(getComputedStyle(e).lineHeight)*(n+.35)};let a=az,b=cok;s.fontSize=b+'px';if(!uy()){while(b-a>.5){const o=(a+b)/2;s.fontSize=o+'px';uy()?a=o:b=o}s.fontSize=a+'px'}return parseFloat(s.fontSize)},
  /* bloğun bütün yazısını birlikte küçültür (--o), ta ki verilen yüksekliğe sığsın */
  blok(e,H,az=.78){let o=1;e.style.setProperty('--o',o);while(e.offsetHeight>H&&o>az){o-=.03;e.style.setProperty('--o',o.toFixed(2))}return o},
  /* DOM yazısını aynı yerde, aynı dizilişle tuvale çizer (dev yazı katmanı için) */
  tuval(e,K0,renk,o=Math.min(Math.max(devicePixelRatio||1,2),3)){const r=e.getBoundingClientRect(),k=K0.getBoundingClientRect(),cs=getComputedStyle(e),p=parseFloat(cs.fontSize)*.3,c=document.createElement('canvas');c.width=Math.ceil((r.width+2*p)*o);c.height=Math.ceil((r.height+2*p)*o);const x=c.getContext('2d');x.scale(o,o);x.fillStyle=renk;x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;try{x.letterSpacing=cs.letterSpacing==='normal'?'0px':cs.letterSpacing}catch(_){}
    const m=x.measureText('Hg'),A=m.fontBoundingBoxAscent,D=m.fontBoundingBoxDescent,w=document.createTreeWalker(e,4);let n;while(n=w.nextNode()){const re=/\S+/g;let q;while(q=re.exec(n.data)){const R=document.createRange();R.setStart(n,q.index);R.setEnd(n,q.index+q[0].length);const b=R.getClientRects()[0];if(b)x.fillText(q[0],b.left-r.left+p,b.top-r.top+p+(b.height-A-D)/2+A)}}
    return{c,yer:[r.left-k.left-p,r.top-k.top-p,r.width+2*p,r.height+2*p]}}};
/* ---------- kart kabuğu ---------- */
const Kalip={
  ad:'',v:null,S:null,P:[],R:null,M:null,
  /* sayfa parçaları: kalıp dosyası bunlardan ister, kendi sayfasını da ekler. {id,ad,html,ek,foto,od,yer} */
  kapak(){const v=this.v,d=v.kapak;return{id:'kapak',ad:v.ad,foto:v.kf||0,od:v.kod,ek:'kpk k-'+d,yer:d==='ust'?'ust':'alt',html:`<div class="ort"></div><div class="yz"><h1${d==='arka'?' class="arka"':''}>${v.ad}</h1><p class="cm">${v.cumle}</p></div>`}},
  bilgi(){return this.v.bilgi.map((b,i)=>({id:'b'+i,ad:b.b,foto:b.f,od:b.od,ek:'blg d-'+b.d,yer:b.d==='ust'?'ust':'alt',html:`<div class="ort"></div>${b.s?`<b class="byk arka">${b.s}</b>`:''}<div class="yz"><h2>${b.b}</h2>${b.p.map(p=>`<p>${p}</p>`).join('')}</div>`}))},
  soru(){const v=this.v;return{id:'soru',ad:'Merak edilenler',foto:v.sf??v.foto.length-1,od:[...v.foto[v.sf??v.foto.length-1].poz,1.3,.18],ek:'sor',yer:'yok',html:`<div class="zem"></div><div class="sy"><h2>Merak edilenler</h2><div class="kay sss">${v.soru.map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button></div>`}},
  od(p){const f=this.v.foto[p.foto];return p.od||[f.poz[0],f.poz[1],1]},
  kutu(e){const r=e.getBoundingClientRect(),k=this.M.K.getBoundingClientRect();return[r.left-k.left,r.top-k.top,r.width,r.height]},
  /* örtü: yazının altındaki en zor piksele göre en az 4,5 karşıtlık veren en hafif saydamlık */
  gerek(px,ort,yz,n=4.7){const L=px.map(c=>[Renk.lum(c),c]).sort((a,b)=>a[0]-b[0]),koyu=Renk.lum(ort)<.3,c=L[koyu?Math.floor(L.length*.97):Math.floor(L.length*.03)][1];for(let a=0;a<.97;a+=.03)if(yz.every(y=>Renk.oran(y,c.map((q,i)=>q*(1-a)+ort[i]*a))>=n))return a;return .97},
  ortCiz(e,yer,c,A,y0,H,gec=.26){/* y0: yazının fotoğrafa bakan kenarı; oradan öteye yumuşakça söner */const s=[],q=a=>`rgba(${c},${a.toFixed(3)})`,t=yer==='ust'?kis(y0/H):kis(1-y0/H),B=Math.min(1,A+.10*(1-A));s.push(`${q(B)} 0%`,`${q(A)} ${(t*70).toFixed(1)}%`,`${q(A)} ${(t*100).toFixed(1)}%`);for(let i=1;i<=7;i++){const k=i/7;s.push(`${q(A*(1-k*k*(3-2*k)))} ${((t+gec*k)*100).toFixed(1)}%`)}e.style.background=`linear-gradient(to ${yer==='ust'?'bottom':'top'},${s.join(',')})`},
  /* bir sayfanın yazı boyu, örtüsü, düğme renkleri. Boyut, yazı tipi ya da fotoğraf değişince yeniden */
  duzen(i){const p=this.P[i],s=this.M.se[i],{W,H}=this.M,S=this.S,R=this.R,yz=$('.yz',s);if(!p)return;if(p.duzen)p.duzen(this,s);
    const h1=$('h1',s);if(h1&&yz){const d=this.v.kapak;yz.style.removeProperty('--o');if(d==='dik'){h1.style.fontSize='';const u=H*.64;let f=W*.30;h1.style.fontSize=f+'px';f=Math.min(f,f*u/h1.offsetWidth);h1.style.fontSize=f+'px';s.style.setProperty('--dikh',f+'px')}else Yazi.sigdir(h1,26,d==='arka'?W*.30:W*.215,d==='arka'?2:3)}
    if(p.ek?.startsWith('blg')){const h=$('h2',s);yz.style.setProperty('--o',1);h.style.fontSize='';Yazi.sigdir(h,18,parseFloat(getComputedStyle(h).fontSize),3);Yazi.blok(yz,H*(p.yer==='ust'?.62:H<620?.66:.56))}
    const byk=$('.byk',s);if(byk&&p.ek?.startsWith('blg')){byk.style.fontSize='100px';byk.style.fontSize=Math.min(100*W*.84/byk.offsetWidth,H*.24)+'px'}
    if(p.ek==='sor'){/* az soru varsa fotoğrafa daha çok yer kalır */const y=$('.sy',s);y.style.top='0px';let ic=$('h2',y).offsetHeight+$('#kay').offsetHeight+30;$$('.sss>button',s).forEach(q=>ic+=q.offsetHeight);y.style.top='';s.style.setProperty('--st',Math.round(kis(H-58-ic-H*.13,H*.15,H*.40))+'px')}
    if(p.foto==null||p.yer==='yok'){p.nu=p.na=null;if(p.yer==='yok'){p.nu=this.dugme(p.foto,this.od(p),0);p.na=R.y}return}
    if(p.oz){p.na=R.ky;p.nu=p.nu||R.ky;return}const od=this.od(p),b=this.kutu(p.ek==='kpk k-arka'?$('.cm',s):yz),r=[b[0],b[1]-8,b[2],b[3]+16],px=S.piksel(p.foto,od,r),ak=this.gerek(px,R.kd,[R.ky,R.kv]),aa=this.gerek(px,R.ad,[R.ay,R.av]),ort=px.reduce((a,c)=>a+Renk.lum(c),0)/px.length,acik=aa+.12<ak&&ort>.33;p.acik=acik;s.classList.toggle('acz',acik);this.ortCiz($('.ort',s),p.yer,acik?R.ad:R.kd,acik?aa:ak,p.yer==='ust'?b[1]+b[3]+10:b[1]-10,H);
    p.nu=p.yer==='ust'?(acik?R.ay:R.ky):this.dugme(p.foto,od,0);p.na=p.yer==='ust'?this.dugme(p.foto,od,1):(acik?R.ay:R.ky);
    p.ark=null;if(h1&&this.v.kapak==='dik'){/* dikey ad açık ve koyu yerlerden geçer: az örtü isteyen renk seçilir, sol kenardan yumuşak bir gölge eklenir */const k=this.kutu(h1),L=S.piksel(p.foto,od,k),ka=this.gerek(L,R.kd,[R.ky],3.2),aa=this.gerek(L,R.ad,[R.av],3.2),t=aa+.1<ka,A=t?aa:ka,c=t?R.ad:R.kd,e=$('.ort',s);h1.style.color=Renk.hex(t?R.av:R.ky);if(A>0){const u=[0,.25,.5,.75,1].map(q=>`rgba(${c},${(A*(1-q*q*(3-2*q))).toFixed(3)}) ${((k[0]+k[2]+q*W*.34)/W*100).toFixed(1)}%`);e.style.background=`linear-gradient(to right,rgba(${c},${A.toFixed(3)}) 0,${u}),`+e.style.background}}const a=$('.arka',s);if(a){/* yazı özneye çok gömülüyorsa öne alınır */const k=this.kutu(a),pay=this.enPay(a,p.foto,od),q=S.piksel(p.foto,od,k),t=this.sec(q,p.ek?.startsWith('kpk'));/* öznenin arkasına girmeyen yazı düz metin kalır: her ekranda tam keskin */const ar=S.g&&h1&&pay<=.34;p.pay=pay;a.style.color=ar?'transparent':Renk.hex(t);if(ar){p.ark=Yazi.tuval(a,this.M.K,Renk.hex(t));p.ark.o=1}}},
  /* yazının en çok örtülen sözcüğü: okunmayacak kadar gömülürse yazı öne alınır */
  enPay(e,f,od){const k=this.M.K.getBoundingClientRect(),w=document.createTreeWalker(e,4);let n,b=0;while(n=w.nextNode())for(const m of n.data.matchAll(/\S+/g)){const R=document.createRange();R.setStart(n,m.index);R.setEnd(n,m.index+m[0].length);const r=R.getClientRects()[0],q=r.height*.16;b=Math.max(b,this.S.pay(f,od,[r.left-k.left,r.top-k.top+q,r.width,r.height-2*q]))}return b},
  /* fotoğrafın o yerinde en iyi seçilen renk: vurgu yeterliyse vurgu */
  sec(px,ozel){const R=this.R,o=[0,1,2].map(i=>px.reduce((a,c)=>a+c[i],0)/px.length),A=[R.kv,R.av,R.ky,R.ay].map(c=>[Renk.oran(c,o),c]);const v=A.slice(0,2).sort((a,b)=>b[0]-a[0])[0],n=A[2][0]>=2.3?A[2]:A[3];return v[0]>=(ozel?3.6:3.2)?v[1]:n[1]},
  dugme(f,od,alt){const{W,H}=this.M,px=this.S.piksel(f,od,alt?[W-110,H-58,110,54]:[0,4,W,54]),l=px.reduce((a,c)=>a+Renk.lum(c),0)/px.length;return l>.30?this.R.ay:this.R.ky},
  hepsi(){if(!this.M||!this.S.W)return;for(let i=0;i<this.P.length;i++)this.duzen(i);this.dugmeler(this.M.ku);if(!this.gecer)this.gir(this.M.ku,1)},
  dugmeler(n){const p=this.P[n],k=this.M.K.style;k.setProperty('--nu',Renk.hex(p.nu||this.R.y));k.setProperty('--na',Renk.hex(p.na||this.R.y));this.M.K.classList.toggle('nuk',p.nu===this.R.ay)},
  /* sayfanın sahnesini hemen kur */
  gir(n,hemen){const p=this.P[n],S=this.S;this.dugmeler(n);if(p.foto!=null&&!p.oz){S.h={a:p.foto,b:null,u:0,od:[...this.od(p)],ob:null,md:0,yn:1,gs:[0,0]};this.z0=0}if(!p.oz){S.yazi(p.ark?{c:p.ark.c,yer:p.ark.yer,a:hemen?1:0,o:p.ark.o}:null)}},
  /* sayfa geçişi. Aynı fotoğraf: kamera kayar. İki fotoğraf: derinlikli dört geçişten kartınki. Kendi tuvali olan sayfa: gecgl.js */
  async gec(e,n,yon,g){const a=this.P[e],b=this.P[n],S=this.S,M=this.M;this.gecer=1;try{
    if(a.foto==null||b.foto==null||!S.g){if(!this.gg)this.gg=GecGL(`void main(){float m=${(this.v.gecis%3).toFixed(1)},n=bul(v*vec2(4.,7.)),k;if(m<.5)k=length((v-.5)*vec2(1.,1.4))*.8+n*.35;else if(m<1.5)k=(y>0.?1.-v.y:v.y)+n*.28;else k=n*1.2;float s=smoothstep(p*1.5-.25,p*1.5,k+.02);vec2 q=.5+(v-.5)*(1.-.08*p);o=vec4(texture(a,q).rgb*s,s);}`,900);await this.gg.call(M,e,n,yon,g);return}
    const se=M.se[e],y=S.yz,hd=[...this.od(b)];se.classList.add('soner');await oynat(210,p=>{if(y)y.a=Math.min(y.a,1-p)});S.yazi(null);b.once?.();const h=S.h,k0=[...h.od],ayni=h.a===b.foto&&h.b==null,g0=h.gs[1];if(h.b!=null){h.a=h.u>.5?h.b:h.a;h.od=h.u>.5?h.ob:h.od;h.b=null}
    let y1=0;await oynat(ayni?900:this.v.gecis===0?1250:1100,q=>{const t=q*q*(3-2*q);h.gs[1]=g0*(1-t);if(ayni)h.od=[0,1,2,3].map(i=>lerp(k0[i]??[0,0,1,.42][i],hd[i]??[0,0,1,.42][i],t));else{h.b=b.foto;h.ob=hd;h.md=this.v.gecis;h.yn=yon;h.u=lerp(q,t,.6)}if(q>.5&&!y1){y1=1;se.classList.remove('soner');g()}});
    if(!y1){se.classList.remove('soner');g()}}finally{this.gecer=0;$$('.soner').forEach(s=>s.classList.remove('soner'));this.gir(M.ku)}},
  her(t,dt){const S=this.S,p=this.P[this.M.ku];S.adim(dt,t);if(!this.gecer&&p.foto!=null&&!p.oz){/* sayfada dururken çok yavaş yakınlaşma */this.z0=Math.min(1,(this.z0||0)+dt/14);const od=this.od(p);S.h.od=[od[0],od[1],(od[2]||1)*(sakin?1:1+.05*this.z0),od[3]];if(S.yz&&S.yz.a<1)S.yz.a=Math.min(1,S.yz.a+dt*2.2)}
    if(p.foto!=null||this.gecer)S.ciz()},
  kunye(){const v=this.v,ku=KALIP[v.kalip].kunye||{};return{k:v.kaynak,n:(v.not?v.not+' ':'')+(ku.n||'Sayılar yaklaşıktır.'),f:[...v.foto,...(KALIP[v.kalip].foto?KALIP[v.kalip].foto(v).filter(Boolean):[])].map((f,i)=>`${f.konu?f.konu[0].toLocaleUpperCase('tr')+f.konu.slice(1):i+1+'. fotoğraf'}: ${f.yazar}, <a href="${f.kaynak}" target="_blank" rel="noopener">${/wikimedia/.test(f.kaynak)?'Wikimedia Commons':/inaturalist/.test(f.kaynak)?'iNaturalist':/flickr/.test(f.kaynak)?'Flickr':'kaynak'}</a>, ${f.lisans}${f.islem?' ('+f.islem+')':''}`),
    fn:'Fotoğraflar kırpıldı ve yeniden boyutlandırıldı. '+(ku.c||'Derinlik hareketi yazılımla yapılmış canlandırmadır.')+' Düzenlenen CC BY-SA fotoğraflar aynı lisansla paylaşılır.'}},
  async ac(ad){this.ad=ad;const js=u=>new Promise((o,x)=>{const s=document.createElement('script');s.src=u;s.onload=o;s.onerror=()=>x(Error(u));document.head.append(s)});
    try{await js(KY+'veri/'+ad+'.js');const v=this.v=KV[ad];const dn=new URLSearchParams(location.search);for(const a of['kapak','ton'])if(dn.get(a))v[a]=dn.get(a);for(const a of['yazi','gecis'])if(dn.get(a))v[a]=+dn.get(a);/* deneme: ?k=ad&kapak=ust&yazi=4 */await js(KY+v.kalip+'.js')}catch(e){$('#k').innerHTML='<p style="position:absolute;inset:0;display:grid;place-items:center;padding:30px;color:#fff;background:#3a3f3a;font:500 18px/1.4 system-ui;text-align:center">Bu kart açılamadı. Bağlantını denetleyip yeniden aç.</p>';console.warn(e.message);return}
    const v=this.v,q=KALIP[v.kalip];document.title=v.ad;if(q.css){const l=document.createElement('link');l.rel='stylesheet';l.href=KY+v.kalip+'.css';const b=new Promise(o=>l.onload=l.onerror=o);document.head.append(l);await b}
    this.P=q.sayfalar(this,v);Kur('kalip',v.simge||'M4 7h16M4 12h16M4 17h10',this.P.map(p=>[p.id,p.ad,{html:p.html,ek:p.ek||'',h:''}]),this.kunye());const k=$('#k'),c=document.createElement('canvas');c.id='sahne';c.setAttribute('aria-hidden','true');k.prepend(c);k.classList.add('yt'+(v.yazi||0));
    const S=this.S=new KSahne(c,v);if(!S.g)k.classList.add('gsiz');await S.kur();const px=S.kp.map(m=>{const o=[];for(let j=0;j<m.d.length;j+=8)o.push([m.d[j],m.d[j+1],m.d[j+2]]);return o});const R=this.R=Renk.palet(px,v.ton,v.renk);for(const a of['z','y','v','kd','ky','kv','ad','ay','av'])k.style.setProperty('--'+a,Renk.hex(R[a]));
    const T=this,ek=q.kur?.(this,v)||{},sn={};this.P.forEach((p,i)=>{const o=ek[p.id]||{};sn[p.id]={...o,yukle:async()=>{await(T.yuk||(T.yuk=S.yukle()));await o.yukle?.()},gir(m){if(T.M){if(!T.gecer||p.oz)T.gir(i);o.gir?.(m)}}}});
    const bas=+(location.hash.match(/\.(\d+)$/)||[])[1]||0;
    window.M=new Motor({sn,gec:(...a)=>T.gec(...a),her:(t,dt)=>T.M&&T.her(t,dt),boyut(){if(T.M){S.boy(T.M);T.hepsi()}},async on(){const m=T.M=window.M=this;kaynakBagla(m);await Promise.race([Promise.all([`700 40px kb${v.yazi||0}`,`500 17px km${v.yazi||0}`,`700 17px km${v.yazi||0}`].map(f=>document.fonts.load(f,'Şğıİ'))),bekle(3000)]).catch(()=>{});T.yuk=T.yuk||S.yukle();T.yuk.then(()=>T.hepsi());await Promise.race([T.yuk,bekle(4500)]);S.boy(m);S.hazir2=()=>T.hepsi();T.hepsi();if(bas){m.ku=kis(bas,0,m.N-1)}}});
  }};
/* ad: kalip.html#puffin (#puffin.2 = 2. sayfadan aç) ya da denetim betikleri için kalip.html?k=puffin& */
Kalip.ac((new URLSearchParams(location.search).get('k')||location.hash.slice(1)||'puffin').replace(/\.\d+$/,'').replace(/[^\wğüşöçı-]/g,''));
