/* sputnik (özel kart): eski bir radyonun kadranı çevrilir. 20,005 MHz bulununca hışırtı diner, uydunun "bip bip"i duyulur ve karanlıkta Sputnik ile Dünya belirir.
   Atım: 0,3 sn ses, 0,3 sn ara (gerçek uydudaki gibi). Kadran hiç kendi oynamaz. */
'use strict';
KALIP.sputnik={css:1,
 kunye:{n:'Yükseklik ve hız yaklaşıktır.',c:'Radyo, ses ve uydunun görüntüsü canlandırmadır. Atımların süresi ve frekansı gerçektir. Dünya dokusu: Solar System Scope, CC BY 4.0.'},
 sayfalar(K,v){return[K.kapak(),{id:'radyo',ad:'Sesi bul',ek:'spt',yer:'alt',html:`<canvas class="uz" role="img" aria-label="Dünya’nın üstünde Sputnik 1"></canvas><i class="kr"></i><canvas class="rd" aria-hidden="true"></canvas><div class="yz"><div class="ev" aria-live="polite"><b class="e"></b><p class="c"></p></div></div><div class="yo" data-tut="yan" tabindex="0" role="slider" aria-label="Radyo frekansı" aria-valuemin="17" aria-valuemax="23"></div><div class="yd"><button class="g" aria-label="Frekansı azalt"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b class="fr"></b><button class="i" aria-label="Frekansı artır"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`},...K.bilgi(),K.soru()]},
 kur(K,v){const q=s=>$('#radyo '+s),uz=q('.uz'),rd=q('.rd'),x=rd.getContext('2d'),yo=q('.yo'),F0=20.005,ENA=17,ENC=23,PX=150,RH=196;
  const CEV=`uniform vec2 b;uniform float t,s,bip,don;uniform sampler2D dn,bl;in vec2 v;out vec4 c;
const float R=6371.,H=820.;const vec3 E=vec3(0.,-(R+H),0.);const vec3 G=normalize(vec3(-.74,.42,-.10));
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
vec3 yer(vec3 d){float B=dot(d,E),C=dot(E,E)-R*R,D=B*B-C;vec3 r=vec3(0.);float yk=sqrt(max(0.,dot(E,E)-B*B))-R;/* ışının yere en yakın geçtiği yükseklik */
 if(D>0.&&B>0.){vec3 p=d*(B-sqrt(D)),n=normalize(p-E);float g=dot(n,G);vec3 w=n;float ca=cos(don),sa=sin(don);w=vec3(n.x,n.y*.62-n.z*.785,n.y*.785+n.z*.62);w.xz=mat2(ca,-sa,sa,ca)*w.xz;
  vec2 u=vec2(atan(w.x,w.z)/6.28318+.5,acos(clamp(w.y,-1.,1.))/3.14159);vec2 gx=dFdx(u),gy=dFdy(u);gx.x=fract(gx.x+.5)-.5;gy.x=fract(gy.x+.5)-.5;vec3 k=pow(textureGrad(dn,u,gx,gy).rgb,vec3(2.1));
  float bu=textureGrad(bl,u+vec2(.03,0.),gx,gy).r;float ay=ns(u*vec2(900.,450.))*.5+ns(u*vec2(2300.,1150.))*.3+ns(u*vec2(5200.,2600.))*.2;bu=smoothstep(.22,.95,bu*(.55+.9*ay));
  float gn=smoothstep(-.08,.42,g);float su=smoothstep(.02,.0,k.r-k.b*.75);vec3 h=normalize(G-d);k=k*1.5+su*pow(max(0.,dot(n,h)),60.)*vec3(1.,.86,.66)*.9;k=mix(k,vec3(.92,.95,1.),bu*.9);r=k*gn*mix(vec3(1.,.55,.32),vec3(1.),smoothstep(.0,.3,g));
  float f=pow(1.-max(0.,dot(n,-d)),3.2);r=mix(r,vec3(.32,.58,1.)*gn,f*.8);yk=0.;}
 float gk=smoothstep(-.35,.45,dot(normalize(d*max(B,0.)-E),G));float at=B>0.?exp(-max(0.,yk)/38.)*(D>0.?.0:1.):0.;r+=vec3(.28,.55,1.)*at*gk*1.15+vec3(1.,.5,.22)*exp(-max(0.,yk)/16.)*(D>0.?0.:1.)*smoothstep(-.2,.05,dot(normalize(d*max(B,0.)-E),G))*(1.-smoothstep(.05,.4,dot(normalize(d*max(B,0.)-E),G)))*.5;
 return r;}
vec3 gok(vec3 d){vec3 r=yer(d);float gu=max(0.,dot(d,G));r+=vec3(1.,.95,.86)*(pow(gu,900.)*12.+pow(gu,60.)*.22);return r;}
void main(){vec2 p=(v*2.-1.)*vec2(b.x/b.y,1.);float bk=.0;vec3 d=normalize(vec3(p.x,p.y-.02,-2.05));float eg=-.60;d.yz=mat2(cos(eg),sin(eg),-sin(eg),cos(eg))*d.yz;
 vec3 r=yer(d);float B=dot(d,E);bool ys=B>0.&&B*B>dot(E,E)-R*R;
 if(!ys){vec2 y=vec2(atan(d.x,-d.z),asin(d.y))*95.;vec2 i=floor(y);float a=hs(i);vec2 o=fract(y)-.5-(vec2(hs(i+7.),hs(i+13.))-.5)*.7;r+=step(.90,a)*exp(-dot(o,o)*120.)*(.08+1.1*pow(hs(i+3.),4.))*mix(vec3(.75,.85,1.),vec3(1.,.88,.72),hs(i+5.))*(.6+.4*s);}
 /* Sputnik: 58 cm küre, geriye uzanan dört anten */
 vec3 C=vec3(-.42+.05*sin(t*.23),1.52+.06*sin(t*.31),-6.);float yn=.0;mat3 M;{float a=-.80+.05*sin(t*.17),e=-.10+.04*sin(t*.21);vec3 z=normalize(vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)));vec3 X=normalize(cross(vec3(0,1,0),z));M=mat3(X,cross(z,X),z);}
 {float ce=cos(eg),se=sin(eg);C.yz=mat2(ce,se,-se,ce)*C.yz;}
 float px=1./(b.y*1.02)*6.1,ta=1e5;vec3 an=vec3(0.);float aa=0.;const float r0=.29;
 for(int i=0;i<4;i++){float f=float(i)*1.5708+.785,L=i%2==0?2.4:2.9;vec3 y=vec3(cos(f)*.574,sin(f)*.574,-.819);vec3 A=C+M*(vec3(cos(f),sin(f),.35)*r0*.88),Bb=A+M*y*L,ab=Bb-A;
  float dab=dot(d,ab),aab=dot(ab,ab),da=dot(d,A),aA=dot(ab,A),dn2=aab-dab*dab;float u=clamp((dab*da-aA)/dn2,0.,1.);vec3 q=A+ab*u;float tt=dot(q,d),ds=length(q-d*tt);float w=mix(.014,.006,u),al=smoothstep(w+px*.8,max(0.,w-px*.5),ds);
  if(al>0.&&(al>aa||tt<ta)){vec3 nn=normalize(cross(ab,cross(d,ab))+1e-4);float yan=(ds/max(w,1e-4));float isi=.18+1.25*pow(max(0.,dot(normalize(cross(normalize(ab),G)),normalize(cross(normalize(ab),d)))),2.);an=mix(vec3(.62,.68,.76)*isi+yer(normalize(-ab+d*.4))*.25,an,step(al,aa*.5));ta=min(ta,tt);aa=max(aa,al);}}
 float bC=dot(d,C),dC=length(C-d*bC),ka=smoothstep(r0+px*.7,r0-px*.7,dC);vec3 kr=vec3(0.);if(ka>0.){float D=max(0.,r0*r0-dC*dC);vec3 P=d*(bC-sqrt(D)),n=normalize(P-C);vec3 L=transpose(M)*n;float ek=abs(L.z);/* iki yarım küreyi birleştiren halka */
  float hl=smoothstep(.035,.02,ek);n=normalize(n+M*vec3(0,0,1)*hl*.18*sign(L.z));vec3 rf=reflect(d,n);float fr=.80+.20*pow(1.-max(0.,-dot(n,d)),4.);kr=gok(rf)*fr*vec3(.97,.98,1.)+vec3(.02,.026,.036)+vec3(.20,.22,.25)*pow(max(0.,dot(n,G)),1.4);float a=atan(L.y,L.x);float pr=smoothstep(.012,.006,abs(ek-.0))*.5;kr*=1.-pr;vec2 vd=vec2(fract(a/6.28318*36.)-.5,(ek-.055)*28.);kr*=1.-.55*smoothstep(.22,.12,length(vd));}
 float on=ta<bC-r0*.2?1.:0.;vec3 ut=mix(mix(r,an,aa),kr,ka);ut=mix(ut,an,aa*on*ka);/* öndeki anten kürenin önünde */
 r=mix(r,ut,smoothstep(.12,.75,s));
 /* atım: uydudan yayılan halka */ vec3 cy=C;vec2 pc=vec2(dot(d,normalize(cross(C,vec3(0,1,0)))),0.);float ya=acos(clamp(dot(d,normalize(C)),-1.,1.));float hk=0.;for(int i=0;i<3;i++){float k=fract(bip+float(i)/3.);hk+=exp(-pow((ya-.05-k*.55)*85.,2.))*(1.-k)*(1.-k);}r+=vec3(.42,1.,.72)*hk*.15*smoothstep(.8,1.,s);
 r*=mix(.16,1.,s*s);r=(r*(2.51*r+.03))/(r*(2.43*r+.59)+.14);r=pow(clamp(r,0.,1.),vec3(1./2.2));
 /* ayar bozukken karanlıkta karlanma */ float kl=hs(floor(v*b*.5)+fract(t)*91.);r+=(kl-.5)*.13*(1.-s);r+=(hs(v*b+t)-.5)/255.;c=vec4(r,1.);}`;
  const O={f:17.6,dok:0,t:0,s:0,bul:0,g:null,ba:0,ey:-1,
   duzen(){const m=K.M;if(!m)return;this.W=m.W;this.H=m.H;const o=this.o=Math.min(devicePixelRatio||1,2),ok=Math.min(o,1.5);rd.width=Math.round(m.W*o);rd.height=Math.round(RH*o);const w=Math.round(m.W*ok),h=Math.round(m.H*ok);if(uz.width!==w||uz.height!==h){uz.width=w;uz.height=h}
    const yz=q('.yz'),e=q('.e'),c=q('.c'),t=[e.textContent,c.textContent];let H=0;for(const d of v.asama){e.textContent=d[0];c.textContent=d[1];H=Math.max(H,q('.ev').offsetHeight)}e.textContent=t[0];c.textContent=t[1];yz.style.height=H+'px';this.ciz()},
   async yukle(){if(this.g||this.yk)return;this.yk=1;try{const g=GL.ac(uz,{alpha:false,preserveDrawingBuffer:true});if(!g){uz.classList.add('yok');return}const[a,b]=await Promise.all(['sputnik-dunya.avif','sputnik-bulut.avif'].map(f=>GL.yuk(KY+'veri/'+f)));this.p=GL.prog(g,GL.tam,CEV);this.d=[GL.doku(g,a,{tekrar:1,mip:1}),GL.doku(g,b,{tekrar:1,mip:1})];this.g=g;uz.addEventListener('webglcontextlost',()=>{this.g=null;uz.classList.add('yok')});this.uzay()}catch(e){uz.classList.add('yok')}},
   uzay(){const g=this.g;if(!g)return;const{p,u}=this.p;g.viewport(0,0,uz.width,uz.height);g.useProgram(p);this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});g.uniform1i(u.dn,0);g.uniform1i(u.bl,1);g.uniform2f(u.b,uz.width,uz.height);g.uniform1f(u.t,this.t);g.uniform1f(u.s,this.s);g.uniform1f(u.bip,this.t/1.8%1);g.uniform1f(u.don,5.2-this.t*.004);g.drawArrays(g.TRIANGLES,0,3)},
   guc(){const d=Math.abs(this.f-F0);return Math.exp(-((d/.16)**2))*.75+.25*Math.exp(-((d/.6)**2))},
   yaz(n,hemen){if(n===this.ey)return;this.ey=n;const e=q('.ev'),k=()=>{q('.e').textContent=v.asama[n][0];q('.c').textContent=v.asama[n][1];e.classList.remove('git')};clearTimeout(this.zm);if(sakin||hemen)k();else{e.classList.add('git');this.zm=setTimeout(k,160)}},
   ciz(){const{W,o,f,s,t}=this,cx=W/2,y0=118;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,RH);const ff=getComputedStyle(q('.c')).fontFamily,ye=a=>`rgba(125,255,190,${a})`,be=a=>`rgba(236,246,242,${a})`;
    /* gelen dalga: hışırtı ya da düzgün atım */x.lineJoin='round';x.lineWidth=2;x.strokeStyle=ye(.95);x.shadowColor=ye(.8);x.shadowBlur=8*o;x.beginPath();for(let i=0;i<=W;i+=2){const h=t-(W-i)/W*2.4,vz=(((h%.6)+.6)%.6)<.3,ke=Math.min(1,i/40,(W-i)/40),gr=(Math.random()-.5)*34*(1-s)*ke,bp=vz?Math.sin(h*150)*17*s*ke:0;x[i?'lineTo':'moveTo'](i,40+gr+bp)}x.stroke();x.shadowBlur=0;
    /* kadran */x.textAlign='center';x.textBaseline='top';for(let n=Math.ceil((f-cx/PX-.1)*20);n<=(f+cx/PX+.1)*20;n++){const m=n/20;if(m<ENA-.001||m>ENC+.001)continue;const X=cx+(m-f)*PX,u=Math.min(1,(cx-Math.abs(X-cx))/60),tam=n%20===0,ya=n%10===0,h=tam?24:ya?16:9;x.fillStyle=be((tam?1:.62)*Math.max(0,u));x.fillRect(X-(tam?1.5:.75),y0-h,tam?3:1.5,h);if(ya){x.font=`700 ${tam?16:13.5}px ${ff}`;x.fillText(tam?m:String(m).replace('.',','),X,y0+7)}}
    x.fillStyle='#ff5a4a';x.beginPath();x.roundRect(cx-1.5,y0-42,3,50,1.5);x.fill();x.beginPath();x.arc(cx,y0-43,5,0,7);x.fill();
    q('.fr').textContent=(Math.abs(f-F0)<.003?'20,005':f.toFixed(2).replace('.',','))+' MHz';q('.yd').classList.toggle('var',!!this.bul)},
   ses(){if(!Ses.var||this.sn)return;const c=Ses.c,g=c.createGain(),o=c.createOscillator(),b=c.createGain();g.gain.value=0;b.gain.value=0;o.type='sine';o.connect(b).connect(g).connect(c.destination);o.start();this.sn={h:Ses.akis(1500,.55),g,o,b}},
   sus(){const s=this.sn;if(!s)return;this.sn=null;s.h&&s.h.kes();s.g.gain.setTargetAtTime(0,Ses.c.currentTime,.05);setTimeout(()=>s.o.stop(),400)},
   ayar(f){this.f=kis(f,ENA,ENC);yo.setAttribute('aria-valuenow',this.f.toFixed(2));yo.setAttribute('aria-valuetext',this.f.toFixed(2)+' megahertz')},
   adim(dt){this.t+=dt;if(!this.dok&&this.hd!=null){const d=this.hd-this.f;if(Math.abs(d)<.0015){this.ayar(this.hd);this.hd=null}else this.ayar(this.f+d*(1-Math.exp(-dt*(sakin?60:7))))}
    const h=this.guc();this.s+=(h-this.s)*(1-Math.exp(-dt*(h>this.s?2.6:6)));if(h>.97&&!this.bul&&!this.dok){this.bul=1;if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}}
    this.yaz(h>.9?2:h>.08?1:0);this.ses();const s=this.sn;if(s){const T=Ses.c.currentTime,a=(this.t%.6)<.3?1:0;s.h&&s.h.koy(.055*(1-h*.93),1100+500*Math.sin(this.f*9));s.g.gain.setTargetAtTime(h*h*.085,T,.04);s.b.gain.setTargetAtTime(a,T,.006);s.o.frequency.setTargetAtTime(kis(1120+(this.f-F0)*2600,160,3000),T,.02)}
    this.uzay();this.ciz()}};
  q('.g').onclick=()=>{O.hd=O.oneri(-1)};q('.i').onclick=()=>{O.hd=O.oneri(1)};O.oneri=y=>{const b=O.hd??O.f,n=b+y*.4;return kis((b-F0)*(n-F0)<0||Math.abs(n-F0)<.2?(Math.abs(b-F0)<.01?n:F0):n,ENA,ENC)};
  {let p=null;yo.addEventListener('pointerdown',e=>{if(e.isPrimary)p={x:e.clientX,y:e.clientY,f:O.f,o:0,X:e.clientX,T:e.timeStamp,hz:0}});
   addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.o){if(Math.abs(dx)<7&&Math.abs(dy)<7)return;if(Math.abs(dy)>Math.abs(dx)*1.2){p=null;return}p.o=1;p.x=e.clientX;p.f=O.f;O.dok=1;O.hd=null;return}const d=e.timeStamp-p.T;if(d>0){p.hz=lerp(p.hz,(e.clientX-p.X)/d,.5);p.X=e.clientX;p.T=e.timeStamp}O.ayar(p.f-dx/PX)});
   const bit=e=>{if(!p||!e.isPrimary)return;const z=p;p=null;if(!z.o)return;O.dok=0;let n=O.f-(e.timeStamp-z.T<90?z.hz:0)*70/PX;/* yakında bırakılırsa istasyona oturur */if(Math.abs(n-F0)<.26||Math.abs(O.f-F0)<.12)n=F0;O.hd=kis(n,ENA,ENC)};addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
  yo.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();O.hd=O.oneri(d)}});
  K.P.find(p=>p.id==='radyo').duzen=()=>O.duzen();window.SPUTNIK=O;
  return{radyo:{oyun:1,yukle(){return O.yukle()},boyut(){},gir(){O.s=0;O.bul=0;O.hd=null;O.dok=0;O.ey=-1;O.ayar(17.6);O.yaz(0,1);O.duzen()},her(t,dt){if(!K.gecer)O.adim(Math.min(dt,.05))},cik(){O.sus()}}}}};
