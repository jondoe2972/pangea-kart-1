/* kurk.js: ekranı dolduran kürk. Her tutam dipten uca ayrı bir şerittir; parmağın ittiği yöne yatar, dipteki siyah deri görünür, bırakınca geri kalkar.
   İkinci sahne: tek bir kıl dev gibi büyür, kesik ucundan içinin boş olduğu görülür. */
'use strict';
/* tek kıl: saydam boru, ortası boş. Işın silindirle ve kesik uçla gerçekten kesiştirilir */
const KIL_FS=`in vec2 v;uniform vec2 en,yer;uniform float t,z;out vec4 o;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
const vec3 A=vec3(.3780,.7560,.5344);
vec3 zem(vec2 p){vec2 a=normalize(A.xy),b=vec2(a.y,-a.x);vec2 q=vec2(dot(p,b),dot(p,a));float k=n(vec2(q.x*4.2+n(q*1.1)*.9+2.,q.y*.7))*.62+n(vec2(q.x*9.+3.,q.y*1.1+4.))*.38;
 vec3 c=mix(vec3(.66,.775,.875),vec3(.99,.995,1.),smoothstep(.12,.80,k));for(int i=0;i<4;i++){float f=float(i),x=-.62+f*.40+.09*sin(f*5.1),w=.030+.018*sin(f*3.3+1.),e=abs(q.x-x-.05*sin(q.y*1.1+f*2.))-w;float m=smoothstep(.050,-.02,e);c=mix(c,vec3(.80,.875,.94)+.17*smoothstep(-.2,.9,sin((q.x-x)/w*1.3)),m*.45);}
 return c;}
void main(){float S=exp(3.6*(smoothstep(0.,1.,min(z/.92,1.))-1.));vec2 p=(vec2(v.x-.5,v.y-.53)*vec2(1.,en.y/en.x))/S;
 vec3 bg=zem(p*mix(.55,1.,S));float ba=smoothstep(.42,.80,z);
 float R=.200;vec3 C=vec3(yer.y,yer.x,0.);vec3 U=normalize(cross(A,vec3(0.,0.,1.))),V=cross(A,U);vec3 P=vec3(p,4.)-C;vec3 ro=vec3(dot(P,U),dot(P,V),dot(P,A))/R,rd=vec3(0.,-V.z,-A.z);
 float px=1./(en.x*R*S);float x=ro.x,q=1.-x*x;vec3 c=bg;float al=ba;
 /* yumuşak gölge */
 {vec2 a=normalize(A.xy),b=vec2(a.y,-a.x);vec2 d=p-yer.yx-vec2(.055,-.085);float gx=abs(dot(d,b))/R,gy=dot(d,a)/R;c=mix(c,c*vec3(.56,.69,.82),(smoothstep(1.9,.2,gx)*smoothstep(1.4,-1.2,gy))*.62);}
 if(q>0.){float yy=sqrt(q),t1=rd.y<0.?(yy-ro.y)/rd.y:(-yy-ro.y)/rd.y,t2=rd.y<0.?(-yy-ro.y)/rd.y:(yy-ro.y)/rd.y,h1=ro.z+rd.z*t1,h2=ro.z+rd.z*t2;float cap=0.;vec3 k=vec3(0.);bool var=true;
  float w0=.05*(n(vec2(x*3.,1.))-.5);
  if(h1>w0){/* kesik uç */float tc=(w0-ro.z)/rd.z;float y=ro.y+rd.y*tc;float r=length(vec2(x,y));if(h2>w0)var=false;else{
    float ri=.50+.035*sin(atan(y,x)*3.+1.)+.02*sin(atan(y,x)*7.);float ha=smoothstep(ri+px*1.2,ri-px*1.2,r);
    float gr=n(vec2(x,y)*7.)*.5+n(vec2(x,y)*17.)*.5;vec3 yz=mix(vec3(.90,.95,.985),vec3(1.),smoothstep(.2,.8,gr))*mix(.90,1.05,smoothstep(1.,-1.,x+y));yz=mix(yz,vec3(.60,.74,.86),smoothstep(.10,.0,abs(r-1.))*.55);yz=mix(yz,vec3(.50,.66,.80),smoothstep(.13,.0,r-ri)*.65);yz+=.35*smoothstep(.05,.0,abs(r-.93))*smoothstep(.1,-.9,x-y*.4);
    /* boşluğun içi: karşı duvar */float qi=ri*ri-x*x;vec3 ic=vec3(.2);if(qi>0.){float y2=rd.y<0.?-sqrt(qi):sqrt(qi);float t3=(y2-ro.y)/rd.y,de=w0-(ro.z+rd.z*t3);float l=exp(-de*.62);vec2 nn=vec2(x,y2)/ri;ic=mix(vec3(.045,.10,.18),vec3(.46,.63,.79),l*(.35+.65*smoothstep(-.9,.9,-nn.x)));ic*=.90+.18*n(vec2(atan(y2,x)*3.,de*2.6));}
    k=mix(yz,ic,ha);}}
  else{/* yan yüz: saydam cam gibi; ortada boş çekirdek */
    float s=h1,e=abs(x),ri=.60+.035*n(vec2(s*1.3,3.))+.016*sin(s*5.);vec2 a=normalize(A.xy),b=vec2(a.y,-a.x);
    vec3 ref=zem(p-b*x*R*2.3+a*.12*sin(s*.7));k=ref*vec3(.90,.955,.99);
    float kn=smoothstep(.80,1.,e);k*=mix(vec3(1.),vec3(.40,.56,.71),kn*.95);k+=.42*smoothstep(.035,.0,abs(e-.925))*vec3(.9,.97,1.);
    /* çekirdek */float ci=smoothstep(ri+.012+px,ri-.012-px,e);float sg=n(vec2(x*5.5+n(vec2(s*2.2,x*3.))*1.5,s*2.1))*.55+n(vec2(x*12.,s*5.2+7.))*.45;
    vec3 ck=mix(vec3(.60,.745,.865),vec3(.975,.99,1.),smoothstep(.18,.86,sg));ck*=mix(vec3(1.),vec3(.60,.74,.86),smoothstep(.35,1.,e/ri));
    k=mix(k,mix(k,ck,.68),ci);k=mix(k,vec3(.30,.46,.62),smoothstep(.052,.0,abs(e-ri))*.66);k+=.30*smoothstep(.03,.0,abs(e-ri+.075))*step(x,0.);
    /* içinde dağılan ışık */float pr=pow(n(vec2(x*7.+t*.10,s*3.4-t*.5)),5.)*1.5+pow(n(vec2(x*13.-t*.16,s*7.-t*.8)),8.)*2.;k+=vec3(1.,.99,.94)*min(pr,1.)*ci*.40;
    /* yüzeydeki pullar ve parlama */float pu=s*1.7+.30*n(vec2(x*2.2,s*.9))+.16*x*x;float pc=abs(fract(pu)-.5);k-=.10*smoothstep(.055,.0,pc)*(1.-e*e*.6);
    k+=vec3(1.)*(.95*smoothstep(.085,.0,abs(x+.70+.012*sin(s*3.)))*(.75+.25*n(vec2(s*2.,1.)))+.22*smoothstep(.22,.0,abs(x+.62))+.42*smoothstep(.04,.0,abs(x-.80)));
    k=mix(k,vec3(.90,.95,.985),smoothstep(.10,.0,w0-h1)*.55);k*=1.-.12*smoothstep(-3.,-9.,s);}
  if(var){float kr=smoothstep(0.,2.5*px,1.-abs(x));c=mix(c,k,kr);al=max(al,kr*smoothstep(.30,.46,z));}}
 o=vec4(clamp(c,0.,1.),1.)*al;}`;
