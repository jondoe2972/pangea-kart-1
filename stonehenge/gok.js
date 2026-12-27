/* Stonehenge: gerçek fotoğraftan ayrılmış taşların arkasında hesaplanan gök, güneş, ışın ve gölge */
'use strict';
const HZ=.70,GEN=.58;/* ufuk çizgisi (ekran), ekranda görünen fotoğraf payı (0.532 en-boyda) */
class Gok{constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;this.iyi=1;
 this.p=GL.prog(g,GL.tam,`in vec2 v;uniform sampler2D F;uniform vec2 G;uniform float as,vx,gen,el,t,otur,parca;out vec4 o;const float HZ=${HZ.toFixed(3)};
  float ka(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ka(i),ka(i+vec2(1,0)),f.x),mix(ka(i+vec2(0,1)),ka(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=0.,b=.5;for(int i=0;i<5;i++){a+=b*gu(p);p=p*2.03+vec2(1.7,9.2);b*=.5;}return a;}
  vec2 foto(vec2 p){float k=gen/as;/* fotoğraf eni / ekran birimi */float d=p.y-HZ;float q=2252./1007.*k;float w=.503+d*q;float A=.360,x=max(d-.05,0.);if(d>.05){float c=q/A;w=.503+.05*q+A*(1.-exp(-c*x));}return vec2(vx+p.x*k,w);}
  float mas(vec2 p,float l){vec2 u=foto(p);if(u.y<.002)return 0.;return textureLod(F,u,l).a;}
  void main(){vec2 p=vec2(v.x*as,1.-v.y);vec2 S=vec2(G.x*as,G.y);vec2 D=p-S;float r=length(D);
   float gun=smoothstep(-7.,1.,el),alt=1.-smoothstep(3.,20.,el),gec=1.-smoothstep(-13.,-3.,el),yuk=smoothstep(10.,34.,el);
   float h=clamp((HZ-p.y)/HZ,0.,1.);
   /* gök */
   vec3 z=mix(vec3(.022,.032,.095),vec3(.050,.085,.230),gun);z=mix(z,vec3(.075,.230,.560),yuk);
   vec3 u=mix(vec3(.040,.055,.14),mix(vec3(.80,.24,.07),vec3(.56,.66,.74),smoothstep(3.,22.,el)),smoothstep(-12.,-1.,el));
   vec3 orta=mix(vec3(.030,.040,.115),mix(vec3(.36,.12,.20),vec3(.22,.42,.68),smoothstep(3.,22.,el)),smoothstep(-10.,0.,el));
   vec3 c=mix(u,orta,smoothstep(.0,.34,h));c=mix(c,z,smoothstep(.22,.95,h));
   float yan=exp(-abs(D.x)*2.1);c+=vec3(1.,.36,.10)*yan*exp(-h*5.)*.55*alt*smoothstep(-9.,1.,el);
   vec3 gr=mix(vec3(1.,.44,.12),vec3(1.,.90,.70),smoothstep(2.,20.,el));
   c+=gr*(exp(-r*6.5)*.42+exp(-r*18.)*.55)*smoothstep(-6.,1.,el);
   /* bulut */
   vec2 q=vec2(p.x*1.5+t*.006,p.y*5.2);float b=fb(q+vec2(fb(q*1.4+t*.01)*.9,0.));b=smoothstep(.46,.86,b)*smoothstep(.02,.22,h)*smoothstep(1.05,.55,h);vec3 bl=mix(vec3(.045,.05,.12),mix(vec3(1.,.42,.30),vec3(1.,.98,.95),smoothstep(5.,24.,el)),smoothstep(-8.,1.,el));bl=mix(bl,gr*1.35,exp(-r*4.5)*gun);c=mix(c,bl,b*.72);
   /* yıldız */
   if(gec>.01){vec2 k=(p-vec2(as*.5,.1))*mat2(cos(t*.004),sin(t*.004),-sin(t*.004),cos(t*.004))*95.;vec2 i=floor(k);float a=ka(i);vec2 f=fract(k)-.5-(vec2(ka(i+3.),ka(i+7.))-.5)*.6;float y=step(.86,a)*smoothstep(.16*(a-.8)*5.,0.,length(f));c+=y*gec*(1.-b)*smoothstep(0.,.25,h)*(.5+.5*sin(t*2.+a*90.))*vec3(.9,.95,1.)*1.4;float sm=exp(-pow((p.x*.8+p.y*.55-.52)*4.,2.));c+=sm*gec*.055*fb(p*9.)*vec3(.8,.85,1.2);}
   /* güneş */
   vec2 E=D*vec2(1.,1.+.12*alt);float R=.027;float ds=smoothstep(R,R-.0022,length(E));vec3 gd=mix(vec3(2.2,1.25,.42),vec3(1.9,1.75,1.45),smoothstep(3.,20.,el));c=mix(c,gd*(1.6+.9*otur),ds*smoothstep(.012,-.004,p.y-HZ));
   /* taşlar ve çimen */
   vec2 w=foto(p);vec4 f=w.y<.002?vec4(0.):texture(F,w);float m=f.a;
   if(m>.004){vec3 a=pow(f.rgb/max(m,.02),vec3(2.2));a=min(a,vec3(.75));float yer=smoothstep(.030,.075,p.y-HZ)*smoothstep(.004,.02,a.g-a.r*.96+.012);
    if(w.y>.80){float cm=gu(vec2(w.x*900.,p.y*300./(1.+(p.y-HZ)*6.)));a*=.72+.56*cm;}
    vec3 isik=mix(vec3(.052,.066,.150),mix(vec3(.56,.31,.27),vec3(1.12,1.06,.96),smoothstep(2.,22.,el)),smoothstep(-10.,3.,el));
    vec3 k=a*isik*1.25;
    /* kenar ışığı */
    vec2 dy=normalize(S-p+1e-4);float rim=0.;for(int i=1;i<=4;i++)rim+=max(0.,m-mas(p+dy*.0011*float(i),1.));k+=gr*rim*.17*exp(-r*3.2)*smoothstep(-3.,2.,el)*(1.+otur);
    /* çimende uzun gölge: pikselden güneşin ayağına giden çizgi taşların dibini nerede keser */
    if(p.y>HZ+.045){float yb=HZ+.040;vec2 A=vec2(S.x,HZ-.004);float e2=max(p.y-HZ,.001);float xb=A.x+(p.x-A.x)*(yb-A.y)/(p.y-A.y);float uz=(1./(yb-HZ+.004)-1./(e2+.004));float yk=clamp(uz*.0105*max(tan(radians(max(el,.6))),.012)*2.2,0.,.3);float bl2=clamp((p.y-yb)*16.,0.,4.);float s=mas(vec2(xb,yb-.018-yk),bl2);float gl=(1.-s)*smoothstep(-1.,2.,el);
     float yk2=exp(-abs(p.x-mix(S.x,p.x,.0))*2.2);k*=mix(1.,.40+.60*gl,(1.-yuk)*smoothstep(-2.,3.,el)*smoothstep(HZ+.045,HZ+.10,p.y));k+=a*gr*gl*(2.3*yk2+.35)*(1.-yuk*.8)*smoothstep(HZ+.045,HZ+.09,p.y)*(1.+.6*otur);}
    /* ufukta sis */
    c=mix(c,k,m);}
   /* ışınlar */
   if(el>-5.){float ac=0.,dg=1.;vec2 st=(S-p)/26.;vec2 k=p+st*ka(gl_FragCoord.xy+fract(t));for(int i=0;i<26;i++){float g=1.-mas(k,2.);ac+=g*dg;dg*=.955;k+=st;}ac/=16.;float is=exp(-r*2.4)*alt*smoothstep(-5.,1.,el);c+=gr*ac*ac*is*(.16+.62*otur);c+=gr*otur*exp(-r*8.)*.22;}
   c=c*(1.+.0*parca);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(ka(gl_FragCoord.xy)-.5)/200.;o=vec4(c,1.);}`)}
 async yukle(){const g=this.g;this.F=GL.doku(g,await GL.yuk('stonehenge/on.webp'),{alfa:1,mip:1});this.hazir=1}
 boy(w,h,d){this.c.width=Math.round(w*d);this.c.height=Math.round(h*d)}
 ciz(o){const g=this.g,p=this.p;if(!this.hazir||g.isContextLost())return;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(p.p);const as=this.c.width/this.c.height;g.uniform1f(p.u.as,as);g.uniform1f(p.u.gen,o.gen);g.uniform1f(p.u.vx,o.vx);g.uniform2f(p.u.G,o.x,o.y);g.uniform1f(p.u.el,o.el);g.uniform1f(p.u.t,o.t);g.uniform1f(p.u.otur,o.otur||0);g.uniform1f(p.u.parca,0);g.bindTexture(g.TEXTURE_2D,this.F);g.drawArrays(g.TRIANGLES,0,3)}}
