/* dalga.js: gerçek yükseltili dünya, patlama bulutu ve küreyi saran cam gibi basınç halkası */
'use strict';
const KR=[-6.10,105.42],YR=6371,HIZ=310*3.6,PI=Math.PI,RD=PI/180;
const yon=(la,lo)=>{const a=la*RD,b=lo*RD;return[Math.cos(a)*Math.cos(b),Math.sin(a),-Math.cos(a)*Math.sin(b)]};
const vk={t:(a,b)=>a.map((x,i)=>x+b[i]),k:(a,s)=>a.map(x=>x*s),d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],c:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)}};
const teg=t=>{const e=vk.n([t[2],0,-t[0]]),n=vk.c(t,e);return[e,n]};
/* büyük daire uzaklığı, km */
const uzk=(a,b,c=KR[0],d=KR[1])=>Math.acos(kis(vk.d(yon(a,b),yon(c,d)),-1,1))*YR;
const ORT=`const float PI=3.14159265;
uniform sampler2D kab,sun;
vec2 uvd(vec3 d){return vec2(atan(-d.z,d.x)/(2.*PI)+.5,.5-asin(clamp(d.y,-1.,1.))/PI);}
float kr(float k){float a=max(k-.4,0.)/.6;return a*a*8.;}
float dn(float k){float a=max(.4-k,0.)/.4;return a*a*9.5;}
vec3 sv(vec2 u){vec2 q=vec2((u.x*360.-180.-97.)/16.,(.5-(90.-u.y*180.))/12.);vec2 k=smoothstep(vec2(0.),vec2(.10),q)*smoothstep(vec2(0.),vec2(.10),1.-q);return vec3(q,k.x*k.y);}
`;
/* halkanın boy kesiti: önde bir büyük tepe, arkasında sönen iki tepe */
const HLK=`uniform float D,w,bo;
float fs(float s){float a=(s-1.5*w)/(.80*w),b=(s-4.5*w)/(.85*w),c=(s-7.4*w)/(.9*w);return exp(-a*a)+.40*exp(-b*b)+.16*exp(-c*c);}
float hh(float t){float k=floor(D/6.2831853),z=k*6.2831853;float s=fs(D-z-t)+fs(D-z-6.2831853+t);if(k>.5)s+=fs(D-z+t);return bo*s*min(2.3,1./sqrt(max(sin(clamp(t,0.,3.14159)),.03)));}
`;
const YV=ORT+`uniform mat4 m;uniform vec3 S,A,B;uniform float cap,ex,duz;uniform int na,nr;out vec3 q;
void main(){int i=gl_VertexID%na,j=gl_VertexID/na;float a=float(i)/float(na-1)*2.*PI,r=cap*pow(float(j)/float(nr-1),1.25);vec3 d=S*cos(r)+(A*cos(a)+B*sin(a))*sin(r);vec2 u=uvd(d);
 float h=kr(textureLod(kab,u,1.).r);vec3 s=sv(u);if(s.z>0.)h=mix(h,kr(textureLod(sun,s.xy,1.).r),s.z);
 q=d;gl_Position=m*vec4(d*(1.+(duz>.5?-.0006:h/6371.*ex)),1.);}`;
