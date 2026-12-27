/* mercan.js: iki mercanın gerçek ölçekte büyümesi (dallı ve yuvarlak), yanında yetişkin insan */
'use strict';
/* ortak bakış: V ekranın gösterdiği en (metre), G zeminin ekrandaki yeri (px), h kamera yüksekliği */
const MB=`uniform vec2 en;uniform float V,G,t;uniform vec4 kx;/* dallı x, dallı boy, yuvarlak x, yuvarlak boy */
vec4 bak(vec3 p){float D=V*2.,h=V*.33,s=en.x/V,w=D-p.z;return vec4(2.*p.x*D/V,w*(1.-2.*G/en.y+2.*h*s/en.y)+2.*(p.y-h)*D*s/en.y,w*(w/(4.*D))*2.-w,w);}`;
const DV=`layout(location=0)in vec4 c;layout(location=1)in vec4 n;layout(location=2)in vec4 T;${MB}out vec3 N,W;out vec4 q;
void main(){float r=kx.y/.93,s=c.w,tp=.0;vec3 p=c.xyz;float a=s-r;if(a>0.)p-=T.xyz*min(a,s*.10);float k=clamp(1.-s/r,0.,1.);
 float R=r*(.0165+.034*pow(k,1.15))*(1.+.10*sin(T.w*9.));float uc=.024*r;R*=sqrt(clamp(1.-pow(clamp(1.-(r-s)/uc,0.,1.),2.),0.,1.));if(a>0.)R=0.;
 p+=n.xyz*R;W=p;float A=t*.10;mat2 dn=mat2(cos(A),sin(A),-sin(A),cos(A));p.xz=dn*p.xz;N=n.xyz;N.xz=dn*N.xz;p.x+=kx.x;q=vec4(n.w,s,r,T.w);gl_Position=bak(p);}`;
const DF=`in vec3 N,W;in vec4 q;out vec4 o;${MB}${SG}
void main(){vec3 n=normalize(N);float s=q.y,r=q.z,k=clamp(s/r,0.,1.);vec2 g=vec2(q.x*7.,log(max(s,.001))*46.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;float ya=smoothstep(.9,.35,max(fwidth(g.x),fwidth(g.y)));
 float d=length(f);float kb=smoothstep(.5,.24,d)-smoothstep(.17,.05,d)*.75;vec3 tn=normalize(cross(n,vec3(.01,1.,.02)));n=normalize(n+(tn*f.x+vec3(0.,1.,0.)*f.y)*-.95*kb*ya);
 vec3 L=normalize(vec3(-.35,.86,.42));float nl=max(dot(n,L),0.),sk=.5+.5*n.y;float ic=length(W)/r;float ao=mix(.42,1.15,smoothstep(.25,.97,ic))*mix(.70,1.,smoothstep(0.,.35,W.y/r));
 vec3 b=mix(vec3(1.,.20,.46),vec3(1.,.46,.56),smoothstep(.2,.95,k)+.25*sin(q.w*7.));b=mix(b,vec3(1.,.95,.72),smoothstep(.86,.98,k));b=mix(b,vec3(1.,.80,.74),.34*kb*ya);
 float is=isik(W.xz/V*9.+W.y/V*3.,t*.7);vec3 c=b*(vec3(.78,.66,.80)*(.25+.75*sk)+vec3(1.15,1.05,.90)*nl*(.70+is*.8)+vec3(1.,.42,.52)*pow(1.-abs(n.z),2.)*.38)*ao;
 c*=1.28;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.22);c=c/(1.+max(vec3(0.),c-.85)*.6);c=mix(c,vec3(.02,.36,.66),clamp((.20-W.z/V)*.30,0.,.35));o=vec4(c,1.);}`;
