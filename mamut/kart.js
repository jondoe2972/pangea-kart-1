(()=>{'use strict';
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const {yum,GW,GH}=Buz,kis=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,R=Math.random,N2=GW*GH;
const K=$('#k'),C=$('#cam'),U=$('#ust'),ux=U.getContext('2d'),SE=$$('.s'),N=SE.length,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const B=new Buz(C,{kok:'mamut/',sade:sakin});
const bekle=ms=>new Promise(o=>setTimeout(o,sakin?0:ms));
let ku=0,mesgul=1,sira=null,menu=0,SG=0,zmn=0;
const S=()=>SN[ku];

/* ---------- WebGL yoksa düz fotoğraf ---------- */
if(!B.iyi){K.classList.add('yok');setTimeout(()=>ku===0&&SN[0].coz(),2000);C.hidden=true;B.boyut();const y=$('#yedek');let s=0;
  B.foto=ad=>Promise.resolve({ad,w:1180,h:2214});B.resim=()=>Promise.resolve(null);B.oynat=(ms,f)=>{f(1);return Promise.resolve()};B.yaziDoku=()=>{};B.temel=()=>Promise.resolve();B.doku=()=>null;B.uyan=()=>{};
  const d=t=>{const dt=Math.min(.05,(t-s)/1000||0);s=t;B.t=t/1000;B.her?.(t,dt);B.adim(dt);const a=(B.iki&&B.acikM()>.5||B.gec>.5||B.deniz>.5?B.B:B.A)?.ad;if(a&&y.dataset.a!==a){y.dataset.a=a;y.src='mamut/'+a+'.webp'}y.style.filter=B.kal&&!S().bitti?`blur(${(26*(1-Math.min(1,B.acik()*4))).toFixed(1)}px)`:'';requestAnimationFrame(d)};requestAnimationFrame(d)}
else $('#yedek').hidden=true;

/* ---------- ses: buz kazıma ve kırılma, dokununca ---------- */
let AC=null,kz=null;
const ses=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!='running')AC.resume()}catch(e){}return AC};
let gb=null;const gur=()=>{if(!gb){gb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=gb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}return gb};
function kazi(h){if(!AC||AC.state!='running')return;if(!kz){const b=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();b.buffer=gur();b.loop=true;f.type='bandpass';f.frequency.value=3000;f.Q.value=1.1;g.gain.value=0;b.connect(f).connect(g).connect(AC.destination);b.start();kz={f,g}}
  const t=AC.currentTime;kz.f.frequency.setTargetAtTime(2100+h*2600,t,.04);kz.g.gain.setTargetAtTime(Math.min(.11,h*.10),t,.025);kz.g.gain.setTargetAtTime(0,t+.07,.05)}
function kir(n){if(!ses())return;const t=AC.currentTime+.01;for(let i=0;i<n;i++){const a=t+R()*R()*.7,o=AC.createOscillator(),g=AC.createGain();o.frequency.value=2200+R()*5200;g.gain.setValueAtTime(.05*(1-i/n*.6),a);g.gain.exponentialRampToValueAtTime(.0003,a+.09+R()*.3);o.connect(g).connect(AC.destination);o.start(a);o.stop(a+.45)}
  for(const s of[0,.03,.08]){const b=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();b.buffer=gur();f.type='highpass';f.frequency.value=1800;g.gain.setValueAtTime(.22,t+s);g.gain.exponentialRampToValueAtTime(.0004,t+s+.11);b.connect(f).connect(g).connect(AC.destination);b.start(t+s,R()*.5,.14)}}
['pointerup','touchend','click','keydown'].forEach(n=>addEventListener(n,ses,{passive:true}));

/* ---------- buza parmakla yazı ---------- */
const yc=document.createElement('canvas'),yx=yc.getContext('2d');
function buzaYaz(L){const o=Math.min(1.6,1024/B.H);yc.width=Math.round(B.W*o);yc.height=Math.round(B.H*o);yx.fillStyle='#000';yx.fillRect(0,0,yc.width,yc.height);yx.textBaseline='middle';
  for(const l of L){yx.font=`${l.b*o}px "Caveat Brush"`;const w=yx.measureText(l.t).width,x=l.orta?l.x*o-w/2:l.x*o,y=l.y*o,h=l.b*o*.75;l.w=w/o;
    const g=yx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,`rgb(0,${l.t0*255|0},0)`);g.addColorStop(1,`rgb(0,${l.t1*255|0},0)`);yx.globalCompositeOperation='source-over';yx.fillStyle=g;yx.fillRect(x-6,y-h,w+12,h*2);
    yx.globalCompositeOperation='lighter';yx.fillStyle='#f00';yx.fillText(l.t,x,y);yx.globalCompositeOperation='source-over'}
  B.yaziDoku(yc)}

/* ---------- yardımcılar ---------- */
const bugAc=(y0,y1,k,ust=0,ms=700)=>{const a=B.bug[3]>0?[...B.bug]:[ust,1.25,1.5,k];const b=[ust,y0,y1,k];return B.oynat(ms,p=>{const e=yum(0,1,p);B.bug=a.map((v,i)=>lerp(v,b[i],e))})};
const kisa=()=>B.H/B.W<1.82?1.3:1;let KY=0;   // fotoğrafı yukarı kaydırma payı
const it=(z,x,y,t,s=10)=>{const a=B.oran(B.A,B.oyA),k=1-z*(1-Math.exp(-t/s));B.akA=[a[0]*k,a[1]*k,a[2]+a[0]*x*(1-k),a[3]+a[1]*y*(1-k)+KY]};   // yavaşça yaklaş
const ek=(u,v)=>{const a=B.akA||B.oran(B.A,B.oyA);return[(u-a[2])/a[0]*B.W,(v-a[3])/a[1]*B.H]};
const yerles=s=>$$('[data-u]',s).forEach(e=>{const[x,y]=ek(+e.dataset.u,+e.dataset.v);e.style.left=x+'px';e.style.top=y+'px'});
const kose=(g=1)=>B.kenar(g);
const dal=(e,s)=>{if(e.textContent!==s)e.textContent=s};
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
function uBoy(){const d=Math.min(2.5,devicePixelRatio||1);U.width=B.W*d;U.height=B.H*d;ux.setTransform(d,0,0,d,0,0)}
const foto1=(ad,z,x,y,o={})=>({foto:ad,...o,gir(){B.A=this.f[0];B.oyA=o.oy;KY=(o.ky||0)*kisa();it(0,.5,.5,0);kose(o.kose??1);yerles(SE[ku]);o.bug!==0&&bugAc(...(o.bug||[.60,.80,.42]))},her(t){it(sakin?0:z,x,y,t)}});

