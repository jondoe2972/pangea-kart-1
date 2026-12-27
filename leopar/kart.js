(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),KC=$('#kc'),sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)},R=Math.random,TAU=Math.PI*2,PI=Math.PI;
const AN=$$('#sah>.s');
let W=0,H=0,D=1,cur=AN[0],ku=0,mesgul=0,SUP=null,sonT=0,ZM=0;
const SN={};

/* ---------- başlıklar: satır, sütunu doldurana kadar genişler; girişte kürk gibi kabarır ---------- */
const olcer=document.createElement('span');olcer.className='olcer';K.append(olcer);
const en=(t,fs,w)=>{olcer.style.fontSize=fs+'px';olcer.style.fontStretch=w+'%';olcer.textContent=t;return olcer.getBoundingClientRect().width};
function sig(e,hedef=W-32){const [a,b]=e.dataset.fs.split(',').map(Number),k=+e.dataset.k||1,tb=Math.min(W*a/100,H*b/100);
  for(const s of e.children){const t=s.textContent;let fs=tb,w;const g=en(t,fs,150);
    if(g<hedef){fs*=Math.min(k,hedef/g);w=150}else if(en(t,fs,50)>hedef){fs*=hedef/en(t,fs,50);w=50}
    else{let p=50,q=150;for(let i=0;i<9;i++){w=(p+q)/2;en(t,fs,w)>hedef?q=w:p=w}w=p}
    s.style.fontSize=fs.toFixed(2)+'px';s.dataset.w=w.toFixed(1);s.style.fontStretch=w.toFixed(1)+'%'}}
const kabarik=new Map();
function sondur(s){$$('.bas span',s).forEach(x=>{if(x.dataset.w)x.style.fontStretch=Math.max(50,x.dataset.w*.6)+'%'})}
function kabart(s){const L=$$('.bas span',s);if(sakin){L.forEach(x=>x.style.fontStretch=x.dataset.w+'%');return}kabarik.set(s,{t:-.05,L})}
function kabarYur(dt){for(const [s,o] of kabarik){o.t+=dt;let bit=1;o.L.forEach((x,i)=>{const t=kis((o.t-i*.07)/.75),w=+x.dataset.w||100,e=t<=0?0:t>=1?1:1-Math.exp(-6.5*t)*Math.cos(9.5*t);if(t<1)bit=0;x.style.fontStretch=kis(lerp(Math.max(50,w*.6),w,e),50,Math.min(150,w*1.06)).toFixed(1)+'%'});if(bit)kabarik.delete(s)}}

/* ---------- benek düğmeler ---------- */
function benek(b){const w=b.offsetWidth,h=b.offsetHeight;if(!w||!h||b.dataset.o==w+'x'+h)return;b.dataset.o=w+'x'+h;$('svg.bk',b)?.remove();
  const y=8,r=(h-2*y)/2,p=2*(w-2*y-2*r)+TAU*r;let n=Math.max(5,Math.round(p/52)),d=[],t=0;for(let i=0;i<n;i++){const a=.62+R()*.5,c=.30+R()*.12;d.push(a,c);t+=a+c}d=d.map((v,i)=>v/t*p);
  b.insertAdjacentHTML('afterbegin',`<svg class="bk" width="${w}" height="${h}" aria-hidden="true"><rect width="${w}" height="${h}" rx="${h/2}" fill="#e9e0cf"/><rect x="${y}" y="${y}" width="${w-2*y}" height="${h-2*y}" rx="${r}" fill="none" stroke="#15181e" stroke-width="5.500" stroke-linecap="round" stroke-dasharray="${d.map(v=>v.toFixed(1)).join(' ')}" stroke-dashoffset="${(R()*60).toFixed(0)}"/></svg>`)}
const goz=new ResizeObserver(L=>L.forEach(l=>benek(l.target)));$$('.hb').forEach(b=>goz.observe(b));
const yaz=(b,t)=>{const s=$('svg.bk',b);b.textContent=t;s&&b.prepend(s);delete b.dataset.o;benek(b)};

/* ---------- resimler sırası gelince ---------- */
const yuklen=s=>{if(!s||s.dataset.h)return;s.dataset.h=1;$$('img[data-s]',s).forEach(m=>{m.src=m.dataset.s;m.decode?.().catch(()=>{})});SN[s.id]?.kur?.()};
const komsu=()=>{[ku,ku+1,ku-1,ku+2].forEach((i,n)=>setTimeout(()=>yuklen(AN[(i+AN.length)%AN.length]),n*180))};

/* ================= KUYRUK: ekranın üstünden sarkan gerçek kuyruk ================= */
const N=44,YU=-64;let G=null,GP=null,UB,KRK=null;                       // N düğüm, YU = kökün ekran üstündeki yeri
class Kuyruk{constructor(){this.xs=new Float32Array(N+1);this.px=new Float32Array(N+1);this.py=new Float32Array(N+1);this.lx=new Float32Array(N+1);this.ly=new Float32Array(N+1);this.X=0;this.b=0;this.f=0;this.fa=0}
  tasi(x){this.X=x;this.xs.fill(x)}
  adim(dt,z){const q0=1-this.b,u=boy()*(1-.29*q0),ds=u/N,y0=lerp(YU,H*.205,q0*yum(W+enk()*.16,W+enk()*.62,this.X)),eg=.17*q0,k=1-Math.exp(-dt/.0062);this.xs[0]=this.X;for(let i=1;i<=N;i++)this.xs[i]+=(this.xs[i-1]-this.xs[i])*k;
    this.f+=dt;const cv=q0*(1.95+(sakin?0:.15*Math.sin(z*.0011)+.07*Math.sin(z*.0023+1))),fl=this.fa*Math.exp(-this.f*2.7);
    let x=this.xs[0],y=y0,lx=x,ly=YU;this.en=enk()*(1-.29*q0);const dl=boy()/N;this.px[0]=this.lx[0]=x;this.py[0]=this.ly[0]=y;
    for(let i=1;i<=N;i++){const s=i/N,m=kis((this.xs[i]-this.xs[i-1])/dl,-.64,.64),a=PI/2-Math.asin(m);lx+=Math.cos(a)*dl;ly+=Math.sin(a)*dl;this.lx[i]=lx;this.ly[i]=ly;
      const c=a+eg+cv*yum(.69,1.02,s)+fl*Math.sin(this.f*13-i*.24)*yum(.58,1,s)*.6;x+=Math.cos(c)*ds;y+=Math.sin(c)*ds;this.px[i]=x;this.py[i]=y}}
  sirk(){this.f=0;this.fa=.9+R()*.5}
  yol(sag){const p=[],A=H+12;let cik=0;for(let i=0;i<=N;i++){if(this.ly[i]<-12)continue;if(!p.length)p.push([this.lx[Math.max(0,i-1)],-12]);if(this.ly[i]>A){p.push([this.lx[i],A]);cik=1;break}p.push([this.lx[i],this.ly[i]])}
    if(!cik)p.push([this.lx[N],A]);const X=sag?W+12:-12;return'polygon('+[[X,-12],...p,[X,A]].map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join(',')+')'}
  sol(){let a=1e9,b=-1e9;for(let i=0;i<=N;i++)if(this.ly[i]<H+40){a=Math.min(a,this.lx[i]);b=Math.max(b,this.lx[i])}return[a,b]}}
