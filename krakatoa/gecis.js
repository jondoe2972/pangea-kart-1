/* sayfa geçişi: sayfa vurulmuş gong gibi titrer, saydam bir şok halkası ortadan dışa süpürür, camın içinde yeni sayfa kalır */
'use strict';
const SokGec=(ms=1050)=>{let g,P,va,T;return async function(e,n,yon_,degis){
  const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.5),W=Math.round(this.W*o),H=Math.round(this.H*o);
  if(!g){g=GL.ac(c);if(!g){degis();return}va=g.createVertexArray();P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D a,b;uniform float p,hz;uniform vec2 en;
float bf(float s){float w=.052,a=(s-1.5*w)/(.78*w),b=(s-4.4*w)/(.8*w),c=(s-7.*w)/(.8*w);return exp(-a*a)+.38*exp(-b*b)+.14*exp(-c*c);}
void main(){vec2 q=vec2((v.x-.5)*en.x/en.y,v.y-.47);float r=length(q);vec2 d=q/max(r,1e-4);
 float R=pow(clamp((p-.13)/.87,0.,1.),1.25)*1.02*(hz+.62)-.01;float s=R-r;
 /* gong titremesi */
 float t=exp(-p*9.)*(1.-smoothstep(.0,.05,s))*smoothstep(0.,.03,p);vec2 k=d*sin(r*62.-p*150.)*t*.0062+vec2(sin(p*210.),cos(p*170.))*t*.0022;
 float e=.004,h=bf(s),g1=(bf(s+e)-bf(s-e))/(2.*e),g2=(bf(s+e)+bf(s-e)-2.*h)/(e*e);if(s<-.02||p<.13){h=0.;g1=0.;g2=0.;}
 vec2 f=d*g1*.0052+k;f.x*=en.y/en.x;vec3 E=vec3(texture(a,v+f*.86).r,texture(a,v+f).g,texture(a,v+f*1.16).b),N=vec3(texture(b,v+f*.86).r,texture(b,v+f).g,texture(b,v+f*1.16).b);
 vec3 C=mix(E,N,smoothstep(.070,.080,s)*step(.13,p));
 vec3 n=normalize(vec3(-d*g1*.085,1.));float sp=pow(max(dot(n,normalize(vec3(-.45,-.62,.72))),0.),26.)-pow(.72/1.05,26.);float m=smoothstep(.02,.5,h);
 C*=1.-clamp(g2*.00011,-.20,.16);C=mix(C,C*vec3(.95,1.02,.90)+vec3(.02,.035,.0),smoothstep(3.,14.,abs(g1)));C+=vec3(1.,.96,.94)*max(sp,0.)*.85*m;C+=vec3(1.,.90,.90)*pow(clamp(abs(g1)/16.,0.,1.),3.)*.22;
 float al=p<.13?1.:1.-smoothstep(.44,.50,s);o=vec4(C*al,al);}`);T=[g.createTexture(),g.createTexture()]}
  if(g.isContextLost()){g=null;degis();return}
  if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  const koy=(i,r)=>{g.deleteTexture(T[i]);T[i]=GL.doku(g,r)},ciz=p=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);for(let i=0;i<2;i++){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T[i]);g.uniform1i(P.u[i?'b':'a'],i)}g.uniform1f(P.u.p,p);g.uniform1f(P.u.hz,Math.hypot(W/H*.5,.53)-.1);g.uniform2f(P.u.en,W,H);g.drawArrays(g.TRIANGLES,0,3)};
  const A=this.resim(e,o);koy(0,A);koy(1,A);ciz(0);c.style.display='block';degis();koy(1,this.resim(n,o));
  Ses.ton(58,.22,.9,'sine',0,38);Ses.vur(240,.8,.10,.7,'lowpass',.05,70);await oynat(ms,ciz);c.style.display='none'}};
