/* sis (özel kart): Londra, 5-9 Aralık 1952. Elindeki fener parmağın altında gezer; geçtiği yerde sis aralanır ve arkadaki gerçek fotoğraf görünür.
   v.sis: [{im:dosya, o:[x,y] odak, z:gün, e:başlık, c:cümle, d:sis yoğunluğu, k:künye}], son durakta sis kalkar. Gün yalnız düğmeyle değişir. */
'use strict';
KALIP.sis={css:1,
 foto:v=>v.sis.map(d=>({...d.k,islem:'üstüne sis canlandırması eklendi'})),
 kunye:{c:'Sis ve fener ışığı canlandırmadır. Arkadaki fotoğraflar gerçektir; çekildikleri yıl listede yazar.'},
 sayfalar(K,v){return[K.kapak(),{id:'sis',ad:'Sisin içinde',ek:'ssm',yer:'alt',html:`<canvas class="gl" role="img" aria-label="Sisli Londra sokağı"></canvas><div class="yo" data-tut="yan"></div><div class="yz"><b class="z"></b><div class="ev" aria-live="polite"><b class="e"></b><p class="c"></p></div></div><div class="yd"><button class="g" aria-label="Önceki gün"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="ns">${v.sis.map((d,i)=>`<button data-k="${i}" aria-label="${d.z}">${d.z.split(' ')[0]}</button>`).join('')}</div><button class="i" aria-label="Sonraki gün"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`},...K.bilgi(),K.soru()]},
 kur(K,v){const q=s=>$('#sis '+s),cv=q('.gl'),yo=q('.yo'),N=v.sis.length,TW=96,TH=176;let g=null,U={},P,iz,ix,izT;
  const FS=`precision highp float;varying vec2 p;uniform vec2 R,L,A,B;uniform float t,D,a,X,F;uniform sampler2D I,J,G,Z;
float fb(vec2 q){return texture2D(G,q).r*.6+texture2D(G,q*2.3+.31).r*.4;}
void main(){vec2 s=vec2(p.x,1.-p.y),q=s*R/R.x;float as=R.y/R.x;
vec3 f=texture2D(I,A.xy+(s-.5)*B).rgb;
float iz=texture2D(Z,s).r,d=distance(q,L);
float n=fb(q*.34+vec2(t*.011,-t*.004)),m=fb(q*.62+vec2(-t*.017,t*.006)+n*.12),k=n*.55+m*.45;
/* fenerin aydınlattığı yer */float r=smoothstep(.40+.10*(k-.5),.03,d)*F;float ac=max(r,iz*.80);
float y=D*mix(1.,.0,ac)+(k-.5)*D*.55*(1.-ac*.8);y=clamp(y,0.,1.);
/* sis rengi: yukarısı soluk gün ışığı, aşağısı kirli sarı */vec3 c=mix(vec3(.62,.60,.47),vec3(.27,.255,.185),smoothstep(.0,.95,s.y+ (k-.5)*.35))*(.72+.5*k);
c+=vec3(.95,.62,.24)*F*D*(.55*exp(-d*d*16.)+.22*exp(-d*3.2));
f=mix(f,f*vec3(1.16,1.0,.78)+vec3(.05,.03,.0),r*D);
vec3 o=mix(f,c,y);
o*=mix(1.,.80,smoothstep(.10,.0,s.y));float h=smoothstep(X-.30,X+.02,s.y);o=mix(o,vec3(.075,.071,.052),h);
gl_FragColor=vec4(o,1.);}`;
  const gur=()=>{const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),I=x.createImageData(n,n),rs=(a,b,s)=>{const t=Math.sin(a*127.1+b*311.7+s*74.7)*43758.5453;return t-Math.floor(t)},o=(X,Y,f,s)=>{const a=X*f/n,b=Y*f/n,i=Math.floor(a),j=Math.floor(b),u=a-i,w=b-j,U=u*u*(3-2*u),W=w*w*(3-2*w),h=(p,q)=>rs((p+f)%f,(q+f)%f,s);return(h(i,j)*(1-U)+h(i+1,j)*U)*(1-W)+(h(i,j+1)*(1-U)+h(i+1,j+1)*U)*W};for(let y=0;y<n;y++)for(let z=0;z<n;z++){const t=o(z,y,4,1)*.5+o(z,y,8,2)*.26+o(z,y,16,3)*.14+o(z,y,32,4)*.07+o(z,y,64,5)*.03,k=(y*n+z)*4;I.data[k]=I.data[k+1]=I.data[k+2]=kis((t-.5)*1.7+.5)*255;I.data[k+3]=255}x.putImageData(I,0,0);return c};
  const O={k:0,ey:-1,lx:.5,ly:.4,hx:.5,hy:.4,D:1,F:1,T:[],top:0,
   ac(){if(g)return 1;g=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!g)return 0;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o};P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 p;void main(){p=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);for(const n of'RLABtDaXFIJGZ')U[n]=g.getUniformLocation(P,n);
     g.uniform1i(U.I,0);g.uniform1i(U.G,1);g.uniform1i(U.Z,2);this.dk(1,gur(),1);iz=document.createElement('canvas');iz.width=TW;iz.height=TH;ix=iz.getContext('2d');this.sil();return 1},
   dk(i,im,te){const x=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);const w=te?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);return x},
   sil(){ix.fillStyle='#000';ix.fillRect(0,0,TW,TH);this.izk=1;this.top=0},
   /* fenerin izi: geçilen yerde sis incelir ve öyle kalır */boya(x,y){if(!ix)return;const X=x*TW,Y=y*TH,r=TW*.17,G=ix.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'rgba(255,255,255,.34)');G.addColorStop(1,'rgba(255,255,255,0)');ix.fillStyle=G;ix.save();ix.translate(X,Y);ix.scale(1,TH/TW*this.W/this.H);ix.translate(-X,-Y);ix.fillRect(X-r,Y-r,2*r,2*r);ix.restore();this.izk=1},
   async yukle(){if(!this.ac())return;const al=async i=>{if(!this.T[i]&&v.sis[i]){const im=await GL.yuk('kalip/veri/'+v.sis[i].im);if(!this.T[i])this.T[i]={x:this.dk(0,im),w:im.naturalWidth,h:im.naturalHeight}}};try{await al(this.k);this.ciz();for(let i=0;i<N;i++)await al(i);this.ciz()}catch(e){}},
   duzen(){const m=K.M;if(!m)return;this.W=m.W;this.H=m.H;const d=this.d=Math.min(devicePixelRatio||1,1.8);cv.width=Math.round(m.W*d);cv.height=Math.round(m.H*d);const z=['.z','.e','.c'].map(q),t=z.map(x=>x.textContent);let Y=0;for(const a of v.sis){z[1].textContent=a.e;z[2].textContent=a.c;Y=Math.max(Y,q('.ev').offsetHeight)}z.forEach((x,i)=>x.textContent=t[i]);q('.ev').style.height=Y+'px';this.alt=(q('.yz').getBoundingClientRect().top-cv.getBoundingClientRect().top)/m.H;this.ciz()},
   ciz(){const T=this.T[this.g??this.k];if(!this.W||!T||!g)return;const d=v.sis[this.g??this.k],o=d.o||[.5,.5],W=this.W,hh=this.H*(this.alt+.02),k=Math.max(W/T.w,hh/T.h);/* fotoğraf yazının üstündeki alanı doldurur */const bx=W/(T.w*k),by=hh/(T.h*k),px=kis(o[0],bx/2,1-bx/2),py=kis(o[1],by/2,1-by/2);g.viewport(0,0,cv.width,cv.height);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T.x);
     if(this.izk){g.activeTexture(g.TEXTURE2);if(!izT)izT=this.dk(2,iz);else{g.bindTexture(g.TEXTURE_2D,izT);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,iz)}this.izk=0}
     const sy=this.H/hh*by;g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.A,px,py-by/2+sy/2);g.uniform2f(U.B,bx,sy);g.uniform2f(U.L,this.lx,this.ly*this.H/W);g.uniform1f(U.t,this.t||0);g.uniform1f(U.D,this.D);g.uniform1f(U.X,this.alt);g.uniform1f(U.F,this.F);g.drawArrays(g.TRIANGLES,0,3)},
   yaz(hemen){const k=this.k,d=v.sis[k];if(k===this.ey)return;this.ey=k;document.querySelectorAll('#sis .ns button').forEach((b,i)=>b.setAttribute('aria-current',i===k));q('.yd').classList.toggle('bas',!k);q('.yd').classList.toggle('son',k===N-1);const e=q('.yz'),f=()=>{q('.z').textContent=d.z;q('.e').textContent=d.e;q('.c').textContent=d.c;e.classList.remove('git')};clearTimeout(this.zm);if(sakin||hemen)f();else{e.classList.add('git');this.zm=setTimeout(f,150)}},
   git(k){k=kis(k,0,N-1);if(k===this.k)return;this.k=k;this.kap=1;this.yaz();Ses.vur(190+k*26,1.2,.05,.7,'lowpass',0,150)},
   adim(t,dt){this.t=sakin?4:t;const y=(a,b,h)=>a+(b-a)*(1-Math.exp(-dt*h));
     /* gün değişirken sis kapanır, sonra yeni günün yoğunluğuna gelir */if(this.kap){this.D=sakin?1.3:y(this.D,1.4,6);if(this.D>1.25){this.kap=0;this.g=this.k;this.sil();this.hx=.5;this.hy=this.alt*.55;this.ipu=0}}else{this.D=sakin?v.sis[this.k].d:y(this.D,v.sis[this.k].d,2.6)}
     this.F=y(this.F,v.sis[this.k].d<.2?0:1,4);const ex=this.lx,ey=this.ly;this.lx=y(this.lx,this.hx,16);this.ly=y(this.ly,this.hy,16);if(!this.kap&&Math.hypot(this.lx-ex,this.ly-ey)>.0012)this.boya(this.lx,this.ly);
     if(!this.kap&&t-(this.so||0)<.03&&!this.bas)return;this.so=t;this.ciz()}};
  q('.g').onclick=()=>O.git(O.k-1);q('.i').onclick=()=>O.git(O.k+1);document.querySelectorAll('#sis .ns button').forEach(b=>b.onclick=()=>O.git(+b.dataset.k));
  /* fener yana çekişle ele gelir, sonra her yöne gezer; düz yukarı çekiş sayfayı geçirir */
  {let p=null;const yer=e=>{const r=cv.getBoundingClientRect();O.hx=kis((e.clientX-r.left)/r.width,.02,.98);O.hy=kis((e.clientY-r.top)/r.height,.05,O.alt)};
   yo.addEventListener('pointerdown',e=>{if(e.isPrimary)p={x:e.clientX,y:e.clientY,o:0}});addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.o){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;if(Math.abs(dy)>Math.abs(dx)*1.2){p=null;return}p.o=1;O.bas=1}yer(e)});
   const bit=e=>{if(!p||!e.isPrimary)return;if(!p.o&&e.type==='pointerup')yer(e);p=null;O.bas=0};addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
  K.P.find(p=>p.id==='sis').duzen=()=>O.duzen();window.OZEL=O;
  return{sis:{oyun:1,yukle(){return O.yukle()},boyut(){},gir(){O.ey=-1;O.k=O.g=0;O.kap=0;O.D=v.sis[0].d;O.ac()&&O.sil();O.yaz(1);O.duzen();O.lx=O.hx=.5;O.ly=O.hy=(O.alt||.7)*.55;O.yukle()},her(t,dt){if(!K.gecer)O.adim(t,Math.min(dt,.05))},cik(){}}}}};
