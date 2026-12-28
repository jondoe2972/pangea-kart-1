/* mum: "Karanlıkta ışığı gezdir". Tek fotoğraf yeter: fotoğraftan çıkarılan derinlik ve yüzey yönüyle ışık eserin üstünde gerçekten dolaşır, gölge kayar, metal parlar.
   Kapak ve bilgi sayfaları da aynı fotoğrafın başka ışıkta, başka yakınlıktaki hâlidir; bu yüzden kart tek görselle dolar.
   Işık türleri (v.isik): mum · mesale · kandil · gun (pencereden giren gün ışığı) · fener. Malzeme (v.malzeme): altin · bronz · mermer · tas · kagit.
   Veri alanları: kalip/KALIP.md, "mum: veri alanları". */
'use strict';
{
const NIZ=6;
/* z: ışığın yüzeye uzaklığı (fotoğraf eni 1) · g: güç · r: menzil · c: renk · ti: titreme · al: alevin ekrandaki boyu (ekran yüksekliğine oranı), 0 = alev çizilmez · yan: gezerken konunun ne kadar yanında dursun */
const ISIK={
  mum:{no:0,z:.21,g:1.45,r:.27,c:[1,.60,.27],ti:.16,al:.125,yan:.17,ust:.052,ipucu:'Parmağını basılı tut, mumu gezdir. Ya da alttaki alevlere dokun.'},
  mesale:{no:1,z:.32,g:1.7,r:.42,c:[1,.50,.19],ti:.30,al:.24,yan:.24,ust:.05,ipucu:'Parmağını basılı tut, meşaleyi gezdir. Ya da alttaki alevlere dokun.'},
  kandil:{no:2,z:.19,g:1.4,r:.30,c:[1,.66,.33],ti:.10,al:.088,yan:.16,ust:.05,ipucu:'Parmağını basılı tut, kandili gezdir. Ya da alttaki alevlere dokun.'},
  gun:{no:3,z:.5,g:1.25,r:9,c:[1,.93,.80],ti:0,al:0,yan:0,ust:0,ipucu:'Parmağını basılı tut, güneşi kaydır. Ya da alttaki işaretlere dokun.'},
  fener:{no:4,z:.42,g:1.75,r:9,c:[.98,.97,.90],ti:.012,al:0,yan:0,ust:0,ipucu:'Parmağını basılı tut, feneri gezdir. Ya da alttaki işaretlere dokun.'}};
/* a: [parıltı gücü, parıltı darlığı, metal, ışığın sızması] · b: [pürüz, derinlik, fotoğraftaki ışığı silme, arka planın karanlıktaki payı] */
const MALZEME={
  altin:{a:[1.15,26,.92,.05],b:[.55,.40,.42,.10]},
  bronz:{a:[.75,18,.65,.05],b:[.8,.40,.45,.12]},
  mermer:{a:[.10,14,0,.34],b:[.8,.42,.55,.12]},
  tas:{a:[.34,16,.05,.08],b:[.95,.34,.60,.07]},
  kagit:{a:[.03,8,0,.30],b:[.42,.05,.25,.6]}};
const Vs='uniform float ters;out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,ters>.5?q.y:1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const Fs=`in vec2 v;uniform sampler2D C,N,D,Y;uniform vec4 pn,I,mA,mB,al,yr;uniform vec4 iz[${NIZ}];uniform vec3 ren;uniform vec2 en,by,eg;uniform float t,sal,tur,adm,ya,yo,gr,kon;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){return .55*gur(q)+.3*gur(q*2.1+7.)+.15*gur(q*4.3+3.);}
vec2 ay(vec2 k){return clamp(1.-abs(1.-abs(k)),.002,.998);}float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
float lg(vec2 k,float m){return log(lum(textureLod(C,ay(k),m).rgb)+.06);}
/* alevler. p: fitilin ucundan ölçülen yer, y yukarı, alevin boyu 1 */
vec3 mumAlev(vec2 p,float en1,out float ort){float T=t*1.7;p.x-=eg.x*p.y*p.y*.55+(gur(vec2(p.y*1.7-T*1.5,3.))-.5)*.16*smoothstep(.1,1.,p.y);float y=p.y/(1.+.09*(gur(vec2(T*1.9,9.))-.5)*2.+eg.y*.10);
 float yy=clamp(y,0.,1.),w=en1*pow(yy+.02,.46)*pow(1.-yy,.74)*1.72,d=abs(p.x)/max(w,.002),ic=(1.-smoothstep(.50,1.04,d))*step(0.,y)*step(y,1.);
 float cek=smoothstep(.02,.30,y)*(1.-smoothstep(.72,1.02,y)*.45);vec3 c=mix(vec3(1.,.50,.13),vec3(1.,.90,.62),smoothstep(1.0,.25,d)*smoothstep(.08,.42,y));c*=ic*cek*1.8;
 c+=vec3(.10,.24,.95)*ic*(1.-smoothstep(.02,.26,y))*.75*smoothstep(.0,.9,d+.25);
 /* fitil */vec2 f=p-vec2(.028*sin(clamp(p.y,-.2,.2)*7.),0.);float fi=(1.-smoothstep(.010,.021,abs(f.x)))*smoothstep(-.16,-.13,p.y)*(1.-smoothstep(.13,.165,p.y));c=mix(c,mix(vec3(.05,.03,.025),vec3(1.,.32,.06),smoothstep(.09,.16,p.y)),fi);ort=max(ic*cek*.85,fi);return c;}
vec3 mesAlev(vec2 p,out float ort){p.x-=eg.x*p.y*p.y*.6;vec3 c=vec3(0.);ort=0.;for(float i=0.;i<2.;i++){float T=t*(1.5+.4*i)+i*9.;vec2 q=p*vec2(1.+.25*i,1.);float n=fb(vec2(q.x*4.2+i*5.,q.y*2.6-T*1.5)),n2=fb(vec2(q.x*8.+3.,q.y*4.6-T*2.5+i*4.));
  q.x+=(n-.5)*.55*smoothstep(0.,.8,p.y);float w=.34*pow(clamp(p.y+.06,0.,1.),.45)*(1.12-p.y),b=1.-abs(q.x)/max(w,.01);b=b*smoothstep(-.05,.06,p.y)+ (n2-.55)*1.15*smoothstep(.12,.95,p.y)-smoothstep(.55,1.12,p.y)*.75;float k=smoothstep(.02,.62,b);
  vec3 r=mix(vec3(.95,.20,.03),vec3(1.,.55,.13),smoothstep(.02,.45,k));r=mix(r,vec3(1.,.90,.60),smoothstep(.55,1.,k)*(1.-.5*p.y));c=max(c,r*smoothstep(.0,.35,k)*(1.25-.3*i));ort=max(ort,smoothstep(.05,.5,k)*.8);}
 /* kıvılcımlar */for(float i=0.;i<5.;i++){float f=fract(t*(.36+.07*i)+i*.37),s=floor(t*(.36+.07*i)+i*.37);vec2 z=vec2((h1(vec2(i,s))-.5)*.5*(.4+f)+.10*sin(f*9.+i),.35+f*1.25);c+=vec3(1.,.45,.12)*smoothstep(.022,.0,length(p-z))*(1.-f)*1.6;}return c;}
void main(){vec2 q=pn.xy+(v-.5)*pn.zw,k=q;for(int i=0;i<3;i++)k=q-by*(textureLod(N,ay(k),0.).b*.9-.42);
 vec4 n4=texture(N,ay(k));float m=texture(D,ay(k)).g,hh=n4.b;vec3 c0=texture(C,ay(k)).rgb;
 /* yazı eserin arkasında durabilir: ışık yazıya da vurur */
 if(ya>.002){vec2 yq=(v*en-yr.xy)/yr.zw;if(yq.x>0.&&yq.x<1.&&yq.y>0.&&yq.y<1.){vec4 y=texture(Y,yq);float a=ya*(1.-yo*smoothstep(.40,.62,m));gl_FragDepth=0.;o=vec4(0.);c0=mix(c0,c0,1.);o=vec4(y.rgb*a,y.a*a);}else o=vec4(0.);}else o=vec4(0.);vec4 yz=o;
 /* yüzeyin yönü: büyük biçim derinlikten, ince pürüz fotoğrafın kendisinden */
 vec2 e=vec2(1.3/880.,1.3/1320.),e2=e*3.6;vec2 g1=vec2(lg(k-vec2(e.x,0),0.)-lg(k+vec2(e.x,0),0.),lg(k-vec2(0,e.y),0.)-lg(k+vec2(0,e.y),0.)),g2=vec2(lg(k-vec2(e2.x,0),1.6)-lg(k+vec2(e2.x,0),1.6),lg(k-vec2(0,e2.y),1.6)-lg(k+vec2(0,e2.y),1.6));
 vec2 nx=(n4.rg*2.-1.)*1.02;nx=nx/sqrt(max(1.-dot(nx,nx),.06));vec3 n=normalize(vec3(nx+clamp((g1*.55+g2*.5)*mB.x,-1.1,1.1),1.));
 vec3 A=pow(c0,vec3(2.2)),P=vec3(k.x,k.y*1.5,hh*mB.y);float ga=pow(clamp(.34/(n4.a*n4.a+.012),.25,9.),mB.z);if(tur<2.5||tur>3.5)ga=mix(.8,ga,m);A=min(A*ga,vec3(1.));A*=mix(mB.w,1.,m);
 /* ışık */
 vec3 L,l;float at,mk=1.;vec2 I2=vec2(I.x,I.y*1.5);
 if(tur<2.5){L=vec3(I2,I.z+mB.y*.55)-P;float dd=length(L);l=L/dd;at=I.w/(1.+pow(dd/ren_r(),2.2)*2.);}
 else if(tur<3.5){/* güneş: pencerenin izdüşümü parmağın altında */l=normalize(vec3((I.x-.5)*2.3,(I.y-.92)*1.25,.60));at=I.w;vec2 z=P.xy-I2;z.x-=l.x*(P.z-mB.y*.5)*.8;z.y-=l.y*(P.z-mB.y*.5)*.8;z.x+=z.y*l.x*.28;vec2 a=abs(z)/vec2(.36,.47);float ke=.10;mk=(1.-smoothstep(1.-ke,1.+ke,a.x))*(1.-smoothstep(1.-ke,1.+ke,a.y));
  float cu=.034;mk*=mix(1.,smoothstep(cu*.45,cu*1.5,abs(z.x)),.86)*mix(1.,smoothstep(cu*.45,cu*1.5,abs(abs(z.y)-.155)),.86);mk*=.86+.28*fb(P.xy*3.+vec2(t*.05,0.));L=l;}
 else{/* fener: ışık aşağıdan, elden gelir */vec3 S=vec3(mix(.5,I2.x,-.35),mix(.9,I2.y,.25)+.50,.86);L=S-P;l=normalize(L);vec3 B=normalize(S-vec3(I2,mB.y*.5));float ac=length(cross(l,B))/max(dot(l,B),.05);mk=exp(-ac*ac*46.)*1.0+.42*smoothstep(.31,.23,ac)+.035*exp(-ac*ac*3.);mk*=.90+.20*smoothstep(.09,.12,ac)*smoothstep(.19,.15,ac);at=I.w;}
 /* gölge: yüzeyden ışığa doğru yürü, önüne çıkan kabartı ışığı keser */
 float sh=0.,uz=min(length(L.xy),.42),j=h1(v*en+fract(t)*3.);if(tur>2.5)uz=.34;vec2 yo2=normalize(L.xy+1e-5);float eg2=tur<2.5?(L.z)/max(length(L.xy),.02):l.z/max(length(l.xy),.05);for(float i=0.;i<adm;i++){float s=uz*pow((i+.35+.6*j)/adm,1.5);vec2 kk=P.xy+yo2*s;float hy=textureLod(N,ay(vec2(kk.x,kk.y/1.5)),0.).b*mB.y,z=P.z+s*eg2;sh=max(sh,(hy-z-.006)/(.012+s*.16));}
 sh=1.-smoothstep(.0,1.,sh)*(tur>3.5?.74:.94);if(tur>2.5)sh=mix(1.-(1.-sh)*.45,sh,m);
 float nl=dot(n,l),di=max((nl+mA.w)/(1.+mA.w),0.);di=mix(di,di*di,.25);vec3 hv=normalize(l+vec3((.5-v.x)*.35,(.5-v.y)*.35,1.));float nh=max(dot(n,hv),0.),sp=pow(nh,mA.y)+.35*pow(nh,mA.y*.28);
 float E=at*mk*sh;vec3 F=mix(vec3(.9),A*1.9+.06,mA.z),r=A*ren*(E*di*(1.-mA.z*.45))+F*ren*sp*mA.x*E*smoothstep(-.05,.25,nl)*mix(min(mB.w*3.,.25),1.,m);
 /* ortamın soluk ışığı ve bulunan yerlerde kalan ışık */
 r+=A*vec3(.55,.62,.80)*.0065*(.4+.6*n.z);if(tur>2.5&&tur<3.5)r+=A*vec3(.50,.64,.95)*.045*(.5+.5*n.z);
 for(int i=0;i<${NIZ};i++){float a=iz[i].z;if(a>.001){vec2 z=P.xy-vec2(iz[i].x,iz[i].y*1.5);float g=exp(-dot(z,z)/(iz[i].w*iz[i].w));vec3 li=normalize(vec3(-z*1.2+vec2(.12,-.20),.34));r+=A*ren*a*g*.62*(.25+.75*max(dot(n,li),0.));}
  else if(a<-.001){/* bulunmamış yer: uzaktan ışıldayan küçük bir parıltı */vec2 z=(q-iz[i].xy)/pn.zw*vec2(en.x/en.y,1.);float d=length(z),s=exp(-d*d*9000.)*1.2+.55*exp(-abs(z.x)*520.-abs(z.y)*85.)+.55*exp(-abs(z.y)*520.-abs(z.x)*85.);r+=ren*s*(-a);}}
 r=r*1.32;r=r/(1.+.36*max(lum(r)-.25,0.));r=mix(vec3(lum(r)),r,1.06);vec3 g=pow(max(r,0.),vec3(1./2.2));
 /* salon aydınlanır */
 vec3 sl=c0*mix(kon,1.,m);g=mix(g,min(sl+ren*sp*mA.x*mk*sh*.16*min(at,1.6)*smoothstep(0.,.3,nl),vec3(1.)),sal);
 /* ışığın kendisi: hâle, alev, toz */
 if(al.w>.002){vec2 b=(q-al.xy)*vec2(1.,1.5);b.y=-b.y;float H=al.z*1.5;vec2 p=b/H;float rr=length(p-vec2(eg.x*.12,.45));float tz=.92+.16*gur(vec2(t*5.,1.));
  if(tur<1.5||tur>1.5){g+=ren*vec3(1.,.86,.62)*(.42*exp(-rr*2.3)+.10*exp(-rr*.66))*al.w*tz*(1.-.55*sal);}
  if(abs(p.x)<1.2&&p.y>-.4&&p.y<2.2){float of;vec3 a=tur<.5?mumAlev(p,.165,of):tur<1.5?mesAlev(p,of):mumAlev(p*vec2(1.,1.12),.215,of);
   if(tur>1.5){/* kandil: ince is */float y=p.y-1.;if(y>0.){float x=p.x-eg.x*.6-(gur(vec2(p.y*2.2-t*.9,5.))-.5)*.34*y;g+=vec3(.55,.42,.30)*.10*exp(-x*x*260./(1.+y*3.))*smoothstep(0.,.2,y)*(1.-smoothstep(.3,1.1,y))*al.w;}}
   g=mix(g,g*(1.-of),al.w)+a*al.w;}}
 if(tur>2.5&&I.w>.01&&gr>.5){/* havadaki huzme */vec2 s=v*vec2(en.x/en.y,1.),i2=((I.xy-pn.xy)/pn.zw+.5)*vec2(en.x/en.y,1.);vec2 u=tur<3.5?normalize(vec2((I.x-.5)*1.1,-1.)):normalize(vec2((.5-I.x)*.9,1.));vec2 w=s-i2;float a=dot(w,u),y=abs(dot(w,vec2(-u.y,u.x))),ge=tur<3.5?.17:mix(.115,.012,clamp(a/.75,0.,1.)),b=(1.-smoothstep(ge*.35,ge*1.25,y))*smoothstep(-.16,.12,a);float to=.55+.9*fb(vec2(a*3.-t*.05,y*9.+t*.03));g+=ren*b*to*(tur<3.5?.062:.020)*min(I.w,1.4)*(1.-.8*sal);}
 if(gr>.5){/* toz taneleri: yalnız ışığa girince görünür */for(float i=0.;i<2.;i++){vec2 s=v*vec2(en.x/en.y,1.)*(9.+7.*i)+vec2(t*.10+i*3.,-t*(.13+.05*i)),c=floor(s),f=fract(s)-.5;float h=h1(c+i*17.);if(h>.80){vec2 z=f-vec2(h1(c+2.)-.5,h1(c+5.)-.5)*.6;float is=tur<2.5?exp(-length((q-I.xy)*vec2(1.,1.5))*5.5):mk*.7;g+=ren*smoothstep(.055,.0,length(z))*is*(.35+.3*sin(t*1.3+h*40.))*(1.-.7*sal);}}}
 if(yz.a>0.||ya>.002)g=g*(1.-yz.a)+yz.rgb;if(gr>.5)g+=(h1(v*en+fract(t)*7.)-.5)*.014;o=vec4(g,1.);}`.replace('ren_r()','rr0').replace('uniform float t,','uniform float rr0,t,').replace('gl_FragDepth=0.;','').replace('c0=mix(c0,c0,1.);','');

/* ---- sayfa hâli: od kadraj, l ışığın yeri [x,y,z,güç], s salonun aydınlığı, a alev görünür mü ---- */
KALIP.mum={css:1,
 kunye:{n:'Sayılar yaklaşıktır.',c:'Eserin üstünde gezen ışık ve gölge, fotoğraftan yazılımla hesaplanmış canlandırmadır.'},
 sayfalar(K,v){
  /* her sayfa için sanal kare: aynı fotoğrafın o sayfanın ışığındaki hâli. Motor bunları sıradan fotoğraf gibi kullanır */
  const n0=v._n0=v.foto.length,T=ISIK[v.isik]||ISIK.mum,q=v.sahne,F=v.foto,ek=h=>{const f=h.f;F.push({poz:F[f].poz,sanal:1});v._h.push(h);return F.length-1};v._h=[];
  const kn=K.kunye;K.kunye=function(){const t=v.foto;v.foto=t.slice(0,n0);try{return kn.call(this)}finally{v.foto=t}};
  const isk=(i,p,od,a)=>{const[x,y,s,z,g]=i||[];return{l:[x??p[0]+(p[0]<.5?.28:-.28),y??p[1]-.08,z||T.z,g||1],s:s??.10,a:a?1:0}};
  const kp=v.kapakIsik||{},kf=v.kf||0,kod=v.kod||[F[kf].poz[0],F[kf].poz[1],1];
  const kap=K.kapak(),S=[{...kap,foto:ek({f:kf,...isk(kp.p?[kp.p[0],kp.p[1],kp.s??.05,kp.z,kp.g]:null,F[kf].poz,kod,kp.alev),od:kod}),od:kod}];
  const f=q.f||0,od=q._od=q.od||[F[f].poz[0],F[f].poz[1],1,.40],b0=q.bas||[.5,1.02];
  S.push({id:'mum',ad:q.ad||'Işığı gezdir',foto:ek({f,od,l:[b0[0],b0[1],T.z,.75],s:0,a:1,sh:1}),od,oz:1,ek:'mmm m-'+(q.duzen||'alt')+' t-'+(v.isik||'mum'),yer:q.duzen==='ust'?'ust':'alt',
   html:`<div class="ort"></div><div class="tep"></div><div class="yz"><div class="ilk"><h2>${q.giris[0]}</h2><p>${q.giris[1]||''} <b>${q.ipucu||T.ipucu}</b></p></div><div class="ev" aria-live="polite"><h3 class="a"></h3><p class="c"></p></div></div><div class="yo"></div><div class="dz"><button class="dg" data-y="-1" aria-label="Önceki yer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6.5 9 12l5.5 5.5"/></svg></button><div class="cz" role="slider" tabindex="0" aria-label="Işığın durağı" aria-valuemin="0" aria-valuemax="${q.yer.length}">${q.yer.map(()=>'<i></i>').join('')}</div><button class="dg" data-y="1" aria-label="Sonraki yer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6.5 15 12l-5.5 5.5"/></svg></button></div><small class="cn">Işık canlandırmadır</small>`});
  K.bilgi().forEach((p,i)=>{const b=v.bilgi[i],o=b.od||[F[b.f].poz[0],F[b.f].poz[1],1];S.push(b.duz?p:{...p,foto:ek({f:b.f,od:o,...isk(b.isik,o,o,b.alev)}),od:o})});
  const so=K.soru(),sf=v.sf??0;const os=v.sod||[...F[sf].poz,1.3,.18];S.push({...so,foto:ek({f:sf,od:os,...isk([.5,.2,.82],F[sf].poz)}),od:os});return S},
 kur};

function kur(K,v){
 const S=K.S,q=v.sahne,T=ISIK[v.isik]||ISIK.mum,mz=MALZEME[v.malzeme]||MALZEME.tas,mA=[...mz.a],mB=[...mz.b],n0=v._n0,Hl=v._h,N=q.yer.length,$s=s=>$('#mum '+s),yz=$s('.yz'),ilk=$s('.ilk'),ev=$s('.ev'),bA=$s('.a'),bC=$s('.c'),cz=$s('.cz'),yo=$s('.yo'),dg=$$('#mum .dg'),ort=$s('.ort'),tep=$s('.tep'),ip=$$('i',cz);
 if(v.puruz)mB[0]*=v.puruz;if(v.derin)mB[1]*=v.derin;if(v.zemin!=null)mB[3]=v.zemin;const ren=v.isikRenk?Renk.coz(v.isikRenk).map(c=>c/255):T.c,kon=v.arka??1;
 let P,va,dN=[],geom=0;const sayfa=()=>K.P[K.M.ku],sanal=i=>i!=null&&i>=n0,ku=t=>t*t*(3-2*t);
 /* ---- görseller ---- */
 S.kp.forEach((k,i)=>{if(i>=n0){const a=S.kp[Hl[i-n0].f];S.kp[i]={w:a.w,h:a.h,d:koyu2(a,Hl[i-n0])}}});
 if(S.g)for(let i=n0;i<S.N;i++){const f=Hl[i-n0].f,m=document.createElement('canvas');m.width=24;m.height=36;const x=m.getContext('2d');x.drawImage(S.mk,-f*24,0);golge(x,24,36,Hl[i-n0],[.5,.5,1,1]);if(S.T[i])S.g.deleteTexture(S.T[i]);S.T[i]=GL.doku(S.g,m)}
 /* WebGL'siz ışık: karanlık bir örtüde ışığın ve bulunan yerlerin aydınlığı açılır */
 function golge(x,W,H,h,p){const c=document.createElement('canvas'),w=c.width=Math.min(160,W|0),b=c.height=Math.round(w*H/W),y=c.getContext('2d'),s=kis(h.s),r=ren.map(q=>255*(.45+.55*q)|0),hz=(X,Y,R0,a)=>{const cx=((X-p[0])/p[2]+.5)*w,cy=((Y-p[1])/p[3]+.5)*b,R1=R0/p[2]*w,g=y.createRadialGradient(cx,cy,0,cx,cy,R1);g.addColorStop(0,`rgba(${r},${a})`);g.addColorStop(.35,`rgba(${r},${a*.62})`);g.addColorStop(1,`rgba(${r},0)`);y.fillStyle=g;y.fillRect(0,0,w,b)};
  y.fillStyle='rgb(14,12,14)';y.fillRect(0,0,w,b);y.globalCompositeOperation='lighter';hz(h.l[0],h.l[1],.72,kis(h.l[3]));for(const z of h.iz||[])if(z[2]>0)hz(z[0],z[1],.30,.75*z[2]);y.globalCompositeOperation='source-over';y.fillStyle=`rgba(255,255,255,${s})`;y.fillRect(0,0,w,b);
  x.save();x.globalCompositeOperation='multiply';x.imageSmoothingEnabled=true;x.drawImage(c,0,0,W,H);x.restore()}
 function koyu2(a,h){const c=document.createElement('canvas');c.width=a.w;c.height=a.h;const x=c.getContext('2d',{willReadFrequently:true});x.putImageData(new ImageData(new Uint8ClampedArray(a.d),a.w,a.h),0,0);golge(x,a.w,a.h,h,[.5,.5,1,1]);return x.getImageData(0,0,a.w,a.h).data}
 S.yukle=async function(){const al=async f=>{try{return await GL.yuk(KY+'veri/'+f)}catch(e){console.warn('görsel yok',f)}},[A,B]=await Promise.all(v.dosya.map(al));
  if(B){const w=B.naturalWidth/n0,h=B.naturalHeight/5,k=document.createElement('canvas');k.width=w;k.height=h*5;const x=k.getContext('2d',{willReadFrequently:true});for(let i=0;i<n0;i++){x.drawImage(B,-i*w,0);const d=x.getImageData(0,0,w,h*5).data,n=w*h,u=new Uint8ClampedArray(n*4),o=new Uint8ClampedArray(n*4),m=new Uint8Array(n);for(let j=0;j<n;j++){for(let e=0;e<3;e++)u[j*4+e]=d[(j+e*n)*4];u[j*4+3]=d[(j+4*n)*4];o[j*4]=u[j*4+2]*.9;m[j]=o[j*4+1]=d[(j+3*n)*4];o[j*4+3]=255}this.der[i]={w,h,o,m,u}}}
  if(A)for(let i=0;i<n0;i++)this.im[i]=[A,i,n0];for(let i=0;i<n0;i++)this.koy(i);for(let i=n0;i<this.N;i++){const f=Hl[i-n0].f;this.im[i]=this.im[f];this.der[i]=this.der[f]}
  await hazirla()};
 async function hazirla(){const g=S.g;if(g&&S.der[0]){P=P||GL.prog(g,Vs,Fs);va=va||g.createVertexArray();for(let i=0;i<n0;i++)if(!dN[i])dN[i]=GL.doku(g,new ImageData(S.der[i].u,S.der[i].w,S.der[i].h))}
  for(let i=n0;i<S.N;i++){const f=Hl[i-n0].f;S.D[i]=S.D[f];if(tam(f)){S.T[i]&&S.g.deleteTexture(S.T[i]);S.T[i]=null;pisir(i,Hl[i-n0]);if(i<n0+3)oku(i);else{await bekle(30);oku(i)}}else if(S.im[f])S.kp[i]={w:66,h:99,d:koyu2(S.kp[f],Hl[i-n0])}}}
 S.c.addEventListener('webglcontextrestored',()=>{P=va=null;dN=[];S.D=[];setTimeout(()=>{for(let i=0;i<n0;i++)S.koy(i);hazirla()},50)});
 const tam=f=>!!(P&&S.g&&!S.g.isContextLost()&&S.T[f]&&S.im[f]&&dN[f]&&S.D[f]);
 /* sanal kareyi çizip dokuya koyar; oku: küçük kopyası yazı ve düğme renkleri için okunur */
 let fbo=null;function pisir(i,h){const g=S.g;if(!S.T[i]){const t=S.T[i]=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,11,g.RGBA8,880,1320);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)}
  fbo=fbo&&g.isFramebuffer(fbo)?fbo:g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fbo);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,S.T[i],0);ciz({...h,by:[0,0]},{w:880,h:1320,pn:[.5,.5,1,1],ters:1});g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,S.T[i]);g.generateMipmap(g.TEXTURE_2D)}
 let kucuk=null;function oku(i){const g=S.g,h=Hl[i-n0],w=66,b=99;if(!kucuk||!g.isTexture(kucuk)){kucuk=g.createTexture();g.bindTexture(g.TEXTURE_2D,kucuk);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,w,b)}const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,kucuk,0);ciz({...h,by:[0,0]},{w,h:b,pn:[.5,.5,1,1],ters:1});const d=new Uint8Array(w*b*4);g.readPixels(0,0,w,b,g.RGBA,g.UNSIGNED_BYTE,d);g.bindFramebuffer(g.FRAMEBUFFER,null);g.deleteFramebuffer(f);S.kp[i]={w,h:b,d}}
 /* ---- tek çizim yeri. h: hâl, d: hedef (yoksa ekran) ---- */
 function ciz(h,d){const g=S.g,u=P.u,f=h.f,pn=d?d.pn:S.pen(h.od),y=d?null:S.yz,W=d?d.w:S.c.width,H=d?d.h:S.c.height,ti=d||sakin?0:(h.ti||0);g.viewport(0,0,W,H);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.useProgram(P.p);g.bindVertexArray(va);
  if(y?.yeni){y.yeni=0;g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,S.yt);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,y.c);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
  [S.T[f],dN[f],S.D[f],S.yt].forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});['C','N','D','Y'].forEach((n,i)=>g.uniform1i(u[n],i));
  const z=S.t,tt=ti*(.55*Math.sin(z*11.3)+.45*Math.sin(z*17.9+1)+.5*Math.sin(z*5.1+2)+.35*Math.sin(z*2.3))*.6,by=h.by||S.by,l=h.l;
  g.uniform4f(u.pn,...pn);g.uniform4f(u.I,l[0]+tt*.018,l[1]+ti*.02*Math.sin(z*7.7),l[2]*(1+tt*.25),l[3]*T.g*(1+tt));g.uniform1f(u.rr0,T.r);g.uniform3f(u.ren,...ren);g.uniform4f(u.mA,...mA);g.uniform4f(u.mB,...mB);
  /* alevin boyu ekrana göredir; sanal karede de sayfadaki boyuyla durur */const p2=d?S.W?S.pen(h.od):[.5,.5,.6,1]:pn;g.uniform4f(u.al,l[0],l[1]+T.al*.45*p2[3],T.al*p2[3],T.al?(h.a||0)*(1-.5*h.s):0);g.uniform2f(u.eg,h.eg?.[0]||0,h.eg?.[1]||0);
  const iz=new Float32Array(NIZ*4);(h.iz||[]).forEach((a,i)=>iz.set(a,i*4));g.uniform4fv(u.iz,iz);
  g.uniform2f(u.en,d?W:S.W,d?H:S.H);g.uniform2f(u.by,...by);g.uniform1f(u.t,z%400);g.uniform1f(u.sal,h.s);g.uniform1f(u.tur,T.no);g.uniform1f(u.adm,S.olcek<1.2?9:14);g.uniform1f(u.gr,d?0:1);g.uniform1f(u.kon,kon);g.uniform1f(u.ters,d?.ters?1:0);
  g.uniform1f(u.ya,y?y.a:0);g.uniform1f(u.yo,y?y.o:0);g.uniform4f(u.yr,...(y?[y.yer[0]+by[0]*260,y.yer[1]+by[1]*200,y.yer[2],y.yer[3]]:[0,0,1,1]));g.drawArrays(g.TRIANGLES,0,3)}

 /* ---- hangi sayfada ne görünüyor ---- */
 const el={x:0,h:0};
 const O={n:0,bul:[],i:-1,l:[...Hl[1].l],h:null,od:[...q._od],s:0,sh:0,z:0,dok:0,tut:0,ac:0,son:0,eg:[0,0],hiz:0,iz:[],
  hal(){if(this.ara)return this.ara;const p=sayfa(),i=p.foto;if(!sanal(i))return null;if(p.id==='mum')return{f:q.f||0,od:this.od,l:this.l,s:this.s,a:kis(this.z*1.2+.4),iz:this.iz,eg:this.eg,ti:T.ti};
    const h=Hl[i-n0],z=kis((K.M.zm-.1)/2.5),t=S.t;return{...h,od:S.h.od,l:[h.l[0]+(sakin?0:z*(.055*Math.sin(t*.50)+.02*Math.sin(t*1.13)))+el.x,h.l[1]+(sakin?0:z*.028*Math.sin(t*.37)),h.l[2],h.l[3]],ti:T.ti*z*.7,eg:[-el.h*1.2,0]}},
  canli(){return!!(!K.gecer||this.ara)&&this.hal()&&tam(this.hal().f)},
  /* ---- yazı yerleri ---- */
  duzen(){const{W,H}=K.M,h=$('h2',ilk);h.style.fontSize='';Yazi.sigdir(h,20,Math.min(W*.125,H*.075),3);const k=[bA.textContent,bC.textContent];let m=ilk.offsetHeight,f=99;bA.style.fontSize='';const D=[...q.yer.map(y=>[y.ad,y.c]),q.son];for(const[a]of D){bA.textContent=a;f=Math.min(f,Yazi.sigdir(bA,18,Math.min(W*.092,H*.055),2))}bA.style.fontSize=f+'px';for(const[a,c]of D){bA.textContent=a;bC.textContent=c;m=Math.max(m,ev.offsetHeight)}bA.textContent=k[0];bC.textContent=k[1];yz.style.height=Math.ceil(m)+'px';
   const r=K.kutu(yz),y=q.duzen==='ust'?'ust':'alt',px=S.piksel(q.f||0,q._od,[r[0],r[1]-8,r[2],r[3]+20]),A=Math.max(.72,K.gerek(px,K.R.kd,[K.R.ky,K.R.kv],5.4));K.ortCiz(ort,y,K.R.kd,A,y==='ust'?r[1]+r[3]+8:r[1]-8,H,.20);
   const U=K.gerek(S.piksel(q.f||0,q._od,[0,2,W,58]),K.R.kd,[K.R.ky],4);const s=[];for(let i=0;i<=6;i++){const e=i/6;s.push(`rgba(${K.R.kd},${(U*(1-e*e*(3-2*e))).toFixed(3)}) ${((40+H*.12*e)/H*100).toFixed(1)}%`)}tep.style.background=y==='ust'?'none':`linear-gradient(to bottom,rgba(${K.R.kd},${U.toFixed(3)}) 0,${s})`;
   if(y==='ust'){const V=K.gerek(S.piksel(q.f||0,q._od,[0,H-110,W,110]),K.R.kd,[K.R.ky],4.7);tep.style.background=`linear-gradient(to top,rgba(${K.R.kd},${V.toFixed(3)}) 0,rgba(${K.R.kd},${V.toFixed(3)}) 11%,rgba(${K.R.kd},0) 24%)`}},
  yaz(a,c){if(bC.textContent===c)return;ev.classList.remove('gel');void ev.offsetWidth;dal(bA,a);dal(bC,c);ev.classList.add('gel')},
  /* ---- oyun ---- */
  sifir(){Object.assign(this,{n:0,bul:[],i:-1,l:[...Hl[1].l],h:null,od:[...q._od],s:0,z:0,dok:0,tut:0,ac:0,son:0,eg:[0,0],hiz:0,kal:0,gor:0,elle:0,hd:null,ara:null});this.iz=q.yer.map(y=>[y.p[0],y.p[1],0,y.r||.17]);ilk.classList.remove('git');ev.classList.remove('gel');dal(bA,'');dal(bC,'');this.goster();tep.style.opacity=0},
  goster(){ip.forEach((e,i)=>{e.classList.toggle('v',this.bul.includes(i));e.classList.toggle('bu',(this.hd??this.i)===i)});const s=this.son?N:this.hd??this.i;dg[0].disabled=s<=0;dg[1].disabled=!!this.son;cz.setAttribute('aria-valuenow',this.n);cz.setAttribute('aria-valuetext',this.i>=0?q.yer[this.i].ad+'. '+q.yer[this.i].c:this.son?q.son.join('. '):q.giris[0])},
  basla(){if(this.ac)return;this.ac=1;ilk.classList.add('git')},
  /* konunun yanında duracak yer: alev konuyu kapatmasın, ışık yandan yalasın */
  yan(i){const y=q.yer[i],p=S.pen(this.kad(i));if(y.l)return[...y.l];const d=y.yan??(y.p[0]<.5?-1:1),x=kis(y.p[0]+d*T.yan,p[0]-p[2]*.40,p[0]+p[2]*.40);return[x,y.p[1]+T.yan*.16]},
  kad(i){const y=q.yer[i],b=q._od,z=(y.yak||q.yak||1.18);return[lerp(b[0],y.p[0],.55),lerp(b[1],y.p[1],.55),(b[2]||1)*z,b[3]]},
  /* i. yer bulundu */
  yak(i){this.basla();this.i=i;if(!this.bul.includes(i)){this.bul.push(i);this.n=this.bul.length;Ses.ton(392*[1,1.125,1.25,1.5,1.667,2][Math.min(this.n-1,5)],.05,1.5);Ses.ton(784*[1,1.125,1.25,1.5,1.667,2][Math.min(this.n-1,5)],.018,1.1,'sine',.05)}this.kal=0;this.yaz(q.yer[i].ad,q.yer[i].c);this.goster()},
  /* ışığı kullanıcı eline aldı; son sayfadaysa oda yeniden kararır ve yerler yeniden bulunabilir */
  elim(){this.basla();this.oto=0;this.hd=null;this.elle=1;if(this.son){this.son=0;this.i=-1}this.goster()},
  git(i){this.basla();this.son=0;this.hd=i;this.h=this.yan(i);this.oto=1;this.elle=0;this.goster()},
  bitir(){if(this.son)return;this.basla();this.son=1;this.i=-1;this.hd=null;this.h=q.sonIsik||[.5+(this.l[0]<.5?-.30:.30),.16];this.oto=1;this.elle=0;this.yaz(q.son[0],q.son[1]);this.goster();Ses.ton(196,.05,2.6);Ses.ton(294,.035,2.4,'sine',.08);Ses.ton(392,.03,2.2,'sine',.16)},
  adim(dt){this.z+=dt;this.kal+=dt;const k=a=>sakin?1:1-Math.exp(-dt*a);
   /* Hiçbir şey zamana bağlı değildir (kullanıcı kararı, 27 Aralık): ışık kendi gezmez, yazı kendi değişmez. Yalnız parmak, işaretler ve ileri geri düğmeleri ilerletir */
   /* girişte alev görünür bir yere çıkar ve orada bekler */if(!this.ac&&T.al&&!this.h&&this.z>.4){const n=S.pen(this.od);this.h=[n[0]+.31*n[2],n[1]-.12*n[3]]}
   /* ışık hedefine yumuşak bir yayla gider */if(this.h){const a=k(this.dok?13:this.son?1.5:2.9),x=(this.h[0]-this.l[0])*a,y=(this.h[1]-this.l[1])*a;this.l[0]+=x;this.l[1]+=y;if(dt>0){this.eg[0]=lerp(this.eg[0],kis(-x/dt*1.5,-1.1,1.1),k(7));this.eg[1]=lerp(this.eg[1],kis(-y/dt*.8,-.8,.8),k(7))}}
   const gg=!this.ac?.75:1;this.l[3]+=((this.son&&!this.dok?.9:gg)-this.l[3])*k(2.5);this.l[2]=T.z;
   /* yakındaki yer aydınlandı mı */if(this.ac&&!this.son){let en=9,j=-1;q.yer.forEach((y,i)=>{const p=y.l&&this.oto?y.l:y.p,d=Math.hypot(this.l[0]-p[0],(this.l[1]-p[1])*1.5);if(d<en){en=d;j=i}});const es=(T.yan||.05)+.07;if(this.oto&&this.hd!=null){const d=Math.hypot(this.l[0]-this.h[0],(this.l[1]-this.h[1])*1.5);if(d<.10){const i=this.hd;this.hd=null;this.oto=0;this.yak(i)}}else if(this.elle&&en<es&&j!==this.i&&!this.oto&&(this.kal>.35||this.i<0)){this.gor+=dt;if(this.gor>.12){this.gor=0;this.yak(j)}}else this.gor=0}
   if(this.son&&Math.hypot(this.l[0]-this.h[0],this.l[1]-this.h[1])<.05)this.oto=0;
   /* kamera: bulunan yere yaklaşır, sonunda bütün eseri gösterir. Parmak sürüklerken yerinde durur ki ışık parmağın altından kaymasın */
   const hd=this.son?(q.odSon||q._od):this.oto&&this.hd!=null?this.kad(this.hd):this.i>=0?this.kad(this.i):q._od;if(!this.dok||this.son)for(let i=0;i<4;i++)this.od[i]=lerp(this.od[i]??[0,0,1,.42][i],hd[i]??[0,0,1,.42][i],k(this.son?1.3:1.7));
   this.s+=((this.son?q.salon??.94:0)-this.s)*k(this.son?1.15:3);
   q.yer.forEach((y,i)=>{const b=this.bul.includes(i),h=b?(this.i===i?.85:.5)*(1-.6*this.s):(this.ac||this.z>1.6)&&!this.son?-(.30+.26*Math.sin(this.z*2.1+i*1.9))*(T.no===4||T.no===3?.8:1):0;this.iz[i][2]=b&&this.iz[i][2]<0?0:lerp(this.iz[i][2],h,k(b?2.2:1.4))});tep.style.opacity=(q.duzen==='ust'?1:kis(Math.max(this.s*1.1,T.no>2?kis(this.z*.5)*.9:0))).toFixed(3)}};
 O.sifir();window.MUM=O;$('#k').style.setProperty('--gz',`rgba(${K.R.kd},.66)`);
 /* denetim betikleri (dene, karsit) sahneyi bu adla sürer: s = durak (0 giriş, 1…N yerler, N+1 son) */
 window.YASA={get s(){return O.son?N+1:O.n},set s(j){if(j<=0){O.sifir();return}if(O.son&&j<=N){O.sifir()}O.basla();for(let i=0;i<Math.min(j,N);i++)if(!O.bul.includes(i))O.bul.push(i);O.n=O.bul.length;if(j>N){O.bitir();O.s=q.salon??.94;O.od=[...(q.odSon||q._od)];O.l[0]=O.h[0];O.l[1]=O.h[1]}else{O.yak(j-1);const y=O.yan(j-1);O.l[0]=y[0];O.l[1]=y[1];O.h=y;O.od=O.kad(j-1);O.oto=0}},D:{length:N+2},set dok(x){},set h(x){},set z(x){},basla(){O.basla()}};

 /* ---- motorun yerine geçen parçalar ---- */
 const c0=S.ciz,d0=S.duz;S.ciz=function(){if(!this.kp||!this.W)return;if(this.g&&O.canli())return ciz(O.hal());if(!K.gecer&&sayfa().id==='mum'){this.h.a=sayfa().foto;this.h.b=null;this.h.od=[...O.od]}c0.call(this)};
 S.duz=function(){const h=O.hal(),p=sayfa();if(p.id==='mum')this.h.od=[...O.od];d0.call(this);if(h){const x=this.x;x.setTransform(1,0,0,1,0,0);golge(x,this.c.width,this.c.height,h,this.pen(this.h.od))}};
 /* sayfa geçişi. Aynı fotoğraf: ışık ve kamera bir sayfadan öbürüne kayar. Başka fotoğraf: motorun derinlikli geçişi, sayfanın o anki ışığıyla */
 const g0=K.gec;K.gec=async function(e,n,yon,g){const a=this.P[e].foto,b=this.P[n].foto,M=this.M;if(!S.g||!sanal(a)&&!sanal(b))return g0.call(this,e,n,yon,g);const ha=sanal(a)?{...O.hal()}:null,hb=sanal(b)?Hl[b-n0]:null;if(this.P[n].id==='mum')O.sifir();
  if(ha&&hb&&ha.f===hb.f&&tam(ha.f)){this.gecer=1;const se=M.se[e],y=S.yz,A=JSON.parse(JSON.stringify(ha)),k=(x,y,t)=>lerp(x??0,y??0,t);O.ara=A;try{se.classList.add('soner');await oynat(210,p=>{if(y)y.a=Math.min(y.a,1-p)});S.yazi(null);let y1=0;
     await oynat(1150,z=>{const t=ku(z),od=[0,1,2,3].map(i=>k(A.od[i]??[0,0,1,.42][i],hb.od[i]??[0,0,1,.42][i],t));O.ara={f:ha.f,od,l:[0,1,2,3].map(i=>k(A.l[i],hb.l[i],t)*(i===3?1-.35*Math.sin(Math.PI*t):1)),s:k(A.s,hb.s,t),a:k(A.a,hb.a,t),eg:[(A.l[0]-hb.l[0])*Math.sin(Math.PI*t)*1.6,0],iz:(A.iz||[]).map(i=>[i[0],i[1],i[2]*(1-t),i[3]]),ti:(A.ti||0)*(1-t)};if(z>.5&&!y1){y1=1;se.classList.remove('soner');g()}});if(!y1)g()}finally{O.ara=null;this.gecer=0;$$('.soner').forEach(s=>s.classList.remove('soner'));this.gir(M.ku)}return}
  if(ha&&tam(ha.f))pisir(a,ha);S.h.od=ha?[...ha.od]:S.h.od;S.h.a=a;await g0.call(this,e,n,yon,g);if(ha&&tam(ha.f))pisir(a,Hl[a-n0])};
 /* düğmeler: X ve menü fotoğrafta kayboluyorsa açık renk olur, arkasına yumuşak bir koyuluk gelir */
 const z0=K.duzen;K.duzen=function(i){z0.call(this,i);const p=this.P[i],s=this.M?.se[i];if(!p||!s||p.oz||p.foto==null||p.yer==='yok')return;const od=this.od(p),W=this.M.W,H=this.M.H;
  for(const[ad,kt]of[['nu',[[8,8,46,46],[W-54,8,46,46]]],['na',[[W-108,H-56,100,50]]]]){if(p.yer==='ust'?ad==='nu':ad==='na')continue;const kot=Math.min(...kt.map(r=>{const L=S.piksel(p.foto,od,r).map(c=>Renk.oran(c,p[ad]||this.R.ky)).sort((a,b)=>a-b);return L[L.length*.12|0]}));if(kot<3){p[ad]=this.R.ky;const U=this.gerek(S.piksel(p.foto,od,ad==='nu'?[0,2,W,58]:[W-130,H-64,130,64]),this.R.kd,[this.R.ky],3.6),e=$('.ort',s),D=[];for(let j=0;j<=6;j++){const t=j/6;D.push(`rgba(${this.R.kd},${(U*(1-t*t*(3-2*t))).toFixed(3)}) ${((44+H*.12*t)/H*100).toFixed(1)}%`)}e.style.background=`linear-gradient(to ${ad==='nu'?'bottom':'top'},rgba(${this.R.kd},${U.toFixed(3)}) 0,${D}),`+e.style.background}}};
 {const p=K.P.find(p=>p.id==='mum');p.duzen=()=>{p.nu=K.R.ky;p.na=K.R.ky;O.duzen()}}

 /* ---- parmak ----
    Basılı tut (kıpırdamadan 0,2 sn) ya da yana çek: ışık parmağa gelir. Kısa dokunuş: ışık oraya gider. Bırakınca ışık bırakıldığı yerde kalır.
    Basılı tutma başlamadan yapılan dik kaydırma sayfayı değiştirir; bunu motor yapar. Işık sürükleniyorken motorun kaydırma ölçümü iptal edilir. */
 {let p=null;const TUT=210,yer=e=>{const r=K.M.K.getBoundingClientRect(),n=S.pen(O.od);return[n[0]+((e.clientX-r.left)/K.M.W-.5)*n[2],n[1]+((e.clientY-r.top)/K.M.H-.5)*n[3]-(T.al?T.ust*n[3]+T.al*.35*n[3]:0)]};
  const tut=e=>{if(!p||p.o)return;p.o=1;O.elim();O.dok=1;O.h=yer(e);window.dispatchEvent(new PointerEvent('pointercancel',{isPrimary:true}))};
  yo.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;p={x:e.clientX,y:e.clientY,t:e.timeStamp,e,o:0,z:setTimeout(()=>p&&tut(p.e),TUT)}});
  addEventListener('pointermove',e=>{if(!e.isPrimary)return;if(!p)return;const x=e.clientX-p.x,y=e.clientY-p.y;if(p.o===1&&!p.d&&e.timeStamp-p.t<TUT&&Math.abs(y)>8&&Math.abs(y)>Math.abs(x)*1.2){/* telefon yetişemedi: kaydırma aslında tutmadan önce başlamış */O.dok=0;O.h=null;const Y=p.y;p={bos:1,y:Y,x:p.x,t:p.t};return}
   if(p.bos)return;if(!p.o){if(Math.abs(x)<9&&Math.abs(y)<9){p.e=e;return}clearTimeout(p.z);if(Math.abs(y)>=Math.abs(x)*.8){p=null;return}tut(e)}
   p.d=1;O.h=yer(e)});
  const bit=e=>{if(!e.isPrimary||!e.isTrusted||!p)return;const r=p;p=null;clearTimeout(r.z);if(r.bos){const y=e.clientY-r.y;if(e.type==='pointerup'&&Math.abs(y)>50&&Math.abs(y)>2*Math.abs(e.clientX-r.x))K.M.git(K.M.ku+(y<0?1:-1));return}O.dok=0;if(r.o)return;
   if(e.type!=='pointerup')return;/* kısa dokunuş */if(Math.hypot(e.clientX-r.x,e.clientY-r.y)>12)return;O.elim();const h=yer(e);if(T.al)h[1]+=(T.ust+T.al*.35)*S.pen(O.od)[3]*.5;O.h=h};
  addEventListener('pointerup',bit);addEventListener('pointercancel',bit);
  /* öbür sayfalarda parmak yana kayınca ışık da biraz kayar */
  let u=null;K.M||0;$('#k').addEventListener('pointerdown',e=>{u=e.isPrimary&&K.M&&sayfa().id!=='mum'&&sanal(sayfa().foto)?[e.clientX,el.h]:null});addEventListener('pointermove',e=>{if(u&&e.isPrimary)el.h=kis(u[1]+(e.clientX-u[0])/K.M.W*.9,-.45,.45)});addEventListener('pointerup',()=>u=null);
  const h0=S.adim;S.adim=function(dt,t){h0.call(this,dt,t);if(!u)el.h*=Math.exp(-dt*.8);el.x+=(el.h-el.x)*(1-Math.exp(-dt*6))}}
 const secim=i=>{if(i<0)return;if(i>=N){O.bitir();return}O.git(i)};
 cz.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d||e.key==='Home'||e.key==='End'){e.preventDefault();e.stopPropagation();if(e.key==='Home')O.sifir();else if(e.key==='End')O.bitir();else secim((O.son?N:O.hd??O.i)+d)}});
 dg.forEach(b=>b.addEventListener('click',()=>secim((O.son?N:O.hd??O.i)+ +b.dataset.y)));
 cz.addEventListener('click',e=>{const i=ip.indexOf(e.target.closest('i'));if(i>=0)secim(i)});
 return{mum:{oyun:1,gir(){S.yazi(null);O.sifir();O.duzen()},her(z,dt){if(!K.gecer)O.adim(Math.min(dt,.05))}}}}
}
