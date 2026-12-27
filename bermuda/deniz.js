/* deniz.js: gece fırtınasında dalgalı deniz, akıntının götürdüğü işaret fişeği ve üstten bakan harita */
'use strict';
const BV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const BG=`float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s;}`;
/* f: fişek (x, y, z metre), fi: parlaklığı, gn: 0 gece – 1 gündüz, uf: ufkun yüksekliği (v), si: şimşeğin yumuşak parlaması */
const DF=`in vec2 v;out vec4 o;uniform vec2 en;uniform float t,gn,uf,fi,si;uniform vec3 f;${BG}
const float A=4.6;
float H(vec2 p,int n){float s=0.,w=1.,k=.135,hz=.98,ws=0.;for(int i=0;i<n;i++){float a=.9+1.25*sin(float(i)*2.39+.4);vec2 d=vec2(cos(a),sin(a));float x=dot(d,p)*k+t*hz,y=exp(sin(x)-1.);p-=d*y*cos(x)*w*.52/sqrt(k*5.);s+=y*w;ws+=w;w*=.775;k*=1.25;hz*=1.09;}return s/ws*A;}
vec3 gok(vec3 r){float y=max(r.y,0.);vec2 q=r.xz/(y+.13);float b=fb(q*.85+vec2(t*.035,-t*.02)),c=fb(q*2.1+b*1.6-t*.04);float n=smoothstep(.28,.86,b*.62+c*.5);
 vec3 g=mix(vec3(.030,.100,.135),vec3(.004,.016,.032),smoothstep(0.,.42,y));vec3 bl=mix(vec3(.052,.128,.158),vec3(.010,.030,.050),n);vec3 e=mix(g,bl,.85*smoothstep(0.,.06,y));e+=vec3(.05,.16,.19)*exp(-y*13.)*.42;
 vec3 d=mix(vec3(.36,.53,.58),vec3(.60,.72,.75),n)*(.70+.3*exp(-y*5.));e=mix(e,d,gn);
 e+=si*vec3(.34,.52,.60)*(1.-n*.8)*exp(-pow((r.x/max(r.z,.2)-.32)*2.3,2.))*exp(-y*3.2);return e;}
void main(){float as=en.x/en.y;vec3 ro=vec3(0.,6.6+.30*sin(t*.55),0.);vec3 r=normalize(vec3((v.x-.5)*as,uf-v.y+.006*sin(t*.43),.92));r.xy=mat2(cos(.018*sin(t*.5)),sin(.018*sin(t*.5)),-sin(.018*sin(t*.5)),cos(.018*sin(t*.5)))*r.xy;
 vec3 F=f-ro;float fd=length(F);vec3 fy=F/fd;float ds=1e4;vec3 c;vec3 ufk=gok(normalize(vec3(r.x,.012,r.z)));
 if(r.y<-.0008){float d=(A-ro.y)/r.y,m=-ro.y/r.y;vec3 p;for(int i=0;i<22;i++){p=ro+r*d;float q=p.y-H(p.xz,9);if(q<.004*d*.3)break;d+=max(q*.92,.004*d);if(d>m){d=m;break;}}
  p=ro+r*d;ds=d;float e=.012+d*.0035;int no=d<26.?22:d<80.?15:10;float h0=H(p.xz,no),hx=H(p.xz+vec2(e,0),no),hy=H(p.xz+vec2(0,e),no);vec3 n=normalize(vec3(h0-hx,e,h0-hy));n=normalize(mix(n,vec3(0,1,0),smoothstep(20.,260.,d)*.82));
  float fr=.02+.98*pow(1.-max(dot(n,-r),0.),5.);vec3 y=reflect(r,n);y.y=abs(y.y);float tp=h0/A;
  vec3 su=mix(vec3(.0005,.007,.013),vec3(.008,.105,.115),smoothstep(.28,.80,tp)*(.55+.45*max(0.,n.z*-1.+.4)));su=mix(su,mix(vec3(.02,.15,.18),vec3(.09,.38,.38),smoothstep(.3,.8,tp)),gn);
  c=su+gok(normalize(y))*fr*.95;
  /* köpük: tepelerde ve ardında damarlı izler */
  float kb=fb(p.xz*.9+vec2(t*.12,0.)),kd=min(abs(gu(p.xz*vec2(1.5,2.6)+kb*4.)-.5),abs(gu(p.xz*vec2(3.4,6.)-kb*5.+9.)-.5)*1.5)*2.6;float kp=smoothstep(.40,.74,tp+kb*.26-.06)*smoothstep(.50,.02,kd)*.8+smoothstep(.62,.82,tp+gu(p.xz*4.)*.16-.03)*(.45+.8*gu(p.xz*9.+t));kp*=exp(-d*.007);c=mix(c,mix(vec3(.20,.33,.37),vec3(.86,.93,.93),gn)+si*.10,clamp(kp,0.,.9)*(.62+.25*gn));
  c+=si*vec3(.10,.20,.24)*pow(max(dot(normalize(y),normalize(vec3(.30,.10,1.))),0.),5.);
  /* fişeğin kızıl ışığı */
  vec3 l=f+vec3(0.,.5,0.)-p;float l2=dot(l,l);l/=sqrt(l2);float dif=max(dot(n,l),0.)*(.6+.5*tp)/(1.+l2*.040),spe=pow(max(dot(y,l),0.),44.)*2.6/(1.+l2*.0035);c+=fi*vec3(1.,.145,.075)*(dif*.62+spe*.9+kp*dif*3.4);
  c=mix(c,ufk,1.-exp(-pow(d*.0056,1.35)));
 }else c=gok(r);
 /* fişek: can simidi, alev, duman ve sisteki hâle */
 vec3 X=normalize(cross(vec3(0,1,0),fy)),Y=cross(fy,X);float dk=dot(r,fy);vec2 q=vec2(dot(r,X),dot(r,Y))/max(dk,.01)*fd;float on=step(0.,dk)*smoothstep(-.5,.6,ds-fd+1.2);
 vec2 si2=vec2(q.x,(q.y+.22)*2.35);float R=length(si2);float hk=smoothstep(.05,.0,abs(R-.74)-.20);float se=step(.35,fract(atan(si2.y,si2.x)/6.2832*4.+.12));float bo=sqrt(max(0.,1.-pow((R-.74)/.22,2.)));vec3 sk=mix(vec3(.95,.90,.86),vec3(.95,.20,.08),se)*(.16+.62*bo*(.5+.5*smoothstep(-.8,.8,si2.y)))*(mix(.35,1.,gn)+fi*vec3(1.1,.42,.32));float ka=clamp((52.-fd)*.06,0.,1.);c=mix(c,sk,hk*on*ka*step(0.001,fi));
 vec2 u=q-vec2(0.,.34);float cb=smoothstep(.055,.03,abs(q.x))*step(-.2,q.y)*step(q.y,.34);c=mix(c,vec3(.35,.07,.04)*(.4+fi),cb*on*ka*fi);
 float ti=.86+.14*sin(t*21.)*sin(t*13.7);float ro2=length(u*vec2(1.,.62)-vec2(0.,.05));float cek=max(.035,fd*.0032);c+=fi*ti*on*(vec3(1.,.86,.74)*exp(-pow(ro2/(cek*2.1),2.))*2.6+vec3(1.,.20,.09)*exp(-ro2/(cek*8.))*1.25+vec3(1.,.42,.26)*(exp(-abs(q.y-.40)/(cek*.45))*exp(-abs(q.x)/(cek*11.))+exp(-abs(q.x)/(cek*.45))*exp(-abs(q.y-.40)/(cek*11.)))*.55);
 float yu=u.y,dx=u.x-yu*.55-(fb(vec2(yu*.8-t*.9,2.))-.5)*yu*1.1;float dm=smoothstep(0.,.5,yu)*exp(-yu*.30)*exp(-dx*dx/(.05+yu*yu*.09))*(.25+1.2*fb(vec2(u.x*1.3,yu*1.1-t*1.5)));c+=fi*dm*vec3(.62,.085,.05)*.25*exp(-yu*.18);
 float hl=max(dk,0.);c+=fi*ti*vec3(1.,.13,.07)*(.30*exp(-(1.-hl)*160.)+.10*exp(-(1.-hl)*16.));
 c=1.-exp(-c*mix(2.35,2.05,gn));c=pow(c,vec3(mix(1.02,.80,gn)));c*=1.-.34*pow(length((v-.5)*vec2(.9,1.05)),2.4)*2.;o=vec4(c+(h1(v*en+fract(t)*91.)-.5)*.018,1.);}`;
