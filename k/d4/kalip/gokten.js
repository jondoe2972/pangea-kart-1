/* gokten: "Uzaydan kapısına in". Dünya küresi, altı kat uydu görüntüsü ve gerçek yükseklik tek ağda çizilir; kamera kesintisiz iner, bulutun içinden yapının fotoğrafına çıkar.
   Yeni konu yalnız veridir: v.uydu (uydu_gokten.py yazar) + v.inis. Alanlar: kalip/KALIP.md, "gokten".
   Paylaşılan doku: kalip/gokten-dunya.avif (Dünya + bulut), bütün kartlarda bir kez iner. */
'use strict';
{const RY=6371,FOV=.80,GN=6;
/* ---------- gölgelendiriciler ---------- */
const VS=`in vec2 p;uniform mat4 vp;uniform vec3 kam;uniform sampler2D Y;uniform vec3 den;uniform vec2 kab;out vec2 k;out vec3 P,N;
float yuk(vec2 q){vec2 a=q/den.x,b=q/den.y;float ma=1.-smoothstep(.36,.47,max(abs(a.x),abs(a.y))),mb=1.-smoothstep(.30,.48,max(abs(b.x),abs(b.y)));
 float ya=textureLod(Y,vec2(clamp(a.x+.5,.004,.996)*.5,.5-a.y),0.).r,yb=textureLod(Y,vec2(.5+clamp(b.x+.5,.004,.996)*.5,.5-b.y),0.).r;return mix(yb*yb*mb,ya*ya,ma)*den.z;}
void main(){float r=length(p),c=r/${RY}.,s=sin(c*.5);vec2 d=r>1e-6?p/r:vec2(0.);float h=kab.y>.001?yuk(p)*kab.x*kab.y:0.;
 N=vec3(d*sin(c),cos(c));vec3 q=vec3(d*sin(c)*(${RY}.+h),h*cos(c)-${2*RY}.*s*s);P=q-kam;k=p;gl_Position=vp*vec4(P,1.);}`;
const FS=`in vec2 k;in vec3 P,N;uniform highp sampler2DArray U;uniform sampler2D W,B;uniform float gen[${GN}];uniform mat3 geo;uniform vec3 gun,hz,tn;uniform float hc,uz,t,bol;out vec4 o;
void main(){vec3 n=normalize(N),g=geo*n,r;float lo=atan(g.y,g.x)/6.2831853+.5,la=.5-asin(clamp(g.z,-1.,1.))/3.14159265;
 vec2 uv=vec2(lo,la),dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);
 vec3 w=textureGrad(W,uv,dx,dy).rgb;w=pow(w,vec3(.92));vec3 c=w;vec2 kx=dFdx(k),ky=dFdy(k);float ay=max(length(kx),length(ky));
 if(bol>.5)for(int i=${GN-1};i>=0;i--){vec2 q=k/gen[i],a=abs(q);float m=1.-smoothstep(.36,.49,pow(a.x*a.x*a.x*a.x+a.y*a.y*a.y*a.y,.25));m*=smoothstep(25.,110.,gen[i]/ay);if(m>.002){vec3 e=textureGrad(U,vec3(q.x+.5,.5-q.y,float(i)),kx*vec2(1,-1)/gen[i],ky*vec2(1,-1)/gen[i]).rgb;/* dış katların denizi yukarıdayken küreninkine bırakılır: kenarı görünmesin */if(i>2)m*=1.-smoothstep(.65,1.35,uz/gen[i])*smoothstep(-.02,.07,e.b-e.r);c=mix(c,e,m);}}
 float uk=smoothstep(900.,5000.,uz),mu=dot(normalize(-P),n),gd=dot(n,gun),gz=mix(1.,smoothstep(-.12,.42,gd),uk);
 c*=mix(vec3(1.),mix(vec3(1.25,.72,.45),vec3(1.),smoothstep(.0,.38,gd)),uk)*tn;c*=mix(.035,1.,gz);
 /* denizde güneş parıltısı */float su=smoothstep(.02,.16,w.b-w.r);vec3 hv=normalize(normalize(-P)+gun);c+=vec3(1.,.90,.72)*su*pow(max(dot(n,hv),0.),70.)*.42*uk*gz;
 /* bulutlar: kürede gerçek bulut dokusu, alçaldıkça dağılır */float bk=smoothstep(1500.,7000.,uz)*smoothstep(250.,2600.,length(k));if(bk>.004){vec2 u2=uv+vec2(t*.00016,0.);float b=textureGrad(B,u2,dx,dy).r,gl=textureGrad(B,u2+vec2(-.0022,.0014),dx,dy).r;b=smoothstep(.10,.92,b);c*=1.-.34*smoothstep(.15,.9,gl)*bk*gz;c=mix(c,vec3(.97,.98,1.)*mix(.04,1.,gz),b*bk*.92);}
 /* hava: yol uzadıkça ufkun rengine karışır */float yol=min(length(P),9./max(mu,.045)),f=1.-exp(-yol*mix(.0062,.0040,uk));vec3 hv2=mix(hz,vec3(.32,.56,.98),uk*.85);c=mix(c,mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.10),1.-uk);c=mix(c,c*c*(3.-2.*c),.35*(1.-uk))*mix(1.10,1.,uk);c=mix(c,hv2*mix(.02,1.,gz),f);
 o=vec4(c,1.);}`;
const GFS=`in vec2 v;uniform mat3 yon;uniform vec4 ek;uniform vec3 oo,gun,hz,tp;uniform float hc;out vec4 o;float h1(vec3 q){return fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5453);}
void main(){vec3 d=normalize(yon*vec3((v.x*2.-1.)*ek.x,(v.y*2.-1.+ek.z)*ek.y,-1.));float b=dot(oo,d),L=length(oo),m=b<0.?sqrt(max(L*L-b*b,0.))-${RY}.:hc;m=max(m,0.);float uz=smoothstep(12.,140.,hc),H=mix(9.,115.,smoothstep(300.,9000.,hc));
 vec3 e=normalize(oo+d*max(-b,0.));float gz=mix(1.,smoothstep(-.35,.45,dot(e,gun)),smoothstep(300.,3000.,hc)),a=exp(-m/H);
 vec3 dis=(vec3(.16,.42,1.)*a+vec3(.50,.55,.45)*pow(a,5.))*gz;
 float yk=asin(clamp(b/L,-1.,1.));vec3 ic=mix(tp,hz,exp(-max(yk+.02,0.)*7.));
 vec3 q=floor(d*210.);float y=h1(q),s=step(.9965,y)*(.35+.65*h1(q+3.))*smoothstep(.62,.0,length(fract(d*210.)-.5));dis+=vec3(.95,.97,1.)*s*(1.-min(a*1.4,1.));
 o=vec4(mix(ic,dis,uz),1.);}`;
/* fotoğraf: derinlik haritasında ışın yürütülür, kamera gerçekten içeri ilerler (kalip.js'teki vur ile aynı yöntem) */
const PFS=`in vec2 v;uniform sampler2D A,D;uniform vec4 oa;uniform vec2 ka,s;uniform float z,sis,al;uniform vec3 br;out vec4 o;vec2 ay(vec2 k){return clamp(1.-abs(1.-abs(k)),.002,.998);}
void main(){vec2 q=oa.xy+(vec2(v.x,1.-v.y)-.5)*oa.zw,k=q,kp=q;float d=1.,h=0.,hp=0.,dp=1.;
 for(float i=0.;i<=26.;i++){d=1.-i/26.;k=ka+(q-ka)/max(.2,1.+z*(.30+1.20*d))-s*(d-.42);h=texture(D,ay(k)).r;if(h>=d)break;kp=k;hp=h;dp=d;}
 for(int i=0;i<5;i++){float m=(d+dp)*.5;vec2 km=ka+(q-ka)/max(.2,1.+z*(.30+1.20*m))-s*(m-.42);float hm=texture(D,ay(km)).r;if(hm>=m){d=m;k=km;h=hm;}else{dp=m;kp=km;hp=hm;}}
 float a=dp-hp,b=max(h-d,0.);k=mix(kp,k,clamp(a/(a+b+1e-4),0.,1.));vec3 c=textureGrad(A,ay(k),dFdx(q),dFdy(q)).rgb;
 c=mix(c,br,clamp(sis*(1.25-h*.9),0.,1.));o=vec4(c*al,al);}`;
/* geçiş örtüsü. tur 0 bulut katmanları · 1 güneşin içinden · 2 deniz sisi · 3 bulut penceresi. b: 0→1 ilerleme, g: örtünün gücü */
const BFS=`in vec2 v;uniform sampler2D R;uniform vec2 en,od;uniform float b,g,t,tur;uniform vec3 br;out vec4 o;float f2(vec2 q){return texture(R,q).r*.64+texture(R,q*2.7+.31).r*.24+texture(R,q*7.1+.7).r*.12;}
void main(){vec2 q=(v-od)*vec2(en.x/en.y,1.);vec4 s=vec4(0.);float rr=length(q);
 if(tur>.5&&tur<1.5){/* ışık */float an=atan(q.y,q.x),is=texture(R,vec2(an*.32,b*.35+.2)).r*.6+texture(R,vec2(an*.95+.4,b*.6)).r*.4,k=smoothstep(.0,.9,g),y=exp(-rr*mix(6.5,.9,k))*k*1.35+k*k*k*.62;y*=mix(.62+.75*is,1.,smoothstep(.7,1.,g));float a=clamp(max(y,smoothstep(.8,1.,g)),0.,1.),ic=exp(-rr*rr*3.2)*.95+is*.55*(1.-exp(-rr*3.))+f2(q*(.42-.16*b)+t*.006)*.35;vec3 c=mix(br*vec3(.97,.74,.46),min(br*1.04,vec3(1.)),smoothstep(.22,1.42,ic));o=vec4(c*a,a);return;}
 for(float i=0.;i<8.;i++){float f=fract(i/8.-b*1.9+.002),w=smoothstep(1.,.72,f)*smoothstep(.0,.10,f);vec2 k=q*(f*f*1.5+.05)*(tur>1.5&&tur<2.5?vec2(.45,1.7):vec2(1.))+vec2(i*.37+t*.004,i*.61);
  float n=f2(k),es=mix(.80,.24,g)-(tur>2.5?.0:0.),pe=tur>2.5?smoothstep(.05,.55,rr/(f+.25))*.22-.10:0.;float d=smoothstep(es-pe,es-pe+.24,n)*w*smoothstep(0.,.25,g);if(d<.004)continue;
  float is=clamp((n-f2(k+vec2(.020,.034)*(.4+f)))*4.6+.60,0.,1.);vec3 c=mix(br*vec3(.55,.64,.78),min(br*1.06,vec3(1.)),is);c=mix(c,br,.12+.30*f);d*=.88;s.rgb+=c*d*(1.-s.a);s.a+=d*(1.-s.a);if(s.a>.985)break;}
 float df=smoothstep(.80,1.05,g);s.rgb=mix(s.rgb+br*(1.-s.a),s.rgb,1.-df);s.a=mix(s.a,1.,df);o=s;}`;
/* ---------- küçük matematik ---------- */
const nr=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const D2=Math.PI/180,renk=h=>Renk.coz(h).map(x=>x/255);
/* döşenebilir gürültü: bulut ve ışık için */
const gurultu=()=>{const n=256,a=new Float32Array(n*n);let top=0;for(let o=0,f=4,g=.5;o<6;o++,f*=2,g*=.53){const r=new Float32Array(f*f);let s=o*977+13;for(let i=0;i<f*f;i++){s=(s*16807+7)%2147483647;r[i]=s/2147483647}top+=g;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/n*f,Y=y/n*f,i=X|0,j=Y|0;let u=X-i,v=Y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(p,w)=>r[(w%f)*f+p%f];a[y*n+x]+=g*lerp(lerp(q(i,j),q(i+1,j),u),lerp(q(i,j+1),q(i+1,j+1),u),v)}}
  const b=new Uint8Array(n*n);for(let i=0;i<n*n;i++)b[i]=kis((a[i]/top-.5)*1.7+.5)*255;return b};