/* ---------- sahneler ---------- */
const SN=[
{ // 0 kapak
  foto:'kapak',can:'kapak-c',sil:1,buzlu:1,
  gir(sg){B.A=this.f[0];B.canA=this.c;B.hg=1;B.hy=0;B.hk=[0,.115,1,.19];kose();B.karH=0;B.ruzH=.1;this.ac=0;this.dok=0;SE[0].classList.remove('ac');$('#kp-ip').classList.remove('git');this.t=0;this.goster(sg)},
  async goster(sg){await bekle(700);if(sg!==SG||this.dok||sakin)return;let p0=null;B.oynat(1150,p=>{if(sg!==SG||this.dok)return;const x=lerp(.16,.80,p),y=.505+Math.sin(p*5.6)*.075;if(p0)B.sil(p0[0],p0[1],x,y,.07,.8);if(R()<.13)B.damlat(x,y+.02,.006+R()*.007);p0=[x,y]})},
  dokun(){this.dok=1;this.t=0},
  coz(){if(this.ac)return;this.ac=1;$('#kp-ip').classList.add('git');SE[0].classList.add('ac');bugAc(.62,.84,.40);B.coz(1300,.5,.6)},
  her(t,dt){this.t+=dt;if(!this.ac&&(this.t>(this.dok?2.6:6.500)||B.acik()>.30||sakin))this.coz()},
  cik(){B.hg=0;B.canA=null}},
{ // 1 MÖ 2500
  foto:'ada',foto2:'gize',can:'ada-c',sil:1,
  gir(){B.A=this.f[0];B.B=this.f[1];B.canA=this.c;B.iki=1;B.m.fill(0);kose();B.karH=.35;B.ruzH=.25;bugAc(.60,.80,.40);this.ada()},
  ada(){this.ac=0;dal($('#ms-yaz'),'Kuzey Buz Denizi’nde Wrangel Adası. Son mamutlar burada yaşıyor.');$('#ms-ip').classList.remove('git');$('#ms-d').hidden=true},
  her(){if(!this.ac&&(B.acikM()>.12||sakin&&B.acikM()>.03)){this.ac=1;$('#ms-ip').classList.add('git');const a=B.m.slice();B.oynat(1700,p=>{for(let i=0;i<N2;i++)B.m[i]=Math.max(a[i],kis(p*1.9-B.gr[i]*.8))});B.karH=0;dal($('#ms-yaz'),'Mısır’da Büyük Piramit yeni bitmiş. Mamutlar bundan sonra en az 400 yıl daha yaşadı.');$('#ms-d').hidden=false}},
  don(){const a=B.m.slice();B.karH=.35;this.ada();this.ac=1;B.oynat(1500,p=>{for(let i=0;i<N2;i++)B.m[i]=Math.min(a[i],1.02-kis(p*1.9-B.gr[i]*.8))}).then(()=>{B.m.fill(0);this.ac=0})},
  cik(){B.iki=0;B.canA=null;B.karH=0;B.m.fill(0)}},
{ // 2 deniz yükseliyor
  foto:'deniz0',foto2:'deniz1',yuk:1,kesin:1,YL:[[17000,-110],[14000,-82],[12000,-62],[11000,-50],[10000,-37],[9000,-24],[8000,-13],[7000,-5],[6000,0],[4000,0]],
  gir(){B.A=this.f[0];B.B=this.f[1];kose(.8);bugAc(.70,.86,.40,.20);yerles(SE[2]);$('#dz-ada').classList.remove('var');this.yaz(17000)},
  yaz(y){const L=this.YL;let i=0;while(i<L.length-2&&y<L[i+1][0])i++;const m=lerp(L[i][1],L[i+1][1],kis((L[i][0]-y)/(L[i][0]-L[i+1][0])));B.deniz=kis((m+115)/125);
    const e=$('#dz-yil');dal(e,nf(Math.round(y/100)*100));e.style.setProperty('--yil',Math.round(lerp(1979,2026,yum(17000,6000,y))));$('#dz-ada').classList.toggle('var',y<=10400);
    dal($('#dz-yaz'),y>11800?'Buzul çağında deniz 110 metre aşağıdaydı. Sibirya’dan Alaska’ya yürünürdü.':y>7600?'Buzullar eridi, deniz yükseldi. Wrangel karadan koptu, birkaç mamut adada kaldı.':'En fazla sekiz mamuttan üreyen sürü 200-300 hayvana çıktı ve adada 6.000 yıl yaşadı.')},
  her(t){if(t<13||!this.bt){this.bt=t>=13;const p=sakin?1:kis((t-2)/10);this.yaz(p<.42?lerp(17000,11400,p/.42):p<.8?lerp(11400,7300,(p-.42)/.38):lerp(7300,4000,(p-.8)/.2));if(!this.bt)B.sonIs=performance.now()}},
  cik(){B.deniz=-1;this.bt=0}},
{ // 3 deri → kıl
  foto:'post',foto2:'kil',P:[.3837,.3449,.2016,.2013],
  gir(){B.A=this.f[0];B.B=this.f[1];B.yumB=1;kose(.8);this.b=0;SE[3].classList.add('oncesi');SE[3].querySelector('h2').style.opacity=0;SE[3].querySelector('.y').style.opacity=0;this.her(0)},
  her(t){const[x0,y0,w,h]=this.P,a=B.oran(B.A,B.oyA),k=B.oran(B.B,.5),e=[w*k[0],h*k[1],x0+w*k[2],y0+h*k[3]],p=sakin?1:yum(1.3,5.4,t),z=Math.pow(e[0]/a[0],p),f=(1-z)/(1-e[0]/a[0]),s=1-.05*(1-Math.exp(-Math.max(0,t-5.4)/9));
    const c=[a[0]*z,lerp(a[1],e[1],f),lerp(a[2],e[2],f),lerp(a[3],e[3],f)];c[2]+=c[0]*.5*(1-s);c[3]+=c[1]*.4*(1-s);c[0]*=s;c[1]*=s;B.akA=c;B.akB=[c[0]/w,c[1]/h,(c[2]-x0)/w,(c[3]-y0)/h];B.gec=yum(.35,.92,p);
    if(p>.86&&!this.b){this.b=1;bugAc(.55,.74,.50);SE[3].querySelector('h2').style.opacity='';SE[3].querySelector('.y').style.opacity=''}if(t<7)B.sonIs=performance.now()},
  cik(){B.yumB=0;B.gec=0;B.akB=null}},
{ // 4 −40°
  foto:'fil0',foto2:'kar',kul:1,kesin:1,yan:0,
  gir(){this.p=this.h=0;this.el=0;this.ic=B.icHarita().slice();B.karH=0;B.sabit=1;kose(.9);bugAc(.76,.88,.42,.24);$('#is-ip').classList.remove('git');this.ciz(0)},
  ciz(p){const kar=p>=.80,fa=kar?this.f[1]:this.f[0];if(B.A!==fa){B.A=fa;B.canA=kar?this.kc:null}B.kulak=kar?0:1;B.kulakO=lerp(1,.20,yum(.05,.62,p));
    B.renkA=kar?[1,1,1]:[lerp(1.06,.66,yum(.1,.7,p)),lerp(1.01,.82,yum(.1,.7,p)),lerp(.92,1.05,yum(.1,.7,p))];B.karH=yum(.38,.75,p)*.85;B.ruzH=yum(.4,.8,p)*.75;
    const c=(yum(.36,.76,p)*(1-yum(.82,1,p)))*2.25,ic=this.ic;for(let i=0;i<N2;i++){const h=Math.max(kis((c-ic[i])*1.5,0,1.15),B.kn[i]*yum(.1,.5,p));B.w[i]=h<B.g[i]-.004?Math.min(.8,B.w[i]+(B.g[i]-h)*.9):B.w[i];B.g[i]=h}
    const d=Math.round(lerp(30,-40,p)),e=$('#is-say');dal(e,(d>0?'+':d<0?'−':'')+Math.abs(d)+'°');e.style.setProperty('--yil',Math.round(lerp(2034,1979,yum(0,.75,p))));$('#is-t').style.width=`calc(${(1-p)*100}% + 8px)`;$('#is-k').style.left=(1-p)*100+'%';$('#is-c').setAttribute('aria-valuenow',d);
    dal($('#is-yaz'),p<.12?'Afrika fili. Kulağı 180 santim: sıcağı dışarı atan dev bir yelpaze.':p<.80?'Soğukta büyük kulak ısı kaybettirir. Soğudukça küçük kulak kazanır.':'Yünlü mamut. Kulağı yalnızca 30 santim, bir cetvel boyunda.')},
  her(t,dt){if(!this.el&&t<4&&!sakin)this.h=t>1?.055*Math.sin((t-1)*2.1)**2:0;if(Math.abs(this.h-this.p)>.0004){this.p+=(this.h-this.p)*Math.min(1,dt*9);if(Math.abs(this.h-this.p)<.0006)this.p=this.h;this.ciz(this.p);B.kir=1}else if(this.p>.12&&this.p<.8||B.kulak)B.sonIs=performance.now()-900},
  ayar(v){this.el=1;this.h=kis(v,0,1);$('#is-ip').classList.add('git')},
  cik(){B.kulak=0;B.renkA=[1,1,1];B.karH=0;B.canA=null;B.sabit=0}},
foto1('iskelet',.04,.5,.35,{ky:.055,bug:[.60,.80,.52,.20]}),
{ // 6 28 yıl
  foto:'alaska',buzlu:1,kesin:1,
  YOL:[[.27,.565],[.33,.53],[.29,.585],[.37,.55],[.42,.50],[.36,.52],[.47,.53],[.55,.50],[.62,.515],[.67,.49],[.60,.47],[.52,.495],[.44,.47],[.50,.43],[.60,.445],[.70,.46],[.73,.50],[.64,.54],[.55,.53],[.48,.49],[.40,.44],[.33,.47],[.42,.42],[.53,.415],[.62,.42],[.56,.385],[.50,.372],[.545,.355],[.49,.352],[.535,.368],[.526,.356]],
  gir(){B.A=this.f[0];kose(.6);B.sogu=0;bugAc(.72,.86,.45,.17);const P=this.YOL,q=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<14;k++){const t=k/14,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);q.push([f(0),f(1)])}}this.q=q;this.n=0;this.yon=1;this.bt=0;uBoy();this.yaz(0)},
  yaz(p){const y=p*28;dal($('#yl-say'),String(Math.floor(y+.001)));$('#yl-d').style.setProperty('--d',(4+p*93)+'%');
    dal($('#yl-yaz'),this.bt?'Bilim insanları bütün ömrünü tek bir dişinden okudu. 28 yılda neredeyse Dünya’yı iki kez dolaşacak kadar yürümüş.':y<3?'17.000 yıl önce Alaska’da bir erkek yavru doğdu. İlk yıllarını batıda geçirdi.':y<16?'Sürüyle birlikte büyüdü, geniş bir alanda gezdi.':y<26.4?'16 yaşına doğru sürüden ayrıldı, daha uzağa gitti.':'Son bir buçuk yılı kuzeyde, küçük bir alanda geçti. Kış sonunda açlıktan öldü.')},
  her(t){if(this.bt)return;const p=sakin?1:kis((t-1)/15),q=this.q,n=Math.floor(p*(q.length-1));B.sonIs=performance.now();
    while(this.n<=n){const a=ek(...q[Math.max(0,this.n-1)]),b=ek(...q[this.n]);B.sil(a[0]/B.W,a[1]/B.H,b[0]/B.W,b[1]/B.H,.105,.85);if(Math.abs(b[0]-a[0])>.4)this.yon=b[0]>a[0]?-1:1;this.n++}
    const f=p*(q.length-1)-n,a=q[n],b=q[Math.min(n+1,q.length-1)],[x,y]=ek(lerp(a[0],b[0],f),lerp(a[1],b[1],f));$('#yl-m').style.transform=`translate(${x}px,${y+Math.abs(Math.sin(t*9))*-1.6}px) scaleX(${this.yon})`;
    ux.clearRect(0,0,B.W,B.H);ux.lineCap=ux.lineJoin='round';for(const[w,c]of[[7,'rgba(6,30,48,.35)'],[3.4,'#d9582b']]){ux.lineWidth=w;ux.strokeStyle=c;ux.beginPath();for(let i=0;i<=n;i++){const e=ek(...q[i]);i?ux.lineTo(...e):ux.moveTo(...e)}ux.lineTo(x,y);ux.stroke()}
    if(p>=1){this.bt=1;B.coz(1500,x/B.W,y/B.H)}this.yaz(p)},
  boy(){uBoy();this.bt=0;this.n=0},cik(){ux.clearRect(0,0,B.W,B.H);B.sogu=.035}},
{ // 7 az sil, çok kazan
  sil:1,buzlu:1,foto:'misk',
  H:{misk:['Misk sığırı','Bizon','Boz ayı',1,'Mamutla aynı bozkırda otladı. Sığırdan çok koyuna ve keçiye yakındır.'],devgeyik:['Dev geyik','Sığın','Kızıl geyik',0,'Boynuzları uçtan uca 3,6 metreyi buluyordu. Sibirya’da 7.700 yıl önceye kadar yaşadı.'],saiga:['Saiga','Dağ keçisi','Ceylan',1,'Buzul çağında İngiltere’den Alaska’ya kadar yayılmıştı. Bugün Orta Asya bozkırında.'],mastodon:['Mastodon','Yünlü mamut','Dev tembel hayvan',0,'Mamuta benzer ama uzak akrabadır. Kuzey Amerika’da dal ve yaprak yerdi.'],ren:['Ren geyiği','Kızıl geyik','Sığın',1,'Gözünün dibi yazın altın sarısı, kışın mavi parlar. Böylece karanlıkta daha iyi görür.'],baykus:['Kar baykuşu','Kutup tavşanı','Kar leoparı',1,'Tundrada ağaç yoktur; yuvasını yere yapar.'],tilki:['Kutup tilkisi','Kurt','Boz ayı',1,'Çoğu kışın bembeyaz olur, yazın kahverengiye döner.'],at:['Przewalski atı','Saiga','Bizon',1,'Doğada tükenmişti. Hayvanat bahçelerindeki son atlardan üretilip bozkıra geri bırakıldı.']},
  gir(sg){const k=Object.keys(this.H);if(!this.L)this.L=['misk',...k.filter(x=>x!='misk').sort(()=>R()-.5).slice(0,4)];this.i=0;this.top=0;B.sogu=0;B.kal=2.4;SE[7].classList.remove('sonuc');this.tur()},
  async tur(){const ad=this.L[this.i],h=this.H[ad],sg=SG;this.cev=0;this.bitti=0;this.sl=0;this.p=100;B.kal=2.4;B.bug=[.27,0,0,.42];B.kn.fill(1.15);B.dm=[];
    const f=await B.foto(ad);if(sg!==SG)return;B.A=f;B.foto(this.L[this.i+1]);kose(.7);$('#oy-son').hidden=true;$('#oy-ip').classList.toggle('git',this.i>0);this.say();
    const e=$('#oy-sec');e.hidden=false;e.replaceChildren(...[h[0],h[1],h[2]].sort(()=>R()-.5).map(a=>{const b=document.createElement('button');b.className='buz';b.textContent=a;b.onclick=()=>this.sec(a);return b}))},
  say(){const e=$('#oy-puan');dal(e,String(this.p));e.style.setProperty('--yil',Math.round(lerp(1979,2040,1-this.p/100)));dal($('#oy-top'),`${this.i+1}. hayvan\nToplam ${this.top}`);$('#oy-top').style.whiteSpace='pre'},
  dokun(){$('#oy-ip').classList.add('git')},
  silindi(m){if(this.cev)return;this.sl+=m;const p=Math.max(5,Math.round(100-this.sl/(N2*1.15)/.36*100));if(p!==this.p){this.p=p;this.say()}},
  sec(a){if(this.cev)return;this.cev=1;this.bitti=1;this.dokun();const h=this.H[this.L[this.i]],d=a===h[0];if(!d)this.p=0;this.top+=this.p;this.say();$('#oy-sec').hidden=true;d?0:kir(3);B.kal=0;B.coz(sakin?1:1000,.5,.45);bugAc(.58,.76,.46,.27);
    const o=$('#oy-son'),s=o.children;s[0].textContent=h[0].toLocaleUpperCase('tr');s[0].style.fontSize=h[0].length>10?'8.200cqw':'';s[1].textContent=(d?`Bildin, ${this.p} puan. `:'Bu değildi. ')+(h[3]?'Hâlâ yaşıyor. ':'Soyu tükendi. ')+h[4];s[2].textContent=this.i<4?'Sıradaki':'Sonucu gör';s[2].onclick=()=>this.sonra();o.hidden=false;s[2].focus({preventScroll:true})},
  async sonra(){if(mesgul)return;const sg=SG;$('#oy-son').hidden=true;await B.dondur(sakin?1:480);B.w.fill(0);if(sg!==SG)return;B.sabit=0;if(++this.i<5)return this.tur();
    let r=0;try{r=+localStorage.getItem('mamut-rekor')||0;if(this.top>r)localStorage.setItem('mamut-rekor',this.top)}catch(e){}
    this.i=4;SE[7].classList.add('sonuc');this.bitti=1;const o=$('#oy-son'),s=o.children;s[0].style.fontSize='27cqw';s[0].textContent=this.top;$('#oy-puan').textContent='';$('#oy-top').textContent='';
    s[1].textContent=(this.top>r?(r?`500 üzerinden. Yeni rekor, eskisi ${r} idi.`:'500 üzerinden. Bu ilk rekorun.'):`500 üzerinden. Rekorun ${r}.`)+' Telefonu birine ver, bakalım geçebilecek mi?';s[2].textContent='Bir daha oyna';s[2].onclick=()=>{this.L=Object.keys(this.H).sort(()=>R()-.5).slice(0,5);this.gir()};B.kn.fill(1.15);bugAc(.36,.52,.30);o.hidden=false},
  cik(){B.kal=0;B.sogu=.035;this.L=null}},
