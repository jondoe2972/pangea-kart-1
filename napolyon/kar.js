/* Rusya seferi sahnesi: fotoğraf gökyüzü, gerçek kar ve çayır dokusu, üç boyutlu modelden çizilmiş yürüyen askerler.
   Yer düzdür; kamera 24 m yüksekte ileri bakar. Bütün uzunluklar metredir. */
'use strict';
class Sefer{
 constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,antialias:false});this.n=0}
 async yukle(){const g=this.g,A='napolyon/',al=f=>new Promise((o,h)=>{const i=new Image;i.onload=()=>o(i);i.onerror=h;i.src=A+f+'.webp'});
  const[g1,g2,k,o,as]=await Promise.all(['gok1','gok2','kar','ot','asker'].map(al));
  const T={tekrar:1,mip:1};this.d=[GL.doku(g,g1),GL.doku(g,g2),GL.doku(g,k,T),GL.doku(g,o,T),GL.doku(g,as,{alfa:1,mip:1})];
  const V='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
  const O=`uniform vec2 en;uniform float F,hy,ya,yol,t,kis,sis,yan,dal,gen;uniform sampler2D g1,g2;
   const float CH=24.;
   float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
   float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
   float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.)+.15*gur(q*4.1+3.)+.08*gur(q*8.3+1.);}
   float orta(float z){return -5.+z*.085+7.*sin((z-30.)*.0105)*smoothstep(20.,240.,z);}
   vec2 gk(vec2 px){return vec2(clamp(ya+(px.x-en.x*.5)/F*.6366/1.,.002,.998),1.-(hy-px.y)/F*1.68);}
   vec3 gok(vec2 px){vec2 u=gk(px);u.y=min(u.y,.998);vec3 a=texture(g1,u).rgb,b=texture(g2,u).rgb;
     float l=dot(b,vec3(.3,.59,.11));b=mix(b,vec3(l)*vec3(.985,1.01,1.045),.45)*mix(1.34,1.22,dal);
     vec3 c=mix(a*1.03,b,kis);
     /* yanan kentin kızıllığı ve dumanı */
     if(yan>0.){float dx=(px.x-en.x*.60)/en.x,dy=max(0.,(hy-px.y)/en.x);float du=bul(vec2(dx*5.-dy*2.6-t*.05,dy*6.-t*.10));
       float s=exp(-pow((dx-dy*.75)/(.11+dy*.62),2.))*exp(-dy*1.7)*smoothstep(.22,.62,du+.22*exp(-dy*5.));
       c=mix(c,vec3(.33,.25,.23)+vec3(.55,.20,.03)*exp(-dy*7.),yan*clamp(s*1.05,0.,.93));
       c+=yan*vec3(1.,.42,.10)*exp(-dx*dx*24.-dy*8.)*(.48+.09*sin(t*3.1)+.07*sin(t*7.3));}
     return c;}
   vec3 pus(vec2 px){vec3 b=gok(vec2(px.x,hy-F*.035));return mix(b,vec3(.80,.825,.85),dal*.75);}`;
  this.y=GL.prog(g,V,`in vec2 v;out vec4 o;uniform sampler2D kt,ot;${O}
   void main(){vec2 px=v*en;vec3 c;
    if(px.y<hy){c=gok(px);float u=(hy-px.y)/F;c=mix(c,pus(px),dal*exp(-u*4.5)*.96+(1.-dal)*.35*exp(-u*30.));}
    else{float Z=F*CH/max(px.y-hy,.6),X=(px.x-en.x*.5)*Z/F;vec2 w=vec2(X,Z+yol);float far=smoothstep(60.,420.,Z);
     /* çayır */
     vec3 a=texture(ot,w*.043).rgb,a2=texture(ot,w*.0091+.3).rgb;float al=dot(a,vec3(.33)),al2=dot(a2,vec3(.33));
     float u=X-orta(Z),iz=1.-smoothstep(gen*.72,gen*1.25,abs(u)+3.*(bul(w*.11)-.5));
     vec3 cy=mix(vec3(.36,.35,.17),vec3(.60,.51,.27),smoothstep(.2,.75,bul(w*.021)))*(.50+1.65*al)*(.72+.95*al2);
     vec3 yl=vec3(.60,.50,.37)*(.62+1.05*al)*(.86+.3*bul(w*vec2(.9,.12)));
     vec3 yaz=mix(cy,yl,iz*.80);yaz*=mix(vec3(.92,.86,.80),vec3(1.18,1.03,.82),smoothstep(30.,330.,Z));
     /* kar: gerçek normal dokusu + rüzgârın yaptığı uzun sırtlar */
     vec3 n1=texture(kt,w*.058).rgb*2.-1.,n2=texture(kt,w.yx*.017+.4).rgb*2.-1.;
     float e=.8,yk=1.-smoothstep(40.,300.,Z);vec2 q=mat2(.90,.43,-.43,.90)*w*vec2(.034,.052)+.6*gur(w*.013);float s0=bul(q),sx=bul(q+vec2(e*.034,0.))-s0,sy=bul(q+vec2(0.,e*.052))-s0;
     float ez=iz*smoothstep(.0,.35,kis);
     vec2 sg=(n1.xy*(.55+1.1*ez)+n2.xy*.5)*mix(1.,.25,far)-vec2(sx,sy)*vec2(5.,6.)*(.12+.88*yk)*(1.-.5*ez);
     vec3 N=normalize(vec3(sg.x,1.,sg.y*1.0));float is=dot(N,normalize(vec3(.42,.34,.80)));
     float ay=clamp((is-.34)*1.5+.5,0.,1.);
     vec3 kr=mix(vec3(.56,.61,.68),vec3(.90,.905,.90),ay)*mix(1.,.96,far);
     float iy=smoothstep(.42,.70,gur(w*vec2(2.1,1.15)))*.6+smoothstep(.45,.75,gur(w*vec2(3.7,2.2)+9.))*.4;kr*=mix(vec3(1.),mix(vec3(.70,.70,.715),vec3(1.),iy),ez*mix(.85,.45,far));
     float tz=h1(floor(w*9.));kr+=smoothstep(.9965,1.,tz)*.22*(1.-far)*(1.-dal);
     float ort=smoothstep(-.12,.16,kis*1.32-.16-(1.-bul(w*.17))*.62-al*.32+.18*al2);
     c=mix(yaz,kr,ort);
     float D=mix(mix(1500.,900.,kis),210.,dal);float f=1.-exp(-pow(Z/D,1.25));f=max(f,smoothstep(hy+26.,hy,px.y)*.8);c=mix(c,pus(px),f);
     /* yerde savrulan kar */
     float r=bul(vec2(X*.030+t*.75+Z*.004,(Z+yol)*.055))*bul(vec2(X*.011+t*.42,(Z+yol)*.021+4.));c=mix(c,vec3(.93,.94,.955),smoothstep(.20,.46,r)*.62*dal*(1.-smoothstep(120.,420.,Z)));}
    o=vec4(c,1.);}`);
  /* askerler: a0 = (sıra metre, gidiş yanı, dönüş yanı, rasgele), a1 = (tür, evre, hız, rasgele2) */
  this.p=GL.prog(g,`layout(location=0)in vec4 a0;layout(location=1)in vec4 a1;out vec2 u;out vec4 k;out vec2 s;flat out float gl;${O}
   uniform float say,don,L,of,kay,ge,GO;
   void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);float d=step(a1.w,don),dn=smoothstep(0.,.07,abs(don-a1.w));
     float l=mod(a0.x+of,L),Z=26.+l;
     float w=mix(a0.y,a0.z*(.35+.65*gen/9.),d);float X=orta(Z)+w;
     /* azalanlar: önce geride kalır, sonra karda silinir */
     float ol=smoothstep(0.,.045,say-a0.w);
     float tur=mix(a1.x,3.+floor(fract(a1.w*57.)*2.99),d);float at=step(1.5,tur)*step(tur,2.5);
     float bo=1.+.10*(fract(a1.w*31.)-.5);float w2=.98*mix(1.,1.23,at)*bo,b2=2.667*mix(1.,1.23,at)*bo;
     float K=F/Z;vec2 ay=vec2(en.x*.5+X*K,hy+CH*K);vec2 p;
     if(ge<.5){p=ay+vec2((q.x*2.-1.)*w2*K,-(q.y-.115)*b2*K);}
     else{/* gölge: güneş karşıda, gölge bize doğru uzar */float bz=mix(2.5,1.5,kis)*(q.y-.115)*b2;float Zg=Z-bz*.86;float Xg=X-bz*.42+(q.x*2.-1.)*w2;p=vec2(en.x*.5+Xg*F/Zg,hy+CH*F/Zg);}
     float hz=mix(1.,.62,d);float ev=floor(fract(a1.y+t*.92*hz*a1.z+kay*hz*.55)*12.);
     if(d>.5&&fract(a1.w*19.)>.5)q.x=1.-q.x;u=vec2((ev+mix(.012,.988,q.x))/12.,(tur+mix(.995,.005,q.y))/6.);
     float f=1.-exp(-pow(Z/mix(mix(900.,560.,kis),165.,dal),1.25));k=vec4(pus(ay),f);s=vec2(ol*dn*smoothstep(0.,14.,l)*(1.-smoothstep(L*.86,L,l)),a1.w);gl=d;
     gl_Position=vec4(p/en*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);if(ol<=0.)gl_Position=vec4(9.);}`,
   `in vec2 u;in vec4 k;in vec2 s;flat in float gl;out vec4 o;uniform sampler2D as;uniform float ge,kis,dal;
   void main(){vec4 c=texture(as,u,-.4);if(ge>.5){float a=c.a*s.x*(1.-k.w)*mix(.50,.26,kis)*(1.-.75*dal);o=vec4(vec3(.09,.10,.15)*a,a);return;}
    vec3 r=c.rgb;r*=.82+.34*fract(s.y*13.);o=vec4(mix(r,k.rgb*c.a,k.w*.94),c.a)*s.x;}`);
  this.k=GL.prog(g,V,`in vec2 v;out vec4 o;${O}
   float tane(vec2 p,float b,float r,float es){vec2 i=floor(p),f=fract(p)-.5;float h=h1(i+b);vec2 c=(vec2(h,fract(h*47.3))-.5)*.62;vec2 d=f-c;d.x+=d.y*es;return step(1.-dal*.62,fract(h*91.7))*smoothstep(r,r*.25,length(d*vec2(1.,.8)))*(.55+.45*fract(h*13.));}
   void main(){vec2 p=v*vec2(en.x/en.y,1.);float a=0.;vec2 r=vec2(-t*.16,-t*.34);
    a+=tane(p*34.+r*22.+vec2(sin(t*.6+p.y*4.)*.5,0.),1.,.10,.18)*.55;
    a+=tane(p*21.+r*18.+vec2(sin(t*.5+p.y*3.)*.5,0.)+3.,2.,.12,.22)*.75;
    a+=tane(p*12.+r*13.+7.,3.,.13,.25)*.85;
    a+=tane(p*5.6+r*8.+11.,4.,.15,.28)*.55;
    float s=bul(vec2(p.x*1.6+t*.34,p.y*3.2-t*.10));float pu=smoothstep(.38,.85,s)*.34*dal*smoothstep(.10,.55,v.y);
    a=clamp(a*min(1.,dal*1.6),0.,.95);a=a+pu*(1.-a);o=vec4(vec3(.965,.97,.98)*a,a);}`);
  this.kur();return this}
 kur(){const g=this.g;let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647,L=this.L=560,P=[];
  /* gidiş: bölük bölük, sıra sıra. dönüş: dağınık ve seyrek */
  for(let b=0,z=0;z<L-11;b++){const bz=8.6+R()*2.2;for(let s=0;s<4;s++){if(R()<.05)continue;const x0=-16+s*8.4+(R()-.5)*1.1,atb=R()<.10;for(let i=0;i<(atb?3:7);i++)for(let j=0;j<(atb?3:8);j++){if(R()<.04)continue;
     const uz=z+i*(atb?2.9:1.22)+(R()-.5)*.36,ev=(b*.37+s*.21+i*.01)%1;P.push([Math.min(L-.1,uz),x0+j*(atb?2.2:.86)+(R()-.5)*.22,(R()+R()+R()-1.5)*8.5,R(),atb?2:(R()<.34?1:0),ev+(R()-.5)*.09,.96+R()*.08,R()])}}z+=bz+2.2}
  P.sort((a,b)=>b[0]-a[0]);this.n=P.length;const A=new Float32Array(P.length*8);P.forEach((p,i)=>A.set(p,i*8));this.l0=P.map(p=>p[0]);
  this.va=g.createVertexArray();this.bos=g.createVertexArray();g.bindVertexArray(this.va);this.vb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.vb);g.bufferData(g.ARRAY_BUFFER,A,g.STATIC_DRAW);for(const i of[0,1]){g.enableVertexAttribArray(i);g.vertexAttribDivisor(i,1)}g.bindVertexArray(null)}
 ciz(S,W,H){const g=this.g,c=this.c,o=c.width/W;if(!this.y||g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.DEPTH_TEST);
  const hy=H*.375*o,F=Math.max(W*1.74,H*.92)*o;
  const U=p=>{g.useProgram(p.p);const u=p.u,f=(n,v)=>u[n]&&g.uniform1f(u[n],v);u.en&&g.uniform2f(u.en,c.width,c.height);f('F',F);f('hy',hy);for(const k of['ya','yol','t','kis','yan','dal','gen','say','don','kay','of'])f(k,S[k]);f('L',this.L);['g1','g2','kt','ot','as'].forEach((n,i)=>{if(u[n]){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.d[i]);g.uniform1i(u[n],i)}});return u};
  g.disable(g.BLEND);U(this.y);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const u=U(this.p);g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,this.vb);
  /* uzaktan yakına: sıra kayınca iki parça hâlinde çizilir */
  const of=((S.of%this.L)+this.L)%this.L;g.uniform1f(u.of,of);let k=0,b=this.n;while(k<b){const m=(k+b)>>1;this.l0[m]+of>=this.L?k=m+1:b=m}
  const par=(i,n)=>{if(n<1)return;for(const a of[0,1])g.vertexAttribPointer(a,4,g.FLOAT,false,32,i*32+a*16);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n)};
  for(const ge of[1,0]){g.uniform1f(u.ge,ge);par(k,this.n-k);par(0,k)}
  if(S.dal>.01){U(this.k);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3)}g.bindVertexArray(null)}
}
