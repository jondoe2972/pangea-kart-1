/* dag.js: gerçek fotoğrafların üstünde canlı kar, bulut, nefes buğusu.
   Zirve = kapak (zirveden savrulan kar), Tirman = deniz kıyısından zirveye */
'use strict';
const GUR=`float h1(vec2 q){q=fract(q*vec2(.1031,.1130));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*7.31);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
const mat2 D=mat2(.8,.6,-.6,.8);float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*gu(q);q=D*q*2.03+3.1;a*=.5;}return s;}float fb3(vec2 q){return .55*gu(q)+.29*gu(D*q*2.1+4.)+.16*gu(q*4.3+9.);}
/* rüzgârla uçan kar taneleri */
float kar(vec2 q,float t,float hz,float yog,float eg){float s=0.;for(int i=0;i<5;i++){float f=float(i),o=7.+f*f*2.6;vec2 e=normalize(vec2(1.,-eg));vec2 w=vec2(dot(q,e),dot(q,vec2(-e.y,e.x)));vec2 g=w*o;g.x-=t*hz*(4.6-f*.45);g.y-=t*(.9+f*.3)*(1.-min(hz*.25,.7))+sin(t*.8+f*2.+floor(g.x)*.0)*.3;vec2 d=floor(g);float r=h1(d+f*31.);vec2 p=fract(g)-.5-(vec2(h1(d+3.),h1(d+8.))-.5)*vec2(.3,.7);p.x/=1.+hz*2.2;float b=.022+.05*h1(d+15.);s+=smoothstep(b,b*(f<.5?.0:.35),length(p))*step(1.-yog,r)*(f<.5?.45:.95-.12*f);}return s;}`;
class Sahne{constructor(c){this.c=c}
  kur(fs){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}','in vec2 v;out vec4 o;uniform vec2 en;uniform float t;'+GUR+fs);this.va=g.createVertexArray();this.D=[];this.iyi=1}
  boyut(M,d=1.7){this.M=M;if(this.iyi)tuval(this.c,M,this.d0||d)}
  /* telefon yetişemezse çözünürlüğü bir kez düşür */
  olc(dt){this.or0=(this.or0||.016)*.95+Math.min(dt,.1)*.05;this.ks=(this.ks||0)+1;if(this.ks>70&&!this.d0&&this.or0>.027&&this.M){this.d0=1.15;this.boyut(this.M)}}
  cizim(t,f){const g=this.g,u=this.P.u;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.uniform2f(u.en,this.c.width,this.c.height);g.uniform1f(u.t,t);f(g,u);g.drawArrays(g.TRIANGLES,0,3)}}
