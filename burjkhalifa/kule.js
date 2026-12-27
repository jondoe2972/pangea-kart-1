/* kule.js: kulenin, şehrin ve gökyüzünün üç boyutlu sahnesi. İki sayfa aynı sahneyi kullanır. Uzunluklar metre. */
'use strict';
/* basamaklar: üç kol, sırayla kısalır (27 basamak). Kesin ölçü değil, gerçeğe yakın bir maket. */
const BSM=(()=>{const T=[],o=[Math.PI/2,Math.PI/2+2.0944,Math.PI/2+4.1888];for(let k=0;k<9;k++)for(let w=0;w<3;w++){const n=w+3*k,H=78+Math.pow(n/26,.92)*506,d=56-k*5.3,c=Math.cos(o[w]),s=Math.sin(o[w]);const e=(u,v,r)=>T.push([c*u-s*v,s*u+c*v,r,H]);if(k%2)e(d,0,7.4);else{e(d-1,7.6,6.3);e(d-1,-7.6,6.3);if(!k)e(d+4,0,7.2)}}
 T.push([0,0,13.5,592]);return T})();
const IGNE=[[8.4,622,7.6],[5.6,664,4.8],[3.5,712,2.8],[2,770,1.4],[1,828,.35]];
const RE=255000;/* eğrilik 25 kat büyütüldü: ufkun alçalması telefonda görünsün */
const SCN=`uniform vec3 cam;uniform vec4 gn;/* güneş yönü xyz, w: ufka göre yüksekliği (derece) */uniform float gece,zmn,pus;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s;}
/* alacakaranlık: mor tepe, gül kurusu orta, ufukta bakır */
vec3 gok(vec3 r,float bul){float y=max(r.y+sqrt(2.*cam.y/${RE}.),0.);vec2 g2=normalize(gn.xz),d2=normalize(r.xz+1e-5);float ya=dot(d2,g2)*.5+.5,k=smoothstep(-1.6,1.1,gn.w),k2=smoothstep(-.6,1.6,gn.w);
 vec3 te=mix(vec3(.030,.032,.115),vec3(.200,.215,.435),k),or=mix(vec3(.150,.090,.225),vec3(.520,.400,.560),k),uf=mix(vec3(.420,.190,.215),mix(vec3(.90,.47,.36),vec3(.98,.70,.55),k2),k);
 uf=mix(mix(or*1.05,vec3(.45,.36,.52)*mix(.45,1.,k),.6),uf,pow(ya,2.6));vec3 c=mix(uf,or,smoothstep(0.,.17,y));c=mix(c,te,smoothstep(.10,.78,y));
 float a=acos(clamp(dot(r,gn.xyz),-1.,1.));c+=vec3(1.,.52,.27)*(exp(-a*7.)*.42+exp(-a*22.)*.45)*mix(.12,1.,k);
 if(bul>0.){vec2 q=r.xz/(y+.16);float b=smoothstep(.46,.82,fb(q*vec2(.55,1.9)+vec2(zmn*.004,2.)))*smoothstep(.03,.16,y)*smoothstep(1.,.3,y);vec3 bc=mix(vec3(.21,.13,.29),mix(vec3(.62,.40,.53),vec3(1.05,.62,.47),pow(ya,2.)*smoothstep(.6,.1,y)),k);c=mix(c,bc,b*.62*bul);}
 return c;}
vec3 pusla(vec3 c,float d,vec3 r){float f=1.-exp(-d/pus);return mix(c,gok(normalize(vec3(r.x,-sqrt(2.*cam.y/${RE}.)+.012,r.z)),0.),f);}`;
const AV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q*2.-1.;gl_Position=vec4(v,0.,1.);}';
const AF=`in vec2 v;out vec4 o;uniform vec3 sag,yuk,on;uniform vec2 tf;${SCN}
float kiyi(vec2 p){return -3750.-260.*(gu(vec2(p.x*.0011,3.))-.5)-90.*gu(vec2(p.x*.006,7.));}
void main(){vec3 r=normalize(on+sag*v.x*tf.x+yuk*v.y*tf.y);float hh=cam.y,q=r.y*r.y-2.*hh/${RE}.;vec3 c;
 if(r.y<0.&&q>0.){float t=${RE}.*(-r.y-sqrt(q));vec3 p=cam+r*t;float px=t*tf.y*.0032,ky=kiyi(p.xz),gol=smoothstep(-6.,6.,1.-length((p.xz-vec2(-10.,250.))/vec2(230.,110.)+.16*(gu(p.xz*.014)-.5))*1.);gol=smoothstep(.0,.03,1.-length((p.xz-vec2(-30.,255.))/vec2(250.,95.))+.5*(gu(p.xz*.013)-.5));
  float de=max(smoothstep(12.,-12.,p.z-ky),gol);
  /* kara: kum, sokaklar, ışıklar */
  float n=fb(p.xz*.004),n2=gu(p.xz*.07);vec3 ka=mix(vec3(.30,.215,.225),vec3(.50,.365,.335),n)*(.80+.25*n2);ka*=mix(vec3(.24,.23,.44),vec3(.92,.80,.86),smoothstep(-1.2,1.4,gn.w));
  vec2 s=p.xz/vec2(118.,92.),fs=abs(fract(s)-.5);vec2 w=vec2(px)/vec2(118.,92.);float yol=max(smoothstep(.5-.045-w.x,.5-.03,fs.x)*min(1.,.07/w.x),smoothstep(.5-.055-w.y,.5-.04,fs.y)*min(1.,.07/w.y));ka=mix(ka,ka*vec3(.52,.50,.60),yol*.75);
  float ana=smoothstep(26.+px,18.,abs(p.z+540.+30.*sin(p.x*.0011)));ka=mix(ka,ka*.5,ana);
  vec2 l=vec2(p.x/19.,p.z/16.)+.8*vec2(gu(p.xz*.021),gu(p.zx*.023+5.)),li=floor(l),lf=(fract(l)-.5-.6*(vec2(h1(li+1.),h1(li+2.))-.5))*vec2(19.,16.);float ls=h1(li+4.),lm=exp(-dot(lf,lf)/(1.5+px*px*.8))*min(1.,1.8/(px*px*.35+.6));float is=lm*step(.42,ls)*(.35+yol*1.7);
  float uzak=smoothstep(20.,90.,px)*0.;vec3 ir=mix(vec3(1.,.56,.24),vec3(1.,.86,.72),step(.8,h1(li+9.)));
  vec2 cd=abs(fract(p.xz/vec2(1062.,736.)+.31)-.5);float cad=max(smoothstep(.5-.010-px/1062.,.5-.007,cd.x)*min(1.,12./(px+.1)),smoothstep(.5-.014-px/736.,.5-.010,cd.y)*min(1.,12./(px+.1)));ka+=cad*gece*vec3(1.,.60,.31)*(.30+.55*gu(p.xz*.05));ka+=ir*is*gece*(1.1+1.5*smoothstep(.45,.75,n))+vec3(1.,.55,.27)*gece*(yol*.10+.030*n+.02)+ana*gece*(vec3(1.,.63,.34)*.30+mix(vec3(1.,.30,.16),vec3(1.,.90,.74),step(-540.,p.z))*1.3*exp(-pow((fract(p.x/31.+zmn*.16*sign(p.z+540.)+h1(vec2(floor(p.z/7.),3.)))-.5)*9.,2.))*exp(-pow((fract(p.z/7.)-.5)*5.,2.))*clamp(1.6-px*.25,0.2,1.));
  /* su: göğü yansıtır, güneşin izi yalnız ufuktan görünen kısımda kalır */
  vec3 su=vec3(0.);if(de>0.){float ds=exp(-t*.00028);vec2 m=p.xz*mix(.05,.35,gol);vec3 nn=normalize(vec3((gu(m+zmn*.35)-.5)*.10*ds+(gu(m*3.1-zmn*.5)-.5)*.08*ds,1.,(gu(m*1.3+9.-zmn*.3)-.5)*.16*ds));vec3 y=reflect(r,nn);y.y=abs(y.y);float fr=.03+.97*pow(1.-max(dot(nn,-r),0.),5.);su=mix(vec3(.035,.055,.11)*mix(.4,1.4,smoothstep(-1.,1.,gn.w)),gok(normalize(y),0.),.16+.84*fr);
   float ax=atan(r.x,-r.z)-atan(gn.x,-gn.z),gv=smoothstep(-.33,.25,gn.w);su+=(1.-gol)*vec3(1.,.55,.30)*gv*exp(-ax*ax*mix(900.,260.,ds))*(.30+1.0*smoothstep(.45,.8,gu(vec2(ax*160.,t*.012+zmn*.8))))*.85;}
  c=mix(ka,su,de);c=pusla(c,t,r);
 }else{c=gok(r,1.);float ang=acos(clamp(dot(r,gn.xyz),-1.,1.)),R=.02323,e=fwidth(ang)+1e-4,dk=smoothstep(R+e,R-e,ang);if(dk>0.){float u=sqrt(max(0.,1.-ang*ang/(R*R)));vec3 sc=mix(vec3(1.,.42,.19),vec3(1.,.90,.70),smoothstep(-.02,.055,r.y+sqrt(2.*hh/${RE}.)))*(.62+.5*u);c=mix(c,sc*1.12,dk);}}
 c+=(h1(gl_FragCoord.xy+fract(zmn))-.5)*.008;o=vec4(c,1.);}`;