foto1('jamin',.02,.6,.3,{ky:.078,bug:[.70,.80,.52,.13]}),
foto1('sac',.05,.5,.42,{bug:[.58,.72,.35]}),
{ // 10 soy ağacı
  foto:'soy',dal:1,buzlu:1,kesin:1,
  A:[['Yünlü mamut','','mamut',.68,.258,.216,.483,.192],['Asya fili','6 milyon yıl','asya',.76,.063,.437,.364,.136],['Savan fili','6,4 milyon yıl','savan',.62,.627,.434,.297,.117],['Orman fili','6,4 milyon yıl','orman',.62,.619,.599,.314,.091],['Mastodon','24-28 milyon yıl','mastodon',.40,.071,.640,.347,.119],['Dugong','60 milyon yıl','dugong',.24,.590,.748,.331,.095]],
  gir(){B.A=this.f[0];B.ym=1;B.yaz=1;B.yzt=0;B.sabit=1;B.bug=[.27,0,0,.35];const e=$('#sy');e.replaceChildren(...this.A.map(a=>{const p=document.createElement('p');p.innerHTML=`<b>${a[0]}</b>${a[1]}`;return p}));this.yer();this.bt=0;this.ho=this.A.map(()=>0)},
  yer(){this.A.forEach((a,i)=>{const[x,y]=ek(a[4]+a[6]/2,a[5]+a[7]),p=$('#sy').children[i];p.style.left=x-(i==5?B.W*.09:0)+'px';p.style.top=y-3+'px'});
    this.d=this.A.map(a=>{const c=ek(a[4]+a[6]/2,a[5]+a[7]/2+.018),q=B.oran(B.A),rx=a[6]*.60/q[0],ry=(a[7]*.5+.036)/q[1],D=new Float32Array(N2);for(let y=0,i=0;y<GH;y++)for(let x=0;x<GW;x++,i++){const u=((x+.5)/GW-c[0]/B.W)/rx,v=((y+.5)/GH-c[1]/B.H)/ry;D[i]=Math.pow(Math.abs(u)**2.6+Math.abs(v)**2.6,1/2.6)+(B.gr[i]-.5)*.22+(B.gr2[i]-.5)*.10}return D})},
  boy(){this.yer();this.bt=0},
  her(t){if(this.bt)return;B.sonIs=performance.now();const z=sakin?1:kis((t-.2)/6.2)*.86;B.yzt=z;let b=1;this.A.forEach((a,i)=>{const h=this.ho[i]=yum(a[3],a[3]+.12,z);if(h<1)b=0;$('#sy').children[i].classList.toggle('var',h>.6)});
    for(let i=0;i<N2;i++){let g=1.15;for(let j=0;j<6;j++){const h=this.ho[j];if(h>0)g=Math.min(g,1.15*yum(h*1.02-.16,h*1.12+.10,this.d[j][i]))}if(g<B.g[i]){if(B.g[i]-g>.004)B.w[i]=Math.min(.6,B.w[i]+(B.g[i]-g)*.6);B.g[i]=g}}
    if(b){this.bt=1;B.yzt=1}},
  cik(){B.ym=0;B.yaz=0;B.sabit=0;B.bug=[0,0,0,0]}},