const boy=()=>H*1.22,enk=()=>boy()/6.5,DIN=()=>W+boy()*.71*(.7*.17)+enk()*.71*.30;            // kuyruğun boyu, eni ve dinlenme yeri
const Q1=new Kuyruk,Q2=new Kuyruk;Q1.b=0;Q2.var=0;
function glKur(img){const g=KC.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true});if(!g)return;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,`#version 300 es
in vec4 a;uniform vec2 o;out vec2 u;void main(){u=a.zw;gl_Position=vec4(a.x/o.x*2.-1.,1.-a.y/o.y*2.,0.,1.);}`));
  g.attachShader(p,sh(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 u;uniform sampler2D t;uniform float s;uniform vec2 f;out vec4 c;
void main(){float k=smoothstep(f.x,f.y,u.y);if(s>0.){vec2 q=clamp(u,vec2(.02),vec2(.98,.992));float a=(textureLod(t,q,5.).a*.5+textureLod(t,q,4.).a*.5)*smoothstep(-.18,.12,u.x)*smoothstep(1.18,.88,u.x)*smoothstep(1.035,.97,u.y);c=vec4(0.,0.,0.,a*s*k);}
else{if(u.x<0.||u.x>1.||u.y>1.)discard;c=texture(t,u)*k;}}`));
  g.linkProgram(p);g.useProgram(p);GP=p;const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,4,g.FLOAT,false,0,0);
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);UB=n=>g.getUniformLocation(p,n);G=g;glOlc()}
function glOlc(){if(!G)return;KC.width=Math.round(W*D);KC.height=Math.round(H*D);G.viewport(0,0,KC.width,KC.height);G.uniform2f(UB('o'),W,H)}
function serit(px,py,n,w,golge,dx,dy,f0=-2,f1=-1){                      // kürk dokusunu eğrinin üstüne giydirir
  const g=G,k=golge?.18:0,d=new Float32Array((n+1)*8);
  for(let i=0;i<=n;i++){const a=Math.max(0,i-1),b=Math.min(n,i+1);let tx=px[b]-px[a],ty=py[b]-py[a];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const h=w*(.5+k),v=i/n;
    let X=px[i],Y=py[i];if(golge&&i==n){X+=tx*w*.10;Y+=ty*w*.10}
    d.set([X+ty*h+dx,Y-tx*h+dy,1+k,golge&&i==n?1.04:v,X-ty*h+dx,Y+tx*h+dy,-k,golge&&i==n?1.04:v],i*8)}
  g.uniform1f(UB('s'),golge);g.uniform2f(UB('f'),f0,f1);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW);g.drawArrays(g.TRIANGLE_STRIP,0,(n+1)*2)}
function kuyrukCiz(q){const w=q.en||enk();serit(q.px,q.py,N,w,.46,-10,11);serit(q.px,q.py,N,w,0,0,0)}
{const m=new Image;m.onload=()=>{KRK=m;try{glKur(m)}catch(e){G=null}if(!G)K.classList.add('kuyruksuz')};m.src='leopar/kuyruk.webp'}

/* ---------- sayfadan sayfaya: kuyruk süpürür ---------- */
function yer(h,onceki){const i=AN.indexOf(h);if(i>=0)ku=i;cur=h;$('#geri').disabled=ku===0;komsu();
  if(!onceki||onceki!==h){SN[onceki?.id]?.cik?.();kabart(h);SN[h.id]?.gir?.()}
  $$('#mn-l button').forEach((b,n)=>n===ku?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
function supBas(yon,h){if(SUP||h===cur)return;yuklen(h);sondur(h);h.classList.add('acik','ustte');h.style.clipPath='polygon(0 0,0 0,0 0)';if(AN.includes(h))SN[h.id]?.goster?.();
  if(yon<0){for(const k of['xs','px','py','lx','ly'])Q2[k].set(Q1[k]);Q2.X=Q1.X;Q2.b=Q1.b;Q2.fa=0;Q2.var=1;Q1.tasi(-enk()*.75);Q1.b=1}
  SUP={yon,h,tut:0,bit:0,v:0,x:0};K.classList.add('supuruyor')}
function supYur(dt){const S=SUP,w=enk()*.62;if(!S)return;
  if(S.tut){const o=Q1.X;Q1.X+=(S.x-Q1.X)*(1-Math.exp(-dt/.05));S.v=lerp(S.v,(Q1.X-o)/dt,.3)}
  else{const yon=(S.bit?1:-1)*(S.yon>0?-1:1);S.v=lerp(S.v,yon*W*2.5,1-Math.exp(-dt/.085));Q1.X=kis(Q1.X+S.v*dt,-W*1.6,W*2.6)}
  Q1.b+=(1-Q1.b)*(1-Math.exp(-dt/.075));Q1.adim(dt,sonT);S.h.style.clipPath=Q1.yol(S.yon>0);
  if(!S.tut){const [a,b]=Q1.sol();if((S.bit?S.yon>0:S.yon<0)?b<-w:a>W+w)supBit()}}
function supBit(){const S=SUP;SUP=null;K.classList.remove('supuruyor');S.h.style.clipPath='';S.h.classList.remove('ustte');const solda=(S.bit?S.yon>0:S.yon<0);
  if(solda){Q1.tasi(W+enk()*1.9);Q1.b=0}
  if(S.sahne){S.sahne(S.bit);mesgul=0;return}
  if(S.bit){const e=cur;e.classList.remove('acik');yer(S.h,e)}else S.h.classList.remove('acik');mesgul=0}
function git(h,geri=0){if(typeof h=='number')h=AN[(h+AN.length)%AN.length];if(mesgul||SUP||h===cur)return;menuKapat();cekGizle();
  if(sakin||!G){const e=cur;yuklen(h);h.classList.add('acik','soluk');SN[h.id]?.goster?.();e.classList.remove('acik');yer(h,e);setTimeout(()=>h.classList.remove('soluk'),320);return}
  mesgul=1;supBas(geri?-1:1,h);SUP.bit=1}
const ileri=()=>git(AN[(ku+1)%AN.length],0),onceki=()=>{if(ku)git(AN[ku-1],1)};
const cekGizle=()=>{$('#cek').hidden=true};

/* ---------- parmak ---------- */
let bas=null;
const nokta=e=>{const r=K.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
K.addEventListener('pointerdown',e=>{if(e.button||bas||mesgul)return;const t=e.target,uc=t.closest('#ileri');if(t.closest('.tut,#mn,#kun,#ak'))return;if(t.closest('button,a')&&!uc&&!t.closest('.kaydir'))return;
  const [x,y]=nokta(e),oyun=cur.hasAttribute('data-oyun')&&!uc,sg=x>W*.74,so=x<W*.13,kedi=!uc&&SN[cur.id]?.oyuncu?.(x,y);
  bas={id:e.pointerId,x,y,uc,t0:performance.now(),yon:oyun&&!sg&&!so?0:oyun&&sg?1:oyun&&so?-1:2,kedi,iz:[[performance.now(),x,y]]};if(!uc)SN[cur.id]?.bas?.(x,y);else Q1.sirk()});
addEventListener('pointermove',e=>{if(!bas||e.pointerId!==bas.id)return;const [x,y]=nokta(e),dx=x-bas.x,dy=y-bas.y,z=performance.now();bas.iz.push([z,x,y]);if(bas.iz.length>9)bas.iz.shift();
  if(bas.sup){if(SUP&&SUP.tut)SUP.x=x+(SUP.yon>0?enk()*.1:-enk()*.1);return}
  const yat=Math.abs(dx)>Math.abs(dy)*1.15&&Math.abs(dx)>12,yon=dx<0?1:-1,izin=bas.uc||bas.yon==2||bas.yon==yon;
  if(yat&&izin&&(!bas.kedi||Math.abs(dx)>46&&z-bas.t0<260)&&!(yon<0&&!ku)&&!sakin&&G){SN[cur.id]?.birak?.(1);cekGizle();supBas(yon,AN[(ku+yon+AN.length)%AN.length]);if(SUP){bas.sup=1;SUP.tut=1;SUP.x=x;try{K.setPointerCapture(e.pointerId)}catch(_){}}return}
  if(yat&&izin&&(sakin||!G))bas.kay=yon;if(!bas.uc)SN[cur.id]?.gez?.(x,y,bas)});
function kalk(e,iptal){if(!bas||e.pointerId!==bas.id)return;const b=bas,[x,y]=nokta(e);bas=null;
  if(b.sup){const S=SUP;if(!S)return;const i=b.iz[0],v=(x-i[1])/Math.max(16,performance.now()-i[0]),yol=(x-b.x)*(S.yon>0?-1:1),hz=v*(S.yon>0?-1:1);S.tut=0;S.bit=!iptal&&(yol>W*.30&&hz>-.15||hz>.35&&yol>24)?1:0;S.v=v*1000;mesgul=1;return}
  if(b.kay&&!iptal){SN[cur.id]?.birak?.(1);return b.kay>0?ileri():onceki()}
  if(b.uc){if(!iptal&&Math.hypot(x-b.x,y-b.y)<16)ucTik=performance.now(),ileri();return}
  const i=b.iz[0],dz=Math.max(16,performance.now()-i[0]);SN[cur.id]?.birak?.(iptal,x,y,(x-i[1])/dz,(y-i[2])/dz);if(!iptal&&Math.hypot(x-b.x,y-b.y)<12)SN[cur.id]?.dokun?.(x,y)}
let ucTik=0;addEventListener('pointerup',e=>kalk(e));addEventListener('pointercancel',e=>kalk(e,1));
document.addEventListener('contextmenu',e=>e.preventDefault());
const surukle=(el,f)=>{let id=null;el.addEventListener('pointerdown',e=>{if(e.button||id!==null)return;e.preventDefault();e.stopPropagation();id=e.pointerId;try{el.setPointerCapture(id)}catch(_){}f(...nokta(e),'bas')});el.addEventListener('pointermove',e=>{if(e.pointerId===id)f(...nokta(e),'gez')});const s=e=>{if(e.pointerId===id){id=null;f(...nokta(e),'son')}};el.addEventListener('pointerup',s);el.addEventListener('pointercancel',s)};

/* kapakta kuyruk bir kez içeri salınır */
let peek=0;function salla(){if(cur!==AN[0]||SUP||mesgul||bas||sakin||!G||document.hidden||$('#cek').hidden)return;peek=.001}

/* ---------- döngü ---------- */
let sirkT=2.2;
function don(z){const dt=Math.min(.04,(z-sonT)/1000||.016);sonT=z;ZM+=dt;
  if(kabarik.size)kabarYur(dt);
  if(G){
    if(SUP)supYur(dt);else{let h=DIN();if(peek){peek+=dt/1.25;h=lerp(h,W-enk()*.18,Math.sin(PI*kis(peek))**2);if(peek>=1)peek=0}Q1.X+=(h-Q1.X)*(1-Math.exp(-dt/.13));Q1.b+=((peek&&peek<.72?1:0)-Q1.b)*(1-Math.exp(-dt/(peek?.07:.16)));
      sirkT-=dt;if(sirkT<0&&!sakin){Q1.sirk();sirkT=3.4+R()*3.6}Q1.adim(dt,z)}
    if(Q2.var){Q2.X+=W*3.2*dt;Q2.b=0;Q2.adim(dt,z);if(Q2.px[N]>W+enk()*.6)Q2.var=0}
    const s2=$('#s2');if(s2.classList.contains('acik'))SN.s2.ciz(dt,z);
    G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);if(Q2.var)kuyrukCiz(Q2);kuyrukCiz(Q1)}
  if(!document.hidden)SN[cur.id]?.kare?.(z,dt);requestAnimationFrame(don)}

/* ---------- ses ---------- */
const sesler={};function cal(y,d){for(const k in sesler)if(k!==y)sesler[k].pause();const a=sesler[y]||(sesler[y]=new Audio(y));try{a.currentTime=0;const p=a.play();p&&p.catch(()=>{})}catch(e){}return a}
function sus(){for(const k in sesler)sesler[k].pause();MIR.pause()}
const MIR=$('#a-mir');

/* ================= SAHNELER ================= */
/* kapak — okşa, mırlasın: harfler nefesle şişip titrer */
SN.s0={guc:0,sure:0,t:0,n:0,goster(){this.olc()},
  oyuncu:(x,y)=>x>W*.24&&x<W*.74&&y>H*.30&&y<H*.82,
  kur(){const c=$('#mirc');this.c=c.getContext('2d');this.olc()},
  olc(){const b=$('#s0 .bas'),h=b.offsetHeight+16,c=$('#mirc');this.h=h;c.style.height=h+'px';c.width=W*D;c.height=h*D;const x=this.c;x.font='900 100px Anybody';this.o={};for(const k of'MIR'){const m=x.measureText(k);this.o[k]=[m.actualBoundingBoxLeft,m.actualBoundingBoxRight,m.actualBoundingBoxAscent]}},
  baslat(){this.basili=1;this.sure=Math.max(this.sure,.2);try{const p=MIR.play();p&&p.then(()=>{this.ses=1},()=>{this.ses=0})}catch(e){}},
  bas(x,y){if(!this.oyuncu(x,y))return;cekGizle();this.baslat();this.px=x;this.py=y},
  gez(x,y,b){if(this.basili){this.yolu=(this.yolu||0)+Math.hypot(x-this.px,y-this.py);this.px=x;this.py=y}},
  birak(ip){if(!this.basili)return;this.basili=0;if(ip===1){this.sure=0;return}this.sure=Math.max(this.sure,this.ses?2.2:4.6);if(MIR.paused){try{MIR.play().then(()=>{this.ses=1},()=>{})}catch(e){}}},
  cik(){this.basili=0;this.sure=0;this.guc=0;this.n=0;MIR.pause();$('#s0').classList.remove('mirliyor');$('#gogus').style.transform='';this.c?.clearRect(0,0,1e4,1e4)},
  kare(z,dt){const ac=this.basili||this.sure>0;if(!this.basili)this.sure-=dt;this.guc+=((ac?1:0)-this.guc)*Math.min(1,dt*(ac?7:4));
    if(!ac&&this.guc<.03){if(this.n){this.cik()}return}
    if(ac&&!this.n){$('#s0').classList.add('mirliyor')}this.t=!MIR.paused&&MIR.currentTime>0?MIR.currentTime:this.t+dt;
    const u=(this.t%2.4)/2.4,ver=u<.53,e=(ver?Math.sin(PI*u/.53)**.55:Math.sin(PI*(u-.53)/.47)**.6*.78)*this.guc;this.n=ac?Math.min(21,this.n+dt*(this.basili?13:5)):Math.max(0,this.n-dt*40);
    if(!sakin){this.f=(this.f||0)+1;const j=e*.8*(this.f&1?1:-1);$('#gogus').style.transform=`translate(${(j*.7).toFixed(2)}px,${(j+(R()-.5)*.4).toFixed(2)}px) scale(${(1.004+.007*(ver?-1:1)*Math.sin(PI*(ver?u/.53:(u-.53)/.47))*this.guc+.004).toFixed(4)})`}
    this.harf(e,z/1000);if(!ac&&this.n<=0)this.cik()},
  harf(e,t){const c=this.c,s=[6,8,7],ust=8,ara=5,sh=(this.h-16-ara*2)/3;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.fillStyle='#f3ecdf';c.font='900 100px Anybody';let k=0;
    for(let r=0;r<3;r++){const m=s[r],g=[];let top=0;for(let i=0;i<m;i++){const h=r==0&&i<3?'MIR'[i]:'R',v=yum(0,1,this.n-k)*(1+(sakin?.2:.62)*e*Math.sin(t*3.1-i*.85-r*1.3));k++;g.push([h,Math.max(0,v*(h=='I'?.42:h=='M'?1.25:1))]);top+=g[i][1]}if(top<.02)continue;
      const dolu=yum(0,m,top),al=(W-32-(m-1)*3.5)*(.35+.65*dolu);let x=16;
      for(let i=0;i<m;i++){const [h,v]=g[i];if(v<.02)continue;const gw=v/top*al,[l,rr,as]=this.o[h],hh=sh*(1+.05*e*Math.sin(t*5-i)),j=sakin?0:e*1.5,jx=(R()-.5)*j*1.4,jy=((this.f+i)&1?1:-1)*j*.7+(R()-.5)*j;
        c.setTransform(gw/(l+rr)*D,0,0,hh/as*D,(x+jx+l*gw/(l+rr))*D,(ust+r*(sh+ara)+hh+jy)*D);c.fillText(h,0,0);x+=gw+3.5}}}};
$('#mirlat').onclick=()=>{SN.s0.baslat();SN.s0.basili=0;SN.s0.sure=6};

/* bul beni — geniş fotoğrafta ara */
const ARA=[{f:'b2',o:2048/1364,k:[[.505,.51,.06]],z:3.3,b:0,s:'Bu yamaçta bir kar leoparı yatıyor. Fotoğrafı kaydır, bulunca üstüne dokun.',c:'Buldun. Himalaya, Spiti Vadisi. Kıpırdamadıkça onu fark etmek neredeyse imkânsız.'},
 {f:'b3',o:1664/1108,k:[[.392,.53,.075],[.645,.742,.075]],z:2.5,b:0,s:'Burada iki tane var. İkisini de bul.',c:'İkisi de tamam. Ladakh, Himalaya. Boşuna dağların hayaleti demiyorlar.'}];
SN.s1={i:0,x:0,vx:0,z:1,b:[],
  kur(){this.tur(0)},
  tur(i){this.i=i;const a=ARA[i];this.b=[];this.bitti=0;const f=$('#ara-f');f.src=`leopar/${a.f}.webp`;this.olc();this.x=0;this.vx=0;this.zoom=null;$('#ara').style.transition='none';this.koy();$('#ara-yaz').textContent=a.s;yaz($('#ara-d'),'Pes ettim');$('#ara-h').style.opacity=0;$('#s1').classList.remove('geziyor');if(!i){new Image().src=`leopar/${ARA[i+1].f}.webp`}},
  olc(){const a=ARA[this.i];this.w=H*a.o;$('#ara').style.width=this.w+'px';this.x=kis(this.x,W-this.w,0)},
  koy(){$('#ara').style.transform=this.zoom?`translate(${this.zoom[0]}px,${this.zoom[1]}px) scale(${this.zoom[2]})`:`translate(${this.x.toFixed(1)}px,0)`},
  yakin(q,z){const gx=q[0]*this.w,gy=q[1]*H,x=kis(W/2-gx*z,W-this.w*z,0),y=kis(H*.44-gy*z,H-H*z,0);this.zoom=[x,y,z];$('#ara').style.transition=sakin?'none':'transform 1s cubic-bezier(.3,0,.15,1)';this.koy()},
  bas(x){if(this.zoom)return;this.tx=x-this.x;this.vx=0;this.sx=x},
  gez(x){if(this.zoom||this.tx===undefined)return;if(Math.abs(x-this.sx)>6)$('#s1').classList.add('geziyor');const h=x-this.tx,m=W-this.w;this.x=h>0?h*.35:h<m?m+(h-m)*.35:h;this.koy()},
  birak(ip,x,y,vx){this.tx=undefined;if(ip!==1)this.vx=(vx||0)*1000},
  kare(z,dt){if(this.zoom||this.tx!==undefined)return;const m=W-this.w;if(Math.abs(this.vx)>5){this.x+=this.vx*dt;this.vx*=Math.exp(-dt*3.6);this.koy()}
    if(this.x>0||this.x<m){this.vx=0;this.x+=(kis(this.x,m,0)-this.x)*Math.min(1,dt*12);if(Math.abs(this.x-kis(this.x,m,0))<.3)this.x=kis(this.x,m,0);this.koy()}},
  dokun(x,y){if(this.bitti)return;if(this.zoom){this.geriCek();return}const a=ARA[this.i],gx=(x-this.x)/this.w,gy=y/H;let en=9,ek=-1;a.k.forEach((q,n)=>{if(this.b.includes(n))return;const d=Math.hypot(gx-q[0],(gy-q[1])/a.o);if(d<en){en=d;ek=n}});
    if(en<Math.max(a.k[ek][2],30/this.w)){this.buldu(ek);return}
    const h=$('#ara-h');h.style.left=gx*this.w+'px';h.style.top=y+'px';h.animate([{opacity:.95,transform:'scale(.6)'},{opacity:0,transform:'scale(1.25)'}],{duration:620,easing:'ease-out'});
    $('#ara-yaz').textContent=en<.13?'Çok sıcak, dibindesin.':en<.24?'Sıcak.':en<.38?'Ilık.':'Soğuk.'},
  geriCek(){this.x=kis(this.zoom[0]/this.zoom[2],W-this.w,0);this.zoom=null;$('#ara').style.transition=sakin?'none':'transform .7s cubic-bezier(.3,0,.2,1)';this.koy();setTimeout(()=>{$('#ara').style.transition='none'},720)},
  buldu(n,pes){const a=ARA[this.i];this.b.push(n);this.vx=0;$('#s1').classList.add('geziyor');this.yakin(a.k[n],a.z);
    if(this.b.length<a.k.length){$('#ara-yaz').textContent=pes?'Biri buradaydı. Öteki yakında.':'Biri tamam. Öteki yakında.';clearTimeout(this.zt);this.zt=setTimeout(()=>{if(this.zoom&&!this.bitti)this.geriCek()},2300);return}
    this.bitti=1;$('#ara-yaz').textContent=pes?'Buradaydı. '+(this.i==0?'Kıpırdamadıkça onu fark etmek neredeyse imkânsız.':'Boşuna dağların hayaleti demiyorlar.'):a.c;yaz($('#ara-d'),this.i<1?'Daha zoru':'Baştan ara')},
  dug(){if(this.bitti)return this.tur((this.i+1)%2);const a=ARA[this.i],n=a.k.findIndex((q,i)=>!this.b.includes(i));clearTimeout(this.zt);this.buldu(n,1)},
  gir(){if(this.bitti)this.tur(this.i)},cik(){clearTimeout(this.zt)}};
$('#ara-d').onclick=()=>SN.s1.dug();

/* kuyruğunu tut — fotoğraftaki kuyruk parmağa gelir */
const KZ='509,938,527,933,550,925,572,916,595,907,618,898,641,888,664,880,687,873,711,868,735,864,759,862,784,861,808,863,832,869,855,876,878,886,900,897,922,908,944,919,965,931,986,943,1007,956,1028,969,1048,983,1065,1000,1079,1020,1087,1043,1091,1061'.split(',').map(Number);
SN.s2={M:28,
  kur(){this.c=$('#kz').getContext('2d');this.olc()},
  olc(){const c=$('#kz');c.width=W*D;c.height=H*D;this.o=Math.max(W/1180,H/2214);this.dx=(W-1180*this.o)/2;this.dy=(H-2214*this.o)/2;const m=this.M;this.r=[];for(let i=0;i<=m;i++)this.r.push([KZ[i*2]*this.o+this.dx,KZ[i*2+1]*this.o+this.dy]);this.p=this.r.map(q=>[...q,...q]);this.ds=672.8*this.o/m;this.uc()},
  uc(){const q=this.p[this.M],b=$('#kz-u');b.style.left=q[0]+'px';b.style.top=q[1]+'px'},
  ciz(dt,z){if(!this.p||!G)return;const m=this.M,P=this.p,n=2,h=dt/n;
    for(let a=0;a<n;a++){for(let i=3;i<=m;i++){const p=P[i],q=this.r[i],s=i/m;let vx=(p[0]-p[2])*.955,vy=(p[1]-p[3])*.955;p[2]=p[0];p[3]=p[1];let fx=0,fy=0;if(this.tut){fy=260*s}else{const k=95*(1.15-s*.75);const sal=sakin?0:Math.sin(z*.0016-s*2.4)*7*s*s*this.o*2.2+Math.sin(z*.0007)*4*s;fx=(q[0]-p[0])*k;fy=(q[1]+sal-p[1])*k}p[0]+=vx+fx*h*h;p[1]+=vy+fy*h*h}
      if(this.tut){const p=P[m];p[0]+=(this.hx-p[0])*.45;p[1]+=(this.hy-p[1])*.45}
      for(let t=0;t<14;t++){for(let i=3;i<=m;i++){const A=P[i-1],B=P[i],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1e-3,f=(l-this.ds)/l;if(i<=3){B[0]-=dx*f;B[1]-=dy*f}else{A[0]+=dx*f*.5;A[1]+=dy*f*.5;B[0]-=dx*f*.5;B[1]-=dy*f*.5}}
        for(let i=2;i<m-1;i++){const A=P[i-1],B=P[i+1],C=P[i],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,k=.16;if(i>2){C[0]+=(mx-C[0])*k;C[1]+=(my-C[1])*k}}}}
    const px=P.map(p=>p[0]),py=P.map(p=>p[1]),w=672.8*this.o/6.11;G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);serit(px,py,m,w,.5,-3,6,.05,.12);serit(px,py,m,w,0,0,0,.035,.085);
    this.c.clearRect(0,0,W*D,H*D);this.c.drawImage(KC,0,0);if(!this.tut)this.uc()},
  gir(){}};
surukle($('#kz-u'),(x,y,n)=>{const s=SN.s2;if(n=='son'){s.tut=0;return}s.tut=1;const b=s.r[2],d=Math.hypot(x-b[0],y-b[1]),m=s.ds*(s.M-2)*.985,k=d>m?m/d:1;s.hx=b[0]+(x-b[0])*k;s.hy=b[1]+(y-b[1])*k;const e=$('#kz-u');e.style.left=s.hx+'px';e.style.top=s.hy+'px'});

/* ayak izi — çerçeve telefonun ekranı; düğme izi gerçek boyuna getirir */
const IZY='Çerçeve, telefonunun ekranı. Kocaman, tüylü pati ondan geniş; karda batmasını önler.';
SN.s3={g:0,
  kur(){this.olc()},
  olc(){const s=Math.max(W/1640,H/3076),k=$('#iz-k'),w=1640*s,h=3076*s,pc=66.5*s;this.s=s;this.cm=W<520||matchMedia('(pointer:coarse)').matches?60.4:37.8;this.z=this.cm/pc;this.mx=.506*w;this.my=.438*h;k.style.width=w+'px';k.style.height=h+'px';
    this.x0=(W-w)/2;this.y0=(H-h)/2;const c=$('#cerceve').style;c.width=W/this.z+'px';c.height=H/this.z+'px';c.left=this.mx-W/this.z/2+'px';c.top=this.my-H*.45/this.z+'px';this.koy(0)},
  koy(an){const k=$('#iz-k');k.style.transition=an&&!sakin?'transform 1.15s cubic-bezier(.5,0,.15,1)':'none';k.style.transform=this.g?`translate(${(W/2-this.mx*this.z).toFixed(1)}px,${(H*.45-this.my*this.z).toFixed(1)}px) scale(${this.z.toFixed(4)})`:`translate(${this.x0}px,${this.y0}px)`;$('#s3').classList.toggle('gercek',!!this.g)},
  dug(){this.g^=1;this.koy(1);yaz($('#iz-d'),this.g?'Uzaklaş':'Gerçek boyu');$('#iz-yaz').textContent=this.g?'Yaklaşık 9\'a 11 santim. Elini üstüne koy.':IZY},
  cik(){if(this.g)this.dug()}};
$('#iz-d').onclick=()=>SN.s3.dug();

/* sıçrat — yukarı fırlat, gölgesi uçar */
SN.s4={p:0,kam:0,h:0,uc:0,rek:0,
  kur(){this.olc();this.izKoy(0)},
  olc(){this.M=H/5.6;const g=$('#golge'),w=1.22*this.M,h=2.66*this.M;g.style.width=w+'px';g.style.height=h+'px';this.gw=w;this.gh=h;this.cizgi();this.koy()},
  y(m){return H*.60-(m-this.kam)*this.M},
  cizgi(){$('#c-in').style.top=-(this.p+8.95)*this.M+'px';$('#c-kl').style.top=-(this.p+11.7)*this.M+'px'},
  izKoy(m,cik){const k=$('#izler');[[-.13,.42,-6],[.12,.30,8],[-.11,-.28,-9],[.14,-.40,6]].forEach(q=>{const i=new Image,b=.155*this.M*1.25;i.src='leopar/iz.webp';i.alt='';i.style.cssText=`width:${b}px;height:${b}px;left:${W/2+q[0]*this.M-b/2}px;top:${-(m+q[1])*this.M-b/2}px;transform:rotate(${q[2]}deg)`;k.append(i)});while(k.children.length>24)k.firstChild.remove()},
  koy(){const M=this.M;$('#yer').style.transform=`translateY(${((this.kam*M)%420).toFixed(1)}px)`;$('#dunya').style.transform=`translateY(${(H*.60+this.kam*M).toFixed(1)}px)`;
    const h=this.h,s=1+h*.10;$('#golge').style.transform=`translate(${(-this.gw*.48+h*30).toFixed(1)}px,${(this.y(this.p)-this.gh*.5+h*20).toFixed(1)}px) scale(${s.toFixed(3)})`;const [a,b]=$$('#golge img'),u=yum(0,.35,h);a.style.opacity=(1-u)*.8;b.style.opacity=u*(.9-.16*h)},
  firlat(d){if(this.uc)return;this.uc={p0:this.p,d,t:0,T:.62+d*.058};this.cizgi();$('#sic-b').style.opacity=0;const m=$('#metre');m.style.opacity=1;this.puf(this.p,.6);$('#sic-yaz').textContent=' '},
  kare(z,dt){const u=this.uc;if(!u){this.kam+=(this.p-this.kam)*Math.min(1,dt*5);this.koy();return}
    u.t+=dt;const q=kis(u.t/u.T),e=q<.12?q*q/.12*.5+q*.5:q;this.p=u.p0+u.d*lerp(q,yum(0,1,q),.18);this.h=4*q*(1-q)*(.55+u.d*.095);this.kam+=(this.p-.1-this.kam)*Math.min(1,dt*16);this.koy();$('#metre').innerHTML=(Math.round((this.p-u.p0)*10)/10).toLocaleString('tr-TR',{minimumFractionDigits:1})+'<small>m</small>';
    if(q>=1){this.uc=0;this.h=0;this.p=u.p0+u.d;this.izKoy(this.p);this.puf(this.p,1);const d=u.d;$('#sic-yaz').textContent=d>=11.65?'11,7 metre: ölçülmüş en uzun sıçrayışı. Bir hendeğin üstünden atlarken görüldü.':d>=8.95?'İnsan rekorunu geçti. Kendi en uzunu 11,7 metre.':'İnsan rekoru 8,95 metre. Daha hızlı fırlat.';if(!sakin)$('#s4 #yer').animate([{marginTop:0},{marginTop:'5px'},{marginTop:'-3px'},{marginTop:0}],{duration:220})}},
  puf(m,g){if(sakin)return;const k=$('#dunya');for(let i=0;i<16*g;i++){const e=document.createElement('i'),b=5+R()*11,a=R()*TAU,r=(40+R()*70)*g;e.className='uc';e.style.cssText=`width:${b}px;height:${b}px;left:${W/2+(R()-.5)*50}px;top:${-m*this.M+(R()-.5)*90}px`;k.append(e);e.animate([{transform:'none',opacity:.95},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1.5)`,opacity:0}],{duration:480+R()*380,easing:'cubic-bezier(.1,.7,.3,1)'}).finished.then(()=>e.remove(),()=>e.remove())}},
  birak(ip,x,y,vx,vy){if(ip||vy===undefined)return;if(vy<-.32)this.firlat(kis(4.4+(-vy)*3.3,5,11.7))},
  dokun(){this.firlat(5.2)},
  cik(){if(this.uc){this.p=this.uc.p0+this.uc.d;this.uc=0;this.h=0}this.cizgi();$('#sic-b').style.opacity='';$('#metre').style.opacity=0;$('#sic-yaz').textContent='Parmağını hızla yukarı fırlat.'}};
