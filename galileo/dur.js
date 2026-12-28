/* dur.js: Galileo'nun teleskobu. Üç katman: 1) merceğin içindeki gök (kırılma saçağı, titreme, bulanıklık), 2) yıldız ve uydu noktaları, 3) yörüngelerin üç boyutlu görünüşü.
   Uydu yerleri PyEphem ile 1610 için hesaplandı (Padova, günbatımından bir saat sonra) ve Sidereus Nuncius'taki dizilişle karşılaştırıldı: 7, 8, 10 ve 13 Ocak uyuyor.
   HARITA/DERIN: Hipparcos yıldızları (d3-celestial, BSD-3), derece; doğu solda. */
'use strict';
const HARITA=[[-8.44,-23.6,0.1],[-11.93,32.05,0.2],[-1.42,6.69,0.9],[-14.05,16.53,1.6],[-12.41,-6.08,1.6],[-17.43,24.28,1.7],[-18.69,25.0,1.7],[11.17,-28.14,1.8],[-16.43,-23.87,1.9],[15.85,-19.44,2.1],[-16.26,23.39,2.2],[-18.18,-15.91,2.6],[-5.69,-10.15,2.7],[7.66,-8.98,2.8],[-10.04,28.74,2.8],[-17.48,29.36,2.8],[13.56,-32.67,2.9],[9.72,-1.27,2.9],[6.29,-17.17,2.9],[8.28,-25.48,3.0],[-5.96,-21.08,3.0],[-15.84,1.17,3.0],[-5.03,16.29,3.2],[-7.04,-18.49,3.2],[16.86,-17.38,3.3],[7.23,10.6,3.4],[0.32,7.34,3.4],[-14.37,25.71,3.4],[-16.34,12.65,3.4],[0.33,4.02,3.5],[16.43,13.59,3.6],[9.34,-1.19,3.6],[2.47,7.57,3.6],[-12.71,30.56,3.6],[15.77,12.91,3.7],[10.31,-1.32,3.7],[-5.41,17.67,3.7],[-6.27,20.91,3.7],[-6.27,-18.26,3.7],[14.79,-23.41,3.8],[9.73,-9.56,3.8],[8.49,-20.02,3.8],[1.69,5.65,3.8],[0.34,7.25,3.8],[-18.19,25.74,3.8],[15.44,-32.32,3.9],[10.08,-1.56,3.9],[6.83,17.24,3.9],[-1.66,27.03,3.9],[13.81,-28.39,4.0],[6.37,-12.86,4.0],[3.76,-25.0,4.0],[4.83,30.72,4.0],[-4.08,26.91,4.0],[-16.14,-17.57,4.0],[18.16,-29.07,4.1],[14.58,9.7,4.1],[9.99,-1.13,4.1],[2.63,-25.68,4.1],[-6.46,9.59,4.1],[-14.45,31.55,4.1],[-16.84,13.28,4.1],[19.9,-17.47,4.2],[3.95,-27.8,4.2],[1.07,0.9,4.2],[-1.41,13.09,4.2],[-1.29,-18.23,4.2],[-10.49,32.69,4.2],[-15.54,16.86,4.2],[18.57,2.3,4.3],[9.35,-26.05,4.3],[13.88,22.77,4.3],[10.21,-1.67,4.3],[3.63,14.35,4.3],[1.08,5.27,4.3],[0.85,0.38,4.3],[-2.01,10.71,4.3],[-2.82,0.21,4.3],[-5.17,14.31,4.3],[-14.82,3.89,4.3],[-16.27,-24.91,4.3],[10.42,-26.0,4.4],[5.87,0.99,4.4],[3.93,31.6,4.4],[-6.07,29.22,4.4],[-4.33,-31.46,4.4],[-16.3,13.12,4.4],[-19.93,1.55,4.4],[15.31,-6.89,4.5],[9.41,26.49,4.5],[0.88,7.59,4.5],[-7.4,21.64,4.5],[-11.19,20.31,4.5],[-10.15,-10.71,4.5],[-17.85,18.61,4.5],[-15.67,-17.52,4.5],[15.5,-17.94,4.6],[1.99,-27.64,4.6],[-6.21,13.01,4.6],[-7.7,1.4,4.6],[-14.7,19.89,4.6],[-16.59,30.92,4.6],[-17.41,28.2,4.6],[-18.58,-5.88,4.6],[17.96,-18.49,4.7],[10.37,-27.62,4.7],[15.81,28.53,4.7],[2.94,-17.47,4.7],[0.83,8.5,4.7],[-0.94,8.37,4.7],[-2.24,7.28,4.7],[-5.5,8.88,4.7],[-8.38,7.6,4.7],[-9.61,-17.57,4.7],[-13.55,23.61,4.7],[-15.7,24.26,4.7],[-13.38,-9.87,4.7],[-16.4,-15.66,4.7],[20.0,32.45,4.8],[14.91,-12.18,4.8],[18.29,19.37,4.8],[4.02,13.97,4.8],[1.52,-23.64,4.8],[1.41,5.75,4.8],[-0.14,7.01,4.8],[-4.6,-13.68,4.8],[-8.39,31.02,4.8],[-9.62,7.34,4.8],[-8.66,-15.8,4.8],[-17.38,29.47,4.8],[-18.48,30.74,4.8],[-17.24,5.75,4.8],[-19.91,-4.36,4.8],[18.85,-13.89,4.9],[17.62,1.06,4.9],[2.98,2.59,4.9],[1.99,-11.42,4.9],[-0.49,23.57,4.9],[-4.01,-14.45,4.9],[-5.87,-14.96,4.9],[-8.9,4.3,4.9],[-14.22,21.23,4.9],[-13.41,0.61,4.9],[-18.92,21.33,4.9],[-18.06,-2.64,4.9],[-19.71,9.51,4.9],[-19.69,-29.61,4.9],[12.87,-21.42,5.0],[10.68,-27.19,5.0],[9.97,-11.3,5.0],[2.14,-4.17,5.0],[0.38,6.85,5.0],[-6.06,-29.3,5.0],[-11.44,0.63,5.0],[-13.63,19.48,5.0],[-17.41,28.8,5.0],[-17.44,28.83,5.0],[-18.66,24.13,5.0]],DERIN=[[9.717,-1.268,2.9,-0.1],[9.336,-1.188,3.6,-0.1],[10.315,-1.322,3.7,-0.1],[10.077,-1.561,3.9,-0.1],[9.995,-1.13,4.1,-0.1],[10.21,-1.672,4.3,-0.1],[0.851,0.384,4.3,0.3],[-2.819,0.214,4.3,-0.1],[-7.702,1.398,4.6,0.2],[9.325,-1.271,5.0,-0.1],[9.569,-0.566,5.4,-0.1],[10.317,-1.501,5.5,-0.0],[5.854,-1.038,5.5,0.8],[0.623,0.202,5.5,-0.1],[10.191,-2.047,5.7,-0.1],[10.043,-1.747,5.8,-0.0],[-8.822,1.216,5.8,0.2],[7.577,-0.19,6.0,0.0],[-1.489,-0.149,6.0,0.4],[9.231,-0.836,6.2,-0.0],[7.417,-1.475,6.2,1.4],[-3.02,-0.924,6.2,0.5],[1.368,-1.108,6.3,0.2],[-3.598,-0.477,6.3,0.1],[10.013,-1.718,6.4,-0.0],[9.508,-2.144,6.4,1.7],[9.399,-0.994,6.5,0.4],[6.681,-0.169,6.5,0.1],[-5.413,-0.226,6.5,1.0],[9.267,-1.513,6.6,-0.0],[9.166,-0.969,6.7,0.1],[-8.204,-0.112,6.7,0.1],[10.174,-0.334,6.8,0.1],[9.799,-1.693,6.8,0.0],[9.702,-1.452,6.8,0.1],[8.742,-2.265,6.8,0.2],[8.568,-2.253,6.8,0.6],[3.563,-0.545,6.8,1.1],[-1.097,0.503,6.8,0.5],[4.856,0.013,6.9,0.3],[-3.201,0.218,6.9,0.0],[9.791,-0.891,7.0,0.5],[9.771,-0.967,7.0,0.0],[9.466,-1.492,7.0,0.1],[8.95,-1.068,7.0,0.1],[4.834,-0.76,7.0,1.1],[1.442,0.227,7.0,1.8],[-0.28,-0.146,7.1,1.7],[-8.482,0.425,7.1,0.1],[7.231,-1.082,7.2,0.0],[4.03,-0.436,7.2,1.0],[2.276,-0.418,7.2,1.1],[1.478,-1.214,7.2,0.5],[-0.086,-0.389,7.2,0.4],[-2.756,-0.84,7.2,0.5],[-6.031,0.49,7.2,1.2],[7.093,-0.619,7.4,1.1],[4.629,-0.955,7.4,0.2],[10.5,-2.316,7.5,0.1],[-0.368,0.355,7.5,0.2],[-2.036,0.035,7.5,0.6],[-6.111,-0.236,7.5,0.5],[-9.327,0.747,7.5,0.2],[2.71,0.366,7.6,0.5],[3.949,-0.38,7.7,1.5],[-0.793,-1.082,7.8,0.3],[-4.585,1.174,7.8,0.2],[-7.147,-0.431,7.8,0.3],[10.624,-0.877,7.9,0.3],[3.333,-0.921,7.9,1.8],[2.496,-0.852,7.9,1.0],[-7.996,1.327,7.9,0.3],[8.11,-0.248,8.0,0.0],[1.27,0.453,8.0,0.4],[-5.752,0.933,8.0,0.4],[3.544,-0.422,8.1,0.7],[1.071,-0.592,8.1,0.2],[-9.58,0.75,8.1,0.8],[-9.571,0.502,8.1,0.2],[5.926,-0.34,8.2,0.7],[4.087,-1.433,8.2,1.3],[3.694,0.442,8.2,0.2],[1.376,-1.111,8.2,0.4],[-3.751,-0.528,8.2,1.2],[8.435,-0.189,8.3,1.5],[7.715,-0.173,8.3,0.3],[5.663,-0.719,8.3,0.5],[5.657,-0.088,8.3,1.2],[-9.034,1.413,8.3,0.3],[7.966,-0.399,8.4,1.0],[-9.525,1.083,8.4,0.2],[0.38,-0.918,8.5,1.8],[-2.129,0.531,8.5,0.3],[-4.545,-0.273,8.5,0.6],[-8.887,1.102,8.5,0.3],[-8.82,-0.306,8.5,0.2],[-5.123,-0.651,8.6,1.3],[-6.606,-0.803,8.6,0.3],[-7.249,-0.1,8.6,1.3],[7.104,0.024,8.7,0.6],[5.984,-1.887,8.7,0.6],[-2.703,0.441,8.7,1.7],[-6.968,0.429,8.7,0.2],[7.424,0.071,8.8,0.6],[5.435,-1.648,8.8,1.8],[1.772,0.526,8.8,1.0],[-2.475,-0.633,8.8,0.7],[-5.021,-0.249,8.8,0.3],[-5.344,0.861,8.8,1.0],[-7.848,0.44,8.8,0.2],[8.779,-1.618,8.9,0.4],[4.132,-1.297,8.9,0.4],[3.394,-1.155,8.9,0.3],[2.32,-0.578,8.9,0.6],[-1.216,0.149,8.9,0.8],[-2.783,0.111,8.9,0.5],[-8.009,-0.611,8.9,0.6],[10.386,-0.474,9.0,0.4],[-1.102,-1.049,9.0,0.7],[-7.058,0.401,9.0,0.3],[4.558,-0.972,9.1,0.7],[3.861,0.186,9.1,0.6],[2.74,-1.407,9.1,0.4],[-0.879,-1.305,9.1,0.5],[-8.655,-0.36,9.1,0.5],[11.17,-0.758,9.2,0.4],[-5.443,0.069,9.3,0.5],[8.438,-1.794,9.4,0.5],[4.138,-0.501,9.4,1.1],[0.482,-1.246,9.4,0.9],[-2.319,-0.125,9.4,0.8],[-4.338,0.816,9.4,0.5],[2.14,0.233,9.5,0.4],[-1.646,0.906,9.5,0.8],[-6.751,1.3,9.5,0.6],[4.546,-0.994,9.6,0.6],[-5.825,1.407,9.6,0.7],[-6.0,0.797,9.6,0.5]],JUP=[-8.234,.514],ULK=[9.95,-1.3];
/* uydular: [doğu, güney, bize doğru] Jüpiter yarıçapı; m: teleskobun baktığı yer (yay dakikası, doğu +) */
const GECE={7:{r:.3834,m:1.75,u:[[5.877,.051,.573],[6.028,.355,7.292],[-14.194,.152,4.749],[23.882,-.386,-10.896]]},8:{r:.3826,m:-1.3,u:[[-5.115,-.153,-2.973],[-8.203,.18,4.681],[-12.689,-.405,-7.951],[26.284,.042,-1.245]]},10:{r:.3808,m:2,u:[[-1.306,-.263,-5.784],[9.355,-.011,-.767],[10.215,-.468,-10.998],[20.098,.823,17.202]]},13:{r:.378,m:-.2,u:[[-5.04,.133,3.055],[4.575,-.36,-8.12],[-3.617,.648,14.534],[-6.773,1.145,25.681]]}};
/* yörünge: yarıçap, günlük açı, 13 Ocak 1610 akşamındaki açı (hesaba oturtuldu, 14 günde en çok 0,2 Jüpiter yarıçapı sapar) */
const YOR=[[5.906,-3.55234,5.26491],[9.398,-1.770011,2.63758],[14.99,-.879171,6.03722],[26.357,-.377415,6.02227]],UAD=['Io','Europa','Ganymede','Callisto'],UPAR=[1,.86,1.32,.62],URNK=[[1,.95,.78],[1,.98,.93],[1,.94,.85],[.93,.92,.95]];

