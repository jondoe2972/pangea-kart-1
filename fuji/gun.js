/* gun.js: tahta baskı renkleriyle bir günün Fuji'si. Saat değişir, renkler, güneş, kar ve ışıklar değişir. */
'use strict';
/* s: saat, renkler: gök üst/orta/ufuk, dağ üst/alt, kar, göl; kar, kızıl, yıldız, fener, bulut */
const ANLAR=[
{s:4.6,u:[.09,.22,.42],m:[.40,.55,.66],f:[.96,.80,.62],d:[.62,.17,.10],e:[.78,.36,.20],k:.10,g:[.16,.32,.48],y:.10,l:0,b:1,gx:.0,gy:-.30},
{s:8,u:[.10,.32,.60],m:[.45,.68,.80],f:[.95,.90,.78],d:[.20,.27,.45],e:[.42,.52,.58],k:.45,g:[.14,.40,.60],y:0,l:0,b:1,gx:.30,gy:.20},
{s:12,u:[.05,.27,.58],m:[.30,.60,.80],f:[.86,.92,.90],d:[.12,.22,.45],e:[.34,.48,.62],k:.62,g:[.10,.38,.62],y:0,l:0,b:.8,gx:.36,gy:.62},
{s:16.2,u:[.20,.24,.46],m:[.86,.55,.36],f:[.99,.80,.44],d:[.20,.14,.26],e:[.46,.26,.30],k:.55,g:[.42,.28,.36],y:0,l:0,b:.35,gx:0,gy:.385},
{s:18.6,u:[.06,.09,.24],m:[.36,.24,.40],f:[.86,.46,.36],d:[.08,.09,.20],e:[.20,.16,.28],k:.35,g:[.12,.14,.30],y:.45,l:0,b:.4,gx:0,gy:-.5},
{s:23,u:[.012,.03,.10],m:[.04,.10,.22],f:[.14,.22,.34],d:[.025,.04,.09],e:[.06,.09,.16],k:.05,g:[.03,.07,.16],y:1,l:1,b:.25,gx:0,gy:-.9},
{s:28.6,u:[.09,.22,.42],m:[.40,.55,.66],f:[.96,.80,.62],d:[.62,.17,.10],e:[.78,.36,.20],k:.10,g:[.16,.32,.48],y:.10,l:0,b:1,gx:.0,gy:-.30}];
const gunAn=s=>{while(s<4.6)s+=24;while(s>=28.6)s-=24;let i=0;while(i<ANLAR.length-2&&s>=ANLAR[i+1].s)i++;const a=ANLAR[i],b=ANLAR[i+1],k=kis((s-a.s)/(b.s-a.s)),q=k*k*(3-2*k),o={};for(const n in a)o[n]=Array.isArray(a[n])?a[n].map((v,j)=>lerp(v,b[n][j],q)):lerp(a[n],b[n],n==='gy'||n==='gx'?k:q);return o};
class Gun{constructor(c){this.c=c;this.hal=[]}
  kur(){if(this.g)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g){this.yok=1;return}this.va=g.createVertexArray();this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform vec2 en,gn;uniform vec3 cu,cm,cf,cd,ce,cg;uniform float t,kr,yl,fn,bl,ay;uniform vec3 hl[4];
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*7.31);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 q){return .55*gu(q)+.28*gu(q*2.1+7.)+.17*gu(q*4.3+3.);}
const float B=.385,ZR=.30;/* göl çizgisi, dağ boyu */
float prof(float x){float d=abs(x)*1.06+(x>0.?.012:0.);float p=max(0.,d-.030);float y=ZR*(1.-pow(p/.62,.56)*1.02);y=mix(y,ZR*exp(-p*3.35),.72);y=max(y,0.);float te=ZR-.004+.0028*sin(x*165.+.6)-.004*smoothstep(.022,.0,abs(x+.004));return min(y,te)+.0022*(gu(vec2(x*90.,1.))-.5);}
vec3 gok(vec2 q){float y=(q.y-B)/(1.-B);vec3 c=mix(cf,cm,smoothstep(.02,.42,y));c=mix(c,cu,smoothstep(.45,1.02,y+.03*(gu(vec2(q.x*3.,y*60.))-.5)));c*=.975+.05*gu(vec2(q.x*5.,q.y*260.+gu(q*6.)*9.));return c;}
vec3 sahne(vec2 q,bool yan){float px=1.4/en.y;vec3 c=gok(q);
 if(yl>.01){vec2 g=q*38.;vec2 id=floor(g);float r=h1(id);vec2 m=fract(g)-.5-(vec2(h1(id+3.),h1(id+9.))-.5)*.7;c+=vec3(1.,.96,.82)*yl*step(.72,r)*smoothstep(.10*r,.0,length(m))*(.6+.4*sin(t*2.+r*40.))*smoothstep(B+.1,B+.3,q.y);}
 if(ay>.01){vec2 a=q-vec2(-.13,.80);float da=length(a);c=mix(c,vec3(.98,.95,.82),ay*smoothstep(.050,.050-px,da));c+=vec3(.5,.55,.5)*ay*.25*exp(-max(0.,da-.05)*14.);}
 /* güneş: Japon baskısı gibi düz daire */vec2 gp=vec2(gn.x,B+gn.y);float dg=length(q-gp);c+=vec3(1.,.62,.30)*exp(-dg*7.)*.42*(1.-yl);c=mix(c,mix(vec3(.90,.20,.12),vec3(1.,.95,.82),smoothstep(.45,.30,abs(gn.y-.385)*3.)*.9),smoothstep(.052,.052-px*1.5,dg)*(1.-yl));
 /* bantlı bulut */for(int i=0;i<2;i++){float fi=float(i);vec2 b=vec2(q.x*(2.1+fi)+t*(.012+.006*fi)+fi*9.,(q.y-.5)*(17.+7.*fi));float n=fb(b)+.09*sin(b.x*9.+fb(b*2.)*5.);float ba=smoothstep(B+.10,B+.22,q.y)*smoothstep(1.02,.74,q.y);float e=.60-.10*bl*ba+(1.-ba)*.4;float k=smoothstep(e,e+.012,n);float ln=smoothstep(.016,.004,abs(n-e-.004));vec3 bc=mix(vec3(.985,.965,.91),cm*1.25,yl*.85);bc=mix(bc,cf,.35);c=mix(c,bc,k*min(1.,bl*1.4)*.94);c=mix(c,cu*.75,ln*.45*min(1.,bl*1.4));}
 /* dağ */float x=q.x,h=prof(x),y=q.y-B;float in_=smoothstep(px,-px,y-h);if(in_>0.){float s=clamp(y/ZR,0.,1.);vec3 m=mix(ce,cd,smoothstep(.05,.80,s+.05*(gu(vec2(x*20.,y*20.))-.5)));m*=.96+.08*gu(vec2(x*9.,y*300.));
  /* yamaç çizgileri */float a=x/max(.02,(ZR*1.13-y));float st=gu(vec2(a*26.+gu(vec2(a*4.,y*9.))*2.,y*7.));m*=mix(1.,.80,smoothstep(.60,.72,st)*smoothstep(.1,.5,s)*.7);
  /* kar: dişli, oluklardan akar */float dis=gu(vec2(a*24.,3.))*.55+gu(vec2(a*61.,8.))*.30+gu(vec2(a*9.,1.))*.4;float ks=1.-kr*(.40+.95*dis);float k=smoothstep(ks-.004,ks+.012,s+.02*(gu(q*160.)-.5));vec3 kc=mix(vec3(.985,.975,.95),cm*1.5,yl*.8);kc*=1.-.16*smoothstep(.0,.10,x+.02*(gu(q*60.)-.5));kc=mix(kc,kc*vec3(1.,.80,.66),smoothstep(.62,.36,bl)*.8);m=mix(m,kc,k);m=mix(m,cu*.6,smoothstep(.010,.0,abs(s-ks))*.35*step(.02,kr));
  /* eteğin ormanı */float or=smoothstep(.20,.02,s+.10*(gu(vec2(x*7.,2.))-.5));vec2 tg=vec2(x*95.,y*150.);tg.x+=mod(floor(tg.y),2.)*.5;vec2 f=fract(tg)-.5;float tr=step(abs(f.x),.36*(.5-f.y))*step(.25,h1(floor(tg)));vec3 yc=mix(vec3(.10,.24,.22),cd*.6,.45);m=mix(m,mix(m,yc,.55),or);m=mix(m,yc*.62,or*tr);
  /* tırmananların lambaları: zikzak yol */if(fn>.01){float zz=.028*(1.-s*.72)*(abs(fract(y*17.)-.5)*4.-1.)+.012;float d=abs(x-zz);float pz=smoothstep(.012,.0,d)*smoothstep(.10,.16,s)*smoothstep(.99,.95,s);float ta=pow(gu(vec2(y*330.-t*.8,x*60.)),3.)*3.2+.25;m+=vec3(1.,.74,.32)*pz*ta*fn*1.15;m+=vec3(1.,.6,.2)*fn*.16*exp(-d*42.)*smoothstep(.05,.2,s)*smoothstep(1.02,.9,s);}
  c=mix(c,m,in_);c=mix(c,cu*.45,smoothstep(px*1.6,0.,abs(y-h))*.8);}
 /* elmas parıltısı */float el=smoothstep(.035,.0,abs(gn.y-.332))*(1.-yl);if(el>0.){vec2 e=q-vec2(gn.x,B+ZR);float r=length(e),an=atan(e.y,e.x);float ry=.55+.45*pow(abs(sin(an*6.+sin(t*.6)*.2)),6.);c+=vec3(1.,.86,.55)*el*(.030/(r+.018)*ry+.4*exp(-r*22.));}
 return c;}