const YF=ORT+`in vec3 q;out vec4 o;uniform sampler2D yer,bul;uniform vec3 cp,L,KD;uniform float exs,bk,t,pl,yk;
float zz(vec2 u,vec3 s){float k=texture(kab,u).r;float z=kr(k)-dn(k);if(s.z>0.){float k2=texture(sun,s.xy).r;z=mix(z,kr(k2)-dn(k2),s.z);}return z;}
void main(){vec3 d=normalize(q),V=normalize(cp-d);vec2 u=uvd(d);float u2=fract(u.x+.5)-.5;vec2 U=vec2(fwidth(u.x)<fwidth(u2)+1e-5?u.x:u2,u.y);vec3 s=sv(u);
 float cf=max(cos((.5-u.y)*PI),.05);vec3 E=normalize(vec3(d.z,0.,-d.x)),N0=cross(d,E);
 float ad=max(length(fwidth(U)*vec2(.8,.8)),mix(1./4096.,1./34000.,s.z));vec2 du=vec2(ad/cf,0.),dv=vec2(0.,ad*2.);
 vec3 s1=sv(u+du),s2=sv(u-du),s3=sv(u+dv),s4=sv(u-dv);
 float ze=zz(U+du,s1)-zz(U-du,s2),zn=zz(U-dv,s4)-zz(U+dv,s3),z0=zz(U,s);
 vec2 g=vec2(ze/(2.*du.x*2.*PI*cf*6371.),zn/(2.*dv.y*PI*6371.))*exs*mix(1.,.80,s.z);g/=sqrt(1.+dot(g,g)*.16);
 float ka=smoothstep(-.004,.006,z0);vec3 al=texture(yer,U).rgb;if(s.z>0.){float k2=texture(sun,s.xy).r,q2=dn(k2)/6.5,e2=kr(k2);vec3 dz=mix(vec3(.97,.72,.66),vec3(.86,.50,.58),smoothstep(0.,.05,q2));dz=mix(dz,vec3(.62,.32,.50),smoothstep(.04,.28,q2));dz=mix(dz,vec3(.40,.18,.39),smoothstep(.26,.85,q2));vec3 ya=mix(vec3(.36,.38,.22),vec3(.25,.31,.17),smoothstep(.05,.5,e2));ya=mix(ya,vec3(.46,.37,.29),smoothstep(1.0,2.6,e2));al=mix(al,mix(dz,ya,smoothstep(.392,.408,k2)),s.z);}
 vec3 N=normalize(d-(E*g.x+N0*g.y)*mix(.22,1.,ka));
 float ng=dot(d,L),nl=dot(N,L);
 /* dağların gölgesi */
 float go=1.;if(ka>.02&&ng>-.05){vec3 ts=normalize(L-d*ng);float tn=max(ng,.03)/sqrt(max(1.-ng*ng,.02));float b=mix(1.,.30,s.z);for(int i=1;i<=6;i++){float l=float(i*i)*.00085*b+.0004;vec2 v=uvd(normalize(d+ts*l));float h=max(zz(v,sv(v)),0.)-max(z0,0.);go=min(go,1.-smoothstep(0.,.0022*b,h*exs*.75/6371.-l*tn));}}
 float gu=smoothstep(-.16,.30,ng);
 vec3 gr=mix(vec3(1.30,.56,.46),vec3(1.20,1.02,.90),smoothstep(-.02,.62,ng)),lo=vec3(.56,.40,.60);
 vec3 kc=al*(lo*(.46+.34*dot(N,d))*mix(.62,1.,gu)+gr*max(nl,0.)*1.34*mix(.14,1.,go)*gu);kc=1.-exp(-kc*vec3(1.34,1.20,1.24)-vec3(.020,.004,.016));
 /* deniz: gün batımını yansıtan gül rengi su, altında gerçek dip kabartması */
 float fr=1.-max(dot(d,V),0.);vec3 dal=normalize(d+(E*sin(u.x*5200.+t)+N0*sin(u.y*4100.-t*.7))*.0015);vec3 rr=reflect(-L,dal);float gl=max(dot(rr,V),0.);
 vec3 dc=al*(lo*.95+gr*max(nl,0.)*.86*gu)*mix(.62,1.,gu);dc+=vec3(1.,.70,.56)*(pow(gl,9.)*.26+pow(gl,60.)*.30)*gu;dc=mix(dc,vec3(.98,.70,.72)*mix(.45,1.,gu),pow(fr,3.2)*.62);
 vec3 c=mix(dc,kc,ka);
 /* ince gerçek bulut örtüsü ve gölgesi */
 if(bk>0.){vec2 dr=vec2(t*.00016,0.);float a=texture(bul,U+dr).r;vec3 ts=normalize(L-d*ng+1e-4);float a2=texture(bul,uvd(normalize(d+ts*.012))+dr,1.).r;
  c*=1.-.34*smoothstep(.30,.95,a2)*bk*gu;float ca=smoothstep(.26,.92,a)*bk;vec3 bc=mix(vec3(.60,.42,.62),mix(vec3(1.,.72,.62),vec3(1.,.95,.92),smoothstep(.05,.6,ng)),gu*(.72+.28*smoothstep(-.06,.10,a-a2)));c=mix(c,bc,ca*.86);}
 /* patlama bulutunun yerdeki gölgesi */
 if(pl>0.){float r=acos(clamp(dot(normalize(d+L*.03),KD),-1.,1.));c*=1.-.42*smoothstep(pl*1.15,pl*.45,r)*yk;}
 vec3 hz=mix(vec3(.60,.34,.58),vec3(1.,.77,.70),gu);c=mix(c,hz,clamp(pow(fr,3.4)*.86+pow(fr,14.)*.35,0.,.93));
 o=vec4(c,1.);}`;
