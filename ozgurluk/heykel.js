/* heykel.js: gerçek fotoğraftaki heykeli yaşlandırır. Doku: solda renkli fotoğraf (G×Y), sağda ve altta yarım boy haritalar:
   yüzey eğimi x, y · yeşillenme sırası · kenar uzaklığı · leke düzeltmesi. yas: 0 yepyeni bakır … 1 bugün */
'use strict';
class Heykel{
  constructor(c){this.c=c;this.D={}}
  kur(){const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g)return this.iyi=0;
    const p=this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',Heykel.fs);
    this.va=g.createVertexArray();this.gr=this.gurultu();this.iyi=g.getProgramParameter(p.p,g.LINK_STATUS)?1:0;return this.iyi}
  /* döşenen gürültü: R bulutsu (dört kat), G tek kat; 256 nokta = 16 birim */
  gurultu(){const g=this.g,N=256,b=new Uint8Array(N*N*4),h=(x,y,k)=>{const v=Math.sin(x*41.3+y*289.1+k*17.7)*43758.5453;return v-Math.floor(v)},
      gur=(x,y,p,k)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,c=y-j,u=a*a*(3-2*a),w=c*c*(3-2*c),z=(m,n)=>h((i+m)%p,(j+n)%p,k);return(z(0,0)*(1-u)+z(1,0)*u)*(1-w)+(z(0,1)*(1-u)+z(1,1)*u)*w};
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N*16,Y=y/N*16,o=(y*N+x)*4;b[o]=255*(.50*gur(X,Y,16,1)+.27*gur(X*2,Y*2,32,2)+.15*gur(X*4,Y*4,64,3)+.08*gur(X*8,Y*8,128,4));b[o+1]=255*gur(X,Y,16,5);b[o+3]=255}
    const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,N,N,0,g.RGBA,g.UNSIGNED_BYTE,b);g.generateMipmap(g.TEXTURE_2D);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);return t}
  /* dokuyu yükler; uzak sayfaların dokusu silinir */
  async yukle(ad,u){if(this.D[ad])return this.D[ad].s;const d=this.D[ad]={};return d.s=GL.yuk(u).then(i=>{const g=this.g;if(!g||g.isContextLost())return;d.W=i.naturalWidth*2/3;d.H=i.naturalHeight*2/3;d.t=GL.doku(g,i,{mip:1})}).catch(()=>{delete this.D[ad]})}
  sil(...kal){for(const k in this.D)if(!kal.includes(k)&&this.D[k].t){this.g.deleteTexture(this.D[k].t);delete this.D[k]}}
  /* yer: fotoğrafın ekrandaki yeri [x,y,en,boy] (css piksel) */
  ciz(o,m){const g=this.g,d=this.D[o.ad];if(!g||!d?.t||g.isContextLost())return 0;const u=this.P.u,f=(k,...v)=>u[k]&&g['uniform'+v.length+'f'](u[k],...v);
    g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,d.t);g.uniform1i(u.a,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.gr);g.uniform1i(u.gr,1);
    f('en',m.W,m.H);f('ab',d.W,d.H);f('yr',...o.yer);f('y',o.yas);f('t',o.t||0);f('isik',...(o.isik||[.35,.6]));f('g1',...o.g1);f('g2',...o.g2);f('bl',o.bulut??.5);f('eg',o.egik??.42);f('sl',o.sal||0);f('sc',o.sac||0);f('fon',o.fon||0);f('alt',o.alt||0);f('am',...(o.am||[1,.62,.20]));f('rx',o.rx||0);f('ry',o.ry??1);
    g.drawArrays(g.TRIANGLES,0,3);return 1}
}
Heykel.fs=`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec2 en,ab,isik;uniform vec4 yr;uniform float y,t,bl,eg,sl,sc,fon,alt,rx,ry;uniform vec3 g1,g2,am;
uniform sampler2D gr;
float bul(vec2 q){return texture(gr,q*.0625).r;}float gur(vec2 q){return texture(gr,q*.0625).g;}
vec3 lin(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}
vec3 srg(vec3 c){c=max(c,0.);return max(1.055*pow(c,vec3(.416666667))-.055,0.);}
/* yarım boy harita: hangi kutu */
float kar(vec2 k,vec2 q){vec2 w=ab*.5;return texture(a,(k*w+clamp(q*w,vec2(2.),w-2.))/(ab*1.5)).r;}
vec3 ren(vec2 q){return texture(a,clamp(q*ab,vec2(2.),ab-2.)/(ab*1.5)).rgb;}
/* metalin yansıttığı çevre: üstte bulutlu gök, ufukta aydınlık, altta deniz ve kara */
vec3 cevre(vec3 r,float p){float az=atan(r.x,r.z),b=bul(vec2(az*1.5+t*.03,r.y*2.1+t*.012)),h=r.y+.07*(b-.5),bu=smoothstep(.30,.70,bul(vec2(az*1.1-t*.02+5.,r.y*1.6+3.)));
  vec3 gk=mix(vec3(1.12,.94,.78),vec3(.42,.36,.32),smoothstep(.05,.90,h))*mix(mix(.46,1.42,bu),.80,p*.8),yr_=mix(vec3(.105,.075,.060),vec3(.022,.015,.013),smoothstep(-.02,-.75,h));
  return mix(yr_,gk,smoothstep(-.20-.30*p,.26+.30*p,h));}
vec3 ton(vec3 x){float m=max(x.r,max(x.g,x.b));float k=m<.60?m:.60+.40*(1.-exp(-(m-.60)/.40));x*=k/max(m,1e-4);return mix(x,vec3(k),smoothstep(.9,3.2,m)*.55);}
void main(){vec2 p=v*en,q=(p-yr.xy)/yr.zw;q.y=min(q.y,.997);q.x-=sl*pow(clamp(1.-q.y,0.,1.),1.7);
  /* gök */
  vec2 sp=vec2(p.x/en.x,p.y/en.x);float b1=bul(vec2(sp.x*1.5+t*.010+y*3.,sp.y*2.6-t*.003)+bul(sp*2.2+4.+y*1.5)*.7);
  vec3 gk=mix(g1,g2,smoothstep(0.,1.,v.y));gk*=1.+bl*(b1-.5)*1.15;gk=mix(gk,vec3(dot(gk,vec3(.33)))*1.25+.05,bl*.22*smoothstep(.5,.85,b1));gk+=sc*(.35+.9*b1);
  if(fon>0.){vec3 f=lin(ren(clamp(q,0.,1.))),h=mix(g1,g2,.35),L=vec3(.3,.59,.11);f=mix(f,h*dot(f,L)/dot(h,L),.66)*.92;gk=mix(gk,f,fon);}
  float s=(kar(vec2(1,2),q)-.5)*20.,pk=yr.z/ab.x*en.y/en.y,kn=max(.75,.9/pk),al=q.y>1.||q.x<0.||q.x>1.?0.:smoothstep(-kn,kn,s+.15);if(q.y<0.)al=0.;
  if(al<.004){o=vec4(srg(gk),1.);return;}
  vec3 c=ren(q);float pr=dot(c,vec3(.299,.587,.114)),dz=(kar(vec2(2,2),q)-.5)*3.;
  /* yüzey */
  vec2 nm=vec2(kar(vec2(2,0),q),kar(vec2(2,1),q))*2.-1.;vec2 ip=2.6/ab;
  float lx=dot(ren(q+vec2(ip.x,0.))-ren(q-vec2(ip.x,0.)),vec3(.333)),ly=dot(ren(q+vec2(0.,ip.y))-ren(q-vec2(0.,ip.y)),vec3(.333));
  vec2 cq=q*ab/ab.x;vec2 dv=vec2(gur(cq*34.)-.5,gur(cq*34.+31.)-.5)*.075+vec2(gur(cq*11.)-.5,gur(cq*11.+17.)-.5)*.085;
  nm-=vec2(lx,ly)*mix(.34,.75,smoothstep(.1,.4,y));nm+=dv*(1.-.6*y);
  vec3 n=normalize(vec3(nm.x,-nm.y,sqrt(max(.04,1.-dot(nm,nm)))));
  float go=clamp(pr*exp(dz)/.36,0.,2.4),ao=clamp(pow(go,1.15),0.,1.35);
  /* sıra: hangi yer önce yeşerir */
  float T=kar(vec2(0,2),q),alv=smoothstep(.972,.994,T),g0=bul(cq*vec2(95.,60.)),g3=gur(cq*230.);
  /* kararma */
  float ky=clamp(y/.38,0.,1.),kr=smoothstep(0.,1.,clamp(ky*1.6-.6*(T*.6+.4*bul(cq*vec2(12.,6.))),0.,1.));
  kr*=1.-alv*alt;
  vec3 V=normalize(vec3((v.x-.5)*.5,(.5-v.y)*.6,1.6)),r=reflect(-V,n);float ce=cos(eg),se=sin(eg);r=vec3(r.x,r.y*ce+r.z*se,r.z*ce-r.y*se);
  vec3 F0=mix(vec3(.96,.430,.235),vec3(.115,.060,.038),kr);F0=mix(F0,am,alv*alt);float pz=mix(.14,.8,kr);
  vec3 Ls=normalize(vec3((isik.x-.5)*2.6,(.42-isik.y)*2.4,.9)),Lr=vec3(Ls.x,Ls.y*ce+Ls.z*se,Ls.z*ce-Ls.y*se);
  float nv=max(dot(n,V),0.),fr=pow(1.-nv,5.);vec3 F=F0+(vec3(1.,.9,.8)-F0)*fr*mix(.5,.10,kr);
  vec3 kv=pow(F,vec3(1.+1.3*(1.-clamp(ao,0.,1.))));
  vec3 me=cevre(r,pz)*kv*mix(ao,ao*ao*.5+.5*ao,1.-kr);
  float ql=max(dot(r,Lr),0.);me+=F*(pow(ql,mix(48.,11.,kr))*mix(3.0,1.5,kr)+pow(ql,mix(7.,3.2,kr))*mix(.62,.62,kr))*clamp(ao,0.,1.2);
  me+=vec3(.078,.034,.018)*kr*ao*(.16+1.15*pow(max(dot(n,Ls),0.),1.4));
  /* yeşil tabaka: önce ince bir film ve benekler, sonra dolgun renk */
  float A=clamp((y-.34)/.62,0.,1.)*1.40-.02,yl=A-T,g4=bul(vec2(cq.x*150.,cq.y*16.)),gg=smoothstep(-.02,.40,yl+(g0-.5)*.26+(g4-.5)*.30+(g3-.5)*.10-.02);
  vec3 bg=lin(c)*(.90+.20*max(dot(n,Ls),0.)),ge=mix(vec3(.075,.074,.048),vec3(.090,.185,.138),smoothstep(.0,.24,yl))*(ao*1.15+.1);
  vec3 pt=mix(ge,bg,smoothstep(.10,.55,yl));if(y>.97)gg=max(gg,smoothstep(.97,1.,y)),pt=mix(pt,bg,smoothstep(.97,1.,y));gg*=1.-alv;
  me*=1.-.35*smoothstep(-.10,.02,yl)*(1.-gg);
  vec3 mt=ton(me),k=mix(mt,pt,gg);if(alt>0.)k=mix(k,mix(mt,mt*.6+lin(c)*.62,step(.5,am.r-am.b)*alt*.8),alv);
  /* içi görünen deri: kenarda ince bakır, ortada boşluk */
  if(rx>0.){float rm=pow(clamp(1.-n.z,0.,1.),1.15),w=rx*smoothstep(-.012,.012,q.y-ry+(g0-.5)*.012),ke=smoothstep(5.,.4,s)*.55;vec3 ic=g1*.018+vec3(.026,.011,.007)+ton(vec3(1.,.47,.27)*(rm*.62+ke)*(.55+.45*bul(cq*7.+t*.05)));k=mix(k,ic,w*.93);k+=vec3(1.,.55,.32)*exp(-pow((q.y-ry)*190.,2.))*rx*.9;}k+=sc*pow(max(dot(n,vec3(0.,.8,.2)),0.),2.)*.35;
  o=vec4(srg(mix(gk,k,al)),1.);}`;
