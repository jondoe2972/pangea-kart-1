/* dalga.js: Hokusai'nin baskısını kıpırdatır (Dalga) ve kat kat bastırır (kalip kipi). */
'use strict';
class Dalga{constructor(c){this.c=c}
  async kur(){if(this.g)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g){this.yok=1;return}this.va=g.createVertexArray();this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D f,h,k,b;uniform vec2 en,mr;uniform float t,ol,gc,kip,sis;uniform vec3 bs;
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*7.31);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
void main(){vec2 px=v*en;vec2 u=(px-vec2(.5,1.)*en)/ol;u.y+=1.;u.x=u.x*1.0392+mr.x;u.y+=mr.y;float ust=u.y;if(u.y<0.){float m=mod(-u.y,.11);u.y=m>.055?.11-m:m;}
 vec2 w=texture(h,u).rg*gc;vec2 d=vec2(0.);
 /* büyük dalga: ucu gecikerek döner */vec2 r=u-vec2(-.12,.62);float l=length(r);float an=(.020*sin(t*.80-l*1.9)+.007*sin(t*1.63-l*3.4))*l*1.5;d+=w.x*(vec2(r.y,-r.x)*an+vec2(0.,.006*sin(t*.8)));
 /* köpük pençeleri titrer */float ucu=smoothstep(.12,.55,u.x)*smoothstep(.55,.1,u.y);d+=w.x*(.25+ucu)*.0042*vec2(sin(u.y*46.+t*2.2+3.*gu(u*9.)),cos(u.x*41.-t*2.5+3.*gu(u*9.+5.)));
 /* ön dalgalar: sağdan sola yürür */float ff=w.y;d+=ff*vec2(.006*cos(u.x*7.+t*.95),.0135*sin(u.x*6.2+t*.95)+.004*sin(u.x*15.+t*1.7));d+=ff*.0020*vec2(sin(u.y*60.+t*2.),cos(u.x*52.-t*2.1));
 vec2 q=u+d;if(q.y>.996)q.y=1.992-q.y;vec3 c=texture(f,clamp(q,.001,.999)).rgb;
 /* serpinti: köpükten dağa doğru düşen beyaz taneler */
 for(int i=0;i<3;i++){float fi=float(i);float S=20.+fi*13.;vec2 g=(u-vec2(t*(.018+.008*fi),t*(.030+.012*fi)))*S;vec2 id=floor(g);float r1=h1(id+fi*17.),r2=h1(id+31.+fi);vec2 m=fract(g)-.5-(vec2(r1,r2)-.5)*.5;float al=smoothstep(.30,.42,u.x)*smoothstep(.70,.52,u.x)*smoothstep(.22,.34,u.y)*smoothstep(.66,.54,u.y);float yr=.05+.12*r2*r2;float a=smoothstep(yr+.04,yr,length(m+.03*vec2(sin(r1*60.+atan(m.y,m.x)*4.))))*step(.72,r1)*al*gc;c=mix(c,vec3(.985,.965,.91),a);}
 if(kip>.5){vec3 kg=vec3(.965,.940,.875)*(.985+.03*gu(u*vec2(90.,900.))*.6+.02*(gu(u*420.)-.5));vec3 m=texture(k,clamp(q,.001,.999)).rgb;vec3 bk=max(texture(b,v).rgb,bs);float gr=gu(u*vec2(260.,60.))*.55+gu(u*700.)*.45;vec3 y=smoothstep(gr*.62,gr*.62+.34,bk*1.02);float te=0.;c=clamp(kg+(c-kg)*m.x*y.x+(c-kg)*m.y*y.y+(c-kg)*m.z*y.z,0.,1.);
  /* henüz basılmamış kalıbın hafif izi */float iz=m.z*(1.-y.z)*(bs.z>.99?0.:.10);c=mix(c,vec3(.42,.46,.50),iz);}
 c*=mix(1.,.0,sis);o=vec4(c,1.);}`);
    const[f,h,k]=await Promise.all(['dalga','har','kalip'].map(n=>GL.yuk(`fuji/${n}.avif`)));this.f=GL.doku(g,f,{mip:1});this.h=GL.doku(g,h);this.k=GL.doku(g,k,{mip:1});this.b=GL.doku(g,document.createElement('canvas').getContext('2d').canvas);this.r=document.createElement('canvas');this.r.width=160;this.r.height=280;this.rx=this.r.getContext('2d',{willReadFrequently:true});this.sil();this.iyi=1}
  sil(){this.rx.globalCompositeOperation='source-over';this.rx.fillStyle='#000';this.rx.fillRect(0,0,160,280);this.kir=1}
  /* parmak sürt: kanal 0 gök, 1 açık, 2 koyu */
  surt(x0,y0,x1,y1,kan,yr=30){const x=this.rx,n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/6));x.globalCompositeOperation='lighter';for(let i=1;i<=n;i++){const a=lerp(x0,x1,i/n),b=lerp(y0,y1,i/n),g=x.createRadialGradient(a,b,0,a,b,yr),r=['255,0,0','0,255,0','0,0,255'][kan];g.addColorStop(0,`rgba(${r},.30)`);g.addColorStop(.6,`rgba(${r},.20)`);g.addColorStop(1,`rgba(${r},0)`);x.fillStyle=g;x.fillRect(a-yr,b-yr,yr*2,yr*2)}this.kir=1}
  doluluk(kan){const d=this.rx.getImageData(0,24,160,256).data;let s=0,n=0;for(let i=kan;i<d.length;i+=4*7){n++;if(d[i]>120)s++}return s/n}
  boyut(M){if(this.iyi)tuval(this.c,M,2)}
  ciz(t,o){if(!this.iyi)return;const g=this.g,W=this.c.width,H=this.c.height,u=this.P.u;let ol=H*(1-(o.ust||0));if(W*1.0392/ol>.97)ol=W*1.0392/.97;g.viewport(0,0,W,H);g.useProgram(this.P.p);g.bindVertexArray(this.va);[this.f,this.h,this.k,this.b].forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});if(this.kir&&o.kip){g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,this.r);this.kir=0}g.uniform1i(u.f,0);g.uniform1i(u.h,1);g.uniform1i(u.k,2);g.uniform1i(u.b,3);g.uniform2f(u.en,W,H);const ys=W*1.0392/ol/2;g.uniform2f(u.mr,kis(o.x??.5,ys+.004,1-ys-.004),(o.y||0)+(ol>H*1.2?-.13:0));g.uniform1f(u.t,t);g.uniform1f(u.ol,ol);g.uniform1f(u.gc,o.g??1);g.uniform1f(u.kip,o.kip?1:0);g.uniform1f(u.sis,o.sis||0);g.uniform3f(u.bs,...(o.bs||[0,0,0]));g.drawArrays(g.TRIANGLES,0,3)}
  resim(w,h,t,o){const e=this.c,a=[e.width,e.height];e.width=w;e.height=h;this.ciz(t,o);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(e,0,0);[e.width,e.height]=a;return c}
}