$('#sicrat').onclick=()=>SN.s4.firlat(6+R()*5.7);

/* kükreyemez — altı çift göz, dokununca yüzü ve sesi */
const GOZ=[['aslan','Aslan','Kükrer.',.195,'kaplan/aslan.mp3'],['kaplan','Kaplan','Kükrer.',.43,'kaplan/kukre.mp3'],['jaguar','Jaguar','Kükrer, ama kesik kesik: testere gibi.',.263,'leopar/jaguar.mp3'],['kar','Kar leoparı','Büyük kedi ama kükreyemez: ses tellerinde o kalın yastık yok. Dostuna burnundan üfler.',.291,'leopar/pof.mp3'],['vasak','Vaşak','Hırlar, miyavlar, mırlar. Kükreyemez.',.56,'leopar/vasak.mp3'],['kedi','Ev kedisi','Mırlar: saniyede 20–30 titreşim, nefes alırken de verirken de.',.431,'leopar/kedi.mp3']];
SN.s5={i:-1,
  kur(){const k=$('#gozler');GOZ.forEach((g,i)=>{const b=document.createElement('button');b.className='goz kaydir';b.innerHTML=`<img src="leopar/g-${g[0]}.webp" alt=""><b>${g[1]}</b><span>${g[2]}</span>`;b.onclick=()=>{if(performance.now()-this.kay<350)return;this.ac(i,1)};k.append(b)});this.olc()},
  olc(){const b=$('#s5 .bas'),k=$('#gozler');if(!k.children.length)return;this.ust=66+(b.offsetHeight||H*.08)+10;this.dh=H-this.ust;k.style.height=this.dh+'px';this.ih=W*914/1180;this.duz()},
  duz(){const n=6,ara=3*(n-1),t=this.dh-ara,ac=Math.min(this.ih,t-5*46),kp=this.i<0?t/n:(t-ac)/(n-1);$$('.goz').forEach((b,i)=>{const on=i===this.i,h=on?ac:kp;b.style.flexGrow=h;b.classList.toggle('on',on);b.setAttribute('aria-expanded',on);const m=$('img',b),e=GOZ[i][3]*this.ih,y=kis(h/2-e,h-this.ih,0);const z=on?1:1.34,x=on?0:-W*.34*[.12,.15,.35,0,.35,.62][i],yy=on?y:kis(h/2-e*z,h-this.ih*z,0);m.style.transform=`translate(${x.toFixed(1)}px,${yy.toFixed(1)}px) scale(${z})`;const s=$('span',b),a=$('b',b);a.style.transform=on?`translateY(${-(s.offsetHeight+7)}px)`:'';a.style.transition='transform .4s cubic-bezier(.3,.9,.25,1)'})},
  ac(i,ses){this.i=i===this.i&&!ses?-1:i;this.duz();if(ses){const a=cal(GOZ[i][4]),b=$$('.goz')[i],m=$('img',b);this.tit=[b,a,performance.now()]}},
  kare(z){if(!this.tit||sakin)return;const [b,a,t0]=this.tit,g=(z-t0)/1000,bit=a.ended||g>7||(g>.6&&a.paused);if(bit){b.style.transform='';this.tit=null;return}const k=this.i<3?2.6:this.i==3?.9:1.2;b.style.transform=`translate(${((R()-.5)*k*2).toFixed(1)}px,${((R()-.5)*k).toFixed(1)}px)`},
  kay:0,birak(ip){if(ip===1)this.kay=performance.now()},
  goster(){this.olc()},gir(){this.olc();clearTimeout(this.zt);this.zt=setTimeout(()=>{if(this.i<0)this.ac(3)},1300)},cik(){clearTimeout(this.zt);sus();this.i=-1;this.duz();if(this.tit){this.tit[0].style.transform='';this.tit=null}}};