const YV=`layout(location=0)in vec2 a;${MB}out vec3 N,W;
vec3 yz(vec2 a){float f=a.x*6.28318,e=a.y*1.5708;vec3 d=vec3(cos(e)*cos(f),sin(e),cos(e)*sin(f));float l=.055*sin(d.x*5.+1.)*sin(d.z*6.+2.)+.035*sin(d.x*11.+d.y*9.)*sin(d.z*10.-d.y*7.)+.02*sin(d.x*21.)*sin(d.z*23.+d.y*17.);return d*(1.+l)*vec3(1.12,1.,1.12)*(1.-.10*pow(1.-a.y,6.));}
void main(){vec3 p=yz(a);vec2 e=vec2(.004,0.);vec3 u=yz(a+e)-p,v=yz(a+e.yx)-p;N=cross(v,u);if(a.y>.985)N=vec3(0.,1.,0.);p*=kx.w;W=p;p.x+=kx.z;gl_Position=bak(p);}`;
const YF=`in vec3 N,W;out vec4 o;uniform sampler2D a;${MB}${SG}
void main(){vec3 n=normalize(N);vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=W/.13;vec3 c=texture(a,p.zy).rgb*w.x+texture(a,p.xz).rgb*w.y+texture(a,p.xy).rgb*w.z;
 c=pow(c,vec3(1.25))*vec3(1.02,1.42,.55)*1.5;vec3 L=normalize(vec3(-.35,.86,.42));float nl=max(dot(n,L),0.),sk=.5+.5*n.y;float is=isik(W.xz/V*9.+W.y/V*3.,t*.7);
 c*=vec3(.24,.42,.58)*sk+vec3(1.12,1.04,.86)*nl*(.62+is*.75);c*=mix(.30,1.,smoothstep(0.,.35,W.y/kx.w));c+=vec3(.10,.22,.10)*pow(1.-abs(n.z),3.)*.5;o=vec4(c,1.);}`;
const ZF=`in vec2 v;out vec4 o;${MB}${SG}
void main(){vec2 P=v*en;float s=en.x/V,h=V*.33,D=V*2.,U=(G-P.y)/s;vec3 su=mix(vec3(.0,.62,.86),vec3(.01,.20,.62),smoothstep(-.1,.62,(G-h*s-P.y)/en.y));
 vec2 g=vec2(v.x-.62,v.y*en.y/en.x+.45);float an=atan(g.x,g.y);float r=pow(gu(vec2(an*15.,t*.14)),2.)*.8+pow(gu(vec2(an*37.+7.,t*.2)),3.)*.7;su+=r*vec3(.22,.42,.45)*smoothstep(1.75,.1,v.y*en.y/en.x)*.8;
 vec3 c=su;if(U<h*.985){float w=h*D/(h-U);vec2 X=vec2((P.x-en.x*.5)/s*w/D,D-w);
  float yk=exp2(fract(log2(V))),bz=V/yk;/* kum dokusu her ölçekte aynı incelikte */float n1=fb(X/bz*5.),n2=fb(X/bz*2.5);float kum=mix(n1,n2,yk-1.);float dl=sin(X.y/bz*17.+fb(X/bz*3.)*7.);
  c=mix(vec3(.46,.72,.74),vec3(.86,.93,.84),kum*.8+.12*dl)*(.62+isik(X/V*9.,t*.7)*.85);
  vec2 e=X-vec2(kx.x,0.);float g1=1.-.72*exp(-dot(e,e)/(kx.y*kx.y*.16+1e-5));e=X-vec2(kx.z,0.);float g2=1.-.75*smoothstep(1.55,.9,length(e)/kx.w);c*=g1*g2;
  c=mix(su,c,exp(-max(w-D*.75,0.)/(V*1.9)));}
 o=vec4(c,1.);}`;