foto1('asya',.05,.45,.45,{bug:[.60,.76,.48,.20]}),
foto1('dis',.0,.5,.4,{ky:.045,bug:[.72,.84,.30]}),
{ // 13 balon
  foto:'kopuk',foto2:'kopukbos',
  gir(){B.A=this.f[0];B.B=this.f[1];kose();this.pt=0;this.pr=null;uBoy();$('#bl-ip').classList.remove('git');dal($('#bl-yaz'),'');$('#bl-d').hidden=false;B.bug=[0,0,0,0];if(!this.im){this.im=new Image();this.im.src='mamut/kopuk.webp'}},
  patlat(e){if(this.pt)return;this.pt=1;$('#bl-ip').classList.add('git');$('#bl-d').hidden=true;kir(26);
    const c=ek(.5,.501),r=.421*B.W/B.oran(B.A)[0],q=K.getBoundingClientRect();let x=e?.clientX?e.clientX-q.left:c[0]-r*.2,y=e?.clientY?e.clientY-q.top:c[1]-r*.3;if(Math.hypot(x-c[0],y-c[1])>r*.8){x=c[0];y=c[1]}
    // kırık çizgileri dokunulan yerden kenara: halka halka parçalar
    const P=[],n=17,hk=[.0,.16,.36,.62,1],an=[...Array(n)].map((_,i)=>(i+R()*.6)/n*6.283),uc=a=>{const dx=x-c[0],dy=y-c[1],b=dx*Math.cos(a)+dy*Math.sin(a),k=dx*dx+dy*dy-r*r;return-b+Math.sqrt(Math.max(0,b*b-k))},nk=an.map(a=>{const L=uc(a);return hk.map((h,j)=>{const d=L*(j==0||j==4?h:h*(.82+R()*.36)),aa=a+(j==0||j==4?0:(R()-.5)*.16);return[x+Math.cos(aa)*d,y+Math.sin(aa)*d]})});
    for(let i=0;i<n;i++)for(let j=0;j<4;j++){const m=(i+1)%n,p=j?[nk[i][j],nk[i][j+1],nk[m][j+1],nk[m][j]]:[nk[i][0],nk[i][1],nk[m][1]],o=p.reduce((s,v)=>[s[0]+v[0]/p.length,s[1]+v[1]/p.length],[0,0]),d=Math.hypot(o[0]-x,o[1]-y)/r,a=Math.atan2(o[1]-y,o[0]-x);
      P.push({p:p.map(v=>[v[0]-o[0],v[1]-o[1]]),o,b:.28+d*.22+R()*.10,vx:Math.cos(a)*(60+R()*150)*(1.2-d*.4),vy:Math.sin(a)*(40+R()*110)-90*R(),w:(R()-.5)*6,f:(R()-.5)*9,s:R()*6})}
    this.pr=P;this.t0=null;B.oynat(260,p=>{B.gec=p>.98?1:0}).then(()=>B.gec=1);setTimeout(()=>{if(ku===13){dal($('#bl-yaz'),'Bugün yaşayan tek mamut yok. Bir şirket 2030’ların başını hedefliyor. Ama planladığı şey, genleri değiştirilmiş tüylü bir Asya fili: mamut değil, benzeri.');bugAc(.52,.72,.42)}},sakin?0:900)},
  her(t){if(!this.pr){B.sonIs=performance.now()-1000;return}const T=this.t0===null?(this.t0=t,0):t-this.t0;B.sonIs=performance.now();ux.clearRect(0,0,B.W,B.H);if(sakin||T>4.5){this.pr=null;return}const a=B.oran(this.f[0]),iw=this.im.naturalWidth||1180,ih=this.im.naturalHeight||2214;
    for(const q of this.pr){const z=Math.max(0,T-q.b),x=q.o[0]+q.vx*z,y=q.o[1]+q.vy*z+520*z*z;if(y>B.H+90)continue;const ca=Math.cos(q.w*z),sa=Math.sin(q.w*z),ez=Math.cos(q.f*z);ux.save();ux.transform(ca,sa,-sa*ez,ca*ez,x,y);ux.beginPath();q.p.forEach((v,i)=>i?ux.lineTo(...v):ux.moveTo(...v));ux.closePath();ux.save();ux.clip();ux.drawImage(this.im,-q.o[0]-a[2]/a[0]*B.W,-q.o[1]-a[3]/a[1]*B.H,B.W/a[0],B.H/a[1]);const pr=Math.max(0,Math.sin(q.f*z*1.4+q.s));ux.fillStyle=`rgba(235,247,255,${z?.10+pr*pr*.5:0})`;ux.fill();ux.restore();
      const cz=yum(0,.22,T-(q.b-.28)*.5);ux.lineWidth=1.1;ux.strokeStyle=`rgba(245,252,255,${.85*cz})`;ux.stroke();ux.restore()}},
  boy(){uBoy()},cik(){B.gec=0;this.pr=null;ux.clearRect(0,0,B.W,B.H)}},
{ // 14 son
  foto:'son',gir(){B.A=this.f[0];KY=.125*kisa();it(0,.5,.5,0);kose();B.karH=.3;B.ruzH=.1;bugAc(.66,.78,.34)},her(t){it(sakin?0:.05,.5,.55,t)},cik(){B.karH=0}}
];