const GF=`in vec2 v;out vec4 o;uniform vec3 cp,cx,cy,cf,L;uniform vec2 fv,ka;uniform float isk;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
void main(){vec2 s=(v*2.-1.-ka)*fv;vec3 r=normalize(cf+cx*s.x+cy*s.y);
 vec3 g=mix(vec3(.965,.735,.660),vec3(.925,.600,.690),smoothstep(0.,.42,v.y));g=mix(g,vec3(.800,.640,.835),smoothstep(.40,1.,v.y));
 float b=dot(cp,r);float a=(b<0.?length(cp-r*b):length(cp))-1.;vec3 yk=normalize(cp-r*b);float sn=smoothstep(-.75,.75,dot(yk,L));
 a=max(a,0.);g=mix(g,vec3(.80,.90,.56),exp(-pow((a-.085)/.045,2.))*.13*sn);g=mix(g,vec3(1.,.80,.72),exp(-a/.050)*mix(.30,.80,sn));g=mix(g,vec3(1.,.96,.88),exp(-a/.013)*mix(.25,.95,sn));
 g+=vec3(1.,.93,.84)*isk*exp(-a*11.)*.7;g+=(h1(gl_FragCoord.xy)-.5)/200.;o=vec4(g,1.);}`;
/* patlama bulutu: üç boyutlu gürültüyle ışın yürütme */
const PF=`in vec2 v;out vec4 o;uniform highp sampler3D gr;uniform vec3 cp,cx,cy,cf,L,K,KE,KN;uniform vec2 fv,ka;uniform float ru,hz,yo,t,ko,ku;
float df(vec3 p){float z=length(p)-1.;vec3 e=p-K;vec2 xy=vec2(dot(e,KE),dot(e,KN));float r=length(xy);float n0=texture(gr,vec3(xy*9.,z*9.-t*.035)).r-.5;float n1=texture(gr,vec3(xy*26.,z*22.-t*.06)+.3).r-.5;r*=1.+n0*.85+n1*.55;
 float rc=mix(.0042,.0105,pow(clamp(z/hz,0.,1.),2.2))*ko;float a=(1.-r/rc)*step(z,hz)*smoothstep(-.002,.002,z);
 float th=mix(.0135,.0062,clamp(r/ru,0.,1.))*(1.+.8*exp(-r*r/(ru*ru*.03)))*ku;float b=1.-sqrt(r*r/(ru*ru)+(z-hz)*(z-hz)/(th*th));float d=max(a,b);
 if(d<-.6)return 0.;vec3 q=vec3(xy,z)*24.-vec3(xy/(r+.006)*t*.10,t*.12);float n=texture(gr,q*.62).r*.52+texture(gr,q*1.45+.37).r*.30+texture(gr,q*3.3+.61).r*.18;return smoothstep(.0,.22,d+(abs(n-.5)*4.2-.54)*.50);}
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
void main(){vec2 s=(v*2.-1.-ka)*fv;vec3 r=normalize(cf+cx*s.x+cy*s.y);float Rb=max(ru,hz)*1.35+.012;vec3 oc=cp-K*(1.+hz*.5);float b=dot(oc,r),c=dot(oc,oc)-Rb*Rb,k=b*b-c;if(k<0.)discard;k=sqrt(k);float t0=max(-b-k,0.),t1=-b+k;
 float e=dot(cp,r),f=dot(cp,cp)-1.,g=e*e-f;if(g>0.){float ts=-e-sqrt(g);if(ts>0.)t1=min(t1,ts);}if(t1<=t0)discard;
 const int NN=34;float dt=(t1-t0)/float(NN),x=t0+dt*h1(gl_FragCoord.xy),T=1.;vec3 C=vec3(0.);for(int i=0;i<NN;i++){vec3 p=cp+r*x;float d=df(p);if(d>.01){float gl=df(p+L*.0040)*.5+df(p+L*.010)*.6+df(p+L*.020)*.6;float is=exp(-gl*.80);float z=(length(p)-1.)/hz;vec3 cl=mix(vec3(.42,.28,.38),vec3(1.20,.99,.90),is);cl+=vec3(1.1,.42,.16)*yo*exp(-z*3.5)*(1.-is*.5);float a=1.-exp(-d*dt*520.);C+=T*a*cl;T*=1.-a;if(T<.02)break;}x+=dt;}
 float A=(1.-T);o=vec4(C,A);}`;
