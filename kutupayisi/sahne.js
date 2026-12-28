/* sahne.js: ısı kamerası, karda pençe izi, eylül buzu haritası ve pençeli sayfa geçişi */
'use strict';
/* ---- pençe izi: geçiş ile "Ne kadar büyük?" sayfası aynı şekli kullanır. 1 birim = 30 cm, y yukarı ---- */
const PENCE=`
float el(vec2 p,vec2 c,vec2 r,float a){p-=c;float s=sin(a),k=cos(a);p=vec2(k*p.x+s*p.y,-s*p.x+k*p.y);return(length(p/r)-1.)*min(r.x,r.y);}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
/* x: yastıklar, y: tırnaklar, z: pençenin tamamı */
vec3 pen(vec2 q){float d=sm(sm(length((q-vec2(-.185,-.20))*vec2(1.,1.12))-.150,length((q-vec2(.185,-.20))*vec2(1.,1.12))-.150,.17),length((q-vec2(0.,-.135))*vec2(.82,1.))-.150,.09);
 float t1=el(q,vec2(-.375,.045),vec2(.080,.108),.50),t2=el(q,vec2(-.207,.225),vec2(.088,.122),.22),t3=el(q,vec2(0.,.285),vec2(.091,.128),0.),t4=el(q,vec2(.207,.225),vec2(.088,.122),-.22),t5=el(q,vec2(.375,.045),vec2(.080,.108),-.50),t=min(min(min(t1,t2),min(t3,t4)),t5),ts=sm(sm(sm(t1,t2,.12),t3,.12),sm(t4,t5,.12),.12);
 float c=min(min(el(q,vec2(-.440,.170),vec2(.016,.030),.55),el(q,vec2(-.241,.378),vec2(.017,.032),.20)),min(min(el(q,vec2(0.,.446),vec2(.017,.033),0.),el(q,vec2(.241,.378),vec2(.017,.032),-.20)),el(q,vec2(.440,.170),vec2(.016,.030),-.55)));
 float h=sm(sm(el(q,vec2(0.,-.02),vec2(.485,.345),0.),ts-.02,.14),d-.04,.10);return vec3(min(d,t),c,h);}
`;
const IZ_FS=PENCE+`in vec2 v;uniform vec2 en,mr;uniform float ol,px;out vec4 o;
float h1(vec2 q){q=fract(q*vec2(.1031,.1137));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y)-.5;}
/* yükseklik: iz çukuru, kenara yığılan kar, tane. Ekranda seçilemeyecek kadar ince taneler söner */
float yk(vec2 q){float n1=gu(q*7.+3.),n2=gu(q*19.+9.);vec2 w=q+vec2(n2,gu(q*19.+40.))*.016+vec2(gu(q*48.),gu(q*48.+70.))*.007;vec3 d=pen(w);
 float h=-.060*smoothstep(.016,-.052,d.x)-.020*smoothstep(.010,-.013,d.y)-.021*smoothstep(.050,-.045,d.z);
 h+=exp(-pow((d.z-.040)/.030,2.))*(.010+.020*max(0.,n2+.1));h+=n1*.0060+n2*.0026;
 float w1=smoothstep(px*2.,px*5.,.021),w2=smoothstep(px*2.,px*5.,.0085),w3=smoothstep(px*2.,px*5.,.0036),w4=smoothstep(px*2.,px*5.,.0017);
 h+=gu(q*48.+5.)*.00105*w1+gu(q*118.+7.)*.00062*w2+gu(q*280.+1.)*.00036*w3+gu(q*600.)*.0002*w4;return h;}
void main(){vec2 q=mr+(v-.5)*vec2(en.x,-en.y)*px;float e=max(px*1.2,.0009),h=yk(q),hx=yk(q+vec2(e,0.))-h,hy=yk(q+vec2(0.,e))-h;vec3 n=normalize(vec3(-hx/e,-hy/e,1.));
 vec3 L=normalize(vec3(-.62,.50,.46));float g=0.;for(int i=1;i<=9;i++){float s=float(i)*.0105+h1(gl_FragCoord.xy)*.006;float k=yk(q+L.xy*s)-(h+L.z*s*.92);g=max(g,k/(s*.55+.002));}
 float a=1.-smoothstep(0.,.55,g),li=max(0.,dot(n,L)),go=max(0.,n.z);vec3 c=vec3(.585,.705,.835)*(.50+.50*go)+vec3(.68,.53,.33)*li*a;c=mix(c,c*vec3(.90,.955,1.),smoothstep(0.,-.075,h));
 vec2 k=floor(gl_FragCoord.xy/1.6);float r=h1(k+17.);c+=step(.9972,r)*a*.35*(.4+li);c=min(c,vec3(1.));c=mix(c,vec3(.972,.986,1.),.10);
 float yy=v.y*en.y;c=mix(c,vec3(.985,.993,1.),ol*smoothstep(en.y*.56,en.y*.80,yy)*.88);o=vec4(c,1.);}`;
