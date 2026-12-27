/* Yaprak dökümü: gerçek ağaç fotoğrafı, ondan çıkarılmış çıplak dallar, gerçek yaprak fotoğrafları ve ıslak taş yer.
   1) ağaç: her yaprak öbeği kendi anında kopar, aynı yerden bir yaprak düşer. 2) yer: 2.400 yaprak tek tek iner, parmakla savrulur. Uzunluklar metredir. */
'use strict';
class Agac{
 constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,antialias:false});this.t=0;this.N=2400;if(this.g)this.kur()}
 kur(){const n=this.N;this.X=new Float32Array(n);this.Y=new Float32Array(n);this.Z=new Float32Array(n);this.vx=new Float32Array(n);this.vy=new Float32Array(n);this.vz=new Float32Array(n);
  this.yo=new Float32Array(n);this.ex=new Float32Array(n);this.ez=new Float32Array(n);this.w=new Float32Array(n);this.wx=new Float32Array(n);this.wz=new Float32Array(n);this.hx=new Float32Array(n);this.hz=new Float32Array(n);this.by=new Float32Array(n);this.rs=new Float32Array(n);this.kt=new Float32Array(n);this.bas=new Float32Array(n);this.dr=new Uint8Array(n);this.sira=Array.from({length:n},(_,i)=>i);this.v=new Float32Array(n*10);
  /* kamera: 1,05 m yüksekte, 62 derece aşağı bakar */
  this.h=1.05;this.a=62*Math.PI/180;this.F=1/Math.tan(23*Math.PI/180);this.bastan()}
 bastan(){let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;this.kl=-1;this.pan=0;this.top=0;this.surme=0;this.kirli=1;
  for(let i=0;i<this.N;i++){const z=-.02+1.62*r(),x=(r()-.5)*(.66+z*.5)*1.1;Object.assign(this,{});this.hx[i]=x;this.hz[i]=z;this.by[i]=.066+.03*r();this.rs[i]=i%8;this.kt[i]=i;this.dr[i]=0;this.bas[i]=5.5+4.3*Math.pow(i/this.N,.85)+.3*r();this.yo[i]=r()*6.283;this.wx[i]=(r()-.5)*.5;this.wz[i]=(r()-.5)*.5;this.w[i]=(r()-.5)*5}
  this.r=r}
 async yukle(A){const g=this.g,[ag,da,ya,ta,tn]=await Promise.all(['agac','dallar','yapraklar','tas','tasn'].map(f=>GL.yuk(A+f+'.webp')));
  const T={tekrar:1,mip:1};this.d=[GL.doku(g,ag),GL.doku(g,da,{mip:1}),GL.doku(g,ya,{alfa:1,mip:1}),GL.doku(g,ta,T),GL.doku(g,tn,T)];
  const V='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
  const O=`float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
   float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
   float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.)+.15*gur(q*4.1+3.)+.08*gur(q*8.3+1.);}
   /* u noktasındaki yaprağın dalda kopma anı (saniye) */
   float an(vec2 u){vec2 q=u*vec2(1.,1.54);q+=(vec2(gur(q*95.),gur(q*95.+31.))-.5)*.016;vec2 c=floor(q*92.);float r=.62*h1(c+3.)+.38*gur(q*4.5+2.);return .3+5.1*pow(clamp(r*1.12-.05,0.,1.),.8);}`;
  /* 1: ağaç fotoğrafı */
  this.p1=GL.prog(g,V,`in vec2 v;out vec4 o;uniform sampler2D ag,da;uniform vec2 en;uniform float t,kl,pan,sr,ort;${O}
   void main(){float y=v.y+pan*1.12;float as=en.x/en.y,ph=1./1.54;vec2 u=as<ph?vec2(.5+(v.x-.5)*as/ph,y):vec2(v.x,1.-(1.-y)*ph/as);u=(u-vec2(.5,.8))/1.035+vec2(.5,.8);
    u+=sr*vec2(sin(t*41.),.5*sin(t*33.))*.0035;vec3 c=vec3(0.);float w=0.;int K=pan>.001&&pan<.999?7:1;float bl=sin(pan*3.1416)*.10;
    for(int i=0;i<K;i++){vec2 q=u;q.y+=K>1?(float(i)/6.-.5)*bl:0.;vec2 s=q+vec2(sin(t*1.1+q.y*9.+q.x*5.),.6*cos(t*.9+q.x*11.))*.0011;vec3 d=texture(da,q).rgb;float var=kl<0.?1.:step(kl,an(q));c+=var>.5?texture(ag,s).rgb:d;w+=1.;}
    c/=w;float alt=smoothstep(.93,1.12,y);c=mix(c,vec3(.44,.36,.06),alt);
    c*=1.-.5*smoothstep(.86,1.,v.y)*(1.-pan);/* yazının arkası */
    float ust=smoothstep(.37,.19,v.y)*(1.-smoothstep(.0,.3,pan));vec3 pe=mix(vec3(.975,.865,.22),vec3(.86,.905,.935),smoothstep(1.4,4.6,kl));c=mix(c,pe,ust*.80);
    o=vec4(c,1.);}`);
  /* 2: düşen yapraklar */
  this.p2=GL.prog(g,`in vec2 yer;out vec2 v;out float par,bu;flat out float rs;uniform vec2 en;uniform float t,kl,pan,yk,px;${O}
   mat3 dn(vec3 a){vec3 s=sin(a),c=cos(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
   void main(){float i=float(gl_InstanceID);vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));float r1=h1(vec2(i,3.)),r2=h1(vec2(i,17.)),r3=h1(vec2(i,41.)),r4=h1(vec2(i,77.));
    float as=en.x/en.y,ph=1./1.54;vec2 u=(yer-vec2(.5,.8))*1.035+vec2(.5,.8);vec2 s=as<ph?vec2(.5+(u.x-.5)*ph/as,u.y):vec2(u.x,1.-(1.-u.y)*as/ph);
    float ta=kl-an(yer);float bos=0.;if(yk>.5){/* merceğin önünden geçen yakın yapraklar */ta=kl-(1.2+6.6*r1);s=vec2(r2*1.2-.1,-.2);}
    else if(kl<0.||i<9.){if(i<9.&&kl<4.){ta=mod(t+r1*11.+i*1.7,11.);bos=1.;}}
    float H=en.y,b=(yk>.5?mix(52.,120.,r3):mix(8.,21.,r3*r3))*px;float gr=yk>.5?1.:1.+min(ta,4.)*mix(.02,.34,r4);b*=gr;
    float hz=(yk>.5?mix(.55,.85,r4):mix(.15,.30,r3)*mix(1.,1.7,r4));float T=max(ta,0.);
    vec2 p=s*en;p.y+=H*hz*(T-.35*(1.-exp(-T*2.8)));p.x+=(sin(T*mix(1.6,3.2,r1)+r2*6.3)-sin(r2*6.3))*b*mix(.5,1.5,r4)+T*en.x*.022*(r1-.35);p.y-=pan*1.12*H;
    float my=p.y;vec3 a=vec3(r1*6.3+T*mix(1.2,4.2,r2),r2*6.3+T*mix(.8,3.2,r3),r3*6.3+T*(r4-.5)*3.);mat3 m=dn(a);vec3 q=m*vec3((k.x-.5)*b,(k.y-.5)*b,0.);
    p+=q.xy;v=vec2(k.x,k.y);rs=float(gl_InstanceID%8);par=.70+.42*abs(m[2].z)+.10*r1;bu=yk;
    float g=ta>0.&&my<H+b*2.&&my>-b*3.&&(kl>=0.||bos>.5)?1.:0.;gl_Position=g>.5?vec4(p/en*vec2(2.,-2.)+vec2(-1.,1.),0.,1.):vec4(3.);}`,
   `in vec2 v;in float par,bu;flat in float rs;out vec4 o;uniform sampler2D ya;void main(){vec2 u=(vec2(mod(rs,4.),floor(rs/4.))+clamp(v,.01,.99))/vec2(4.,2.);vec4 c=bu>.5?textureLod(ya,u,3.4):texture(ya,u,-.4);c.rgb*=par;o=c*(bu>.5?.93:1.);if(o.a<.02)discard;}`);
  /* 3: ıslak taş */
  const KM=`uniform float ca,sa,F,ch;`;
  this.p3=GL.prog(g,V,`in vec2 v;out vec4 o;uniform sampler2D ta,tn,da;uniform vec2 en;uniform float kay,ust;${KM}${O}
   void main(){vec2 s=vec2((v.x-.5)*2.*en.x/en.y,1.-2.*(v.y-kay))/F;vec3 d=vec3(s.x,-sa+s.y*ca,ca+s.y*sa);if(d.y>-.05){o=vec4(.44,.36,.06,1.);return;}vec2 p=d.xz*(ch/-d.y);d=normalize(d);
    vec2 u=p*.86+vec2(.31,.12);vec3 a=texture(ta,u).rgb;vec3 m=texture(tn,u).rgb;float yu=m.b;float su=smoothstep(.66,.44,yu+.75*(bul(p*4.3+5.)-.5));
    vec2 nx=(m.rg*2.-1.)*mix(1.15,.05,su);vec3 n=normalize(vec3(nx.x,1.,nx.y));a=a*a;float l=dot(a,vec3(.33));a=mix(vec3(l),a,.8)*vec3(.88,.98,1.08);a*=mix(.50,.20,su);
    float isik=.55+.65*clamp(dot(n,normalize(vec3(-.45,1.,.55))),0.,1.);vec3 r=reflect(d,n);float fr=.085+.915*pow(1.-clamp(dot(-d,n),0.,1.),5.);
    vec2 ru=vec2(.5+r.x*.55/max(r.y,.2),.62-r.z*.5/max(r.y,.2));vec3 g=textureLod(da,clamp(ru,.01,.99),mix(3.8,1.2,su)).rgb;g*=g;
    vec3 c=a*isik+g*fr*mix(1.3,3.6,su);c+=pow(clamp(dot(r,normalize(vec3(-.25,1.,.42))),0.,1.),60.)*vec3(.30,.34,.38)*(1.-su*.6);c=sqrt(c);c=mix(c,c*vec3(.24,.27,.30),ust*smoothstep(.42,.14,v.y-kay));o=vec4(c,1.);}`);
  /* 4: yerdeki yapraklar (çift: gölge, sonra yaprak) */
  this.p4=GL.prog(g,`layout(location=0) in vec4 A;layout(location=1) in vec4 B;layout(location=2) in vec2 C;out vec2 v;out vec3 nr;out vec3 po;flat out float gl;flat out float rs;flat out float to;out float yk2;uniform vec2 en;uniform float kay;${KM}
   void main(){float g=float((gl_InstanceID&1)==0);gl=g;int q=gl_VertexID/6,k=gl_VertexID%6;vec2 h=vec2(float(q%4),float(q/4)),e=vec2(float(k==1||k==2||k==4),float(k==2||k==4||k==5));vec2 u=(h+e)/4.;v=u;vec2 c=(u-.5)*A.w;
    float kv=C.y;float y=kv*A.w*(2.2*(u.x-.5)*(u.x-.5)+.9*(u.y-.4)*(u.y-.4)*sign(kv));vec3 n=normalize(vec3(-kv*4.4*(u.x-.5),1.,-kv*1.8*(u.y-.4)));
    float sx=sin(B.y),cx=cos(B.y),sz=sin(B.z),cz=cos(B.z),s=sin(B.x),co=cos(B.x);vec3 p=vec3(c.x,y,-c.y);
    p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx);n=vec3(n.x,n.y*cx-n.z*sx,n.y*sx+n.z*cx);p=vec3(p.x*cz-p.y*sz,p.x*sz+p.y*cz,p.z);n=vec3(n.x*cz-n.y*sz,n.x*sz+n.y*cz,n.z);p=vec3(p.x*co+p.z*s,p.y,-p.x*s+p.z*co);n=vec3(n.x*co+n.z*s,n.y,-n.x*s+n.z*co);
    float yy=max(A.y,0.);if(g>.5){p=vec3(p.x*1.10,0.,p.z*1.10);p+=vec3(A.x+.006+yy*.35,.0005,A.z-.008-yy*.4);}else{p.y=max(p.y,-A.y);p+=A.xyz;}
    yk2=yy;nr=n;rs=B.w;to=C.x;vec3 w=p-vec3(0.,ch,0.);po=w;float z=w.z*ca-w.y*sa,Y=w.z*sa+w.y*ca;gl_Position=vec4(w.x*F*en.y/en.x,Y*F-2.*kay*z,0.,z);}`,
   `in vec2 v;in vec3 nr,po;flat in float gl,rs,to;in float yk2;out vec4 o;uniform sampler2D ya;uniform float ust,kay;uniform vec2 en;
   void main(){vec2 u=(vec2(mod(rs,4.),floor(rs/4.))+clamp(v,.008,.992))/vec2(4.,2.);
    if(gl>.5){float a=textureLod(ya,u,3.+yk2*7.).a;o=vec4(vec3(.012,.010,.004)*0.,a*mix(.62,.12,clamp(yk2*3.2,0.,1.)));return;}
    vec4 c=texture(ya,u,-.5);if(c.a<.02)discard;vec3 n=normalize(nr);if(!gl_FrontFacing&&n.y<0.)n=-n;n=n.y<0.?-n:n;float d=clamp(dot(n,normalize(vec3(-.42,1.,.5))),0.,1.);
    vec3 r=reflect(normalize(po),n);float sp=pow(clamp(r.y,0.,1.),14.)*.10;c.rgb*=(.46+.78*d*d)*mix(.50,1.10,to);c.rgb+=sp*c.a*vec3(.9,.96,1.)*to;
    float sy=1.-gl_FragCoord.y/en.y-kay;c.rgb=mix(c.rgb,c.rgb*vec3(.25,.26,.34),ust*smoothstep(.42,.14,sy));o=c;}`);
  const y=Uint8Array.from(atob(GINKGO_YER),q=>q.charCodeAt(0));this.n1=y.length/2;this.b1=g.createBuffer();this.v0=g.createVertexArray();this.v1=g.createVertexArray();g.bindVertexArray(this.v1);g.bindBuffer(g.ARRAY_BUFFER,this.b1);g.bufferData(g.ARRAY_BUFFER,y,g.STATIC_DRAW);const l=g.getAttribLocation(this.p2.p,'yer');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.UNSIGNED_BYTE,true,2,0);g.vertexAttribDivisor(l,1);
  this.b2=g.createBuffer();this.v2=g.createVertexArray();g.bindVertexArray(this.v2);g.bindBuffer(g.ARRAY_BUFFER,this.b2);g.bufferData(g.ARRAY_BUFFER,this.v.byteLength,g.DYNAMIC_DRAW);[[0,4,0],[1,4,16],[2,2,32]].forEach(([i,n,o])=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,40,o);g.vertexAttribDivisor(i,2)});g.bindVertexArray(null);this.hazir=1}
 /* ekran (0-1) → yer (m) */
 yer(x,y,as){const c=Math.cos(this.a),s=Math.sin(this.a),a=(x-.5)*2*as/this.F,b=(1-2*y)/this.F,dy=-s+b*c;return[a*this.h/-dy,(c+b*s)*this.h/-dy]}
 kon(i){this.dr[i]=2;this.Y[i]=.002+.012*((i*37%100)/100);this.kt[i]=++this.top+this.N;this.ex[i]=this.wx[i]*.55;this.ez[i]=this.wz[i]*.55;this.kirli=1}
 hepsi(){for(let i=0;i<this.N;i++){this.X[i]=this.hx[i];this.Z[i]=this.hz[i];this.kon(i)}}
 adim(dt){this.t+=dt;if(this.kl<0)return;this.kl+=dt;const k=this.kl,n=this.N;if(k<5.2)return;
  for(let i=0;i<n;i++){const d=this.dr[i];if(d===2)continue;
   if(d===0){if(k<this.bas[i])continue;this.dr[i]=1;const T=1.0;this.X[i]=this.hx[i]-.12;this.Z[i]=this.hz[i]+.62;this.Y[i]=.72;this.vx[i]=.12/T;this.vz[i]=-.62/T;this.vy[i]=-.72/T;this.kt[i]=1e5+i;this.ex[i]=this.wx[i]*9;this.ez[i]=this.wz[i]*9;this.kirli=1;continue}
   const f=Math.sin(k*7+i)*.16;this.vy[i]+=(-.72-this.vy[i])*(1-Math.exp(-dt*5));if(this.Y[i]>.3||this.bas[i]<0){const s=Math.exp(-dt*(this.bas[i]<0?2.6:0));this.vx[i]*=s;this.vz[i]*=s}
   this.X[i]+=(this.vx[i]+f)*dt;this.Z[i]+=this.vz[i]*dt;this.Y[i]+=this.vy[i]*dt;this.yo[i]+=this.w[i]*dt;this.ex[i]*=Math.exp(-dt*2.6);this.ez[i]*=Math.exp(-dt*2.6);this.ex[i]+=Math.sin(k*5+i)*dt*1.6;if(this.Y[i]<.012)this.kon(i)}}
 /* parmak a'dan b'ye gitti (yer koordinatı) */
 savur(a,b,dt){const R=.072,r=Math.random,dx=b[0]-a[0],dz=b[1]-a[1],L=dx*dx+dz*dz,hiz=Math.min(1.3,Math.sqrt(L)/Math.max(dt,.008)),ux=L?dx/Math.sqrt(L):0,uz=L?dz/Math.sqrt(L):0;let say=0;
  for(let i=0;i<this.N;i++){if(this.dr[i]===0||this.Y[i]>.10)continue;const px=this.X[i]-a[0],pz=this.Z[i]-a[1],q=L?Math.max(0,Math.min(1,(px*dx+pz*dz)/L)):0,ox=px-dx*q,oz=pz-dz*q,m=Math.hypot(ox,oz);if(m>R*1.55)continue;const nx=ox/(m+1e-4),nz=oz/(m+1e-4);
   if(m<R*(.82+.3*r())){this.dr[i]=1;this.bas[i]=-1;const g=.55+.75*r();this.vx[i]=ux*hiz*.42*g+nx*(.34+.35*r());this.vz[i]=uz*hiz*.42*g+nz*(.34+.35*r());this.vy[i]=.42+.75*r();this.Y[i]=Math.max(this.Y[i],.014);this.w[i]=(r()-.5)*16;this.ex[i]=(r()-.5)*2.2;this.ez[i]=(r()-.5)*2.2;this.kt[i]=1e5+this.top+i*1e-3;say++}
   else{const s=(R*1.55-m)*.22;this.X[i]+=nx*s+ux*s*.5;this.Z[i]+=nz*s+uz*s*.5;this.yo[i]+=(r()-.5)*.25}}
  this.kirli=1;return say}
 ciz(W,H,px,sr,ust){const g=this.g,c=this.c,d=this.d,as=W/H,pan=this.pan;if(g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);const tx=(i,k)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d[k])};
  const ba=p=>{g.useProgram(p.p);const u=p.u;u.en&&g.uniform2f(u.en,W,H);u.t&&g.uniform1f(u.t,this.t%600);u.kl&&g.uniform1f(u.kl,this.kl);u.pan&&g.uniform1f(u.pan,pan);u.px&&g.uniform1f(u.px,px);u.kay&&g.uniform1f(u.kay,(1-pan)*1.12);u.ust&&g.uniform1f(u.ust,ust);if(u.F){g.uniform1f(u.F,this.F);g.uniform1f(u.ca,Math.cos(this.a));g.uniform1f(u.sa,Math.sin(this.a));g.uniform1f(u.ch,this.h)}return u};
  g.disable(g.BLEND);
  if(pan<.999){const u=ba(this.p1);tx(0,0);tx(1,1);g.uniform1i(u.ag,0);g.uniform1i(u.da,1);g.uniform1f(u.sr,sr);g.bindVertexArray(this.v0);g.drawArrays(g.TRIANGLES,0,3)}
  if(pan>.001){const kay=(1-pan)*1.12;g.enable(g.SCISSOR_TEST);g.scissor(0,0,c.width,Math.ceil(c.height*Math.min(1,1-kay+.03)));
   const u=ba(this.p3);tx(0,3);tx(1,4);tx(2,1);g.uniform1i(u.ta,0);g.uniform1i(u.tn,1);g.uniform1i(u.da,2);g.bindVertexArray(this.v0);g.drawArrays(g.TRIANGLES,0,3);
   const S=this.sira,v=this.v,n=this.N;if(this.kirli){const k=this.kt;S.sort((a,b)=>k[a]-k[b]);this.kirli=0}
   let m=0;for(let q=0;q<n;q++){const i=S[q];if(!this.dr[i])continue;const o=m*10;v[o]=this.X[i];v[o+1]=this.Y[i];v[o+2]=this.Z[i];v[o+3]=this.by[i];v[o+4]=this.yo[i];v[o+5]=this.ex[i];v[o+6]=this.ez[i];v[o+7]=this.rs[i];v[o+8]=q/n;v[o+9]=((i*53%100)/100-.42)*.62;m++}
   if(m){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const u=ba(this.p4);tx(0,2);g.uniform1i(u.ya,0);g.bindVertexArray(this.v2);g.bindBuffer(g.ARRAY_BUFFER,this.b2);g.bufferSubData(g.ARRAY_BUFFER,0,v,0,m*10);g.drawArraysInstanced(g.TRIANGLES,0,96,m*2)}
   g.disable(g.SCISSOR_TEST)}
  if(this.dus!==0&&this.kl<14){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const u=ba(this.p2);tx(0,2);g.uniform1i(u.ya,0);g.bindVertexArray(this.v1);g.uniform1f(u.yk,0);if(pan<.999)g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,this.kl<0?9:this.n1);if(this.kl>1){g.uniform1f(u.yk,1);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,34)}}
  g.bindVertexArray(null)}
}