/* 6.118 — her kar tanesi yaşayan bir yetişkin */
const SAYI=6118;
SN.s6={t:0,
  kur(){const c=$('#taneler'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});this.x=new Float32Array(SAYI);this.y=new Float32Array(SAYI);this.vx=new Float32Array(SAYI);this.vy=new Float32Array(SAYI);this.hx=new Float32Array(SAYI);this.hy=new Float32Array(SAYI);this.g0=new Float32Array(SAYI);this.d=new Float32Array(SAYI*3);for(let i=0;i<SAYI;i++){this.d[i*3+2]=.72+R()*R()*.75;this.g0[i]=R()}
    if(g){const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec3 a;uniform vec3 o;varying float v;void main(){v=a.z;gl_Position=vec4(a.x/o.x*2.-1.,1.-a.y/o.y*2.,0.,1.);gl_PointSize=a.z*o.z;}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,'precision mediump float;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.45,r)*min(1.,.80+v*.25);gl_FragColor=vec4(vec3(.95,.975,1.)*a,a);}'));g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,this.d,g.DYNAMIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,3,g.FLOAT,false,0,0);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);this.o=g.getUniformLocation(p,'o')}
    this.g=g;this.olc();this.sac()},
  sac(){for(let i=0;i<SAYI;i++){this.x[i]=R()*W;this.y[i]=R()*H*1.1-H*.1;this.vx[i]=0;this.vy[i]=40+R()*70}this.t=0},
  olc(){if(!this.d)return;const c=$('#taneler');c.width=W*D;c.height=H*D;const nb=Math.min(2.6,W/393*2.35);this.g?.viewport(0,0,c.width,c.height);this.g?.uniform3f(this.o,W,H,nb*D*1.16);
    // sayının içi: altıgen ızgarayla tam 6.118 nokta
    const q=document.createElement('canvas'),x=q.getContext('2d',{willReadFrequently:true}),bw=W-32,bh=Math.min(H*.30,W*.60),t='6.118';q.width=Math.ceil(bw)*2;q.height=Math.ceil(bh)*2;x.font='900 200px Anybody';const m=x.measureText(t),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
    x.setTransform(q.width/mw,0,0,q.height/mh,0,0);x.fillText(t,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);const im=x.getImageData(0,0,q.width,q.height).data,ic=(a,b)=>a>=0&&b>=0&&a<bw&&b<bh&&im[((b*2|0)*q.width+(a*2|0))*4+3]>120;
    let al=0;for(let i=3;i<im.length;i+=4)if(im[i]>120)al++;al/=4;let s=Math.sqrt(al/SAYI*1.1547),P;for(let d=0;d<14;d++){P=[];for(let b=0,r=0;b<bh;b+=s*.866,r++)for(let a=(r&1)*s/2;a<bw;a+=s){const u=a+(R()-.5)*s*.5,v=b+(R()-.5)*s*.5;if(ic(u,v))P.push([u,v])}if(P.length>=SAYI)break;s*=.985}
    for(let i=P.length-1;i>0;i--){const j=R()*(i+1)|0;[P[i],P[j]]=[P[j],P[i]]}for(let i=0;i<SAYI;i++){const p=P[i%P.length]||[bw/2,bh/2];this.hx[i]=16+p[0];this.hy[i]=Math.max(72,H*.105)+p[1]}},
  bas(x,y){this.px=x;this.py=y},gez(x,y){this.px=x;this.py=y},birak(){this.px=undefined},gir(){if(this.d)this.sac()},
  kare(z,dt){if(!this.g)return;this.t+=dt;const n=SAYI,h=Math.min(dt,.033),r0=W*.17,var_=this.px!==undefined,X=this.x,Y=this.y,U=this.vx,V=this.vy,rz=Math.sin(z*.0005)*18;
    for(let i=0;i<n;i++){const top=this.t>(sakin?0:.9+this.g0[i]*1.1);let ax=0,ay=0;if(top){ax=(this.hx[i]-X[i])*34-U[i]*8.6;ay=(this.hy[i]-Y[i])*34-V[i]*8.6}else{ax=(rz-U[i])*2;ay=(70+this.g0[i]*60-V[i])*2}
      if(var_){const dx=X[i]-this.px,dy=Y[i]-this.py,d=dx*dx+dy*dy;if(d<r0*r0){const l=Math.sqrt(d)||1,k=(1-l/r0)*9000;ax+=dx/l*k;ay+=dy/l*k}}
      U[i]+=ax*h;V[i]+=ay*h;X[i]+=U[i]*h;Y[i]+=V[i]*h;if(!top&&Y[i]>H+4)Y[i]=-4;this.d[i*3]=X[i];this.d[i*3+1]=Y[i]}
    const g=this.g;g.bufferSubData(g.ARRAY_BUFFER,0,this.d);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.POINTS,0,n)}};