/* kutu ve silindir aynı köşe programını kullanır. i0: x,z,yarı en,yarı boy · i1: taban,tepe,tepe oranı,çeşit */
const KV=`in vec4 a;in vec4 i0;in vec4 i1;uniform mat4 vp;uniform vec3 kam;out vec3 p,n;flat out vec3 c;out float d;void main(){float t=a.w>.5?1.:mix(1.,i1.z,a.y);p=vec3(i0.x+a.x*i0.z*t,mix(i1.x,i1.y,a.y),i0.y+a.z*i0.w*t);n=a.w>1.5?vec3(0,1,0):a.w>.5?vec3(0.):vec3(a.x*i0.w,(1.-i1.z)*i0.z*i0.z/(i1.y-i1.x),a.z*i0.z);c=vec3(i1.w,i0.xy);vec3 q=p;vec2 e=q.xz-kam.xz;d=length(p-kam);q.y-=dot(e,e)/(2.*${RE}.);gl_Position=vp*vec4(q,1.);}`;
const SF=`in vec3 p,n;flat in vec3 c;in float d;out vec4 o;${SCN}
void main(){vec3 r=normalize(p-cam),nx=normalize(cross(dFdx(p),dFdy(p)));if(dot(nx,r)>0.)nx=-nx;float us=smoothstep(.7,.8,nx.y);float k=c.x,g1=smoothstep(-1.2,1.4,gn.w);
 vec3 m=mix(vec3(.36,.30,.36),mix(vec3(.62,.50,.47),vec3(.42,.45,.56),step(.55,k)),step(.3,k))*mix(.75,1.15,h1(c.yz));
 float is=max(dot(nx,normalize(vec3(gn.x,.18,gn.z))),0.);vec3 gg=mix(vec3(.17,.14,.31),vec3(.62,.52,.66),g1);vec3 q=m*(gg*(.55+.45*nx.y)+vec3(1.1,.52,.28)*is*g1*.8);
 float y=p.y;vec2 u=vec2(abs(nx.x)>abs(nx.z)?p.z:p.x,y);vec2 h=u/vec2(3.3,3.5),hi=floor(h),hf=fract(h);vec2 w=fwidth(h);float az=clamp(1.6-max(w.x,w.y)*1.5,0.,1.);
 float cam_=smoothstep(.12,.2,hf.x)*smoothstep(.88,.8,hf.x)*smoothstep(.25,.35,hf.y)*smoothstep(.92,.84,hf.y),ya=step(.60,h1(hi+c.yz*.13));float yk=mix(.17,cam_*ya,az);
 vec3 ys=reflect(r,nx);ys.y=abs(ys.y);q=mix(q,mix(gok(ys,0.)*.8,q,.45),(1.-us)*step(.55,k)*mix(.5,cam_,az));q=mix(q,q*.72,(1.-us)*mix(.4,cam_,az)*(1.-step(.55,k)));
 q+=(1.-us)*mix(vec3(1.,.60,.30),vec3(1.,.86,.68),h1(hi*1.7+c.y))*yk*gece*mix(1.,1.15,h1(hi+2.));q+=gece*(1.-us)*vec3(.9,.42,.2)*.13*exp(-y*.06);
 o=vec4(pusla(q,d,r),1.);}`;
