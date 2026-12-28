/* dag.js: gerçek yükseklik verisi ve uydu fotoğrafıyla üç boyutlu dağ, zirvedeki buz, bulut denizi */
'use strict';
const DN=230,DG=`float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s/.969;}
float pf(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*(1.-abs(gu(q)*2.-1.));q=mat2(1.6,1.2,-1.2,1.6)*q+5.7;a*=.5;}return s/.969;}`;
const DV=`uniform sampler2D h;uniform float km,eks,e,kal,mn,mx;uniform mat4 m;uniform int n;out vec2 u;out vec3 q;
void main(){int i=gl_VertexID;u=vec2(float(i%n),float(i/n))/float(n-1);vec4 d=texture(h,u);float y=mix(mn,mx,d.r)+kal*(1.-smoothstep(e-.03,e+.004,d.g));q=vec3((u.x-.5)*km,y,(u.y-.5)*km);gl_Position=m*vec4(q.x,q.y*eks,q.z,1.);}`;
const DF=`in vec2 u;in vec3 q;out vec4 o;uniform sampler2D h,d;uniform float e,e0,ct,t,km,kip,cz;uniform vec3 is,g0;uniform vec2 en;${DG}
void main(){vec4 a=texture(h,u);vec3 k=texture(d,u).rgb;vec3 N=normalize(vec3(-a.b,1.,-a.a));float df=max(dot(N,is),0.);
 float K=min(u.x,min(u.y,min(1.-u.x,1.-u.y)));
 if(kip>.5){ /* iki dağ yan yana */
  k*=mix(vec3(.62,.60,.72),vec3(1.34,1.16,.96),smoothstep(.05,.95,df));float r=length(u-.5)*2.;float al=1.-smoothstep(.74,.99,r+(fb(u*9.)-.5)*.16);k=mix(k,g0,smoothstep(.45,1.,r)*.55);o=vec4(k,al);return;}
 float r=a.g+(fb(q.xz*3.2)-.5)*.022*smoothstep(.255,.33,a.g),w=max(fwidth(r),.002);float m=1.-smoothstep(e-w,e+w,r);
 k*=mix(vec3(.66,.60,.70),vec3(1.30,1.14,.98),smoothstep(.10,.98,df));
 float L=dot(texture(d,u).rgb,vec3(.333));
 float s=.30+.95*df;float ya=fb(vec2(a.r*150.+fb(q.xz*3.)*3.,u.x*5.));float ct2=smoothstep(.62,.40,abs(fb(q.xz*vec2(5.5,5.5)+4.)-.5)*22.);
 vec3 bz=mix(vec3(.52,.69,.88),vec3(1.,.985,.955),clamp(s,0.,1.));bz*=.90+.14*ya;
 float ken=smoothstep(e-.030-w,e-w*.5,r);bz=mix(bz,vec3(.33,.60,.86)*(.75+.5*gu(q.xz*70.)),ken*.72);
 float bu=smoothstep(.254,.236,a.g)*smoothstep(.36,.60,L);
 k=mix(k,mix(bz,vec3(1.,.985,.96)*(.55+.55*L),bu*.7),m*smoothstep(-.02,.03,e));
 /* seçilen yılın kenarı */
 float ln=1.-smoothstep(w*.9,w*2.0,abs(r-e0));float g=step(e+.012,e0);k=mix(k,vec3(1.,.80,.25),ln*cz*g*.95);
 float al=smoothstep(ct-.10,ct+.22,q.y+(fb(q.xz*.9+vec2(t*.014,0.))-.5)*.62)*smoothstep(0.,.07,K+(fb(q.xz*1.3)-.5)*.05);
 k=mix(k,vec3(1.,.86,.74),(1.-smoothstep(ct,ct+.75,q.y))*.32);
 o=vec4(k,al);}`;