/* ---------- yükleme ve geçiş ---------- */
async function yukle(i){const s=SN[i];if(!s)return;const a=[B.foto(s.L?s.L[0]:s.foto)];if(s.foto2)a.push(B.foto(s.foto2));s.f=await Promise.all(a);
  if(s.can)s.c=await B.foto(s.can,{});if(i==4){s.kc=await B.foto('kar-c',{});if(!B.tKul&&B.iyi)B.tKul=B.doku(await B.resim('kulak.webp'),{on:1,mip:1})}
  if(s.yuk&&!B.tYuk&&B.iyi)B.tYuk=B.doku(await B.resim('deniz-y.webp'),{tek:1});if(s.dal&&!B.tDal&&B.iyi)B.tDal=B.doku(await B.resim('dal.webp'),{mip:1})}
const SR=$('#sarkit');SR.innerHTML='<i></i>'.repeat(N);
function gosterge(){[...SR.children].forEach((e,i)=>e.className=i==ku?'su':i<ku?'eski':'');$('#geri').disabled=!ku;$('#ileri').setAttribute('aria-label',ku<N-1?'Sonraki: '+SE[ku+1].dataset.ad:'Başa dön')}
function kur(i){ku=i;SG++;zmn=0;KY=0;B.akA=B.akB=null;B.w.fill(0);B.m.fill(0);B.dm=[];B.gec=0;B.oyA=B.oyB=.5;B.bug=[0,0,0,0];B.sabit=0;const s=SN[i];SE.forEach((e,j)=>e.classList.toggle('acik',j==i));s.gir(SG);gosterge();try{history.replaceState(null,'','#s'+i)}catch(e){}}
async function git(i){if(!SN[i]||i===ku&&!menu)return;if(mesgul){sira=i;return}mesgul=1;const hz=yukle(i);hz.catch(()=>{});SE[ku].classList.remove('acik');
  const ad=SE[i].dataset.ad,b=Math.min(ad.length>9?.150:.215,1.62/ad.length)*B.W;
  if(!menu){buzaYaz([{t:ad,x:B.W/2,y:B.H*.44,b,orta:1,t0:.02,t1:.96}]);}
  const eski=S(),ym=B.ym;
  if(sakin){try{await hz}catch(e){}eski.cik?.();B.yaz=0;B.g.fill(1.15);kur(i);if(!SN[i].buzlu)B.g.set(B.kn);bitti();return}
  const f=B.dondur(menu?60:420);
  if(!menu){await bekle(ym?260:150);if(ym){B.ym=0}B.yaz=1;B.yzt=0;await Promise.all([f,B.oynat(430,p=>B.yzt=p*1.02)])}else{const y=B.yaz;await Promise.all([f,B.oynat(260,p=>B.yaz=y*(1-p))])}
  try{await hz}catch(e){mesgul=0;B.coz(500,.5,.5);SE[ku].classList.add('acik');B.yaz=0;return}
  eski.cik?.();B.g.fill(1.15);{const a=i&&R()<.5?1:0,b=i&&R()<.5?1:0;B.don=[a?-1:1,b?-1:1,a,b]}const s=SN[i],y0=menu?0:1;menu=0;B.yaz=s.dal?0:y0;if(!s.dal)B.oynat(560,p=>{if(ku===i&&!B.ym)B.yaz=y0*(1-yum(.1,1,p))});kur(i);
  if(!s.buzlu){if(s.kesin&&i==4){const h=B.g.slice(),k=B.g.fill(0)&&null;s.ciz(0);const son=B.g.slice();B.g.fill(1.15);const ds=s.ic;await B.oynat(900,p=>{for(let j=0;j<N2;j++)B.g[j]=Math.max(son[j],1.15-kis((p*2.2-(1.2-ds[j]))*1.5,0,1.15))});B.sabit=1}else await B.coz(820,.5,.44)}
  else{B.sabit=s.dal?1:0;await bekle(120)}
  bitti()}