const OrtFs=`uniform vec2 bo,L;uniform float R,t,cz;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*3.7);}
float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*gu(p)+.26*gu(p*2.07+5.3)+.15*gu(p*4.3+1.7)+.09*gu(p*8.9+9.1);}
/* merceğin kenarı: elle kesilmiş karton halka gibi eğri büğrü */
float ken(vec2 q){float a=atan(q.y,q.x);vec2 k=vec2(cos(a),sin(a));return R*(1.+.026*(gu(k*1.6+3.)-.5)+.014*(gu(k*4.5+9.)-.5)+.006*(gu(k*17.)-.5));}
vec3 alan(vec2 q,float Rk){float d=length(q+vec2(.035,-.02)*R)/Rk;return 1.-vec3(smoothstep(.76,.990,d),smoothstep(.735,.960,d),smoothstep(.70,.930,d));}
`;
const GokFs=OrtFs+`uniform vec2 J;uniform float rj,gun,bul,jp;
void main(){vec2 P=vec2(gl_FragCoord.x,bo.y-gl_FragCoord.y),q=P-L;float d=length(q),Rk=ken(q);
  float px=cz,ic=1.-smoothstep(Rk-1.2*px,Rk+1.2*px,d);
  /* kâğıda yayılan mürekkep lekesi */
  float ya=fb(P/(26.*px)+3.),lek=(1.-smoothstep(Rk,Rk*(1.012+.05*ya*ya),d))*.30*smoothstep(.25,.62,ya);
  if(ic<=0.&&lek<=0.){o=vec4(0.);return;}
  /* borunun içi: sepya mürekkep, kenarda koyulaşan leke çizgisi */
  float g1=fb(P/(9.*px)),g2=gu(P/(1.7*px));vec3 boru=mix(vec3(.105,.062,.092),vec3(.045,.026,.046),smoothstep(.72,1.,d/Rk))*(.78+.4*g1+.12*g2);
  boru+=vec3(.10,.07,.075)*smoothstep(.90,.965,d/Rk)*(1.-smoothstep(.965,1.,d/Rk))*(.35+.65*g1)*(.5+.5*dot(normalize(q+.001),vec2(-.5,-.86)));
  vec3 al=alan(q,Rk);vec2 u=q/R;
  /* gök: akşamın son ışığı, yeşilimsi cam, lekeli mercek */
  vec3 gk=mix(vec3(.132,.122,.205),vec3(.066,.056,.112),smoothstep(0.,1.05,length(u-vec2(.10,.16))))+vec3(.030,.040,.010)*smoothstep(.9,-.6,u.x+u.y*.6);
  float cam=fb(u*2.3+7.),dam=fb(vec2(dot(u,vec2(.8,.6))*1.3+cam*1.4,dot(u,vec2(-.6,.8))*7.));gk*=.66+.44*cam+.34*(dam-.45);   // dalgalı cam
  {vec2 kc=floor(u*5.+20.),kf=fract(u*5.+20.)-.5;float kr=h1(kc);if(kr>.72){vec2 ko=(vec2(h1(kc+7.),h1(kc+13.))-.5)*.6;float kd=length(kf-ko),kR=.05+.10*h1(kc+5.);gk*=1.+.30*(smoothstep(kR*1.25,kR,kd)-1.35*smoothstep(kR,kR*.72,kd))*(.5+.5*kr);}}   // cam içindeki hava kabarcıkları
  gk+=vec3(.020,.020,.030)*(h1(P+floor(t*14.)*7.7)-.5);                            // gözün karanlıktaki kumlanması
  /* Jüpiter */
  if(jp>0.){vec2 s=P-J;float a=atan(s.y,s.x);vec2 kn=s/rj;
    kn+=.105*vec2(gu(kn*1.5+vec2(t*2.3,0.))-.5,gu(kn*1.5+vec2(9.,t*2.1))-.5)+.045*vec2(gu(kn*4.+t*4.1)-.5,gu(kn*4.-t*3.7)-.5);
    float l=length(kn*vec2(1.,1.055));vec2 rs=kn+vec2(.05,.02),bs=kn-vec2(.06,.03);
    vec3 I=vec3(1.-smoothstep(.72,1.24,length(rs)),1.-smoothstep(.80,1.14,l),1.-smoothstep(.60,1.42,length(bs)));
    float x=max(l-.92,0.),is=.55+.45*gu(vec2(a*2.2+4.,t*1.3))+.5*pow(.5+.5*cos(a*3.+.7+.25*sin(t*.9)),6.);
    vec3 h=vec3(.44,.26,.95)*exp(-x*1.35)*.78+vec3(.62,.44,.52)*exp(-x*.50)*.30*is+vec3(.42,.36,.52)*exp(-x*.16)*.13;
    float so=.965+.035*sin(t*7.)*sin(t*3.1);
    gk+=jp*so*(I*vec3(1.02,.90,.68)+h*(1.-.80*I));
    /* camdaki yansıma */vec2 y=(P-L)+(J-L)*.62;gk+=jp*vec3(.05,.045,.03)*exp(-dot(y,y)/(rj*rj*5.));}
  /* bulut ve gündüz */
  float bt=fb(u*1.7+vec2(t*.35,t*.05)+3.),bk=smoothstep(.30,.62,bt);gk=mix(gk,vec3(.155,.142,.170)*(.55+.75*bt),bul*(.55+.45*bk));
  vec3 gd=mix(vec3(.66,.47,.50),vec3(.70,.76,.82),smoothstep(.2,.75,gun))*(.86+.22*cam);gk=mix(gk,gd,smoothstep(0.,.8,gun));
  gk=gk/(1.+max(max(gk.r,max(gk.g,gk.b))-.92,0.)*.55);
  vec3 c=mix(boru,gk,al);float A=max(ic,lek);c=mix(vec3(.20,.12,.18),c,ic);o=vec4(c*A,A);}`;