/* kıpırdama — ekrana dokunmazsan gelir */
SN.s7={t:0,o:0,ev:0,
  gir(){this.t=0;this.o=0;this.ev=0;$('#gelen').style.opacity=0;$('#bek-yaz').textContent='Elini ekrandan çek ve bekle.'},
  bas(){this.el=1;if(this.o>.05||this.t>1.5)$('#bek-yaz').textContent=this.ev==2?'Gitti. Elini çek, yeniden bekle.':'Kaçırdın. Elini çek, yeniden bekle.';this.t=0;this.ev=0},birak(){this.el=0;this.t=0},
  kare(z,dt){if(!this.el)this.t+=dt;const h=this.el?0:yum(2.6,8.2,this.t);this.o+=(h-this.o)*Math.min(1,dt*(h<this.o?9:3));$('#gelen').style.opacity=this.o.toFixed(3);
    if(!this.el&&this.ev==0&&this.t>1.6&&this.t<2.6){this.ev=1;$('#bek-yaz').textContent='Güzel. Böyle kal.'}
    if(this.ev<2&&this.t>7.6){this.ev=2;$('#bek-yaz').textContent='Yazar Peter Matthiessen 1973\'te onu Himalaya\'da iki ay aradı. İzlerini gördü, kendisini hiç göremedi. Sen gördün.'}}};

