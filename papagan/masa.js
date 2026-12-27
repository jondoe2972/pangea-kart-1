'use strict';
/* Bardak oyununun sahnesi. Arkada gerçek papağan fotoğrafı, önde ahşap masa, emaye bardaklar ve tüylü ponponlar (WebGL2).
   Birim: bardak ağzının yarıçapı. x sağa, y yukarı, z izleyene doğru. */
const MASA_ORT=`
uniform vec4 cam;uniform vec3 cam2;
const float PI=3.14159265;const vec3 L=vec3(-.520,.735,-.436);
#define N 4
uniform vec4 bar[N],pon[N];uniform vec3 pr[N];uniform float zf;
const vec3 AL=vec3(.545,.0105,.0160);
vec4 izd(vec3 p){float z=cam.x-cam2.y*p.y-cam2.z*p.z,y=p.y*cam2.z-p.z*cam2.y,W=cam2.x,H=cam.w;return vec4(2.*cam.y*p.x/W,z*(1.-2.*cam.z/H)+2.*cam.y*y/H,z*1.0526-3.0790,z);}
vec3 goz(){return vec3(0.,cam2.y*cam.x,cam2.z*cam.x);}
/* bardağın gökten gelen ışığı kapatması (kosinüs ağırlıklı, kapalı biçim) */
float kap(vec2 p,vec4 b){float d=length(p-b.xz),r=.965,h=2.2,g=max(d-r,0.),a=asin(clamp(r/max(d,r),0.,1.))/PI,g2=g*g+.0006,s1=b.y*b.y/(b.y*b.y+g2),t=b.y+h,s2=t*t/(t*t+g2);return mix(a*(s2-s1),r*r/(r*r+b.y*b.y),1.-smoothstep(r-.10,r+.02,d));}
float kapP(vec3 p,vec4 b){vec3 o=b.xyz-p;float d2=dot(o,o),r=b.w;return r>.01?clamp(r*r*max(o.y,0.)/pow(max(d2,r*r),1.5),0.,1.):0.;}
/* pencereden gelen ana ışığın yumuşak gölgesi */
float gol(vec3 p,vec3 b,float y0,float y1,float R,float s){vec3 o=p-b;float t=max(0.,-dot(o.xz,L.xz)/dot(L.xz,L.xz)),y=clamp(o.y+L.y*t,y0,y1);vec3 a=vec3(0.,y,0.);t=dot(a-o,L);if(t<=0.)return 0.;float w=.05+t*s,d=length(o+L*t-a);return 1.-smoothstep(-w,w,d-R);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 srg(vec3 c){return pow(clamp(c,0.,1.),vec3(1./2.2));}
float h1(vec2 q){uvec2 u=uvec2(q);uint n=u.x*1597334677u^u.y*3812015801u;n=(n^(n>>15))*2654435769u;return float(n>>8)/16777216.;}
float gz1(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);i+=512.;return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
`;
const RENKLER=[['Yeşil',[.035,.330,.045]],['Mavi',[.012,.085,.560]],['Sarı',[.900,.500,.006]],['Beyaz',[.800,.790,.760]]];
class Masa{
  constructor(c){this.c=c;this.enc=2;this.iyi=0;this.B=[];this.P=[];this.D=10;this.odak=0;this.k={egim:0,don:0,bas:0,kirp:0,nef:0}}
  bardak(){const V=[],I=[],S=72,grup=(P,m)=>{const b=V.length/7,n=P.length;P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],c=P[Math.min(n-1,i+1)];let u=c[1]-a[1],v=a[0]-c[0];const l=Math.hypot(u,v)||1;u/=l;v/=l;if(m===2){u=-u;v=-v}for(let k=0;k<=S;k++){const f=k/S*Math.PI*2,x=Math.cos(f),z=Math.sin(f);V.push(p[0]*x,p[1],p[0]*z,u*x,v,u*z,m)}});for(let i=0;i<n-1;i++)for(let k=0;k<S;k++){const q=b+i*(S+1)+k,r=q+S+1;I.push(q,r,q+1,q+1,r,r+1)}};
    const d=[];for(let i=0;i<=14;i++){const t=i/14;d.push([.985-.17*t+.014*Math.sin(Math.PI*t),.09+1.95*t])}for(let i=1;i<=9;i++){const a=i/9*Math.PI/2;d.push([.655+.16*Math.cos(a),2.04+.15*Math.sin(a)])}
    for(const p of[[.63,2.19],[.60,2.188],[.575,2.176],[.555,2.160],[.53,2.150],[.50,2.147],[.3,2.146],[.0,2.146]])d.push(p);grup(d,0);
    const r=[];for(let i=0;i<=16;i++){const a=(-1.1+i/16*2.2)*Math.PI;r.push([.982+.050*Math.cos(a),.052+.052*Math.sin(a)])}grup(r,1);
    const c=[];for(let i=0;i<=12;i++){const t=i/12;c.push([.945-.17*t,.075+1.90*t])}for(let i=1;i<=6;i++){const a=i/6*Math.PI/2;c.push([.665+.11*Math.cos(a),1.975+.09*Math.sin(a)])}c.push([.3,2.065],[0,2.065]);grup(c,2);return[new Float32Array(V),new Uint16Array(I)]}
  async kur(yol){const g=this.g=GL.ac(this.c,{alpha:false,antialias:true,depth:true});if(!g)return 0;
    const[bg,ah,pn]=await Promise.all(['masa','ahsap','ponpon'].map(a=>GL.yuk(yol+a+'.webp')));
    this.bo=[bg.naturalWidth,bg.naturalHeight];this.tb=GL.doku(g,bg,{mip:1});this.ta=GL.doku(g,ah,{mip:1,tekrar:1});g.bindTexture(g.TEXTURE_2D,this.ta);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);this.tp=GL.doku(g,pn,{mip:1});
    /* bulanık arka plan (alan derinliği ve masadaki yansıma) */
    const bw=300,bh=Math.round(300*this.bo[1]/this.bo[0]),fb=()=>{const t=GL.doku(g,null);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,bw,bh,0,g.RGBA,g.UNSIGNED_BYTE,null);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return[t,f]};
    const F=[fb(),fb(),fb()],bp=GL.prog(g,GL.tam,'in vec2 v;uniform sampler2D a;uniform vec2 d;out vec4 o;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-8;i<=8;i++){float k=exp(-float(i*i)/24.);s+=texture(a,v+d*float(i))*k;w+=k;}o=s/w;}'),va=this.v0=g.createVertexArray();
    g.bindVertexArray(va);g.useProgram(bp.p);g.viewport(0,0,bw,bh);g.disable(g.DEPTH_TEST);const gec=(t,f,x,y)=>{g.bindFramebuffer(g.FRAMEBUFFER,f);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(bp.u.a,0);g.uniform2f(bp.u.d,x,y);g.drawArrays(g.TRIANGLES,0,3)};
    gec(this.tb,F[0][1],.55/bw,0);gec(F[0][0],F[1][1],0,.55/bh);this.t1=F[1][0];gec(F[1][0],F[0][1],2.6/bw,0);gec(F[0][0],F[2][1],0,2.6/bh);this.t2=F[2][0];g.bindFramebuffer(g.FRAMEBUFFER,null);
    /* arka plan: baş yumuşakça döner, göz kırpar */
    this.pA=GL.prog(g,'uniform vec4 ck;uniform vec2 en;out vec2 v;out vec2 e;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);e=vec2(q.x,1.-q.y);v=vec2(.5+(e.x*en.x-ck.x)/ck.z,ck.y+(e.y*en.y-ck.w)/(ck.z*1.53));gl_Position=vec4(q*2.-1.,.9999,1.);}',
     `in vec2 v;in vec2 e;uniform sampler2D a,b1;uniform vec4 hr;uniform float od,kr,nf;out vec4 o;float h1(vec2 q){uvec2 u=uvec2(q);uint n=u.x*1597334677u^u.y*3812015801u;n=(n^(n>>15))*2654435769u;return float(n>>8)/16777216.;}
     void main(){vec2 p=vec2(v.x,v.y*1.53);const vec2 C=vec2(.526,.935),B=vec2(.530,1.13);
      vec2 q=(p-C)/vec2(.215,.245);float w=1.-smoothstep(.62,1.42,length(q));vec2 r=(p-C)/vec2(.185,.215);float z=sqrt(max(0.,1.-dot(r,r)));z+=.55*exp(-dot((p-vec2(.533,1.05))/vec2(.05,.09),(p-vec2(.533,1.05))/vec2(.05,.09)));
      float c=cos(hr.x*w),s=sin(hr.x*w);vec2 d=p-B;d=vec2(c*d.x+s*d.y,-s*d.x+c*d.y)+B-p;d-=vec2(hr.y,hr.z)*(w*(.35+z));
      float ng=1.-smoothstep(.0,.30,abs(p.x-.52));d.y+=nf*ng*smoothstep(1.12,1.34,p.y);p+=d;
      vec2 u=vec2(p.x,p.y/1.53);vec3 x=mix(texture(a,u).rgb,texture(b1,u).rgb,od);
      for(int i=0;i<2;i++){vec2 E=i==0?vec2(.4217,.8738):vec2(.6300,.8653);vec2 k=(p-E)/(i==0?vec2(.0112,.0172):vec2(.0114,.0192));float g=1.-smoothstep(.86,1.10,length(k)),y=k.y-1.15+2.35*kr;vec3 lr=(i==0?vec3(.885,.875,.885):vec3(.585,.570,.595))*(.97-.06*k.y);x=mix(x,mix(lr,vec3(.25,.25,.27),exp(-pow((y-.06)/.10,2.))*.65),g*smoothstep(-.05,.10,y)*step(.001,kr));}
      x+=(h1(gl_FragCoord.xy)-.5)*.010;o=vec4(x,1.);}`);
    /* masa */
    this.pM=GL.prog(g,MASA_ORT+'out vec3 w;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);w=vec3((q.x-.5)*46.,0.,mix(zf,8.6,q.y));gl_Position=izd(w);}',
     MASA_ORT+`in vec3 w;uniform sampler2D ah,b2;uniform vec4 bz;out vec4 o;
     void main(){vec3 V=normalize(goz()-w),al=lin(texture(ah,vec2(w.x*.052+.31,w.z*.112+.18)).rgb);
      float oc=1.,g=1.;vec3 yan=vec3(0.);
      for(int i=0;i<N;i++){if(bar[i].w>.5){float k=kap(w.xz,bar[i]);oc*=1.-min(k*1.25,1.);yan+=AL*k*.34;g*=1.-gol(w,bar[i].xyz,.22,1.42,.86,.19);}
       if(pon[i].w>.01){float k=kapP(w,pon[i]);oc*=1.-k*.94;yan+=pr[i]*k*(1.-k*.75)*1.05;g*=1.-gol(w,pon[i].xyz,0.,.001,pon[i].w*.93,.20)*.92;}}
      vec3 E=vec3(.560,.585,.615)*oc+vec3(.560,.530,.490)*g+yan;vec3 c=al*E;
      /* saten cila: arkadaki aydınlık, papağan ve bardaklar hafifçe yansır */
      vec3 R=reflect(-V,vec3(0.,1.,0.));float F=.04+.96*pow(1.-V.y,5.);float t=(bz.z-w.z)/R.z;vec3 q=w+R*t;vec2 u=vec2(.5+q.x/bz.x,bz.y-q.y/(bz.x*1.53));vec3 rf=lin(texture(b2,u).rgb)*1.05;
      for(int i=0;i<N;i++)if(bar[i].w>.5){vec2 a=w.xz-bar[i].xz;float rr=dot(R.xz,R.xz),t0=-dot(a,R.xz)/rr;if(t0>0.){float dl=length(a+R.xz*t0),rd=.90,t1=t0-sqrt(max(rd*rd-dl*dl,0.)/rr),y=R.y*t1-bar[i].y,s=.05+.10*max(y,0.);float k=(1.-smoothstep(rd-s,rd+s,dl))*smoothstep(-.06,.08,y)*(1.-smoothstep(2.1-s,2.1+s,y));float sx=(a.x+R.x*t1)/rd;rf=mix(rf,AL*(.62-.30*sx)+vec3(.02),k);}}
      c+=rf*F*.80*mix(.55,1.,oc);
      /* arka kenar */
      float kn=smoothstep(zf+.16,zf,w.z);c*=1.-.10*kn;c+=vec3(.10)*exp(-pow((w.z-zf-.07)/.035,2.));
      c*=1.-.16*smoothstep(3.5,8.,w.z);vec3 s=srg(c);s+=(h1(gl_FragCoord.xy)-.5)*.010;o=vec4(s,1.);}`);
    /* bardak */
    this.pB=GL.prog(g,'layout(location=0) in vec3 a;layout(location=1) in vec3 n0;layout(location=2) in float m;'+MASA_ORT+'uniform vec4 k0;uniform float ez;out vec3 w,n,ob;out float mt;void main(){float c=cos(ez),s=sin(ez);mat3 Z=mat3(c,s,0.,-s,c,0.,0.,0.,1.);c=cos(k0.w);s=sin(k0.w);mat3 M=mat3(1.,0.,0.,0.,c,s,0.,-s,c)*Z;w=M*a+k0.xyz;n=M*n0;ob=a;mt=m;gl_Position=izd(w);}',
     MASA_ORT+`in vec3 w,n,ob;in float mt;uniform int ben;uniform sampler2D b2;uniform vec4 bz;uniform float yuk;out vec4 o;
     /* odanın ışığı: arkada aydınlık bahçe, solda önde pencere */
     vec3 oda(vec3 d,float pz){vec3 c=mix(vec3(.60,.62,.64),vec3(.80,.84,.88),smoothstep(0.,.9,d.y));if(d.z<0.){float t=(bz.z-w.z)/min(d.z,-.12);vec3 q=w+d*t;vec2 u=vec2(.5+q.x/(bz.x*1.6),bz.y-q.y/(bz.x*1.53));c=mix(c,lin(texture(b2,clamp(u,.02,.98)).rgb)*1.15,smoothstep(0.,.35,-d.z)*(1.-smoothstep(.5,.95,d.y)));}
      c*=mix(1.,.42,smoothstep(-.15,.55,d.z));vec3 al=vec3(.44,.43,.415);c=mix(al*.80,c,smoothstep(-.05,.07,d.y));return c;}
     float pen(vec3 r,vec3 Y,vec2 e,float s,float ci){vec3 X=normalize(cross(vec3(0.,1.,0.),Y)),U=cross(Y,X);float k=dot(r,Y);if(k<.05)return 0.;vec2 q=vec2(dot(r,X),dot(r,U))/k,a=abs(q);float f=(1.-smoothstep(e.x-s,e.x+s,a.x))*(1.-smoothstep(e.y-s,e.y+s,a.y));float cb=min(smoothstep(.012,.012+s*1.5,a.x),smoothstep(.012,.012+s*1.5,abs(a.y-e.y*.34)));return f*mix(1.,cb,ci);}
     void main(){vec3 V=normalize(goz()-w),nn=normalize(n);{float a=atan(ob.z,ob.x)*1.9+float(ben)*7.;vec2 q=vec2(a*2.2,ob.y*1.7);nn=normalize(nn+vec3(gz1(q)-.5,gz1(q+31.)-.5,gz1(q+67.)-.5)*.050);}if(dot(nn,V)<0.)nn=-nn;vec3 R=reflect(-V,nn);float nv=max(dot(nn,V),0.);
      float oc=1.,g=1.;vec3 yan=vec3(0.),yr=vec3(0.);float yk=0.;
      for(int i=0;i<N;i++){if(i!=ben&&bar[i].w>.5){vec2 a=bar[i].xz-w.xz;float d=length(a),h=1.-smoothstep(1.7,2.7,abs(w.y-bar[i].y-1.1));float k=max(dot(nn.xz,a/d),0.)*clamp(.92/(d*d),0.,1.)*.95*h;oc*=1.-k;yan+=AL*k*.42;g*=1.-gol(w,bar[i].xyz,.22,1.42,.84,.19);
        /* yan bardağın parlak yüzeydeki yansıması */
        vec2 e=w.xz-bar[i].xz;float rr=dot(R.xz,R.xz)+1e-4,t0=-dot(e,R.xz)/rr;if(t0>0.){float dl=length(e+R.xz*t0),t1=t0-sqrt(max(.80-dl*dl,0.)/rr),y=w.y+R.y*t1-bar[i].y;float kk=(1.-smoothstep(.80,1.02,dl))*smoothstep(-.1,.12,y)*(1.-smoothstep(1.9,2.4,y));yr=mix(yr,AL*.60+vec3(.015),kk);yk=max(yk,kk);}}
       if(pon[i].w>.01){vec3 a=pon[i].xyz-w;float d2=dot(a,a);float k=max(dot(nn,a)/sqrt(d2),0.)*pon[i].w*pon[i].w/max(d2,.36);yan+=pr[i]*k*(mt>1.5?1.35:.55);}}
      float yz=clamp(w.y,0.,3.);
      if(mt>1.5){/* içi beyaz emaye */
        float ic=1.-clamp(ob.y/2.06,0.,1.);float a=mix(.16,.78,pow(ic,1.25));vec3 c=vec3(.80,.79,.77)*(vec3(.60,.61,.62)*a+vec3(.20,.19,.18)*a*max(-nn.y+.35,0.)+yan);float F=.04+.5*pow(1.-nv,5.);c+=vec3(.42)*F*a;o=vec4(srg(c),1.);return;}
      float sk=.5+.5*nn.y;vec3 E=mix(vec3(.225,.215,.205)*mix(.35,1.,smoothstep(0.,1.5,yz)),vec3(.600,.625,.655),sk*sk*(3.-2.*sk));
      const vec3 Yo=vec3(-.690,.420,.590);E+=vec3(.42,.41,.40)*max(dot(nn,Yo)*.85+.15,0.);E*=oc;float nl=max(dot(nn,L)*.9+.1,0.);E+=vec3(.95,.90,.84)*nl*g;E+=yan*.9;
      vec3 A=mt>.5?vec3(.0115,.012,.014):AL;vec3 c=A*E*1.12;
      float F=.045+.80*pow(1.-nv,5.);vec3 rf=oda(R,.1);rf=mix(rf,yr,yk);rf*=mix(.35,1.,smoothstep(-.05,.5,yz+R.y*.8));
      c+=rf*F;
      float p1=pen(R,Yo,vec2(.30,.46),.045,1.);float p2=pen(R,vec3(.80,.36,.48),vec2(.10,.50),.07,0.);float p3=pen(R,vec3(-.42,.66,-.62),vec2(.55,.40),.12,0.);
      c+=vec3(1.,.99,.97)*(p1*.40+p2*.085+p3*.34)*(.72+F*2.)*mix(.7,1.,oc);
      if(mt<.5)c*=1.-.45*smoothstep(.145,.095,ob.y);
      vec3 s=srg(c);s+=(h1(gl_FragCoord.xy)-.5)*.008;o=vec4(s,1.);}`);
    /* ponpon: gerçek liflerle önceden hesaplanmış doku, ışığı burada düşer */
    this.pP=GL.prog(g,MASA_ORT+'uniform vec4 pz;uniform vec3 pd;out vec2 v,q0;out vec3 w;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;q0=q;float c=cos(pd.x),s=sin(pd.x);v=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*.5+.5;vec3 U=vec3(0.,cam2.z,-cam2.y);w=pz.xyz+(vec3(1.,0.,0.)*q.x*pd.y+U*q.y*pd.z)*pz.w*1.2346;gl_Position=izd(w);}',
     MASA_ORT+`in vec2 v,q0;in vec3 w;uniform sampler2D pt;uniform vec3 rn;uniform vec4 pz;uniform float al;out vec4 o;
     void main(){vec4 t=texture(pt,v);if(t.a<.004)discard;vec2 q=q0*1.2346;float r2=min(dot(q,q),1.),z=sqrt(1.-r2);vec3 U=vec3(0.,cam2.z,-cam2.y),Z=vec3(0.,cam2.y,cam2.z);vec3 n=vec3(q.x,0.,0.)+U*q.y+Z*z;
      float oc=1.,g=1.;for(int i=0;i<N;i++)if(bar[i].w>.5){float d=length(w.xz-bar[i].xz);oc*=1.-.62*(1.-smoothstep(.5,1.5,d))*(1.-smoothstep(.2,2.7,bar[i].y-w.y))*step(w.y,bar[i].y+1.);g*=1.-gol(w+n*.05,bar[i].xyz,.22,1.42,.84,.19)*.75;}
      float s=pow(t.r*1.25,1.7);float sk=.5+.5*n.y;vec3 E=mix(vec3(.30,.29,.28),vec3(.70,.72,.75),sk)*oc+vec3(.78,.74,.69)*max(dot(n,L)*.62+.38,0.)*g+vec3(.26)*max(dot(n,vec3(-.690,.420,.590)),0.);
      E*=mix(.52,1.,smoothstep(-1.,-.05,n.y));
      vec3 c=rn*E*s*1.15;float k=pow(1.-z,2.);c+=rn*k*.20*(.5+sk);c+=(vec3(.9)-rn)*max(s*dot(E,vec3(.333))-.70,0.)*.24;
      float a=t.a*al;o=vec4(srg(c)*a,a);}`);
    const[V,I]=this.bardak();this.vb=g.createVertexArray();g.bindVertexArray(this.vb);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);[[0,3,0],[1,3,12],[2,1,24]].forEach(([a,n,o])=>{g.enableVertexAttribArray(a);g.vertexAttribPointer(a,n,g.FLOAT,false,28,o)});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);this.ni=I.length;g.bindVertexArray(null);
    this.c.addEventListener('webglcontextlost',()=>{this.iyi=0});this.iyi=1;return 1}
  /* yerleşim: yb sıranın masadaki y'si, yh papağanın başının tepesi (piksel) */
  boyut(M,yb,yh){this.W=M.W;this.H=M.H;this.yb=yb;this.yh=yh;const o=Math.min(devicePixelRatio||1,this.enc);const w=Math.round(M.W*o),h=Math.round(M.H*o);if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h}
    this.f=M.W*1.44;this.ac=.43;this.zf=-5.6}
  /* n bardak için kameranın uzaklığı */
  uzak(n){const W=this.W,k=n<3?Math.min(W*.150,62):n<4?(W-30)/7.55:(W-26)/9.95;return this.f/Math.min(k,this.H*.085)}
  iz(x,y,z){const s=Math.sin(this.ac),c=Math.cos(this.ac),Z=this.D-s*y-c*z;return[this.W/2+this.f*x/Z,this.yb-this.f*(y*c-z*s)/Z,this.f/Z]}
  /* dokunulan bardak */
  bul(x,y){let e=-1,m=1e9;this.B.forEach((b,i)=>{if(b.gz)return;const[a,q,k]=this.iz(b.x,b.y+1.05,b.z),d=Math.max(Math.abs(x-a)/(k*1.24),Math.abs(y-q)/(k*1.62));if(d<1&&d<m){m=d;e=i}});return e}
  ciz(t){if(!this.iyi)return;const g=this.g,{W,H,D,f}=this,s=Math.sin(this.ac),c=Math.cos(this.ac);if(g.isContextLost()){this.iyi=0;return}
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    const bar=new Float32Array(16),pon=new Float32Array(16),pr=new Float32Array(12);for(let i=0;i<4;i++){const b=this.B[i],p=this.P[i];if(b&&!b.gz)bar.set([b.x,b.y+Math.abs(Math.sin(b.ex||0))*.5,b.z,1],i*4);if(p&&!p.gz)pon.set([p.x,p.y,p.z,p.r*(p.s??1)],i*4),pr.set(RENKLER[p.n][1],i*3)}
    const doku=(n,t)=>{g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,t)},ort=u=>{u.cam&&g.uniform4f(u.cam,D,f,this.yb,H);u.cam2&&g.uniform3f(u.cam2,W,s,c);u.bar&&g.uniform4fv(u.bar,bar);u.pon&&g.uniform4fv(u.pon,pon);u.pr&&g.uniform3fv(u.pr,pr);u.zf&&g.uniform1f(u.zf,this.zf)};
    doku(0,this.tb);doku(1,this.t1);doku(2,this.t2);doku(3,this.ta);doku(4,this.tp);
    /* papağan */
    const D0=this.uzak(2),ye=this.iz(0,0,this.zf)[1],pw=W*1.12*(D0+9)/(D+9)*1.16,ph=pw*1.53,va=.488+(ye-this.yh)/ph;this.ye=ye;const K=this.k;
    g.disable(g.DEPTH_TEST);g.useProgram(this.pA.p);let u=this.pA.u;g.bindVertexArray(this.v0);g.uniform4f(u.ck,W/2-pw*.026,va,pw,ye);g.uniform2f(u.en,W,H);g.uniform1i(u.a,0);g.uniform1i(u.b1,1);g.uniform1f(u.od,kis(this.odak));g.uniform4f(u.hr,K.egim,K.don*.030,K.bas*.024,0);g.uniform1f(u.kr,K.kirp);g.uniform1f(u.nf,K.nef*.0035);g.drawArrays(g.TRIANGLES,0,3);
    /* yansımalar için arka plan düzlemi */
    const zb=-8.6,Zb=D-c*zb,bz=[pw*Zb/f,va,zb];
    g.enable(g.DEPTH_TEST);g.depthMask(true);g.useProgram(this.pM.p);u=this.pM.u;ort(u);g.uniform1i(u.ah,3);g.uniform1i(u.b2,2);g.uniform4f(u.bz,...bz,0);g.drawArrays(g.TRIANGLE_STRIP,0,4);
    g.useProgram(this.pB.p);u=this.pB.u;ort(u);g.uniform1i(u.b2,2);g.uniform4f(u.bz,...bz,0);g.bindVertexArray(this.vb);this.B.forEach((b,i)=>{if(b.gz||b.y>9)return;g.uniform1i(u.ben,i);g.uniform4f(u.k0,b.x,b.y,b.z,b.ex||0);g.uniform1f(u.ez,b.ez||0);u.yuk&&g.uniform1f(u.yuk,b.y);g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_SHORT,0)});
    g.bindVertexArray(this.v0);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);g.useProgram(this.pP.p);u=this.pP.u;ort(u);g.uniform1i(u.pt,4);[...this.P].filter(p=>p&&!p.gz).sort((a,b)=>a.z-b.z).forEach(p=>{g.uniform4f(u.pz,p.x,p.y,p.z,p.r*(p.s??1));g.uniform3f(u.pd,p.a||0,p.ex||1,p.ey||1);g.uniform3f(u.rn,...RENKLER[p.n][1]);g.uniform1f(u.al,p.al??1);g.drawArrays(g.TRIANGLE_STRIP,0,4)});g.depthMask(true);g.disable(g.BLEND);g.bindVertexArray(null)}
}
