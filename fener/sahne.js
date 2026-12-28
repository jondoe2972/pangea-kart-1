/* Işığa gel: karanlık derin deniz. Işık, gerçek bir fener balığının fotoğrafından alınmış olta ucudur ve parmakla gezer.
   Yüz ve küçük balıklar 1906 tarihli bilim çizimlerinden derinlik çıkarılarak canlı aydınlatılır. */
'use strict';
const Der=(()=>{
const ORT=`uniform vec2 ek;uniform vec4 is;/* ışık x,y,z · güç */uniform float zm,mz;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
const vec3 LR=vec3(.70,1.,.955);
vec3 ton(vec3 c){return pow(1.-exp(-max(c,0.)),vec3(.53));}
float dusus(float d){return 1./(1.+d*d);}
`;
/* asılı parçacıklar: yalnız ışığın yakınında görünür */
const KAR=`uniform vec4 em;/* ağız x,y · emme · hız */
vec3 kar(vec2 p,int a,int b){float t=0.;for(int i=a;i<b;i++){float f=float(i),hc=i<2?34.:i<3?58.:i<4?104.:190.,de=i<2?.55:i<3?.9:i<4?1.15:1.5;
  vec2 q=p;vec2 k=q-em.xy;q-=k*em.z*de*.9/(1.+dot(k,k)/3e4);q+=vec2(sin(zm*.17+f*2.1)*22.+zm*2.2*(f-1.5),-zm*(6.+4.*f)+sin(zm*.11+f)*14.)*vec2(1.,1.)+f*71.3;
  vec2 c=floor(q/hc);{vec2 id=c;float h=h1(id+f*17.);if(h>.62)continue;vec2 o=.22+.56*vec2(h1(id+3.1),h1(id+7.7));o+=.12*vec2(sin(zm*.5+h*40.),cos(zm*.43+h*31.));
   vec2 e=q-(id+o)*hc;float s=h1(id+9.4);float r=i<2?.55+1.0*s*s:i<3?.8+1.7*s*s:i<4?2.6+4.5*s:9.+13.*s;
   e*=mat2(cos(h*20.),-sin(h*20.),sin(h*20.),cos(h*20.));e.x*=.55+.45*s;float d=length(e)/r;if(i>1&&i<4)d+=.55*(gu(e*1.1+h*90.)-.5);
   float m=i<3?smoothstep(1.35,.25,d):i<4?smoothstep(1.2,.1,d)*.42:smoothstep(1.,.55,d)*.050*(1.+.8*smoothstep(.6,.95,d));
   vec2 w=p-is.xy;float dd=length(w)/(i<3?72.:i<4?92.:130.);t+=m*dusus(dd)*dusus(dd*.55)*(.35+s);}}
 return LR*t*is.w;}`;
const TAM='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const DORT=`uniform vec2 ek;uniform vec4 yr;/* merkez x,y · en · boy */uniform vec3 dn;/* açı, ayna, pay */out vec2 v;out vec2 pp;
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*(1.+2.*dn.z)-dn.z;v=q;vec2 e=(q-.5)*yr.zw;e.x*=dn.y;float c=cos(dn.x),s=sin(dn.x);pp=yr.xy+vec2(e.x*c-e.y*s,e.x*s+e.y*c);gl_Position=vec4(pp/ek*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}`;
const Z=`in vec2 v;out vec4 o;${ORT}${KAR}
void main(){vec2 p=v*ek;float d=length(p-is.xy);float s=.020*exp(-d/130.)+.0011*exp(-d/400.);vec3 c=vec3(.0003,.0011,.0017)*(1.1-.5*v.y)+LR*vec3(.55,.95,1.)*s*is.w*(.85+.3*gu(p/70.+zm*.05));c+=kar(p,0,2)*1.0;
 o=vec4(ton(c)+(h1(p+fract(zm))-.5)/210.,1.);}`;
const Y=`in vec2 v;in vec2 pp;out vec4 o;uniform sampler2D a,n;uniform vec4 yr;uniform vec4 du;/* kara, diş, çene, kısma */uniform float bs;${ORT}
vec4 oku(vec2 u){float x=textureLod(n,vec2(u.x*.5,u.y*.5),0.).r;return vec4(x,textureLod(n,vec2(u.x*.5+.5,u.y*.5),0.).r,textureLod(n,vec2(u.x*.5,u.y*.5+.5),0.).r,textureLod(n,vec2(u.x*.5+.5,u.y*.5+.5),0.).r);}
float der(vec2 u){return textureLod(n,vec2(u.x*.5,u.y*.5),0.).r;}
vec2 bk(vec2 u){float g=smoothstep(.52,.80,u.y)*smoothstep(.62,.40,u.x);float k=mix(1.,.55,smoothstep(.86,.99,u.y));u.y-=du.z*g*k;u.y+=.006*bs*sin(u.x*4.)*smoothstep(.2,.7,u.x);u.x+=.010*bs*smoothstep(.55,1.,u.x);return u;}
void main(){vec2 u=bk(v);if(u.x<.001||u.x>.999||u.y<.001||u.y>.999)discard;vec4 k=oku(u);float al=smoothstep(.06,.6,k.g);if(al<.01)discard;
 vec3 A=textureLod(a,u,0.).rgb;float kz=yr.z*.30;vec3 P=vec3(pp,k.r*kz),N=vec3((k.ba-.502)*2.,0.);
 /* ince deri dokusu */
 vec2 g=u*yr.zw;float e1=gu(g*.55)+.6*gu(g*1.3+9.);vec2 gr=vec2(gu(g*.55+vec2(.6,0.))+.6*gu(g*1.3+vec2(9.8,9.))-e1,gu(g*.55+vec2(0.,.6))+.6*gu(g*1.3+vec2(9.,9.8))-e1);
 float mn=min(A.r,min(A.g,A.b)),dis=smoothstep(.40,.66,mn)*step(u.x,.56)*smoothstep(.46,.50,u.y);N.xy-=gr*.11*(1.-dis);N.z=sqrt(max(.02,1.-dot(N.xy,N.xy)));N=normalize(N);
 vec3 L=is.xyz-P;float r=length(L);L/=r;float R=yr.z*.30;float at=dusus(r/R)*1.15;
 float df=max(dot(N,L)*.92+.08,0.);vec3 H=normalize(L+vec3(0.,0.,1.));float nh=max(dot(N,H),0.);
 /* ışığa doğru yürüyüp gölge ara */
 float gl=1.;vec2 yo=(is.xy-pp)/yr.zw;float zb=k.r*kz+3.,zd=is.z-zb;for(int i=1;i<13;i++){float t=pow(float(i)/13.,1.6)*.72;float h=der(bk(v+yo*t))*kz-(zb+zd*t);gl=min(gl,1.-smoothstep(0.,14.,h)*.93);}
 float ic=smoothstep(.42,.16,k.r)*step(.45,u.y)*step(u.x,.5);
 vec3 D=pow(A,vec3(1.45))*(1.-.62*ic);float sp=pow(nh,34.)*.16*(1.-dis)*(1.-ic)+pow(nh,9.)*.035*(1.-dis)*(1.-ic);
 float der_=du.x;D*=vec3(1.16,.93,.98);vec3 c=D*df*at*gl*4.2*der_+vec3(sp)*at*gl*der_*2.6;
 /* saydam diş: ışığı içinden geçirir */
 float dk=du.y;c+=dis*vec3(.86,1.,.98)*(df*gl*1.6+.30+pow(nh,22.)*1.6)*at*1.35*dk;
 /* göz: küçük, keskin yansıma */
 for(int i=0;i<2;i++){vec2 gz=i==0?vec2(.0917,.4265):vec2(.3885,.4452);vec2 w=(u-gz)*yr.zw;float y=yr.z*.0115;float m=smoothstep(y,y*.72,length(w));c*=1.-.72*m;vec2 q=w-normalize(is.xy-pp)*y*.36;c+=LR*exp(-dot(q,q)/(y*y*.045))*3.2*dusus(r/(R*1.7))*max(dk*.7,der_);c+=m*vec3(.06,.13,.12)*at*max(dk*.5,der_);}
 c*=mix(LR,vec3(1.),.45*(1.-dis))*is.w*du.w;o=vec4(ton(c)*al,al);}`;
const A=`in vec2 v;in vec2 pp;out vec4 o;uniform sampler2D a;uniform vec4 yr;uniform vec3 dn;uniform vec4 sz;/* evre, genlik, karartma, parıltı */${ORT}
void main(){vec2 u=v;float x=clamp(u.x,0.,1.);float e=sz.y*(.10+x*x);u.y+=e*sin(x*5.2-sz.x)*yr.z/yr.w;if(u.x<.002||u.x>.998||u.y<.004||u.y>.996)discard;
 vec2 h=u*vec2(.5,1./3.);float al=smoothstep(.12,.72,textureLod(a,h+vec2(.5,1./3.),0.).r);if(al<.01)discard;vec3 C=textureLod(a,h,0.).rgb;
 vec2 n=vec2(textureLod(a,h+vec2(0.,2./3.),0.).r,textureLod(a,h+vec2(.5,2./3.),0.).r)*2.-1.004;float d=textureLod(a,h+vec2(0.,1./3.),0.).r;
 n.x+=e*4.*cos(x*5.2-sz.x);n.x*=dn.y;float c=cos(dn.x),s=sin(dn.x);n=vec2(n.x*c-n.y*s,n.x*s+n.y*c);vec3 N=normalize(vec3(n,sqrt(max(.05,1.-dot(n,n)))));
 vec3 L=vec3(is.xy,is.z*.55+20.)-vec3(pp,d*yr.w*.35);float r=length(L);L/=r;float at=dusus(r/115.);float df=max(dot(N,L)*.85+.15,0.);vec3 H=normalize(L+vec3(0,0,1));float nh=max(dot(N,H),0.);
 float ac=min(C.r,min(C.g,C.b));vec3 q=pow(C,vec3(1.7))*df*at*2.5+vec3(.9,1.,1.)*(pow(nh,18.)*.9+pow(nh,70.)*1.8)*at*(.25+ac);q*=LR*is.w*sz.z;
 o=vec4(ton(q)*al,al);}`;
const OV='in vec4 k;uniform vec2 ek;out vec2 v;out vec2 pp;void main(){v=k.zw;pp=k.xy;gl_Position=vec4(k.xy/ek*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}';
const O=`in vec2 v;in vec2 pp;out vec4 o;uniform sampler2D a;uniform vec2 kk;/* sapın görünürlüğü, dip */${ORT}
void main(){float y=v.y;float yy=y<620.?y:430.+abs(mod(y-620.,380.)-190.);float w=mix(1.,1.22,smoothstep(500.,1500.,y));float x=(v.x*w);float t=textureLod(a,vec2(clamp(x/256.+.5,.02,.98),yy/896.),0.).r;
 float al=smoothstep(.09,.26,t)*smoothstep(127.,116.,abs(x))*smoothstep(kk.y,kk.y-90.,y);if(al<.01)discard;float d=length(pp-is.xy),cap=smoothstep(330.,230.,y);
 float g=length(vec2(v.x*.95,(y-150.)*.9));float ic=exp(-g*g/3600.);vec3 c=LR*vec3(.9,1.,1.)*(t*t*2.1*cap+t*1.7*dusus(d/46.)*(1.-.2*cap)+t*kk.x*1.1*dusus(d/170.));c+=LR*(ic*1.9+exp(-g*g/11000.)*.6)*cap;c=mix(c,c*vec3(.92,1.04,1.02),cap);
 o=vec4(ton(c*is.w*.9)*al,al);}`;
const S=`in vec2 v;out vec4 o;${ORT}${KAR}
void main(){vec2 p=v*ek;float d=length(p-is.xy);float n=.86+.28*gu(p/26.+zm*.3);vec3 c=LR*(exp(-d/15.)*.55+exp(-d/52.)*.085*n+exp(-d/170.)*.020*n)*is.w;c+=kar(p,2,5);o=vec4(pow(1.-exp(-c),vec3(.62)),0.);}`;
let g,P={},D={},va,vb,W=0,H=0,or=1;const res=u=>new Promise((o,x)=>{const i=new Image;i.onload=()=>o(i);i.onerror=x;i.src='fener/'+u+'.avif'});
const T={async kur(c){g=GL.ac(c,{alpha:false});if(!g)return 0;P={z:GL.prog(g,TAM,Z),y:GL.prog(g,DORT,Y),a:GL.prog(g,DORT,A),o:GL.prog(g,OV,O),s:GL.prog(g,TAM,S)};
  const I=await Promise.all(['yuza','yuzn','balik','gumus','olta'].map(res));['ya','yn','a1','a2','ol'].forEach((k,i)=>D[k]=GL.doku(g,I[i]));va=g.createVertexArray();T.vo=g.createVertexArray();vb=g.createBuffer();g.bindVertexArray(T.vo);g.bindBuffer(g.ARRAY_BUFFER,vb);const l=g.getAttribLocation(P.o.p,'k');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,0,0);g.bindVertexArray(null);return !g.isContextLost()},
 boyut(w,h,o){W=w;H=h;or=o||Math.min(devicePixelRatio||1,1.6);const c=g.canvas,X=Math.round(w*or),Y=Math.round(h*or);if(c.width!==X||c.height!==Y){c.width=X;c.height=Y}},
 /* s: {t, isik:[x,y,z,guc], yuz:[x,y,en,boy,aci], kara,dis,cene,kis,sallan, av:[{tur,x,y,en,aci,ayna,ev,gen,kar}], agiz:[x,y], em, taban:[x,y], sap} */
 ciz(s){if(!g||g.isContextLost())return;g.viewport(0,0,g.canvas.width,g.canvas.height);g.disable(g.BLEND);g.bindVertexArray(va);
  const ac=q=>{g.useProgram(q.p);const u=q.u;u.ek&&g.uniform2f(u.ek,W,H);u.is&&g.uniform4f(u.is,...s.isik);u.zm&&g.uniform1f(u.zm,s.t);u.em&&g.uniform4f(u.em,s.agiz[0],s.agiz[1],s.em,0);return u},dk=(b,t)=>{g.activeTexture(g.TEXTURE0+b);g.bindTexture(g.TEXTURE_2D,t)};
  ac(P.z);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  if(s.kara>.002||s.dis>.002){const u=ac(P.y);dk(0,D.ya);dk(1,D.yn);g.uniform1i(u.a,0);g.uniform1i(u.n,1);g.uniform4f(u.yr,s.yuz[0],s.yuz[1],s.yuz[2],s.yuz[3]);g.uniform3f(u.dn,s.yuz[4],1,0);g.uniform4f(u.du,s.kara,s.dis,s.cene,s.kis);g.uniform1f(u.bs,s.sallan);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
  for(const a of s.av){const u=ac(P.a);dk(0,a.tur?D.a2:D.a1);g.uniform1i(u.a,0);g.uniform4f(u.yr,a.x,a.y,a.en,a.en*(a.tur?308/640:236/800));g.uniform3f(u.dn,a.aci,a.ayna,.18);g.uniform4f(u.sz,a.ev,a.gen,a.kar,0);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
  /* olta: tabandan ışığa kıvrılan şerit */
  {const[lx,ly]=s.isik,[bx,by]=s.taban,k=s.kal,B=[bx,by],E=[lx,ly],dx=lx-bx,dy=ly-by,m=Math.hypot(dx,dy)||1;const c1=[bx-dx*.10+s.egim*.25,by-Math.max(64,m*.62)],y0=[c1[0]-lx,c1[1]-ly],ym=Math.hypot(...y0)||1,c2=[lx+y0[0]/ym*m*.42-s.egim*.2,ly+y0[1]/ym*m*.42];
   const N=44,Q=[];for(let i=0;i<=N;i++){const t=i/N,a=1-t;Q.push([E[0]*a*a*a+3*c2[0]*a*a*t+3*c1[0]*a*t*t+B[0]*t*t*t,E[1]*a*a*a+3*c2[1]*a*a*t+3*c1[1]*a*t*t+B[1]*t*t*t])}
   const u0=[Q[0][0]-Q[1][0],Q[0][1]-Q[1][1]],ul=Math.hypot(...u0)||1;Q.unshift([Q[0][0]+u0[0]/ul*150*k,Q[0][1]+u0[1]/ul*150*k]);
   const V=[];let y=0;for(let i=0;i<Q.length;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],e=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...e)||1;if(i)y+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1])/k;const n=[-e[1]/l*128*k,e[0]/l*128*k];V.push(Q[i][0]+n[0],Q[i][1]+n[1],-128,y,Q[i][0]-n[0],Q[i][1]-n[1],128,y)}
   const u=ac(P.o);dk(0,D.ol);g.uniform1i(u.a,0);g.uniform2f(u.kk,s.sap,y);g.bindVertexArray(T.vo);g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.DYNAMIC_DRAW);g.drawArrays(g.TRIANGLE_STRIP,0,V.length/4);g.bindVertexArray(va)}
  g.blendFunc(g.ONE,g.ONE_MINUS_SRC_COLOR);ac(P.s);g.drawArrays(g.TRIANGLES,0,3);g.activeTexture(g.TEXTURE0)}};
return T})();
