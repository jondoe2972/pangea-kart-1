'use strict';
/* arazi.js: gerçek yükselti ve gerçek uydu rengi üstünde gerçek güneş. "komuta" ve "kabartma" kalıpları kullanır.
   Birim: km, x doğu, y kuzey, z yukarı (dik ile abartılır). İki halka: yakın (w km) ve uzak (u km), ikisi aynı görselde.
   Hava saçılması ve dağların birbirine düşen gölgesi canlı hesaplanır; kart çalışırken ağ yoktur. */
class Arazi{
 constructor(c){this.c=c;const g=this.g=c.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});this.hazir=false;this.L=[];if(!g)return;
  if(!g.getExtension('EXT_color_buffer_float')&&!g.getExtension('EXT_color_buffer_half_float')){this.g=null;return}
  g.getExtension('OES_texture_half_float_linear');c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false;this.kayip=true})}
 /* gün (yılın kaçıncı günü) ve yerel güneş saati → yükseklik ve yön (kuzeyden doğuya) */
 static gunes(la,gun,saat){const r=Math.PI/180,f=la*r,d=-23.44*r*Math.cos(2*Math.PI*(gun+10)/365.25),h=(saat-12)*15*r,e=Math.asin(Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(h)),a=Math.atan2(-Math.cos(d)*Math.sin(h),Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.sin(f)*Math.cos(h));return{e:e+Math.max(0,.01-Math.abs(e)*.03),a}}
 static yonv(s){return[Math.cos(s.e)*Math.sin(s.a),Math.cos(s.e)*Math.cos(s.a),Math.sin(s.e)]}
 /* enlem boylam → km */
 xy(la,lo){const r=Math.PI/180,R=6371,f0=this.m.la*r,f=la*r,dl=(lo-this.m.lo)*r,c=Math.acos(Math.min(1,Math.sin(f0)*Math.sin(f)+Math.cos(f0)*Math.cos(f)*Math.cos(dl))),k=c<1e-9?R:R*c/Math.sin(c);return[k*Math.cos(f)*Math.sin(dl),k*(Math.cos(f0)*Math.sin(f)-Math.sin(f0)*Math.cos(f)*Math.cos(dl))]}
 prog(v,f,ad){const g=this.g,p=g.createProgram();/* Mars: ince hava, gök tozdan sarımsı */if(this.m?.mars)f=f.replace('vec3(5.802,13.558,33.1)*1e-3','vec3(9.5,6.4,3.6)*1e-3').replace('vec3(.650,1.881,.085)*1e-3','vec3(0.)');for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const q=g.createShader(t);g.shaderSource(q,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;const float RE=7390.,PI=3.14159265;\n'+s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(ad+' '+g.getShaderInfoLog(q));g.attachShader(p,q)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())throw Error(ad+' '+g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a.replace('[0]','')]=g.getUniformLocation(p,a)}return{p,u}}
 tex(w,h,ic,f,t,d,min,mag){const g=this.g,x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,ic,w,h,0,f,t,d||null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,min||g.LINEAR],[g.TEXTURE_MAG_FILTER,mag||g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return x}
 fb(x){const g=this.g,f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,x,0);return f}
 bag(P,o){const g=this.g;g.useProgram(P.p);let i=0;for(const k in P.u){const u=P.u[k],v=o[k];if(v===undefined)continue;if(v instanceof WebGLTexture){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,v);g.uniform1i(u,i++)}else if(typeof v==='number')g.uniform1f(u,v);else g[['','','uniform2fv','uniform3fv','uniform4fv'][v.length]||'']?g[['','','uniform2fv','uniform3fv','uniform4fv'][v.length]](u,v):g.uniformMatrix4fv(u,false,v)}}
 dol(P,f,w,h,o){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,w,h);g.bindVertexArray(this.bos);this.bag(P,o);g.drawArrays(g.TRIANGLES,0,3)}
 static async oku(u){const m=new Image();m.src=u;await new Promise((k,h)=>{m.onload=k;m.onerror=()=>h(Error('görsel yok: '+u))});try{await m.decode()}catch(e){}return m}
 static piksel(m,x,y,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(m,x,y,w,h,0,0,w,h);return q.getImageData(0,0,w,h).data}
 /* m: veri dosyasındaki "arazi" alanı; Y, C: iki görselin adresi */
 async yukle(m,Y,C,bek){const g=this.g;this.m=m;if(!g||this.hazir)return;const[iy,ir]=await Promise.all([Arazi.oku(Y),Arazi.oku(C)]);this.ir=ir;if(bek)await bek();if(this.hazir)return;
  this.bos=g.createVertexArray();g.bindVertexArray(this.bos);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.pixelStorei(g.UNPACK_ALIGNMENT,1);
  const n=m.n,W=this.W=m.w/2,U=this.U=m.u/2,X=this.X={};
  const yk=(x,n)=>{const d=Arazi.piksel(iy,x,0,n,n),f=new Float32Array(n*n),s=new Uint8Array(n*n);for(let i=0;i<n*n;i++){f[i]=((d[i*4]<<8|d[i*4+1])*m.ad+m.mn)/1000;s[i]=d[i*4+2]}return[f,s]};
  const[h1,s1]=yk(0,n),[h2,s2]=yk(n,n/2);this.h1=h1;this.h2=h2;
  const RAY=['PN',`in vec2 v;uniform sampler2D h;uniform float s;out vec4 o;float a(ivec2 p){ivec2 z=textureSize(h,0)-1;return texelFetch(h,clamp(p,ivec2(0),z),0).r;}void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec2 g=vec2(0.);float W=0.;for(int i=-1;i<=1;i++){float w=i==0?2.:1.;g+=w*vec2(a(p+ivec2(1,i))-a(p+ivec2(-1,i)),a(p+ivec2(i,-1))-a(p+ivec2(i,1)));W+=w;}o=vec4(g/(W*2.*s),0.,1.);}`];
  const TAM=`out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}`;this.TAM=TAM;const PN=this.prog(TAM,RAY[1],'egim');
  const an=g.getExtension('EXT_texture_filter_anisotropic');this.an=an;
  const kat=(h,s,n,w)=>{const r=this.tex(n,n,g.R32F,g.RED,g.FLOAT,h,g.NEAREST,g.NEAREST),H=this.tex(n,n,g.R16F,g.RED,g.FLOAT,h,g.LINEAR_MIPMAP_LINEAR);g.generateMipmap(g.TEXTURE_2D);const S=this.tex(n,n,g.R8,g.RED,g.UNSIGNED_BYTE,s,g.LINEAR_MIPMAP_LINEAR);g.generateMipmap(g.TEXTURE_2D);const N=this.tex(n,n,g.RG16F,g.RG,g.HALF_FLOAT,null,g.LINEAR_MIPMAP_LINEAR);const f=this.fb(N);this.dol(PN,f,n,n,{h:r,s:w/n});g.bindTexture(g.TEXTURE_2D,N);g.generateMipmap(g.TEXTURE_2D);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);g.deleteFramebuffer(f);g.deleteTexture(r);return[H,S,N]};
  [X.H1,X.S1,X.N1]=kat(h1,s1,n,m.w);await 0;[X.H2,X.S2,X.N2]=kat(h2,s2,n/2,m.u);
  const rk=(x,y,n)=>{const c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(ir,x,y,n,n,0,0,n,n);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.SRGB8_ALPHA8,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);c.width=1;return t};
  X.C1=rk(0,0,m.rn);if(bek)await bek();X.C2=rk(0,m.rn,m.rn/2);
  /* ---- hava tabloları ---- */
  const f16=(w,h)=>this.tex(w,h,g.RGBA16F,g.RGBA,g.HALF_FLOAT),ATM=this.ATM=`uniform sampler2D uT,uM;uniform float pus;
const vec3 RAY=vec3(5.802,13.558,33.1)*1e-3;const vec3 OZ=vec3(.650,1.881,.085)*1e-3;
void hava(float h,out vec3 sr,out float sm,out vec3 ex){sr=RAY*exp(-h/8.);sm=pus*1e-3*exp(-h/1.4);ex=sr+sm*1.1+OZ*max(0.,1.-abs(h-25.)/15.);}
vec3 gec(float h,float mu){float r=RE+max(h,0.),H=sqrt(200.*RE+1e4),q=sqrt(max(0.,r*r-RE*RE)),d=max(0.,-r*mu+sqrt(max(0.,r*r*(mu*mu-1.)+(RE+100.)*(RE+100.))));float a=RE+100.-r,b=q+H;return texture(uT,vec2((d-a)/(b-a),q/H)).rgb;}
float ufukta(float h,float mu){float r=RE+max(h,0.),s=RE/r;return smoothstep(-.0047,.0047,mu+sqrt(max(0.,1.-s*s)));}
vec3 gunesT(float h,float mu){return gec(h,max(mu,-sqrt(max(0.,1.-pow(RE/(RE+max(h,0.)),2.)))+.0008))*ufukta(h,mu);}
float fR(float c){return .0596831*(1.+c*c);}
float fM(float c){const float g=.76;return .1193662*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));}
vec3 cok(float h,float mu){return texture(uM,vec2(sign(mu)*sqrt(abs(mu))*.5+.5,sqrt(clamp(h/60.,0.,1.)))*(31./32.)+.5/32.).rgb;}
`;
  this.PT=this.prog(TAM,ATM+`in vec2 v;out vec4 o;void main(){vec2 q=(v*vec2(256.,64.)-.5)/vec2(255.,63.);float H=sqrt(200.*RE+1e4),z=H*q.y,r=sqrt(z*z+RE*RE),a=RE+100.-r,b=z+H,d=a+q.x*(b-a),mu=d<=0.?1.:(H*H-z*z-d*d)/(2.*r*d);mu=clamp(mu,-1.,1.);float L=max(0.,-r*mu+sqrt(max(0.,r*r*(mu*mu-1.)+(RE+100.)*(RE+100.))));vec3 t=vec3(0.);for(int i=0;i<60;i++){float s=L*(float(i)+.5)/60.,h=sqrt(r*r+s*s+2.*r*mu*s)-RE;vec3 sr,ex;float sm;hava(h,sr,sm,ex);t+=ex;}o=vec4(exp(-t*L/60.),1.);}`,'gecirgenlik');
  this.PM=this.prog(TAM,ATM+`in vec2 v;out vec4 o;void main(){vec2 q=(v*32.-.5)/31.;float mu=(q.x*2.-1.)*abs(q.x*2.-1.),h=max(.01,q.y*q.y*60.);vec3 S=vec3(sqrt(max(0.,1.-mu*mu)),0.,mu),L=vec3(0.),F=vec3(0.);float r=RE+h;
 for(int i=0;i<64;i++){float a=float(i)*2.399963,z=1.-(float(i)+.5)/32.,s=sqrt(1.-z*z);vec3 d=vec3(cos(a)*s,sin(a)*s,z);float b=r*z,D=b*b-r*r+RE*RE,t=(D>0.&&z<0.)?-b-sqrt(D):-1.;bool yer=t>0.;if(!yer)t=-b+sqrt(b*b-r*r+(RE+100.)*(RE+100.));t=min(t,600.);vec3 T=vec3(1.);float dt=t/20.;
  for(int k=0;k<20;k++){vec3 p=vec3(0.,0.,r)+d*dt*(float(k)+.5);float R=length(p),y=R-RE;vec3 sr,ex;float sm;hava(y,sr,sm,ex);vec3 sc=sr+sm,e=exp(-ex*dt),I=gunesT(y,dot(p,S)/R);L+=T*sc*I*.0795775*(1.-e)/max(ex,1e-6);F+=T*sc*(1.-e)/max(ex,1e-6);T*=e;}
  if(yer){vec3 p=vec3(0.,0.,r)+d*t;p/=length(p);L+=T*gunesT(0.,dot(p,S))*max(0.,dot(p,S))*.2/PI;}}
 L/=64.;F/=64.;o=vec4(L/(1.-min(F,.95)),1.);}`,'coklu');
  this.PE=this.prog(TAM,ATM+`in vec2 v;out vec4 o;void main(){float mu=(v.x*2.-1.)*abs(v.x*2.-1.),h=v.y*8.;vec3 S=vec3(sqrt(1.-mu*mu),0.,mu),E=vec3(0.);float r=RE+h;for(int i=0;i<64;i++){float a=float(i)*2.399963,z=sqrt((float(i)+.5)/64.),s=sqrt(1.-z*z);vec3 d=vec3(cos(a)*s,sin(a)*s,z);float b=r*z,t=min(500.,-b+sqrt(b*b-r*r+(RE+100.)*(RE+100.))),c=dot(d,S);vec3 T=vec3(1.);float dt=t/20.;for(int k=0;k<20;k++){vec3 p=vec3(0.,0.,r)+d*dt*(float(k)+.5);float R=length(p),y=R-RE,m=dot(p,S)/R;vec3 sr,ex;float sm;hava(y,sr,sm,ex);vec3 e=exp(-ex*dt);E+=T*((sr*fR(c)+sm*fM(c))*gunesT(y,m)+(sr+sm)*cok(y,m))*(1.-e)/max(ex,1e-6);T*=e;}}o=vec4(E*PI/64.,1.);}`,'gokisik');
  /* göğün o anki rengi: x güneşten yatay açı, y ufuktan yükseklik */
  this.PV=this.prog(TAM,ATM+`in vec2 v;uniform float kh;uniform vec3 S;out vec4 o;void main(){float r=RE+kh,uf=-acos(RE/r),az=v.x*PI,el=uf+v.y*v.y*(PI*.5-uf);vec3 d=vec3(cos(az)*cos(el),sin(az)*cos(el),sin(el)),s=vec3(sqrt(max(0.,1.-S.z*S.z)),0.,S.z);float b=r*d.z,c=dot(d,s),t=-b+sqrt(max(0.,b*b-r*r+(RE+90.)*(RE+90.)));vec3 T=vec3(1.),L=vec3(0.);float s0=0.;t=min(t,1100.);for(int i=0;i<36;i++){float s1=t*pow((float(i)+1.)/36.,1.7),ds=s1-s0,q=s0+ds*.5;vec3 p=vec3(0.,0.,r)+d*q;float R=length(p),y=max(R-RE,0.),m=dot(p,s)/R;vec3 sr,ex;float sm;hava(y,sr,sm,ex);vec3 e=exp(-ex*ds),J=(sr*fR(c)+sm*fM(c))*gunesT(y,m)+(sr+sm)*cok(y,m);L+=T*J*(1.-e)/max(ex,1e-6);T*=e;s0=s1;}o=vec4(L,1.);}`,'gokharitasi');
  this.A={T:f16(256,64),M:f16(32,32),E:f16(128,8),V:f16(192,96)};this.F={T:this.fb(this.A.T),M:this.fb(this.A.M),E:this.fb(this.A.E),V:this.fb(this.A.V)};
  /* ---- arazi ---- */
  const YUK=`uniform sampler2D H1,H2;uniform float W,U,dik;
vec2 kt(vec2 p,float h){return vec2(.5+p.x/(2.*h),.5-p.y/(2.*h));}
float ic(vec2 p,float h){vec2 a=abs(p);return smoothstep(h*.985,h*.80,max(a.x,a.y));}
float hm(vec2 p){float w=ic(p,W);float a=w<1.?textureLod(H2,kt(p,U),0.).r:0.;return w>0.?mix(a,textureLod(H1,kt(p,W),0.).r,w):a;}
float egr(vec2 p){return dot(p,p)/(2.*RE);}
float yuk(vec2 p){return hm(p)*dik;}
`;this.YUK=YUK;
  this.G0=this.prog(TAM,YUK+`uniform vec2 d,tn;uniform float Hf;in vec2 v;out vec4 o;void main(){vec2 p=(v-.5)*vec2(2.,-2.)*Hf+d;o=vec4(vec2(yuk(p)-egr(p))-length(d)*tn,0.,1.);}`,'golge0');
  this.G1=this.prog(TAM,`uniform sampler2D uA,uB;uniform vec2 d,tn;uniform float Hf,HB;in vec2 v;out vec4 o;void main(){vec2 a=texture(uA,v).rg,q=v+vec2(d.x,-d.y)/(2.*Hf),b=vec2(-99.);if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.))))b=texture(uA,q).rg;else if(HB>0.){vec2 p=(q-.5)*2.*Hf;b=texture(uB,.5+p/(2.*HB)).rg;}o=vec4(max(a,b-length(d)*tn),0.,1.);}`,'golge');
  this.G=[[W,Math.min(1024,n)],[U,512]].map(([h,n])=>{const a=[0,1].map(()=>this.tex(n,n,g.RG16F,g.RG,g.HALF_FLOAT));return{h,n,a,f:a.map(x=>this.fb(x))}});
  const zay=(navigator.deviceMemory||8)<=4;this.ag=[[zay?420:600,W],[zay?200:300,U]].map(([n,hf],k)=>{const I=new Uint32Array((n-1)*(n-1)*6);let i=0;for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){if(k){const s=2*hf/(n-1),X=((x+.5)/(n-1)*2-1)*hf,Y=((y+.5)/(n-1)*2-1)*hf;if(Math.max(Math.abs(X),Math.abs(Y))+s<W*.97)continue}const a=y*n+x;I[i++]=a;I[i++]=a+n;I[i++]=a+1;I[i++]=a+1;I[i++]=a+n;I[i++]=a+n+1}const va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I.subarray(0,i),g.STATIC_DRAW);g.bindVertexArray(this.bos);return{n,hf,va,c:i,k}});
  const ORTAK=ATM+`uniform sampler2D uV;uniform vec3 S,kam;uniform float poz,doy;uniform vec3 beyaz;
vec3 gokR(vec3 d){float r=RE+max(kam.z/1.,.01),uf=-acos(RE/r),el=asin(clamp(d.z,-1.,1.));vec2 a=normalize(d.xy+1e-6),b=normalize(S.xy+1e-6);return texture(uV,vec2(acos(clamp(dot(a,b),-1.,1.))/PI,sqrt(clamp((el-uf)/(PI*.5-uf),.00002,1.)))).rgb;}
vec3 agx(vec3 c){/* filmsi eğri: koyularda karşıtlık, parlakta yumuşak bitiş */c=max(c-.007,0.);vec3 a=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(a,vec3(.2126,.7152,.0722));a=mix(vec3(l),a,doy);return pow(clamp(a,0.,1.),vec3(1./2.2));}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec4 bas(vec3 L){vec3 c=agx(max(L,0.)*beyaz*poz);c+=(hs(gl_FragCoord.xy*.0137)-.5)*.012;return vec4(c,1.);}
`;
  this.PY=this.prog(YUK+`uniform mat4 VP;uniform float hf,Q,uzk;out vec3 w;void main(){int n=int(Q);vec2 q=vec2(float(gl_VertexID%n),float(gl_VertexID/n))/(Q-1.)*2.-1.;vec2 p=q*hf;float h=yuk(p);
 /* uzak halkanın kenarı ufka kadar uzar, pusun içinde kalır */if(uzk>.5){float m=max(abs(q.x),abs(q.y)),e=max(0.,m-.94)/.06;p*=1.+e*e*7.;h=mix(h,min(h,.3*dik),e);float k=max(abs(p.x),abs(p.y));h-=.006*W*(1.-smoothstep(W*.97,W*1.02,k));}
 w=vec3(p,h-egr(p));gl_Position=VP*vec4(w,1.);}`,
   YUK+ORTAK+`uniform sampler2D C1,C2,N1,N2,S1,S2,uE,G1,G2,uK;uniform vec4 kp;uniform float ol,hvc,parlak,doygun,dal,uzk,canli;in vec3 w;out vec4 o;
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float gy(sampler2D t,vec2 p,float h,float z,float e){vec2 s=texture(t,kt(p,h)).rg;return smoothstep(0.,1.,(z+e-s.g)/(max(s.r-s.g,0.)+2.*e));}
float kol(float a,float b,float D,float H){float d=b-a;return D*(abs(d)<.01?exp(-a/H):H*(exp(-a/H)-exp(-b/H))/d);}
void main(){vec2 p=w.xy;float w1=ic(p,W),D=length(w-kam);vec3 d=(w-kam)/D;vec2 k1=kt(p,W),k2=kt(p,U);
 vec3 c1=texture(C1,k1).rgb,c2=texture(C2,k2).rgb;c1=max(c1+(c1-texture(C1,k1,2.5).rgb)*.7,c1*.4);vec3 a=mix(c2,c1,w1)*ol;vec2 e=mix(texture(N2,k2).rg,texture(N1,k1).rg,w1);float su=mix(texture(S2,k2).r,texture(S1,k1).r,w1);su=smoothstep(.40,.62,su);
 float hh=hm(p),h=hh+0.;float yk=dot(a,vec3(.3,.6,.1)),kar=smoothstep(.34,.62,a.b)*(1.-su),gen=smoothstep(U*.93,U*1.1,max(abs(p.x),abs(p.y)));
 /* uydu görüntüsünün bittiği yerde ince doku */
 float px=max(fwidth(p.x),fwidth(p.y)),dt=0.;vec2 ek=vec2(0.);{float s=mix(U/512.,W/1024.,step(.5,w1))*1.7;for(int i=0;i<4;i++){float al=smoothstep(s*.6,s*.12,px)*(.35+.65*smoothstep(.12,.5,length(e)));if(al>0.){vec2 q=p/s;float g0=gu(q),gx=gu(q+vec2(.35,0.)),gz=gu(q+vec2(0.,.35));dt+=(g0-.5)*al;ek+=vec2(gx-g0,gz-g0)*al;}s*=.41;}}
 float egm=length(e);float kay=smoothstep(.35,1.1,egm);a*=1.+dt*(.30+.25*kay)*(1.-su);e+=ek*(.25+.9*kay)*(1.-su)*(1.-kar*.6);
 a=mix(max(yk+(a-yk)*doygun,0.)*parlak,min(a*1.02,vec3(.92)),kar);
 vec3 n=normalize(vec3(-e*dik-p/RE,1.));float m=dot(normalize(vec3(p/RE,1.)),S);
 float z=yuk(p)-egr(p),gE=.0016*W+.004*0.;float g=w1>.5?gy(G1,p,W,z,.0008*W):gy(G2,p,U,z,.0016*U);if(w1>.02&&w1<.98)g=mix(gy(G2,p,U,z,.0016*U),gy(G1,p,W,z,.0008*W),w1);
 /* çukurların göğü az görmesi */float bl=mix(textureLod(H2,k2,3.).r,textureLod(H1,k1,4.5).r,w1),bl2=mix(textureLod(H2,k2,4.).r,textureLod(H1,k1,6.).r,w1);float ao=clamp(1.-((bl-hh)*W/ (W*W*.05)*.5+(bl2-hh)/(W*.16)*.5)*dik*.9,.45,1.25);
 vec3 I=gunesT(h,m)*g,E=texture(uE,vec2(.5+.5*sign(m)*sqrt(abs(m)),clamp(h/8.,.06,.94))).rgb;vec2 sh=normalize(S.xy+1e-5);float nl=max(0.,dot(n,S)),alc=1.-smoothstep(0.,.5,S.z);
 vec3 amb=E*(.60+.40*n.z)*(1.+.8*alc*dot(n.xy,sh))*ao+gunesT(h,m)*max(S.z,.02)*.09*(1.-n.z)*vec3(.8,.72,.6);
 vec3 IS=I*nl+amb,L=a/PI*IS;vec3 hv=normalize(S-d);L+=kar*I*.05*pow(max(0.,dot(n,hv)),20.)*step(0.,nl);
 /* su: gökyüzü yansıması ve güneşin pırıltısı */
 if(su>.01){vec2 s2=vec2(.0);float sg=.010;vec2 eg=vec2(0.);float l=.5;for(int i=0;i<4;i++){float al=smoothstep(l*.5,l*.1,px);vec2 q=p/l*vec2(1.,1.35)+dal*vec2(.10,.06)*(1.+float(i)*.6)+float(i)*3.7;float g0=gu(q);eg+=vec2(gu(q+vec2(.3,0.))-g0,gu(q+vec2(0.,.3))-g0)*al*.16;sg+=.007*(1.-al);l*=.34;}
  vec3 wn=normalize(vec3(-eg-p/RE,1.)),h2=normalize(S-d);float cv=max(.04,dot(-d,wn)),fr=.02+.98*pow(1.-cv,5.)*.85;vec3 sl=h2-(-p.xyx/RE)*vec3(1.,1.,0.);float tz=max(.05,h2.z);vec2 eg2=h2.xy/tz+p/RE*1.+eg*1.;float P=exp(-dot(eg2,eg2)/sg)/(PI*sg);
  float ru=gu(p/(W*.09)+7.)*.6+gu(p/(W*.03)-3.)*.4;vec3 rf=reflect(d,wn);rf.z=abs(rf.z)+.02;vec3 ws=a*vec3(.62,.95,.95)*.42/PI*(I*max(S.z,0.)+E)+gokR(normalize(rf))*fr*(.75+.5*ru);ws+=min(I*.022*P/(4.*pow(tz,4.)*cv)*(.45+1.1*ru),vec3(9.)*I+.0)*parilti_;L=mix(L,ws,su);}
 /* arazinin üstüne serilen çizimler: yarı ışıklı, dağın gölgesini alır */
 if(kp.w>0.){vec2 q=(p-kp.xy)/(2.*kp.z)+.5;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){float ke=smoothstep(0.,.04,min(min(q.x,1.-q.x),min(q.y,1.-q.y)));float gl=textureLod(uK,q-S.xy*.004,3.2).a;L*=1.-.50*gl*kp.w*ke;vec4 k=texture(uK,q)*kp.w*ke;vec3 kr=k.a>.002?pow(k.rgb/k.a,vec3(2.2)):vec3(0.);float lz=dot(IS,vec3(.3,.6,.1))/PI;vec3 kl=kr*(mix(vec3(lz),IS/PI,.35)*.62+canli);L=mix(L,kl,min(k.a,1.));}}
 /* aradaki hava */
 float zk=kam.z/dik,zh=max(h,0.);zk=max(kam.z-(dik-1.)*h,h*.0+.02);float cR=kol(zk,zh,D,8.),cM=kol(zk,zh,D,1.4);cR*=hvc;cM*=hvc;vec3 xR=RAY*cR;float xM=pus*1e-3*cM;vec3 ex=xR+xM*1.1,T=exp(-ex);float c=dot(d,S),hs2=min(zk,zh)+1.2;vec3 J=((xR*fR(c)+xM*fM(c))*gunesT(hs2,S.z+.01)*(.55+.45*g)+(xR+xM)*cok(hs2,S.z))/max(ex,1e-6);
 L=L*T+J*(1.-T);L=mix(L,gokR(vec3(d.xy,min(d.z,-.0))),gen*uzk);o=bas(L);}`.replace('*parilti_','*1.'),'yer');
  this.PS=this.prog(`uniform mat4 TV;out vec3 d;void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(v,1.,1.);vec4 a=TV*vec4(v,1.,1.),b=TV*vec4(v,-1.,1.);d=a.xyz/a.w-b.xyz/b.w;}`,ORTAK+`in vec3 d;out vec4 o;void main(){vec3 q=normalize(d);vec3 L=gokR(q);float m=dot(q,S);vec3 T=gunesT(kam.z,q.z);L+=T*(smoothstep(cos(.0060),cos(.0044),m)*400.+pow(max(m,0.),1800.)*.9);o=bas(L);}`,'gok');
  /* ---- arazi üstü çizim ---- */
  this.PK=this.prog(`layout(location=0)in vec4 a;/* x y uzunluk yan */uniform vec4 kp;out vec2 v;void main(){v=a.zw;vec2 q=(a.xy-kp.xy)/kp.z;gl_Position=vec4(q,0.,1.);}`,`in vec2 v;out vec4 o;uniform vec3 renk;uniform float tur,ucu,boy,gen,al,t,dok,uc,kuy;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* yürüyen saflar: dok 1 asker, 2 gemi */
float saf(float s,float y,float b,float ak){vec2 q=vec2((s-t*ak)/b,y/b);if(dok>1.5){q*=vec2(.36,.62);q.x+=floor(q.y)*.5;vec2 i=floor(q),f=fract(q)-.5;f.x+=(hs(i)-.5)*.24;f.y+=(hs(i+7.)-.5)*.18;float w=.30*sqrt(max(0.,1.-pow(abs(f.x)/.36,2.)));float fw=fwidth(q.y)*1.1;float g=smoothstep(fw,-fw,abs(f.y)-w*.62);float iz=smoothstep(.0,-.5,f.x+.2)*smoothstep(.10,.0,abs(f.y))*.35;return max(g,iz)*step(abs(f.x),.5);}
 vec2 i=floor(q),f=fract(q)-.5;f+=(vec2(hs(i),hs(i+3.))-.5)*.22;float fw=max(fwidth(q.x),fwidth(q.y));float k=smoothstep(.30+fw,.30-fw,length(f));return mix(k,.30,smoothstep(.45,1.1,fw));}
void main(){float s=v.x,y=v.y,fy=fwidth(y)+1e-6,fs=fwidth(s)+1e-6,A=0.;vec3 c=renk;
 if(tur<.5){/* ok */float d=ucu-s,bas=uc*gen,gv=.60,Y=abs(y)/gen,fY=fy/gen;if(d<0.)discard;float wk=d<bas?d/bas:gv*mix(1.,.62,smoothstep(bas,max(ucu,bas*1.5),d));float e=smoothstep(fY,-fY,Y-wk)*smoothstep(0.,fs*2.,d);float ku=mix(1.,smoothstep(0.,1.,s/max(ucu*kuy,.001)),step(.001,kuy));float ic=smoothstep(0.,gen*.16+fY,(wk-Y)*gen);float st=dok<.5?.55:saf(s,y,gen*.17,gen*.55);float on=exp(-d/(bas*2.2));
  A=e*ku*(.66+.34*on);c=mix(renk*1.35+.18,renk*(.62+.62*st),ic*(1.-.0*on));c=mix(c,renk*1.12+.10,on*.55);A*=mix(1.,.80+.20*st,ic);}
 else if(tur<1.5){/* saf düzeni */float Y=y/gen,fY=fy/gen,L=gen*uc,q=s/L,i=floor(q),f=fract(q),e=smoothstep(fY,-fY,abs(Y)-.92);float ar=.07;float bk=smoothstep(0.,fs/L*1.5,f-ar)*smoothstep(0.,fs/L*1.5,1.-ar-f);if(dok>1.5)bk=1.;float st=saf(s,y,gen*(dok>1.5?.46:.30),0.);A=e*(dok>1.5?st:bk*(.62+.38*st));c=renk*(.70+.5*st);c=mix(c,renk*1.3+.22,smoothstep(.55,.80,Y)*(dok>1.5?0.:1.));A*=smoothstep(ucu,ucu-fs*2.,s);}
 else if(tur<2.5){/* ince çizgi; kuy>0 ise kesikli */float Y=abs(y)/gen,fY=fy/gen;A=smoothstep(.5+fY,.5-fY,Y)*step(s,ucu);if(kuy>0.){float f=fract(s/kuy-t*.12);A*=smoothstep(.0,.06,f)*smoothstep(.62,.56,f);}float gl=exp(-Y*Y*6.)*.0;A=max(A,gl);c=renk;}
 else{/* yumuşak alan */A=smoothstep(1.,.75,abs(y)/gen);}
 A*=al;o=vec4(clamp(c,0.,1.)*A,A);}`,'cizim');
  this.kb=g.createBuffer();this.kv=g.createVertexArray();g.bindVertexArray(this.kv);g.bindBuffer(g.ARRAY_BUFFER,this.kb);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.bindVertexArray(this.bos);
  this.kn=zay?1024:1536;this.kt=this.tex(this.kn,this.kn,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,null,g.LINEAR_MIPMAP_LINEAR);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);this.kf=this.fb(this.kt);
  this.hazir=true;if(this.w)this.boyut(this.w,this.h)}
 boyut(w,h){this.w=w;this.h=h;const c=this.c;if(c.width!==w||c.height!==h){c.width=w;c.height=h}}
 /* yükseklik (km, abartısız); kamera ve ad yerleşimi için */
 yer(x,y){const f=(h,n,H)=>{const u=Math.min(n-1.001,Math.max(0,(x/(2*H)+.5)*n-.5)),v=Math.min(n-1.001,Math.max(0,(.5-y/(2*H))*n-.5)),i=u|0,j=v|0,a=u-i,b=v-j,k=j*n+i;return(h[k]*(1-a)+h[k+1]*a)*(1-b)+(h[k+n]*(1-a)+h[k+n+1]*a)*b};if(!this.h1)return 0;const m=Math.max(Math.abs(x),Math.abs(y));return m<this.W*.95?f(this.h1,this.m.n,this.W):f(this.h2,this.m.n/2,this.U)}
 static carp(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
 static ters(m){const r=new Float32Array(16),a=new Float64Array(m),I=new Float64Array(16);for(let i=0;i<4;i++)I[i*5]=1;for(let i=0;i<4;i++){let p=i;for(let j=i;j<4;j++)if(Math.abs(a[i*4+j])>Math.abs(a[i*4+p]))p=j;for(const M of[a,I])if(p!==i)for(let k=0;k<4;k++){const t=M[k*4+i];M[k*4+i]=M[k*4+p];M[k*4+p]=t}const d=a[i*4+i];for(let k=0;k<4;k++){a[k*4+i]/=d;I[k*4+i]/=d}for(let j=0;j<4;j++)if(j!==i){const f=a[i*4+j];for(let k=0;k<4;k++){a[k*4+j]-=f*a[k*4+i];I[k*4+j]-=f*I[k*4+i]}}}r.set(I);return r}
 /* kamera: x,y bakılan yer (km) · uz uzaklık (km) · yon bakış yönü (derece, 0 kuzey) · eg eğim (derece, 90 tam tepeden) · fov · kay düşey kaydırma (-1..1) · hz bakılan yükseklik (verilmezse yer) */
 kamera(q){const r=Math.PI/180,e=q.eg*r,a=q.yon*r,D=this.dik,hz=(q.hz===undefined?this.yer(q.x,q.y)*D:q.hz*D)-(q.x*q.x+q.y*q.y)/14780,h=[q.x,q.y,hz],k=[q.x-Math.sin(a)*Math.cos(e)*q.uz,q.y-Math.cos(a)*Math.cos(e)*q.uz,hz+Math.sin(e)*q.uz];
  const al=this.yer(k[0],k[1])*D-(k[0]**2+k[1]**2)/14780+Math.max(.02,q.uz*.03);if(k[2]<al)k[2]=al;
  const f=[h[0]-k[0],h[1]-k[1],h[2]-k[2]],L=Math.hypot(...f);f.forEach((v,i)=>f[i]=v/L);let s=[Math.cos(a),-Math.sin(a),0];const u=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]],d=(a)=>-(a[0]*k[0]+a[1]*k[1]+a[2]*k[2]);
  const V=new Float32Array([s[0],u[0],-f[0],0,s[1],u[1],-f[1],0,s[2],u[2],-f[2],0,d(s),d(u),-d(f),1]),t=1/Math.tan((q.fov||38)*r/2),n=Math.max(.01,L*.02),F=Math.max(L*40,this.U*9),P=new Float32Array([t*this.h/this.w,0,0,0,0,t,0,0,0,-(q.kay||0),-(F+n)/(F-n),-1,0,0,-2*F*n/(F-n),0]);this.kam=k;this.bk=f;return this.VP=Arazi.carp(P,V)}
 /* yer → ekran (0-1), w: derinlik; gor: dağın arkasında değilse 1 */
 nokta(x,y,dz=0,bak){const z=this.yer(x,y)*this.dik+dz-(x*x+y*y)/14780,m=this.VP,w=m[3]*x+m[7]*y+m[11]*z+m[15];let g=w>0?1:0;if(bak&&g){const k=this.kam;for(let i=1;i<24&&g;i++){const t=i/24,X=x+(k[0]-x)*t,Y=y+(k[1]-y)*t,Z=z+(k[2]-z)*t;if(this.yer(X,Y)*this.dik-(X*X+Y*Y)/14780>Z+.004*this.W+.0)g=0}}return[(m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5,.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5,w,g]}
 golge(S){const g=this.g,k=S.map(v=>v.toFixed(4)).join()+this.dik;if(this.gd===k)return;/* güneş akarken gölge her üç karede bir yenilenir */if(this.gd&&(this.gy=(this.gy||0)+1)%3)return;this.gd=k;const e=Math.asin(S[2]),y=.0075,tn=[Math.tan(Math.max(e-y,-.12)),Math.tan(Math.max(e+y,-.12))],l=Math.hypot(S[0],S[1])||1,s=[S[0]/l,S[1]/l],X=this.X,ort={H1:X.H1,H2:X.H2,W:this.W,U:this.U,dik:this.dik,tn};g.disable(g.DEPTH_TEST);g.disable(g.BLEND);let ust=null;
  for(let i=1;i>=0;i--){const G=this.G[i],px=2*G.h/G.n;let d=px,a=0;this.dol(this.G0,G.f[0],G.n,G.n,{...ort,d:[s[0]*d,s[1]*d],Hf:G.h});const uz=Math.min(G.h*2.9,this.mxh*this.dik/Math.max(tn[1],.004)*1.2+px*2);while(d<uz){this.dol(this.G1,G.f[1-a],G.n,G.n,{uA:G.a[a],uB:ust?ust.son:G.a[a],d:[s[0]*d,s[1]*d],tn,Hf:G.h,HB:ust?ust.h:0});a=1-a;d*=2}G.son=G.a[a];ust=G}}
 get mxh(){if(this._m)return this._m;let a=-9,b=99;for(const v of this.h2){if(v>a)a=v;if(v<b)b=v}for(let i=0;i<this.h1.length;i+=3){const v=this.h1[i];if(v>a)a=v}return this._m=Math.max(.05,a-b)}
 /* yumuşak eğri boyunca şerit */
 static egri(P,n=56){if(P.length<3)return Array.from({length:n+1},(_,i)=>[P[0][0]+(P[1][0]-P[0][0])*i/n,P[0][1]+(P[1][1]-P[0][1])*i/n]);const Q=[P[0].map((v,i)=>2*v-P[1][i]),...P,P[P.length-1].map((v,i)=>2*v-P[P.length-2][i])],o=[],m=P.length-1;for(let i=0;i<=n;i++){const u=Math.min(m-1e-6,i/n*m),k=u|0,t=u-k,[a,b,c,d]=Q.slice(k,k+4);o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}return o}
 serit(E,yg){const n=E.length,V=new Float32Array(n*8);let s=0;for(let i=0;i<n;i++){const a=E[Math.max(0,i-1)],b=E[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*yg,ny=dx/l*yg;if(i)s+=Math.hypot(E[i][0]-E[i-1][0],E[i][1]-E[i-1][1]);V.set([E[i][0]+nx,E[i][1]+ny,s,yg,E[i][0]-nx,E[i][1]-ny,s,-yg],i*8)}return[V,s]}
 /* L: [{tur:'ok'|'saf'|'cizgi', p:[[x,y]…] km, gen: yarı genişlik km, renk:[0-1], ucu:0-1, al:0-1, dok:0|1|2, uc, kuy}] */
 cizimler(L,b,t){const g=this.g,D=this.PK;g.bindFramebuffer(g.FRAMEBUFFER,this.kf);g.viewport(0,0,this.kn,this.kn);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(this.kv);g.bindBuffer(g.ARRAY_BUFFER,this.kb);
  for(const q of L){if(!(q.al>.003)||!(q.ucu>0))continue;const E=q.e||Arazi.egri(q.p,q.n),[V,s]=this.serit(E,q.gen*1.06);g.bufferData(g.ARRAY_BUFFER,V,g.DYNAMIC_DRAW);this.bag(D,{kp:[b.x,b.y,b.h,1],renk:q.renk,tur:{ok:0,saf:1,cizgi:2,alan:3}[q.tur],ucu:q.ucu*s*(q.tur==='ok'?1:1.001),boy:s,gen:q.gen,al:q.al,t,dok:q.dok??1,uc:q.uc||(q.tur==='ok'?1.7:3.2),kuy:q.kuy??(q.tur==='ok'?.55:0)});g.drawArrays(g.TRIANGLE_STRIP,0,E.length*2)}
  g.disable(g.BLEND);g.bindTexture(g.TEXTURE_2D,this.kt);g.generateMipmap(g.TEXTURE_2D);g.bindVertexArray(this.bos)}
 /* s: {gunes:{e,a}, kam, dik, pus, poz, doy, beyaz, parlak, doygun, cizim:[…], cb:{x,y,h}, t, canli} */
 ciz(s){const g=this.g;if(!g||!this.hazir||!this.w||g.isContextLost())return;this.dik=s.dik||1;const S=Arazi.yonv(s.gunes),X=this.X,A=this.A,F=this.F,pus=s.pus??2.6;
  if(this.pp!==pus){this.pp=pus;g.disable(g.DEPTH_TEST);g.disable(g.BLEND);this.dol(this.PT,F.T,256,64,{pus,uM:A.V});this.dol(this.PM,F.M,32,32,{pus,uT:A.T});this.dol(this.PE,F.E,128,8,{pus,uT:A.T,uM:A.M});this.gv=0}
  this.golge(S);const VP=this.kamera(s.kam),kh=Math.max(.01,this.kam[2]),gk=[S[2].toFixed(4),Math.log(kh+.3).toFixed(2)].join();if(this.gv!==gk){this.gv=gk;g.disable(g.DEPTH_TEST);g.disable(g.BLEND);this.dol(this.PV,F.V,192,96,{pus,uT:A.T,uM:A.M,S,kh})}
  const cz=s.cizim&&s.cizim.length?1:0;if(cz)this.cizimler(s.cizim,s.cb,s.t||0);
  /* pozlama: güneş alçaldıkça göz gibi açılır */
  const am=1/(Math.max(S[2],-.02)+.50572*Math.pow(Math.max(1,96.07995-(90-Math.max(-.5,s.gunes.e*57.3))),-1.6364)),Tg=Math.exp(-Math.min(am,38)*(.108+pus*.0014)),is=Tg*Math.max(S[2],.03)+.055*Math.min(1,Math.max(.02,S[2]*4+.25)),poz=(s.poz||1)*4.1*Math.pow(is,-.82);
  const o={...X,W:this.W,U:this.U,dik:this.dik,VP,TV:null,S,kam:this.kam,G1:this.G[0].son,G2:this.G[1].son,uT:A.T,uM:A.M,uE:A.E,uV:A.V,pus,poz,hvc:s.hv??.6,doy:s.doy||1.18,beyaz:s.beyaz||[1.10,1,.86],ol:this.m.ol,parlak:s.parlak||1.5,doygun:s.doygun||1.2,dal:s.t||0,canli:(s.canli??.10)*1/poz*2.4,uK:this.kt,kp:cz?[s.cb.x,s.cb.y,s.cb.h,1]:[0,0,1,0]};o.TV=Arazi.ters(VP);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.w,this.h);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.disable(g.CULL_FACE);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  for(const a of this.ag){g.bindVertexArray(a.va);this.bag(this.PY,{...o,hf:a.hf,Q:a.n,uzk:a.k});g.drawElements(g.TRIANGLES,a.c,g.UNSIGNED_INT,0)}
  g.bindVertexArray(this.bos);g.depthMask(false);this.bag(this.PS,o);g.drawArrays(g.TRIANGLES,0,3);g.depthMask(true)}
}

