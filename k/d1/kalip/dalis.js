/* dalis: "Yüzeyden dibe dal". Su tek gölgelendiricide hesaplanır: gerçek derinlikte (metre) her renk kendi hızıyla söner (Beer-Lambert), yüzey alttan Snell penceresiyle görünür,
   ışık huzmeleri dalganın ışık oyunundan izdüşürülür, fotoğraf derinlik haritasıyla suyun içinden belirir. Motorun tuvalinde ve kendi dokularıyla çizer: ikinci WebGL bağlamı yok.
   Yeni konu yalnız veridir: v.dalis. Alanlar: kalip/KALIP.md, "dalis". */
'use strict';
{const NT=3;
/* döşenen dalga dokusu: rg yüzeyin eğimi, b ışık oyunu, a dalga yüksekliği. Her karede 256×256 çizilir */
const WFS=`in vec2 v;uniform float t;out vec4 o;const float T=6.2831853;
float h(vec2 p){float s=0.;s+=.30*sin(T*(p.x+2.*p.y)+t*1.3);s+=.24*sin(T*(3.*p.x-p.y)-t*1.7);s+=.17*sin(T*(2.*p.x+5.*p.y)+t*2.3+1.);s+=.12*sin(T*(-6.*p.x+4.*p.y)+t*2.9+2.);s+=.08*sin(T*(9.*p.x+5.*p.y)-t*3.6);s+=.055*sin(T*(-7.*p.x+13.*p.y)+t*4.4+4.);s+=.035*sin(T*(17.*p.x+11.*p.y)-t*5.6);return s;}
void main(){float e=1./256.,a=h(v),x=h(v+vec2(e,0.)),y=h(v+vec2(0.,e));vec2 p=mod(v*T,T)-250.,i=p;float c=1.,q=t*.62;
 for(int n=0;n<5;n++){float k=q*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));}
 c=1.17-pow(c/5.,1.4);c=pow(abs(c),8.);o=vec4(.5+(a-x)*4.,.5+(a-y)*4.,clamp(c*.55,0.,1.),.5+a*.5);}`;
const FS=`in vec2 v;uniform sampler2D A,dA,B,dB,W,G;uniform vec2 en,ka,kb,by,kr;uniform vec4 oa,ob,lam,fo,kab,gol;uniform vec3 K,C,zr,gk;uniform float t,d,dip,eg,py,hz,hat,E,zem,ad,dal,cam;uniform vec4 tb[${NT}];uniform vec3 tr[${NT}];out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}vec2 ay(vec2 k){return clamp(1.-abs(1.-abs(k)),.002,.998);}
vec3 vur(sampler2D S,sampler2D D,vec2 q,vec2 c,float z,vec2 s,out vec4 dm){float e=1.,h=0.,hp=0.,dp=1.;vec2 k=q,kp=q;
 for(float i=0.;i<=20.;i++){e=1.-i/20.;k=c+(q-c)/max(.2,1.+z*(.30+1.20*e))-s*(e-.42);h=texture(D,ay(k)).r;if(h>=e)break;kp=k;hp=h;dp=e;}
 for(int i=0;i<4;i++){float m=(e+dp)*.5;vec2 km=c+(q-c)/max(.2,1.+z*(.30+1.20*m))-s*(m-.42);float hm=texture(D,ay(km)).r;if(hm>=m){e=m;k=km;h=hm;}else{dp=m;kp=km;hp=hm;}}
 float a=dp-hp,b=max(h-e,0.);k=mix(kp,k,clamp(a/(a+b+1e-4),0.,1.));dm=vec4(h,texture(D,ay(k)).g,k);return textureGrad(S,ay(k),dFdx(q),dFdy(q)).rgb;}
/* katmanlı tanecikler: hz büyüdükçe akıntı çizgisine döner */
float kar(vec2 p,float s,float n,float y,float r){float st=1.+hz*(5.+n);vec2 q=p*s+vec2(kr.x*s*.5+n*3.7+.14*sin(t*.5+n),-y*s*.16);q.y=q.y/st;vec2 i=floor(q),f=fract(q)-.5;float a=h1(i+n*17.);vec2 g=f-(vec2(h1(i+n+3.1),h1(i+n+7.7))-.5)*.62;g.y*=mix(1.,st,.82);float w=r*(.35+.9*a);return smoothstep(w,w*.22,length(g))*step(.42,h1(i+n*5.3))*(.35+.65*a)/(1.+hz*1.6);}
/* kabarcık: ince parlak halka, üstünde ışık noktası */
vec2 kbc(vec2 p,float s,float n){vec2 q=p*s;q.x+=.10*sin(q.y*1.7+t*2.+n);q.y-=t*(.7+.35*n);q+=n*5.3;vec2 i=floor(q),f=fract(q)-.5;float a=h1(i+n*9.);vec2 g=f-(vec2(h1(i+2.),h1(i+5.))-.5)*.6;float w=.05+.17*a*a,l=length(g*vec2(1.,1.+.25*a))/w,m=step(.55,h1(i+n+11.));return m*vec2(smoothstep(1.,.90,l)*(.10+.9*smoothstep(.55,1.,l)),smoothstep(.34,.10,length(g/w+vec2(.32,-.38))));}
/* tabaka: yatay bulanık katın ışın boyunca kalınlığı */
float kat(vec4 b,float y,float L,vec2 hx,float x){y=(y<0.?-1.:1.)*max(abs(y),.006);float w=max(b.y,.05),a=clamp((b.x-d)/w,-9.,9.),u=clamp((b.x-d+y*L)/w,-9.,9.),p=.5*abs(tanh(u)-tanh(a))/abs(y);float lo=clamp(log2(1.+x*.35),0.,6.),n=textureLod(G,hx/52.,lo).r*.45+textureLod(G,hx/13.+.4,lo).r*.33+textureLod(G,hx/3.7+t*.004,lo+1.).r*.22;n=mix(n,.5,smoothstep(20.,110.,x));return p*b.z*mix(1.,smoothstep(.12,.86,n)*1.9,b.w);}
vec3 su(vec2 p,float dd,out vec3 dir){float ce=cos(eg),se=sin(eg);vec3 r=normalize(vec3(p.x,p.y,1.02));dir=vec3(r.x,r.y*ce+r.z*se,r.z*ce-r.y*se);float y=dir.y;
 vec3 c=K*2.1+ad,I=exp(-K*dd),m=c-K*y*.98;float L=9e3;bool ust=y>.0005,alt=y<-.0005&&zem>.5;if(ust)L=dd/y;if(alt)L=max(dip-dd,.12)/-y;
 vec3 sd=normalize(vec3(.30,1.,.42));vec3 T=exp(-m*L);float gun=max(dot(dir,sd),0.);vec3 is=C*I*c/m*(1.-T)*(.78+.34*gun*gun+.75*pow(gun,10.));
 /* ışık huzmeleri */float hk=gk.x*exp(-dd*max(K.g,.035)*.75);if(hk>.012){float top=0.,ag=0.,mx=min(L,2.6/max(c.g,.05)),j=h1(v*en+fract(t)*31.);for(float i=0.;i<9.;i++){float q=(i+j)/9.,l=q*q*mx;vec3 P=dir*l;float dp=max(dd-P.y,0.);vec2 u=P.xz+vec2(kr.y,0.)+sd.xz/sd.y*dp;float w=exp(-c.g*l)*(q+.05);top+=textureLod(W,u/(5.5*gk.y),clamp(log2(1.+dp*.5),0.,4.2)).b*w;ag+=w;}/* güneşe doğru toplanan demetler */vec3 ux=normalize(cross(sd,vec3(0.,0.,1.))),uy=cross(sd,ux);float ph=atan(dot(dir,uy),dot(dir,ux))/6.2831853;float s1=textureLod(G,vec2(ph*7.,t*.013),1.).r,s2=textureLod(G,vec2(ph*19.+.3,.5-t*.021),1.).r,sf=smoothstep(.46,.80,s1)*.75+smoothstep(.50,.86,s2)*.55;
  is*=mix(1.,.50+2.0*top/ag+sf*1.5*smoothstep(.15,.93,gun),min(hk,1.));}
 vec3 col=is;
 if(ust){vec2 h=dir.xz*L+vec2(kr.y,0.);float lo=clamp(log2(1.+L*3./gk.y)-1.5,0.,6.);vec3 a=textureLod(W,h/(5.5*gk.y),lo).rgb,b=textureLod(W,h/(1.45*gk.y)+.3,min(lo+1.9,7.)).rgb;vec3 b2=textureLod(W,(h.yx+.7)/(.52*gk.y)+t*.02,min(lo+3.2,7.)).rgb;vec2 e=((a.rg-.5)*1.05+(b.rg-.5)*.95+(b2.gr-.5)*.9)*dal;vec3 n=normalize(vec3(e.x,1.,e.y));float ci=dot(dir,n),kk=1.-1.777*(1.-ci*ci),wk=smoothstep(-.30,.80,kk+(b.b-.2)*.35);vec3 rf=normalize(1.333*dir+(sqrt(max(kk,.004))-1.333*ci)*n);vec3 g=C*c/(c+K)*.62*(.65+1.1*a.b);
   vec3 gok=mix(vec3(.50,.78,.92),vec3(.20,.50,.92),clamp(rf.y,0.,1.))*(.42+.55*a.b+.55*b.b+.35*rf.y),sa=normalize(vec3(.40,1.,.56));float s=max(dot(rf,sa),0.);gok+=vec3(1.,.93,.78)*(pow(s,300.)*22.+pow(s,30.)*1.5+pow(s,6.)*.40);g=mix(g,gok*gk.z,wk);
   col+=g*exp(-c*.82*L);}
 if(alt){vec2 h=dir.xz*L+vec2(kr.y,py*.0);float lo=clamp(log2(1.+L*2.)-1.,0.,7.);vec2 u=h/3.1;float n0=textureLod(G,u,lo).r,n1=textureLod(G,vec2(u.x*.83-u.y*.56,u.x*.56+u.y*.83)*2.9+.2,max(lo-.4,0.)).r,n2=textureLod(G,u*.21+.6,0.).r,n3=textureLod(G,vec2(u.x*.6+u.y*.8,u.y*.6-u.x*.8)*6.7,lo).r;float x1=textureLod(G,u+vec2(.012,.0),lo).r-n0,y1=textureLod(G,u+vec2(0.,.012),lo).r-n0;
   float ri=zem<1.5?.5+.5*sin((h.y+n2*2.6+n0*.55)*8.5/gk.y+n1*.8):zem<2.5?n1:0.,cat=0.;if(zem>2.5){/* tuz kabuğu: çokgen çatlaklar */vec2 q=h*2.1/gk.y+n0*.5,iq=floor(q);float f1=9.,f2=9.;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 w=iq+vec2(a,b);vec2 r2=w+vec2(h1(w),h1(w+4.3))-q;float e2=dot(r2,r2);if(e2<f1){f2=f1;f1=e2;}else if(e2<f2)f2=e2;}cat=smoothstep(.16,.0,sqrt(f2)-sqrt(f1));ri=.45+.4*n1+.75*cat;}
   vec3 al=zr*(.55+.40*ri+.55*(n0-.5)+.50*(n3-.5));vec3 nn=normalize(vec3(-x1*5.,1.,-y1*5.));vec3 li=exp(-K*dip)*(.55+1.9*textureLod(W,h/(5.5*gk.y)+sd.xz*dip*.18,clamp(log2(1.+dip*.35),0.,4.5)).b)*(.6+.6*dot(nn,sd));
   vec3 lv=normalize(vec3(.25,.55,-.35));float lp=2.6*lam.z*exp(-dot(p-lam.xy,p-lam.xy)*1.9)*exp(-L*.10)*(.35+1.0*max(dot(nn,lv),0.));vec3 yz2=al*(li+lp*vec3(1.,.97,.90)/E*1.5*exp(c*.45*min(L,60.)));
   if(gol.w>0.){/* dipteki göl: tuzlu su kendi yüzeyini kurar, kıyısı açık renkli */float kn=textureLod(G,h/26.+.13,0.).r*.75+textureLod(G,h/5.3,0.).r*.25,ic3=h.y*.055-.12-(kn-.5)*1.5+abs(h.x)*-.012,m=smoothstep(-.012,.018,ic3),ry=exp(-abs(ic3+.012)*34.),kr2=exp(-max(-ic3,0.)*9.)*(1.-m);
    vec2 e=((textureLod(W,h/7.+t*.004,lo+1.5).rg-.5)+(textureLod(W,h/2.1-t*.006,lo+2.).rg-.5)*.7)*.55;vec3 wn=normalize(vec3(e.x,1.,e.y)),rf=reflect(dir,wn);float sp=pow(max(dot(rf,normalize(vec3(.05+lam.x*.6,.42,.9))),0.),60.),fz=pow(1.-clamp(-dir.y,0.,1.),3.);
    float li2=lam.z*(.45+2.2*exp(-dot(p-lam.xy,p-lam.xy)*1.7));vec3 su2=(gol.rgb*(.20+.55*fz+.35*n1)+vec3(.75,.95,1.)*sp*1.1)*li2/E;yz2=mix(yz2*(2.2+2.6*kr2),su2,m)+vec3(1.,.93,.78)*ry*li2*.95*(.45+.8*n1)/E;}
   col+=yz2*exp(-c*.8*min(L,60.));}
 /* fenerin sudaki izi */if(lam.z>.01){float r2=dot(p-lam.xy,p-lam.xy);col+=(C*.7+.09)*lam.z*(.16*exp(-r2*2.4)+.05*exp(-r2*.6))*(.72+.56*texture(G,p*.33+vec2(t*.011,-py*.045)).r)/E;}
 for(int i=0;i<${NT};i++)if(tb[i].z>.001){float l=min(L,150.),x=(d-tb[i].x)*y>0.?min((d-tb[i].x)/y,150.):150.;x=mix(x,150.,exp(-abs(y)*60.));float a=1.-exp(-kat(tb[i],y,l,dir.xz*x+vec2(kr.x*4.,0.),x));float r2=dot(p-lam.xy,p-lam.xy),nn2=texture(G,p*vec2(.22,.5)+vec2(t*.006+kr.x*.2,-py*.03)).r;vec3 q=tr[i]*(I*C*2.6+dot(I,vec3(.2,.5,.3))*.22+(lam.z*(.22+1.5*exp(-r2*1.3))*(.35+1.3*nn2)+.018)/E);col=mix(col,q,a);}
 return col;}
void main(){vec2 as=vec2(en.x/en.y,1.),p=vec2(v.x-.5,.5-v.y)*as*1.16;float yu=1.-v.y,wl=2.;
 if(hat<1.5){float n=texture(G,vec2(v.x*.22+t*.021,t*.013)).r-.5,n2=texture(G,vec2(v.x*.9-t*.05,t*.031+.4)).r-.5;wl=hat+n*.16+n2*.045+.010*sin(v.x*7.+t*2.1);}
 float ic=smoothstep(wl+1.2/en.y,wl-1.2/en.y,yu);vec3 col=vec3(0.);vec4 dm;
 if(ic>0.){float dd=max(d,.02);if(wl<1.6)dd=max(.05,dd+(wl-.5)*.12);vec3 dir;col=su(p,dd,dir);col=1.-exp(-col*E);
  /* uzak tanecikler */vec3 pr=mix(col*1.9+.03,vec3(.80,.90,.92),.34);float ls=lam.z*exp(-dot(p-lam.xy,p-lam.xy)*2.6);float par=min(1.,dot(exp(-K*d),vec3(.3,.5,.4))*E*.7)+ls*1.5;par=min(par,1.5);float yk=1.;
  col+=pr*par*(kar(p,15.,1.,py*.75,.085)*.30+kar(p,8.5,2.,py,.085)*.42);
  /* fotoğraf: fo = var mı, uzaklık, öznenin kesilme payı, yakınlaşma */
  if(fo.x>.001){vec2 q=oa.xy+(v-.5)*oa.zw;vec4 e;vec3 P=vur(A,dA,q,ka,fo.w,by,e);vec3 kt=K/min(K.r,min(K.g,K.b));kt=mix(vec3(1.),min(kt,vec3(5.)),.42);
   float uz=fo.y*(1.22-e.x),al=fo.x;if(fo.z>.001){vec2 ic2=smoothstep(vec2(0.),vec2(.03),e.zw)*smoothstep(vec2(1.),vec2(.97),e.zw);float m=smoothstep(.30,.80,e.y)*ic2.x*ic2.y;al*=mix(1.,m,fo.z)*mix(1.,.16+.84*smoothstep(.12,.62,dot(P,vec3(.3,.5,.2))),cam);P=mix(P,P*mix(vec3(1.),1.-exp(-K*0.-C*3.),.10),fo.z);}
   vec3 Tr=exp(-uz*kt)*al;float lk=exp(-dot(p-lam.xy*.6,p-lam.xy*.6)*1.35);P*=mix(1.,.24+.86*lk,lam.w);col=mix(col,P,Tr);}
  /* yakın tanecikler */col+=pr*par*(kar(p,4.6,3.,py*1.5,.060)*.42+kar(p,2.3,4.,py*2.3,.045)*.26);
  if(kab.x>.004){vec2 b=vec2(0.);vec2 pb=p-vec2(kab.y,0.);float ge=kab.z>0.?exp(-min(pb.x*pb.x/(kab.z*kab.z*(1.15+.5*p.y)*(1.15+.5*p.y)),40.)):1.;b+=kbc(pb,5.,1.)*.8;b+=kbc(pb,9.,2.)*.8;b+=kbc(pb,16.,3.)*.6;b*=ge*kab.x;col+=(mix(col,vec3(.85,.95,1.),.55)*b.x*.55+b.y*.8)*clamp(par+.18,0.,1.);}}
 if(ic<1.){vec4 e;vec2 q=ob.xy+(v-.5)*ob.zw;float u=max((yu-wl)*en.y,0.);q.y+=.018*exp(-u/9.);vec3 P=vur(B,dB,q,kb,0.,by,e);P*=1.-.55*exp(-u/3.2);P+=.30*exp(-min((u-5.)*(u-5.)*.2,40.));col=mix(P,col,ic);}
 if(wl<1.6){float u=max((wl-yu)*en.y,0.);col+=ic*vec3(.80,.95,1.)*(.34*exp(-u/4.)+.10*exp(-u/26.));}
 col+=(h1(v*en+fract(t)*7.)-.5)*.014;o=vec4(col,1.);}`;
const gurultu=()=>{const n=256,a=new Float32Array(n*n);let top=0;for(let o=0,f=4,g=.5;o<6;o++,f*=2,g*=.55){const r=new Float32Array(f*f);let s=o*977+13;for(let i=0;i<f*f;i++){s=(s*16807+7)%2147483647;r[i]=s/2147483647}top+=g;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/n*f,Y=y/n*f,i=X|0,j=Y|0;let u=X-i,v=Y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(p,w)=>r[(w%f)*f+p%f];a[y*n+x]+=g*lerp(lerp(q(i,j),q(i+1,j),u),lerp(q(i,j+1),q(i+1,j+1),u),v)}}const b=new Uint8Array(n*n);for(let i=0;i<n*n;i++)b[i]=kis((a[i]/top-.5)*1.8+.5)*255;return b};
/* hazır su türleri: K metrede sönme (kırmızı, yeşil, mavi), C suyun saçtığı renk, ad asıltı */
const SU={
 acik:{K:[.34,.062,.030],C:[.030,.34,.66],ad:.010},
 mavi:{K:[.36,.085,.048],C:[.035,.37,.60],ad:.018},
 yesil:{K:[.40,.105,.130],C:[.050,.44,.40],ad:.035},
 bulanik:{K:[.46,.21,.30],C:[.13,.42,.30],ad:.12},
 kahve:{K:[.42,.62,1.10],C:[.42,.33,.15],ad:.35},
 buz:{K:[.30,.060,.045],C:[.06,.42,.58],ad:.008},
 pembe:{K:[.13,.60,.40],C:[1.05,.47,.58],ad:.24}};
