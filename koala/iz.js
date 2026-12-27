/* iz.js: parmak izi üreten yer. Yön alanı (kıvrım ve üçgen noktaları) + yöne göre süzgeç: çizgiler kendi kendine dizilir, çatallanır, kopar.
   Dalganın her noktaya varış anı ayrıca hesaplanır: çizgi boyunca hızlı, çizgiden çizgiye yavaş yayılır. */
'use strict';
const Rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const IZ={W:184,H:240,P:6.1,ON:48,
 /* süzgeç takımı: her yön ve sıklık için kısa çekirdek */
 *kur(){if(this.B)return;const B=[];const{ON,W}=this;for(let f=0;f<3;f++){const P=this.P*[.90,1,1.13][f],su=P*.40,sv=P*.62,r=Math.ceil(P*1.18),S=[];for(let o=0;o<ON;o++){const a=o/ON*Math.PI,c=Math.cos(a),s=Math.sin(a),I=[],K=[];let t=0,m=0,n=0;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const u=x*s+y*c,v=x*c-y*s,e=Math.exp(-u*u/(2*su*su)-v*v/(2*sv*sv));if(e<.012)continue;const k=e*Math.cos(u*2*Math.PI/P);I.push(y*W+x);K.push(k);t+=k;m+=e;n++}
   let g=0;I.forEach((i,j)=>{const y=Math.round(i/W),x=i-y*W,u=x*s+y*c,e=Math.exp(-u*u/(2*su*su)-(x*c-y*s)**2/(2*sv*sv));K[j]-=t*e/m;g+=K[j]*Math.cos(u*2*Math.PI/P)});S.push([Int32Array.from(I),Float32Array.from(K,k=>k*1.9/g)])}B.push(S);yield 0}this.B=B},
 /* izin biçimi: kıvrım aralığı, eğim, sarmal, üçgenlerin yeri, dalgalanma */
 gen(tip,yon,R){const P=this.P,ek=(a,b)=>a+(b-a)*R(),c=tip==='cift';return{ay:(c?ek(3.4,5):ek(.5,2.3))*P*.5,eg:ek(-.25,.25),sp:yon*(c?ek(.62,.95):ek(.10,.34)),sR:(c?6.5:5)*P,ac:-Math.PI/2+yon*ek(.45,.85),D:tip==='ilmek'?[[-yon*ek(7.5,9.5),ek(6.5,8.5)]]:[[-ek(8.2,10.5),ek(6,10)],[ek(8.2,10.5),ek(6,10)]],n1:[...Array(6)].map(()=>[ek(-.05,.05),ek(-.045,.045),ek(0,6.3),ek(.05,.16)])}},
 /* aynı biçimin yakın akrabası: soru gerçekten zorlasın */
 benzet(g,R,k=1){const P=this.P,o=a=>(R()*2-1)*a*k;return{ay:Math.max(.2*P,g.ay+o(.28*P)),eg:g.eg+o(.16),sp:g.sp+o(.10),sR:g.sR,ac:g.ac+o(.13),D:g.D.map(([a,b])=>[a+o(1),b+o(1)]),n1:g.n1.map(([a,b,c,d])=>[a,b,c+o(1.6),d])}},
 /* q: {tip,cx,cy,yon,tohum,g}; ölçüler hücre. Döner: üreteç (her adımda bir nefes) → {g,t,d} */
 *yap(q){yield*this.kur();const{W,H,ON,P}=this,N=W*H,R=Rnd(q.tohum),g=new Float32Array(N),h=new Float32Array(N),th=new Float32Array(N),ob=new Uint8Array(N),fb=new Uint8Array(N),ic=new Uint8Array(N),PI=Math.PI;
  const ek=(a,b)=>a+(b-a)*R(),{cx,cy}=q,yon=q.yon||(R()<.5?-1:1),sar=a=>a-2*PI*Math.round(a/(2*PI)),yum=(a,b,v)=>{v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v)};
  const X0=W/2,Y0=H/2,A=W/2-7,Bb=H/2-7;q.yon=yon;
  const don=q.tip!=='ilmek',{ay,eg,sp,sR,ac,D:DG,n1}=q.g||(q.g=this.gen(q.tip,yon,R)),D=DG.map(([a,b])=>[cx+a*P,cy+b*P]);
  const kap=(b,k)=>{const s=b<0?-1:1,m=Math.abs(b),c=m-PI/2;return s*((1-k)*m/2+k*.5*(c+Math.sqrt(c*c+.09)))};
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const xx=x-cx,yy=cy-y;let f;
   if(don){const c=Math.cos(eg),s=Math.sin(eg),u=xx*c+yy*s,v=yy*c-xx*s,b1=sar(Math.atan2(v-ay,u)+PI/2),b2=sar(Math.atan2(v+ay,u)-PI/2);f=PI/2+eg+kap(b1,.86)+kap(b2,.86);const r=Math.hypot(xx,yy);f+=sp*Math.exp(-r*r/(2*sR*sR))}
   else{const b=sar(Math.atan2(yy,xx)-ac);f=ac+kap(b,.80)}
   for(const[a,b]of D){const z=sar(Math.atan2(b-y,x-a)-Math.atan2(b-cy,cx-a)),w=yum(-2.5*P,4*P,y-cy);f-=.5*z*(don?w:w)}
   for(const[a,b,c,d]of n1)f+=.35*Math.sin((a*x+b*y)*1.6+c)*d;
   f=f%PI;if(f<0)f+=PI;th[i]=f;ob[i]=Math.round(f/PI*ON)%ON;
   const ry=yy/(H*.5),k=.5+.32*ry*-1+.28*Math.sin(x*.031+y*.023+n1[0][2])+.18*Math.exp(-(xx*xx+yy*yy)/(2*36*P));fb[i]=k<.40?0:k<.78?1:2;
   const ex=(x-X0)/A,ey=(y-Y0)/Bb,m=Math.pow(Math.abs(ex),2.25)+Math.pow(Math.abs(ey),2.25);if(m<1.02&&x>8&&x<W-9&&y>8&&y<H-9)ic[i]=1;g[i]=(R()-.5)*(R()<.12?1.6:.25);if(i%(W*24)===W*24-1)yield 0}
  yield 0;
  const L=[];for(let i=0;i<N;i++)if(ic[i])L.push(i);const I=Int32Array.from(L);let a=g,b=h;const TK=q.tur||15;
  for(let t=0;t<TK;t++){for(let j=0;j<I.length;j++){const i=I[j],k=this.B[fb[i]][ob[i]],p=k[0],w=k[1];let s=0;for(let n=0;n<p.length;n++)s+=a[i+p[n]]*w[n];b[i]=s>1?1:s<-1?-1:s}[a,b]=[b,a];yield 1}
  const z={W,H,g:a,ic,ob,fb,th,q,D};yield*this.varis(z,cx,cy,q.ek);return z},
 /* varış anı: yönlü en kısa yol (kova sıralı). x,y dokunulan hücre; ek: başka yerlerden sonradan başlayan dalgalar [x,y,an] */
 *varis(z,x0,y0,ek=[]){const{W,H,ON}=this,N=W*H,{ic,ob}=z,PI=Math.PI;
  const T=new Float32Array(N).fill(1e9),hiz=3.4,KM=[];for(const[x,y]of[[1,0],[0,1],[1,1],[1,-1],[2,1],[1,2],[2,-1],[1,-2]])for(const s of[1,-1])KM.push([x*s,y*s,Math.hypot(x,y),Math.atan2(-y*s,x*s)]);
  const KV=[...Array(1400)].map(()=>[]),ko=(i,t)=>{if(t<T[i]-1e-3){T[i]=t;const k=t*4|0;if(k<1400)KV[k].push(i)}};
  const MA=KM.map(([x,y,u,al])=>{const m=new Float32Array(ON);for(let o=0;o<ON;o++){const d=o/ON*PI-al,c=Math.cos(d)/hiz,s=Math.sin(d);m[o]=u*Math.sqrt(c*c+s*s)}return[y*W+x,m]});
  ko(Math.round(y0)*W+Math.round(x0),0);for(const[x,y,t]of ek)ko(Math.round(y)*W+Math.round(x),t);yield 2;
  for(let k=0;k<1400;k++){const v=KV[k];for(let n=0;n<v.length;n++){const i=v[n],t=T[i];if((t*4|0)!==k||!ic[i]&&t>1)continue;const o=ob[i];for(const[d,m]of MA)ko(i+d,t+m[o])}if(k%60===59)yield 2}
  let m=0;for(let i=0;i<N;i++)if(ic[i]&&T[i]<1e8&&T[i]>m)m=T[i];z.t=T;z.son=m;return z},
 /* solu birinin, sağı ötekinin: dikiş yerinde çizgiler aynı süzgeçle birbirine kaynar */
 *birles(A,B){const{W,H,ON}=this,N=W*H,cx=A.q.cx,BA=16,ob=new Uint8Array(N),ic=new Uint8Array(N),a0=new Float32Array(N),w=new Float32Array(N),I=[];
  for(let i=0;i<N;i++){const x=i%W,k=kis((x-cx+9)/18),d=Math.abs(x-cx);w[i]=kis((BA-d)/7);a0[i]=x<cx?A.g[i]:B.g[i];ic[i]=(x<cx?A:B).ic[i];if(d<BA+10&&A.ic[i]&&B.ic[i]){const c=(1-k)*Math.cos(2*A.th[i])+k*Math.cos(2*B.th[i]),s=(1-k)*Math.sin(2*A.th[i])+k*Math.sin(2*B.th[i]);let t=Math.atan2(s,c)/2;if(t<0)t+=Math.PI;ob[i]=Math.round(t/Math.PI*ON)%ON;if(d<BA)I.push(i)}}
  let a=Float32Array.from(a0),b=Float32Array.from(a0);yield 0;for(let t=0;t<9;t++){for(const i of I){const k=this.B[A.fb[i]][ob[i]],p=k[0],q=k[1];let s=0;for(let n=0;n<p.length;n++)s+=a[i+p[n]]*q[n];s=s>1?1:s<-1?-1:s;b[i]=a0[i]*(1-w[i])+s*w[i]}[a,b]=[b,a];yield 0}
  return{...A,g:a,ic,q:{...A.q,tohum:A.q.tohum+7}}}
};
/* izi dört kanallı küçük resme çevirir: çizgi, varış anı, ter gözenekleri, deri kırışıkları */
IZ.paket=function(z){const{W,H,P}=this,N=W*H,R=Rnd(z.q.tohum+91),d=new Uint8Array(N*4),po=new Float32Array(N),kr=new Float32Array(N),dol=new Uint8Array(N),S=[];
 for(let y=9;y<H-9;y++)for(let x=9;x<W-9;x++){const i=y*W+x;if(!z.ic[i]||z.g[i]<.45)continue;const a=z.th[i],nx=Math.sin(a),ny=Math.cos(a),o=(k)=>{const X=x+nx*k,Y=y+ny*k,u=X|0,v=Y|0,f=X-u,h=Y-v,p=v*W+u;return(z.g[p]*(1-f)+z.g[p+1]*f)*(1-h)+(z.g[p+W]*(1-f)+z.g[p+W+1]*f)*h};if(z.g[i]>=o(1)&&z.g[i]>=o(-1))S.push(i)}
 for(let i=S.length-1;i>0;i--){const j=R()*(i+1)|0;[S[i],S[j]]=[S[j],S[i]]}
 const nokta=(D,x,y,s,k)=>{const r=Math.ceil(s*2.6);for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const X=Math.round(x)+u,Y=Math.round(y)+v;if(X<0||Y<0||X>=W||Y>=H)continue;const q=Math.exp(-((X-x)**2+(Y-y)**2)/(2*s*s))*k,p=Y*W+X;if(q>D[p])D[p]=q}};
 z.gz=[];for(const i of S){if(dol[i])continue;const x=i%W,y=i/W|0,r=4+R()*2.6;for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++)if(u*u+v*v<r*r){const p=i+v*W+u;if(p>=0&&p<N)dol[p]=1}if(R()<.72){nokta(po,x+(R()-.5)*1.4,y+(R()-.5)*1.4,.42+R()*.34,.55+R()*.45);z.gz.push([x,y])}}
 const n=1+(R()*3|0);for(let k=0;k<n;k++){let x=W*(.22+R()*.56),y=H*(.2+R()*.62),a=R()*Math.PI,b=(R()-.5)*.03,w=.45+R()*.55,L=16+R()*42;x-=Math.cos(a)*L/2;y-=Math.sin(a)*L/2;for(let t=0;t<L;t+=.5){nokta(kr,x,y,w*(.5+.5*Math.sin(Math.PI*t/L))+.12,.95);x+=Math.cos(a)*.5;y+=Math.sin(a)*.5;a+=b*.5+(R()-.5)*.05}}
 for(let i=0,j=0;i<N;i++,j+=4){d[j]=z.ic[i]?z.g[i]*127.5+127.5:0;d[j+2]=Math.min(255,po[i]*255);d[j+3]=Math.min(255,kr[i]*255)}
 return this.anlar(z,d)};