class Iz{constructor(c){this.c=c;this.iyi=0}
 kur(){if(this.g)return this.iyi;const g=this.g=GL.ac(this.c,{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!g)return 0;try{this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',IZ_FS);this.va=g.createVertexArray();this.iyi=1}catch(e){console.warn(e)}return this.iyi}
 /* z: 0 gerçek boy, 1 bütün iz. Dönen: ekran çerçevesinin yeri */
 yer(z){const{W,H}=this.M,cm=W<=375?64.2:60.4,s0=cm*30,s1=Math.min(W*.92,H*.50),s=Math.exp(lerp(Math.log(s0),Math.log(s1),z)),f=(s-s1)/(s0-s1);
  /* iz birimi (0.0,.285) orta parmak: başta ekranın ortasında. sonda izin ortası ekranın H*.375 yüksekliğinde */
  const Y1=H*.392,ox=W/2,oy=lerp(Y1,H/2+.285*s0,f);return{s,ox,oy,kx:ox,ky:oy-.285*s,k:s/s0}}
 ciz(z){const g=this.g,{W,H}=this.M,y=this.yer(z);if(!this.iyi||g.isContextLost())return y;const u=this.P.u;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.uniform2f(u.en,W,H);g.uniform1f(u.px,1/y.s);g.uniform2f(u.mr,(W/2-y.ox)/y.s,(y.oy-H/2)/y.s);g.uniform1f(u.ol,yum(.5,1,z));g.drawArrays(g.TRIANGLES,0,3);return y}
 boyut(m){this.M=m;const o=Math.min(devicePixelRatio||1,1.75);this.c.width=Math.round(m.W*o);this.c.height=Math.round(m.H*o)}}
/* ---- geçiş: dev pençe kara basar, iz büyür, içinden yeni sayfa açılır ---- */
const PenceGec=()=>GecGL(PENCE+`
float yk(vec2 q,float b){vec3 d=pen(q+(vec2(gur(q*22.),gur(q*22.+50.))-.5)*.022);return(-.066*smoothstep(.016,-.05,d.x)-.020*smoothstep(.010,-.013,d.y)-.022*smoothstep(.05,-.045,d.z)+exp(-pow((d.z-.045)/.034,2.))*.022*(.4+gur(q*17.+9.)))*b+bul(q*9.)*.0040+gur(q*64.)*.0006;}
void main(){float as=en.y/en.x;
 float bs=smoothstep(.0,.24,p),vur=smoothstep(.20,.27,p),ac=smoothstep(.40,1.,p);ac=ac*ac*(1.4-.4*ac);
 /* sarsıntı */float sr=exp(-max(0.,p-.24)*26.)*step(.24,p);vec2 vv=v+vec2(sin(p*210.),cos(p*170.))*sr*.006;
 vec2 q=(vv-vec2(.5,.47))*vec2(1.,-as);float dn=-.16*y;q=mat2(cos(dn),-sin(dn),sin(dn),cos(dn))*q;
 float s=.84*exp(ac*3.35);vec2 mq=vec2(0.,-.16)*(1.-exp(-ac*5.));vec2 z=q/s+mq;
 vec4 e=texture(a,clamp(vv,0.,1.));
 /* yaklaşan pençenin gölgesi */float gb=1.+.85*(1.-bs);vec3 g0=pen(q/(.84*gb)+vec2(-.05,.04)*(1.-bs));float gy=.20*(1.-bs)+.015,go=(smoothstep(gy,-gy,min(g0.z,min(g0.x,g0.y))))*.42*smoothstep(0.,.16,p)*(1.-vur);
 vec3 c=mix(e.rgb,e.rgb*vec3(.30,.42,.56),go);
 /* kar: basınca sayfa karla kaplanır */float yr=mix(.30,1.75,smoothstep(.23,.50,p)),kr=vur*smoothstep(yr,yr-.55,length(q)/as+(gur(q*5.)-.5)*.16);
 float ee=.0022,h=yk(z,1.),hx=yk(z+vec2(ee,0.),1.)-h,hy=yk(z+vec2(0.,ee),1.)-h;vec3 n=normalize(vec3(-hx/ee,-hy/ee,1.)),L=normalize(vec3(-.62,.50,.46));
 float gl=max(0.,yk(z+L.xy*.03,1.)-h-L.z*.03)*26.+max(0.,yk(z+L.xy*.06,1.)-h-L.z*.06)*14.;gl=1.-clamp(gl,0.,1.);
 vec3 kc=vec3(.585,.705,.835)*(.50+.50*n.z)+vec3(.68,.53,.33)*max(0.,dot(n,L))*gl;kc=mix(kc,kc*vec3(.90,.955,1.),smoothstep(0.,-.075,h));
 vec3 d=pen(z+(vec2(gur(z*22.),gur(z*22.+50.))-.5)*.022);float ic=min(d.x,d.y);
 float iz=vur*smoothstep(.13,.09,d.z);c=mix(c,min(kc,vec3(1.)),max(kr,iz));
 /* sıçrayan kar taneleri */float tn=0.;float pt=clamp((p-.23)/.30,0.,1.);for(int i=0;i<26;i++){float f=float(i),an=f*2.4+h1(vec2(f,3.))*1.2,hz=.30+.42*h1(vec2(f,7.));vec2 pp=vec2(cos(an),sin(an)*.9)*(.30+hz*pt)+vec2(0.,-.35*pt*pt+.12*pt);float rr=.004+.012*h1(vec2(f,1.));tn=max(tn,smoothstep(rr,rr*.35,length(q-pp)));}tn*=step(.23,p)*(1.-smoothstep(.55,1.,pt));c=mix(c,vec3(1.),tn*.95);
 /* izin içi yeni sayfaya açılır */float acl=smoothstep(.34,.56,p),es=mix(-.09,-.006,smoothstep(.34,.60,p)),al=1.-acl*smoothstep(es+.012,es-.012,ic);
 al*=1.-smoothstep(.93,1.,p);o=vec4(min(c,1.)*al,al);}`,1050,()=>{Ses.vur?.(150,.8,.16,0,'lowpass',.02,60);Ses.vur?.(1500,.7,.075,.24,'bandpass',.02,420);Ses.vur?.(95,.9,.20,.235,'lowpass',.01,45)});
/* ---- ısı kamerası: sıcaklık haritası (isim.avif) renge çevrilir, tarama çizgisi indikçe görünür ---- */
class Isi{constructor(c){this.c=c;this.p=0;this.ac=0}
 async kur(src){const im=new Image;im.src=src;await im.decode();const w=this.w=600,h=this.h=1314,c=this.tv=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h),D=d.data,R=[[70,66,206],[98,82,228],[152,88,238],[222,84,206],[255,92,140],[255,150,86],[255,216,84],[255,255,238]],T=[];
  for(let i=0;i<256;i++){const q=Math.min(1,i/255*1.12)*(R.length-1),j=Math.min(R.length-2,q|0),f=q-j;T.push(R[j].map((v,k)=>v+(R[j+1][k]-v)*f))}
  let s=7;for(let i=0;i<D.length;i+=4){s=s*16807%2147483647;const g=(s%997/997-.5)*7,r=T[D[i]];D[i]=r[0]+g;D[i+1]=r[1]+g;D[i+2]=r[2]+g}x.putImageData(d,0,0);this.hazir=1}
 boyut(m){this.M=m;this.o=tuval(this.c,m,2);this.x=this.c.getContext('2d')}
 /* resim ekranı kaplar, üstten hizalı */
 yer(){const{W,H}=this.M,k=Math.max(W/600,H/1314);return{k,x:(W-600*k)/2,y:0}}
 ciz(t){const{x,o}=this,{W,H}=this.M;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);if(!this.hazir||this.p<=0)return;const y=this.yer(),s=this.p*(H+40)-20;x.save();x.beginPath();x.rect(0,0,W,Math.max(0,s));x.clip();x.imageSmoothingQuality='high';x.drawImage(this.tv,y.x,y.y,600*y.k,1314*y.k);
  /* soluk: burun delikleri verirken ısınır */const n=.5+.5*Math.sin(t*1.7),N=(a,b,r,q)=>{const X=y.x+a*y.k,Y=y.y+b*y.k,g=x.createRadialGradient(X,Y,0,X,Y,r*y.k);g.addColorStop(0,`rgba(255,250,215,${q})`);g.addColorStop(.45,`rgba(255,196,90,${q*.55})`);g.addColorStop(1,'rgba(255,120,120,0)');x.fillStyle=g;x.fillRect(X-r*y.k,Y-r*y.k,2*r*y.k,2*r*y.k)};N(443,567,30,.60*n);N(446,585,40,.42*n);
  /* renk cetveli */const cx=W-29,c0=y.y+455*y.k,c1=c0+128,g0=x.createLinearGradient(0,c0,0,c1);['#ffffee','#ffd854','#ff9656','#ff5c8c','#de54ce','#9858ee','#6252e4'].forEach((r,i)=>g0.addColorStop(i/6,r));x.fillStyle=g0;x.beginPath();x.roundRect(cx-4,c0,8,c1-c0,4);x.fill();x.fillStyle='#fff';x.font='700 14px Manrope';x.textAlign='center';x.textBaseline='middle';x.fillText('sıcak',cx-3,c0-14);x.fillText('soğuk',cx-3,c1+14);x.restore();
  if(this.p<1){let g=x.createLinearGradient(0,s-90,0,s);g.addColorStop(0,'#ffffff00');g.addColorStop(1,'#ffffff7a');x.fillStyle=g;x.fillRect(0,s-90,W,90);x.fillStyle='#fff';x.fillRect(0,s-1.5,W,3);g=x.createLinearGradient(0,s,0,s+26);g.addColorStop(0,'#c9a8ffb0');g.addColorStop(1,'#c9a8ff00');x.fillStyle=g;x.fillRect(0,s,W,26)}}}
/* ---- kutup haritası: 1979'dan 2025'e her eylülün gerçek deniz buzu ---- */
const CIZGI='0.590,0.083 0.584,0.084 0.580,0.090 0.580,0.105 0.569,0.114 0.546,0.107 0.529,0.122 0.514,0.122 0.491,0.130 0.474,0.130 0.445,0.115 0.435,0.119 0.417,0.135 0.346,0.138 0.287,0.165 0.259,0.188 0.250,0.204 0.245,0.239 0.258,0.264 0.256,0.274 0.234,0.292 0.196,0.300 0.184,0.310 0.177,0.325 0.185,0.336 0.186,0.346 0.179,0.351 0.163,0.341 0.125,0.336 0.105,0.352 0.105,0.356 0.119,0.366 0.154,0.361 0.160,0.370 0.174,0.374 0.180,0.384 0.179,0.395 0.172,0.404 0.176,0.410 0.189,0.406 0.194,0.393 0.215,0.379 0.226,0.379 0.233,0.385 0.234,0.399 0.221,0.415 0.233,0.424 0.233,0.429 0.224,0.438 0.223,0.448 0.229,0.460 0.240,0.466 0.247,0.464 0.250,0.453 0.261,0.444 0.276,0.445 0.290,0.440 0.309,0.448 0.312,0.453 0.310,0.464 0.328,0.470 0.350,0.506 0.352,0.532 0.347,0.545 0.339,0.554 0.350,0.574 0.360,0.583 0.375,0.583 0.396,0.591 0.415,0.611 0.417,0.634 0.407,0.647 0.414,0.657 0.430,0.666 0.430,0.671 0.416,0.684 0.390,0.695 0.375,0.710 0.366,0.745 0.356,0.754 0.340,0.789 0.319,0.807 0.320,0.811 0.340,0.809 0.419,0.769 0.438,0.741 0.477,0.703 0.501,0.699 0.527,0.685 0.565,0.689 0.603,0.684 0.610,0.677 0.616,0.657 0.630,0.642 0.632,0.625 0.636,0.621 0.656,0.619 0.670,0.636 0.684,0.641 0.694,0.639 0.739,0.585 0.749,0.568 0.775,0.549 0.782,0.532 0.785,0.504 0.771,0.495 0.760,0.481 0.761,0.475 0.777,0.459 0.776,0.438 0.781,0.421 0.766,0.403 0.752,0.374 0.731,0.360 0.708,0.329 0.708,0.306 0.685,0.239 0.694,0.195 0.674,0.135 0.661,0.116 0.642,0.111'.split(' ').map(q=>q.split(',').map(Number));
const Kutup={p:0,async kur(src){const im=new Image;im.src=src;await im.decode();const c=document.createElement('canvas');c.width=c.height=1400;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);this.F=[];for(let i=0;i<47;i++){const d=x.getImageData(i%7*200,(i/7|0)*200,200,200).data,f=new Uint8Array(40000);for(let k=0;k<40000;k++)f[k]=d[k*4];this.F.push(f)}
  /* ince pürüz: buz kenarı düz durmasın */let s=5;const r=()=>(s=s*16807%2147483647)/2147483647,G=Array.from({length:52*52},r),n=(u,v)=>{const a=u|0,b=v|0,f=u-a,g=v-b;return lerp(lerp(G[b*52+a],G[b*52+a+1],f),lerp(G[b*52+52+a],G[b*52+53+a],f),g)};this.N=new Float32Array(40000);for(let j=0;j<200;j++)for(let i=0;i<200;i++)this.N[j*200+i]=(n(i/4,j/4)-.5)*.30;
  this.b=document.createElement('canvas');this.b.width=this.b.height=200;this.bx=this.b.getContext('2d');this.d=this.bx.createImageData(200,200)},
 boyut(c,m){this.c=c;this.M=m;this.o=tuval(c,m,2);this.x=c.getContext('2d')},
 /* harita resmi 1200x2628: kutup (600,1190), 1 px = 4,9 km */
 yer(){const{W,H}=this.M,k=Math.max(W/1200,H/2628);return{k,x:W/2,y:1190*k}},
 yil(){return 1979+Math.round(this.p*46)},
 ciz(){if(!this.F)return;const{x,o,d}=this,{W,H}=this.M,D=d.data,q=this.p*46,i=Math.min(45,q|0),f=yum(.15,.85,q-i),A=this.F[i],B=this.F[i+1],N=this.N;for(let k=0,m=0;k<40000;k++,m+=4){let v=(A[k]+(B[k]-A[k])*f)/255;v=v<.05?0:kis((v+N[k]*(1-v)*2-.22)/.34,0,1);D[m]=lerp(214,255,v);D[m+1]=lerp(234,255,v);D[m+2]=250+5*v;D[m+3]=255*v*(2-v)}this.bx.putImageData(d,0,0);
  const y=this.yer(),s=5200/4.9*y.k;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);x.imageSmoothingQuality='high';x.save();x.shadowColor='#1f5f9070';x.shadowBlur=5;x.shadowOffsetY=2;x.drawImage(this.b,y.x-s/2,y.y-s/2,s,s);x.restore();
  /* 1980'lerdeki ortalama sınır */x.beginPath();CIZGI.forEach(([a,b],j)=>{const X=y.x+(a-.5)*s,Y=y.y+(b-.5)*s;j?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.setLineDash([5,4]);x.lineJoin='round';x.lineWidth=2;x.strokeStyle='#0b4f8c';x.globalAlpha=yum(.22,.32,this.p);x.stroke();x.setLineDash([]);x.globalAlpha=1}};
