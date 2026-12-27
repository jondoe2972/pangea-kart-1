/* cark.js: çömlekçi çarkında dönen ıslak kil. Profil halkalardan kurulur, kilin hacmi korunur; ışık ön süzülmüş ortam resminden gelir. */
'use strict';
class Cark{
constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,antialias:true,preserveDrawingBuffer:false});if(!this.g)return;const g=this.g;this.N=72;this.NP=200;this.NT=144;this.hazir=0;this.bastan();
 const ORT=`uniform sampler2D is,ig;uniform float gun;vec3 kod(vec3 c){return c*c*c*12.;}
vec3 ort(vec3 d,float k){vec2 u=vec2(atan(d.z,d.x)/6.28318530718+.5+.5,acos(clamp(d.y,-1.,1.))/3.14159265);u.y=(clamp(u.y,.004,.996)+k)/4.;vec3 a=kod(textureLod(is,u,0.).rgb),b=kod(textureLod(ig,u,0.).rgb);return mix(a,b,gun);}
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
/* açıda kapanan gürültü: a 0..1, n tam sayı */
float hal(float a,float n,float y){a=fract(a)*n;float i=floor(a),f=fract(a);f=f*f*(3.-2.*f);float j=mod(i+1.,n),Y=floor(y),e=fract(y);e=e*e*(3.-2.*e);return mix(mix(h1(vec2(i,Y)),h1(vec2(j,Y)),f),mix(h1(vec2(i,Y+1.)),h1(vec2(j,Y+1.)),f),e);}
vec3 ton(vec3 c){c*=1.12;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
uniform sampler2D pr;uniform float bo;uniform vec3 gd;
/* kabın güneşi kesmesi */
float golge(vec3 q){float s=1.;for(int i=1;i<26;i++){float t=float(i)*.085;vec3 k=q+gd*t;if(k.y>bo)break;float r=texelFetch(pr,ivec2(clamp(k.y/bo,0.,1.)*63.,2),0).r;s=min(s,clamp(.5+(length(k.xz)-r)/(.03+t*.09),0.,1.));}return s;}
`;this.ORT=ORT;
 const V=`uniform sampler2D pr;uniform mat4 vp;uniform float don,ay;uniform vec4 pa;out vec3 P,N,T;out vec3 S;
vec3 yer(int i,float a){vec4 q=texelFetch(pr,ivec2(clamp(i,0,${this.NP-1}),0),0);float d=mod(a-pa.x+9.42477796,6.28318530718)-3.14159265;float e=q.w<.5?1.:.55;float r=q.x-pa.z*e*exp(-d*d/.09-pow((q.y-pa.y)/.085,2.))+pa.z*.35*e*exp(-pow((abs(d)-.42)/.2,2.)-pow((q.y-pa.y)/.1,2.));
 r*=1.+.0065*sin(a+don)*pa.w;return vec3(r*cos(a)+.008*cos(don)*pa.w*q.y,q.y,r*sin(a)-.008*sin(don)*pa.w*q.y);}
void main(){int i=gl_VertexID%${this.NP},j=gl_VertexID/${this.NP};float a=float(j)/${this.NT}.*6.28318530718;vec3 p=yer(i,a);vec3 t=yer(i+1,a)-yer(i-1,a),b=yer(i,a+.02)-yer(i,a-.02);
 if(dot(b,b)<1e-7)b=vec3(-sin(a),0.,cos(a));vec3 n=normalize(cross(t,b));vec4 q=texelFetch(pr,ivec2(i,0),0),w=texelFetch(pr,ivec2(i,1),0);
 P=p;N=n;T=normalize(t);S=vec3(q.z,a/6.28318530718,q.w);P.y=p.y;vec3 k=p;k.y*=ay;gl_Position=vp*vec4(k,1.);}`;
 this.kap=GL.prog(g,V,ORT+`in vec3 P,N,T,S;out vec4 o;uniform vec3 goz;uniform float don,hiz,su,ay,disR,tt;uniform vec4 pa;uniform vec2 ku;
void main(){if(ay<0.){vec3 q=vec3(P.x,-P.y,P.z);vec3 d=q-goz;float t=-goz.y/d.y;if(length((goz+d*t).xz)>disR)discard;}
 vec3 V=normalize(goz-P);vec3 n=normalize(N);if(ay<0.)V=normalize(vec3(goz.x,-goz.y,goz.z)-P);
 vec3 t=normalize(T-n*dot(T,n)),b=cross(n,t);float ic=S.z;float a=S.y+don/6.28318530718;float s=S.x;
 vec4 iz=texelFetch(pr,ivec2(clamp(s,0.,1.)*63.,1),0);float px=fwidth(s)+1e-5;float bul=1./(1.+hiz*.55);
 /* parmak halkaları (sarmal), ince çizgiler, sulu çamur */
 float f1=15.,g1=sin(6.28318*(s*f1+a)+gur(vec2(s*9.,3.))*2.6),k1=cos(6.28318*(s*f1+a)+gur(vec2(s*9.,3.))*2.6)*f1*6.28;
 float f2=44.,k2=cos(6.28318*(s*f2+a*2.)+gur(vec2(s*21.,8.))*4.)*f2*6.28;
 float sol=clamp(1.-px*f2*2.,0.,1.);
 float A=.00085+.0020*iz.x;float dh=k1*A+k2*A*.16*sol;
 float e=.0022;float L1=hal(a,5.,s*150.),L1b=hal(a,5.,(s+e)*150.);float L2=hal(a,9.,s*420.),L2b=hal(a,9.,(s+e)*420.);float s1=clamp(1.-px*150.,0.,1.),s2=clamp(1.-px*420.,0.,1.);
 dh+=((L1b-L1)*.0013*s1+(L2b-L2)*.0007*s2)/e*(.55+.45*su);
 float M=hal(a,7.,s*11.+2.),M2=hal(a,23.,s*46.);float ag=(hal(a+.004,60.,s*90.)-hal(a-.004,60.,s*90.))*.05*bul*(.4+.6*(1.-su));
 vec3 m=normalize(n-t*dh*.42-b*ag);
 float nv=clamp(dot(m,V),0.,1.);
 /* renk: ıslakken koyu gri-mavi, kuruyunca açık */
 float yas=clamp(su+.32*(M-.5)*(su*(1.-su))*4.,0.,1.);
 vec3 isl=vec3(.142,.170,.187),kur=vec3(.31,.315,.30);vec3 al=mix(kur,isl,yas);al*=.86+.17*L1*s1+.12*M+.10*(M2-.5)*(.4+.6*bul);
 al=mix(al,al*vec3(1.17,1.15,1.11),smoothstep(.55,.9,L1*M*1.7)*.8);al*=1.-.10*smoothstep(.0,1.,-g1)*(.4+iz.x);
 al*=1.-.22*(1.-su)*smoothstep(.72,.95,hal(a,90.,s*130.))*.7;
 /* kapanma */
 float ac=ku.x;float ao=1.;if(ic>.5){float d=max(bo-P.y,0.);ao=1./(1.+pow(d/max(ac,.05)*1.15,1.5));}else{ao=mix(1.,.46,exp(-P.y*5.)*clamp(.75-m.y,0.,1.));ao*=mix(1.,.62,exp(-P.y*22.));}
 vec3 E=ort(m,3.);float asg=clamp(.5-.5*m.y,0.,1.);E=mix(E,vec3(.21,.22,.22)*(1.+gun*1.6),asg*exp(-P.y*.9)*.8);
 vec3 c=al*E*ao*mix(1.62,1.05,gun);
 float sg=1.;if(gun>.001){sg=ic>.5?smoothstep(-.25,.05,P.y-bo+length(P.xz+gd.xz*ac)*0.+dot(normalize(P.xz+1e-4),gd.xz)*ac*.75):1.;c+=al*vec3(1.,.90,.74)*1.75*gun*max(dot(m,gd),0.)*sg*(ic>.5?1.:smoothstep(-.02,.12,dot(n,gd)));}
 /* su filmi */
 vec3 R=reflect(-V,m);float ince=smoothstep(.36,.72,.55*M+.45*L1)*yas;float F=.028+.72*pow(1.-nv,5.);
 vec3 y1=ort(R,1.),y0=ort(R,0.),y2=ort(R,2.);float uf=smoothstep(-.35,.15,R.y);
 vec3 sp=mix(y1,mix(y0,y1,.25),ince)*mix(.35,1.,uf);sp=mix(y2*.55,sp,yas);c+=sp*F*mix(.35,2.05,yas)*ao*mix(1.,.45+.95*L1,yas);
 float dud=smoothstep(.02,.0,abs(P.y-bo)*1.);c*=1.+.07*dud*su;
 /* parmağın değdiği yer daha sulu */
 float dd=mod(S.y*6.28318530718-pa.x+9.42477796,6.28318530718)-3.14159265;float pk=exp(-dd*dd/.35-pow((P.y-pa.y)/.06,2.))*clamp(pa.z*16.,0.,1.);c*=1.-.16*pk;c+=y0*F*pk*1.2;
 if(ay<0.)o=vec4(sqrt(min(c,vec3(4.))/4.),1.);else o=vec4(ton(c)+(h1(gl_FragCoord.xy+tt*61.)-.5)*.012,1.);}`);
 this.zem=GL.prog(g,'out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,.9999,1.);}',ORT+`in vec2 v;out vec4 o;uniform vec3 goz;uniform mat4 ters;uniform sampler2D yan,arka,tah;uniform vec2 bg;uniform float don,hiz,su,disR,tt,en;
vec3 arkaplan(vec3 d){vec3 b=vec3(0.);for(int i=0;i<7;i++){float a=float(i)*2.4,r=sqrt(float(i)/7.)*.045;vec3 k=normalize(d+vec3(cos(a)*r,sin(a)*r,0.));b+=kod(textureLod(is,vec2(atan(k.z,k.x)/6.28318530718+1.,(acos(clamp(k.y,-1.,1.))/3.14159265)*.25),0.).rgb);}return b/7.;}
void main(){vec4 q=ters*vec4(v*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w-goz);float t=-goz.y/d.y;vec3 P=goz+d*t;float r=length(P.xz);
 vec3 da=d;da.xz=mat2(cos(bg.x),sin(bg.x),-sin(bg.x),cos(bg.x))*da.xz;da.y+=bg.y;
 vec3 c1=vec3(0.);float ky=0.;
 if(gun<.999){
  c1=min(arkaplan(normalize(da)),vec3(1.9))*vec3(.40,.45,.49)+vec3(.030,.040,.047);c1*=mix(.34,1.,smoothstep(.12,.62,v.y));
  /* çark tablası: üst yüz ve kalın ahşap kenar */
  float th=.17;float A=dot(d.xz,d.xz),B=dot(goz.xz,d.xz),C=dot(goz.xz,goz.xz)-disR*disR,D=B*B-A*C;float kes=fwidth(r);
  if(D>0.){float te=(-B-sqrt(D))/A;vec3 k=goz+d*te;if(k.y<0.&&k.y>-th){float a=atan(k.z,k.x)/6.28318530718+don/6.28318530718;vec3 n=vec3(k.x/disR,0.,k.z/disR);n.y=.5*smoothstep(-.03,0.,k.y)-.5*smoothstep(-th+.03,-th,k.y);n=normalize(n);
    float w=hal(a,70.,k.y*34.),w2=hal(a,300.,k.y*90.);vec3 al=mix(vec3(.062,.038,.026),vec3(.13,.082,.052),w*.7+w2*.3*.6);float sl=smoothstep(.45,.75,hal(a,26.,k.y*3.+.7)+.35*smoothstep(-th*.7,0.,k.y));al=mix(al,vec3(.20,.225,.235),sl*.75);
    float nv=max(dot(n,-d),0.);vec3 R=reflect(d,n);c1=al*ort(n,3.)*1.5+ort(R,1.)*(.03+.5*pow(1.-nv,5.))*(.4+.9*sl);c1*=smoothstep(-th-.0,-th+.05,k.y)*.8+.2;}
   else if(t<te&&t>0.||r<disR){}}
  if(t>0.&&r<disR){float a=atan(P.z,P.x)/6.28318530718+don/6.28318530718;float bul=1./(1.+hiz*.8);
   float e=.004,R1=gur(vec2(r*46.,1.))*.6+gur(vec2(r*131.,5.))*.4,R2=gur(vec2((r+e)*46.,1.))*.6+gur(vec2((r+e)*131.,5.))*.4;float yb=hal(a,12.,r*18.),yb2=hal(a,48.,r*40.);
   float cam=smoothstep(1.36,.80,r+.30*(yb-.5)*(.5+bul)+.16*(R1-.5))*.95+.05;
   vec3 tah1=mix(vec3(.060,.038,.027),vec3(.125,.082,.055),gur(vec2(r*70.,2.))*.6+.4*hal(a,120.,r*9.)*bul);
   vec3 al=mix(tah1,mix(vec3(.135,.158,.172),vec3(.30,.335,.355),R1*R1*1.5),clamp(cam*(.62+.6*R1),0.,1.));al*=.88+.24*(yb2-.5)*bul+.12;
   vec3 nn=normalize(vec3(P.x/r,0.,P.z/r)*-(R2-R1)/e*.0062*cam+vec3(0.,1.,0.));
   float kr=texelFetch(pr,ivec2(1,2),0).r;float x=max(r-kr,0.);float ao=1.-.62*exp(-x*7.)-.24*exp(-x*2.2);
   vec3 R=reflect(d,nn);float nv=max(dot(nn,-d),0.);float F=.035+.62*pow(1.-nv,5.);
   vec2 uy=v+vec2(nn.x,nn.z)*.10;vec4 y=textureLod(yan,uy,1.4+1.4*(1.-cam));vec3 yk=y.rgb*y.rgb*4.;
   vec3 e1=mix(ort(R,2.),ort(R,1.),cam)*(1.-.35*exp(-x*2.));vec3 sp=mix(e1,yk*1.05,y.a);
   vec3 k=al*ort(vec3(0.,1.,0.),3.)*1.5*ao+sp*F*(.55+.55*cam)*mix(.5,1.,ao);
   k*=1.-.5*smoothstep(.012,.0,abs(x-.004));ky=smoothstep(disR,disR-kes*1.5,r);c1=mix(c1,k,ky);}
 }
 vec3 c2=vec3(0.);
 if(gun>.001){vec2 u=vec2((v.x-.5)*min(en/.46,1.)*1.+.5,1.-v.y);u.y=(u.y-.5)*max(1.,.46/en)*min(1.,.46/en+.0)+.5;
  vec3 a=texture(arka,vec2((v.x-.5)*min(1.,en/.46)+.5,(1.-v.y-.5)*min(1.,.46/en)+.5)).rgb;c2=pow(a,vec3(2.2))*vec3(.74,.70,.66);
  float kz=-1.25;if(t>0.&&P.z>kz){vec2 w=vec2(P.x*.30+.31,P.z*.30+.12);vec3 al=pow(texture(tah,w).rgb,vec3(2.2));float yan0=gur(vec2(P.x*3.,P.z*1.2));al*=1.35;
   float s=golge(vec3(P.x,.002,P.z));float kr=texelFetch(pr,ivec2(1,2),0).r;float x=max(r-kr,0.);float ao=1.-.72*exp(-x*9.)-.18*exp(-x*2.5);
   float l=dot(texture(tah,w+vec2(.0016,.0)).rgb-texture(tah,w-vec2(.0016,.0)).rgb,vec3(1.));vec3 k=al*(ort(normalize(vec3(-l*.8,1.,0.)),3.)*.95*ao+vec3(1.,.90,.74)*1.55*max(gd.y-l*1.1,0.)*s);
   float uz=smoothstep(kz,kz+.9,P.z);k*=mix(.86,1.,uz);c2=mix(c2,k,smoothstep(kz,kz+fwidth(P.z)*1.5,P.z));}
 }
 vec3 c=mix(c1,c2,smoothstep(0.,1.,gun));vec2 w=v-.5;c*=1.-.55*dot(w,w)*(1.-gun*.7);o=vec4(ton(c)+(h1(gl_FragCoord.xy+tt*37.)-.5)*.012,1.);}`);
 this.va=g.createVertexArray();g.bindVertexArray(this.va);const I=new Uint16Array((this.NP-1)*this.NT*6);let k=0;for(let j=0;j<this.NT;j++)for(let i=0;i<this.NP-1;i++){const a=j*this.NP+i,b=a+this.NP;I[k++]=a;I[k++]=b;I[k++]=a+1;I[k++]=a+1;I[k++]=b;I[k++]=b+1}this.ni=k;const b=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b);g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);
 this.bos=g.createVertexArray();g.bindVertexArray(null);
 this.D=new Float32Array(this.NP*3*4);this.dp=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.dp);for(const[p,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,p,v);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,this.NP,3,0,g.RGBA,g.FLOAT,this.D);
 this.fb=g.createFramebuffer();this.fw=0}
