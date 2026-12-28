(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),CV=$('#cv'),C=CV.getContext('2d');
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)},R=Math.random,TAU=Math.PI*2;
const AN=$$('#sah>.s').filter(s=>/^s\d+$/.test(s.id)),AK=$('#ak');       // sırayla gezilen afişler; AK = akrabanın afişi
let W=0,H=0,D=1,cur=AN[0],ku=0,T=null,mesgul=0,sonT=0;
const SN={};                                                            // sahnelerin kendi işleri

/* ---------- kâğıt kenarı: her parça başka yırtılır ---------- */
function yirt(e){const w=e.offsetWidth,h=e.offsetHeight;if(!w||!h||e.dataset.o==w+'x'+h)return;e.dataset.o=w+'x'+h;
  const n=[],a=Math.min(3.2,h*.06),j=k=>R()*k,ad=()=>4+R()*8;
  for(let x=j(6);x<w;x+=ad())n.push([x,j(a)]);for(let y=j(6);y<h;y+=ad())n.push([w-j(a*2),y]);
  for(let x=w-j(6);x>0;x-=ad())n.push([x,h-j(a)]);for(let y=h-j(6);y>0;y-=ad())n.push([j(a*2),y]);
  e.style.clipPath='polygon('+n.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')'}
const gozle=new ResizeObserver(L=>L.forEach(l=>yirt(l.target)));
const kagit=e=>gozle.observe(e);
$$('.y,.d span,#ileri span,#oyun button').forEach(kagit);

/* ---------- resimler sırası gelince ---------- */
const yuklen=s=>{if(!s||s.dataset.h)return;s.dataset.h=1;$$('img[data-s]',s).forEach(m=>{m.src=m.dataset.s;m.decode?.().catch(()=>{})})};
const komsu=()=>{[ku,ku+1,ku-1,ku+2].forEach((i,n)=>setTimeout(()=>yuklen(AN[(i+AN.length)%AN.length]),n*160))};

/* ---------- pençe: dört tırnak parmağın yolunu izler ---------- */
const ARA=.152,ONDE=[-15,8,13,-7];                                      // tırnak aralığı (ekran eni) ve hangisinin önde gittiği
function gurultu(){const a=Float32Array.from({length:128},()=>R()*2-1);return u=>{u=((u%128)+128)%128;const i=u|0,f=u-i,s=f*f*(3-2*f);return a[i]*(1-s)+a[(i+1)&127]*s}}
const yirtik=(x,y)=>({a:[x,y],b:[x,y],n:[],uz:0,gen:1,g:Array.from({length:4},()=>[gurultu(),gurultu(),gurultu(),gurultu()])});
function uzat(t,x,y){const s=t.n[t.n.length-1]||t.a;if(Math.hypot(x-s[0],y-s[1])>5)t.n.push([x,y]);t.b=[x,y]}
function cerceve(t){const [ax,ay]=t.a,[bx,by]=t.b;let dx=bx-ax,dy=by-ay;const L=Math.max(1,Math.hypot(dx,dy));dx/=L;dy/=L;
  const P=[[0,0]];for(const q of t.n){const u=(q[0]-ax)*dx+(q[1]-ay)*dy,v=(q[1]-ay)*dx-(q[0]-ax)*dy;if(u>P[P.length-1][0]+6&&u<L-4)P.push([u,v])}P.push([L,0]);
  for(let k=0;k<3;k++)for(let i=1;i<P.length-1;i++)P[i][1]=(P[i-1][1]+P[i][1]*2+P[i+1][1])/4;
  const e=P.length-1,m0=kis((P[1][1]-P[0][1])/(P[1][0]-P[0][0]),-.3,.3),m1=kis((P[e][1]-P[e-1][1])/(P[e][0]-P[e-1][0]),-.3,.3);
  const v=u=>{if(u<=0)return m0*u;if(u>=L)return m1*(u-L);let i=1;while(P[i][0]<u)i++;const a=P[i-1],b=P[i];return lerp(a[1],b[1],(u-a[0])/(b[0]-a[0]))};
  return{L,dx,dy,v,n:(u,w)=>[ax+dx*u-dy*w,ay+dy*u+dx*w]}}
function tirnak(t,f,j,ad){                                              // bir tırnağın iki kenarı ve dışındaki beyaz kâğıt lifi
  const ar=W*ARA,off=(j-1.5)*ar,ex=(W+H)*1.05*t.uz,a=-8+ONDE[j]*.4-ex,b=f.L+ONDE[j]+ex,g=t.g[j],G=Math.min(ar*.70,6+f.L*.17)*t.gen,l=[],r=[],lo=[],ro=[];
  for(let u=a,son=0;;u+=ad){if(u>=b){u=b;son=1}
    const s=lerp(Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow((u-a)/(b-a),.8))),.75),1,t.uz),h=G*s/2,q=Math.min(1,h/6),c=f.v(u)+off;
    const k1=(g[0](u/6)*1.5+g[0](u/24+40)*3.2)*q,k2=(g[1](u/6)*1.5+g[1](u/24+40)*3.2)*q,z1=(2.6+Math.abs(g[2](u/5))*3+Math.abs(g[2](u/30+9))*4)*q,z2=(2.6+Math.abs(g[3](u/5))*3+Math.abs(g[3](u/30+9))*4)*q;
    l.push(f.n(u,c-h+k1));r.push(f.n(u,c+h+k2));lo.push(f.n(u,c-h+k1-z1));ro.push(f.n(u,c+h+k2+z2));if(son)break}
  return{l,r,lo,ro}}
const yol=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
function cizYirtik(t){
  const f=cerceve(t);let kl='';C.setTransform(D,0,0,D,0,0);C.clearRect(0,0,W,H);
  for(let j=0;j<4;j++){const k=tirnak(t,f,j,t.uz?11:6),ic=yol([...k.l,...k.r.reverse()]),I=new Path2D(ic),dis=yol([...k.lo,...k.ro.reverse()]);kl+=ic;
    C.fillStyle='#f7f3ea';C.fill(new Path2D(dis+ic),'evenodd');C.strokeStyle='rgba(20,12,6,.28)';C.lineWidth=1;C.stroke(new Path2D(dis));
    C.save();C.clip(I);C.strokeStyle='rgba(0,0,0,.30)';C.lineWidth=20;C.stroke(I);C.strokeStyle='rgba(0,0,0,.42)';C.lineWidth=8;C.stroke(I);C.restore()}
  t.hedef.style.clipPath=`path("${kl}")`;kirpCiz();return f}