/* --- kapak --- */
class Zirve extends Sahne{
  async yukle(){this.kur(`uniform sampler2D f;uniform float ka;uniform vec4 yr;/* fotoğrafın sol, üst, en, boy (ekran oranı) */
void main(){float A=en.x/en.y;vec2 u=(v-yr.xy)/yr.zw;vec3 c;vec3 ust=vec3(.105,.235,.455);
 if(u.y<.006){float k=clamp((yr.y-v.y)/max(yr.y,.01),0.,1.);vec3 b=textureLod(f,vec2(u.x,.012),5.).rgb;c=mix(mix(b,ust*1.02,smoothstep(0.,.35,k)),vec3(.030,.085,.225),smoothstep(.12,1.,k));}else c=texture(f,u).rgb;
 float gk=smoothstep(.10,.24,c.b-c.r);/* gök maskesi */
 vec3 b2=textureLod(f,vec2(u.x,.012),5.).rgb;
 /* zirveden sağa savrulan kar: fotoğraf birimiyle, zirve (.482,.139) */
 vec2 s=vec2((u.x-.480),(u.y-.142)*yr.w/yr.z/A);float x=s.x;
 float bos=0.;{float uz=max(x,0.)*3.1;vec2 q=vec2(x*6.-t*.62,s.y*13.);float w=fb(q+vec2(0.,t*.06)),w2=fb(q*2.3+vec2(-t*.5,w*2.));
  float ek=-.055*uz*uz-.01*uz+.11*(w-.47)*min(1.,uz*2.2)+.022*sin(uz*5.-t*.9)*uz;float gen=.011+.098*pow(uz,.95);float d=(s.y-ek*.6+.001)/gen;
  float lif=fb(vec2(x*8.-t*1.3+w2*1.3,(s.y-ek*.6)*30.+w*3.));float zr=smoothstep(-.012,.022,x)*exp(-max(0.,x)*3.4);bos=zr*exp(-d*d*1.1)*smoothstep(.22,.66,.62*w2+.46*lif+.16*exp(-uz*3.))*1.9;}
 /* sırt boyunca kalkan ince kar */
 float st=.142+max(0.,x)*max(0.,x)*1.9+max(0.,-x)*.55;float sd=(st-u.y);float tz=smoothstep(-.015,.0,sd)*exp(-max(0.,sd)*26.)*smoothstep(.42,.80,fb(vec2(u.x*17.-t*.9,u.y*24.+t*.12)))*smoothstep(.62,.30,abs(x)*1.9);
 vec3 kr=mix(vec3(.62,.74,.92),vec3(1.),smoothstep(0.,.8,bos));float al=clamp(bos+tz*.75,0.,1.)*ka;c=mix(c,kr,al*.93);
 vec2 q=vec2((v.x-.5)*A,v.y);float k=kar(q,t,.75,.13,.10);c+=k*vec3(.95,.97,1.)*.50*ka*smoothstep(.10,.55,v.y+.25);
 c*=1.-.32*smoothstep(.80,1.,v.y);o=vec4(c+(h1(v*en)-.5)*.012,1.);}`);
    if(!this.iyi)return;if(!this.d){const i=await GL.yuk('everest/kapak.avif');this.or=i.height/i.width;this.d=GL.doku(this.g,i,{mip:1})}}
  ciz(t,ka=1){if(!this.d)return;this.cizim(t,(g,u)=>{const A=this.c.width/this.c.height;/* dağın bütünü ekrana sığar */let en=1/.615,boy=en*A*this.or;if(boy<.60){en*=.60/boy;boy=.60}const sol=.5-.462*en,ust=Math.max(1-boy,.30-.139*boy);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.d);g.uniform1i(u.f,0);g.uniform4f(u.yr,Math.min(0,Math.max(1-en,sol)),ust,en,boy);g.uniform1f(u.ka,ka)})}
}
/* --- tırmanış --- istasyon: metre, resim, odak x, ek ayar */
const YER=[
{m:0,f:'kiyi',x:.40,y:.5,z:1},{m:2000,f:'orman',x:.5,y:.5,z:1},{m:3500,f:'vadi',x:.5,y:.5,z:1},{m:5364,f:'kamp',x:.74,y:.5,z:1,p:.27},{m:6500,f:'buzul',x:.42,y:.5,z:1},{m:8000,f:'olum',x:.60,y:.5,z:1,s:.17},{m:8849,f:'zirve',x:.61,y:.5,z:1}];
/* West 1996: basınç (torr); oran = bir nefeste gelen oksijen */
const basinc=m=>{const h=m/1000;return Math.exp(6.63268-.1112*h-.00149*h*h)},oksijen=m=>basinc(m)/basinc(0);
class Tirman extends Sahne{constructor(c){super(c);this.m=0;this.hd=0;this.nf=0;this.k=0}
  async yukle(){this.kur(`uniform sampler2D a,b;uniform vec4 ya,yb;/* odak x,y · en/boy oranı · büyütme */uniform float q,h,nef,gz,ruz,pa,pb,sa,sb;
/* pamuk yığını: yuvarlak tepeler */float pam(vec2 q,float t){float s=0.,a=.5;q+=.12*vec2(gu(q*3.+t*.05),gu(q*3.+9.));for(int i=0;i<5;i++){float g=gu(q);s+=a*(i<3?1.-abs(g*2.-1.)*.0-pow(abs(g*2.-1.),1.5):g);q=D*q*2.07+5.3;a*=.48;}return s*.86;}
vec2 yer(vec4 y,float kay,float bu,float pay,float su){float A=en.x/en.y/(1.-pay-su),V=(v.y-su)/(1.-pay-su);float w,z;if(A<y.z){z=1.;w=A/y.z;}else{w=1.;z=y.z/A;}float Z=y.w*bu;w/=Z;z/=Z;float ox=clamp(y.x,w*.5,1.-w*.5),oy=clamp(y.y+kay,z*.5,1.-z*.5);float Y=oy+(V-.5)*z;return vec2(ox+(v.x-.5)*w,Y>.995?1.99-Y:abs(Y-.004)+.004);}
vec3 al(sampler2D s,vec4 y,float kay,float bu,float l,float pay,float su){vec2 u=yer(y,kay,bu,pay,su);if(su>0.)l=max(l,smoothstep(su+.05,su-.10,v.y)*5.);float k=pay>0.?smoothstep(1.-pay-.10,1.-pay+.08,v.y):0.;l=max(l,k*4.5);vec3 c=l>.05?textureLod(s,u,l).rgb*.4+textureLod(s,u+vec2(.006,.004)*l*.35,l).rgb*.3+textureLod(s,u-vec2(.005,.006)*l*.35,l).rgb*.3:texture(s,u).rgb;return mix(c,c*.30+vec3(.010,.016,.028),k);}
void main(){float A=en.x/en.y;vec2 p=vec2((v.x-.5)*A,v.y);float yk=h/8849.,zv=smoothstep(.955,1.,yk);
 /* nefes buğusu: alttan yayılır, soluk alınca çekilir */
 float r=length(vec2(p.x*1.05,(v.y-1.02)*.95));float bn=fb3(p*5.+3.);float bug=nef*smoothstep(.12,.62,yk);float fog=smoothstep(.20+.52*bug,.02+.18*bug,r+.10*(bn-.5))*bug;
 /* kenarda buz */
 float ke=max(abs(v.x-.5)*2.,abs(v.y-.5)*2.*.985);float bz=0.,bz2=0.,buz=0.;if(yk>.5&&ke>.6){bz=fb(p*13.);bz2=1.-abs(2.*fb(p*vec2(30.,24.)+bz*3.)-1.);buz=smoothstep(1.03-.20*smoothstep(.55,1.,yk),1.07,ke+.20*(bz-.42)+.05*bz2)*smoothstep(.50,.92,yk);}
 float l=max(fog*5.2,buz*3.2);
 /* iki fotoğraf ve aralarından geçen bulut bankı */
 float cz=mix(-.42,1.42,q);float dl=q>0.&&q<1.?.16*(fb(vec2(p.x*3.2+t*.03,p.y*2.2-t*.02+q*2.))-.47)*2.:0.;float d=v.y-cz+dl;/* d>0: altta kalan */
 float eski=smoothstep(-.05,.05,d);float ic=smoothstep(0.,.06,q)*smoothstep(1.,.94,q);if(q<=0.)eski=1.;if(q>=1.)eski=0.;
 float sal=.004*sin(t*.5);vec3 ca=vec3(0.),cb=vec3(0.);if(eski>0.)ca=al(a,ya,-.16*q+sal,1.03+.20*q,l,pa,sa);if(eski<1.)cb=al(b,yb,.10*(1.-q)+sal,1.03+.16*(1.-q),l,pb,sb);vec3 c=mix(cb,ca,eski);
 /* gök yükseldikçe laciverte döner */
 float gk=smoothstep(.04,.22,c.b-c.r)*smoothstep(.75,.2,v.y);c=mix(c,c*vec3(.50,.60,.80),gk*smoothstep(.45,1.,yk)*(.75-.35*zv));
 if(ic>0.){vec2 w=vec2(p.x*2.6+t*.05*(1.+3.*ruz),v.y*2.6-cz*3.4);float y1=fb(w*1.1+vec2(t*.03,0.));vec2 iw=w*1.55+vec2(y1*.75,y1*.6-t*.02);float n=pam(iw,t);float ng=pam(iw+vec2(-.10,-.17),t);float n3=fb3(w*9.+y1*3.);
  float bant=exp(-pow(d*mix(3.1,2.5,ruz),2.));float yo=smoothstep(.20,.62,bant*1.02-.52+n*.92+.10*n3)*ic;float isk=clamp(.60+(n-ng)*2.7+.30*(n3-.5)+.35*(n-.45),0.,1.25);
  vec3 kg=mix(mix(vec3(.46,.55,.66),vec3(.30,.40,.60),yk),vec3(1.,.99,.97),clamp(isk,0.,1.));kg+=max(isk-1.,0.)*.3;c=mix(c,kg,yo*.985);
  float dis=smoothstep(.0,.9,bant)*ic*.30;c=mix(c,vec3(.86,.91,.97),dis*(1.-yo));}
 /* savrulan kar */
 float yg=smoothstep(.50,.80,yk)*(1.-.45*smoothstep(.95,1.,yk));if(yg>0.){float k=kar(p,t,.5+2.3*ruz,.07+.26*yg,.12+.16*ruz);c+=k*vec3(.95,.98,1.)*.50*yg;float se=fb(vec2(p.x*1.6-t*(.5+1.1*ruz),p.y*6.+p.x*1.4+t*.15));c=mix(c,vec3(.88,.93,1.),smoothstep(.50,.86,se)*.34*ruz*smoothstep(.15,1.,v.y));}
 /* buğu ve buz */
 c=mix(c,mix(c,vec3(.86,.91,.95),.62),fog*(.80+.2*bn));
 c=mix(c,vec3(.80,.89,.97)*(.62+.55*bz2),buz*.72);
 /* oksijen azaldıkça renk solar, görüş kenarlardan daralır */
 float hp=smoothstep(.55,1.,yk);c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),hp*(.22-.18*zv));c*=1.+.03*zv;vec2 m=vec2((v.x-.5)*1.42,(v.y-.50)*1.12);float R=length(m);float dar=(mix(1.25,.80,hp)+.30*zv)-.075*hp*(1.-nef)-.02*gz;c*=1.-.93*smoothstep(dar-.42,dar+.10,R)*smoothstep(.30,.95,yk);
 c*=1.-.30*smoothstep(.30,.0,v.y);c*=1.-.42*smoothstep(.62,1.,v.y);o=vec4(c+(h1(v*en+t)-.5)*.016,1.);}`);
    if(!this.iyi)return;await this.al(0);this.al(1)}
  async al(i){if(i<0||i>=YER.length||this.D[i])return;this.D[i]={};const r=await GL.yuk('everest/'+YER[i].f+'.avif').catch(()=>null);if(r)this.D[i]={d:GL.doku(this.g,r,{mip:1}),or:r.width/r.height};else this.D[i]=null}
  /* metre → hangi iki fotoğraf, aradaki yer */
  yer(){let i=0;while(i<YER.length-2&&this.m>=YER[i+1].m)i++;return[i,kis((this.m-YER[i].m)/(YER[i+1].m-YER[i].m))]}
  ciz(t,ruz=1){if(!this.iyi)return;const[i,q0]=this.yer();for(let j=i-1;j<i+3;j++)this.al(j);const a=this.D[i]?.d?this.D[i]:null,b=this.D[i+1]?.d?this.D[i+1]:null;if(!a&&!b)return;const q=a?b?q0:0:1,A=a||b,B=b||a;const yk=this.m/8849;
    this.cizim(t,(g,u)=>{g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,A.d);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B.d);g.uniform1i(u.a,0);g.uniform1i(u.b,1);const y=(n,k,d)=>g.uniform4f(n,k.x,k.y,d.or,k.z);y(u.ya,YER[i],A);y(u.yb,YER[i+1],B);g.uniform1f(u.q,q);const pj=this.c.width/this.c.height<.8?1:0;g.uniform1f(u.pa,a?(YER[i].p||0)*pj:(YER[i+1].p||0)*pj);g.uniform1f(u.pb,(YER[i+1].p||0)*pj);g.uniform1f(u.sa,((a?YER[i]:YER[i+1]).s||0)*pj);g.uniform1f(u.sb,(YER[i+1].s||0)*pj);g.uniform1f(u.h,this.m);g.uniform1f(u.nef,this.nf);u.gz&&g.uniform1f(u.gz,Math.sin(t*5.5)*.5+.5);g.uniform1f(u.ruz,kis((yk-.55)/.35)*(1-.72*kis((yk-.95)/.05))*ruz)})}
}
