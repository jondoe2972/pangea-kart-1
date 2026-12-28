'use strict';
/* Yüzen köpekbalığı: gerçek fotoğraftan kesilen gövde, omurgası boyunca bükülen bir ağa giydirilir.
   Arkasında gerçek deniz tabanı, kar gibi inen parçacıklar ve suyun içinde duran yıl rakamları var */
const Yuzus=(()=>{
const YV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const OR=`uniform float as,t,ak,isik;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
/* suda asılı parçacıklar */
float kar(vec2 q,float n,float hiz,float r){q=q*n+vec2(-t*.05*hiz,-ak*hiz);vec2 i=floor(q),f=fract(q)-.5;float h=h1(i+n),k=h1(i*1.7+3.1);vec2 c=(vec2(h,k)-.5)*.7;float d=length(f-c);return smoothstep(r*(.35+h),0.,d)*step(.45,k)*(.35+.65*h);}
`;
const ZF=OR+`in vec2 v;out vec4 o;uniform sampler2D z,r;uniform vec4 yil;uniform vec4 golge;uniform vec3 rk;uniform float cep;
/* rakam şeridi: her sütun kilometre sayacı gibi döner */
float rakam(vec2 q){float w=rk.x;float x=q.x/w+2.;if(x<0.||x>=4.)return 0.;int i=int(x);float b=yil[i],y=(q.y-rk.y)/rk.z+.5;if(y<-.12||y>1.12)return 0.;float f=fract(b);f=f*f*(3.-2.*f);float s=0.;
 for(int k=0;k<2;k++){float d=mod(floor(b)+float(k),10.),yy=y+(float(k)-f)*1.18;if(yy>0.&&yy<1.)s=max(s,textureGrad(r,vec2((d+fract(x))/10.,yy),vec2(.1*dFdx(q.x)/w,0.),vec2(0.,dFdy(q.y)/rk.z)).a);}
 return s*smoothstep(-.08,.06,y)*smoothstep(1.08,.94,y);}
void main(){vec2 q=vec2(v.x-.5,v.y*as);
 float ta=cep,by=1./ta;vec2 u=vec2(.5+(v.x-.5)*min(1.,as/ta),.0+v.y*min(1.,as/ta)*1.);u.y=v.y*as*min(1.,ta/as)/ta+max(0.,1.-as/ta)*.55;
 u.x=.5+(v.x-.5)*min(1.,ta/as);
 vec3 c=texture(z,clamp(u,0.,1.)).rgb;c=pow(c,vec3(1.12));
 float de=smoothstep(.62,.0,v.y);
 /* yukarıdan süzülen soluk buz ışığı */
 float a=q.x*1.0-q.y*.22,hz=gur(vec2(a*7.+t*.05,1.3))*.6+gur(vec2(a*17.-t*.07,4.))*.4;
 float hu=pow(hz,2.2)*de*de*(.6+.4*gur(q*3.+t*.1));
 c+=vec3(.30,.62,.54)*hu*(.35+.75*isik);c*=.80+.24*isik+.10*(1.-de);
 /* gölge */
 vec2 g=(q-golge.xy)/golge.zw;c*=1.-(.20+.28*smoothstep(.02,.3,golge.z))*exp(-dot(g,g)*1.6);c=mix(c,vec3(.66,.88,.79),smoothstep(.50,.70,v.y)*.38);
 float n=rakam(q),hl=0.;
 vec3 R=mix(vec3(.80,.97,.90),vec3(.40,.70,.62),clamp((q.y-rk.y)/rk.z+.5,0.,1.));R*=.80+.30*isik+.25*hu;c=mix(c,R,n*.90);
 float s=kar(q,9.,.35,.045)*.35+kar(q+3.,17.,.5,.06)*.30+kar(q+7.,30.,.6,.09)*.22;c+=vec3(.62,.80,.73)*s*(.4+.6*isik)*(1.-.75*smoothstep(.5,.75,v.y));
 c+=(h1(v*vec2(911.,733.)+t*.01)-.5)*.012;o=vec4(c,1.);}`;
const BV=`in vec4 nk;in float yy;uniform vec4 yr;uniform vec3 don;uniform float as;out vec2 u;out float eg,de;
/* nk: baştan x, yana z, eğim, doku u ; yy: doku v */
void main(){float L=yr.z,x=nk.x*L,z=nk.y*L,y=(yy-.52)*L*.264;
 float cy=cos(don.x),sy=sin(don.x);vec2 a=vec2(x*cy+z*sy,-x*sy+z*cy);
 float cp=cos(don.y),sp=sin(don.y);vec2 b=vec2(a.x*cp-y*sp,a.x*sp+y*cp);
 float pr=1./(1.-a.y/2.1);b*=pr;b+=yr.xy;u=vec2(nk.w,yy);eg=nk.z*cy-sy*.6;de=a.y;gl_Position=vec4(b.x*2.,1.-b.y/as*2.,0.,1.);}`;
const BF=OR+`in vec2 u;in float eg,de;out vec4 o;uniform sampler2D b;uniform vec4 yr;uniform vec2 en;
void main(){vec4 d=texture(b,u);if(d.a<.01)discard;float L=d.r,ust=1.-u.y;
 vec3 K=mix(vec3(.060,.150,.140),vec3(.70,.86,.77),pow(L,.92));K=mix(K,K*vec3(1.10,.98,.92),.6);
 float is=.62+.55*isik*smoothstep(.1,.9,ust)+eg*1.15;is=clamp(is,.22,1.7);
 /* sırtta gezinen ışık */
 float gz=pow(gur(vec2(u.x*9.+t*.12,u.y*2.2-t*.05)),3.)*smoothstep(.25,.85,ust);K=K*is+vec3(.28,.55,.48)*gz*.42*(.4+.6*isik);
 /* uzak ve küçük olan suya karışır */
 float ss=clamp(.10-de*.45,0.,.45)+.16*(1.-smoothstep(.1,.5,yr.z));K=mix(K,vec3(.10,.30,.275),ss);
 o=vec4(K,1.)*smoothstep(.02,.75,d.a);}`;
const KF=OR+`in vec2 v;out vec4 o;void main(){vec2 q=vec2(v.x-.5,v.y*as);float s=kar(q+1.7,5.,.9,.05)*.55+kar(q+5.,11.,.75,.05)*.5;s*=1.-.8*smoothstep(.5,.75,v.y);o=vec4(vec3(.72,.90,.82)*s,s*.6);}`;
const N=88;
class S{constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true,antialias:true});if(!g)return;this.hazir=false}
 async yukle(yol){const g=this.g,[z,b]=await Promise.all([GL.yuk(yol+'taban.avif'),GL.yuk(yol+'balik.avif')]);
  this.cep=z.naturalHeight/z.naturalWidth;this.tz=GL.doku(g,z,{});this.tb=GL.doku(g,b,{mip:true});
  const y=document.createElement('canvas');y.width=2000;y.height=300;const x=y.getContext('2d');x.font='900 268px Wittgenstein,Georgia,serif';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';
  const oh=x.measureText('0'),bo=oh.actualBoundingBoxAscent;this.ro=bo;for(let i=0;i<10;i++){const w=x.measureText(''+i).width,k=Math.min(1,196/w);x.save();x.translate(100+i*200,150+bo/2);x.scale(k,1);x.fillText(''+i,0,0);x.restore()}
  this.tr=GL.doku(g,y,{mip:true});
  this.Z=GL.prog(g,YV,ZF);this.B=GL.prog(g,BV,BF);this.K=GL.prog(g,YV,KF);this.bos=g.createVertexArray();
  this.va=g.createVertexArray();g.bindVertexArray(this.va);this.D=new Float32Array((N+1)*2*5);this.vb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.vb);g.bufferData(g.ARRAY_BUFFER,this.D.byteLength,g.DYNAMIC_DRAW);
  const a=g.getAttribLocation(this.B.p,'nk'),e=g.getAttribLocation(this.B.p,'yy');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,4,g.FLOAT,false,20,0);g.enableVertexAttribArray(e);g.vertexAttribPointer(e,1,g.FLOAT,false,20,16);g.bindVertexArray(null);this.hazir=true}
 /* o: yıl, boy (ekran eni=1), faz (kuyruk), t, ak (parçacık akışı), isik 0-1, don yana dönüş */
 ciz(o){const g=this.g,W=this.c.width,H=this.c.height,as=H/W;if(!this.hazir||g.isContextLost()||!W)return;g.viewport(0,0,W,H);
  const Y=o.yil,b1=Y%10,d0=Math.floor(Y/10)%10,yv=[Math.floor(Y/1000),Math.floor(Y/100)%10,d0,b1];if(b1>9){const f=b1-9;yv[2]=d0+f;if(d0===9){yv[1]+=f;if(yv[1]>=9.0001&&Math.floor(Y/100)%10===9)yv[0]+=f}}
  const ry=o.ry,rw=.232,rh=rw*1.5,ort=u=>{g.uniform1f(u.as,as);g.uniform1f(u.t,o.t);g.uniform1f(u.ak,o.ak);g.uniform1f(u.isik,o.isik)};
  const by=o.by+Math.sin(o.t*.5)*.012*Math.min(1,o.boy+.3),bx=o.bx+Math.sin(o.t*.31)*.02;
  g.disable(g.BLEND);g.useProgram(this.Z.p);g.bindVertexArray(this.bos);const u=this.Z.u;ort(u);[[u.z,this.tz],[u.r,this.tr]].forEach(([l,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(l,i)});
  g.uniform4f(u.yil,...yv);g.uniform3f(u.rk,rw,ry,rh);g.uniform1f(u.cep,this.cep);g.uniform4f(u.golge,bx-.02*o.boy,o.gy,.48*o.boy,.030+.055*o.boy);g.drawArrays(g.TRIANGLES,0,3);
  /* omurga */
  const D=this.D;let x=0,z0=0;const L=o.boy,X=[],Zz=[],Eg=[];const f=s=>(.012+.018*s+.115*s*s)*Math.sin(o.faz-s*4.6)*o.gen;
  for(let i=0;i<=N;i++){const s=i/N,z=f(s),e=(f(s+.01)-f(s-.01))/.02;X.push(x);Zz.push(z);Eg.push(e);x+=1/N/Math.sqrt(1+e*e)}
  const o0=X[Math.round(N*.42)];for(let i=0;i<=N;i++)for(let j=0;j<2;j++)D.set([o0-X[i],Zz[i],Eg[i],1-i/N,j],(i*2+j)*5);
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(this.B.p);g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,this.vb);g.bufferSubData(g.ARRAY_BUFFER,0,D);const v=this.B.u;ort(v);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tb);g.uniform1i(v.b,0);g.uniform4f(v.yr,bx,by,L,0);g.uniform3f(v.don,o.don,o.egim,0);g.drawArrays(g.TRIANGLE_STRIP,0,(N+1)*2);
  g.useProgram(this.K.p);g.bindVertexArray(this.bos);ort(this.K.u);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.BLEND)}}