/* kulenin yüzü: göğü yansıtan cam, çelik dikey çıtalar, kat çizgileri, koyu makine katları */
const TF=`in vec3 p,n;flat in vec3 c;in float d;out vec4 o;uniform float tep;${SCN}
void main(){vec3 r=normalize(p-cam),nx=normalize(n+vec3(0,1e-5,0));if(length(n)<.01||n.y>.9)nx=vec3(0,1,0);float ust=step(.9,nx.y),y=p.y,cl=step(c.x,.5);
 float R=length(p.xz-c.yz),an=atan(p.z-c.z,p.x-c.y)*max(R,1.);vec2 h=vec2(an/1.42,y/3.62),hi=floor(h),hf=fract(h),w=fwidth(h);w.x=min(w.x,1.);float ax=clamp(1.5-w.x*2.2,0.,1.),ay=clamp(1.5-w.y*2.2,0.,1.);
 float mek=0.;mek=max(mek,step(abs(y-152.),5.5));mek=max(mek,step(abs(y-272.),5.5));mek=max(mek,step(abs(y-402.),5.5));mek=max(mek,step(abs(y-506.),5.));mek=max(mek,step(abs(y-566.),4.));mek*=cl;
 float ci=mix(.13,smoothstep(.13,.07,abs(hf.x-.5)),ax),ka=mix(.24,smoothstep(.26,.20,hf.y),ay);
 vec3 ys=reflect(r,nx);ys.y=ys.y*.8+.10;ys=normalize(vec3(ys.x,abs(ys.y)+.02,ys.z));float fr=.22+.78*pow(1.-max(dot(nx,-r),0.),2.4);
 float dal=(h1(hi+c.yz)-.5)*.10*ax*ay;vec3 yan=gok(normalize(ys+vec3(dal,dal*.6,0.)),.7);vec3 cm=yan*mix(vec3(.34,.42,.60),vec3(1.05,1.,1.05),fr)*(.50+.50*fr);
 float g1=smoothstep(-1.2,1.4,gn.w);vec3 ls=normalize(vec3(gn.x,.10,gn.z));float gi=max(dot(nx,ls),0.),sp=pow(max(dot(reflect(r,nx),ls),0.),14.);vec3 am=mix(vec3(.20,.17,.36),vec3(.44,.40,.62),g1);
 vec3 ce=vec3(.80,.78,.84)*(am*(.34+.5*fr)+vec3(1.75,.88,.52)*pow(gi,1.3)*g1);vec3 q=mix(cm,ce,clamp(ka*.62+ci*.72,0.,1.));q+=vec3(1.35,.74,.44)*sp*g1*1.1;vec2 bd=normalize(c.yz+1e-3);float ao=mix(.42,1.,smoothstep(-.55,.75,dot(nx.xz,bd)));ao=mix(ao,1.,1.-cl);ao=mix(ao,1.,step(c.x,.5)*step(length(c.yz),1.));q*=ao;
 q=mix(q,vec3(.055,.045,.085)+ce*.30*mix(.5,step(.5,fract(y*.55)),clamp(1.4-fwidth(y*.55)*2.,0.,1.)),mek*.86);
 float ic=mix(.65,1.,smoothstep(-.1,.85,dot(nx,-r)));q*=ic;
 float yn=step(.70,h1(hi*1.31+c.yz*.7))*(1.-mek);q+=cl*(1.-ust)*mix(vec3(1.,.58,.30),vec3(1.,.84,.66),h1(hi+5.))*gece*mix(.17,yn*(1.-ka)*(1.-ci)*(.35+.75*hf.y)*mix(.35,1.,h1(hi+2.7)),ax*ay)*.95;
 q=mix(q,mix(ce*1.1,cm,.35),(1.-cl)*.7);if(ust>.5)q=mix(vec3(.34,.28,.50),vec3(1.30,.98,.86),smoothstep(60.,600.,y))*(am+vec3(.55,.30,.22)*g1)*(.86+.14*step(.12,abs(fract(length(p.xz-c.yz)*.42)-.5)));
 q+=(1.-cl)*gece*vec3(.55,.42,.5)*.35;o=vec4(pusla(q,d,r),1.);}`;