bastan(){const n=this.N,H=1.16;this.r=new Float32Array(n);this.t=new Float32Array(n).fill(.15);this.h=new Float32Array(n).fill(H/n);this.V=new Float32Array(n);this.iz=new Float32Array(n);for(let i=0;i<n;i++){const u=i/(n-1);this.r[i]=.60+.055*Math.sin(u*3.1)-.03*u+.03*Math.exp(-u*14);this.iz[i]=.25}for(let i=0;i<n;i++)this.V[i]=this.oylum(i);this.pa=[0,0,0]}
oylum(i){return this.t[i]*(2*this.r[i]-this.t[i])*this.h[i]}
get H(){let s=0;for(const x of this.h)s+=x;return s}
/* parmak: y yüksekliğindeki halkayı d kadar it */
it(y,d,gen=.13){const n=this.N,H=this.H,s=Math.max(.075,gen*H);let yy=0;for(let i=0;i<n;i++){const ym=yy+this.h[i]/2;yy+=this.h[i];const w=Math.exp(-(((ym-y)/s)**2)),alt=Math.min(1,.42+ym*2.2);const r=this.r[i],v=Math.min(1.06,Math.max(.17,r+d*w*alt));this.r[i]=v;this.iz[i]=Math.min(1,this.iz[i]+Math.abs(d)*w*2.4);const dn=1-Math.abs(v-r)*.30;this.t[i]=Math.max(.045,this.t[i]*dn)}
 this.duz();this.bagla()}
