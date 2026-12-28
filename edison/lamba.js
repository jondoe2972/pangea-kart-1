/* Ampul sahnesi: müzedeki iki gerçek lambanın fotoğrafından çıkarılan cam geçirgenliği, hesaplanan karbon tel ve onun aydınlattığı oda.
   Lamba tuvali 760 x 1200 birimdir. l1/l2.avif: sol yarı camın geçirgenliği, sağ yarı taban ve cam parıltısı. */
'use strict';
class Lamba{
 constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,antialias:false})}
 /* tel yolu → uzaklık, tel boyu, cam içi */
 alan(P,hy,hw,ax){const w=190,h=300,k=4,A=new Float32Array(w*h*4),Q=[];
  for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<7;j++){const t=j/7,f=n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t);Q.push([f(0),f(1),0])}}Q.push([...P.at(-1),0]);
  let L=0;for(let i=1;i<Q.length;i++)Q[i][2]=L+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);
  for(let y=0;y<h;y++){const Y=(y+.5)*k;let j=0;while(j<hy.length-2&&Y>hy[j+1])j++;const u=kis((Y-hy[j])/(hy[j+1]-hy[j])),b=hw[j]+(hw[j+1]-hw[j])*u;
   for(let x=0;x<w;x++){const X=(x+.5)*k;let m=1e9,s=0;for(let i=1;i<Q.length;i++){const a=Q[i-1],c=Q[i],dx=c[0]-a[0],dy=c[1]-a[1],n=dx*dx+dy*dy,t=kis(((X-a[0])*dx+(Y-a[1])*dy)/n),e=(X-a[0]-dx*t)**2+(Y-a[1]-dy*t)**2;if(e<m){m=e;s=(a[2]+Math.sqrt(n)*t)/L}}
    const o=(y*w+x)*4;A[o]=Math.sqrt(m);A[o+1]=s;A[o+2]=Y<hy[0]||Y>hy.at(-1)?2:Math.min(2,Math.abs(X-ax)/b);A[o+3]=1}}
  const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.FLOAT,A);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);return t}
 async yukle(){const g=this.g,[l1,l2,lab,so,sm]=await Promise.all(['l1','l2','lab','sokak','sokakm'].map(f=>GL.yuk('edison/'+f+'.avif')));
  this.d=[GL.doku(g,l1,{mip:1}),GL.doku(g,l2,{mip:1}),GL.doku(g,lab),GL.doku(g,so,{mip:1}),GL.doku(g,sm)];
  this.f=[this.alan([[357,494],[350,458],[332,414],[311,370],[299,325],[301,283],[318,250],[347,230],[381,224],[415,230],[444,250],[461,283],[463,325],[451,370],[430,414],[411,452],[402,472]],[180,190,215,262,315,372,425,470,510,535,552],[30,90,142,188,215,224,216,190,150,105,60],383),
   this.alan([[347,584],[344,480],[341,380],[338.500,290],[338,240],[343,215],[355,197],[372,189],[390,187],[410,189],[428,197],[440,213],[443,235],[443,290],[446,350],[452,430],[459,510],[462,594]],[126,140,160,200,250,300,340,400,450,500,550,600,650,700,800,885],[30,60,100,146,171,184,185,178,166,151,136,120,106,96,90,86],386)];
  this.p=GL.prog(g,'void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}',`out vec4 o;uniform vec2 en,ko;uniform float t,sc,isi,P,bam,kop,is,gun,sok,yak,lk;uniform sampler2D la,fi,lb,st,sm;
  float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec3 kor(float h){vec3 a=mix(vec3(1.,.055,.006),vec3(1.,.24,.030),smoothstep(.05,.42,h));a=mix(a,vec3(1.,.50,.17),smoothstep(.36,.68,h));return mix(a,vec3(1.,.74,.43),smoothstep(.66,1.,h));}
  vec3 oda(vec2 px,vec3 K){float k=max(en.x/900.,en.y/1500.);vec2 u=(px-vec2(0.,0.))/(k*vec2(900.,1500.));u.x+=(1.-en.x/(k*900.))*.32;
    vec3 a=lin(texture(lb,u).rgb);
    /* kabaca oda derinliği: sol duvar, arka duvar, yer, öndeki masa */
    float z=mix(2.1,4.4,smoothstep(0.,.95,u.x));float yer=1.02/max(u.y-.24,.05);z=min(z,max(yer,1.15));z=mix(z,1.25,smoothstep(.0,.03,min((u.y-.70)*1.,(u.x-.62))));
    vec3 p=vec3((u.x-.53)*.95*z,(u.y-.36)*1.5*z,z);vec3 d=p-vec3(0.,0.02,.75);float I=1.75/(dot(d,d)+.10);
    /* pencere: gece göğü ya da gündüz */
    vec2 w=(u-vec2(.715,.272))/vec2(.062,.104);float pe=smoothstep(1.06,.94,max(abs(w.x),abs(w.y)));float ps=smoothstep(.020,.008,u.x)*smoothstep(.09,.12,u.y)*smoothstep(.47,.44,u.y);pe=max(pe,ps);
    vec3 gok=mix(vec3(.055,.095,.170)/(1.+P*.8),vec3(.95,1.,1.05),gun);
    float wf=.30+1.3*exp(-dot(u-vec2(.70,.42),u-vec2(.70,.42))*7.)+1.1*exp(-u.x*6.)*smoothstep(.1,.5,u.y);
    vec3 amb=mix(vec3(.040,.062,.098)/(1.+P*2.),vec3(.42,.46,.50),gun)*wf;
    vec3 c=a*(amb+K*P*I*.86);
    return mix(c,gok*(.45+1.*a.g)+a*K*P*.03,pe);}
  void main(){vec2 px=vec2(gl_FragCoord.x,en.y-gl_FragCoord.y);vec3 c=vec3(0.);vec3 K=kor(isi);
   if(sok<.999){
    vec2 q=(px-ko)/sc;vec2 u=q/vec2(760.,1200.);float ic=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);
    c=oda(px,K);
    vec2 r=q-vec2(383.,mix(350.,365.,bam));float R=length(r);
    if(ic>.5){vec4 f=texture(fi,u);float en1=f.z,in_=smoothstep(1.05,.98,en1);
     /* camın içinden bakış: kenarda oda hafifçe bükülür */
     if(in_>.0){float e=smoothstep(.55,1.,max(en1,step(q.y,540.)*length(r/vec2(224.,190.))))*in_*(1.-smoothstep(480.,560.,q.y));c=mix(c,oda(px-r*sc*e*.55,K),in_*e);}
     vec3 T=lin(textureLod(la,vec2(u.x*.5*.998,u.y),0.).rgb),C=lin(textureLod(la,vec2(.501+u.x*.5*.998,u.y),0.).rgb);
     float tb=smoothstep(846.,862.,q.y);float kay=max(0.,1.-dot(T,vec3(.3334)));
     float nr=1./(1.+R*R/52000.);
     c*=T;
     float ke=max(smoothstep(.50,.98,en1),smoothstep(178.,150.,q.y)*step(en1,1.9));float kg=kay*(1.-kay*.86)*1.7;c+=bam*(smoothstep(.90,.975,en1)*(1.-smoothstep(.985,1.03,en1)))*(1.-tb)*(K*P*.20*nr+mix(vec3(.018,.030,.046),vec3(.1),gun));c+=kg*ke*(1.-.66*(1.-bam)*smoothstep(560.,640.,q.y))*(1.-tb)*vec3(.93,1.,.95)*(K*P*.85*nr+mix(vec3(.055,.085,.125)/(1.+P),vec3(.12),gun));c+=kay*(1.-ke)*(1.-tb)*in_*K*P*.10*nr;
     c+=pow(C,vec3(.72))*(1.-tb)*(mix(vec3(.30,.46,.66)/(1.+P),vec3(1.),gun)+K*P*.10);
     c+=C*tb*(K*P*9.*nr*(.25+.75*smoothstep(1080.,860.,q.y))+mix(vec3(.22,.31,.44)/(1.+P),vec3(.8),gun));
     c*=1.-.72*is*in_*(1.-tb)*(.72+.28*smoothstep(-160.,170.,r.y));
     /* tel */
     float w=mix(2.1,1.7,bam),aa=1.15/sc*.5+.35;float gv=1.-smoothstep(w-aa,w+aa,f.x);float uc=smoothstep(.0,.075,f.y)*smoothstep(1.,.925,f.y);
     float ku=kop>0.?step(kop*.045+.006*sin(f.x*3.),abs(f.y-.60)):1.;
     c=mix(c,vec3(.010,.009,.008),gv*ku*.92*(1.-tb));
     float ot=1.-smoothstep(300.,380.,max(abs(r.x),abs(r.y)-120.));
     c+=K*P*uc*ku*(gv*26.);
     c+=K*P*ot*mix(1.,uc,exp(-f.x/16.))*(1.15*exp(-f.x/7.)+.34*exp(-f.x/28.)+.10*exp(-f.x/90.));
     /* telin cam duvarındaki küçük yansımaları */
     vec2 m1=vec2(383.,300.)+(r-vec2(-96.,-52.))*vec2(-3.1,2.9),m2=vec2(383.,300.)+(r-vec2(88.,66.))*vec2(-3.6,-3.2);
     float d1=texture(fi,m1/vec2(760.,1200.)).x,d2=texture(fi,m2/vec2(760.,1200.)).x;
     c+=K*P*in_*ku*(.20*exp(-d1/8.)+.13*exp(-d2/8.));
     /* kopma anı */
     float kx=length(q-mix(vec2(440.,246.),vec2(443.,250.),bam));c+=vec3(1.,.78,.5)*exp(-kop*5.)*step(.0001,kop)*lk*(6.*exp(-kx/16.)+.8*exp(-kx/90.));
    }
    c+=K*P*(.050/(1.+R*R/22000.)+.0035);
   }
   if(sok>.001){float k=max(en.x/670.,en.y/1270.);vec2 u=vec2((px.x+(k*670.-en.x)*.42)/(k*670.),px.y/(k*1270.));u.y+=(1.-sok)*.02;
    vec3 q=lin(texture(st,u).rgb),m=texture(sm,u).rgb;float y2=smoothstep(.0,.09,yak*1.06-m.r);y2*=.93+.07*sin(t*2.+m.r*90.);float go=smoothstep(.985,.999,m.r);y2*=1.-go;
    float hg=smoothstep(.0,.35,yak*1.25-(u.x*.72+.05));
    vec3 W=vec3(1.,.52,.17);
    vec3 s=q*mix(vec3(.050,.078,.125),vec3(.035,.050,.080),u.y)*1.5+q*W*m.b*hg*1.25+q*W*yak*.035;
    s=mix(s,vec3(.006,.010,.018),m.g*.85);s+=W*m.g*m.g*y2*(.55+.95*h1(vec2(floor(m.r*255.),3.)));
    s+=W*m.b*hg*.030;
    vec3 g=mix(vec3(.010,.022,.048),vec3(.040,.060,.090),smoothstep(-.02,.2,u.y));vec2 iz=floor(px/2.2);float yi=step(.9982,h1(iz));g+=yi*vec3(.35,.4,.5)*h1(iz+7.)*(.7+.3*sin(t*1.7+iz.x));s=mix(s,g,go);
    s*=1.-smoothstep(.70,1.02,px.y/en.y)*.82;
    c=mix(c,s,sok);}
   c*=mix(1.55/(1.+.55*P),1.75,sok);c=1.-exp(-c*1.5);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.55*(1.-sok*.5));
   c+=(h1(gl_FragCoord.xy+fract(t)*61.)-.5)/200.;o=vec4(c,1.);}`);
  this.va=g.createVertexArray();return this}
 ciz(S,W,H,yer){const g=this.g,c=this.c,o=c.width/W;if(!this.p||g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.p.p);const u=this.p.u,f=(n,v)=>u[n]&&g.uniform1f(u[n],v);
  const sc=yer.sc*o;g.uniform2f(u.en,c.width,c.height);g.uniform2f(u.ko,W*.5*o-383*sc,(yer.y+S.kay*H*.8)*o);f('sc',sc);for(const k of['t','isi','P','bam','kop','is','gun','sok','yak','lk'])f(k,S[k]);
  [['la',this.d[S.bam]],['fi',this.f[S.bam]],['lb',this.d[2]],['st',this.d[3]],['sm',this.d[4]]].forEach(([n,d],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d);u[n]&&g.uniform1i(u[n],i)});g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLES,0,3);g.activeTexture(g.TEXTURE0);g.bindVertexArray(null)}
}
