/* ucus.js: Wright Flyer (1903) modeli, Kill Devil kumsalı ve uçuşun kuralları. Ölçü birimi metre; x ileri, y yukarı, z sancak. */
'use strict';
const M4={
  car(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[i*4+j]=a[j]*b[i*4]+a[4+j]*b[i*4+1]+a[8+j]*b[i*4+2]+a[12+j]*b[i*4+3];return o},
  yer(x,y,z,s=1){return new Float32Array([s,0,0,0,0,s,0,0,0,0,s,0,x,y,z,1])},
  dx(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])},
  dz(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])},
  dy(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},
  zin(...L){return L.reduce((a,b)=>M4.car(a,b))}};
/* bakış: göz, hedef, ty = düşey görüşün yarı tanjantı, or = en/boy, kay = resmi düşeyde kaydırma */
const bakis=(g,h,ty,or,kay=0,yat=0)=>{const n=v=>{const l=Math.hypot(...v)||1;return v.map(q=>q/l)},ca=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const f=n([h[0]-g[0],h[1]-g[1],h[2]-g[2]]);let r=n(ca(f,[0,1,0])),u=ca(r,f);if(yat){const c=Math.cos(yat),s=Math.sin(yat),r0=r;r=r.map((v,i)=>v*c+u[i]*s);u=u.map((v,i)=>v*c-r0[i]*s)}
  const V=new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-nk(r,g),-nk(u,g),nk(f,g),1]),N=.15,F=900,P=new Float32Array([1/(ty*or),0,0,0,0,1/ty,0,0,0,-kay,-(F+N)/(F-N),-1,0,0,-2*F*N/(F-N),0]);
  return{vp:M4.car(P,V),g,r,u,f,tx:ty*or,ty,kay}};
const izd=(b,p)=>{const m=b.vp,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5,.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5,w]};
const FILM=`uniform vec2 en;uniform float t,fl;float hx(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 film(vec3 c){if(fl<.5)return c;vec2 q=gl_FragCoord.xy/en;float g=hx(gl_FragCoord.xy+floor(t*18.)*vec2(37.,91.))-.5;c=pow(max(c,0.),vec3(1.12))*1.04;c*=mix(vec3(.93,.99,1.10),vec3(1.,1.005,1.01),smoothstep(.0,.75,c.g));vec2 k=q*(1.-q);c*=mix(.80,1.,smoothstep(.0,.15,k.x*k.y*2.6));c+=g*.055;return c+.012;}
const vec3 UF=vec3(.735,.745,.75);`;

