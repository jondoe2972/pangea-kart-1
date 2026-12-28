/* Yumruğu yakala: gerçek bir mantis karidesi, gerçek bir salyangoz ve gerçek bir deniz dibi fotoğrafından kurulan sahne.
   Sopa, fotoğraftan ayrılmış kendi parçasıdır; menteşesinden açılır. Kırık, kabarcık ve toz hesapla çizilir. */
'use strict';
class Yumruk{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;
  this.P=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D sh,so,ka,ki;uniform vec2 ek;
uniform vec3 cam;/* sol, üst, css başına piksel */uniform vec4 po;/* açı, sap boyu, baş boyu, en */uniform vec4 ot;/* atılma x,y · parçaların yere inişi · üst karartma */
uniform vec4 zu;/* değmeden sonra ms, toz, toz yarıçapı, saat */uniform vec4 gz;/* göz açıları, sarsıntı */uniform vec4 ka2;/* kabarcık yarıçapı, halka yarıçapı, halka gücü, çatlağın ulaştığı yer */
const vec2 BO=vec2(1400.,2906.),DE=vec2(430.,2200.),ME=vec2(465.,1375.),MS=vec2(135.,75.),EK=vec2(.0756,.99714);const vec4 KB=vec4(242.41,2080.24,651.79,364.58);const vec2 KC=vec2(.2878,.3286);
const vec2 CM[11]=vec2[11](vec2(.2881,.3408),vec2(.2814,.2459),vec2(.3377,.2914),vec2(.3267,.3795),vec2(.2836,.4153),vec2(.2286,.3532),vec2(.2413,.2874),vec2(.3843,.2658),vec2(.3666,.4537),vec2(.1802,.3816),vec2(.2194,.1988));
const vec4 YO[11]=vec4[11](vec4(-60.,-150.,1.9,0.),vec4(-20.,-215.,-2.4,0.),vec4(125.,-170.,2.2,0.),vec4(165.,-60.,-1.7,0.),vec4(40.,120.,1.5,0.),vec4(-170.,-30.,-2.1,0.),vec4(-150.,-130.,2.6,0.),vec4(210.,-150.,-2.0,.44),vec4(120.,95.,1.6,.44),vec4(-215.,40.,-1.9,.44),vec4(-120.,-215.,2.3,.44));
const vec2 YE[11]=vec2[11](vec2(120.,2345.),vec2(180.,2462.),vec2(318.,2492.),vec2(560.,2500.),vec2(430.,2478.),vec2(70.,2420.),vec2(215.,2378.),vec2(720.,2462.),vec2(470.,2560.),vec2(150.,2540.),vec2(20.,2330.));
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bu(vec2 q){return .5*gu(q)+.27*gu(q*2.03+7.)+.15*gu(q*4.1+3.)+.08*gu(q*8.3+1.);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
vec2 don(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(p.x*c+p.y*s,-p.x*s+p.y*c);}
vec2 goz(vec2 p,vec2 m,float a){vec2 d=p-m;float r=length(d);if(r>126.)return p;return m+don(d,a*(1.-S(84.,124.,r)));}
int no(vec2 q){if(any(lessThan(q,vec2(.002)))||any(greaterThan(q,vec2(.998))))return 0;return int(texelFetch(ki,ivec2(q*vec2(textureSize(ki,0))),0).b*255.+.5)/20;}
vec2 sopaU(vec2 p){vec2 d=don(p-ME-ot.xy,po.x);vec2 di=vec2(EK.y,-EK.x);float a=dot(d,EK),c=dot(d,di);
 float L=330.,e=L*po.y,sm=S(e-60.,e+60.,a);float A=a<0.?a:a<e?a/po.y:L+(a-e)/po.z;float w=mix(mix(1.,po.w,S(0.,140.,a)),po.z,sm);return(MS+EK*A+di*(c/w))/vec2(360.,720.);}
vec4 kabuk(vec2 p){float u=zu.x;vec2 q=(p-KB.xy-vec2(3.,9.)*(1.-exp(-max(u,0.)*3.)))/KB.zw;if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))return vec4(0.);
 vec4 k=texture(ka,q);if(u<=0.)return k;vec4 r=texture(ki,q);float gor=S(0.,.05,ka2.w-r.g);
 k.rgb=mix(k.rgb,k.rgb*vec3(.10,.07,.06),r.r*gor);float r2=texture(ki,q+vec2(.0035,.006)).r;k.rgb+=vec3(.42,.36,.30)*max(0.,r2-r.r)*gor*.8;
 int n=no(q);if(n>0&&u>YO[n-1].w+.02){float x=h1(floor(q*vec2(90.,50.)));vec3 ic=vec3(.17,.075,.055)*(.7+.6*bu(q*vec2(60.,34.)));
  int a=no(q-vec2(.013,.024)),b=no(q+vec2(.010,.020));bool ya=a==0||u<=YO[max(a,1)-1].w+.02,yb=b==0||u<=YO[max(b,1)-1].w+.02;if(ya)ic*=.42;if(yb)ic=mix(vec3(.93,.74,.52),vec3(1.,.93,.82),bu(q*vec2(160.,90.)))*.92;k.rgb=ic;}
 return k;}