const DB=`in vec2 v;out vec4 o;uniform vec3 cp,cx,cy,cf;uniform vec2 fv,ka;uniform float ct,t,kip,eks;${DG}
void main(){vec2 s=(v*2.-1.-ka)*fv;vec3 r=normalize(cf+cx*s.x+cy*s.y);
 vec3 g=mix(vec3(1.,.70,.38),vec3(.36,.50,.70),smoothstep(-.02,.30,r.y));g=mix(g,vec3(.08,.17,.36),smoothstep(.16,.62,r.y));
 if(kip>.5)g=mix(vec3(.05,.10,.22),vec3(.17,.32,.56),v.y)+vec3(.16,.07,.0)*exp(-pow((v.y-.45)*3.2,2.));
 if(kip<.5&&r.y<-.004){float y=(ct*eks-cp.y)/r.y;vec2 p=(cp+r*y).xz;float d=length(p);
  vec2 w=p*.34+vec2(t*.012,t*.004);w+=(vec2(fb(w*.8),fb(w*.8+9.))-.5)*1.1;float a=pf(w),b=pf(w+vec2(-.075,.055));float l=clamp(.55+(a-b)*3.4,0.,1.);float c=smoothstep(.30,.80,a);
  vec3 k=mix(vec3(.44,.47,.62),vec3(1.,.92,.82),c*.66+l*.46);k=mix(k,vec3(1.,.74,.48),.25*l*c);
  g=mix(k,vec3(1.,.77,.52),smoothstep(14.,70.,d)*.9);}
 o=vec4(g,1.);}`;