/* varış anını resme yazar; dış kenarda ani sıçramasın */
IZ.anlar=function(z,d){const{W,H}=this,N=W*H;for(let i=0;i<N;i++)d[i*4+1]=z.ic[i]?Math.min(255,z.t[i]*2):255;
 for(let k=0;k<3;k++)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(z.ic[i]||d[i*4+1]<255)continue;let m=255;for(const q of[1,-1,W,-W]){const v=d[(i+q)*4+1];if(v<m)m=v}if(m<255)d[i*4+1]=m+1}
 return d};
/* cam: arkada bulanık koala, üstte iki iz. Dalga geçerken çizgiler ıslak ve kabarık, sonra kuru mürekkep olur */
class Cam{
 constructor(c){this.c=c}
 kur(){const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:false});if(!g)return 0;this.P=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D B0,B1,I0,I1,N;uniform vec2 en;uniform float t,odak,perde,bol,bos,yan,pu,pa;uniform vec4 y0,y1,z0,z1,dl,ha;uniform vec2 k0,k1;uniform vec3 r0,r1;
const vec2 G=vec2(${IZ.W}.,${IZ.H}.);
vec4 bc(sampler2D s,vec2 p){p-=.5;vec2 i=floor(p),f=p-i,f2=f*f,f3=f2*f,w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,c=(i-.5+w1/a)/G,d=(i+1.5+w3/b)/G;return a.y*(a.x*texture(s,c)+b.x*texture(s,vec2(d.x,c.y)))+b.y*(a.x*texture(s,vec2(c.x,d.y))+b.x*texture(s,d));}
vec4 b1(vec2 p){vec2 B=vec2(textureSize(B1,0));p=p*B-.5;vec2 i=floor(p),f=p-i,f2=f*f,f3=f2*f,w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,c=(i-.5+w1/a)/B,d=(i+1.5+w3/b)/B;return a.y*(a.x*texture(B1,c)+b.x*texture(B1,vec2(d.x,c.y)))+b.y*(a.x*texture(B1,vec2(c.x,d.y))+b.x*texture(B1,d));}
/* x: örtme, y: ıslaklık, z: yükseklik, w: iz alanı */
vec4 iz(sampler2D I,vec2 p,vec4 y,vec4 z,vec2 k,out float yas){yas=99.;float c=cos(y.w),s=sin(y.w);vec2 q=mat2(c,-s,s,c)*(p-y.xy)/y.z+k;if(z.y<=0.||q.x<1.||q.y<1.||q.x>G.x-1.||q.y>G.y-1.)return vec4(0);
 float ts=bc(I,q).g*128.,a=z.x-ts;yas=mix(a,99.,z.w);vec2 r=q-k,d=r/(length(r)+.6);float u=a>0.?1.5*exp(-a/15.)*sin(a*.62)*(1.-z.w):0.;vec4 m=bc(I,q-d*u);
 vec4 n1=texture(N,q*.0105+z.z),n2=texture(N,q*.0031+z.z*1.7),n3=texture(N,q*.0090*vec2(1,1)*4.2+z.z*.3);
 vec2 e=(q-G*.5)/(G*.5-7.);float en2=pow(abs(e.x),2.25)+pow(abs(e.y),2.25)+(n1.b-.5)*.52+(n2.b-.5)*.42+(n1.g-.5)*.14;
 float ka=1.-smoothstep(.70,1.0,en2),bs=smoothstep(.38,.98,en2),A=smoothstep(0.,15.,a);
 float kuru=smoothstep(.52,.80,n2.g*.55+n1.b*.45);
 float th=mix(-.42,.50,bs)+kuru*.74+(n1.g-.5)*.62+(n2.b-.5)*1.05;
 float gg=m.r*2.-1.+(n3.r-.5)*.52+(n3.g-.5)*.34;
 float cv=smoothstep(-.20,.24,gg-mix(1.5,th,A));
 cv*=1.-m.b*(.45+.55*n3.g)*A;
 cv*=1.-smoothstep(.25,.62,m.a+(n3.g-.5)*.35)*A;
 cv*=ka*step(0.,a);
 float w=smoothstep(0.,3.,a)*exp(-max(a-9.,0.)/15.)*(1.-z.w);
 float lk=mix(.80,1.,n3.r)*mix(.74,1.,n1.g)*(1.-.46*kuru)*mix(1.,.60,smoothstep(.50,.72,n2.b));
 float al=ka*smoothstep(0.,8.,a)*(.10+.10*n1.g+.05*kuru);
 float yk=smoothstep(-.95,.95,m.r*2.-1.-mix(1.1,-.1,smoothstep(0.,10.,a)))*ka*w;
 float to=step(.985,texture(N,q*.031+z.z).a+.04*n1.b)*smoothstep(1.35,.6,en2)*smoothstep(2.,14.,a)*.5;
 return vec4(max(cv*mix(mix(.55,.98,smoothstep(6.,34.,a)),.98,z.w)*lk,max(al,to))*z.y,w*z.y,yk*z.y,ka*z.y);}
