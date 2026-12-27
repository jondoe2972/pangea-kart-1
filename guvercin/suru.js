/* Göğü kaplayan sürü: her kuş ayrı üçgenlerden, kanat çırpar. uN kadarı yaşar, uL ile uN arasındakiler düşer. */
class Suru{
  constructor(c,o={}){this.c=c;const g=this.g=GL.ac(c,{antialias:true,alpha:!!o.saydam});this.iyi=!!g;if(!g)return;this.saydam=!!o.saydam;
    this.n=1;this.l=1;this.hed=1;this.koyu=0;this.gun=[.5,.30];this.gunG=0;this.renk=0;this.tek=0;this.tx=0;this.ty=0;this.don=0;this.hiz=1;this.yay=1;this.kat=1;this.max=o.max||20000;this.kus=0;this.rz=0;
    this.G=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform vec2 uB,uG;uniform float uT,uK,uS,uR;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(3.1,1.7);a*=.5;}return s;}
      void main(){vec2 p=vec2(v.x,1.-v.y);float as=uB.y/uB.x;vec2 q=vec2(p.x,p.y*as);
        vec3 a0=vec3(.36,.55,.70),a1=vec3(.93,.88,.78),b0=vec3(.62,.33,.30),b1=vec3(.98,.74,.52),c0=vec3(.20,.24,.30),c1=vec3(.55,.56,.57);
        vec3 u=uR<1.?mix(a0,b0,uR):mix(b0,c0,uR-1.),d=uR<1.?mix(a1,b1,uR):mix(b1,c1,uR-1.);
        vec3 c=mix(u,d,smoothstep(0.,1.05,p.y));float f=fb(q*vec2(1.6,4.2)+vec2(uT*.012,0.));c=mix(c,d*1.06,smoothstep(.42,.85,f)*.55*smoothstep(1.,.2,abs(p.y-.55)*1.4));
        vec2 e=q-vec2(uG.x,uG.y*as);float r=length(e);float sn=smoothstep(.088,.080,r);c+=uS*(vec3(1.,.93,.78)*exp(-r*3.2)*.55);c=mix(c,vec3(1.,.98,.92),sn*uS);
        c*=mix(vec3(1),vec3(.20,.21,.25),uK);c=mix(c,vec3(1.,.90,.68)*mix(1.,.62,uK),sn*uS*uK*.85);
        o=vec4(c+(h(gl_FragCoord.xy)-.5)/200.,1.);}`);
    this.P=GL.prog(g,`uniform vec2 uB;uniform float uT,uN,uL,uM,uGe,uYo,uTek,uYay,uDon;uniform vec2 uTx;out vec3 r;out float s;
      vec4 h4(float n){uvec3 u=uvec3(uint(n)*1597334677u+7u,uint(n)*3812015801u+13u,uint(n)*2798796415u+31u);u^=u>>16;u*=2246822519u;u^=u>>13;u*=3266489917u;u^=u>>16;uint w=u.x*31u+u.y*17u+u.z;w^=w>>15;w*=2246822519u;w^=w>>13;return vec4(vec3(u),float(w))/4294967295.;}
      const vec3 B[8]=vec3[8](vec3(.42,.02,0),vec3(.24,.062,0),vec3(.20,-.055,0),vec3(-.18,.040,0),vec3(-.16,-.045,0),vec3(-.80,.0,.0),vec3(.02,.0,.062),vec3(.02,.0,-.062));
      const int I[24]=int[24](0,1,2,1,2,3,2,3,4,3,4,5,0,6,7,6,7,5,0,2,6,2,4,6);
      void main(){float id=float(gl_InstanceID);vec4 a=h4(id+1.),b=h4(id+90001.);float rk=(id+.5)/uM;int k=gl_VertexID;
        float dus=rk<=uN||(id==0.&&uTek>0.)?0.:clamp((rk-uN)/max(uL-uN,1e-6),0.,1.);
        vec3 p;float ang=0.,boy=1.,hz=mix(7.,10.,a.w);float as=uB.x/uB.y;
        if(uGe<0.){ float z=mix(20.,120.,pow(b.x,.62));float en=z*.62*max(as,.55)*2.6;float kk=floor(a.y*6.);
          float x=a.x*en*1.0+uT*hz*(.55+.45*b.y);x+=sin(x*.21+kk*2.1)*2.2;x=mod(x,en)-en*.5;
          float gs=(b.z+b.w+a.z+fract(b.z*17.))*.5-1.;float yy=(kk-2.5)*.17*z*mix(.5,1.,uYay)+sin(x*.10+uT*.16+kk*1.9)*z*.085+sin(x*.27-uT*.23+kk)*z*.03+gs*z*mix(.09,.24,uYay);
          p=vec3(x,yy+z*.10*uYay,z);ang=cos(x*.10+uT*.16+kk*1.9)*.35; }
        else { float z=mix(9.,30.,pow(b.x,.7));float en=z*1.3*max(as,.5);float w=(uGe*2.9-.9)-(a.x*a.x*1.0)-.16*sin(a.y*8.+b.w*1.3)-.12*b.z;p=vec3(w*en*1.3-en*.35,(a.y-.5)*z*1.5+sin(uT*3.+a.z*9.)*.1*z*.3,z);ang=(a.z-.5)*.5; }
        if(id==0.&&uTek>0.){p=mix(p,vec3(uTx,5.),uTek);boy=mix(1.,1.,uTek);ang=mix(ang,.12+.06*sin(uT*.7),uTek);}
        float dt=dus*2.6;p.y-=dt*dt*p.z*.10;p.x-=dt*p.z*.03;float tak=dus*(9.+a.z*7.);
        float fl=uT*(11.+a.z*5.)+a.w*40.;float ka=(sin(fl)*.85+.18)*(dus>0.?.35:1.);
        vec3 q;s=0.;if(k<24){q=B[I[k]];s=(I[k]==2)?1.:I[k]==4?.6:.12;}else{int j=(k-24)%9;float y=k<33?1.:-1.;float u1=ka*.60,u2=ka*.95-.22*cos(fl);
          vec3 A=vec3(.20,.02,.04*y),Bk=vec3(-.12,.02,.04*y),M=vec3(.25,.02+sin(u1)*.27,(.04+cos(u1)*.27)*y),Mb=vec3(.03,.02+sin(u1)*.25,(.04+cos(u1)*.25)*y),Tp=vec3(-.10,.02+sin(u1)*.27+sin(u2)*.42,(.04+cos(u1)*.27+cos(u2)*.42)*y);
          q=j==0?A:j==1?Bk:j==2?M:j==3?M:j==4?Bk:j==5?Mb:j==6?M:j==7?Mb:Tp;s=j==8?-.4:0.;}
        float ro=(a.z-.5)*.5+.55+sin(uT*.8+a.x*20.)*.18;q.yz=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*q.yz;
        float an=ang+tak;q.xy=mat2(cos(an),sin(an),-sin(an),cos(an))*q.xy;float yw=(b.y-.5)*.7;q.xz=mat2(cos(yw),sin(yw),-sin(yw),cos(yw))*q.xz;q.x*=uYo;p.x*=uYo;
        p+=q*boy*(uGe<0.?1.:1.05);
        float f=1.55;gl_Position=vec4(p.x*f/as,p.y*f,p.z*.01,p.z);gl_Position.z=0.;if(rk>uL||id==0.&&uTek>0.)gl_Position=vec4(2,2,2,1);
        r=vec3(uGe<0.?smoothstep(18.,125.,p.z):0.,a.y,dus);}`,
      `in vec3 r;in float s;out vec4 o;uniform vec3 uS;uniform float uK;
      void main(){vec3 c=mix(vec3(.13,.14,.18),vec3(.20,.20,.25),r.y);c=mix(c,vec3(.50,.24,.19),clamp(s,0.,1.)*.75);c+=min(s,0.)*.08;c*=mix(1.,.42,uK);c=mix(c,uS*mix(1.,.24,uK),r.x*.62);o=vec4(c,1.);}`);
    /* yakın tek kuş: gövde, iki kanat, kuyruk */
    this.Y=GL.prog(g,`uniform vec2 uB,uTx;uniform float uT,uZ,uYw;out vec3 n,q;out vec2 w;flat out int pr;
      vec3 P(int k,float u,float v){float fl=uT*7.5,a=sin(fl)*.62+.12,b=sin(fl-.95)*.55;
        if(k==0){float x=mix(-.42,.47,u),r=.105*pow(max(sin(3.1416*pow(u,.86)),0.),.8);float h=smoothstep(.70,.86,u);r=mix(r,.062*sqrt(max(1.-pow((u-.86)/.09,2.),0.)),h*step(u,.95));if(u>.94)r=.013*(1.-u)/.06+.0;float t=v*6.2832;return vec3(x,sin(t)*r*(1.-.0*u)+.03*smoothstep(.6,.9,u),cos(t)*r*.92);}
        if(k==3){float sp=(v-.5);float l=u*.62;return vec3(-.34-l*(1.-abs(sp)*.9*u),.0+.02*sin(fl)*u,sp*(.06+.17*sin(min(u*2.2,1.57)))*(1.-.55*u*u));}
        float y=k==1?1.:-1.;float le=.17+.10*sin(min(u*3.4,3.1416))-.50*pow(u,2.3),ch=.27*pow(max(1.-pow(u,2.6),0.),.55)+.02;float x=le-v*ch;
        float aa=a,s1=min(u,.42),s2=max(u-.42,0.);float e=a+b*.9;float Y=.035+sin(aa)*s1*1.02+sin(e)*s2*1.02+.02*sin(v*3.14);float Z=.05+cos(aa)*s1*1.02+cos(e)*s2*1.02;return vec3(x,Y,Z*y);}
      void main(){int k=gl_InstanceID;int c=gl_VertexID/6,j=gl_VertexID%6;vec2 g=vec2(float(c%24),float(c/24));g+=j==0?vec2(0):j==1?vec2(1,0):j==2?vec2(0,1):j==3?vec2(1,0):j==4?vec2(1,1):vec2(0,1);
        vec2 e=g/vec2(24.,12.);w=e;pr=k;vec3 p=P(k,e.x,e.y),dx=P(k,e.x+.004,e.y)-P(k,e.x-.004,e.y),dy=P(k,e.x,e.y+.004)-P(k,e.x,e.y-.004);n=normalize(cross(dx,dy)+vec3(1e-7));if(k==0)n=normalize(vec3(.0,p.y-.02,p.z)+vec3(1e-5));else if(n.y<0.)n=-n;
        float ro=.62+sin(uT*.6)*.10,an=.10+sin(uT*.45)*.08+sin(uT*7.5)*.02,yw=uYw+sin(uT*.31)*.18;
        mat3 M=mat3(cos(yw),0,-sin(yw),0,1,0,sin(yw),0,cos(yw))*mat3(cos(an),sin(an),0,-sin(an),cos(an),0,0,0,1)*mat3(1,0,0,0,cos(ro),sin(ro),0,-sin(ro),cos(ro));
        p=M*p;n=M*n;q=p;p+=vec3(uTx.x,uTx.y-sin(uT*7.5-.4)*.035,uZ);float f=1.55,as=uB.x/uB.y;gl_Position=vec4(p.x*f/as,p.y*f,(p.z-uZ)*.2,p.z);}`,
      `in vec3 n,q;in vec2 w;flat in int pr;out vec4 o;uniform vec3 uS,uL;uniform float uK;
      void main(){vec3 m=normalize(n);if(!gl_FrontFacing&&pr==0)discard;vec3 c;float a=1.;
        if(pr==0){c=mix(vec3(.36,.42,.52),vec3(.62,.30,.23),smoothstep(.25,-.35,n.y)*smoothstep(.30,.62,w.x)*(1.-smoothstep(.80,.88,w.x)));c=mix(c,vec3(.86,.82,.78),smoothstep(-.1,-.7,n.y)*smoothstep(.42,.2,w.x));if(w.x>.945)c=vec3(.07);if(abs(w.x-.885)<.013&&abs(abs(w.y-.5)-.5+.06)<.030)c=vec3(.75,.10,.05);}
        else if(pr==3){float f=fract(w.y*7.);c=mix(vec3(.34,.37,.44),vec3(.80,.79,.78),smoothstep(.22,.5,abs(w.y-.5)));c*=.82+.25*smoothstep(0.,.25,f);if(w.x>1.-.05*(1.-abs(f*2.-1.)*-1.)&&false)discard;}
        else{float N=17.,f=fract(w.x*N),u=w.x;float uc=.94-.10*pow(abs(f*2.-1.),2.);if(w.y>uc)discard;c=mix(vec3(.40,.45,.54),vec3(.20,.21,.26),smoothstep(.38,.62,u+w.y*.2));c*=mix(1.,.72+.36*smoothstep(0.,.35,f),smoothstep(.30,.55,w.y));c=mix(c,vec3(.50,.53,.60),smoothstep(.34,.0,w.y)*.35);
          if(!gl_FrontFacing==(pr==1))c=mix(c,vec3(.56,.57,.62),.4);}
        float d=.5+.5*dot(m,uL),ss=pow(max(1.-abs(m.z),0.),2.);vec3 k=c*(uS*.62*d+vec3(.20)+uS*.35*ss);o=vec4(mix(k,k*.45,uK),1.);}`);
    g.bindVertexArray(g.createVertexArray())}
  boyut(w,h,d){if(!this.iyi)return;this.w=w;this.h=h;this.c.width=Math.round(w*d);this.c.height=Math.round(h*d)}
  ciz(t,dt){const g=this.g;if(!g||g.isContextLost())return;g.viewport(0,0,this.c.width,this.c.height);
    if(!this.saydam){g.disable(g.BLEND);g.useProgram(this.G.p);const u=this.G.u;g.uniform2f(u.uB,this.w,this.h);g.uniform2f(u.uG,...this.gun);g.uniform1f(u.uT,t);g.uniform1f(u.uK,this.koyu);g.uniform1f(u.uS,this.gunG);g.uniform1f(u.uR,this.renk);g.drawArrays(g.TRIANGLES,0,3)}
    else{g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT)}
    /* hedefe yaklaş; azalanlar bir süre düşer */
    const M=Math.max(1,Math.round(this.max*this.kat)),hd=this.hed;this.n+=(hd-this.n)*Math.min(1,dt*(hd<this.n?6:1.6));if(this.n<hd&&hd-this.n<1e-5)this.n=hd;this.l=this.n>=this.l?this.n:Math.max(this.n,this.l+(this.n-this.l)*Math.min(1,dt*1.1));
    const cz=Math.min(M,Math.ceil(this.l*M+1));if(!(this.n>0||this.l>1e-5||this.tek>0))return;
    g.useProgram(this.P.p);const u=this.P.u;g.uniform2f(u.uB,this.w,this.h);g.uniform1f(u.uT,t*this.hiz);g.uniform1f(u.uM,M);g.uniform1f(u.uN,this.n);g.uniform1f(u.uL,this.l);g.uniform1f(u.uGe,this.saydam?this.ge:-1);g.uniform1f(u.uYo,this.yon||1);g.uniform1f(u.uTek,this.tek);g.uniform2f(u.uTx,this.tx,this.ty);g.uniform1f(u.uYay,this.yay);g.uniform1f(u.uDon,0);
    const R0=[[.80,.80,.77],[.95,.66,.50],[.42,.44,.47]],a=Math.floor(this.renk),f=this.renk-a,A=R0[a],B=R0[Math.min(2,a+1)];g.uniform3f(u.uS,...A.map((v,i)=>lerp(v,B[i],f)));g.uniform1f(u.uK,this.koyu);
    g.drawArraysInstanced(g.TRIANGLES,0,42,cz);
    if(this.tek>0){const y=this.Y.u;g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(this.Y.p);g.uniform2f(y.uB,this.w,this.h);g.uniform2f(y.uTx,this.tx,this.ty);g.uniform1f(y.uT,t);g.uniform1f(y.uZ,this.tz||4.6);g.uniform1f(y.uYw,this.yaw||0);g.uniform3f(y.uS,...R0[Math.round(this.renk)].map(v=>v*1.25));g.uniform3f(y.uL,.25,.85,-.45);g.uniform1f(y.uK,this.koyu);g.drawArraysInstanced(g.TRIANGLES,0,24*12*6,4);g.disable(g.DEPTH_TEST)}}
}