/* akıntının haritadaki yolu: d yüksekliğinde (0–1) x */
const AKC=[.528,.202,-.962,-3.307,-8.839,-12.937];
const akX=d=>{const q=d-.5;return AKC.reduceRight((s,c)=>s*q+c,0)};
/* üstten bakan harita: akıntının izleri, kaza yeri ve can simidinin yolu. ac: 0–1 açılma, bv: başlangıç, sv: simidin yeri (v), gz: arama halkası */
const HF=`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec2 uo,us,en;uniform float t,ac,bv,sv,gz,ka[6];${BG}
float ax(float d){float q=d-.5;return ka[0]+q*(ka[1]+q*(ka[2]+q*(ka[3]+q*(ka[4]+q*ka[5]))));}
void main(){vec2 u=uo+v*us;float A=.4615;vec2 p=vec2(u.x*A,u.y);vec3 c=texture(a,u).rgb;float l=dot(c,vec3(.3,.5,.2));
 float X=ax(u.y),dx=(u.x-X)*A,ge=.030+.012*sin(u.y*9.);float ic=exp(-dx*dx/(ge*ge));float de=smoothstep(.11,.05,c.r);
 float s1=gu(vec2(dx*230.+fb(vec2(dx*30.,u.y*8.+t*.25))*7.,u.y*13.+t*.85)),s2=gu(vec2(dx*110.+4.,u.y*7.+t*.55));float iz=smoothstep(.55,.95,s1)*.75+smoothstep(.45,.9,s2)*.45;
 c+=ic*de*(vec3(.02,.13,.17)+iz*vec3(.10,.42,.46));c+=de*smoothstep(.62,.95,gu(u*vec2(60.,150.)+t*.15))*.012;
 float px=1./en.y*us.y;/* bir pikselin haritadaki boyu */
 vec2 B=vec2(ax(bv)*A,bv),S=vec2(ax(sv)*A,sv);
 float on=step(sv,u.y)*step(u.y,bv);c+=on*vec3(1.,.20,.10)*(exp(-abs(dx)/(px*1.6))*.95+exp(-abs(dx)/(px*9.))*.30);
 float rb=length(p-B);vec3 bz=vec3(.86,.96,.96);c=mix(c,bz,smoothstep(px*1.6,px*.4,abs(rb-px*9.))*.95);c=mix(c,bz,smoothstep(px*3.4,px*2.2,rb));
 float dg=fract(t*.32);c+=gz*bz*smoothstep(px*1.8,0.,abs(rb-(px*12.+dg*.055)))*(1.-dg)*.8;
 float rs=length(p-S),nb=.8+.2*sin(t*3.2);c+=vec3(1.,.17,.09)*(exp(-rs/(px*13.))*1.0+exp(-rs/(px*42.))*.30)*nb;c=mix(c,vec3(1.,.93,.88),smoothstep(px*5.4,px*3.6,rs));
 float n=fb(v*vec2(en.x/en.y,1.)*3.6+vec2(t*.03,0.));float m=smoothstep(0.,.22,ac*1.3-n*1.05-.02);vec3 si=mix(vec3(.02,.075,.10),vec3(.16,.33,.38),n);float ke=m*(1.-smoothstep(.45,1.,ac));c=mix(c,si,ke);
 c*=1.-.30*pow(length((v-.5)*vec2(.9,1.05)),2.4)*2.;o=vec4(c+(h1(v*en+fract(t)*91.)-.5)*.014,1.)*m;}`;