class Ucak{constructor(g){this.g=g;this.V=[];this.T=[];this.p={};this.modelle();
    this.P=GL.prog(g,`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec3 k;uniform mat4 vp,m;uniform float t;out vec3 w,nn;out vec2 uv;flat out float mt;void main(){vec3 q=a;if(k.z>5.5&&k.z<7.5)q.z+=sin(k.x*5.-t*11.+a.y*2.)*.13*k.x;vec4 p=m*vec4(q,1.);w=p.xyz;nn=mat3(m)*n;uv=k.xy;mt=k.z;gl_Position=vp*p;}`,
    `in vec3 w,nn;in vec2 uv;flat in float mt;out vec4 o;uniform vec3 gz;uniform float al,ax;${FILM}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hx(i),hx(i+vec2(1,0)),f.x),mix(hx(i+vec2(0,1)),hx(i+1.),f.x),f.y);}
float cz(float x,float g){float f=max(fwidth(x),1e-4);return smoothstep(g+f,g-f*.2,abs(x))*min(1.,g*2.2/f);}
void main(){vec3 N=normalize(nn),E=normalize(gz-w);if(dot(N,E)<0.)N=-N;vec3 L=normalize(vec3(-.30,.80,.52));float d=dot(N,L),gk=.5+.5*N.y;vec3 c;
 if(mt<.5||mt>7.5){float ust=smoothstep(-.12,.12,N.y);float rb=cz((fract(uv.x/.38+.5)-.5)*.38,.011),sp=cz(uv.y-.09,.02)+cz(uv.y-1.52,.018)*step(mt,.5);float le=smoothstep(.05,.0,uv.y);
  float kir=gu(uv*vec2(1.3,2.7)+3.)*.6+gu(uv*vec2(5.,9.))*.4;float kab=cos(uv.x/.38*6.2832);
  float A=.80+.20*max(d,0.)+.022*kab-.05*rb*ust-.05*(1.-kir);float B=.50+.12*max(d+.3,0.)+.10*(1.-abs(kab))-.20*rb-.16*min(sp,1.)-.07*(1.-kir);
  float v=mix(B,A,ust);if(mt>7.5)v=.70+.26*max(d,0.)-.05*(1.-kir)-.10*rb;v+=.05*le;c=vec3(v)*vec3(1.,.995,.98);}
 else if(mt<1.5){float v=.30+.34*max(d,0.)+.14*gk;v*=.86+.28*gu(uv*vec2(26.,3.));c=vec3(v);}
 else if(mt<2.5){float s=pow(max(dot(reflect(-L,N),E),0.),22.);c=vec3(.085+.12*max(d,0.)+.05*gk+.4*s);}
 else if(mt<3.5){c=vec3(.07+.13*max(d,0.)+.035*gk)*(.85+.3*gu(w.xy*21.));}
 else if(mt<4.5){c=vec3(.36+.30*max(d,0.));}
 else if(mt<5.5){float v=.34+.30*max(d,0.);v*=.80+.32*gu(vec2(w.x*3.,w.y*13.+w.z*17.));c=vec3(v);}
 else if(mt<6.5){c=vec3(.88,.10,.075)*(.62+.42*abs(d)+.12*sin(uv.x*5.-t*11.));}
 else{c=vec3(.80+.16*abs(d));}
 float u=length(gz-w);if(fl>.5&&(mt<5.5||mt>6.5))c=mix(c,UF,1.-exp(-u*u/52000.));
 float a=al;if(ax>.5){a=al*smoothstep(1.32,1.15,uv.y);c=vec3(.27);}
 o=vec4(film(c)*a,a);}`);
    this.Q=GL.prog(g,`layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec2 k;uniform mat4 vp,m;uniform vec2 en;uniform float ka;out float s;void main(){vec4 p=vp*m*vec4(a,1.),q=vp*m*vec4(b,1.);vec2 d=normalize((q.xy/q.w-p.xy/p.w)*en+1e-5);vec4 r=mix(p,q,k.x);r.xy+=vec2(-d.y,d.x)*k.y*ka/en*2.*r.w;s=k.y;gl_Position=r;}`,
    `in float s;out vec4 o;uniform float al;${FILM}void main(){float a=al*(1.-s*s);o=vec4(film(vec3(.16))*a,a);}`);
    const B=(d,L)=>{const v=g.createVertexArray();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);const st=L.reduce((a,b)=>a+b)*4;let o=0;L.forEach((n,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,st,o);o+=n*4});g.bindVertexArray(null);return v};
    this.va=B(this.V,[3,3,3]);this.vt=B(this.T,[3,3,2]);this.nt=this.T.length/8;this.V=this.T=null}
  /* parça kurucuları */
  par(ad,f){const b=this.V.length/9;f();this.p[ad]=[b,this.V.length/9-b]}
  uc(a,b,c){this.V.push(...a,...b,...c)}
  dort(a,b,c,d){this.uc(a,b,c);this.uc(a,c,d)}
  tub(a,b,r,r2,m,n=6){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1;const f=d.map(v=>v/l),k=Math.abs(f[1])>.8?[1,0,0]:[0,1,0],x=[f[1]*k[2]-f[2]*k[1],f[2]*k[0]-f[0]*k[2],f[0]*k[1]-f[1]*k[0]],lx=Math.hypot(...x),X=x.map(v=>v/lx),Y=[f[1]*X[2]-f[2]*X[1],f[2]*X[0]-f[0]*X[2],f[0]*X[1]-f[1]*X[0]];
    const p=(i,s)=>{const q=i/n*6.28318,c=Math.cos(q),e=Math.sin(q),N=X.map((v,j)=>v*c+Y[j]*e),R=s?r2:r,o=s?b:a;return[o[0]+N[0]*R,o[1]+N[1]*R,o[2]+N[2]*R,...N,s*l,i/n,m]};for(let i=0;i<n;i++)this.dort(p(i,0),p(i+1,0),p(i+1,1),p(i,1))}
  top(c,a,b,d,m,n=10,k=7){const p=(i,j)=>{const u=i/n*6.28318,v=j/k*3.14159,N=[Math.sin(v)*Math.cos(u),Math.cos(v),Math.sin(v)*Math.sin(u)];const w=[N[0]/a,N[1]/b,N[2]/d],l=Math.hypot(...w);return[c[0]+N[0]*a,c[1]+N[1]*b,c[2]+N[2]*d,...w.map(q=>q/l),i/n,j/k,m]};for(let i=0;i<n;i++)for(let j=0;j<k;j++)this.dort(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1))}
  kap(a,b,r,r2,m,n=9){this.tub(a,b,r,r2,m,n);this.top(a,r,r,r,m,n,5);this.top(b,r2,r2,r2,m,n,5)}
  kutu(c,s,m){for(let e=0;e<3;e++)for(const y of[-1,1]){const N=[0,0,0];N[e]=y;const p=(i,j)=>{const q=[0,0,0];q[e]=y;q[(e+1)%3]=i;q[(e+2)%3]=j;return[c[0]+q[0]*s[0]/2,c[1]+q[1]*s[1]/2,c[2]+q[2]*s[2]/2,...N,i*s[(e+1)%3],j*s[(e+2)%3],m]};this.dort(p(-1,-1),p(1,-1),p(1,1),p(-1,1))}}
  yuzey({x,y,c,s,m=0,kb=.055,us=14,sark=0,n=64,on=.12}){const N=(z,u)=>{const e=Math.abs(z)/(s/2),k=Math.sqrt(Math.max(0,1-Math.pow(e,us))),xo=x-on*c*(1-k),b=c*(1-(1-on)*(1-k));const ar=.012*Math.abs(Math.sin(z/.38*3.14159))*u*u*c;return[xo-u*(b-ar),y+c*kb*3.2*u*(1-u)*(1-.55*u)-sark*z*z,z]};const K=10,p=(i,j)=>{const z=(i/n-.5)*s*.9995,u=j/K,a=N(z,u),d=N(z,Math.min(1,u+.01)),d0=N(z,Math.max(0,u-.01)),tx=d[0]-d0[0],ty=d[1]-d0[1],l=Math.hypot(tx,ty)||1;const nz=2*sark*z;const v=[ty/l*(tx>0?-1:1),Math.abs(tx/l),nz];return[...a,...v,z,u*c,m]};
    for(let i=0;i<n;i++)for(let j=0;j<K;j++)this.dort(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));for(let i=0;i<n;i++){const a=N((i/n-.5)*s*.999,.004),b=N(((i+1)/n-.5)*s*.999,.004);this.tub(a,b,.022,.022,m?m:0,5)}}
  tel(a,b){for(const[k,s]of[[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]])this.T.push(...a,...b,k,s)}
  modelle(){const A=.62,U=2.50,sk=.0066,D=z=>-sk*z*z,Z=[-5.9,-4.45,-3.0,-1.5,-.68,.68,1.5,3.0,4.45,5.9],X0=.86,X1=-.60;
    this.par('govde',()=>{for(const y of[A,U])this.yuzey({x:.98,y,c:1.98,s:12.29,sark:sk});
      Z.forEach(z=>{for(const x of[X0,X1])this.tub([x,A+D(z)+.03,z],[x,U+D(z)+.03,z],.021,.021,1,6)});
      for(let i=0;i<Z.length-1;i++){const a=Z[i],b=Z[i+1];if(Math.abs(a+b)<.1)continue;for(const x of[X0,X1]){this.tel([x,A+D(a),a],[x,U+D(b),b]);this.tel([x,U+D(a),a],[x,A+D(b),b])}}
      Z.forEach(z=>{this.tel([X0,A+D(z),z],[X1,U+D(z),z]);this.tel([X0,U+D(z),z],[X1,A+D(z),z])});
      for(const z of[-.68,.68]){const L=[[-1.05,.05],[1.3,.045],[2.1,.16],[2.75,.48],[3.2,1.02]];for(let i=0;i<L.length-1;i++)this.tub([...L[i],z],[...L[i+1],z],.032,.032,1,6);for(const x of[-.6,.2,.86])this.tub([x,.05,z],[x,A,z],.02,.02,1,5);this.tub([.86,U,z],[3.0,.98,z*.95],.02,.02,1,5);this.tub([.86,A,z],[2.95,.98,z*.95],.02,.02,1,5);this.tub([1.3,.05,z],[2.0,.80,z],.016,.016,1,5);this.tel([.86,U,z],[2.1,.16,z]);
        /* dikey dümenin kolları */const k=z*.36;this.tub([-.92,A,z*.8],[-3.05,1.02,k],.017,.017,1,5);this.tub([-.92,U,z*.8],[-3.05,2.0,k],.017,.017,1,5);this.tel([-.92,A,z],[-3.05,2.0,k]);this.tel([-.92,U,z],[-3.05,1.02,k])}
      this.tub([2.75,.48,-.68],[2.75,.48,.68],.018,.018,1,5);this.tub([-.6,.05,-.68],[-.6,.05,.68],.018,.018,1,5);this.tub([.86,.05,-.68],[.86,.05,.68],.018,.018,1,5);
      /* motor, volan, radyatör, depo */this.kutu([.18,A+.30,.42],[.78,.34,.42],2);for(let i=0;i<4;i++)this.tub([-.10+i*.18,A+.33,.42],[-.10+i*.18,A+.33,.80],.075,.075,2,9);this.tub([-.36,A+.33,.42],[-.30,A+.33,.42],.21,.21,2,20);this.top([-.33,A+.33,.42],.012,.21,.21,2,18,8);for(const z of[.06,.13,.20])this.kutu([.93,A+.95,z],[.05,1.62,.035],2);this.tub([.80,U-.30,.68],[.80,U-.62,.68],.07,.07,2,10);
      /* pervane milleri, zincir boruları */for(const s of[-1,1]){const z=s*1.52,y=1.60;this.tub([-.55,y,z],[-1.36,y,z],.026,.026,2,8);this.top([-.98,y,z],.02,.095,.095,2,14,6);for(const[zz,yy]of[[1.1,A],[1.95,A],[1.1,U],[1.95,U]])this.tub([-.62,yy+.03,s*zz],[-.72,y,z],.016,.016,1,5);for(const k of[-.075,.075])this.tub([-.42,A+.33+k,.42+k*.3],[-.98,y+k,z],.014,.014,2,5)}
      /* pilot yüzüstü */const pz=-.36,py=A+.20;this.kutu([-.18,A+.10,pz],[.42,.07,.52],1);this.kap([-.22,py+.03,pz],[.36,py+.10,pz],.155,.185,3,12);this.top([.40,py+.10,pz],.13,.12,.25,3,12,7);this.top([-.28,py+.03,pz],.17,.13,.19,3,12,7);for(const s of[-1,1]){this.kap([-.34,py,pz+s*.10],[-.78,py-.03,pz+s*.13],.092,.066,3);this.kap([-.78,py-.03,pz+s*.13],[-1.20,py+.02,pz+s*.12],.062,.046,3);this.kap([-1.20,py+.02,pz+s*.12],[-1.31,py-.10,pz+s*.12],.045,.036,2,7);this.kap([.44,py+.08,pz+s*.22],[.63,py-.08,pz+s*.28],.062,.05,3);this.kap([.63,py-.08,pz+s*.28],[.88,py-.06,pz+s*.16],.046,.036,3);this.top([.91,py-.06,pz+s*.15],.05,.035,.035,4,8,5)}
      this.kap([.50,py+.13,pz],[.60,py+.20,pz],.055,.052,4,8);this.top([.69,py+.25,pz],.115,.125,.092,4,12,8);this.top([.665,py+.315,pz],.135,.075,.115,3,12,7);this.top([.79,py+.29,pz],.07,.016,.075,3,10,5);
      this.kap([.86,A+.06,pz],[.86,A+.24,pz],.012,.012,1,5)});
    this.par('dumen',()=>{for(const y of[-.36,.36])this.yuzey({x:.40,y,c:.80,s:3.72,us:4,kb:.05,n:36,on:.45,m:0});for(const z of[-1.25,-.62,0,.62,1.25])for(const x of[.24,-.18])this.tub([x,-.34,z],[x,.38,z],.014,.014,1,5);this.tub([0,0,-.7],[0,0,.7],.02,.02,1,6);for(const s of[-1,1]){this.tel([.24,-.34,s*.62],[.24,.38,s*1.25]);this.tel([.24,.38,s*.62],[.24,-.34,s*1.25])}});
    /* arkadaki çift dikey dümen */
    this.par('kuyruk',()=>{for(const z of[-.24,.24]){const h0=.62,h1=2.38,n=16,p=(i,j)=>{const u=i/n,v=j,e=Math.abs(u-.5)*2,k=1-.38*Math.pow(e,5);return[.27*k*(1-2*v),lerp(h0,h1,u),z,0,0,1,u*1.76,v*.54,8]};for(let i=0;i<n;i++)this.dort(p(i,0),p(i+1,0),p(i+1,1),p(i,1));this.tub([.08,h0,z],[.08,h1,z],.014,.014,1,5)}for(const y of[1.02,2.0])this.tub([.08,y,-.24],[.08,y,.24],.014,.014,1,5)});
    this.par('pal',()=>{for(const s of[-1,1]){const n=14,p=(i,j)=>{const r=.06+i/n*1.24,k=i/n,g=(.05+.10*Math.pow(k,.8))*(k>.93?.8:1),b=lerp(1.1,.42,k),y=j*2-1;return[Math.sin(b)*g*y*.9,s*r,Math.cos(b)*g*y*s,.7,0,.7,k,r,1]};for(let i=0;i<n;i++)this.dort(p(i,0),p(i+1,0),p(i+1,1),p(i,1))}});
    this.par('ray',()=>{this.kutu([-6.7,.10,0],[14.6,.10,.09],5);for(let x=-13.4;x<.6;x+=1.35)this.kutu([x,.025,0],[.11,.05,.7],5)});
    this.par('sehpa',()=>{this.kutu([0,.50,0],[.66,.05,.36],5);this.kutu([-.24,.25,0],[.05,.5,.32],5);this.kutu([.24,.25,0],[.05,.5,.32],5);this.kutu([3.1,.17,1.3],[.36,.34,.3],5);this.tub([2.3,.04,1.6],[3.9,.08,1.9],.02,.02,5,6);this.top([2.2,.05,1.58],.22,.03,.12,2,10,5)});
    for(const[ad,m]of[['bayrak',7],['al',6]])this.par(ad,()=>{this.tub([0,-.1,0],[0,2.1,0],.028,.022,1,7);const n=9,p=(i,j)=>[-i/n*1.05,1.42+j*.66,0,0,0,1,i/n,j,m];for(let i=0;i<n;i++)this.dort(p(i,0),p(i+1,0),p(i+1,1),p(i,1))});
    /* Wilbur: kasketli, koyu takım elbiseli */
    this.par('adam',()=>{this.kap([0,.98,0],[.03,1.36,0],.135,.165,3,12);this.top([.03,1.40,0],.13,.10,.215,3,12,7);this.tub([.02,1.06,0],[-.01,.80,0],.168,.185,3,12);this.top([-.01,.80,0],.185,.02,.185,3,12,4);this.tub([.045,1.47,0],[.05,1.52,0],.075,.066,7,10);this.kap([.03,1.5,0],[.05,1.56,0],.055,.055,4,8);this.top([.07,1.66,0],.098,.125,.085,4,12,8);this.top([.05,1.745,0],.128,.06,.112,3,12,7);this.top([.17,1.72,0],.07,.014,.08,3,10,5)});
    this.par('bacak',()=>{this.kap([0,0,0],[.02,-.44,0],.088,.066,3);this.kap([.02,-.44,0],[-.04,-.86,0],.062,.048,3);this.kap([-.04,-.90,0],[.13,-.92,0],.045,.038,2,8)});
    this.par('kol',()=>{this.kap([0,0,0],[-.04,-.28,0],.062,.05,3);this.kap([-.04,-.28,0],[.10,-.52,0],.047,.036,3);this.top([.11,-.56,0],.036,.05,.03,4,8,5)})}
  sec(b,o){const g=this.g;for(const P of[this.Q,this.P]){g.useProgram(P.p);const u=P.u;g.uniformMatrix4fv(u.vp,false,b.vp);g.uniform2f(u.en,o.W,o.H);g.uniform1f(u.t,o.t||0);g.uniform1f(u.fl,o.film?1:0)}const u=this.P.u;g.uniform3fv(u.gz,b.g);g.uniform1f(u.al,1);g.uniform1f(u.ax,0);g.enable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.CULL_FACE);g.bindVertexArray(this.va)}
  koy(ad,m){const g=this.g,[a,n]=this.p[ad];g.uniformMatrix4fv(this.P.u.m,false,m);g.drawArrays(g.TRIANGLES,a,n)}
  /* s: {x,h,a,rol,e,pv,kir} */
  ucak(s,o){const g=this.g,m=M4.zin(M4.yer(s.x-.2,s.h+.5,s.z||0),M4.dz(s.a),M4.dx(s.rol||0),M4.yer(.2,-.5,0));g.bindVertexArray(this.va);g.useProgram(this.P.p);this.koy('govde',m);this.koy('dumen',M4.zin(m,M4.yer(3.0,.98-(s.kir||0)*.42,0),M4.dz(s.e*.42-(s.kir||0)*.75),M4.dx((s.kir||0)*.16)));this.koy('kuyruk',M4.car(m,M4.yer(-3.05,0,0)));
    g.useProgram(this.Q.p);g.bindVertexArray(this.vt);g.uniformMatrix4fv(this.Q.u.m,false,m);g.uniform1f(this.Q.u.ka,Math.max(.62,.9*(o.dpr||1)*.5));g.uniform1f(this.Q.u.al,.46);g.depthMask(false);g.drawArrays(g.TRIANGLES,0,this.nt);
    g.useProgram(this.P.p);g.bindVertexArray(this.va);const N=o.dur?1:11;g.uniform1f(this.P.u.ax,1);for(const y of[-1,1])for(let i=0;i<N;i++){const f=i/N;g.uniform1f(this.P.u.al,o.dur?1:.22*(1-Math.abs(f-.5)*1.3));this.koy('pal',M4.zin(m,M4.yer(-1.38,1.60,y*1.52),M4.dx(y*(s.pv+f*1.05))))}g.uniform1f(this.P.u.ax,0);g.uniform1f(this.P.u.al,1);g.depthMask(true)}
  adam(s){const r=s.k,f=s.f;const m=M4.zin(M4.yer(s.x,Math.abs(Math.sin(f))*.05*r,s.z),M4.dy(s.d||0),M4.dz(-.10*r));this.koy('adam',m);for(const y of[-1,1]){this.koy('bacak',M4.zin(m,M4.yer(0,.93,y*.09),M4.dz(Math.sin(f+(y>0?3.14:0))*.62*r+(1-r)*y*.07)));this.koy('kol',M4.zin(m,M4.yer(.02,1.43,y*.215),M4.dx(-y*.12),M4.dz(Math.sin(f+(y>0?0:3.14))*.75*r+(1-r)*(y>0?.10:.5))))}}
}
class Kumsal{constructor(c){this.c=c;this.k=[]}
  kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{alpha:false,antialias:true,preserveDrawingBuffer:true});if(!g){this.yok=1;return}this.U=new Ucak(g);this.vb=g.createVertexArray();
    this.Y=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform vec3 gz,kr,ku,kf;uniform vec3 tn;uniform vec4 uc;uniform float pit;uniform vec4 lk[7];${FILM}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hx(i),hx(i+vec2(1,0)),f.x),mix(hx(i+vec2(0,1)),hx(i+1.),f.x),f.y);}
