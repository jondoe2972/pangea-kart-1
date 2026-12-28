/* balik.js: sayfa geçişi. Fotoğraflardan kesilmiş gerçek balıklardan bir sürü ekranı süpürür, arkasından yeni sayfa çıkar. */
'use strict';
const BSV=`layout(location=0)in vec2 q;layout(location=1)in vec4 k;layout(location=2)in vec4 e;uniform vec2 en;uniform float t,y;out vec2 v;out float g;
void main(){float hc=mod(e.x,2.),hr=floor(e.x/2.);float x=q.x,fz=e.y+t*(9.+e.y);/* gövde kuyruğa doğru dalgalanır */
 float by=sin(fz-x*4.2)*(.012+.10*x*x);vec2 p=vec2((x-.5),(q.y-.5)*.5+by*.55);float a=e.z,c=cos(a),s=sin(a);p=mat2(c,s,-s,c)*p*k.z;p.x*=y;p.y+=sin(t*5.+e.y)*k.z*.03;
 vec2 P=k.xy+p;gl_Position=vec4(P.x/en.x*2.-1.,1.-P.y/en.y*2.,0.,1.);v=(vec2(hc,hr)+vec2(.012)+q*.976)/vec2(2.,3.);g=e.w;}`;
const BSF='in vec2 v;in float g;out vec4 o;uniform sampler2D a;void main(){vec4 c=texture(a,v);float A=smoothstep(.12,.8,c.a);if(A<.01)discard;vec3 r=mix(vec3(.03,.26,.52),c.rgb*1.06,g);o=vec4(r*A,A);}';
/* eski sayfa: sürünün önü geçtikçe suya karışır */
const BZF=`in vec2 v;out vec4 o;uniform sampler2D a;uniform float f,y,t;uniform vec2 en;${SG}
void main(){float x=y>0.?1.-v.x:v.x;float w=(fb(vec2(v.y*5.,t*1.3))-.5)*.30+sin(v.y*8.+t*5.)*.035;float d=x-f-w;if(d<-.10){o=vec4(0.);return;}
 float b=smoothstep(.34,0.,d);vec2 u=v+vec2(sin(v.y*40.+t*14.),cos(v.x*30.+t*12.))*.010*b;vec3 c=texture(a,u).rgb;float kp=isik(vec2(v.x*7.,v.y*14.),t*3.);c=mix(c,vec3(.02,.42,.74)+kp*.45,b*.72);float A=smoothstep(-.10,.02,d);o=vec4(c*A,A);}`;
const BalikGec=()=>{let g,P,Z,va,vb,bf,tk,dk,im;const N=130,D=new Float32Array(N*8);GL.yuk('setresifi/balik.avif').then(i=>im=i).catch(()=>0);
 return async function(e,n,yon,degis){const c=$('#gecis');if(sakin||!im){degis();return}
  const o=Math.min(devicePixelRatio||1,1.6),{W,H}=this;const w=Math.round(W*o),h=Math.round(H*o);
  if(!g||g.isContextLost()){g=GL.ac(c,{preserveDrawingBuffer:false});if(!g){degis();return}P=GL.prog(g,BSV,BSF);Z=GL.prog(g,SV,BZF);va=g.createVertexArray();vb=g.createVertexArray();g.bindVertexArray(vb);const s=[],K=12;for(let i=0;i<K;i++){const a=i/K,b=(i+1)/K;s.push(a,0,b,0,a,1,a,1,b,0,b,1)}const qb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,qb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(s),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bf);for(let i=1;i<3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,(i-1)*16);g.vertexAttribDivisor(i,1)}tk=GL.doku(g,im,{mip:1})}
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  const R1=this.resim(e,o);if(dk)g.deleteTexture(dk);dk=GL.doku(g,R1);
  const B=Array.from({length:N},(_,i)=>{const z=i/N,r=Math.random;return{z,dx:(r()+r()+r()-1.5)*.52,y:-.04+1.08*((i*.618)%1)+(r()-.5)*.04,s:lerp(66,196,z*z)*lerp(.85,1.15,r())*Math.min(1.35,W/393),tr:[0,1,0,5,1,3,4,5,0,2,1,5][Math.floor(r()*12)],f:r()*6.3,a:(r()-.5)*.34,h:lerp(.86,1.2,r())}});
  const ciz=(p,t)=>{const f=lerp(1.42,-.62,p);g.viewport(0,0,w,h);g.disable(g.BLEND);g.useProgram(Z.p);g.bindVertexArray(va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,dk);g.uniform1i(Z.u.a,0);g.uniform1f(Z.u.f,1-f);g.uniform1f(Z.u.y,yon);Z.u.t&&g.uniform1f(Z.u.t,t);g.drawArrays(g.TRIANGLES,0,3);
   B.forEach((b,i)=>{const X=f+.06+b.dx+(b.h-1)*(p-.5)*-1.2,x=yon>0?X:1-X;D.set([x*W,(b.y+Math.sin(t*2.4+b.f)*.012)*H,b.s*(b.tr===3||b.tr===2?1.25:1),0,b.tr,b.f,b.a,lerp(.42,1,Math.sqrt(b.z))],i*8)});
   g.useProgram(P.p);g.bindVertexArray(vb);g.bindTexture(g.TEXTURE_2D,tk);g.uniform1i(P.u.a,0);g.uniform2f(P.u.en,W,H);g.uniform1f(P.u.t,t);g.uniform1f(P.u.y,yon);g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,D,g.DYNAMIC_DRAW);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.drawArraysInstanced(g.TRIANGLES,0,72,N);g.disable(g.BLEND)};
  const q=()=>{};ciz(0,0);c.style.display='block';degis();Ses.vur(900,.5,.10,1.1,'bandpass',0,240);await oynat(1250,p=>ciz(p,p*1.25));c.style.display='none'}};