class Kurk{
constructor(c){this.c=c;this.iyi=0;this.z=0;this.t=0;this.kir=1;this.P=new Map;this.oz=1.75;this.hz=.016;this.hn=0;this.acik=0}
kur(){if(this.g)return this.iyi;const g=this.g=GL.ac(this.c,{alpha:false,antialias:false});if(!g)return 0;
/* deri: siyah, hafif parlak, ince gözenekli */
this.PD=GL.prog(g,GL.tam,`in vec2 v;uniform sampler2D D;uniform vec2 en;uniform vec4 zm,al;uniform float t;out vec4 o;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float hc(vec2 p){vec2 i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 q=vec2(x,y),r=q+vec2(h(i+q),h(i+q+7.7))-f;float l=dot(r,r);if(l<d){e=d;d=l;}else e=min(e,l);}return sqrt(e)-sqrt(d);}
void main(){vec2 p=vec2(v.x,1.-v.y)*en;p=(p-zm.xy)/zm.z+zm.xy;float a=hc(p/4.6),b=hc(p/vec2(17.,12.)+4.),k=n(p/26.)*.6+n(p/9.)*.4;
float a2=hc((p+vec2(.7,.95))/4.6);float is=clamp((a-a2)*1.6,-1.,1.);vec3 r=vec3(.034,.038,.048)+vec3(.040,.049,.066)*k*(.45+.55*smoothstep(.0,.30,a))*(.75+.25*smoothstep(0.,.14,b));r+=vec3(.15,.19,.25)*max(is,0.)*.42*k;
r+=vec3(.10,.13,.18)*pow(k,3.)*.7;float w=texture(D,(p+al.xy)/al.zw).z;r=mix(vec3(.50,.60,.71),r,smoothstep(.12,.55,w));o=vec4(r,1.);}`);
/* kıl tutamları */
this.PK=GL.prog(g,`layout(location=0) in vec4 k;layout(location=1) in vec4 q;layout(location=2) in vec4 e;
uniform sampler2D D;uniform vec2 en;uniform vec4 al,zm;uniform float t,ru;out vec2 u;out vec4 r;flat out float tur;
const float N=8.;
vec2 yol(float s,vec2 n0,vec2 d,float w,float L,vec2 kd){vec2 y=vec2(-n0.y,n0.x);float r=.13*(1.-exp(-s/.13)),m=w*(1.-w)*4.;
 vec2 f=n0*(1.-w)+d*w*1.08+y*sign(e.x+.001)*(.30+abs(e.x))*m*.55;vec2 a=n0*r*(1.-.65*w)+f*(s-r*(1.-.65*w))+y*(e.x*s*s+.022*sin(s*5.5+e.w))*(1.-.35*w);return a*L+kd*s*s*(1.-.55*w);}
void main(){float i=float(gl_VertexID>>1),yn=float(gl_VertexID&1)*2.-1.,s=i/N;vec2 ko=k.xy;vec4 c=texture(D,(ko+al.xy)/al.zw);
 float w=clamp(c.z,0.,1.),cu=length(c.xy);vec2 d=cu>.0005?c.xy/cu:vec2(0.);w*=.985;vec2 n0=vec2(cos(k.z),sin(k.z));float L=k.w*(1.+.10*w);
 float es=sin(ko.x*.0061+ko.y*.0083-t*.72);vec2 dl=vec2(sin(ko.y*.013+ko.x*.007-t*1.25+e.w*1.3),.7*cos(ko.x*.011-ko.y*.005-t*.95+e.w))*ru*(.45+1.1*es*es)*(1.-.75*w);
 vec2 kd=q.zw;ko+=d*(19.*smoothstep(.40,1.,w)*(e.z>1.5?.25:fract(e.w*7.31)<.13?.25:1.)+6.*w);
 vec2 p=ko+yol(s,n0,d,w,L,kd)+dl*s*s;float s2=min(s+.04,1.),s1=max(s-.04,0.);
 vec2 T=yol(s2,n0,d,w,L,kd)+dl*s2*s2-yol(s1,n0,d,w,L,kd)-dl*s1*s1;T/=max(length(T),.001);
 float en2=q.x*.5*mix(.62,1.,smoothstep(0.,.4,s));p+=vec2(-T.y,T.x)*yn*en2;p=(p-zm.xy)*zm.z+zm.xy;
 gl_Position=vec4(p.x/en.x*2.-1.,1.-p.y/en.y*2.,0.,1.);
 u=vec2((q.y+.5+yn*.5)/8.,s);tur=e.z;
 /* ışık sol üstten: kılın yönüne göre parlaklık */
 float el=mix(1.05,.16,smoothstep(0.,.8,s))*(1.-.62*w);vec3 T3=normalize(vec3(T.x*cos(el),T.y*cos(el),sin(el)));vec3 I=normalize(vec3(-.52,-.66,.55)),H=normalize(I+vec3(0.,0.,1.));
 float a=dot(T3,I),b=dot(T3,H);r=vec4(sqrt(max(0.,1.-a*a)),pow(max(0.,1.-b*b),26.),w,e.y);}`,
`precision mediump float;in vec2 u;in vec4 r;flat in float tur;uniform sampler2D K,G;uniform highp vec2 en;uniform highp float oz;uniform float sl;out vec4 o;
void main(){vec4 k=texture(K,u);float s=u.y;if(k.a<.012)discard;vec3 c=k.rgb/k.a;highp vec2 e=gl_FragCoord.xy/oz/en;vec4 gz=texture(G,e);
 float dp=smoothstep(0.,tur<.5?.95:.62,s),w=r.z;
 vec3 kk=mix(mix(vec3(.47,.57,.69),vec3(.20,.26,.35),w),vec3(.875,.91,.945),dp);kk=mix(kk,vec3(1.,.99,.965),smoothstep(.38,1.,s)*(tur<.5?.4:1.));
 float l=.60+.46*r.x;vec3 x=kk*l*mix(.80,1.07,c.r)*r.w;
 x+=vec3(1.,.97,.90)*r.y*(tur<.5?.05:.17)*c.g*(.35+.65*s);
 x*=mix(vec3(.78,.86,.945),vec3(1.06,1.05,1.03),gz.r);x+=vec3(.05,.035,.0)*gz.g*s;
 x*=1.-.30*w*(1.-smoothstep(.0,.30,s));
 float al=k.a*mix(1.,smoothstep(.0,.17,s+.05*(c.r-.6)),smoothstep(.02,.4,w));x=mix(x,vec3(.96,.98,1.),sl);o=vec4(min(x,vec3(1.)),1.)*al;}`);
/* tek kılın içi */
this.PM=GL.prog(g,GL.tam,KIL_FS);
this.va=g.createVertexArray();this.vb=g.createBuffer();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,this.vb);for(let i=0;i<3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,48,i*16);g.vertexAttribDivisor(i,1)}g.bindVertexArray(null);this.v0=g.createVertexArray();
this.dK=GL.doku(g,Kurk.tutam(),{alfa:1,mip:1});this.dG=GL.doku(g,Kurk.golge());
this.dD=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.dD);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);
this.iyi=1;return 1}
/* sekiz sütunluk tutam dokusu: 0-1 dip yünü, 2-6 örtü kılları, 7 tek kıl */
static tutam(){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');let sd=11;const r=()=>(sd=sd*16807%2147483647)/2147483647;x.lineCap='round';
 const kil=(X,x0,x1,b,en,l,dl,par)=>{const n=26,P=[],y0=en>20?0:r()*46;const f=r()*6.3,f2=1.2+r()*1.7;for(let i=0;i<=n;i++){const s=i/n;P.push([X+x0+(x1-x0)*s+Math.sin(s*3.1*f2+f)*dl*s,y0+s*(b*508-y0)+2])}
  /* incelerek biten kıl: iki yanlı çokgen */
  const cz=(k,renk)=>{x.fillStyle=renk;x.beginPath();for(let i=0;i<=n;i++){const s=i/n,e=en*k*(.8+.2*s)*(1-Math.pow(Math.max(0,(s-.55)/.45),2.2)*.94);x[i?'lineTo':'moveTo'](P[i][0]-e/2,P[i][1])}for(let i=n;i>=0;i--){const s=i/n,e=en*k*(.8+.2*s)*(1-Math.pow(Math.max(0,(s-.55)/.45),2.2)*.94);x.lineTo(P[i][0]+e/2,P[i][1])}x.fill()};
  const g=Math.round(255*l),h=Math.round(255*l*.62);cz(1,`rgba(${h},${Math.round(h*.3)},0,${par})`);cz(.52,`rgba(${g},${Math.round(g*.8)},0,${par})`);cz(.2,`rgba(255,255,0,${par*.8})`)};
 for(let k=0;k<8;k++){const X=k*128;x.save();x.beginPath();x.rect(X+3,0,122,512);x.clip();
  if(k<2){for(let i=0;i<46;i++)kil(X,8+r()*112,8+r()*112,.6+r()*.4,3+r()*4,.55+r()*.45,14,.55)}
  else if(k<7){const n=13;for(let i=0;i<n;i++){const a=10+(i+r()*.8)*108/n;kil(X,a,64+(a-64)*(.55+r()*.5)+(r()-.5)*26,.68+r()*.32,5+r()*4.5,.62+r()*.38,6,.94)}}
  else{kil(X,64,64,1,46,1,0,.92)}x.restore()}
 return c}
