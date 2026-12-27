'use strict';
/* Kenti uyandır: gerçek fotoğrafın üstünde akşam ve bin yıl önceki kent. Evler ışın izlemeyle hesaplanmış temsilî görüntüdür.
   Bütün yerler fotoğrafın 1024'lük ölçeğinde: x 0–560, y −200–768; kent katmanı y 280–640 */
const Uyan=(()=>{
const DU=[[118,403,1],[64,447,1.1],[232,395,.8],[300,382,.75],[402,369,.7],[172,372,.7],[330,349,.5],[208,470,1.1],[27,421,1],[262,424,.9]];
const FS=`precision highp float;precision highp sampler2D;in vec2 v;out vec4 o;uniform sampler2D tF,tK,tM,tI,tZ;uniform vec4 kam;uniform float asp,t,g,ev,is,at;uniform vec3 du[${DU.length}];
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.3)+.15*gur(q*4.1+3.1)+.08*gur(q*8.3+1.7);}
const vec2 T[16]=vec2[16](vec2(-50,290),vec2(68,290),vec2(100,287),vec2(130,284),vec2(152,279),vec2(178,276),vec2(214,278),vec2(252,276),vec2(292,279),vec2(343,278),vec2(358,275),vec2(400,276),vec2(425,273),vec2(462,272),vec2(505,274),vec2(620,277));
float tepe(float x){float y=290.;for(int i=0;i<15;i++){if(x>=T[i].x&&x<T[i+1].x)y=mix(T[i].y,T[i+1].y,(x-T[i].x)/(T[i+1].x-T[i].x));}return y;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
/* akşam göğü: güneş arkamızda battı, doğuda pembe kuşak */
vec3 gok(vec2 p){float y=clamp((290.-p.y)/470.,0.,1.);vec3 a=vec3(.215,.130,.165),b=vec3(.60,.255,.190),c=vec3(.36,.180,.215),d=vec3(.105,.068,.115),e=vec3(.038,.028,.052);
 vec3 r=mix(a,b,smoothstep(.0,.13,y));r=mix(r,c,smoothstep(.12,.34,y));r=mix(r,d,smoothstep(.30,.68,y));return mix(r,e,smoothstep(.62,1.,y));}
void main(){
 vec2 p=vec2(kam.x+(v.x-.5)*kam.z,kam.y+(v.y-.5)*kam.z*asp);
 vec2 uf=vec2(p.x/560.,(p.y+200.)/968.);vec3 f=lin(texture(tF,uf).rgb);
 vec2 uk=vec2(p.x/560.,(p.y-280.)/360.);float ic=step(0.,uk.y)*step(uk.y,1.)*step(0.,uk.x)*step(uk.x,1.);vec2 uc=clamp(uk,.002,.998);
 float A=texture(tM,vec2(uc.x,uc.y/3.)).r*ic,ao=mix(1.,texture(tM,vec2(uc.x,clamp(uc.y,.004,.996)/3.+1./3.)).r,ic),su=texture(tM,vec2(uc.x,clamp(uc.y,.004,.996)/3.+2./3.)).r*ic*smoothstep(1.,.90,uk.y);
 vec2 z=texelFetch(tZ,ivec2(uc*vec2(textureSize(tZ,0))),0).rg;
 float ten=tepe(p.x),G=smoothstep(ten+1.2,ten-1.6,p.y);
 /* evler katedralden dışa doğru, alacakaranlığın içinden belirir */
 float bo=z.y>0.?smoothstep(z.y*.86,z.y*.86+.14,ev*1.02):ev;float k=A*bo;ao=mix(1.,ao,smoothstep(0.,1.,z.y>0.?bo:ev));
 /* gün ışığı */
 float l=dot(f,vec3(.3,.59,.11));vec3 gun=f*vec3(1.04,1.,.95);
 /* altın saat ve akşam */
 vec3 alt=(f*.8+l*.2)*vec3(1.55,1.0,.60)*.95,gc=(f*.62+l*.38)*vec3(.225,.148,.172);
 float a1=smoothstep(0.,.42,g),a2=smoothstep(.30,1.,g);vec3 yer=mix(mix(gun,alt,a1),gc,a2);
 /* uzakta ince akşam sisi */
 float uz=smoothstep(470.,ten,p.y);yer=mix(yer,vec3(.21,.118,.135),a2*uz*uz*.30);
 vec3 tas=lin(texture(tK,uc).rgb)/1.6;float tl=dot(tas,vec3(.3,.59,.11));tas=mix(vec3(tl)*vec3(1.08,1.,.90),tas,.72)*mix(.50,1.42,smoothstep(.03,.26,tl));vec3 kt=mix(tas*vec3(1.75,1.22,.85)*1.05,tas*vec3(.64,.52,.51),a2);kt=mix(kt,vec3(.21,.118,.135),a2*uz*uz*.26);
 vec3 c=mix(yer*ao,kt,k);
 /* gök: fotoğrafın kendi bulutları akşam rengine boyanır */
 float bu=smoothstep(.42,.95,f.r/max(f.b,.02))*smoothstep(-190.,-20.,p.y);vec3 gk=gok(p);vec3 gg=mix(f*vec3(1.,.985,.97),mix(f*vec3(1.25,.92,.62),l*vec3(1.35,.86,.50),.45+.40*smoothstep(0.,300.,p.y)),a1);
 vec3 gs=mix(gk,gk*1.15+vec3(.20,.062,.040)*smoothstep(330.,60.,290.-p.y),bu*.75);
 vec2 yc=p*.55;vec2 yi=floor(yc);float yr=h1(yi+3.);vec2 yo=fract(yc)-.5-(vec2(h1(yi+11.),h1(yi+27.))-.5)*.6;float yl=smoothstep(.985,1.,yr)*exp(-dot(yo,yo)*42.)*(.55+.45*sin(t*(1.+yr*2.)+yr*90.))*smoothstep(60.,-120.,p.y)*(1.-bu);
 gs+=vec3(1.,.93,.9)*yl*.8*smoothstep(.7,1.,g);
 vec3 gs2=mix(gg,gs,a2);
 /* ırmak göğü yansıtır */
 {vec2 r=vec2(p.x*.10+t*.05,p.y*.45-t*.10);float dl=bul(r)-.5;vec3 yn=mix(vec3(.30,.145,.130),vec3(.135,.075,.095),smoothstep(500.,650.,p.y+dl*70.));c=mix(c,yn*(.86+dl*.5),su*a2*.86);
  /* köprü kandillerinin suya düşen ışığı */
  float sy=smoothstep(505.,512.,p.y)*exp(-(p.y-505.)/34.);for(int i=0;i<3;i++){float x=376.+float(i)*13.;float dx=(p.x-x+(p.y-505.)*(.30+.06*float(i))+dl*7.*(p.y-500.)/40.)/(1.6+(p.y-505.)*.05);c+=vec3(1.,.46,.15)*exp(-dx*dx)*sy*su*(.6+dl)*1.0*smoothstep(.45,.65,is);}}
 /* bacalardan duman */
 float dm=0.;for(int i=0;i<${DU.length};i++){vec3 d=du[i];vec2 q=p-d.xy;float yk=-q.y/d.z;if(yk<-1.||yk>66.||abs(q.x)>70.*d.z)continue;float ka=pow(max(yk,0.)/66.,1.7)*34.+sin(t*.30+float(i)*2.1+yk*.07)*yk*.06,w=.9+pow(max(yk,0.),1.12)*.105,x=(q.x/d.z-ka)/w;float n=bul(vec2((q.x/d.z-ka)*.16+float(i)*7.,yk*.11-t*.45)),n2=bul(vec2((q.x/d.z-ka)*.42+float(i)*3.,yk*.24-t*.8));float s=exp(-x*x*(1.1+n))*smoothstep(-.5,5.,yk)*smoothstep(66.,14.,yk)*smoothstep(.30,.78,n*.7+n2*.3+.10);dm=max(dm,s*(.40-.003*yk));}
 c=mix(c,mix(vec3(.62,.50,.45),vec3(.235,.150,.155),a2),dm*smoothstep(.35,.9,ev)*(1.-G*.35));gs2=mix(gs2,vec3(.40,.21,.19),dm*smoothstep(.35,.9,ev));
 /* pencereler: her evin kendi sırası, kendi titremesi */
 float e=texture(tI,uc).r*ic;e=e*e*1.6;float ya=z.x>0.?smoothstep(z.x*.92,z.x*.92+.05,is):is;float ti=.93+.07*sin(t*(3.+z.x*9.)+z.x*300.);
 vec3 IS=vec3(1.,.44,.135);c+=IS*e*ya*ti*2.5*smoothstep(.0,.2,k+(1.-A));
 float hl=textureLod(tI,uc,3.2).r,h2=textureLod(tI,uc,5.2).r;c+=IS*(hl*hl*.42+h2*h2*.75)*is*ic*(1.-G);
 /* köprüden geçen kervan fenerleri */
 for(int i=0;i<6;i++){float s=fract(t*.021+float(i)*.045+.12*step(3.,float(i)))*1.0;vec2 a=s<.25?mix(vec2(447.,492.),vec2(424.,488.5),s*4.):s<.62?mix(vec2(424.,488.5),vec2(358.,489.),(s-.25)/.37):mix(vec2(358.,489.),vec2(318.,470.),(s-.62)/.38);vec2 q=p-a-vec2(0.,-1.6+.3*sin(t*5.+float(i)));float s1=smoothstep(0.,.08,s)*smoothstep(1.,.85,s);c+=IS*(exp(-dot(q,q)*1.7)*1.6+exp(-dot(q,q)*.05)*.10)*s1*smoothstep(.75,.95,is);}
 c=mix(c,gs2,G);
 /* pozlama ve hafif kenar kararması */
 c*=1.-.20*smoothstep(.45,1.05,length((v-.5)*vec2(.9,1.15)))*a2;vec3 ak=1.-exp(-c*1.85);ak=mix(ak,ak*ak*(3.-2.*ak),.22);c=mix(c,ak*1.05,a2);
 c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(h1(gl_FragCoord.xy+fract(t)*61.)-.5)*(.012+.018*a2);o=vec4(c,1.);}`;
class S{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',FS);this.va=g.createVertexArray();this.T=[]}
 async yukle(){const g=this.g,A=['bozkir','kent','kat','isik','faz'],I=await Promise.all(A.map(n=>GL.yuk('ani/'+n+'.webp')));for(const[i,m]of I.entries()){this.T.push(GL.doku(g,m,{mip:A[i]==='isik'}));await bekle(0)}this.hazir=1}
 /* K: {x,y,z kamera, g akşam, ev kent, is ışık} */
 ciz(K,t){const g=this.g,c=this.c,u=this.P?.u;if(!g||!this.hazir||g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);['tF','tK','tM','tI','tZ'].forEach((a,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);g.uniform1i(u[a],i)});
  g.uniform1f(u.asp,c.height/c.width);g.uniform1f(u.t,t);g.uniform1f(u.g,K.g);g.uniform1f(u.ev,K.ev);g.uniform1f(u.is,K.is);g.uniform4f(u.kam,K.x,K.y,K.z,0);g.uniform3fv(u.du,DU.flat());g.drawArrays(g.TRIANGLES,0,3)}
}
/* t: 0 bugün, 1 bin yıl önce. as: ekran boyu/eni */
S.kur=(p,as,t=0,is=null)=>{const z0=Math.min(432,966/as),s=yum(0,1,p),z=z0*lerp(1,.945,s)+Math.sin(t*.13)*1.5,h=z*as;
 return{z,x:z/2+3+lerp(0,17,s)+Math.sin(t*.11)*1.5+1.5,y:kis(lerp(768-z0*as/2,768-z0*as/2-26,s),-199+h/2,767-h/2),g:yum(0,.62,p),ev:yum(.14,.80,p),is:is===null?yum(.36,1,p):is}};
return{S}})();