function bitti(){mesgul=0;yukle(ku+1).catch(()=>{});if(sira!==null){const s=sira;sira=null;if(s!==ku)git(s)}}
const ileri=()=>git(ku<N-1?ku+1:0),geri=()=>git(ku-1);
B.her=(t,dt)=>{if(menu)return;zmn+=dt;if(!mesgul||S().buzlu||zmn<.1||ku==3)S().her?.(zmn,dt)};

/* ---------- menü: ekran donar, bölümler buza yazılır ---------- */
const LS=$('#liste');let AN=null;
SE.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.dataset.ad;b.onclick=()=>{if(i===ku)menuKapa();else{LS.hidden=true;$('#menu').setAttribute('aria-expanded','false');K.classList.remove('menude');git(i)}};LS.append(b)});
async function menuAc(){if(mesgul||menu)return;mesgul=1;menu=1;AN={g:B.g.slice(),w:B.w.slice(),sb:B.sabit,bug:B.bug,ym:B.ym,hg:B.hg};SE[ku].classList.remove('acik');U.style.opacity=0;
  const L=[...LS.children].map((b,i)=>{const s=i%8,k=i>7,x=k?B.W*.52:B.W*.07,y=lerp(B.H*.135,B.H*.80,s/7);b.style.left=x-6+'px';b.style.top=y+'px';return{t:b.textContent,x,y:y+(k?7:0),b:Math.min(33,B.W*.076),t0:.02+i*.045,t1:.02+i*.045+.25}});
  await B.dondur(sakin?1:380);B.bug=[0,0,0,0];B.ym=0;B.hg=0;buzaYaz(L);[...LS.children].forEach((b,i)=>b.style.width=L[i].w+12+'px');B.yaz=1;B.yzt=0;LS.hidden=false;$('#menu').setAttribute('aria-expanded','true');K.classList.add('menude');await B.oynat(sakin?1:760,p=>B.yzt=p*1.02);mesgul=0}