float so(float w,float f){return smoothstep(.75,.18,w*f);}
/* kumun yüksekliği: dalgacık, ayak izi, öbek */
float ku2(vec2 p,float w){float h=0.;h+=(gu(p*.9)-.5)*.24*so(w,.9);h+=(gu(p*2.7+4.)-.5)*.13*so(w,2.7);h+=(gu(p*7.3+9.)-.5)*.055*so(w,7.3);if(w<.09)h+=(gu(p*23.)-.5)*.02*so(w,23.);float r=so(w,7.);if(r>.01){float yr=smoothstep(.42,.66,gu(p*.33+20.));h+=sin(p.x*41.+gu(p*vec2(1.6,.8))*9.+p.y*2.)*.0065*r*yr;}
 float k=so(w,2.2)*smoothstep(.2,2.,abs(p.y))*smoothstep(13.,6.,abs(p.y-1.));if(k>.01){vec2 q=p*vec2(1.55,1.9),i=floor(q);float s=hx(i+3.);if(s<.34){vec2 e=fract(q)-.5-(vec2(hx(i+7.),hx(i+11.))-.5)*.5;float a=(hx(i+17.)-.5)*1.4;e=mat2(cos(a),sin(a),-sin(a),cos(a))*e;h-=.085*exp(-dot(e*vec2(5.2,10.),e*vec2(5.2,10.)))*k;}}return h;}
