/* gaga.js: hayvanın kendi gözünden kendi gagası. Gerçek gaga fotoğrafının dokusu, ıslak deri ışığı, binlerce alıcı nokta ve yayılan ışık dalgası */
'use strict';
/* gaganın biçimi: l 0 uç, 1 dip; s ekrandaki payı. İki dilde aynı formül */
const gBic=l=>{const t=l<.42?Math.pow(Math.max(0,1-Math.pow(1-Math.max(l,0)/.42,2.25)),1/2.25):1;return t*(1-.25*yum(.42,.88,l))},gUz=s=>s*1.95/(1+.95*s),gEk=l=>l/(1.95-.95*l);
const GORT=`uniform vec2 en;uniform vec4 yr;uniform float don,t,dip,ay;uniform vec2 O;uniform vec4 yas,guc;uniform float L;
const vec3 VR=vec3(.24,1.,.74);
float bic(float l){float q=l<.42?pow(max(0.,1.-pow(1.-max(l,0.)/.42,2.25)),1./2.25):1.;return q*(1.-.25*smoothstep(.42,.88,l));}
/* yr: uç y, dip y, yarım en, kayma */
float cx(float s){return en.x*.5+yr.w+don*(1.-s)*(1.-s)*en.x*.13;}
float hw(float s,float l){return yr.z*bic(l)*mix(.80,1.42,s);}
/* alıcıların uyarılması: avın yanından doğup gaganın üstünde yayılan dalga */
float uyar(float u,float l){vec2 p=vec2(u*bic(l),l*1.9);float r=distance(p,O),k=0.;for(int i=0;i<4;i++){float x=yas[i]-r/2.7;if(x>0.)k+=guc[i]*exp(-x*3.1)*(1.-exp(-x*26.))*exp(-r*mix(1.18,.30,L));}return k;}`;
class Gaga{
  constructor(c){this.c=c}
  async kur(){const g=this.g=GL.ac(this.c,{alpha:false});const[a,b]=await Promise.all([GL.yuk('ornitorenk/gaga.avif'),GL.yuk('ornitorenk/karides.avif')]);this.gi=a;this.ki=b;if(!g){this.x=this.c.getContext('2d');this.n=Gaga.nokta(26,46,120);this.sp=this.isik();return 0}
    this.A=GL.prog(g,GL.tam,GORT+`in vec2 v;uniform sampler2D dk,kr;uniform vec4 kar;uniform vec3 krs;uniform float ac,ilk,yz;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5);}vec2 h2(vec2 q){return vec2(h1(q),h1(q+17.3));}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
/* çakıl: en yakın taşın kubbesi */
vec3 tas(vec2 q){vec2 i=floor(q),f=fract(q),m=vec2(0.);float d=9.,e=9.,n=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=vec2(x,y),r=h2(i+c)*.7+.15,k2=(c+r-f)*vec2(1.,1.1+.5*h1(i+c+9.));float k=length(k2);if(k<d){e=d;d=k;n=h1(i+c+3.);m=k2;}else e=min(e,k);}float st=min(smoothstep(.0,.20,e-d),smoothstep(.60,.40,d));return vec3(st*clamp(.55+m.y*1.35+m.x*.5,.05,1.4)*(1.-.55*d),n,st);}
float yuk(float u,float l){float a=abs(u),b=bic(l);vec2 q=vec2(a*b,(l-.235)*2.4);return .30*b*pow(max(0.,1.-pow(a,3.2)),.62)+.030*smoothstep(1.,.93,a)-.030*exp(-pow((a-.50)*3.4,2.))*smoothstep(1.,.4,l)+.055*exp(-dot(q,q)*11.)-.10*pow(max(0.,1.-l/.34),2.)+.10*smoothstep(.86,.905,l+.06*u*u)-.13*smoothstep(.945,.965,l+.06*u*u);}
/* burun deliği: eğik ince yarık; x uzaklık, y yarığın altındaki parlak dudak */
vec2 bur(float u,float l){vec2 q=vec2(abs(u)*bic(l)-.105,(l-.235)*2.5);q=vec2(q.x*.90-q.y*.44,q.x*.44+q.y*.90);q.x-=q.y*q.y*2.;return vec2(length(vec2(q.x/.021,q.y/.056)),length(vec2((q.x-.032)/.019,q.y/.066)));}
mat2 DN=mat2(.8,.6,-.6,.8);
void main(){vec2 p=vec2(v.x,1.-v.y)*en;float U=en.x;
 /* dere dibi */
 float ho=en.y*.04,dy=max(p.y-ho,1.)/en.y,dr=.34/dy;vec2 w=vec2((p.x-U*.5)/U*dr*1.7,dr*1.55);float cs=cos(dip),sn=sin(dip);w=vec2(w.x*cs+w.y*sn,w.y*cs-w.x*sn)+vec2(0.,ilk);
 vec3 T=tas(w*3.6),T2=tas(w*8.3+7.),T3=tas(w*15.+3.);float ta=T3.x*.55*(.4+.7*T3.y);ta=mix(ta,T2.x*(.35+.8*T2.y),T2.z*step(.35,T2.y));ta=mix(ta,T.x*(.45+.7*T.y),T.z*step(.60,T.y));float ku=gu(w*.9);
 float yk=exp(-max(dr-.55,0.)*1.05);vec3 zc=mix(vec3(.34,.24,.15),vec3(.22,.25,.15),ku);vec3 c=zc*(ta*.95+.05)*yk*(.075+ay*.55);
 vec2 tp=vec2(cx(0.),yr.x+yr.z*.22);float td=length((p-tp)*vec2(1.,1.3))/U;float par=L*.50+dot(guc,exp(-yas*3.))*.20*exp(-length(O-vec2(0.,-.05))*.8);c+=(VR*.62+zc*.9)*1.15*(ta*1.05+.03)*par*exp(-td*3.0)*yk;c+=VR*par*.055*exp(-td*4.4);
 /* yüzeyden gelen ışık (dalışın sonu) */
 float hz=gu(vec2(p.x/U*5.+p.y/en.y*2.,t*.5))*.6+.4*gu(vec2(p.x/U*13.-p.y/en.y*3.,t*.8));c+=yz*(vec3(.60,.46,.22)*.62*exp(-p.y/en.y*2.6)*(.65+.7*hz)+vec3(.16,.13,.05)*.6);
 /* av: gerçek karides fotoğrafı */
 if(krs.z>0.){vec2 q=(p-kar.xy)/kar.zw;float a=krs.y;q=vec2(q.x*cos(a)+q.y*sin(a)*kar.w/kar.z,q.y*cos(a)-q.x*sin(a)*kar.z/kar.w)*.5+.5;if(krs.x<0.)q.x=1.-q.x;float gz=length((p-kar.xy)/kar.z);c+=(VR*.34+vec3(.18))*zc*3.2*(ta*.8+.15)*krs.z*exp(-gz*1.5);c+=(VR*.10+.05)*krs.z*exp(-gz*2.1);
  if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 k=texture(kr,q);vec3 r=k.rgb/max(k.a,.004);c=mix(c,r*(1.12+.2*krs.z)+VR*.10,k.a*min(1.,krs.z*1.6));}}
 /* gaga */
 float s=(p.y-yr.x)/(yr.y-yr.x);
 if(s>-.02){s=max(s,0.);float l=s*1.95/(1.+.95*s),b=hw(s,l),x=p.x-cx(s),u=x/max(b,1.);
  /* gövde gölgesi */float go=exp(-max(abs(x)-b,0.)/(U*.05));c*=1.-.72*go*step(b,abs(x));
  float ke=smoothstep(-.6,1.1,b-abs(x));if(ke>0.){u=clamp(u,-.999,.999);
   float du=.012,dl=.012,h0=yuk(u,l),nx=(yuk(clamp(u+du,-.999,.999),l)-yuk(clamp(u-du,-.999,.999),l))/(2.*du),ny=(yuk(u,l+dl)-yuk(u,l-dl))/(2.*dl);
   vec2 tu=vec2(u*.5+.5,clamp(l/.92,0.,.995));float d0=texture(dk,tu).r,d1=texture(dk,tu+vec2(.004,0.)).r,d2=texture(dk,tu+vec2(0.,.004)).r;
   vec2 gq=DN*vec2(u*bic(l)*120.,l*150.);float gz=.55*gu(gq)+.45*gu(DN*gq*2.3),g2=.55*gu(gq+DN*vec2(.8,0.))+.45*gu(DN*(gq+DN*vec2(.8,0.))*2.3),g3=.55*gu(gq+DN*vec2(0.,.8))+.45*gu(DN*(gq+DN*vec2(0.,.8))*2.3);
   vec3 n=normalize(vec3(-nx*1.25/max(bic(l),.3)-(d1-d0)*2.2-(g2-gz)*.17,-ny*.60-(d2-d0)*2.2-(g3-gz)*.17,1.));
   float kf=smoothstep(.948,.962,l+.06*u*u);/* alın kıvrımının arkası: ıslak kürk */
   vec3 tb=vec3(.150,.176,.226)*pow(d0*2.5,1.25)*(.84+.32*gz);tb=mix(tb,vec3(.25,.195,.215)*(.55+d0),smoothstep(.915,.99,abs(u))*.8);
   vec3 I1=normalize(vec3(.30,-.62,.70)),I2=normalize(vec3(-.85,-.20,.42));vec3 V=normalize(vec3(-x/U*.7,.46,.86));
   float df=max(dot(n,I1),0.),nh=max(dot(n,normalize(I1+V)),0.),sp=pow(nh,150.),sp2=pow(nh,11.),sr=pow(max(dot(n,normalize(I2+V)),0.),18.);float isl=smoothstep(.30,.72,gu(vec2(u*4.+1.,l*9.)));
   float par2=.86+ay*1.4+yz*1.0;vec3 r=tb*(.12+1.30*df)*par2+vec3(.60,.72,.82)*(sp*.55*isl+sp2*.115*(.35+1.6*d0)+sr*.13*(.4+1.4*d0))*par2;
   r+=vec3(.12,.18,.21)*pow(1.-n.z,2.4)*.9;
   vec2 bu=bur(u,l);r=mix(r,r*1.5+vec3(.30,.36,.42)*(.10+.5*df)*par2*.55,exp(-pow(bu.y,3.)));
   float a=uyar(u,l),q=a*(.42+.58*d0)+L*.36*(.75+.25*sin(t*5.+l*9.));
   r+=VR*q*(.22+.42*n.z)*(1.-kf)*.92+vec3(.8,1.,.95)*(sp+sr*.4)*q*.55;
   r*=1.-.94*exp(-pow(bu.x,4.));r*=1.-.35*exp(-pow(bu.x*.55,2.));
   float eg=(hw(s+.01,(s+.01)*1.95/(1.+.95*(s+.01)))-b)/(.01*(yr.y-yr.x)),kd=(b-abs(x))/sqrt(1.+eg*eg);r*=1.-.45*exp(-pow((kd-10.)/4.,2.))*(1.-kf);r+=(vec3(.34,.29,.33)*(.45+.75*df)*par2+VR*q*.5)*exp(-pow((kd-3.4)/2.6,2.))*(.55+.45*isl)*.55*(1.-kf);
   if(kf>0.){float kl=gu(vec2(x/U*170.+gu(vec2(x/U*30.,p.y/U*9.))*5.,p.y/U*16.));vec3 kk=vec3(.115,.072,.044)*(.35+1.5*kl*kl)*par2;kk+=VR*par*.10*kl;r=mix(r,kk,kf);}
   r*=1.-.55*smoothstep(.93,.947,l+.06*u*u)*(1.-kf);
   c=mix(c,r,ke);}}
 c+=(VR*.5+.35)*ac*exp(-td*2.4);c+=(h1(p+fract(t)*60.)-.5)*.014;o=vec4(c,1.);}`);
    this.B=GL.prog(g,GORT+`layout(location=0)in vec4 a;uniform float oz;out vec2 r;out float b;
void main(){float l=a.y,s=l/(1.95-.95*l),y=mix(yr.x,yr.y,s),x=cx(s)+a.x*hw(s,l);float k=uyar(a.x,l);float e=a.z*.42;b=smoothstep(e,e+.30,k)*(.55+.45*sin(t*(9.+a.w*22.)+a.z*40.));float lt=L*smoothstep(a.w*.55,1.,L+.45)*(.52+.48*sin(t*(3.+a.z*7.)+a.w*44.));b=max(b,lt);b*=smoothstep(.955,.93,l+.06*a.x*a.x);r=a.zw;
 gl_Position=vec4(x/en.x*2.-1.,1.-y/en.y*2.,0.,1.);gl_PointSize=oz*mix(.66,1.7,s)*(1.4+a.w*1.1+b*(2.2+pow(a.z,5.)*15.));}`,`in vec2 r;in float b;out vec4 o;
void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q);if(d>1.)discard;float c=exp(-d*d*(b>.05?9.:2.5)),h=exp(-d*3.6)*.42*b,y=max(0.,1.-abs(q.x)*9.)*max(0.,1.-abs(q.y))+max(0.,1.-abs(q.y)*9.)*max(0.,1.-abs(q.x));float i=c*(.10+b*1.25)+h+y*b*b*.55*r.x;vec3 k=mix(vec3(.10,.62,.52),mix(vec3(.30,1.,.78),vec3(1.),c*b*.8),smoothstep(.0,.5,b));o=vec4(k*i,0.);}`);
    const N=this.n=Gaga.nokta(33,176,1500);this.va=g.createVertexArray();g.bindVertexArray(this.va);const bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,N,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);this.v0=g.createVertexArray();
    this.d=[GL.doku(g,a),GL.doku(g,b,{alfa:1})];return 1}
  /* alıcılar gerçekte de gaganın önünden arkasına uzanan sıralar hâlindedir */
  static nokta(sr,bo,dg){let z=7;const r=()=>(z=(z*16807)%2147483647)/2147483647,o=[];for(let i=0;i<sr;i++)for(let j=0;j<bo;j++){const u=(i+.5)/sr*2-1+(r()-.5)*.026,l=.012+(j+r())/bo*.93;if(Math.abs(u)<.972&&gBic(l)>.1)o.push(u,l,r(),r())}for(let i=0;i<dg;i++)o.push((r()*2-1)*.97,.012+r()*.93,r(),r());return new Float32Array(o)}
  yer(M,a){const{W,H}=M,e=Math.min(W*.425,H*.265),y0=a.ut+(a.at||0)*-H*.055;return[y0,H*1.085-(a.at||0)*H*.02,e*(1+(a.at||0)*.06),(a.kay||0)]}
  ciz(M,a){const g=this.g,Y=this.yer(M,a);if(!g)return this.sade(M,a,Y);if(g.isContextLost()||!this.d)return;const{c}=this;g.viewport(0,0,c.width,c.height);
    for(const P of[this.A,this.B]){g.useProgram(P.p);const u=P.u;g.uniform2f(u.en,M.W,M.H);g.uniform4f(u.yr,...Y);g.uniform1f(u.don,a.don);g.uniform1f(u.t,a.t);u.dip&&g.uniform1f(u.dip,a.yon);u.ay&&g.uniform1f(u.ay,a.ay||0);g.uniform2f(u.O,...a.O);g.uniform4f(u.yas,...a.yas);g.uniform4f(u.guc,...a.guc);g.uniform1f(u.L,a.L);
      if(P===this.A){g.disable(g.BLEND);g.bindVertexArray(this.v0);this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});g.uniform1i(u.dk,0);g.uniform1i(u.kr,1);g.uniform4f(u.kar,...(a.kar||[0,0,1,1]));g.uniform3f(u.krs,...(a.krs||[1,0,0]));g.uniform1f(u.ac,a.ac||0);g.uniform1f(u.ilk,a.ilk||0);g.uniform1f(u.yz,a.yz||0);g.drawArrays(g.TRIANGLES,0,3)}
      else{g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(this.va);g.uniform1f(u.oz,c.width/M.W);g.drawArrays(g.POINTS,0,this.n.length/4)}}}
  /* WebGL yoksa: aynı gaga, daha az noktayla */
  isik(){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);[[0,'#fff'],[.2,'#8bffdc'],[.5,'#2fd9a440'],[1,'#2fd9a400']].forEach(k=>g.addColorStop(...k));x.fillStyle=g;x.fillRect(0,0,32,32);return c}
  sade(M,a,[y0,y1,e,kay]){const x=this.x,{W,H}=M,o=this.c.width/W;x.setTransform(o,0,0,o,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a.yz?'#6b5226':'#060503');g.addColorStop(1,'#120d07');x.fillStyle=g;x.fillRect(0,0,W,H);const X=s=>W/2+kay+a.don*(1-s)*(1-s)*W*.13,B=(s,l)=>e*gBic(l)*lerp(.80,1.42,s),Yy=s=>lerp(y0,y1,s);
    g=x.createRadialGradient(W/2,y0,0,W/2,y0,W*.7);g.addColorStop(0,`rgba(70,255,190,${.05+a.L*.25+(a.ac||0)*.4})`);g.addColorStop(1,'#46ffbe00');x.fillStyle=g;x.fillRect(0,0,W,H);
    if(a.krs&&a.krs[2]>.02){x.save();x.globalAlpha=Math.min(1,a.krs[2]*1.4);x.translate(a.kar[0],a.kar[1]);x.scale(a.krs[0],1);x.drawImage(this.ki,-a.kar[2],-a.kar[3],a.kar[2]*2,a.kar[3]*2);x.restore()}
    x.save();x.beginPath();for(let i=0;i<=60;i++){const s=i/60;x.lineTo(X(s)-B(s,gUz(s)),Yy(s))}for(let i=60;i>=0;i--){const s=i/60;x.lineTo(X(s)+B(s,gUz(s)),Yy(s))}x.closePath();x.clip();g=x.createLinearGradient(W/2-e,0,W/2+e,0);['#1b2029','#465463','#5d6e7e','#3b4754','#171b23'].forEach((k,i)=>g.addColorStop(i/4,k));x.fillStyle=g;x.fillRect(0,0,W,H+40);x.globalCompositeOperation='overlay';x.globalAlpha=.8;x.drawImage(this.gi,W/2-e*1.1,y0,e*2.2,y1-y0);x.globalAlpha=1;x.globalCompositeOperation='source-over';g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#0000');g.addColorStop(1,'#0009');x.fillStyle=g;x.fillRect(0,0,W,H+40);x.restore();
    x.globalCompositeOperation='lighter';const n=this.n;for(let i=0;i<n.length;i+=4){const u=n[i],l=n[i+1],s=gEk(l),r=Math.hypot(u*gBic(l)-a.O[0],l*1.9-a.O[1]);let k=0;for(let j=0;j<4;j++){const q=a.yas[j]-r/2.7;if(q>0)k+=a.guc[j]*Math.exp(-q*3.1)*(1-Math.exp(-q*26))*Math.exp(-r*lerp(1.18,.3,a.L))}k=Math.max(yum(n[i+2]*.4,n[i+2]*.4+.3,k),a.L*(.5+.5*Math.sin(a.t*(3+n[i+2]*7)+n[i+3]*44)));x.globalAlpha=.10+k*.9;const z=(2.5+k*11)*lerp(.8,1.3,s);x.drawImage(this.sp,X(s)+u*B(s,l)-z/2,Yy(s)-z/2,z,z)}x.globalAlpha=1;x.globalCompositeOperation='source-over'}
}
