/* golge (özel kart): Eratosthenes. Üstte Asvan'daki kuyu, altta İskenderiye'deki dikilitaş, tek güneş. Yana çekince güneş öğleye gelir: kuyunun dibi aydınlanır ama taşın gölgesi kalır.
   Sonra Dünya'ya uzaktan bakılır: 7,2 derecelik dilim 50 kez yan yana gelir. Işık gerçekten hesaplanır; hiçbir şey kendi ilerlemez. */
'use strict';
KALIP.golge={css:1,
 kunye:{n:'Kuyunun, taşın ve çubukların boyu temsilîdir. Dünya görünüşünde çubuklar çok büyütüldü.',c:'Kuyu, dikilitaş ve Dünya canlandırmadır. Güneşin açısı gerçek değerlerle hesaplandı. Dünya dokusu: Solar System Scope, CC BY 4.0.'},
 sayfalar(K,v){return[K.kapak(),{id:'golge',ad:'İki şehir, bir güneş',ek:'glg',yer:'alt',html:`<canvas class="gl" role="img" aria-label="Asvan’da bir kuyu ve İskenderiye’de bir dikilitaş"></canvas><canvas class="ov" aria-hidden="true"></canvas><b class="et a">Asvan</b><b class="et k">İskenderiye</b><div class="yo" data-tut="yan" tabindex="0" role="slider" aria-label="Güneşin yeri" aria-valuemin="0" aria-valuemax="3"></div><div class="yz"><div class="ev" aria-live="polite"><b class="e"></b><p class="c"></p></div></div><div class="yd"><button class="g" aria-label="Geri"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b class="fr"></b><button class="i" aria-label="İleri"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`},...K.bilgi(),K.soru()]},
 kur(K,v){const q=s=>$('#golge '+s),gl=q('.gl'),ov=q('.ov'),x=ov.getContext('2d'),yo=q('.yo'),AC=7.2*Math.PI/180;
  const CIZ=`uniform vec2 b,mr;uniform float te,bol,alt,yar;uniform sampler2D dn;in vec2 v;out vec4 c;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<3;i++){r+=a*ns(p);p=mat2(.8,.6,-.6,.8)*p*2.03+7.1;a*=.5;}return r;}
vec3 isik(){return mix(vec3(1.55,1.02,.62),vec3(1.62,1.50,1.30),smoothstep(.75,.0,te));}
vec3 gok(vec3 d,vec3 L){float s=smoothstep(.8,0.,te);vec3 r=mix(mix(vec3(.80,.62,.46),vec3(.60,.72,.80),s),mix(vec3(.24,.36,.50),vec3(.13,.33,.58),s),pow(clamp(d.y*1.7,0.,1.),.6));float g=max(0.,dot(d,L));return r+isik()*(pow(g,700.)*6.+pow(g,24.)*.16);}
/* derz: taş döşeme */
float derz(vec2 p,float g){vec2 f=abs(fract(p)-.5);float m=max(f.x,f.y);return smoothstep(.5-g,.5-g*.4,m);}
#if SH==0
vec3 kuyu(vec2 p){const float D=3.7;vec3 L=vec3(sin(te),cos(te),0.);float eg=1.262;vec3 ro=vec3(0.,4.7,-1.52);vec3 f=vec3(0.,-sin(eg),cos(eg)),u=vec3(0.,cos(eg),sin(eg));vec3 rd=normalize(f*2.35+u*p.y+vec3(1,0,0)*p.x);
 float t=-ro.y/rd.y;vec3 h=ro+rd*t;float r=length(h.xz);vec3 I=isik(),gk=vec3(.30,.38,.50)*.62;vec3 k;
 if(r>1.){float bi=smoothstep(1.34,1.32,r);float a=atan(h.z,h.x);vec3 ku=mix(vec3(.62,.44,.27),vec3(.80,.62,.42),fb(h.xz*1.6));ku*=.86+.28*fb(h.xz*vec2(9.,13.));ku*=.94+.12*ns(h.xz*60.);
  float dl=abs(fract(a/6.28318*18.)-.5)*2.;float dz=smoothstep(.97,.995,dl);vec3 ta=mix(vec3(.58,.47,.35),vec3(.78,.67,.51),fb(h.xz*3.+floor(a/6.28318*18.+.0)*5.))*(.85+.3*fb(h.xz*14.));ta*=1.-.55*dz;ta*=1.-.35*smoothstep(1.06,1.,r);k=mix(ku,ta,bi);k*=1.-.35*smoothstep(.10,.0,abs(r-1.335));
  /* bileziğin kum üstündeki kısa gölgesi */vec2 go=h.xz+L.xz/max(L.y,.2)*.13;float sg=(1.-bi)*smoothstep(1.36,1.30,length(go));k*=I*max(L.y,0.)*(1.-.75*sg)+gk;}
 else{/* silindirin içi */float A=dot(rd.xz,rd.xz),B=dot(h.xz,rd.xz),C=dot(h.xz,h.xz)-1.;float tw=(-B+sqrt(max(0.,B*B-A*C)))/A,tb=-D/rd.y;bool dip=tb<tw;float ts=min(tw,tb);vec3 q=h+rd*ts;vec2 cx=q.xz+L.xz*(-q.y/L.y);float ay=smoothstep(1.015,.965,length(cx));float dr=-q.y/D;
  if(!dip){float a=atan(q.z,q.x);vec2 tu=vec2(a/6.28318*22.,q.y*3.1);tu.x+=.5*mod(floor(tu.y),2.);float dz=derz(tu,.07);float rs=hs(floor(tu)+3.);k=mix(vec3(.50,.37,.25),vec3(.76,.60,.42),rs*.6+.4*fb(tu*3.))*(1.-.5*dz);k=mix(k,k*vec3(.55,.72,.50),smoothstep(.62,1.,dr)*.8);vec3 n=vec3(-q.xz,0.).xzy;n=normalize(vec3(-q.x,0.,-q.z));float df=max(0.,dot(n,L));k*=I*ay*(.22+1.1*df)+gk*mix(.62,.05,pow(dr,.55))+I*.10*(1.-dr)*max(L.y,0.);k+=I*vec3(.10,.09,.07)*smoothstep(.12,0.,te)*smoothstep(.3,1.,dr)*.9;}
  else{vec2 w=q.xz*5.;float e=.05;vec2 s=vec2(ns(w+vec2(e,0))-ns(w-vec2(e,0)),ns(w+vec2(0,e))-ns(w-vec2(0,e)));vec3 n=normalize(vec3(s.x*.10,1.,s.y*.10));vec3 rf=reflect(rd,n);vec3 ic=vec3(.030,.075,.075);k=ic+gk*.10;k+=I*ay*vec3(.13,.24,.21)*(.7+.6*fb(w*1.4));/* güneş suyun içinde */vec3 hl=normalize(L+normalize(vec3(-rd.x*.0,1.,0.)));float gn=length(q.xz-vec2(0.,.12)+s*.05);k+=I*ay*(3.2*smoothstep(.20,.12,gn)+.75*exp(-gn*3.4));}
  /* kuyunun içindeki ışık demeti */float o=0.;for(int i=0;i<6;i++){vec3 z=h+rd*ts*(float(i)+hs(v*b)*.9)/6.;o+=smoothstep(1.,.96,length(z.xz+L.xz*(-z.y/L.y)));}k+=I*o/6.*ts*.030;}
 return k;}
#endif
#if SH==1
/* dikilitaş: gövde ve sivri uç, döngüsüz kesişim. x: giriş, y: çıkış */
vec2 tas(vec3 ro,vec3 rd,out vec3 nn){const float w0=.19,k=.014,H=3.9,H1=3.62,w1=w0-k*H1;const float m=w1/(H-H1);vec4 rx=vec4(rd.x,-rd.x,rd.z,-rd.z),ox=vec4(ro.x,-ro.x,ro.z,-ro.z);vec4 a=rx+k*rd.y,c1=(w0-ox-k*ro.y)/a,b1=rx+m*rd.y,d1=(m*H-ox-m*ro.y)/b1;
 vec4 e1=mix(vec4(-1e5),c1,step(a,vec4(0.))),e2=mix(vec4(-1e5),d1,step(b1,vec4(0.))),f1=mix(c1,vec4(1e5),step(a,vec4(0.))),f2=mix(d1,vec4(1e5),step(b1,vec4(0.)));float g1=max(max(e1.x,e1.y),max(e1.z,e1.w)),g2=max(max(e2.x,e2.y),max(e2.z,e2.w)),ta=max(g1,g2),tb=min(min(min(f1.x,f1.y),min(f1.z,f1.w)),min(min(f2.x,f2.y),min(f2.z,f2.w)));if(rd.y<0.)tb=min(tb,-ro.y/rd.y);
 vec4 es=g1>g2?e1:e2;float eg=g1>g2?k:m;nn=ta==es.x?vec3(1,eg,0):ta==es.y?vec3(-1,eg,0):ta==es.z?vec3(0,eg,1):vec3(0,eg,-1);return vec2(ta,tb);}
vec3 meydan(vec2 p){/* x: güney (sağ), y: yukarı, z: doğu (ileri) */float ac=.12566;vec3 L=normalize(vec3(cos(te)*sin(ac),cos(te)*cos(ac),sin(te)));vec3 ro=vec3(-.36,3.5,-5.0);vec3 he=vec3(-.20,1.30,0.);vec3 f=normalize(he-ro),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 rd=normalize(f*1.80+u*p.y+r*p.x);vec3 I=isik(),gk=vec3(.34,.44,.58)*.70;vec3 nn;vec2 tt=tas(ro,rd,nn);float t=tt.x<tt.y?tt.x:-1.;float tg=rd.y<0.?-ro.y/rd.y:1e5;vec3 k;
 if(t>0.){vec3 h=ro+rd*t;vec3 n=normalize(nn);vec2 tu=abs(n.x)>abs(n.z)?h.zy:h.xy;k=mix(vec3(.60,.38,.28),vec3(.80,.56,.42),fb(tu*4.))*(.86+.28*ns(tu*55.));/* kazınmış işaretler */float bx=abs(tu.x)/(.19-.014*h.y);vec2 is=vec2(tu.x*13.,h.y*5.6);vec2 ii=floor(is);vec2 iq=fract(is)-.5;float sk=hs(ii+2.);float oy=sk<.3?smoothstep(.10,.05,abs(length(iq)-.24)):sk<.6?smoothstep(.09,.04,min(abs(iq.y),abs(iq.y-.26))):sk<.8?smoothstep(.09,.04,abs(iq.x-iq.y)):smoothstep(.28,.2,max(abs(iq.x),abs(iq.y)));k*=1.-.38*oy*step(bx,.62)*step(h.y,3.3)*step(.35,h.y);k*=I*max(0.,dot(n,L))+gk*(1.05+.45*n.y)+I*vec3(.62,.47,.32)*(.30+.28*smoothstep(2.4,0.,h.y));}
 else if(tg<60.){vec3 h=ro+rd*tg;float uz=length(h.xz);vec2 tu=h.xz*.92+vec2(.5);float dz=derz(tu,.022+.004*tg)*smoothstep(26.,6.,tg);float rs=hs(floor(tu)+9.);k=mix(vec3(.66,.55,.41),vec3(.82,.71,.55),rs*.55+.45*fb(h.xz*2.3))*(.88+.24*fb(h.xz*11.));k*=1.-.34*dz;vec3 bo;vec2 gg=tas(h+vec3(0,.002,0),L,bo);float sg=smoothstep(0.,.035,gg.y-max(gg.x,0.));float ao=smoothstep(.55,.17,max(abs(h.x),abs(h.z)));k*=I*L.y*(1.-sg)+gk*(1.-.45*ao);/* deniz */float dn2=smoothstep(11.,11.3,h.z+.4*ns(h.xx*.6));vec3 de=mix(vec3(.05,.22,.30),vec3(.16,.38,.46),fb(h.xz*vec2(.5,2.2)))+I*.10*pow(ns(h.xz*vec2(2.,9.)),6.);k=mix(k,de,dn2);k=mix(k,gok(vec3(rd.x,.0,rd.z),L),smoothstep(12.,60.,tg)*.75);}
 else k=gok(rd,L);
 return k;}
#endif
#if SH==2
vec3 dunya(vec2 p){/* p: merkeze göre, yarıçap 1. Üst: Asvan, sol: kuzey */vec3 r=vec3(0.);float d=length(p);
 {vec2 y=v*b/7.;vec2 i=floor(y);vec2 o=fract(y)-.5-(vec2(hs(i+7.),hs(i+13.))-.5)*.6;r+=step(.965,hs(i))*exp(-dot(o,o)*22.)*vec3(.7,.8,1.)*.55*pow(hs(i+3.),2.);}
 const float la=.4206,lo=.574;vec3 S=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la)),N=vec3(-sin(la)*cos(lo),-sin(la)*sin(lo),cos(la)),B=vec3(sin(lo),-cos(lo),0.);
 if(d<1.){vec3 n=vec3(p,sqrt(1.-d*d));vec3 w=-n.x*N+n.y*S+n.z*B;vec2 u=vec2(atan(w.y,w.x)/6.28318+.5,acos(clamp(w.z,-1.,1.))/3.14159);vec2 gx=dFdx(u),gy=dFdy(u);gx.x=fract(gx.x+.5)-.5;gy.x=fract(gy.x+.5)-.5;vec3 k=pow(textureGrad(dn,u,gx,gy).rgb,vec3(2.3))*1.05;float g=smoothstep(-.10,.75,n.y);r=k*(g*1.05+.03)*mix(vec3(1.,.72,.5),vec3(1.),smoothstep(0.,.4,n.y));float f=pow(1.-n.z,3.);r=mix(r,vec3(.30,.56,1.)*(g+.03),f*.75);}
 else{float a=(d-1.)*yar/b.y*14.;r+=vec3(.26,.52,1.)*exp(-a*3.2)*smoothstep(-.35,.5,p.y/d)*.85;}
 return r;}
#endif
void main(){vec2 px=v*b;vec3 r;
#if SH==2
 r=dunya((px-mr)/yar);
#else
 float he=SH==0?(b.y-bol):(bol-alt);vec2 m=vec2(b.x*.5,SH==0?bol+he*.45:alt+he*.5);vec2 p=(px-m)/(max(he,b.x*.62)*.5);
#if SH==0
 r=kuyu(p);
#else
 r=meydan(p);
#endif
 r*=.80*(1.-smoothstep(3.5,1.,abs(px.y-bol)));
#endif
 r=(r*(2.51*r+.03))/(r*(2.43*r+.59)+.14);r=pow(clamp(r,0.,1.),vec3(1./2.2));float ka=smoothstep(alt-b.y*.012,alt+b.y*.05,px.y);r=mix(vec3(.050,.066,.086),r,SH==2?smoothstep(alt-b.y*.06,alt+b.y*.06,px.y):ka);r+=(hs(v*b)-.5)/255.;c=vec4(r*c.a,1.);}`.replace('vec4(r*c.a,1.)','vec4(r,1.)');
  const yum=x=>{x=kis(x,0,1);return x*x*(3-2*x)},O={u:0,hd:null,dok:0,ey:-1,eski:-1,
   duzen(){const m=K.M;if(!m)return;this.W=m.W;this.H=m.H;const o=this.o=Math.min(devicePixelRatio||1,1.5),d=this.d=Math.min(devicePixelRatio||1,3),w=Math.round(m.W*o),h=Math.round(m.H*o);if(gl.width!==w||gl.height!==h){gl.width=w;gl.height=h}ov.width=Math.round(m.W*d);ov.height=Math.round(m.H*d);
    const e=q('.e'),c=q('.c'),t=[e.textContent,c.textContent];let Y=0;for(const a of v.adim){e.textContent=a[0];c.textContent=a[1];Y=Math.max(Y,q('.ev').offsetHeight)}e.textContent=t[0];c.textContent=t[1];q('.yz').style.height=Y+'px';this.alt=q('.yz').getBoundingClientRect().top-gl.getBoundingClientRect().top-14;this.bol=this.alt*.505;q('.et.a').style.top=this.bol-31+'px';q('.et.k').style.top=this.alt-40+'px';this.eski=-1;this.ciz()},
   async yukle(){if(this.g||this.yk)return;this.yk=1;const g=GL.ac(gl,{alpha:false,preserveDrawingBuffer:true});if(!g){gl.classList.add('yok');return}const pr=i=>GL.prog(g,GL.tam,'#define SH '+i+'\n'+CIZ);this.p=[pr(0)];await bekle(30);this.p[1]=pr(1);await bekle(30);this.p[2]=pr(2);gl.addEventListener('webglcontextlost',()=>{this.g=null;gl.classList.add('yok')});this.dk=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.dk);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([20,40,60,255]));this.g=g;this.eski=-1;this.ciz();
    try{const im=await GL.yuk('kalip/veri/sputnik-dunya.avif');g.bindTexture(g.TEXTURE_2D,this.dk);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);this.eski=-1;this.ciz()}catch(e){}},
   kure(){/* Dünya'nın ekrandaki yeri: önce yakın, sonra bütünü */const k=yum((this.u-2.05)/.5),W=this.W,A=this.alt,R1=Math.min(W*.37,(A-70)*.40),R0=W*1.5,R=R0*(R1/R0)**k,ust=lerp(A*.50,(A+62)/2-R1+4,k);return{k,R,X:W/2+lerp(W*.10,0,k),Y:ust+R}},
   ciz(){if(!this.alt||this.eski===this.u)return;this.eski=this.u;const g=this.g,o=this.o,D=this.u>1.5,ge=D?yum((this.u-1.5)/.35):1-yum((this.u-1.15)/.35);gl.style.opacity=ge.toFixed(3);ov.style.opacity=ge.toFixed(3);q('.et.a').style.opacity=q('.et.k').style.opacity=D?0:ge;const te=(1-kis(this.u,0,1))*.80,s=this.kure();
    if(g){g.viewport(0,0,gl.width,gl.height);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.dk);const bol=Math.round(gl.height-this.bol*o),bir=(i,y0,y1)=>{const{p,u}=this.p[i];g.scissor(0,y0,gl.width,Math.max(0,y1-y0));g.useProgram(p);g.uniform1i(u.dn,0);g.uniform2f(u.b,gl.width,gl.height);g.uniform1f(u.te,te);g.uniform1f(u.bol,bol);g.uniform1f(u.alt,gl.height-this.alt*o);g.uniform2f(u.mr,s.X*o,gl.height-s.Y*o);g.uniform1f(u.yar,s.R*o);g.drawArrays(g.TRIANGLES,0,3)};g.enable(g.SCISSOR_TEST);if(D)bir(2,0,gl.height);else{bir(0,bol,gl.height);bir(1,0,bol)}}
    x.setTransform(this.d,0,0,this.d,0,0);x.clearRect(0,0,this.W,this.H);x.save();x.beginPath();x.rect(0,0,this.W,this.alt+8);x.clip();if(D)this.ust2(s);else this.saat();x.restore()},
   saat(){/* güneşin yolu: üstte ince yay */const W=this.W,k=kis(this.u,0,1),X0=74,X1=W/2,y=a=>lerp(66,30,1-(1-a)**2);x.lineWidth=2;x.lineCap='round';x.strokeStyle='#fff8';x.setLineDash([1,6]);x.beginPath();for(let i=0;i<=20;i++){const a=i/20;x[i?'lineTo':'moveTo'](lerp(X0,X1,a),y(a))}x.stroke();x.setLineDash([]);const X=lerp(X0,X1,k),Y=y(k),g=x.createRadialGradient(X,Y,3,X,Y,30);g.addColorStop(0,'#ffe6a8cc');g.addColorStop(1,'#ffd98000');x.fillStyle=g;x.fillRect(X-32,Y-32,64,64);x.fillStyle='#fff3cf';x.beginPath();x.arc(X,Y,8.5,0,7);x.fill()},
   ust2(s){const{k,R,X,Y}=s,al='#ffd77a',P=(r,a)=>[X-Math.sin(a)*r,Y-Math.cos(a)*r],hat=(a,b,w,c,ds=[])=>{x.lineWidth=w;x.strokeStyle=c;x.setLineDash(ds);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.setLineDash([])};x.lineCap='round';
    const ya=1-yum(k*2.2);/* yakın: ışınlar, çubuklar, gölge */if(ya>0){x.globalAlpha=ya;const h=R*.125,A0=P(R,0),A1=P(R+h,0),B0=P(R,AC),B1=P(R+h,AC),c=1-ya;/* ışın gölgenin ucuna: tepeden dik iner */const gy=Y-Math.sqrt(Math.max(0,R*R-(B1[0]-X)**2)),G=[B1[0],gy];
      for(let i=-5;i<4;i++){const xx=X+i*R*.055+R*.02;hat([xx,64],[xx,Y-Math.sqrt(R*R-(xx-X)**2)-4],1,'#ffe3a24d')}
      hat([A1[0],64],A1,2,al);hat([B1[0],64],B1,2,al);hat(B1,G,2,al,[2,6]);hat(B0,G,7,'#05070bd9');hat(A0,A1,5,'#f4efe6');hat(B0,B1,5,'#f4efe6');
      /* gölgenin açısı */x.lineWidth=2;x.strokeStyle=al;x.beginPath();const ar=h*.62;x.arc(B1[0],B1[1],ar,Math.PI/2-AC*0,Math.PI/2+AC*-1,true);x.stroke();
      x.font='700 17px '+getComputedStyle(yo).fontFamily;x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='right';x.fillText('İskenderiye',B1[0]-14,B1[1]+6);x.textAlign='left';x.fillText('Asvan',A1[0]+14,A1[1]+6);x.fillStyle=al;x.textAlign='center';x.font='800 19px '+getComputedStyle(yo).fontFamily;x.shadowColor='#000d';x.shadowBlur=8;x.fillText('7,2°',(B1[0]+A1[0])/2,B1[1]-20);x.shadowBlur=0;x.globalAlpha=1}
    if(k>.3){/* bütün: elli dilim */const f=yum((k-.3)/.5),n=kis((this.u-2.55)/.42,0,1)*50;x.globalAlpha=f;for(let i=0;i<50;i++){const a0=-Math.PI/2-AC*(i+1)+.012,a1=-Math.PI/2-AC*i-.012,do_=kis(n-i,0,1),r=R*1.002;if(i&&do_<=0)continue;x.fillStyle=i?`rgba(255,215,122,${.34*do_})`:'rgba(255,215,122,.92)';x.beginPath();x.moveTo(X,Y);x.arc(X,Y,r,a0,a1);x.closePath();x.fill()}
      x.lineWidth=1;x.strokeStyle='#ffe9b8aa';x.beginPath();x.arc(X,Y,R*1.002,0,7);x.stroke();const m=Math.max(1,Math.round(n));x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';const F=getComputedStyle(yo).fontFamily;x.shadowColor='#000a';x.shadowBlur=14;x.font=`800 ${Math.round(R*.42)}px ${F}`;x.fillText(m,X,Y+R*.05);x.font=`700 ${Math.round(R*.125)}px ${F}`;x.fillText('dilim',X,Y+R*.35);x.shadowBlur=0;x.globalAlpha=1}},
   no(u=this.u){return u<1?+(u>.92):Math.round(u)},
   yaz(hemen){const n=this.no();q('.yd').classList.toggle('bas',n===0);q('.yd').classList.toggle('son',n===3);if(n===this.ey)return;this.ey=n;const d=v.adim[n],e=q('.ev'),k=()=>{q('.e').textContent=d[0];q('.c').textContent=d[1];q('.fr').textContent=d[2];e.classList.remove('git')};yo.setAttribute('aria-valuenow',n);yo.setAttribute('aria-valuetext',d[2]);clearTimeout(this.zm);if(sakin||hemen)k();else{e.classList.add('git');this.zm=setTimeout(k,150)}if(!hemen)Ses.vur(700+n*120,2,.06,.18,'bandpass',0,420)},
   git(n){this.hd=kis(n,0,3)},
   adim(dt){if(!this.dok&&this.hd!=null){const d=this.hd-this.u,h=dt*(this.u>2||this.hd>2?.62:.85);if(Math.abs(d)<=h||sakin){this.u=this.hd;this.hd=null}else this.u+=Math.sign(d)*h}this.yaz();this.ciz()}};
  const hdf=()=>O.no(O.hd??O.u);q('.g').onclick=()=>O.git(hdf()-1);q('.i').onclick=()=>O.git(hdf()+1);
  {let p=null;yo.addEventListener('pointerdown',e=>{if(e.isPrimary)p={x:e.clientX,y:e.clientY,u:O.u,o:0,X:e.clientX,T:e.timeStamp,hz:0}});
   addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.o){if(Math.abs(dx)<7&&Math.abs(dy)<7)return;if(Math.abs(dy)>Math.abs(dx)*1.2){p=null;return}p.o=1;p.x=e.clientX;p.u=O.u;O.dok=1;O.hd=null;return}const d=e.timeStamp-p.T;if(d>0){p.hz=lerp(p.hz,(e.clientX-p.X)/d,.5);p.X=e.clientX;p.T=e.timeStamp}O.u=kis(p.u+dx/(O.W*.62)*(p.u<1.01?1:-1),0,3)});
   const bit=e=>{if(!p||!e.isPrimary)return;const z=p;p=null;if(!z.o)return;O.dok=0;if(O.u<.93&&z.u<1.01){O.hd=null;return}O.hd=Math.round(O.u)};addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
  yo.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();O.git(hdf()+d)}});
  K.P.find(p=>p.id==='golge').duzen=()=>O.duzen();window.OZEL=O;
  return{golge:{oyun:1,yukle(){return O.yukle()},boyut(){},gir(){O.dok=0;O.ey=-1;O.u=0;O.hd=null;O.yukle();O.yaz(1);O.duzen()},her(t,dt){if(!K.gecer)O.adim(Math.min(dt,.05))},cik(){}}}}};