/* Uçuş 19: uçaklar arkadan öne doğru sise karışır. k: her uçağın yitme payı */
const UF=`in vec2 v;out vec4 o;uniform sampler2D a,b,m;uniform vec2 uo,us,en;uniform float t;uniform vec4 k;${BG}
void main(){vec2 u=uo+v*us;float n=fb(u*vec2(7.,13.)+vec2(t*.10,-t*.03));vec2 q=vec2(clamp(u.x,.004,.996)*.25,u.y);vec4 M=vec4(texture(m,q).r,texture(m,q+vec2(.25,0.)).r,texture(m,q+vec2(.5,0.)).r,texture(m,q+vec2(.75,0.)).r);
 vec4 e=smoothstep(vec4(0.),vec4(.42),k*1.42-n*.98);float y=clamp(dot(M*e,vec4(1.)),0.,1.),z=clamp(dot(M*k*(1.-k)*4.,vec4(1.)),0.,1.);
 vec2 w=vec2(fb(u*vec2(16.,30.)+t*.2)-.5,0.)*.020*z;vec3 A=texture(a,u+w).rgb,B=texture(b,u).rgb;vec3 c=mix(A,B,y);
 float si=smoothstep(.38,.78,n)*exp(-pow((u.y-.42)/.15,2.));c=mix(c,vec3(.60,.79,.80),si*(.10+.34*z));o=vec4(c+(h1(v*en+fract(t)*61.)-.5)*.016,1.);}`;
