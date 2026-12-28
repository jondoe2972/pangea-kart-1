/* alfabe (özel kart): taşa kazılı resim yana çekildikçe harfe dönüşür. Öküz başı döner, A olur; dalga M, yılan N, göz O, avuç K olur.
   Oyuk, çizgilere uzaklıktan hesaplanır; ışık yandan vurur. Duraklar: Sina, Fenike, Yunan, bugün. Hiçbir şey kendi ilerlemez. */
'use strict';
{const dg=(n,rx,ry,g=1)=>Array.from({length:n+1},(_,i)=>{const a=i/n*6.28319;return[Math.cos(a)*rx,Math.sin(a)*ry*(g?1:Math.abs(Math.sin(a)))]}),ar=P=>P.flatMap((p,i)=>i?[[(p[0]+P[i-1][0])/2,(p[1]+P[i-1][1])/2],p]:[p]);
/* her harf: çizgiler [durak][çizgi][nokta]; don: saat yönünde çeyrek dönüş; ay: ayna */
const HARF={
 A:{don:[0,1,2,2],ay:[1,1,1,1],c:[
  [[[0,-.78],[-.32,.16]],[[0,-.78],[.32,.16]],[[-.32,.16],[.32,.16]],[[-.32,.16],[-.68,.36],[-.6,.86]],[[.32,.16],[.68,.36],[.6,.86]],[[-.13,-.06],[-.13,-.1]],[[.13,-.06],[.13,-.1]]],
  [[[0,-.72],[-.34,.08]],[[0,-.72],[.34,.08]],[[-.78,.08],[.78,.08]],[[-.34,.08],[-.45,.33],[-.56,.6]],[[.34,.08],[.45,.33],[.56,.6]],[[0,.08],[0,.08]],[[0,.08],[0,.08]]],
  [[[0,-.84],[-.4,.24]],[[0,-.84],[.4,.24]],[[-.4,.24],[.4,.24]],[[-.4,.24],[-.51,.54],[-.62,.84]],[[.4,.24],[.51,.54],[.62,.84]],[[0,.24],[0,.24]],[[0,.24],[0,.24]]],
  [[[0,-.8],[-.44,.32]],[[0,-.8],[.44,.32]],[[-.44,.32],[.44,.32]],[[-.44,.32],[-.54,.56],[-.64,.8]],[[.44,.32],[.54,.56],[.64,.8]],[[0,.32],[0,.32]],[[0,.32],[0,.32]]]]},
 M:{don:[0,0,0,0],ay:[1,1,-1,-1],c:[
  [[[-.9,-.16],[-.6,.2],[-.3,-.2],[0,.2],[.3,-.2],[.6,.2],[.9,-.16]]],
  [[[-.78,.14],[-.55,.6],[-.28,.12],[0,.62],[.24,.14],[.5,.7],[.26,-.86]]],
  [[[-.5,-.3],[-.5,.3],[-.5,.76],[.04,.02],[.58,.76],[.6,-.1],[.62,-.88]]],
  [[[-.7,-.8],[-.7,0],[-.7,.8],[0,-.3],[.7,.8],[.7,0],[.7,-.8]]]]},
 N:{don:[0,0,0,0],ay:[1,1,-1,-1],c:[
  [[[-.95,.12],[-.82,-.1],[-.65,-.2],[-.47,-.1],[-.34,.12],[-.19,.24],[-.02,.14],[.11,-.08],[.26,-.2],[.44,-.1],[.56,.14],[.7,.34],[.9,.3]],[[.9,.3],[.78,.16]]],
  [ar([[-.42,.78],[-.45,.46],[-.48,.1],[-.1,.24],[.32,.4],[.26,-.24],[.18,-.88]]),[[.18,-.88],[.18,-.88]]],
  [ar([[-.48,.8],[-.48,.38],[-.48,-.1],[0,.36],[.48,.8],[.48,-.04],[.48,-.88]]),[[.48,-.88],[.48,-.88]]],
  [ar([[-.58,.8],[-.58,0],[-.58,-.8],[0,0],[.58,.8],[.58,0],[.58,-.8]]),[[.58,-.8],[.58,-.8]]]]},
 O:{don:[0,0,0,0],ay:[1,1,1,1],c:[[dg(36,.92,.5,0),dg(4,.17,.17)],[dg(36,.56,.56),dg(4,0,0)],[dg(36,.62,.62),dg(4,0,0)],[dg(36,.72,.8),dg(4,0,0)]]},
 K:{don:[0,0,0,0],ay:[1,1,-1,-1],c:[
  [[[0,-.2],[-.3,.12],[-.56,.42]],[[0,-.2],[-.12,.28],[-.24,.76]],[[0,-.2],[.08,.3],[.13,.8]],[[0,-.2],[.26,.2],[.5,.6]],[[0,-.2],[0,-.86]]],
  [[[.2,-.02],[-.2,.16],[-.62,.34]],[[.2,-.02],[-.06,.36],[-.3,.78]],[[.2,-.02],[.2,-.02],[.2,-.02]],[[.2,-.02],[.27,.36],[.34,.76]],[[.2,-.02],[.06,-.88]]],
  [[[.44,0],[0,-.34],[-.46,-.72]],[[.44,0],[0,.36],[-.46,.74]],[[.44,0],[.44,0],[.44,0]],[[.44,0],[.44,.42],[.44,.86]],[[.44,0],[.44,-.86]]],
  [[[.3,.08],[-.1,-.36],[-.54,-.8]],[[.56,-.16],[.0,.32],[-.54,.8]],[[.3,.08],[.3,.08],[.3,.08]],[[.56,-.16],[.56,.32],[.56,.8]],[[.56,-.16],[.56,-.8]]]]}};
const NS=42,KAL=[.112,.1,.088,.13];
KALIP.alfabe={css:1,
 kunye:{n:'Tarihler yaklaşıktır.',c:'Taş ve oyma canlandırmadır. İşaretlerin biçimi, o dönemin yazıtlarına göre sadeleştirildi.'},
 sayfalar(K,v){return[K.kapak(),{id:'harf',ad:'Resimden harfe',ek:'alf',yer:'alt',html:`<canvas class="ta" role="img" aria-label="Taşa kazılı harf"></canvas><i class="kr"></i><div class="yo" data-tut="yan" tabindex="0" role="slider" aria-label="Harfin değişimi" aria-valuemin="0" aria-valuemax="3"></div><div class="yz"><div class="ev" aria-live="polite"><b class="e"></b><p class="c"></p></div></div><div class="hr" role="group" aria-label="Harf seç">${v.harf.map(h=>`<button>${h.h}</button>`).join('')}</div><div class="yd"><button class="g" aria-label="Geri"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b class="fr"></b><button class="i" aria-label="İleri"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`},...K.bilgi(),K.soru()]},
 kur(K,v){const q=s=>$('#harf '+s),ta=q('.ta'),yo=q('.yo'),Hb=[...document.querySelectorAll('#harf .hr button')];
  const CIZ=`uniform vec2 b,mr;uniform float bo,w,u,isi;uniform sampler2D uzk;uniform vec4 s[${NS}];uniform int say;uniform float ek[${NS}];in vec2 v;out vec4 c;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*ns(p);p=mat2(.8,.6,-.6,.8)*p*2.03+7.1;a*=.5;}return r;}
float kat(float n){return max(0.,1.-abs(u-n));}
float uk(vec2 p){return textureLod(uzk,p/2.4+.5,0.).r;}/* çizgilere uzaklık, küçük dokudan: yalnız gölge için */
float uz(vec2 p){if(uk(p)>.32)return 1.;float d=1.;for(int i=0;i<${NS};i++){if(i>=say)break;vec2 a=s[i].xy,e=s[i].zw-a,q=p-a;q-=e*clamp(dot(q,e)/max(dot(e,e),1e-6),0.,1.);d=min(d,length(q)+ek[i]);}return d;}
float oy(vec2 p){float k0=kat(0.),k1=kat(1.);float z=(ns(p*7.)+.5*ns(p*15.)-.75)*(.05*k0+.024*k1)+(ns(p*34.)-.5)*(.022*k0+.012*k1);float d=uz(p)+z;return clamp(1.-d/w,0.,1.);}
float yuz(vec2 p){float k0=kat(0.),k1=kat(1.),k2=kat(2.);float h=0.;
 if(k0>0.)h+=k0*(fb(p*vec2(1.6,4.5)+3.)*.16+fb(p*13.)*.05+ns(p*70.)*.010);if(k1>0.)h+=k1*(fb(p*3.5+9.)*.09+fb(p*20.)*.028);if(k2>0.)h+=k2*(fb(p*2.)*.02+ns(p*90.)*.0025);
 float o=oy(p);float dip=mix(o,smoothstep(0.,.35,o)*.8,kat(3.));/* bugünün harfi düz tabanlı */return h-dip*(.15*k0+.12*k1+.095*k2+.05*kat(3.));}
void main(){vec2 p=(v*b-mr)/bo;float k0=kat(0.),k1=kat(1.),k2=kat(2.),k3=kat(3.);float e=1.6/bo;float h=yuz(p);vec2 g=vec2(yuz(p+vec2(e,0))-h,yuz(p+vec2(0,e))-h)/e;vec3 n=normalize(vec3(-g*1.15,1.));
 float a=2.72+isi*.3;vec3 L=normalize(vec3(cos(a)*.95,sin(a)*.95,.62));float o=oy(p);
 /* oyuğun kendi gölgesi: ışığa doğru kısa yürüyüş */ float gl=0.;float dp=.15*k0+.12*k1+.095*k2+.05*k3,ho=-o*dp;for(int i=1;i<9;i++){float t=float(i)*.016;gl=max(gl,-clamp(1.-uk(p+L.xy*t)/w,0.,1.)*dp-(ho+L.z*t*.62));}gl=smoothstep(0.,.035,gl);
 float f1=fb(p*2.2+4.),f2=fb(p*9.),f3=ns(p*120.);
 vec3 t0=mix(vec3(.50,.27,.16),vec3(.72,.47,.29),f1)*(.72+.55*f2)*(.92+.16*f3);t0=mix(t0,vec3(.80,.62,.45),smoothstep(.55,.75,fb(p*vec2(1.2,5.)+11.))*.45);
 vec3 t1=mix(vec3(.27,.29,.29),vec3(.50,.51,.47),f1)*(.7+.6*f2)*(.9+.2*f3);
 float dm=abs(fb(p*1.7+vec2(fb(p*2.6)*1.6,2.))-.5);vec3 t2=mix(vec3(.44,.49,.55),vec3(.84,.86,.87),smoothstep(0.,.07,dm))*(.9+.14*f2);
 vec3 t3=vec3(.012,.115,.15)*(.9+.2*f2);vec3 r=t0*k0+t1*k1+t2*k2+t3*k3;
 float ol=smoothstep(.0,.25,o);r=mix(r,vec3(.93,.96,.95),ol*k3);r*=mix(1.,.56,ol*(1.-k3));
 float df=max(0.,dot(n,L));vec3 is=vec3(1.18,1.06,.92)*df*(1.-.85*gl)*1.12+vec3(.20,.25,.34)*(.55+.45*n.z);r*=mix(is,vec3(1.02),k3*.72);
 vec3 hv=normalize(L+vec3(0,0,1));r+=pow(max(0.,dot(n,hv)),60.)*(.10*k2+.05*k1)*(1.-gl);
 float vg=length((v-vec2(.42,.70))*vec2(1.05,.85));r*=mix(1.12,.30,smoothstep(.12,.82,vg));
 r=(r*(2.51*r+.03))/(r*(2.43*r+.59)+.14);r=pow(clamp(r,0.,1.),vec3(1./2.2));r+=(hs(v*b)-.5)/255.;c=vec4(r,1.);}`;
  const yum=x=>x*x*(3-2*x),O={u:0,hd:null,dok:0,h:0,ey:'',eski:-1,
   duzen(){const m=K.M;if(!m)return;this.W=m.W;this.H=m.H;const o=Math.min(devicePixelRatio||1,1.5),w=Math.round(m.W*o),h=Math.round(m.H*o);this.o=o;if(ta.width!==w||ta.height!==h){ta.width=w;ta.height=h}
    const e=q('.e'),c=q('.c'),t=[e.textContent,c.textContent];let H=0;for(const d of v.harf)for(const a of d.d){e.textContent=a[0];c.textContent=a[1];H=Math.max(H,q('.ev').offsetHeight)}e.textContent=t[0];c.textContent=t[1];q('.yz').style.height=H+'px';
    const alt=q('.yz').getBoundingClientRect().top-q('.ta').getBoundingClientRect().top,us=62;this.my=(us+alt)/2;this.bo=Math.min(m.W*.40,(alt-us)*.46);this.eski=-1;this.ciz()},
   yukle(){if(this.g)return;const g=GL.ac(ta,{alpha:false,preserveDrawingBuffer:true});if(!g){ta.classList.add('yok');return}this.p=GL.prog(g,GL.tam,CIZ);this.g=g;ta.addEventListener('webglcontextlost',()=>{this.g=null;ta.classList.add('yok')});this.eski=-1;this.ciz()},
   cizgi(){const H=HARF[v.harf[this.h].h],i=Math.min(2,Math.floor(this.u)),k=yum(this.u-i),A=H.c[i],B=H.c[i+1],r=-lerp(H.don[i],H.don[i+1],k)*Math.PI/2,ay=Math.cos((1-lerp(H.ay[i],H.ay[i+1],k))*Math.PI/2),C=Math.cos(r),S=Math.sin(r),o=new Float32Array(NS*4).fill(9),E=this.E=new Float32Array(NS);let n=0;
    const P=(a,b)=>{const x=lerp(a[0],b[0],k)*ay,y=lerp(a[1],b[1],k);return[x*C-y*S,x*S+y*C]};A.forEach((c,j)=>{for(let m=0;m<c.length-1;m++){o.set([...P(c[m],B[j][m]),...P(c[m+1],B[j][m+1])],n*4);if(H===HARF.O&&j)E[n]=i?.3:k*.3;n++}});this.n=n;return o},
   /* uzaklık dokusu işlemcide hesaplanır: 120x120, her değişimde bir kez */
   uzak(){const g=this.g,s=this.cizgi(),n=this.n,G=120,D=this.D=this.D||new Float32Array(G*G);let t=0;for(let y=0;y<G;y++)for(let x=0;x<G;x++,t++){const X=((x+.5)/G-.5)*2.4,Y=((y+.5)/G-.5)*2.4;let m=9;for(let i=0;i<n;i++){const a=s[i*4],b=s[i*4+1],ex=s[i*4+2]-a,ey=s[i*4+3]-b,qx=X-a,qy=Y-b,L=ex*ex+ey*ey,k=L>1e-6?Math.min(1,Math.max(0,(qx*ex+qy*ey)/L)):0,dx=qx-ex*k,dy=qy-ey*k,d=Math.sqrt(dx*dx+dy*dy)+this.E[i];if(d<m)m=d}D[t]=m}
    if(!this.dk){this.dk=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.dk);for(const[k,q]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,q)}
    g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.dk);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.R16F,G,G,0,g.RED,g.FLOAT,D);return s},
   ciz(){const g=this.g;if(!g||!this.bo)return;const z=this.u+this.h*10;if(z===this.eski)return;this.eski=z;const{p,u}=this.p,i=Math.min(2,Math.floor(this.u)),k=yum(this.u-i);g.viewport(0,0,ta.width,ta.height);g.useProgram(p);g.uniform2f(u.b,ta.width,ta.height);g.uniform2f(u.mr,ta.width/2,ta.height-this.my*this.o);g.uniform1f(u.bo,this.bo*this.o);g.uniform1f(u.w,lerp(KAL[i],KAL[i+1],k));g.uniform1f(u.u,i+k);g.uniform1f(u.isi,Math.sin(this.u*Math.PI));const cz=this.uzak();g.uniform1i(u.uzk,0);g.uniform4fv(u.s,cz);g.uniform1i(u.say,this.n);g.uniform1fv(u.ek,this.E);g.drawArrays(g.TRIANGLES,0,3)},
   yaz(hemen){const n=Math.round(this.u),a=this.h+'-'+n;q('.yd').classList.toggle('bas',n===0);q('.yd').classList.toggle('son',n===3);if(a===this.ey)return;this.ey=a;const d=v.harf[this.h].d[n],e=q('.ev'),k=()=>{q('.e').textContent=d[0];q('.c').textContent=d[1];q('.fr').textContent=v.donem[n];e.classList.remove('git')};yo.setAttribute('aria-valuenow',n);yo.setAttribute('aria-valuetext',v.donem[n]);clearTimeout(this.zm);if(sakin||hemen)k();else{e.classList.add('git');this.zm=setTimeout(k,150)}Ses.vur(900,2,.07,.16,'bandpass',0,340)},
   sec(h){this.h=h;Hb.forEach((b,i)=>{b.classList.toggle('a',i===h);b.setAttribute('aria-pressed',i===h)});this.u=0;this.hd=null;this.yaz();this.ciz()},
   git(n){this.hd=kis(n,0,3)},
   adim(dt){if(!this.dok&&this.hd!=null){const d=this.hd-this.u,h=dt*1.15;if(Math.abs(d)<=h||sakin){this.u=this.hd;this.hd=null}else this.u+=Math.sign(d)*h*Math.min(1.6,.55+Math.abs(d))}this.yaz();this.ciz()}};
  const hdf=()=>Math.round(O.hd??O.u);q('.g').onclick=()=>O.git(hdf()-1);q('.i').onclick=()=>O.git(hdf()+1);Hb.forEach((b,i)=>b.onclick=()=>O.sec(i));
  {let p=null;yo.addEventListener('pointerdown',e=>{if(e.isPrimary)p={x:e.clientX,y:e.clientY,u:O.u,o:0,X:e.clientX,T:e.timeStamp,hz:0}});
   addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.o){if(Math.abs(dx)<7&&Math.abs(dy)<7)return;if(Math.abs(dy)>Math.abs(dx)*1.2){p=null;return}p.o=1;p.x=e.clientX;p.u=O.u;O.dok=1;O.hd=null;return}const d=e.timeStamp-p.T;if(d>0){p.hz=lerp(p.hz,(e.clientX-p.X)/d,.5);p.X=e.clientX;p.T=e.timeStamp}O.u=kis(p.u-dx/(O.W*.62),0,3)});
   const bit=e=>{if(!p||!e.isPrimary)return;const z=p;p=null;if(!z.o)return;O.dok=0;const hz=e.timeStamp-z.T<90?z.hz:0;O.hd=kis(Math.abs(hz)>.35?(hz<0?Math.ceil(O.u):Math.floor(O.u)):Math.round(O.u),0,3)};addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
  yo.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();O.git(hdf()+d)}});
  K.P.find(p=>p.id==='harf').duzen=()=>O.duzen();window.OZEL=O;
  return{harf:{oyun:1,yukle(){return O.yukle()},boyut(){},gir(){O.dok=0;O.ey='';O.sec(0);O.yaz(1);O.duzen()},her(t,dt){if(!K.gecer)O.adim(Math.min(dt,.05))},cik(){}}}}};}
