/* sahne.js: kalıp, mürekkep topu, kâğıt ve baskı aletinin ışığı (WebGL) */
'use strict';
const SHN_ORT=`uniform vec2 en;uniform float olc,t;uniform vec2 isk;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.)+.15*gur(q*4.1+3.)+.08*gur(q*8.3+1.);}
const float EG=.28;
/* oda: solda bölmeli yüksek bir pencere, sağda küçük sıcak bir ışık */
float pn(float x,float a,float b,float k){return smoothstep(a-k,a+k,x)*(1.-smoothstep(b-k,b+k,x));}
vec3 cevre(vec3 r,float k){vec2 q=r.xy-vec2(-.42,-.30)-isk;q=mat2(.96,.28,-.28,.96)*q;float w=pn(q.x,-.30,.30,k)*pn(q.y,-.42,.42,k);float b=mix(1.,.12,exp(-pow(q.x/(.018+k*.35),2.))*(1.-min(1.,k*2.6)));b*=mix(1.,.12,exp(-pow((abs(q.y)-.14)/(.018+k*.35),2.))*(1.-min(1.,k*2.6)));
 float m=pn(length(r.xy-vec2(.72,.24)),-1.,.10,k*.8+.02);vec3 c=mix(vec3(.035,.045,.065),vec3(.16,.20,.27),smoothstep(.5,-.9,r.y));return c+w*b*vec3(2.5,2.85,3.3)+m*vec3(1.9,1.05,.45);}
vec3 yay(vec3 n){float a=max(0.,dot(n,normalize(vec3(-.48-isk.x,-.42-isk.y,.80))));return vec3(.17,.20,.25)*(.6+.4*n.z)+a*vec3(1.02,1.12,1.26)*.9+max(0.,dot(n,normalize(vec3(.7,.25,.45))))*vec3(.42,.25,.12);}
vec3 ton(vec3 c){c=max(vec3(0.),c);c=c*(2.2*c+.06)/(c*(2.1*c+.62)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
`;
const SHN_FS=SHN_ORT+`uniform sampler2D a1,a2,mu;uniform vec4 T,tp,go;uniform float Z,gk,gy,kar;out vec4 o;
/* mürekkep topu: gerilmiş deri yastık, tahta sap */
const vec3 EK=vec3(.10,.60,.79);
float yst(vec3 p,float R,out float mt){float h=dot(p,EK);vec3 q=p-EK*h;float r=length(q);
 float d1=(length(vec3(p.xy,p.z*1.16))-R)*.88;/* yastık */float bo=length(vec2(max(0.,r-R*(.30+.30*exp(-pow((h-R*.72)/(R*.22),2.)))),max(0.,abs(h-R*.86)-R*.20)))-R*.06;
 float k=h/R;float pr=.155+.045*sin(k*5.2+.5)+.05*exp(-pow((k-2.75)/.22,2.));float d2=max(r-R*pr,abs(h-R*1.95)-R*1.05);float hl=length(vec2(r-R*.33,h-R*1.02))-R*.05;
 float s=clamp(.5+.5*(bo-d1)/(R*.22),0.,1.);float d=mix(bo,d1,s)-R*.22*s*(1.-s);mt=0.;if(d2*.8<d){d=d2*.8;mt=1.;}if(hl<d){d=hl;mt=2.;}return d;}
void main(){vec2 p=vec2(gl_FragCoord.x,en.y*olc-gl_FragCoord.y)/olc;float Zr=Z;vec2 uv;float h=0.,z=1.;vec3 d;bool ic=false;
 /* kabartmaya eğik bakış */
 vec2 q0=(p-T.xy)/T.zw;if(q0.x>0.&&q0.x<1.&&q0.y>-.04&&q0.y<1.02){const int N=14;float o0=0.;for(int i=0;i<=N;i++){z=1.-float(i)/float(N);uv=(p+vec2(0.,EG*z*Zr)-T.xy)/T.zw;h=(uv.y<0.||uv.y>1.)?0.:textureLod(a1,uv,0.).b;if(h>=z){float a=h-z,b=o0;z+=(1./float(N))*a/max(a+b,1e-4);uv=(p+vec2(0.,EG*z*Zr)-T.xy)/T.zw;ic=uv.y>0.&&uv.y<1.;break;}o0=z-h;}}
 vec3 c;vec3 P;vec3 V=normalize(vec3(0.,EG,1.));vec2 ky=(p-en*vec2(.5,.45))/en.y;
 if(ic){d=textureLod(a1,uv,0.).rgb;h=d.b;vec3 m=textureLod(a2,uv,0.).rgb;vec2 s=uv*T.zw;vec3 n=vec3((d.rg*255.-127.5)/127.,0.);n.z=sqrt(max(.02,1.-dot(n.xy,n.xy)));P=vec3(T.xy+s,h*Zr);
  /* gölge */
  vec2 L=vec2(-.60-isk.x,-.52-isk.y);float g=1.;for(int i=1;i<=9;i++){float f=float(i)/9.;vec2 w=uv+L*f*Zr*.95/T.zw;float hh=textureLod(a1,w,0.).b;g=min(g,1.-smoothstep(.0,.16,hh-(h+f*.78+.015))*(1.-f*.45));}
  float ao=m.b;int ge=int(m.r*255./80.+.5);float rn=m.g;float ink=textureLod(mu,uv,0.).r;
  vec3 X=vec3(ky*1.9,0.);
  if(ge==0){/* kurşun */
   float ey=h>.9?1.:0.;vec2 ci=vec2(gur(s*vec2(.35,5.)+rn*90.),gur(s*vec2(6.,.4)+rn*50.))-.5;float le=bul(s*.09+rn*20.);n=normalize(n+vec3(ci.yx*(ey>.5?.10:.17)+(vec2(h1(vec2(rn,1.)),h1(vec2(rn,2.)))-.5)*.16+(gur(s*.6+rn*9.)-.5)*.10,0.));
   vec3 r=reflect(-V,n)+X;float k=.24+.12*le;float kr=smoothstep(.34,.70,bul(s*.16+40.+rn*3.));vec3 F=mix(vec3(.35,.395,.465)*(1.-.34*kr),vec3(.60,.645,.71),ey)*(.80+.34*le);c=F*(cevre(r,k)*mix(.42,.50,ey)*mix(.28,1.,g)+yay(n)*mix(.40,.30,ey)*mix(.42,1.,g));c+=vec3(.55,.62,.72)*ey*pow(max(0.,1.-n.z),1.2)*.6*max(0.,-n.x*.6-n.y*.6);
   /* mürekkep yalnız yüzde ve kenarında */
   float mk=smoothstep(.10,.32,ink+(gur(s*.8)-.5)*.20+(gur(s*3.)-.5)*.08)*smoothstep(.66,.86,h);float bul2=smoothstep(.6,1.,ink)*smoothstep(.40,.44,h)*smoothstep(.62,.80,bul(s*.12+3.))*.45;mk=max(mk,bul2);
   vec3 n2=normalize(vec3((d.rg*255.-127.5)/127.*.9,1.)+vec3((gur(s*1.1)-.5)*.055+(gur(s*.28)-.5)*.13,(gur(s*1.1+50.)-.5)*.055+(gur(s*.28+20.)-.5)*.13,0.));vec3 r2=reflect(-V,n2)+X*1.7+vec3(0.,.10,0.);float fr=.20+.5*pow(1.-max(0.,dot(n2,V)),4.);vec3 ck=vec3(.0065,.0075,.012)*yay(n2)+cevre(r2,.10)*fr*mix(.35,1.,g);c=mix(c,ck,mk);
  }else if(ge==1){float y=T.z*.5>0.&&(uv.y<.12||uv.y>.88)?1.:0.;vec2 w=y>.5?s:s.yx;float dl=bul(w*vec2(.03,.55)+rn*37.),ln=gur(w*vec2(.05,3.2)+rn*11.);n=normalize(n+vec3(0.,(ln-.5)*.25,0.)*(y>.5?1.:0.)+vec3((ln-.5)*.25,0.,0.)*(1.-y));vec3 al=mix(vec3(.085,.055,.042),vec3(.20,.135,.095),dl)*(.72+.45*ln);al*=1.-.6*smoothstep(.45,.8,bul(s*.06+rn*5.));c=al*yay(n)*mix(.35,1.,g)+cevre(reflect(-V,n)+X,.4)*.035*g;}
  else if(ge==2){float le=bul(s*.12),pa=gur(s*1.7);n=normalize(n+vec3(gur(s*.9)-.5,gur(s*.9+30.)-.5,0.)*.22);vec3 F=mix(vec3(.10,.12,.16),vec3(.17,.20,.25),le);c=F*(cevre(reflect(-V,n)+X,.26)*.45*mix(.3,1.,g)+yay(n)*.42*mix(.4,1.,g))*(.85+.3*pa);c=mix(c,vec3(.12,.06,.035)*yay(n),.35*smoothstep(.60,.8,bul(s*.07+60.)));}
  else c=vec3(.05,.055,.07)*yay(n)*g;
  c*=mix(.30,1.,ao);
 }else{/* taş tabla */
  P=vec3(p,0.);float a=bul(p*.018),b=bul(p*.11+9.),e=gur(p*1.6);vec3 n=normalize(vec3((gur(p*.7)-.5)*.10,(gur(p*.7+40.)-.5)*.10,1.));vec3 al=mix(vec3(.018,.028,.050),vec3(.048,.068,.108),a*.7+b*.45);al*=.86+.28*e;al=mix(al,vec3(.17,.19,.23),.5*smoothstep(.93,.99,gur(p*.85+77.)));al*=1.-.72*smoothstep(.60,.70,bul(p*.013+vec2(31.,5.)));/* eski mürekkep lekesi */
  c=al*yay(n)*1.05+cevre(reflect(-V,n)+vec3(ky*1.6,0.),.30)*.030*(.4+b);
  vec2 s=p-T.xy-T.zw*.5;vec2 qd=abs(s-vec2(9.,8.))-T.zw*.5;float sd=length(max(qd,0.))+min(max(qd.x,qd.y),0.);c*=mix(.20,1.,smoothstep(-10.,20.,sd));}
 /* kâğıdın gölgesi */
 if(gk>0.){vec2 m=(go.xy+go.zw)*.5,y=(go.zw-go.xy)*.5;vec2 qd=abs(P.xy-m-vec2(.45,.42)*gy)-y;float sd=length(max(qd,0.))+min(max(qd.x,qd.y),0.);c*=1.-gk*.72*(1.-smoothstep(-gy*.35-3.,gy*.45+5.,sd));}
 /* top */
 if(tp.w>0.){float R=tp.w;vec3 K=vec3(tp.xy,P.z*0.+Zr+tp.z+R*.62);vec2 gs=P.xy-K.xy-vec2(.35,.32)*(tp.z+4.);c*=1.-.72*(1.-smoothstep(R*.55,R*(1.10+tp.z*.012),length(gs)));vec2 hs=P.xy-K.xy-vec2(.42,1.15)*R*1.3;c*=1.-.35*(1.-smoothstep(R*.1,R*.62,length(hs*vec2(1.6,.62))));
  vec2 e=p-K.xy+vec2(0.,EG*K.z);if(abs(e.x)<R*1.25&&e.y>-R*1.5&&e.y<R*2.6){vec3 dr=-normalize(vec3(0.,-EG,1.));dr=-normalize(vec3(0.,EG,1.));vec3 ro=vec3(e.x,e.y+EG*0.,0.);/* z=0 düzlemindeki nokta */vec3 up=vec3(0.,EG,1.);ro=ro+up*R*3.2;float tt=0.,mt=0.,ds=1.,md=9.,mt0=0.;bool vu=false;for(int i=0;i<52;i++){vec3 x=ro+dr*tt;ds=yst(x,R,mt);if(ds<md){md=ds;mt0=tt;}if(ds<.12){vu=true;break;}tt+=ds*.88;if(tt>R*5.2)break;}float ort=vu?1.:clamp(1.-md/.8,0.,1.);vec3 c0=c;if(!vu){tt=mt0;yst(ro+dr*tt,R,mt);}
   if(ort>0.){vec3 x=ro+dr*tt;float mm;vec2 k=vec2(.6,0.);vec3 n=normalize(vec3(yst(x+k.xyy,R,mm)-yst(x-k.xyy,R,mm),yst(x+k.yxy,R,mm)-yst(x-k.yxy,R,mm),yst(x+k.yyx,R,mm)-yst(x-k.yyx,R,mm)));float hh=dot(x,EK)/R;vec3 rq=x-EK*hh*R;vec3 b1=normalize(cross(EK,vec3(1.,0.,0.))),b2=cross(EK,b1);float an=atan(dot(rq,b1),dot(rq,b2));
    float oc=clamp(.5+.5*n.z+.25,0.,1.);
    if(mt<.5){float kv=smoothstep(.30,.92,hh)*(1.-smoothstep(1.05,1.2,hh));float pa=an*13.+sin(an*3.)*1.1;float pl=sin(pa);vec3 tg=normalize(b1*cos(an)-b2*sin(an));n=normalize(n+tg*cos(pa)*kv*.55);vec2 s=vec2(an*R*.5,hh*R);float gr=gur(s*1.1)*.6+gur(s*2.9)*.4;n=normalize(n+(vec3(gur(s*1.6),gur(s*1.6+30.),.5)-.5)*.22);float mk=smoothstep(.52,.26,hh+(bul(vec2(an*2.2,hh*2.))-.5)*.36);
     vec3 al=mix(vec3(.060,.026,.024),vec3(.135,.060,.048),gr)*(1.-.70*kv*(.5-.5*pl));vec3 cd=al*yay(n)*oc+cevre(reflect(dr,n),.30)*.045*(.3+.7*gr);vec3 cm=vec3(.007,.008,.012)*yay(n)+cevre(reflect(dr,normalize(n+(vec3(gur(s*.5),gur(s*.5+9.),.5)-.5)*.2)),.07)*(.07+.16*pow(1.-max(0.,-dot(n,dr)),4.));c=mix(cd,cm,mk);}
    else if(mt<1.5){vec2 s=vec2(an*R*.16,hh*R);float ln=bul(s*vec2(1.7,.07)+3.),l2=gur(s*vec2(5.,.12));vec3 al=mix(vec3(.20,.095,.045),vec3(.42,.235,.115),ln)*(.8+.35*l2);al*=1.-.35*smoothstep(.06,.0,abs(fract(hh*1.0+.38)-.5));c=al*yay(n)*oc+cevre(reflect(dr,n),.13)*(.05+.14*pow(1.-max(0.,-dot(n,dr)),4.));}
    else{float ip=sin(an*34.+hh*60.);c=vec3(.42,.36,.27)*(.7+.3*ip)*yay(n);}
    c=mix(c0,c,ort);
   }}}
 c*=1.-.40*smoothstep(.35,.95,length((p-en*vec2(.5,.47))/en));c*=1.-kar;o=vec4(ton(c),1.);}`;
