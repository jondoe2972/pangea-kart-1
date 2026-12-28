/* Altından geçen gölge: üstten açık deniz.
   Dalgalar gerçek bir rüzgâr tayfından 128x128 ters Fourier dönüşümüyle her karede hesaplanır (JONSWAP, derin su).
   Köpekbalığı suyun içindedir: ışık suda yutulur ve saçılır, görüntüsü dalgaların eğimiyle kırılır, derinde bulanır. */
'use strict';
const Deniz=(()=>{
const N=128,TP=Math.PI*2;
/* ---- dalga tayfı: Z = eğimX + i·eğimY, Y = yükseklik + i·eğrilik */
const Dalga=function(L,ruz,yon,guc,tohum){let s=tohum;const rs=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},gs=()=>Math.sqrt(-2*Math.log(rs()+1e-9))*Math.cos(TP*rs());
  const n=N*N,ar=new Float32Array(n),ai=new Float32Array(n),w=new Float32Array(n),kx=new Float32Array(n),ky=new Float32Array(n);const kp=.855*9.81/(ruz*ruz)*1.6;let e=0;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=j*N+i,x=(i<N/2?i:i-N)*TP/L,y=(j<N/2?j:j-N)*TP/L,k=Math.hypot(x,y);kx[q]=x;ky[q]=y;w[q]=Math.sqrt(9.81*k+7.4e-5*k*k*k);if(k<1e-6||i===N/2||j===N/2)continue;
    const c=(x*Math.cos(yon)+y*Math.sin(yon))/k,D=.18+.82*Math.pow(Math.max(0,c),4)+(c<0?-.12:0),F=Math.exp(-1.25*(kp/k)**2)/k**4*Math.exp(-((k*L/TP/(N*.42))**4))*D,a=Math.sqrt(F);ar[q]=a*gs();ai[q]=a*gs();e+=(ar[q]**2+ai[q]**2)*k*k*2}
  const m=guc/Math.sqrt(e);for(let q=0;q<n;q++){ar[q]*=m;ai[q]*=m}Object.assign(this,{ar,ai,w,kx,ky,zr:new Float32Array(n),zi:new Float32Array(n),yr:new Float32Array(n),yi:new Float32Array(n),cik:new Float32Array(n*4)})};
const cosT=new Float32Array(N/2),sinT=new Float32Array(N/2);for(let i=0;i<N/2;i++){cosT[i]=Math.cos(TP*i/N);sinT[i]=Math.sin(TP*i/N)}
const ters=new Uint8Array(N);for(let i=0;i<N;i++){let r=0;for(let b=0;b<7;b++)if(i>>b&1)r|=64>>b;ters[i]=r}
const ur=new Float32Array(N),ui=new Float32Array(N);
const fft1=(R,I,o,a)=>{for(let i=0;i<N;i++){const q=o+ters[i]*a;ur[i]=R[q];ui[i]=I[q]}for(let h=1;h<N;h<<=1){const st=N/(2*h);for(let i=0;i<N;i+=2*h)for(let j=0,t=0;j<h;j++,t+=st){const c=cosT[t],s=sinT[t],p=i+j,q=p+h,x=ur[q]*c-ui[q]*s,y=ur[q]*s+ui[q]*c;ur[q]=ur[p]-x;ui[q]=ui[p]-y;ur[p]+=x;ui[p]+=y}}for(let i=0;i<N;i++){R[o+i*a]=ur[i];I[o+i*a]=ui[i]}};
const fft2=(R,I)=>{for(let j=0;j<N;j++)fft1(R,I,j*N,1);for(let i=0;i<N;i++)fft1(R,I,i,N)};
Dalga.prototype.an=function(t){const{ar,ai,w,kx,ky,zr,zi,yr,yi,cik}=this;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=j*N+i,m=((N-j)%N)*N+(N-i)%N,c=Math.cos(w[q]*t),s=Math.sin(w[q]*t);
    /* h = h0(k)e^{iwt} + h0*(-k)e^{-iwt} */
    const hr=ar[q]*c-ai[q]*s+ar[m]*c-ai[m]*s,hi=ar[q]*s+ai[q]*c-ar[m]*s-ai[m]*c,x=kx[q],y=ky[q];
    /* eğim: i·k·h ; Z = Sx + i Sy */
    zr[q]=-x*hi-y*hr;zi[q]=x*hr-y*hi;const l=(x*x+y*y)*.1;yr[q]=hr+l*hi;yi[q]=hi-l*hr}
  fft2(zr,zi);fft2(yr,yi);for(let q=0,p=0;q<N*N;q++){cik[p++]=zr[q];cik[p++]=zi[q];cik[p++]=yr[q];cik[p++]=yi[q]}return cik};