const ZM={kum:1,camur:2,tuz:3};
/* ---------- dalış ---------- */
class Dalis{
  constructor(K,v){this.K=K;this.v=v;const d=this.d=v.dalis,s={...SU[(d.su||{}).tur||'mavi'],...d.su};this.su=s;this.s=0;this.t=0;this.py=0;this.px=0;this.kx=0;this.hz=0;this.eg=.3;this.lm=[0,.06];this.ln=[0,.06];this.oto=0;this.dis=null;
    this.dip=d.dip;this.sig=d.dip<12;
    /* zaman çizelgesi (saniye): giriş, sonra her durak için iniş + duruş */
    const D=this.D=[{z:0,c:d.giris,giris:1},...d.durak];let t=0;const say=(d.sure||29.4),yol=1.75,top=D.reduce((a,x)=>a+this.oku(x),0),k=(say-yol*(D.length-1))/top;for(const x of D){x.t0=t+(x.giris?0:yol);x.t1=x.t0+this.oku(x)*Math.min(k,1.25);t=x.t1}this.SUR=t}
  oku(x){return 1.5+(x.c||'').length/34}
  /* s saniyesindeki durum: i = son gelinen durak, u = sonrakine iniş (0-1) */
  yer(s){const D=this.D;let i=0;while(i<D.length-1&&s>D[i].t1)i++;if(s>=D[i].t0||i===0)return{i,u:0,k:s-D[i].t0};return{i:i-1,j:i,u:(s-D[i-1].t1)/(D[i].t0-D[i-1].t1)}}
  derin(y){const a=this.D[y.i].z;if(!y.u)return a;const b=this.D[y.j].z,k=Math.max(this.sig?.25:2,this.dip*.012),u=y.u,e=u*u*u*(u*(6*u-15)+10);return Math.exp(lerp(Math.log(a+k),Math.log(b+k),e))-k}
  durum(s,dt=0){const y=this.y=this.yer(s),D=this.D,sn=this.su,z=this.z=this.derin(y);this.s=s;
    /* su çizgisi: giriş cümlesi okunurken yükselir */const g=D[0].t1;this.hat=s>=g?9:lerp(-.16,1.22,yum(g*.42,g,s)**1.15);const zg=s<g?lerp(this.sig?.12:.5,this.sig?.2:1.1,yum(g*.4,g,s)):0;this.zc=Math.min(Math.max(z,zg,this.sig?.2:1.1*(s>=g)),this.dip-(this.d.pay??(this.sig?.38:3.2)));
    const I=sn.K.map(k=>Math.exp(-k*this.zc)),L=.25*I[0]*sn.C[0]+.55*I[1]*sn.C[1]+.3*I[2]*sn.C[2],L0=.25*sn.C[0]+.55*sn.C[1]+.3*sn.C[2];this.E=(this.d.poz||1)*2.35*Math.pow(L/L0+1e-6,-.45);this.isik=L/L0;this.lam=this.d.fener===0?0:yum(.035,.0025,L/L0);
    /* fotoğraf: iner inmez belirir, sonraki inişin başında yukarıda kalır */let f=null;const yk=(x,q)=>{if(D[q].f!=null)f={q,x}};if(y.u){if(y.u<.42)yk(-1+y.u/.42*1+1,y.i);else yk(-(1-(y.u-.42)/.58),y.j)}else yk(0,y.i);
    if(f&&f.x>0&&y.u&&D[y.i].giris)f=null;this.f=f;
    /* bakış: inerken aşağı, durakta istenen yere */const b=x=>x.bak??(x.giris?.46:x.z>=this.dip*.985&&this.d.zemin?-.42:this.sig?.12:x.z<40?.42:x.z<150?.2:0),eh=y.u?lerp(lerp(b(D[y.i]),b(D[y.j]),yum(.2,.9,y.u)),this.sig?.05:lerp(.52,-.30,kis(z/(1.4/sn.K[1]*3))),Math.sin(Math.PI*y.u)*.7):b(D[y.i]);this.eh=eh;
    const vh=y.u?Math.sin(Math.PI*y.u)**1.6:0;if(dt){this.hz+=(vh-this.hz)*(1-Math.exp(-dt*8));this.eg+=(eh-this.eg)*(1-Math.exp(-dt*3.4))}else{this.hz=vh;this.eg=eh}
    this.ak=this.akis(z)}
  akis(z){const a=this.d.akinti;if(!a)return .05;let i=0;while(i<a.length-1&&z>a[i+1][0])i++;const b=a[i+1];return b?lerp(a[i][1],b[1],kis((z-a[i][0])/(b[0]-a[i][0]))):a[i][1]}
  adim(dt){this.t+=dt;if(sakin)dt=0;const y=this.s;this.py+=dt*(.07+this.hz*4.4);this.px+=dt*this.ak*.8;this.kx+=dt*(.05+this.ak*.25);for(let i=0;i<2;i++)this.lm[i]+=(this.ln[i]-this.lm[i])*(1-Math.exp(-dt*5))}
  kur(){const g=this.K.S.g;if(!g||this.P&&this.gg===g&&g.isProgram(this.P.p))return!!g;this.gg=g;const tam='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';this.P=GL.prog(g,tam,FS);this.PW=GL.prog(g,tam,WFS);this.va=g.createVertexArray();
    const yap=(ic,veri)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,ic,256,256,0,ic===g.R8?g.RED:g.RGBA,g.UNSIGNED_BYTE,veri);g.generateMipmap(g.TEXTURE_2D);for(const[p,w]of[[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT]])g.texParameteri(g.TEXTURE_2D,p,w);return t};
    this.tg=yap(g.R8,gurultu());this.tw=yap(g.RGBA8,null);this.fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.tw,0);g.bindFramebuffer(g.FRAMEBUFFER,null);return true}
  ciz(){const S=this.K.S,g=S.g;if(!S.W)return;if(!g)return this.duz();if(!S.P||g.isContextLost())return;this.kur();const W=S.c.width,H=S.c.height,d=this.d,sn=this.su,y=this.y,D=this.D,F=this.v.foto,U=this.P.u,T=sakin?3.1:this.t%3600;
    g.disable(g.BLEND);g.bindVertexArray(this.va);if(this.isik*this.E>.02||this.hat<2){g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,256,256);g.useProgram(this.PW.p);g.uniform1f(this.PW.u.t,T);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tw);g.generateMipmap(g.TEXTURE_2D)}
    g.viewport(0,0,W,H);g.useProgram(this.P.p);const f=this.dis||this.durakFoto(),yz=d.yuz??this.v.kf??0,a=f?f.i:yz;
    [[S.T[a],'A'],[S.D[a]||S.dz,'dA'],[S.T[yz],'B'],[S.D[yz]||S.dz,'dB'],[this.tw,'W'],[this.tg,'G']].forEach(([x,n],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);g.uniform1i(U[n],i)});
    const f2=(n,a)=>g.uniform2f(U[n],...a),f3=(n,a)=>g.uniform3f(U[n],...a),f4=(n,a)=>g.uniform4f(U[n],...a),f1=(n,a)=>g.uniform1f(U[n],a);
    f2('en',[W,H]);f2('by',S.by);f2('ka',F[a].poz);f2('kb',F[yz].poz);f2('kr',[this.px,this.kx]);f4('ob',S.pen(d.yuzOd||(yz===(this.v.kf||0)&&this.v.kod)||[...F[yz].poz,1]));f4('oa',f?f.pen:[.5,.5,1,1]);f4('fo',f?[f.a,f.uz,f.kes,f.yak]:[0,0,0,0]);
    const la=this.lam;f4('lam',[this.lm[0],this.lm[1],la,la*(f?.lk??1)]);f3('K',sn.K);f3('C',sn.C);f3('zr',d.zeminRenk||[.62,.56,.44]);const og=this.sig?.35:1;f3('gk',[d.huzme??1,d.olcek||og,d.gok??1]);
    f1('t',T);f1('d',this.zc);f1('dip',this.dip);f1('eg',this.eg);f1('py',this.py);f1('hz',this.hz);f1('hat',this.hat);f1('E',this.E);f1('zem',ZM[d.zemin]||0);f1('ad',sn.ad);f1('dal',d.dalga??1);f1('cam',f?.cam||0);f4('gol',d.gol?[...d.gol,1]:[0,0,0,0]);
    const kb=d.kabarcik,gb=this.D[0].t1,gr=this.s>gb*.75?yum(gb*.75,gb,this.s)*(1-yum(gb,gb+1.7,this.s)):0,gz=kb?yum(kb[0],kb[1],this.z)*(kb[2]??1):0;f4('kab',gz>gr?[gz,kb[3]||0,.13,0]:[gr,0,0,0]);
    const tb=d.tabaka||[],q=new Float32Array(NT*4),r=new Float32Array(NT*3);tb.slice(0,NT).forEach((b,i)=>{q.set([b.z,b.kal||6,b.guc??1,b.girinti??.6],i*4);r.set(b.renk||[.5,.55,.5],i*3)});g.uniform4fv(U.tb,q);g.uniform3fv(U.tr,r);g.drawArrays(g.TRIANGLES,0,3)}
  /* o anki durağın fotoğrafı: kadraj, uzaklık, dikey kayma */
  durakFoto(){const f=this.f;if(!f)return null;const d=this.D[f.q],i=d.f,S=this.K.S,F=this.v.foto[i],x=f.x,gel=x<0?-x:0,git=x>0?x:0,od=d.od||[...F.poz,1,.40],p=S.pen(od),kes=d.kes??(0),dr=kis((this.s-d.t0)/6,-.2,1);let[a,b,w,h]=p;
    if(kes){/* kesilmiş özne suda serbestçe süzülür */const o=d.boy||1;w=p[2]/o;h=p[3]/o;a=od[0]-(((d.yer||[.5,.4])[0])-.5)*w;b=od[1]-(((d.yer||[.5,.4])[1])-.5)*h;b-=h*(gel*gel*.75-git*.85);if(!sakin){b+=h*.014*Math.sin(this.t*.9);a+=w*.018*Math.sin(this.t*.53);const n=d.nabiz?Math.sin(this.t*2.3)*d.nabiz:0;w*=1+.022*n;h*=1-.020*n}}
    else b-=h*(gel*gel*.13-git*git*.20);
    const uz=(d.sis??.10)+(kes?1.7:6.5)*(gel*gel*(1.6-gel*.6))+(kes?2.6:9)*git*git;return{i,pen:[a,b,w,h],uz,a:kis(1.9-1.6*Math.max(gel,git)*1.18),kes,yak:sakin?0:.10+.10*dr-.16*gel+.10*git,lk:d.lk,cam:d.cam}}
  /* WebGL yoksa: her durak için üretilmiş bir su karesi ve fotoğraflar sakin karışımla */
  duz(){const S=this.K.S,x=S.x,W=S.c.width,H=S.c.height,v=this.v,sn=this.su,yd=this.yd,cz=(k,i,od,a)=>{const im=S.im[i],p=S.pen(od,W,H);if(!im||a<=0)return;const w=im[0].naturalWidth/im[2],h=im[0].naturalHeight;x.globalAlpha=a;x.drawImage(im[0],(im[1]+p[0]-p[2]/2)*w,(p[1]-p[3]/2)*h,p[2]*w,p[3]*h,0,0,W,H);x.globalAlpha=1};x.setTransform(1,0,0,1,0,0);
    const g=x.createLinearGradient(0,0,0,H);[0,.5,1].forEach((q,i)=>{const z=this.zc*(i===0?.72:i===1?1:1.25);g.addColorStop(q,'rgb('+sn.K.map((k,j)=>255*(1-Math.exp(-sn.C[j]*Math.exp(-k*z)*this.E*(1.5-.55*i)))|0)+')')});x.fillStyle=g;x.fillRect(0,0,W,H);
    if(yd){const n=yd.naturalWidth/yd.naturalHeight/.5+.5|0,w=yd.naturalWidth/n,y=this.y,q=Math.min(n-1,y.i+(y.u||0)),i=Math.min(q|0,n-2),c=(j,a)=>{x.globalAlpha=a;const o=Math.max(W/w,H/yd.naturalHeight);x.drawImage(yd,j*w,0,w,yd.naturalHeight,(W-w*o)/2,(H-yd.naturalHeight*o)/2,w*o,yd.naturalHeight*o)};c(i,1);c(i+1,q-i);x.globalAlpha=1}
    const yz=this.d.yuz??v.kf??0;if(this.hat<2)cz(0,yz,this.d.yuzOd||(yz===(v.kf||0)&&v.kod)||[...v.foto[yz].poz,1],1-yum(.2,1,this.hat));const f=this.f;if(f){const d=this.D[f.q];cz(0,d.f,d.od||[...v.foto[d.f].poz,1,.4],1-yum(0,.8,Math.abs(f.x)))}}
}
/* ---------- kalıp ---------- */
const MT=(z,s)=>s?(z<.975&&z>0?Math.round(z*20)*5+' cm':String((Math.round(z*10)/10).toFixed(z?1:0)).replace('.',',')+' m'):nf(z<100?z:z<1000?Math.round(z/1):Math.round(z/1))+' m';
KALIP.dalis={css:1,
 kunye:{n:'Derinlikler yaklaşıktır.',c:'Su, ışık ve tanecikler gerçek derinliğe göre hesaplanmış canlandırmadır; deniz dibi temsilîdir.'},
 sayfalar(K,v){const g=v.dalis.duzen||'sol';return[K.kapak(),{id:'dalis',ad:v.dalis.baslik||'Dibe dal',foto:null,ek:`dls u-${g} o-${v.dalis.gosterge||'sutun'}`,yer:'alt',nu:[255,255,255],na:[255,255,255],html:`<div class="ort"></div><canvas class="cz" aria-hidden="true"></canvas><div class="gy"><b class="sy0" aria-hidden="true">0 m</b><p class="c" aria-live="polite"></p><p class="ip">${v.dalis.ipucu||'Dalmak için basılı tut ya da sola çek.'}</p></div><div class="yo" data-tut="yan" role="slider" tabindex="0" aria-label="Derinlik" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div><small class="cn">${v.dalis.not||'Canlandırma'}</small>`},...K.bilgi(),K.soru()]},
 kur(K,v){const I=new Dalis(K,v),S=K.S,q=s=>$('#dalis '+s),D=I.D,d=v.dalis,gos=d.gosterge||'sutun';let hiz=0,bas=0,p=null,es=0,ses=null,yaz=-1,sy='',cs='',bek=0,dok=0;
  const metin=()=>{const y=I.y,i=y.u>.5?y.j:y.i;if(i!==yaz){const ilk=yaz<0;yaz=i;const c=q('.c');clearTimeout(metin.z);if(ilk||sakin||I.kilit)dal(c,D[i].c),c.classList.remove('git');else{c.classList.add('git');metin.z=setTimeout(()=>{dal(c,D[i].c);c.classList.remove('git')},260)}}
    const m=MT(I.z,I.sig);if(m!==sy){sy=m;dal(q('.sy0'),m);const o=q('.yo');o.setAttribute('aria-valuenow',Math.round(I.s/I.SUR*100));o.setAttribute('aria-valuetext',m)}q('.ip').classList.toggle('git',!!p||hiz>.4||I.s>I.SUR*.97);cizgi()};
  /* derinlik göstergesi. sutun: ışığın o derinlikteki gerçek rengi · ip: iskandil ipi, derinlik yazıları yanından geçer · kesit: havzanın gerçek kesiti */
  const olc=z=>{const a=I.dip*.02+(I.sig?.6:0);return Math.log((z+a)/a)/Math.log((I.dip+a)/a)};
  const cizgi=()=>{const c=q('.cz'),k=(I.z).toFixed(I.sig?3:1)+c.width;if(k===cs||!c.width)return;cs=k;const x=c.getContext('2d'),o=c._o,W=c.width/o,H=c.height/o,B=Renk.hex(K.R.ky),V=Renk.hex(Renk.yeter(K.R.kv,K.R.kd,7)),ff=getComputedStyle(q('.c')).fontFamily;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);
    if(gos==='sutun'){const X=W-24,g=x.createLinearGradient(0,6,0,H-6);for(let i=0;i<=24;i++){const a=I.dip*.02+(I.sig?.6:0),z=a*(Math.pow((I.dip+a)/a,i/24)-1);g.addColorStop(i/24,'rgb('+I.su.K.map((k,j)=>255*Math.min(1,1-Math.exp(-I.su.C[j]*2.6*Math.exp(-k*z*.8)))|0)+')')}x.fillStyle=g;x.beginPath();x.roundRect(X-4,6,8,H-12,4);x.fill();x.strokeStyle=B;x.globalAlpha=.55;x.lineWidth=1;x.stroke();x.globalAlpha=1;for(const s of D){const y=6+(H-12)*olc(s.z);x.fillStyle=B;x.fillRect(X-9,y-.75,4,1.5)}const y=6+(H-12)*olc(I.z);x.fillStyle=V;x.strokeStyle=B;x.lineWidth=2;x.beginPath();x.arc(X,y,8,0,7);x.fill();x.stroke()}
    else if(gos==='ip'){const X=W-22,ad=I.sig?.25:10**Math.max(0,Math.floor(Math.log10(Math.max(I.z,8)*.5))),pk=I.sig?H*.42/.25:H*.24/ad;x.strokeStyle=B;x.lineWidth=2;x.globalAlpha=.9;x.beginPath();for(let y=0;y<=H;y+=4)x[y?'lineTo':'moveTo'](X+1.6*Math.sin(y*.05+I.z*pk*.05),y);x.stroke();x.textAlign='right';x.textBaseline='middle';x.font=`700 13px ${ff}`;const n0=Math.max(0,Math.floor((I.z-H*.6/pk)/ad)),n1=Math.min(Math.floor(I.dip/ad+.001),Math.ceil((I.z+H*.6/pk)/ad));for(let n=n0;n<=n1;n++){const y=H/2+(n*ad-I.z)*pk,al=kis(1.25-Math.abs(y-H/2)/(H*.42));if(al<=0)continue;x.globalAlpha=al;x.fillStyle=n%5?B:V;x.beginPath();x.ellipse(X,y,5,3.4,0,0,7);x.fill();x.fillStyle=B;if(Math.abs(y-H/2)>10||1)x.fillText(I.sig?Math.round(n*ad*100)+' cm':nf(n*ad),X-12,y)}x.globalAlpha=1}
    else if(gos==='kesit'&&d.kesit){const k=d.kesit.y,n=k.length,mx=Math.max(I.dip,...k),X=i=>i/(n-1)*W,Y=z=>9+(H-12)*z/mx,ix=(d.kesit.x??.5)*W;x.beginPath();x.moveTo(0,Y(0));for(let i=0;i<n;i++)x.lineTo(X(i),Y(Math.max(0,k[i])));x.lineTo(W,Y(0));x.closePath();const g=x.createLinearGradient(0,Y(0),0,H);[0,.12,.35,1].forEach(q=>g.addColorStop(q,'rgba('+I.su.K.map((k,j)=>255*Math.min(1,1-Math.exp(-I.su.C[j]*2.4*Math.exp(-k*q*q*mx*.25)))|0)+',.92)'));x.fillStyle=g;x.fill();x.beginPath();for(let i=0;i<n;i++)x[i?'lineTo':'moveTo'](X(i),Y(Math.max(-mx*.03,k[i])));x.strokeStyle=B;x.lineWidth=1.8;x.stroke();x.strokeStyle=V;x.lineWidth=2;x.beginPath();x.moveTo(ix,Y(0));x.lineTo(ix,Y(I.z));x.stroke();x.fillStyle=V;x.beginPath();x.arc(ix,Y(I.z),5,0,7);x.fill()}};
  const sig=()=>{const k=q('.sy0');k.style.setProperty('--o',1);const t=k.textContent;let o=1;for(const y of D.map(x=>MT(x.z,I.sig))){dal(k,y);while(k.scrollWidth>k.parentElement.clientWidth&&o>.5){o-=.04;k.style.setProperty('--o',o)}}dal(k,t);const c=q('.c'),t2=c.textContent;let h=0;c.style.minHeight='';for(const a of D){c.textContent=a.c;h=Math.max(h,c.offsetHeight)}c.textContent=t2;c.style.minHeight=h+'px';const z=q('.cz'),r=z.getBoundingClientRect(),w=z._o=Math.min(devicePixelRatio||1,2);z.width=r.width*w;z.height=r.height*w;cs='';if(!I.y)I.durum(0);metin()};
  K.P.find(x=>x.id==='dalis').duzen=sig;
  const adim=dt=>{if(sakin){if(!p&&bek>4.4){const n=D.findIndex(x=>x.t0>I.s+.05);if(n>0){I.s=D[n].t0+.01;bek=0}}}
    else{const oto=p&&!p.o&&bas?3:0;hiz+=(oto-hiz)*(1-Math.exp(-dt*3.4));if(!(p&&p.o))I.s+=dt*hiz+es*dt;es*=Math.exp(-dt*3)}
    I.s=kis(I.s,0,I.SUR);I.durum(I.s,dt);I.adim(dt);metin();
    /* suyun altında boğuk uğultu, girişte kabarcık */const w=I.hat<.6?0:.030+.035*I.hz;if(!ses&&w>0&&Ses.var)ses=Ses.akis(260,.5,'lowpass');ses?.koy(w,lerp(420,130,kis(I.z/200))+260*I.hz,.2)};
  /* parmak: basılı tut → hızlan; yana çek → dal (sola) ya da çık (sağa). Karanlıkta fener parmağın altına gelir */
  const yo=q('.yo'),fen=e=>{const m=K.M,k=m.K.getBoundingClientRect();I.ln=[((e.clientX-k.left)/m.W-.5)*m.W/m.H*1.16*.8,kis((.5-(e.clientY-k.top)/m.H)*1.16,-.12,.45)]};
  yo.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;p={x:e.clientX,y:e.clientY,s:I.s,X:e.clientX,T:e.timeStamp,o:0,v:0};bas=0;fen(e);clearTimeout(p.z);const b=p;p.z=setTimeout(()=>{if(p===b&&!b.o){bas=1;dok=1}},220)});
  const PK=()=>K.M.W*.40/((I.SUR-D[0].t1)/(D.length-1));/* bir durak ≈ ekranın %40'ı */
  addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const x=e.clientX-p.x,y=e.clientY-p.y;if(!p.o){if(Math.abs(x)<8&&Math.abs(y)<8)return;if(Math.abs(y)>Math.abs(x)*1.1){if(!bas){clearTimeout(p.z);p=null}return}if(Math.abs(x)<8)return;p.o=1;bas=0;dok=1;p.x=e.clientX;p.s=I.s;return}
   fen(e);const dt=e.timeStamp-p.T;if(dt>0){p.v=lerp(p.v,(e.clientX-p.X)/dt,.4);p.X=e.clientX;p.T=e.timeStamp}I.s=kis(p.s-x/PK(),0,I.SUR);bek=0});
  const bit=e=>{if(!p||!e.isPrimary)return;clearTimeout(p.z);if(p.o&&e.timeStamp-p.T<90)es=kis(-p.v*1000/PK(),-9,9);if(sakin&&!p.o&&!bas&&e.type==='pointerup')bek=9;p=null;bas=0;I.ln=[0,.06]};addEventListener('pointerup',bit);addEventListener('pointercancel',bit);
  yo.addEventListener('keydown',e=>{const a={ArrowRight:1.2,ArrowDown:1.2,ArrowLeft:-1.2,ArrowUp:-1.2,Home:-99,End:99}[e.key];if(a){e.preventDefault();e.stopPropagation();dok=1;I.s=kis(I.s+a,0,I.SUR);bek=0}});
  const sifir=()=>{I.s=0;hiz=0;es=0;yaz=-1;sy='';cs='';dok=0;bek=0;p=null;bas=0;I.durum(0)};
  /* çizim motorun tuvalinde: dalış açıkken motorun fotoğraf çizimi yerine su çizilir */
  const c0=S.ciz.bind(S);S.ciz=()=>I.acik?I.ciz():c0();const h0=K.her.bind(K);K.her=(t,dt)=>{h0(t,dt);if(I.acik){if(K.gecer){I.durum(I.s,dt);I.adim(dt)}else if(K.P[K.M.ku].id==='dalis')S.ciz();olc2(dt)}};
  let n2=0,to2=0,o0=0;const olc2=dt=>{if(!(dt>0)||sakin||!S.g)return;n2++;to2+=dt;if(n2>=30){const r=to2/n2;n2=to2=0;if(r>.026&&S.olcek>.62){S.olcek*=.8;S.boy(K.M);I.ciz()}}};
  const goster=a=>{if(!!I.acik===!!a)return;I.acik=a;if(a){o0=S.olcek;S.olcek=Math.min(S.olcek,1.5)}else S.olcek=o0;if(K.M){S.boy(K.M);if(a&&I.y)I.ciz()}};
  /* sayfa geçişi: kapağın fotoğrafı aynı yerde durur, su üstüne yükselir. Çıkışta sonraki fotoğraf suyun içinden belirir */
  const g0=K.gec.bind(K),no=K.P.findIndex(x=>x.id==='dalis');
  K.gec=async(e,n,yon,g)=>{if(e!==no&&n!==no||!S.g){goster(0);return g0(e,n,yon,g).then(()=>{if(!S.g&&K.M.ku===no){goster(1)}K.gir(K.M.ku)})}
   const se=K.M.se[e];K.gecer=1;try{se.classList.add('soner');
    if(n===no){const y=S.yz,ayni=(d.yuz??v.kf??0)===K.P[e].foto;await oynat(230,k=>{if(y)y.a=Math.min(y.a,1-k)});S.yazi(null);
     if(!ayni){const yz=d.yuz??v.kf??0,od=d.yuzOd||(yz===(v.kf||0)&&v.kod)||[...v.foto[yz].poz,1],o=[...S.h.od];await oynat(850,k=>{S.h.b=yz;S.h.ob=[...od];S.h.md=v.gecis;S.h.yn=yon;S.h.u=k*k*(3-2*k)});S.h={a:yz,b:null,u:0,od:[...od],ob:null,md:0,yn:1,gs:[0,0]}}
     else{const o=[...S.h.od],od=K.od(K.P[e]);await oynat(260,k=>{S.h.od=[od[0],od[1],lerp(o[2]||1,od[2]||1,k),od[3]]})}
     sifir();goster(1);g()}
    else{const b=K.P[n],od=[...K.od(b)],F=v.foto[b.foto],f1=I.durakFoto();if(f1)await oynat(380,k=>{I.dis={...f1,uz:f1.uz+(f1.kes?3:9)*k*k,a:f1.a*(1-k*k)}});else await bekle(60);
     const h9=I.hat;await oynat(950,k=>{if(h9<2&&k<.5)I.hat=9;const w=1-k,q=S.pen(od);I.hat=9;I.dis={i:b.foto,pen:[q[0],q[1]-yon*.10*w*w*q[3],q[2],q[3]],uz:9*w*w*(1.4-w*.4),a:kis(1.7-1.7*w),kes:0,yak:.0+.10*w,lk:w}});g();I.dis=null;goster(0);S.h={a:b.foto,b:null,u:0,od,ob:null,md:0,yn:1,gs:[0,0]}}
   }finally{I.dis=null;K.gecer=0;$$('.soner').forEach(s=>s.classList.remove('soner'));if(K.M.ku!==no){goster(0);K.gir(K.M.ku)}}};
  window.DALIS=I;I.git=s=>{dok=1;I.kilit=1;I.s=kis(s,0,I.SUR);I.durum(I.s);metin()};I.son=()=>{I.kilit=0};
  if(!S.g&&d.yedek)GL.yuk(KY+'veri/'+d.yedek).then(i=>{I.yd=i}).catch(()=>{});
  return{dalis:{oyun:1,gir(){if(!K.gecer){sifir();goster(1)}S.yazi(null);ses=null;metin()},her(z,dt){if(K.gecer)return;if(I.kilit){I.durum(I.s,dt);I.adim(dt);metin()}else adim(dt)},cik(){ses?.kes();ses=null;if(!K.gecer)goster(0)}},...Object.fromEntries(K.P.filter(x=>x.id!=='dalis').map(x=>[x.id,{gir(){if(!K.gecer)goster(0)}}]))}}};}
