/* Buz: ekran buzlu bir cam. Kristaller gerçek bir pencerenin fotoğrafından gelir
   (don.webp: sol yarısı kristallerin parlaklığı, sağ yarısı büyüme sırası). */
(function () {
'use strict';

const GW = 72, GH = 132;                       // buz ızgarası (hücre başına ~5,5 pt)
const kis = (v, a, b) => v < a ? a : v > b ? b : v;
const yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const VS = `#version 300 es
in vec2 p;out vec2 v;
void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;

// iki programın ortak parçası: fotoğraf örnekleme ve ızgara
const ORTAK = `
uniform sampler2D uA,uB,uIz,uCan,uKul;
uniform vec4 uAk,uBk;            // xy: ölçek, zw: kayma
uniform vec4 uKo;                // x: kulaklar var, y: kulak ölçeği, z: B yumuşak kenarlı, w: tarama açık
uniform vec3 uRnk;               // A fotoğrafının ışığı
uniform float uGec,uT,uLod,uLodB,uCanG,uIki,uOran;
vec2 gK=vec2(0.);                // tüyün taranma kayması
vec2 kA(vec2 u){return u*uAk.xy+uAk.zw;}
vec2 kB(vec2 u){return u*uBk.xy+uBk.zw;}
vec4 iz(vec2 u){                  // yumuşak (B-spline) ızgara okuması
  vec2 S=vec2(${GW}.,${GH}.);vec2 x=u*S-.5,f=fract(x);x-=f;
  vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f*f+3.*f*f*f)/6.,c=(1.+3.*f+3.*f*f-3.*f*f*f)/6.,d=f*f*f/6.;
  vec2 s0=a+b,s1=c+d,o0=(x-.5+b/s0)/S,o1=(x+1.5+d/s1)/S;
  return (texture(uIz,vec2(o0.x,o0.y))*s0.x+texture(uIz,vec2(o1.x,o0.y))*s1.x)*s0.y
        +(texture(uIz,vec2(o0.x,o1.y))*s0.x+texture(uIz,vec2(o1.x,o1.y))*s1.x)*s1.y;
}
vec2 ruzgar(vec2 u,float k){
  float n=sin(u.y*34.+uT*1.9+sin(u.x*15.+uT*.63)*1.4)+.55*sin(u.y*67.-uT*2.7+u.x*31.);
  float es=.55+.45*sin(uT*.41+u.x*2.);
  return vec2(n*.0021*es,-abs(n)*.0005)*k;
}
vec3 kulak(vec3 a,vec2 q,vec2 P,vec4 R,vec4 T,float l,float ac){   // ölçeklenen kulak, fotoğraf koordinatında
  vec2 w=(q-P)*vec2(1.,1.8763);float cs=cos(ac),sn=sin(ac);w=vec2(cs*w.x-sn*w.y,sn*w.x+cs*w.y)*vec2(1.,.53297);
  vec2 t=(w/uKo.y+P-R.xy)/R.zw;
  if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return a;
  vec4 c=textureLod(uKul,T.xy+t*T.zw,max(0.,l-log2(uKo.y)));
  return a*(1.-c.a)+c.rgb;
}
vec3 F(vec2 u,float l){           // sahnenin fotoğrafı, canlı
  vec4 c=texture(uCan,kA(u))*uCanG;
  vec2 q=u-gK+ruzgar(u,c.r);
  vec3 a;
  if(c.g>.02&&l<4.){              // bulut akışı: iki fazlı kaydırma
    float t=uT*.035,f1=fract(t),f2=fract(t+.5),w=abs(f1*2.-1.);
    vec2 y=vec2(.052,.006)*c.g;
    vec3 a1=textureLod(uA,kA(q+y*(f1-.5)),l).rgb,a2=textureLod(uA,kA(q+y*(f2-.5)),l).rgb;
    a=mix(a1,a2,w);
  }else a=textureLod(uA,kA(q),l).rgb;
  if(uKo.x>.5){
    vec2 p=kA(q);float sl=sin(uT*1.15)*.05+sin(uT*.47)*.035;
    a=kulak(a,p,vec2(.3890,.3163),vec4(.05339,.24345,.36271,.24752),vec4(0.,0.,.51942,.97857),l,sl);
    a=kulak(a,p,vec2(.6525,.3163),vec4(.62119,.24661,.32881,.25294),vec4(.52913,0.,.47087,1.),l,-sl);
  }
  a*=uRnk;
  if(uGec>.001){
    vec2 b=kB(q);float ic=1.;
    if(uKo.z>.5){vec2 e=min(b,1.-b);ic=smoothstep(0.,.16,min(e.x,e.y)+smoothstep(.93,1.,uGec)*.2);}
    a=mix(a,textureLod(uB,b,max(l+uLodB-uLod,0.)).rgb,smoothstep(0.,1.,uGec)*ic);
  }
  return a;
}
vec3 FA(vec2 u){vec3 a=textureLod(uA,kA(u),6.2).rgb*uRnk;return uGec>.5?textureLod(uB,kB(u),6.2).rgb:a;}`;

const FS = `#version 300 es
precision highp float;
in vec2 v;out vec4 o;
uniform sampler2D uDon,uDam,uHarf;
uniform vec4 uDonK,uHk;
uniform vec2 uPx;
uniform float uHy,uHg,uSon,uIsil,uYaz;
uniform sampler2D uYazi,uYuk;
uniform vec4 uBug;               // x: üst buğunun sonu, y-z: alt buğunun başı ve tamı, w: koyuluğu
uniform float uDeniz,uYzt,uYm,uKal;
${ORTAK}
float yz(vec2 u){vec4 t=texture(uYazi,uYm>.5?kA(u):u);return t.r*uYaz*smoothstep(t.g-.012,t.g+.018,uYzt);}
vec2 dk(vec2 u){vec2 d=u*uDonK.xy+uDonK.zw;d=1.-abs(mod(d,2.)-1.);return clamp(d,vec2(.0015),vec2(.9985));}
float kr(vec2 d){return texture(uDon,vec2(d.x*.5,d.y)).r;}
float sd(vec2 q){
  float y=clamp(uHy,0.,6.999),i=floor(y),f=y-i;q=clamp(q,vec2(.002),vec2(.998,.996));
  return (mix(texture(uHarf,vec2(q.x,(q.y+i)/8.)).r,texture(uHarf,vec2(q.x,(q.y+i+1.)/8.)).r,f)*2.-1.)*44.;
}
float ha(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}
void main(){
  vec4 z=iz(v);
  float g=z.r,w=z.g,m=z.b;
  if(uKo.w>.5){gK=z.ba;m=0.;}
  vec2 d=dk(v);
  float b=kr(d),ar=texture(uDon,vec2(.5+d.x*.5,d.y)).r;
  vec2 e=vec2(1.3/1180.,1.3/2214.)*sign(uDonK.xy);
  vec2 n=vec2(kr(d+vec2(abs(e.x),0.))-kr(d-vec2(abs(e.x),0.)),kr(d+vec2(0.,abs(e.y)))-kr(d-vec2(0.,abs(e.y))));
  n*=sign(uDonK.xy);
  // ızgaranın eğimi: suyun kenarda toplanması
  vec2 q=vec2(1.4/${GW}.,1.4/${GH}.);
  vec4 zx=texture(uIz,v+vec2(q.x,0.))-texture(uIz,v-vec2(q.x,0.)),zy=texture(uIz,v+vec2(0.,q.y))-texture(uIz,v-vec2(0.,q.y));

  // çift cam: buz eriyince arkadan öteki yer çıkar (kristal kenarlı)
  float mm=0.,kn=0.,kopuk=0.;
  if(uIki>.5){float s=m*1.22-ar*.62-.18;mm=smoothstep(-.03,.05,s);kn=smoothstep(-.34,-.02,s)*(1.-smoothstep(0.,.10,s))*smoothstep(.03,.2,m);}

  if(uDeniz>-.5){float h=texture(uYuk,kA(v)).r+(b-.35)*.006;mm=smoothstep(h-.004,h+.004,uDeniz);kopuk=exp(-pow((uDeniz-h)/.012,2.))*step(.02,uDeniz)*(1.-smoothstep(.90,.935,uDeniz));}

  float s=g*1.16-ar;
  float k=smoothstep(0.,.055,s);
  float pus=smoothstep(.04,.95,g);
  float yaz=uYaz>.001?yz(v):0.;
  if(uYm<.5){k*=1.-smoothstep(.22,.55,yaz);pus*=1.-.86*smoothstep(.15,.7,yaz);}
  float bg=max(uBug.x>0.?smoothstep(uBug.x,uBug.x*.45,v.y):0.,uBug.z>0.?smoothstep(uBug.y,uBug.z,v.y):0.);
  k*=1.-bg*.9;
  k=max(k,kn);pus=max(pus,kn*.55);
  float kb=b*k;

  // su filmi ve damlacıklar
  float su=clamp(w,0.,1.)*(1.-smoothstep(.2,.7,pus));
  vec2 kir=-vec2(zx.r,zy.r)*.020*su;
  vec4 dm=texture(uDam,vec2(v.x,v.y*uOran)*2.1);
  float da=smoothstep(.02,.22,dm.b-(1.-min(1.,w*1.25)))*step(.03,w)*(1.-pus);
  vec2 dn=(dm.rg*2.-1.)*da;
  vec2 kay=n*k*.013+kir-dn*.020;

  float lod=uLod+max(pus*(4.4+uKal),bg*3.6);
  vec3 am=FA(v);
  vec3 p;
  if(bg>.05&&pus<.6){float r=bg*.011;p=(F(v+kay+vec2(r,r*.35),lod-.6)+F(v+kay+vec2(-r*.35,r*.6),lod-.6)+F(v+kay+vec2(-r,-r*.35),lod-.6)+F(v+kay+vec2(r*.35,-r*.6),lod-.6))*.25;}
  else p=F(v+kay,lod);
  if(mm>.001){vec3 pb=textureLod(uB,kB(v+kay),uLodB+max(pus*4.,bg*3.6)).rgb;p=mix(p,pb,mm);am=mix(am,textureLod(uB,kB(v),6.2).rgb,mm);}
  if(uKo.w>.5)p*=1.+clamp(dot(gK,vec2(-5.,-7.)),-.24,.34);
  p*=1.-.34*da*smoothstep(.1,.9,dn.y*.5+.5-.1);p+=da*smoothstep(.55,.95,-dn.y*.6-dn.x*.4+.35)*.42;
  float par=dot(am,vec3(.33));
  // buğulu cam: arkası bulanık, soğuk
  vec3 so=p*mix(vec3(1.),vec3(.60,.74,.88),pus);
  so=mix(so,vec3(.56,.68,.80)*(.42+par*.95),pus*.26);
  so+=kopuk*vec3(.26,.36,.38)*(1.-pus);
  so*=1.-bg*uBug.w;
  float isik=dot(n,normalize(vec2(-.55,-.83)));
  vec3 kc=(am*.72+vec3(.24,.31,.38)*(.55+par))*(.34+1.18*b+isik*1.5);
  kc=max(kc,vec3(0.));
  float parla=pow(.5+.5*sin(uT*1.7+ha(floor(d*vec2(420.,790.)))*6.283*3.),22.)*smoothstep(.62,.95,b)*k;
  vec3 col=mix(so,kc,clamp(kb*1.3,0.,.95));
  col+=parla*.55*(am+.35);
  float cep=k*(1.-smoothstep(0.,.20,s))*step(.002,g)*step(g,1.1);
  col+=cep*b*.38*vec3(.86,.95,1.);
  col+=kn*b*.35;
  // erimiş kenarın ince parıltısı
  float ke=smoothstep(.10,.34,g)*(1.-smoothstep(.34,.72,g))*smoothstep(.05,.4,w);
  col+=ke*vec3(.55,.66,.75)*clamp(dot(vec2(zx.r,zy.r),vec2(.5,.86))*2.2,0.,1.)*.55;
  if(uYm<.5)col*=1.-.52*uYaz*smoothstep(.2,.9,g);
  if(uYaz>.001){
    if(uYm>.5){float gl=texture(uYazi,kA(v)-vec2(.0016,.0018)).r*uYaz*step(.01,yaz);col=mix(col*(1.-.30*gl*(1.-yaz)),vec3(.90,.97,1.)*(.86+.34*b),smoothstep(.05,.8,yaz));}
    else{float yi=smoothstep(.35,.85,yaz);col=mix(col,vec3(.93,.975,1.)*(.78+.4*par)+.16,yi*.94);float yg=yz(v-vec2(.0022,.0024));col*=1.-.50*smoothstep(.1,.8,yg)*(1.-yi);}
  }

  // buz harfler
  if(uHg>.001){
    vec2 h=(v-uHk.xy)/uHk.zw;
    if(h.x>-.04&&h.x<1.04&&h.y>-.10&&h.y<1.18){
      vec2 hp=vec2(1180.,420.);vec2 dal=(vec2(kr(dk(v*.31+.13)),kr(dk(v*.27+.41)))-.35);
      float isi=smoothstep(.05,1.,w)*9.;
      float s0=sd(h)-isi*(.4+.6*dal.x);
      float gol=sd(h-vec2(-.006,.052));
      col*=1.-.62*uHg*smoothstep(-30.,16.,gol)*step(0.,h.y+.1);
      float ic=smoothstep(-.9,.9,s0)*uHg;
      if(ic>.001){
        const float R=30.;vec2 t2=vec2(3./1180.,3./420.);
        #define HH(q) (1.-pow(1.-clamp((sd(q)-isi*.5)/R,0.,1.),2.6))
        float h0=HH(h),hx=HH(h+vec2(t2.x,0.))-HH(h-vec2(t2.x,0.)),hy=HH(h+vec2(0.,t2.y))-HH(h-vec2(0.,t2.y));
        vec3 N=normalize(vec3(-vec2(hx,hy)*3.6-dal*.34,1.));
        vec3 r1=F(v+N.xy*vec2(.085,.046),uLod+1.4);
        vec3 bz=r1*vec3(.86,.97,1.04)*1.22+vec3(.085,.125,.155);
        float ck=kr(dk(v*vec2(1.65,1.65)+vec2(.21,.37)));
        float ck2=kr(dk(v*vec2(.7)+vec2(.61,.17)));
        float alt=smoothstep(.15,.95,h.y);
        bz+=vec3(.80,.92,1.)*(ck*.30*(.35+.65*h0)+ck2*.16)*(.55+.75*alt);
        bz=mix(bz,vec3(.80,.90,.97)*(.55+par*.7),.10+.26*alt*h0);
        float fr=pow(1.-N.z,1.35);
        bz=mix(bz,am*.9+vec3(.42,.53,.62),clamp(fr*1.15,0.,.82));
        vec3 L=normalize(vec3(-.42,-.72,.62));
        vec3 H=normalize(L+vec3(0.,0.,1.));
        float sp=pow(max(dot(N,H),0.),70.);
        bz+=sp*1.05*vec3(1.,.99,.96);
        bz+=smoothstep(.25,.95,N.y)*.34*(am+.32);
        bz*=1.-.30*smoothstep(.35,1.,-N.y)*smoothstep(.0,.6,-dot(N.xy,L.xy)*-1.);
        // kenar çizgisi: buzun ince beyaz hattı
        bz+=(1.-smoothstep(0.,3.2,s0))*vec3(.40,.47,.52);
        col=mix(col,bz,ic);
      }
    }
  }
  col*=uIsil;
  vec2 c=v-.5;col*=1.-dot(c,c)*.28*uSon;
  col+=(ha(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012;
  o=vec4(col,1.);
}`;

const DVS = `#version 300 es
in vec2 p;in vec4 a;in vec2 h;       // a: x,y (uv), yarıçap (uv-x), uzama
out vec2 q;flat out vec4 c;
uniform float uOran;
void main(){q=p;c=a;vec2 r=vec2(a.z,a.z/uOran);
 vec2 y=vec2(p.x*r.x,(p.y<0.?p.y*(1.+a.w):p.y)*r.y);
 vec2 u=a.xy+y;gl_Position=vec4(u.x*2.-1.,1.-u.y*2.,0.,1.);}`;
const DFS = `#version 300 es
precision highp float;
in vec2 q;flat in vec4 c;out vec4 o;
${ORTAK}
void main(){
  vec2 t=q;if(t.y<0.){t.x*=1.+ -t.y*c.w*.42;}
  float d=length(t);if(d>1.)discard;
  float a=smoothstep(1.,.82,d);
  vec3 N=vec3(t,sqrt(max(0.,1.-d*d)));
  vec2 u=c.xy-t*c.z*vec2(3.4,3.4/uOran);
  vec3 r=F(u,uLod+.6);
  if(uIki>.5){float m=iz(c.xy).b;r=mix(r,textureLod(uB,kB(u),uLodB+.6).rgb,smoothstep(.3,.7,m));}
  vec3 k=r*(1.10-.50*pow(d,3.))*mix(.62,1.18,smoothstep(-.9,.8,t.y));
  k+=smoothstep(.34,.0,length(t-vec2(-.34,-.40)))*.85;
  k+=smoothstep(.55,.95,d)*smoothstep(.1,.9,t.y)*.30;
  o=vec4(k,1.)*a;
}`;

const KVS = `#version 300 es
in vec2 p;in vec4 a;
out vec2 q;out float al;
uniform float uT,uKar,uRuz,uOran;uniform sampler2D uIz;
void main(){
  q=p;al=0.;
  if(a.w>uKar){gl_Position=vec4(3.,3.,0.,1.);return;}
  float z=fract(a.z*7.13+a.w*3.);z=pow(z,2.6);          // 0 uzak, 1 yakın
  float hy=mix(.055,.34,z)*(1.+uRuz*.5),hx=(mix(-.02,-.05,z)-uRuz*mix(.10,.72,z));
  float sal=sin(uT*(.5+a.z*1.3)+a.x*40.)*.016*(1.-.7*uRuz);
  vec2 u=vec2(fract(a.x+uT*hx+sal)*1.16-.08,fract(a.y+uT*hy)*1.12-.06);
  float r=mix(.0021,.0150,z*z)*(.7+.6*a.z);
  vec2 hiz=vec2(hx,hy*uOran*.55);float hz=length(hiz);vec2 yn=hiz/max(hz,1e-4);
  float uz=1.+uRuz*hz*7.*(1.-z*.4);
  vec2 w=vec2(p.x*yn.x*uz-p.y*yn.y,p.x*yn.y*uz+p.y*yn.x)*r;
  vec2 s=u+vec2(w.x,w.y/uOran);
  al=mix(.80,.42,z)/pow(uz,.45);
  al*=1.-smoothstep(.12,.6,texture(uIz,clamp(u,0.,1.)).r);
  gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0.,1.);}`;
const KFS = `#version 300 es
precision mediump float;in vec2 q;in float al;out vec4 o;
void main(){float d=length(q);float a=smoothstep(1.,.15,d)*al;o=vec4(vec3(.93,.965,1.)*a,a);}`;

class Buz {
  constructor(kanvas, o) {
    this.k = kanvas; this.kok = (o && o.kok) || '';
    this.g = new Float32Array(GW * GH).fill(1.15);       // buz
    this.w = new Float32Array(GW * GH);                  // su
    this.m = new Float32Array(GW * GH);                  // çift camda açılan yer
    this.kn = new Float32Array(GW * GH);                 // sahne kenarında kalacak buz
    this.gr = new Float32Array(GW * GH); this.gr2 = new Float32Array(GW * GH);   // hücre gürültüsü: geniş ve ince
    this.py = new Float32Array(GW * GH * 4);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const n = Math.sin(x * .31 + Math.sin(y * .23) * 2.1) * Math.cos(y * .19 + Math.sin(x * .27) * 1.7);
      this.gr[y * GW + x] = .5 + .5 * n;
      this.gr2[y * GW + x] = kis(.5 + .5 * Math.sin(x * 1.9 + Math.sin(y * 1.3) * 1.6) * Math.cos(y * 1.7 + Math.sin(x * .9) * 2.2) + (Math.random() - .5) * .35, 0, 1);
    }
    this.dm = []; this.t0 = performance.now(); this.t = 0;
    this.atla = 0; this.kar = 0; this.karH = 0; this.ruz = 0; this.ruzH = 0; this.gec = 0; this.iki = 0;
    this.ex = new Float32Array(GW * GH); this.ey = new Float32Array(GW * GH);   // taranan tüyün kayması
    this.tara = 0; this.kulak = 0; this.kulakO = 1; this.yumB = 0; this.renkA = [1, 1, 1]; this.akA = this.akB = null; this.tKul = null;
    this.don = [1, 1, 0, 0]; this.hy = 0; this.hg = 0; this.hk = [0, .1, 1, .19]; this.isil = 1; this.isilH = 1;
    this.bug = [0, 0, 0, 0]; this.deniz = -1; this.tYuk = null; this.yzt = 1; this.ym = 0; this.kal = 0; this.sonIs = 0;
    this.sogu = .035; this.kuru = .34; this.yaz = 0; this.fotolar = new Map(); this.sade = !!(o && o.sade);
    this.ciz = null; this.don_ = false; this.olcum = []; this.enpx = 1.9e6;
    this.A = this.B = null; this.canA = null;
    this.iyi = this.kur();
    if (this.iyi) {
      kanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.iyi = false; if (this.kayip) this.kayip(true); });
      kanvas.addEventListener('webglcontextrestored', () => { this.fotolar.clear(); this.iyi = this.kur(); if (this.kayip) this.kayip(false); });
    }
  }
  prog(v, f) {
    const g = this.gl, p = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) {
      const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h);
      if (!g.getShaderParameter(h, g.COMPILE_STATUS) && !g.isContextLost()) console.error('gölge: ' + g.getShaderInfoLog(h));
      g.attachShader(p, h);
    }
    g.bindAttribLocation(p, 0, 'p'); g.bindAttribLocation(p, 1, 'a'); g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS) && !g.isContextLost()) console.error('bağ: ' + g.getProgramInfoLog(p));
    const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i); u[a.name] = g.getUniformLocation(p, a.name); }
    return { p, u };
  }
  kur() {
    const gl = this.gl = this.k.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return false;
    this.P = this.prog(VS, FS); this.D = this.prog(DVS, DFS); this.K = this.prog(KVS, KFS);
    const kose = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, kose);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); this.kose = kose;
    const vao = (f) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, kose); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); if (f) f(); gl.bindVertexArray(null); return v; };
    this.vF = vao();
    this.dB = gl.createBuffer(); this.dV = new Float32Array(40 * 4);
    this.vD = vao(() => { gl.bindBuffer(gl.ARRAY_BUFFER, this.dB); gl.bufferData(gl.ARRAY_BUFFER, this.dV.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1); });
    const N = this.kN = 420, kv = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) { kv[i * 4] = Math.random(); kv[i * 4 + 1] = Math.random(); kv[i * 4 + 2] = Math.random(); kv[i * 4 + 3] = (i + .5) / N; }
    this.vK = vao(() => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, kv, gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1); });
    this.bos = this.renk(0, 0, 0); this.iT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.iT);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, GW, GH, 0, gl.RGBA, gl.FLOAT, this.py);
    gl.disable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.boyut(true); return true;
  }
  renk(r, g, b) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([r, g, b, 255])); return { t, w: 1, h: 1 }; }
  boyut(zor) {
    const W = this.k.clientWidth || 393, H = this.k.clientHeight || 739; let d = Math.min(3, window.devicePixelRatio || 1);
    if (W * H * d * d > this.enpx) d = Math.sqrt(this.enpx / (W * H));
    const w = Math.round(W * d), h = Math.round(H * d);
    if (zor || w !== this.k.width || h !== this.k.height) { this.k.width = w; this.k.height = h; this.kir = 1; }
    this.W = W; this.H = H;
  }
  doku(im, o) {
    const gl = this.gl, t = gl.createTexture(); o = o || {};
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!o.on);
    gl.texImage2D(gl.TEXTURE_2D, 0, o.tek ? gl.R8 : gl.RGBA, o.tek ? gl.RED : gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    const s = o.sar ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, s); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, s);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (o.mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    return { t, w: im.width || im.naturalWidth, h: im.height || im.naturalHeight };
  }
  resim(ad) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => { }) : Promise.resolve()).then(() => ok(i)); i.onerror = () => no(new Error('resim yok: ' + ad)); i.src = this.kok + ad; }); }
  foto(ad, o) {                                   // fotoğrafı yükler (son 5'i bellekte tutar)
    if (!ad) return Promise.resolve(null);
    if (this.fotolar.has(ad)) { const f = this.fotolar.get(ad); this.fotolar.delete(ad); this.fotolar.set(ad, f); return f; }
    const p = this.resim(ad + '.webp').then(i => { if (!this.gl || this.gl.isContextLost()) throw 0; const d = this.doku(i, o || { mip: 1 }); d.ad = ad; return d; });
    p.catch(() => this.fotolar.delete(ad)); this.fotolar.set(ad, p);
    if (this.fotolar.size > 7) for (const [k, q] of this.fotolar) {
      if (this.fotolar.size <= 7) break;
      if ((this.A && this.A.ad === k) || (this.B && this.B.ad === k) || (this.canA && this.canA.ad === k) || k === ad) continue;
      this.fotolar.delete(k); q.then(d => this.gl.deleteTexture(d.t)).catch(() => { });
    }
    return p;
  }
  async temel() {                                 // değişmeyen dokular
    const [a, b, c] = await Promise.all([this.resim('don.webp'), this.resim('damla.webp'), this.resim('harf.webp')]);
    this.tDon = this.doku(a, { tek: 1, mip: 1 }); this.tDam = this.doku(b, { sar: 1, mip: 1 }); this.tHarf = this.doku(c, { tek: 1 });
  }
  yaziDoku(kanvas) {                              // buza parmakla yazılan yazı
    const gl = this.gl; if (!this.iyi) return;
    if (!this.tYazi || this.tYazi.w !== kanvas.width || this.tYazi.h !== kanvas.height) { if (this.tYazi) gl.deleteTexture(this.tYazi.t); this.tYazi = this.doku(kanvas); }
    else { gl.bindTexture(gl.TEXTURE_2D, this.tYazi.t); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, kanvas); }
    this.kir = 1;
  }
  // ekranı dolduran kırpma: xy ölçek, zw kayma
  oran(f, oy) {
    if (!f) return [1, 1, 0, 0]; const e = this.W / this.H, r = f.w / f.h; let sx = 1, sy = 1;
    if (r > e) { sx = Math.max(e / r, .955); sy = sx * r / e; if (sy > 1.0005) return [sx, sy, (1 - sx) * .5, (1 - sy) * .32]; }   // uzun telefonda yandan çok kırpma, alt ve üst uzasın
    else sy = r / e;
    return [sx, sy, (1 - sx) * .5, (1 - sy) * (oy == null ? .5 : oy)];
  }
  ekran(u, v) { const a = this.oran(this.A, this.oyA); return [(u - a[2]) / a[0], (v - a[3]) / a[1]]; }        // fotoğraftaki nokta ekranda nerede
  foto2(x, y) { const a = this.oran(this.A, this.oyA); return [x * a[0] + a[2], y * a[1] + a[3]]; }            // ekrandaki nokta fotoğrafta nerede

  /* ---- buzla oynama ---- */
  sil(x0, y0, x1, y1, r, guc) {                   // uv; r: uv-x cinsinden
    const e = this.H / this.W, dx = x1 - x0, dy = (y1 - y0) * e, L = dx * dx + dy * dy || 1e-9;
    const X0 = kis(Math.floor((Math.min(x0, x1) - r * 1.5) * GW), 0, GW - 1), X1 = kis(Math.ceil((Math.max(x0, x1) + r * 1.5) * GW), 0, GW - 1);
    const Y0 = kis(Math.floor((Math.min(y0, y1) - r * 1.5 / e) * GH), 0, GH - 1), Y1 = kis(Math.ceil((Math.max(y0, y1) + r * 1.5 / e) * GH), 0, GH - 1);
    let sildi = 0;
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
      const px = (x + .5) / GW - x0, py = ((y + .5) / GH - y0) * e, t = kis((px * dx + py * dy) / L, 0, 1), qx = px - dx * t, qy = py - dy * t, i = y * GW + x, d = Math.sqrt(qx * qx + qy * qy) / r * (.80 + .42 * this.gr2[i]);
      if (d > 1.45) continue; const k = (1 - yum(.55, 1.4, d)) * guc, on = this.g[i];
      this.g[i] = Math.max(0, on - k * 1.3); sildi += on - this.g[i];
      if (on > .15 || this.iki) this.w[i] = Math.min(1, this.w[i] + k * .75);
      this.m[i] = Math.min(1, this.m[i] + k);
    }
    this.kir = 1; return sildi;
  }
  tarak(x0, y0, x1, y1, r) {                      // tüyü parmağın yönüne yatır
    const e = this.H / this.W, dx = x1 - x0, dy = y1 - y0, X0 = kis(Math.floor((x1 - r) * GW), 0, GW - 1), X1 = kis(Math.ceil((x1 + r) * GW), 0, GW - 1), Y0 = kis(Math.floor((y1 - r / e) * GH), 0, GH - 1), Y1 = kis(Math.ceil((y1 + r / e) * GH), 0, GH - 1), EN = .05;
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
      const d = Math.hypot((x + .5) / GW - x1, ((y + .5) / GH - y1) * e) / r; if (d >= 1) continue;
      const i = y * GW + x, f = 1 - yum(.12, 1, d); let a = this.ex[i] + dx * f * .8, b = this.ey[i] + dy * f * .8; const L = Math.hypot(a, b * e);
      if (L > EN) { a *= EN / L; b *= EN / L; } this.ex[i] = a; this.ey[i] = b;
    }
    this.kir = 1;
  }
  damlat(x, y, r) { if (this.dm.length < 34) this.dm.push({ x, y, r, v: 0, b: Math.random() * .5, s: Math.random() * 9, u: 0 }); this.kir = 1; }
  acik() { let n = 0; for (let i = 0; i < this.g.length; i++) if (this.g[i] < .35) n++; return n / this.g.length; }
  acikM() { let n = 0; for (let i = 0; i < this.m.length; i++) if (this.m[i] > .6) n++; return n / this.m.length; }
  kenar(guc, ust, alt) {                          // sahne kenarında kalacak buz çerçevesi
    const e = this.H / this.W;
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const i = y * GW + x, u = (x + .5) / GW, v = (y + .5) / GH, dx = Math.min(u, 1 - u), dy = Math.min(v * (ust == null ? 1 : ust), (1 - v) * (alt == null ? 1 : alt)) * e;
      const ks = Math.hypot(Math.max(0, .17 - dx), Math.max(0, .17 - dy)) / .17;    // köşede kalın, kenar ortasında ince
      const n = this.gr[i];
      this.kn[i] = kis((ks * 1.02 - .34 + n * .20) * guc, 0, 1) * (guc > 0 ? 1 : 0);
    }
  }
  cerceve(f) { for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const i = y * GW + x; this.kn[i] = kis(f((x + .5) / GW, (y + .5) / GH, this.gr[i], this.gr2[i]), 0, 1.15); } }   // sahnenin kendi buz biçimi
  icHarita() {
    const e = this.H / this.W, ic = this.icb || (this.icb = new Float32Array(GW * GH));
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const u = (x + .5) / GW, v = (y + .5) / GH, d = Math.min(u, 1 - u, v * e * .8, (1 - v) * e * .8) / .5; ic[y * GW + x] = kis(d, 0, 1) * .85 + this.gr[y * GW + x] * .30; }
    return ic;
  }
  async dondur(ms) {                              // kenarlardan içeri buz çiçekleri
    const ic = this.icHarita();
    this.dalga = null; this.sabit = 1;
    await this.oynat(ms, p => { const q = p * 2.25; for (let i = 0; i < ic.length; i++) { const h = kis((q - ic[i]) * 1.5, 0, 1.15); if (h > this.g[i]) this.g[i] = h; this.w[i] *= .9; } });
  }
  async coz(ms, ox, oy) {                         // odaktan dışarı erime
    const e = this.H / this.W, ds = this.dsb || (this.dsb = new Float32Array(GW * GH)); let en = 0;
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const d = Math.hypot((x + .5) / GW - ox, ((y + .5) / GH - oy) * e); ds[y * GW + x] = d; if (d > en) en = d; }
    for (let i = 0; i < ds.length; i++) ds[i] = ds[i] / en * .9 + this.gr[i] * .22;
    await this.oynat(ms, p => { const q = p * 2.1; for (let i = 0; i < ds.length; i++) { const h = Math.max(this.kn[i], 1.15 - kis((q - ds[i]) * 1.5, 0, 1.15)); if (h < this.g[i]) { if (this.g[i] - h > .004) this.w[i] = Math.min(.8, this.w[i] + (this.g[i] - h) * .9); this.g[i] = h; } } });
    this.sabit = 0;
  }
  oynat(ms, f) { return new Promise(ok => { const t0 = performance.now(), a = { f: t => { const p = kis((t - t0) / ms, 0, 1); f(p); this.kir = 1; if (p >= 1) { ok(); return true; } } }; (this.isler || (this.isler = [])).push(a); this.uyan(); }); }

  /* ---- döngü ---- */
  uyan() { if (!this.don_ && this.iyi && !document.hidden) { this.don_ = true; this.son = performance.now(); requestAnimationFrame(t => this.kare(t)); } }
  kare(t) {
    if (!this.iyi || document.hidden || this.dur) { this.don_ = false; return; }
    if ((this.isler && this.isler.length) || this.dm.length || this.hiz) this.sonIs = t; if (this.kir) { this.sonIs = t; this.kir = 0; }
    const bos = t - this.sonIs > 1600; if (bos && (this.atla ^= 1)) { requestAnimationFrame(q => this.kare(q)); return; }     // kimse dokunmuyorsa yarım hız
    const dt = Math.min(.05, Math.max(.001, (t - this.son) / 1000)); this.son = t; this.t = (t - this.t0) / 1000;
    if (this.isler && this.isler.length) this.isler = this.isler.filter(a => !a.f(t));
    if (this.her) this.her(t, dt);
    this.adim(dt); this.cizim(); if (dt < .05 && !bos) this.olc(dt);
    requestAnimationFrame(q => this.kare(q));
  }
  olc(dt) {                                       // telefon zorlanırsa çözünürlüğü bir kademe düşür
    if (this.olctu > 2) return; const o = this.olcum; o.push(dt); if (o.length < 40) return;
    o.sort((a, b) => a - b); const m = o[24]; o.length = 0;
    if (m > .028) { this.enpx *= .62; this.olctu = (this.olctu || 0) + 1; this.boyut(); }
  }
  adim(dt) {
    const g = this.g, w = this.w, kn = this.kn, n = g.length, so = this.sogu * dt, ku = this.kuru * dt;
    if (!this.sabit) for (let i = 0; i < n; i++) {
      const h = this.hedef ? this.hedef[i] : kn[i];
      if (g[i] < h) g[i] = Math.min(h, g[i] + so * (.5 + this.gr[i]) * (1 - .8 * Math.min(1, w[i] * 2)));
      else if (g[i] > h && this.er) g[i] = Math.max(h, g[i] - this.er * dt * (.5 + this.gr[i]));
    }
    for (let i = 0; i < n; i++) if (w[i] > 0) w[i] = Math.max(0, w[i] - ku);
    if (this.tara) { const q = Math.exp(-dt * .42); for (let i = 0; i < n; i++) { this.ex[i] *= q; this.ey[i] *= q; } }
    if (this.iki && this.geri) { const m = this.m, q = this.geri * dt; for (let i = 0; i < n; i++) if (m[i] > 0) m[i] = Math.max(0, m[i] - q * (.4 + this.gr[i])); }
    this.kar += (this.karH - this.kar) * Math.min(1, dt * 1.6); this.ruz += (this.ruzH - this.ruz) * Math.min(1, dt * .9); this.isil += (this.isilH - this.isil) * Math.min(1, dt * 3);
    // akan damlalar
    const e = this.H / this.W;
    for (const d of this.dm) {
      d.b -= dt; if (d.b < 0) { d.b = .15 + Math.random() * .9; d.h = Math.random() < .28 ? 0 : (.10 + Math.random() * .55) * Math.min(1.6, d.r / .010); }
      d.v += ((d.h || 0) - d.v) * Math.min(1, dt * 5); const dy = d.v * dt, y0 = d.y; d.y += dy / e * 1.0; d.x += Math.sin(d.y * 60 + d.s) * dy * .10; d.u = d.v * 3.4; d.r -= d.r * dy * .9 + dt * .0002;
      if (dy > 0) { const X = Math.round(d.x * GW - .5), Y = Math.round(d.y * GH - .5); for (let a = -1; a <= 1; a++) { const x = X + a, i = Y * GW + x; if (x >= 0 && x < GW && Y >= 0 && Y < GH) { const k = a ? .10 : .5; if (g[i] > .02) g[i] = Math.max(0, g[i] - k); w[i] = Math.min(1, w[i] + k * .32); if (this.iki) this.m[i] = Math.min(1, this.m[i] + k * .6); } } }
    }
    this.dm = this.dm.filter(d => d.y < 1.04 && d.r > .0022);
  }
  tum(P) {                                        // iki programın ortak değerleri
    const gl = this.gl, u = P.u, A = this.A || this.bos, B = this.B || this.bos; let n = 0;
    const bag = (ad, d) => { if (u[ad] === undefined) return; gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, (d || this.bos).t); gl.uniform1i(u[ad], n++); };
    bag('uA', A); bag('uB', B); bag('uCan', this.canA || this.bos); bag('uIz', { t: this.iT }); bag('uKul', this.tKul || this.bos);
    const a = this.akA || this.oran(A, this.oyA), b = this.akB || this.oran(B, this.oyB), ld = (f, k) => Math.max(0, Math.log2((f.w * k[0]) / this.k.width));
    gl.uniform4f(u.uAk, ...a); gl.uniform4f(u.uBk, ...b); gl.uniform1f(u.uGec, this.gec); gl.uniform1f(u.uT, this.t % 3600);
    gl.uniform1f(u.uLod, ld(A, a)); gl.uniform1f(u.uLodB, ld(B, b)); gl.uniform4f(u.uKo, this.kulak && this.tKul ? 1 : 0, this.kulakO, this.yumB, this.tara); gl.uniform3f(u.uRnk, ...this.renkA);
    gl.uniform1f(u.uCanG, this.canA && !this.sade ? 1 : 0); gl.uniform1f(u.uIki, this.iki); gl.uniform1f(u.uOran, this.H / this.W);
    return bag;
  }
  cizim() {
    const gl = this.gl; if (!this.tDon) return; this.boyut();
    const y = this.py, g = this.g, w = this.w, m = this.tara ? this.ex : this.m, m2 = this.ey, t4 = this.tara; for (let i = 0, j = 0; i < g.length; i++, j += 4) { y[j] = g[i]; y[j + 1] = w[i]; y[j + 2] = m[i]; y[j + 3] = t4 ? m2[i] : 0; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.k.width, this.k.height);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.iT); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, GW, GH, gl.RGBA, gl.FLOAT, y);
    gl.disable(gl.BLEND); gl.useProgram(this.P.p); const bag = this.tum(this.P), u = this.P.u;
    bag('uDon', this.tDon); bag('uDam', this.tDam); bag('uHarf', this.tHarf); bag('uYazi', this.ym ? this.tDal : this.tYazi); bag('uYuk', this.tYuk);
    gl.uniform4f(u.uBug, ...this.bug); gl.uniform1f(u.uDeniz, this.tYuk ? this.deniz : -1); gl.uniform1f(u.uYzt, this.yzt); gl.uniform1f(u.uYm, this.ym); gl.uniform1f(u.uKal, this.kal);
    gl.uniform4f(u.uDonK, ...this.don); gl.uniform2f(u.uPx, 1 / this.k.width, 1 / this.k.height);
    gl.uniform1f(u.uHy, this.hy); gl.uniform1f(u.uHg, this.hg); gl.uniform4f(u.uHk, ...this.hk); gl.uniform1f(u.uSon, 1); gl.uniform1f(u.uIsil, this.isil); gl.uniform1f(u.uYaz, (this.ym ? this.tDal : this.tYazi) ? this.yaz : 0);
    gl.bindVertexArray(this.vF); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.BLEND);
    if (this.kar > .003 && !this.sade) {
      gl.useProgram(this.K.p); const k = this.K.u; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.iT); gl.uniform1i(k.uIz, 0);
      gl.uniform1f(k.uT, this.t % 3600); gl.uniform1f(k.uKar, this.kar); gl.uniform1f(k.uRuz, this.ruz); gl.uniform1f(k.uOran, this.H / this.W);
      gl.bindVertexArray(this.vK); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.kN);
    }
    if (this.dm.length) {
      const v = this.dV; this.dm.forEach((d, i) => { v[i * 4] = d.x; v[i * 4 + 1] = d.y; v[i * 4 + 2] = d.r; v[i * 4 + 3] = d.u; });
      gl.useProgram(this.D.p); this.tum(this.D); gl.bindBuffer(gl.ARRAY_BUFFER, this.dB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, v.subarray(0, this.dm.length * 4));
      gl.bindVertexArray(this.vD); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.dm.length);
    }
    gl.bindVertexArray(null);
  }
}
Buz.GW = GW; Buz.GH = GH; Buz.kis = kis; Buz.yum = yum;
window.Buz = Buz;
})();
