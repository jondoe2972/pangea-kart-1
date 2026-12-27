/* fetih.js: 1453 gecesi. Kadırga yağlı kütükler üstünde tepeye çekilir, Haliç'e kayar, kamera yükselir.
   Dünya: +z batı (Haliç), -z doğu (Boğaz ve ay), +x güney (kent). Birim metre, uzaklıklar kısaltılmıştır. */
'use strict';
const M4={
 carp(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 per(f,a,n,u){const t=1/Math.tan(f/2),k=1/(n-u);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(u+n)*k,-1,0,0,2*u*n*k,0])},
 ort(w,h,n,u){return new Float32Array([1/w,0,0,0,0,1/h,0,0,0,0,-2/(u-n),0,0,0,-(u+n)/(u-n),1])},
 bak(e,h){let z=V3.bir(V3.cik(e,h)),x=V3.bir(V3.cap([0,1,0],z)),y=V3.cap(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V3.ic(x,e),-V3.ic(y,e),-V3.ic(z,e),1])}};
const V3={cik:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],top:(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],ic:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cap:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],bir:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},ara:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const YU=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* ---- arazi ---- */
const gz=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)},gur2=(x,z)=>{const i=Math.floor(x),j=Math.floor(z);let f=x-i,g=z-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lerp(lerp(gz(i,j),gz(i+1,j),f),lerp(gz(i,j+1),gz(i+1,j+1),f),g)};
const ZB=-150,ZH=92,HM=30,KY=x=>kis(x,-60,400),kiyi=z=>(z<30?62:62-(z-30)*1.0)+(z>14?(Math.sin(z*.13+x0)*3.2+Math.sin(z*.31)*1.6)*YU(14,30,z)*YU(8,40,Math.abs(z-88)):0);const x0=1.2; /* Galata kıyısının x'i */
const yum0=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const yokus=d=>d<0?d*.35:HM*1.12*(1-Math.exp(-d*d/(2*46*46)*1.15-d*.0042));
function arazi(x,z){const d1=z-ZB,d2=(kiyi(z)-x)/(z<30?1:1.0)*(z<30?1:.98),yol=Math.exp(-(x*x)/260);let h=yum0(yokus(d1),yokus(d2),16);
 const g=(gur2(x*.021+7,z*.021)*14-6+gur2(x*.07,z*.07+3)*3.4)*(1-yol)*YU(0,30,Math.min(d1,d2));h+=g;h+=(gur2(x*.35,z*.35)-.5)*.35*(1-Math.exp(-(x*x)/40));
 /* kent yakası */const d3=Math.min(x-138-gur2(z*.03,2)*9,d1+gur2(x*.04,1)*20-30+0);if(d3>-20){const k=d3<0?d3*.4:26*YU(0,95,d3)+4*YU(0,8,d3)+gur2(x*.03,z*.03)*8*YU(6,40,d3);h=Math.max(h,k)}
 /* Asya */const d4=-1150-z+gur2(x*.004+3,1)*160;if(d4>-30)h=Math.max(h,d4<0?d4*.3:70*YU(0,420,d4)*(.5+gur2(x*.003,z*.003))+3);
 return Math.max(h,-9)}
const yolY=z=>arazi(0,z);
/* gemi z'deyken: yükseklik ve eğim; suya girince yüzer */
const SU=-1.05;/* yüzerken omurga */
function duruş(z,L=10){const b=Math.max(yolY(z+L)+.62,SU),k=Math.max(yolY(z-L)+.62,SU),o=yolY(z)+.62;let y=(b+k)/2;const e=Math.atan2(b-k,2*L);if(o>y)y=lerp(y,o,.86);return[Math.max(y,SU),e]}
const GKON=`
uniform vec3 goz,ayY;uniform vec4 is[10];uniform mat4 gM;uniform highp sampler2DShadow gol;uniform float t,sis;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 q){return .53*gur(q)+.27*gur(q*2.03+7.)+.13*gur(q*4.1+3.)+.07*gur(q*8.3+1.);}
const vec3 AY=vec3(.50,.66,1.),ATES=vec3(1.,.40,.11);
vec3 gok(vec3 d){float y=max(d.y,-.02);float m=max(dot(d,ayY),0.);vec3 c=mix(vec3(.020,.037,.074),vec3(.003,.007,.019),pow(clamp(y*1.7,0.,1.),.5));c+=vec3(.055,.088,.145)*pow(m,18.)+vec3(.20,.27,.38)*pow(m,150.)*.8;return c;}
float golge(vec3 p){vec4 q=gM*vec4(p,1.);vec3 c=q.xyz*.5+.5;if(c.x<.005||c.y<.005||c.x>.995||c.y>.995||c.z>1.)return 1.;c.z-=.0016;float s=0.;for(int i=0;i<4;i++)s+=texture(gol,c+vec3(vec2(i&1,i>>1)*2.-1.,0.)*vec3(.00055,.00055,0.));return s*.25;}
vec3 sisle(vec3 c,vec3 p){vec3 d=p-goz;float u=length(d);d/=u;float yo=exp(-max(p.y,0.)*.05);float f=1.-exp(-u*sis*(.35+1.1*yo));vec3 s=gok(vec3(d.x,abs(d.y)*.25+.01,d.z))*1.15;return mix(c,s,f);}
vec3 atesler(vec3 p,vec3 n,vec3 e,float par,float ince,out vec3 sp){vec3 c=vec3(0.);sp=vec3(0.);for(int i=0;i<10;i++){vec3 l=is[i].xyz-p;float d2=dot(l,l);float g=is[i].w/(3.4+d2)*smoothstep(2200.,200.,d2);l/=sqrt(d2);float nl=dot(n,l);c+=g*max((nl+ince)/(1.+ince),0.);vec3 h=normalize(l+e);sp+=g*pow(max(dot(n,h),0.),par)*max(nl+.1,0.);}return c;}
vec3 ton(vec3 c){c*=1.18;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.10);return c;}
`;
const MGOR=`layout(location=0)in vec3 ap;layout(location=1)in vec2 aq;layout(location=2)in vec3 an;layout(location=3)in float am;layout(location=4)in vec4 i0;layout(location=5)in vec4 i1;uniform mat4 vp;uniform vec4 mo;uniform vec4 ky;/*kalça,diz,açı,tür*/uniform float tz;out vec3 P,N;out vec2 Q;out vec3 K,L;flat out float I;out float Mt;
mat2 dn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){vec3 p=mo.xyz+ap*mo.w,n=an;L=p;float pr=floor(aq.x*255.+.5);Q=vec2(aq.x,aq.y);
 if(ky.w>.5&&pr>.5&&am*255.<100.){float o=ky.w>1.5?(p.z>0.?.62:-.80):0.;float f=i1.z+pr*(ky.w>1.5?1.57:3.1416);if(ky.w<1.5)f=i1.z+pr*3.1416;float g=i1.w;float w=smoothstep(ky.x+.10,ky.x-.22,p.y);float a=sin(f)*ky.z*g*w;float dz=smoothstep(ky.y+.10,ky.y-.10,p.y)*max(0.,cos(f))*ky.z*1.5*g;p.yz-=vec2(ky.y,o);p.zy=dn(-dz)*p.zy;n.zy=dn(-dz)*n.zy;p.yz+=vec2(ky.y-ky.x,0.);p.zy=dn(a)*p.zy;n.zy=dn(a)*n.zy;p.yz+=vec2(ky.x,o);}
 if(ky.w>.5){p.y+=abs(sin(i1.z))*.035*i1.w;}
 if(ky.w<-.5){float k=p.y*.012;p.x+=sin(tz*.8+i0.x)*k*k*6.;}
 float s=abs(i1.y);p*=s;float a=i1.x;p.yz=vec2(cos(a)*p.y+sin(a)*p.z,-sin(a)*p.y+cos(a)*p.z);n.yz=vec2(cos(a)*n.y+sin(a)*n.z,-sin(a)*n.y+cos(a)*n.z);
 float b=i0.w;p.xz=vec2(cos(b)*p.x+sin(b)*p.z,-sin(b)*p.x+cos(b)*p.z);n.xz=vec2(cos(b)*n.x+sin(b)*n.z,-sin(b)*n.x+cos(b)*n.z);
 P=p+i0.xyz;N=n;I=fract(i0.x*7.31+float(gl_InstanceID)*.381);Mt=am*255.;K=vec3(i1.zw,0.);gl_Position=vp*vec4(P,1.);}`;