/* insanlar: üst üste duran gölge figürler. Uzaklaşınca bakır bir çizgiye dönüşürler */
const IV=`in vec4 a;uniform mat4 vp;uniform vec3 kam;uniform vec4 yr;/* x, z, boy, tane */uniform vec2 pk;out vec2 u;flat out float z,zr;void main(){float i=float(gl_InstanceID),b=yr.z,k=floor(yr.w),f=yr.w-k;float dk=(1.-f);float y=i*b+(i>=k?dk*dk*b*1.25:0.);float d=length(vec3(yr.x,y,yr.y)-kam),w=b*.40,mw=d*pk.x*pk.y;z=clamp((mw-w*.42)/(w*.6),0.,1.);zr=1.-smoothstep(6.,34.,b/(d*pk.x));w=max(w,mw);if(i>k||(i==k&&f<.02)){w=0.;}u=vec2(a.x*.5+.5,1.-a.y);gl_Position=vp*vec4(yr.x+a.x*w*.5,y+a.y*b,yr.y,1.);}`;
const IF=`in vec2 u;flat in float z,zr;uniform sampler2D dk;uniform float par;out vec4 o;void main(){vec4 t=texture(dk,u);vec3 c=mix(vec3(.055,.03,.085),vec3(1.,.66,.42),t.r*.9);float a=t.a;c=mix(c,vec3(1.,.72,.48)*mix(.95,1.3,t.r),max(z,zr));a=mix(a,smoothstep(1.,.35,abs(u.x*2.-1.)),z);a*=par;o=vec4(c*a,a);}`;
const M4={carp(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 pers(tx,ty,n,f){return new Float32Array([1/tx,0,0,0,0,1/ty,0,0,0,0,-(f+n)/(f-n),-1,0,0,-2*f*n/(f-n),0])},
 bak(e,s,y,o){const d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];return new Float32Array([s[0],y[0],-o[0],0,s[1],y[1],-o[1],0,s[2],y[2],-o[2],0,-d(s,e),-d(y,e),d(o,e),1])}};
