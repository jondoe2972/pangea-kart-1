/* Terrakotta: boya pulları. Resim düzensiz parçalara bölünür; her parça kıvrılır, düşer, geri gelir ya da sabitlenir. */
'use strict';
class Pul{
  constructor(c,nx,ny,ek={}){this.c=c;const g=this.g=GL.ac(c,{alpha:true,antialias:true});if(!g)return;this.iyi=1;this.D={};
    /* tuğla düzeninde titretilmiş altıgenler */
    const r=[],V=[],MZ=[];const ti=(x,y)=>{const a=Math.sin(x*127.1+y*311.7)*43758.5453;return a-Math.floor(a)};
    const kos=(i,j)=>{/* çeyrek adımlı köşe ağı */const x=i/2,y=j,a=(ti(i,j)-.5)*.62,b=(ti(i+91,j+17)-.5)*.62;return[(x+a*.8)/nx,(y+b*.8+((i&1)^(j&1)?-.2:.2))/ny]};
    let id=0;for(let j=-1;j<ny+1;j++)for(let i=-1;i<nx+1;i++){const o=(j&1),x=2*i+o;const P=[kos(x,j),kos(x+1,j),kos(x+2,j),kos(x+2,j+1),kos(x+1,j+1),kos(x,j+1)];const mx=P.reduce((s,p)=>s+p[0],0)/6,my=P.reduce((s,p)=>s+p[1],0)/6;MZ.push([mx,my]);for(let k=0;k<6;k++){const a=P[k],b=P[(k+1)%6];V.push(mx,my,mx,my,id,0,a[0],a[1],mx,my,id,1,b[0],b[1],mx,my,id,1)}id++}
    this.n=id;this.mz=MZ;this.dv=new Float32Array(id*4);this.ks=V.length/6;this.TW=64;this.TH=Math.ceil(id/64);this.db=new Float32Array(this.TW*this.TH*4);
    this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);[[0,2,0],[1,2,8],[2,2,16]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,24,o)});g.bindVertexArray(null);
    this.dt=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.dt);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);
    const ORT=`float ka(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`;
    this.pp=GL.prog(g,`layout(location=0) in vec2 p;layout(location=1) in vec2 m;layout(location=2) in vec2 q;uniform highp sampler2D S;uniform float as,gol,geri;out vec2 v;out float k,wet,isik,arka,al,kk;${ORT}
     vec3 don(vec3 a,vec3 e,float t){return a*cos(t)+cross(e,a)*sin(t)+e*dot(e,a)*(1.-cos(t));}
     void main(){int i=int(q.x);vec4 s=texelFetch(S,ivec2(i%64,i/64),0);float r=ka(vec2(q.x,3.)),r2=ka(vec2(q.x,8.)),r3=ka(vec2(q.x,13.));k=q.y;v=p;kk=smoothstep(.01,.22,s.x+s.y*4.);wet=s.z;al=s.w;
      vec2 M=vec2(m.x*as,m.y),P=vec2(p.x*as,p.y);vec3 d=vec3(P-M,0.);float kv=s.x;
      vec3 e=normalize(vec3(cos(r*6.28),sin(r*6.28),.25*(r2-.5)));
      /* kıvrılma: kenarlar kalkar */
      float ac=kv*.75*(r3-.35)*2.;d=don(d,normalize(vec3(e.xy,0.)),ac);d.xy*=1.-.16*kv;d.z+=q.y*kv*.012;
      float t=s.y;vec3 N=don(vec3(0,0,1),normalize(vec3(e.xy,0.)),ac);
      if(t>0.){float w=(5.+7.*r2)*(r<.5?1.:-1.);d=don(d,e,w*t);N=don(N,e,w*t);M.x+=(r2-.5)*.34*t+.03*sin(t*7.+r*6.);M.y+=-.10*t*(r3-.2)+1.05*t*t;d*=1.+.35*min(t,1.)*(r3);}
      arka=N.z<0.?1.:0.;if(arka>.5)N=-N;isik=.62+.55*max(dot(N,normalize(vec3(-.45,-.6,.75))),0.);if(t<=0.&&kv<.02)isik=1.;
      vec3 X=vec3(M,0.)+d;float per=1./(1.-X.z*.9);vec2 c=vec2(.5*as,.5);X.xy=c+(X.xy-c)*per;
      if(gol>.5){X.xy+=vec2(.006,.010)*(kv+min(t*3.,2.));if(kv<.03&&t<=0.)X.xy=vec2(9.);}
      if(s.w<.002)X.xy=vec2(9.);
      gl_Position=vec4(X.x/as*2.-1.,1.-X.y*2.,0.,1.);}`,
     `in vec2 v;in float k,wet,isik,arka,al,kk;uniform sampler2D T;uniform vec4 K;uniform float gol,as,ku,arkaR;out vec4 o;${ORT}
     void main(){vec2 u=K.xy+v*K.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)discard;vec4 c=texture(T,u);if(c.a<.4)discard;float a=c.a*al;if(gol>.5){o=vec4(0,0,0,a*.42*smoothstep(1.,.55,k));return;}
      vec3 r=c.rgb/max(c.a,.001);if(arka>.5)r=mix(r*.35,vec3(.34,.20,.12),arkaR);r*=isik;r*=mix(1.,1.18,smoothstep(.90,1.,k)*ku*kk)*mix(1.,.8,smoothstep(.75,.88,k)*(1.-smoothstep(.88,.95,k))*ku*kk);
      if(wet>.01){float n=ka(floor(v*vec2(as,1.)*520.));r=mix(r,r*r*1.05+.02,wet*.35);r+=wet*.11*step(.985,n);}
      o=vec4(r*a,a);}`);
    this.tp=GL.prog(g,GL.tam,`in vec2 v;uniform sampler2D T,N,M;uniform float as;uniform vec2 px;uniform float ac;out vec4 o;${ORT}
     float y(vec2 u){return texture(M,u).r;}
     void main(){vec2 u=vec2(v.x,1.-v.y);vec2 q=vec2(u.x*as,u.y)*2.1;vec3 d=texture(T,q).rgb,nn=texture(N,q).xyz*2.-1.;float l=dot(d,vec3(.33));float m=y(u);float h=m*1.5+(l-.22)*1.1+(texture(T,q*3.1).g-.2)*.5-.5;float a=smoothstep(.0,.07,h);
      vec2 e=px*2.2;vec2 G=vec2(y(u+vec2(e.x,0))-y(u-vec2(e.x,0)),y(u+vec2(0,e.y))-y(u-vec2(0,e.y)));vec3 n=normalize(vec3(nn.xy*vec2(1.,-1.)*.9-G*2.4,.8));float is=max(dot(n,normalize(vec3(-.5,-.62,.65))),0.);vec3 c=pow(d,vec3(1.05))*(.38+1.35*is)*vec3(1.10,.98,.86);c*=.75+.35*smoothstep(.0,.5,h);
      /* kenar gölgesi */
      float g=0.;for(int i=1;i<=4;i++){g=max(g,smoothstep(.45,.62,y(u-vec2(.004,.006)*float(i)))*(1.-float(i)*.2));}g*=(1.-a)*.55;
      o=vec4(c*a,a+(1.-a)*g);}`);
    g.clearColor(0,0,0,0)}
  resim(ad,kaynak,o={}){this.D[ad]&&g_sil(this.g,this.D[ad].t);this.D[ad]={t:GL.doku(this.g,kaynak,o),w:kaynak.width||kaynak.naturalWidth,h:kaynak.height||kaynak.naturalHeight}}
  boy(w,h,d){const W=Math.round(w*d),H=Math.round(h*d);if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H}}
  temiz(){const g=this.g;g.viewport(0,0,this.c.width,this.c.height);g.clear(g.COLOR_BUFFER_BIT)}
  /* k: dokunun ekrana düşen dilimi [u0,v0,genişlik,yükseklik] */
  pullar(ad,k,o={}){const g=this.g,p=this.pp,D=this.D[ad];if(!D||g.isContextLost())return;this.db.set(this.dv);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.dt);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,this.TW,this.TH,0,g.RGBA,g.FLOAT,this.db);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,D.t);
    g.useProgram(p.p);g.uniform1i(p.u.S,1);g.uniform1i(p.u.T,0);g.uniform4f(p.u.K,...k);g.uniform1f(p.u.as,this.c.width/this.c.height);g.uniform1f(p.u.ku,o.kenar??1);g.uniform1f(p.u.arkaR,o.arka??1);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(this.va);for(const s of[1,0]){g.uniform1f(p.u.gol,s);g.drawArrays(g.TRIANGLES,0,this.ks)}g.bindVertexArray(null)}
  toprak(mk,mw,mh){const g=this.g,p=this.tp;if(!this.mt){this.mt=GL.doku(g,null)}g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,this.mt);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,mw,mh,0,g.RED,g.UNSIGNED_BYTE,mk);g.pixelStorei(g.UNPACK_ALIGNMENT,4);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.D.top.t);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.D.topn.t);g.useProgram(p.p);g.uniform1i(p.u.T,0);g.uniform1i(p.u.N,1);g.uniform1i(p.u.M,2);g.uniform1f(p.u.as,this.c.width/this.c.height);g.uniform2f(p.u.px,1/mw,1/mh);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(null);g.drawArrays(g.TRIANGLES,0,3);g.activeTexture(g.TEXTURE0)}
}
const g_sil=(g,t)=>g.deleteTexture(t);
/* cıva: ışığı yansıtan akan metal */
class Civa{constructor(c,zem){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;this.iyi=1;if(zem)GL.doku(g,zem,{tekrar:1,mip:1});this.d=new Float32Array(24);this.di=0;
  this.p=GL.prog(g,GL.tam,`in vec2 v;uniform sampler2D Z;uniform float t,as;uniform vec3 D[8];out vec4 o;
   float ka(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(ka(i),ka(i+vec2(1,0)),f.x),mix(ka(i+vec2(0,1)),ka(i+vec2(1,1)),f.x),f.y);}
   float yk(vec2 p){vec2 q=p+vec2(gu(p*1.3+vec2(0,-t*.10)),gu(p*1.3+vec2(5.2,-t*.12)))*1.1;float h=gu(q*1.6+vec2(0.,-t*.22))*.7+gu(q*3.1+vec2(3.,-t*.30))*.24+gu(q*6.5-vec2(0,t*.4))*.05;for(int i=0;i<8;i++){vec3 d=D[i];float u=distance(p,d.xy),y=d.z;if(y<4.)h+=.16*sin(u*34.-y*9.)*exp(-u*4.2-y*1.3)*smoothstep(y*.42+.05,y*.42-.12,u);}return h;}
   float kiyi(vec2 p,out float s){float a=.30+.20*sin(p.y*2.1+.6)+.13*sin(p.y*5.3+1.)+.05*sin(p.y*11.),b=as-.02+.10*sin(p.y*2.7+2.)-.16*smoothstep(.35,.0,abs(p.y-.62))+.05*sin(p.y*8.);s=min(p.x-a+.26,b-p.x+.02);float ada=length((p-vec2(as*.60,.34))*vec2(1.,1.5))-.10-.03*sin(atan(p.y-.34,p.x-as*.6)*3.);return min(s,ada);}
   vec3 cev(vec3 r){float y=r.y*.5+.5;vec3 c=mix(vec3(.012,.012,.018),vec3(.10,.09,.12),smoothstep(.3,1.,y));/* kandiller */for(int i=0;i<7;i++){float a=float(i)*.9+.35;vec3 l=normalize(vec3(sin(a)*.95,.55+.18*sin(a*3.1),cos(a)*.55+.25));float d=max(dot(r,l),0.);c+=vec3(1.,.52,.17)*(pow(d,420.)*9.+pow(d,46.)*.42);}c+=vec3(.35,.42,.52)*pow(max(dot(r,normalize(vec3(-.3,.5,.85))),0.),9.)*.55;return c;}
   void main(){vec2 p=vec2(v.x*as,1.-v.y);float s;float k=kiyi(p,s);float e=.006;float h=yk(p),hx=yk(p+vec2(e,0)),hy=yk(p+vec2(0,e));float ke=smoothstep(.075,.0,k);vec2 kg;{float q;kg=vec2(kiyi(p+vec2(e,0),q)-k,kiyi(p+vec2(0,e),q)-k)/e;}
    vec3 n=normalize(vec3(-(hx-h)/e*.62-kg.x*ke*1.7,-(hy-h)/e*.62-kg.y*ke*1.7,1.));vec3 V=normalize(vec3((p-vec2(as*.5,.5))*.55,-1.));vec3 r=reflect(V,n);r=vec3(r.x,-r.y,r.z);vec3 c=cev(r)*1.15+vec3(.02,.022,.03);c*=mix(1.,.55,ke*.6);
    /* taş zemin */
    vec3 zr=texture(Z,p*1.9).rgb;float zl=dot(zr,vec3(.33)),zx=dot(texture(Z,p*1.9+vec2(.004)).rgb,vec3(.33));vec3 z=pow(zr,vec3(2.1))*vec3(.95,.72,.55)*(.55+max(0.,(zl-zx))*5.)*1.35;z*=.55+.6*smoothstep(-.25,.0,k);z+=vec3(1.,.5,.18)*.03*smoothstep(.14,.0,-k)*(.6+.4*sin(t*2.+p.y*9.));z*=1.-.75*smoothstep(-.035,.0,k);
    c=mix(z,c,smoothstep(-.002,.003,k));c=c/(c+.55)*1.42;o=vec4(pow(c,vec3(1./2.1)),1.);}`)}
 dok(x,y){this.d.set([x,y,0],this.di*3);this.di=(this.di+1)%8}
 boy(w,h,d){this.c.width=Math.round(w*d);this.c.height=Math.round(h*d)}
 ciz(t,dt){const g=this.g,p=this.p;for(let i=0;i<8;i++)this.d[i*3+2]+=dt;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(p.p);g.uniform1f(p.u.t,t);g.uniform1f(p.u.as,this.c.width/this.c.height);g.uniform3fv(p.u.D,this.d);g.drawArrays(g.TRIANGLES,0,3)}}