const VS='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}';
const FS=`in vec2 v;out vec4 o;uniform vec2 en,kam,yer;uniform float olc,t,L1,L2,boy,der,yon,gen,var,son,kd,kac,kar;uniform sampler2D d1,d2,gov,kano;
const vec3 SU=vec3(.0215,.0800,.0960);
const vec3 YUT=vec3(.200,.085,.076);
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
mat2 dn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
/* yumuşak örnekleme: 128'lik dokunun köşeleri görünmesin */
vec4 yum4(sampler2D s,vec2 u){u=u*128.+.5;vec2 i=floor(u),f=u-i;f=f*f*(3.-2.*f);return texture(s,(i+f-.5)/128.);}
vec3 srgb(vec3 c){c=max(c,0.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
vec3 lin(vec3 c){return c*c*(.32*c+.68);}
/* köpekbalığının eğrisi: genlik kuyruğa doğru artar */
float egri(float s){return (.006+.052*s*s)*sin(5.6*s-kd);}
float egriT(float s){return (.104*s)*sin(5.6*s-kd)+(.006+.052*s*s)*5.6*cos(5.6*s-kd);}
/* gövde: dönen: x örtme, geri kalanı renk için */
bool goz(vec2 p,out vec2 u,out float eg){vec2 q=dn(-yon)*(p-yer)/boy;float s=.36-q.y;float c=egri(s);eg=egriT(s);u=vec2((q.x-c)/(.48*gen)+.5,(s+.02)/1.04);return u.x>.01&&u.x<.99&&u.y>.004&&u.y<.996;}
void main(){
 vec2 p=(v-.5)*en/olc+kam;float X=v.y;
 vec2 r=dn(.62)*p;vec4 a=yum4(d1,p/L1),b=yum4(d2,r/L2);vec2 S2=dn(-.62)*b.xy,S=a.xy+S2;float h=a.z+b.z*.6;
 /* gövdenin üstünde su kabarır */
 vec2 bu=p-yer-dn(yon)*vec2(0.,boy*.20);float bg=exp(-dot(bu,bu)/(boy*boy*.022));vec2 kab=-bu*bg*var*kac*.012;
 /* kanonun çevresindeki halkalar */
 float rk=length(p/vec2(1.,.92));vec2 hal=normalize(p+1e-4)*sin(rk*5.2-t*3.1)*.055*exp(-rk*.42)*smoothstep(.7,1.9,rk);
 S+=kab+hal;
 vec3 n=normalize(vec3(-S,1.)),V=normalize(vec3(0.,-.50,1.)),l=normalize(vec3(-.50,.62,.92));
 float nv=max(dot(n,V),0.),F=.02+.98*pow(1.-nv,5.);
 /* bulutlu göğün suda yansıması */
 vec3 R=reflect(-V,n);vec2 gk=R.xy/max(R.z,.12);float bl=texture(d1,gk*.055+vec2(t*.0006,.3)).z*4.2+texture(d1,gk*.021+.6).z*4.;
 vec3 gok=mix(vec3(.40,.53,.58),vec3(.93,.95,.94),smoothstep(-.55,.75,bl))*(.62+.55*smoothstep(-.3,1.5,R.y));
 float gun=pow(max(dot(R,l),0.),1500.)*9.*smoothstep(.15,.6,bl+.5)+pow(max(dot(R,l),0.),60.)*.16;
 /* suyun kendi rengi: dalga tepesi ışığı geçirir, derinlere ışık demetleri iner */
 vec2 gm=p-vec2(1.5,-13.);float an=atan(gm.y,gm.x),de=.55*texture(d2,vec2(an*1.9,t*.012)).z+.45*texture(d1,vec2(an*3.1+.2,-t*.009)).z;
 float ge=1.+.40*clamp(h*2.8,-1.2,1.6)+.95*clamp(dot(S,l.xy)*1.5,-.42,1.)+.30*de*smoothstep(1.,9.,length(gm));
 vec3 su=SU*ge*mix(vec3(1.),vec3(.78,1.10,1.02),clamp(h*2.+.2,0.,1.))*(1.-.16*X+.10);
 vec3 c=su;
 if(var>.002){
  float iv=0.;vec3 yi=vec3(0);vec2 u;float eg;
  /* kırılma: derindeki nokta yukarıdaki yüzeyin eğimi kadar kayar */
  vec2 Sd=a.xy*.85+S2*.55*exp(-der*.05)+kab;vec2 kay=Sd*der*.235;
  float lod=clamp(log2(1.+der*.62*olc*.045)+.15*der*.2,0.,5.2);
  if(goz(p+kay,u,eg)){vec2 us=vec2(u.x*.5,u.y),um=vec2(clamp(us.x,.004,.496),us.y);vec4 g=textureLod(gov,um,lod),e=textureLod(gov,vec2(clamp(us.x,.004,.496)+.5,us.y),lod);
   iv=smoothstep(.04,.93,g.x);
   float dz=(e.y*.28-.10)*boy,dd=max(der-dz,.25);
   vec3 gn=vec3((g.yz-.5)*2.,0.);gn.y=-gn.y;gn.x/=mix(1.,gen,.5);gn.xy=dn(yon+atan(eg)*-1.)*gn.xy;gn.z=sqrt(max(.05,1.-dot(gn.xy,gn.xy)));
   /* sırtta oynaşan ışık ağı: yüzeyin eğriliği ışığı toplar */
   vec2 pc=p+kay*.6+l.xy*dd*.3;float ku=yum4(d1,pc/L1).w*1.0+yum4(d2,dn(.62)*pc/L2).w*.75;float kos=1./(1.+max(-.72,ku*min(dd,5.)*.30));kos=mix(1.,clamp(kos,.45,3.2),exp(-dd*.10));
   float is=.30+1.05*max(dot(gn,normalize(vec3(l.xy*.6,1.))),0.)*kos;
   vec3 al=mix(vec3(.22,.245,.26),vec3(.40,.45,.46),smoothstep(.2,.85,e.x))*(.45+1.25*e.x);
   vec3 gv=al*al*is*e.z*.47;vec3 T=exp(-YUT*dd*1.9);
   vec3 ic=su*(1.-exp(-vec3(.057,.0485,.046)*dd));yi=gv*T+ic;
   c=mix(c,yi,iv*var);
  }else{ /* kenarın dışında da hafif karartı */ }
 }
 c=mix(c,gok*.78,clamp(F*2.1+.040*smoothstep(-.12,.30,S.y)+.004,0.,.8))+gun*vec3(1.,.97,.92)*.34;
 /* küçük köpükler */
 float kp=smoothstep(.62,.95,a.w*.55+b.w*.6)*.10;c+=kp*vec3(.8,.9,.9)*smoothstep(.35,.7,h1(floor(p*26.)));
 /* kano: gerçek fotoğraf; altında koyu yansıma */
 vec2 k=dn(-kar)*p/kac;k.x-=.0;vec2 ku=vec2(k.x/5.43+.5,.5+k.y/3.96);
 vec2 yg=ku+vec2(.012,.035)+S*.035;if(yg.x>.0&&yg.x<1.&&yg.y>0.&&yg.y<1.){float g=textureLod(kano,vec2(yg.x,1.-yg.y),3.2).a;vec3 kr=lin(textureLod(kano,vec2(yg.x,1.-yg.y+.05),3.5).rgb);c=mix(c,c*.42+kr*.05,g*.80);}
 if(ku.x>.0&&ku.x<1.&&ku.y>0.&&ku.y<1.){vec4 m=texture(kano,vec2(ku.x,1.-ku.y));c=mix(c,lin(m.rgb/max(m.a,.02))*.98,m.a);}
 c*=1.-.20*pow(length((v-.5)*vec2(.9,1.)),2.2)*1.6;
 c=srgb(c*1.12);c+=(h1(gl_FragCoord.xy+fract(t))-.5)/200.;o=vec4(c,1.);}`;