/* uçuşan kâğıt kırpıkları */
let kirp=[];const renk=s=>(s.dataset.r||'#c98a4c,#2b3320,#e7c9a0').split(',');
function kirpSac(n,x,y,dx,dy,rn,g=1){for(let i=0;i<n;i++){const s=3+R()*R()*13,k=3+(R()*3|0);kirp.push({x:x+(R()-.5)*W*.5*g,y:y+(R()-.5)*W*.5*g,vx:dx*(60+R()*420)+(R()-.5)*320,vy:dy*(60+R()*300)-R()*260,a:R()*TAU,w:(R()-.5)*14,f:R()*TAU,fv:6+R()*10,c:R()<.4?'#f7f3ea':rn[R()*rn.length|0],p:Array.from({length:k},(_,j)=>{const a=(j+R()*.7)/k*TAU,r=s*(.55+R()*.6);return[Math.cos(a)*r,Math.sin(a)*r]})})}}
function kirpCiz(){for(const p of kirp){C.save();C.translate(p.x,p.y);C.rotate(p.a);C.scale(1,Math.cos(p.f));C.beginPath();p.p.forEach((q,i)=>i?C.lineTo(q[0],q[1]):C.moveTo(q[0],q[1]));C.closePath();C.fillStyle=p.c;C.fill();C.restore()}}
function kirpYur(dt){for(const p of kirp){p.vy+=1500*dt;p.vx*=1-1.6*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;p.f+=p.fv*dt}kirp=kirp.filter(p=>p.y<H+40)}

/* eski afiş beş parçaya ayrılıp düşer */
function dusur(t,f,eski){
  const k=[0,1,2,3].map(j=>tirnak(t,f,j,10)),u0=-(W+H)*1.05-20,u1=f.L+(W+H)*1.05+20,B=(W+H)*1.4,kap=document.createElement('div');kap.className='dus';kap.setAttribute('aria-hidden','true');
  const as=[],kap0=[f.n(u0,-B),f.n(u1,-B)],kap4=[f.n(u1,B),f.n(u0,B)],ters=a=>[...a].reverse();
  for(let i=0;i<5;i++){
    const ic=i==0?[...kap0,...ters(k[0].lo)]:i==4?[...k[3].ro,...kap4]:[...k[i-1].ro,...ters(k[i].lo)],ak=i==0?[...kap0,...ters(k[0].l)]:i==4?[...k[3].r,...kap4]:[...k[i-1].r,...ters(k[i].l)];
    const s=document.createElement('div');s.className='ser';const pa=`path("${yol(ak)}")`;
    s.innerHTML='<i class="gl"></i><i class="ak"></i><div></div>';s.children[0].style.clipPath=s.children[1].style.clipPath=pa;s.children[2].style.clipPath=`path("${yol(ic)}")`;
    const c=eski.cloneNode(true);c.classList.remove('ustte');c.style.clipPath='';$$('canvas',eski).forEach((o,n)=>{const h=$$('canvas',c)[n];try{h.width=o.width;h.height=o.height;h.getContext('2d').drawImage(o,0,0)}catch(e){}});$$('audio',c).forEach(a=>a.remove());s.children[2].append(c);kap.append(s);
    const m=f.n(f.L/2,(i-2)*W*ARA);s.style.transformOrigin=`${kis(m[0],0,W)}px ${kis(m[1],0,H)}px`;
    const y=i-2,dis=i==0||i==4,nx=-f.dy*Math.sign(y||.4),ny=f.dx*Math.sign(y||.4),don=(dis?7:13)*(R()*.6+.7)*(R()<.5?-1:1),x1=nx*W*(dis?.42:.2)+(R()-.5)*W*.24,y1=H*(1.12+R()*.12)+Math.max(0,ny)*W*.2;
    as.push(s.animate([{transform:'none',easing:'cubic-bezier(.3,0,.7,.4)'},{transform:`translate(${x1*.16}px,${H*.045+ny*W*.03}px) rotate(${don*.16}deg)`,offset:.26,easing:'cubic-bezier(.45,.05,.9,.55)'},{transform:`translate(${x1}px,${y1}px) rotate(${don}deg)`}],{duration:(dis?760:620)+R()*160,delay:dis?R()*40:R()*110,fill:'both'}).finished)}
  K.append(kap);Promise.allSettled(as).then(()=>kap.remove())}