async function menuKapa(){if(mesgul||!menu)return;mesgul=1;LS.hidden=true;$('#menu').setAttribute('aria-expanded','false');K.classList.remove('menude');const a=AN;await B.oynat(sakin?1:160,p=>B.yaz=1-p);B.ym=a.ym;B.yaz=a.ym?1:0;B.hg=a.hg;B.bug=a.bug;if(a.ym)B.yzt=1;SE[ku].classList.add('acik');U.style.opacity='';
  await B.oynat(sakin?1:560,p=>{for(let i=0;i<N2;i++)B.g[i]=lerp(1.15,a.g[i],yum(B.gr[i]*.4,.6+B.gr[i]*.4,p))});B.w.set(a.w);B.sabit=a.sb;menu=0;mesgul=0;if(SN[ku].bt!==undefined&&SN[ku].dal&&!SN[ku].bt)B.yzt=0}
$('#menu').onclick=()=>menu?menuKapa():menuAc();
const kapat=()=>parent.postMessage('kart-kapat','*');$('#kapat').onclick=kapat;$('#ileri').onclick=()=>menu?menuKapa():ileri();$('#geri').onclick=geri;
$('#ms-d').onclick=()=>SN[1].don();$('#bl-d').onclick=e=>SN[13].patlat(e);$('#sn-b').onclick=()=>git(0);
const KN=$('#kunye');$('#sn-k').onclick=()=>{KN.hidden=false;KN.scrollTop=0;$('#kn-k').focus()};$('#kn-k').onclick=()=>{KN.hidden=true;$('#sn-k').focus()};

