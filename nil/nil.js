/* Nil Nehri sahnesi: gerçek uydu verisiyle yerküre, gerçek gece ışıkları ve NASA fotoğrafı.
   Fotoğrafın çekildiği yer, bakış yönü ve balıkgözü merceği şehir ışıklarından geri hesaplandı; sahnenin son bakışı aynı kamera olduğu için fotoğraf üstüne oturur. */
'use strict';
const Nehir=(()=>{
const D=Math.PI/180,RY=6371,FO=1847.8103/2560,CX=2139.7473,CY=1406.336,OX=2110,OY=200,OH=2560;
const SON=[26.2844,31.5458,350.3201,-6.9153,37.1991,5.6033];
/* enlem, boylam, yükseklik, bakış yönü, ufkun altına eğim, yatıklık */
const YOL=[[0,20.9,33.35,352,-9,35.5,2],[.18,22.0,33.1,352,-8.5,36,2.4],[.5,24.2,32.45,351,-8,36.6,3.6],[.8,25.8,31.8,350.6,-7.2,37.1,5],[1,...SON]];
const ey=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),yu=t=>t*t*(3-2*t);
const kat=(p,q,r,s,t)=>p.map((_,i)=>{const a=p[i],b=q[i],c=r[i],d=s[i];return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))});
const yolda=t=>{t=Math.min(1,Math.max(0,t));let i=0;while(i<YOL.length-2&&t>YOL[i+1][0])i++;const a=YOL[i],b=YOL[i+1],u=(t-a[0])/(b[0]-a[0]);const c=k=>YOL[Math.min(YOL.length-1,Math.max(0,k))].slice(1);return kat(c(i-1),c(i),c(i+1),c(i+2),u)};
const yer3=(la,lo,h=0)=>{const a=la*D,b=lo*D,r=1+h/RY;return[r*Math.cos(a)*Math.cos(b),r*Math.cos(a)*Math.sin(b),r*Math.sin(a)]};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],car=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],bir=a=>{const n=Math.hypot(...a);return a.map(v=>v/n)};
const top=(...L)=>[0,1,2].map(i=>L.reduce((s,[k,v])=>s+k*v[i],0));
const kamera=p=>{const c=yer3(p[0],p[1],p[2]),u=bir(c),e=bir(car([0,0,1],u)),n=car(u,e),a=p[3]*D,d=p[4]*D,r=p[5]*D;
  const F=top([Math.cos(d)*Math.sin(a),e],[Math.cos(d)*Math.cos(a),n],[-Math.sin(d),u]),S=top([Math.cos(a),e],[-Math.sin(a),n]),U=car(S,F);
  return{c,F,s:top([Math.cos(r),S],[Math.sin(r),U]),t:top([-Math.sin(r),S],[Math.cos(r),U]),q:dot(c,c)-1}};