const MBOY=`in vec3 P,N;in vec2 Q;in vec3 K,L;flat in float I;in float Mt;out vec4 o;
void main(){int m=int(Mt+.5);vec3 n=normalize(N),e=normalize(goz-P);if(dot(n,e)<0.&&(m==9||m==11||m==8))n=-n;float ao=Q.y;vec3 a=vec3(.3);float par=18.,pk=.10,ince=.12,kad=0.;
 if(m==0)a=vec3(.42,.25,.16);else if(m==1){a=I<.22?vec3(.34,.05,.04):I<.42?vec3(.07,.11,.26):I<.60?vec3(.26,.18,.08):I<.8?vec3(.07,.18,.13):vec3(.36,.30,.22);a*=.42+.4*gur(L.xy*9.+I*40.);ince=.25;}
 else if(m==2){a=mix(vec3(.12,.10,.09),vec3(.33,.28,.22),I);ince=.25;}else if(m==3){a=vec3(.32,.30,.28);ince=.3;}else if(m==4){a=vec3(.05,.035,.03);pk=.25;}else if(m==5){a=vec3(.12,.11,.10);pk=.8;par=50.;}
 else if(m==6){float g=gur(L.yz*vec2(3.,2.)+I*30.);a=mix(vec3(.46,.43,.40),vec3(.20,.17,.15),smoothstep(.35,.85,g*.6+.55*smoothstep(1.35,.55,L.y)*.5+I*.35));a*=.82+.36*gur(L.yz*vec2(60.,14.));ince=.25;}
 else if(m==7){a=mix(vec3(.62,.56,.44),vec3(.06,.05,.04),smoothstep(1.55,1.78,L.y));pk=.5;par=40.;}
 else if(m==8){float g=gur(vec2(L.z*1.3+L.x*3.,L.y*22.+L.x*22.));a=mix(vec3(.12,.075,.045),vec3(.30,.19,.11),g);}
 else if(m==9){float v=Q.x*13.;float s=fract(v),k=floor(v);float bk=fract(L.z*.21+h1(vec2(k,3.))*5.);float der=smoothstep(.0,.07,s)*smoothstep(1.,.93,s)*smoothstep(0.,.006,bk)*smoothstep(1.,.994,bk);float g=bul(vec2(L.z*1.1+k*9.,v*9.));a=mix(vec3(.10,.055,.032),vec3(.30,.175,.095),g)*(.72+.5*h1(vec2(k,floor(L.z*.21+h1(vec2(k,3.))*5.))));a=mix(a,vec3(.030,.024,.022),smoothstep(.52,.42,Q.x+.03*bul(vec2(L.z*.7,1.))));/* zift */a=mix(a,mix(vec3(.42,.06,.04),vec3(.5,.36,.10),step(.93,Q.x)),smoothstep(.835,.845,Q.x)*step(Q.x,.99));a*=.25+.75*der;n=normalize(n+vec3(0.,(s-.5)*.22,0.));pk=.30;par=30.;}
 else if(m==10){a=vec3(.27,.25,.21)*(.75+.4*gur(vec2(L.z*9.,L.y*30.)));ince=.3;}else if(m==11){a=vec3(.44,.035,.035);float x=fract(L.z*1.2);a=mix(a,vec3(.62,.44,.12),step(.90,x));ince=.35;}else if(m==12){a=vec3(.75,.52,.18);pk=1.2;par=60.;}
 else if(m==13){a=vec3(.030,.055,.035)*(.6+.9*gur(L.xy*5.+L.z*4.));ince=.3;}else if(m==14){a=mix(vec3(.34,.30,.25),vec3(.22,.20,.18),I)*(.7+.5*gur(L.xy*2.+L.z));if(K.y>1.5){float r=fract(L.y*.33);a=mix(a,vec3(.26,.13,.09),step(.72,r));}}else if(m==15){a=vec3(.20,.09,.06)*(.6+.6*gur(vec2(L.z*9.,L.y*2.)));}
 else if(m==99){float r=length(L.yz);float an=atan(L.y,L.z);if(abs(N.x)>.7)a=mix(vec3(.34,.22,.12),vec3(.16,.10,.06),.5+.5*sin(r*150.));else{a=mix(vec3(.13,.080,.045),vec3(.30,.19,.105),gur(vec2(an*7.,L.x*.8)));a*=.55+.6*gur(vec2(an*26.,L.x*2.));}pk=.55;par=34.;}
 else if(m==98){a=mix(vec3(.10,.12,.05),vec3(.20,.17,.08),I)*Q.y;ince=.30;}
 else if(m==16){float y=step(.5,I);o=vec4(ton(sisle(ATES*vec3(1.,1.15,1.6)*(K.y>1.5?.6*y:5.),P)),1.);return;}
 vec3 sp;vec3 at=atesler(P,n,e,par,ince,sp);float g=golge(P+n*.05);float nl=max((dot(n,ayY)+ince)/(1.+ince),0.);vec3 h=normalize(ayY+e);vec3 c=a*(AY*nl*g*.95+vec3(.020,.032,.060)*ao*(.75+.45*n.y)*(1.+1.4*smoothstep(20.,90.,goz.y))+ATES*at*(.35+.65*ao));
 c+=pk*(AY*pow(max(dot(n,h),0.),par)*g*1.2*nl+ATES*sp*ao);float r=pow(1.-max(dot(n,e),0.),3.5);c+=AY*r*g*(m==9?.06:.22)*ao*max(0.,dot(-e,ayY)+.45);
 o=vec4(ton(sisle(c,P)),1.);}`;