const NokVs=`layout(location=0)in vec4 a;layout(location=1)in vec4 b;uniform vec2 bo;uniform float t,cz;out vec3 r;out float s,f;out vec2 M;
void main(){f=b.w;vec2 p=a.xy+cz*.75*vec2(sin(t*9.1+f*40.)+.6*sin(t*15.7+f*17.),cos(t*8.3+f*31.)+.6*sin(t*13.9+f*11.))*.5;M=p;r=b.rgb;s=a.w*cz;gl_PointSize=ceil(s*18.);gl_Position=vec4(p.x/bo.x*2.-1.,1.-p.y/bo.y*2.,0.,1.);r*=a.z;}`;
const NokFs=OrtFs+`in vec3 r;in float s,f;in vec2 M;uniform float sn;
void main(){vec2 P=vec2(gl_FragCoord.x,bo.y-gl_FragCoord.y),q=P-L;float Rk=ken(q);if(length(q)>Rk)discard;vec3 al=alan(q,Rk);
  vec2 k=P-M,y=normalize(M-L+.01)*length(M-L)/R;float a=atan(k.y,k.x);
  float w=1.+.16*cos(a*3.+f*6.+.5*sin(t*1.7+f*9.))+.10*(gu(vec2(a*1.5,t*5.+f*30.))-.5);
  vec3 d=vec3(length(k-y*.8*cz),length(k),length(k+y*1.1*cz))/(s*w);
  vec3 I=vec3(exp(-d.x*d.x*.52),exp(-d.y*d.y*.72),exp(-d.z*d.z*.40)*.92);
  I+=vec3(.40,.25,.85)*exp(-d.y*.80)*.46;
  float pr=.90+.10*sin(t*11.+f*50.)*sin(t*6.3+f*21.);
  o=vec4(I*r*pr*al*sn,0.);}`;