vec3 arka(vec2 p){vec2 q=(p-ha.xy)/ha.zw;float L=(1.-odak)*4.2;vec3 a=textureLod(B0,q,L).rgb;if(odak<.995&&odak>.02){vec2 d=(1.-odak)*9./ha.zw;a=(a+textureLod(B0,q+d,L).rgb+textureLod(B0,q-d,L).rgb+textureLod(B0,q+d*vec2(1,-1),L).rgb+textureLod(B0,q-d*vec2(1,-1),L).rgb)/5.;}return mix(b1(q).rgb,a,smoothstep(.0,.62,odak));}
void main(){vec2 p=vec2(v.x,1.-v.y)*en;
 float t0,t1;vec4 a=iz(I0,p,y0,z0,k0,t0),b=iz(I1,p,y1,z1,k1,t1);
 float sg=smoothstep(-.6,.6,p.x-yan);if(bol>0.){a.xw*=mix(1.,1.-sg,bol);b.xw*=mix(1.,sg,bol);}
 float h=max(a.z,b.z),w=max(a.y,b.y);
 /* camda yayılan halka */
 float R=length(p-dl.xy),x=R-dl.z,hl=dl.w*exp(-abs(x)/(x>0.?26.:60.))*sin(x*.30);
 vec2 yn=(p-dl.xy)/(R+.5);float ds=1./max(fwidth(p.x),1e-4);
 vec2 n=vec2(dFdx(h),-dFdy(h))*ds;n=clamp(n*2.6,-1.7,1.7)+yn*hl*.9;
 vec3 f=arka(p-n*7.);
 vec3 pe=mix(vec3(.800,.862,.778),vec3(.880,.922,.862),v.y);
 f=mix(f,f*vec3(.34,.38,.34)+pe*.66,perde);f=mix(f,pe,pu*smoothstep(en.y*.46,en.y*.10,p.y)*.70);f=mix(f,pe,pa*smoothstep(en.y*.70,en.y*.95,p.y)*.80);
 /* bekleyen yuvarlak: camın üstünde duran damla */
 if(bos>0.){float C=y0.z*G.x*.5;vec2 q=(p-y0.xy)/C;float r=length(q),ic=1.-smoothstep(1.-1.4/C,1.+1.4/C,r),k=pow(min(r,1.),5.);vec3 D=arka(p-q*k*C*.62);D=mix(D,D*vec3(.34,.38,.34)+pe*.66,perde);D=mix(D,vec3(.955,.975,.945),.46-.30*k);
  float us=dot(normalize(q+1e-4),vec2(-.55,-.84));D*=1.-.20*k*smoothstep(-.4,1.,us);D+=.30*k*smoothstep(.2,1.,-us);vec2 g=q-vec2(-.44,-.60);g=mat2(.80,-.60,.60,.80)*g;D+=.75*smoothstep(1.,.2,length(g/vec2(.075,.21)));
  for(int i=0;i<3;i++){float e=fract(t*.30+float(i)/3.),z=abs(r-e*.96)*C;D=mix(D,vec3(.84,.10,.33),smoothstep(2.4,.8,z)*(1.-e)*(1.-e)*.85*smoothstep(0.,.06,e));}D=mix(D,vec3(.84,.10,.33),smoothstep(7.,5.8,r*C));
  float gl=exp(-pow(max(length((p-y0.xy-vec2(5.,11.))/C)-.93,0.)/.085,2.));f*=1.-.24*bos*gl*(1.-ic);f=mix(f,D,ic*bos);}
 /* gölge: iz camın önünde, arkası uzakta */
 vec2 g0=(p-y0.xy-vec2(7.,12.))/(y0.z*G*.5),g1=(p-y1.xy-vec2(7.,12.))/(y1.z*G*.5);float go=z0.y*exp(-pow(dot(g0,g0),1.6)*1.5)*smoothstep(0.,60.,z0.x),gu=z1.y*exp(-pow(dot(g1,g1),1.6)*1.5)*smoothstep(0.,60.,z1.x);f*=1.-.13*max(go,gu);
 /* cam netken izin altı hafif buğulu: sıcak parmağın soluğu */
 f=mix(f,vec3(.90,.94,.885),odak*.50*max(smoothstep(0.,.9,a.w)*smoothstep(0.,30.,t0),smoothstep(0.,.9,b.w)*smoothstep(0.,30.,t1)));
 /* mürekkep */
 const vec3 CN=vec3(.90,.13,.36);f*=mix(vec3(1),mix(CN,r0,smoothstep(8.,40.,t0)),clamp(a.x,0.,1.));f*=mix(vec3(1),mix(CN,r1,smoothstep(8.,40.,t1)),clamp(b.x,0.,1.));
 f*=1.+clamp(dot(n,vec2(-.45,.62)),-.5,.5)*.42*clamp(w,0.,1.);
 /* ıslak parlaklık */
 vec3 M=normalize(vec3(-n*.9,1.));float s1=pow(max(dot(M,normalize(vec3(-.42,.58,.78))),0.),46.),s2=pow(max(dot(M,normalize(vec3(.55,-.25,.80))),0.),22.);
 f+=vec3(1.,1.,.97)*(s1*1.05+s2*.22)*clamp(w*1.3*smoothstep(.02,.3,h)+abs(hl)*.8,0.,1.);
 f+=hl*.10;
 /* camın yansıması */
 float d=dot(v,vec2(.80,.60));f+=vec3(.95,1.,.97)*(exp(-pow((d-.50-.02*sin(t*.21))/.10,2.))*.075+exp(-pow((d-.735-.02*sin(t*.21))/.036,2.))*.05);
 f+=(texture(N,p/256.*1.7).r-.5)*.018;
 o=vec4(f,1.);}`);
  const N=256,R=Rnd(4),d=new Uint8Array(N*N*4),T=(k)=>{const a=[...Array(k*k)].map(R);return(x,y)=>{const u=x/N*k,w=y/N*k,i=u|0,j=w|0,f=(u-i)**2*(3-2*(u-i)),h=(w-j)**2*(3-2*(w-j)),q=(a_,b)=>a[(b%k)*k+a_%k];return(q(i,j)*(1-f)+q(i+1,j)*f)*(1-h)+(q(i,j+1)*(1-f)+q(i+1,j+1)*f)*h}},g1=T(64),g2=T(128),b1=T(8),b2=T(20);
  for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i+=4){d[i]=R()*255;d[i+1]=(g1(x,y)*.6+g2(x,y)*.4)*255;d[i+2]=(b1(x,y)*.62+b2(x,y)*.38)*255;d[i+3]=R()*255}
  this.N=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.N);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,N,N,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);
  this.I=[0,1].map(()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,IZ.W,IZ.H,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(IZ.W*IZ.H*4));for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);return t});
  this.va=g.createVertexArray();return this.iyi=1}
 async resim(a,b){const[i,j]=await Promise.all([GL.yuk(a),GL.yuk(b)]);const g=this.g;this.B0=GL.doku(g,i,{mip:1});this.B1=GL.doku(g,j);this.en=i.naturalWidth/i.naturalHeight}
 koy(n,d){const g=this.g;g.bindTexture(g.TEXTURE_2D,this.I[n]);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texSubImage2D(g.TEXTURE_2D,0,0,0,IZ.W,IZ.H,g.RGBA,g.UNSIGNED_BYTE,d)}
 ciz(s,W,H){const g=this.g,u=this.P.u,c=this.c;if(!this.B0||g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);[this.B0,this.B1,this.I[0],this.I[1],this.N].forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});['B0','B1','I0','I1','N'].forEach((k,i)=>g.uniform1i(u[k],i));
  const h=Math.max(H,W/this.en),w=h*this.en;g.uniform2f(u.en,W,H);g.uniform4f(u.ha,(W-w)*.46,0,w,h);for(const k of['t','odak','perde','bol','bos','yan','pu','pa'])g.uniform1f(u[k],s[k]||0);
  [0,1].forEach(i=>{const z=s.iz[i];g.uniform4f(u['y'+i],z.x,z.y,z.b,z.a||0);g.uniform4f(u['z'+i],z.on,z.al,z.no,z.kuru);g.uniform2f(u['k'+i],z.kx,z.ky);g.uniform3fv(u['r'+i],z.r)});g.uniform4fv(u.dl,s.dl);g.drawArrays(g.TRIANGLES,0,3)}
}
/* WebGL yoksa aynı izler düz tuvale çizilir */
class Cam2{
 constructor(c){this.c=c;this.d=[];this.T=[0,1].map(()=>{const t=document.createElement('canvas');t.width=IZ.W*2;t.height=IZ.H*2;return t});this.son=['','']}
 kur(){this.x=this.c.getContext('2d');const R=Rnd(4),n=IZ.W*IZ.H*4;this.n=new Float32Array(n);const k=[...Array(41*53)].map(R),w=IZ.W*2;for(let i=0;i<n;i++){const u=(i%w)/9.3,v=(i/w|0)/9.3,a=u|0,b=v|0,f=u-a,h=v-b,q=(x,y)=>k[(y%53)*41+x%41];this.n[i]=(q(a,b)*(1-f)+q(a+1,b)*f)*(1-h)+(q(a,b+1)*(1-f)+q(a+1,b+1)*f)*h+(R()-.5)*.35}return this.iyi=!!this.x}
 async resim(a,b){[this.a,this.b]=await Promise.all([GL.yuk(a),GL.yuk(b)]);this.en=this.a.naturalWidth/this.a.naturalHeight}
 koy(n,d){this.d[n]=d.slice();this.son[n]=''}
 iz(n,z,bol){const d=this.d[n];if(!d||z.al<=0)return 0;const an=[z.on|0,z.r.join(),bol.toFixed(1),z.kx].join('|');if(an===this.son[n])return 1;this.son[n]=an;const t=this.T[n],x=t.getContext('2d'),W=IZ.W,H=IZ.H,w=W*2,h=H*2,m=this.m||(this.m=x.createImageData(w,h)),o=m.data,[r,g,b]=z.r.map(v=>v*255);
  for(let y=0,i=0;y<h;y++){const fy=y/2-.25,Y=kis(fy|0,0,H-2),v=fy-Y;for(let X=0;X<w;X++,i++){const fx=X/2-.25,U=kis(fx|0,0,W-2),u=fx-U,p=(Y*W+U)*4,q=k=>(d[p+k]*(1-u)+d[p+4+k]*u)*(1-v)+(d[p+W*4+k]*(1-u)+d[p+W*4+4+k]*u)*v,j=i*4,ts=d[p+1]/2;let a=0;const ya=z.on-ts;if(ya>0&&ts<127&&!(bol>.5&&(n?fx<z.kx:fx>z.kx))){const e=(fx-W/2)/(W/2-7),f=(fy-H/2)/(H/2-7),N=this.n[i],m2=Math.pow(Math.abs(e),2.25)+Math.pow(Math.abs(f),2.25)+(N-.5)*.7,c=q(0)/127.5-1+(N-.5)*.5-(m2-.35)*.55;a=kis(c*2.6+.5)*kis((1.02-m2)*4)*kis(ya/12)*(1-q(2)/255*.8)*(1-q(3)/255*.9)*(.72+.26*N)}o[j]=r;o[j+1]=g;o[j+2]=b;o[j+3]=a*255}}x.putImageData(m,0,0);return 1}
 ciz(s,W,H){const x=this.x,c=this.c;if(!this.a)return;const h=Math.max(H,W/this.en),w=h*this.en,X=(W-w)*.46;x.setTransform(c.width/W,0,0,c.height/H,0,0);x.imageSmoothingQuality='high';x.globalAlpha=1;x.drawImage(this.b,X,0,w,h);if(s.odak>0){x.globalAlpha=s.odak;x.drawImage(this.a,X,0,w,h);x.globalAlpha=1}
  x.fillStyle=`rgba(212,226,206,${.66*s.perde})`;x.fillRect(0,0,W,H);for(const[k,a,b]of[[s.pu,0,H*.42],[s.pa,H,H*.70]]){const d=x.createLinearGradient(0,a,0,b);d.addColorStop(0,`rgba(212,226,206,${.8*k})`);d.addColorStop(1,'rgba(212,226,206,0)');x.fillStyle=d;x.fillRect(0,0,W,H)}
  if(s.bos>0){const z=s.iz[0],C=z.b*IZ.W*.5;x.globalAlpha=s.bos;const d=x.createRadialGradient(z.x-C*.2,z.y-C*.3,C*.1,z.x,z.y,C);d.addColorStop(0,'#f6faf2');d.addColorStop(.8,'#e6eee1');d.addColorStop(1,'#bccab7');x.fillStyle=d;x.beginPath();x.arc(z.x,z.y,C,0,7);x.fill();x.strokeStyle='#d61a54';x.lineWidth=2;for(let i=0;i<2;i++){const e=(s.t*.3+i*.5)%1;x.globalAlpha=s.bos*(1-e)*.8;x.beginPath();x.arc(z.x,z.y,C*e*.95,0,7);x.stroke()}x.globalAlpha=s.bos;x.fillStyle='#d61a54';x.beginPath();x.arc(z.x,z.y,6.5,0,7);x.fill();x.globalAlpha=1}
  s.iz.forEach((z,n)=>{if(!this.iz(n,z,s.bol))return;x.save();x.globalAlpha=z.al;x.translate(z.x,z.y);x.rotate(z.a);x.scale(z.b,z.b);x.drawImage(this.T[n],-z.kx,-z.ky,IZ.W,IZ.H);x.restore()});x.globalAlpha=1}
}
if(typeof module!=='undefined')module.exports={IZ,Rnd};