/* ---------- iniş ---------- */
class Inis{
  constructor(K,v){this.K=K;this.v=v;this.u=v.uydu;const c=this.c=document.createElement('canvas');c.id='gok';c.setAttribute('aria-hidden','true');K.S.c.after(c);this.s=0;this.b=0;this.ort=0;this.olcek=2;this.t=0;this.yer=1;this.foto=0;this.sy=this.to=0;this.hz=[0,0];
    this.g=K.S.g&&c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'});if(!this.g)this.x=c.getContext('2d');
    const i=v.inis,d=this.u;this.yon=((i.yon??0)+540)%360-180;this.hzr=renk(i.ufuk||'#cfdcea');this.tp=renk(i.gok||'#5f93d2');this.br=renk(i.bulut||'#f4f6f8');this.tn=(i.isik||[1,1,1]);this.tur={bulut:0,isik:1,sis:2,pencere:3}[i.gecis||'bulut']||0;this.kab=i.kab||1.25;
    const la=d.la*D2,lo=d.lo*D2,E=[-Math.sin(lo),Math.cos(lo),0],N=[-Math.sin(la)*Math.cos(lo),-Math.sin(la)*Math.sin(lo),Math.cos(la)],U=[Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)];this.geo=new Float32Array([...E,...N,...U]);
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.P=null;this.dk=null});c.addEventListener('webglcontextrestored',()=>{this.kur();this.yukle(1)})}
  kur(){const g=this.g;if(!g||this.P)return;const tam='out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}';this.P={y:GL.prog(g,VS,FS),g:GL.prog(g,tam,GFS),f:GL.prog(g,tam,PFS),b:GL.prog(g,tam,BFS)};
    /* ağ: ortası hedef olan halkalar, 15 metreden dünyanın öbür ucuna logaritmik açılır */
    const H=250,A=200,V=new Float32Array((H*A+1)*2),I=new Uint32Array(H*A*6);let n=2,j=0;for(let h=0;h<H;h++){const u=h/(H-1),r=.015*Math.pow(Math.PI*RY*.9999/.015,u);for(let a=0;a<A;a++){const q=(a+(h&1)*.5)/A*2*Math.PI;V[n++]=Math.cos(q)*r;V[n++]=Math.sin(q)*r}}
    for(let a=0;a<A;a++){I[j++]=0;I[j++]=1+a;I[j++]=1+(a+1)%A}for(let h=0;h<H-1;h++)for(let a=0;a<A;a++){const p=1+h*A+a,q=1+h*A+(a+1)%A,k=h&1;I[j++]=p;I[j++]=p+A;I[j++]=k?q+A:q;I[j++]=k?p:q;I[j++]=k?q+A:p+A;I[j++]=k?q:q+A}
    this.ni=j;this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);const l=g.getAttribLocation(this.P.y.p,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I.subarray(0,j),g.STATIC_DRAW);this.v0=g.createVertexArray();
    const bir=(r,gg,b)=>{const c=document.createElement('canvas');c.width=c.height=2;const x=c.getContext('2d');x.fillStyle=`rgb(${r},${gg},${b})`;x.fillRect(0,0,2,2);return GL.doku(g,c)};const o=this.K.S.ort(this.v.kf||0).map(x=>x*255|0);this.dk={W:bir(26,52,92),B:bir(0,0,0),Y:bir(0,0,0),A:bir(...o),D:bir(90,0,0)};
    const R=this.dk.R=g.createTexture();g.bindTexture(g.TEXTURE_2D,R);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,256,256,0,g.RED,g.UNSIGNED_BYTE,gurultu());g.generateMipmap(g.TEXTURE_2D);for(const[p,w]of[[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,p,w);
    const U=this.dk.U=g.createTexture();g.bindTexture(g.TEXTURE_2D_ARRAY,U);g.texStorage3D(g.TEXTURE_2D_ARRAY,1,g.RGBA8,1,1,GN);this.bol=0}
  yukle(yeni){if(this.yk&&!yeni)return this.yk;if(this.g)this.kur();const g=this.g,al=f=>GL.yuk(KY+f).catch(()=>{console.warn('görsel yok',f);return null}),par=(im,x,y,w,h,W=w,H=h)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(im,x,y,w,h,0,0,W,H);return c};
    const ay=t=>{const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(t,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,g.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))};
    return this.yk=Promise.all([al('gokten-dunya.avif').then(async im=>{if(!im)return;if(!g){this.wi=im;return}if(!this.P)return;const W=im.naturalWidth,H=W/2,m=g.getParameter(g.MAX_TEXTURE_SIZE)<4096?.5:1;const D=GL.doku(g,par(im,0,0,W,H,W*m,H*m),{mip:true});g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);this.dk.W=D;await bekle(30);const B=GL.doku(g,par(im,0,H,W/2,H/2),{mip:true});g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);this.dk.B=B}),
      al('veri/'+this.u.dosya).then(async im=>{if(!im)return;const N=this.u.n,E=this.u.en;/* 3×2 kare, altında iki yükseklik karesi */this.ui=im;if(!g||!this.P)return;const U=g.createTexture();g.bindTexture(g.TEXTURE_2D_ARRAY,U);g.texStorage3D(g.TEXTURE_2D_ARRAY,Math.log2(N)+1|0,g.RGBA8,N,N,GN);
        for(let i=0;i<GN;i++){const c=par(im,i%3*E,(i/3|0)*E,E,E,N,N);g.bindTexture(g.TEXTURE_2D_ARRAY,U);g.texSubImage3D(g.TEXTURE_2D_ARRAY,0,0,0,i,N,N,1,g.RGBA,g.UNSIGNED_BYTE,c);if(!sakin)await bekle(12)}
        g.bindTexture(g.TEXTURE_2D_ARRAY,U);g.generateMipmap(g.TEXTURE_2D_ARRAY);const T=g.TEXTURE_2D_ARRAY;g.texParameteri(T,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(T,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(T,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(T,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);ay(T);this.dk.U=U;this.bol=1;
        const e=this.u.dn;this.dk.Y=GL.doku(g,par(im,0,2*E,e*2,e))}),
      this.K.yuk?.then(()=>this.fotoKoy())])}
  fotoKoy(){const g=this.g,S=this.K.S,f=this.v.inis.f??1,im=S.im[f],d=S.der[f];if(!g||!this.P)return;if(im){const w=im[0].naturalWidth/im[2],h=im[0].naturalHeight,k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(im[0],-im[1]*w,0);this.dk.A=GL.doku(g,k,{mip:true});k.width=0}if(d)this.dk.D=GL.doku(g,new ImageData(d.o,d.w,d.h))}
  boy(){const m=this.K.M;if(!m)return;const o=Math.min(devicePixelRatio||1,this.olcek),W=Math.round(m.W*o),H=Math.round(m.H*o);if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H}}
  goster(a){this.c.style.display=a?'block':'none';this.acik=a;if(a)this.boy()}
  /* s: 0 uzay … .80 yere en yakın uydu görüntüsü … 1 kapı */
  yol(s){const m=this.K.M,a=m.W/m.H,x=kis(s/.80),k=Math.pow(x,1.22),tn=Math.tan(FOV/2),bas=!this.g?1700:RY/Math.sin(Math.min(Math.atan(tn*Math.min(a,1))*.96,.6)),d=bas*Math.pow(4.3/bas,k),p=71*D2*yum(.40,1,x),w=(this.v.inis.don??14)*D2*(1-yum(0,.34,x)),h=this.yon*D2*yum(.22,.95,x);return{d,p,w,h,tn,a}}
  /* kameranın yerden yüksekliği (km); fotoğrafta kapıya kadar sayar */
  yukseklik(s){const y=this.yol(Math.min(s,.80)),z=Math.max(y.d*Math.cos(y.p),.02);if(s<=.80)return z;const u=(s-.80)/.15;return u>=1?0:z*Math.pow(.004/z,Math.pow(u,1.15))}
  ciz(){if(!this.acik||!this.K.M)return;if(this.byt){this.byt=0;this.boy()}if(!this.g)return this.duz();const g=this.g;if(!this.P||g.isContextLost())return;const s=this.s,W=this.c.width,H=this.c.height;g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.disable(g.BLEND);
    const bag=(P,L)=>L.forEach(([a,t,T],i)=>{if(!P.u[a])return;g.activeTexture(g.TEXTURE0+i);g.bindTexture(T||g.TEXTURE_2D,t);g.uniform1i(P.u[a],i)});
    if(this.yer){const y=this.yol(Math.min(s,.84)),R=RY;
      /* bakılan yer: başta hedeften uzakta, inerken hedefin üstüne gelir */const c=y.w,yn=this.v.inis.donYon??-70,dx=Math.sin(yn*D2),dy=Math.cos(yn*D2),Q=[dx*Math.sin(c)*R,dy*Math.sin(c)*R,-2*R*Math.sin(c/2)**2],up=[dx*Math.sin(c),dy*Math.sin(c),Math.cos(c)],h0=(this.u.h0||0)/1000*this.kab*.5*yum(.5,.9,s/.8);Q[2]+=h0;
      const kz=nr([up[2]===1?0:-up[0]*up[1],1-up[1]*up[1],-up[1]*up[2]]),dg=cr(kz,up),il=[0,1,2].map(i=>kz[i]*Math.cos(y.h)+dg[i]*Math.sin(y.h)),cp=Math.cos(y.p),sp=Math.sin(y.p),C=[0,1,2].map(i=>Q[i]+y.d*(cp*up[i]-sp*il[i])),z=nr([0,1,2].map(i=>C[i]-Q[i])),yu=[0,1,2].map(i=>cp*il[i]+sp*up[i]),x=nr(cr(yu,z));
      const ko=lerp(-.10,-.20,yum(.05,.3,s))/* hedef ekranın biraz üstünde durur: yazıya yer */,n=y.d*.06,f=y.d+R*2.6,ty=y.tn,tx=y.tn*y.a;
      /* izdüşüm × dönüş (kamera başlangıçta: konumlar kameraya göre) */const m=new Float32Array(16),r0=x.map(v=>v/tx),r1=yu.map((v,i)=>v/ty+z[i]*ko),r2=z.map(v=>-(f+n)/(f-n)*v);for(let i=0;i<3;i++){m[i*4]=r0[i];m[i*4+1]=r1[i];m[i*4+2]=r2[i];m[i*4+3]=-z[i]}m[14]=-2*f*n/(f-n);
      /* hedefin ekrandaki yeri: adını taşıyan im */{const q=[-C[0],-C[1],h0-C[2]],w=-dt3(z,q),X=dt3(r0,q)/w,Yy=dt3(r1,q)/w;this.im=w>0?[(X*.5+.5)*this.K.M.W,(.5-Yy*.5)*this.K.M.H]:null}
      const oo=[C[0],C[1],C[2]+R],hc=Math.max(Math.hypot(...oo)-R,.01),gu=this.v.inis.gunes||[-.55,-.25,.62],G=nr(gu),yn3=new Float32Array([...x,...yu,...z]);
      let P=this.P.g;g.useProgram(P.p);g.bindVertexArray(this.v0);g.depthMask(false);g.disable(g.DEPTH_TEST);g.uniformMatrix3fv(P.u.yon,false,yn3);g.uniform4f(P.u.ek,tx,ty,ko,0);g.uniform3f(P.u.oo,...oo);g.uniform3f(P.u.gun,...G);g.uniform3f(P.u.hz,...this.hzr);g.uniform3f(P.u.tp,...this.tp);g.uniform1f(P.u.hc,hc);g.drawArrays(g.TRIANGLES,0,3);
      P=this.P.y;g.useProgram(P.p);g.bindVertexArray(this.va);g.depthMask(true);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);bag(P,[['U',this.dk.U,g.TEXTURE_2D_ARRAY],['W',this.dk.W],['B',this.dk.B],['Y',this.dk.Y]]);
      g.uniformMatrix4fv(P.u.vp,false,m);g.uniform3f(P.u.kam,...C);g.uniform3f(P.u.den,this.u.den[0],this.u.den[1],this.u.mx/1000);g.uniform2f(P.u.kab,this.kab,yum(400,60,y.d));g.uniform1fv(P.u.gen,this.u.gen);g.uniformMatrix3fv(P.u.geo,false,this.geo);g.uniform3f(P.u.gun,...G);g.uniform3f(P.u.hz,...this.hzr);const tk=yum(.2,.6,s);g.uniform3f(P.u.tn,...this.tn.map(q=>lerp(1,q,tk)));g.uniform1f(P.u.hc,hc);g.uniform1f(P.u.uz,y.d);g.uniform1f(P.u.t,this.t%4000);g.uniform1f(P.u.bol,this.bol);g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_INT,0);g.disable(g.DEPTH_TEST)}
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(this.v0);
    if(this.foto>0){const P=this.P.f,F=this.v.foto[this.v.inis.f??1];g.useProgram(P.p);bag(P,[['A',this.dk.A],['D',this.dk.D]]);g.uniform4f(P.u.oa,...this.K.S.pen(this.od(),W,H));g.uniform2f(P.u.ka,F.poz[0],F.poz[1]);g.uniform2f(P.u.s,...this.hz);g.uniform1f(P.u.z,this.z);g.uniform1f(P.u.sis,this.sis);g.uniform1f(P.u.al,this.foto);g.uniform3f(P.u.br,...this.br);g.drawArrays(g.TRIANGLES,0,3)}
    if(this.ort>.002){const P=this.P.b;g.useProgram(P.p);bag(P,[['R',this.dk.R]]);g.uniform2f(P.u.en,W,H);g.uniform2f(P.u.od,.5,.58);g.uniform1f(P.u.b,this.b);g.uniform1f(P.u.g,kis(this.ort));g.uniform1f(P.u.t,this.t%4000);g.uniform1f(P.u.tur,this.tur);g.uniform3f(P.u.br,...this.br);g.drawArrays(g.TRIANGLES,0,3)}}
  od(){const o=this.v.inis.od,p=this.v.foto[this.v.inis.f??1].poz;return o||[p[0],p[1],1,.42]}
  /* sahnenin s'ye bağlı durumu */
  durum(s){this.s=s;const u=kis((s-.735)/.205);this.b=u;this.ort=s>.735&&s<.94?Math.pow(Math.sin(Math.PI*u),this.tur===1?1.7:1.25)*1.12:0;this.yer=s<.8375;this.foto=s>=.8375?1:0;const k=kis((s-.8375)/.1625);this.z=sakin?0:.34*(1-Math.pow(1-k,2.2))+.05*Math.min(1,this.dur/16);this.sis=Math.pow(1-kis(k*1.7),1.6)}
  /* WebGL yoksa: aynı uydu kareleri iç içe büyür, sonunda fotoğraf açılır */
  duz(){const x=this.x,W=this.c.width,H=this.c.height,s=this.s;x.fillStyle='#0b1420';x.globalAlpha=1;x.fillRect(0,0,W,H);if(this.ui){const y=this.yol(Math.min(s,.8)),km=2*y.tn*Math.min(y.d,2600)/H,E=this.u.en;for(let i=GN-1;i>=0;i--){const b=this.u.gen[i]/km;if(b<30)break;x.globalAlpha=i===GN-1?1:kis((b-60)/200);x.drawImage(this.ui,i%3*E,(i/3|0)*E,E,E,W/2-b/2,H*.4-b/2,b,b)}}
    const S=this.K.S,f=this.v.inis.f??1,im=S.im[f],a=yum(.78,.88,s);if(im&&a>0){const p=S.pen(this.od(),W,H),w=im[0].naturalWidth/im[2],h=im[0].naturalHeight;x.globalAlpha=a;x.drawImage(im[0],(im[1]+p[0]-p[2]/2)*w,(p[1]-p[3]/2)*h,p[2]*w,p[3]*h,0,0,W,H)}x.globalAlpha=1}
}
/* ---------- kalıp ---------- */
const SAY=km=>{if(km<=0)return'Kapıdasın';const m=km*1000,y=(v,a)=>Math.round(v/a)*a;if(m<100)return Math.max(2,Math.round(m))+' m';if(m<1000)return y(m,10)+' m';if(km<10)return String((Math.round(km*10)/10).toFixed(1)).replace('.',',')+' km';return nf(km<100?km:km<1000?y(km,5):y(km,100))+' km'};
KALIP.gokten={css:1,
 kunye:{n:'Sayılar yaklaşıktır.',c:'İniş, gerçek uydu görüntüsü ve gerçek yükseklik verisinden çizilmiş canlandırmadır; bulutlar ve kamera hareketi yazılımla yapıldı. Bütün Dünya: NASA Blue Marble (Reto Stöckli, kamu malı). Bulut dokusu: Solar System Scope, CC BY 4.0. Uydu: Copernicus Sentinel-2 verisi; geniş görünüm ESA WorldCover 2021 bileşimi, CC BY 4.0. En yakın kare yazılımla keskinleştirildi. Yükseklik: AWS Terrain Tiles.'},
 sayfalar(K,v){const g=v.inis.gorunum||'sol',sy='<b class="sy0" aria-hidden="true">30.000 km</b>';return[K.kapak(),{id:'gokten',ad:'Uzaydan iniş',foto:null,ek:'gks g-'+g,yer:'alt',nu:[255,255,255],na:[255,255,255],html:`<div class="ort"></div>${g==='ust'?`<div class="ust">${sy}</div>`:''}<canvas class="cz" aria-hidden="true"></canvas><div class="gy">${g==='ust'?'':sy}<p class="c" aria-live="polite"></p><p class="ip">${v.inis.ipucu||'İnmek için basılı tut ya da sola çek.'}</p></div><div class="im" aria-hidden="true"><i></i><b>${v.ad}</b></div><div class="yo" data-tut="yan" role="slider" tabindex="0" aria-label="Yükseklik" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div><small class="cn">${v.inis.not||'Uydu görüntüsü, canlandırma iniş'}</small>`},...K.bilgi(),K.soru()]},
 kur(K,v){const I=new Inis(K,v),q=s=>$('#gokten '+s),an=v.inis.an.map((a,i)=>({s:a.s??[0,.27,.55,.90][i],c:a.c})),cet=v.inis.gorunum==='cetvel',SUR=v.inis.sure||23;let hiz=0,bas=0,p=null,es=0,ses=null,yaz=-1,sy='',cs=-1,bek=0,dok=0;
  const metin=()=>{let i=0;if(!I.oto)for(let j=0;j<an.length;j++)if(I.s>=an[j].s)i=j;if(i!==yaz){const ilk=yaz<0;yaz=i;const c=q('.c');clearTimeout(metin.z);if(ilk||sakin)dal(c,an[i].c),c.classList.remove('git');else{c.classList.add('git');metin.z=setTimeout(()=>{dal(c,an[i].c);c.classList.remove('git')},280)}}
    const yk=I.yukseklik(I.s),y=yk<=0&&v.inis.varis||SAY(yk);if(y!==sy){sy=y;dal(q('.sy0'),y);q('.yo').setAttribute('aria-valuenow',Math.round(I.s*100));q('.yo').setAttribute('aria-valuetext',y)}q('.ip').classList.toggle('git',!!p||hiz>.4||I.s>.97);const e=q('.im');e.classList.toggle('var',!!K.S.g&&I.s>.21&&I.s<.755&&!!I.im);if(I.im&&I.s<.8)e.style.transform=`translate(${I.im[0].toFixed(1)}px,${I.im[1].toFixed(1)}px)`;if(cet)cetvel()};
  /* sağdaki cetvel: yükseklik logaritmik akar */
  const cetvel=()=>{if(Math.abs(cs-I.s)<.0004)return;cs=I.s;const c=q('.cz'),x=c.getContext('2d'),o=c._o||1,W=c.width/o,H=c.height/o,B=Renk.hex(K.R.ky),V=Renk.hex(K.R.kv),h=I.yukseklik(I.s),l=h>0?Math.log10(h*1000):.3,a=H*.20;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);x.textAlign='right';x.textBaseline='middle';x.font=`700 13px ${getComputedStyle(q('.c')).fontFamily}`;
    for(let e=0;e<8;e++)for(let j=1;j<10;j++){const y=H/2-(e+Math.log10(j)-l)*a;if(y<-9||y>H+9)continue;const b=j===1;x.fillStyle=B;x.globalAlpha=b?1:.6;x.fillRect(W-(b?26:j===5?17:11),y-.75,b?26:j===5?17:11,b?2:1.3);if(b&&Math.abs(y-H/2)>13&&e>0)x.fillText(e<3?10**e+' m':nf(10**(e-3))+' km',W-32,y)}x.globalAlpha=1;x.fillStyle=V;x.beginPath();x.moveTo(W-30,H/2);x.lineTo(W-44,H/2-7);x.lineTo(W-44,H/2+7);x.fill();x.fillRect(W-30,H/2-1.25,30,2.5)};
  const sig=()=>{const m=K.M,k=q('.sy0');I.boy();k.style.setProperty('--o',1);const t=k.textContent;let o=1;for(const y of['30.000 km','Kapıdasın']){dal(k,y);while(k.scrollWidth>k.parentElement.clientWidth&&o>.5){o-=.04;k.style.setProperty('--o',o)}}dal(k,t);
    /* en uzun cümle kadar yer ayrılır; sayı yerinde durur */const c=q('.c'),t2=c.textContent;let h=0;for(const a of an){c.textContent=a.c;c.style.minHeight='';h=Math.max(h,c.offsetHeight)}c.textContent=t2;c.style.minHeight=h+'px';if(cet){const z=q('.cz'),r=z.getBoundingClientRect(),o=z._o=Math.min(devicePixelRatio||1,2);z.width=r.width*o;z.height=r.height*o;cs=-1}metin()};
  K.P.find(x=>x.id==='gokten').duzen=()=>sig();
  const adim=dt=>{I.t+=dt;if(I.oto){I.durum(I.s);return}/* geçiş sürerken s'yi geçiş yönetir */
    if(sakin){/* hareket istemeyene dört durak, sırayla */if(!p&&bek>4.2){const n=[0,.33,.66,1],i=n.findIndex(x=>x>I.s+.01);if(i>0){I.s=n[i];bek=0}}}
    else{const oto=p&&!p.o&&bas?2.7:0;hiz+=(oto-hiz)*(1-Math.exp(-dt*3.2));if(!(p&&p.o)&&I.s<1){const f=I.s<.02?.6:1;I.s+=dt/SUR*hiz*f+es*dt}es*=Math.exp(-dt*3)}
    I.s=kis(I.s);if(I.s>=1)I.dur+=dt;else I.dur=Math.max(0,I.dur-dt*4);
    /* parmağın itişi ve kendi salınımı: fotoğrafta derinlik oynar */if(!sakin)I.hz=[.026*Math.sin(I.t*.42)+(p?.o?kis(p.v*.02,-.04,.04):0),.012*Math.sin(I.t*.31+1)];
    I.durum(I.s);metin();
    /* rüzgâr sesi */const w=I.s<.03||I.s>.97?0:.028*yum(.05,.75,I.s)*(1+hiz*.25);if(!ses&&w>0&&Ses.var)ses=Ses.akis(420,.7);ses?.koy(w,260+900*I.s,.25)};
  /* parmak: basılı tut → hızlan; yana çek → in (sola) ya da yüksel (sağa) */
  const yo=q('.yo');yo.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;p={x:e.clientX,y:e.clientY,s:I.s,X:e.clientX,T:e.timeStamp,o:0,v:0,h:0};bas=0;clearTimeout(p.z);const b=p;p.z=setTimeout(()=>{if(p===b&&!b.o){bas=1;dok=1}},230)});
  addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const x=e.clientX-p.x,y=e.clientY-p.y;if(!p.o){if(Math.abs(x)<8&&Math.abs(y)<8)return;if(Math.abs(y)>Math.abs(x)*1.1){if(!bas){clearTimeout(p.z);p=null}return}if(Math.abs(x)<8)return;p.o=1;bas=0;dok=1;p.x=e.clientX;p.s=I.s;return}
   const d=e.timeStamp-p.T;if(d>0){p.v=lerp(p.v,(e.clientX-p.X)/d,.4);p.X=e.clientX;p.T=e.timeStamp}I.s=kis(p.s-x/(K.M.W*2.6));bek=0});
  const bit=e=>{if(!p||!e.isPrimary)return;clearTimeout(p.z);if(p.o&&e.timeStamp-p.T<90)es=kis(-p.v*1000/(K.M.W*2.6),-.5,.5);if(sakin&&!p.o&&!bas&&e.type==='pointerup')bek=9;p=null;bas=0};addEventListener('pointerup',bit);addEventListener('pointercancel',bit);
  yo.addEventListener('keydown',e=>{const d={ArrowRight:.05,ArrowDown:.05,ArrowLeft:-.05,ArrowUp:-.05,Home:-9,End:9}[e.key];if(d){e.preventDefault();e.stopPropagation();dok=1;I.s=kis(I.s+d);bek=0}});
  const sifir=()=>{I.s=0;I.dur=0;hiz=0;es=0;yaz=-1;sy='';dok=0;bek=0;p=null;bas=0;cs=-1};I.dur=0;
  /* bu sayfanın geçişleri. Giriş: kapaktaki fotoğraf bulutun içinde kalır, kamera yerden uzaya geri çekilir. Çıkış: aynı örtünün içinden sonraki fotoğrafa */
  const g0=K.gec.bind(K),no=K.P.findIndex(x=>x.id==='gokten');
  K.gec=async(e,n,yon,g)=>{if(e!==no&&n!==no||!K.S.g)return g0(e,n,yon,g).then(()=>{if(!K.S.g)K.gir(K.M.ku)});const S=K.S,se=K.M.se[e];K.gecer=1;let girdi=0;try{se.classList.add('soner');I.oto=1;
    if(n===no){sifir();const o0=[...S.h.od],y=S.yz;I.yer=I.foto=0;I.durum=()=>{};I.yer=0;I.goster(1);Ses.vur(300,.5,.05,1.5,'bandpass',0,1100);await oynat(720,k=>{if(y)y.a=Math.min(y.a,1-k);S.h.od=[o0[0],o0[1],(o0[2]||1)*(1+.16*k*k),o0[3]];I.b=k*.45;I.ort=k*1.15});
      S.yazi(null);delete I.durum;let ac=0;I.yer=1;I.durum=()=>{};await oynat(2300,k=>{const h=k<.5?2*k*k:1-2*(1-k)*(1-k);I.s=.79*(1-h);I.b=.45+k*1.5;I.ort=1.15*Math.pow(1-kis(k/.42),1.3);if(k>.34&&!ac){ac=1;g();se.classList.remove('soner')}if(ac)metin()});if(!ac)g();delete I.durum;I.s=0}
    else if(I.s>.93){/* fotoğraf aynı yerde: motorun derinlikli geçişine bağlanır */const P=K.P[no],o=[...I.od()];o[2]=(o[2]||1)*(1+I.z*.72);S.h={a:v.inis.f??1,b:null,u:0,od:o,ob:null,md:0,yn:1,gs:[0,0]};await oynat(260,k=>{I.c.style.opacity=1-k});I.goster(0);I.c.style.opacity='';I.oto=0;P.foto=v.inis.f??1;try{await g0(e,n,yon,g)}finally{P.foto=null}return}
    else{I.durum=()=>{};const b0=I.b,o0=I.ort;await oynat(520,k=>{I.b=b0+k*.4;I.ort=lerp(o0,1.15,k)});I.yer=I.foto=0;g();se.classList.remove('soner');K.gir(n,1);girdi=1;S.adim(0,I.t);S.ciz();await oynat(780,k=>{I.b=b0+.4+k*.7;I.ort=1.15*Math.pow(1-k,1.4)});delete I.durum;I.goster(0)}
   }finally{delete I.durum;I.oto=0;K.gecer=0;$$('.soner').forEach(s=>s.classList.remove('soner'));if(K.M.ku!==no){I.goster(0);if(!girdi)K.gir(K.M.ku)}}};
  window.GOKTEN=I;I.git=s=>{sifir();I.s=s;dok=1;I.kilit=1};
  cizici();return{gokten:{oyun:1,yukle:()=>I.yukle(),boyut:()=>I.boy(),gir(){if(!I.oto){sifir();I.goster(1)}K.S.yazi(null);ses=null;metin()},
    her(z,dt){/* geçiş dışındaki kareler */if(!I.oto&&!K.gecer){if(I.kilit){I.t+=dt;I.durum(I.s);metin()}else adim(dt);hizOlc(dt)}},cik(){ses?.kes();ses=null;if(!K.gecer)I.goster(0)}},...Object.fromEntries(K.P.filter(x=>x.id!=='gokten').map(x=>[x.id,{gir(){if(!K.gecer)I.goster(0)}}]))};
  function hizOlc(dt){if(!(dt>0)||sakin||!I.g)return;I.sy++;I.to+=dt;if(I.sy>=45){const r=I.to/I.sy;I.sy=I.to=0;if(r>.027&&I.olcek>.85){I.olcek*=.82;I.byt=1}}}
  /* çizim motorun ortak saatine bağlanır: geçiş sırasında da akar */
  function cizici(){const h0=K.her.bind(K);K.her=(t,dt)=>{h0(t,dt);if(I.acik){if(I.oto)I.t+=dt;I.ciz()}}}}};}