duz(){const n=this.N,r=this.r;for(let k=0;k<3;k++)for(let i=1;i<n-1;i++){const o=(r[i-1]+r[i+1])/2,e=Math.abs(r[i+1]-r[i-1])/(2*Math.max(this.h[i],.004)),q=e>1.35?.6:.12;r[i]+=(o-r[i])*q}r[n-1]+=(2*r[n-2]-r[n-3]-r[n-1])*.12;for(let i=1;i<n-1;i++)this.t[i]+=((this.t[i-1]+this.t[i+1])/2-this.t[i])*.3}
bagla(){const n=this.N;let T=0;for(let i=0;i<n;i++){this.h[i]=Math.max(.004,this.V[i]/(this.t[i]*(2*this.r[i]-this.t[i])));T+=this.h[i]}for(let i=1;i<n-1;i++)this.h[i]+=((this.h[i-1]+this.h[i+1])/2-this.h[i])*.35;const E=2.02;if(T>E)for(let i=0;i<n;i++)this.h[i]*=E/T}
profil(){const n=this.N,NP=this.NP,D=this.D,X=[],H=this.H;let y=0;const Y=[0];for(let i=0;i<n;i++)Y.push(Y[i]+this.h[i]);const ro=u=>{const q=Math.min(n-1,Math.max(0,u*n-.5)),i=Math.floor(q),f=q-i,j=Math.min(n-1,i+1);return[this.r[i]*(1-f)+this.r[j]*f,this.t[i]*(1-f)+this.t[j]*f]},yo=u=>{const q=u*n,i=Math.min(n-1,Math.floor(q));return Y[i]+(q-i)*this.h[i]};
 const nd=110,nl=12,ni=NP-nd-nl-6;const[rr,tt]=ro(1),tl=Math.max(.05,tt*.62);
 for(let i=0;i<nd;i++){const u=i/(nd-1);let[r]=ro(u);const y0=yo(u)*(H-tl/2)/H;r-=.028*Math.exp(-y0*38);X.push([r,y0,u,0])}
 for(let i=1;i<=nl;i++){const a=Math.PI*i/(nl+1);X.push([rr-tl/2+Math.cos(a)*tl/2,H-tl/2+Math.sin(a)*tl/2,1,i>nl/2?1:0])}
 const tab=.09;for(let i=0;i<ni;i++){const u=1-i/(ni-1);const[r,t]=ro(u);const k=Math.max(tl,0)+(t-tl)*Math.min(1,i/14);let y0=yo(u)*(H-tl/2)/H;const f=Math.min(1,Math.max(0,(y0-tab)/.14)),yu=y0>tab+.14?y0:tab+.14*f*f*(2-f);X.push([Math.max(.02,(r-k)-(1-f)*(1-f)*.12),Math.max(tab,yu),u,1])}
 const s=X[X.length-1];for(let i=1;i<=6;i++)X.push([Math.max(.0005,s[0]*(1-i/6)),s[1],0,1]);
 for(let i=0;i<NP;i++){const p=X[Math.min(X.length-1,i)];D.set(p,i*4)}
 for(let i=0;i<64;i++){const u=i/63;D[(NP+i)*4]=this.iz[Math.round(u*(n-1))];let k=0;const yy=u*H;while(k<n-1&&Y[k+1]<yy)k++;D[(NP*2+i)*4]=this.r[k]}
 this.ac=Math.max(.05,rr-tl);this.Hh=H;const g=this.g;g.bindTexture(g.TEXTURE_2D,this.dp);g.texSubImage2D(g.TEXTURE_2D,0,0,0,NP,3,g.RGBA,g.FLOAT,D)}
