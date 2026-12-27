/* Sinekkapan: iki yaprak, dişler, tetik tüyleri. Açıkken dışa, kapalıyken içe bükük (kontak lens gibi ters döner). */
'use strict';
const Kp={iyi:0,k:0,t:0,egim:0,mr:[0,0],olc:1,tuy:[[1,-.42,.46],[1,.42,.46],[1,0,.64],[-1,-.42,.46],[-1,.42,.46],[-1,0,.64]],bukuk:[0,0,0,0,0,0],
  ac(k){return{a:lerp(1.12,.74,k),K:lerp(.42,-1.48,k),T:lerp(-.34,.62,k),e:lerp(.16,.78,k)+this.egim}},
  /* yüzeydeki nokta → ekran (tuval pikseli); h: yüzeyden yükseklik */
  yer(sg,v,u,h,W,H){const q=this.ac(this.k),R=.92*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(v),2.3))),K=Math.abs(q.K)<1e-3?1e-3:q.K,b=q.a+K*u;const y=R*(Math.cos(q.a)-Math.cos(b))/K-Math.cos(b)*h,z=R*(Math.sin(b)-Math.sin(q.a))/K+Math.sin(b)*h;return this.izd(v*(1+.05*u),y*sg,z,W,H)},
  izd(x,y,z,W,H){const e=this.ac(this.k).e,c=Math.cos(e),s=Math.sin(e),y1=y*c-z*s*-1,z1=z*c-y*s;const r=this.don||0,X=x*Math.cos(r)-y1*Math.sin(r),Y=x*Math.sin(r)+y1*Math.cos(r),d=4.6-z1,o=W*.5*this.olc*3.9/d;return[W/2+X*o+this.mr[0]*W,H*this.oy-Y*o+this.mr[1]*W,o]},
  oy:.5,don:-.10,
  kur(c){const g=this.g=GL.ac(c,{antialias:true,preserveDrawingBuffer:true});if(!g)return;this.c=c;
    this.p=GL.prog(g,`layout(location=0)in vec4 a;layout(location=1)in vec2 b;uniform float sg,k,t,olc,oy,don,ea;uniform vec4 q;uniform vec2 en,mr;uniform float bk[6];out vec3 n,w;out vec2 u;out float tp;
vec2 yay(float a0,float K,float s){K=abs(K)<1e-3?1e-3:K;return vec2(cos(a0)-cos(a0+K*s),sin(a0+K*s)-sin(a0))/K;}
void main(){float v=a.x,s=a.y;tp=a.z;float R=.92*sqrt(max(0.,1.-pow(abs(v),2.3)));vec3 p,nn;float al=q.x+q.y*min(s,1.);
 if(tp<.5){vec2 e=R*yay(q.x,q.y,s);p=vec3(v*(1.+.05*s),e.x,e.y);float bo=.045*sin(s*3.14)*(1.-v*v);p.yz+=bo*vec2(cos(al),-sin(al))*mix(-1.,1.,k);nn=normalize(vec3(-v*.38*s*mix(.5,-1.,k),-cos(al),sin(al)));}
 else if(tp<1.5){vec2 e=R*yay(q.x,q.y,1.);float L=.40*(.82+.18*sin(v*37.))*(1.-.30*v*v);float ab=al+q.z*s;vec2 d=L*yay(al,q.z,s);p=vec3(v*1.05+v*.30*L*s,e+d);float r=.030*pow(1.-s,.75)+.0025;vec3 n1=vec3(0.,-cos(ab),sin(ab));vec3 o=vec3(1,0,0)*cos(b.x)*1.25+n1*sin(b.x);p+=o*r;nn=normalize(o);}
 else if(tp<2.5){float se=b.y;int i=int(a.w+.5);float ka=bk[i];al=q.x+q.y*se;R=.92*sqrt(max(0.,1.-pow(abs(v),2.3)));vec2 e=R*yay(q.x,q.y,se);vec3 n1=vec3(0.,-cos(al),sin(al)),tg=vec3(0.,sin(al),cos(al));p=vec3(v*(1.+.05*se),e)+n1*s*.20*(1.-ka*.35)+vec3(ka,0,0)*s*s*.16+tg*ka*s*s*.05;float r=.013*(1.-s*.85);vec3 o=vec3(cos(b.x),sin(b.x)*tg.y,sin(b.x)*tg.z);p+=o*r;nn=normalize(o+n1*.3);}
 else{p=vec3(v,s*.5,-.16-.16*s*s-(v+1.)*-.10);nn=normalize(vec3(0.,-s*.5,1.));}
 if(tp<2.6){p.y*=sg;nn.y*=sg;}
 float c=cos(ea),si=sin(ea);p=vec3(p.x,p.y*c+p.z*si,p.z*c-p.y*si);nn=vec3(nn.x,nn.y*c+nn.z*si,nn.z*c-nn.y*si);
 c=cos(don);si=sin(don);p.xy=vec2(p.x*c-p.y*si,p.x*si+p.y*c);nn.xy=vec2(nn.x*c-nn.y*si,nn.x*si+nn.y*c);
 n=nn;w=p;u=vec2(v,s);float d=4.6-p.z,o=olc*3.9;gl_Position=vec4(p.x*o+mr.x*2.*d,(p.y*o-mr.y*2.*d)*en.x/en.y+(1.-2.*oy)*d,(d-1.)/8.*d,d);}`,
    `in vec3 n,w;in vec2 u;in float tp;uniform float k,t,sg;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 V=normalize(vec3(0,0,4.6)-w),L=normalize(vec3(-.45,.8,.75)),M=normalize(n);float ic=1.;vec3 c;float pr=0.,sp=.0;
 if(tp<.5){ic=step(0.,dot(M,V));if(ic<.5)M=-M;float e=u.y,nz=N(vec2(u.x*7.,e*6.)+sg*9.),ben=N(vec2(u.x*90.,e*70.));
  if(ic>.5){vec3 kz=mix(vec3(.62,.02,.13),vec3(.95,.13,.24),smoothstep(.0,.75,e+nz*.2-.1));c=mix(kz,vec3(1.,.47,.42),smoothstep(.66,.86,e)*.75);c=mix(c,vec3(.74,.88,.22),smoothstep(.84,.95,e+nz*.05));c*=.86+.26*smoothstep(.35,.8,ben)*(1.-smoothstep(.82,.9,e));float dm=abs(fract(u.x*7.+.12*sin(e*6.))-.5);c*=1.-.13*smoothstep(.09,.0,dm)*smoothstep(.95,.4,e);pr=.9;sp=70.;c*=mix(1.,.55,k)*mix(.60,1.,smoothstep(.0,.34,e));}
  else{c=mix(vec3(.30,.55,.10),vec3(.66,.84,.20),smoothstep(0.,1.,e+nz*.25-.1));c=mix(c,vec3(.95,.45,.36),.22*smoothstep(.55,1.,nz)*e);float dm=abs(fract(u.x*7.+.12*sin(e*6.))-.5);c*=1.-.10*smoothstep(.12,.0,dm);pr=.35;sp=28.;}}
 else if(tp<1.5){c=mix(vec3(.70,.86,.22),vec3(.98,.93,.56),u.y);c=mix(c,vec3(1.,.50,.42),smoothstep(.7,1.,u.y)*.6);pr=.4;sp=30.;}
 else if(tp<2.5){c=vec3(.16,.02,.06);pr=.3;sp=20.;}
 else{float dm=abs(u.y);c=mix(vec3(.40,.66,.14),vec3(.60,.82,.22),dm)*(1.-.25*smoothstep(.05,.0,dm));pr=.25;sp=22.;}
 float d=dot(M,L);float ge=.40+.62*smoothstep(-.35,1.,d);float rim=pow(1.-max(0.,dot(M,V)),2.6);c=c*ge+c*rim*.34;c+=vec3(1.,.97,.9)*pr*pow(max(0.,dot(M,normalize(L+V))),sp)*.62;o=vec4(c,1.);}`);
    const A=[],I=[];let n=0;const koy=(...q)=>{A.push(...q);return n++};
    const NX=56,NS=22;for(let j=0;j<=NS;j++)for(let i=0;i<=NX;i++){const f=-Math.cos(i/NX*Math.PI);koy(f*.9995,j/NS,0,0,0,0)}for(let j=0;j<NS;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+NX+1;I.push(a,b,a+1,a+1,b,b+1)}
    const dis=(kay)=>{const D=17,bas=I.length;for(let i=0;i<D;i++){const f=(i+.25+kay*.5)/D,v=-Math.cos((.075+f*.85)*Math.PI)*1.0,T=9;let ilk=n;for(let j=0;j<=T;j++)for(let r=0;r<7;r++)koy(v,j/T,1,0,r/6*6.2832,0);for(let j=0;j<T;j++)for(let r=0;r<6;r++){const a=ilk+j*7+r;I.push(a,a+7,a+1,a+1,a+7,a+8)}}return[bas,I.length-bas]};
    this.yp=[0,I.length];this.d1=dis(0);this.d2=dis(1);
    const tuy=(s)=>{const bas=I.length;this.tuy.forEach((q,i)=>{if(q[0]!==s)return;const ilk=n;for(let j=0;j<=6;j++)for(let r=0;r<6;r++)koy(q[1],j/6,2,i,r/5*6.2832,q[2]);for(let j=0;j<6;j++)for(let r=0;r<5;r++){const a=ilk+j*6+r;I.push(a,a+6,a+1,a+1,a+6,a+7)}});return[bas,I.length-bas]};this.t1=tuy(1);this.t2=tuy(-1);
    {const bas=I.length,ilk=n,P=24;for(let i=0;i<=P;i++){const x=-.90-i/P*2.2,ge=.10+.95*Math.pow(Math.sin(Math.min(1,i/P*1.15)*Math.PI*.55),1.5);for(let r=0;r<=8;r++)koy(x,(r/4-1)*ge,3,0,0,0)}for(let i=0;i<P;i++)for(let r=0;r<8;r++){const a=ilk+i*9+r;I.push(a,a+9,a+1,a+1,a+9,a+10)}this.sp=[bas,I.length-bas]}
    this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(A),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,24,16);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW);this.iyi=g.getError()===0&&!g.isContextLost()},
  ciz(){const g=this.g;if(!this.iyi||g.isContextLost())return;const W=this.c.width,H=this.c.height,u=this.p.u,q=this.ac(this.k);g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.useProgram(this.p.p);g.bindVertexArray(this.va);g.uniform1f(u.k,this.k);g.uniform1f(u.t,this.t);g.uniform1f(u.olc,this.olc);g.uniform1f(u.oy,this.oy);g.uniform1f(u.don,this.don);g.uniform1f(u.ea,q.e);g.uniform4f(u.q,q.a,q.K,q.T,0);g.uniform2f(u.en,W,H);g.uniform2f(u.mr,...this.mr);g.uniform1fv(u.bk,this.bukuk);
    const c=(s,a)=>{g.uniform1f(u.sg,s);g.drawElements(g.TRIANGLES,a[1],g.UNSIGNED_INT,a[0]*4)};c(1,this.sp);c(1,this.yp);c(-1,this.yp);c(1,this.d1);c(-1,this.d2);c(1,this.t1);c(-1,this.t2)}};