/* ---------- afişten afişe ---------- */
function yer(h,onceki){const i=AN.indexOf(h);if(i>=0)ku=i;cur=h;$('#geri').disabled=h===AN[0];komsu();
  if(!onceki||onceki!==h){SN[onceki?.id]?.cik?.();SN[h.id]?.gir?.()}
  $$('#mn-l button').forEach((b,n)=>n===ku?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
function altaKoy(t,h){if(t.hedef===h)return;if(t.hedef){t.hedef.classList.remove('acik','ustte');t.hedef.style.clipPath=''}t.hedef=h;yuklen(h);h.style.clipPath='path("M0 0")';h.classList.add('acik','ustte')}
function bitir(t){                                                      // tırnaklar ekranın iki ucuna koşar, sonra parçalar düşer
  mesgul=1;T=null;ipucu=0;const t0=performance.now(),eski=cur,h=t.hedef,g0=t.gen;
  (function f(z){const q=kis((z-t0)/190);t.uz=q*q;t.gen=lerp(g0,Math.max(g0,1),q);const c=cizYirtik(t);
    if(q<1)return requestAnimationFrame(f);
    dusur(t,c,eski);C.clearRect(0,0,W,H);kirpSac(46,(t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2,c.dx,c.dy,renk(eski),1.5);
    h.style.clipPath='';h.classList.remove('ustte');eski.classList.remove('acik');eski.style.clipPath='';yer(h,eski);setTimeout(()=>mesgul=0,140)})(t0)}
function iyiles(t,ms=230){T=null;const t0=performance.now(),g0=t.gen;t.kapa=1;
  (function f(z){if(t.dur)return;const q=kis((z-t0)/ms);t.gen=g0*(1-q)*(1-q);if(q<1){cizYirtik(t);return requestAnimationFrame(f)}
    C.clearRect(0,0,W,H);if(t.hedef&&t.hedef!==cur){t.hedef.classList.remove('acik','ustte')}if(t.hedef)t.hedef.style.clipPath=''})(t0)}
let kapanan=null;
function hemenKapat(){if(kapanan){kapanan.dur=1;if(kapanan.hedef&&kapanan.hedef!==cur){kapanan.hedef.classList.remove('acik','ustte');kapanan.hedef.style.clipPath=''}kapanan=null;C.setTransform(D,0,0,D,0,0);C.clearRect(0,0,W,H)}}
function git(h,geri=0,nerden){                                          // düğme ve klavye: pençe kendi kendine iner
  if(typeof h=='number')h=AN[(h+AN.length)%AN.length];if(mesgul||T||h===cur)return;menuKapat();hemenKapat();yuklen(h);
  if(sakin){SN[cur.id];const e=cur;h.classList.add('acik','gec-s');e.classList.remove('acik');yer(h,e);setTimeout(()=>h.classList.remove('gec-s'),300);return}
  mesgul=1;const a=nerden||(geri?[W*.12,H*.66]:[W*.90,H*.26]),b=nerden?[a[0]-W*.52,a[1]+(a[1]>H*.6?-1:1)*H*.24]:geri?[W*.86,H*.30]:[W*.16,H*.66],t=yirtik(...a),t0=performance.now(),eg=(R()-.5)*W*.16+W*.1;altaKoy(t,h);
  (function f(z){const q=kis((z-t0)/210),e=1-(1-q)*(1-q),bx=Math.sin(Math.PI*e)*eg;uzat(t,lerp(a[0],b[0],e)+bx*.6,lerp(a[1],b[1],e)+bx*.35);t.gen=.35+.65*q;cizYirtik(t);q<1?requestAnimationFrame(f):bitir(t)})(t0)}
const hedefi=geri=>cur===AK?AN[9]:geri?AN[Math.max(0,ku-1)]:AN[(ku+1)%AN.length];

/* ---------- parmak ---------- */
let bas=null,ipucu=1;
const nokta=e=>{const r=K.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
K.addEventListener('pointerdown',e=>{if(e.button||bas||mesgul)return;if(e.target.closest('button,a,input,.tut,#mn,#kun'))return;
  const [x,y]=nokta(e);bas={id:e.pointerId,x,y,iz:[[performance.now(),x,y]]};SN[cur.id]?.bas?.(x,y)});
addEventListener('pointermove',e=>{if(!bas||e.pointerId!==bas.id)return;const [x,y]=nokta(e),dx=x-bas.x,dy=y-bas.y;bas.iz.push([performance.now(),x,y]);if(bas.iz.length>9)bas.iz.shift();
  if(!T){SN[cur.id]?.gez?.(x,y);if(Math.hypot(dx,dy)<11)return;if(sakin){bas.kay=[dx,dy];return}
    hemenKapat();ipucu=0;SN[cur.id]?.birak?.(1);T=yirtik(bas.x,bas.y);try{K.setPointerCapture(e.pointerId)}catch(_){}}
  const geri=ku>0&&dx>0&&Math.abs(dx)>Math.abs(dy)*.9;altaKoy(T,hedefi(geri));uzat(T,x,y);
  if(R()<.35)kirpSac(1,x,y,0,0,renk(cur),.12);cizYirtik(T)});
function kalk(e,iptal){if(!bas||e.pointerId!==bas.id)return;const b=bas;bas=null;
  if(!T){SN[cur.id]?.birak?.();if(iptal)return;if(b.kay)return git(hedefi(b.kay[0]>0&&Math.abs(b.kay[0])>Math.abs(b.kay[1])));const [x,y]=nokta(e);SN[cur.id]?.dokun?.(x,y);return}
  const t=T,L=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1]),i=b.iz[0],s=b.iz[b.iz.length-1],hiz=Math.hypot(s[1]-i[1],s[2]-i[2])/Math.max(16,s[0]-i[0]);
  if(!iptal&&(L>W*.27||hiz>.55&&L>44))bitir(t);else{kapanan=t;iyiles(t)}}
addEventListener('pointerup',e=>kalk(e));addEventListener('pointercancel',e=>kalk(e,1));
document.addEventListener('contextmenu',e=>e.preventDefault());
const surukle=(el,f)=>{let id=null;el.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();e.stopPropagation();id=e.pointerId;try{el.setPointerCapture(id)}catch(_){}f(...nokta(e),'bas')});el.addEventListener('pointermove',e=>{if(e.pointerId===id)f(...nokta(e),'git')});const b=e=>{if(e.pointerId===id){id=null;f(...nokta(e),'son')}};el.addEventListener('pointerup',b);el.addEventListener('pointercancel',b)};
const basili=(el,ac,kapa)=>{let v=0;const a=e=>{if(v||e.button)return;v=1;el.classList.add('basili');ac()},k=()=>{if(!v)return;v=0;el.classList.remove('basili');kapa()};el.addEventListener('pointerdown',a);['pointerup','pointercancel','lostpointercapture','blur'].forEach(n=>el.addEventListener(n,k));addEventListener('pointerup',k);el.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();a(e)}});el.addEventListener('keyup',k)};

/* kapakta pençenin ne yaptığını gösteren kısa aralık */
function gozat(){if(!ipucu||cur!==AN[0]||T||mesgul||bas||sakin||document.hidden)return;
  const t=yirtik(W*.99,H*.625),t0=performance.now(),b=[W*.60,H*.765];kapanan=t;altaKoy(t,AN[1]);
  (function f(z){if(t.dur||!ipucu||bas)return t.dur?0:(iyiles(t,150));const q=kis((z-t0)/330),e=1-(1-q)**3;uzat(t,lerp(W*.99,b[0],e),lerp(H*.625,b[1],e)+Math.sin(e*3)*7);t.gen=.9*yum(0,.6,q);cizYirtik(t);
    if(z-t0<900)requestAnimationFrame(f);else iyiles(t,340)})(t0)}

/* ---------- döngü ---------- */
function don(z){const dt=Math.min(.05,(z-sonT)/1000||.016);sonT=z;
  if(kirp.length){kirpYur(dt);if(!T&&!mesgul&&!(kapanan&&!kapanan.dur)){C.setTransform(D,0,0,D,0,0);C.clearRect(0,0,W,H);kirpCiz()}}
  if(!document.hidden)SN[cur.id]?.kare?.(z,dt);requestAnimationFrame(don)}

/* ================= SAHNELER ================= */
/* 1 — geyiğin gözü */
SN.s1={x:0,y:0,el:0,gir(){this.x=W*.5;this.y=H*.44},enAlt(){return $('#s1 .alt').offsetTop-W*.27-26},
  kare(z){const s=AN[1];if(!this.el){this.hx=W*(.5+.19*Math.sin(z*.0008));this.hy=H*(.45+.075*Math.sin(z*.0013))}this.x+=(this.hx-this.x)*.2;this.y+=(this.hy-this.y)*.2;
    s.style.setProperty('--x',this.x.toFixed(1)+'px');s.style.setProperty('--y',this.y.toFixed(1)+'px');$('#halka').style.transform=`translate(${this.x.toFixed(1)}px,${this.y.toFixed(1)}px)`},
  dokun(x,y){this.el=1;this.hx=x;this.hy=Math.min(y,this.enAlt())}};
{let ox=0,oy=0;surukle($('#halka'),(x,y,n)=>{const s=SN.s1;s.el=1;if(n=='bas'){ox=s.x-x;oy=s.y-y}s.hx=kis(x+ox,0,W);s.hy=kis(y+oy,H*.14,s.enAlt())})}
$('#halka').addEventListener('keydown',e=>{const d={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,-30],ArrowDown:[0,30]}[e.key];if(d){e.stopPropagation();e.preventDefault();SN.s1.el=1;SN.s1.hx+=d[0];SN.s1.hy+=d[1]}});

