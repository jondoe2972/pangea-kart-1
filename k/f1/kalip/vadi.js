/* vadi (özel kart): aynı yerin iki uydu görüntüsü (1983 ve 2002). Yana çekince baraj gölü nehirden kıyıya doğru dolar.
   v.vadi: [{l:su düzeyi 0-1, z:yıl, e:başlık, c:cümle}]. veri/vadi-1 önce, vadi-2 sonra, vadi-s dolma sırası (kırmızı) ve göl sınırı (yeşil). */
'use strict';
KALIP.vadi={css:1,
 foto:()=>[['1','LandsatAtaturk1983','Barajdan önce Fırat, 1983'],['2','Landsat_ataturk_24aug02_57m','Atatürk Baraj Gölü, 24 Ağustos 2002']].map(a=>({konu:a[2],yazar:'NASA ve USDA, Landsat',lisans:'kamu malı',kaynak:'https://commons.wikimedia.org/wiki/File:'+a[1]+'.jpg',islem:'küçültüldü'})),
 kunye:{c:'İki uydu görüntüsü gerçektir, renkleri uydunun gördüğü yalancı renklerdir. Aradaki dolma sırası canlandırmadır.'},
 sayfalar(K,v){return[K.kapak(),{id:'vadi',ad:'Vadiyi doldur',ek:'vdm',yer:'alt',html:`<canvas class="gl" role="img" aria-label="Fırat vadisinin uydu görüntüsü"></canvas><b class="br"><i></i>Baraj</b><div class="yo" data-tut="yan"></div><div class="yz"><b class="z"></b><div class="ev" aria-live="polite"><b class="e"></b><p class="c"></p></div></div><div class="yd"><button class="g" aria-label="Geri"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="su"><i></i>${v.vadi.map(d=>`<u style="left:${d.l*100}%"></u>`).join('')}<s></s></div><button class="i" aria-label="İleri"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`},...K.bilgi(),K.soru()]},
 kur(K,v){const q=s=>$('#vadi '+s),cv=q('.gl'),yo=q('.yo'),A=v.vadi,N=A.length;let g=null,U={},P;
  const FS=`precision highp float;varying vec2 p;uniform vec2 A,B;uniform float L,X,t;uniform sampler2D I,J,S;
void main(){vec2 s=vec2(p.x,1.-p.y),q=A+(s-.5)*B;vec3 a=texture2D(I,q).rgb,b=texture2D(J,q).rgb;vec2 k=texture2D(S,q).rg;
float z=k.r/.882,l=L*1.06-.03,w=smoothstep(l+.012,l-.012,z)*smoothstep(.35,.6,k.g);
float son=smoothstep(.86,1.,L);
/* gölün dışı yavaşça 2002 görüntüsüne döner */vec3 o=mix(a,b,smoothstep(.25,1.,L)*(1.-smoothstep(.1,.5,k.g)*(1.-son)));
vec3 c=mix(vec3(.02,.10,.26),b,.55)+vec3(.0,.006,.016)*sin(q.x*420.+q.y*260.+t);
o=mix(o,c,w);
/* ilerleyen su kenarı parlar */float e=smoothstep(.035,.0,abs(z-l))*smoothstep(.35,.6,k.g)*(1.-son)*smoothstep(.0,.04,L);o+=vec3(.25,.62,.85)*e*.75;
o*=mix(.72,1.,smoothstep(.0,.16,s.y));float h=smoothstep(X-.16,X+.01,s.y);gl_FragColor=vec4(mix(o,vec3(.027,.078,.137),h),1.);}`;
  const O={L:0,h:0,n:-1,ot:null,
   ac(){if(g)return 1;g=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!g)return 0;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o};P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 p;void main(){p=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);for(const n of'ABLXtIJS')U[n]=g.getUniformLocation(P,n);g.uniform1i(U.I,0);g.uniform1i(U.J,1);g.uniform1i(U.S,2);return 1},
   dk(i,im){const x=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE);for(const w of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,w,g.LINEAR)},
   async yukle(){if(this.hz||!this.ac())return;try{const M=await Promise.all(['vadi-1.avif','vadi-2.avif','vadi-s.png'].map(f=>GL.yuk('kalip/veri/'+f)));if(this.hz)return;M.forEach((im,i)=>this.dk(i,im));this.hz=1;this.ciz()}catch(e){}},
   duzen(){const m=K.M;if(!m)return;this.W=m.W;this.H=m.H;const d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(m.W*d);cv.height=Math.round(m.H*d);const z=['.z','.e','.c'].map(q),t=z.map(x=>x.textContent);let Y=0;for(const a of A){z[1].textContent=a.e;z[2].textContent=a.c;Y=Math.max(Y,q('.ev').offsetHeight)}z.forEach((x,i)=>x.textContent=t[i]);q('.ev').style.height=Y+'px';this.alt=(q('.yz').getBoundingClientRect().top-cv.getBoundingClientRect().top)/m.H;
     /* görüntü yazının üstündeki alanı doldurur; göl ortada kalır */const hh=this.H*(this.alt+.03),k=Math.max(this.W/1600,hh/1200)*1.04,bx=this.W/(1600*k),by=hh/(1200*k);this.bx=bx;this.by=this.H/(1200*k);this.cx=kis(.375,bx/2,1-bx/2);this.cy=kis(.54,by/2,1-by/2)-by/2+this.by/2;const b=q('.br');b.style.left=((.180-this.cx)/bx+.5)*this.W+'px';b.style.top=((.804-this.cy)/this.by+.5)*this.H+'px';this.ciz()},
   ciz(){if(!this.hz||!this.W)return;g.viewport(0,0,cv.width,cv.height);g.uniform2f(U.A,this.cx,this.cy);g.uniform2f(U.B,this.bx,this.by);g.uniform1f(U.L,this.L);g.uniform1f(U.X,this.alt);g.uniform1f(U.t,this.t||0);g.drawArrays(g.TRIANGLES,0,3)},
   yer(){q('.su').style.setProperty('--l',this.L);const L=this.h;let k=0;A.forEach((a,i)=>{if(L>=a.l-(i===N-1?.03:.1)&&(i||1))k=i});if(L<.05)k=0;if(k!==this.n)this.yaz(k)},
   yaz(k,hemen){this.n=k;const d=A[k],e=q('.yz'),f=()=>{q('.z').textContent=d.z;q('.e').textContent=d.e;q('.c').textContent=d.c;e.classList.remove('git')};q('.yd').classList.toggle('bas',!k);q('.yd').classList.toggle('son',k===N-1);clearTimeout(this.zm);if(sakin||hemen)f();else{e.classList.add('git');this.zm=setTimeout(f,150);Ses.vur(170+k*30,1.1,.05,.7,'lowpass',0,150)}},
   git(k){this.h=A[kis(k,0,N-1)].l;this.yer()},
   adim(t,dt){this.t=sakin?0:t*1.4;const e=this.L;this.L=sakin?this.h:this.L+(this.h-this.L)*(1-Math.exp(-dt*(this.bas?14:2.6)));if(Math.abs(this.L-this.h)<.0008)this.L=this.h;if(e!==this.L)this.yer();if(e===this.L&&t-(this.so||0)<.05)return;this.so=t;this.ciz()}};
  q('.g').onclick=()=>O.git(O.n-1);q('.i').onclick=()=>O.git(O.n+1);
  /* yana çekiş suyu yükseltir ya da indirir; düz yukarı çekiş sayfayı geçirir */
  {let p=null;for(const el of[yo,q('.su')])el.addEventListener('pointerdown',e=>{if(e.isPrimary)p={x:e.clientX,y:e.clientY,h:O.h,o:0}});addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.o){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;if(Math.abs(dy)>Math.abs(dx)*1.2){p=null;return}p.o=1;O.bas=1}O.h=kis(p.h+dx/(O.W*.8),0,1);O.yer()});
   const bit=e=>{if(!p||!e.isPrimary)return;p=null;O.bas=0};addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
  K.P.find(p=>p.id==='vadi').duzen=()=>O.duzen();window.OZEL=O;
  return{vadi:{oyun:1,yukle(){return O.yukle()},boyut(){},gir(){O.L=O.h=0;O.yaz(0,1);O.yer();O.duzen();O.yukle()},her(t,dt){if(!K.gecer)O.adim(t,Math.min(dt,.05))},cik(){}}}}};
