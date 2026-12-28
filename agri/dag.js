'use strict';
/* Ağrı Dağı: gerçek yükselti (Terrain Tiles) ve gerçek uydu rengi (Sentinel-2, Mayıs 2020) üstünde gerçek güneş.
   Işık havadan geçerken hesaplanan saçılma, dünyanın eğriliği ve dağların birbirine düşen gölgesi canlı hesaplanır. Birim: km, x doğu, y kuzey. */
class Dag{
 constructor(c){this.c=c;const g=this.g=c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return;
  if(!g.getExtension('EXT_color_buffer_float')&&!g.getExtension('EXT_color_buffer_half_float')){this.g=null;return}
  this.lin=!!g.getExtension('OES_texture_float_linear');this.hazir=false;this.n=0;this.S=[0,0,1];
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false;this.kayip=true})}
 /* 21 Mayıs, 39,70 kuzey: saat (öğleden dakika farkı) → güneşin görünen yüksekliği ve yönü */
 static gunes(dk){const r=Math.PI/180,f=39.7019*r,d=20.2*r,h=dk/4*r,e=Math.asin(Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(h)),A=Math.atan2(-Math.cos(d)*Math.sin(h),Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.sin(f)*Math.cos(h));let D=e/r;D+=D>-1.5?1.02/Math.tan((D+10.3/(D+5.11))*r)/60:.6*Math.max(0,1-(-1.5-D)/6);return{e:D*r,a:A}}
 static T0=`#version 300 es
precision highp float;precision highp sampler2D;
const float RE=7390.,PI=3.14159265;`;
 static ATM=`
uniform sampler2D uT;
const vec3 RAY=vec3(5.802,13.558,33.1)*1e-3;const float MIE=PUS*1e-3;const vec3 OZ=vec3(.650,1.881,.085)*1e-3;
void hava(float h,out vec3 sr,out float sm,out vec3 ex){float r=exp(-h/8.),m=exp(-h/1.35)+.10*exp(-h/7.),o=max(0.,1.-abs(h-25.)/15.);sr=RAY*r;sm=MIE*m;ex=sr+sm*1.1+OZ*o;}
vec3 gec(float h,float mu){float r=RE+max(h,0.),H=sqrt(200.*RE+1e4),q=sqrt(max(0.,r*r-RE*RE)),d=max(0.,-r*mu+sqrt(max(0.,r*r*(mu*mu-1.)+(RE+100.)*(RE+100.))));float a=RE+100.-r,b=q+H;return texture(uT,vec2((d-a)/(b-a),q/H)).rgb;}
/* güneş yuvarlağının ufkun üstünde kalan payı */
float ufukta(float h,float mu){float r=RE+max(h,0.),s=RE/r;return smoothstep(-.0047,.0047,mu+sqrt(max(0.,1.-s*s)));}
vec3 gunesT(float h,float mu){return gec(h,max(mu,-sqrt(max(0.,1.-pow(RE/(RE+max(h,0.)),2.)))+.0008))*ufukta(h,mu);}
float fR(float c){return .0596831*(1.+c*c);}
float fM(float c){const float g=.78;return .1193662*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));}`;
 static TAM=`out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}`;
 prog(v,f,ad){const g=this.g,p=g.createProgram(),d=Dag.T0+(this.lin?'\n#define LIN\n':'\n');for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const q=g.createShader(t);g.shaderSource(q,d+s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(ad+' '+g.getShaderInfoLog(q));g.attachShader(p,q)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())throw Error(ad+' '+g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a.replace('[0]','')]=g.getUniformLocation(p,a)}return{p,u}}
 tex(w,h,ic,f,t,data,min,mag,mip){const g=this.g,x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,ic,w,h,0,f,t,data||null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,min||g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,mag||g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(mip)g.generateMipmap(g.TEXTURE_2D);return x}
 fb(...t){const g=this.g,f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);t.forEach((x,i)=>g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+i,g.TEXTURE_2D,x,0));return f}
 bag(P,o){const g=this.g;g.useProgram(P.p);let i=0;for(const k in o){const u=P.u[k],v=o[k];if(!u)continue;if(v instanceof WebGLTexture){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,v);g.uniform1i(u,i++)}else if(typeof v==='number')g.uniform1f(u,v);else if(v.length===2)g.uniform2fv(u,v);else if(v.length===3)g.uniform3fv(u,v);else if(v.length===16)g.uniformMatrix4fv(u,false,v)}}
 dol(P,f,w,h,o){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,w,h);this.bag(P,o);g.drawArrays(g.TRIANGLES,0,3)}
 static async oku(u,piksel){const m=new Image();m.src=u;await new Promise((k,h)=>{m.onload=k;m.onerror=()=>h(Error(u))});const b=await createImageBitmap(m,{colorSpaceConversion:'none',premultiplyAlpha:'none'});if(!piksel)return b;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);const d=x.getImageData(0,0,b.width,b.height).data;d.w=b.width;d.h=b.height;b.close();return d}
 async yukle(A='agri/',bek){const g=this.g;if(!g||this.hazir)return;
  const[h1,h2,h3,r1,r2,r3,is]=await Promise.all([Dag.oku(A+'h1.webp',1),Dag.oku(A+'h2.webp',1),Dag.oku(A+'h3.webp',1),Dag.oku(A+'r1.avif'),Dag.oku(A+'r2.avif'),Dag.oku(A+'r3.avif'),Dag.oku(A+'isik.webp',1)]);if(bek)await bek();
  const V=g.createVertexArray();g.bindVertexArray(V);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
  const N=this.lin?g.LINEAR:g.NEAREST,yk=(d,a)=>{const n=d.w*d.h,f=new Float32Array(n),b=new Uint8Array(n);for(let i=0;i<n;i++){f[i]=(d[i*4]*256+d[i*4+1])*a-.4;b[i]=d[i*4+2]}g.pixelStorei(g.UNPACK_ALIGNMENT,1);return[this.tex(d.w,d.h,g.R32F,g.RED,g.FLOAT,f,N,N),this.tex(d.w,d.h,g.R8,g.RED,g.UNSIGNED_BYTE,b)]};
  const[H1]=yk(h1,.00025);await 0;const[H2,SU]=yk(h2,.001),[H3,GE]=yk(h3,.002);
  const an=g.getExtension('EXT_texture_filter_anisotropic'),rk=b=>{const t=this.tex(b.width,b.height,g.SRGB8_ALPHA8,g.RGBA,g.UNSIGNED_BYTE,b,g.LINEAR_MIPMAP_LINEAR,0,1);return t};
  const rkk=b=>{const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.SRGB8_ALPHA8,g.RGBA,g.UNSIGNED_BYTE,b);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,6);b.close&&b.close();return x};
  this.X={H1,H2,H3,SU,GE,C1:rkk(r1),C2:rkk(r2),C3:rkk(r3)};this.K=[[27,h1.w],[96,h2.w],[384,h3.w]];
  /* ışık noktaları */{const n=is.length/8,f=new Float32Array(n*4);for(let i=0;i<n;i++){const a=i*8;f[i*4]=(is[a]*256+is[a+1])/200-160;f[i*4+1]=(is[a+4]*256+is[a+5])/200-160;f[i*4+2]=is[a+2]/110;f[i*4+3]=is[a+6]/255}this.isN=n;this.isV=g.createVertexArray();g.bindVertexArray(this.isV);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,f,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0)}
  this.bos=V;g.bindVertexArray(V);
  const YUK=`
uniform sampler2D H1,H2,H3;
float bl(sampler2D t,vec2 q){
#ifdef LIN
return textureLod(t,q,0.).r;
#else
vec2 s=vec2(textureSize(t,0)),p=q*s-.5,f=fract(p);ivec2 i=ivec2(floor(p)),m=ivec2(s)-1,z=ivec2(0);return mix(mix(texelFetch(t,clamp(i,z,m),0).r,texelFetch(t,clamp(i+ivec2(1,0),z,m),0).r,f.x),mix(texelFetch(t,clamp(i+ivec2(0,1),z,m),0).r,texelFetch(t,clamp(i+1,z,m),0).r,f.x),f.y);
#endif
}
vec2 kt(vec2 p,float h){return vec2(.5+p.x/(2.*h),.5-p.y/(2.*h));}
float ic(vec2 p,float h,float k){vec2 a=abs(p);return smoothstep(h-.02*h,h-k,max(a.x,a.y));}
/* düzlem çerçevesinde yükseklik: yer eğriliği düşülmüş */
float yuk(vec2 p){float w1=ic(p,27.,3.),w2=ic(p,96.,10.),h;if(w1>=1.)h=bl(H1,kt(p,27.));else{h=w2>0.?bl(H2,kt(p,96.)):0.;if(w2<1.)h=mix(bl(H3,kt(p,384.)),h,w2);if(w1>0.)h=mix(h,bl(H1,kt(p,27.)),w1);}return h;}
float egr(vec2 p){return dot(p,p)/(2.*RE);}
`;
  const f16=(w,h)=>this.tex(w,h,g.RGBA16F,g.RGBA,g.HALF_FLOAT),ATM=Dag.ATM.replace('PUS','(2.9)');
  /* hava tabloları */
  const PT=this.prog(Dag.TAM,ATM.replace('uniform sampler2D uT;','').replace(/vec3 gec\([\s\S]*?\n/,'').replace(/vec3 gunesT[^\n]*\n/,'')+`in vec2 v;out vec4 o;void main(){vec2 q=(v*vec2(256.,64.)-.5)/vec2(255.,63.);float H=sqrt(200.*RE+1e4),z=H*q.y,r=sqrt(z*z+RE*RE),a=RE+100.-r,b=z+H,d=a+q.x*(b-a),mu=d<=0.?1.:(H*H-z*z-d*d)/(2.*r*d);mu=clamp(mu,-1.,1.);float L=max(0.,-r*mu+sqrt(max(0.,r*r*(mu*mu-1.)+(RE+100.)*(RE+100.))));vec3 t=vec3(0.);for(int i=0;i<60;i++){float s=L*(float(i)+.5)/60.,h=sqrt(r*r+s*s+2.*r*mu*s)-RE;vec3 sr,ex;float sm;hava(h,sr,sm,ex);t+=ex;}o=vec4(exp(-t*L/60.),1.);}`,'gecirgenlik');
  const xT=this.T=f16(256,64);this.dol(PT,this.fb(xT),256,64,{});
  const PM=this.prog(Dag.TAM,ATM+`in vec2 v;out vec4 o;void main(){vec2 q=(v*32.-.5)/31.;float mu=(q.x*2.-1.)*abs(q.x*2.-1.),h=max(.01,q.y*q.y*60.);vec3 S=vec3(sqrt(max(0.,1.-mu*mu)),0.,mu),L=vec3(0.),F=vec3(0.);float r=RE+h;
 for(int i=0;i<64;i++){float a=float(i)*2.399963,z=1.-(float(i)+.5)/32.,s=sqrt(1.-z*z);vec3 d=vec3(cos(a)*s,sin(a)*s,z);float b=r*z,D=b*b-r*r+RE*RE,t=(D>0.&&z<0.)?-b-sqrt(D):-1.;bool yer=t>0.;if(!yer)t=-b+sqrt(b*b-r*r+(RE+100.)*(RE+100.));t=min(t,600.);vec3 T=vec3(1.);float dt=t/20.;
  for(int k=0;k<20;k++){vec3 p=vec3(0.,0.,r)+d*dt*(float(k)+.5);float R=length(p),y=R-RE;vec3 sr,ex;float sm;hava(y,sr,sm,ex);vec3 sc=sr+sm,e=exp(-ex*dt),I=gunesT(y,dot(p,S)/R);L+=T*sc*I*.0795775*(1.-e)/max(ex,1e-6);F+=T*sc*(1.-e)/max(ex,1e-6);T*=e;}
  if(yer){vec3 p=vec3(0.,0.,r)+d*t;p/=length(p);L+=T*gunesT(0.,dot(p,S))*max(0.,dot(p,S))*.2/PI;}}
 L/=64.;F/=64.;o=vec4(L/(1.-min(F,.95)),1.);}`,'coklu');
  this.M=f16(32,32);this.dol(PM,this.fb(this.M),32,32,{uT:xT});
  this.COK=`uniform sampler2D uM;vec3 cok(float h,float mu){return texture(uM,vec2(sign(mu)*sqrt(abs(mu))*.5+.5,sqrt(clamp(h/60.,0.,1.)))*(31./32.)+.5/32.).rgb;}`;
  /* göğün yere verdiği ışık: x güneş yüksekliği, y yer yüksekliği */
  const PE=this.prog(Dag.TAM,ATM+this.COK+`in vec2 v;out vec4 o;void main(){float mu=(v.x*2.-1.)*abs(v.x*2.-1.),h=v.y*6.;vec3 S=vec3(sqrt(1.-mu*mu),0.,mu),E=vec3(0.);float r=RE+h;for(int i=0;i<64;i++){float a=float(i)*2.399963,z=sqrt((float(i)+.5)/64.),s=sqrt(1.-z*z);vec3 d=vec3(cos(a)*s,sin(a)*s,z);float b=r*z,t=min(500.,-b+sqrt(b*b-r*r+(RE+100.)*(RE+100.))),c=dot(d,S);vec3 T=vec3(1.);float dt=t/24.;for(int k=0;k<24;k++){vec3 p=vec3(0.,0.,r)+d*dt*(float(k)+.5);float R=length(p),y=R-RE,m=dot(p,S)/R;vec3 sr,ex;float sm;hava(y,sr,sm,ex);vec3 e=exp(-ex*dt);E+=T*((sr*fR(c)+sm*fM(c))*gunesT(y,m)+(sr+sm)*cok(y,m))*(1.-e)/max(ex,1e-6);T*=e;}}o=vec4(E*PI/64.,1.);}`,'gokisik');
  this.E=f16(128,8);this.dol(PE,this.fb(this.E),128,8,{uT:xT,uM:this.M});
  /* yüzey eğimi */
  const PN=this.prog(Dag.TAM,YUK+`uniform float U,Q;in vec2 v;out vec4 o;float h(vec2 p){return U<1.5?bl(H1,p):U<2.5?bl(H2,p):bl(H3,p);}void main(){vec2 d=vec2(0.);float a=1./Q,s=(U<1.5?54.:U<2.5?192.:768.)/Q;vec2 g=vec2(h(v+vec2(a,0.))-h(v-vec2(a,0.)),h(v-vec2(0.,a))-h(v+vec2(0.,a)))/(2.*s);vec2 G=vec2(0.);float W=0.;for(int i=1;i<=5;i++){float k=float(i)*2.+1.;G+=vec2(h(v+vec2(a*k,0.))-h(v-vec2(a*k,0.)),h(v-vec2(0.,a*k))-h(v+vec2(0.,a*k)))/(2.*s*k);W+=1.;}G/=W;float m=smoothstep(.05,.17,length(G));o=vec4(mix(G,g,m),0.,1.);}`,'egim');
  this.N=this.K.map(([,n],i)=>{const m=Math.min(n,1700),t=this.tex(m,m,g.RG16F,g.RG,g.HALF_FLOAT,null,g.LINEAR_MIPMAP_LINEAR),f=this.fb(t);this.dol(PN,f,m,m,{H1,H2,H3,U:i+1,Q:n});g.bindTexture(g.TEXTURE_2D,t);g.generateMipmap(g.TEXTURE_2D);return t});
  /* gölge yüksekliği: her noktada güneş ışığının alt sınırı (güneşin alt ve üst kenarı için ayrı ayrı → yumuşak kenar) */
  this.PG0=this.prog(Dag.TAM,YUK+`uniform vec2 d;uniform vec2 tn;uniform float Hf;uniform sampler2D uB;uniform float U;in vec2 v;out vec4 o;void main(){vec2 p=(v-.5)*vec2(2.,-2.)*Hf,q=p+d;float h=yuk(q)-egr(q);vec2 s=vec2(h)-length(d)*tn;o=vec4(s,0.,1.);}`,'golge0');
  this.PG=this.prog(Dag.TAM,`uniform sampler2D uA,uB;uniform vec2 d,tn;uniform float Hf,HB;in vec2 v;out vec4 o;void main(){vec2 a=texture(uA,v).rg,q=v+vec2(d.x,-d.y)/(2.*Hf),b=vec2(-9.);if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.))))b=texture(uA,q).rg;else if(HB>0.){vec2 p=(q-.5)*2.*Hf;b=texture(uB,.5+p/(2.*HB)).rg;}o=vec4(max(a,b-length(d)*tn),0.,1.);}`,'golge');
  this.G=[[27,1024],[96,1024],[384,1024]].map(([h,n])=>{const a=[0,1].map(()=>this.tex(n,n,g.RG16F,g.RG,g.HALF_FLOAT));return{h,n,a,f:a.map(x=>this.fb(x))}});
  /* yer ağı */
  this.ag=[640,400,300].map((n,k)=>{const I=new Uint32Array((n-1)*(n-1)*6);let i=0;const hf=[27,96,384][k],ig=[0,26,92][k];for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){if(k){const X=((x+.5)/(n-1)*2-1)*hf,Y=((y+.5)/(n-1)*2-1)*hf,s=hf/(n-1);if(Math.max(Math.abs(X),Math.abs(Y))+s<ig)continue}const a=y*n+x;I[i++]=a;I[i++]=a+1;I[i++]=a+n;I[i++]=a+1;I[i++]=a+n+1;I[i++]=a+n}const b=g.createBuffer(),va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b);g.bufferData(g.ELEMENT_ARRAY_BUFFER,I.subarray(0,i),g.STATIC_DRAW);return{n,hf,va,c:i,al:[0,.02,.12][k]}});g.bindVertexArray(V);
  const YOL=ATM+this.COK+`
uniform sampler2D G1,G2,G3;uniform vec3 S,kam;uniform float faz,gece;
float gy(sampler2D t,vec2 p,float h,float z,float e){vec2 s=texture(t,kt(p,h)).rg;return smoothstep(0.,1.,(z+e-s.g)/(max(s.r-s.g,0.)+2.*e));}
float isikli(vec3 p,float e){vec2 a=abs(p.xy);float m=max(a.x,a.y);if(m<26.)return gy(G1,p.xy,27.,p.z,e);if(m<94.)return gy(G2,p.xy,96.,p.z,e*2.);return m<383.?gy(G3,p.xy,384.,p.z,e*4.):1.;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
/* bakış yolu boyunca havanın ışığı; dağın gölgesi havada da görünür */
vec3 yol(vec3 o,vec3 d,float t,out vec3 T,vec2 px){T=vec3(1.);vec3 L=vec3(0.);float c=dot(d,S),pr=fR(c),pm=fM(c),j=fract(ign(px)+faz);const int N=26;float s0=0.;for(int i=0;i<N;i++){float s1=t*pow((float(i)+1.)/float(N),1.25),ds=s1-s0,s=s0+ds*j;vec3 p=o+d*s;float h=p.z+egr(p.xy),m=dot(normalize(vec3(p.xy/RE,1.)),S);vec3 sr,ex;float sm;hava(h,sr,sm,ex);float g=h<7.5?isikli(p,.03):1.;vec3 e=exp(-ex*ds),J=(sr*pr+sm*pm)*gunesT(h,m)*g+(sr+sm)*(cok(h,m)*(.55+.45*g)+gece*vec3(.30,.50,1.)*.0011);L+=T*J*(1.-e)/max(ex,1e-6);T*=e;s0=s1;}return L;}
`;
  this.PY=this.prog(YUK+`uniform mat4 VP;uniform float U,Q,al;out vec3 w;void main(){int n=int(Q);vec2 q=vec2(float(gl_VertexID%n),float(gl_VertexID/n))/(Q-1.)*2.-1.;q.y=-q.y;vec2 p=q*U;w=vec3(p,yuk(p)-egr(p));if(al>0.)w.z-=al*(1.-smoothstep(0.,U*.03,max(abs(p.x),abs(p.y))-(U<100.?25.:88.)));gl_Position=VP*vec4(w,1.);}`,
   YUK+YOL+`uniform sampler2D C1,C2,C3,N1,N2,N3,SU,GE,uE;in vec3 w;out vec4 o;
vec3 gokE(float mu,float h){return texture(uE,vec2(.5+.5*sign(mu)*sqrt(abs(mu)),clamp(h/6.,.06,.94))).rgb;}
void main(){vec2 p=w.xy;float w1=ic(p,27.,4.),w2=ic(p,96.,12.);vec2 k1=kt(p,27.),k2=kt(p,96.),k3=kt(p,384.);
 /* uydu renginin ince ayrıntısı biraz keskinleştirilir */vec3 c1=texture(C1,k1).rgb;c1=max(c1+(c1-texture(C1,k1,2.6).rgb)*.95,c1*.35);vec3 c2=texture(C2,k2).rgb;c2=max(c2+(c2-texture(C2,k2,2.).rgb)*.5,c2*.4);vec3 a=mix(mix(texture(C3,k3).rgb,c2,w2),c1,w1);vec2 e=mix(mix(texture(N3,k3).rg,texture(N2,k2).rg,w2),texture(N1,k1).rg,w1);
 float h=w.z+egr(p),D=length(w-kam),kar=smoothstep(.22,.55,a.b),su=texture(SU,k2).r*w2;
 vec3 n=normalize(vec3(-e*(1.+.15*kar)-p/RE,1.)),d=(w-kam)/D;float m=dot(normalize(vec3(p/RE,1.)),S);
 float gl=dot(a,vec3(.3,.6,.1));a=mix(max(gl+(a-gl)*1.42*vec3(.96,1.,.98),0.)*1.22,min(a*1.05,vec3(.93,.94,.95)),kar);
 float g=isikli(w+vec3(0.,0.,.004),.004),nl=dot(n,S);
 /* güneş yuvarlağı eğimli yüzeyde yavaş kaybolur */
 float dl=max(0.,nl)*smoothstep(-.004,.012,nl);
 vec3 I=gunesT(h,m)*g,E=gokE(m,h);vec2 sh=normalize(S.xy+1e-5);float al=1.-smoothstep(0.,.5,S.z),yo=dot(n.xy,sh);
 vec3 amb=E*(.62+.38*n.z)*(1.+.75*al*yo)+I*a*.0;
 /* çevre yamaçlardan yansıyan ışık */amb+=gunesT(h,m)*max(S.z,.02)*.10*(1.-n.z)*vec3(.8,.72,.6);
 vec3 L=a/PI*(I*dl+amb);
 /* kar: güneşe doğru hafif parlama */vec3 hv=normalize(S-d);L+=kar*I*.05*pow(max(0.,dot(n,hv)),24.)*step(0.,nl);
 /* su */if(su>.02||(a.b>a.r*1.05&&w2<.5)){float f=.02+.98*pow(1.-max(0.,dot(-d,n)),5.);vec3 rf=E/PI*(.9+.6*al)*f+I*f*18.*pow(max(0.,dot(reflect(d,vec3(0.,0.,1.)),S)),380.);L=mix(L,L*.55+rf,max(su,.0));}
 /* gece: ay ışığı ve yerleşimlerin yere vuran ışığı */
 vec3 ay=normalize(vec3(.35,-.55,.62));L+=gece*a/PI*vec3(.40,.60,1.)*.0016*(.35+1.1*max(0.,dot(n,ay)));
 float gi=texture(GE,k3).r;gi=exp(gi*5.298)-1.;L+=gece*gi*.00012*vec3(1.,.66,.34)*(.3+a);
 vec3 T,s=yol(kam,d,D,T,gl_FragCoord.xy);o=vec4(L*T+s,1.);}`,'yer');
  this.PS=this.prog(`uniform mat4 TV;out vec3 d;void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(v,1.,1.);vec4 a=TV*vec4(v,1.,1.),b=TV*vec4(v,-1.,1.);d=a.xyz/a.w-b.xyz/b.w;}`,
   YUK+YOL+`in vec3 d;out vec4 o;float hs(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}void main(){vec3 q=normalize(d);float r=RE+kam.z+egr(kam.xy);vec3 c=vec3(kam.xy,kam.z+RE);float b=dot(c,q),D=b*b-dot(c,c)+(RE+90.)*(RE+90.),t=min(-b+sqrt(max(D,0.)),900.);vec3 T,L=yol(kam,q,t,T,gl_FragCoord.xy);float m=dot(q,S);L+=T*smoothstep(cos(.0053),cos(.0044),m)*900.;
 vec3 z=q*260.,i=floor(z),f=fract(z)-.5;float s=hs(i);if(s>.985){vec3 o2=vec3(hs(i+1.),hs(i+2.),hs(i+3.))-.5;float dd=length(f-o2*.6);L+=gece*T*exp(-dd*dd*90.)*pow(fract(s*571.),5.)*.02*mix(vec3(1.,.8,.62),vec3(.7,.82,1.),fract(s*91.));}o=vec4(L,1.);}`,'gok');
  this.PI=this.prog(YUK+ATM+`layout(location=0) in vec4 a;uniform mat4 VP;uniform vec3 kam;uniform float olc,yan;out vec3 r;void main(){vec3 p=vec3(a.xy,yuk(a.xy)-egr(a.xy)+.02);gl_Position=VP*vec4(p,1.);gl_Position.z-=.0004*gl_Position.w;vec3 d=p-kam;float D=length(d),h=kam.z;/* havanın yuttuğu ışık */vec3 t=vec3(0.);for(int i=0;i<6;i++){vec3 q=kam+d*(float(i)+.5)/6.,sr,ex;float sm;hava(q.z+egr(q.xy),sr,sm,ex);t+=ex*D/6.;}float ac=smoothstep(0.,1.,yan*1.7-.7*fract(a.w*7.31+a.x*.013));vec3 c=a.w<.62?vec3(1.,.55,.20):a.w<.9?vec3(1.,.80,.52):vec3(.80,.90,1.);float bo=clamp(olc*46./D,.8,2.3);gl_PointSize=bo+1.;r=c*a.z*ac*exp(-t)*(900./(D*D+1500.))*smoothstep(24.,52.,D)*1.0/(bo*bo);}`,`in vec3 r;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;o=vec4(r*exp(-dot(q,q)*2.6),1.);}`,'isik');
  this.PA=this.prog(Dag.TAM,`uniform sampler2D uA;uniform float k;in vec2 v;out vec4 o;void main(){vec4 c=texture(uA,v);o=vec4(min(max(c.rgb,0.),vec3(400.)),k);}`,'biriktir');
  this.PB=this.prog(Dag.TAM,`uniform sampler2D uA;uniform vec2 d;uniform float ilk;in vec2 v;out vec4 o;void main(){vec3 s=vec3(0.);float W=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/14.);vec3 c=texture(uA,v+d*float(i)).rgb;s+=min(c,vec3(60.))*w;W+=w;}o=vec4(s/W,1.);}`,'hale');
  this.PC=this.prog(Dag.TAM,`uniform sampler2D uA,uB,uB2;uniform float poz,hale,doy,tohum,net;uniform vec3 beyaz;in vec2 v;out vec4 o;
vec3 agx(vec3 c){c=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*c;c=clamp(log2(max(c,1e-10)),-12.47393,4.026069);c=(c+12.47393)/16.5;vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.22));c=l+(c-l)*doy;c=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*c;return clamp(c,0.,1.);}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tohum)*43758.5453);}
void main(){vec3 c=texture(uA,v).rgb;/* uzak görüntüde yerel karşıtlık */const vec3 Y=vec3(.3,.6,.1);c*=pow(clamp(dot(c,Y)/max(dot(texture(uB2,v).rgb,Y),1e-7),.35,2.6),net);c+=(texture(uB,v).rgb*.6+texture(uB2,v).rgb*.4)*hale;vec2 q=v-.5;c*=1.-.30*dot(q,q);c=agx(c*beyaz*poz);float l=dot(c,vec3(.3,.6,.1));c+=(hs(gl_FragCoord.xy)-.5)*.020*(1.-.6*l);o=vec4(c,1.);}`,'baski');
  this.hazir=true;this.gd=null;if(this.w)this.boyut(this.w,this.h)}
 boyut(w,h){this.w=w;this.h=h;const c=this.c,g=this.g;if(!g||!this.hazir)return;if(this.bw===w&&this.bh===h&&this.A)return;c.width=w;c.height=h;this.bw=w;this.bh=h;for(const t of this.sil||[])t();const S=this.sil=[],T=(W,H)=>{const x=this.tex(W,H,g.RGBA16F,g.RGBA,g.HALF_FLOAT);S.push(()=>g.deleteTexture(x));return x},F=x=>{const f=this.fb(x);S.push(()=>g.deleteFramebuffer(f));return f};
  this.A=T(w,h);this.fA=F(this.A);const db=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,db);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,w,h);S.push(()=>g.deleteRenderbuffer(db));g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,db);
  this.B=T(w,h);this.fB=F(this.B);const a=this.kw=Math.ceil(w/4),b=this.kh=Math.ceil(h/4);this.b=[0,1,2,3].map(()=>{const x=T(a,b);return[x,F(x)]});this.n=0}
 static carp(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
 static ters(m){const r=new Float32Array(16),a=new Float64Array(m),I=new Float64Array(16);for(let i=0;i<4;i++)I[i*5]=1;for(let i=0;i<4;i++){let p=i;for(let j=i;j<4;j++)if(Math.abs(a[i*4+j])>Math.abs(a[i*4+p]))p=j;for(const M of[a,I])if(p!==i)for(let k=0;k<4;k++){const t=M[k*4+i];M[k*4+i]=M[k*4+p];M[k*4+p]=t}const d=a[i*4+i];for(let k=0;k<4;k++){a[k*4+i]/=d;I[k*4+i]/=d}for(let j=0;j<4;j++)if(j!==i){const f=a[i*4+j];for(let k=0;k<4;k++){a[k*4+j]-=f*a[k*4+i];I[k*4+j]-=f*I[k*4+i]}}}r.set(I);return r}
 /* kamera: a yön (zirveden kameraya), D uzaklık, z yükseklik, hz bakılan yükseklik, ha hedefin yana kayması, fov dikey, kay düşey kayma */
 matris(q,jx,jy){const s=Math.sin,c=Math.cos,k=[s(q.a)*q.D,c(q.a)*q.D,q.z],h=[q.hx||0,q.hy||0,q.hz||3],f=[h[0]-k[0],h[1]-k[1],h[2]-k[2]],L=Math.hypot(...f);f.forEach((v,i)=>f[i]=v/L);let r=[f[1],-f[0],0];const R=Math.hypot(...r);r=r.map(v=>v/R);const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];const V=new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-(r[0]*k[0]+r[1]*k[1]+r[2]*k[2]),-(u[0]*k[0]+u[1]*k[1]+u[2]*k[2]),f[0]*k[0]+f[1]*k[1]+f[2]*k[2],1]);
  const t=1/Math.tan(q.fov/2),n=1,F=1200,P=new Float32Array([t*this.h/this.w,0,0,0,0,t,0,0,(jx||0)*2/this.w,(q.kay||0)+(jy||0)*2/this.h,-(F+n)/(F-n),-1,0,0,-2*F*n/(F-n),0]);this.kam=k;return Dag.carp(P,V)}
 golge(S){const g=this.g,k=S.join();if(this.gd===k)return;this.gd=k;const e=Math.asin(S[2]),y=.0052,tn=[Math.tan(Math.max(e-y,-.12)),Math.tan(Math.max(e+y,-.12))],l=Math.hypot(S[0],S[1])||1,s=[S[0]/l,S[1]/l],X=this.X;g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.bindVertexArray(this.bos);let ust=null;
  for(let i=2;i>=0;i--){const G=this.G[i],px=2*G.h/G.n*1.0;let d=px,a=0;this.dol(this.PG0,G.f[0],G.n,G.n,{H1:X.H1,H2:X.H2,H3:X.H3,d:[s[0]*d,s[1]*d],tn,Hf:G.h});const uz=Math.min(G.h*2.9,6/Math.max(tn[1],.004)*1.2+px*2);
   while(d<uz){this.dol(this.PG,G.f[1-a],G.n,G.n,{uA:G.a[a],uB:ust?ust.son:G.a[a],d:[s[0]*d,s[1]*d],tn,Hf:G.h,HB:ust?ust.h:0});a=1-a;d*=2}G.son=G.a[a];ust=G}}
 /* durum: S güneş yönü, gece 0-1, isik 0-1, kam {…}, poz pozlama, dur: durağansa kareler birikir */
 ciz(s,birik){const g=this.g;if(!g||!this.hazir||!this.A||g.isContextLost())return;this.golge(s.S);if(!birik)this.n=0;const i=this.n,hal=(b)=>{let f=1,r=0,k=i+1;while(k){f/=b;r+=f*(k%b);k=Math.floor(k/b)}return r-.5},VP=this.matris(s.kam,i?hal(2):0,i?hal(3):0),X=this.X,o={...X,G1:this.G[0].son,G2:this.G[1].son,G3:this.G[2].son,N1:this.N[0],N2:this.N[1],N3:this.N[2],uT:this.T,uM:this.M,uE:this.E,VP,TV:Dag.ters(VP),S:s.S,kam:this.kam,faz:birik?(i*.61803)%1:.5,gece:s.gece||0};
  g.bindFramebuffer(g.FRAMEBUFFER,this.fA);g.viewport(0,0,this.w,this.h);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.disable(g.BLEND);g.clear(g.DEPTH_BUFFER_BIT);
  for(const a of this.ag){g.bindVertexArray(a.va);this.bag(this.PY,{...o,U:a.hf,Q:a.n,al:a.al});g.drawElements(g.TRIANGLES,a.c,g.UNSIGNED_INT,0)}
  g.bindVertexArray(this.bos);g.depthMask(false);this.bag(this.PS,o);g.drawArrays(g.TRIANGLES,0,3);
  if(s.isik>0){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(this.isV);this.bag(this.PI,{...o,yan:s.isik,olc:this.h/1400});g.drawArrays(g.POINTS,0,this.isN);g.bindVertexArray(this.bos)}
  g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);this.dol(this.PA,this.fB,this.w,this.h,{uA:this.A,k:1/(this.n+1)});g.disable(g.BLEND);this.n++;
  const b=this.b,a=1/this.kw,c=1/this.kh;this.dol(this.PB,b[0][1],this.kw,this.kh,{uA:this.B,d:[a*.7,0]});this.dol(this.PB,b[1][1],this.kw,this.kh,{uA:b[0][0],d:[0,c*.7]});this.dol(this.PB,b[2][1],this.kw,this.kh,{uA:b[1][0],d:[a*3.2,0]});this.dol(this.PB,b[3][1],this.kw,this.kh,{uA:b[2][0],d:[0,c*3.2]});
  this.dol(this.PC,null,this.w,this.h,{uA:this.B,uB:b[1][0],uB2:b[3][0],poz:s.poz,hale:s.hale||.05,net:s.net||0,doy:s.doy||1.25,beyaz:s.beyaz||[1,1,1],tohum:birik?0:(this.n*7.1)%10})}
 nokta(x,y,z){const VP=this.matris(this.sonK),X=[x,y,z-(x*x+y*y)/14780,1],o=[0,1,3].map(j=>X.reduce((t,v,i)=>t+VP[i*4+j]*v,0));return[o[0]/o[2]*.5+.5,.5-o[1]/o[2]*.5,o[2]]}
}
