/* Kız Kulesi: gün batımı sahnesi. Gerçek fotoğraflardan kesilen kule, siluet, vapur ve martılar; su, güneş ve ışık hesapla çizilir.
   Ölçü metredir: kule 200 m, karşı kıyı 2600 m uzakta, göz sudan 4 m yukarıda. */
'use strict';
const Sahne=(()=>{
const ORT=`
uniform sampler2D dal,kul,ufk,blt,vap;uniform float t,cam,e,gx,isik,vx,sal,kare;uniform vec4 bak;uniform vec2 pik;
const float F=.2102,HC=4.,ZK=200.,ZU=2600.,ZV=720.,RS=.0078;
#define sm smoothstep
float gurul(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 kar(vec3 a,vec3 b,vec3 c,vec3 d){return e>2.4?mix(b,a,sm(2.4,6.2,e)):e>.1?mix(c,b,sm(.1,2.4,e)):mix(d,c,sm(-2.8,.1,e));}
vec3 gunR(){return kar(vec3(1.,.80,.50),vec3(1.,.60,.24),vec3(1.,.36,.10),vec3(.95,.25,.10));}
vec2 gun(){return vec2(gx,e*.017453);}
/* gökyüzü: r = (yatay açı, yükseklik açısı), lod bulanıklık */
vec3 gok(vec2 r,float lod){float h=max(r.y,0.);
  vec3 u=kar(vec3(1.04,.50,.165),vec3(1.06,.335,.075),vec3(.92,.205,.05),vec3(.50,.125,.07)),
   m=kar(vec3(.90,.44,.26),vec3(.83,.305,.165),vec3(.54,.205,.165),vec3(.215,.10,.165)),
   k=kar(vec3(.44,.33,.36),vec3(.32,.222,.31),vec3(.155,.14,.245),vec3(.05,.062,.15));
  vec3 c=mix(u,m,1.-exp(-h*17.));c=mix(c,k,sm(.05,.30,h));
  vec3 b=textureLod(blt,vec2(r.x/F/1.42+.47+t*.00035,.985-h*3.55),lod).rgb;b=mix(vec3(dot(b,vec3(.4,.4,.2))),b,mix(.50,.86,sm(4.,-1.,e)));float g=mix(.62,.92,sm(6.,-1.,e))*sm(.0,.035,h);
  c*=exp2((b-.5)*4.4*g);
  vec2 q=r-gun();float a=length(q*vec2(1.,1.12));vec3 G=gunR();float s=sm(-2.6,1.,e);
  c+=G*(1.7*exp(-a*52.)+.80*exp(-a*21.)+.34*exp(-a*8.))*s*(.55+.45*sm(0.,5.,e));return c;}
/* kule dokusu */
vec4 kule(vec2 p,float lod){vec2 q=vec2(p.x/44.2+.4895,.9765-p.y/40.2);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec4(0);vec4 c=lod<0.?texture(kul,q):textureLod(kul,q,lod);return c;}
vec4 ufuk(vec2 p,float lod){vec2 q=vec2(p.x/652.+.47,1.-p.y/118.);if(q.y<0.)return vec4(0);vec4 c=lod<0.?texture(ufk,q):textureLod(ufk,q,lod);return c;}
vec4 vapur(vec2 p,float lod){vec2 q=vec2(p.x/41.+.5,.985-p.y/31.);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec4(0);return lod<0.?texture(vap,q):textureLod(vap,q,lod);}
vec3 ort(){return kar(vec3(.62,.58,.62),vec3(.44,.40,.47),vec3(.27,.255,.345),vec3(.13,.145,.235));}
/* çözülemeyen küçük dalgalar: suyun üstünde kısa, yatay, titreyen çizgiler */
float cz1(vec2 p,float k){vec2 i=floor(p),f=fract(p);f.x=f.x*f.x*(3.-2.*f.x);f.y=f.y*f.y*(3.-2.*f.y);float a=gurul(i+k),b=gurul(i+k+vec2(1,0)),c=gurul(i+k+vec2(0,1)),d=gurul(i+k+1.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float cizik(vec2 p){float z=t*1.7+gurul(floor(p*.13))*0.,k=floor(z),f=z-k;f=f*f*(3.-2.*f);return (mix(cz1(p,k*3.7),cz1(p,k*3.7+3.7),f)-.5)*2.2;}
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.012523;}
vec3 kuleR(vec4 c,vec2 p){vec3 a=lin(c.rgb/max(c.a,.004)),r=a*ort()*1.05;
  /* alacakaranlıkta kulenin ışıkları: aşağıdan yukarı sıcak aydınlatma, fener odasının camları */
  float g=sm(-5.5,-5.1,p.x)*sm(5.5,5.1,p.x),y=p.y;vec3 w=vec3(1.,.66,.34);
  float go=sm(5.8,7.,y)*mix(1.6,.55,sm(6.5,14.5,y))*sm(15.5,14.9,y)+.80*sm(15.2,16.2,y)*sm(19.8,19.2,y)+.26*sm(19.4,19.9,y)*sm(26.,21.,y)+.2*sm(26.,27.,y);
  r+=isik*a*w*g*go*4.6;r+=isik*a*mix(w,vec3(1.,.8,.55),.5)*sm(6.6,5.8,y)*sm(-3.8,-3.2,p.x)*(1.1+1.2*sm(1.5,4.5,y));
  float cam=sm(16.2,16.6,y)*sm(18.6,18.2,y)*g;r+=isik*cam*sm(.09,.02,a.g)*vec3(1.,.55,.2)*.30;
  r+=isik*sm(.25,.6,a.r-a.b*1.6)*w*.16*sm(9.,7.,y);r+=isik*a*vec3(1.,.55,.5)*2.6*sm(28.,30.,y);return r;}
/* su eğimi: her bant kendi hızıyla yürüyen gerçek dalga demetidir. x,y eğim; z çözülemeyen kısmın karesi */
vec3 su(vec2 P,vec2 dz){vec2 s=vec2(0);float r=0.;
  float T[6]=float[6](1.9,4.3,9.7,22.,51.,117.),A[6]=float[6](.056,.062,.064,.058,.046,.030),B[6]=float[6](.35,-.42,.18,-.21,.33,-.1);
  for(int i=0;i<6;i++){float L=T[i]/7.2,w=sqrt(9.81*6.2832/L)*t,c=cos(B[i]),n=sin(B[i]);vec2 q=vec2(c*P.x+n*P.y,-n*P.x+c*P.y)/T[i]+float(i)*.37;
    float f=dz.y/L,kal=1./(1.+f*f*7.);vec4 d=(texture(dal,q)*2.-1.)*4.;vec2 v=d.xy*cos(w)+d.zw*sin(w);v=vec2(c*v.x-n*v.y,n*v.x+c*v.y);
    s+=v*A[i]*mix(1.,.6,1.-kal);r+=A[i]*A[i]*(1.-kal);}
  return vec3(s*vec2(1.5,1.),r);}
`;
const TEPE=`uniform float vx0;flat out float gor;out vec2 v;
void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);float n=0.,s=0.;
 for(int i=0;i<19;i++){float a=float(i)*2.39996,r=RS*sqrt((float(i)+.5)/19.);vec2 q=gun()+r*vec2(cos(a),sin(a));
  float k=kule(vec2(cam+q.x*ZK,HC+q.y*ZK),1.).a,u=ufuk(vec2(cam*.35+q.x*ZU,HC+q.y*ZU),1.).a,w=vapur(vec2(cam+q.x*ZV-vx,HC+q.y*ZV),1.).a;
  s+=(1.-k)*(1.-u)*(1.-w)*step(0.,q.y+.0015);n+=1.;}gor=s/n;}`;
const ANA=`const int DEN=0;
in vec2 v;flat in float gor;out vec4 o;
void main(){vec2 r=(bak.xy+v*bak.zw)*F;vec2 S=gun();vec3 G=gunR();float son=sm(-2.4,.4,e);
 float da=length(r-S);vec3 c;float gunk=mix(9.,46.,sm(.0,4.5,e));
 float bul=dot(textureLod(blt,vec2(S.x/F/1.42+.47+t*.00035,.985-max(S.y,0.)*3.55),3.).rgb,vec3(.33));float acik=mix(.35,1.,sm(.36,.50,bul));
 vec2 k0=vec2(cam+r.x*ZK,HC+r.y*ZK);
 if(r.y>0.){c=gok(r,-1.<0.?0.:0.);float d=sm(RS*1.02,RS*.955,da);float kn=1.-.45*pow(clamp(da/RS,0.,1.),3.);c=mix(c,G*gunk*acik*kn*.55+c*.5,d);}
 else{
  float D=min(HC/max(-r.y,1e-5),4200.);vec2 P=vec2(cam+r.x*D,D),dz=vec2(pik.x*F*D,pik.y*F*D*D/HC);
  vec3 w=su(P,dz);float th=-r.y,sg=sqrt(w.z);vec2 s=w.xy;{float gn=.28+D*.0045,ys=r.y/pik.y/F*.36*min(1.,pik.x*760.);float n=cizik(vec2(P.x/gn,ys))+.6*cizik(vec2(P.x/gn*.37+9.,ys*.6));s.y+=sg*(.50+.80*n);s.x+=sg*.6*n;w.z*=.5;sg*=.75;}
  float yuz=th+s.y,ye=.5*(yuz+sqrt(yuz*yuz+.0022)),eh=2.*ye-th*.92,er=.5*(eh+sqrt(eh*eh+.0012)),ar=r.x+2.*s.x*(ye+.012);
  float dik=clamp(sin(ye),0.,1.),fr=.02+.98*pow(1.-dik,5.);fr=max(fr*mix(1.,.80,sg*4.),.20);
  vec2 R=vec2(ar,er);float lo=clamp(3.+log2(1.+sg*60.),0.,7.);vec3 y=gok(R,lo);
  /* yansımada karşı kıyı, vapur, kule */
  float ua=sm(.052,.012,er)*(.75+.25*sm(-.1,.1,sin(ar*60.)));y=mix(y,ort()*.10+gok(vec2(ar,.004),6.)*.20,ua*.8);
  float zv=ZV-D;if(zv>0.){vec4 q=vapur(vec2(P.x+ar*zv-vx,er*zv-1.),clamp(2.+log2(1.+sg*zv*2.),0.,6.));y=mix(y,lin(q.rgb/max(q.a,.01))*ort()*.5,q.a*.8);}
  float zk=ZK-D;vec4 kt=vec4(0);if(zk>0.){vec2 kp=vec2(P.x+ar*zk,er*zk);kt=kule(kp,clamp(1.8+log2(1.+sg*zk*14.),0.,6.));vec3 ko=kuleR(kt,kp)+ort()*.075+gok(vec2(ar,.02),6.)*.10;y=mix(y,ko,kt.a*mix(.90,.62,sm(4.,-1.,kp.y)));}
  /* güneş pırıltısı: güneşi gösteren eğimin olasılığı */
  float L=S.y+th;
  float gz=s.y-(S.y-th)*.5,gxx=s.x-(S.x-r.x)/max(L,.02);
  float vv=w.z*.55+RS*RS*.11,vh=w.z*1.15+pow(RS*.5/max(L,.02),2.)+.0016;
  float pr=exp(-gz*gz/(2.*vv)-gxx*gxx/(2.*vh))/(6.2832*sqrt(vv*vh));
  {vec2 z=v*bak.zw/(pik*vec2(2.6,1.7)*max(1.,.0025/pik.x*.5));vec2 id=floor(z);float h=gurul(id),f=fract(h*7.3+t*(1.6+2.*h));float y=pow(gurul(id+floor(h*7.3+t*(1.6+2.*h))*3.1),7.)*4.*f*(1.-f)*8.;vec2 q=fract(z)-.5;y*=sm(.62,.1,length(q))*1.7;pr*=mix(1.,.34+y*2.6,sm(.0,.05,th)*.8+.2);}
  float gk=1.;if(zk>0.)gk=1.-kule(vec2(P.x+S.x*zk,S.y*zk),3.).a;gk*=1.-ufuk(vec2(cam*.35+S.x*ZU,S.y*ZU),4.).a*.9;
  vec3 pi=G*gunk*.0052*pr*gk*acik*son*sm(-.4,.9,e);
  vec3 dip=vec3(.026,.060,.066)*(ort().g*2.4);
  c=y*fr*mix(.55,1.,sm(-.12,.06,yuz))+dip*(1.-fr)+pi*fr;
  /* uzakta suyun üstüne ışıklı pus */
  c=mix(c,gok(vec2(r.x,.006),5.)*.62,.55*sm(600.,3600.,D));}
 /* karşı kıyı */
 vec2 pu=vec2(cam*.35+r.x*ZU,HC+r.y*ZU);vec4 u=ufuk(pu,-1.);if(pu.y<0.)u=vec4(0);
 {float ay=dot(u.rgb/max(u.a,.01),vec3(.33))*2.6;vec3 ps=gok(vec2(r.x,.012),6.);float y=clamp(pu.y/118.,0.,1.);vec3 k=mix(ps*mix(.10,.27,sm(-2.,2.,e)),ort()*.07,.30+.30*y)*mix(.72,1.25,sm(.25,1.15,ay));
  k+=G*.20*exp(-da*22.)*son*gor;{vec2 q=pu*vec2(.30,.42),id=floor(q);float h=gurul(id),h2=gurul(id+9.);vec2 m=fract(q)-vec2(.3+.4*h2,.3+.4*fract(h2*7.));k+=isik*step(.80,h)*exp(-dot(m,m)*46.)*sm(58.,26.,pu.y)*sm(3.,7.,pu.y)*mix(vec3(1.,.55,.2),vec3(1.,.8,.55),h2)*(.4+1.6*fract(h*31.));}c=mix(c,k,u.a);}
 /* vapur */
 vec2 pv=vec2(cam+r.x*ZV-vx,HC+r.y*ZV-sal);vec4 w=vapur(pv,-1.);if(w.a>.002){vec3 a=lin(w.rgb/w.a);vec3 k=a*ort()*.115;k=mix(k,gok(vec2(r.x,.01),6.),.07);k+=G*.25*exp(-da*26.)*son*gor;
  vec4 wl=vapur(pv,2.6);float ca=sm(.30,.12,wl.g/max(wl.a,.1))*sm(3.,5.,pv.y)*sm(16.5,14.5,pv.y)*sm(-19.,-17.,pv.x)*sm(16.,14.,pv.x);k+=ca*mix(.0,.55,sm(2.6,-1.,e))*(.5+.8*gurul(floor(pv*vec2(.8,.45))))*vec3(1.,.62,.26);c=mix(c,k,w.a);}
 /* vapurun köpüğü */
 {float f=sm(1.1,.0,abs(pv.y+.2+.25*sin(pv.x*.7+t*2.)))*sm(-46.,-18.,pv.x)*sm(20.,16.,pv.x);f*=.35+.65*gurul(floor(vec2(pv.x*1.6-t*1.,pv.y*3.)));c+=f*(ort()*.55+G*.2*son)*.55;}
 /* kule */
 vec4 k=kule(k0,-1.);float ab=kule(k0,4.3).a;if(k0.y<-.9)k=vec4(0);
 {vec3 a=kuleR(k,k0);float g=gor*acik*son;a+=G*g*(.34*exp(-da*21.)+.10*exp(-da*7.));
  a+=G*son*(1.-ab)*(1.-ab)*(.55*exp(-da*13.)*(.25+.75*gor)+.05);
  /* suya değen etek: ıslak koyu çizgi */a*=mix(.35,1.,sm(-.3,1.1,k0.y));c=mix(c,a,k.a);}
 /* mercekte ışık: hale ve kısmi örtülmede yıldız */
 {float g=gor*acik*sm(-.6,1.2,e);vec2 q=r-S;float an=atan(q.y,q.x);float yz=pow(abs(cos(an*7.+.35)),46.)+.55*pow(abs(cos(an*7.+.35)),12.)*.3;
  float ky=sm(.02,.22,gor)*sm(1.02,.55,gor);yz*=.55+.45*sin(an*3.+1.3)*cos(an*5.);c+=G*acik*son*ky*yz*(1.3*exp(-da*62.)+.16*exp(-da*24.));c+=G*g*(.75*exp(-da*46.)+.30*exp(-da*18.)+.075*exp(-da*7.));}
 o=vec4(max(c,0.),1.);if(DEN>0&&(any(isnan(c))||any(isinf(c))))o=vec4(9.,0.,9.,1.);}`;
/* martılar */
const KT=`uniform vec4 m;uniform vec4 mu;uniform float cr;out vec2 q;out vec2 rr;void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1);vec2 d=(q-.5)*vec2(1.,m.w)*m.z;float c=cos(cr),s=sin(cr);d=vec2(c*d.x-s*d.y,s*d.x+c*d.y);rr=(m.xy+d);vec2 p=(rr-bak.xy)/bak.zw;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const KF=`in vec2 q;in vec2 rr;uniform vec4 mu;uniform float kn,sn;uniform sampler2D mar;out vec4 o;void main(){vec2 p=q;float x=(p.x-.5)*2.;float ax=abs(x);p.y-=kn*pow(ax,1.5)-kn*.16*(1.-ax);vec2 u=vec2(sn>0.?p.x:1.-p.x,mix(mu.y,mu.x,(p.y-.5)*mu.w+.5));if((p.y-.5)*mu.w+.5<0.||(p.y-.5)*mu.w+.5>1.)discard;vec4 c=texture(mar,u);
 vec2 r=rr*F;float da=length(r-gun());vec3 a=lin(c.rgb/max(c.a,.01))*ort()*.36+gunR()*sm(-2.4,.4,e)*(.22*exp(-da*22.)+.03);o=vec4(a*c.a,c.a);}`;
const BUL=`in vec2 v;uniform sampler2D a;uniform vec2 y;uniform float es;out vec4 o;void main(){vec3 s=vec3(0);float n=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/13.);vec3 c=min(texture(a,v+y*float(i)).rgb,vec3(14.));if(es>0.)c*=sm(es,es*3.2,max(c.r,c.g));s+=c*w;n+=w;}o=vec4(s/n,1.);}`;
const SON=`in vec2 v;uniform sampler2D a,b,b2;uniform float poz,ters;out vec4 o;
vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=v;vec3 c=texture(a,u).rgb+texture(b,u).rgb*.26+texture(b2,u).rgb*.30;vec2 q=(u-.5)*vec2(.82,.9);c*=poz*(1.-.55*dot(q,q)*1.35);
 c=film(c);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.16);c+=(gurul(gl_FragCoord.xy+fract(t)*61.)-.5)*.026*(1.-.5*l);o=vec4(c,1.);}`;
class Sahne{
 constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:false});if(!this.g)return;const g=this.g;
  if(!g.getExtension('EXT_color_buffer_float')&&!g.getExtension('EXT_color_buffer_half_float')){this.g=null;return}
  g.getExtension('OES_texture_float_linear');
  const T='uniform float t_;\n';this.A=GL.prog(g,ORT+TEPE,ORT+ANA);this.K=GL.prog(g,ORT+KT,ORT+KF);this.B=GL.prog(g,GL.tam,'#define sm smoothstep\n'+BUL);this.S=GL.prog(g,GL.tam,'uniform float t;float gurul(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n'+SON);
  this.va=g.createVertexArray();this.kat={};this.p={cam:0,e:6.4,gx:0,isik:0,vx:-150,sal:0};this.marti=[];c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.yok=1})}
 /* dalga demeti: bir sekizliklik bantta rastgele fazlı dalgalar, gerçek ve sanal parça */
 dalga(){const N=128,M=[],a=new Float32Array(N*N*4);let q=20261;const r=()=>(q=(q*16807)%2147483647)/2147483647;
  for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){const k=Math.hypot(i,j);if(k<5||k>10)continue;const y=Math.atan2(i,j),b=Math.pow(Math.abs(Math.cos(y)),1.1)*(Math.cos(y)<0?1:.6)+.22,g=Math.sqrt(-2*Math.log(r()+1e-6))*b*Math.pow(k/7,-1);M.push([i,j,g*i/k,g*j/k,r()*6.2832])}
  for(const[i,j,sx,sz,f]of M){const dc=Math.cos(6.283185*i/N),ds=Math.sin(6.283185*i/N);for(let y=0;y<N;y++){let u=6.283185*j*y/N+f,C=Math.cos(u),S=Math.sin(u);for(let x=0;x<N;x++){const n=(y*N+x)*4;a[n]+=sx*C;a[n+1]+=sz*C;a[n+2]+=sx*S;a[n+3]+=sz*S;const z=C*dc-S*ds;S=S*dc+C*ds;C=z}}}
  let v=0;for(const x of a)v+=x*x;v=Math.sqrt(v/(N*N*2));const b=new Uint8Array(a.length);for(let i=0;i<a.length;i++)b[i]=Math.max(0,Math.min(255,(a[i]/v/4*.5+.5)*255));
  const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,N,N,0,g.RGBA,g.UNSIGNED_BYTE,b);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
 async yukle(){const al=async n=>{const i=new Image;i.src='kizkulesi/'+n+'.webp';await i.decode();return i},[k,u,b,v,m]=await Promise.all(['kule','ufuk','bulut','vapur','marti'].map(al)),g=this.g;
  this.t={dal:this.dalga(),kul:GL.doku(g,k,{alfa:1,mip:1}),ufk:GL.doku(g,u,{alfa:1,mip:1}),blt:GL.doku(g,b,{mip:1}),vap:GL.doku(g,v,{alfa:1,mip:1}),mar:GL.doku(g,m,{alfa:1,mip:1})};
  g.bindTexture(g.TEXTURE_2D,this.t.blt);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);this.hazir=1}
 hedef(ad,w,h){const g=this.g;let k=this.kat[ad];if(k&&k.w===w&&k.h===h)return k;if(k){g.deleteTexture(k.t);g.deleteFramebuffer(k.f)}k=this.kat[ad]={w,h,t:g.createTexture(),f:g.createFramebuffer()};g.bindTexture(g.TEXTURE_2D,k.t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);g.bindFramebuffer(g.FRAMEBUFFER,k.f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,k.t,0);return k}
 ortak(P){const g=this.g,u=P.u,p=this.p;g.useProgram(P.p);let i=0;for(const n of['dal','kul','ufk','blt','vap']){if(u[n]!==undefined&&u[n]!==null){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.t[n]);g.uniform1i(u[n],i)}i++}
  const f=(n,v)=>u[n]&&g.uniform1f(u[n],v);f('t',this.z);f('cam',p.cam);f('e',p.e);f('gx',p.gx);f('isik',p.isik);f('vx',p.vx);f('sal',p.sal);u.bak&&g.uniform4fv(u.bak,this.bk);u.pik&&g.uniform2f(u.pik,this.bk[2]/this.w,this.bk[3]/this.h)}
 /* bk: sol, alt (ufka göre, yukarı artı), en, boy; birim ekran eni */
 ciz(z,w,h,bk,son=null,ad='e'){const g=this.g;if(!this.hazir||g.isContextLost())return;this.z=z;this.w=w;this.h=h;this.bk=bk;g.bindVertexArray(this.va);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);
  const a=this.hedef(ad+'a',w,h);g.bindFramebuffer(g.FRAMEBUFFER,a.f);g.viewport(0,0,w,h);this.ortak(this.A);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);this.ortak(this.K);const u=this.K.u;g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D,this.t.mar);g.uniform1i(u.mar,5);
  for(const m of this.marti){const s=[[4,295,.577],[303,527,.444],[535,787,.5]][m.tur];g.uniform4f(u.m,m.x,m.y,m.b,s[2]*2.2);g.uniform4f(u.mu,s[0]/790,s[1]/790,0,2.2);g.uniform1f(u.cr,m.a);g.uniform1f(u.kn,m.k/2.2);g.uniform1f(u.sn,m.sn);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
  g.disable(g.BLEND);const q=(kay,ad2,W,H,dx,dy,es)=>{const k=this.hedef(ad+ad2,W,H);g.bindFramebuffer(g.FRAMEBUFFER,k.f);g.viewport(0,0,W,H);g.useProgram(this.B.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,kay.t);g.uniform1i(this.B.u.a,0);g.uniform2f(this.B.u.y,dx,dy);g.uniform1f(this.B.u.es,es);g.drawArrays(g.TRIANGLES,0,3);return k};
  const w4=Math.max(2,w>>2),h4=Math.max(2,h>>2),w16=Math.max(2,w>>4),h16=Math.max(2,h>>4);
  const b1=q(q(a,'b',w4,h4,1/w4*.75,0,.95),'c',w4,h4,0,1/h4*.75,0),b2=q(q(b1,'d',w16,h16,1/w16,0,0),'f',w16,h16,0,1/h16,0);
  g.bindFramebuffer(g.FRAMEBUFFER,son);g.viewport(0,0,w,h);const S=this.S;g.useProgram(S.p);[[a,'a'],[b1,'b'],[b2,'b2']].forEach(([k,n],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,k.t);g.uniform1i(S.u[n],i)});g.uniform1f(S.u.t,z);g.uniform1f(S.u.poz,this.p.poz||1);g.drawArrays(g.TRIANGLES,0,3)}
 /* o anın fotoğrafı: aynı sahne, büyük boyda bir kez daha çizilir */
 cek(z,w,h,bk){const g=this.g,t=g.createTexture(),f=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);
  this.ciz(z,w,h,bk,f,'f');const p=new Uint8Array(w*h*4);g.bindFramebuffer(g.FRAMEBUFFER,f);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,p);g.deleteTexture(t);g.deleteFramebuffer(f);g.bindFramebuffer(g.FRAMEBUFFER,null);for(const n in this.kat)if(n[0]==='f'){g.deleteTexture(this.kat[n].t);g.deleteFramebuffer(this.kat[n].f);delete this.kat[n]}
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);for(let y=0;y<h;y++)d.data.set(p.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);x.putImageData(d,0,0);return c}
}
return Sahne})();