const M1={ha:0};
class Mercan{
 constructor(c){this.c=c;this.iyi=false;this.b=0}
 uret(){/* dallanma: her dal ucundan uzar, uzunluk arttıkça yeni dallar çıkar; ölçekten bağımsız */
  let sd=7;const r=()=>{sd=sd*16807%2147483647;return sd/2147483647},V=[],S=[],K=5;const nr=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const Q=[];for(let i=0;i<6;i++){const f=i/6*6.283+r()*.7,e=i<1?.08:.45+r()*.42;Q.push([[0,0,0],nr([Math.sin(e)*Math.cos(f),Math.cos(e),Math.sin(e)*Math.sin(f)]),.004,.05*(1+r()*.7)])}
  while(Q.length){let[p,d,s,nb]=Q.pop();const td=r()*6.28;let u=nr(cr(d,[.31,.2,.93])),on=-1,os=0;
   for(let i=0;i<400;i++){const w=cr(d,u),b0=V.length/12;u=nr(cr(w,d));for(let k=0;k<=K;k++){const f=k/K*6.28318,c=Math.cos(f),z=Math.sin(f);V.push(p[0],p[1],p[2],s,u[0]*c+w[0]*z,u[1]*c+w[1]*z,u[2]*c+w[2]*z,k/K,d[0],d[1],d[2],td)}
    if(on>=0)S.push([os,on,b0]);on=b0;os=s;if(s>9.75)break;
    const ds=Math.max(.006,s*.092);p=[p[0]+d[0]*ds,p[1]+d[1]*ds,p[2]+d[2]*ds];s+=ds;const rh=Math.hypot(p[0],p[2])/(p[1]+.001),yu=rh>.95?.16:.05;d=nr([d[0]+(r()-.5)*.17,d[1]+(r()-.5)*.13+yu,d[2]+(r()-.5)*.17]);
    if(s>nb){nb=s*(1.55+r()*.45);const f=r()*6.283,a=.55+r()*.5;const x=nr(cr(d,[r()-.5,.2,r()-.5])),y=cr(d,x),e=x.map((v,j)=>v*Math.cos(f)+y[j]*Math.sin(f));let c=nr(d.map((v,j)=>v*Math.cos(a)+e[j]*Math.sin(a)));if(c[1]<.12)c=nr([c[0],.12+r()*.2,c[2]]);Q.push([p.slice(),c,s*(1+r()*.05),s*(1.4+r()*.5)])}}}
  S.sort((a,b)=>a[0]-b[0]);const I=new Uint32Array(S.length*K*6);let j=0;for(const[,a,b]of S)for(let k=0;k<K;k++){I[j++]=a+k;I[j++]=b+k;I[j++]=a+k+1;I[j++]=a+k+1;I[j++]=b+k;I[j++]=b+k+1}
  this.S=new Float32Array(S.map(x=>x[0]));this.k6=K*6;return[new Float32Array(V),I]}
 async kur(){const g=this.g=GL.ac(this.c,{alpha:false,antialias:true,preserveDrawingBuffer:true});if(!g)return;const im=await GL.yuk('setresifi/polip.webp'),[V,I]=this.uret();this.say=[V.length/12,I.length/3];
  const Y=[],yI=[],A=72,B=36;for(let i=0;i<=B;i++)for(let k=0;k<=A;k++){Y.push(k/A,i/B);if(i<B&&k<A){const q=i*(A+1)+k;yI.push(q,q+1,q+A+1,q+1,q+A+2,q+A+1)}}this.yn=yI.length;
  const kr=()=>{this.Z=GL.prog(g,SV,ZF);this.D=GL.prog(g,DV,DF);this.Y=GL.prog(g,YV,YF);this.va=g.createVertexArray();const b=(ar,ix,L,st)=>{const v=g.createVertexArray();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,ar,g.STATIC_DRAW);let o=0;L.forEach((n,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,st,o);o+=n*4});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,ix,g.STATIC_DRAW);return v};
   this.vd=b(V,I,[4,4,4],48);this.vy=b(new Float32Array(Y),new Uint32Array(yI),[2],8);this.tx=GL.doku(g,im,{tekrar:1,mip:1})};kr();
  this.c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.iyi=false});this.c.addEventListener('webglcontextrestored',()=>{kr();this.iyi=true});this.iyi=!g.isContextLost()&&g.getError()===0}
 olc(yas,m,yer){const d=Math.max(.02,yas*.1),y=Math.max(.004,yas*.02);this.V=Math.max(1.30*d+1.55,1.7*m.W/(yer-26),d*1.04*m.W/(yer-50));const V=this.V;return this.kx=[V*.245,d,-V*.335,y]}
 ciz(t,m,G){const g=this.g;if(!this.iyi)return;const V=this.V,kx=this.kx;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);
  const pr=P=>{g.useProgram(P.p);const u=P.u;u.en&&g.uniform2f(u.en,m.W,m.H);u.V&&g.uniform1f(u.V,V);u.G&&g.uniform1f(u.G,G);u.t&&g.uniform1f(u.t,t);u.kx&&g.uniform4fv(u.kx,kx)};
  g.disable(g.DEPTH_TEST);pr(this.Z);g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);
  pr(this.Y);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tx);g.uniform1i(this.Y.u.a,0);g.bindVertexArray(this.vy);g.drawElements(g.TRIANGLES,this.yn,g.UNSIGNED_INT,0);
  pr(this.D);const r=kx[1]/.93;let a=0,b=this.S.length;while(a<b){const c=a+b>>1;this.S[c]<r?a=c+1:b=c}g.bindVertexArray(this.vd);g.drawElements(g.TRIANGLES,a*this.k6,g.UNSIGNED_INT,0)}}