/* iz sür — soy ağacı: karda geçmişe yürü */
const SOY=[
 {z:'3,5',a:[['kaplan','Kaplan','En yakın akrabası. Benekliyle çizgili birbirine çok yakın.',1.25,'kaplan/kapak.webp','Kar leoparının en yakın akrabası aslan ya da leopar değil, kaplan. Yolları yaklaşık 3,5 milyon yıl önce ayrıldı.']]},
 {z:'5',a:[['aslan','Aslan','Sürüyle yaşayan tek büyük kedi.',1.3,'kaplan/y/aslan.webp','Aslan, leopar ve jaguar birbirine daha yakın. Kar leoparının kolundan yaklaşık 5 milyon yıl önce ayrıldılar.'],['leopar','Leopar','Adı benziyor, kendisi o kadar yakın değil.',1.05,'kaplan/y/leopar.webp','Adları ortak ama leopar, kar leoparından çok aslana yakın. Anadolu parsı da bir leopardır.'],['jaguar','Jaguar','Amerika\'nın en büyük kedisi.',1.15,'kaplan/y/jaguar.webp','Halkalarının içinde siyah noktalar var; kar leoparının halkaları boş ve dağınık.']]},
 {z:'6,5',a:[['bulutlu','Bulutlu leopar','Ağaçta yaşar. O da kükreyemez.',.75,'kaplan/y/bulutlu.webp','Büyük kedilerin en eski kolu. Yolları yaklaşık 6,5 milyon yıl önce ayrıldı.']]},
 {z:'11',a:[['puma','Puma','Kocaman ama ev kedisinin tarafında.',1,'kaplan/y/puma.webp','Boyu kar leoparını geçer, yine de küçük kedilerin kolundan: ev kedisine daha yakındır.'],['cita','Çita','En hızlı koşan kedi.',.95,'kaplan/y/cita.webp','Kar leoparı sıçrar, çita koşar. En yakın akrabası puma.'],['vasak','Vaşak','Karda onun gibi geniş patili.',.9,'kaplan/y/vasak.webp','Fotoğraftaki kızıl vaşak, Kuzey Amerika\'dan. Anadolu dağlarında kuzeni Avrasya vaşağı yaşar.'],['kedi','Ev kedisi','Koltuğundaki kedi bu ayrımda.',.55,'kaplan/y/kedi.webp','Gen araştırmalarına göre kar leoparıyla yolları yaklaşık 11 milyon yıl önce ayrıldı. İkisi de kükreyemez.']]},
 {z:'20',a:[['kilic','Kılıç dişli kedi','Soyu tükendi. Fotoğraftaki iskeleti.',1.35,'kaplan/y/kilic.webp','Bugünkü bütün kedilerden yaklaşık 20 milyon yıl önce ayrılan kol. Son buzul çağının bitiminde tükendi.']]}];