/* gövdenin yumuşak ışık ve gölgesi (küçük doku) */
static golge(){const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d'),d=x.createImageData(64,128);const f=(a,b)=>{const s=Math.sin(a*2.1+b*1.3+.4)*.5+Math.sin(a*-1.2+b*2.6+2.1)*.32+Math.sin(a*3.7+b*-2.2+4.)*.18;return s*.5+.5};
 for(let j=0;j<128;j++)for(let i=0;i<64;i++){const a=i/64*2.6,b=j/128*5.2,s=f(a,b),y=kis(.52+.62*(s-.5)+.30*(j/128-.45)-.10*(i/64-.5));const q=(j*64+i)*4;d.data[q]=y*255;d.data[q+1]=kis(f(a*1.7+3,b*1.4+1))*255;d.data[q+2]=0;d.data[q+3]=255}x.putImageData(d,0,0);return c}
boyut(m){this.M=m;const W=this.W=m.W,H=this.H=m.H,o=Math.min(devicePixelRatio||1,this.oz);this.o=o;this.c.width=Math.round(W*o);this.c.height=Math.round(H*o);this.kir=1;if(this.eW===W&&this.eH===H||!this.iyi)return;this.eW=W;this.eH=H;
 /* tarak alanı: hücre başına yatma yönü */
 const B=this.B=11,k=this.kn=66;this.nx=Math.ceil((W+2*k)/B)+1;this.ny=Math.ceil((H+2*k)/B)+1;const n=this.nx*this.ny;this.A=new Float32Array(n*4);this.V=new Float32Array(n*2);this.Hd=new Float32Array(n);this.Tn=new Float32Array(n);let sd=7;const r=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<n;i++)this.Tn[i]=.85+r()*.55;
 /* tutamlar: aşağıdaki sıralar önce çizilir, üstteki sıralar onların diplerini örter */
 const L=[],al=(W+110)*(H+190),yon=(x,y)=>1.5708+.34*Math.sin(x*.0062+y*.0041+.6)+.26*Math.sin(y*.0092-x*.0051+2.2)+.10*Math.sin(x*.021+y*.017);
 const kum=(x,y)=>{/* yakın kılların uçları bir araya toplanır */const b=30,i=Math.floor(x/b),j=Math.floor(y/b);let e=1e9,X=0,Y=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const h=Math.sin((i+u)*127.1+(j+v)*311.7)*43758.5453,h2=Math.sin((i+u)*269.5+(j+v)*183.3)*43758.5453,a=(i+u+h-Math.floor(h))*b,c=(j+v+h2-Math.floor(h2))*b,d=(a-x)**2+(c-y)**2;if(d<e){e=d;X=a;Y=c}}return[X,Y]};
 const ek=(ad,b0,b1,e0,e1,tur,kg)=>{for(let i=0;i<ad;i++){const x=-55+r()*(W+110),y=-150+r()*(H+190),a=yon(x,y)+(r()-.5)*(tur?.30:.5),b=b0+r()*(b1-b0),ux=x+Math.cos(a)*b,uy=y+Math.sin(a)*b,[kx,ky]=kum(ux,uy),en=e0+r()*(e1-e0),su=tur===0?Math.floor(r()*2):tur===1?2+Math.floor(r()*5):7;
  L.push([y+(r()-.5)*(tur?26:10)+(tur?0:60),x,y,a,b,en,su,(kx-ux)*kg,(ky-uy)*kg,(r()-.5)*(tur===2?.7:.5),.92+r()*.12,tur,r()*6.28])}};
 ek(Math.round(al/370),48,76,32,44,0,.25);ek(Math.round(al/128),68,122,12,18,1,.52);ek(Math.round(al/520),88,140,1.3,2.3,2,.36);
 L.sort((a,b)=>b[0]-a[0]);const F=this.F=new Float32Array(L.length*12);L.forEach((l,i)=>F.set(l.slice(1),i*12));this.n=L.length;const g=this.g;g.bindBuffer(g.ARRAY_BUFFER,this.vb);g.bufferData(g.ARRAY_BUFFER,F,g.STATIC_DRAW)}