const UcFs=OrtFs+`uniform sampler2D jt,ut;uniform float k,s,D,ye,yk,az,bj,tj,cg,ub;uniform vec2 C;uniform vec4 m[4];
const float PI=3.14159265;
vec3 Rw(vec3 v){float c=cos(ye),S=sin(ye);v=vec3(v.x,v.y*c+v.z*S,-v.y*S+v.z*c);c=cos(az);S=sin(az);return vec3(v.x*c-v.z*S,v.y,v.x*S+v.z*c);}
float ku(vec3 O,vec3 d,float r){float b=dot(O,d),c=dot(O,O)-r*r,h=b*b-c;return h<0.?1e9:-b-sqrt(h);}
void main(){vec2 P=vec2(gl_FragCoord.x,bo.y-gl_FragCoord.y),q=P-L;float Rk=ken(q),dq=length(q);float ic=1.-smoothstep(Rk-1.2*cz,Rk+1.2*cz,dq);if(ic*k<=0.){o=vec4(0.);return;}
  vec2 z=(P-C)/s;z.y=-z.y;float c=cos(yk),S=sin(yk);z=vec2(z.x*c+z.y*S,-z.x*S+z.y*c);
  vec3 Ov=vec3(z,0.),dv=normalize(Ov-vec3(0.,0.,D)),O=Rw(Ov),d=Rw(dv);
  /* gök */
  vec3 col=vec3(.040,.024,.046)+vec3(.030,.020,.034)*fb(P/(150.*cz)+2.)*smoothstep(.3,.8,fb(P/(90.*cz)+9.));
  vec2 hc=floor(P/(13.*cz)),hf=fract(P/(13.*cz))-.5;float hr=h1(hc+3.);if(hr>.90){vec2 of=(vec2(h1(hc+17.),h1(hc+31.))-.5)*.6;float ds=length(hf-of)*13.;col+=vec3(.9,.88,1.)*exp(-ds*ds*1.6)*(hr-.90)*8.5*(.8+.2*sin(t*2.+hr*400.));}
  vec3 gn=normalize(vec3(-.12,.02,1.));
  /* Jüpiter: basık küre */
  float bs=1./.935;vec3 Oj=O*vec3(1.,bs,1.),dj=d*vec3(1.,bs,1.);float lj=length(dj);float tp=ku(Oj,dj/lj,bj);float th=tp<1e8?tp/lj:1e9;
  vec3 yz=col;
  if(th<1e8){vec3 H=O+d*th,n=normalize(H*vec3(1.,bs*bs,1.));vec3 e=normalize(H*vec3(1.,bs,1.));vec2 uv=vec2(atan(e.x,e.z)/(2.*PI)+tj,.5-asin(clamp(e.y,-1.,1.))/PI);
    vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);vec3 T=textureGrad(jt,uv,dx,dy).rgb;T=pow(T,vec3(1.45))*1.42;T=mix(vec3(dot(T,vec3(.33))),T,1.22);
    float l=dot(n,gn),v=max(dot(n,-d),0.);float is=smoothstep(-.06,.42,l)*(.35+.65*max(l,0.));
    float go=1.;for(int i=0;i<4;i++){vec3 w=m[i].xyz-H;float a=dot(w,gn);if(a>0.){float e2=length(w-gn*a);go*=1.-.82*(1.-smoothstep(m[i].w*.35,m[i].w*.95,e2));}}
    T*=is*go*(.42+.68*pow(v,.42));float kn=1.-smoothstep(0.,.10,v);yz=T+vec3(.30,.20,.12)*pow(1.-v,3.)*is*.35;float aa=smoothstep(0.,.16,v);yz=mix(yz*.6,yz,aa);}
  /* ışıma */
  {float b=dot(-O,d);vec3 yk2=O+d*b;float rr=length(yk2*vec3(1.,bs,1.))/bj;col+=vec3(.42,.30,.22)*exp(-max(rr-1.,0.)*3.2)*.34*(1.-step(rr,1.))+vec3(.25,.15,.24)*exp(-max(rr-1.,0.)*.75)*.22;}
  if(th<1e8)col=yz;
  /* yörüngeler */
  float tz=-O.y/d.y;vec3 Hp=O+d*tz;float rp=length(Hp.xz),fw=max(fwidth(rp),1e-5);bool on=tz>-D*.96&&tz<th;
  float ap=atan(Hp.x,Hp.z);
  for(int i=0;i<4;i++){float ra=length(m[i].xyz),di=abs(rp-ra)/fw/cz;float am=atan(m[i].x,m[i].z);
    float g=mod(am-ap,2.*PI)/(2.*PI);                                                     // uydunun arkasında kalan yol
    float iz=exp(-g*4.2);vec3 rn=i==0?vec3(1.,.88,.52):i==1?vec3(.90,.93,1.):i==2?vec3(1.,.80,.62):vec3(.74,.80,.95);
    float u=max(1.-di/(.85+.55*iz),0.),ha=exp(-di*.42)*.30*iz;
    if(on)col+=rn*cg*(u*(.20+.80*iz)+ha)*(.75+.25*clamp(1.+Hp.z*.01,0.,1.6));}
  /* uydular */
  float tn=th;for(int i=0;i<4;i++){vec3 w=O-m[i].xyz;float ti=ku(w,d,m[i].w);float b=dot(-w,d),dm=length(w+d*b)/m[i].w;
    float gol=1.;{vec3 c0=m[i].xyz;float a=dot(c0,gn);if(a<0.)gol=smoothstep(bj*.92,bj*1.08,length(c0-gn*a));}
    if(b<th+1.){float hl=exp(-max(dm-1.,0.)*1.5)*step(1.,dm);col+=vec3(.75,.70,.80)*hl*mix(1.5,.30,cg)*gol;}
    if(ti<tn){vec3 H=w+d*ti,n=H/m[i].w;vec3 X=normalize(cross(vec3(0.,1.,0.),-d)),Y=cross(-d,X);vec2 uv=vec2(dot(n,X),-dot(n,Y))*.485+.5;vec3 T=textureLod(ut,vec2((uv.x+float(i))/4.,uv.y),ub).rgb+vec3(.55)*(1.-cg);
      float l=dot(n,gn);T=pow(T,vec3(1.2))*1.5*smoothstep(-.10,.45,l)*(.4+.6*max(l,0.))*mix(.10,1.,gol);float aa=smoothstep(0.,.35,dot(n,-d));col=mix(col,T,aa);tn=ti;}}
  col*=1.-.28*smoothstep(.45,1.05,length((P-bo*.5)/bo.y)*1.2);
  col=mix(vec3(dot(col,vec3(.3,.5,.2))),col,1.05);col=col/(1.+max(max(col.r,max(col.g,col.b))-.9,0.)*.5);col+=(h1(P+t)-.5)*.012;
  float al=ic*k;o=vec4(col*al,al);}`;