/* 2 — gözünü ayırırsan yaklaşır */
SN.s2={n:0,tut:0,sure:0,kapali:0,
  yaz(t){$('#ykyaz').textContent=t},dug(t){$('#dik span').textContent=t},
  gir(){this.goster(0);this.sure=-1300;this.tut=0;this.yaz('Bakmayı bıraktığın an yaklaşır.');this.dug('Basılı tut')},cik(){clearTimeout(this.z)},
  goster(n){this.n=n;$$('#yak img').forEach((m,i)=>m.classList.toggle('on',i===n))},
  kare(z,dt){if(this.kapali)return;if(this.tut)this.sure=Math.max(-300,this.sure-dt*900);else if(this.n<3)this.sure+=dt*1000;
    const q=kis(this.sure/1900);$('#yak').style.transform=`scale(${(1+(this.n<3?q*.05:.02+.015*Math.sin(z*.002))).toFixed(4)})`;if(this.sure>1900&&this.n<3)this.kirp()},
  kirp(){this.kapali=1;$('#kapak-goz').classList.add('kapali');this.z=setTimeout(()=>{this.goster(this.n+1);this.sure=this.n<3?-250:0;$('#kapak-goz').classList.remove('kapali');this.kapali=0;
      if(this.n==3){this.yaz('Sundarbans\'ta balcılar enselerine yüz maskesi taktı: kaplan izlendiğini sansın diye. İki yıl işe yarar gibi oldu, sonra saldırılar geri döndü.');this.dug('Baştan')}
      else this.yaz(this.n==1?'Kırptın. Bir adım daha yakın.':'Hâlâ gözünü ayırıyorsun.')},130)}};
basili($('#dik'),()=>{const s=SN.s2;if(s.n==3){s.goster(0);s.sure=-600;s.yaz('Bu sefer gözünü ayırma.');s.dug('Basılı tut');return}s.tut=1;s.yaz('Durdu. Sana bakıyor.')},()=>{const s=SN.s2;if(!s.tut)return;s.tut=0;s.sure=Math.max(s.sure,700);s.yaz('Gözünü ayırdın…')});

/* 3 — kükreme: yüz sesin gücüyle parlar, ekran sarsılır */
const ZARF='01232125888666666666666542235545555422589999887765555555433323577533455555544322366311235667996445652013666666677666655567667666655666556666654322467643456667777533565335642100125778985445566666777655310000';
const sesler={};function cal(id){const a=$('#'+id);for(const k in sesler)if(k!==id){sesler[k].pause()}sesler[id]=a;try{a.currentTime=0;const p=a.play();p&&p.catch(()=>{})}catch(e){}return a}
function sus(){for(const k in sesler)sesler[k].pause()}
SN.s3={bas0:0,e:0,gir(){},cik(){sus();this.bas0=0;this.e=0;$('#sars').style.transform='';$('#parla').style.opacity=''},
  kukre(){this.a=cal('a-kukre');this.bas0=performance.now()},
  kare(z){let h=.34+.05*Math.sin(z*.0016);if(this.bas0){const g=(z-this.bas0)/1000,s=this.a&&!this.a.paused&&this.a.currentTime>0?this.a.currentTime:g;if(s>ZARF.length/30||g>7.6)this.bas0=0;else h=(+ZARF[Math.min(ZARF.length-1,s*30|0)]||0)/9}
    this.e+=(h-this.e)*(h>this.e?.45:.16);const e=this.e,k=this.bas0&&!sakin?e*e:0;$('#parla').style.opacity=kis(this.bas0?.12+e*1.1:e).toFixed(3);
    $('#sars').style.transform=k>.02?`translate(${((R()-.5)*20*k).toFixed(1)}px,${((R()-.5)*20*k).toFixed(1)}px) scale(${(1+.07*k).toFixed(4)})`:'';
    $('#kuk-alt').style.transform=k>.02?`rotate(${((R()-.5)*3*k).toFixed(2)}deg) translate(${((R()-.5)*7*k).toFixed(1)}px,${((R()-.5)*7*k).toFixed(1)}px)`:''},
  dokun(){this.kukre()}};
$('#kukret').onclick=()=>SN.s3.kukre();

/* 4 — çizgiler mürekkep olur; fotokapan oyunu */
SN.s4={ac:0,gir(){this.z=setTimeout(()=>{if(!this.ac)this.dokun(W*.52,H*.52)},1500)},cik(){clearTimeout(this.z)},
  dokun(x,y){clearTimeout(this.z);const m=$('#murek');this.ac^=1;const b=Math.hypot(W,H),g=`circle(0px at ${x}px ${y}px)`,d=`circle(${b}px at ${x}px ${y}px)`,[p,q]=this.ac?[g,d]:[d,g];m.style.clipPath=q;if(!sakin)m.animate([{clipPath:p},{clipPath:q}],{duration:900,easing:'cubic-bezier(.4,0,.5,1)'});
    if(this.ac&&$('#oyun').hidden){setTimeout(()=>{$('#oyun').hidden=false},650);$('#izyaz').textContent='Ötekine benzeyen yok. Sağ yanı bile sol yanından farklı.'}}};
$$('#oyun button').forEach(b=>b.onclick=()=>{const p=$('#oyun p');if(b.dataset.d=='1'){$$('#oyun button').forEach(o=>o.className=o===b?'dogru':'yanlis');p.textContent='Evet, bu o. Sayımcılar da böyle tanır.'}else{b.className='yanlis';p.textContent='Çizgiler tutmuyor. Bir daha bak.'}});