/* küçük matris işleri */
const V={s:(a,b)=>a.map((x,i)=>x-b[i]),d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],c:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n:a=>{const l=Math.hypot(...a);return a.map(x=>x/l)}};
class Dag{constructor(c){this.c=c;this.oz=2}
 async kur(){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{alpha:false,depth:true,antialias:true,preserveDrawingBuffer:true});if(!g){this.yok=1;return 0}
  this.P=GL.prog(g,DV,DF);this.B=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,1.,1.);}',DB);
  const N=DN,I=new Uint32Array((N-1)*(N-1)*6);let k=0;for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){const a=j*N+i;I[k++]=a;I[k++]=a+N;I[k++]=a+1;I[k++]=a+1;I[k++]=a+N;I[k++]=a+N+1}
  this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);this.bo=g.createVertexArray();this.nn=I.length;return this.iyi=1}
 /* yükseklik dosyası: R ve G yükseklik (16 bit), B buzun geri çekilme sırası */
 static async veri(ad){const i=await GL.yuk('kilimanjaro/'+ad+UZANTI_(ad)),n=i.width,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);const d=x.getImageData(0,0,n,n).data,h=new Float32Array(n*n),b=new Float32Array(n*n);for(let k=0;k<n*n;k++){h[k]=(d[k*4]*256+d[k*4+1])/65535;b[k]=d[k*4+2]/255}return{n,h,b}}
 async set(ad,dk,km,mn,mx,eks=1){const g=this.g,v=await Dag.veri(ad),I=await GL.yuk('kilimanjaro/'+dk+UZANTI_(dk)),{n,h,b}=v,F=new Float32Array(n*n*4),s=(mx-mn)*eks/(km/n*2);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i,H=(a,c)=>h[kis(c,0,n-1)*n+kis(a,0,n-1)];F[k*4]=h[k];F[k*4+1]=b[k];F[k*4+2]=(H(i+1,j)-H(i-1,j))*s;F[k*4+3]=(H(i,j+1)-H(i,j-1))*s}
  const T=g.createTexture();g.bindTexture(g.TEXTURE_2D,T);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,n,n,0,g.RGBA,g.FLOAT,F);for(const[a,c]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,c);
  return{T,D:GL.doku(g,I,{mip:1}),km,mn,mx,eks,v}}
 /* K: {az,yk (radyan), uz (km), hd [x,y,z] bakılan yer, fov, kx, ky ekran kayması, gen: ekran genişliğine sığacak km} */
 kam(K,A){const[a,b]=[K.az,K.yk],f=[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)],cp=K.hd.map((x,i)=>x+f[i]*K.uz),cf=f.map(x=>-x),cx=V.n(V.c(cf,[0,1,0])),cy=V.c(cx,cf),ty=Math.tan(K.fov/2),tx=ty*A,n=.5,z=400,kx=K.kx||0,ky=K.ky||0;
  const w=[cf[0],cf[1],cf[2],-V.d(cf,cp)],X=[...cx,-V.d(cx,cp)],Y=[...cy,-V.d(cy,cp)],m=new Float32Array(16);for(let i=0;i<4;i++){m[i*4]=X[i]/tx+kx*w[i];m[i*4+1]=Y[i]/ty+ky*w[i];m[i*4+2]=w[i]*(z+n)/(z-n)-(i===3?2*z*n/(z-n):0);m[i*4+3]=w[i]}
  return{m,cp,cx,cy,cf,tx,ty,kx,ky}}
 yer(c,p,W,H){const q=i=>c.m[i]*p[0]+c.m[4+i]*p[1]+c.m[8+i]*p[2]+c.m[12+i],w=q(3);return[(q(0)/w+1)/2*W,(1-q(1)/w)/2*H]}
 zemin(c,o){const g=this.g,{p,u}=this.B;g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.useProgram(p);g.bindVertexArray(this.bo);g.uniform3fv(u.cp,c.cp);g.uniform3fv(u.cx,c.cx);g.uniform3fv(u.cy,c.cy);g.uniform3fv(u.cf,c.cf);g.uniform2f(u.fv,c.tx,c.ty);g.uniform2f(u.ka,c.kx,c.ky);g.uniform1f(u.ct,o.ct||0);g.uniform1f(u.eks,o.eks||1);g.uniform1f(u.t,o.t||0);g.uniform1f(u.kip,o.kip||0);g.drawArrays(g.TRIANGLES,0,3)}
 dag(S,c,o){const g=this.g,{p,u}=this.P;g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(p);g.bindVertexArray(this.va);
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,S.T);g.uniform1i(u.h,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,S.D);g.uniform1i(u.d,1);g.uniformMatrix4fv(u.m,false,c.m);g.uniform1i(u.n,DN);for(const k of['km','eks','mn','mx'])u[k]&&g.uniform1f(u[k],S[k]);
  for(const k of['e','e0','kal','ct','t','kip','cz'])u[k]&&g.uniform1f(u[k],o[k]||0);g.uniform3fv(u.is,V.n(o.is));g.uniform3fv(u.g0,o.g0||[1,.8,.6]);g.drawElements(g.TRIANGLES,this.nn,g.UNSIGNED_INT,0)}
 alan(x,y,w,h){const g=this.g;g.viewport(x,y,w,h);g.scissor(x,y,w,h);g.enable(g.SCISSOR_TEST);g.clear(g.DEPTH_BUFFER_BIT)}
}
/* sayfa geçişi: bulut denizi ekranın bir ucundan öbürüne yükselir, arkasından yeni sayfa çıkar */
const BulutGec=()=>GecGL(`
float pu(vec2 q){float s=0.,b=.5;for(int i=0;i<5;i++){s+=b*(1.-abs(gur(q)*2.-1.));q=mat2(1.6,1.2,-1.2,1.6)*q+5.7;b*=.5;}return s/.969;}
void main(){float Y=y>0.?1.-v.y:v.y;vec2 q=vec2(v.x*en.x/en.y,v.y);float f=mix(-.62,1.62,p);
 vec2 w=q*vec2(2.3,3.1)+vec2(t*.10,(y>0.?1.:-1.)*p*1.5);w+=(vec2(bul(w*1.2),bul(w*1.2+7.))-.5)*.7;float n=pu(w),n2=pu(w+vec2(.05,.07));
 float k=(n-.5)*.62;float us=smoothstep(.02,.13,f+.42+k-Y),al=smoothstep(.02,.13,f-.42-k*.8-Y);
 float is=clamp(.52+(n-n2)*3.,0.,1.);vec3 b=mix(vec3(.47,.42,.58),vec3(1.,.93,.84),smoothstep(.25,.85,n)*.6+is*.45);b=mix(b,vec3(1.,.72,.42),.38*smoothstep(.5,0.,abs(f+.42-Y))*is);
 vec4 e=texture(a,v);float ka=us*(1.-al);vec4 r=e*(1.-us);o=vec4(r.rgb+b*ka,(1.-us)*e.a+ka);}`,1150);
