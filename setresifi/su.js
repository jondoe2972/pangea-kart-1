/* su.js: kapaktaki su ışığı, ağaran mercan ve yükselen taneler (yumurtlama gecesi) */
'use strict';
const SV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const SG=`float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s/.9375;}
/* suyun dibe düşürdüğü ışık ağı */
float isik(vec2 p,float t){float c=0.;vec2 q=p;for(int i=0;i<3;i++){float n=float(i)+1.;q+=vec2(sin(q.y*1.7+t*.9/n+n*2.),cos(q.x*1.6-t*.7/n+n))*.55/n;vec2 w=abs(fract(q*.5+n*.31)-.5);c+=pow(max(0.,1.-abs(sin(q.x+q.y*.6))*1.15),3.)+pow(max(0.,1.-abs(sin(q.y*1.1-q.x*.5+n))*1.15),3.);}return c*.33;}`;
/* fotoğrafın ekrandaki yeri: css'teki object-fit:cover ile aynı */
const SY='uniform vec4 yer;vec2 fy(vec2 q){return yer.xy+q*yer.zw;}';
const SK=`in vec2 v;out vec4 o;uniform sampler2D a;uniform float t;uniform vec2 en;${SY}${SG}
void main(){vec2 u=fy(v);float d=smoothstep(.10,.55,u.y);
 vec2 s=vec2(sin(u.y*22.+t*.8)+.6*sin(u.y*41.-t*.6),cos(u.x*17.+t*.7))*.0011*(1.2-d*.5);
 vec3 c=texture(a,u+s).rgb;float l=dot(c,vec3(.3,.6,.1));
 vec2 p=vec2(u.x,u.y*2.167)*vec2(9.,11.)/(.62+u.y*.55);float k=isik(p,t*.75);
 c*=.93+smoothstep(.17,.30,u.y)*k*(.25+l)*.95*vec3(1.,1.04,.92);
 /* yüzeyden inen ışık demetleri */
 vec2 g=vec2(u.x-.72,u.y*2.167+.35);float an=atan(g.x,g.y);float r=pow(gu(vec2(an*13.,t*.16)),2.)*.8+pow(gu(vec2(an*31.+7.,t*.22)),3.)*.7;
 c+=r*vec3(.34,.62,.70)*smoothstep(1.15,.1,u.y*2.167)*.62;
 o=vec4(c,1.);}`;
/* r: mercanın içinde kalan alg (1 sağlıklı, 0 bembeyaz), o2: ölü payı, s: sıcaklık (0-1) */
const SA=`in vec2 v;out vec4 o;uniform sampler2D a,m;uniform float t,r,ol,s;uniform vec2 en;${SY}${SG}
void main(){vec2 u=fy(v);vec2 k=vec2(sin(u.y*46.-t*3.1)+sin(u.y*83.+t*4.3+u.x*9.),0.)*.0011*s*s;u+=k;
 vec3 c=texture(a,u).rgb,q=texture(m,u).rgb;float l=dot(c,vec3(.34,.50,.16));float M=clamp(q.r+q.g,0.,1.);vec2 p=vec2(u.x,u.y*2.167);
 float n=fb(p*7.)*.55+fb(p*26.+4.)*.25+(1.-l)*.32;float e=smoothstep(0.,.22,(1.-r)*1.28-n*.92+.0);
 /* çıplak kireç iskelet: aynı ışık, renksiz ve parlak */
 float L=pow(clamp(l*1.32,0.,1.),.62);vec3 be=mix(vec3(.26,.36,.50),vec3(1.06,1.06,1.05),L);
 be=mix(be,vec3(.30,.36,.42)+L*.62,1.-q.r*.999)*mix(.90,1.,q.r);
 vec3 h=mix(c,be,e*M);
 /* ölüm: iskeleti yosun kaplar */
 float yn=fb(p*vec2(38.,34.)),y2=fb(p*9.+11.);float f=smoothstep(0.,.25,ol*1.3-y2*.95-.02);vec3 yo=mix(vec3(.10,.085,.05),mix(vec3(.42,.34,.17),vec3(.30,.37,.13),smoothstep(.35,.7,y2)),pow(L,1.5)*(.45+1.25*yn));
 h=mix(h,yo,f*M*.95);
 float ks=isik(p*vec2(8.,9.),t*.6);h*=.95+.22*ks*q.b*(.3+l);
 h=mix(h,h*vec3(1.12,1.0,.88)+vec3(.04,.006,.0),s*.75*(1.-.85*e*M));
 o=vec4(h,1.);}`;
