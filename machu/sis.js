/* sis.js: fotoğrafın katmanları arasında dolaşan sis. Dağların arasına vadi bulutu, öne ince perde girer.
   Parmak küçük bir akışkan hesabını iter; sis orada açılır, sonra ağır ağır geri dolar. */
'use strict';
const SFN='float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}';
class Sis{constructor(c){this.c=c;this.p=null;this.ac=0;this.n=0}
  async kur(foto,der){if(this.g||this.yok)return;const g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g||!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'))){this.yok=1;return}g.getExtension('OES_texture_half_float_linear');
    const al=async u=>{const i=new Image;i.src=u;await i.decode();return i};let F,D;try{[F,D]=await Promise.all([al(foto),al(der)])}catch(e){this.yok=1;return}
    this.g=g;this.va=g.createVertexArray();this.fo=F.width/F.height;this.tf=GL.doku(g,F,{mip:1});this.td=GL.doku(g,D);
    const T='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}',P=f=>GL.prog(g,T,'in vec2 v;out vec4 o;'+f);
    /* döşenebilir gürültü: r yumuşak küme, g ince tel */
    this.G=P(`float h(vec2 q,float n){q=mod(q,n);return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float gu(vec2 q,float n){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i,n),h(i+vec2(1,0),n),f.x),mix(h(i+vec2(0,1),n),h(i+1.,n),f.x),f.y);}
float fb(vec2 u,float n){float s=0.,a=.5;for(int i=0;i<7;i++){s+=a*gu(u*n+float(i)*3.,n);n*=2.;a*=.5;}return s;}void main(){vec2 w=vec2(fb(v+.31,4.),fb(v+.77,4.))-.5;float a=fb(v+w*.22,5.),b=0.,m=.5,n=6.;for(int i=0;i<6;i++){b+=m*(1.-abs(gu((v+w*.16)*n+7.,n)*2.-1.));n*=2.;m*=.5;}o=vec4(a,b,fb(v+.5+w*.3,3.),1.);}`);
    this.V=P('uniform sampler2D V;uniform float dt,A;uniform vec4 pr,it;void main(){vec2 x=texture(V,v).xy;vec2 c=texture(V,v-dt*x*vec2(1./A,1.)).xy*exp(-dt*.9);vec2 d=(v-pr.xy)*vec2(A,1.);c+=it.xy*exp(-dot(d,d)/(pr.z*pr.z));vec2 k=smoothstep(vec2(0.),vec2(.03),v)*smoothstep(vec2(0.),vec2(.03),1.-v);o=vec4(c*k.x*k.y,0.,1.);}');
    this.I=P('uniform sampler2D V;uniform vec2 tx;uniform vec4 pr,it;uniform float A;void main(){float d=texture(V,v+vec2(tx.x,0.)).x-texture(V,v-vec2(tx.x,0.)).x+texture(V,v+vec2(0.,tx.y)).y-texture(V,v-vec2(0.,tx.y)).y;vec2 q=(v-pr.xy)*vec2(A,1.);o=vec4(d*.5-it.z*exp(-dot(q,q)/(pr.z*pr.z)),0.,0.,1.);}');
    this.B=P('uniform sampler2D Q,I;uniform vec2 tx;void main(){float s=texture(Q,v+vec2(tx.x,0.)).x+texture(Q,v-vec2(tx.x,0.)).x+texture(Q,v+vec2(0.,tx.y)).x+texture(Q,v-vec2(0.,tx.y)).x;o=vec4((s-texture(I,v).x)*.25,0.,0.,1.);}');
    this.E=P('uniform sampler2D V,Q;uniform vec2 tx;void main(){vec2 c=texture(V,v).xy;c-=.5*vec2(texture(Q,v+vec2(tx.x,0.)).x-texture(Q,v-vec2(tx.x,0.)).x,texture(Q,v+vec2(0.,tx.y)).x-texture(Q,v-vec2(0.,tx.y)).x);o=vec4(c,0.,1.);}');
    this.C=P('uniform sampler2D C,V;uniform float dt,A;uniform vec4 pr,it;void main(){vec2 x=texture(V,v).xy;vec3 c=texture(C,v-dt*x*vec2(1./A,1.)).xyz;vec2 d=(v-pr.xy)*vec2(A,1.);float k=exp(-dot(d,d)/(pr.z*pr.z*1.7));c.x+=(1.-c.x)*dt*.16;c.x*=1.-min(.92,it.w*k);c.yz=(c.yz+x*dt)*exp(-dt*.22);o=vec4(c,1.);}');
    this.S=P(`uniform sampler2D f,d,n,C;uniform float t,ac,A,kp,ka;uniform vec4 yr;${SFN}
/* bir sis tabakası: yoğunluk ve ışık */
vec2 tb(vec2 q,float s,vec2 h,float es,float yu){vec2 u=q*s+h*t;vec2 w=(texture(n,u*.45+.2).xz-.5)*.34;float a=texture(n,u+w).x*.80+texture(n,u*2.3-w*1.4-h*t*.6).y*.20;float b=texture(n,u+w+vec2(-.022,.030)).x*.80+texture(n,u*2.3-w*1.4-h*t*.6+vec2(-.03,.04)).y*.20;return vec2(smoothstep(es,es+yu,a),clamp(.62+(a-b)*3.*(1.-.45*(1.-ac)),0.,1.));}
void main(){vec2 u=vec2(v.x,1.-v.y);vec2 r=yr.xy+u*yr.zw;vec3 c=texture(f,r).rgb;float de=texture(d,r).r;vec3 aks=texture(C,v).xyz;vec2 q=vec2(u.x*A,u.y)-vec2(aks.y,-aks.z);float y=r.y;float dl=aks.x;
 c=mix(c,c*c*(3.-2.*c),.18);c*=1.03;
 vec3 top=vec3(0.);float al=0.;vec3 gol=vec3(.40,.52,.60),isik=vec3(1.,.985,.94);float kap=1.-ac;
 #define KAT(T,K) {float k_=clamp((T).x*(K),0.,1.);vec3 m_=mix(gol,isik,(T).y);m_*=mix(.50,1.,smoothstep(.02,.36,u.y));top=mix(top,m_,k_);al=1.-(1.-al)*(1.-k_);}
 /* en arkada: mavi dağların önünden geçen bulut */
 vec2 L=tb(q+vec2(0.,.3),.62,vec2(.010,.0),.44-.28*kap,.26);float m1=smoothstep(.36,.24,de)*smoothstep(.20,.33,y);KAT(L,m1*.80*mix(1.,dl,.8))
 /* sivri dağ ile kent arasında: vadiden yükselen bulut */
 L=tb(q+vec2(.4,-t*.004),.80,vec2(-.017,.004),.43-.34*kap,.24);float m2=smoothstep(.70,.58,de)*smoothstep(mix(.40,.16,kap),mix(.56,.34,kap),y+.05*sin(r.x*7.+t*.12));KAT(L,m2*.94*mix(1.,dl,.9))
 /* yamacın solunda, kentin altında */
 L=tb(q+vec2(.9,.1),.95,vec2(.021,-.003),.47-.36*kap,.24);float ks=max(smoothstep(.30,.02,r.x),smoothstep(.80,1.02,r.x)*.8);float m3=smoothstep(.98,.80,de)*max(ks*smoothstep(.40,.55,y)*smoothstep(.92,.7,y),kap);KAT(L,m3*mix(.85,.55,kap)*dl)
 /* en önde: açılıp kapanan perde */
 L=tb(q*vec2(.8,1.)+vec2(.2,.6),.52,vec2(.028,.003),mix(.60,.10,kap),.42);KAT(L,mix(.50,.86,kap)*dl)
 L=tb(q*vec2(.7,1.1)+vec2(1.6,.2),1.15,vec2(.045,.006),mix(.66,.22,kap),.30);KAT(L,mix(.34,.50,kap)*dl)
 al*=mix(1.,.55,smoothstep(.80,1.,u.y));c=mix(c,top,al);
 c+=(h1(v*917.+fract(t))-.5)*.012;o=vec4(c*ka,1.);}`);
    this.gr=this.hd(512,512,1);this.ct(this.G,this.gr);g.bindTexture(g.TEXTURE_2D,this.gr.t);g.generateMipmap(g.TEXTURE_2D);this.iyi=1}
  hd(w,h,u){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);if(u)g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);const s=u?g.REPEAT:g.CLAMP_TO_EDGE;[[g.TEXTURE_MIN_FILTER,u?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,s],[g.TEXTURE_WRAP_T,s]].forEach(k=>g.texParameteri(g.TEXTURE_2D,...k));const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f,w,h}}
  ct(P,h,T={},U={}){const g=this.g;g.disable(g.BLEND);g.bindVertexArray(this.va);g.bindFramebuffer(g.FRAMEBUFFER,h?h.f:null);g.viewport(0,0,h?h.w:this.c.width,h?h.h:this.c.height);g.useProgram(P.p);let i=0;for(const k in T){if(!P.u[k])continue;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T[k]);g.uniform1i(P.u[k],i++)}for(const k in U){const x=U[k];if(!P.u[k])continue;Array.isArray(x)?g['uniform'+x.length+'f'](P.u[k],...x):g.uniform1f(P.u[k],x)}g.drawArrays(g.TRIANGLES,0,3);g.activeTexture(g.TEXTURE0)}
  boyut(M){if(!this.iyi)return;tuval(this.c,M,1.5);this.A=M.W/M.H;const k=[M.W,M.H].join();if(k===this.bk)return;this.bk=k;const g=this.g;(this.hh||[]).forEach(h=>{g.deleteTexture(h.t);g.deleteFramebuffer(h.f)});const b=(n)=>this.A<1?[Math.max(24,Math.round(n*this.A)),n]:[n,Math.max(24,Math.round(n/this.A))],[w,h]=b(120),[W,H]=b(220);this.v=[this.hd(w,h),this.hd(w,h)];this.q=[this.hd(w,h),this.hd(w,h)];this.i=this.hd(w,h);this.y=[this.hd(W,H),this.hd(W,H)];this.hh=[...this.v,...this.q,this.i,...this.y];this.hh.forEach(f=>{g.bindFramebuffer(g.FRAMEBUFFER,f.f);g.clearColor(this.y.includes(f)?1:0,0,0,1);g.clear(g.COLOR_BUFFER_BIT)})}
  /* akışkan adımı */
  adim(dt){const A=this.A,p=this.p,V=this.v,Q=this.q,Y=this.y;let pr=[-9,-9,.1,0],it=[0,0,0,0];if(p){const x=p.x-p.ox,y=p.y-p.oy;p.ox=p.x;p.oy=p.y;p.s+=dt;const gu=p.son?0:1;pr=[p.x,p.y,.075+.05*Math.min(1,p.s*.8),0];it=[kis(x*A/dt*.55,-1.6,1.6),kis(y/dt*.55,-1.6,1.6),gu*.020,(p.v>0?.55:0)+dt*(gu?5:0)];p.v=0;if(p.son)this.p=null}
    const tx=[1/V[0].w,1/V[0].h];this.ct(this.V,V[1],{V:V[0].t},{dt,A,pr,it});V.reverse();this.ct(this.I,this.i,{V:V[0].t},{tx,pr,it,A});for(let i=0;i<10;i++){this.ct(this.B,Q[1],{Q:Q[0].t,I:this.i.t},{tx});Q.reverse()}this.ct(this.E,V[1],{V:V[0].t,Q:Q[0].t},{tx});V.reverse();this.ct(this.C,Y[1],{C:Y[0].t,V:V[0].t},{dt,A,pr,it});Y.reverse()}
  ciz(t,ac,ka=1){if(!this.iyi||!this.y)return;const A=this.A,f=this.fo,z=A<f?[(1-A/f)/2,0,A/f,1]:[0,(1-f/A)*.62,1,f/A];/* geniş ekranda kentin olduğu şeridi göster */this.ct(this.S,null,{f:this.tf,d:this.td,n:this.gr.t,C:this.y[0].t},{t,ac,A,ka,yr:z})}
  bas(x,y){this.p={x,y,ox:x,oy:y,s:0,v:1}}
  git(x,y){if(this.p&&!this.p.son){this.p.x=x;this.p.y=y;this.p.v=1}}
  bit(){if(this.p)this.p.son=1}
}