void main(){float A=en.x/en.y;float gz=max(1.,.62/(A*1.25));vec2 q=vec2((v.x-.5)*A,v.y);if(A>.9)q.x*=.92;vec3 c;
 if(q.y>B){c=sahne(q,false);}else{float d=B-q.y;float hd=0.;for(int i=0;i<4;i++){vec2 e=q-hl[i].xy;e.y*=2.6;float r=length(e),z=hl[i].z;if(z<4.)hd+=sin((r-z*.16)*130.)*exp(-abs(r-z*.16)*26.)*exp(-z*1.1);}
  float dl=(.0016+d*.020)*(sin(q.y*330./(1.+d*6.)-t*1.5+gu(vec2(q.x*7.,t*.2))*4.)+.6*sin(q.y*190./(1.+d*5.)+t*1.1+q.x*9.));vec2 r=vec2(q.x+dl+hd*.012,B+d*1.02+dl*.4+hd*.02);c=sahne(r,true);c=mix(c,cg,.30+.45*smoothstep(0.,B,d));
  /* baskıdaki gibi yatay su çizgileri */float s=gu(vec2(q.x*5.+t*.05,q.y*150./(1.+d*4.)));c=mix(c,cg*.62,smoothstep(.66,.70,s)*.34);c=mix(c,cf,smoothstep(.79,.83,gu(vec2(q.x*4.-t*.06+9.,q.y*120./(1.+d*4.))))*.30);c+=hd*.10;c*=1.-.35*smoothstep(.12,.40,d);c=mix(c,cu*.4,smoothstep(.0022,.0,d)*.6);
  }
 /* yelkenli tekneler */for(int i=0;i<2;i++){float fi=float(i);float sc=i==0?.052:.030;float bx=mod(t*(.006+.002*fi)+.62*fi+.18,1.3)-.65,by=B-(i==0?.075:.028);vec2 b=(q-vec2(bx,by+.0012*sin(t*1.3+fi)))/sc;vec3 yk=mix(vec3(.95,.90,.78),cm*1.1,yl*.8);yk=mix(yk,yk*cf*1.15,.5);float gv=step(abs(b.x),.62+.25*b.y)*step(-.02,b.y)*step(b.y,.16+.12*b.x*b.x);float ye=step(abs(b.x+.04*sin(b.y*2.)),.34+.07*sin(b.y*2.4))*step(.26,b.y)*step(b.y,1.5);float yc=step(.9,fract(b.x*4.2+.5));vec3 yv=yk*(1.-.18*yc);if(ye>.5)c=yv;if(gv>.5)c=cu*.35+.02;float yb=-b.y-.06;float yy=step(abs(b.x+.06*sin(b.y*16.+t*2.)),.34)*step(.2,yb)*step(yb,1.2);c=mix(c,yk*.8+cg*.1,yy*.28);if(fn>.05&&length(b-vec2(.42,.34))<.10)c+=vec3(1.,.7,.3)*fn;}
 c*=.97+.05*gu(vec2(q.x*8.,q.y*420.+3.*gu(q*5.)));o=vec4(pow(clamp(c,0.,1.),vec3(.94)),1.);}`);this.iyi=1}
  boyut(M){if(this.iyi)tuval(this.c,M,1.75)}
  ciz(t,s){if(!this.iyi)return;const g=this.g,W=this.c.width,H=this.c.height,u=this.P.u,a=gunAn(s);g.viewport(0,0,W,H);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.uniform2f(u.en,W,H);g.uniform1f(u.t,t);g.uniform2f(u.gn,a.gx,a.gy);for(const[n,k]of[['cu','u'],['cm','m'],['cf','f'],['cd','d'],['ce','e'],['cg','g']])g.uniform3fv(u[n],a[k]);g.uniform1f(u.kr,a.k);g.uniform1f(u.yl,a.y);g.uniform1f(u.fn,a.l);g.uniform1f(u.bl,a.b);g.uniform1f(u.ay,kis(a.y*1.4-.4));const h=new Float32Array(12);for(let i=0;i<4;i++){const q=this.hal[i];h.set(q?[q[0],q[1],t-q[2]]:[0,0,9],i*3)}g.uniform3fv(u.hl,h);g.drawArrays(g.TRIANGLES,0,3)}
}
