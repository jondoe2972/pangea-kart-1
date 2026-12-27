'use strict';
/* Amazonlar: dörtnala giden atın üstünden görünen bozkır. Birimler metre; ekran boyu 1. */
const Dortnala=(()=>{
const F=.77,UF=.455,HC=2.35;               /* odak, ufkun ekrandaki yeri, göz yüksekliği */
const ORT=`uniform vec4 uC;/* x,z,yön,göz */uniform vec4 uE;/* en/boy, ufuk, yatış, t */const float F=${F};
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
vec2 dn(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
`;
const F_YER=ORT+`in vec2 v;out vec4 o;uniform sampler2D uV,uZ;uniform float uHiz;uniform vec2 uHd;
void main(){vec2 p=vec2((v.x-.5)*uE.x,.5-v.y);p=dn(p-vec2(0.,uE.y-.5),uE.z)+vec2(0.,uE.y-.5);float y=p.y+.5-uE.y;
 /* gerçek vadi fotoğrafı: 1 ekran boyu 2584 piksel */
 vec2 f=vec2(1270./2048.+(p.x/F+tan(uC.z))*1990./2048.,(1457.+y*2584.)/1660.);f.x=1.-abs(1.-abs(f.x));
 vec3 c=texture(uV,vec2(f.x,max(f.y,.004))).rgb;
 if(y>0.){float t=uC.w/(max(y,.0008)/F);vec2 w=dn(vec2(t*p.x/F,t),-uC.z)+uC.xy;
  float j=h1(gl_FragCoord.xy+uE.w)-.5;vec3 z=vec3(0.);vec2 gx=dFdx(w),gy=dFdy(w);
  for(int i=0;i<5;i++){vec2 q=w+vec2(0.,(float(i)-2.+j)*uHiz*.011/2.5);vec3 a=textureGrad(uZ,q/2.1,gx/2.1,gy/2.1).rgb;float g=textureGrad(uZ,dn(q,.6)/1.27+.3,gx/1.27,gy/1.27).g;z+=vec3(a.b,g,textureGrad(uZ,q/17.,gx/17.,gy/17.).r);}
  z/=5.;float k=z.x*.55+z.y*.45,b=z.z;
  vec3 ot=mix(vec3(.47,.485,.285),vec3(.62,.58,.40),smoothstep(.2,.85,b));ot*=.40+1.26*k;
  /* atın ve binicinin gölgesi, hedefin gölgesi */
  vec2 g=w-uC.xy-vec2(-1.25,1.3);g=dn(g,.35);float s=smoothstep(1.25,.35,length(g/vec2(.95,1.9)))*.55;vec2 h=dn(w-uHd-vec2(-.95,.42),-1.15);s=max(s,smoothstep(1.2,.5,length(h/vec2(.42,.62)))*.5);s=max(s,smoothstep(.09,.03,abs(dn(w-uHd,-1.15).x))*step(-1.05,dn(w-uHd,-1.15).y)*step(dn(w-uHd,-1.15).y,.0)*.0);
  ot*=1.-s*vec3(.95,.88,.70);
  c=mix(ot,c,smoothstep(17.,46.,t)*.97);}
 c=mix(c,vec3(dot(c,vec3(.3,.55,.15))),-.06);o=vec4(c,1.);}`;
/* ot kümeleri: uzaktan yakına sıralı */
const NZ=46,NX=15,DZ=.52,DX=1.35;
const V_OT=ORT+`uniform int uB0;out vec2 u;out vec4 rk;void main(){int I=gl_InstanceID+uB0,r=${NZ}-1-I/${NX},k=I%${NX};float s0=floor(uC.y/${DZ.toFixed(2)}),k0=floor(uC.x/${DX.toFixed(2)});vec2 id=vec2(float(k-${NX>>1})+k0,float(r)+s0);
 float a=h1(id),b=h1(id+7.3),c=h1(id+19.1);vec2 w=vec2((id.x+.5+(a-.5)*1.4)*${DX.toFixed(2)},(id.y+b)*${DZ.toFixed(2)});vec2 d=dn(w-uC.xy,uC.z);float Z=d.y,bo=mix(.24,.50,c*c)*(b>.93?1.35:1.),en=bo*3.4;
 vec2 q=vec2((gl_VertexID&1)*2-1,gl_VertexID>>1);vec2 P=vec2(d.x+q.x*en*.5+q.y*.03*sin(uE.w*3.+w.x*2.+w.y),uC.w-q.y*bo+.02);
 u=vec2(q.x*(a>.5?1.:-1.)*.5+.5,(c>.5?.5:0.)+.5*(1.-q.y)*.985+.004);
 vec2 s=vec2(P.x,P.y)/Z*F;s=dn(s,-uE.z);float A=smoothstep(.9,1.8,Z)*smoothstep(${(NZ*DZ).toFixed(1)},11.,Z);rk=vec4(mix(vec3(1.02,1.12,.52),vec3(1.42,1.30,.84),b)*mix(.85,1.12,a),A);
 gl_Position=Z<.7?vec4(9.):vec4(s.x/uE.x*2.,-((s.y+uE.y)*2.-1.),0.,1.);}`;
const F_OT=`in vec2 u;in vec4 rk;out vec4 o;uniform sampler2D uO;void main(){vec4 c=texture(uO,u);c.rgb*=rk.rgb;c*=rk.a;o=c;}`;
/* dünyadaki dikey levha (hedef) */
const V_LV=ORT+`uniform vec3 uP;uniform vec2 uB;uniform float uS;out vec2 u;void main(){vec2 d=dn(uP.xy-uC.xy,uC.z);vec2 q=vec2((gl_VertexID&1)*2-1,gl_VertexID>>1);vec2 s=vec2(d.x+q.x*uB.x*.5+uS*q.y*q.y,uC.w-uP.z-q.y*uB.y)/d.y*F;s=dn(s,-uE.z);u=vec2(q.x*.5+.5,1.-q.y);gl_Position=d.y<.5?vec4(9.):vec4(s.x/uE.x*2.,-((s.y+uE.y)*2.-1.),0.,1.);}`;
const F_LV=`in vec2 u;out vec4 o;uniform sampler2D uO;uniform float uA;void main(){o=texture(uO,u)*uA;}`;
/* ok: iki uç arası */
const V_OK=ORT+`uniform vec3 uA0,uA1;uniform float uPx;out vec2 u;vec3 pr(vec3 p){vec2 d=dn(p.xy-uC.xy,uC.z);d.y=max(d.y,.25);vec2 s=vec2(d.x,uC.w-p.z)/d.y*F;s=dn(s,-uE.z);return vec3(s,d.y);}
void main(){vec3 a=pr(uA0),b=pr(uA1);float k=float(gl_VertexID>>1),y=float((gl_VertexID&1)*2-1);vec2 d=normalize(b.xy-a.xy+1e-5),n=vec2(-d.y,d.x);vec3 c=mix(a,b,k);float w=max(.075/c.z*F,uPx*3.);vec2 s=c.xy+n*y*w;u=vec2(k,y);gl_Position=vec4(s.x/uE.x*2.,-((s.y+uE.y)*2.-1.),0.,1.);}`;
const F_OK=`in vec2 u;out vec4 o;void main(){float y=abs(u.y),k=clamp((u.x-.05)/.40,0.,1.);float g=smoothstep(.22,.12,y);vec3 c=mix(vec3(.38,.25,.13),vec3(.86,.72,.50),smoothstep(.16,-.16,u.y));float gn=.98*smoothstep(0.,.10,k)*pow(1.-k,.42)*step(.05,u.x)*step(u.x,.45);float f=smoothstep(gn+.06,gn-.10,y)*step(.05,gn);vec3 t=mix(vec3(.96,.95,.92),vec3(.72,.10,.08),smoothstep(.62,.68,k));t*=.72+.28*smoothstep(.10,.30,y);float a=max(g*step(u.x,.985),f);c=mix(c,t,f*smoothstep(.10,.18,y));o=vec4(c*a,a);}`;
/* ekrandaki levha (at, yay) */
const V_EK=`uniform vec4 uK;/* merkez x, alt y, en, boy */uniform float uR,uEn;out vec2 u;void main(){vec2 q=vec2((gl_VertexID&1)*2-1,gl_VertexID>>1);u=vec2(q.x*.5+.5,1.-q.y);vec2 s=vec2(q.x*uK.z*.5,-q.y*uK.w);float c=cos(uR),n=sin(uR);s=vec2(c*s.x-n*s.y,n*s.x+c*s.y)+uK.xy;gl_Position=vec4(s.x/uEn*2.,1.-s.y*2.,0.,1.);}`;
const F_AT=`in vec2 u;out vec4 o;uniform sampler2D uO;uniform float t,uG;
void main(){/* yele rüzgârda: sağ kenardaki teller savrulur */float y=u.y;float sag=smoothstep(.0,.38,u.x-(.40+.18*y))*smoothstep(.16,.30,y);float tep=smoothstep(.24,.10,y)*smoothstep(.62,.45,u.x)*smoothstep(.12,.3,u.x);
 float w=sin(y*17.-t*9.+u.x*6.)*.55+sin(y*39.-t*14.3+u.x*11.)*.28+sin(y*71.-t*21.)*.12;vec2 q=u;q.x-=(w*.021-.006)*sag*uG;q.y+=(w*.012+.006)*sag*uG;q.y+=(sin(u.x*30.-t*11.)*.6+sin(u.x*61.-t*17.)*.3)*.008*tep*uG;q.x+=sin(y*40.+t*12.)*.004*tep*uG;
 vec4 c=texture(uO,q);c.rgb*=mix(vec3(1.),vec3(1.03,1.,.95),.6)*(1.-.18*smoothstep(.8,1.,y));o=c;}`;
const F_YAY=`in vec2 u;out vec4 o;uniform sampler2D uO;uniform vec4 uT,uT2;uniform float uM,uA;void main(){vec4 a=texture(uO,uT.xy+u*uT.zw),b=texture(uO,uT2.xy+u*uT2.zw);o=mix(a,b,uM)*uA;}`;
class S{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});this.X=0;this.Z=0;this.yon=0;this.y=0;this.f=0;this.cek=0;this.al=1;this.t=0;this.hiz=11;this.hd=null;this.ok=null;this.sap=[];this.bos=0;if(!g)return;}
 async yukle(){const g=this.g,A='amazonlar/';const I=await Promise.all(['vadi','zemin','ot','hedef','at','yay'].map(n=>GL.yuk(A+n+'.webp')));
  this.va=g.createVertexArray();const T=this.T={};T.vadi=GL.doku(g,I[0]);T.zemin=GL.doku(g,I[1],{tekrar:1,mip:1});T.ot=GL.doku(g,I[2],{alfa:1,mip:1});T.hedef=GL.doku(g,I[3],{alfa:1,mip:1});T.at=GL.doku(g,I[4],{alfa:1,mip:1});T.yay=GL.doku(g,I[5],{alfa:1});
  const vt='out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}';this.P={yer:GL.prog(g,vt,F_YER),ot:GL.prog(g,V_OT,F_OT),lv:GL.prog(g,V_LV,F_LV),ok:GL.prog(g,V_OK,F_OK),at:GL.prog(g,V_EK,F_AT),yay:GL.prog(g,V_EK,F_YAY)};this.hazir=1}
 ortak(P){const g=this.g,u=P.u;g.useProgram(P.p);g.uniform4f(u.uC,this.X,this.Z,-this.yon,HC+this.y);g.uniform4f(u.uE,this.as,this.uf,this.yat,this.t%100);return u}
 dk(u,t,i=0){const g=this.g;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u,i)}
 ciz(){const g=this.g;if(!this.hazir||g.isContextLost())return;const W=this.c.width,H=this.c.height,as=this.as=W/H;
  /* adım: dört nal vuruşu, sonra boşluk */
  const f=this.f*6.2832,G=this.gu??1;this.uf=UF+.012*Math.sin(f+.6)*G+(this.sar||0);this.y=.07*Math.sin(f)*G;this.yat=.008*Math.sin(f+2)*G;
  /* oku izlerken hedefe yaklaşma */const zm=1+(this.yak||0)*1.15;if(zm>1.001&&this.hd){const dx=this.hd[0]-this.X,dz=this.hd[1]-this.Z,c=Math.cos(this.yon),n=Math.sin(this.yon),Zd=Math.max(1.5,c*dz-n*dx),Xd=c*dx+n*dz,px=kis(.5+Xd/Zd*F/as,.1,.9),py=1-(this.uf+(HC+this.y-1.65)/Zd*F),k=this.yak,hx=lerp(px,.44,k*.8),hy=lerp(py,.54,k*.6);let ox=hx-px*zm,oy=hy-py*zm;ox=kis(ox,1-zm,0);oy=kis(oy,1-zm,0);g.viewport(Math.round(ox*W),Math.round(oy*H),Math.round(W*zm),Math.round(H*zm))}else g.viewport(0,0,W,H);g.bindVertexArray(this.va);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);
  let u=this.ortak(this.P.yer);this.dk(u.uV,this.T.vadi,0);this.dk(u.uZ,this.T.zemin,1);g.uniform1f(u.uHiz,this.akis??11);const h=this.hd;g.uniform2f(u.uHd,h?h[0]:999,h?h[1]:999);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  const lev=()=>{if(!h)return;const u=this.ortak(this.P.lv);this.dk(u.uO,this.T.hedef);g.uniform3f(u.uP,h[0],h[1],-.10);g.uniform2f(u.uB,1.15,2.3);g.uniform1f(u.uS,this.sal||0);g.uniform1f(u.uA,Math.min(1,Math.max(0,(60-(h[1]-this.Z))/8)));g.drawArrays(g.TRIANGLE_STRIP,0,4)};
  /* otlar uzaktan yakına; hedef kendi uzaklığında araya girer */
  const zh=h?h[1]-this.Z:-1,kes=h?Math.max(0,Math.min(NZ,Math.ceil(zh/DZ))):0,ot=(a,b)=>{if(b<=a)return;const u=this.ortak(this.P.ot);this.dk(u.uO,this.T.ot);g.uniform1i(u.uB0,a*NX);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,(b-a)*NX)};
  ot(0,NZ-kes);lev();for(const s of this.sap)this.okciz(s);if(this.ok)this.okciz(this.ok);ot(NZ-kes,NZ);
  /* at: yolun yönünde kalır, bakış dönünce yana kayar */
  g.useProgram(this.P.at.p);u=this.P.at.u;const n=Math.sin(f-.5)*G,b=.56,e=b*654/768;g.uniform4f(u.uK,F*Math.tan(this.yon)*.80+.022,1.052+.022*n+(this.atin||0),e,b);g.uniform1f(u.uR,.012*Math.sin(f+1.1)*G);g.uniform1f(u.uEn,as);g.uniform1f(u.t,this.t);g.uniform1f(u.uG,1);this.dk(u.uO,this.T.at);g.drawArrays(g.TRIANGLE_STRIP,0,4);
  /* yay ve eller */
  if(this.al<.995){g.useProgram(this.P.yay.p);u=this.P.yay.u;const N=[0,.08,.18,.3,.42,.55,.68,.8,.9,1],kr=i=>[(i%4)/4,(i>>2)/3,1/4,1/3];let i=0,m=0;if(this.bos)i=10;else{const c=Math.min(1,Math.max(0,this.cek));while(i<8&&N[i+1]<=c)i++;m=(c-N[i])/(N[i+1]-N[i]);m=m<.3?0:m>.7?1:(m-.3)/.4}
   const k=1.04,ey=k*540/1018,sx=.004*Math.sin(f*1+.3)*G,sy=.006*Math.sin(f+1.4)*G;g.uniform4f(u.uK,sx,1.02+sy+.085*Math.pow(1-Math.min(1,this.bos?1:this.cek*2.2),2)+this.al*this.al*.75,ey,k);g.uniform1f(u.uR,.004*Math.sin(f+2)*G+(this.tit||0));g.uniform1f(u.uEn,as);g.uniform4f(u.uT,...kr(i));g.uniform4f(u.uT2,...kr(this.bos?10:Math.min(9,i+1)));g.uniform1f(u.uM,m);g.uniform1f(u.uA,1);this.dk(u.uO,this.T.yay);g.drawArrays(g.TRIANGLE_STRIP,0,4)}}
 okciz(o){const g=this.g,u=this.ortak(this.P.ok);g.uniform3f(u.uA0,...o[0]);g.uniform3f(u.uA1,...o[1]);g.uniform1f(u.uPx,1/this.c.height*(this.dpr||2)/2);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
}
S.HC=HC;return{S}})();
