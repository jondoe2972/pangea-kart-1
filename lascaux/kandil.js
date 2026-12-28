/* kandil.js: karanlık mağara duvarı. Duvar gerçek fotoğraflardan dikildi; kabartısı fotoğraftan çıkarıldı.
   Dünya: y 0–1 (duvar boyu), x 0–AS. Işık duvarın önünde durur, her çıkıntı ışığa göre gölge verir. */
'use strict';
const AS=5760/1393,OB=435.31;/* ölçüm birimi: 1800 genişlikte piksel */
/* hayvanlar: ad, x, y, yarıçap, kımıldayan eklem kümesi */
const HAYVAN=[['Yaban öküzü',312,185,88,-1],['At',530,118,82,-1],['Yaban öküzü',655,240,92,0],['Yaban öküzü',1112,225,82,-1],['Yaban öküzü',1385,250,88,2],['At',338,300,58,1],['At',172,262,55,-1],['Geyik',455,298,52,-1],['At',160,172,64,-1]].map(h=>({ad:h[0],x:h[1]/OB,y:h[2]/OB,r:h[3]/OB,k:h[4],g:0,b:0}));
/* eklemler: dönme noktası, uç, yarıçap, açı, küme */
const EKLEM=[[690,328,628,412,25,.24,0],[737,342,712,416,21,-.24,0],[722,205,612,268,60,.075,0],[346,308,394,303,27,.15,1],[346,326,390,350,13,-.26,1],[278,298,277,342,17,.24,1],[338,322,341,362,16,-.24,1],[1405,318,1392,388,17,.26,2],[1447,328,1408,402,17,-.24,2],[1425,212,1345,276,46,.075,2]];
class Kandil{
  constructor(c){this.c=c;this.cam=1.5;this.l=[1.5,.5];this.ka=0;this.zoom=1;this.r=.17;this.kum=[0,0,0]}
  async kur(){if(this.sz)return this.sz;return this.sz=this._kur()}
  async _kur(){const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g){this.yok=1;return}
    try{const[a,b]=await Promise.all([GL.yuk('lascaux/duvar.avif'),GL.yuk('lascaux/kab.avif')]);this.im=[a,b]}catch(e){this.yok=1;return}
    this.yap();this.c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.iyi=0});this.c.addEventListener('webglcontextrestored',()=>this.yap())}
  yap(){const g=this.g;let d=this.im[0];const mx=g.getParameter(g.MAX_TEXTURE_SIZE);if(d.naturalWidth>mx){const c=document.createElement('canvas');c.width=4096;c.height=Math.round(4096/AS);c.getContext('2d').drawImage(d,0,0,c.width,c.height);d=c}
    this.D=GL.doku(g,d,{mip:1});this.B=GL.doku(g,this.im[1]);this.va=g.createVertexArray();
    this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`
in vec2 v;out vec4 o;uniform sampler2D D,B;uniform vec2 en;uniform vec4 kam;/*x,y,genişlik,yükseklik*/uniform vec3 is;/*x,y,uzaklık*/uniform float gu,rr,t,ale,pz,pw,sic;uniform vec3 kum;uniform vec2 al;uniform float ab;uniform vec4 ek[10];uniform vec3 em[10];
const float A=${AS.toFixed(5)};
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bant(vec2 q,float k){q=clamp(q,vec2(0.),vec2(1.));return texture(B,vec2(q.x,(k+mix(.003,.997,q.y))/3.)).r;}
float yuk(vec2 w){return (bant(w/vec2(A,1.),2.)-.5)*2.;}
/* bir duruş: eklemler yumuşakça döner */
vec2 durus(vec2 q,float s){if(abs(s)<.001)return q;vec2 k=q;for(int i=0;i<10;i++){float g=kum[int(em[i].z)];if(g<.004)continue;vec2 a=ek[i].xy,b=ek[i].zw,ab_=b-a,p=q-a;float u=clamp(dot(p,ab_)/dot(ab_,ab_),0.,1.);float d=length(p-ab_*u);float w=smoothstep(em[i].x,em[i].x*.38,d)*smoothstep(-.1,.45,dot(p,ab_)/dot(ab_,ab_)+.12);if(w<=0.)continue;float an=-em[i].y*s*w*g;float c=cos(an),n=sin(an);k+=vec2(c*p.x-n*p.y,n*p.x+c*p.y)-p;}return k;}
vec3 boya(vec2 w){return texture(D,w/vec2(A,1.),-.7).rgb;}
void main(){vec2 w=kam.xy+(v-.5)*kam.zw;vec2 px=(v)*en;
 vec3 c=vec3(0.);vec3 l=vec3(is.xy-w,is.z);float d2=dot(l.xy,l.xy);float d=sqrt(d2);
 float isk=gu/pow(1.+d2/(rr*rr),2.);
 if(isk>.0008){
  vec2 wa=durus(w,pz);vec2 wb=durus(w,pw);vec3 a=boya(wa);if(ale>.002)a=mix(a,boya(wb),ale);
  a=pow(a,vec3(2.2));float lu=dot(a,vec3(.3,.59,.11));a=max(mix(vec3(lu),a,1.18),0.);
  vec2 uv=mix(wa,wb,ale)/vec2(A,1.);vec2 g=vec2(bant(uv,0.),bant(uv,1.))-.502;
  float e=.0022;float L0=dot(texture(D,uv,1.2).rgb,vec3(.33));vec2 ic=vec2(dot(texture(D,uv+vec2(e/A,0.),1.2).rgb,vec3(.33)),dot(texture(D,uv+vec2(0.,e),1.2).rgb,vec3(.33)))-L0;
  float e2=.0009;float L1=dot(texture(D,uv,.0).rgb,vec3(.33));vec2 i2=vec2(dot(texture(D,uv+vec2(e2/A,0.)).rgb,vec3(.33)),dot(texture(D,uv+vec2(0.,e2)).rgb,vec3(.33)))-L1;a*=1.+clamp((L1-L0)*2.2,-.4,.3);
  vec3 n=normalize(vec3(-(g*1.75+ic*2.+i2*2.6),1.));vec3 L=normalize(l);float nl=dot(n,L);
  /* çıkıntıların gölgesi: ışığa doğru yürü */
  float h0=yuk(w),go=0.;float ti=h1(px+fract(t)*7.)*.8;for(int i=0;i<10;i++){float s=(float(i)+.3+ti)/10.;s*=s*.75+.25;vec2 q=w+l.xy*s;float yol=h0*.045+is.z*s;go=max(go,(yuk(q)*.045-yol-.002)/(.006+.05*s));}
  float gol=1.-clamp(go,0.,1.)*.88;
  float dif=max(nl,0.)*gol;dif=dif*1.05+.05*smoothstep(0.,1.,isk);
  vec3 renk=mix(vec3(1.,.74,.43),vec3(1.,.36,.10),smoothstep(.0,1.,d/(rr*2.6)));
  float par=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),42.)*gol*.10*smoothstep(.04,.30,lu);
  c=(a*dif*2.15+par)*renk*isk;
 }
 /* alev, hâle ve taş kandil */
 vec2 q=(px-al)/ab;q.y=-q.y;/* alevin dibi 0, tepesi ~1 */
 if(ab>.5){float ses=gu*.6;float yy=q.y;float sal=(gur(vec2(t*3.1,yy*1.7-t*4.))-.5)*.42*max(yy,0.)+sic*yy*yy*.6;float x=q.x-sal;float en_=.235*pow(max(yy+.06,0.),.45)*pow(max(1.-yy,0.),.85)*1.75;float f=smoothstep(en_,en_*.25,abs(x))*step(-.06,yy)*step(yy,1.);
  vec3 fr=mix(vec3(1.,.33,.05),vec3(1.,.80,.38),smoothstep(.0,.7,f));fr=mix(fr,vec3(1.,.97,.82),smoothstep(.55,1.,f)*smoothstep(1.,.2,yy));fr=mix(fr,vec3(.25,.32,.9)*.8,smoothstep(.16,-.02,yy)*.6);
  float k2=dot(q-vec2(0.,.35),q-vec2(0.,.35));c+=vec3(1.,.42,.12)*(.05/(1.+k2*1.5)+.10*exp(-k2*1.6))*ses;
  /* kandil: çukur taş */
  vec2 b=q-vec2(0.,-.30);float kab=length(b*vec2(1.,b.y<0.?2.7:4.6))-.90+(gur(q*5.)-.5)*.10;float ka_=smoothstep(.03,-.03,kab);float cuk=smoothstep(.05,-.05,length((q-vec2(0.,-.17))*vec2(1.,5.6))-.72);float tz=gur(q*9.)*.5+gur(q*23.)*.5;vec3 tas=vec3(.20,.085,.055)*(.25+1.1*tz)*(smoothstep(-.75,-.10,q.y)*.9+.06);tas=mix(tas,vec3(.80,.38,.12)*(.18+.6*exp(-dot(q.x,q.x)*5.)),cuk);
  c=mix(c,tas*(.25+gu*.75),ka_);c=mix(c,vec3(.02),smoothstep(.055,.02,abs(q.x))*step(-.2,q.y)*step(q.y,.07)*.9);
  c=mix(c,fr*2.6,f*clamp(gu*1.5,0.,1.));
  for(int i=0;i<7;i++){float fi=float(i),r=h1(vec2(fi,3.));float z=fract(t*(.22+.2*r)+r*7.);float ci=floor(t*(.22+.2*r)+r*7.);vec2 p=vec2((h1(vec2(ci,fi))-.5)*.5+sin(z*9.+fi*2.)*.16*z+z*z*(h1(vec2(fi,ci))-.5)*1.6,.7+z*3.4);float s=length(q-p);c+=vec3(1.,.45,.12)*exp(-s*s*900.)*(1.-z)*3.*gu*step(.35,h1(vec2(ci,fi+9.)));}
 }
 c*=1.15;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(h1(px+fract(t))-.5)/170.*smoothstep(.0,.05,c.r);o=vec4(c,1.);}`);
    this.ey=new Float32Array(EKLEM.flatMap(e=>e.slice(0,4).map(v=>v/OB)));this.em=new Float32Array(EKLEM.flatMap(e=>[e[4]/OB,e[5],e[6]]));this.iyi=1}
  boyut(M){this.W=M.W;this.H=M.H;this.vh=1/this.zoom;this.vw=this.vh*M.W/M.H;if(this.iyi)this.o=tuval(this.c,M,1.75)}
  /* dünya ↔ ekran (css px) */
  dun(x,y){return[this.cam+(x/this.W-.5)*this.vw,.5+(this.ky||0)+(y/this.H-.5)*this.vh]}
  ekr(x,y){return[((x-this.cam)/this.vw+.5)*this.W,((y-.5-(this.ky||0))/this.vh+.5)*this.H]}
  sinir(x){const k=this.vw/2-.04;return kis(x,k,AS-k)}
  /* titreme: 0–1 arası parlaklık */
  titre(t){const k=sakin?.25:1;return 1-k*(.09+.07*Math.sin(t*7.3)+.06*Math.sin(t*12.7+1)+.05*Math.sin(t*23.1+2)+.10*Math.pow(.5+.5*Math.sin(t*1.9+Math.sin(t*.7)*2),7))}
  /* duruş dizisi: düz, ileri, düz, geri */
  adim(t){const s=[0,1,0,-1],h=sakin?1.1:3,q=t*h,i=Math.floor(q),f=q-i;const u=kis((f-.42)/.5,0,1);return[s[i%4],s[(i+1)%4],u*u*(3-2*u)]}
  ciz(t,ab=34){if(!this.iyi)return;const g=this.g,u=this.P.u,c=this.c,o=c.width/this.W,ti=this.titre(t),[a,b,w]=this.adim(t);
    g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.B);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.D);g.uniform1i(u.D,0);g.uniform1i(u.B,1);
    const tx=sakin?0:.006*Math.sin(t*5.1)+.004*Math.sin(t*11.3),ty=sakin?0:.004*Math.sin(t*6.7+1);
    g.uniform2f(u.en,c.width,c.height);g.uniform4f(u.kam,this.cam,.5+(this.ky||0),this.vw,this.vh);g.uniform3f(u.is,this.l[0]+tx,this.l[1]+ty,.105+.012*ti);g.uniform1f(u.gu,this.ka*ti);g.uniform1f(u.rr,this.r*(.94+.06*ti));g.uniform1f(u.t,t%600);g.uniform1f(u.ale,w);g.uniform1f(u.pz,a);g.uniform1f(u.pw,b);g.uniform1f(u.sic,kis(this.sav||0,-1,1));g.uniform3f(u.kum,...this.kum);
    const e=this.ekr(this.l[0],this.l[1]);g.uniform2f(u.al,e[0]*o,(e[1]+ab*.35)*o);g.uniform1f(u.ab,ab*o);g.uniform4fv(u.ek,this.ey);g.uniform3fv(u.em,this.em);g.drawArrays(g.TRIANGLES,0,3)}
}