/* ---------- sahne: anlar arasında akan kamera, güneş, çizim ve adlar ---------- */
/* v.sahne: {gun, dik, pus, hv, beyaz, parlak, doygun, km:1 (yerler km ise; yoksa enlem boylam), bas:{kam,saat}, taraf:[{ad,renk}], dok, an:[{b,t,n,saat,kam:[yer,yer,uzaklık km,yön,eğim],saf,ok,cizgi,yer}]} */
class AraziSahne{
 constructor(K,v,o){this.K=K;this.v=v;this.q=v.sahne;this.o=o;this.T=0;this.H=0;this.dur=0;this.t=0;this.sal=0;this.yk=1;this.gz=-1;this.olcek=Math.min(devicePixelRatio||1,1.6);this.sy=this.to=0;this.par=new Map;
  const c=this.c=document.createElement('canvas');c.className='arz';c.setAttribute('aria-hidden','true');this.A=new Arazi(c);this.A.m=v.arazi;if(!this.A.g){this.c=document.createElement('canvas');this.c.className='arz'}
  const ren=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);this.R=(this.q.taraf||[]).map(t=>ren(t.renk));this.ren=ren;this.cev();this.ads=new Map}
 P(p){return this.q.km?p.slice(0,2):this.A.xy(p[0],p[1])}
 kam(k){const[x,y]=this.P(k);return{x,y,uz:k[2],yon:k[3],eg:k[4],hz:k[5]}}
 cev(){const q=this.q,yo=p=>p.map(a=>this.P(a));this.N=q.an.length;this.D=[{...q.bas,kam:this.kam(q.bas.kam),saf:[],ok:[],cizgi:[],yer:[]},...q.an.map((a,i)=>({...a,kam:a.kam?this.kam(a.kam):null,saf:(a.saf||[]).map(s=>({...s,p:yo(s.p)})),ok:(a.ok||[]).map(s=>{const p=yo(s.p);return{...s,p,e:Arazi.egri(p)}}),cizgi:(a.cizgi||[]).map(s=>{let p;if(s.r){const[x,y]=this.P(s.m);p=Array.from({length:97},(_,i)=>[x+s.r*Math.sin(i/48*Math.PI),y+s.r*Math.cos(i/48*Math.PI)])}else p=Arazi.egri(yo(s.p),72);return{...s,e:p}}),yer:(a.yer||[]).map(y=>({p:this.P(y),ad:y[2],z:y[3]||0}))}))];
  this.D.forEach((d,i)=>{if(!d.kam)d.kam=this.D[i-1].kam;if(d.saat==null)d.saat=this.D[i-1].saat})}
 async yukle(){if(this.yz)return this.yz;const y=KY+'veri/'+this.K.ad;return this.yz=(async()=>{try{if(this.A.g)await this.A.yukle(this.v.arazi,y+'-y.avif',y+'-r.avif',()=>new Promise(r=>setTimeout(r)));else this.duz=await Arazi.oku(y+'-r.avif')}catch(e){console.warn('arazi',e.message);try{this.duz=await Arazi.oku(y+'-r.avif')}catch(_){}}this.boyut();this.c.classList.add('var')})()}
 yerles(e){if(this.c.parentElement!==e){e.prepend(this.c);this.boyut()}}
 boyut(){const m=this.K.M||window.M;if(!m)return;this.w=m.W;this.h=m.H;const w=Math.round(m.W*this.olcek),h=Math.round(m.H*this.olcek);if(this.A.hazir)this.A.boyut(w,h);else if(this.duz){/* WebGL yok: üretimde çekilen durağan kare, renk görselinin boş köşesinde durur */const n=this.v.arazi.rn,c=this.c;c.width=w;c.height=h;const x=c.getContext('2d');if(!x)return;const s=n/2,o=w/h,sw=s*Math.min(1,o),sh=s*Math.min(1,1/o);x.drawImage(this.duz,n/2+(s-sw)/2,n+(s-sh)/2,sw,sh,0,0,w,h)}}
 /* T: 0 açılış, 1…N anlar. Aradaki her değer tam bir sahnedir, parmak ileri geri sarabilir */
 durum(T){const i=Math.min(this.N,Math.max(1,Math.ceil(T-1e-6))),u=Math.min(1,Math.max(0,T-i+1)),s=u*u*(3-2*u),a=this.D[i-1],b=this.D[i],l=(x,y)=>x+(y-x)*s,ka=a.kam,kb=b.kam,ya=((kb.yon-ka.yon+540)%360)-180;
  /* uzaklık logaritmik değişir: iniş durmadan yaklaşıyormuş gibi görünür */const uz=Math.exp(l(Math.log(ka.uz),Math.log(kb.uz))),w=Math.abs(Math.log(kb.uz/ka.uz))>.05?(uz-ka.uz)/(kb.uz-ka.uz):s;const y2=(p,q)=>p===undefined&&q===undefined?undefined:0;
  const kam={x:ka.x+(kb.x-ka.x)*w,y:ka.y+(kb.y-ka.y)*w,uz,yon:ka.yon+ya*s,eg:l(ka.eg,kb.eg)};{const A=this.A,za=ka.hz??A.yer(ka.x,ka.y),zb=kb.hz??A.yer(kb.x,kb.y);kam.hz=l(za,zb)}
  const L=[],yer=[],q=this.q,dok=q.dok||1;
  const an=(d,al,g)=>{for(const c of d.cizgi)L.push({tur:'cizgi',e:c.e,gen:c.g||kam.uz*.0022,renk:this.ren(c.renk||'#ffffff'),ucu:g(.10,.85),al:al*(c.al||.95),kuy:c.kes||0})};
  if(b.cizgi.length||a.cizgi.length){an(a,1-Math.min(1,u*2.4),()=>1);an(b,1,(x,y)=>Math.min(1,Math.max(0,(u-x)/(y-x))))}
  const S=new Map;for(const x of a.saf)S.set(x.i,[x,null]);for(const x of b.saf){const e=S.get(x.i);e?e[1]=x:S.set(x.i,[null,x])}
  for(const[k,[x,y]]of S){const f=x&&y,p=f?x.p.map((v,j)=>[l(v[0],y.p[j][0]),l(v[1],y.p[j][1])]):(x||y).p,r=y||x,al=f?1:x?1-Math.min(1,u*1.6):Math.min(1,Math.max(0,(u-.25)*2));const gen=f?l(x.g,y.g):r.g;L.push({tur:'saf',p,n:40,gen,renk:this.R[r.k],ucu:1,al:al*(r.al||1),dok});const ad=r.ad===undefined?(x&&x.ad):r.ad;if(ad&&al>.4){const m=p[p.length>>1];yer.push({id:'s'+k,p:p.length%2?m:[(m[0]+p[(p.length>>1)-1][0])/2,(m[1]+p[(p.length>>1)-1][1])/2],ad,k:r.k,g:gen,on:3,P:p})}}
  for(const o of a.ok)L.push({tur:'ok',e:o.e,gen:o.g,renk:this.R[o.k],ucu:1,al:Math.max(0,1-u*2.6)*(o.al||1),dok});
  for(const o of b.ok){const d=o.d||0,z=Math.min(1,Math.max(0,(u-.16-d*.4)/(.80-d*.4)));L.push({tur:'ok',e:o.e,gen:o.g,renk:this.R[o.k],ucu:z*(2-z),al:Math.min(1,z*8)*(o.al||1),dok})}
  for(const y of(u>.5?b:a).yer)yer.push({id:'y'+y.ad,...y});
  return{kam,saat:l(a.saat,b.saat),cizim:L,yer,i,u}}
 her(z,dt){const m=this.K.M;if(!m)return;this.t+=dt;const s=this.durum(this.T);
  if(this.o.adim)this.o.adim(this,s,dt);if(!this.A.hazir){this.adlar([]);return}
  if(dt>0){this.sy++;this.to+=dt;if(this.sy>=30){const r=this.to/this.sy;this.sy=this.to=0;if(r>.030&&this.olcek>.85){this.olcek*=.84;this.boyut()}}}
  this.ciz(s)}
 ciz(s){const q=this.q,A=this.A,k=s.kam,sl=sakin?0:1;k.yon+=this.sal+(this.o.salin??1)*sl*1.4*Math.sin(this.t*.16);k.uz*=this.yk;k.eg=Math.min(86,Math.max(8,k.eg+(this.ey||0)));k.kay=s.kay??q.kay??.13;k.fov=q.fov;this.yn=k.yon*Math.PI/180;
  const r=Math.PI/180,g=k.uz*1.15,f=Math.max(0,1-k.eg/90)*k.uz*.5,c=s.cizim;let cb=null;if(c.length){/* çizim penceresi: bütün çizgileri tam kapsar */let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,e=0;for(const o of c){for(const p of(o.e||o.p)){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}e=Math.max(e,o.gen)}const H=Math.max(x1-x0,y1-y0)/2*1.1+e*2;cb={x:(x0+x1)/2,y:(y0+y1)/2,h:H};if(H>g+f){cb.x=k.x+Math.sin(k.yon*r)*f;cb.y=k.y+Math.cos(k.yon*r)*f;cb.h=Math.min(H,g+f)}}
  A.ciz({gunes:Arazi.gunes(A.m.la,q.gun||172,s.saat),kam:k,dik:q.dik,pus:q.pus,hv:q.hv,poz:q.poz,beyaz:q.beyaz,parlak:q.parlak,doygun:q.doygun,doy:q.doy,canli:q.canli,cizim:c,cb,t:this.t});this.adlar(s.yer)}
 /* yer ve ordu adları: ekranda ait olduğu noktayı izler; üst üste gelen ve dağın arkasında kalan görünmez */
 adlar(L){const kt=this.o.ad?.();if(!kt)return;const W=this.w,H=this.h,ust=this.o.ust?.()||[96,H*.68],D=[];const g=new Set;
  for(const y of L.sort((a,b)=>(b.on||0)-(a.on||0))){let e=this.ads.get(y.id);if(!e){e=document.createElement('span');e.className='yad'+(y.k!=null?' or':'');if(y.k!=null)e.style.setProperty('--r',this.q.taraf[y.k].yazi||this.q.taraf[y.k].renk);e.innerHTML=y.k!=null?`<b>${y.ad}</b>`:`<i></i><b>${y.ad}</b>`;kt.append(e);e._w=e.offsetWidth;e._h=e.offsetHeight;this.ads.set(y.id,e)}
   if(e._ad!==y.ad){e._ad=y.ad;$('b',e).textContent=y.ad;e._w=e.offsetWidth;e._h=e.offsetHeight}
   /* hattın ortası ekrandan taşarsa ad, hattın ekranda kalan ve ortaya en yakın noktasına geçer */if(y.P){const c=q=>Math.abs(this.A.nokta(q[0],q[1])[0]-.5);if(c(y.p)>.34){const m=y.P.reduce((a,b)=>c(b)<c(a)?b:a);if(c(m)<.4)y.p=m;else{e.classList.remove('g');continue}}}const[x0,y0,w,gr]=this.A.nokta(y.p[0],y.p[1],y.z||0,!y.k&&y.k!==0);let X=x0*W,Y=y0*H;const or=y.k!=null,ku=or&&y.g?H*y0-H*this.A.nokta(y.p[0]+Math.sin(this.yn)*y.g*1.2,y.p[1]+Math.cos(this.yn)*y.g*1.2,0,0)[1]:0,sol=!or&&X>W*.62;let l=or?X-e._w/2:sol?X-e._w+4:X-4,t=or?Y-Math.max(6,ku)-e._h:Y-e._h/2;if(or){l=Math.min(W-e._w-10,Math.max(10,l))}
   const r=[l-3,t-1,l+e._w+3,t+e._h+1];const ok=gr&&w>0&&r[0]>4&&r[2]<W-4&&r[1]>ust[0]&&r[3]<ust[1]&&!D.some(d=>d[0]<r[2]&&d[2]>r[0]&&d[1]<r[3]&&d[3]>r[1]);if(ok)D.push(r);e.classList.toggle('sol',sol);e.style.transform=`translate(${l.toFixed(1)}px,${t.toFixed(1)}px)`;e.classList.toggle('g',!!ok);g.add(y.id)}
  for(const[k,e]of this.ads)if(!g.has(k))e.classList.remove('g')}
}
/* bilgi sayfasında arazi zemini: bilgi satırında f yerine kam:[yer,yer,uzaklık,yön,eğim] ve saat varsa fotoğraf yerine aynı arazi görünür */
AraziSahne.bagla=(K,v,al,sn)=>{v.bilgi.forEach((b,i)=>{if(!b.kam)return;const id='b'+i;let s;sn[id]={yukle:()=>al().then(a=>a.yukle()),gir(){const e=$('#'+id);al().then(a=>{s=a;a.yukle();a.yerles(e)})},boyut(){s?.boyut()},her(z,dt){if(!s?.A.hazir||s.c.parentElement?.id!==id)return;s.t+=dt;const k=s.kam(b.kam),h=b.saat??9,g=s.o;s.o={...g,ad:()=>$('#'+id+' .adk'),ust:()=>{const y=K.kutu($('#'+id+' .yz'));return y[1]>s.h*.3?[70,y[1]-6]:[y[1]+y[3]+6,s.h-60]}};const ys=s.ads;s.ads=s['ads'+id]||(s['ads'+id]=new Map);k.hz=k.hz??s.A.yer(k.x,k.y);s.ciz({kam:{...k,yon:k.yon+(sakin?0:z*.9)},saat:h,cizim:[],kay:b.kay??(b.d==='ust'?-.16:.30),yer:(b.yer||[]).map(y=>({id:'y'+y[2],p:s.P(y),ad:y[2]}))});s.ads=ys;s.o=g}}});return sn};