async yukle(){const[a,b,c,d]=await Promise.all(['isik','gunes','bozkir','tahta'].map(x=>GL.yuk('tekerlek/'+x+'.webp')));const g=this.g;const ek=i=>{const t=GL.doku(g,i,{});g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);return t};this.d=[ek(a),ek(b),GL.doku(g,c),GL.doku(g,d,{tekrar:1,mip:1})];this.hazir=1}
kamera(W,H,k){const en=W/H,el=.235+k*.02,uz=8.2,by=k?0:0,gen=Math.max(1.2,1.2*en/.56)+.10*k,f=uz/gen/1;/* yatayda gen birim */const hy=.60+.05*k;/* bakış yüksekliği */
 const kay=(this.kay??.20)-.02*k;/* ekranda aşağı kaydırma */const cx=0,G=[0,hy+uz*Math.sin(el),uz*Math.cos(el)],F=[0,-Math.sin(el),-Math.cos(el)],U=[0,Math.cos(el),-Math.sin(el)];
 const dar=Math.max(1,.50/en*0+1),sx=f/dar,sy=f*en/dar,n=2,z=20;const vw=[1,0,0,U[0],U[1],U[2],-F[0],-F[1],-F[2]];const nk=(a)=>-(a[0]*G[0]+a[1]*G[1]+a[2]*G[2]);const R=[1,0,0];
 const Vm=[R[0],U[0],-F[0],0,R[1],U[1],-F[1],0,R[2],U[2],-F[2],0,nk(R),nk(U),nk([-F[0],-F[1],-F[2]]),1];const Pm=[sx,0,0,0,0,sy,0,0,0,kay,-(z+n)/(z-n),-1,0,0,-2*z*n/(z-n),0];
 const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};this.G=G;this.vp=mul(Pm,Vm);this.isn=(px,py)=>{const x=px*2-1,y=1-py*2;const d=[x/sx,(y+kay)/sy,-1];return[0,1,2].map(i=>R[i]*d[0]+U[i]*d[1]-(-F[i])*1*1)};
 /* ters matris */const m=this.vp,inv=this.ters=new Float32Array(16),A=Array.from(m);const t=[];for(let i=0;i<4;i++){t.push([A[i],A[4+i],A[8+i],A[12+i],i==0?1:0,i==1?1:0,i==2?1:0,i==3?1:0])}for(let i=0;i<4;i++){let p=i;for(let j=i;j<4;j++)if(Math.abs(t[j][i])>Math.abs(t[p][i]))p=j;[t[i],t[p]]=[t[p],t[i]];const v=t[i][i];for(let k=0;k<8;k++)t[i][k]/=v;for(let j=0;j<4;j++)if(j!==i){const f=t[j][i];for(let k=0;k<8;k++)t[j][k]-=f*t[i][k]}}for(let i=0;i<4;i++)for(let j=0;j<4;j++)inv[j*4+i]=t[i][4+j]}