const CV=HLK+`uniform mat4 m;uniform vec3 K,KE,KN;uniform float lo,hi;uniform int na,np;out vec3 q,n,d;out vec2 hx;
void main(){int i=gl_VertexID%na,j=gl_VertexID/na;float a=float(i)/float(na-1)*6.2831853,t=mix(lo,hi,float(j)/float(np-1)),e=w*.05;vec3 y=KE*cos(a)+KN*sin(a);d=K*cos(t)+y*sin(t);vec3 g=y*cos(t)-K*sin(t);float h=hh(t),h2=hh(t+e),h0=hh(t-e);float eg=(h2-h0)/(2.*e);
 q=d*(1.0035+h);n=normalize(d*(1.+h)-g*eg);hx=vec2(h/bo,-(h2+h0-2.*h)/(e*e)*w*w/bo);gl_Position=m*vec4(q,1.);}`;
/* cam: arkasındaki dünyayı kırar, gökyüzünü yansıtır, kenarı hafif yeşildir */
const CF=`in vec3 q,n,d;in vec2 hx;out vec4 o;uniform sampler2D a;uniform vec3 cp,cx,cy,cf,L;uniform vec2 fv,en;uniform float ks,gz;
vec3 gok(vec3 r){float y=dot(r,cy)*.5+.5,x=dot(r,cx);vec3 g=mix(vec3(.98,.62,.60),vec3(.93,.74,.90),y);g=mix(g,vec3(1.,.90,.80),smoothstep(.55,.95,dot(r,L)));g+=vec3(1.)*smoothstep(.80,.93,dot(r,normalize(cy*.75-cx*.62-cf*.55)))*.9;g+=vec3(.75,.95,.35)*smoothstep(.93,.985,dot(r,normalize(cx*.8+cy*.1-cf*.5)))*.5;return g;}
void main(){vec3 N=normalize(n),V=normalize(cp-q),D=normalize(d);if(dot(N,V)<0.)N=normalize(N-V*dot(N,V)*1.02);vec3 dn=N-D;float eg=length(dn);vec2 uv=gl_FragCoord.xy/en;float ww=max(dot(q-cp,cf),.02);
 vec2 sh=vec2(dot(dn,cx)/fv.x,dot(dn,cy)/fv.y)/ww*ks*.5;vec3 R;R.r=texture(a,uv+sh*.86).r;R.g=texture(a,uv+sh).g;R.b=texture(a,uv+sh*1.16).b;
 float m=smoothstep(.0,.55,eg);R*=1.+clamp(hx.y*.16,-.16,.42);R=mix(R,R*vec3(.90,1.02,.84)+vec3(.05,.085,.0),m*.62);
 float F=pow(1.-max(dot(N,V),0.),3.)*m+.10*m;vec3 rf=reflect(-V,N);R=mix(R,gok(rf),clamp(F*1.05,0.,.80));
 float sp=pow(max(dot(rf,L),0.),70.)*smoothstep(.02,.30,eg);R+=vec3(1.,.96,.90)*sp*1.5;R+=vec3(1.,.93,.88)*smoothstep(.62,1.,hx.x)*.10;
 o=vec4(mix(texture(a,uv).rgb,R,gz*smoothstep(.0,.04,hx.x)),1.);}`;