const ORAN={kaplan:509/560,aslan:604/560,leopar:452/560,jaguar:546/560,bulutlu:427/560,puma:417/560,cita:388/560,vasak:812/560,kedi:709/560,kilic:488/560};
SN.s8={
  kur(){SOY.forEach(g=>g.a.forEach(a=>{new Image().src=`leopar/a-${a[0]}.webp`}))},
  goster(){if(this.w!==W||this.yy!==H)this.diz();$('#iz-kay').scrollTop=0;this.bakt()},
  diz(){const ic=$('#iz-ic');$$('.kol,.zaman,.izi,.sonu',ic).forEach(e=>e.remove());const o=W/393,fw=Math.min(W*.50,250),K_=[],iz=[];$('#soy-yaz').style.top=66+Math.min(W*.17,H*.09)*1.25+8+'px';
    let y=66+Math.min(W*.17,H*.09)*1.2+118*o;K_.push([W*.80,y-150*o],[W*.70,y]);y+=70*o;let sag=0;   // sag: fotoğraf sağda mı
    const kol=[];
    SOY.forEach((g,gi)=>{const zy=y;
      const z=document.createElement('p');z.className='zaman';z.innerHTML=`${g.z}<small>milyon yıl önce</small>`;ic.append(z);
      g.a.forEach((a,ai)=>{const w=a[0]=='vasak'||a[0]=='kedi'?fw*.86:fw,h=w*ORAN[a[0]],b=document.createElement('button');b.className='kol';const x=sag?W-w-18:18;b.style.cssText=`left:${x}px;top:${y}px;width:${w}px`;
        b.innerHTML=`<img data-s="leopar/a-${a[0]}.webp" width="560" height="${Math.round(ORAN[a[0]]*560)}" alt=""><b>${a[1]}</b><small>${gi==4?'<svg class="kum" viewBox="0 0 10 13" aria-hidden="true"><path fill="#16202f" d="M0 0h10v2L6 6.500l4 4.500v2H0v-2l4-4.500L0 2Z"/></svg>':''}${a[2]}</small>`;b.onclick=()=>this.ak(a,b);ic.append(b);
        const tx=sag?W*.22:W*.78,alt=y+h+84*o;if(ai==0){z.style.top=y+h*.18+'px';z.style[sag?'left':'right']='18px';if(!sag)z.style.textAlign='right';this.zx=[];K_.push([tx,y+h*.18+112*o])}else K_.push([tx,y+h*.3]);K_.push([lerp(tx,W/2,.35),alt+20*o]);
        kol.push([sag?x+w*.35:x+w*.65,alt-2*o,lerp(tx,W/2,.35),alt+64*o,a[3]]);y=alt+96*o;sag^=1});y+=26*o});
    K_.push([W*.62,y],[W*.70,y+130*o]);{const e=document.createElement('p');e.className='y sonu';e.textContent='İzler daha da geriye gidiyor.';e.style.top=y+'px';ic.append(e)}ic.style.height=y+210*o+'px';
    // ana iz: geçmişten bugüne yürür (yukarı)
    const ey=(t,a,b,c,d)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-3*c+d-a)*t*t*t),yolu=P=>{const L=[];for(let i=0;i<P.length-1;i++){const p=P[Math.max(0,i-1)],q=P[i],r=P[i+1],s=P[Math.min(P.length-1,i+2)];for(let k=0;k<24;k++)L.push([ey(k/24,p[0],q[0],r[0],s[0]),lerp(q[1],r[1],k/24)])}L.push(P[P.length-1]);return L};
    const bas_=(P,adim,boy,taraf)=>{const L=yolu(P);let d=0,n=0;for(let i=1;i<L.length;i++){const dx=L[i][0]-L[i-1][0],dy=L[i][1]-L[i-1][1];d+=Math.hypot(dx,dy);if(d>adim){d=0;n++;const a=Math.atan2(-dy,-dx)+PI/2,s=n&1?1:-1;iz.push([L[i][0]+Math.cos(a)*s*boy*.26,L[i][1]+Math.sin(a)*s*boy*.26,a,boy])}}};
    bas_(K_,33*o,36*o);kol.forEach(k=>bas_([[k[0],k[1]],[lerp(k[0],k[2],.55),lerp(k[1],k[3],.45)],[k[2],k[3]]],27*o*Math.max(.8,k[4]),36*o*k[4]));
    iz.sort((a,b)=>a[1]-b[1]);const zam=$$('.zaman',ic).map(z=>[z.offsetLeft-6,z.offsetTop-4,z.offsetWidth+12,z.offsetHeight+8]);this.iz=[];const F=document.createDocumentFragment();
    for(const e of $$('.kol,#soy-yaz,.sonu',ic))zam.push([e.offsetLeft-12,e.offsetTop-12,e.offsetWidth+24,e.offsetHeight+24]);
    for(const q of iz){if(zam.some(r=>q[0]>r[0]-q[3]*.3&&q[0]<r[0]+r[2]+q[3]*.3&&q[1]>r[1]-q[3]*.3&&q[1]<r[1]+r[3]+q[3]*.3))continue;const i=new Image;i.src='leopar/iz.webp';i.alt='';i.className='izi';i.style.cssText=`left:${(q[0]-q[3]/2).toFixed(1)}px;top:${(q[1]-q[3]/2).toFixed(1)}px;width:${q[3].toFixed(1)}px;height:${q[3].toFixed(1)}px;--t:rotate(${(q[2]*180/PI).toFixed(0)}deg)`;F.append(i);this.iz.push([q[1],i,0])}ic.prepend(F);
    this.resim();this.w=W;this.yy=H;this.bakt()},
  resim(){$$('.kol img',$('#iz-ic')).forEach(m=>{if(!m.src)m.src=m.dataset.s})},
  bakt(){const t=$('#iz-kay').scrollTop,a=t+H*.93;for(const q of this.iz||[]){const v=q[0]<a?1:0;if(v!==q[2]){q[2]=v;q[1].classList.toggle('bas',!!v)}}},
  gir(){if(this.w!==W||this.yy!==H)this.goster()},cik(){this.kapa(1)},
  ak(a,b){const k=$('#ak'),r=$('img',b).getBoundingClientRect(),q=K.getBoundingClientRect(),m=$('img',k);m.src=a[4];m.alt=a[1];const h=$('.bas',k);h.replaceChildren(...a[1].toLocaleUpperCase('tr').split(' ').map(t=>{const s=document.createElement('span');s.textContent=t;return s}));sig(h);$('.y',k).textContent=a[5];k.hidden=false;this.acan=b;
    this.kes=`inset(${r.top-q.top}px ${q.right-r.right}px ${q.bottom-r.bottom}px ${r.left-q.left}px)`;if(!sakin){k.animate([{clipPath:this.kes},{clipPath:'inset(0)'}],{duration:460,easing:'cubic-bezier(.3,0,.1,1)'});sondur(k);kabart(k)}benek($('#ak-don'));$('#ak-don').focus({preventScroll:true})},
  kapa(hemen){const k=$('#ak');if(k.hidden)return;if(sakin||hemen){k.hidden=true;return}k.animate([{clipPath:'inset(0)'},{clipPath:this.kes}],{duration:380,easing:'cubic-bezier(.4,0,.2,1)'}).finished.then(()=>{k.hidden=true;this.acan?.focus({preventScroll:true})})}};
$('#iz-kay').addEventListener('scroll',()=>SN.s8.bakt(),{passive:true});$('#ak-don').onclick=()=>SN.s8.kapa();

