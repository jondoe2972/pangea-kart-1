/* ates.js: gerçek Jinshanling fotoğrafı geceye çevrilir; kuleden kuleye ateş (gece) ya da duman (gündüz) yürür.
   sahne.avif: fotoğraf, harita.avif: R derinlik katmanı, G katmanın sırtından aşağı uzaklık. Birim: 1800x1196 fotoğraf noktası */
'use strict';
const KULE=[/* x, y, boy, derinlik */[1398,716,58,.08],[1517,325,21,.08],[697,466,18,.08],[536,584,13,.24],[206,590,18,.24],[319,436,14,.24],[241,416,12,.35],[184,428,12,.35],[266,350,10,.35],[428,376,8.5,.35],[508,368,8,.47],[597,334,8,.47],[776,323,7.5,.47],[934,320,7.5,.47],[1037,330,6,.47],[1102,322,6,.47],[1234,294,5.5,.61],[1283,282,5.5,.61]];
const NK=KULE.length;
const ATES_FS=`in vec2 v;out vec4 o;uniform sampler2D foto,har;uniform vec2 en;uniform vec3 kam;uniform float t,gun,kor,acil;uniform vec4 F[${NK}];uniform vec3 G[${NK}];
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*7.31);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bu(vec2 q){return .53*gu(q)+.28*gu(q*2.03+7.3)+.19*gu(q*4.1+3.1);}
vec3 yil(vec2 q,float hz){vec2 g=q*hz;vec2 id=floor(g);float r=h1(id+hz);vec2 p=fract(g)-.5-(vec2(h1(id+3.),h1(id+8.))-.5)*.7;float b=smoothstep(.72,1.,r);float s=.6+.4*sin(t*(1.+3.*h1(id+5.))+r*60.);float d=length(p);vec3 k=mix(vec3(.72,.84,1.),vec3(1.,.90,.76),h1(id+11.));return k*b*b*s*(smoothstep(.13,.0,d)+.25*exp(-d*14.)*b);}
void main(){float ol=kam.z/en.x;/* bir ekran noktası kaç birim */vec2 P=kam.xy+(v-.5)*vec2(kam.z,kam.z*en.y/en.x);vec2 u=P/vec2(1800.,1196.);
 float ust=max(0.,-u.y),alt=max(0.,u.y-1.);vec2 uf=vec2(u.x,u.y<0.?.055*(1.-exp(u.y*14.)):u.y>1.?2.-u.y:u.y);vec3 c=texture(foto,uf).rgb;vec2 hh=texture(har,vec2(u.x,clamp(u.y,0.,1.))).rg;float d=hh.r,uz=hh.g*255.;
 float gok=smoothstep(.80,.97,d);if(u.y<0.)gok=1.;float l=dot(c,vec3(.3,.59,.11));vec2 Q=P/300.;
 /* gök */vec3 sG,sN;
 {float y=clamp((230.-P.y)/1500.,0.,1.);float bg=bu(vec2(P.x/420.+t*.004,P.y/150.));vec3 usG=mix(vec3(.80,.86,.89),vec3(.42,.63,.79),pow(clamp(ust/1.15,0.,1.),.7));usG=mix(usG,vec3(.88,.91,.93),smoothstep(.42,.88,bu(vec2(P.x/560.+t*.004,P.y/300.)+1.1*bu(vec2(P.x/420.,P.y/260.)+7.)))*.55);sG=mix(c*1.12,usG,smoothstep(-.03,.10,ust+.05*(bg-.5)-smoothstep(.04,.0,u.y)*.0));sG+=vec3(.36,.20,.06)*exp(-y*11.)*.6;
  sN=mix(vec3(.17,.31,.43),vec3(.020,.040,.100),pow(y,.40));sN+=vec3(.46,.23,.14)*exp(-y*11.);
  vec2 m=vec2(Q.x*.8+Q.y*.55,Q.y*.9-Q.x*.42);float sm=exp(-pow((m.y+1.55+.35*(bu(m*.9)-.5))*.95,2.));float to=bu(m*vec2(1.4,2.2)+4.);sN+=vec3(.20,.22,.32)*sm*smoothstep(.22,.85,to)*(1.-.75*smoothstep(.45,.75,bu(m*vec2(1.6,3.4)+20.))*smoothstep(.55,1.,sm));
  float ys=smoothstep(.02,.20,y);float yo=300./kam.z*3.2;sN+=(yil(P/100.,1.6)*1.1+yil(P/100.+3.,3.1)*(.75+.8*sm)+yil(P/100.+9.,5.5)*(.35+.9*sm))*ys;
  float bl=smoothstep(.20,.75,1.-l)*(1.-smoothstep(0.,.10,ust));sN=mix(sN,vec3(.085,.125,.185)*(.5+1.3*l),bl*.5*(1.-ys*.4));}
 /* yer */float uzk=smoothstep(.05,.78,d);vec3 al=mix(vec3(l),c,.55);al=al*(.6+.9*l);vec3 yN=al*vec3(.44,.64,.90)*1.1+vec3(.006,.012,.022);yN=mix(yN,vec3(.080,.145,.225),uzk*.60);
 vec3 yG=mix(c,vec3(l),.10)*1.08;yG=pow(yG,vec3(.94));yG=mix(yG,vec3(.62,.72,.78),uzk*uzk*.30);
 /* vadilere dolan sis */float ka=step(.12,d)*(1.-gok);float ss=bu(vec2(P.x/150.-t*.035,P.y/46.+t*.01)+d*9.);float ss2=bu(vec2(P.x/60.+t*.05,P.y/24.)+d*5.);float si=ka*smoothstep(18.,118.*(.62+.7*d),uz+150.*(ss-.55)+46.*(ss2-.5))*(.35+.65*ss);si=clamp(si*1.05,0.,.90)*mix(.55,1.,smoothstep(.12,.34,d));float onS=(1.-step(.12,d))*smoothstep(.62,1.05,u.y+.25*(ss-.5))*.45;si=max(si,onS);
 vec3 siN=vec3(.20,.29,.385)*(.50+.85*ss2),siG=mix(vec3(.80,.86,.88),vec3(1.,.95,.88),.45*(1.-d))*(.80+.28*ss);
 /* ateşlerin ışığı */vec3 is=vec3(0.),al2=vec3(0.),hal=vec3(0.);float al3=0.;vec4 du=vec4(0.);
 for(int i=0;i<${NK};i++){vec4 f=F[i];if(f.w<.002&&G[i].y<.002)continue;vec2 D=P-f.xy;D.y=-D.y;float r=length(D);
  if(gun<.995&&f.w>.002){float I=f.w*G[i].z;float S=max(f.z,ol*5.4);float ka2=1.-smoothstep(.05,.13,abs(d-G[i].x));float R=f.z*3.1+6.;vec2 E=vec2(D.x,D.y+f.z*.5);float rr=length(E*vec2(1.,D.y<0.?.82:1.25));
   is+=vec3(1.,.47,.13)*I*(1./(1.+pow(rr/R,2.)*2.6)-.045)*step(rr,R*2.9)*mix(.10,1.,ka2);
   hal+=vec3(1.,.42,.12)*I*(.34*exp(-r/(S*1.15))+.10*exp(-r/(S*4.5)));al3+=I*exp(-r/(f.z*4.+16.));
   vec2 q=D/S;if(abs(q.x)<1.25&&q.y>-.6&&q.y<3.){float z=t*(1.7+.35*sin(float(i)))+float(i)*7.;float eg=q.y*.16*sin(z*.7);q.x-=eg;float n=bu(vec2(q.x*2.1+float(i)*5.,q.y*1.25-z*1.5)),n2=gu(vec2(q.x*5.5,q.y*3.4-z*3.3)+float(i));float bo=(1.75+.3*sin(z*2.3))*(.35+.65*f.w);float yy=clamp(q.y/bo,0.,1.);float w=(.50*pow(1.-yy,.75)+.05)*smoothstep(-.30,.12,q.y);float dd=abs(q.x+(n-.5)*(.25+1.1*yy))/max(w,.01);float a=smoothstep(1.05,.25,dd+(n2-.5)*.9*yy+max(0.,q.y-bo*.72)*1.5);a*=smoothstep(-.28,-.02,q.y)*smoothstep(1.,.6,yy+.35*(n-.5));float ic=clamp(a*(1.25-yy*1.05)+(n2-.5)*.25,0.,1.);vec3 al_=mix(vec3(.95,.16,.02),vec3(1.,.52,.10),smoothstep(.05,.5,ic));al_=mix(al_,vec3(1.,.85,.54),smoothstep(.45,.95,ic));al2+=al_*a*f.w*1.35;
    if(i==0){for(int k=0;k<9;k++){float fk=float(k);float g=fract(z*.21+fk*.37);vec2 kk=vec2((h1(vec2(fk,3.))-.5)*.7+.28*sin(z+fk*2.)*g+.25*g*g,g*2.9);al2+=vec3(1.,.55,.18)*smoothstep(.030,.0,length(q-kk))*(1.-g)*f.w;}}}}
  float dm=G[i].y;if(gun>.005&&dm>.002){float S=max(f.z*.95,ol*6.5);vec2 q=D/S;float ty=12.*dm;if(q.y>-.3&&q.y<ty+2.&&abs(q.x)<9.){float z=t*.9+float(i)*3.;float x0=.055*pow(max(q.y,0.),1.85)+.20*sin(q.y*.9-z*.9+float(i))*smoothstep(0.,4.,q.y);float w=.30+.21*max(q.y,0.);vec2 nq=vec2((q.x-x0)/w+float(i)*4.,log(w)/.21-z*1.1)*1.15;float n=bu(nq),n2=bu(nq*2.3+5.);float e=(q.x-x0)/w+(n-.5)*1.1;float a=smoothstep(1.35,.25,abs(e))*smoothstep(-.25,.15,q.y)*smoothstep(ty,ty*.45,q.y+(n-.5)*3.);a*=.72+.6*(n2-.35);a*=mix(1.,.45,smoothstep(3.,12.,q.y));a=clamp(a*1.7,0.,.96);vec3 sc=mix(vec3(.24,.25,.28),vec3(.99,.98,.96),clamp(.50+1.*(n2-.45)-e*.36,0.,1.));sc=mix(sc,vec3(.80,.85,.88),G[i].x*.5);du.rgb=du.rgb*(1.-a)+sc*a;du.a=du.a+(1.-du.a)*a;}}}
 vec3 isa=(c*c*1.6+c*.55)*is*1.35;vec3 N=mix(yN+isa,siN+vec3(1.,.40,.12)*al3*.30*(.1+1.5*ss2*ss),si);N=mix(N,sN+vec3(.5,.18,.05)*al3*.06,gok);
 /* yakılmamış odun yığını: köz */{vec2 q=(P-F[0].xy)/F[0].z;q.y=-q.y;float ko=exp(-dot(q*vec2(1.7,2.8),q*vec2(1.7,2.8)))*kor;N+=vec3(1.,.32,.06)*ko*(.45+.35*sin(t*2.2)+.4*gu(q*6.+t*.6))*1.1+vec3(.6,.2,.05)*kor*.16*exp(-length(q)*.9);}
 N+=hal;N=N*(1.-clamp(max(max(al2.r,al2.g),al2.b)*.55,0.,.85))+al2;
 vec3 Gd=mix(yG,siG,si*.86);Gd=mix(Gd,sG,gok);Gd=Gd*(1.-du.a)+du.rgb;
 vec3 C=mix(N,Gd,gun);C+=vec3(1.,.42,.16)*.10*sin(gun*3.1416)*(1.-gok*.3);
 C=mix(C,mix(vec3(.012,.022,.034),vec3(.075,.13,.10),gun),smoothstep(-.10,.16,alt+.10*(ss-.5))*smoothstep(.80,1.02,u.y));
 vec2 k=v-.5;C*=1.-.32*dot(k,k)*(1.-gun*.6);C=C*(1.+C*.10)/(1.+C*.12*(1.-gun));o=vec4(C*acil+(h1(v*en+fract(t))-.5)*.013,1.);}`;