class Dunya{constructor(c){this.c=c;this.oz=2;this.is=.0}
 async kur(){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{alpha:false,depth:true,antialias:true,preserveDrawingBuffer:true});if(!g){this.yok=1;return 0}
  const[y,k,s,b]=await Promise.all(['yer','kab','sun','bulut'].map(a=>GL.yuk('krakatoa/'+a+'.avif')));
  this.T=[GL.doku(g,y,{mip:1,tekrar:1}),GL.doku(g,k,{mip:1,tekrar:1}),GL.doku(g,s,{mip:1}),GL.doku(g,b,{mip:1,tekrar:1})];
  this.PY=GL.prog(g,YV,YF);this.PD=GL.prog(g,YV,'out vec4 o;void main(){o=vec4(0.);}');const TM='out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,1.,1.);}';this.PG=GL.prog(g,TM,GF);this.PP=GL.prog(g,TM,PF);this.PK=GL.prog(g,TM,'in vec2 v;out vec4 o;uniform sampler2D a;void main(){o=vec4(texture(a,v).rgb,1.);}');this.PC=GL.prog(g,CV,CF);
  const izg=(a,b)=>{const I=new Uint32Array((a-1)*(b-1)*6);let k=0;for(let j=0;j<b-1;j++)for(let i=0;i<a-1;i++){const p=j*a+i;I[k++]=p;I[k++]=p+1;I[k++]=p+a;I[k++]=p+1;I[k++]=p+a+1;I[k++]=p+a}const v=g.createVertexArray();g.bindVertexArray(v);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);g.bindVertexArray(null);return{v,n:I.length,a,b}};
  this.IY=izg(321,190);this.IC=izg(361,110);this.bo=g.createVertexArray();
  /* döşenebilir üç boyutlu gürültü */
  const n=32,F=new Uint8Array(n*n*n),P=[4,8,16].map(p=>{const r=new Float32Array(p*p*p);for(let i=0;i<r.length;i++)r[i]=R();return[p,r]}),e=x=>x*x*(3-2*x);for(let z=0,o=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,o++){let t=0,A=.55;for(const[p,r]of P){const q=p/n,a=x*q,b=y*q,c=z*q,i=a|0,j=b|0,k=c|0,u=e(a-i),v=e(b-j),w=e(c-k),V=(x,y,z)=>r[(z%p)*p*p+(y%p)*p+x%p];t+=A*lerp(lerp(lerp(V(i,j,k),V(i+1,j,k),u),lerp(V(i,j+1,k),V(i+1,j+1,k),u),v),lerp(lerp(V(i,j,k+1),V(i+1,j,k+1),u),lerp(V(i,j+1,k+1),V(i+1,j+1,k+1),u),v),w);A*=.5}F[o]=kis((t/.9625-.5)*1.5+.5)*255}
  this.G3=g.createTexture();g.bindTexture(g.TEXTURE_3D,this.G3);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage3D(g.TEXTURE_3D,0,g.R8,n,n,n,0,g.RED,g.UNSIGNED_BYTE,F);g.pixelStorei(g.UNPACK_ALIGNMENT,4);for(const a of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T,g.TEXTURE_WRAP_R])g.texParameteri(g.TEXTURE_3D,a,g.REPEAT);for(const a of[g.TEXTURE_MAG_FILTER,g.TEXTURE_MIN_FILTER])g.texParameteri(g.TEXTURE_3D,a,g.LINEAR);
  this.kd=yon(...KR);this.kt=teg(this.kd);return this.iyi=1}
 fbo(){const g=this.g,W=this.c.width,H=this.c.height;if(this.fw===W&&this.fh===H)return;this.fw=W;this.fh=H;for(const f of this.F||[])g.deleteFramebuffer(f);(this.RB||[]).forEach(r=>g.deleteRenderbuffer(r));this.TX&&g.deleteTexture(this.TX);
  const ms=Math.min(4,g.getParameter(g.MAX_SAMPLES)),A=g.createFramebuffer(),B=g.createFramebuffer(),r=g.createRenderbuffer(),d=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorageMultisample(g.RENDERBUFFER,ms,g.RGBA8,W,H);g.bindRenderbuffer(g.RENDERBUFFER,d);g.renderbufferStorageMultisample(g.RENDERBUFFER,ms,g.DEPTH_COMPONENT24,W,H);
  g.bindFramebuffer(g.FRAMEBUFFER,A);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,r);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,d);
  this.TX=GL.doku(g,null);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,W,H,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,B);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.TX,0);g.bindFramebuffer(g.FRAMEBUFFER,null);this.F=[A,B];this.RB=[r,d]}
 /* k: {la,lo bakılan yer, uz uzaklık, eg eğim, yn yön (derece), tx yarı genişlik, ky dikey kayma} */
 kam(k,O){const T=yon(k.la,k.lo),[e,n]=teg(T),y=(k.yn||0)*RD,E=(k.eg||0)*RD,f=vk.t(vk.k(n,Math.cos(y)),vk.k(e,Math.sin(y))),cf=vk.t(vk.k(T,-Math.cos(E)),vk.k(f,Math.sin(E))),cy=vk.t(vk.k(f,Math.cos(E)),vk.k(T,Math.sin(E))),cx=vk.c(cf,cy),cp=vk.t(T,vk.k(cf,-k.uz)),tx=k.tx||.36,ty=tx/O,kx=0,ky=k.ky||0,zn=.02,zf=8;
  const w=[...cf,-vk.d(cf,cp)],X=[...cx,-vk.d(cx,cp)],Y=[...cy,-vk.d(cy,cp)],m=new Float32Array(16);for(let i=0;i<4;i++){m[i*4]=X[i]/tx;m[i*4+1]=Y[i]/ty+ky*w[i];m[i*4+2]=w[i]*(zf+zn)/(zf-zn)-(i===3?2*zf*zn/(zf-zn):0);m[i*4+3]=w[i]}
  return this.K={m,cp,cx,cy,cf,tx,ty,ky,r:Math.hypot(...cp)}}
 /* yeryüzündeki noktanın ekrandaki yeri; arkadaysa 0 */
 yer(la,lo,W,H,y=0){const p=vk.k(yon(la,lo),1+y),c=this.K,q=i=>c.m[i]*p[0]+c.m[4+i]*p[1]+c.m[8+i]*p[2]+c.m[12+i],w=q(3),g=vk.d(vk.n(vk.t(c.cp,vk.k(p,-1))),yon(la,lo));return[(q(0)/w+1)/2*W,(1-q(1)/w)/2*H,g]}
 u(P,o){const g=this.g;g.useProgram(P.p);for(const k in o){const l=P.u[k];if(l==null)continue;const v=o[k];if(typeof v==='number')/^(na|nr|np)$/.test(k)?g.uniform1i(l,v):g.uniform1f(l,v);else if(v.length===16)g.uniformMatrix4fv(l,false,v);else if(v.length===3)g.uniform3fv(l,v);else g.uniform2fv(l,v)}}
 d(P,ad,no,t,h){const g=this.g;if(P.u[ad]==null)return;g.activeTexture(g.TEXTURE0+no);g.bindTexture(h||g.TEXTURE_2D,t);g.uniform1i(P.u[ad],no)}
 /* o: {k kamera, D halkanın aldığı yol (radyan), w kalınlık, bo boy, gz görünürlük, t, bk bulut, ru,hz,ko,ku,yo patlama bulutu, isk parlama} */
 ciz(o){const g=this.g,W=this.c.width,H=this.c.height;if(!this.iyi||g.isContextLost()||!W)return;this.fbo();const C=this.kam(o.k,W/H),S=vk.n(C.cp),[e,n]=teg(S),L=vk.n(vk.t(vk.t(vk.k(C.cx,-.66),vk.k(C.cy,.46)),vk.k(C.cf,-.64))),yk=kis((C.r-1.25)/.9),K=this.kd,[KE,KN]=this.kt;
  const cap=Math.min(PI*.52,Math.acos(1/C.r)+.13),Y={m:C.m,S,A:e,B:n,cap,ex:lerp(7,17,yk),duz:0,na:this.IY.a,nr:this.IY.b,cp:C.cp,L,KD:K,exs:12.5,bk:o.bk??.8,t:o.t||0,pl:o.ru||0,yk:o.pa??1},Q={cp:C.cp,cx:C.cx,cy:C.cy,cf:C.cf,L,fv:[C.tx,C.ty],ka:[0,C.ky]};
  g.bindFramebuffer(g.FRAMEBUFFER,this.F[0]);g.viewport(0,0,W,H);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.disable(g.DEPTH_TEST);this.u(this.PG,{...Q,isk:o.isk||0});g.bindVertexArray(this.bo);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);this.u(this.PY,Y);['yer','kab','sun','bul'].forEach((a,i)=>this.d(this.PY,a,i,this.T[i]));g.bindVertexArray(this.IY.v);g.drawElements(g.TRIANGLES,this.IY.n,g.UNSIGNED_INT,0);
  if(o.ru>0&&(o.pa??1)>.01){g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendColor(0,0,0,o.pa??1);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);this.u(this.PP,{...Q,K,KE,KN,ru:o.ru,hz:o.hz,yo:o.yo||0,t:o.tp||0,ko:o.ko??1,ku:o.ku??1});this.d(this.PP,'gr',4,this.G3,g.TEXTURE_3D);g.bindVertexArray(this.bo);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.BLEND)}
  g.bindFramebuffer(g.READ_FRAMEBUFFER,this.F[0]);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,this.F[1]);g.blitFramebuffer(0,0,W,H,0,0,W,H,g.COLOR_BUFFER_BIT,g.NEAREST);g.bindFramebuffer(g.FRAMEBUFFER,null);g.clear(g.DEPTH_BUFFER_BIT);
  g.disable(g.DEPTH_TEST);g.useProgram(this.PK.p);this.d(this.PK,'a',5,this.TX);g.bindVertexArray(this.bo);g.drawArrays(g.TRIANGLES,0,3);
  if(o.D>0&&(o.gz??1)>.01){g.enable(g.DEPTH_TEST);g.colorMask(false,false,false,false);this.u(this.PD,{...Y,duz:1});this.d(this.PD,'kab',1,this.T[1]);this.d(this.PD,'sun',2,this.T[2]);g.bindVertexArray(this.IY.v);g.drawElements(g.TRIANGLES,this.IY.n,g.UNSIGNED_INT,0);g.colorMask(true,true,true,true);
   const k=Math.floor(o.D/(2*PI)),d=o.D-k*2*PI,SS=10*o.w,ge=d>PI,f=ge?2*PI-d:d,ar=[];if(!ge)ar.push([Math.max(0,k?(f<SS?0:f-SS):f-SS),Math.min(PI,Math.max(f+.012,k&&f<SS?SS-f:0))]);else{const h=Math.min(PI,f+SS);ar.push([Math.max(0,Math.min(f-.012,d-SS<PI?d-SS:PI)),h])}
   this.u(this.PC,{...Q,m:C.m,K,KE,KN,D:o.D,w:o.w,bo:o.bo,na:this.IC.a,np:this.IC.b,en:[W,H],ks:o.ks??.06,gz:o.gz??1});this.d(this.PC,'a',5,this.TX);g.bindVertexArray(this.IC.v);for(const[lo,hi]of ar){g.uniform1f(this.PC.u.lo,lo);g.uniform1f(this.PC.u.hi,hi);g.drawElements(g.TRIANGLES,this.IC.n,g.UNSIGNED_INT,0)}g.disable(g.DEPTH_TEST)}}
}