/* 5 — bölgesini İstanbul'a ser */
const SEMT='Taksim,-4.10,4.32;Beşiktaş,-2.27,3.61;Ortaköy,-0.60,3.07;Bebek,0.71,-0.24;Levent,-1.78,-0.74;Maslak,-1.35,-3.97;Emirgan,1.52,-3.37;Tarabya,1.60,-6.92;Sarıyer,1.61,-10.26;Rumeli Feneri,5.96,-17.80;Eminönü,-5.23,6.56;Fatih,-7.84,6.40;Eyüp,-8.42,3.19;Kağıthane,-5.22,-0.44;Şişli,-3.99,1.76;Alibeyköy,-7.39,0.17;Kemerburgaz,-10.71,-9.42;Zeytinburnu,-10.81,9.24;Üsküdar,-1.56,5.37;Çengelköy,1.58,2.74;Kandilli,2.02,-0.05;Beykoz,6.00,-5.47;Anadolu Kavağı,4.19,-11.21;Polonezköy,14.60,-4.24;Kadıköy,-0.62,9.46;Moda,-0.51,10.56;Göztepe,2.45,11.05;Bostancı,5.36,13.09;Ataşehir,6.46,9.84;Ümraniye,5.51,5.31;Çamlıca,2.98,5.26;Maltepe,8.36,15.24;Kartal,13.37,20.23;Büyükada,7.97,23.69;Heybeliada,5.32,21.98;Kınalıada,1.61,18.29'.split(';').map(s=>{s=s.split(',');return{ad:s[0],x:+s[1],y:+s[2]}});
const BLG={d:{a:20,y:'Dişi Bengal kaplanı: yaklaşık 20 km². Sarı alanı sürükle, evini semtlerin üstüne ser.',m:[-.9,4.6]},e:{a:70,y:'Erkek Bengal kaplanı: yaklaşık 70 km². İçinde birkaç dişinin bölgesi olur.',m:[1.2,4.2]},s:{a:1385,y:'Sibirya erkeği: 1.385 km². Av seyrek olunca bölge büyür; şehrin iki yakası da içinde kalır.',m:[1.5,3]}};
SN.s5={b:'d',x:0,y:0,z:1,
  kur(){if(this.k)return;this.k=1;for(const s of SEMT){const e=document.createElement('span');e.textContent=s.ad;s.e=e;$('#semt').append(e);yirt(e)}this.olc();this.sec('d')},
  olc(){this.mw=Math.max(W,H*1180/2214);this.pk=this.mw/26;const m=(id,km)=>{const w=km*this.pk,h=w*2214/1180;Object.assign($(id).style,{width:w+'px',height:h+'px',left:-w/2+'px',top:-h/2+'px'})};m('#h-k',26);m('#h-g',60);if(this.pts)this.ciz()},
  sec(b){this.b=b;const B=BLG[b];this.pts=[];let al=0;const n=64;for(let i=0;i<n;i++){const t=i/n*TAU,r=1+.15*Math.sin(2*t+.7)+.10*Math.sin(3*t+2.1)+.05*Math.sin(5*t+.4)+.025*Math.sin(9*t);this.pts.push([Math.cos(t)*r*.92,Math.sin(t)*r*1.08])}
    for(let i=0;i<n;i++){const p=this.pts[i],q=this.pts[(i+1)%n];al+=p[0]*q[1]-q[0]*p[1]}const k=Math.sqrt(B.a/Math.abs(al/2));this.pts=this.pts.map(p=>[p[0]*k,p[1]*k]);[this.x,this.y]=B.m;this.z=b=='s'?26/60:1;
    $('#byaz').textContent=B.y;$$('#b-alt [data-b]').forEach(o=>o.setAttribute('aria-pressed',o.dataset.b==b));$('#harita').style.transform=`scale(${this.z})`;$('#semt').style.opacity=0;clearTimeout(this.zt);this.zt=setTimeout(()=>{$('#semt').style.opacity=1;this.ciz()},b=='s'||this.oncekiZ!==this.z?1000:0);this.oncekiZ=this.z;this.ciz()},
  icinde(x,y){let c=0;const P=this.pts,n=P.length;for(let i=0,j=n-1;i<n;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c^=1}return c},
  ciz(){const k=this.pk;$('#bolge').setAttribute('d','M'+this.pts.map(p=>((p[0]+this.x)*k).toFixed(1)+' '+((p[1]+this.y)*k).toFixed(1)).join('L')+'Z');
    const dolu=[];for(const s of SEMT){const X=W/2+s.x*k*this.z,Y=H/2+s.y*k*this.z,w=s.e.offsetWidth/2+3,h=s.e.offsetHeight/2+2;let ic=this.icinde(s.x-this.x,s.y-this.y)&&X>w&&X<W-w&&Y>H*.2;if(ic&&dolu.some(o=>Math.abs(o[0]-X)<o[2]+w&&Math.abs(o[1]-Y)<o[3]+h))ic=0;if(ic)dolu.push([X,Y,w,h]);s.e.classList.toggle('ic',!!ic);s.e.style.left=X+'px';s.e.style.top=Y+'px'}},
  gir(){this.kur()}};
{let ox=0,oy=0;surukle($('#bolge'),(x,y,n)=>{const s=SN.s5,k=s.pk*s.z;if(n=='bas'){ox=x-s.x*k;oy=y-s.y*k}s.x=kis((x-ox)/k,-13,13);s.y=kis((y-oy)/k,-24,24);s.ciz()})}
$$('#b-alt [data-b]').forEach(b=>b.onclick=()=>SN.s5.sec(b.dataset.b));

/* 6 — suya dokun: halkalar */
SN.s6={d:[],son:0,
  kur(){if(this.g!==undefined)return;const c=$('#su'),m=$('#s6 img');if(!m.complete||!m.naturalWidth)return;let g=null;try{g=c.getContext('webgl',{preserveDrawingBuffer:true,antialias:false})}catch(e){}this.g=g;if(!g)return;
    const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},p=g.createProgram();
    g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
    g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 kr;uniform float or,z;uniform vec4 d[10];
void main(){vec2 q=vec2(.5)+(u-.5)*kr;float m=smoothstep(.560,.592,q.y);vec2 o=vec2(0.);float s=0.;
for(int i=0;i<10;i++){float y=z-d[i].z;if(d[i].w>0.&&y>0.&&y<4.5){float der=.30+.5*(d[i].y-.55);vec2 f=(u-d[i].xy)*vec2(1.,or/der);float r=length(f),k=(r-y*.20),w=sin(k*110.)*exp(-k*k*190.)*exp(-y*1.05)*d[i].w;o+=f/(r+.001)*vec2(1.,.35)*w*.013;s+=w*(f.y<0.?.30:.16);}}
o.x+=(sin(q.y*240.-z*1.5+sin(q.x*11.+z*.4)*2.2)*.0012+sin(q.y*95.+z*.9)*.0010)*(q.y-.5)*2.;
vec3 c=texture2D(t,q+o*m).rgb;c+=s*m*vec3(.62,.42,.24);gl_FragColor=vec4(c,1.);}`));
    g.linkProgram(p);g.useProgram(p);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
    g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);
    this.u=n=>g.getUniformLocation(p,n);this.or=m.naturalHeight/m.naturalWidth;this.olc()},
  olc(){if(!this.g)return;const c=$('#su'),d=Math.min(2,D);c.width=W*d;c.height=H*d;this.g.viewport(0,0,c.width,c.height);const g=this.g,e=H/W,k=e>this.or?[this.or/e,1]:[1,e/this.or];g.uniform2f(this.u('kr'),...k);g.uniform1f(this.u('or'),e)},
  damla(x,y,g=1){this.d.push([x/W,y/H,this.z||0,g]);if(this.d.length>10)this.d.shift()},
  gir(){this.son=0},
  kare(z,dt){try{this.kur()}catch(e){this.g=null}if(!this.g){$('#su').style.opacity=0;return}$('#su').style.opacity=1;this.z=(this.z||0)+dt;this.son+=dt;if(this.son>1.7&&!sakin){this.son=0;this.damla(W*(.12+R()*.76),H*(.62+R()*.16),.55)}
    const a=new Float32Array(40);this.d.forEach((d,i)=>a.set(d,i*4));this.g.uniform4fv(this.u('d'),a);this.g.uniform1f(this.u('z'),this.z);this.g.drawArrays(this.g.TRIANGLE_STRIP,0,4)},
  bas(x,y){if(y>H*.57){this.damla(x,y,1);this.son=-1.2;this.px=x;this.py=y}},gez(x,y){if(y>H*.57&&Math.hypot(x-(this.px||0),y-(this.py||0))>26){this.damla(x,y,.7);this.px=x;this.py=y}}};

/* 7 — karanlıkta gözler: her çift yirmi kaplan */
const SAY=[['2006',1411],['2010',1706],['2014',2226],['2018',2967],['2022',3682]];
SN.s7={i:0,v:0,h:1411,g:[],
  kur(){if(this.g.length&&this.w===W&&this.hh===H)return;this.w=W;this.hh=H;this.g=[];const c=$('#goz');c.width=W*D;c.height=H*D;this.c=c.getContext('2d');let deneme=0;
    while(this.g.length<185&&deneme++<16000){const y=lerp(H*.33,H*.80,Math.pow(R(),.8)),x=W*(.03+R()*.94),b=lerp(.95,2.3,(y/H-.33)/.47),m=lerp(14,23,(y/H-.33)/.47)*(deneme<9000?1:.74);if(this.g.every(o=>Math.hypot((o.x-x)*.8,o.y-y)>m))this.g.push({x,y,b,f:R()*9,p:3+R()*6,ka:0,a:0,e:(R()-.5)*.3})}
    this.g.sort(()=>R()-.5);if(this.sp)return;const s=document.createElement('canvas');s.width=s.height=40;const q=s.getContext('2d'),r=q.createRadialGradient(20,20,0,20,20,20);r.addColorStop(0,'rgba(250,255,205,1)');r.addColorStop(.16,'rgba(226,236,120,.95)');r.addColorStop(.32,'rgba(150,180,60,.38)');r.addColorStop(1,'rgba(90,140,50,0)');q.fillStyle=r;q.fillRect(0,0,40,40);this.sp=s},
  sec(i){this.i=i;this.h=SAY[i][1];$('#sayyaz').textContent=`Hindistan'da kaplan, ${SAY[i][0]}`;$$('#say-alt [data-y]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y==i));
    $('#saynot').textContent=['Her çift göz yirmi kaplan. Sayım o yıl ilk kez fotokapanla yapıldı.','Her çift göz yirmi kaplan. Dört yılda üç yüz kaplan eklendi.','Her çift göz yirmi kaplan. Sayı iki bini geçti.','Her çift göz yirmi kaplan. On iki yılda iki katına çıktı.','Bütün dünyada yaklaşık 5.700 kaplan var. Hindistan\'ın yeni sayımı 2027\'de açıklanacak.'][i]},
  gir(){this.kur();this.v=0;this.sec(0);clearInterval(this.oto);this.oto=setInterval(()=>{if(this.i<4)this.sec(this.i+1);else clearInterval(this.oto)},1500)},cik(){clearInterval(this.oto)},
  kare(z,dt){if(!this.c)return;this.v+=(this.h-this.v)*Math.min(1,dt*5);if(Math.abs(this.h-this.v)<1.5)this.v=this.h;const n=Math.round(this.v).toLocaleString('tr-TR');if(n!==this.ny){this.ny=n;$('#say').textContent=n}
    const c=this.c,ad=Math.round(this.v/20),t=z/1000;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';
    this.g.forEach((o,i)=>{const hed=i<ad?1:0;o.a+=(hed-o.a)*Math.min(1,dt*(hed?4:9));if(o.a<.02)return;const f=(t+o.f)%o.p;let k=f<.09?1-f/.09:f<.18?(f-.09)/.09:1;if(this.fx!==undefined&&Math.hypot(o.x-this.fx,o.y-this.fy)<62)o.ka=1.1;if(o.ka>0){o.ka-=dt;k=0}if(k<=.03)return;
      const s=7.5*o.b,g=3.4*o.b;c.globalAlpha=o.a*(.62+.38*Math.sin(t*1.3+o.f));c.save();c.translate(o.x,o.y);c.rotate(o.e);c.drawImage(this.sp,-g-s/2,-s*k*.5,s,s*k);c.drawImage(this.sp,g-s/2,-s*k*.5,s,s*k);c.restore()});c.globalAlpha=1;c.globalCompositeOperation='source-over'},
  bas(x,y){this.fx=x;this.fy=y},gez(x,y){this.fx=x;this.fy=y},birak(){this.fx=undefined}};