/* yetişkin insan gölgesi: X, Y ayak ortası; B boy (px) */
const insan=(x,X,Y,B,r)=>{const k=1,hb=B*lerp(.245,.132,k),om=B*lerp(.115,.118,k),kl=B*lerp(.40,.505,k)/* kasık */,ot=B-hb*1.13/* omuz çizgisi */;x.save();x.translate(X,Y);x.scale(1,-1);x.fillStyle=x.strokeStyle=r;x.lineCap=x.lineJoin='round';
 x.beginPath();x.ellipse(0,B-hb*.5,hb*.385,hb*.5,0,0,7);x.fill();x.beginPath();x.rect(-hb*.17,ot-hb*.12,hb*.34,hb*.4);x.fill();
 /* gövde */x.beginPath();x.moveTo(-hb*.16,ot+hb*.10);x.bezierCurveTo(-om*.5,ot,-om*.95,ot-B*.004,-om*1.03,ot-B*.045);x.bezierCurveTo(-om*.86,ot-B*.14,-om*.66,ot-B*.2,-om*.76,kl-B*.012);x.lineTo(om*.76,kl-B*.012);x.bezierCurveTo(om*.66,ot-B*.2,om*.86,ot-B*.14,om*1.03,ot-B*.045);x.bezierCurveTo(om*.95,ot-B*.004,om*.5,ot,hb*.16,ot+hb*.10);x.fill();
 for(const q of[-1,1]){/* bacak */x.beginPath();x.moveTo(q*om*.78,kl+B*.03);x.bezierCurveTo(q*om*.86,kl*.75,q*om*.66,kl*.55,q*om*.66,kl*.45);x.bezierCurveTo(q*om*.72,kl*.3,q*om*.56,kl*.12,q*om*.54,B*.022);x.lineTo(q*om*.80,B*.004);x.lineTo(q*om*.78,0);x.lineTo(q*om*.18,0);x.lineTo(q*om*.20,B*.03);x.bezierCurveTo(q*om*.16,kl*.25,q*om*.16,kl*.42,q*om*.13,kl*.55);x.lineTo(q*om*.02,kl);x.fill();
  /* kol */x.beginPath();x.moveTo(q*om*.70,ot-B*.004);x.bezierCurveTo(q*om*1.18,ot-B*.012,q*om*1.20,ot-B*.10,q*om*1.22,ot-B*.17);x.bezierCurveTo(q*om*1.30,ot-B*.26,q*om*1.32,ot-B*.31,q*om*1.30,ot-B*.385);x.bezierCurveTo(q*om*1.28,ot-B*.415,q*om*1.10,ot-B*.415,q*om*1.10,ot-B*.38);x.bezierCurveTo(q*om*1.10,ot-B*.29,q*om*1.0,ot-B*.24,q*om*.97,ot-B*.17);x.bezierCurveTo(q*om*.90,ot-B*.12,q*om*.8,ot-B*.07,q*om*.70,ot-B*.004);x.fill()}
 x.restore()};
