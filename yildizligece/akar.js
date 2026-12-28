/* Yaşayan tablo: boya kendi fırça izinin yönünde akar, parmak onu karıştırır. */
'use strict';
class Akar{
  static async yuk(){if(!this.r)this.r=Promise.all(['tablo.avif','akis.png'].map(n=>GL.yuk('yildizligece/'+n)));return this.r}
  constructor(c,o){Object.assign(this,{c,mx:.5,my:.5,zum:1,t:0,vx:0,vy:0,isik:[.4,-.5]},o);this.NX=40;this.NY=80;const n=(this.NX+1)*(this.NY+1);this.d=new Float32Array(n*2);this.e=new Float32Array(n*2);this.v=new Float32Array(n*2);this.hr=0;this.son=0}
  async kur(){const[T,A]=await Akar.yuk();this.or=T.width/T.height;this.T=T;const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;
    this.ta=GL.doku(g,T,{mip:1});this.tb=GL.doku(g,A);
    this.p=GL.prog(g,`layout(location=0)in vec2 a;layout(location=1)in vec2 d;uniform vec4 k;out vec2 u;out vec2 s;void main(){s=a;u=k.xy+(a-.5)*k.zw+d;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}`,
    `in vec2 u;in vec2 s;uniform sampler2D ta,tb;uniform float t,or;uniform vec2 pk,is;out vec4 o;
vec3 al(vec2 q){return texture(ta,q).rgb;}
void main(){vec2 q=clamp(u,.002,.998);vec3 f=texture(tb,q).rgb;vec2 y=normalize(f.rg*2.-1.+1e-4);y.x/=or;float h=f.b;
 float n=texture(ta,q*vec2(3.,2.),5.).g*.6;float f0=fract(t*.17+n),f1=fract(f0+.5),w=abs(f0*2.-1.);vec2 am=y*h*.030;
 vec2 q0=clamp(q-am*(f0-.5),.002,.998),q1=clamp(q-am*(f1-.5),.002,.998);vec3 c=mix(al(q0),al(q1),w);
 /* kalın boya: parlaklık kabartısı üstünde ışık */vec2 e=vec2(1.6*pk.x,0.),g=vec2(0.,1.6*pk.y);vec3 L=vec3(.3,.6,.1);vec2 gr=mix(vec2(dot(al(q0+e)-al(q0-e),L),dot(al(q0+g)-al(q0-g),L)),vec2(dot(al(q1+e)-al(q1-e),L),dot(al(q1+g)-al(q1-g),L)),w);
 float pr=dot(gr,is);c*=1.+clamp(pr,-.5,.7)*.55;c+=vec3(1.,.96,.82)*pow(max(pr,0.),2.)*.35;
 /* yıldızlar soluk alır */float sa=smoothstep(.42,.75,min(c.r,c.g))*smoothstep(.05,.3,h);c+=c*sa*.16*sin(t*1.7+q.x*19.+q.y*11.);o=vec4(c,1.);}`);
    const N=this.NX,Y=this.NY,P=[],I=[];for(let j=0;j<=Y;j++)for(let i=0;i<=N;i++)P.push(i/N,j/Y);for(let j=0;j<Y;j++)for(let i=0;i<N;i++){const k=j*(N+1)+i;I.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}this.ni=I.length;
    this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(P),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.bd=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bd);g.bufferData(g.ARRAY_BUFFER,this.d,g.DYNAMIC_DRAW);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);this.iyi=1}
  /* ekrandaki pencere: tablonun yüksekliği ekrana oturur */
  pen(W,H){const z=this.zum,h=1/z,w=W/H/this.or/z;return[kis(this.mx,w/2,1-w/2),kis(this.my,h/2,1-h/2),w,h]}
  boyut(m,o=1.75){tuval(this.c,m,o)}
  /* x,y: 0–1 ekran; dx,dy: ekran payı */
  it(x,y,dx,dy,r=.13){const N=this.NX,Y=this.NY,A=this.c.height/this.c.width;this.hr=1;for(let j=0;j<=Y;j++)for(let i=0;i<=N;i++){const a=i/N-x,b=(j/Y-y)*A,q=(a*a+b*b)/(r*r);if(q>5)continue;const w=Math.exp(-q),k=(j*(N+1)+i)*2;this.v[k]+=dx*w;this.v[k+1]+=dy*w;
      /* sürükleme yanlarda ters döner: girdap */const s=(a*dy*1-b*dx/A*A)*0;this.v[k]+=s}}
  adim(dt){if(!this.hr)return;const N=this.NX+1,Y=this.NY+1,d=this.d,e=this.e,v=this.v,[,,w,h]=this.pen(this.c.width,this.c.height);let top=0;const so=Math.exp(-dt*2.6),ge=Math.exp(-dt*(this.tut?0:.10));
    for(let j=0;j<Y;j++)for(let i=0;i<N;i++){const k=(j*N+i)*2,vx=v[k]*dt,vy=v[k+1]*dt;let x=kis(i-vx*(N-1),0,N-1.001),y=kis(j-vy*(Y-1),0,Y-1.001);const a=x|0,b=y|0,fx=x-a,fy=y-b,q=(b*N+a)*2;for(let c=0;c<2;c++){const u=lerp(lerp(d[q+c],d[q+2+c],fx),lerp(d[q+N*2+c],d[q+N*2+2+c],fx),fy);e[k+c]=(u-(c?vy*h:vx*w))*ge}top+=Math.abs(e[k])+Math.abs(e[k+1]);v[k]*=so;v[k+1]*=so}
    /* hızı yumuşat */for(let j=1;j<Y-1;j++)for(let i=1;i<N-1;i++){const k=(j*N+i)*2;for(let c=0;c<2;c++)v[k+c]=v[k+c]*.8+.05*(v[k-2+c]+v[k+2+c]+v[k-N*2+c]+v[k+N*2+c])}
    this.d=e;this.e=d;this.topla=top/(N*Y);if(top<.02&&!this.tut)this.hr=0}
  sifir(){this.d.fill(0);this.v.fill(0);this.hr=1}
  ciz(t,dt){const g=this.g;if(!this.iyi||g.isContextLost()||!this.c.width)return;this.adim(Math.min(dt,.04));const W=this.c.width,H=this.c.height,u=this.p.u,k=this.pen(W,H);g.viewport(0,0,W,H);g.useProgram(this.p.p);g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,this.bd);g.bufferSubData(g.ARRAY_BUFFER,0,this.d);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.ta);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.tb);g.uniform1i(u.ta,0);g.uniform1i(u.tb,1);g.uniform1f(u.t,t);g.uniform1f(u.or,this.or);g.uniform4f(u.k,...k);g.uniform2f(u.pk,k[2]/W,k[3]/H);g.uniform2f(u.is,...this.isik);g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_SHORT,0)}
}