return{S}})();

/* Geçiş: krep buz. Soğuk denizde yuvarlak buz tabakaları büyür, kenarları kalkarak birbirine dayanır, ortadan eriyip yeni sayfayı açar */
const KrepBuz=GecGL(`
vec2 h2(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5453);}
void main(){float as=en.y/en.x;vec2 q=vec2(v.x,(y>0.?v.y:1.-v.y)*as);float N=3.7;
 vec2 g=q*N+vec2(gur(q*2.1),gur(q*2.1+9.))*.35+vec2(p*.16,-p*.26);
 vec2 i=floor(g),f=fract(g);float d1=9.,d2=9.;vec2 c1=vec2(0.),k1=vec2(0.),c2=vec2(0.);
 for(int a_=-1;a_<=1;a_++)for(int b=-1;b<=1;b++){vec2 n=vec2(a_,b),h=h2(i+n),c=n+.18+.64*h+.05*sin(p*7.+h.yx*6.28)-f;float d=dot(c,c);if(d<d1){d2=d1;c2=c1;d1=d;c1=c;k1=i+n;}else if(d<d2){d2=d;c2=c;}}
 float r=sqrt(d1),kn=dot(.5*(c1+c2),normalize(c2-c1+1e-5));vec2 hh=h2(k1+4.);
 float sira=((k1.y+.5)/(N*as));sira=1.-clamp(sira,0.,1.);
 float bu=smoothstep(0.,1.,(p-.02-sira*.20-hh.x*.05)/.30);
 float er=smoothstep(0.,1.,(p-.50-sira*.22-hh.y*.06)/.24);
 float pur=(gur(g*7.+hh*20.)-.5)*.055+(gur(g*22.)-.5)*.018;
 float R=bu*1.02;float ic=min(R-r,kn+.012*step(.92,bu)-.012*(1.-bu))+pur*(1.-.6*step(.99,bu));
 /* her tabaka kendi boyunda kalır, araları ince kırık buzla dolar */
 float Rm=.50+.16*hh.x;ic=min(ic,Rm-r+pur*1.8);
 float er2=er*1.25-.05,del=r-er2+pur*2.2;
 float kal=min(ic,del),m=smoothstep(0.,.016,kal)*step(.004,bu);
 float l1=gur(g*16.),l2=gur(g*34.+5.),lapa=smoothstep(.30,.62,l1*.6+l2*.4+.30*smoothstep(-.10,0.,ic)),lo=smoothstep(.45,1.,bu)*smoothstep(.10,.0,er2-r+.18+pur);
 /* kalkık, ufalanmış kenar */
 float pk=gur(g*26.+hh*7.),kg=.055+.035*gur(g*6.+3.),ke=smoothstep(kg+.045,kg-.01,ic)*(.72+.45*pk);
 vec2 yn=normalize(c1+1e-5);float ic1=smoothstep(kg-.015,kg+.05,ic),yam=ic1*(1.-ic1)*4.;float isk=dot(yn,normalize(vec2(.5,.85)))*(yam*.26-smoothstep(.03,0.,ic)*.22);
 float dk=gur(g*3.+hh*9.)*.45+gur(g*9.+hh)*.33+gur(g*27.)*.22;
 vec3 b=mix(vec3(.60,.735,.70),vec3(.885,.935,.915),smoothstep(.22,.74,dk))*(.88+.14*hh.y);b=mix(b,vec3(.955,.98,.97),clamp(ke,0.,1.));b+=isk+(pk-.5)*.05;b*=1.-.35*smoothstep(.030,0.,ic);
 b=mix(b,vec3(.42,.68,.63),exp(-max(del,0.)*15.)*step(.001,er)*.55);
 vec3 sl=mix(vec3(.20,.36,.345),vec3(.80,.88,.86),lapa*(.55+.45*l2));
 vec3 es=texture(a,v).rgb;float golg=smoothstep(-.13,0.,ic)*step(.004,bu);
 float eski=1.-smoothstep(.48,.54,p-sira*.06);float acik=step(.001,er);
 vec3 alt_=mix(es,vec3(.03,.13,.12),clamp(p*1.4,0.,.5)+.35*golg);
 float mk=max(m,lo*.97);vec3 C=mix(alt_,mix(sl*(1.-.35*golg),clamp(b,0.,1.),m),mk);float A=max(mk,eski);
 float gl=(1.-mk)*smoothstep(-.10,0.,min(ic,del))*(1.-smoothstep(.85,1.,p))*.35*(1.-eski);
 float son=1.-smoothstep(.93,1.,p);o=vec4(C*A,A+gl*(1.-A))*son;}`,1150,(y,n)=>{for(let i=0;i<7;i++)Ses.vur(500+Math.random()*900,1.4,.035,.10,'bandpass',.05+i*.055+Math.random()*.03,260);Ses.vur(300,.7,.05,.6,'lowpass',.55,900)});