class Kule{constructor(c){this.c=c;this.oz=2}
 kur(){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false,antialias:true});if(!g){this.yok=1;return 0}
  const pr=(v,f)=>{const q=GL.prog(g,v,f);return q};this.A=pr(AV,AF);this.S=pr(KV,SF);this.T=pr(KV,TF);this.I=pr(IV,IF);this.bos=g.createVertexArray();
  /* kutu */const K=[],yz=(a,b,c,d)=>K.push(...a,...b,...c,...a,...c,...d),q=(x,y,z)=>[x,y,z,1];
  yz(q(-1,0,1),q(1,0,1),q(1,1,1),q(-1,1,1));yz(q(1,0,-1),q(-1,0,-1),q(-1,1,-1),q(1,1,-1));yz(q(1,0,1),q(1,0,-1),q(1,1,-1),q(1,1,1));yz(q(-1,0,-1),q(-1,0,1),q(-1,1,1),q(-1,1,-1));yz(q(-1,1,1),q(1,1,1),q(1,1,-1),q(-1,1,-1));
  /* silindir */const C=[],N=28;for(let i=0;i<N;i++){const a=i/N*6.28319,b=(i+1)/N*6.28319,x=Math.cos(a),z=Math.sin(a),X=Math.cos(b),Z=Math.sin(b);C.push(x,0,z,0,X,0,Z,0,X,1,Z,0,x,0,z,0,X,1,Z,0,x,1,z,0,0,1,0,2,x,1,z,2,X,1,Z,2)}
  /* şehir */const B=[];let t=7;const r=()=>(t=(t*16807)%2147483647)/2147483647,ek=(x,z,w,d,h,k)=>B.push(x,z,w,d,-2,h,1,k),ac=(x,z)=>z<0&&Math.abs(x)<46-z*.052;
  for(let i=0;i<300;i++){const x=(r()-.5)*(i<140?2200:5200),s=r()<.5?-1:1,z=-540+s*(75+r()*r()*230);if(ac(x,z))continue;const h=60+Math.pow(r(),2.2)*250,w=13+r()*13;ek(x,z,w,13+r()*13,h,r());if(r()<.35)ek(x,z,w*.55,w*.5,h*1.14,r())}
  for(let i=0;i<120;i++){const a=r()*6.283,q=250+r()*620,x=Math.cos(a)*q*1.5,z=Math.sin(a)*q;if(ac(x,z)||(z>-140&&Math.abs(x)<330+Math.max(z,0)*.6))continue;ek(x,z,12+r()*14,12+r()*14,40+r()*r()*230,r())}
  for(let i=0;i<5200;i++){const x=(r()-.5)*(i<2600?3000:7600),z=-3650+r()*4300;if(ac(x,z)||(z>-150&&Math.abs(x)<360+Math.max(z,0)*.6))continue;const e=Math.round(x/118)*118,f=Math.round(z/92)*92,X=x-e,Z=z-f,sx=e+(X<0?-1:1)*(14+Math.abs(X)*.7),sz=f+(Z<0?-1:1)*(12+Math.abs(Z)*.7);const a=ac(sx,sz);if(a&&sz>-1250)continue;ek(sx,sz,6+r()*9,6+r()*9,a?4+r()*3:6+r()*r()*r()*46,r()*.55)}
  const T=[];BSM.forEach(([x,z,R,H])=>T.push(x,z,R,R,0,H,1,0));let y=592;IGNE.forEach(([R,H,R2])=>{T.push(0,0,R,R,y-1,H,R2/R,1);y=H});
  this.kt=this.vao(this.S,K,B);this.ku=this.vao(this.T,C,T);
  const iv=g.createVertexArray();g.bindVertexArray(iv);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,0,0,0,1,0,0,0,1,1,0,0,-1,0,0,0,1,1,0,0,-1,1,0,0]),g.STATIC_DRAW);const l=g.getAttribLocation(this.I.p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,0,0);this.iv=iv;
  this.dk=GL.doku(g,insan(),{mip:1});return this.iyi=1}
 vao(P,G,I){const g=this.g,v=g.createVertexArray();g.bindVertexArray(v);const ko=(ad,d,s,of,bl)=>{const l=g.getAttribLocation(P.p,ad);if(l<0)return;g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,s,of);g.vertexAttribDivisor(l,bl)};let b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(G),g.STATIC_DRAW);ko('a',0,0,0,0);b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(I),g.STATIC_DRAW);ko('i0',0,32,0,1);ko('i1',0,32,16,1);return{v,n:G.length/4,i:I.length/8}}
 boyut(M){if(this.iyi)tuval(this.c,M,this.oz)}
 /* s: {cam, bakis:[yatay, dikey açı], fov (dikey, radyan), gunes, sapma, gece, t, pus, kule, insan:[x,z,boy,tane], par} */
 ciz(s){if(!this.iyi)return;const g=this.g,W=this.c.width,H=this.c.height,ty=Math.tan(s.fov/2),tx=ty*W/H,[ya,di]=s.bakis,cy=Math.cos(di),on=[Math.sin(ya)*cy,Math.sin(di),-Math.cos(ya)*cy],sag=[Math.cos(ya),0,Math.sin(ya)],yuk=[sag[1]*on[2]-sag[2]*on[1],sag[2]*on[0]-sag[0]*on[2],sag[0]*on[1]-sag[1]*on[0]];
  const uf=-Math.sqrt(2*s.cam[1]/RE),ge=uf+s.gunes*5*Math.PI/180,gy=s.sapma||0,gu=[Math.sin(gy)*Math.cos(ge),Math.sin(ge),-Math.cos(gy)*Math.cos(ge)],nr=s.yakin||4,vp=M4.carp(M4.pers(tx,ty,nr,26000),M4.bak(s.cam,sag,yuk,on));this.vp=vp;
  const or=P=>{g.useProgram(P.p);const u=P.u;u.cam&&g.uniform3f(u.cam,...s.cam);u.kam&&g.uniform3f(u.kam,...s.cam);u.gn&&g.uniform4f(u.gn,...gu,s.gunes);u.gece&&g.uniform1f(u.gece,s.gece);u.zmn&&g.uniform1f(u.zmn,s.t);u.pus&&g.uniform1f(u.pus,s.pus||9000);u.vp&&g.uniformMatrix4fv(u.vp,false,vp);return u};
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);let u=or(this.A);g.uniform3f(u.sag,...sag);g.uniform3f(u.yuk,...yuk);g.uniform3f(u.on,...on);g.uniform2f(u.tf,tx,ty);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.DEPTH_TEST);or(this.S);g.bindVertexArray(this.kt.v);g.drawArraysInstanced(g.TRIANGLES,0,this.kt.n,this.kt.i);
  if(s.kule){or(this.T);g.bindVertexArray(this.ku.v);g.drawArraysInstanced(g.TRIANGLES,0,this.ku.n,this.ku.i)}
  if(s.insan){u=or(this.I);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.DEPTH_TEST);g.uniform4f(u.yr,...s.insan);g.uniform2f(u.pk,2*ty/H*this.oz,1.7);g.uniform1f(u.par,s.par??1);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.dk);g.uniform1i(u.dk,0);g.bindVertexArray(this.iv);g.drawArraysInstanced(g.TRIANGLES,0,6,Math.min(900,Math.ceil(s.insan[3])))}}
 /* dünya noktasının ekrandaki yeri */
 yer(x,y,z,M){const v=this.vp,w=v[3]*x+v[7]*y+v[11]*z+v[15];return[((v[0]*x+v[4]*y+v[8]*z+v[12])/w*.5+.5)*M.W,(.5-(v[1]*x+v[5]*y+v[9]*z+v[13])/w*.5)*M.H]}
}
/* ayakta duran insanın gölgesi (tuval 2B). Kırmızı kanal soldan vuran batan güneşin ışığı. */
const insan=()=>{const c=document.createElement('canvas');c.width=205;c.height=512;const x=c.getContext('2d'),k=512/181,S=new Path2D,Q=[[1,'M0 0C5.8 0 8.4 4.2 8.4 10C8.4 12 9.4 12.300 9.200 14.500C9 16.600 8 16.700 7.700 18C7 21 6 23 5.100 24.200L5.300 28.500C8 31 13.500 32.300 17.200 34.200C21 36.200 22.300 40 22.700 45.500C23.300 53 23.400 59 23.900 66C24.300 73 24.400 81 24 88C24.800 92 24.900 96 23.900 99.500C22.900 102.500 20.700 102.400 20 99.800C19.300 96.500 19.400 92.500 19.800 89C18.800 81 18 74 17.500 67C17.200 62 16.800 58 16.200 54C15.700 60 14.700 65 14.200 71C13.900 76 15.100 81 15.800 87C16.900 98 16.300 110 15.200 122C15 132 14.700 143 13.200 155C12.700 161 12.600 167 13 171C14.600 174 16.200 176 16 178.200C15.800 180.300 8 180.300 5.700 179.200C4.600 177 5 172 4.800 168C4.500 160 3.800 148 3.700 138C3.500 126 2.600 112 1 98L0 96Z'],[-1,'M0 0C5.800 0 8.400 4.200 8.400 10C8.400 12 9.400 12.300 9.200 14.500C9 16.600 8 16.700 7.700 18C7 21 6 23 5.100 24.200L5.300 28.500C8 31 13.500 32.300 17.200 34.200C21 36.200 22.500 40 23.200 45.500C24.300 53 25.400 59 26.300 66C27 73 27 80 26 87C26.600 91 26.200 95 25 98.500C23.800 101 21.800 100.800 21.300 98C20.900 95 21.200 91.500 21.600 88C20.900 80 19.600 74 18.600 67C17.800 62 17 58 16.200 54C15.700 60 14.700 65 14.200 71C13.900 76 15.300 81 16.200 87C17.900 98 18.200 110 17.800 122C18 132 18 143 17 155C16.600 161 16.600 167 17.200 171C19.600 173.800 22.200 175.600 22 178C21.800 180.200 12.500 180.300 10 179.200C8.800 177 9.200 172 8.900 168C8.300 160 7.200 148 6.700 138C6 126 4.200 112 1 98L0 96Z']];
 Q.forEach(([y,m])=>S.addPath(new Path2D(m),new DOMMatrix([k*y,0,0,k,102.5,1])));x.fillStyle='#f00';x.fill(S);x.globalCompositeOperation='source-atop';x.filter='blur(3px)';x.fillStyle='#000';x.translate(6,3);x.fill(S);x.filter='none';return c};