$$('#say-alt [data-y]').forEach(b=>b.onclick=()=>{clearInterval(SN.s7.oto);SN.s7.sec(+b.dataset.y)});

/* 9 — soy ağacı: kabuğa kazınmış dallar */
const SOY=[
 ['kaplan','Kaplan','bu kart',0],
 ['karleopari','Kar leoparı','3,5 milyon yıl',1,'Kaplanın|en yakını','Kaplanın en yakın akrabası aslan değil, kar leoparı. Yolları yaklaşık 3,5 milyon yıl önce ayrıldı. Kükreyemez.'],
 ['aslan','Aslan','5 milyon yıl',1,'Aslan','Büyük kediler içinde sürüyle yaşayan tek tür. Yolları yaklaşık 5 milyon yıl önce ayrıldı. Sesini dinle, kaplanınkiyle karşılaştır.'],
 ['leopar','Leopar','5 milyon yıl',1,'Leopar','Anadolu\'da da yaşıyor. Bitti sanılan Anadolu parsı 2019\'da fotokapana yakalandı.'],
 ['jaguar','Jaguar','5 milyon yıl',1,'Jaguar','Amerika\'nın en büyük kedisi. Büyük kediler içinde boyuna göre en güçlü ısırık onun.'],
 ['bulutlu','Bulutlu leopar','6,5 milyon yıl',1,'Bulutlu|leopar','Kafasına göre en uzun köpek dişleri onda. Ağaçtan baş aşağı inebilir.'],
 ['puma','Puma','11 milyon yıl',1,'Puma','Kocaman ama kükreyemez. Ev kedisine kaplandan daha yakındır.'],
 ['cita','Çita','11 milyon yıl',1,'Çita','En hızlı koşan kedi. En yakın akrabası puma; yolları yaklaşık 5 milyon yıl önce ayrıldı.'],
 ['kedi','Ev kedisi','11 milyon yıl',1,'Ev kedisi','Gen araştırmalarına göre kaplanla yolları yaklaşık 11 milyon yıl önce ayrıldı.'],
 ['vasak','Kızıl vaşak','11 milyon yıl',1,'Kızıl|vaşak','Kuzey Amerika\'nın vaşağı. Anadolu dağlarında yaşayan kuzeni Avrasya vaşağı ondan iri.'],
 ['kilic','Kılıç dişli kedi','20 milyon yıl',2,'Kılıç dişli|kedi','“Kılıç dişli kaplan” denir ama kaplan değil: yolları 20 milyon yıl önce ayrıldı. Soyu buzul çağının sonunda tükendi; fotoğraftaki iskeleti.']];