/* taneler: x,y,boy,renk; ekran pikselinde */
const TV='layout(location=0)in vec4 k;layout(location=1)in vec4 r;uniform vec2 en;out vec4 R;void main(){R=r;gl_Position=vec4(k.x/en.x*2.-1.,1.-k.y/en.y*2.,0.,1.);gl_PointSize=k.z;}';
const TF='in vec4 R;out vec4 o;uniform float ty;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;float z=sqrt(1.-d);vec3 c;float a;if(ty<.5){float n=smoothstep(.34,.12,d);a=(exp(-d*3.4)*.55*(1.-d)+n*.95)*R.a;c=mix(R.rgb,vec3(1.,1.,.8),n*.28)*a;o=vec4(c,a*.72);}else{float i=clamp(dot(vec3(p.x,-p.y,z),normalize(vec3(-.35,.75,.6))),0.,1.);c=R.rgb*(.38+.75*i)+pow(i,18.)*.55;a=smoothstep(1.,.80,d)*R.a;o=vec4(c*a,a);}}';
class Su{
 constructor(c,ad,mk){this.c=c;this.ad=ad;this.mk=mk;this.iyi=false;this.oz=1.5}
 async kur(fs){const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;
  const L=await Promise.all([this.ad,this.mk].filter(Boolean).map(x=>GL.yuk('setresifi/'+x+'.avif')));this.im=L[0];this.im2=L[1];
  const kr=()=>{this.P=GL.prog(g,SV,fs);this.T=GL.prog(g,TV,TF);this.va=g.createVertexArray();this.d=L.map(i=>GL.doku(g,i));this.vb=g.createVertexArray();g.bindVertexArray(this.vb);this.bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bf);for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,i*16)}};kr();
  this.c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.iyi=false});this.c.addEventListener('webglcontextrestored',()=>{kr();this.iyi=true});
  this.iyi=!g.isContextLost()&&g.getError()===0}
 boyut(m,op=.5){if(!this.im)return;const{W,H}=m;tuval(this.c,m,this.oz);const w=this.im.naturalWidth,h=this.im.naturalHeight,q=Math.max(W/w,H/h);this.yer=[(1-W/w/q)*.5,(1-H/h/q)*op,W/w/q,H/h/q];this.W=W;this.H=H}
 /* fotoğraftaki noktanın ekrandaki yeri */
 nk(u,v){const y=this.yer;return[(u-y[0])/y[2]*this.W,(v-y[1])/y[3]*this.H]}
 ciz(o){const g=this.g;if(!this.iyi||!this.yer)return;const u=this.P.u;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});u.a&&g.uniform1i(u.a,0);u.m&&g.uniform1i(u.m,1);u.yer&&g.uniform4fv(u.yer,this.yer);u.en&&g.uniform2f(u.en,this.W,this.H);for(const k in o)u[k]&&g.uniform1f(u[k],o[k]);g.drawArrays(g.TRIANGLES,0,3)}
 tane(D,n,ty){const g=this.g;if(!this.iyi||!n)return;g.useProgram(this.T.p);g.bindVertexArray(this.vb);g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.bufferData(g.ARRAY_BUFFER,D.subarray(0,n*8),g.DYNAMIC_DRAW);g.uniform2f(this.T.u.en,this.W,this.H);g.uniform1f(this.T.u.ty,ty);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.drawArrays(g.POINTS,0,n);g.disable(g.BLEND)}}
