/* Kurut, ıslat: gerçek bir su ayısının mikroskop kaydı (26 kare) kuruyunca aynı türün gerçek fıçı fotoğrafına dönüşür.
   Kareler zemine bölünmüş ışık oranı olarak saklanır; böylece hayvan camın ve suyun üstünde yarı saydam durur. */
'use strict';
class Fici{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;
  this.P=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D yr,fc,cm;uniform vec2 ek;/* css ölçü */
uniform vec4 hy;/* merkez x,y · hücre boyu · açı */uniform vec4 kr;/* kare i, j, karışım, bükülme */uniform vec4 du;/* kuruluk, su kenarı, yıl, yol */
uniform vec4 dm;/* damla x,y, yarıçap, dalga */uniform vec2 zm;/* zaman, ıslaklık geri dönüşü */
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bu(vec2 q){return .5*gu(q)+.27*gu(q*2.03+7.)+.15*gu(q*4.1+3.)+.08*gu(q*8.3+1.);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
vec3 kare(float i,vec2 q){float x=mod(i,9.),y=floor(i/9.);q=clamp(q,vec2(.004,.002),vec2(.996,.998));return textureLod(yr,(vec2(x,y)+q)/vec2(9.,3.),0.).rgb/.72;}
float boyu;/* gövdenin yarı boyu, hücre birimiyle */
vec2 yerel(vec2 p){float c=cos(hy.w),s=sin(hy.w);p-=hy.xy;p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c)/hy.z;p.x-=kr.w*(p.y*p.y-.07);return p;}
vec3 hayvan(vec2 q,out float ort){float d=du.x,L=mix(1.,.53,S(.04,.92,d));ort=0.;
  float bc=S(.0,.50,d),kv=S(.18,.75,d);
  vec2 t=vec2(q.x,q.y/L);float a=abs(t.x),w=.098+.018*(1.-pow(abs(t.y)*2.05,2.));
  a=a>w?w+(a-w)/mix(1.,.16,bc):a;a/=mix(1.,1.13,kv);t.x=sign(t.x)*a;
  float uc=S(.34,.47,abs(t.y));t.y+=sign(t.y)*uc*bc*.035;/* baş ve arka ayaklar içeri çekilir */
  float dz=t.y*46.+2.*gu(vec2(t.x*9.,t.y*14.));t.y+=.0085*kv*sin(dz);
  vec2 u=vec2(t.x*930./400.+.5,t.y+.5);vec3 r=vec3(1.);float ic=S(.51,.49,max(abs(u.x-.5),abs(u.y-.5)));
  if(ic>0.){r=mix(kare(kr.x,u),kare(kr.y,u),kr.z);r=mix(vec3(1.),r,ic);}
  float kal=clamp((1.-min(r.g,1.))*3.,0.,1.);
  r=pow(max(r,.02),mix(vec3(1.02,1.16,1.02),vec3(1.0,1.45,2.0),d));r*=1.-kal*kv*.34*pow(.5+.5*sin(dz+1.),3.);
  /* gerçek fıçı */
  vec2 f=vec2(q.x/(.372*mix(.92,1.,S(.5,1.,d))),q.y/(.557*L/.53))+.5;float fi=S(.5,.485,max(abs(f.x-.5),abs(f.y-.5)));
  vec4 k=textureLod(fc,clamp(f,0.,1.),0.);float g=k.r/.72,m=S(.50,.93,d)*fi;ort=k.b*fi*S(.3,.8,d);
  vec3 fr=pow(vec3(max(g,.03)*.93+.055),vec3(.62,1.02,1.75));fr=mix(vec3(1.),fr*vec3(1.,.93,.74),fi*S(.30,.72,k.b));
  ort=max(ort,kal*(1.-m));return mix(r,fr,m);}
void main(){vec2 p=vec2(v.x,1.-v.y)*ek,q=yerel(p);float d=du.x,yil=du.z;
  float L=mix(1.,.53,S(.04,.92,d));
  /* suyun kenarı: kururken gövdeye doğru çekilir, damla düşünce damladan yayılır */
  float n1=bu(p/70.+3.)-.5,n2=bu(p/19.+9.)-.5;float dc=length(vec2(q.x,q.y-clamp(q.y,-.36*L,.36*L)))-.125;dc*=hy.z;
  float e1=du.y-dc+n1*min(80.,20.+du.y*.45)+n2*9.;
  float rr=distance(p,dm.xy),e2=dm.z-rr+(n1*34.+n2*6.)*S(0.,120.,dm.z);if(dm.z<=0.)e2=-1e3;
  float e=max(e1,e2);/* >0: su */float su=S(-1.2,1.2,e);
  /* kırılma: su kenarında ve damla halkalarında görüntü bükülür */
  vec2 yo=e2>e1?normalize(p-dm.xy+.01):normalize(p-hy.xy+.01);float mn=exp(-max(e,0.)/9.)*su;
  float hl=dm.w*sin((rr-dm.z)*.095)*exp(-abs(rr-dm.z)*.012)*su*step(.001,dm.z);
  float ici=(1.-S(-9.,9.,dc))*S(.03,.25,d);su=mix(su,max(1.-S(.35,.72,d),S(-1.2,1.2,e2)),ici);vec2 kc=yo*(mn*15.*(1.-ici)+hl*7.);vec2 pp=p+kc;
  /* zemin */
  vec2 cu=vec2(pp.x-ek.x*.5,pp.y-du.w)/420.*vec2(1.,.667);float cz=texture(cm,cu*vec2(1.,1.)+vec2(.3,.0)).r/.8;
  float vi=length((p-ek*vec2(.5,.52))/ek.y);
  vec3 is=mix(vec3(.925,.960,.700),vec3(.715,.815,.385),S(.05,.66,vi));is*=pow(cz,1.25);
  vec3 ks=mix(vec3(.985,.945,.745),vec3(.900,.760,.420),S(.05,.66,vi));
  float iz=0.;for(int i=0;i<4;i++){float r0=22.+float(i)*float(i+2)*21.;float x=dc-n1*min(80.,20.+r0*.45)-n2*9.-r0;iz+=exp(-x*x/3.5)*(.55-.10*float(i))+.20*exp(-max(x,0.)/16.)*step(0.,x)*(1.-.2*float(i));}
  ks*=1.-.24*iz*S(0.,.4,d);ks*=.975+.05*bu(p/3.1);ks*=mix(1.,cz,.30);
  /* yıllar geçtikçe konan toz */
  float tz=0.;for(int i=0;i<2;i++){float b=i==0?15.:27.;vec2 g=p/b+float(i)*7.3,id=floor(g);float h=h1(id+3.);vec2 c=.2+.6*vec2(h1(id+11.),h1(id+29.));float r=(.02+.13*pow(h1(id+5.),3.));float x=length((fract(g)-c)*vec2(1.,1.+h));tz+=step(h,yil/30.*.62)*S(r,r*.35,x);}
  ks*=1.-.20*min(tz,1.);
  vec3 z=mix(ks,is,su);
  vec2 qq=yerel(pp);float ort;vec3 r=hayvan(qq,ort);float dis=(1.-.92*S(.1,.6,ort)*S(.05,.3,d))*(1.-ici);
  /* zar inceldikçe kenarda belli belirsiz renk, parlak ve koyu çizgi */
  float ince=exp(-max(e,0.)/30.)*su*S(0.,.05,abs(e));vec3 ren=.5+.5*cos(6.283*(e/24.+vec3(0.,.33,.67)));z*=mix(vec3(1.),.93+.13*ren,ince*.65*dis);
  z*=1.-dis*(.42*exp(-pow((e-1.)/2.0,2.))+.16*exp(-pow((e+5.)/6.,2.)));z+=dis*.20*exp(-pow((e-6.)/2.2,2.))*su;z*=1.-dis*.10*exp(-max(e-9.,0.)/26.)*su*step(9.,e);
  z+=hl*.045;
  /* kuru fıçının camdaki gölgesi */
  float gl,go;hayvan(yerel(p-vec2(-7.,11.)),go);z*=1.-.30*go*S(.6,1.,d)*(1.-ort);
  vec3 c=z*r;
  float mv=sin(yil*6.283)*.5+.5;c*=1.-.05*mv*S(.2,1.,yil)*S(30.,28.,yil);
  c+=(h1(p*1.7+fract(zm.x)*91.)-.5)*.022;o=vec4(clamp(c,0.,1.),1.);}`);this.va=g.createVertexArray()}
 async yukle(){const g=this.g,I=await Promise.all(['yuru','fici','cam'].map(a=>GL.yuk('su_ayisi/'+a+'.webp')));this.D=[GL.doku(g,I[0]),GL.doku(g,I[1]),GL.doku(g,I[2],{tekrar:true})]}
 ciz(k){const g=this.g,u=this.P.u;if(!g||g.isContextLost()||!this.D)return;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);
  this.D.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});g.uniform1i(u.yr,0);g.uniform1i(u.fc,1);g.uniform1i(u.cm,2);
  g.uniform2f(u.ek,k.W,k.H);g.uniform4f(u.hy,...k.hy);g.uniform4f(u.kr,...k.kr);g.uniform4f(u.du,...k.du);g.uniform4f(u.dm,...k.dm);g.uniform2f(u.zm,k.T,0);g.drawArrays(g.TRIANGLES,0,3)}
}
