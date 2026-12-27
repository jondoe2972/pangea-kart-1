'use strict';
/* Tek WebGL sahnesi: boğa başı (kapak) ve taş labirent (oyun) aynı tuvalde */
class Sahne{
  constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,antialias:true,depth:true});this.iyi=!!g;if(!g)return;
    this.L=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D uH,uD,uDn,uY,uYn,uI;uniform vec2 uB,uP,uK;uniform float uA,uBas,uT,uFn,uKor,uN,uKan,uGun,uTi;
      const float YK=1.32;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      float hu(ivec2 c){return texelFetch(uH,clamp(c,ivec2(0),ivec2(int(uN)-1)),0).r;}
      void main(){vec2 s=v*2.-1.;float as=uB.x/uB.y,tt=.80;vec3 d=normalize(vec3(s.x*tt*as,s.y*tt-.06,1.));float ca=cos(uA),sa=sin(uA);d=vec3(d.x*ca+d.z*sa,d.y,-d.x*sa+d.z*ca);
        vec3 e=vec3(uP.x,.66+uBas,uP.y);vec2 r=d.xz,inv=1./(abs(r)+1e-6);ivec2 c=ivec2(floor(e.xz)),st=ivec2(sign(r));vec2 sd=vec2(st.x>0?float(c.x+1)-e.x:e.x-float(c.x),st.y>0?float(c.y+1)-e.z:e.z-float(c.y))*inv;
        float t=0.;int y=0;float hv=0.;for(int i=0;i<30;i++){if(sd.x<sd.y){t=sd.x;sd.x+=inv.x;c.x+=st.x;y=0;}else{t=sd.y;sd.y+=inv.y;c.y+=st.y;y=1;}hv=hu(c);if(hv>.1)break;}
        float tz=d.y<0.?-e.y/d.y:(YK-e.y)/d.y;bool zem=tz<t;float tm=zem?tz:t;vec3 p=e+d*tm;
        vec3 n,T,Bt;vec2 u;vec3 al;vec3 nm;float lod=log2(max(tm*1100./uB.y/max(.12,zem?abs(d.y):abs(y==0?d.x:d.z)),1.))+.2;
        if(zem){n=vec3(0,-sign(d.y),0);T=vec3(1,0,0);Bt=vec3(0,0,1);u=p.xz*.52;if(d.y<0.){al=textureLod(uY,u,lod).rgb;nm=textureLod(uYn,u,lod).xyz*2.-1.;}else{al=textureLod(uD,u*1.1+.3,lod).rgb*.7;nm=textureLod(uDn,u*1.1+.3,lod).xyz*2.-1.;}}
        else{n=y==0?vec3(-sign(d.x),0,0):vec3(0,0,-sign(d.z));T=y==0?vec3(0,0,1):vec3(1,0,0);Bt=vec3(0,1,0);u=vec2((y==0?p.z:p.x)+float(c.x*3+c.y*5)*.0,p.y)*.62;al=textureLod(uD,vec2(u.x,1.-u.y),lod).rgb;nm=textureLod(uDn,vec2(u.x,1.-u.y),lod).xyz*2.-1.;}
        al=pow(al,vec3(1.9))*1.25;vec3 N=normalize(T*nm.x*1.3+Bt*nm.y*1.3+n*max(nm.z,.2));
        /* köşelerde gölge */
        float ao=1.;if(zem){vec2 f=fract(p.xz);ivec2 q=ivec2(floor(p.xz));float m=1.;if(hu(q+ivec2(1,0))>.1)m=min(m,1.-f.x);if(hu(q-ivec2(1,0))>.1)m=min(m,f.x);if(hu(q+ivec2(0,1))>.1)m=min(m,1.-f.y);if(hu(q-ivec2(0,1))>.1)m=min(m,f.y);ao=mix(.32,1.,smoothstep(0.,.42,m));}
        else ao=mix(.30,1.,smoothstep(0.,.34,p.y))*mix(.4,1.,smoothstep(0.,.3,YK-p.y));
        /* fener */
        float tit=1.+.07*sin(uT*11.)+.05*sin(uT*23.7)+.04*h(vec2(floor(uT*18.),1.));vec3 lp=e+vec3(ca*.20+sa*.12,-.10+.02*sin(uT*5.),-sa*.20+ca*.12);vec3 l=lp-p;float ld=length(l);l/=ld;
        float at=1./(.30+ld*ld*.85)*exp(-ld*.42);vec3 H=normalize(l-d);float sp=pow(max(dot(N,H),0.),22.)*.20;
        vec3 col=(al*max(dot(N,l),0.)*1.5+sp*al*2.)*vec3(1.,.66,.36)*min(at,.85)*1.55*tit*uFn*ao;
        col+=al*vec3(.016,.015,.024)*ao*(.35+uFn);
        /* ip */
        vec2 iu=p.xz/uN;float gl=textureLod(uI,iu,4.4).r*1.5+textureLod(uI,iu,3.2).r*.7;float dus=zem&&d.y<0.?1.:exp(-p.y*4.2);if(!zem){vec2 g=(p.xz+n.xz*.22)/uN;gl=textureLod(uI,g,4.4).r*2.1;}
        if(zem&&d.y>0.)gl=0.;col+=al*vec3(1.,.05,.08)*gl*dus*uKor*2.6*ao;
        if(zem&&d.y<0.){float il=smoothstep(.22,.60,textureLod(uI,iu,clamp(lod-1.6,0.,2.5)).r);vec3 ic=vec3(.80,.03,.07)*(at*uFn*2.1+uKor*1.35+.05);ic*=.82+.18*sin((p.x+p.z)*230.);float gi=textureLod(uI,(p.xz+vec2(.012,.02))/uN,1.5).r;col*=1.-.55*smoothstep(.1,.6,gi)*uFn;col=mix(col,ic,il);}
        /* çıkış kapısı: gün ışığı */
        float kd=distance(p.xz,uK);col+=al*vec3(.62,.80,1.)*exp(-kd*1.05)*uGun*1.6*ao;if(!zem&&hv>.6&&hv<.9){vec2 k=vec2(fract(y==0?p.z:p.x)-.5,p.y);float km=smoothstep(.36,.33,abs(k.x))*smoothstep(1.13,1.10,p.y+k.x*k.x*.55);col=mix(col,vec3(.86,.95,1.)*uGun*1.35,km);}
        col*=mix(1.,.55,uTi*smoothstep(.2,1.4,length(s)));col+=vec3(.55,.0,.03)*uKan*.45*smoothstep(.35,1.45,length(s*vec2(1.,.9)));
        col=col/(col+.72)*1.42;col=pow(max(col,0.),vec3(1./2.05));o=vec4(col+(h(gl_FragCoord.xy+uT)-.5)*.022,1.);}`);
    this.B=GL.prog(g,`layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec2 c;uniform vec2 uB,uO;uniform float uY,uX,uS,uZ;out vec3 n,q;out vec2 u;
      void main(){float cy=cos(uY),sy=sin(uY),cx=cos(uX),sx=sin(uX);mat3 M=mat3(1,0,0,0,cx,sx,0,-sx,cx)*mat3(cy,0,-sy,0,1,0,sy,0,cy);q=M*a;n=M*b;u=c;float w=uZ-q.z*uS*.9;vec2 p=q.xy*uS+uO*uZ;gl_Position=vec4(p.x*uB.y/uB.x*1.9,p.y*1.9,(w-uZ)*.35*w/uZ,w);}`,
      `in vec3 n,q;in vec2 u;out vec4 o;uniform sampler2D uD,uN,uR;uniform vec3 uI,uIr,uJ,uJr;uniform float uK,uG,uT;
      void main(){vec3 dp=dFdx(q),dq=dFdy(q);vec2 a=dFdx(u),b=dFdy(u);vec3 N=normalize(n);vec3 T=normalize(dp*b.y-dq*a.y+1e-9),B=normalize(cross(N,T));T=cross(B,N);if(a.x*b.y-a.y*b.x<0.)T=-T;vec3 m=texture(uN,u).xyz*2.-1.;N=normalize(T*m.x*1.1+B*m.y*1.1*sign(a.x*b.y-a.y*b.x)*-1.+N*m.z);
        vec3 al=pow(texture(uD,u).rgb,vec3(1.75))*1.25,R=texture(uR,u).rgb;float ro=mix(.22,.8,R.g);vec3 V=normalize(vec3(0,0,3.)-q),c=al*.018*R.r;
        for(int i=0;i<2;i++){vec3 L=(i==0?uI:uJ)-q;float d=length(L);L/=d;float at=1./(.35+d*d);vec3 H=normalize(L+V);float s=pow(max(dot(N,H),0.),mix(90.,10.,ro))*mix(1.1,.16,ro);c+=(al*max(dot(N,L),0.)*1.4+s*.55)*at*(i==0?uIr:uJr)*mix(.4,1.,R.r);}
        c+=vec3(1.,.08,.02)*uG*smoothstep(.02,.0,abs(length(u-vec2(.62,.24))-.0)-.012);
        c*=uK;c=c/(c+.6)*1.4;float al2=smoothstep(-.80,-.28,q.y);o=vec4(pow(max(c,0.),vec3(1./2.05))*al2,al2);}`);
    /* siyah yelken, arkasında gün doğumu */
    this.Y=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D uD;uniform vec2 uB,uI;uniform float uT;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float K(vec2 p){float a=p.x*6.5+sin(p.y*2.2+uT*.7)*.8;return sin(a+uT*1.3)*.30+sin(a*2.1-uT*1.9+p.y*3.)*.13+n(vec2(p.x*9.+uT*.5,p.y*2.2))*.35+n(p*vec2(26.,5.)+uT*.4)*.09;}
      void main(){vec2 p=vec2(v.x,1.-v.y);float as=uB.y/uB.x;vec2 q=p;q.y+=sin(uT*.5)*.006;q=(q-.5)*(1.03)+.5;float ek=uB.x/uB.y,ik=uI.x/uI.y;vec2 u=ek<ik?vec2((q.x-.5)*ek/ik+.5,q.y):vec2(q.x,(q.y-.5)*ik/ek+.5);vec3 c=texture(uD,u).rgb*.92;
        float x=p.x,ka=sin(uT*.6)*.012;float al=.50+.030*sin(x*3.1416*1.+.2)+.018*sin(x*9.+uT*1.4)+ka;float sol=.055+.030*sin(p.y*7.+uT)*p.y,sag=.955-.035*sin(p.y*6.+uT*1.1)*p.y;
        vec2 w=vec2(x+(.02*sin(p.y*8.+uT)),p.y);float e=.004;float k=K(w),kx=K(w+vec2(e,0))-k,ky=K(w+vec2(0,e))-k;vec3 N=normalize(vec3(-kx*16.,-ky*7.,1.));float y0=.105+.004*sin(x*20.);
        float m=smoothstep(0.,.004,al-p.y)*smoothstep(0.,.005,x-sol)*smoothstep(0.,.005,sag-x)*step(y0,p.y);
        float dk=smoothstep(.006,.0,abs(fract((x-sol)/(sag-sol)*5.)-.5)*.2);vec3 b=vec3(.020,.017,.022)+vec3(.34,.27,.29)*pow(max(dot(N,normalize(vec3(-.55,-.35,.55))),0.),2.6)+vec3(.75,.27,.09)*pow(max(1.-abs(N.z),0.),1.1)*1.1*smoothstep(.0,.5,p.y);b*=1.-.35*dk;b*=.86+.14*h(floor(p*uB*.9));b+=vec3(.5,.18,.05)*exp(-abs(al-p.y)*60.)*.5;c=mix(c,b,m);
        float sr=smoothstep(.0135,.0115,abs(p.y-.098-.012*pow(x-.5,2.)*4.));float g=sqrt(max(1.-pow((p.y-.098-.012*pow(x-.5,2.)*4.)/.0135,2.),0.));c=mix(c,vec3(.16,.10,.06)*(.35+g)+vec3(.05)*n(vec2(x*8.,p.y*300.)),sr);
        for(int i=0;i<6;i++){float X=sol+(sag-sol)*(float(i)+.0)/5.;float r=smoothstep(.0075,.005,abs(x-X))*smoothstep(.021,.018,abs(p.y-.099));c=mix(c,vec3(.42,.33,.22)*(.6+.5*sin(p.y*900.)),r);}
        for(int i=0;i<2;i++){float X=i==0?mix(sol,-.1,(p.y-al)*2.6):mix(sag,1.12,(p.y-al)*2.6);float r=smoothstep(.0052,.0032,abs(x-X))*step(al-.004,p.y);c=mix(c,vec3(.07,.05,.04),r);}
        o=vec4(c+(h(gl_FragCoord.xy+uT)-.5)*.015,1.);}`);
    const h=atob(BOGA.v),A=new Uint8Array(h.length);for(let i=0;i<h.length;i++)A[i]=h.charCodeAt(i);const n=BOGA.n;let k=n*9;k+=k%2;this.va=g.createVertexArray();g.bindVertexArray(this.va);const bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,A,g.STATIC_DRAW);
    g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.SHORT,true,0,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.BYTE,true,0,n*6);g.enableVertexAttribArray(2);g.vertexAttribPointer(2,2,g.UNSIGNED_SHORT,true,0,k);
    const ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,A.slice(k+n*4),g.STATIC_DRAW);this.bos=g.createVertexArray();this.D={}}
  async yukle(...ad){if(!this.iyi)return;await Promise.all(ad.map(async a=>{if(this.D[a])return;try{const i=await GL.yuk('minotor/'+a+'.webp');this.D[a]=GL.doku(this.g,i,{tekrar:!a.startsWith('boga'),mip:1})}catch(e){console.warn(e.message)}}))}
  boyut(w,h,d){if(!this.iyi)return;this.w=w;this.h=h;const W=Math.round(w*d),H=Math.round(h*d);if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H}}
  bagla(p,L){const g=this.g;L.forEach(([u,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t||null);g.uniform1i(p.u[u],i)})}
  temiz(){const g=this.g;g.viewport(0,0,this.c.width,this.c.height);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)}
  /* b: {y,x dönüş, s boy, o [x,y], isik [x,y,z], renk, j, jr, k} */
  bas(b){const g=this.g,p=this.B;if(!this.D.boga_r)return;g.enable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(p.p);g.bindVertexArray(this.va);const u=p.u;g.uniform2f(u.uB,this.w,this.h);g.uniform2f(u.uO,...b.o);g.uniform1f(u.uY,b.y);g.uniform1f(u.uX,b.x);g.uniform1f(u.uS,b.s);g.uniform1f(u.uZ,b.z||3);g.uniform3f(u.uI,...b.isik);g.uniform3f(u.uIr,...b.renk);g.uniform3f(u.uJ,...(b.j||[0,0,9]));g.uniform3f(u.uJr,...(b.jr||[0,0,0]));g.uniform1f(u.uK,b.k??1);g.uniform1f(u.uG,b.g||0);
    this.bagla(p,[['uD',this.D.boga_r],['uN',this.D.boga_n],['uR',this.D.boga_a]]);g.drawElements(g.TRIANGLES,BOGA.i,g.UNSIGNED_SHORT,0);g.disable(g.DEPTH_TEST);g.disable(g.BLEND)}
  harita(N,A){const g=this.g;this.N=N;this.D.h=this.D.h||g.createTexture();g.bindTexture(g.TEXTURE_2D,this.D.h);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,N,N,0,g.RED,g.UNSIGNED_BYTE,A);g.pixelStorei(g.UNPACK_ALIGNMENT,4);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)}
  ip(cv){const g=this.g;if(!this.D.ip)this.D.ip=GL.doku(g,cv,{mip:1});else{g.bindTexture(g.TEXTURE_2D,this.D.ip);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cv);g.generateMipmap(g.TEXTURE_2D)}}
  yelken(t){const g=this.g,p=this.Y,i=this.deniz;if(!i)return;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(p.p);g.bindVertexArray(this.bos);this.bagla(p,[['uD',i.t]]);g.uniform2f(p.u.uB,this.w,this.h);g.uniform2f(p.u.uI,i.w,i.h);g.uniform1f(p.u.uT,t);g.drawArrays(g.TRIANGLES,0,3)}
  labirent(s){const g=this.g,p=this.L,u=p.u;g.viewport(0,0,this.c.width,this.c.height);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(p.p);g.bindVertexArray(this.bos);this.bagla(p,[['uH',this.D.h],['uD',this.D.duvar],['uDn',this.D.duvar_n],['uY',this.D.yer],['uYn',this.D.yer_n],['uI',this.D.ip]]);
    g.uniform2f(u.uB,this.w,this.h);g.uniform2f(u.uP,s.x,s.z);g.uniform2f(u.uK,...s.kapi);g.uniform1f(u.uA,s.a);g.uniform1f(u.uBas,s.bas||0);g.uniform1f(u.uT,s.t);g.uniform1f(u.uFn,s.fener);g.uniform1f(u.uKor,s.kor||0);g.uniform1f(u.uN,this.N);g.uniform1f(u.uKan,s.kan||0);g.uniform1f(u.uGun,s.gun??1);g.uniform1f(u.uTi,1);g.drawArrays(g.TRIANGLES,0,3)}
}
