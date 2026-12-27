'use strict';
/* Duvara tırman: dere, ladinler, kayalık, ön duvar ve avlu tek bir yükselişte. Bütün görüntüler gerçek fotoğraf; sis ve kamera canlandırma */
const Tirman=(()=>{
const FS=`in vec2 v;out vec4 o;uniform sampler2D tA,tB,tC,tD,tE,tN,m1,m2,tS,tL;uniform float asp,t,w1,w2,w3,wC,wD,sis,hiz;uniform vec3 kA,kE,kN,kB,kD;uniform vec4 dal[4];uniform vec4 dl2[4];
const mat3 HI=mat3(__HI__);
/* k: orta x, alt kenarın yeri, görünen genişlik */
vec2 yer(vec3 k,float th){return vec2(k.x+(v.x-.5)*k.z,k.y-(1.-v.y)*asp*k.z/th);}
vec4 bulut(vec2 q){vec3 a=texture(tS,q*.36+vec2(t*.0042,-t*.0016)).rgb,b=texture(tS,q*.83+vec2(-t*.0065,t*.0021)+a.rg*.07).rgb;float n=a.g*.55+b.b*.45,d=b.g*.6+a.b*.4;return vec4(n,d,a.b,b.r);}
vec3 isik(vec4 n,float y){float u=clamp(1.05-y*.62+(n.y-.5)*.85,0.,1.);return mix(vec3(.565,.628,.635),vec3(.945,.962,.958),u);}
void main(){vec2 q=vec2(v.x,v.y*asp);vec4 n=bulut(q+vec2(0.,-hiz));vec3 F=isik(n,v.y),c=F;
 if(w1>.001){vec2 u=yer(kA,1.349);float su=texture(m2,u).r;vec2 yo=normalize(u-vec2(.62,.58))*.022;float f1=fract(t*.42),f2=fract(t*.42+.5);
  vec3 r=texture(tA,u).rgb;if(su>.01){vec3 a1=mix(r,texture(tA,u-yo*f1).rgb,smoothstep(.55,.95,texture(m2,u-yo*f1).r)),a2=mix(r,texture(tA,u-yo*f2).rgb,smoothstep(.55,.95,texture(m2,u-yo*f2).r));float k=abs(f1*2.-1.);vec3 ak=mix(a1,a2,k);r=mix(r,ak*(.97+.10*n.w),smoothstep(.45,1.,su));}
  float gk=max(texture(m1,u).b,smoothstep(.03,-.06,u.y));float uz=smoothstep(.60,.06,u.y);r=mix(r,F,uz*.34);r=mix(r,F,gk);c=mix(c,r,w1);}
 if(w2>.001){vec2 u=yer(kE,.75);vec3 r=texture(tE,clamp(u,.002,.998)).rgb*1.05;r=mix(r,F,smoothstep(.06,-.10,u.y));r=mix(r,F,.18+.5*smoothstep(.35,.8,n.x)*.6);
  vec2 z=yer(kN,.45);vec4 a=texture(tN,z);a*=step(0.,z.y);a=mix(a,vec4(.045,.075,.05,1.),smoothstep(.90,1.,z.y));a.rgb=mix(a.rgb,F*a.a,.10+.22*smoothstep(.5,.0,z.y));r=r*(1.-a.a)+a.rgb;c=mix(c,r,w2);}
 if(w3>.001){vec2 u=yer(kB,1.3333);vec3 h=HI*vec3(u,1.);vec2 z=h.xy/h.z;float mb=texture(m1,u).g;vec3 r=mix(texture(tB,clamp(u,.001,.999)).rgb,F,max(mb,smoothstep(.07,.0,u.y+(n.x-.5)*.05)));
  float ic=smoothstep(.0,.13,z.x)*smoothstep(1.,.86,z.x)*smoothstep(.0,.10,z.y)*smoothstep(1.,.88,z.y);float ti=smoothstep(.0,.13,z.x)*smoothstep(1.,.86,z.x)*smoothstep(.0,.16,z.y)*step(z.y,1.);ic=mix(ic,ti,wC);ic*=step(0.,z.y);
  if(ic>.001){vec3 d=texture(tC,clamp(z,.001,.999)).rgb;d=mix(pow(d,vec3(.82))*vec3(.97,1.02,1.06)*.92+.075,d*vec3(1.,1.,.985)+.012,wC);r=mix(r,d,ic*smoothstep(0.,.35,wC));}
  r=mix(vec3(dot(r,vec3(.3,.59,.11)))*vec3(.98,1.01,1.02),r,.80);
  /* kayalığın üstünü ve vadinin dibini tutan sis */
  float us=smoothstep(.30,-.10,v.y+(n.x-.5)*.55)*smoothstep(.15,.75,wC)*(1.-wD);float al=smoothstep(.80,1.22,v.y+(n.x-.5)*.75)*(1.-smoothstep(.2,.9,wC));r=mix(r,F,max(us*.94,al*.40));r=mix(r,vec3(.055,.10,.065),smoothstep(.90,1.,u.y)*(1.-wC*wC));
  if(wD>.001){vec2 y=yer(kD,1.34);float g=texture(m2,y).g;g=max(g,smoothstep(.02,-.08,y.y));vec3 a=texture(tD,clamp(y,.002,.998)).rgb;a=mix(a,F*1.02,g);a=mix(a,vec3(.075,.085,.08),smoothstep(.93,1.,y.y));float on=texture(m1,clamp(z,.001,.999)).r*step(0.,z.y);
   float ay=smoothstep(.0,1.,wD*1.6-(n.y*.6));vec3 ar=mix(r,a,ay);ar=mix(ar,F,(1.-abs(ay*2.-1.))*.62);
   r=mix(ar,r,on);}
  c=mix(c,r,w3);}
 /* sis: aşağıdan yukarı geçen bulut */
 float yo=smoothstep(1.35-1.9*sis,.25,1.-abs(v.y-.52)*.4-n.x*.8);float k=smoothstep(.86-sis*1.15,1.22-sis*1.05,n.x*.72+n.y*.38);k=max(k,smoothstep(.72,1.,sis));c=mix(c,F,clamp(k,0.,1.)*min(1.,sis*1.9));
 /* önden geçen ladin dalları */
 for(int i=0;i<4;i++){vec4 d=dal[i];if(d.y>1.7||d.y<-.95)continue;vec2 p=(v-d.xy)*vec2(1.,asp);float s=sin(d.w),co=cos(d.w);p=vec2(co*p.x+s*p.y,-s*p.x+co*p.y)/d.z;p.x*=dl2[i].x;p=vec2(p.x+.02,p.y/.8097+.38);if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)continue;vec4 a=texture(tL,p,dl2[i].y);a.rgb*=dl2[i].z;a*=smoothstep(1.,.90,p.y);a.rgb=mix(a.rgb,F*a.a,.05+.16*sis);c=c*(1.-a.a)+a.rgb;}
 float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.96);c*=vec3(.985,1.,.995);c*=1.-.16*smoothstep(.55,1.15,length((v-.5)*vec2(1.,1.25)));o=vec4(c,1.);}`;
class S{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',FS.replace('__HI__',S.HI.map(x=>x.toFixed(6)).join(',')));this.va=g.createVertexArray();this.T=[]}
 async yukle(){const g=this.g,A=['a','b','c','d','e','n','m1','m2','s','dal'];const I=await Promise.all(A.map(n=>GL.yuk('sumela/'+n+'.webp')));for(const[i,m]of I.entries()){const n=A[i];this.T.push(GL.doku(g,m,{alfa:n==='n'||n==='dal',tekrar:n==='s',mip:n!=='m1'&&n!=='m2'}));await bekle(0)}this.hazir=1}
 /* K: kamera ve ağırlıklar */
 ciz(K,t){const g=this.g,u=this.P.u,c=this.c;if(!g||!this.hazir||g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);['tA','tB','tC','tD','tE','tN','m1','m2','tS','tL'].forEach((a,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);g.uniform1i(u[a],i)});
  g.uniform1f(u.asp,c.height/c.width);g.uniform1f(u.t,t);for(const k of['w1','w2','w3','wC','wD','sis','hiz'])g.uniform1f(u[k],K[k]);for(const k of['kA','kE','kN','kB','kD'])g.uniform3fv(u[k],K[k]);g.uniform4fv(u.dal,K.dal.flat());g.uniform4fv(u.dl2,K.dl2.flat());g.drawArrays(g.TRIANGLES,0,3)}
}
/* genel görünüşten ön duvarın yakın fotoğrafına geçiş: iki fotoğraf birbirine oturtuldu (sütun sırası) */
S.HI=[3.113029, -0.118106, -0.001433, 0.116152, 3.146475, -0.03974, -1.764091, -1.746569, 1.0];
const y=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
/* p: 0 dere, 1 avlu. as: ekran boyu/eni */
S.kur=(p,as,t=0)=>{const h=s=>as*s;/* foto yüksekliği = h/th */
 const sal=Math.sin(t*.31)*.004,sA=Math.min(.64,1.349/as*.97),sE=Math.min(.50,.75/as*1.0),sD=Math.min(.70,1.34/as*.985);
 const a=y(0,.26,p),e=y(.14,.44,p),b1=y(.36,.60,p),b2=y(.56,.80,p),b3=y(.74,1,p),zB=lerp(Math.min(.70,1.3333/as*1.04),.62,b1),z2=Math.exp(lerp(Math.log(zB),Math.log(.205),b2)),z=lerp(z2,.185,b3);
 /* yakınlaşırken ön duvarın orta noktası ekranda kalır */
 const mx=lerp(lerp(.60,.63,b1),.6875,b2),my=lerp(lerp(.70,.665,b1),.685,b2),alt=Math.min(1.10,my+(lerp(.47,.50,b2))*h(z)/1.3333)-b3*.150;
 const K={w1:1-y(.165,.215,p),w2:y(.165,.215,p)*(1-y(.405,.46,p)),w3:y(.405,.46,p),wC:y(.56,.74,p),wD:y(.745,.87,p),hiz:p*2.2,
  sis:Math.max(.10+.10*p,1.02*Math.exp(-(((p-.19)/.046)**2)),1.02*Math.exp(-(((p-.432)/.044)**2)),.30*Math.exp(-(((p-.79)/.05)**2)))*(1-.55*y(.86,1,p)),
  kA:[.63+sal,1-.16*a*a-.20*a,lerp(sA,sA*.90,a)],kE:[.30+sal*.5,lerp(.99,.80,e),sE*.98],kN:[.30+sal,lerp(1.62,.80,e),sE*lerp(.98,.90,e)],
  kB:[mx+sal*z,alt,z],kD:[lerp(.50,.395,b3)+sal,lerp(1.22,1.10,b3),sD*lerp(.88,1,b3)]};
 K.dal=[[-.16,-1+(p-.0)*8.4,1.02,.42],[1.18,-1.25+(p-.0)*7.4,.92,-.30],[-.22,-.8+(p-.262)*7.2,1.05,.16],[1.24,-1.0+(p-.268)*8.2,1.1,-.46]].map(d=>[d[0],d[1],d[2],d[3]+Math.sin(t*.8+d[0]*2)*.015]);
 K.dl2=[[1,2.6,.60],[-1,1.7,.78],[1,1.3,.84],[-1,2.8,.62]].map(d=>[...d,0]);return K};
return{S}})();