class Ates{constructor(c){this.c=c;this.k=[1398,700,520];this.h=[...this.k];this.I=new Float32Array(NK);this.S=new Float32Array(NK);this.hI=new Float32Array(NK);this.hS=new Float32Array(NK);this.gun=0;this.hg=0;this.kor=1;this.acil=1;this.yv=1.5}
  kur(){if(this.g)return this.hazir;const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g){this.yok=1;return Promise.resolve()}
    this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',ATES_FS);this.va=g.createVertexArray();this.T=[];
    const al=async(ad,i)=>{const m=await GL.yuk('cinseddi/'+ad+'.avif'),t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGB8,g.RGB,g.UNSIGNED_BYTE,m);[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(w=>g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,i?g.LINEAR:g.LINEAR_MIPMAP_LINEAR);if(!i)g.generateMipmap(g.TEXTURE_2D);this.T[i]=t};
    this.c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.iyi=0;this.kayip&&this.kayip()});
    return this.hazir=Promise.all([al('sahne',0),al('harita',1)]).then(()=>{this.iyi=1}).catch(e=>{console.error(e);this.yok=1})}
  boyut(M){if(!this.g||!M)return;this.e??=M.W>700?1.25:1.7;tuval(this.c,M,this.e);this.o=M.W/M.H}
  /* görünen genişlik: dar ekranda bakış daralır, geniş ekranda fotoğrafın dışına taşmaz */
  gen(w){const o=this.o||.53;return o<.8?w*Math.pow(o/.532,.5):Math.min(1780,Math.max(w,1250*o*.9))}
  sinir(x,w){const y=w/2;return w>=1800?900:kis(x,y+4,1796-y)}
  koy(x,y,w){w=this.gen(w);this.h=[this.sinir(x,w),y,w]}
  yer(i){const[x,y]=KULE[i],[a,b,w]=this.k;return[(x-a)/w+.5,(y-b)/(w/(this.o||.53))+.5]}
  /* telefon yavaşsa çözünürlük kademeli düşer */
  hiz(dt,M){this.yo=(this.yo??.016)*.95+Math.min(dt,.2)*.05;this.ks=(this.ks||0)+1;if(this.ks>50&&this.yo>.026&&this.e>.9){this.e=Math.max(.9,this.e*.8);this.ks=0;this.yo=.016;this.boyut(M)}}
  ilerle(dt){const q=1-Math.exp(-dt*this.yv);for(let i=0;i<3;i++)this.k[i]+=(this.h[i]-this.k[i])*q;const a=1-Math.exp(-dt*2.4),s=1-Math.exp(-dt*.55);for(let i=0;i<NK;i++){this.I[i]+=(this.hI[i]-this.I[i])*a;this.S[i]+=(this.hS[i]-this.S[i])*(this.hS[i]?s:a)}this.gun+=(this.hg-this.gun)*(1-Math.exp(-dt*1.1));if(Math.abs(this.hg-this.gun)<.004)this.gun=this.hg}
  ciz(t){if(!this.iyi)return;const g=this.g,u=this.P.u;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);['foto','har'].forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);g.uniform1i(u[n],i)});
    const F=new Float32Array(NK*4),G=new Float32Array(NK*3);KULE.forEach(([x,y,s,d],i)=>{F.set([x,y,s,this.I[i]],i*4);G.set([d,this.S[i],1+(sakin?0:.13*Math.sin(t*9.1+i*2)+.08*Math.sin(t*17.3+i*5))],i*3)});
    g.uniform2f(u.en,this.c.width,this.c.height);g.uniform3f(u.kam,...this.k);g.uniform1f(u.t,t);g.uniform1f(u.gun,this.gun);g.uniform1f(u.kor,this.kor);g.uniform1f(u.acil,this.acil);g.uniform4fv(u.F??u['F[0]'],F);g.uniform3fv(u.G??u['G[0]'],G);g.drawArrays(g.TRIANGLES,0,3)}
}