const FS=`in vec2 v;out vec4 o;uniform float as,T,ay,fo,z,yk,hz,dal;uniform vec3 C,F,S,U,gu,C0,F0,S0,U0;uniform float q0;
uniform sampler2D gun,gun2,gece,gece2,zam,foto;
const float PI=3.14159265;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
vec3 lin(vec3 c){return c*c*(.32*c+.68);}
vec3 srgb(vec3 c){c=max(c,0.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
float ic(vec2 u,float k){vec2 a=smoothstep(vec2(0.),vec2(k),u)*smoothstep(vec2(0.),vec2(k),1.-u);return a.x*a.y;}
vec2 pix(vec3 d,vec3 F,vec3 S,vec3 U){float x=dot(d,S),y=dot(d,U),r=length(vec2(x,y)),th=atan(r,dot(d,F));return vec2(${CX},${CY})+${(FO*OH).toFixed(3)}*th/max(r,1e-6)*vec2(x,-y);}
void main(){
 float gen=as>${(1500/2560).toFixed(4)}?${(1500/2560).toFixed(4)}/as:1.;
 vec2 id=vec2(${OX}.+(v.x-.5)*as*${OH}.*gen,${OY}.+(((1.-v.y)-.5)*gen+.5)*${OH}.);
 vec2 q=(id-vec2(${CX},${CY}))/(${(FO*OH).toFixed(3)}*z);float th=length(q),k=th>1e-5?sin(th)/th:1.;
 vec3 d=normalize(cos(th)*F+k*q.x*S-k*q.y*U);
 float b=dot(C,d),e=b*b-q0,g=dot(gu,normalize(C));
 vec3 c=vec3(0.);vec3 yon=d;float gec=1.;
 /* en yakın geçiş yüksekliği */
 float ht=(length(C-b*d)-1.)*${RY}.;
 vec3 nt=normalize(C-b*d);float gl=dot(nt,gu);
 if(e>0.&&b<0.){
  float t=-b-sqrt(e);vec3 P=C+t*d,n=normalize(P);yon=normalize(P-C0);
  float la=asin(clamp(n.z,-1.,1.))/PI*180.,lo=atan(n.y,n.x)/PI*180.;
  vec2 u1=vec2((lo-27.2)/8.2,(32.6-la)/11.6),u2=vec2((lo-8.)/42.,(46.-la)/32.),uz=vec2((lo-23.)/16.,(34.5-la)/16.);
  vec2 g1x=dFdx(u1),g1y=dFdy(u1),g2x=dFdx(u2),g2y=dFdy(u2);
  float m=ic(u1,.03);
  vec3 a=mix(textureGrad(gun2,u2,g2x,g2y).rgb,textureGrad(gun,u1,g1x,g1y).rgb,m);
  float se=dot(n,gu);gec=1.-smoothstep(-.16,.03,se);
  float mu=max(.03,-dot(d,n)),hava=1.-exp(-.062/mu);
  /* gündüz */
  vec3 al=lin(a);al=max(mix(vec3(dot(al,vec3(.3,.59,.11))),al,1.22),0.);vec3 gr=mix(vec3(1.,.42,.17),vec3(1.,.95,.86),smoothstep(.0,.38,se));
  vec3 gd=al*(gr*smoothstep(-.02,.75,se)*1.10+vec3(.10,.13,.19)*smoothstep(-.14,.2,se));
  vec3 hg=mix(vec3(.50,.27,.20),vec3(.30,.47,.74),smoothstep(-.02,.30,se))*smoothstep(-.13,.28,se)*.92;
  gd=mix(gd,hg,hava);
  float des=smoothstep(.1,.6,mu);
  /* gece: Ay ışığında kum ve deniz, fotoğraftaki tonlarda */
  float kara=smoothstep(-.02,.07,a.r-a.b*.82);
  vec3 gn=mix(vec3(.0030,.0105,.0230),vec3(.0290,.0262,.0205)*(.12+1.05*dot(al,vec3(.4,.4,.2))/.40),kara)*ay;
  gn=mix(gn,vec3(.032,.055,.098)*ay,hava*.95);
  /* ışıklar: varış zamanı gelince yanar */
  float zt=texture(zam,clamp(uz,.002,.998)).r;vec2 zs=texture(zam,clamp(uz,.002,.998)).rg;
  float uzk=1.-ic(uz,.04);float vr=mix(zt,1.,uzk);
  float y=T-vr,ya=smoothstep(0.,.016,y),pa=ya*exp(-max(y,0.)/.030);
  float s=textureGrad(gece,u1,g1x,g1y).r,s2=textureGrad(gece2,u2,g2x,g2y).r;
  float lo1=log2(max(length(g1x*vec2(1968.,2784.)),length(g1y*vec2(1968.,2784.)))+1e-4);lo1=max(lo1,0.);
  float hl=0.;for(int i=0;i<3;i++){float L=textureLod(gece,u1,lo1+2.+float(i)*1.15).r;hl+=L*L*(i==0?.30:i==1?.26:.20);}
  float ls=mix(s2*s2,s*s,m);
  /* hafif parıltı: her köyün kendi titremesi */
  vec2 hu=floor(u1*vec2(1968.,2784.)/3.);float r1=h1(hu),kp=1.+hz*.26*sin((r1*6.28+dal*(1.3+2.6*r1)));
  float ak=1.+.42*hz*pow(.5+.5*sin(vr*210.-dal*5.2),4.)*(1.-smoothstep(.60,.74,vr));
  float L=pow(ls,1.32)*1.12*kp*ak*(1.+2.2*pa);
  float sic=mix(.60,zs.g,m*.9);sic=mix(sic,sic*.35,smoothstep(.55,1.,L));sic=clamp(sic*1.42,0.,.93);
  vec3 ren=vec3(1.,1.-.58*sic,1.-.985*sic);ren/=dot(ren,vec3(.3,.59,.11));
  vec3 is=(ren*L*1.05+vec3(1.6,.80,.30)*hl*m*(.40+1.6*pa))*ya*yk;
  /* akan ışığın önündeki parlak uç */
  is*=mix(1.,.62,hava);
  c=mix(gd,gn+is,gec);
 }else{
  vec3 n=nt;gec=1.-smoothstep(-.16,.03,gl);
  float h=max(ht,0.);
  /* gece ufku: havanın kendi ışığı, ince yeşilimsi sarı kuşak */
  float ag=smoothstep(14.,62.,h)*(1.-smoothstep(72.,112.,h));
  c=vec3(.022,.0155,.0022)*ag*ay*gec+vec3(.030,.052,.10)*exp(-h/11.)*ay*gec;
  float gg=smoothstep(-.13,.28,gl);
  c+=(vec3(.34,.56,.95)*exp(-h/17.)*1.05+vec3(.06,.16,.42)*exp(-h/38.)*.5)*gg+vec3(.9,.36,.12)*exp(-h/13.)*smoothstep(-.2,-.02,gl)*(1.-smoothstep(.0,.2,gl))*.8;
  /* yıldızlar */
  vec2 sq=vec2(atan(d.y,d.x),asin(d.z))*62.;vec2 hc=floor(sq),fr=fract(sq)-.5;float r=h1(hc+3.7);if(r>.955){vec2 of=vec2(h1(hc+1.3),h1(hc+9.1))*.7-.35;float ds=length(fr-of)*18.;c+=vec3(.8,.9,1.)*exp(-ds*ds*1.6)*(r-.955)*9.*step(120.,h)*gec*(1.-.75*gg);}
 }
 vec3 ck=srgb(c);
 if(fo>0.){vec2 u=(pix(yon,F0,S0,U0)-vec2(1360.,200.))/vec2(1500.,2560.);vec3 f=texture(foto,clamp(u,0.,1.)).rgb;float ka=smoothstep(.0,.012,u.x)*smoothstep(.0,.012,1.-u.x);ck=mix(ck,f,fo*gec);}
 ck+=(h1(gl_FragCoord.xy*.013)-.5)/255.;
 o=vec4(ck,1.);}`;