/* ekrandaki noktanın kile değdiği yer */
bul(px,py){const d=this.isn(px,py),l=Math.hypot(...d),q=d.map(v=>v/l),G=this.G,H=this.H;let en=9,e=null;let Y=0;const rr=y=>{let s=0;for(let i=0;i<this.N;i++){s+=this.h[i];if(s>=y)return this.r[i]}return this.r[this.N-1]};
 for(let t=6.4;t<10.2;t+=.02){const p=[G[0]+q[0]*t,G[1]+q[1]*t,G[2]+q[2]*t];if(p[1]<-.05)break;if(p[1]>H+.12)continue;const y=Math.min(H,Math.max(0,p[1])),r=Math.hypot(p[0],p[2]),m=r-rr(y);if(m<en){en=m;e={x:p[0],y,a:Math.atan2(p[2],p[0]),m,r}}if(m<0)break}return e}
ciz(o){const g=this.g;if(!this.hazir||g.isContextLost())return;const W=this.c.width,H=this.c.height;this.kamera(W,H,o.cek||0);this.profil();
 const fw=W>>1,fh=H>>1;if(this.fw!==fw||this.fh!==fh){this.fw=fw;this.fh=fh;const t=this.ft||(this.ft=g.createTexture());g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,fw,fh,0,g.RGBA,g.UNSIGNED_BYTE,null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);const r=this.dr||(this.dr=g.createRenderbuffer());g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,fw,fh);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,r)}
 const gl=[-.60,.60,.53];const ortak=(P,ay)=>{const u=P.u;g.useProgram(P.p);const D=[[this.d[0],'is'],[this.d[1],'ig'],[this.dp,'pr'],[ay==='z'?this.ft:null,'yan'],[this.d[2],'arka'],[this.d[3],'tah']];D.forEach(([t,n],i)=>{if(u[n]===undefined||!t)return;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u[n],i)});g.activeTexture(g.TEXTURE0+7);
  const f=(n,...v)=>u[n]!==undefined&&g['uniform'+v.length+'f'](u[n],...v);u.vp&&g.uniformMatrix4fv(u.vp,false,this.vp);u.ters&&g.uniformMatrix4fv(u.ters,false,this.ters);f('goz',...this.G);f('gun',o.gun||0);f('don',(o.don||0)%6.28318530718);f('hiz',o.hiz||0);f('su',o.su??1);f('bo',this.Hh);f('gd',...gl);f('disR',1.42);f('tt',(o.t||0)%1);f('en',W/H);f('bg',o.bg??-1.15,o.by??.06);f('ay',ay===-1?-1:1);f('pa',this.pa[0],this.pa[1],this.pa[2],Math.min(1,(o.hiz||0)));f('ku',this.ac,0)};
 g.enable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.BLEND);
 if((o.gun||0)<1){g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,fw,fh);g.clearColor(0,0,0,0);g.clear(16640);ortak(this.kap,-1);g.bindVertexArray(this.va);g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_SHORT,0);g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,this.ft);g.generateMipmap(g.TEXTURE_2D)}
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.clearColor(0,0,0,1);g.clear(16640);g.depthMask(false);g.disable(g.DEPTH_TEST);ortak(this.zem,'z');g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3);g.depthMask(true);g.enable(g.DEPTH_TEST);ortak(this.kap,1);g.bindVertexArray(this.va);g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_SHORT,0);g.bindVertexArray(null)}
}
