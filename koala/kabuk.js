/* kabuk.js: sayfa geçişi. Eski sayfa okaliptüs kabuğu gibi uzun şeritlere ayrılır; her şerit kendi hızıyla kıvrılıp soyulur, arkasında gerçek kabuk görünür. */
'use strict';
const Kabuk={N:9,NX:8,NY:64,
 async kur(c,u){this.c=c;this.im=await GL.yuk(u).catch(()=>null);const g=this.g=c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,depth:true});if(!g)return;
  const ORT=`uniform vec2 en;uniform vec4 e0,e1;
float kn(vec4 e,float y){return e.x+e.y*(sin(y*.0061+e.z)+.55*sin(y*.0137+e.z*2.7)+.30*sin(y*.0310+e.z*5.1));}
`;
  this.P=GL.prog(g,ORT+`uniform float f,yn,go;uniform vec4 z;out vec2 q;out vec3 no;out vec3 b;out float ph;
void main(){int nx=${this.NX},ny=${this.NY};int k=gl_VertexID%6,h=gl_VertexID/6;ivec2 I=ivec2(h%nx,h/nx)+ivec2(k==1||k==2||k==4?1:0,k==2||k==4||k==5?1:0);float u=float(I.x)/float(nx),Y=float(I.y)/float(ny)*en.y,ty=yn>0.?en.y-Y:Y;
 float L=kn(e0,ty)-1.,D=kn(e1,ty)+1.,w=D-L,xc=(L+D)*.5,r=z.x,s=max(f-Y,0.);q=vec2(mix(L,D,u),ty);
 /* boyuna kıvrım: önce silindir, sonra dışa açılan uç */
 float th=min(s/r,3.14159),a=max(s-3.14159*r,0.),dk=.00135*z.z,al=a*dk;vec3 P=vec3(xc,s>0.?f-r*sin(th):Y,r*(1.-cos(th)));vec3 T=vec3(0.,s>0.?-cos(th):-1.,sin(th));
 if(a>0.){P.y+=sin(al)/dk;P.z+=(1.-cos(al))/dk;T=vec3(0.,cos(al),sin(al));}
 vec3 N=vec3(0.,T.z,-T.y);
 /* enine kıvrım: kuruyan kabuk boru gibi kapanır */
 float cu=z.y*smoothstep(0.,r*5.,s),o=(u-.5)*w,R=w/max(cu,.02),fi=o/R,tw=z.w*smoothstep(r*2.,en.y*.9,s);vec2 k2=vec2(sin(fi)*R,(1.-cos(fi))*R);vec3 X=vec3(cos(tw),0.,0.)+N*sin(tw),M=N*cos(tw)-vec3(sin(tw),0.,0.);
 P+=X*k2.x-M*k2.y;P.x+=z.w*.00030*a*a*.6;no=normalize(M*cos(fi)+X*sin(fi));ph=fi;b=vec3(s,th,a);
 vec2 g2=vec2(P.x,yn>0.?en.y-P.y:P.y);if(yn<0.)no.y=-no.y;
 if(go>0.){float t=go*2.39996;g2+=vec2(P.z*.20,P.z*.30)+vec2(cos(t),sin(t))*(2.+P.z*.20)*sqrt(go/10.);P.z=.6;}
 float D2=1250.;vec2 m=en*vec2(.5,.45);g2=m+(g2-m)*D2/(D2-min(P.z,D2*.6));
 gl_Position=vec4(g2.x/en.x*2.-1.,1.-g2.y/en.y*2.,-P.z/1600.,1.);}`,ORT+`in vec2 q;in vec3 no;in vec3 b;in float ph;out vec4 o;uniform sampler2D S,K;uniform float go,yar,si,f,yn;uniform vec4 z;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}float n1(float y){float i=floor(y),w=y-i;return mix(h1(i),h1(i+1.),w*w*(3.-2.*w));}
float pr(float y,float t){return (n1(y*.55+t*17.)-.5)*2.6+(n1(y*.13+t*31.)-.5)*4.2;}
void main(){float L=kn(e0,q.y)+pr(q.y,e0.w)*step(.5,e0.x),D=kn(e1,q.y)+pr(q.y,e1.w)*step(e1.x,en.x-.5),dl=q.x-L,dr=D-q.x,d=min(dl,dr);if(d<0.)discard;
 float uc=yn>0.?en.y-q.y:q.y;
 if(go>0.){if(b.x<3.)discard;o=vec4(0.,.004,0.,.040*smoothstep(0.,13.,d)*smoothstep(0.,60.,b.x)*smoothstep(4.,44.,uc));return;}
 if(uc<(16.*n1(q.x*.16+e0.w*9.)+7.*n1(q.x*.7))*smoothstep(0.,80.,f))discard;
 vec3 n=normalize(no);bool on=gl_FrontFacing==(yn>0.);if(!on)n=-n;float nl=dot(n,normalize(vec3(-.38,yn>0.?.42:.42,.82))),kal=smoothstep(0.,8.,b.x);vec3 c;
 if(on){c=texture(S,q/en).rgb;float y=yn>0.?en.y-q.y:q.y,cat=smoothstep(0.,1.,(yar*1.35-y/en.y)*3.);
  c*=mix(1.,.44+.68*nl,kal);c+=.16*kal*pow(max(nl,0.),18.);
  c*=1.-.62*cat*smoothstep(2.6,0.,dl)*step(1.,e0.x);c+=vec3(.16,.13,.10)*cat*smoothstep(2.2,.8,dr)*step(e1.x,en.x-1.);c*=1.-.24*cat*smoothstep(12.,0.,dl)*step(1.,e0.x);
 }else{vec2 k=vec2(q.x/en.x*.92+si,q.y/en.x*.92+si*3.1);c=texture(K,k).rgb;float g=n1(q.x*1.7+n1(q.y*.02)*6.)*.5+n1(q.x*.61)*.5;c=mix(c,c*vec3(1.10,.96,.82)+vec3(.05,.03,.015),.75);c*=.84+.30*g;
  c*=.36+.80*max(nl,0.);c*=1.-.30*cos(ph)*smoothstep(0.,.9,z.y*.5);c+=vec3(.26,.21,.16)*smoothstep(3.2,.6,d);c*=.80+.20*smoothstep(0.,40.,b.x-3.14159*z.x*.6);}
 o=vec4(c,1.)*clamp(d*1.2+.15,0.,1.);}`);
  this.va=g.createVertexArray();if(this.im){this.K=GL.doku(g,this.im,{mip:1,tekrar:1});for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,w,g.MIRRORED_REPEAT)}},
 async oynat(res,W,H,yon,degis){const c=this.c,o=Math.min(devicePixelRatio||1,2),n=this.N;c.width=Math.round(W*o);c.height=Math.round(H*o);const g=this.g,sr=1080;
  /* şeritlerin sınırları ve huyu */
  const E=[[0,0,0,0]];for(let i=1;i<n;i++)E.push([W*(i+(R()-.5)*.62)/n,W*.0105*(.5+R()),R()*6.3,R()*9]);E.push([W,0,0,0]);
  const sira=[...Array(n)].map((_,i)=>i).sort(()=>R()-.5),Z=[...Array(n)].map((_,i)=>({g:sira.indexOf(i)/(n-1)*.36+R()*.02,z:[W*(.050+.030*R()),1.5+R()*1.5,.7+R()*.9,(R()-.5)*1.5],si:R()}));
  const on=(p,k)=>{const t=kis((p-.05-k.g)/(1-.05-.38));return Math.pow(t,1.75)*(H+k.z[0]*1.7)};
  if(!g||g.isContextLost()||!this.K){await this.duz(res,W,H,yon,degis,E,Z,on,o);return}
  const u=this.P.u,T=GL.doku(g,res);g.viewport(0,0,c.width,c.height);g.enable(g.DEPTH_TEST);g.enable(g.SAMPLE_ALPHA_TO_COVERAGE);g.clearColor(0,0,0,0);
  const ciz=p=>{g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.K);g.uniform1i(u.S,0);g.uniform1i(u.K,1);g.uniform2f(u.en,W,H);g.uniform1f(u.yn,yon);g.uniform1f(u.yar,kis(p/.16));
   const tur=(go)=>{g.uniform1f(u.go,go);for(let i=0;i<n;i++){const f=on(p,Z[i]);if(go&&f<=0||f>=H+Z[i].z[0]*1.68)continue;g.uniform4fv(u.e0,E[i]);g.uniform4fv(u.e1,E[i+1]);g.uniform4fv(u.z,Z[i].z);g.uniform1f(u.f,f);g.uniform1f(u.si,Z[i].si);g.drawArrays(g.TRIANGLES,0,6*this.NX*this.NY)}};
   g.disable(g.BLEND);tur(0);g.depthMask(false);g.disable(g.SAMPLE_ALPHA_TO_COVERAGE);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);for(let k=1;k<=10;k++)tur(k);g.enable(g.SAMPLE_ALPHA_TO_COVERAGE)};
  ciz(0);c.style.display='block';degis();this.ses(Z);await oynat(sr,ciz);c.style.display='none';g.deleteTexture(T)},
 ses(Z){Z.forEach(k=>{Ses.vur(1500+R()*1500,1.1,.030,.10+R()*.08,'bandpass',.05+k.g*1.05,700);Ses.vur(4200,2,.012,.05,'bandpass',.09+k.g*1.05)})},
 /* WebGL yoksa: aynı şeritler düz çizilir, arkası yine kabuk */
 async duz(res,W,H,yon,degis,E,Z,on,o){const c=this.c;let x=c.getContext('2d');if(!x){const y=c.cloneNode();c.replaceWith(y);this.c=y;y.width=c.width;y.height=c.height;x=y.getContext('2d')}const t=this.c;
  const kn=(e,y)=>e[0]+e[1]*(Math.sin(y*.0061+e[2])+.55*Math.sin(y*.0137+e[2]*2.7)+.3*Math.sin(y*.031+e[2]*5.1));
  const ciz=p=>{x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);for(let i=0;i<Z.length;i++){const f=on(p,Z[i]),kal=Math.max(0,H-f),s=Math.min(f*.5,H)*.96;x.save();x.beginPath();for(let y=0;y<=H;y+=12)x.lineTo(kn(E[i],y),y);for(let y=H;y>=0;y-=12)x.lineTo(kn(E[i+1],y),y);x.closePath();x.clip();
   if(kal>0){x.save();x.beginPath();yon>0?x.rect(0,0,W,kal):x.rect(0,H-kal,W,kal);x.clip();x.drawImage(res,0,0,W,H);x.restore()}
   if(f>0&&kal>-s){const y=yon>0?H-f-s:f,a=E[i][0]-9,w=E[i+1][0]-a+9;x.beginPath();x.rect(a,y,w,s);x.clip();if(this.im)x.drawImage(this.im,Z[i].si*600,0,1024*w/W,1024,a,y,w,Math.max(s,H*.6));const d=x.createLinearGradient(a,0,a+w,0);d.addColorStop(0,'#0006');d.addColorStop(.35,'#fff3');d.addColorStop(1,'#0007');x.fillStyle=d;x.fillRect(a,y,w,s);const e=yon>0?H-f:f,v=x.createLinearGradient(0,e,0,e-yon*26);v.addColorStop(0,'#0009');v.addColorStop(1,'#0000');x.fillStyle=v;x.fillRect(a,yon>0?e-26:e,w,26)}
   x.restore()}};ciz(0);t.style.display='block';degis();await oynat(1000,ciz);t.style.display='none'}
};