class Nehir{
  constructor(cv){this.cv=cv;this.k=SON;this.g=GL.ac(cv,{alpha:false,preserveDrawingBuffer:true});cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false});}
  gri(i,w){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.R8,g.RED,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
  async yukle(){if(!this.g||this.hazir)return;const g=this.g,I=await Promise.all(['gun','gun2','gece','gece2','zaman','foto'].map(a=>GL.yuk('nil/'+a+'.avif')));if(this.hazir)return;
    this.P=GL.prog(g,GL.tam,FS);if(!g.getProgramParameter(this.P.p,g.LINK_STATUS))throw new Error('gölgelendirici');this.va=g.createVertexArray();
    this.D=I.map((i,n)=>n===2||n===3?this.gri(i):GL.doku(g,i,{mip:n!==4}));this.K0=kamera(SON);this.hazir=true}
  /* d: {poz, z, T, ay, fo, gunes:[enlem,boylam], yk, hz, dal} */
  ciz(d){if(!this.hazir)return;const g=this.g,u=this.P.u,c=this.cv,K=this.Ks=kamera(d.poz);this.zk=d.z||1;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);
    ['gun','gun2','gece','gece2','zam','foto'].forEach((a,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.D[i]);g.uniform1i(u[a],i)});
    const f=(a,v)=>u[a]&&g.uniform1f(u[a],v),w=(a,v)=>u[a]&&g.uniform3f(u[a],...v);
    f('as',c.width/c.height);f('T',d.T);f('ay',d.ay??1);f('fo',d.fo||0);f('z',this.zk);f('yk',d.yk??1);f('hz',d.hz??1);f('dal',d.dal||0);w('C',K.c);w('F',K.F);w('S',K.s);w('U',K.t);f('q0',K.q);w('gu',yer3(...d.gunes));w('C0',this.K0.c);w('F0',this.K0.F);w('S0',this.K0.s);w('U0',this.K0.t);
    g.drawArrays(g.TRIANGLES,0,3)}
  /* enlem, boylam → ekranda 0–1 */
  nokta(la,lo,W,H,ks=this.Ks,z=this.zk){const P=yer3(la,lo),d=bir([0,1,2].map(i=>P[i]-ks.c[i])),x=dot(d,ks.s),y=dot(d,ks.t),r=Math.hypot(x,y),th=Math.atan2(r,dot(d,ks.F)),f=FO*OH*z*th/Math.max(r,1e-6),a=W/H,gen=a>1500/2560?1500/2560/a:1;const gor=dot(P,[0,1,2].map(i=>ks.c[i]-P[i]))>0;
    return[((CX+f*x-OX)/(a*OH*gen)+.5)*W,(((CY-f*y-OY)/OH-.5)/gen+.5)*H,gor]}
}
Object.assign(Nehir,{SON,yolda,ey,yu,kamera});return Nehir})();