float ku1(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)-smoothstep(b-s,b+s,x);}
void main(){vec2 q=v*2.-1.;q.y-=tn.z;vec3 d=normalize(kf+kr*q.x*tn.x+ku*q.y*tn.y);float az=atan(d.z,d.x),el=d.y/length(d.xz);vec3 c;
 float bl=gu(vec2(az*3.+t*.006,el*7.))*.6+gu(vec2(az*8.-t*.01,el*19.+3.))*.28+gu(vec2(az*19.,el*41.))*.12;
 vec3 gok=mix(UF,vec3(.655,.668,.685),smoothstep(0.,.8,el));gok+=(bl-.5)*.13*smoothstep(.0,.25,el)+.05*exp(-abs(az+.9)*1.6-el*3.);
 float tp=.012+.020*gu(vec2(az*3.1+40.,1.))+.012*gu(vec2(az*9.,7.))+.105*exp(-pow((az+1.95)*2.3,2.))+.05*exp(-pow((az+.72)*3.6,2.))+.0035*gu(vec2(az*46.,3.));
 if(el>0.){c=gok;float s=smoothstep(tp+.0016,tp-.0016,el);float dk=.60+.10*gu(vec2(az*30.,el*160.))-.05*smoothstep(.0,1.,el/tp);dk-=.10*step(.62,gu(vec2(az*70.,el*300.)))*smoothstep(.35,.0,el/tp);c=mix(c,mix(vec3(dk),UF,.45),s);}
 else{float u=-gz.y/d.y;vec2 p=gz.xz+d.xz*u;float w=u/(-d.y)*tn.y*2./en.y*1.2;w=min(w,u*.02+.001);
  vec2 L=vec2(-.62,.50);float e=max(.05,w*1.6);float h=ku2(p,w),h2=ku2(p+L*e,w);float g=(h-h2)/e;
  float n1=gu(p*.085+2.)*.55+gu(p*.23+7.)*.30+gu(p*.61)*.15;float v2=.625+.20*(n1-.5)+.05*(gu(p*3.1)-.5)*so(w,3.1);v2+=clamp(g*.33,-.20,.17);v2+=(hx(floor(p*150.))-.5)*.07*so(w,90.);
  /* rüzgârın sürüklediği kum */float rz=gu(vec2(p.x*.42+t*4.6,p.y*2.3+sin(p.x*.5+t)*.3))*gu(vec2(p.x*1.4+t*7.,p.y*5.));v2+=.17*smoothstep(.34,.72,rz)*so(w,2.5);
  c=vec3(v2)*vec3(1.,.992,.975);
  /* uçağın gölgesi: yükseldikçe yumuşar */vec2 r=p-uc.xz-vec2(.16,-.30)*(uc.y+.6);float b=.16+uc.y*.34;float cs=cos(pit);float G=.46*ku1(r.x,-1.*cs,.98*cs,b)*ku1(r.y,-6.1,6.1,b*1.3);G+=.26*ku1(r.x,2.6*cs,3.4*cs,b)*ku1(r.y,-1.8,1.8,b*1.3);G+=.22*ku1(r.x,-1.2,2.8,b*1.6)*ku1(r.y,-.8,.8,b*1.4);G+=.10*ku1(r.x,-3.4,-2.7,b)*ku1(r.y,-.4,.4,b);c*=1.-min(G,.8)*uc.w/(1.+uc.y*.16);
  for(int i=0;i<7;i++){if(lk[i].z<=0.)continue;vec2 z=(p-lk[i].xy)/lk[i].zw;c*=1.-.52*exp(-dot(z,z)*1.6);}
  float ky=smoothstep(.34,.0,abs(p.y))*step(-14.2,p.x)*smoothstep(1.2,.4,p.x);c*=1.-.30*ky;
  c=mix(c,UF*.965,1.-exp(-u*u/52000.-u/900.));}
 o=vec4(film(c),1.);}`);
    this.N=300;this.kb=g.createBuffer();this.kv=g.createVertexArray();g.bindVertexArray(this.kv);g.bindBuffer(g.ARRAY_BUFFER,this.kb);g.bufferData(g.ARRAY_BUFFER,this.N*20,g.DYNAMIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,20,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,20,12);g.bindVertexArray(null);
    this.K=GL.prog(g,`layout(location=0)in vec3 a;layout(location=1)in vec2 k;uniform mat4 vp;uniform vec2 en;uniform float ty;out float f;void main(){gl_Position=vp*vec4(a,1.);gl_PointSize=clamp(k.x/(gl_Position.w*ty)*en.y*.5,1.,90.);f=k.y;}`,`in float f;out vec4 o;${FILM}void main(){float d=length(gl_PointCoord-.5)*2.;float a=f*smoothstep(1.,.15,d);o=vec4(film(vec3(.60,.595,.585))*a,a);}`)}
  boyut(m){if(this.yok||!this.g)return;this.dpr=tuval(this.c,m,1.75);this.W=this.c.width;this.H=this.c.height}
  sac(x,z,n,hiz,s=1){for(let i=0;i<n;i++){const a=R()*6.283,r=R();this.k.push({x:x+(R()-.5)*1.2*s,y:.05,z:z+(R()-.5)*3*s,vx:hiz*(.3+r)+Math.cos(a)*1.4,vy:(1+R()*3.6)*s,vz:Math.sin(a)*2.0,b:R()<.6?.05+R()*.07:.35+R()*.6,o:R()<.6?.8:.22,t:0,m:.6+R()*.9})}if(this.k.length>this.N)this.k.splice(0,this.k.length-this.N)}
  ciz(b,s){const g=this.g;if(!g||g.isContextLost()||!this.W)return;const o={W:this.W,H:this.H,t:s.t,film:1,dpr:this.dpr};g.viewport(0,0,this.W,this.H);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);
    const Y=this.Y,u=Y.u;g.useProgram(Y.p);g.bindVertexArray(this.vb);g.uniform2f(u.en,this.W,this.H);g.uniform1f(u.t,s.t);g.uniform1f(u.fl,1);g.uniform3fv(u.gz,b.g);g.uniform3fv(u.kr,b.r);g.uniform3fv(u.ku,b.u);g.uniform3fv(u.kf,b.f);g.uniform3f(u.tn,b.tx,b.ty,b.kay);g.uniform4f(u.uc,s.u.x,s.u.h,s.u.z||0,1);g.uniform1f(u.pit,s.u.a);
    const l=new Float32Array(28);(s.lk||[]).slice(0,7).forEach((q,i)=>l.set(q,i*4));g.uniform4fv(u.lk,l);g.drawArrays(g.TRIANGLES,0,3);
    const U=this.U;U.sec(b,o);U.koy('ray',M4.yer(0,0,0));U.koy('sehpa',M4.yer(-1.6,0,7.6));for(const f of s.by)U.koy(f.al?'al':'bayrak',M4.car(M4.yer(f.x,0,f.z,f.s||1),M4.dy(f.d||0)));if(s.ad)U.adam(s.ad);U.ucak(s.u,o);
    if(this.k.length){const d=new Float32Array(this.k.length*5);this.k.forEach((p,i)=>d.set([p.x,p.y,p.z,p.b*(1+p.t*1.5),p.o*kis(1-p.t/p.m)],i*5));g.useProgram(this.K.p);g.bindVertexArray(this.kv);g.bindBuffer(g.ARRAY_BUFFER,this.kb);g.bufferSubData(g.ARRAY_BUFFER,0,d);g.uniformMatrix4fv(this.K.u.vp,false,b.vp);g.uniform2f(this.K.u.en,this.W,this.H);g.uniform1f(this.K.u.ty,b.ty);g.uniform1f(this.K.u.t,s.t);g.uniform1f(this.K.u.fl,1);g.depthMask(false);g.drawArrays(g.POINTS,0,this.k.length);g.depthMask(true)}
    g.bindVertexArray(null)}
  kum(dt){for(const p of this.k){p.t+=dt;p.vy-=(p.b>.3?2.2:7.5)*dt;p.vx-=(p.vx+3.5)*dt*(p.b>.3?1.6:.6);p.x+=p.vx*dt;p.y=Math.max(.02,p.y+p.vy*dt);p.z+=p.vz*dt}this.k=this.k.filter(p=>p.t<p.m)}
}
/* uçuşun kuralları: gerçek Flyer gibi burnu kendiliğinden kaçar, dümen aşırı duyarlıdır */
class Fizik{constructor(){this.sifir()}
  sifir(){Object.assign(this,{hal:'hazir',t:0,ts:0,x:-6,h:0,w:0,a:0,q:0,s:1,e:0,ed:0,u:0,g1:0,g2:0,rol:0,rq:0,pat:0,iz:0,son:null,enh:0})}
  adim(dt,R=Math.random){const P=Fizik.P;this.ts+=dt;this.e+=(kis(this.ed,-1,1)-this.e)*Math.min(1,dt*14);
    if(this.hal==='ray'){this.u=Math.min(3.9,this.u+dt*1.75);this.x+=this.u*dt;this.a+=(kis(this.e*.04,-.01,.04)-this.a)*Math.min(1,dt*6);if(this.x>=0){this.x=0;this.hal='ucus';this.t=0;this.w=P.w0;this.h=.02;this.q=P.q0*(.8+R()*.4)}return}
    if(this.hal!=='ucus')return;
    this.t+=dt;const t=this.t,z=kis((t-1)/9)*P.gb+kis((t-12)/40)*P.gs,sq=Math.sqrt(dt);
    this.g1+=-this.g1*1.7*dt+z*P.g1*(R()+R()+R()-1.5)*2*sq;this.g2+=-this.g2*1.3*dt+z*P.g2*(R()+R()+R()-1.5)*2*sq;
    const gec=kis(t/.8);this.q+=(P.ku*this.a*gec*(.6+.4*kis(t/6))+P.ke*(.28+.72*kis(t/5))*this.e-P.kd*this.q+this.g1)*dt;this.a+=this.q*dt;
    this.s+=(P.ks*(1-this.s)-P.ka*this.a)*dt;
    let l=this.a;this.dus=l>P.st;if(this.dus)l=P.st-(l-P.st)*2.6-.12;
    this.w+=(P.kl*(l+P.kv*(this.s*this.s-1))-P.kw*this.w+this.g2-kis(this.h-3.4,0,9)*.9)*dt;this.h+=this.w*dt;this.enh=Math.max(this.enh,this.h);
    const hd=2.62+.0625*Math.min(t,60);this.u+=(hd*(1-.45*this.a)-this.u)*Math.min(1,dt*1.3);this.x+=this.u*dt;
    this.rq+=(-6*this.rol-1.1*this.rq+this.g2*.55)*dt;this.rol+=this.rq*dt;
    this.a=kis(this.a,-.75,.85);
    if(this.h<=0){this.h=0;this.hal='son';const sert=-this.w+Math.max(0,-this.a)*2.4+(this.a>.42?1:0);this.son={sert,yum:sert<1.15,dik:this.dus||this.a>.3,t:this.t,x:this.x}}}
}
Fizik.P={ku:1.55,ke:1.2,kd:1.95,kl:15,kw:2.1,kv:.22,ks:.7,ka:.75,st:.34,g1:.4,g2:.95,gb:1,gs:2.3,w0:.78,q0:.13};