class Fetih{constructor(c){this.c=c;this.z=-34;this.hiz=0;this.cek=0;this.ger=0;this.yol=0;this.T=-1;this.ses=null;this.fz=0;this.dalga=0;this.bakX=0;this.bakH=0;this.q=1}
 async yukle(){this.b=this.b||await new Promise((r,x)=>{const e=document.createElement('script');e.src='fetih/model.js';e.onload=()=>{const a=atob(self.FETIHMODEL),d=new Uint8Array(a.length);for(let i=0;i<a.length;i++)d[i]=a.charCodeAt(i);delete self.FETIHMODEL;r(d.buffer)};e.onerror=x;document.head.append(e)})}
 kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{alpha:false,antialias:true,preserveDrawingBuffer:true});if(!g||!this.b){this.yok=1;return}
  this.MP=GL.prog(g,MGOR,GKON+MBOY);this.MG=GL.prog(g,MGOR,'in vec3 P,N;in vec2 Q;in vec3 K,L;flat in float I;in float Mt;void main(){}');
  /* modeller */const hl=new DataView(this.b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(this.b,4,hl)));let o=4+hl;this.mo={};
  for(const[ad,nv,nt,x,y,z,e]of H){const va=g.createVertexArray();g.bindVertexArray(va);const vb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Uint8Array(this.b,o,nv*12),g.STATIC_DRAW);o+=nv*12;
   [[0,3,g.SHORT,0,0],[1,2,g.UNSIGNED_BYTE,1,6],[2,3,g.BYTE,1,8],[3,1,g.UNSIGNED_BYTE,1,11]].forEach(([l,n,t,k,f])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,t,!!k,12,f)});
   const ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint8Array(this.b,o,Math.ceil(nt/2)*4),g.STATIC_DRAW);o+=Math.ceil(nt/2)*4;this.mo[ad]=this.ornek(va,{nt,mo:[x,y,z,e],ky:[0,0,0,0]})}
  g.bindVertexArray(null);this.b=1;const m=this.mo;m.cift.ky=[.78,.44,.42,2];m.cek.ky=m.mes.ky=[.88,.48,.55,1];m.servi.ky=[0,0,0,-1];
  this.kutuYap();this.araziYap();this.yerlestir();
  this.AP=GL.prog(g,`layout(location=0)in vec4 a;layout(location=1)in vec3 b;uniform mat4 vp;out vec3 P,N;void main(){P=a.xyz;N=b;gl_Position=vp*vec4(P,1.);}`,GKON+`in vec3 P,N;out vec4 o;void main(){vec3 n=normalize(N),e=normalize(goz-P);float u=length(goz-P);float yk=exp(-u*.012);float f1=bul(P.xz*.9),f2=bul(P.xz*4.3),f3=gur(P.xz*17.);
  float yo=smoothstep(4.6,2.4,abs(P.x)+1.6*(f1-.5))*step(P.z,95.);n=normalize(n+yk*vec3(gur(P.xz*5.)-gur(P.xz*5.+vec2(.2,0.)),0.,gur(P.xz*5.)-gur(P.xz*5.+vec2(0.,.2)))*mix(.9,1.6,yo)+yk*.35*vec3(f3-.5,0.,gur(P.zx*17.)-.5));
  vec3 a=mix(vec3(.070,.085,.045),vec3(.13,.115,.07),f1);a*=.55+.9*f2;a=mix(a,vec3(.165,.110,.070)*(.55+.8*f2),yo);a=mix(a,vec3(.12,.11,.10)*(.6+.7*f2),smoothstep(2.6,.4,P.y));if(P.x>138.)a*=.7;
  vec3 sp;vec3 at=atesler(P,n,e,14.,.05,sp);float g=golge(P+n*.06);float nl=max((dot(n,ayY)+.06)/1.06,0.);vec3 c=a*(AY*nl*g*.95+vec3(.020,.032,.060)*(.7+.3*f2)*(1.+1.4*smoothstep(20.,90.,goz.y))+ATES*at*(.6+.6*f3*yk));c+=AY*pow(1.-max(dot(n,e),0.),4.)*g*.035*max(0.,dot(-e,ayY));
  /* ıslak, yağlı yol */c+=yo*.10*smoothstep(.45,.75,f1)*(AY*pow(max(dot(n,normalize(ayY+e)),0.),24.)*g*1.6+ATES*sp);
  float ks=smoothstep(.55,.0,P.y);c*=1.-.55*ks;o=vec4(ton(sisle(c,P)),1.);}`);
  this.SP=GL.prog(g,`uniform mat4 vp;uniform vec3 goz;out vec3 P;void main(){vec2 q=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;P=vec3(goz.x+q.x*2600.,0.,goz.z+q.y*2600.);gl_Position=vp*vec4(P,1.);}`,GKON+`in vec3 P;out vec4 o;uniform vec4 gm[7];uniform float ds;
  float dal(vec2 q){return bul(q*.22+vec2(t*.10,t*.16))*1.7+bul(q*.75+vec2(-t*.22,t*.30))*.6+gur(q*2.4+vec2(t*.6,-t*.5))*.16;}
  void main(){vec3 d=goz-P;float u=length(d);vec3 e=d/u;float yk=exp(-u*.0055);float ep=.10+u*.006;float h=dal(P.xz);vec3 n=normalize(vec3(h-dal(P.xz+vec2(ep,0.)),ep*mix(3.8,1.9,yk),h-dal(P.xz+vec2(0.,ep))));
  float kp=0.;for(int i=0;i<7;i++){if(gm[i].w<=0.)continue;vec2 q=P.xz-gm[i].xy;float hz=gm[i].z;/* iz */float ar=-q.y;float gn=2.6+max(ar,0.)*.20;float iz=smoothstep(gn+2.2,gn-.6,abs(q.x))*smoothstep(-15.5,-9.,ar)*exp(-max(ar,0.)*.02);float kn=exp(-pow((abs(q.x)-gn)/(.5+max(ar,0.)*.03),2.))*smoothstep(-14.,-8.,ar)*exp(-max(ar,0.)*.022);float k=bul(q*.9+vec2(0.,t*.4))*.6+gur(q*3.4)*.4;kp+=(iz*.55+kn*1.1)*hz*smoothstep(.30,.72,k)*gm[i].w;n.xz+=vec2(sin(length(q)*1.3-t*4.))*(.10*exp(-length(q)*.07))*hz;}
  if(ds>0.){float r=length((P.xz-vec2(0.,104.))*vec2(1.,.75));float hl=ds*7.5;kp+=(smoothstep(hl+3.,hl-.5,r)*smoothstep(hl-9.,hl,r)*1.2+smoothstep(hl,0.,r)*.55)*exp(-ds*.42)*smoothstep(.28,.70,bul(P.xz*1.1)*.6+gur(P.xz*3.7+t*.3)*.4);n.xz+=(P.xz-vec2(0.,104.))/max(r,1.)*sin(r*1.1-ds*8.)*.35*exp(-ds*.5)*smoothstep(hl+4.,hl,r);}
  n=normalize(n);float fr=.03+.97*pow(1.-max(dot(n,e),0.),5.);vec3 r=reflect(-e,n);r.y=abs(r.y);vec3 c=mix(vec3(.004,.012,.022),gok(r),fr);vec3 hh=normalize(ayY+e);float gl=mix(1.,golge(vec3(P.x,.1,P.z)),smoothstep(34.,18.,abs(P.x))*(1.-smoothstep(16.,50.,goz.y)));float s=pow(max(dot(n,hh),0.),mix(420.,120.,yk));c+=AY*s*(4.6*yk+2.2)*mix(1.,gl,.8)+AY*pow(max(dot(n,hh),0.),22.)*.16*gl;
  for(int i=0;i<10;i++){vec3 l=is[i].xyz-P;float d2=dot(l,l);l/=sqrt(d2);vec3 h2=normalize(l+e);h2.y*=1.;float q=pow(max(dot(n,h2),0.),220.);c+=ATES*q*is[i].w/(5.+d2*.10)*1.5;c+=ATES*vec3(.3,.4,.5)*is[i].w/(4.+d2)*.03;}
  c=mix(c,vec3(.30,.38,.50)*(.55+.45*gl)+ATES*.10*0.,clamp(kp,0.,1.)*.62);
  o=vec4(ton(sisle(c,P)),1.);}`);
  this.GP=GL.prog(g,'out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(v,.99999,1.);}',GKON+`in vec2 v;out vec4 o;uniform mat3 km;uniform vec2 fo;void main(){vec3 d=normalize(km*vec3(v*fo,-1.));vec3 c=gok(d);vec2 q=d.xz/(max(d.y,.0)+.16);float b=smoothstep(.50,.92,bul(q*vec2(.8,1.9)+vec2(t*.004,0.)));float m=max(dot(d,ayY),0.);
  vec2 y=vec2(d.x*300.,d.y*300.);vec2 i=floor(y),f=fract(y)-.5;float r=h1(i);vec2 k=(vec2(h1(i+3.),h1(i+9.))-.5)*.7;float yl=step(.986,r)*smoothstep(.10,.0,length(f-k))*(.4+.6*h1(i+5.))*(.75+.25*sin(t*2.+r*900.));c+=vec3(.8,.88,1.)*yl*smoothstep(.03,.25,d.y)*(1.-b)*.8;
  float ac=acos(clamp(m,0.,1.));float R=.0265;float dk=smoothstep(R,R-.0016,ac);vec3 ax=normalize(cross(vec3(0.,1.,0.),ayY));vec3 ay=cross(ayY,ax);vec2 u=vec2(dot(d,ax),dot(d,ay))/R;float ml=.80+.30*bul(u*1.7+4.)-.42*smoothstep(.45,.70,bul(u*1.25+vec2(9.,2.)));ml*=1.-.25*dot(u,u);c=mix(c,vec3(1.,.95,.82)*ml*1.9,dk);
  c=mix(c,c*.35+vec3(.10,.14,.20)*(pow(m,6.)*1.1+.10),b*.75*smoothstep(.0,.10,d.y));o=vec4(ton(c),1.);}`);
  /* halat: kameraya dönük şerit */this.HP=GL.prog(g,`uniform mat4 vp;uniform vec3 goz,h0,h1_;uniform vec4 hk;/*sark,titre,yarıçap,kayma*/uniform float t;out vec3 P,X,Y;out float U,S;vec3 e(float s){vec3 p=mix(h0,h1_,s);float w=4.*s*(1.-s);p.y-=hk.x*w;p.x+=hk.y*sin(t*46.)*sin(s*9.42)*.5;p.y+=hk.y*sin(t*52.+1.)*sin(s*6.28);return p;}void main(){float s=float(gl_VertexID/2)/63.;s=pow(s,.75);float k=float(gl_VertexID%2)*2.-1.;P=e(s);vec3 d=normalize(e(s+.004)-e(s-.004));vec3 g=normalize(goz-P);X=normalize(cross(d,g));Y=g;U=k;S=s*length(h1_-h0)+hk.w;P+=X*k*hk.z;gl_Position=vp*vec4(P,1.);}`,GKON+`in vec3 P,X,Y;in float U,S;out vec4 o;uniform vec4 hk;void main(){float q=sqrt(max(0.,1.-U*U));float an=asin(clamp(U,-1.,1.));float tw=S/(hk.z*7.)+an*.48;float f=fract(tw*3.);float b=abs(f-.5)*2.;vec3 n=normalize(X*(U+(f-.5)*.75)+Y*(q+.15));float lf=gur(vec2(tw*60.,U*9.+S*2.))*.5+gur(vec2(tw*150.,S*30.))*.5;vec3 a=mix(vec3(.20,.12,.055),vec3(.58,.38,.19),lf)*(1.-.80*pow(b,3.));vec3 e=normalize(goz-P);vec3 sp;vec3 at=atesler(P,n,e,16.,.2,sp);float g=golge(P);vec3 c=a*(AY*max((dot(n,ayY)+.2)/1.2,0.)*g+vec3(.05,.07,.115)+ATES*at)+ATES*sp*.06;o=vec4(ton(sisle(c,P)),1.);}`);
  /* parlama ve alev levhaları */this.LP=GL.prog(g,`layout(location=0)in vec4 a;layout(location=1)in vec4 b;/*tür,güç,tohum,yön*/uniform mat4 vp;uniform mat3 km;out vec2 v;flat out vec4 B;out float D;void main(){v=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;B=b;vec3 p=a.xyz;vec2 s=vec2(a.w);if(b.x>.5&&b.x<1.5){s=vec2(a.w*.55,a.w);p+=vec3(0.,1.,0.)*(v.y*.9+.72)*s.y+km[0]*v.x*s.x;}else p+=(km[0]*v.x+km[1]*v.y)*a.w;gl_Position=vp*vec4(p,1.);D=gl_Position.w;}`,GKON+`in vec2 v;flat in vec4 B;in float D;out vec4 o;void main(){float r=length(v);
  if(B.x<.5){float g=pow(max(0.,1.-r),2.6);o=vec4(ATES*vec3(1.,.95,.8)*g*B.y,0.);}
  else if(B.x<1.5){vec2 q=v;q.y=q.y*.5+.5;float n=bul(vec2(q.x*1.9+B.z*9.,q.y*1.7-t*2.6+B.z*30.));float n2=gur(vec2(q.x*4.5+B.z*5.,q.y*3.5-t*4.4));q.x+=(n-.5)*1.5*q.y+(n2-.5)*.35*q.y;float w=.62*pow(max(0.,1.-q.y),.62)*smoothstep(-.06,.16,q.y);float f=smoothstep(w,w*.15,abs(q.x))*smoothstep(1.,.55,q.y+n2*.35);vec3 c=mix(vec3(1.,.20,.03),vec3(1.,.80,.36),f*f)*f*2.3;o=vec4(c*B.y,f*.35);}
  else if(B.x<2.5||B.x>9.){float k=bul(v*1.5+B.z*17.+vec2(t*.05,-t*.09));float g=smoothstep(1.,.1,r)*smoothstep(.25,.85,k+.25);vec3 c=mix(vec3(.10,.14,.21),vec3(.42,.19,.07),B.w)*g*B.y;o=vec4(c,g*B.y*.55);}
  else if(B.x<4.5){float k=bul(v*2.3+B.z*17.)*.6+gur(v*7.+B.z*31.)*.4;float g=smoothstep(1.,.25,r)*smoothstep(.34,.72,k);o=vec4(mix(vec3(.42,.52,.68),vec3(.80,.44,.20),B.w)*g*B.y,g*B.y*.75);}
  else {float g=smoothstep(1.,.2,r);o=vec4(mix(vec3(.34,.42,.55),vec3(.75,.40,.18),B.w)*g*B.y,g*B.y*.5);}}`);
  this.lb=g.createBuffer();this.lv=g.createVertexArray();g.bindVertexArray(this.lv);g.bindBuffer(g.ARRAY_BUFFER,this.lb);this.lD=new Float32Array(8*900);g.bufferData(g.ARRAY_BUFFER,this.lD.byteLength,g.DYNAMIC_DRAW);[0,1].forEach(i=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,i*16);g.vertexAttribDivisor(i,1)});
  this.bos=g.createVertexArray();
  this.gB=1024*(innerWidth<900?1.5:2);this.gT=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.gT);g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,this.gB,this.gB,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));this.gF=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.gF);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.gT,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null);this.iyi=1}
 ornek(va,o){const g=this.g;g.bindVertexArray(va);o.va=va;o.ib=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,o.ib);[4,5].forEach((l,i)=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,32,i*16);g.vertexAttribDivisor(l,1)});o.n=0;return o}
 koy(m,L){const g=this.g,d=new Float32Array(L.flat());g.bindBuffer(g.ARRAY_BUFFER,m.ib);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW);m.n=L.length}
 /* kütük, sur, kule, kubbe, şamandıra: kodla üretilen modeller */
 ham(P,ky=[0,0,0,0]){const g=this.g,va=g.createVertexArray();g.bindVertexArray(va);const v=new Float32Array(P);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,v,g.STATIC_DRAW);[[0,3,0],[1,2,12],[2,3,20],[3,1,32]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,36,o)});return this.ornek(va,{nv:P.length/9,mo:[0,0,0,1],ky})}
 kutuYap(){const S=(A,B,r1,r2,n,m,kp=1,ao=[1,1])=>{const O=[],d=V3.bir(V3.cik(B,A)),x=V3.bir(V3.cap(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0])),y=V3.cap(d,x),h=(a,r,c)=>V3.top(V3.top(c,x,Math.cos(a)*r),y,Math.sin(a)*r),N=a=>V3.top(V3.top([0,0,0],x,Math.cos(a)),y,Math.sin(a)),e=(p,n,a)=>O.push(...p,0,a,...n,m/255);
   for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,q=[[a,r1,A,ao[0]],[b,r1,A,ao[0]],[b,r2,B,ao[1]],[a,r1,A,ao[0]],[b,r2,B,ao[1]],[a,r2,B,ao[1]]];q.forEach(([t,r,c,o])=>e(h(t,r,c),N(t),o));if(kp)for(const[c,r,k,o]of[[A,r1,-1,ao[0]],[B,r2,1,ao[1]]])[c,h(a,r,c),h(b,r,c)].forEach(p=>e(p,d.map(v=>v*k),o))}return O};
  const K=(a,b,m,ao=.7)=>{const O=[];for(let e=0;e<3;e++)for(const s of[0,1]){const u=(e+1)%3,w=(e+2)%3,n=[0,0,0];n[e]=s?1:-1;const p=(i,j)=>{const r=[0,0,0];r[e]=s?b[e]:a[e];r[u]=i?b[u]:a[u];r[w]=j?b[w]:a[w];return r};[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]].forEach(([i,j])=>{const r=p(i,j);O.push(...r,0,r[1]<=a[1]+.01?ao*.5:1,...n,m/255)})}return O};
  const m=this.mo;m.kutuk=this.ham(S([-2.5,0,0],[2.5,0,0],.215,.20,12,99,1,[.8,.8]));
  let s=[];s.push(...K([-1.4,-6,0],[1.4,9,16],14));for(let i=0;i<8;i++)s.push(...K([-1.4,9,i*2],[-.6,10.2,i*2+1.2],14));m.sur=this.ham(s);
  s=[...K([-3.4,-6,-3.4],[3.4,13,3.4],14)];for(let i=0;i<4;i++)for(const q of[-1,1])s.push(...K([-3.4+i*1.87,13,q>0?2.7:-3.4],[-3.4+i*1.87+1.1,14.3,q>0?3.4:-2.7],14),...K([q>0?2.7:-3.4,13,-3.4+i*1.87],[q>0?3.4:-2.7,14.3,-3.4+i*1.87+1.1],14));m.kule=this.ham(s);
  s=[...S([0,-6,0],[0,26,0],5.2,4.9,22,14),...S([0,26,0],[0,27.5,0],5.6,5.6,22,14),...S([0,27.5,0],[0,37,0],5.3,.1,22,15)];m.galata=this.ham(s);
  s=[...K([-19,-4,-19],[19,12,19],14),...K([-13,12,-19],[13,19,19],14),...S([0,19,0],[0,22.5,0],12.2,12.2,28,14)];const kb=(c,r,k)=>{for(let i=0;i<7;i++){const a=i/7*1.5708,b=(i+1)/7*1.5708;s.push(...S([c[0],c[1]+Math.sin(a)*r*k,c[2]],[c[0],c[1]+Math.sin(b)*r*k,c[2]],Math.cos(a)*r,Math.max(.01,Math.cos(b)*r),28,14,0))}};kb([0,22.5,0],12.2,.62);kb([0,12,14],11,.62);kb([0,12,-14],11,.62);m.sofya=this.ham(s);
  m.samandira=this.ham([...S([-1.7,0,0],[1.7,0,0],.55,.55,10,8),...S([-1.2,0,0],[-1.0,0,0],.6,.6,10,5),...S([1.0,0,0],[1.2,0,0],.6,.6,10,5)]);
  /* zincir baklası */s=[];const T=(a)=>[0,Math.sin(a)*.42,Math.cos(a)*.95];for(let i=0;i<14;i++)s.push(...S(T(i/14*6.2832),T((i+1)/14*6.2832),.17,.17,6,5,0));m.bakla=this.ham(s);
  /* ot demeti */s=[];const rr=i=>gz(i*1.7,i*.31+4);for(let i=0;i<16;i++){const a=rr(i)*6.28,r=rr(i+20)*.42,h=.12+.24*rr(i+40),x=Math.cos(a)*r,z=Math.sin(a)*r,dx=(rr(i+60)-.5)*.3,dz=(rr(i+80)-.5)*.3,w=.0075,q=rr(i+90)*3.14,cx=Math.cos(q)*w,cz=Math.sin(q)*w,n=[Math.sin(q)*.5,.75,Math.cos(q)*.5];[[x-cx,-.05,z-cz,.3],[x+cx,-.05,z+cz,.3],[x+dx,h,z+dz,1]].forEach(p=>s.push(p[0],p[1],p[2],0,p[3],...n,98/255))}m.ot=this.ham(s,[0,0,0,-1])}
 araziYap(){const g=this.g,X=[],Z=[];let x=-420;while(x<560){X.push(x);const a=Math.abs(x);x+=a<8?.7:a<24?1.6:a<80?4:a<240?7:16}let z=-1650;while(z<260){Z.push(z);z+=z<-1100?40:z<-200?60:z<-170?10:z<-60?5:z<112?1.5:9}
  const n=X.length,m=Z.length,d=new Float32Array(n*m*7);let k=0;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const x=X[i],z=Z[j],e=.6,h=arazi(x,z),nx=arazi(x-e,z)-arazi(x+e,z),nz=arazi(x,z-e)-arazi(x,z+e),l=Math.hypot(nx,2*e,nz);d.set([x,h,z,0,nx/l,2*e/l,nz/l],k);k+=7}
  const t=new Uint32Array((n-1)*(m-1)*6);k=0;for(let j=0;j<m-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;t.set([a,a+n,a+1,a+1,a+n,a+n+1],k);k+=6}
  this.av=g.createVertexArray();g.bindVertexArray(this.av);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,28,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.FLOAT,false,28,16);const ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,t,g.STATIC_DRAW);this.an=t.length;g.bindVertexArray(null)}
 yerlestir(){let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};const A=[],E=[],m=this.mo;
  for(let i=0;i<150;i++){const x=(r()-.62)*230,z=-140+r()*225;if(Math.abs(x)<13+r()*6||x>kiyi(z)-10||x>14&&z<30)continue;const h=arazi(x,z);if(h>2)A.push([x,h-.2,z,r()*6,0,.55+r()*.5,0,0])}
  [[-10.5,-52,.95],[-13.5,-60,1.1],[12.5,-58,.9],[-11.5,-24,.8],[13.5,-14,.85],[-13,12,1],[12,34,.8],[-12,52,.9],[-15,66,.8]].forEach(([x,z,k])=>A.push([x,arazi(x,z)-.2,z,x,0,k,0,0]));
  for(let i=0;i<70;i++){const z=16+r()*62,x=16+r()*(kiyi(z)-24);if(x<16||x>kiyi(z)-7)continue;const h=arazi(x,z);if(i%3)A.push([x,h-.2,z,r()*6,0,.5+r()*.4,0,0]);else E.push([x,h-.4,z,r()*6,0,.7+r()*.3,0,2])}for(let i=0;i<60;i++){const x=161+r()*230,z=-110+r()*300;A.push([x,arazi(x,z)-.2,z,r()*6,0,.6+r()*.6,0,0])}A.sort((a,b)=>Math.abs(a[0])-Math.abs(b[0]));this.koy(m.servi,A);m.servi.gn=A.filter(a=>Math.abs(a[0])<24).length;m.gemi.gn=4;
  for(let i=0;i<150;i++){const x=22+r()*36,z=-138+r()*150;const h=arazi(x,z);if(h>1.5)E.push([x,h-.4,z,r()*6,0,.62+r()*.35,0,2])}
  for(let i=0;i<620;i++){const x=150+r()*250,z=-118+r()*340;if(Math.hypot(x-202,z+62)<27)continue;E.push([x,arazi(x,z)-.4,z,r()*6,0,.7+r()*.6,0,2])}this.koy(m.ev,E);
  const U=[],Q=[];for(let z=-124;z<230;z+=16){const x=143;U.push([x,Math.max(1,arazi(x,z)),z,0,0,1,0,2]);if((z+124)%48===0)Q.push([x,Math.max(1,arazi(x,z)),z,0,0,1,0,2])}
  for(let z=-140;z<10;z+=16)U.push([19+4*Math.sin(z*.02),arazi(19,z)-1,z,.08*Math.cos(z*.02),0,.62,0,2]);for(let z=-138;z<20;z+=16)U.push([57,Math.max(.6,arazi(57,z)),z,0,0,.62,0,2]);for(let x=20;x<58;x+=10)U.push([x,arazi(x,10)-1,10,1.5708,0,.62,0,2]);
  Q.push([19,arazi(19,8)-1,8,0,0,.72,0,2],[23,arazi(23,-60)-1,-60,0,0,.72,0,2],[57,1,10,0,0,.72,0,2],[58,1,-136,0,0,.95,0,2]);this.koy(m.sur,U);this.koy(m.kule,Q);
  this.koy(m.galata,[[38,arazi(38,-30)-1,-30,0,0,.9,0,2]]);this.koy(m.sofya,[[202,arazi(202,-62)-1,-62,0,0,.92,0,2]]);
  /* zincir: Galata'dan kente */const zx=[58,143],zz=-138,B=[],S=[];this.zn=[(zx[0]+zx[1])/2,2,zz];const N=74;for(let i=0;i<=N;i++){const u=i/N,x=lerp(zx[0],zx[1],u),z=zz-9*Math.sin(u*3.14);const k=(u*12)%1;B.push([x,.75-.45*Math.sin(k*3.14)+7*Math.pow(Math.abs(u*2-1),18),z,1.5708,0,2.4,i%2*1.57,0]);if(i%6===3)S.push([x,.15,z,0,0,2.1,0,0])}this.koy(m.bakla,B);this.koy(m.samandira,S);
  const O=[];for(let i=0;i<5200;i++){const a=r()<.5?-1:1,x=a*(3.2+Math.pow(r(),1.6)*20),z=-75+r()*160;const h=arazi(x,z);if(h<1.2||h>60)continue;O.push([x,h,z,r()*6.28,0,.8+r()*1.0,0,0])}this.koy(m.ot,O);
  this.ktk=[];for(let z=-92;z<90;z+=1.55)this.ktk.push(z)}
 sifir(){this.z=-34;this.hiz=0;this.cek=0;this.ger=0;this.T=-1;this.ds=0;this.fz=0;this.kay=0;this.bakX=this.bakH=0;this.bitti=0;this.parca=null}
 /* parmak: aşağı çekiş, 0..1 ekran boyu */
 cekis(d){if(this.T>=0)return;this.cek+=Math.max(0,d)*10;this.kay+=Math.max(0,d)*3.4;this.cek=Math.min(this.cek,4.6)}
 her(t,dt){this.t=t;const z0=this.z;
  if(this.T<0){/* gerginlik gemiyi yener, gemi ağır ağır yürür */const g0=YU(.05,1.1,this.cek);this.ger+=(g0-this.ger)*Math.min(1,dt*7);const hed=this.cek>.32?Math.min(2.9,(this.cek-.2)*2.1):0;this.hiz+=(hed-this.hiz)*Math.min(1,dt*(hed>this.hiz?1.5:3.2));if(this.hiz<.012&&!hed)this.hiz=0;const a=this.hiz*dt;this.z+=a;this.cek=Math.max(0,this.cek-a*.92-dt*.05);
   if(this.z>-1.5){this.T=0;this.hiz=Math.max(this.hiz,1.2);this.tepe?.()}}
  else{this.T+=dt;this.ger*=Math.exp(-dt*5);const e=duruş(this.z)[1],su=this.z>ZH-4;const iv=su?-this.hiz*this.hiz*.0065-this.hiz*.17:Math.max(2.1,-Math.sin(e)*12)-this.hiz*.055;this.hiz=Math.max(0,Math.min(16,this.hiz+iv*dt));this.z+=this.hiz*dt;if(this.z>ZH-3&&!this.ds){this.ds=.001;this.vur=t;this.sicra?.()}if(this.ds)this.ds+=dt;if(this.ds>5.2&&!this.bitti){this.bitti=1;this.son?.()}}
  this.fz+=(this.z-z0)*(this.T<0?2.7:0);this.bakX+=(this.bakH-this.bakX)*Math.min(1,dt*4)}
 kamera(){const T=this.T,z=this.z,p=kis((z+34)/33,0,1);let e,h,f=.98;const t=this.t,sl=[Math.sin(t*.9)*.05,Math.sin(t*1.3+1)*.04,0];
  const u=lerp(22.5,17.,p),cz=z+13.5+u,cy=Math.max(yolY(cz),0)+lerp(5.6,4.4,p);const a0=[lerp(2.2,-1.2,p),cy,cz],b0=[lerp(-.2,.1,p),duruş(z)[0]+lerp(3.7,4.7,p),z+8];
  if(T<0){e=a0;h=b0}
  else{/* tepeden aşağı: kamera gemiden önce iner, sonra yükselir */const d=this.ds||0;const zc=Math.max(z+13.5+17+YU(0,3,T)*2.5+YU(2.5,5,T)*7,0);const A=[lerp(-1.2,3.0,YU(0,4,T)),0,Math.min(zc,150)];A[1]=Math.max(yolY(A[2]),0)+lerp(4.4,6.4,YU(0,2.4,T))-YU(3.5,6.5,T)*2.2;const B=[lerp(.1,.6,YU(0,3,T)),duruş(z)[0]+lerp(5.2,2.9,YU(1,5,T)),z+7];
   const k=YU(1.7,8.5,d),C=[31+this.bakX*70,112,334],D=[44,0,0];e=V3.ara(A,C,k);e[1]+=Math.sin(k*3.14)*6;h=V3.ara(B,D,YU(1.3,7.4,d));f=lerp(.98,.90,k)}
  if(this.W/this.H>.8){f*=.80}return{e:V3.top(e,sl),h,f}}
 boyut(W,H){this.W=W;this.H=H;const o=Math.min(devicePixelRatio||1,1.75)*this.q;this.c.width=Math.round(W*o);this.c.height=Math.round(H*o)}
 modelCiz(P,ad,go){const g=this.g,m=this.mo[ad],n=go&&m.gn!==undefined?Math.min(m.gn,m.n):m.n;if(!n)return;g.uniform4fv(P.u.mo,m.mo);g.uniform4fv(P.u.ky,m.ky);g.bindVertexArray(m.va);m.nt?g.drawElementsInstanced(g.TRIANGLES,m.nt,g.UNSIGNED_SHORT,0,n):g.drawArraysInstanced(g.TRIANGLES,0,m.nv,n)}
 gemiler(){const L=[],T=this.T,d=this.ds||0;const bas=duruş(this.z);let yb=0;if(this.z>ZH-10)yb=Math.sin(this.t*1.1)*.10+Math.sin(d*2.6)*1.1*Math.exp(-d*.75)*Math.min(1,d);
  L.push({x:0,y:bas[0]+yb,z:this.z,e:bas[1]-(this.z>ZH?Math.sin(d*2.2)*.07*Math.exp(-d*.6):0),h:this.hiz,yaw:0});
  /* arkadan gelen gemiler */for(let i=1;i<=7;i++){const s0=-34-38*i;let z=this.z<-1?s0+0:s0;const u=Math.max(0,T-1.2);z=s0+(T<0?(this.z+34)*.9:33)+u*9.5;let x=0,y,e,h=T<0?0:8;let yaw=0;if(z>ZH){const w=z-ZH;const ya=[0,.80,1.45,.35,1.12,.05,1.7,.6][i];z=ZH+Math.min(w,20+(i%3)*9+w*.18);yaw=ya*.7*YU(0,20,w);x=ya*Math.min(w,95)*.42;h=Math.max(0,8-w*.12)}if(z<ZB+6)continue;[y,e]=duruş(z);if(z>ZH-4)y+=Math.sin(this.t*1.1+i)*.1;L.push({x,y,z,e,h,yaw,uz:1})}
  /* zincirin dışında bekleyenler ve içeride savunanlar */if(T>=0)for(const[x,z,yaw]of[[78,-196,.3],[104,-214,-.4],[128,-190,.15],[70,-240,.9],[82,-112,1.4],[112,-114,1.75]])L.push({x,y:SU+Math.sin(this.t+x)*.12,z,e:0,h:0,yaw,uz:1});
  return L}
 ciz(){const g=this.g,t=this.t;if(!this.iyi||g.isContextLost())return;const K=this.kamera(),{e:goz}=K,W=this.c.width,H=this.c.height,as=W/H,vm=M4.bak(goz,K.h),P=M4.per(K.f,as,.25,4200),vp=M4.carp(P,vm),km=[vm[0],vm[4],vm[8],vm[1],vm[5],vm[9],vm[2],vm[6],vm[10]];this.vp=vp;
  const m=this.mo,G=this.gemiler(),T=this.T,ay=this.ay=V3.bir([.085,.150,-1]);const y0=yolY(this.z);
  this.koy(m.gemi,G.map(q=>[q.x,q.y,q.z,q.yaw,q.e,1,0,0]));
  /* kütükler */const kt=[];for(const z of this.ktk){const y=yolY(z),dz=z-this.z;let a=0;if(dz>-14&&dz<14||T>=0)a=this.z*4.7;if(z>goz[2]-2&&T<0)continue;const yk=Math.abs(dz)<12;kt.push([0,y+.20,z,0,a+gz(z,1)*6,1+.0*yk,0,0])}this.koy(m.kutuk,kt);
  /* adamlar, öküzler */const C=[],A=[],Me=[],is=[],Lv=[],ac=T<0?YU(-7,-1,this.z)*0:1,yan=T<0?0:YU(0,2.2,T),z=T<0?this.z:Math.max(-1.5,0),yr=T<0?kis(this.hiz/1.2,0,1):(1-YU(1.6,2.4,T));const fz=this.fz+(T<0?0:Math.min(T,2.4)*5),eg=q=>-Math.atan2(yolY(q+.8)-yolY(q-.8),1.6);
  const yer=(x,q)=>arazi(x,q);
  for(let i=0;i<3;i++){const q=z+18.6+i*4.5,x=0+yan*0;for(const s of[-1,1]){const xx=s*(2.05+yan*(5.5+i*.4)),qq=q+yan*1.5;C.push([xx,yer(xx,qq)+.05,qq,s*yan*.9,eg(qq),1,fz*1.25+i*1.3+s,yr])}}
  for(let i=0;i<9;i++)for(const s of[-1,1]){const q=z+14.8+i*1.85,xx=s*(4.6+(i%2)*.55+yan*4.5);A.push([xx,yer(xx,q)+.02,q,s*yan*.8,eg(q)*.0+.0,1.04+.06*gz(i,s),fz*1.6+i*2.1+s,yr])}
  for(let i=0;i<4;i++)for(const s of[-1,1]){const q=z-7+i*3.1,xx=s*(4.9+.4*gz(i,s+4)+yan*2);if(T<0||T<3)A.push([xx,yer(xx,q)+.02,q,-s*.10,0,1.05,fz*1.6+i*3+s*2,yr])}
  /* meşaleler */const mes=(x,q,b,y)=>{Me.push([x,yer(x,q)+.02,q,b,0,1.08,fz*1.6+q,y]);const c=Math.cos(b),s=Math.sin(b),px=.375*1.08,pz=.365*1.08;return[x+c*px+s*pz,yer(x,q)+2.62,q-s*px+c*pz]};
  const at=[];for(const[x,dq]of[[-6.6,24],[6.4,17.5],[-5.3,10],[5.2,8],[-5.6,-5]]){const xx=x+Math.sign(x)*yan*3,q=z+dq;at.push([...mes(xx,q,Math.sign(x)*(yan*.6-.15),yr),1])}
  for(const q of[8,19,30,41,52,63,74,85])for(const s of[-1,1]){if((q+s)%4===0&&0)continue;const x=s*(5.1+gz(q,s)*.8);if(Math.hypot(x-goz[0],q+s*2.5-goz[2])<9)continue;at.push([...mes(x,q+s*2.5,-s*1.2,0),1])}
  const uzk=(this.ds||0)>5;if(T>=0||goz[2]<-20)for(const q of[-52,-72,-94,-118])at.push([...mes((q%4?1:-1)*6.4,q,0,0),1]);
  if(T>=0)for(const[x,z,y]of[[58,-136,14.5],[143,-138,16],[143,-60,14],[38,-30,27]])at.push([x,y,z,1.4]);
  this.koy(m.cift,uzk?[]:C);this.koy(m.cek,uzk?[]:A);this.koy(m.mes,Me);
  /* gemi fenerleri ve gemideki meşaleler */const ge=[];G.forEach((q,i)=>{const c=Math.cos(q.yaw),s=Math.sin(q.yaw),yk=(X,Y,Z)=>{const y=Math.cos(q.e)*Y+Math.sin(q.e)*Z,zz=-Math.sin(q.e)*Y+Math.cos(q.e)*Z;return[q.x+c*X+s*zz,q.y+y,q.z-s*X+c*zz]};ge.push([...yk(0,5.8,-14.3),.8,1]);ge.push([...yk(1.6,4.6,7),.75,0],[...yk(-1.7,4.4,-3),.75,0])});
  const ti=(a,i)=>.80+.20*Math.sin(t*11+i*4.1)*Math.sin(t*7.3+i*2.7)+.10*Math.sin(t*23+i);
  const hepsi=[...at.map((a,i)=>[a[0],a[1]+.25,a[2],7.5*ti(a,i)]),...ge.map((a,i)=>[a[0],a[1]+.2,a[2],4.5*ti(a,i+40)])],od=T<0?[0,0,this.z+12]:V3.ara([0,0,this.z+4],[0,0,60],YU(2,8,this.ds||0));
  const S=[...hepsi].sort((a,b)=>Math.hypot(a[0]-od[0],a[2]-od[2])-Math.hypot(b[0]-od[0],b[2]-od[2])).slice(0,10);while(S.length<10)S.push([0,-99,0,0]);const isD=new Float32Array(S.flat());
  /* uzakta küçük kalmasın diye parlama uzaklıkla büyür */const uz=(p)=>Math.hypot(p[0]-goz[0],p[1]-goz[1],p[2]-goz[2]),lv=(x,y,z,s,k,gu,to,yo)=>Lv.push([x,y,z,s,k,gu,to,yo]);
  at.forEach((a,i)=>{const u=uz(a),b=ti(a,i);lv(a[0],a[1],a[2],.62+u*.0028,1,1.05,gz(i,3),0);lv(a[0],a[1]+.35,a[2],1.5+u*.018,0,.34*b,0,0);lv(a[0],a[1]+.35,a[2],5.5+u*.01,0,.050*b,0,0)});
  ge.forEach((a,i)=>{const u=uz(a),b=ti(a,i+40);if(!a[4])lv(a[0],a[1],a[2],.45+u*.0026,1,1,gz(i,8),0);lv(a[0],a[1]+.2,a[2],1.1+u*.016,0,.36*b,0,0)});
  /* sis, duman, kıvılcım */if(!sakin||1){for(let i=0;i<16;i++){const q=(i/16+t*.004)%1,x=(gz(i,1)-.5)*34,zz=(T<0?this.z:kis(this.z,-10,60))-30+gz(i,2)*66;lv(x+Math.sin(t*.1+i)*2,arazi(x,zz)+1.0+gz(i,5),zz,5+gz(i,3)*5,2,.075,gz(i,4),Math.abs(x)<9?.45:.1)}}
  at.slice(0,9).forEach((a,i)=>{for(let k=0;k<5;k++){const q=(t*.55+k/5+gz(i,k))%1;lv(a[0]+Math.sin(t*2+k*3+i)*.25*q+q*.4,a[1]+.4+q*2.6,a[2]+q*.3,.028*(1-q)+.006,3,2.6*(1-q),0,1)}});
  /* çarpma suyu */const d=this.ds||0;if(d>0&&d<3.2){if(!this.parca){this.parca=[];for(let i=0;i<340;i++){const s=i%2?1:-1,a=(gz(i,1)*.9+.1);this.parca.push([s*(1.2+gz(i,2)*2.4),-4+gz(i,3)*20,s*(2+7*a*gz(i,6)),4+9*Math.pow(gz(i,4),1.5),4+gz(i,5)*10,gz(i,7)*.9,.10+.34*gz(i,8)])}}
   for(const q of this.parca){const u=d-q[5]*.8;if(u<0)continue;const y=.2+q[3]*u-4.9*u*u;if(y<-.2)continue;lv(q[0]+q[2]*u,y,ZH+4+q[1]+q[4]*u*.8,q[6]*(1+u*1.6),3,.42*Math.exp(-u*1.1),0,.22)}
   for(let i=0;i<34;i++){const s=i%2?1:-1,u=d;lv(s*(2+gz(i,1)*3+u*3.2),.5+gz(i,2)*3.4*Math.exp(-u*.9)*Math.min(1,u*3),ZH-1+gz(i,3)*24+u*6,1.2+u*1.5+gz(i,4)*1.6,4,.85*Math.exp(-u*1.15)*Math.min(1,u*5),gz(i,9),.10+.3*gz(i,6))}}
  if(!T&&0)return;
  Lv.length=Math.min(Lv.length,900);Lv.forEach((a,i)=>this.lD.set(a,i*8));
  /* gölge */const gr=T>=0&&this.ds>3.5?95:34,gh=[0,yolY(Math.min(this.z,80))+2,T<0?this.z+8:lerp(this.z+6,70,YU(3,6,this.ds||0))],gv=M4.bak(V3.top(gh,ay,170),gh),gM=M4.carp(M4.ort(gr,gr*.62,1,420),gv);
  g.enable(g.DEPTH_TEST);g.depthMask(true);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.bindFramebuffer(g.FRAMEBUFFER,this.gF);g.viewport(0,0,this.gB,this.gB);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(this.MG.p);g.uniformMatrix4fv(this.MG.u.vp,false,gM);g.uniform1f(this.MG.u.tz,t);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(2,4);
  for(const k of['gemi','cift','cek','mes','servi','kutuk'])this.modelCiz(this.MG,k,1);g.disable(g.POLYGON_OFFSET_FILL);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.gT);
  const or=Q=>{g.useProgram(Q.p);const u=Q.u;u.vp&&g.uniformMatrix4fv(u.vp,false,vp);u.goz&&g.uniform3fv(u.goz,goz);u.ayY&&g.uniform3fv(u.ayY,ay);u.is&&g.uniform4fv(u.is,isD);u.gM&&g.uniformMatrix4fv(u.gM,false,gM);u.gol&&g.uniform1i(u.gol,0);u.t&&g.uniform1f(u.t,t);u.tz&&g.uniform1f(u.tz,t);u.sis&&g.uniform1f(u.sis,lerp(.0042,.0011,YU(20,90,goz[1])));u.km&&g.uniformMatrix3fv(u.km,false,km);return u};
  or(this.MP);for(const k of['gemi','cift','cek','mes','kutuk','servi','ot','sur','kule','galata','sofya','ev','samandira','bakla'])this.modelCiz(this.MP,k);
  or(this.AP);g.bindVertexArray(this.av);g.drawElements(g.TRIANGLES,this.an,g.UNSIGNED_INT,0);
  let u=or(this.SP);const gm=new Float32Array(28);G.slice(0,7).forEach((q,i)=>gm.set([q.x,q.z,kis(q.h/9,0,1),q.z>ZH-9?1:0],i*4));g.uniform4fv(u.gm,gm);g.uniform1f(u.ds,d);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLE_STRIP,0,4);
  if(T<.6){u=or(this.HP);const hl=(a,b,s,ti,r,k)=>{g.uniform3fv(u.h0,a);g.uniform3fv(u.h1_,b);g.uniform4f(u.hk,s,ti,r,k);g.drawArrays(g.TRIANGLE_STRIP,0,128)};const q=G[0],yk=(X,Y,Z)=>[X,q.y+Math.cos(q.e)*Y+Math.sin(q.e)*Z,q.z-Math.sin(q.e)*Y+Math.cos(q.e)*Z];
   const f=[-km[6],-km[7],-km[8]],R=[km[0],km[1],km[2]],U=[km[3],km[4],km[5]];const el=V3.top(V3.top(V3.top(goz,f,1.7),U,-1.12+(this.elY||0)*.0),R,.10);
   if(T<0)hl(yk(0,1.5,13.2),el,lerp(1.5,.10,this.ger),this.ger*Math.min(1,this.hiz*.0+this.titre||0)*.02,.062,-this.kay);
   for(const s of[-1,1]){const z1=z+18.6;hl(yk(s*.4,1.3,12.6),[s*2.05,yolY(z1)+.95,z1-2.3],.25*(1-this.ger),0,.035,this.z);for(let i=0;i<2;i++){const a=z+18.6+i*4.5;hl([s*2.05,yolY(a)+1.4,a+.9],[s*2.05,yolY(a+4.5)+.95,a+2.4],.05,0,.03,this.z)}
    hl(yk(s*2.2,2.5,8),[s*4.75,yolY(z+14)+1.05,z+14.1],.3*(1-this.ger)+.05,0,.028,this.z);hl([s*4.75,yolY(z+14)+1.05,z+14.1],[s*5.0,yolY(z+30.4)+1.35,z+30.4],.10,0,.026,this.z);hl(yk(s*2.3,2.5,-6),[s*5,yolY(z+3)+1.3,z+3.2],.35,0,.026,this.z)}}
  u=or(this.GP);g.uniform2f(u.fo,Math.tan(K.f/2)*as,Math.tan(K.f/2));g.depthFunc(g.LEQUAL);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3);
  or(this.LP);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);g.bindVertexArray(this.lv);g.bindBuffer(g.ARRAY_BUFFER,this.lb);g.bufferSubData(g.ARRAY_BUFFER,0,this.lD.subarray(0,Lv.length*8));g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,Lv.length);g.depthMask(true);g.disable(g.BLEND)}
 ekran(p){const v=this.vp;if(!v)return null;const w=v[3]*p[0]+v[7]*p[1]+v[11]*p[2]+v[15];return[(((v[0]*p[0]+v[4]*p[1]+v[8]*p[2]+v[12])/w)*.5+.5)*this.W,(.5-((v[1]*p[0]+v[5]*p[1]+v[9]*p[2]+v[13])/w)*.5)*this.H]}}