/* sayfa geçişi: koyu bir dalga sayfayı yutar, içinde üçgen bir açıklık büyür ve yeni sayfa görünür */
const YUT=`void main(){float A=en.x/en.y,k=y>0.?1.-v.y:v.y;vec2 q=vec2(v.x*A,k);float s=smoothstep(0.,.52,p);float yk=mix(-.16,1.30,s);
 float eg=.075*sin(q.x*5.2+t*3.)+.030*sin(q.x*13.-t*5.)+(bul(q*4.+vec2(t*.9,0.))-.5)*.10;float d=yk-k+eg;
 vec2 e2=v+vec2(0.,(y>0.?-1.:1.)*.05*exp(-max(0.,-d)*14.))+(gur(q*7.+t*2.)-.5)*.018*exp(-max(0.,-d)*9.);vec3 c=texture(a,clamp(e2,0.,1.)).rgb*(1.-.45*exp(-max(0.,-d)*7.));
 float ic=smoothstep(0.,.006,d);float n=bul(q*vec2(6.,9.)+vec2(t*.6,-t*2.2)),n2=bul(q*vec2(17.,26.)+n*3.+vec2(0.,-t*3.));
 vec3 su=mix(vec3(.006,.030,.050),vec3(.02,.30,.34),exp(-max(d,0.)*4.5)*(.45+.9*n));float dm=smoothstep(.10,.0,abs(n2-.5))*smoothstep(.42,.70,n);su+=dm*vec3(.10,.24,.26);
 float kp=exp(-max(d,0.)*15.)*smoothstep(.36,.72,n2+gur(q*vec2(48.,70.)-t*vec2(0.,9.))*.16+exp(-max(d,0.)*55.)*.42);su=mix(su,mix(vec3(.30,.62,.64),vec3(.86,.96,.96),smoothstep(.30,.72,gur(q*vec2(26.,40.)+n*4.-t*vec2(0.,6.))*.6+n2*.6)),clamp(kp*1.05,0.,.94));c=mix(c,su,ic);
 /* üçgen açıklık */
 float r=smoothstep(.41,1.,p);r=r*r*1.75;vec2 u=vec2((v.x-.5)*A,v.y-.52)+(vec2(gur(q*6.+t*2.),gur(q*6.+9.-t*2.))-.5)*.05*(1.-r*.4);float td=max(u.y*1.,-u.y*.46+abs(u.x)*.888)-r*.5;float ek=1.-exp(-r*30.);
 float bo=smoothstep(.004,-.002,td)*step(.0001,r);float kn=exp(-abs(td)*34.)*ek;c+=ic*(1.-bo)*kn*(vec3(.30,.55,.55)*(.4+n2)+vec3(1.,.20,.10)*exp(-abs(td)*150.));
 float al=1.-bo;o=vec4(c*al,al);}`;
/* tek kare çizen ortak tuval. D: {ad: dosya}, ya: dikey kırpma, oran: resmin eni/boyu */
class Gor{constructor(c,D){this.c=c;this.D=D||{};this.P={};this.oz=2}
 async kur(){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return 0}try{const k=Object.keys(this.D),I=await Promise.all(k.map(n=>GL.yuk('bermuda/'+this.D[n])));this.T={};k.forEach((n,i)=>this.T[n]=GL.doku(g,I[i]))}catch(e){this.yok=1;return 0}this.va=g.createVertexArray();return this.iyi=1}
 prog(n,fs){if(this.iyi&&!this.P[n])this.P[n]=GL.prog(this.g,BV,fs)}
 boyut(M,ya=.5,I=.4615){if(!this.iyi)return;tuval(this.c,M,this.oz);const A=M.W/M.H;this.us=A>I?[1,I/A]:[A/I,1];this.uo=[(1-this.us[0])*.5,(1-this.us[1])*ya]}
 yer(x,y,M){return[(x-this.uo[0])/this.us[0]*M.W,(y-this.uo[1])/this.us[1]*M.H]}
 ciz(n,U={},ust){if(!this.iyi||!this.P[n])return;const g=this.g,{p,u}=this.P[n];g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.c.width,this.c.height);if(ust){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA)}else g.disable(g.BLEND);g.useProgram(p);g.bindVertexArray(this.va);let i=0;for(const k in this.T){if(!u[k])continue;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[k]);g.uniform1i(u[k],i++)}
  u.uo&&g.uniform2f(u.uo,...this.uo);u.us&&g.uniform2f(u.us,...this.us);u.en&&g.uniform2f(u.en,this.c.width,this.c.height);for(const k in U){if(!u[k])continue;const x=U[k];Array.isArray(x)?k==='ka'?g.uniform1fv(u[k],x):g[`uniform${x.length}f`](u[k],...x):g.uniform1f(u[k],x)}g.drawArrays(g.TRIANGLES,0,3)}
}
/* dalga yüksekliği: gölgelendiricideki H işlevinin aynısı (can simidi suyun üstünde kalsın) */
const dalgaH=(x,z,t,n=9)=>{let s=0,w=1,k=.135,hz=.98,ws=0;for(let i=0;i<n;i++){const a=.9+1.25*Math.sin(i*2.39+.4),dx=Math.cos(a),dz=Math.sin(a),q=(dx*x+dz*z)*k+t*hz,y=Math.exp(Math.sin(q)-1),e=y*Math.cos(q)*w*.52/Math.sqrt(k*5);x-=dx*e;z-=dz*e;s+=y*w;ws+=w;w*=.775;k*=1.25;hz*=1.09}return s/ws*4.6};