const KGT_VS=`layout(location=0)in vec2 k;uniform sampler2D sut;uniform vec4 yr;uniform vec3 bk;uniform vec2 en;out vec2 uv;out vec3 no;out float dz;
/* yr: sol, üst, en, boy · bk: ortası x,y ve uzaklık */
void main(){vec4 s=texelFetch(sut,ivec2(int(k.x*48.+.5),0),0);vec3 P=vec3(yr.x+s.x*yr.z,yr.y+k.y*yr.w,s.y*yr.z);no=vec3(-sin(s.z),0.,cos(s.z));uv=k;dz=P.z;float m=bk.z/(bk.z-P.z);vec2 q=bk.xy+(P.xy-bk.xy)*m;q.y-=.0*P.z;gl_Position=vec4(q.x/en.x*2.-1.,1.-q.y/en.y*2.,.5-P.z/4000.,1.);}`;
const KGT_FS=SHN_ORT+`uniform sampler2D on,ar;uniform float gl;in vec2 uv;in vec3 no;in float dz;out vec4 o;void main(){vec3 n=normalize(no);bool ust=n.z<0.;/* basılı yüz görünüyor */vec4 b=texture(on,vec2(1.-uv.x,uv.y)),d=ust?b:texture(ar,uv);if(!ust)d.rgb*=mix(vec3(1.),b.rgb/max(b.a,.01)/.93,.10*gl);if(ust)n=-n;float a=max(0.,dot(n,normalize(vec3(-.55,-.35,.76)))),ge=max(0.,-dot(n,normalize(vec3(-.55,-.35,.76))));float i=.50+.56*a/.86*.9+.12*ge;i=min(i,1.12);i=mix(1.,i,smoothstep(.0,.25,1.-n.z+.0)*.85+.15);o=vec4(d.rgb*i,d.a);}`;
/* baskı tablası, vida ve kol: ışın yürüyüşüyle çizilir */
const PRS_FS=SHN_ORT+`uniform vec4 pl;uniform float pz,ac,kb;uniform vec2 pr;out vec4 o;
float kt(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sl(vec3 p,float r,float h,float k){vec2 q=vec2(length(p.xy)-r,abs(p.z)-h)+k;return length(max(q,0.))+min(max(q.x,q.y),0.)-k;}
vec2 bi(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 alan(vec3 p){vec2 b=pl.zw;vec3 q=p-vec3(0.,0.,11.);vec2 r=vec2(kt(q,vec3(b,11.),4.),1.);vec2 u=abs(p.xy);
 r=bi(r,vec2(max(kt(q-vec3(0.,0.,9.),vec3(b-2.,9.),4.),-kt(vec3(u-b*.5-vec2(3.),p.z-28.),vec3(b*.5-vec2(15.),12.),7.)),1.));
 vec2 pe=u-b+11.;float bs=length(vec3(pe,(p.z-27.)*1.4))-6.;r=bi(r,vec2(bs,2.));
 r=bi(r,vec2(sl(p-vec3(0.,0.,34.),kb*.27,14.,4.),1.));r=bi(r,vec2(sl(p-vec3(0.,0.,50.),kb*.20,8.,3.),2.));
 float vi=.9*sin(p.z*1.25+atan(p.y,p.x));r=bi(r,vec2((sl(p-vec3(0.,0.,72.),kb*.115+vi,26.,1.))*.8,3.));r=bi(r,vec2(sl(p-vec3(0.,0.,96.),kb*.175,12.,4.),1.));r=bi(r,vec2(length(p-vec3(0.,0.,106.))-kb*.09,2.));
 vec2 d=vec2(cos(ac),sin(ac));vec3 k=vec3(dot(p.xy,d),dot(p.xy,vec2(-d.y,d.x)),p.z-96.);float L=pr.x;float x=clamp(k.x,-kb*.28,L*.52);r=bi(r,vec2(length(k-vec3(x,0.,0.))-4.6,2.));
 float g=k.x/L;float tr=6.6+2.8*sin(clamp((g-.5)/.5,0.,1.)*3.1)+1.6*smoothstep(.90,.96,g);float sp=max(length(k.yz)-tr,abs(k.x-L*.75)-L*.25);r=bi(r,vec2(sp*.85,4.));return r;}
void main(){vec2 p=vec2(gl_FragCoord.x,en.y*olc-gl_FragCoord.y)/olc-pl.xy;vec3 up=vec3(0.,EG,1.);float Zu=118.;vec2 e=p+vec2(0.,EG*pz);
 vec3 ro=vec3(e,0.)+up*Zu,dr=-normalize(up);float t0=0.;vec2 r;bool vu=false;float son=Zu*1.05;for(int i=0;i<64;i++){r=alan(ro+dr*t0);if(r.x<.2){vu=true;break;}t0+=r.x*.92;if(t0>son)break;}
 if(!vu){vec2 g=pz*vec2(.45,.42)+4.;vec2 qd=abs(p-g)-pl.zw;float sd=length(max(qd,0.))+min(max(qd.x,qd.y),0.);float a=.62*(1.-smoothstep(-6.-pz*.3,8.+pz*.7,sd));vec2 d=vec2(cos(ac),sin(ac)),w=p-vec2(.45,.42)*(pz+70.);float bx=dot(w,d),by=dot(w,vec2(-d.y,d.x));a=max(a,.34*(1.-smoothstep(3.,20.,length(vec2(bx-clamp(bx,0.,pr.x),by)))));o=vec4(0.,0.,0.,a);return;}
 vec3 x=ro+dr*t0;vec2 k=vec2(.5,0.);vec3 n=normalize(vec3(alan(x+k.xyy).x-alan(x-k.xyy).x,alan(x+k.yxy).x-alan(x-k.yxy).x,alan(x+k.yyx).x-alan(x-k.yyx).x));
 vec3 L=normalize(vec3(-.50,-.44,.75));float g=1.,s=3.;for(int i=0;i<14;i++){float h=alan(x+n*.8+L*s).x;g=min(g,.5+h*9./s);if(g<.02||x.z+L.z*s>118.)break;s+=clamp(h,2.5,16.);}g=clamp(g,0.,1.);float ao=clamp(.35+.65*alan(x+n*9.).x/9.,0.,1.);
 vec3 r2=reflect(dr,n)+vec3((p.xy)/en.y*1.1,0.);vec3 c;float le=bul(x.xy*.045+x.z*.03),pa=gur(x.xy*1.4+x.z);
 if(r.y<1.5){n=normalize(n+(vec3(gur(x.xy*.55+x.z),gur(x.xy*.55+30.+x.z),.5)-.5)*.20);vec3 F=mix(vec3(.040,.056,.080),vec3(.075,.098,.130),le);c=F*(cevre(r2,.22)*.62*mix(.25,1.,g)+yay(n)*.62*mix(.30,1.,g))*(.86+.28*pa);c=mix(c,vec3(.19,.09,.05)*yay(n)*mix(.4,1.,g),.28*smoothstep(.66,.80,bul(x.xy*.05+60.)));}
 else if(r.y<2.5){vec3 F=mix(vec3(.46,.50,.56),vec3(.62,.66,.71),le);c=F*(cevre(r2,.15)*.62*mix(.3,1.,g)+yay(n)*.26*mix(.4,1.,g));}
 else if(r.y<3.5){vec3 F=vec3(.50,.45,.38);c=F*(cevre(r2,.14)*.6*mix(.3,1.,g)+yay(n)*.24);}
 else{vec2 d=vec2(cos(ac),sin(ac));float a=dot(x.xy,d),b=dot(x.xy,vec2(-d.y,d.x));vec2 s2=vec2(a,b*1.3+(x.z-96.)*.7);float ln=bul(s2*vec2(.035,.8)),l2=gur(s2*vec2(.08,3.));vec3 al=mix(vec3(.26,.035,.03),vec3(.48,.085,.06),ln)*(.8+.35*l2);c=al*yay(n)*mix(.35,1.,g)+cevre(r2,.09)*(.055+.4*pow(1.-max(0.,-dot(n,dr)),4.))*mix(.4,1.,g);}
 c*=mix(.35,1.,ao);o=vec4(ton(c),1.);}`;