SN.s9={kur(){const y0=Math.max(66,H*.098),y1=H-88,rh=(y1-y0)/SOY.length,X=f=>f*W,Y=i=>y0+(i+.5)*rh,sw=Math.min(46,rh-3),lx=X(.40),S=$('#soy');S.replaceChildren();
    SOY.forEach((a,i)=>{const b=document.createElement('button');if(!a[3])b.className='ben';b.style.cssText=`left:${lx}px;top:${y0+i*rh}px;height:${rh}px`;b.innerHTML=`<span class="r" style="width:${sw}px;height:${sw}px"><img src="kaplan/y/${a[0]}-k.avif" alt=""></span><span><b>${a[1]}</b><small>${a[3]==2?'<svg class="kum" viewBox="0 0 10 13" aria-hidden="true"><path fill="#ecd5ab" d="M0 0h10v2L6 6.500l4 4.500v2H0v-2l4-4.500L0 2Z"/></svg>':''}${a[3]?a[2]+' önce':a[2]}</small></span>`;
      b.onclick=()=>a[3]?akraba(a,[W*.8,Y(i)]):git(0,1);S.append(b);yirt($('.r',b))});
    // düğümler: [x, üst, alt]
    const d=[],hat=(x0,x1,y,s='')=>d.push([`M${X(x0)} ${Y(y)}H${typeof x1=='string'?lx-5:X(x1)}`,s]),dik=(x,a,b,s='')=>d.push([`M${X(x)} ${Y(a)}V${Y(b)}`,s]);
    const u='uc';dik(.31,0,1);hat(.31,u,0,'ben');hat(.31,u,1);dik(.33,2,3);hat(.33,u,2);hat(.33,u,3);dik(.265,2.5,4);hat(.265,.33,2.5);hat(.265,u,4);dik(.22,.5,3.25);hat(.22,.31,.5);hat(.22,.265,3.25);dik(.165,1.875,5);hat(.165,.22,1.875);hat(.165,u,5);
    dik(.27,6,7);hat(.27,u,6);hat(.27,u,7);dik(.215,6.5,8);hat(.215,.27,6.5);hat(.215,u,8);dik(.165,7.25,9);hat(.165,.215,7.25);hat(.165,u,9);dik(.105,3.44,8.125);hat(.105,.165,3.44);hat(.105,.165,8.125);dik(.045,5.78,10);hat(.045,.105,5.78);hat(.045,u,10);
    const P=m=>d.map(q=>`<path class="${m} ${m=='i'?q[1]:''}" pathLength="1" d="${q[0].replace(/([\d.]+)/g,v=>(+v+(R()-.5)*1.2).toFixed(1))}"/>`).join('');$('#dal').innerHTML=P('k')+P('i');this.w=W;this.h=H},
  gir(){if(this.w!==W||this.h!==H)this.kur();if(sakin||this.oldu)return;this.oldu=1;$$('#dal path').forEach((p,i)=>{p.style.strokeDasharray='1';p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:420,delay:900-(i%($$('#dal .k').length))*24,easing:'ease-out',fill:'backwards'})})}};
function akraba(a,n){yazAk(a);yuklen(AK);git(AK,0,n)}
function yazAk(a){const m=$('#ak-f');m.src=`kaplan/y/${a[0]}.avif`;m.alt=a[1];const h=$('#ak-ad');h.replaceChildren(...a[4].split('|').map((t,i)=>{const s=document.createElement('span');s.className='y'+(i?' sr':'');s.textContent=t;kagit(s);return s}));$('#ak-yaz').textContent=a[5];$('#ak-ses').hidden=a[0]!='aslan';AK.dataset.ad=a[1]}
SN.ak={cik(){sus()}};$('#ak-ses').onclick=()=>cal('a-aslan');$('#ak-don').onclick=()=>git(AN[9],1);

/* 10 — benzerleri: üst afiş kaplan, alttaki yırtılıp değişir */
const ES=[['aslan','Aslan','Çizgisi yok, yelesi ve sürüsü var. Kaplan tek başına yaşar, tek başına avlanır.','b-aslan'],['leopar','Leopar','Çizgi değil benek: küçük, sık ve içi boş halkalar. Avını ağaca taşır.','b-leopar'],['jaguar','Jaguar','Leoparla karıştırılır. Onun halkalarının içinde siyah noktalar vardır.','b-jaguar'],['karleopari','Kar leoparı','Kuyruğuna bak: gövdesinin beşte dördü kadar uzun. Kaplanın en yakın akrabası.','b-kar']];
function yatay(e,alt,ust,b=0){const w=e.offsetWidth,h=e.offsetHeight,n=[],g=gurultu(),q=gurultu();const f=x=>q(x/60)*7+g(x/9)*3.2;
  if(ust)for(let x=0;x<=w+6;x+=5)n.push([x,9+f(x)+b+Math.abs(g(x/6+50))*b*.6]);else n.push([0,0],[w,0]);
  if(alt)for(let x=w+6;x>=-6;x-=5)n.push([x,h-9+f(x)-b-Math.abs(g(x/6+50))*b*.6]);else n.push([w,h],[0,h]);return'polygon('+n.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')'}