/* parmak A noktasından B'ye gitti: kıllar yolun iki yanına yatar. A: yön (x,y) ve yatma miktarı (z) */
it(ax,ay,bx,by,R=100,gc=1){const{B,kn,nx,ny,A,Hd}=this;if(!A)return;const vx=bx-ax,vy=by-ay,l=Math.hypot(vx,vy),ux=l?vx/l:0,uy=l?vy/l:0,x0=Math.max(0,Math.floor((Math.min(ax,bx)-R+kn)/B)),x1=Math.min(nx-1,Math.ceil((Math.max(ax,bx)+R+kn)/B)),y0=Math.max(0,Math.floor((Math.min(ay,by)-R+kn)/B)),y1=Math.min(ny-1,Math.ceil((Math.max(ay,by)+R+kn)/B));let is=0;
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const x=i*B-kn,y=j*B-kn;let rx=x-bx,ry=y-by,tx,ty,d;
  if(l>.5){const b=rx*ux+ry*uy;/* ilerisi: + */if(b<-l)continue;const yan=-rx*uy+ry*ux,on=Math.max(0,b);d=Math.hypot(yan,on);const s=Math.abs(yan)<.5?((i*7+j*13)%2?.5:-.5):yan;tx=-uy*s+ux*on*.30;ty=ux*s+uy*on*.30}else{d=Math.hypot(rx,ry);tx=rx||.3;ty=ry||.1}
  if(d>R)continue;const m=Math.hypot(tx,ty)||1,k=yum(R,R*.30,d)*gc,n=j*nx+i,q=n*4,p=A[q+2],e=kis(k*1.25),yp=Math.max(p*(1-e*.4),k);tx/=m;ty/=m;let a=A[q]*(1-e)+tx*e*yp,b=A[q+1]*(1-e)+ty*e*yp;A[q]=a;A[q+1]=b;A[q+2]=yp;if(k>.12)Hd[n]=Math.max(Hd[n],k*1.1);if(k>.6)is++}
 this.acik+=is*Math.min(1,l/12);this.kir=1}