const Deniz=function(cs){this.cs=cs;this.g=GL.ac(cs,{antialias:false,alpha:false});if(!this.g)return;const g=this.g;this.P=GL.prog(g,VS,FS);this.va=g.createVertexArray();
  this.A=new Dalga(26,4.6,1.15,.135,11);this.B=new Dalga(6.3,3.2,.55,.085,29);
  this.dt=[0,1].map(()=>{const d=g.createTexture();g.bindTexture(g.TEXTURE_2D,d);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,N,N,0,g.RGBA,g.FLOAT,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT]])g.texParameteri(g.TEXTURE_2D,a,b);return d});
  this.d={olc:40,kam:[0,0],yer:[0,-40],boy:24.3,der:12,yon:0,gen:1,var:0,kd:1.6,kac:1,kar:0}};
const resim=async(g,u,on)=>{const i=new Image();i.src=u;await i.decode();const d=g.createTexture();g.bindTexture(g.TEXTURE_2D,d);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,on);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.generateMipmap(g.TEXTURE_2D);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return d};
Deniz.prototype={async yukle(){[this.gv,this.kn]=await Promise.all([resim(this.g,'megalodon/govde.avif',false),resim(this.g,'megalodon/kano.avif',true)])},
 ciz(t,oran,tek){const{g,P,d}=this,u=P.u;if(!this.gv||g.isContextLost())return;const c=this.cs;
  this.say=(this.say||0)+1;[this.A,this.B].forEach((w,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.dt[i]);if(tek&&(this.say&1)!==i)return;g.texSubImage2D(g.TEXTURE_2D,0,0,0,N,N,g.RGBA,g.FLOAT,w.an(t+40))});
  g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,this.gv);g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,this.kn);
  g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(this.va);
  const f=(n,x)=>u[n]&&g.uniform1f(u[n],x);['d1','d2','gov','kano'].forEach((n,i)=>u[n]&&g.uniform1i(u[n],i));g.uniform2f(u.en,c.width,c.height);g.uniform2f(u.kam,...d.kam);g.uniform2f(u.yer,...d.yer);
  f('olc',d.olc*oran);f('t',t);f('L1',26);f('L2',6.3);for(const n of['boy','der','yon','gen','var','kd','kac','kar'])f(n,d[n]);g.drawArrays(g.TRIANGLES,0,3)}};
return Deniz})();