/* ---------- parmak: silinen sahnede siler, öbürlerinde sayfa çevirir ---------- */
let g=null,bosluk=-1;const nk=e=>{const r=K.getBoundingClientRect();return[(e.clientX-r.left)/B.W,(e.clientY-r.top)/B.H]};
K.addEventListener('pointerdown',e=>{if(g||menu||e.button||e.target.closest('button,a,[role=slider],#kunye'))return;const q=nk(e);g={id:e.pointerId,q,q0:q,s:S().sil&&!S().bitti?1:0,t:performance.now()};if(mesgul){g=null;return}if(g.s){S().dokun?.();const m=B.sil(...q,...q,.075,.7);S().silindi?.(m)}});
addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const q=nk(e);
  if(g.s){if(mesgul)return;const L=e.getCoalescedEvents?.()||[e];let m=0;for(const c of L.length?L:[e]){const p=nk(c);m+=B.sil(...g.q,...p,.078,.8);const d=Math.hypot(p[0]-g.q[0],(p[1]-g.q[1])*B.H/B.W);if(d>.002)kazi(kis(d*16));if(R()<d*2.2&&ku!=7)B.damlat(p[0]+(R()-.5)*.1,p[1]+.02,.006+R()*.008);g.q=p}S().silindi?.(m);S().dokun?.()}
  else if(!mesgul){const d=q[0]-g.q0[0];if(!g.y){if(Math.abs(d)<.03)return;if(Math.abs(d)<Math.abs(q[1]-g.q0[1])*1.6){g=null;return}g.y=1;g.on=B.g.slice();g.sb=B.sabit;B.sabit=1}
    g.d=d;const p=Math.min(1,Math.abs(d)*1.5),sol=d<0;for(let y=0,i=0;y<GH;y++)for(let x=0;x<GW;x++,i++){const u=sol?1-(x+.5)/GW:(x+.5)/GW;B.g[i]=Math.max(g.on[i],kis((p*1.25-u-B.gr[i]*.22)*3.4,0,1.15))}B.kir=1}});
const birak=e=>{if(!g||e.pointerId!==g.id)return;const q=g;g=null;if(!q.y)return;const h=Math.abs(q.d)/(performance.now()-q.t)*1000,i=ku+(q.d<0?1:-1);if(e.type!='pointercancel'&&(Math.abs(q.d)>.24||h>.9&&Math.abs(q.d)>.08)&&SN[i]&&!mesgul){git(i);return}
  const a=B.g.slice();B.oynat(320,p=>{for(let j=0;j<N2;j++)B.g[j]=lerp(a[j],q.on[j],p)}).then(()=>{if(!mesgul)B.sabit=q.sb})};
addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
const IC=$('#is-c');let ig=null;const iy=e=>{const r=IC.getBoundingClientRect();SN[4].ayar(1-(e.clientX-r.left)/r.width)};
IC.addEventListener('pointerdown',e=>{if(mesgul)return;ig=e.pointerId;try{IC.setPointerCapture(ig)}catch(x){}iy(e)});IC.addEventListener('pointermove',e=>{if(e.pointerId===ig)iy(e)});['pointerup','pointercancel'].forEach(n=>IC.addEventListener(n,()=>ig=null));
addEventListener('keydown',e=>{if(!KN.hidden){if(e.key=='Escape')$('#kn-k').click();return}if(e.key=='Escape'){menu?menuKapa():kapat();return}
  if(document.activeElement===IC&&/Arrow|Home|End/.test(e.key)){const s=SN[4];s.ayar(e.key=='Home'?1:e.key=='End'?0:s.h+(/Left|Down/.test(e.key)?1:-1)*.072);e.preventDefault();return}
  if(menu)return;if(e.key=='ArrowRight')ileri();else if(e.key=='ArrowLeft')geri();else if(e.key==' '&&document.activeElement===K&&S().sil){e.preventDefault();S().dokun?.();bosluk=(bosluk+1)%4;const y=.32+bosluk*.12,m=B.sil(.15,y,.85,y,.09,.9);S().silindi?.(m)}});
K.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- boyut, uyku, başlangıç ---------- */
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{B.boyut();if(!mesgul){yerles(SE[ku]);S().boy?.()}},180)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)B.uyan()});
B.kayip=k=>{if(!k){B.tKul=B.tYuk=B.tDal=B.tYazi=null;B.temel().then(()=>yukle(ku)).then(()=>{const s=S();B.A=s.f[0];B.B=s.f[1]||null;B.uyan();s.gir(SG)})}};
window.KM={B,SN,git,atla:v=>zmn=v,get ku(){return ku},get mesgul(){return mesgul}};
(async()=>{const i=Math.min(N-1,+(location.hash.match(/^#s(\d+)/)||[])[1]||0);
  await Promise.all([B.temel(),yukle(i),Promise.race([Promise.all([document.fonts.load("30px 'Caveat Brush'",'ığş'),document.fonts.load("30px 'Climate Crisis'")]),bekle(2500)]).catch(()=>{})]);
  kur(i);B.uyan();const s=SN[i];if(!s.buzlu){if(sakin)B.g.set(B.kn);else await B.coz(900,.5,.45)}if(i==4)B.sabit=1;window.hazir=1;bitti();K.focus({preventScroll:true})})();
})();