bas(i,x,y){this.P.set(i,[x,y,x,y,0]);this.it(x,y,x,y,58,.85)}
sur(i,x,y){const p=this.P.get(i);if(!p)return 0;const d=Math.hypot(x-p[0],y-p[1]);if(d<1.5)return 0;this.it(p[0],p[1],x,y);p[0]=x;p[1]=y;p[4]+=d;return d}
birak(i){this.P.delete(i)}
/* duran parmağın altı açık kalır, yönü değişmez */
tut(x,y,R=92){const{B,kn,nx,ny,A,Hd}=this,f=v=>Math.round((v+kn)/B),r=Math.ceil(R/B);for(let j=Math.max(0,f(y)-r);j<=Math.min(ny-1,f(y)+r);j++)for(let i=Math.max(0,f(x)-r);i<=Math.min(nx-1,f(x)+r);i++){const n=j*nx+i;if(A[n*4+2]>.05&&Math.hypot(i*B-kn-x,j*B-kn-y)<R)Hd[n]=Math.max(Hd[n],.35)}}
/* geri kalkma: kıllar biraz bekler, sonra ağır ağır yerine döner */
adim(dt){const{A,Hd,Tn,nx,ny}=this;if(!A)return 0;for(const p of this.P.values())p[4]<22?this.it(p[0],p[1],p[0],p[1],58,.55):this.tut(p[0],p[1]);let en=0;const y=1-Math.exp(-dt*2.4);for(let j=0,n=0;j<ny;j++)for(let i=0;i<nx;i++,n++){const m=n*4,p=A[m+2];if(!p)continue;if(Hd[n]>0)Hd[n]-=dt/1.3;
  if(Hd[n]<=0){let c=p;if(i&&i<nx-1&&j&&j<ny-1)c+=((A[m-2]+A[m+6]+A[m+2-nx*4]+A[m+2+nx*4])*.25-p)*y;c=c*Math.exp(-dt/(Tn[n]*1.15))-dt*.05;if(c<.004)c=0;const k=c/p;A[m]*=k;A[m+1]*=k;A[m+2]=c;if(c>en)en=c}else if(p>en)en=p}
 return en}
