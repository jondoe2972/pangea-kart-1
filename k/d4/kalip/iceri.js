/* iceri: "İçeri gir". Yapının dışından başlanır, parmak basılı tutuldukça ya da yana çekildikçe kapıdan geçilip içine yürünür.
   Her fotoğraf üç gerçek katmandır (ön, orta, arka); arkaları doldurulmuştur, bu yüzden kamera ilerleyince yüzey esnemez, yakındaki sütun yandan geçer.
   Sonraki fotoğraf, bu fotoğraftaki kapının (kapi:[x,y]) içinde görünür ve yaklaştıkça açılır. gel:'bak' başını kaldırarak, gel:'don' başını çevirerek varılır: hızlı hareketin bulanıklığı ve ışık iki fotoğrafı birleştirir.
   Veri alanları: kalip/KALIP.md, "iceri: veri alanları". */
'use strict';
{
const NX=72,NY=108,PAY=.30,UZ=6.5,KW=440,KH=660,ZW=110,ZH=165;
const Vs=`uniform sampler2D Z;uniform vec4 pn;uniform vec2 p,by,tn;uniform float S;uniform int L;out vec2 k;out float wz;
vec2 ay(vec2 q){return clamp(1.-abs(1.-abs(q)),.004,.996);}
void main(){vec2 q=mix(vec2(-${PAY}),vec2(${1+PAY}),vec2(gl_VertexID%${NX+1},gl_VertexID/${NX+1})/vec2(${NX}.,${NY}.));vec3 dd=textureLod(Z,ay(q),0.).rgb;float d=L==0?dd.b:L==1?dd.g:dd.r;
  float z=1./mix(${(1/UZ).toFixed(5)},1.,d),w=z-S;vec2 u=p*w+(q-p)*z+by*(d-.42)*w-pn.xy*w;vec3 v=vec3(u.x/pn.z*2.*tn.x,-u.y/pn.w*2.*tn.y,w);
  k=q;wz=v.z;gl_Position=vec4(v.x/tn.x,v.y/tn.y,v.z-.10,v.z);}`;
const Fs=`in vec2 k;in float wz;uniform sampler2D C,A,B,G;uniform int L;uniform float th,ex,pr,gl;uniform vec2 p;out vec4 o;
vec2 ay(vec2 q){return clamp(1.-abs(1.-abs(q)),.002,.998);}
void main(){vec2 q=ay(k);vec4 a=texture(A,q),b=texture(B,q);float ha=textureLod(A,q,2.6).a,hb=textureLod(B,q,2.6).a,al=1.;vec3 c=texture(C,q,L==2?clamp((.9-wz)*3.,0.,2.):0.).rgb;
  if(L==0)c=mix(c,b.rgb,smoothstep(.02,.22,max(ha,hb)));else if(L==1){c=mix(c,a.rgb,smoothstep(.02,.22,ha));al=smoothstep(.18,.82,b.a);}else al=smoothstep(.18,.82,a.a);
  /* kapı: verilen noktadan başlayıp kenarlardan zor geçerek açılır; yakındaki katman en son gider */
  if(th>-.5){float g=texture(G,q).r+(L==2?.30:L==1?.10:0.),r=length((q-p)*vec2(1.,1.5)),ke=L==0?.12:.04;
    /* arkadaki katmanın örtülü yerleri öndekinin sırasını taşımaz: en arkada kapı noktadan dışarı yumuşakça açılır */
    if(L==0)g=mix(g,r*.95,.65);else if(L==1)g=mix(g,min(g,r*.95),smoothstep(.02,.22,ha));al*=smoothstep(th-ke,th+ke,g);}
  al*=smoothstep(.16,.62,wz);
  /* fotoğrafın dışı: yakındaki katman biter, arkası karanlığa söner; açılan boşluklar gölgede kalır */
  vec2 d2=max(-k,k-1.);float di=max(d2.x,d2.y);if(L==2)al*=1.-smoothstep(.0,.05,di);if(al<.01)discard;
  c*=1.-.93*smoothstep(0.,${(PAY*.8).toFixed(2)},di);if(L<2)c*=1.-gl*smoothstep(.02,.22,L==0?max(ha,hb):ha)*(1.-smoothstep(.22,.50,dot(c,vec3(.3,.59,.11))));
  c=pow(c,vec3(1.+.55*(1.-ex)))*mix(ex,1.,ex*.35);c=mix(c,vec3(1.,.965,.89),pr*(.35+.65*dot(c,vec3(.33))));o=vec4(c*al,al);}`;
/* başını kaldırma ve çevirme: iki fotoğraf aynı yöne kayar, ortada hareket bulanıklığı ve ışık içinde yer değiştirir. ek: yön, bo: bulanıklığın boyu */
const Bs=`out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}`,
Bf=`in vec2 v;uniform sampler2D A,B;uniform vec4 pa,pb;uniform vec2 oa,ob,ek;uniform float bo,m,lo,al;uniform vec4 is;out vec4 o;
float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
vec3 oku(sampler2D T,vec4 pn,vec2 of,float j){vec2 q=pn.xy+(v-.5)*pn.zw+of;vec3 c=vec3(0.);for(int i=0;i<16;i++)c+=textureLod(T,clamp(q+ek*((float(i)+j)/16.-.5)*bo,.004,.996),lo).rgb;return c/16.;}
void main(){float j=h(gl_FragCoord.xy);vec3 c=m<=0.?oku(A,pa,oa,j):m>=1.?oku(B,pb,ob,j):mix(oku(A,pa,oa,j),oku(B,pb,ob,j),m);
  c=mix(c,is.rgb,is.a*(.55+.45*dot(c,vec3(.33))));o=vec4(c*al,al);}`;

KALIP.iceri={css:1,
 kunye:{n:'Sayılar yaklaşıktır.',c:'Fotoğrafların arasındaki yürüyüş, derinlik ve ışık yazılımla yapılmış canlandırmadır.'},
 sayfalar(K,v){const D=duraklar(v);v._D=D;const g=v.giris||['İçeri gir','Basılı tut ya da yana çek. Kapıdan geçip içine yürü.'];
  return[K.kapak(),{id:'iceri',ad:'İçeri gir',foto:D[0].f,od:D[0].od,oz:1,ek:'icr',yer:'alt',html:`<div class="ort"></div><div class="tep"></div><b class="byk" aria-hidden="true"></b><div class="yz"><div class="ilk"><h2>${g[0]}</h2><p>${g[1]}</p></div><div class="ev" aria-live="polite"><p class="c"></p><small class="n"></small></div></div><div class="yo"></div><canvas class="cz" role="slider" tabindex="0" aria-label="Yürüyüş" aria-valuemin="1"></canvas><small class="cn">Yürüyüş canlandırmadır</small>`},...simge(v),...K.bilgi().map(p=>p.html.includes('byk arka')?{...p,html:p.html.replace('byk arka','byk say').replace('<b ','<div class="tep"></div><b '),duzen:(K,s)=>sayfaSayi(K,p.id,s)}:p),K.soru()]},
 kur};

/* ---- dev sayı her fotoğrafta okunur: açık renk yazılır, altına fotoğrafın kendi koyu tonundan üstten inen yumuşak bir örtü gelir.
   Kadraj veride verilmemişse biraz kaydırılıp yakınlaştırılır, sayı en az örtü isteyen sade yere (gökyüzü, karanlık) oturur ---- */
function sayiYeri(K,f,od,kutular,serbest){const S=K.S,R=K.R;let en=null;for(const z of serbest?[1,1.12,1.26]:[0])for(const dy of serbest?[0,-.08,.08,-.17,.17,-.28,.28]:[0])for(const dx of serbest&&z>1?[0,-.12,.12]:[0]){const o=z?[od[0]+dx,od[1]+dy,(od[2]||1)*z,od[3]]:od,U=z?dugmeOrt(K,f,o)*.45:0;
    for(const k of kutular){const px=S.piksel(f,o,k),v=K.gerek(px,R.kd,[R.kv],4.2),y=K.gerek(px,R.kd,[R.ky],4.2),A=Math.min(v,y+.10),c=A+(z?(z-1)*.45+Math.abs(dy)*.35+Math.abs(dx)*.4:0)+U+(k[4]||0);if(!en||c<en.c-.015)en={c,od:o,A:v<=y+.10?v:y,renk:v<=y+.10?R.kv:R.ky,k}}}return en}
/* üst örtü: düğmelerin ve varsa sayının arkası. A koyuluk, y sayının alt kenarı, U düğme şeridinin koyuluğu */
function tepCiz(e,c,U,A,y,H){const q=(a,h)=>`rgba(${c},${kis(a).toFixed(3)}) ${(h/H*100).toFixed(1)}%`,s=[],yu=t=>1-t*t*(3-2*t);if(A>.01&&y){const T=Math.max(U,A);s.push(q(T,0),q(T,40),q(A,84),q(A,y));for(let i=1;i<=6;i++)s.push(q(A*yu(i/6),y+H*.17*i/6))}else{s.push(q(U,0),q(U,44));for(let i=1;i<=6;i++)s.push(q(U*yu(i/6),44+H*.13*i/6))}e.style.background=`linear-gradient(to bottom,${s.join(',')})`}
const dugmeOrt=(K,f,od)=>K.gerek(K.S.piksel(f,od,[0,2,K.M.W,58]),K.R.kd,[K.R.ky],3.6);
/* bilgi sayfasındaki dev sayı */
function sayfaSayi(K,id,s){const p=K.P.find(p=>p.id===id),b=$('.byk',s),{W,H}=K.M;p.od0=p.od0||[...K.od(p)];p.sab=p.sab??!!p.od;b.style.fontSize='100px';b.style.fontSize=Math.min(100*W*.84/b.offsetWidth,H*.24)+'px';const k=K.kutu(b),n=sayiYeri(K,p.foto,p.od0,[[k[0],k[1]-k[3]*.14,k[2],k[3]*1.3]],!p.sab);p.od=n.od;b.style.color=Renk.hex(n.renk);tepCiz($('.tep',s),K.R.kd,dugmeOrt(K,p.foto,p.od),n.A,k[1]+k[3]*1.12,H);p.ust=1}

/* neyi simgeliyor: heykel, kabartma, süsleme ya da planın anlamı. İsteğe bağlı; anlam:{f,od,b,l:[[ad,anlam]…],p:[cümle…]}, birden çoksa dizi */
function simge(v){return[v.anlam||[]].flat().map((m,i)=>({id:'smg'+i,ad:m.b,foto:m.f,od:m.od,ek:'blg smg d-'+(m.d||'alt'),yer:m.d==='ust'?'ust':'alt',html:`<div class="ort"></div><div class="yz"><h2>${m.b}</h2>${m.l?`<dl>${m.l.map(([a,t])=>`<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl>`:''}${m.p.map(p=>`<p>${p}</p>`).join('')}</div>`}))}

/* durakları tamamla. Fotoğrafı az olan konu: aynı fotoğrafta art arda gelen duraklar önce kapıya yaklaşır, sonra başını kaldırır */
function duraklar(v){const az=+new URLSearchParams(location.search).get('az')||0,yur=v.yur;let f0=0,tk=0;return v.sahne.map((s,i)=>{let f=s.f??f0,ayni=0;if(az)f=yur[Math.min(yur.indexOf(f),az-1)];/* deneme: ?az=1 yalnız ilk fotoğrafla */
   ayni=i>0&&f===f0;tk=ayni?tk+1:0;f0=f;const p=v.foto[f].poz,d={...s,f,ayni};if(az&&ayni)d.od=d.ileri=d.gel=null;d.ileri=d.ileri||0;
   if(!d.od)d.od=!ayni?[p[0],p[1],d.gel==='bak'?1.16:1]:tk===2?[p[0],.18,1.25]:[p[0],Math.max(p[1],.5),1.12];/* önce yaklaş, sonra başını kaldır, sonra kapının önüne kadar git */if(ayni&&!s.ileri)d.ileri=[.2,.1,.32][(tk-1)%3];if(ayni&&!d.kapi)d.kapi=v.sahne.find((q,j)=>j<i&&q.kapi)?.kapi;return d})}

function kur(K,v){
 const S=K.S,q=s=>$('#iceri '+s),D=v._D,N=D.length,byk=q('.byk'),cz=q('.cz'),yo=q('.yo'),ort=q('.ort'),ilk=q('.ilk'),ev=q('.ev'),tep=q('.tep');cz.setAttribute('aria-valuemax',N);
 let P,Bp,bva,va,ib,ni,T={},gorsel=null;
 /* öbür sayfalar: X ve menü üstteki fotoğrafta kayboluyorsa düğmeler açık renk olur, arkalarına aynı yumuşak koyuluk gelir */
 const d0=K.duzen;K.duzen=function(i){d0.call(this,i);const p=this.P[i],s=this.M?.se[i];if(!p||!s||p.oz||p.foto==null||p.yer==='yok')return;if(p.ust){p.nu=this.R.ky;return}if(p.yer==='ust'||!p.nu)return;const od=this.od(p),W=this.M.W,kot=Math.min(...[[8,8,46,46],[W-54,8,46,46]].map(r=>{const L=S.piksel(p.foto,od,r).map(c=>Renk.oran(c,p.nu)).sort((a,b)=>a-b);return L[L.length*.12|0]}));
   if(kot<3){p.nu=this.R.ky;const U=dugmeOrt(this,p.foto,od),e=$('.ort',s),t=document.createElement('i');tepCiz(t,this.R.kd,U,0,0,this.M.H);e.style.background=t.style.background+','+e.style.background}};
 const c0=S.ciz;S.ciz=function(){if(O.canli())O.ciz();else c0.call(S)};
 S.c.addEventListener('webglcontextrestored',()=>{P=null;T={};if(gorsel)hazirla()});
 /* ---- katman dokuları ---- */
 async function yukle(){if(!S.g||sakin||gorsel)return;try{gorsel=await GL.yuk(KY+'veri/'+v.kat)}catch(e){console.warn('katman yok');return}await hazirla()}
 async function hazirla(){const g=S.g;if(!P){P=GL.prog(g,Vs,Fs);Bp=GL.prog(g,Bs,Bf);bva=g.createVertexArray();va=g.createVertexArray();g.bindVertexArray(va);const I=new Uint16Array(NX*NY*6);ni=0;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;I.set([a,b,c,b,d,c],ni);ni+=6}ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);g.bindVertexArray(null)}
  const c=document.createElement('canvas');c.width=KW;c.height=KH;const x=c.getContext('2d',{willReadFrequently:true}),al=(i,s,w=KW,h=KH)=>{x.drawImage(gorsel,i*KW,s*KH,w,h,0,0,w,h);return x.getImageData(0,0,w,h)};
  for(let i=0;i<v.yur.length;i++){const kat=s=>{const r=al(i,s),m=al(i,s+2).data;for(let j=3;j<m.length;j+=4)r.data[j]=m[j-3];return GL.doku(g,r,{mip:true})},A=kat(0),B=kat(1),G=GL.doku(g,al(i,4));
   x.drawImage(gorsel,i*KW,5*KH,KW,ZH,0,0,KW,ZH);const z=[0,1,2].map(j=>x.getImageData(j*ZW,0,ZW,ZH).data),o=new ImageData(ZW,ZH);for(let j=0;j<ZW*ZH;j++){for(let e=0;e<3;e++)o.data[j*4+e]=z[e][j*4];o.data[j*4+3]=255}
   const m1=al(i,2).data,m2=al(i,3).data;T[v.yur[i]]={A,B,G,Z:GL.doku(g,o),
     /* noktanın uzaklığı: üstte hangi katman varsa onun derinliği */
     uz(p){const X=kis(p[0],0,.999),Y=kis(p[1],0,.999),a=((Y*KH|0)*KW+(X*KW|0))*4,b=((Y*ZH|0)*ZW+(X*ZW|0))*4,e=m1[a]>127?0:m2[a]>127?1:2;return 1/lerp(1/UZ,1,o.data[b+e]/255)}};await bekle(0)}
  if(K.M)O.duzen()}

 const O={s:0,h:0,dok:0,tut:0,ac:0,ac0:0,z:0,ey:-1,bek:0,ad:0,hz:0,bk:[0,0],bh:[0,0],bitti:0,git1:0,
  canli(){const m=K.M;return!!(P&&S.g&&!sakin&&!K.gecer&&m&&K.P[m.ku]?.id==='iceri'&&v.yur.every(f=>T[f]&&S.T[f]))},
  /* durağın ölçüleri: kapının uzaklığı, sayının yeri ve rengi */
  olc(){for(const d of D){const t=T[d.f];d.p=d.kapi||[d.od[0],d.od[1]];d.zp=t?t.uz(d.p):2.2;d.S=d.ileri*d.zp}},
  duzen(){const{W,H}=K.M;const h=$('h2',ilk);h.style.fontSize='';Yazi.sigdir(h,20,Math.min(W*.135,H*.08),3);const yz=q('.yz'),c=q('.c'),n=q('.n'),k=[c.textContent,n.textContent];let m=ilk.offsetHeight;
    for(const d of D){c.textContent=d.c||'';n.textContent=this.ipucu(D.indexOf(d));m=Math.max(m,ev.offsetHeight)}c.textContent=k[0];n.textContent=k[1];yz.style.height=Math.ceil(m)+'px';
    const w=Math.min(devicePixelRatio||1,2),r=cz.getBoundingClientRect();cz.width=r.width*w;cz.height=r.height*w;this.co=w;this.cw=r.width;this.ch=r.height;this.cs=-9;this.ap=-1;
    const z=K.kutu(yz);D.forEach((d,i)=>{d.od0=d.od0||[...d.od];if(d.s)this.sayi(d,z[1],!v.sahne[i].od&&!d.ayni);const px=S.piksel(d.f,d.od,[z[0],z[1]-8,z[2],z[3]+90]);d.A=Math.max(.34,K.gerek(px,K.R.kd,[K.R.ky,K.R.kv],5.6));d.U=dugmeOrt(K,d.f,d.od)});this.olc();this.kare()},
  /* dev sayı: yeri, rengi, örtüsü. Dünyada durur: yürüdükçe büyür ve yanından geçilir */
  sayi(d,alt,serbest){const{W,H}=K.M;byk.style.cssText='display:block;left:0;right:auto;top:0;opacity:0;font-size:100px';byk.textContent=d.s;const F=d.F=Math.min(100*W*.82/byk.offsetWidth,H*.25,W*.52);byk.style.fontSize=F+'px';const w=byk.offsetWidth,h=byk.offsetHeight,L=[];d.w=w;for(let j=0;j<4;j++){const y=Math.max(H*.10,66)+j*H*.045;if(j&&y+h>alt-30)break;L.push([(W-w)/2,y-h*.12,w,h*1.24,j*.03])}
    const n=sayiYeri(K,d.f,d.od0,L,serbest);d.od=n.od;d.renk=n.renk;d.As=n.A;d.y=n.k[1]+h*.12;d.yb=d.y+h*1.1;byk.style.opacity=0;this.bd=null},
  ipucu(i){return i===N-1?'Yana çek, çevrene bak.':''},
  yaz(i){if(i===this.ey)return;this.ey=i;const d=D[i];cz.setAttribute('aria-valuenow',i+1);cz.setAttribute('aria-valuetext',((d.s||'')+' '+(d.c||'')).trim());dal(q('.c'),d.c||'');dal(q('.n'),this.ipucu(i))},
  /* ---- çizim ---- */
  ser(f,o){const g=S.g,u=P.u,t=T[f],{W,H}=K.M;[S.T[f],t.A,t.B,t.G,t.Z].forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});['C','A','B','G','Z'].forEach((n,i)=>g.uniform1i(u[n],i));
    g.uniform4f(u.pn,...o.pn);g.uniform2f(u.p,...o.p);g.uniform2f(u.by,...o.by);g.uniform2f(u.tn,.74*W/H,.74);g.uniform1f(u.S,o.S);g.uniform1f(u.th,o.th??-1);g.uniform1f(u.ex,o.ex??1);g.uniform1f(u.pr,o.pr||0);g.uniform1f(u.gl,o.gl||0);
    g.clear(g.DEPTH_BUFFER_BIT);for(let l=0;l<3;l++){g.uniform1i(u.L,l);g.drawElements(g.TRIANGLES,ni,g.UNSIGNED_SHORT,0)}},
  /* başını kaldırma / çevirme. Fotoğraf bitince son satırı uzar: bulanıklıkta bu, hızla kayan yüzey gibi görünür; ek yeri olmaz */
  bak(a,b,u,pa,pb,sl){const x=b.gel==='don',yn=x?(b.yon||1):-1,j=x?0:1,al=kis(u/.10)*kis((1-u)/.10),p2=t=>t*t,pay=(p,y)=>y>0?1-p[j]-p[j+2]/2:p[j]-p[j+2]/2,ka=yn*(pay(pa,yn)*.9+.16)*p2(kis(u/.62)),kb=-yn*(pay(pb,-yn)*.9+.16)*p2(kis((1-u)/.62)),of=t=>x?[t,0]:[0,t];
    if(al<1)u<.5?this.ser(a.f,{pn:[pa[0]+of(ka)[0],pa[1]+of(ka)[1],pa[2],pa[3]],p:a.p,by:sl,S:a.S+this.nefes*(1-u)*a.zp*.5}):this.ser(b.f,{pn:[pb[0]+of(kb)[0],pb[1]+of(kb)[1],pb[2],pb[3]],p:b.p,by:sl,S:b.S});if(al<=0)return;
    const g=S.g,n=Bp.u,h=Math.sin(Math.PI*u),oa=S.ort(a.f),ob=S.ort(b.f),l=o=>o[0]*.3+o[1]*.6+o[2]*.1,L=Math.max(l(oa),l(ob)),m=kis((u-.41)/.18);g.useProgram(Bp.p);g.bindVertexArray(bva);g.disable(g.DEPTH_TEST);[S.T[a.f],S.T[b.f]].forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});g.uniform1i(n.A,0);g.uniform1i(n.B,1);
    g.uniform4f(n.pa,...pa);g.uniform4f(n.pb,...pb);g.uniform2f(n.oa,...of(ka));g.uniform2f(n.ob,...of(kb));g.uniform2f(n.ek,x?1:0,x?0:1);g.uniform1f(n.bo,.72*Math.pow(h,5));g.uniform1f(n.lo,4.4*Math.pow(h,7));g.uniform1f(n.m,m*m*(3-2*m));g.uniform1f(n.al,al);g.uniform4f(n.is,...[0,1,2].map(i=>lerp(Math.min(1,(oa[i]+ob[i])*.75),[1,.96,.89][i],kis(L*1.5-.1))),.62*Math.pow(h,7)*kis(L*2-.12));
    g.drawArrays(g.TRIANGLES,0,3);g.useProgram(P.p);g.bindVertexArray(va);g.enable(g.DEPTH_TEST)},
  ciz(){const g=S.g;if(g.isContextLost()||!K.M.W)return;const c=S.c,i=Math.min(this.s|0,N-2),u=kis(this.s-i),a=D[i],b=D[i+1],ic=this.nefes*(1-u),{W,H}=K.M;
    g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(P.p);g.bindVertexArray(va);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
    const e=u*u*(3-2*u),yur=Math.sin(Math.PI*u),ad=this.ad,[bx,by]=S.by,sl=[bx*.8+.012*yur*Math.sin(ad),by*.8+.010*yur*Math.abs(Math.cos(ad))],pa=S.pen(a.od),pb=S.pen(b.od),bak=(d,k)=>{const p=S.pen([d.od[0]+this.bk[0]*k,d.od[1]+this.bk[1]*k,d.od[2],d.od[3]]);return p};
    
    if(a.f===b.f){/* aynı fotoğraf: yalnız kamera yürür */const k=[0,1,2,3].map(j=>lerp(pa[j],bak(b,u)[j],e));this.ser(a.f,{pn:k,p:u<.5||!b.kapi?a.p:b.p,by:sl,S:lerp(a.S,b.S,e)+ic*a.zp*.5})}
    else if(b.gel==='bak'||b.gel==='don')this.bak(a,b,u,pa,bak(b,u),sl);
    else{/* kapıdan geç: sonraki fotoğraf kapının içinde, uzakta durur; yaklaştıkça açılır */const k=e*.85+u*.15,pn=[lerp(pa[0],a.p[0],k),lerp(pa[1],a.p[1],k),pa[2],pa[3]],kar=this.kar(a,b),y=kis((u-.05)/.95),w=1-u;
      const q=[(a.p[0]-pn[0])/pn[2],(a.p[1]-pn[1])/pn[3]],pq=bak(b,u),fb=[b.od[0],b.od[1]],kay=t=>w*w*((3-2*w))*t,pB=[pq[0]-kay(q[0]*pb[2]+(pb[0]-fb[0])),pq[1]-kay(q[1]*pb[3]+(pb[1]-fb[1])),pb[2],pb[3]];
      if(u>.002)this.ser(b.f,{pn:pB,p:fb,by:sl,S:b.S-1.1*Math.pow(w,1.25),ex:kar?lerp(.10,1,Math.pow(y,1.5)):1,pr:kar?0:.8*Math.pow(w,1.3)});
      if(u<.995)this.ser(a.f,{pn,p:a.p,by:sl,S:lerp(a.S,a.zp*.93,Math.pow(u,1.55))+ic*a.zp*.5,th:u<.002?-1:lerp(-.05,1.42,Math.pow(kis((u-.06)/.90),1.7)),ex:kar?1-.35*e:1,gl:(kar?.72:.3)*kis(u*3)})}
    g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.bindVertexArray(null)},
  /* karanlığa mı giriliyor, aydınlığa mı: iki fotoğrafın ortalama ışığından; isik:'karanlik'|'aydinlik' ile verilebilir */
  kar(a,b){if(b.isik)return b.isik!=='aydinlik';const l=f=>{const o=S.ort(f);return o[0]*.3+o[1]*.6+o[2]*.1};return l(b.f)<l(a.f)+.12},
  /* yürüyüş çizgisi: bütün yol tek bakışta */
  cizgi(){if(Math.abs(this.s-this.cs)<.002)return;this.cs=this.s;const x=cz.getContext('2d'),W=this.cw,H=this.ch,Tp=v.cizgi||'kemer',V=Renk.hex(K.R.kv),B=Renk.hex(K.R.ky),n=N-1,a=30,b=W-30,X=t=>lerp(a,b,t/n),s=this.s,cy=H/2;x.setTransform(this.co,0,0,this.co,0,0);x.clearRect(0,0,W,H);x.lineCap='round';x.lineJoin='round';
    const yol=(t0,t1,r,o,l,f)=>{x.beginPath();for(let j=0;j<=60;j++){const t=lerp(t0,t1,j/60);x.lineTo(X(t),f(t))}x.strokeStyle=r;x.globalAlpha=o;x.lineWidth=l;x.stroke();x.globalAlpha=1};
    if(Tp==='kemer'){const y0=cy+12;yol(0,n,B,.5,1.4,()=>y0);yol(0,s,V,1,2.6,()=>y0);for(let i=0;i<N;i++){const yk=kis(1-Math.abs(s-i)),w=7+4*yk,h=11+6*yk,c=X(i);x.beginPath();x.moveTo(c-w,y0);x.lineTo(c-w,y0-h);x.arc(c,y0-h,w,Math.PI,0);x.lineTo(c+w,y0);x.closePath();const g=i<=s+.02;x.globalAlpha=g?1:.75;x.fillStyle=g?V:'#0000';x.strokeStyle=g?V:B;x.lineWidth=1.8;x.fill();x.stroke();x.globalAlpha=1}}
    else if(Tp==='iz'){const m=n*7;for(let j=0;j<=m;j++){const t=j/7,c=X(t),g=t<=s+.03,d=j%7===0,yk=kis(1-Math.abs(t-s)*5);x.fillStyle=x.strokeStyle=g?V:B;x.globalAlpha=g?1:.6;if(d){x.beginPath();x.arc(c,cy,7+2*yk,0,7);x.lineWidth=2;g?x.fill():x.stroke();continue}const y=cy+(j&1?4.5:-4.5),r=1+yk*.35;x.beginPath();x.ellipse(c+1.6,y,4.2*r,2.4*r,0,0,7);x.fill();x.beginPath();x.ellipse(c-4.6*r,y,1.9*r,1.9*r,0,0,7);x.fill()}x.globalAlpha=1}
    else if(Tp==='basamak'){const m=n*4,yy=t=>cy+13-26*Math.min(m,Math.floor(t*4+.001))/m,ciz=(t1,r,o,l)=>{x.beginPath();x.moveTo(X(0),yy(0));for(let j=1;j<=m;j++){const t=j/4;if(t>t1){x.lineTo(X(t1),yy((j-1)/4));break}x.lineTo(X(t),yy((j-1)/4));x.lineTo(X(t),yy(t))}x.strokeStyle=r;x.globalAlpha=o;x.lineWidth=l;x.stroke();x.globalAlpha=1};ciz(n,B,.6,1.6);ciz(s,V,1,3);x.fillStyle=V;x.beginPath();x.arc(X(s),yy(s)-7,5,0,7);x.fill()}
    else{yol(0,n,B,.55,1.6,()=>cy);yol(0,s,V,1,3.4,()=>cy);for(let i=0;i<N;i++){const g=i<=s+.02;x.fillStyle=g?V:B;x.globalAlpha=g?1:.75;x.beginPath();x.moveTo(X(i),cy-8);x.lineTo(X(i)+8,cy);x.lineTo(X(i),cy+8);x.lineTo(X(i)-8,cy);x.fill()}x.globalAlpha=1;x.strokeStyle=B;x.lineWidth=2;x.beginPath();x.arc(X(s),cy,13,0,7);x.stroke()}},
  /* sahnenin karesi: yazı, örtü ve (WebGL katmanı yoksa) motorun sade geçişi */
  kare(){const i=Math.min(this.s|0,N-2),u=kis(this.s-i),a=D[i],b=D[i+1],h=S.h,e=u*u*(3-2*u),y=u<.5?a:b,uz=Math.min(u,1-u),g=kis(1-(uz-.10)/.16);
    /* motorun gösterdiği kare: sayfa geçişleri ve WebGL'siz ekran bununla çizilir */
    const yk=(d,k)=>[lerp(d.od[0],d.p?.[0]??d.od[0],k),lerp(d.od[1],d.p?.[1]??d.od[1],k),d.od[2]*(1+1.1*k),d.od[3]],cn=this.canli();
    if(K.gecer||K.P[K.M.ku]?.id!=='iceri'){/* sayfa geçişini ve öbür sayfaları motor çizer */}else if(cn||u<.002||u>.998){const d=u<.5?a:b;h.a=d.f;h.b=null;h.u=0;h.od=[...d.od];if(d===D[N-1]){h.od[0]+=this.bk[0];h.od[1]+=this.bk[1]}h.od[2]*=1+this.nefes*.5}else if(a.f===b.f){h.a=a.f;h.b=null;h.od=[0,1,2,3].map(j=>lerp(a.od[j]??.42,b.od[j]??.42,e))}else{h.a=a.f;h.b=b.f;h.od=yk(a,sakin||b.gel?0:e*.8);h.ob=[...b.od];h.u=kis((u-.15)/.7);h.md=4}
    if(this.ap<0||Math.abs(g-this.gg)>.01||this.ay!==y){this.gg=g;this.ay=y;ev.style.opacity=(g*(this.ac0?1:0)).toFixed(3);ev.style.translate=`0 ${((1-g)*14).toFixed(1)}px`;const A=lerp(Math.min(a.A,b.A)*.55,y.A,g);this.ap=A;const k=K.kutu(q('.yz'));K.ortCiz(ort,'alt',K.R.kd,A,k[1]-10,K.M.H,.24);}
    this.yaz(u<.5?i:i+1);
    /* üst örtü ile düğmeler: düğmeler hep açık renk, koyuluk iki durağın arasında yumuşakça değişir */
    const ya=this.ac*kis(1-u*(b.gel?5:2.8)),yb=this.ac*kis((u-(b.gel?.76:.64))/(b.gel?.22:.32)),d=u<.5?a:b,o=u<.5?ya:yb,U=lerp(a.U,b.U,e)+(b.gel&&!sakin?.3*Math.pow(Math.sin(Math.PI*u),4):0),im=[U,d.s?d.As*o:0,d.s?d.yb:0].map(q=>q.toFixed(2)).join();if(im!==this.tp){this.tp=im;tepCiz(tep,K.R.kd,U,d.s?d.As*o:0,d.yb,K.M.H)}
    if(d.s&&o>.004){const{W,H}=K.M;if(this.bd!==d){this.bd=d;dal(byk,d.s);byk.style.cssText=`display:block;left:${((W-d.w)/2).toFixed(1)}px;right:auto;top:${d.y.toFixed(1)}px;font-size:${d.F}px;color:${Renk.hex(d.renk)}`}
      let t='none';if(!sakin&&b.f!==a.f){const w=1-u;if(b.gel){const k=(d===a?u*u*1.4:-w*w*1.4)*(b.gel==='don'?-(b.yon||1):1);t=b.gel==='don'?`translateX(${(k*W).toFixed(1)}px)`:`translateY(${(k*H).toFixed(1)}px)`}else{const p=S.pen(d.od),fx=(.5+(d.p[0]-p[0])/p[2])*W-(W-d.w)/2,fy=(.5+(d.p[1]-p[1])/p[3])*H-d.y,s=d===a?a.zp*.93*Math.pow(u,1.55):-1.1*Math.pow(w,1.25);byk.style.transformOrigin=`${fx.toFixed(0)}px ${fy.toFixed(0)}px`;t=`scale(${(1.75/Math.max(1.75-s,.25)).toFixed(3)})`}}byk.style.transform=t;byk.style.opacity=o.toFixed(3)}else if(byk.style.opacity!=='0')byk.style.opacity=0;
    this.cizgi()},
  basla(){if(this.ac0)return;this.ac0=1;this.bek=0;ilk.classList.add('git');this.gg=-1;Ses.vur(420,.6,.04,.9,'bandpass',0,900)},
  git(n){this.basla();this.h=kis(Math.round(n),0,N-1);this.uz=Math.abs(this.h-this.s)>1.5?2.6:1;this.oto=0;this.git1=1},
  adim(dt){this.z+=dt;this.bek+=dt;this.nefes=Math.min(.055,this.nefes+dt*.009);this.ac+=((this.ac0?1:0)-this.ac)*(1-Math.exp(-dt*3.4));const es=this.s,yk=Math.abs(this.s-Math.round(this.s)),hiz=.10+.44*Math.min(1,yk/.2);
    if(!this.ac0){if(this.z>3.2)this.basla()}
    else if(this.dok){}
    else if(this.tut){this.s=Math.min(N-1,this.s+dt*Math.max(.17,hiz)*1.12);this.h=Math.round(this.s);this.git1=0}
    else if(this.git1){const f=this.h-this.s;if(Math.abs(f)<.004){this.s=this.h;this.git1=0;this.bek=0}else this.s+=Math.sign(f)*Math.min(Math.abs(f),dt*(sakin?9:Math.max(.16,hiz)*1.5*this.uz))}
    else{/* dokunulmazsa kendi yürür: durakta bekler, sonra sonraki kapıya */const n=Math.round(this.s);if(yk>.0015){const h=this.yonu<0?Math.floor(this.s):Math.ceil(this.s);this.s+=(h>this.s?1:-1)*Math.min(Math.abs(h-this.s),dt*hiz)}else{this.s=n;if(yk||this.dn!==n){this.dn=n;this.bek=0}if(n<N-1&&this.bek>(D[n].s?2.7:3.1)){this.yonu=1;this.s+=.002}}}
    this.s=kis(this.s,0,N-1);const d=this.s-es;if(d){this.ad+=Math.abs(d)*19;const m=Math.floor(this.ad/Math.PI);if(m!==this.adn&&!D[Math.min(N-1,Math.ceil(this.s))].gel){this.adn=m;Ses.vur(150,.9,.07,.14,'lowpass',0,70)}}else if(Math.abs(this.s-Math.round(this.s))<.001&&Math.round(this.s)!==this.sn1){this.sn1=Math.round(this.s);this.nefes=0}
    for(const j of[0,1])this.bk[j]+=((this.s>N-1.01?this.bh[j]:0)-this.bk[j])*(1-Math.exp(-dt*7));if(this.s<N-1.02)this.bh=[0,0];this.kare()}};
 O.nefes=0;{const p=K.P.find(p=>p.id==='iceri');p.duzen=()=>{p.nu=K.R.ky;p.od=D[0].od;O.duzen()}}
 /* parmak: basılı tut → yürü · yana çek → ileri geri · son durakta → çevrene bak */
 {let p=null,dk=null;const bas=e=>{if(!e.isPrimary)return;dk=[e.clientX,e.clientY,e.timeStamp];p={x:e.clientX,y:e.clientY,s:O.s,bh:[...O.bh],o:0,son:O.s>N-1.01,cz:e.currentTarget===cz,t:setTimeout(()=>{if(p&&!p.o&&!p.son){O.basla();O.tut=1;O.yonu=1}},170)}};yo.addEventListener('pointerdown',bas);cz.addEventListener('pointerdown',bas);
  addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const x=e.clientX-p.x,y=e.clientY-p.y,{W,H}=K.M;if(!p.o){if(Math.abs(x)<8&&Math.abs(y)<8)return;/* dikey hareket yalnız sayfa değiştirir: yürüyüş, basmadan önceki durağına döner */if(Math.abs(y)>Math.abs(x)){clearTimeout(p.t);if(O.tut)O.git(Math.round(p.s));O.tut=0;p=null;return}clearTimeout(p.t);O.tut=0;p.o=1;p.x=e.clientX;p.y=e.clientY;p.s=O.s;p.X=p.x;p.Y=p.y;p.T=e.timeStamp;p.hz=0;O.basla();O.git1=0;if(!p.son||p.cz)O.dok=1;return}
    if(p.son&&!p.cz){const w=S.pen(D[N-1].od);O.bh=[kis(p.bh[0]-x/W*w[2]*1.3,-.4,.4),0];return}
    const v1=x,dt=e.timeStamp-p.T;if(dt>0){p.hz=lerp(p.hz,(v1-(p.V??v1))/dt,.5);p.V=v1;p.T=e.timeStamp}O.s=kis(p.s-v1/(W*.72),0,N-1);O.yonu=O.s<p.s?-1:1});
  const bit=e=>{if(!p||!e.isPrimary)return;const r=p,tuttu=O.tut;clearTimeout(r.t);p=null;O.tut=0;O.bek=0;if(r.o){O.dok=0;if(r.son&&!r.cz)return;const h=O.s-(e.timeStamp-r.T<90?r.hz:0)*240/(K.M.W*.72),b=Math.round(r.s);let n=Math.round(h);if(n===b&&Math.abs(O.s-r.s)>.14)n=b+Math.sign(O.s-r.s);O.git(n);return}if(tuttu||e.type!=='pointerup')return;/* tek dokunuş: sonraki durağa yürü */const k=K.M.K.getBoundingClientRect(),x=(e.clientX-k.left)/K.M.W;if(e.clientY-k.top<62)return;if(!O.ac0){O.basla();return}if(r.cz){O.git((x*K.M.W-30)/(K.M.W-60)*(N-1));return}O.git(O.git1?O.h:Math.round(O.s)+(x<.22?-1:1))};
  addEventListener('pointerup',bit);addEventListener('pointercancel',bit);
  /* motor 2,5 saniyeyi aşan çekişi saymaz; çok yavaş dikey çekiş de sayfayı değiştirsin */
  addEventListener('pointerup',e=>{if(!dk||!e.isPrimary)return;const x=Math.abs(e.clientX-dk[0]),y=e.clientY-dk[1],t=e.timeStamp-dk[2];dk=null;const M=K.M;if(t>=2500&&Math.abs(y)>=50&&Math.abs(y)>x*2&&!M.mes&&K.P[M.ku]?.id==='iceri')M.git(M.ku+(y<0?1:-1))});addEventListener('pointercancel',()=>dk=null)}
 cz.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-99,End:99}[e.key];if(d){e.preventDefault();e.stopPropagation();O.git(Math.round(O.s)+d)}});
 O.D=D;window.ICERI=O;window.YASA=O;/* denetim betikleri (dene, karsit, bak_yasa) sahneyi bu adla sürer */
 return{iceri:{oyun:1,yukle,boyut(){},gir(){Object.assign(O,{s:0,h:0,dok:0,tut:0,ac0:0,ac:0,z:0,ey:-1,cs:-9,bek:0,nefes:0,bk:[0,0],bh:[0,0],git1:0,dn:0,sn1:0,gg:-1,yonu:1});ilk.classList.remove('git');O.duzen()},her(z,dt){if(!K.gecer)O.adim(Math.min(dt,.05))}}}}
}
