/* Antilop: gerçek kanyon fotoğrafının içinde kum, toz akışkanı ve ışık sütunu.
   Fotoğraf uzayı: x 0..1, y 0..1 (aşağı); hesaplar P=(x, y*OR) ile eşit ölçekli. Işık yalnız tozun olduğu yerde görünür. */
'use strict';
const OR=1.5025,Y0=.052,Y1=.93,
  /* ışığın yolu: tepedeki yarıktan yerdeki parlak lekeye */
  HZ={u(x,y){const s=(y-Y0)/(Y1-Y0);return(x-(.409-.126*s))/(.034+.083*s)},ic(x,y){const u=Math.abs(this.u(x,y));return y<Y0-.02||y>Y1+.02||u>1?0:u<.7?1:(1-u)/.3}};
const HG=`float hs(float y){return (y-${Y0})/${(Y1-Y0).toFixed(3)};}
float hu(vec2 q){float s=hs(q.y);return (q.x-(.409-.126*s))/(.034+.083*s);}
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float huz(vec2 q,float t){float u=hu(q),s=hs(q.y),a=abs(u);
  float k=smoothstep(1.02,.55,a);float c=.34+.42*gu(vec2(u*2.3+3.,t*.05))+.44*gu(vec2(u*6.5+9.,t*.08))+.24*gu(vec2(u*17.,t*.06));
  float son=.018*sqrt(max(0.,1.-u*u))+.004*sin(u*9.);return k*c*smoothstep(-.035,.05,s)*(1.-smoothstep(${(Y1-.012).toFixed(3)}+son,${(Y1+.006).toFixed(3)}+son,q.y));}
`;
class Isik{
  constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false});this.t=0;this.isi=0;this.S=[];this.N=9000;this.n=0;
    const f=k=>new Float32Array(this.N*k);this.p=f(3);this.h=f(2);this.e=f(4);/* e: sınır hız, boy, faz, tür */this.y=f(2);/* yaş, uçuş */this.at=[];this.sirad=0}
  async yukle(){const g=this.g;if(!g)return;const [f,d]=await Promise.all(['sahne','derin'].map(n=>GL.yuk('antilop/'+n+'.avif')));
    if(!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'))){this.g=null;return}
    this.f=GL.doku(g,f,{mip:1});this.d=GL.doku(g,d);const T='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}',P=s=>GL.prog(g,T,s);
    /* simülasyon dokuları: satır 0 = fotoğrafın üstü */
    this.dk=(w,h,mip)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,mip?6:1,g.RGBA16F,w,h);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);const b=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,b);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);return{t,b,w,h}};
    const w=112,h=168,W=224,H=336;this.v=[this.dk(w,h),this.dk(w,h)];this.bs=[this.dk(w,h),this.dk(w,h)];this.dv=this.dk(w,h);this.k=[this.dk(W,H),this.dk(W,H)];this.l=this.dk(128,192,1);
    if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE){this.g=null;return}
    const SP='uniform vec4 A[10],B[10];uniform int n;const vec2 O=vec2(1.,'+OR+');';
    this.P={
     hiz:P(`in vec2 v;uniform sampler2D a,k;uniform float dt,t;${SP}${HG}out vec4 o;void main(){vec2 u=texture(a,v-dt*texture(a,v).xy/O).xy;float d=texture(k,v).x;u*=exp(-dt*.75);
       u.y+=dt*min(d,2.5)*.17;vec2 q=v*O;float e=.012;/* sahte dönüşler: toz kıvrıla kıvrıla iner */
       vec2 r=vec2(gu(q*7.+vec2(0,-t*.35)),gu(q*7.+vec2(31.,-t*.3)))-.5,r2=vec2(gu(q*19.+vec2(5.,-t*.8)),gu(q*19.+vec2(47.,-t*.7)))-.5;u+=dt*min(d,1.6)*(r*.55+r2*.5);
       u.x+=dt*.010*sin(t*.23);for(int i=0;i<n;i++){vec2 m=q-A[i].xy;float g=exp(-dot(m,m)/(A[i].z*A[i].z));u=mix(u,B[i].xy,min(1.,g*B[i].z));}
       u*=smoothstep(0.,.03,v.x)*smoothstep(0.,.03,1.-v.x);if(v.y>.93)u.y=min(u.y,.25*(1.-v.y));o=vec4(u,0.,1.);}`),
     dv:P(`in vec2 v;uniform sampler2D a;uniform vec2 e;out vec4 o;void main(){o=vec4(.5*(texture(a,v+vec2(e.x,0)).x-texture(a,v-vec2(e.x,0)).x+texture(a,v+vec2(0,e.y)).y-texture(a,v-vec2(0,e.y)).y),0.,0.,1.);}`),
     bs:P(`in vec2 v;uniform sampler2D a,k;uniform vec2 e;out vec4 o;void main(){o=vec4(.25*(texture(a,v+vec2(e.x,0)).x+texture(a,v-vec2(e.x,0)).x+texture(a,v+vec2(0,e.y)).x+texture(a,v-vec2(0,e.y)).x-texture(k,v).x),0.,0.,1.);}`),
     ck:P(`in vec2 v;uniform sampler2D a,k;uniform vec2 e;out vec4 o;void main(){vec2 u=texture(a,v).xy-.5*vec2(texture(k,v+vec2(e.x,0)).x-texture(k,v-vec2(e.x,0)).x,texture(k,v+vec2(0,e.y)).x-texture(k,v-vec2(0,e.y)).x);o=vec4(u,0.,1.);}`),
     /* x: asılı toz, y: ağır kum perdesi */
     toz:P(`in vec2 v;uniform sampler2D a,k;uniform float dt;${SP}out vec4 o;void main(){vec2 u=texture(a,v).xy,q=v*O;
       float x=texture(k,v-dt*(u+vec2(0,.022))/O).x,y=texture(k,v-dt*(u*.8+vec2(0,.20))/O).y;x*=exp(-dt*.085);y*=exp(-dt*.42);
       for(int i=0;i<n;i++){vec2 m=q-A[i].xy;float g=exp(-dot(m,m)/(A[i].z*A[i].z))*dt;x+=g*A[i].w;y+=g*B[i].w;}
       float s=smoothstep(.925,.975,v.y);x*=1.-s*dt*2.;y*=1.-s*dt*7.;o=vec4(min(x,3.),min(y,3.),0.,1.);}`),
     /* tozun yakaladığı ışık: bulanık hâli duvarları aydınlatır */
     is:P(`in vec2 v;uniform sampler2D k;uniform float t;${HG}out vec4 o;void main(){vec2 d=texture(k,v).xy;float a=1.-exp(-(d.x*.95+d.y*1.1));o=vec4(a*huz(v,t),a,0.,1.);}`),
     son:P(`in vec2 v;uniform sampler2D f,d,k,l;uniform vec4 r;/* fotoğrafın ekrandaki yeri: x,y,w,h (0..1) */uniform float t,isi,gz;uniform vec3 zemin;${HG}out vec4 o;
       vec3 gn(vec2 q,float l0){return vec3(textureLod(l,q,l0).x);}
       void main(){vec2 e=vec2(v.x,1.-v.y),q=(e-r.xy)/r.zw;vec2 q0=q;float dr=texture(d,clamp(q,0.,1.)).x;
        /* çok hafif kamera salınımı: yakın duvar uzağa göre kayar */
        vec2 sal=vec2(sin(t*.31),.5*sin(t*.23+1.))*.0042*gz;q+=sal*(.55-dr);
        vec3 c=texture(f,clamp(q,vec2(.002),vec2(.998))).rgb;c*=c;
        vec2 h=vec2(.012,.008);float ly=dot(textureLod(f,q+vec2(0,h.y),3.).rgb-textureLod(f,q-vec2(0,h.y),3.).rgb,vec3(.33)),lx=dot(textureLod(f,q+vec2(h.x,0),3.).rgb-textureLod(f,q-vec2(h.x,0),3.).rgb,vec3(.33));
        vec2 kt=clamp(texture(k,q).xy,0.,3.);
        /* huzme görünene dek kanyon loş ve biraz serin; toz ışığı dağıttıkça duvarlar kızarır */
        float mx=max(c.r,max(c.g,c.b)),yer=smoothstep(.62,.95,min(c.g,c.b)*1.5);
        vec3 los=mix(c*vec3(.53,.53,.60),c,max(yer,smoothstep(.5,.9,mx)*.35));
        float yk=textureLod(l,q,2.).x,ot=textureLod(l,q,3.5).x+textureLod(l,q+vec2(.06,0),4.).x+textureLod(l,q-vec2(.06,0),4.).x,uz=textureLod(l,vec2(mix(q.x,.35,.35),q.y),5.).x;
        float eks=.409-.126*hs(q.y),yn=sign(eks-q.x);float bak=clamp(.5+yn*lx*5.5-ly*2.,.12,1.5);
        float ykn=exp(-abs(dr-.56)*1.6);
        float gel=(yk*.40+ot*.70+uz*1.35)*mix(.7,1.25,ykn)*bak;
        vec3 al=c/(mx*.62+.20);/* taşın kendi rengi */
        vec3 r0=los*(1.+isi*vec3(1.05,.66,.52))+al*vec3(1.,.56,.38)*gel*.60+los*vec3(1.6,.9,.62)*gel*.9;
        /* toz: huzmenin dışında soluk pus, içinde ışık */
        float ip=.62+.76*gu(vec2(q.x*95.,q.y*7.-t*.55))*gu(vec2(q.x*37.+4.,q.y*4.-t*.36)+2.);
        float top=1.-exp(-(kt.x*.62+kt.y*.85*ip));
        r0=mix(r0,r0*.62+vec3(.20,.105,.075)*(.5+isi),top*.42);
        float H=huz(q,t),s=hs(q.y);float ek=.010+.028*isi;
        vec2 w0=vec2(gu(vec2(q.x*8.,q.y*8.-t*.16)),gu(vec2(q.x*8.+9.,q.y*8.-t*.13)));float tl=gu(vec2(q.x*16.,q.y*13.-t*.30)+w0*3.4)*.6+gu(vec2(q.x*38.,q.y*24.-t*.7)+w0*6.)*.4;float D=1.-exp(-(kt.x*.80+kt.y*1.05*ip)*(.28+1.45*tl));
        vec3 rn=mix(vec3(1.,.93,.80),vec3(1.,.82,.64),smoothstep(0.,1.,s));
        vec3 ls=rn*H*(ek+D*mix(1.75,1.35,s))+vec3(1.,.62,.42)*yk*.10;
        r0+=ls*1.02;/* yerdeki leke de parlar */
        r0+=vec3(1.,.78,.58)*exp(-pow(length((q-vec2(.285,.925))*vec2(1.,2.6))/.17,2.))*.20*(.35+isi);
        r0=1.-exp(-r0*1.18);r0=pow(r0,vec3(.5));r0=mix(r0,r0*r0*(3.-2.*r0),.30);
        /* alt: kanyonun kumu yazının zeminine karışır */
        float al2=smoothstep(.925,1.012,q0.y+.016*(gu(vec2(q0.x*5.,2.))-.5));vec3 ku=zemin+(h1(floor(gl_FragCoord.xy*.6))-.5)*.010;o=vec4(mix(r0,ku,al2)+(h1(gl_FragCoord.xy)-.5)*.008,1.);}`),
     /* kum taneleri: hızı yönünde uzayan küçük izler */
     tane:GL.prog(g,`layout(location=0)in vec3 p;layout(location=1)in vec2 h;layout(location=2)in vec4 e;layout(location=3)in vec2 y;uniform vec4 r;uniform vec2 en;uniform float t,oz;uniform sampler2D d;out vec2 c;out vec3 rk;out vec2 al;${HG}
       void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vec2 q=vec2(p.x,p.y/${OR});float pw=r.z*en.x;float z=p.z;/* 1 huzmenin derinliği, büyüdükçe yakın */
        vec2 hz=h*pw*.011*z;float L=length(hz);vec2 yn=L>.01?hz/L:vec2(0,1);L=min(L,pw*.032*z);float b=max(e.y*pw*.00165*z,.42*oz);float bl=1.+max(0.,z-1.4)*.8;b*=bl;
        vec2 m=(q*r.zw+r.xy)*en;vec2 s=m+yn*k.y*(b*1.5+L)+vec2(-yn.y,yn.x)*k.x*b*1.5;gl_Position=vec4(s/en*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);c=k;
        float H=huz(q,t)*smoothstep(1.9,1.2,z);float pr=.5+.5*sin(e.z*40.+t*(5.+e.z*9.));pr=pow(pr,6.);
        float uc=1.-smoothstep(y.y*.7,y.y+.5,y.x);float om=smoothstep(0.,.03,y.x)*e.w*(1.+uc*1.6);float inc=(b*1.5)/(b*1.5+L*.6);
        float us=smoothstep(.985,.95,q.y);al=vec2(om*us*inc/(bl*mix(1.,.7,uc))*.95,om*us*inc*(H*1.15*(.55+2.2*pr)));
        rk=mix(vec3(1.,.90,.74),vec3(1.,.97,.90),pr);if(y.x<0.)gl_Position=vec4(2.,2.,2.,1.);}`,
       `in vec2 c;in vec3 rk;in vec2 al;out vec4 o;void main(){float r=dot(c,c);float s=exp(-r*3.2)-.04;if(s<0.)discard;float a=al.x*s*.8;vec3 dim=vec3(.66,.40,.29);float L=al.y*s;o=vec4(dim*a*(1.-min(L,1.))+rk*L,min(1.,a*.9+L*.35));}`)};
    const b=this.b=[this.p,this.h,this.e,this.y].map((x,i)=>{const q=g.createBuffer();return q});this.va=g.createVertexArray();g.bindVertexArray(this.va);[3,2,4,2].forEach((k,i)=>{g.bindBuffer(g.ARRAY_BUFFER,b[i]);g.bufferData(g.ARRAY_BUFFER,[this.p,this.h,this.e,this.y][i].byteLength,g.DYNAMIC_DRAW);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,k,g.FLOAT,false,0,0);g.vertexAttribDivisor(i,1)});g.bindVertexArray(null);this.bos=g.createVertexArray();this.y.fill(-1);for(let i=0;i<60;i++)this.zerre();this.hazir=true}
  /* fotoğraf ekranın üst kısmını doldurur, altta kum yazıya yer açar */
  yer(W,H){const h=Math.max(W*OR,H*.79),w=h/OR,y=-Math.max(0,Math.min(h*.115,h-H*.80));return this.r=[(W-w)*.36/W,y/H,w/W,h/H]}
  foto(x,y){const r=this.r;return[(x-r[0])/r[2],(y-r[1])/r[3]]}
  /* tek tane: fotoğraf uzayında (P) */
  ekle(x,y,vx,vy,z,vt,boy,om,uc){const i=this.sirad;this.sirad=(i+1)%this.N;this.p.set([x,y,z],i*3);this.h.set([vx,vy],i*2);this.e.set([vt,boy,R(),om],i*4);this.y.set([0,uc],i*2);return i}
  /* havada her zaman birkaç toz zerresi vardır: huzmeden geçerken tek tük parlar */
  zerre(){const s=R(),y=lerp(.12,.9,s);this.y[this.ekle((.409-.126*s)+(R()-.5)*(.1+.34*s),y*OR,(R()-.5)*.02,.01,1,.012+R()*.02,.55+R()*.5,.9,0)*2]=R()*4}
  /* bir avuç kum: ekranın altından, dokunulan yere doğru */
  savur(x,y,yan=0,guc=1){x=kis(x,.04,.96);y=kis(y,.10,.86);const s=(y-Y0)/(Y1-Y0),e=.409-.126*s,hx=lerp(x,e,.42)+yan*.05,T=[hx,(y-.03)*OR],O=[kis(lerp(x,.5,.35)+(R()-.5)*.08-yan*.25,.1,.9),1.13*OR];this.at.push({T,O,t:0,f:.52,g:guc,y:yan,n:0,s:R()*9});this.kac=(this.kac||0)+1}
  adim(dt){const S=this.S;S.length=0;this.t+=dt;
    for(const a of this.at){const t0=a.t;a.t+=dt;const q=kis(a.t/a.f),top=2500*a.g;/* avuç ilk 0,2 saniyede boşalır */
      if(a.n<top){const m=Math.min(top,Math.round(top*kis(a.t/.20)));for(;a.n<m;a.n++){const u=R(),ince=R()<.5,r=(R()+R()+R()-1.5)*.16,ry=(R()+R()+R()-1.65)*.42,f=a.f*(.86+.34*R()),tx=a.T[0]+r+a.y*.05*R(),ty=a.T[1]+ry+Math.abs(r)*.35,ox=a.O[0]+(R()-.5)*.05,oy=a.O[1]+(R()-.5)*.05;
        this.ekle(ox,oy,(tx-ox)/f,2*(ty-oy)/f,2.7+R()*.5,ince?.045+R()*.08:.15+R()*.20,ince?.5+R()*.4:.7+R()*R()*.9,1,f)}}
      if(a.t<a.f+.55){const e=1-(1-q)**2,x=lerp(a.O[0],a.T[0],q),y=lerp(a.O[1],a.T[1],e),w=q<1?1:1-(a.t-a.f)/.55,vx=(a.T[0]-a.O[0])/a.f*(1-q)*.7,vy=2*(a.T[1]-a.O[1])/a.f*(1-q)*.55;
        /* bulut: ortada bir topak, çevresinde dağılan birkaç küme */
        for(let i=0;i<4;i++){const g=a.s+i*2.1+a.t*3,d=.05*e,yy=[0,-.17,-.33,.13][i]*e,Y=y+yy+Math.sin(g*1.3)*d,sy=(Y/OR-Y0)/(Y1-Y0),X=lerp(x,.409-.126*sy,.6*e)+Math.cos(g)*d;if(Y<.07||Y>1.3)continue;S.push([X,Y,.028+.050*e*(i===2?.7:1),(q>.35?6.0:3.4)*w*a.g*(i?.6:1),vx+Math.cos(g+1)*.20*w*e,vy+Math.sin(g*1.7)*.16*w*e,.26,(q>.5?6.8:0)*w*a.g*(i?.7:1)])}}}
    this.at=this.at.filter(a=>a.t<1.4);
    /* taneler */
    const p=this.p,h=this.h,e=this.e,y=this.y,t=this.t;let ic=0,nn=0;const dr=Math.min(dt,.04);
    for(let i=0;i<this.N;i++){const j=i*2;if(y[j]<0)continue;y[j]+=dr;const a=y[j],f=y[j+1],k=i*3,m=i*4,vt=e[m];nn++;
      if(a<f){/* atış: yükselirken yavaşlar, kameradan uzaklaşır */const q=a/f;p[k]+=h[j]*dr*1;h[j+1]*=Math.max(0,1-dr/(Math.max(.02,f-a+dr)));p[k+1]+=h[j+1]*dr;p[k+2]+=(1-p[k+2])*(1-Math.exp(-dr*(4+9*q)));if(a+dr>=f){h[j]*=.12;h[j]+=(R()-.5)*.10;h[j+1]=(R()-.6)*.10}}
      else{const X=p[k],Y=p[k+1],s=vt<.14?1:.42,T=t*.5,ax=(Math.sin(Y*9+T*1.7+X*5)+.6*Math.sin(Y*21-T*2.3+X*13))*.030*s,ay=(Math.sin(X*11-T*1.3+Y*4)+.6*Math.sin(X*23+T*2.1+Y*9))*.022*s,kk=1-Math.exp(-dr*(vt<.14?3.2:1.9));h[j]+=(ax-h[j])*kk;h[j+1]+=(vt+ay-h[j+1])*kk;p[k]+=h[j]*dr;p[k+1]+=h[j+1]*dr;p[k+2]+=(1-p[k+2])*(1-Math.exp(-dr*3));
        const yq=p[k+1]/OR;if(yq>.905+e[m+2]*.055){p[k+1]-=h[j+1]*dr*.96;e[m+3]-=dr*1.3;if(e[m+3]<=0)y[j]=-1}else if(a>9){e[m+3]-=dr*.5;if(e[m+3]<=0)y[j]=-1}}
      if(e[m+1]>0)ic+=HZ.ic(p[k],p[k+1]/OR)}
    this.say=nn;if(nn<70&&R()<dt*6)this.zerre();const he=1-Math.exp(-ic/430);this.isi+=(he-this.isi)*(1-Math.exp(-dt*(he>this.isi?1.5:.22)))}
  sifirla(){const g=this.g;this.y.fill(-1);this.at=[];this.isi=0;g.clearColor(0,0,0,1);for(const q of[...this.v,...this.bs,...this.k,this.l]){g.bindFramebuffer(g.FRAMEBUFFER,q.b);g.clear(g.COLOR_BUFFER_BIT)}g.bindFramebuffer(g.FRAMEBUFFER,null);for(let i=0;i<60;i++)this.zerre()}
  _gec(P,h,b,u={}){const g=this.g;g.useProgram(P.p);g.bindFramebuffer(g.FRAMEBUFFER,h?h.b:null);if(h)g.viewport(0,0,h.w,h.h);let i=0;for(const k in b)if(P.u[k]){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,b[k]);g.uniform1i(P.u[k],i++)}for(const k in u)if(P.u[k]){const v=u[k];Array.isArray(v)?g['uniform'+v.length+'f'](P.u[k],...v):g.uniform1f(P.u[k],v)}g.drawArrays(g.TRIANGLES,0,3)}
  sim(dt){const g=this.g,P=this.P,e=[1/this.v[0].w,1/this.v[0].h],S=this.S.slice(0,10),A=new Float32Array(40),B=new Float32Array(40);S.forEach((s,i)=>{A.set(s.slice(0,4),i*4);B.set(s.slice(4),i*4)});g.disable(g.BLEND);g.bindVertexArray(this.bos);
    const sp=q=>{g.useProgram(q.p);g.uniform1i(q.u.n,S.length);g.uniform4fv(q.u.A,A);g.uniform4fv(q.u.B,B)},x=(k,P,b,u)=>{this._gec(P,this[k][1],b,u);this[k].reverse()};
    sp(P.hiz);x('v',P.hiz,{a:this.v[0].t,k:this.k[0].t},{dt,t:this.t});this._gec(P.dv,this.dv,{a:this.v[0].t},{e});for(let i=0;i<14;i++)x('bs',P.bs,{a:this.bs[0].t,k:this.dv.t},{e});x('v',P.ck,{a:this.v[0].t,k:this.bs[0].t},{e});
    sp(P.toz);x('k',P.toz,{a:this.v[0].t,k:this.k[0].t},{dt})}
  ciz(dt,W,H,durgun){const g=this.g;if(!this.hazir||!g||g.isContextLost())return;const c=this.c;if(dt>0){dt=Math.min(dt,.05);this.adim(dt);this.sim(dt)}const r=this.yer(W,H);g.disable(g.BLEND);g.bindVertexArray(this.bos);
    this._gec(this.P.is,this.l,{k:this.k[0].t},{t:this.t});g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.l.t);g.generateMipmap(g.TEXTURE_2D);
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,c.width,c.height);this._gec(this.P.son,null,{f:this.f,d:this.d,k:this.k[0].t,l:this.l.t},{r,t:this.t,isi:this.isi,gz:durgun?0:1,zemin:this.zemin});
    const P=this.P.tane;g.useProgram(P.p);g.bindVertexArray(this.va);[this.p,this.h,this.e,this.y].forEach((x,i)=>{g.bindBuffer(g.ARRAY_BUFFER,this.b[i]);g.bufferSubData(g.ARRAY_BUFFER,0,x)});g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform4f(P.u.r,...r);g.uniform2f(P.u.en,c.width,c.height);g.uniform1f(P.u.t,this.t);g.uniform1f(P.u.oz,c.width/W);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,this.N);g.bindVertexArray(null)}
}
Isik.prototype.zemin=[.976,.800,.722];