SN.s10={i:-1,kat(a){const k=document.createElement('div');k.className='kat';k.innerHTML=`<div><img src="kaplan/${a[3]}.avif" alt="${a[1]}"></div>`;return k},
  kur(){if(this.k)return;this.k=1;const S=$('#es-sec');ES.forEach((a,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',a[1]);b.innerHTML=`<img src="kaplan/y/${a[0]}-k.avif" alt="">`;b.onclick=()=>this.sec(i);S.append(b);kagit(b)});
    const u=$('.es-u'),m=$('img',u),d=document.createElement('div'),d2=document.createElement('div');d.append(d2);d2.append(m);d2.style.cssText='position:absolute;inset:0';u.append(d);d.style.clipPath=yatay(u,1,0,0);d2.style.clipPath=yatay(u,1,0,5);this.sec(0)},
  sec(i){if(i===this.i)return;const S=$('#es-a'),eski=S.lastElementChild,y=this.kat(ES[i]);this.i=i;S.prepend(y);const e=$('#es');y.style.clipPath=yatay(e,1,1,0);y.firstChild.style.clipPath=yatay(e,1,1,5);
    $$('#es-sec button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('#es-ad').textContent=ES[i][1];$('#es-yaz p').textContent=ES[i][2];
    if(eski){if(sakin)eski.remove();else{const d=(R()<.5?-1:1)*(9+R()*7);eski.animate([{transform:'none'},{transform:`translateY(5%) rotate(${d*.2}deg)`,offset:.25,easing:'cubic-bezier(.5,.05,.9,.6)'},{transform:`translate(${d*1.4}%,190%) rotate(${d}deg)`}],{duration:640,fill:'forwards'}).finished.then(()=>eski.remove(),()=>eski.remove());const r=e.getBoundingClientRect(),q=K.getBoundingClientRect();kirpSac(14,W/2,r.top-q.top+14,0,.3,renk(AN[10]),1.6)}}},
  gir(){this.kur()}};

/* 11 — merak edilenler: koparmalı ilan */
const SORU=[['Mırlar mı?','Hayır. Dost selamı için burnundan kısa kısa üfler: “fırr”. Annesi yavrusunu böyle karşılar.'],['Beyazı ayrı tür mü?','Değil. Tek bir gen farkı turuncuyu siler. Bugünkülerin neredeyse hepsi, 1951\'de yakalanan Mohan adlı yavrunun soyundan.'],['Bir gecede ne kadar yer?','Çoğu gece 18–27 kilo et. Çok açsa 40 kiloya yaklaşır.'],['Hep yakalar mı?','Hayır. On, on iki saldırıdan yalnız biri avla biter. Gerisi eli boş dönüş.'],['Gece görür mü?','Ev kedisinin gözü, bizim göremediğimiz ışığın altıda biriyle görür. Kaplanınki de aynı düzende.'],['Kulağındaki beyaz ne?','Her kulağın arkasında beyaz bir leke var. Ne işe yaradığı hâlâ kesin bilinmiyor.']];
SN.s11={kur(){if(this.k)return;this.k=1;const S=$('#m-ser');SORU.forEach((q,i)=>{const b=document.createElement('button');b.innerHTML=`<span>${q[0]}</span>`;b.setAttribute('aria-label',q[0]);b.onclick=()=>this.kopar(i,b);S.append(b)});this.yaz('Bir soruyu kopar','Aşağıdaki şeritlerden birine dokun, cevabı buraya asılsın.')},
  yaz(s,c){$('#m-s').textContent=s;$('#m-c').textContent=c},
  kopar(i,b){this.yaz(...SORU[i]);const g=$('#m-cev');if(!sakin){g.animate([{transform:'rotate(-5deg) scale(1.06)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.9,.3,1)'});
      const r=b.getBoundingClientRect(),k=K.getBoundingClientRect(),c=b.cloneNode(true);c.style.cssText=`position:absolute;left:${r.left-k.left}px;top:${r.top-k.top}px;width:${r.width}px;height:${r.height}px;z-index:4;background:#f3d23b;pointer-events:none`;const s=$('span',c);Object.assign(s.style,{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',writingMode:'vertical-rl',transform:'rotate(180deg)',fontWeight:700});yirtKaba(c);K.append(c);
      const d=(R()<.5?-1:1)*(16+R()*22);c.animate([{transform:'none'},{transform:`translateY(16px) rotate(${d*.12}deg)`,offset:.2,easing:'cubic-bezier(.5,.05,.9,.6)'},{transform:`translate(${d*2}px,${H*.6}px) rotate(${d}deg)`}],{duration:700,fill:'forwards'}).finished.then(()=>c.remove(),()=>c.remove());kirpSac(7,r.left-k.left+r.width/2,r.top-k.top+6,0,0,['#f3d23b','#f7f3ea'],.2)}
    b.classList.add('kopuk');if($$('#m-ser button').every(o=>o.classList.contains('kopuk')))setTimeout(()=>$$('#m-ser button').forEach((o,n)=>{o.classList.remove('kopuk');if(!sakin)o.animate([{transform:'scaleY(0)'},{transform:'none'}],{duration:300,delay:n*50,fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1)'})}),2600)},
  gir(){this.kur()}};
function yirtKaba(e){const w=parseFloat(e.style.width),h=parseFloat(e.style.height),n=[];for(let x=0;x<=w;x+=5)n.push([x,R()*9]);n.push([w,h],[0,h]);e.style.clipPath='polygon('+n.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')'}

/* ---------- menü, künye, düğmeler ---------- */
const MN=$('#mn'),KN=$('#kun');
$('#mn-l').append(...AN.map((s,i)=>{const b=document.createElement('button');b.textContent=s.dataset.ad;b.onclick=()=>{menuKapat();i===ku&&cur===AN[i]||git(i,i<ku)};return b}));
function menuKapat(){MN.hidden=true;$('#menu').setAttribute('aria-expanded','false')}
$('#menu').onclick=()=>{const a=MN.hidden;MN.hidden=!a;$('#menu').setAttribute('aria-expanded',a);if(a&&!sakin)MN.animate([{transform:'translateY(-100%) rotate(-3deg)'},{transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});if(a)$('#mn-l button[aria-current]')?.focus({preventScroll:true})};
const KUN=[['Fotoğraflar',''],['Kapak','Lakshmi Narasimha, Hindistan'],['Geyiğin gözü','Harshit Suryawanshi, Pune'],['Gözünü ayırma','Udayan Patil, Sam Power (Bandhavgarh), Bob Brewer (Pench), mana5280'],['Kükreme','Harshit Suryawanshi, Pune'],['Çizgiler','Yash Gupta (Ranthambore), Lakshmi Narasimha (Bandhavgarh), Vincent van Zalinge (Kanha)'],['Su','Debjoy Biswas, Bandhavgarh'],['Kayıp ilanı','Kartik Iyer, Ranthambore'],['Yavrular','Syna Tiger Resort, Bandhavgarh'],['Benzerleri','Lakshmi Narasimha, Mathieu Odin; Justin Ponder, desertnaturalist (CC BY), Paulo Mascaretti (CC0)'],['Akrabalar','Embla Munk Rynkebjerg; Justin Ponder, desertnaturalist, Ian Dugdale, Nicolas Olejnik, Darren Obbard, Aleksandr Tihonov, Jonathan Curley (CC BY), Paulo Mascaretti (CC0), James St. John, CC BY 2.0, Wikimedia Commons (kılıç dişli iskelet)'],['Ağaç kabuğu','John Kenrick Gibson (CC0)'],['Uydu','Copernicus Sentinel-2, 17 Mayıs 2022'],['Sesler','Kaplan ve aslan: Childsplay / Tux Paint, Stas Zytkiewicz, GPL']];
$('#kun-l').innerHTML='<h3>Fotoğraflar<br>ve sesler</h3>'+KUN.slice(1).map(k=>`<p><b>${k[0]}</b><br>${k[1]}</p>`).join('')+'<p>Adı yalnız yazılan fotoğraflar Unsplash\'tan, yanında CC yazanlar iNaturalist\'ten.</p>';
$('#kun-ac').onclick=()=>{KN.hidden=false;KN.scrollTop=0;$('#kun-k').focus({preventScroll:true})};$('#kun-k').onclick=()=>{KN.hidden=true};
$('#ileri').onclick=()=>git(hedefi(0),0);$('#geri').onclick=()=>git(hedefi(1),1);$('#bastan').onclick=()=>git(0,1);
$('#kapat').onclick=()=>{sus();parent.postMessage('kart-kapat','*')};
addEventListener('keydown',e=>{if(e.key=='Escape'){if(!KN.hidden)KN.hidden=true;else if(!MN.hidden)menuKapat();else $('#kapat').click();return}if(!MN.hidden||!KN.hidden)return;
  if(e.key=='ArrowRight'||e.key=='ArrowDown'||e.key=='PageDown'){e.preventDefault();git(hedefi(0),0)}else if((e.key=='ArrowLeft'||e.key=='ArrowUp'||e.key=='PageUp')&&(ku||cur===AK)){e.preventDefault();git(hedefi(1),1)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)sus()});

/* ---------- ölçü ve açılış ---------- */
function olc(){W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,2);CV.width=W*D;CV.height=H*D;SN.s5.k&&SN.s5.olc();SN.s6.olc();if(cur.id=='s9')SN.s9.kur();if(SN.s7.c)SN.s7.kur()}
olc();addEventListener('resize',olc);
const m=location.hash.match(/^#s(\d+)$/);if(m)ku=kis(+m[1],0,AN.length-1);
yuklen(AN[ku]);AN[ku].classList.add('acik');yer(AN[ku]);requestAnimationFrame(don);
document.fonts?.ready.then(()=>{$$('.y').forEach(e=>{delete e.dataset.o;yirt(e)})});
if(!m){setTimeout(gozat,1500);const g=setInterval(()=>{ipucu?gozat():clearInterval(g)},4600)}
window.KP={git,AN,SN,akraba:i=>akraba(SOY[i],[W*.8,H*.4]),get cur(){return cur.id},get mesgul(){return mesgul}};
})();