class Durbun{
  constructor(c){this.c=c;this.g=GL.ac(c,{antialias:false});this.x=this.g?null:c.getContext('2d');this.L=[196,250];this.R=90;this.gun=this.bul=0;this.uc=0;this.t0=0;this.sar=[0,0];if(!this.g)return;const g=this.g;
    this.p1=GL.prog(g,'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}',GokFs);this.p2=GL.prog(g,NokVs,NokFs);this.p3=GL.prog(g,'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}',UcFs);
    this.va=g.createVertexArray();this.vb=g.createVertexArray();g.bindVertexArray(this.vb);this.bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.enableVertexAttribArray(0);g.enableVertexAttribArray(1);g.vertexAttribPointer(0,4,g.FLOAT,false,32,0);g.vertexAttribPointer(1,4,g.FLOAT,false,32,16)}
  async yukle(){if(!this.g||this.jt)return;const[a,b]=await Promise.all([GL.yuk('galileo/jup.avif'),GL.yuk('galileo/ay4.avif')]);const g=this.g;this.jt=GL.doku(g,a,{mip:1});g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);this.ut=GL.doku(g,b,{mip:1})}
  /* nokta: ekran x, y, parlaklık, boy, renk, faz (css pikseli) */
  noktalar(N,z){const g=this.g,F=new Float32Array(N.length*8);N.forEach((n,i)=>F.set([n[0]*z,n[1]*z,n[2],n[3],n[4],n[5],n[6],n[7]],i*8));g.bindVertexArray(this.vb);g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.bufferData(g.ARRAY_BUFFER,F,g.DYNAMIC_DRAW)}
  ort(P,z,t){const g=this.g,u=P.u;g.useProgram(P.p);g.uniform2f(u.bo,this.c.width,this.c.height);g.uniform2f(u.L,this.L[0]*z,this.L[1]*z);g.uniform1f(u.R,this.R*z);u.t&&g.uniform1f(u.t,t);g.uniform1f(u.cz,z);return u}
  /* d: {J:[x,y],rj,jp,N,k, kam:{C,s,D,ye,yk,az,bj},U:[[x,y,z,r]..],cg,tj} */
  ciz(t,W,H,d){this.son=d;if(!this.g)return this.duz(W,H,d);const g=this.g,z=this.c.width/W;g.viewport(0,0,this.c.width,this.c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);
    if(d.k<1){let u=this.ort(this.p1,z,t);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform2f(u.J,d.J[0]*z,d.J[1]*z);g.uniform1f(u.rj,d.rj*z);g.uniform1f(u.jp,d.jp);g.uniform1f(u.gun,this.gun);g.uniform1f(u.bul,this.bul);g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLES,0,3);
      if(d.N.length){this.noktalar(d.N,z);u=this.ort(this.p2,z,t);g.uniform1f(u.sn,(1-kis(this.gun*2.2))*(1-.93*this.bul));g.blendFunc(g.ONE,g.ONE);g.drawArrays(g.POINTS,0,d.N.length)}}
    if(d.k>0&&this.jt){const u=this.ort(this.p3,z,t),K=d.kam;g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.jt);g.uniform1i(u.jt,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.ut);g.uniform1i(u.ut,1);
      g.uniform1f(u.k,d.k);g.uniform1f(u.s,K.s*z);g.uniform1f(u.D,K.D);g.uniform1f(u.ye,K.ye);g.uniform1f(u.yk,K.yk);g.uniform1f(u.az,K.az);g.uniform1f(u.bj,K.bj);g.uniform1f(u.tj,d.tj);g.uniform1f(u.cg,d.cg);g.uniform1f(u.ub,Math.max(0,Math.log2(256/(2*.5*K.s*z*1.4))));g.uniform2f(u.C,K.C[0]*z,K.C[1]*z);g.uniform4fv(u.m,new Float32Array(d.U.flat()));g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLES,0,3)}}
  /* üç boyutlu noktanın ekrandaki yeri */
  yer(K,p){let[x,y,z]=p,c=Math.cos(K.az),s=Math.sin(K.az),a=x*c+z*s,b=-x*s+z*c;c=Math.cos(K.ye);s=Math.sin(K.ye);const v=y*c-b*s,w=y*s+b*c,f=K.D/(K.D-w);c=Math.cos(K.yk);s=Math.sin(K.yk);const X=a*f,Y=v*f;return[K.C[0]+(X*c-Y*s)*K.s,K.C[1]-(X*s+Y*c)*K.s,w,f]}
  /* WebGL yoksa aynı bilgi düz çizimle */
  duz(W,H,d){const x=this.x,z=this.c.width/W;x.setTransform(z,0,0,z,0,0);x.clearRect(0,0,W,H);x.save();x.beginPath();x.arc(this.L[0],this.L[1],this.R,0,7);x.clip();let g=x.createRadialGradient(this.L[0],this.L[1],this.R*.3,this.L[0],this.L[1],this.R);const gu=this.gun;g.addColorStop(0,gu>.4?'#b9c2cd':'#171322');g.addColorStop(1,'#120a12');x.fillStyle=g;x.fillRect(0,0,W,H);
    const daire=(a,b,r,c)=>{const q=x.createRadialGradient(a-r*.2,b-r*.2,r*.1,a,b,r);q.addColorStop(0,c[0]);q.addColorStop(.75,c[1]);q.addColorStop(1,c[2]);x.fillStyle=q;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
    if(d.k<.5){if(gu<.4){for(const n of d.N){x.globalAlpha=Math.min(1,n[2]);daire(n[0],n[1],n[3]*1.7,['#fff','#e9e2f3','#e9e2f300'])}x.globalAlpha=1;if(d.jp)daire(d.J[0],d.J[1],d.rj*1.12,['#fffaf0','#f6ead0','#a58fc000'])}}
    else{const K=d.kam;x.strokeStyle='#cfcbd8';x.lineWidth=1;YOR.forEach(([a])=>{x.beginPath();for(let i=0;i<=90;i++){const h=i/45*Math.PI,p=this.yer(K,[a*Math.sin(h),0,a*Math.cos(h)]);x[i?'lineTo':'moveTo'](p[0],p[1])}x.globalAlpha=.55;x.stroke()});x.globalAlpha=1;
      const S=d.U.map((u,i)=>[this.yer(K,u),u[3],i]).concat([[this.yer(K,[0,0,0]),K.bj,9]]).sort((a,b)=>a[0][2]-b[0][2]);const R=[['#fff3a8','#d9b845','#6b5420'],['#fff','#cdbfae','#5f5347'],['#f1e2cf','#a08a74','#4c3f35'],['#d8d8de','#77747c','#34323a']];S.forEach(([p,r,i])=>daire(p[0],p[1],r*K.s*p[3],i===9?['#fff1dc','#c9a27c','#4b352b']:R[i]))}
    x.restore()}
}
/* mürekkeple basılmış gök haritası: 1610 kitabındaki yıldız işaretleriyle */
const yildizIsa=(x,X,Y,r,buyuk,don=0)=>{x.save();x.translate(X,Y);x.rotate(don);if(buyuk){x.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6,q=i%2?r*.42:r;x[i?'lineTo':'moveTo'](Math.sin(a)*q,-Math.cos(a)*q)}x.closePath();x.lineWidth=Math.max(1,r*.15);x.stroke();x.beginPath();x.arc(0,0,r*.13,0,7);x.fill()}else for(let i=0;i<3;i++){x.rotate(Math.PI/3);x.beginPath();x.ellipse(0,0,r*.17,r,0,0,7);x.fill()}x.restore()};