ciz(t,ru=3.2){const g=this.g,{W,H,o}=this,al=[this.kn+this.B/2,this.kn+this.B/2,this.nx*this.B,this.ny*this.B];if(!this.iyi||g.isContextLost())return;const z=this.z,Z=Math.exp(3.6*yum(0,.92,z)),zx=W*.5,zy=H*.47,D=this.PD.u,K=this.PK.u;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.DEPTH_TEST);
 if(z<.86){g.disable(g.BLEND);g.useProgram(this.PD.p);g.bindVertexArray(this.v0);g.uniform2f(D.en,W,H);g.uniform4f(D.zm,zx,zy,Z,0);g.uniform1i(D.D,0);g.uniform4f(D.al,...al);
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.dD);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,this.nx,this.ny,0,g.RGBA,g.FLOAT,this.A);g.drawArrays(g.TRIANGLES,0,3);
  g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.dK);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,this.dG);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(this.PK.p);g.bindVertexArray(this.va);
  g.uniform1i(K.D,0);g.uniform1i(K.K,1);g.uniform1i(K.G,2);g.uniform2f(K.en,W,H);g.uniform4f(K.al,...al);g.uniform4f(K.zm,zx,zy,Z,0);g.uniform1f(K.t,t);g.uniform1f(K.ru,ru);g.uniform1f(K.oz,o);g.uniform1f(K.sl,yum(.35,.8,z));g.drawArraysInstanced(g.TRIANGLE_STRIP,0,18,this.n)}
 if(z>.3){const u=this.PM.u;g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(this.PM.p);g.bindVertexArray(this.v0);g.uniform2f(u.en,W,H);g.uniform1f(u.t,t);g.uniform1f(u.z,z);g.uniform2f(u.yer,this.kY===undefined?.34:this.kY,this.kX===undefined?.13:this.kX);g.drawArrays(g.TRIANGLES,0,3)}
 g.bindVertexArray(null)}
/* yavaş telefonda çözünürlüğü azaltır */
olc(dt){this.hz=lerp(this.hz,dt,.06);if(++this.hn>50&&this.hz>.027&&this.oz>.9){this.oz=Math.max(.9,Math.min(this.oz,devicePixelRatio||1)*.8);this.hn=0;this.hz=.016;this.boyut(this.M)}}
}