vec4 parca(vec2 p,out float gl){vec4 r=vec4(0.);gl=0.;float u=zu.x;if(u<=.02)return r;
 for(int i=0;i<11;i++){float y=u-YO[i].w;if(y<=.02)continue;y-=.02;vec2 m=KB.xy+CM[i]*KB.zw;float h=1.-exp(-y/.95);vec2 g=m+YO[i].xy*h;g=mix(g,YE[i],ot.z);float a=YO[i].z*(1.-exp(-y/1.5))+ot.z*YO[i].z*.6,b=1.+.38*h*(1.-ot.z);
  vec2 d=p-g;if(dot(d,d)>9000.)continue;vec2 q=(m+don(d,a)/b-KB.xy)/KB.zw;
  if(no(q)==i+1){float si=sin(a*2.3)*.5+.5;vec3 c=texture(ka,q).rgb*(.72+.5*si);r=vec4(c,1.);}
  vec2 e=p-g-mix(vec2(26.,40.),vec2(6.,8.),ot.z);q=(m+don(e,a)/b-KB.xy)/KB.zw;if(no(q)==i+1)gl=max(gl,mix(.16,.5,ot.z));}
 return r;}
const vec3 KU[9]=vec3[9](vec3(0.,0.,.66),vec3(-.50,-.20,.40),vec3(.46,-.32,.44),vec3(.34,.30,.34),vec3(-.36,.30,.42),vec3(.04,-.54,.36),vec3(.82,.06,.22),vec3(-.84,.10,.18),vec3(-.10,.58,.24));
float kab(vec2 p){float R=ka2.x,s=0.;vec2 d=(p-DE-vec2(4.,-10.))/R;d+=.20*(vec2(gu(p/34.),gu(p/34.+9.))-.5)+.09*(vec2(gu(p/11.),gu(p/11.+9.))-.5);for(int i=0;i<9;i++){float r=length(d-KU[i].xy)/KU[i].z;s+=exp(-r*r*2.6);}return s;}
/* köpük: üç boy minik kabarcık */
vec3 kopuk(vec2 p,float ke){vec3 c=vec3(0.);float t=0.;for(int i=0;i<3;i++){float b=i==0?30.:i==1?17.:9.;vec2 g=p/b+float(i)*5.3;vec2 id=floor(g);for(int j=0;j<4;j++){vec2 k=id+vec2(j&1,j>>1)-step(fract(g),vec2(.5));vec2 m=k+.5+.32*(vec2(h1(k+3.),h1(k+8.))-.5)*2.;float r=.30+.24*h1(k+5.);vec2 d=(g-m)/r;float l=length(d);if(l<1.){float kn=S(.55,1.,l);float is=S(.5,.0,length(d-vec2(-.42,-.46)));float w=.55+.45*h1(k+1.);c+=(mix(vec3(.62,.70,.70),vec3(.97,1.,1.),kn*.75+is)*w+is*.4)*(i==0?1.:.8);t+=w*(i==0?1.:.8);}}}return t>0.?c/t:vec3(.80,.87,.87);}
void main(){vec2 p=cam.xy+vec2(v.x,1.-v.y)*ek*cam.z+gz.zw;float u=zu.x;
 /* çöken kabarcığın su içinde yaptığı bükülme */
 vec2 dr=p-DE;float rr=length(dr);if(ka2.z>.001){float x=(rr-ka2.y)/34.;p+=dr/max(rr,1.)*ka2.z*30.*x*exp(-x*x);}
 float kh=0.,ks=0.;vec2 kn=vec2(0.);if(ka2.x>2.&&rr<ka2.x*1.7){float a=kab(p),e=3.;kn=vec2(kab(p+vec2(e,0.))-a,kab(p+vec2(0.,e))-a)*ka2.x/e*.55;kh=S(.32,.37,a);ks=a;kn*=exp(-max(a-.3,0.)*1.5);p+=kn*min(ka2.x*.30,26.)*kh;}
 vec2 z=goz(goz(p,vec2(574.,984.),gz.x),vec2(810.,1004.),gz.y);vec3 c=texture(sh,z/BO).rgb;
 /* sopanın gölgesi */
 float uz=clamp((2200.-(ME.y+ot.y+330.*po.y+245.*po.z))/500.,0.,1.);float sg=textureLod(so,sopaU(p-mix(vec2(16.,20.),vec2(70.,150.),uz)),4.5).a*.42;c*=1.-sg*.7*S(1900.,2060.,p.y);
 vec4 k=kabuk(p);c=mix(c,k.rgb*(1.-sg),k.a);
 float gl;vec4 pr=parca(p,gl);c*=1.-gl;
 vec2 su=sopaU(p);vec4 s=vec4(0.);if(all(greaterThan(su,vec2(0.)))&&all(lessThan(su,vec2(1.)))){s=texture(so,su);s.a*=S(.10,.17,su.y);}c=mix(c,s.rgb,s.a);
 c=mix(c,pr.rgb,pr.a);
 if(kh>0.){float ke=clamp(1.-(ks-.33)/.75,0.,1.);vec2 f=cam.xy+vec2(v.x,1.-v.y)*ek*cam.z-DE;vec3 kp=kopuk(f*(168./max(ka2.x,30.))+40.,ke);float is=dot(normalize(vec3(-kn*1.3,1.)),normalize(vec3(-.45,-.65,.62)));kp*=.70+.42*is;float sut=S(.25,.7,bu(f/46.+7.));c=mix(c,kp,kh*clamp(.62+.34*ke+.25*sut,0.,.97));c+=kh*.55*pow(max(is,0.),18.)*(.4+.6*sut);}
 /* çöküşten kalan minik kabarcıklar */
 float mk=S(.40,.50,u)*(1.-S(2.2,4.5,u));if(mk>0.){vec2 g=(p-DE)/(1.+.35*min(u,4.));for(int i=0;i<2;i++){float b=i==0?15.:26.;vec2 id=floor(g/b);vec2 m=.25+.5*vec2(h1(id+3.),h1(id+8.));float r=.07+.20*h1(id+5.);float x=length(fract(g/b)-m);float w=step(h1(id+float(i)*11.),.62*exp(-dot(id*b,id*b)/9000.));c=mix(c,vec3(.93,.98,1.),w*mk*(S(r,r*.55,x)*.35+S(.05,.0,abs(x-r))*.6));}}
 /* toz bulutu */
 if(zu.y>0.){vec2 q=(p-vec2(430.,2330.))*vec2(1.,1.35);float r=length(q)/max(zu.z,1.);float T=zu.w;float n=bu(p/150.+vec2(T*.05,-T*.09)+bu(p/70.-T*.06)*.9);float d=S(1.15,.15,r+.55*(1.-n)-.25)*S(.22,.75,n+.35*(1.-r));vec3 t=vec3(.70,.645,.545)*(.78+.5*bu(p/60.+T*.04));c=mix(c,t,clamp(d*zu.y,0.,.9));
  vec2 g=q/(1.+zu.z*.004);vec2 id=floor(g/13.);float w=step(h1(id+1.),.30*exp(-r*r*1.6)*zu.y);float x=length(fract(g/13.)-.3-.4*vec2(h1(id+4.),h1(id+6.)));c=mix(c,vec3(.86,.80,.70)*(.6+.5*h1(id+2.)),w*S(.20,.10,x));}
 /* su: ışık oynaması, havada asılı tanecikler */
 float T=zu.w;float ca=gu(p/190.+vec2(T*.13,T*.07))+gu(p/120.-vec2(T*.10,-T*.12));ca=pow(1.-abs(ca-1.),6.);c*=.965+.17*ca;
 for(int i=0;i<2;i++){float b=i==0?210.:330.;vec2 q=p/b+vec2(T*.012,-T*.02)*float(i+1);vec2 id=floor(q);float x=length(fract(q)-.2-.6*vec2(h1(id+2.),h1(id+5.)))*b;c+=vec3(.30,.33,.30)*S(3.5+3.*h1(id),0.,x)*step(h1(id+9.),.45);}
 float y=1.-v.y;c=mix(c,c*vec3(.36,.22,.23)+vec3(.035,.004,.01),ot.w*S(.36,.0,y)*.92);c*=1.-.40*S(.80,1.,y);
 c+=(h1(p+fract(T)*91.)-.5)*.018;o=vec4(clamp(c,0.,1.),1.);}`);this.va=g.createVertexArray()}
 async yukle(){const g=this.g,I=await Promise.all(['sahne','sopa','kabuk','kirik'].map(a=>GL.yuk('mantis/'+a+'.avif')));this.D=I.map((i,n)=>GL.doku(g,i,{mip:n===1||n===2}));g.bindTexture(g.TEXTURE_2D,this.D[3]);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)}
 ciz(k){const g=this.g,u=this.P.u;if(!g||g.isContextLost()||!this.D)return;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);
  this.D.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});g.uniform1i(u.sh,0);g.uniform1i(u.so,1);g.uniform1i(u.ka,2);g.uniform1i(u.ki,3);
  g.uniform2f(u.ek,k.W,k.H);g.uniform3f(u.cam,...k.cam);for(const n of['po','ot','zu','gz','ka2'])g.uniform4f(u[n],...k[n]);g.drawArrays(g.TRIANGLES,0,3)}
}
