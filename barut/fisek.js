/* Barut kartı: gökte açılan havai fişek. Her kıvılcımın yeri zamandan hesaplanır; zaman durunca hepsi havada asılı kalır, bakış aralarında dolaşır.
   Ölçü metredir: patlama 1 kilometre uzakta, sudan yaklaşık 235 metre yukarıda. */
'use strict';
const Fisek=(()=>{
const N=560,ORT=`
uniform sampler2D yl;uniform float tb,cik,q,zm,rc;uniform vec3 goz,mer;uniform mat3 bak;uniform vec4 pr;uniform vec2 px;
const float KS=1.75,YC=16.;
float h(float n){return fract(sin(n*12.9898+4.1414)*43758.5453);}
vec3 h3(float n){return vec3(h(n),h(n+17.3),h(n+41.7))*2.-1.;}
/* kıvılcımın yolu: hava yavaşlatır, ağırlık indirir, hafif esinti yana iter */
vec3 yol(vec4 a,float t){float e=(1.-exp(-KS*t))/KS;vec3 s=a.zxy*.011;return mer+a.xyz*e+vec3(3.4*(t-e),-YC*(t-e)/KS,.8*(t-e))+s*sin(t*(1.6+fract(a.x)*1.7)+a.y)*t*1.5/(1.+t);}
vec3 hizi(vec4 a,float t){float e=exp(-KS*t);return a.xyz*e+vec3(2.6*(1.-e),-YC*(1.-e)/KS,.8*(1.-e));}
/* yükselen fişek: s 0 suda, 1 tepede */
vec3 cikis(float s){float y=1.-pow(1.-s,1.75);return vec3(mer.x-16.*(1.-y)+1.1*sin(s*19.)*(1.-s),mer.y*y,mer.z+9.*(1.-y));}
vec3 gor(vec3 p){return bak*(p-goz);}                       // x sağ, y yukarı, -z ileri
vec4 izd(vec3 v){return vec4(v.x*pr.x,v.y*pr.y-v.z*pr.z,0.,-v.z);}
float net(float z){return min(q*rc*abs(z-pr.w)/max(z,3.),rc*4.2);}     // odak dışı bulanıklık (piksel)
`;
const SERIT=ORT+`uniform vec3 r1,r2;uniform float don,parca,tur;out vec3 k;out vec2 u;flat out float sd;
void main(){int id=gl_InstanceID;float S=float(gl_VertexID/2)/parca,yan=float(gl_VertexID&1)*2.-1.;vec4 A=vec4(0),B=vec4(0);vec3 p,d;float I,w,ti,yas;sd=float(id);
 if(tur<.5){A=texelFetch(yl,ivec2(id,0),0);B=texelFetch(yl,ivec2(id,1),0);float son=B.x,t1=min(tb,son),kuy=mix(9.,.42,don),t0=max(.015+B.w,t1-kuy);
  if(tb<=t0||t1<=t0){gl_Position=vec4(0,0,-2,1);return;}
  ti=mix(t0,t1,pow(S,1.12));yas=tb-ti;p=yol(A,ti);d=hizi(A,ti);float v=length(d);
  /* pozlama: kıvılcım yavaşladıkça film üstünde daha uzun kalır, iz ucuna doğru parlar */
  I=pow(44./(v+5.),.80)*smoothstep(0.,.10,ti-B.w)*(1.-smoothstep(son*.80,son*1.01,ti));
  I*=exp(-yas*mix(.62,4.2,don));I*=.80+.40*h(floor(ti*46.)+sd*3.1);
  float bas=smoothstep(.10,0.,t1-ti)*step(tb,son);I*=1.+bas*1.2;
  float al=B.y,yk=smoothstep(.0,.30,ti-B.w);
  k=al<.5?mix(vec3(1.,.72,.40),r1,yk):al<1.5?r2:mix(r2,r1,.35);
  k=mix(k,vec3(1.,.50,.16)*.8,smoothstep(1.7,2.9,ti)*.75);                       // sönerken kor rengi
  w=(al<.5?.29:al<1.5?.29:.24)*(.55+.75*smoothstep(0.,.9,ti))*(.75+.5*B.z);w*=mix(1.,sqrt(max(0.,1.-S*S)),smoothstep(.55,1.,S))*mix(1.,.55,don);I*=B.z*(al<.5?1.25:al<1.5?1.5:1.7);
 }else{float s1=min(cik,1.);if(cik<=0.){gl_Position=vec4(0,0,-2,1);return;}float s0=max(0.,s1-.62);float s=mix(s0,s1,S);p=cikis(s);d=cikis(s+.01)-cikis(s-.01);
  float g=max(tb,0.);I=pow(S,2.2)*1.5*exp(-g*2.4);I*=.65+.7*h(floor(s*130.));k=vec3(1.,.63,.30);w=.95*(.35+.65*S);}
 vec3 V=gor(p),D=normalize(bak*d),K=cross(D,normalize(V));float kl=length(K);K=kl>1e-3?K/kl:vec3(1,0,0);float z=max(-V.z,.5),o=px.x*pr.x*.5/z,wp=w*o,en=max(wp,.62),c=min(net(z),9.);
 I*=min(1.,wp/en)*en/(en+c*1.15);float tam=en+c;I*=mix(smoothstep(2.,14.,z),smoothstep(24.,70.,z),q);
 /* kendi üstüne katlanan izde ışık birikir */
 I*=mix(1.,min(1.8,1./max(kl,.35)),.5);
 V+=K*yan*(tam*2.6+.6)/o;k*=I;u=vec2(yan*(tam*2.6+.6)/tam,S);gl_Position=izd(V);}`;
const SERITF=`in vec3 k;in vec2 u;flat in float sd;out vec4 o;void main(){float x=abs(u.x),a=exp(-x*x*1.5)+.10*exp(-x*1.9);o=vec4(k*a,0.);}`;
/* kıvılcımların yol boyunca döktüğü taneler */
const TANE=ORT+`uniform vec3 r1,r2;uniform float don,tur,sk;out vec3 k;out vec2 u;out float bk;out float uz;
void main(){int id=gl_InstanceID;float n=float(id);vec3 p,D;float I=0.,w,yas,om;vec2 c2=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;bk=0.;uz=0.;D=vec3(0,-1,0);gl_Position=vec4(0,0,-2,1);k=vec3(0);u=c2;
 if(tur<.5){int s=id%${N};float j=float(id/${N});vec4 A=texelFetch(yl,ivec2(s,0),0),B=texelFetch(yl,ivec2(s,1),0);
  bool bs=j<.5;float ts=bs?tb:B.w+.05+(B.x-B.w-.05)*pow((j-1.+h(n))/(sk-1.),.92);yas=tb-ts;om=.6+1.8*h(n+3.)*h(n+3.);if(yas<0.||yas>om||bs&&(tb>B.x||tb<B.w))return;
  vec3 v=hizi(A,ts)*.16+h3(n)*(3.2+4.5*h(n+9.));float e=(1.-exp(-2.6*yas))/2.6;p=yol(A,ts)+v*e+vec3(2.6*(yas-e),-5.4*(yas-e),.6*(yas-e));D=v*exp(-2.6*yas)+vec3(0,-5.4,0)*(1.-exp(-2.6*yas));
  float o1=yas/om;I=(1.-o1*o1)*(.35+1.5*pow(h(n+5.),4.))*B.z;I*=mix(1.,.55+.9*h(n+floor(yas*19.)),1.-don*.6);I*=1.+.35*don*sin(zm*(2.+5.*h(n+7.))+n);
  vec3 al=mix(vec3(1.,.66,.30),vec3(1.,.86,.66),h(n+1.));float r=h(n+2.);k=B.y<.5?mix(al,r1,step(r,.52)):mix(al,r2,.6);k=mix(k,vec3(1.,.42,.12),o1*o1*.8);
  I*=mix(1.15,3.2,don);w=mix(.13,.24,h(n+8.));if(bs){I=B.z*mix(1.6,9.,don)*(1.-smoothstep(B.x*.8,B.x,tb));k=mix(B.y<.5?r1:r2,vec3(1.,.9,.8),.12*don);w=.42;}
 }else{float s=pow(h(n),.75);float su=cik<1.?cik:1.+max(tb,0.)/1.5;yas=(su-s)*1.5;om=.35+.9*h(n+3.);if(s>min(cik,1.)||yas>om||yas<0.)return;p=cikis(s)+h3(n)*(1.2+3.2*yas)+vec3(0.,-6.*yas*yas-2.*yas,0.);I=(1.-yas/om)*(.4+h(n+5.));k=vec3(1.,.62,.28);w=.20;}
 vec3 V=gor(p);float z=-V.z;if(z<4.)return;float o=px.x*pr.x*.5/z,wp=w*o,en=max(wp,.75),c=net(z);bk=clamp(c/en*.5,0.,1.);
 float tam=en+c;I*=min(1.,wp*wp/(en*en)*1.6)*pow(en/tam,1.25);I*=smoothstep(4.,16.,z)*mix(1.,min(1.,.25+z/70.),q);if(I<.0015)return;
 float r=tam*mix(2.4,1.12,bk)+.6;vec2 e=(bak*D).xy;float hz=length(e);e=hz>1e-3?e/hz:vec2(0,1);float bo=(1.-don)*min(hz*.30*o,26.)*step(tur,.5);if(id<560)bo=0.;I*=1./(1.+bo*.10);uz=bo/tam;V.xy+=(vec2(-e.y,e.x)*c2.x*r+e*c2.y*(r+bo))/o;u=c2*vec2(r,r+bo)/tam;k*=I;gl_Position=izd(V);}`;
const TANEF=`in vec3 k;in vec2 u;in float bk;in float uz;out vec4 o;void main(){float r=length(vec2(u.x,max(abs(u.y)-uz,0.)));float a=exp(-r*r*1.7)+.08*exp(-r*1.8);float d=smoothstep(1.06,.94,r)*(.62+.38*smoothstep(.55,.95,r));o=vec4(k*mix(a,d*1.15,bk),0.);}`;
/* duman: ışığı alttaki kıvılcımlardan alan yumuşak öbekler */
const DUMAN=ORT+`uniform float ys;uniform vec3 isk;out vec2 u;out vec4 k;flat out float sd;
void main(){float n=float(gl_InstanceID);sd=n;vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;u=c;vec3 y=normalize(h3(n*3.7+1.));float r=pow(h(n+.5),.6);
 vec3 p=mer+y*r*mix(12.,74.,1.-exp(-ys*1.5))+vec3(3.4*ys,1.5*ys-3.,1.*ys);float b=(20.+26.*h(n+2.))*(.35+.65*(1.-exp(-ys*1.9)))+2.4*ys;
 float a=smoothstep(.02,.5,ys)*exp(-ys*.16)*(.5+.5*h(n+4.))*.46;vec3 V=gor(p);float z=-V.z;a*=smoothstep(26.,80.,z);float d=length(p-mer);k=vec4(isk*(1.9/(1.+d*d/1700.)),a);V.xy+=c*b;gl_Position=z<6.?vec4(0,0,-2,1):izd(V);}`;
const DUMANF=`in vec2 u;in vec4 k;flat in float sd;uniform float ys;out vec4 o;float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
void main(){float r=length(u);if(r>1.)discard;vec2 q=u*1.9+sd*7.3;q+=.55*vec2(gur(q*1.3+ys*.12),gur(q*1.3+9.-ys*.1));float g=.5*gur(q*1.6)+.27*gur(q*3.4+3.)+.15*gur(q*7.1+5.)+.08*gur(q*14.+2.);float a=k.a*smoothstep(1.,.15,r+.55*(g-.5))*smoothstep(.18,.78,g)*1.5;o=vec4((k.rgb*(.5+.9*g)+vec3(.012,.008,.009))*a,a);}`;
const TAM='out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}';
const KUCUL='in vec2 v;uniform sampler2D a;uniform vec2 d;out vec4 o;void main(){vec4 c=texture(a,v)*4.;c+=texture(a,v+d)+texture(a,v-d)+texture(a,v+vec2(d.x,-d.y))+texture(a,v+vec2(-d.x,d.y));o=min(c/8.,vec4(60.));}';
const BUYUT='in vec2 v;uniform sampler2D a;uniform vec2 d;uniform float g;out vec4 o;void main(){vec4 c=texture(a,v+vec2(d.x*2.,0))+texture(a,v-vec2(d.x*2.,0))+texture(a,v+vec2(0,d.y*2.))+texture(a,v-vec2(0,d.y*2.));c+=2.*(texture(a,v+d)+texture(a,v-d)+texture(a,v+vec2(d.x,-d.y))+texture(a,v+vec2(-d.x,d.y)));o=c/12.*g;}';
/* son kare: şehir göğü, İstanbul, su, kıvılcımlar, duman, ışığın yayılması, film */
const SON=`in vec2 v;uniform sampler2D kv,yb,yc,dm,uf;uniform vec4 pr;uniform vec2 en;uniform float q,yaw,pit,zm,par,hz,kat;uniform vec3 isk,mer;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.012523;}
float ayn(float x){x=mod(x,2.);return x>1.?2.-x:x;}
vec4 sehir(vec2 r,float lod){float k=mix(1.,3.4,q);vec2 s=vec2(ayn(r.x/(.40*k)+.52),1.-(r.y+.0008)/(.1214*k));if(s.y<0.)return vec4(0);vec4 c=textureLod(uf,s,lod);c.rgb=lin(c.rgb);if(s.y>1.)return vec4(0);return c;}
vec3 gok(float e){float a=max(e,0.)/mix(1.,2.6,q);return vec3(.0030,.0009,.0026)+vec3(.0090,.0026,.0022)*exp(-a*5.)+vec3(.021,.0072,.0016)*exp(-a*17.);}
void main(){vec2 n=v*2.-1.;float bx=n.x/pr.x,by=(n.y-pr.z)/pr.y;   // bakış doğrultusu
 float cp=cos(pit),sp=sin(pit);vec3 d=normalize(vec3(bx,by*cp+sp,-(cp-by*sp)));float el=asin(clamp(d.y,-1.,1.)),az=yaw+atan(d.x,-d.z);float lod=q*3.6;vec3 c;
 float ip=1./(pr.y*en.y*.5);
 if(el>0.){c=gok(el);vec4 s=sehir(vec2(az,el),lod);vec3 sc=s.rgb*.60+s.a*isk*(.004+.10*s.rgb);c=mix(c,sc,s.a*mix(1.,.9,q));}
 else{float th=-el;float D=min(mer.z+3./max(th,3e-4),6000.);
  /* suyun kırışığı: yakında iri, uzakta ince; yansıma aşağı doğru uzar */
  float D2=3./max(th,8e-4);vec2 P=vec2(az*D2,log(D2)*7.);float a1=gur(vec2(P.x*.9+zm*.25,P.y*3.1+zm*.7))-.5,a2=gur(vec2(P.x*2.6-zm*.4,P.y*7.7-zm*1.1))-.5,a3=gur(vec2(P.x*.28,P.y*1.15+zm*.35))-.5,a4=gur(vec2(P.x*7.,P.y*17.+zm*2.))-.5;
  float w=a1*.9+a2*.6+a3*.9+a4*.45;vec3 y=vec3(0);float tp=0.;
  for(int i=0;i<14;i++){float f=(float(i)+h1(gl_FragCoord.xy+float(i))*.6)/14.;float ey=th*(.25+2.6*f*f)+(.003+.35*th)*w+.0008;ey=max(ey,.0004);float ex=az+(a1+a2*.8)*(.0035+.075*th)*(f+.3);float g=exp(-f*1.5);
   vec3 k=gok(ey)*.75;vec4 s=sehir(vec2(ex,ey),lod+2.2);k=mix(k,s.rgb*.95,s.a);
   vec2 uv=vec2(((ex-yaw)*pr.x+1.)*.5,(hz+ey*pr.y+1.)*.5);if(q<.6&&uv.y<1.){vec3 e=texture(yb,uv).rgb*3.4+texture(yc,uv).rgb*1.5;k+=e*(1.-q/.6);}
   y+=k*g;tp+=g;}
  y/=tp;float fr=mix(.62,.34,smoothstep(0.,.12,th));float pul=.62+1.0*smoothstep(-.35,.6,w);c=y*fr*pul+vec3(.0010,.0006,.0010);c+=isk*.010*mix(.4,1.,q)*(.6+w)*exp(-th*3.);c*=mix(1.,.30,q*smoothstep(0.,.22,th));}
 float kiy=exp(-abs(el)/(.0035*mix(1.,8.,q)));c=mix(c,c*.65,kiy*.4*(1.-q));
 vec4 D=texture(dm,v)*mix(1.,.22,q);c=c*(1.-D.a)+D.rgb;
 float ust=q<.5?smoothstep(-.0005,.0005,el):1.;
 vec3 S=texture(kv,v).rgb,B=texture(yb,v).rgb;c+=S*ust+B*mix(.42,.17,q)*mix(.35,1.,ust);
 c*=1.;c=1.-exp(-c*1.55);c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),smoothstep(1.5,2.95,c.r+c.g+c.b)*.5);
 c=pow(max(c,0.),vec3(.4545));c+=(h1(gl_FragCoord.xy+fract(zm)*91.)-.5)*.018;o=vec4(c,1.);}`;
/* yıldızların ilk hızları: dış küre, iç küre, göbek */
const yildiz=(tohum=7)=>{let s=tohum;const r=()=>(s=s*16807%2147483647)/2147483647,D=new Float32Array(N*8);const G=2.399963;let i=0;
  for(const[n,hz,ti,om,sp,gc]of[[380,212,0,2.7,.10,.05],[100,126,1,2.0,.16,.03],[80,62,2,1.3,.26,.02]])for(let j=0;j<n;j++,i++){const y=1-2*(j+.5)/n,a=j*G,q=Math.sqrt(1-y*y),v=hz*(1+(r()-.5)*2*sp)*(r()<.04?1.13:1),e=.13;let x=[Math.cos(a)*q+(r()-.5)*e,y+(r()-.5)*e,Math.sin(a)*q+(r()-.5)*e];const l=Math.hypot(...x);x=x.map(w=>w/l*v);D.set([...x,0],i*4);D.set([om*(.74+.36*r()),ti,.45+.95*r()*r()+.12,gc*(.5+r())],N*4+i*4)}return D};
return class{
  constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;this.yf=!!g.getExtension('EXT_color_buffer_float');g.getExtension('OES_texture_float_linear');this.hf=this.yf||!!g.getExtension('EXT_color_buffer_half_float');
    this.oran=1;this.q=0;this.yaw=0;this.tb=-9;this.cik=0;this.don=0;this.mx=0;this.r1=[1,.022,.016];this.r2=[1,.86,.62];this.tane=42;c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=0})}
  async yukle(){const g=this.g;if(!g||this.P)return;const f=await GL.yuk('barut/ufuk.avif');const p=(a,b)=>GL.prog(g,a,b);this.P={s:p(SERIT,SERITF),t:p(TANE,TANEF),d:p(DUMAN,DUMANF),k:p(TAM,KUCUL),b:p(TAM,BUYUT),o:p(TAM,SON)};this.uf=GL.doku(g,f,{mip:1});this.va=g.createVertexArray();
    this.yl=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.yl);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,N,2,0,g.RGBA,g.FLOAT,yildiz());for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);this.hazir=1}
  yenile(t){const g=this.g;g.bindTexture(g.TEXTURE_2D,this.yl);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texSubImage2D(g.TEXTURE_2D,0,0,0,N,2,g.RGBA,g.FLOAT,yildiz(t))}
  hedef(w,h){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);if(this.hf)g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f,w,h}}
  boyut(W,H,o){this.W=W;this.H=H;const w=Math.round(W*o),h=Math.round(H*o);if(!this.hazir||this.c.width===w&&this.c.height===h&&this.T)return;this.c.width=w;this.c.height=h;const g=this.g;if(this.T)for(const t of[this.T,this.D,...this.Y]){g.deleteTexture(t.t);g.deleteFramebuffer(t.f)}
    this.T=this.hedef(w,h);this.D=this.hedef(w>>2,h>>2);this.Y=[];for(let i=1;i<=6;i++)this.Y.push(this.hedef(Math.max(2,w>>i),Math.max(2,h>>i)))}
  /* zaman: cik 0→1 yükseliş, tb patlamadan beri geçen saniye; q bakış 0 kıyıda, 1 kıvılcımların içinde */
  ciz(zm){if(!this.hazir||!this.T)return;const g=this.g,P=this.P,W=this.c.width,H=this.c.height,as=W/H,q=this.q,L=(a,b)=>a+(b-a)*q;
    const mer=[this.mx*(1-q),235,0],hz=-.50,yar=Math.max(132,132*as/.56),f=Math.exp(L(Math.log(1000/yar),Math.log(1.22*Math.max(1,as/.6)))),dz=Math.exp(L(Math.log(1000),Math.log(this.yak||118))),e=L(-.232,-.10),yw=this.yaw*Math.min(1,q*1.4);
    const goz=q<1e-4?[0,3,1000]:[mer[0]+dz*Math.sin(yw)*Math.cos(e),Math.max(3,mer[1]+dz*Math.sin(e)),dz*Math.cos(yw)*Math.cos(e)],pit=-e*q,cy=Math.cos(yw),sy=Math.sin(yw),cp=Math.cos(pit),sp=Math.sin(pit);
    /* satırlar: sağ, yukarı, geri */
    const R=[cy,0,-sy],F=[-sy*cp,sp,-cy*cp],U=[sy*sp,cp,cy*sp],bak=new Float32Array([R[0],U[0],-F[0],R[1],U[1],-F[1],R[2],U[2],-F[2]]),kay=L(hz,.10),pr=[f,f*as,kay,dz*.92];
    const tb=this.tb,sicak=Math.exp(-Math.max(tb,0)*9)*(tb>=0?1:0),yan=tb<0?0:Math.min(1,tb*8)*Math.max(0,1-Math.max(0,tb-1.3)/1.9),isk=this.r1.map((r,i)=>(r*.8+this.r2[i]*.25)*yan*.9+[1,.85,.65][i]*sicak*5+(tb<0&&this.cik>0?[.10,.05,.02][i]*this.cik:0));this.isk=isk;
    const kur=p=>{g.useProgram(p.p);const u=p.u;u.yl&&(g.activeTexture(g.TEXTURE0),g.bindTexture(g.TEXTURE_2D,this.yl),g.uniform1i(u.yl,0));const F1={tb,cik:this.cik,q,zm,rc:6.5*W/786,don:this.don,parca:34,ys:Math.max(0,tb),sk:this.tane};for(const k in F1)u[k]&&g.uniform1f(u[k],F1[k]);u.goz&&g.uniform3fv(u.goz,goz);u.mer&&g.uniform3fv(u.mer,mer);u.bak&&g.uniformMatrix3fv(u.bak,false,bak);u.pr&&g.uniform4fv(u.pr,pr);u.px&&g.uniform2f(u.px,W,H);u.r1&&g.uniform3fv(u.r1,this.r1);u.r2&&g.uniform3fv(u.r2,this.r2);u.isk&&g.uniform3fv(u.isk,isk);return u};
    const hed=t=>{g.bindFramebuffer(g.FRAMEBUFFER,t?t.f:null);g.viewport(0,0,t?t.w:W,t?t.h:H)};
    g.bindVertexArray(this.va);g.disable(g.DEPTH_TEST);g.clearColor(0,0,0,0);hed(this.T);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    if(this.cik>0){let u=kur(P.s);if(tb<2.5){g.uniform1f(u.tur,1);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,70,1)}if(tb>0&&tb<8){g.uniform1f(u.tur,0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,70,N)}
      u=kur(P.t);if(tb<1.5){g.uniform1f(u.tur,1);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,420)}if(tb>0&&tb<8){g.uniform1f(u.tur,0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,Math.round(N*this.tane))}}
    hed(this.D);g.clear(g.COLOR_BUFFER_BIT);if(tb>0&&tb<14){kur(P.d);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,34)}
    g.disable(g.BLEND);const dk=(b,t)=>{g.activeTexture(g.TEXTURE0+b);g.bindTexture(g.TEXTURE_2D,t)};
    g.useProgram(P.k.p);g.uniform1i(P.k.u.a,0);let o=this.T;for(const y of this.Y){hed(y);dk(0,o.t);g.uniform2f(P.k.u.d,.5/y.w,.5/y.h);g.drawArrays(g.TRIANGLES,0,3);o=y}
    g.useProgram(P.b.p);g.uniform1i(P.b.u.a,0);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);for(let i=5;i>0;i--){const a=this.Y[i],b=this.Y[i-1];hed(b);dk(0,a.t);g.uniform2f(P.b.u.d,.5/a.w,.5/a.h);g.uniform1f(P.b.u.g,[0,.42,.46,.5,.55,.6][i]);g.drawArrays(g.TRIANGLES,0,3)}
    g.disable(g.BLEND);hed(null);const u=kur(P.o);[['kv',this.T.t],['yb',this.Y[0].t],['yc',this.Y[2].t],['dm',this.D.t],['uf',this.uf]].forEach(([n,t],i)=>{dk(i+1,t);u[n]&&g.uniform1i(u[n],i+1)});u.en&&g.uniform2f(u.en,W,H);for(const[k,v]of[['yaw',yw],['pit',pit],['hz',hz],['par',sicak]])u[k]&&g.uniform1f(u[k],v);g.drawArrays(g.TRIANGLES,0,3)}
}})();
