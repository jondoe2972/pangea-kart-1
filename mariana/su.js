/* Derin su: ışık derinlikle söner, lamba parmağı izler, deniz karı düşüş hızıyla uzar. */
'use strict';
const SUFS={
su:`in vec2 v;uniform vec2 en,l;uniform float d,hz,t,yk;out vec4 o;
float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float g(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float A=en.y/en.x;vec2 q=vec2(v.x,v.y*A);float dd=max(0.,d+(v.y-.4)*en.y/en.x*393.);
 /* kırmızı önce söner, mavi en son */vec3 c=vec3(.10,.62,.72)*exp(-dd*vec3(.045,.0098,.0062));c+=vec3(.35,.55,.50)*exp(-dd*.06)*.8;
 float ra=g(vec2(q.x*7.+q.y*1.6+t*.12,t*.25))*g(vec2(q.x*15.+q.y*3.-t*.2,3.));c+=vec3(.5,.95,.9)*ra*exp(-dd*.018)*.55*(1.-v.y*.6);
 float yy=d-(.4-v.y)*A*393.;if(yy<0.){float w=sin(q.x*30.+t*2.)*.5+sin(q.x*17.-t*1.3);c=mix(vec3(.75,.93,.98),vec3(.42,.76,.90),clamp(-yy/330.,0.,1.));if(yy>-3.-w*1.5)c=vec3(.94,1.,1.);}
 /* lamba */float ka=smoothstep(250.,900.,d);vec2 m=vec2(l.x,l.y*A);float r=length(q-m);float la=exp(-r*r*7.)*ka;c+=vec3(.10,.22,.24)*la*(.75+.5*g(q*5.+vec2(0.,-d*.02)));
 /* deniz karı */float yg=ka*(.10+.90*exp(-r*r*4.5))+.10*(1.-ka)*smoothstep(20.,120.,d);for(int k=0;k<4;k++){float z=5.+float(k)*4.5;vec2 w=vec2(q.x*z+float(k)*3.7,(q.y*393.+d*(1.-float(k)*.16)*1.0)/393.*z*.62+t*.03);vec2 i=floor(w),f=fract(w)-.5;float a=h(i+float(k)*17.);vec2 of=vec2(h(i+3.)-.5,h(i+9.)-.5)*.6;vec2 e=f-of;e.y/=1.+hz*(1.6+.5*float(k));float s=smoothstep(.075,.0,length(e))*step(.45,a);c+=vec3(.75,.92,.95)*s*yg*(.35+.65*a)/(1.+hz*.8);}
 /* dip */float zy=(10935.-d)/393.+.4*A;float ze=zy+.22+(g(vec2(q.x*4.,3.))-.5)*.10+.02*g(q*40.);if(q.y>ze){float u=q.y-ze;c=mix(vec3(.46,.40,.30),vec3(.20,.17,.12),smoothstep(0.,.5,u))*(.6+.5*g(vec2(q.x*30.,u*90.)))*(.10+1.25*exp(-r*r*3.));}
 o=vec4(c+(h(floor(v*en))-.5)/200.,1.);}`,
anasi:`in vec2 v;uniform vec2 en;uniform float t,bo;uniform sampler2D r;out vec4 o;
float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
void main(){float A=en.y/en.x;vec2 q=vec2(v.x-.5,(v.y-.40)*A);q.y+=.035*sin(t*.55);q.x+=.02*sin(t*.33);float S=1.22;vec2 u=q/S;/* çan kasılır, kollar arkasından gelir */
 float fa=t*1.9-max(0.,u.y+.10)*7.;float k=pow(.5+.5*sin(fa),2.);float ca=smoothstep(.12,-.05,u.y);u.x*=1.+mix(.20*(k-.4),.10*(k-.4),ca);u.y+=.020*(k-.4)*(1.-ca)+.012*k;u.x+=smoothstep(.02,.22,u.y)*.022*sin(u.y*26.-t*1.6+u.x*7.);
 vec2 w=vec2(u.x+.485,u.y/bo+.44);vec3 c=vec3(0.);if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){c=texture(r,w).rgb;float e=smoothstep(0.,.05,w.x)*smoothstep(1.,.95,w.x)*smoothstep(0.,.05,w.y)*smoothstep(1.,.88,w.y);c=max(c-.025,0.)*1.12*e*(.9+.25*k);}
 vec3 z=mix(vec3(.0,.035,.055),vec3(0.,.004,.010),smoothstep(-.6,.9,q.y));z+=vec3(.10,.02,.01)*exp(-dot(q,q)*9.)*(.6+.4*k);
 for(int j=0;j<3;j++){float zz=6.+float(j)*6.;vec2 p=vec2(v.x*zz+float(j)*2.3+.2*sin(t*.2+float(j)),v.y*A*zz-t*(.16+.05*float(j)));vec2 i=floor(p),f=fract(p)-.5;float a=h(i+float(j)*11.);float s=smoothstep(.055,0.,length(f-vec2(h(i+3.)-.5,h(i+9.)-.5)*.6))*step(.55,a);z+=vec3(.5,.7,.75)*s*a*.42;}
 o=vec4(z+c,1.);}`};
class Su{
  constructor(c,ad){this.c=c;this.ad=ad}
  kur(){const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g)return;this.va=g.createVertexArray();this.p=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',SUFS[this.ad]);this.iyi=1}
  ciz(o){const g=this.g;if(!this.iyi||g.isContextLost())return;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(this.p.p);g.bindVertexArray(this.va);g.uniform2f(this.p.u.en,this.c.width,this.c.height);for(const k in o){const u=this.p.u[k];if(u==null)continue;o[k].length?g.uniform2f(u,...o[k]):g.uniform1f(u,o[k])}if(this.dk){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.dk);g.uniform1i(this.p.u.r,0)}g.drawArrays(g.TRIANGLES,0,3)}
}