/* karıştırma — gözler hep aynı yerde, kuyruk geçince yüz değişir */
const YUZ=[['kar','Kar leoparı','Gözü soluk yeşil. Tüyü uzun, halkaları iri ve dağınık.'],['leopar','Leopar','Kürkü kısa ve altın rengi, benekleri sık. Anadolu parsı da leopardır.'],['bulutlu','Bulutlu leopar','Lekeleri buluta benzer. Çok daha küçüktür, vaktinin çoğu ağaçta geçer.'],['manul','Manul','Aynı dağların küçük kedisi. Ev kedisi boyunda, ama kat kat tüylü.']];
SN.s9={i:0,
  kur(){const y=$('#yuzler'),s=$('#yuz-s');YUZ.forEach((a,i)=>{const m=new Image;m.src=`leopar/yz-${a[0]}.webp`;m.alt=a[1];if(!i)m.className='on';y.append(m);const b=document.createElement('button');b.textContent=a[1];b.onclick=()=>this.sec(i);s.append(b)});this.yazi(0)},
  yazi(i){$('#yuz-ad').textContent=YUZ[i][1];$('#yuz-yaz').textContent=YUZ[i][2];$$('#yuz-s button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))},
  sec(i){if(i===this.i||mesgul||SUP)return;const M=$$('#yuzler img'),e=M[this.i],y=M[i],yon=i>this.i?1:-1;this.i=i;this.yazi(i);
    if(sakin||!G){e.className='';y.className='on soluk';return}
    mesgul=1;y.className='on';y.style.zIndex=2;y.style.clipPath='polygon(0 0,0 0,0 0)';if(yon<0){for(const k of['xs','px','py','lx','ly'])Q2[k].set(Q1[k]);Q2.X=Q1.X;Q2.b=Q1.b;Q2.fa=0;Q2.var=1;Q1.tasi(-enk()*.75);Q1.b=1}
    SUP={yon,h:y,tut:0,bit:1,v:0,x:0,sahne(){y.style.zIndex='';y.style.clipPath='';e.className=''}}}};

/* fotokapan — soru karanlıkta, cevap flaşla */
const SORU=[['İNSANA SALDIRIR MI?','f1','Neredeyse hiç. Doğrulanmış saldırılar bir elin parmaklarından az, öldürdüğü bilinen kimse yok. Ocak 2026\'da fotoğraf için üç metreye sokulan bir kayakçı yaralandı.'],['NE YER?','f3','Mavi koyun, dağ keçisi, dağ sıçanı. 35 kiloluk bir dişinin, kendinden üç kat ağır bir yaban koyununu devirdiği görüldü.'],['TÜRKİYE\'DE VAR MI?','f2','Yok. Anadolu parsı başka bir tür: leopar. Kasım 2024\'e kadar on ayrı Anadolu parsı fotokapana yakalandı.'],['NE KADAR YÜKSEKTE?','f4','Çoğu 3.000–4.500 metrede yaşar. Bilinen rekoru 5.848 metre: Ağrı Dağı\'nın tepesinden 700 metre yukarısı.'],['BAŞKA ADI VAR MI?','f5','Kırgızca ilbirs, Kazakça barıs, Moğolca irves. Kırgızistan 2023\'te onu ulusal sembolü yaptı.']];
SN.s10={i:0,a:0,
  kur(){const k=$('#kareler');SORU.forEach(s=>{const m=new Image;m.dataset.k=s[1];m.src=`leopar/${s[1]}.webp`;m.alt='';k.append(m)});this.olc();this.sor(0)},
  olc(){const h=Math.min(W*1330/1180,H*.62);$('#kapan').style.height=h+'px';this.kh=h;$('#cevap').style.top=66+Math.min(W*.13,H*.07)*2.05+6+'px'},
  sor(i){this.i=i;this.a=0;const b=$('#soru'),t=SORU[i][0].split(' '),y=Math.ceil(t.length/2),s=t.length>2||SORU[i][0].length>10?[t.slice(0,y).join(' '),t.slice(y).join(' ')]:[SORU[i][0]];b.replaceChildren(...s.map(x=>{const e=document.createElement('span');e.textContent=x;return e}));sig(b);if(cur===AN[10]){sondur($('#s10'));kabart($('#s10'))}
    $('#cevap').style.opacity=0;$('#cevap').textContent='';$$('#kareler img').forEach((m,n)=>{m.getAnimations().forEach(a=>a.cancel());m.style.opacity=n===i?.13:0;m.style.filter=''});yaz($('#flas-d'),'Flaşı patlat')},
  patlat(){if(this.a)return this.sor((this.i+1)%SORU.length);this.a=1;const m=$$('#kareler img')[this.i],c=$('#cevap');m.style.opacity=1;c.textContent=SORU[this.i][2];c.style.top=66+$('#soru').offsetHeight+8+'px';c.style.opacity=1;
    if(!sakin){$('#flas').animate([{opacity:.96},{opacity:.7,offset:.12},{opacity:0}],{duration:620,easing:'ease-out'});c.animate([{opacity:0},{opacity:1}],{duration:380,delay:180,fill:'backwards'})}yaz($('#flas-d'),'Başka soru')},
  dokun(){this.patlat()},gir(){this.sor(this.a?(this.i+1)%SORU.length:this.i)}};
$('#flas-d').onclick=()=>SN.s10.patlat();

/* ---------- menü, künye, düğmeler ---------- */
const MN=$('#mn'),KN=$('#kun');
$('#mn-l').append(...AN.map((s,i)=>{const b=document.createElement('button');b.textContent=s.dataset.ad.toLocaleUpperCase('tr');b.onclick=()=>{const g=i;menuKapat();if(cur!==AN[g])git(g,g<ku)};return b}));
function menuOlc(){const L=$$('#mn-l button'),h=(H-80)/L.length;L.forEach(b=>{const t=b.textContent,fs=Math.min(h*.82,W*.115);let p=50,q=150;if(en(t,fs,150)<=W-32)p=150;else for(let i=0;i<8;i++){const w=(p+q)/2;en(t,fs,w)>W-32?q=w:p=w}b.style.fontSize=fs+'px';b.style.fontStretch=p+'%'})}
function menuKapat(){MN.hidden=true;K.classList.remove('menulu');$('#menu').setAttribute('aria-expanded','false')}
$('#menu').onclick=()=>{const a=MN.hidden;MN.hidden=!a;$('#menu').setAttribute('aria-expanded',a);K.classList.toggle('menulu',a);if(a){menuOlc();if(!sakin)$$('#mn-l button').forEach((b,i)=>b.animate([{transform:'scaleX(.55)',opacity:0,transformOrigin:'0 50%'},{transform:'none',opacity:1,transformOrigin:'0 50%'}],{duration:360,delay:i*22,fill:'backwards',easing:'cubic-bezier(.2,1.3,.4,1)'}));$('#mn-l button[aria-current]')?.focus({preventScroll:true})}};
const KUN=[['Kapak ve kuyruk','Simon Schwyter (kapak), Mathieu Odin (kuyruk)'],['Bul beni','Biray Pınar, CC BY (Spiti, 2025); Sheelagh Halsey, CC BY (Ladakh, 2016)'],['Kuyruğunu tut','Mathieu Odin'],['Ayak izi','Sara Navarro, CC BY (Batı Moğolistan, 2025)'],['Sıçrat','Kar yüzeyi: Rob Tuytel, Poly Haven, CC0'],['Kükreyemez','Mary K. Hanson, CC BY (aslan); Harshit Suryawanshi (kaplan); Eduardo Simioni, CC0 (jaguar); Tom Spross (kar leoparı); Shiva Shenoy, CC BY (vaşak); Francisco Farriols Sarabia, CC BY (ev kedisi)'],['6.118','Frida Lannerström'],['Kıpırdama','Janosch Jost'],['Karıştırma','Tom Spross; Peter Archdale, CC BY (leopar); Ian Dugdale, CC BY (bulutlu leopar, Tayland); Barry Stewart, CC BY (manul, Moğolistan)'],['Merak edilenler','Janis Ringli, Peter Steiner, Embla Munk Rynkebjerg, Annika Ashley, MediaEcke'],['Hâlâ orada','Rapha Wilde'],['Soy ağacı','Lakshmi Narasimha; Justin Ponder, desertnaturalist, Ian Dugdale, Nicolas Olejnik, Darren Obbard, Aleksandr Tihonov, Jonathan Curley (CC BY); Paulo Mascaretti (CC0); James St. John, CC BY 2.0, Wikimedia Commons (kılıç dişli iskelet)'],['Sesler','Aslan ve kaplan: Tux Paint. Jaguar, vaşak ve ev kedisi: qABCs. Kar leoparının mırlaması ve üflemesi bilgisayarda canlandırıldı, gerçek kayıt değil. Mırladığı bildiriliyor ama uzmanlar hemfikir değil.']];
$('#kun-l').innerHTML='<h3>Fotoğraflar, sesler</h3>'+KUN.map(k=>`<p><b>${k[0]}</b><br>${k[1]}</p>`).join('')+'<p>Adı yalnız yazılan fotoğraflar Unsplash\'tan, yanında CC yazanlar iNaturalist\'ten. Fotokapan kareleri siyah beyaza çevrildi. “Kuyruğunu tut” ve “Kıpırdama” sahnelerinde fotoğrafın bir parçası hareket etsin diye ayrıldı.</p>';
$('#kun-ac').onclick=()=>{KN.hidden=false;KN.scrollTop=0;benek($('#kun-k'));$('#kun-k').focus({preventScroll:true})};$('#kun-k').onclick=()=>{KN.hidden=true};
$('#ileri').onclick=()=>{if(performance.now()-ucTik>400)ileri()};$('#geri').onclick=onceki;$('#bastan').onclick=()=>git(0,1);
$('#kapat').onclick=()=>{sus();parent.postMessage('kart-kapat','*')};
addEventListener('keydown',e=>{if(e.key=='Escape'){if(!KN.hidden)KN.hidden=true;else if(!MN.hidden)menuKapat();else if(!$('#ak').hidden)SN.s8.kapa();else $('#kapat').click();return}if(!MN.hidden||!KN.hidden||!$('#ak').hidden)return;
  if(cur.id=='s8'&&(e.key=='ArrowDown'||e.key=='ArrowUp'||e.key.startsWith('Page')))return;
  if(e.key=='ArrowRight'||e.key=='ArrowDown'||e.key=='PageDown'){e.preventDefault();ileri()}else if(e.key=='ArrowLeft'||e.key=='ArrowUp'||e.key=='PageUp'){e.preventDefault();onceki()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){sus();SN.s0.sure=0;SN.s0.basili=0}});

/* ---------- ölçü ve açılış ---------- */
function olc(){W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,2);glOlc();$$('.bas').forEach(b=>b.children.length&&sig(b));Q1.tasi(DIN());for(const k in SN)if(AN.find(a=>a.id===k)?.dataset.h){if(k=='s8'){if(cur.id=='s8')SN.s8.goster()}else SN[k].olc?.()}if(!MN.hidden)menuOlc()}
function ac(){olc();const m=location.hash.match(/^#s(\d+)$/);if(m)ku=kis(+m[1],0,AN.length-1);yuklen(AN[ku]);AN[ku].classList.add('acik');SN[AN[ku].id]?.olc?.();SN[AN[ku].id]?.goster?.();sondur(AN[ku]);yer(AN[ku]);addEventListener('resize',olc);requestAnimationFrame(don);if(ku)cekGizle();else{setTimeout(salla,1700);const g=setInterval(()=>{$('#cek').hidden?clearInterval(g):salla()},6200)}}
let acildi=0;const bir=()=>{if(!acildi){acildi=1;ac()}};
Promise.race([Promise.all([document.fonts.load('900 60px Anybody','KARLEOPIĞÜŞ'),document.fonts.load('600 17px Anybody','Okşa')]),new Promise(r=>setTimeout(r,2600))]).then(bir,bir);
document.fonts?.ready.then(()=>{if(acildi)olc()});
window.KL={git,AN,SN,Q1,get cur(){return cur.id},get mesgul(){return mesgul||!!SUP}};
})();
