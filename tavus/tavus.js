/* tavus.js: Yelpaze (tüy tüy açılan kuyruk) · Kapak (ışıkta parlayan fotoğraf) · Tuy (tek tüy, kafes aralığı ve arkadan ışık) */
'use strict';
const TAM_V=GL.tam.replace('v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)','vec2 k=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(k.x,1.-k.y)').replace('v*2.-1.','k*2.-1.');
const RENK=`vec3 don(vec3 c,float a){const vec3 k=vec3(.57735);float s=sin(a),q=cos(a);return max(vec3(0.),c*q+cross(k,c)*s+k*dot(k,c)*(1.-q));}float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
`;
const TD={};const tavRes=u=>TD[u]||(TD[u]=GL.yuk('tavus/'+u));
/* göz sıraları: içten dışa 150 göz */
const SIRA=[7,10,13,15,17,19,21,23,25],AMAX=1.93;
class Yelpaze{
  constructor(c){this.c=c;this.q=0;this.v=0;this.Q=0;this.tit=0;this.L=[.5,.25];this.l=[.5,.25];this.n=0;this.F=[];const R1=i=>{const s=Math.sin(i*127.1+3)*43758.5453;return s-Math.floor(s)};
    /* yelpaze boyunca eşit aralık: üstte tüyler uzun, orada daha çok tüy var */const AC=[0];for(let i=1;i<=200;i++){const a=(i-.5)/200*AMAX,co=Math.max(0,Math.cos(a));AC.push(AC[i-1]+Math.pow(1/Math.hypot(co>0?Math.sin(a):1,co/1.42),.8))}const ESIT=u=>{const h=Math.abs(u)*AC[200];let i=0;while(i<199&&AC[i+1]<h)i++;return Math.sign(u)*(i+(h-AC[i])/(AC[i+1]-AC[i]))/200*AMAX};
    /* çatal uçlar en arkada, sonra dış sıradan içe */
    for(let i=0;i<34;i++){const u=(i+.5)/34*2-1;this.F.push({a:ESIT(u*.985),r:.985+.05*R1(i),w:.17,k:1,h:R1(i+90),g:1})}
    for(let j=SIRA.length-1;j>=0;j--){const n=SIRA[j],ro=.30+.68*Math.pow(j/8,.93);const L=[];for(let i=0;i<n;i++){const u=(i+.5+(j%2?.24:-.24))/n*2-1;L.push({a:ESIT(kis(u,-.985,.985))+(R1(i*7+j*31)-.5)*.04,r:ro*(1+(R1(i*3+j*17)-.5)*.07),w:.088+.080*ro,k:0,h:R1(i*13+j*5),g:j/8})}L.sort((a,b)=>Math.abs(b.a)-Math.abs(a.a)||0);this.F.push(...L)}
    this.F.forEach(f=>{f.t=-9;f.o=0});this.D=new Float32Array(this.F.length*8)}
  async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}
    const[T,U,G]=await Promise.all([tavRes('tuy.avif'),tavRes('uc.avif'),tavRes('govde.avif')]);
    this.T=GL.doku(g,T,{mip:1,alfa:1});this.U=GL.doku(g,U,{mip:1,alfa:1});this.G=GL.doku(g,G,{mip:1,alfa:1});this.gw=G.width;this.gh=G.height;
    this.Z=GL.prog(g,TAM_V,RENK+`in vec2 v;out vec4 o;uniform vec2 en,pv,isik,R;uniform float aci,boy,zem,t,ka;void main(){vec2 p=v*en;float W=en.x;
 float bw=min(W,en.y*.62)/12.;float X=(p.x-W*.5)/bw+.35;float id=floor(X),f=fract(X);float g=.86+.14*h1(vec2(id,2.));g*=.96+.08*gu(vec2(p.x*.35,p.y*.012+id*9.));g*=1.-.55*exp(-pow((f-.5)*2.,2.)*0.)*smoothstep(.055,.0,min(f,1.-f));g*=1.+.12*smoothstep(.09,.055,f)*smoothstep(.03,.055,f);
 vec3 duv=vec3(.60,.045,.27)*g;float dl=length((p-isik)/vec2(R.x*1.9,R.x*2.1));duv*=.30+.86*exp(-dl*dl*1.1);
 vec2 e=p-pv-vec2(R.x*.06,R.x*.12);float th=atan(e.x,-e.y);float rr=length(e/vec2(R.x,mix(R.x,R.y*boy,step(e.y,0.))));float go=smoothstep(1.16,.72,rr)*smoothstep(aci+.22,aci-.12,abs(th))*(1.-ka)*(1.-ka)*(1.-ka);duv*=1.-.62*go;
 float zy=(p.y-zem)/(en.y*.25);vec3 yer=vec3(.36,.018,.155)*(1.05-.72*clamp(zy,0.,1.));yer*=.55+.6*exp(-pow((p.x-mix(W*.5,isik.x,.4))/(R.x*1.7),2.));yer+=vec3(.55,.08,.27)*exp(-max(zy,0.)*70.)*.35;
 vec2 s=(p-vec2(pv.x+R.x*.06,zem+R.x*.075))/vec2(R.x*.50,R.x*.075);yer*=1.-.70*exp(-dot(s,s)*1.6);vec2 s2=(p-vec2(pv.x,zem+R.x*.20))/vec2(R.x*(.25+.75*min(aci,1.6)/1.6),R.x*.24);yer*=1.-.42*exp(-dot(s2,s2)*1.4);
 vec3 c=mix(duv,yer,smoothstep(-.7,.7,p.y-zem));c+=(h1(p+t)-.5)*.012;o=vec4(c,1.);}`);
    this.P=GL.prog(g,`layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform vec2 en,pv,R;uniform float t,tit,boy,ka;out vec2 u;out vec2 yn;out vec2 px;out vec4 w;
void main(){const int N=13;int q=gl_VertexID/6,c=gl_VertexID%6;int Y=q+((c==2||c==4||c==5)?1:0);float e=(c==1||c==2||c==4)?1.:0.;
 float W=b.x;float ef=a.z>.5?W:W*1.20;float L=a.y;float s,vv;/* s: 0 uç, 1 kök (piksel) */
 if(Y<=3){float f=float(Y)/3.;s=f*ef;vv=a.z>.5?f:f*.33;}else{float f=float(Y-3)/float(N-3);s=mix(ef,L,f);vv=a.z>.5?1.+f:mix(.33,.965,f);}
 float r=max(L-s,0.);float k=r/L;float th=a.x+.10*sin(a.x)*k*k*k*(1.-ka)+ka*.24*k*k;vec2 d=vec2(sin(th),-cos(th));vec2 y0=vec2(sin(a.x),-cos(a.x));
 /* titreşim: kök ve göz sabit kalır, aradaki dallar oynar */
 float goz=(L-ef*.62)/L;float ti=tit*sin(t*157.1+a.w*6.283+k*9.)*sin(clamp(k/goz,0.,1.4)*3.1416)*W*.17;
 vec2 yan=vec2(-d.y,d.x);float dar=mix(.42,1.,smoothstep(0.,.35,k));vec2 p=d*r;p+=yan*((e-.5)*W*dar+ti);p+=pv+vec2(-.02,.13)*R.x*ka;
 u=vec2(e,vv);yn=d;px=p;w=vec4(a.z,b.y,b.z,k);gl_Position=vec4(p.x/en.x*2.-1.,1.-p.y/en.y*2.,0.,1.);}`,
RENK+`in vec2 u,yn,px;in vec4 w;out vec4 o;uniform sampler2D T,U;uniform vec2 isik,R;void main(){vec4 c;float A;vec2 gx=dFdx(u),gy=dFdy(u);
 if(w.x>.5){if(u.y<1.)c=texture(U,u);else{c=texture(T,vec2(u.x,.36+(u.y-1.)*.6));}}else c=texture(T,u,-.6);A=c.a;float gol=w.x>.5?0.:textureLod(T,u+vec2(-.02,-.004),4.6).a*.62;
 vec3 k=c.rgb/max(A,.02);vec3 l=normalize(vec3(isik-px,R.x*.62));/* iki yandaki dalların yönü */float cs=.7518,sn=.6594;vec2 b1=mat2(cs,sn,-sn,cs)*yn,b2=mat2(cs,-sn,sn,cs)*yn;float d1=dot(b1,l.xy),d2=dot(b2,l.xy);float sg=smoothstep(.36,.64,u.x);float sp=mix(pow(max(0.,1.-d2*d2),3.),pow(max(0.,1.-d1*d1),3.),mix(.5,sg,.78));float uz=length(isik-px)/R.x;float f=1.35/(1.+uz*uz*.55);
 if(w.x>.5&&u.y>1.)A*=smoothstep(1.02,1.25,u.y)*smoothstep(.5,.2,abs(u.x-.5));float mx=max(k.r,max(k.g,k.b)),mn=min(k.r,min(k.g,k.b)),st=(mx-mn)/max(mx,.01);
 k=mix(k,don(k,(sp-.55)*.75+(w.y-.5)*.22),smoothstep(.1,.5,st));float goz=smoothstep(.36,.27,u.y)*(1.-w.x);
 float gain=mix(.42+.75*sp,.72+.72*sp,goz)*f*(.84+.3*w.y);gain*=mix(.50,1.,max(goz,smoothstep(.45,1.,w.w)));if(w.x>.5){gain=(.30+.62*sp)*f;k*=vec3(1.05,.86,.80);}
 k*=gain;k+=k*k*sp*f*.7*st;k+=vec3(.35,.95,.75)*w.z*.35*goz*mx;k=mix(k,vec3(dot(k,vec3(.33))),-.16);k=max(k,0.);k=k/(1.+max(k-.75,0.)*.6);
 float al=A+gol*(1.-A);o=vec4(k*A,al);}`);
    this.B=GL.prog(g,`uniform vec4 kt;uniform vec2 en;uniform float t;out vec2 u;out vec2 px;void main(){int c=gl_VertexID;vec2 k=vec2((c==1||c==2||c==4)?1.:0.,(c==2||c==4||c==5)?1.:0.);u=k;vec2 p=kt.xy+k*kt.zw;px=p;gl_Position=vec4(p.x/en.x*2.-1.,1.-p.y/en.y*2.,0.,1.);}`,
RENK+`in vec2 u,px;out vec4 o;uniform sampler2D T;uniform vec2 isik,R;uniform float t,bas;void main(){vec2 q=u;float ba=smoothstep(.36,.05,q.y);q.x+=.010*bas*ba*ba;q.x+=.0025*sin(t*1.3)*ba;vec4 c=texture(T,q,-.5);vec3 k=c.rgb/max(c.a,.02);float uz=length(isik-px)/R.x;float f=min(1.32/(1.+uz*uz*.42),1.08);float mavi=smoothstep(.12,.4,k.b-k.r);float yon=dot(normalize(vec3(isik-px,R.x*.6)),normalize(vec3((u.x-.6)*3.2,-.25,1.)));k=mix(k,don(k,(yon-.72)*-.75),mavi);float yes=smoothstep(.0,.12,k.g-k.b)*smoothstep(.47,.44,u.y*1.);k*=mix(vec3(1.),vec3(.92,1.02,.80),yes);k*=f*1.12*mix(.92,.58+.62*yon,mavi);k+=k*k*mavi*.5*yon;k*=1.-.35*smoothstep(.70,1.,u.y);o=vec4(k,1.)*c.a;}`);
    this.va=g.createVertexArray();this.vo=g.createVertexArray();g.bindVertexArray(this.va);this.bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.bufferData(g.ARRAY_BUFFER,this.D.byteLength,g.DYNAMIC_DRAW);for(const i of[0,1]){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,i*16);g.vertexAttribDivisor(i,1)}g.bindVertexArray(null);this.c.addEventListener('webglcontextlost',e=>e.preventDefault())}
  get iyi(){return this.g&&this.T&&!this.g.isContextLost()}
  /* yavaş telefonda çözünürlüğü düşür */hizla(dt,m){this.ot=(this.ot??16)*.96+dt*1000*.04;this.ks=(this.ks||0)+1;if(this.ks>70&&this.ot>25&&(this.ez||2)>1.2){this.ez=(this.ez||2)-.4;this.ks=0;this.ot=16;this.boyut(m)}}
  boyut(m){this.o=tuval(this.c,m,this.ez||2);const W=this.W=m.W,H=this.H=m.H;const Rx=this.Rx=Math.min(W*.462,H*.292);this.Ry=Math.min(Rx*1.42,H*.375);this.bh=Rx*1.28;this.zem=Math.min(H*.80,H-96);this.pv=[W*.5-Rx*.03,this.zem+Rx*.07-this.bh*.446]}
  /* açıklık: 0 kapalı, 1 tam açık */
  yuru(t,dt,sesli){const w=7.5;dt=Math.min(dt,.05);this.v+=((this.Q-this.q)*w*w-2*w*this.v)*dt;this.q+=this.v*dt;if(this.q<0){this.q=0;this.v=0}if(this.q>1.03){this.q=1.03;this.v*=-.2}
    for(const i of[0,1])this.l[i]+=(this.L[i]-this.l[i])*Math.min(1,dt*7);
    const q=kis(this.q,0,1.03),e=x=>{x=kis(x,0,1);return x*x*(3-2*x)};const ka=e(q/.34);this.ka=1-ka;this.boy=1;const psi=lerp(-2.06,0,ka)+.012*Math.sin(t*1.1)*(1-ka);this.aci=lerp(.085,AMAX+.05,Math.pow(kis((q-.20)/.80,0,1),1.08));let n=0,yeni=0;const D=this.D;let j=0;
    for(const f of this.F){const T=this.aci*(1-.05*(1-f.g)*(1-q)),s=Math.sign(f.a)||1,m=Math.abs(f.a);const ot=m<=T&&q>.19;if(ot!==!!f.o){f.o=ot;if(ot&&!f.k){f.t=t;yeni++}}if(ot&&!f.k)n++;
      const a=ot||m<=T?f.a:s*T*(1-.05*f.h),sal=Math.sin(t*.9+f.a*2)*.006*q;const par=Math.max(0,1-(t-f.t)*2.2),pat=ot?1+.20*par*Math.sin(Math.min(1,(t-f.t)*2.2)*3.1416):.86;
      const A=psi+a,co=Math.max(0,Math.cos(A)),si=co>0?Math.sin(A):1,ye=lerp(1,.86,1-ka)/Math.hypot(si/this.Rx,co/this.Ry);
      D[j]=A+sal;D[j+1]=ye*f.r;D[j+2]=f.k;D[j+3]=f.h;D[j+4]=this.Rx*f.w*pat;D[j+5]=f.h;D[j+6]=par;D[j+7]=0;j+=8}
    this.n=n;return yeni}
  ciz(t){const g=this.g;if(!this.iyi)return;const o=this.o,is=[this.l[0]*this.W,this.l[1]*this.H],ort=P=>{const u=P.u;g.useProgram(P.p);u.en&&g.uniform2f(u.en,this.W,this.H);u.pv&&g.uniform2f(u.pv,...this.pv);u.isik&&g.uniform2f(u.isik,...is);u.R&&g.uniform2f(u.R,this.Rx,this.Ry);u.t&&g.uniform1f(u.t,t%60);u.boy&&g.uniform1f(u.boy,this.boy);return u};
    g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.bindVertexArray(this.vo);let u=ort(this.Z);g.uniform1f(u.aci,this.aci);g.uniform1f(u.zem,this.zem);g.uniform1f(u.ka,this.ka);g.drawArrays(g.TRIANGLES,0,3);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);u=ort(this.P);g.uniform1f(u.tit,this.tit);g.uniform1f(u.ka,this.ka);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.T);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.U);g.uniform1i(u.T,0);g.uniform1i(u.U,1);g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.bufferSubData(g.ARRAY_BUFFER,0,this.D);g.drawArraysInstanced(g.TRIANGLES,0,78,this.F.length);
    g.bindVertexArray(this.vo);u=ort(this.B);const k=this.bh/this.gh;g.uniform4f(u.kt,this.pv[0]-391*k,this.pv[1]-767*k+Math.sin(t*1.7)*.4,this.gw*k,this.bh);g.uniform1f(u.bas,(this.l[0]-.5)*2);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.G);g.uniform1i(u.T,0);g.drawArrays(g.TRIANGLES,0,6);g.bindVertexArray(null)}
}
/* kapak: fotoğraftaki gözler gezen ışıkta parlar, renk kaydırır; tüyler hafif titrer */
class TavKapak{constructor(c){this.c=c;this.p=[.5,.6]}
  async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}const I=await tavRes('kapak.avif');this.iw=I.width;this.ih=I.height;this.T=GL.doku(g,I,{mip:1});this.va=g.createVertexArray();
    this.P=GL.prog(g,TAM_V,RENK+`in vec2 v;out vec4 o;uniform sampler2D T;uniform vec2 en,im,ko,isik;uniform float ol,t,ti;void main(){vec2 p=v*en;vec2 q=(p*ol+ko);/* fotoğraf pikseli */
 vec2 e=q-vec2(617.,2010.);float r=length(e),th=atan(e.x,-e.y);float fan=smoothstep(700.,560.,length(e*vec2(1.,1.)))*step(q.y,2032.)*smoothstep(90.,200.,r);
 vec2 yan=vec2(cos(th),sin(th));q+=yan*fan*ti*2.6*sin(r*.045+t*157.)*sin(r*.011);q+=yan*fan*2.2*sin(t*.8+r*.004+th*2.);
 vec3 c=texture(T,q/im,-.4).rgb;float mv=min(c.g,c.b)-c.r;float goz=smoothstep(.06,.30,mv)*smoothstep(760.,640.,r);float yes=smoothstep(.02,.16,c.g-max(c.r,c.b)*.9)*smoothstep(780.,650.,r)*step(q.y,2060.);
 float bo=.5+.5*sin(r*.012-t*1.5+sin(th*3.+t*.6)*1.4);float ny=exp(-dot(p-isik,p-isik)/(en.x*en.x*.055));float pr=pow(bo,5.)*.75+ny;
 vec3 c2=don(c,(bo-.5)*.85*max(goz,yes*.6)+ny*.5*goz);c=mix(c,c2,max(goz,yes));c+=c*goz*pr*1.25+c*c*yes*pr*.9;c+=vec3(.2,.9,.8)*goz*pow(pr,3.)*.10;
 c*=1.-.45*smoothstep(.30,.0,v.y)*.6;o=vec4(c,1.);}`)}
  get iyi(){return this.g&&this.T&&!this.g.isContextLost()}
  boyut(m){this.o=tuval(this.c,m,2);this.W=m.W;this.H=m.H}
  ciz(t,ti){const g=this.g;if(!this.iyi)return;const W=this.W,H=this.H;let ol=Math.min(this.iw/W,this.ih/H);/* fotoğraf pikseli / ekran pikseli */const bi=1290/W;ol=Math.min(bi,ol*1);const kx=Math.max(0,(this.iw-W*ol)/2)-(this.iw>W*ol?10:0),ky=kis(2075-H*ol*(H/W<1.9?.86:.80),0,Math.max(0,this.ih-H*ol));
    g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);const u=this.P.u;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.T);g.uniform1i(u.T,0);g.uniform2f(u.en,W,H);g.uniform2f(u.im,this.iw,this.ih);g.uniform2f(u.ko,kx,ky);g.uniform1f(u.ol,ol);g.uniform1f(u.t,t%120);g.uniform1f(u.ti,ti);g.uniform2f(u.isik,this.p[0]*W,this.p[1]*H);g.drawArrays(g.TRIANGLES,0,3)}
}
/* tek tüy: önden ışıkta kafesin rengi, arkadan ışıkta kahverengi boya */
class TavTuy{constructor(c){this.c=c;this.L=[.5,.45];this.l=[.5,.45];this.d=140;this.D=140;this.b=0;this.B=0}
  async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}const I=await tavRes('goz.avif');this.T=GL.doku(g,I,{mip:1});this.va=g.createVertexArray();
    this.P=GL.prog(g,TAM_V,RENK+`in vec2 v;out vec4 o;uniform sampler2D T;uniform vec2 en,isik,mr,se;uniform float ol,d,b,t,kr;
vec3 yap(float d){vec3 m=vec3(.02,.33,1.),y=vec3(.08,.86,.30),s=vec3(1.,.76,.06);return d<150.?mix(m,y,smoothstep(0.,1.,(d-140.)/10.)):mix(y,s,smoothstep(0.,1.,(d-150.)/15.));}
void main(){vec2 p=v*en;vec2 q=(p-mr)*ol+vec2(415.,600.);vec2 uv=q/vec2(843.,1024.);vec4 x=texture(T,uv,-.5);vec3 c=x.rgb;float A=x.a;float lu=dot(c,vec3(.3,.5,.2));
 float cx=412.+(q.y-560.)*.045,sg=q.x<cx?-1.:1.;float ac=mix(.12,.95,smoothstep(150.,800.,q.y))*sg*smoothstep(0.,30.,abs(q.x-cx)+8.);vec3 dl=vec3(sin(ac),-cos(ac),0.);vec3 l=normalize(vec3(isik-p,en.x*.30));float dt=dot(dl,l);float sp=pow(max(0.,1.-dt*dt),4.);float uz=length(isik-p)/en.x;float f=1./(1.+uz*uz*5.);
 /* yapı rengi: mavi halka kafes aralığıyla kayar, dış dallar da biraz */
 float ic=smoothstep(.02,.22,c.b-c.r)*smoothstep(330.,215.,length((q-vec2(415.,650.))*vec2(1.,.95)));float dis=smoothstep(.0,.12,c.g-c.r)*(1.-ic);vec3 sc=yap(d);float ml=max(c.b,c.g);float kr2=smoothstep(140.,146.,d);vec3 y=sc*(.10+1.25*ml*ml+.3*ml);c=mix(c,y,ic*mix(.35,.96,kr2));c=mix(c,don(c,-(d-140.)*.034),dis*.9);
 vec3 cg=mix(vec3(lu),c,1.45);cg=mix(cg,cg*vec3(.55,1.02,.72),smoothstep(.22,.05,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))*(1.-ic));vec3 on=don(max(cg,0.),dt*.42*max(ic,dis));on*=.26+f*(.42+.85*sp);on+=on*on*sp*f*.55;on+=sc*pow(lu,2.)*sp*f*ic*.7;on=on/(1.+max(on-.7,0.)*.9);float dy=smoothstep(1010.,900.,q.y)*smoothstep(8.,120.,q.y);A*=dy;vec3 zo=mix(vec3(.085,.010,.050),vec3(.30,.02,.14),f);on=mix(zo,on,A);
 float ha=exp(-uz*uz*3.6);vec3 gu1=mix(vec3(.16,.05,.03),vec3(1.,.86,.58),ha*.95+.05);vec3 bo=vec3(.62,.30,.115)*(.22+1.35*pow(lu,.8))*(.16+1.9*ha);bo=mix(bo,bo*vec3(.62,.52,.5),smoothstep(.02,.22,x.b-x.r)*.75);vec3 ar=mix(gu1,bo,A*.97);
 vec3 r=mix(on,ar,b);r*=1.-.72*smoothstep(.30,.06,v.y);r*=1.-.80*smoothstep(.70,.88,v.y);
 /* kafes şeridi: melanin çubukları */
 vec2 k=p-vec2(en.x*.5,se.x);float hw=min(en.x*.5-22.,300.),hh=se.y;vec2 w=abs(k)-vec2(hw-hh,0.);float kd=length(vec2(max(w.x,0.),k.y))-hh;if(kd<1.5){float sp2=mix(21.,36.,(d-135.)/35.);vec2 g=vec2(k.x-kr,k.y)/sp2;vec2 fr=fract(g+.5)-.5;float rd=length(fr)*sp2;float cb=smoothstep(8.6,7.4,rd);vec3 zm=mix(sc*.42+.03,sc*1.05+.06,.5+.5*sin((k.y*.8+k.x*.35)*.14-t*2.2));zm=mix(zm,vec3(.95,.72,.46)*.8,b);float pa=clamp(1.-length(fr*sp2-vec2(-2.6,-2.8))/7.,0.,1.);vec3 me=vec3(.115,.055,.035)+vec3(.42,.24,.15)*pa*pa;me+=sc*.35*smoothstep(4.5,8.,rd)*(1.-b);vec3 kc=mix(zm,me,cb);kc*=1.-.35*smoothstep(-9.,0.,kd);r=mix(r,kc,smoothstep(.8,-.8,kd));}
 r+=vec3(1.,.95,.9)*.5*smoothstep(1.6,.3,abs(kd));r+=(h1(p+t)-.5)*.012;o=vec4(r,1.);}`)}
  get iyi(){return this.g&&this.T&&!this.g.isContextLost()}
  boyut(m){this.o=tuval(this.c,m,2);this.W=m.W;this.H=m.H;this.sy=m.H-118;this.sh=m.H<620?24:31}
  ciz(t,dt){const g=this.g;if(!this.iyi)return;const W=this.W,H=this.H,k=Math.min(1,dt*9);this.d+=(this.D-this.d)*k;this.b+=(this.B-this.b)*Math.min(1,dt*6);for(const i of[0,1])this.l[i]+=(this.L[i]-this.l[i])*k;
    const ol=Math.min(this.H/W>1.2?843/W:9,635/(H*.45));g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);const u=this.P.u;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.T);g.uniform1i(u.T,0);g.uniform2f(u.en,W,H);g.uniform2f(u.isik,this.l[0]*W,this.l[1]*H);g.uniform2f(u.mr,W/2,H*.505);g.uniform2f(u.se,this.sy,this.sh);g.uniform1f(u.ol,ol);g.uniform1f(u.d,this.d);g.uniform1f(u.b,this.b);g.uniform1f(u.t,t%60);g.uniform1f(u.kr,0);g.drawArrays(g.TRIANGLES,0,3)}
}