class Sahne{
  constructor(c){this.c=c}
  kur(){if(this.g||this.yok)return!!this.g;const g=GL.ac(this.c,{alpha:false,depth:true,preserveDrawingBuffer:true});if(!g){this.yok=1;return false}this.g=g;this.hazirla();this.c.addEventListener('webglcontextlost',e=>e.preventDefault());this.c.addEventListener('webglcontextrestored',()=>{this.hazirla();this.yenile?.()});return true}
  hazirla(){const g=this.g,tm='void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}';this.A=GL.prog(g,tm,SHN_FS);this.K=GL.prog(g,KGT_VS,KGT_FS);this.P=GL.prog(g,tm,PRS_FS);this.va=g.createVertexArray();this.vk=g.createVertexArray();g.bindVertexArray(this.vk);const V=[],n=48;for(let i=0;i<n;i++)V.push(i/n,0,i/n,1,(i+1)/n,0,(i+1)/n,0,i/n,1,(i+1)/n,1);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.kn=V.length/2;this.d={}}
  doku(ad,im,alfa){const g=this.g;if(this.d[ad])g.deleteTexture(this.d[ad]);this.d[ad]=GL.doku(g,im,{alfa})}
  murekkep(A,w,h){const g=this.g;let t=this.d.mu;if(!t){t=this.d.mu=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v)}g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,w,h,0,g.RED,g.UNSIGNED_BYTE,A);g.pixelStorei(g.UNPACK_ALIGNMENT,4)}
  boyut(W,H){const e=Math.min(devicePixelRatio||1,innerWidth>700?1.25:1.75);this.W=W;this.H=H;this.o=e;const a=Math.round(W*e),b=Math.round(H*e);if(this.c.width!==a||this.c.height!==b){this.c.width=a;this.c.height=b}}
  /* s: sahnenin o anki hâli */
  ciz(s){const g=this.g;if(!g||g.isContextLost()||!this.d.a1||!this.d.mu)return;const bag=(P,L)=>L.forEach(([n,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(P.u[n],i)}),or=u=>{g.uniform2f(u.en,this.W,this.H);g.uniform1f(u.olc,this.o);u.t&&g.uniform1f(u.t,s.t);u.isk&&g.uniform2f(u.isk,s.isk[0],s.isk[1])};
    g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.useProgram(this.A.p);let u=this.A.u;g.bindVertexArray(this.va);or(u);bag(this.A,[['a1',this.d.a1],['a2',this.d.a2],['mu',this.d.mu]]);g.uniform4f(u.T,...s.T);g.uniform4f(u.tp,...s.top);g.uniform4f(u.go,...s.go);g.uniform1f(u.gk,s.gk);g.uniform1f(u.gy,s.gy);g.uniform1f(u.Z,s.Z);g.uniform1f(u.kar,s.kar);g.drawArrays(g.TRIANGLES,0,3);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
    if(s.kagit&&this.d.on){const k=s.kagit;let t=this.d.sut;if(!t){t=this.d.sut=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST)}g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,49,1,0,g.RGBA,g.FLOAT,k.sut);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(this.K.p);u=this.K.u;g.bindVertexArray(this.vk);or(u);bag(this.K,[['sut',t],['on',this.d.on],['ar',this.d.ar]]);g.uniform4f(u.yr,...k.yr);g.uniform3f(u.bk,...k.bk);g.uniform1f(u.gl,k.iz);g.drawArrays(g.TRIANGLES,0,this.kn);g.disable(g.DEPTH_TEST)}
    if(s.pres){const p=s.pres;g.useProgram(this.P.p);u=this.P.u;g.bindVertexArray(this.va);or(u);g.uniform4f(u.pl,...p.pl);g.uniform1f(u.pz,p.z);g.uniform1f(u.ac,p.ac);g.uniform1f(u.kb,p.kb);g.uniform2f(u.pr,p.L,0);g.drawArrays(g.TRIANGLES,0,3)}}
}
