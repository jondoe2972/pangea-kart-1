'use strict';
const gok=new Suru($('#gok'),{max:18000}),gec=new Suru($('#gecis'),{saydam:true,max:4200}),G2='guvercin/';
gok.n=gok.l=gok.hed=0;gok.gunG=1;gok.gun=[.5,.3];
/* her sayfanın göğü: sürü, renk, karanlık, güneş, tek kuş, sayaç */
const HAL={kapak:{h:1,r:.15,k:.34,g:1},gunes:{h:1,r:.1,k:0,g:1,gun:[.5,.27]},erkek:{h:.5},orman:{h:.8,r:.75,k:0,g:.9,gun:[.7,.42],y:.6},av:{h:.4},yillar:{h:1,r:.2,k:.2,g:.9,gun:[.5,.62]},son:{h:0,r:2,k:.05,g:.35,gun:[.72,.2],tek:1},martha:{h:0},an:{h:0},cevir:{h:0},donus:{h:0},soy:{h:0},benzer:{h:0},merak:{h:0},bos:{h:0,r:.55,k:0,g:1,gun:[.5,.36]}};
const ACIK=['kapak','gunes','orman','yillar','son','bos'];
const he={k:.3,r:.15,g:1,x:.5,y:.3,yy:1};let gecen=0,karar=0;
/* geçişte kaç kuş geçer: her sayfada biraz daha az */
const KUS=[1,1,.85,.7,.5,.32,.02,1/4200,1/4200,0,0,0,0,0,0];
const say=$('#say'),ne=$('#ne');let sv=3e9;
const sayac=(v,s='kuş')=>{dal(say,nf(v));dal(ne,s);sv=v};
const akit=(a,b,ms)=>oynat(ms,p=>{if(akit.id===id)sayac(Math.round(a*Math.pow(Math.max(b,1)/a,p)))});let id=0;

/* 5: yıllar */
const Y0=1813,Y1=1914,NOKTA=[[1813,3e9,1],[1857,2.6e9,.9],[1871,1.3e9,.5],[1878,4e8,.2],[1885,2e7,.06],[1893,1e4,.012],[1900,40,.0012],[1907,3,3/18000],[1910,1,0],[1914,1,0]];
const OLAY=[[1813,'Sürü üç gün boyunca geçiyor.'],[1840,'Demiryolu ve telgraf hatları kıtaya yayılıyor.'],[1857,'Ohio Senatosu raporu: “Korunmaya ihtiyacı yok, onu hiçbir şey azaltamaz.”'],[1871,'Wisconsin\'de bilinen en büyük yuva alanı: en az 135 milyon kuş.'],[1878,'Petoskey: son büyük yuvalanma, son büyük av.'],[1886,'Ormanlar sessizleşiyor. Avcılar sürü bulamıyor.'],[1900,'Yabandaki son kayıtlardan biri. Aynı yıl ilk koruma yasası çıktı, geç kaldı.'],[1907,'Bilinen üç kuş kaldı: Martha ve iki erkek.'],[1910,'Son erkek, George öldü. Martha yalnız.'],[1914,'Tek kuş.']];
let yil=Y0,yh=0,cek=null;
const ara=(y,k)=>{for(let i=1;i<NOKTA.length;i++)if(y<=NOKTA[i][0]){const a=NOKTA[i-1],b=NOKTA[i],p=(y-a[0])/(b[0]-a[0]);return k===1?a[1]*Math.pow(b[1]/a[1],p):lerp(a[2],b[2],p)}return NOKTA.at(-1)[k]};
const cv=$('#cetvel canvas'),cx=cv.getContext('2d');
function cetvel(){const w=M.W,h=96,d=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=h*d}cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);const a=13;cx.lineWidth=2;cx.lineCap='round';cx.textAlign='center';cx.font='400 17px "Abril Fatface",serif';
  for(let y=Math.max(Y0,Math.floor(yil-w/a/2-2));y<=Math.min(Y1,yil+w/a/2+2);y++){const x=w/2+(y-yil)*a,u=Math.abs(x-w/2)/(w/2),o=1-u*u*.85,b=y%10===0,n=OLAY.some(o=>o[0]===y);cx.globalAlpha=Math.max(0,o);cx.strokeStyle=cx.fillStyle=n?'#ffb08c':'#fff6e6';cx.beginPath();cx.moveTo(x,40-(1-u)*22);cx.lineTo(x,40+(b||n?20:8));cx.stroke();if(b)cx.fillText(y,x,84)}
  cx.globalAlpha=1;cx.fillStyle='#ff7a4d';cx.beginPath();cx.moveTo(w/2,6);cx.lineTo(w/2-9,-8);cx.lineTo(w/2+9,-8);cx.fill();cx.fillRect(w/2-1.5,2,3,60)}
let sonY=0,sonO=-1;
function yilKoy(y){yil=kis(y,Y0,Y1);const t=Math.round(yil);if(t!==sonY){sonY=t;dal($('#yil'),''+t);const c=$('#cetvel');c.setAttribute('aria-valuenow',t);const v=ara(t,1);sayac(v<100?v:Number(v.toPrecision(2)));let o=0;OLAY.forEach((e,i)=>{if(t>=e[0])o=i});if(o!==sonO){sonO=o;const p=$('#olay');p.textContent=OLAY[o][1];p.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350});if(o&&!sakin){Ses.vur(500,.8,.25,.35,'bandpass',0,180);Ses.ton(110,.12,.5)}}else Ses.vur(2600,3,.03,.03)}
  gok.hed=ara(yil,2);HAL.yillar.tek=yil>1908.5?1:0;HAL.yillar.r=.2+1.5*yum(1860,1914,yil)}
{const c=$('#cetvel');let p=null;c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);p=[e.clientX,e.timeStamp];yh=0;cek=1};c.onpointermove=e=>{if(!p)return;const d=-(e.clientX-p[0])/13*1.25;yh=lerp(yh,d/Math.max(.008,(e.timeStamp-p[1])/1000),.4);p=[e.clientX,e.timeStamp];yilKoy(yil+d)};c.onpointerup=c.onpointercancel=()=>{p=null;cek=2}}

/* 9: 36 kare */
const dc=$('#don canvas'),dx=dc.getContext('2d'),KR=[];let aci=0,dh=0,dt0=0,tutuk=0;
const kareler=()=>KR.length?0:Promise.all(Array.from({length:36},(_,i)=>GL.yuk(G2+'m/'+String(i).padStart(2,'0')+'.webp').then(r=>KR[i]=r,()=>0)));
function don(){const r=dc.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(!r.width)return;const W=Math.round(r.width*d),H=Math.round(r.height*d);if(dc.width!==W||dc.height!==H){dc.width=W;dc.height=H}const i=((Math.round(aci)%36)+36)%36,m=KR[i];if(!m)return;const k=Math.min(W/m.width*1.02,H/m.height),x0=(W-m.width*k)/2;dx.fillStyle='#fff';dx.fillRect(0,0,W,H);const y0=H-m.height*k;if(x0>0){dx.drawImage(m,1,0,3,m.height,0,y0,x0+2,m.height*k);dx.drawImage(m,m.width-4,0,3,m.height,W-x0-2,y0,x0+2,m.height*k)}dx.drawImage(m,x0,y0,m.width*k,m.height*k);$('#don').setAttribute('aria-valuenow',i*10)}
{const c=$('#don');let p=null;c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);p=[e.clientX,e.timeStamp];dh=0;tutuk=1};c.onpointermove=e=>{if(!p)return;const d=(e.clientX-p[0])/11;dh=lerp(dh,d/Math.max(.008,(e.timeStamp-p[1])/1000),.5);p=[e.clientX,e.timeStamp];aci+=d;don()};c.onpointerup=c.onpointercancel=()=>{p=null;tutuk=2}}


const KAYNAK=`<h3>Kaynaklar</h3><ul>
<li>Smithsonian: “The Passenger Pigeon” (sayı, hız, görünüş, yumurta)</li><li>Audubon'un anlatımı: Indiana Tarih Bürosu, Kanada Parlamento Kütüphanesi</li><li>PBS Wisconsin ve North American Birds (1871 yuva alanı)</li><li>McClung Müzesi (Petoskey 1878; dönemin tahmini)</li><li>Ohio History, Indiana Tarih Bürosu (1900 ve 1902 kayıtları; 1902'yi doğadaki son kuş sayanlar var)</li><li>Smithsonian Magazine, Smithsonian Arşivi, Atlas Obscura (Martha)</li><li>Illinois Üniversitesi 2010 (en yakın akraba)</li><li>Revive & Restore (geri getirme çalışması)</li><li>Guinness World Records, BirdLife (quelea; resmî sayım yok)</li><li>eLife, Londra Doğa Tarihi Müzesi (büyük auk, dodo)</li></ul>
<h3>Fotoğraflar</h3><ul><li>Martha, erkek güvercin, müze çekmecesi, Carolina papağanı, büyük auk: Smithsonian Ulusal Doğa Tarihi Müzesi, CC0. Martha: USNM 223979, Donald E. Hurlbert. Erkek: USNM 63994, 1873.</li><li>Halka kuyruklu güvercin: Lori Brandt Dudzik, iNaturalist, CC BY-SA</li><li>Quelea: Nigel Voaden, iNaturalist, CC BY</li><li>Nikobar güvercini: Rohit Naniwadekar, iNaturalist, CC BY</li><li>Yas kumrusu: Joseph D Kurtz, iNaturalist, CC BY</li><li>Orman: “Forest Grove”, Poly Haven, CC0; siyah beyaza çevrildi</li></ul>
<h3>Canlandırma</h3><p>Gökteki sürüler ve tek kuş bilgisayar çizimi. Yıllar sayfasındaki kuş sayısı temsilî; ara yıllarda kimse sayım yapmadı. Sesler bilgisayarda üretildi.</p>`;
/* soy ağacı */
const DAL=[['Göçmen güvercin','1914\'te bitti','martha_k',.10,1],['Halka kuyruklu güvercin','En yakın akrabası','kuyruklu_k',.29],['Yas kumrusu','Çok benzer ama daha uzak akraba','kumru_k',.48],['Dodo','Kocaman bir güvercindi. Fotoğrafı hiç çekilemedi.','',.68,1],['Nikobar güvercini','Dodonun yaşayan en yakını','nikobar_k',.87]];
function agac(){const k=$('#agac');k.textContent='';const w=M.W,h=k.clientHeight,X=w*.36+31,n=(x,y)=>`${x*w} ${y*h}`;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const yol=(x0,y0,x1,y1)=>`M${n(x0,y0)}C${n(x0+.02,y1)} ${n(x0+.03,y1)} ${n(x1,y1)}`;
  const D=[yol(.24,.195,.40,.10),yol(.24,.195,.40,.29),yol(.15,.34,.24,.195),yol(.15,.34,.40,.48),yol(.06,.55,.15,.34),yol(.06,.55,.22,.775),yol(.22,.775,.40,.68),yol(.22,.775,.40,.87),`M${n(0,.55)}L${n(.06,.55)}`];
  D.forEach((d,i)=>{const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke',i<2?'#ff9f7c':'#cfd8dc');p.setAttribute('stroke-width',i===8?7:i>3?5:3.5);p.setAttribute('stroke-linecap','round');s.append(p)});k.append(s);
  DAL.forEach(([a,b,r,y,ol])=>{const e=document.createElement('div');e.className='dal'+(ol?' ol':'');e.style.top=y*100+'%';if(r){const i=new Image;i.alt='';i.src=G2+r+'.webp';e.append(i)}else{const i=document.createElement('i');i.style.cssText='width:62px;height:62px;border-radius:50%;flex:none;border:2px dashed #cfd8dc;display:grid;place-items:center;font:400 26px "Abril Fatface"';i.textContent='?';e.append(i)}const t=document.createElement('div');t.innerHTML=`<b>${a}</b><span>${b}</span>`;e.append(t);k.append(e)})}
function icerik(){
  $('.seri').innerHTML=[['papagan','Carolina papağanı','Kuzey Amerika\'nın yerli papağanı. Sonuncusu Incas, 21 Şubat 1918\'de Martha\'yla aynı hayvanat bahçesinde öldü.',1],['auk','Büyük auk','Kuzey Atlantik\'in uçamayan kuşu. Bilinen son çift 1844\'te İzlanda\'nın bir adasında öldürüldü.',1],['quelea','Kırmızı gagalı quelea','Bugünün rekortmeni: Afrika\'da 1 ile 2 milyar arası. Göçmen güvercin bunun da üstündeydi.','52% 50%']].map(([r,a,m,p])=>`<article><img data-src="${G2+r}.webp" alt="${a}" ${p===1?'class="tam"':`style="object-position:${p}"`}><div><h3>${a}</h3><p>${m}</p></div></article>`).join('');
  $('.sss').innerHTML=[['Kaç taneydi?','Avrupalılar geldiğinde 3 ile 5 milyar arası olduğu tahmin ediliyor.'],['Göğü gerçekten kararttı mı?','Evet. Audubon 1813\'te öğle ışığının tutulmadaki gibi karardığını yazdı. Kuşlar üç gün boyunca geçti.'],['Bu kadar kuş nasıl bitti?','Tren ve telgrafla yürüyen ticari avcılık yüzünden. Ormanların kesilmesi de hızlandırdı.'],['Azalınca neden toparlanamadı?','Yuvada yalnız bir yumurta olurdu. Kalabalık yaşamaya alışmıştı, azınlıkta kalınca tutunamadı. Bu, en güçlü açıklama; hâlâ araştırılıyor.'],['Martha şimdi nerede?','Smithsonian Doğa Tarihi Müzesi\'nde saklanıyor.'],['Posta güvercini miydi?','Hayır. Yabani bir orman kuşuydu, evcil güvercinle karıştırma.']].map(([s,c])=>`<button aria-expanded="false">${s}</button><div><p>${c}</p></div>`).join('');
  $$('.sss button').forEach(b=>b.onclick=()=>{const a=b.getAttribute('aria-expanded')!=='true';$$('.sss button').forEach(x=>{x.setAttribute('aria-expanded',x===b&&a);x.nextElementSibling.classList.toggle('a',x===b&&a)})});
  $('#kaynak').innerHTML=KAYNAK;
}
function kaynakBag(){
  const ac=a=>{M.K.classList.toggle('kay-acik',a);$('#kaynak').inert=!a};$('#kay').onclick=()=>ac(1);const k0=$('#kapat').onclick;$('#kapat').onclick=()=>M.K.classList.contains('kay-acik')?ac(0):k0()}

icerik();
const M=new Motor({sn:{
  gunes:{her(t){karar=sakin?.7:.96*yum(1,4.2,t)*(1-.5*yum(8,11,t)*(.5+.5*Math.sin(t*.5)));gok.hed=.35+.65*yum(.2,4,t)},cik(){karar=0},bas(){if(!sakin){Ses.vur(120,.6,.35,4,'lowpass',.6,60)}}},
  yillar:{gir(){yilKoy(Y0);sonO=-1;yil=Y0;sonY=0;yilKoy(Y0);cek=null;yh=0},her(t,dt){if(cek!==1){if(cek===2&&Math.abs(yh)>.5){yh*=Math.exp(-dt*2.6);yilKoy(yil+yh*dt)}else if(cek===null&&!sakin&&t>1&&t<2.6)yilKoy(Y0+7*Math.sin((t-1)/1.6*Math.PI))}cetvel()},dur(){cek=3},
    tus(e){if(document.activeElement!==$('#cetvel'))return;const d={ArrowRight:1,ArrowLeft:-1,PageDown:10,PageUp:-10,Home:-200,End:200}[e.key];if(d){cek=3;yilKoy(Math.round(yil)+d);return 1}},boyut(){cv.width=0}},
  martha:{gir(){id++;sayac(1)}},
  an:{gir(){id++;sayac(1)},bas(){const k=++id;setTimeout(()=>{if(k===id){sayac(0);say.animate([{transform:'scale(1.9)',opacity:0},{transform:'none',opacity:1}],{duration:900,easing:'cubic-bezier(.2,.8,.2,1)'});Ses.ton(196,.16,2.6);Ses.ton(147,.12,3.2)}},1500)}},
  cevir:{yukle:kareler,gir(){aci=0;dh=0;tutuk=0;requestAnimationFrame(don)},her(t,dt){if(tutuk===1)return;if(!tutuk){if(sakin)return;aci=6*Math.sin(Math.min(t,3.2)/3.2*Math.PI*2)*(t<3.2)}else{if(Math.abs(dh)<.4)return;dh*=Math.exp(-dt*2.2);aci+=dh*dt}don()},boyut:()=>don(),
    tus(e){if(document.activeElement!==$('#don'))return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){tutuk=2;dh=0;aci+=d;don();return 1}}},
  soy:{gir:agac},bos:{her(t){}},
},
async gec(e,n,yon,degis){
  const E=M.se[e],N=M.se[n],k=KUS[Math.max(e,n)],K=M.K,az=k<.01;K.style.setProperty('--yon',yon);K.style.setProperty('--g','-20');E.classList.add('giden');N.classList.add('gelen');degis();
  gec.n=gec.l=gec.hed=k;gec.yon=yon;gec.kat=1;gec.ge=0;const c=$('#gecis');c.style.display=k?'block':'none';
  if(k>.3){Ses.vur(300,.7,.5,1.5,'bandpass',0,900);for(let i=0;i<16;i++)Ses.vur(700+R()*900,2,.10,.05,'bandpass',.1+i*.075+R()*.04)}else if(k)for(let i=0;i<5;i++)Ses.vur(900,2,.09,.06,'bandpass',i*.14);
  await oynat(az?1250:1500,p=>{const g=az?-14+114*yum(.1,.95,p):lerp(-45,112,yum(.0,.82,p*.98+.02));K.style.setProperty('--g',g);if(k){gec.ge=lerp(.12,1.05,p);if(k===1/4200){gec.n=gec.l=gec.hed=0;gec.tek=1;gec.renk=2;gec.tz=5.2;gec.tx=yon*lerp(-2.6,2.9,p);gec.ty=.35-.3*Math.sin(p*3);gec.yaw=yon<0?Math.PI:0}else gec.tek=0;gec.ciz(M.t,.016)}});
  c.style.display='none';E.classList.remove('giden');N.classList.remove('gelen')},
gir(n){const a=M.se[n].id,h=HAL[a];if(a!=='yillar')gok.hed=h.h;if(a!=='an'&&a!=='martha'&&a!=='yillar'){id++;sayac(a==='son'?40:n<5?3e9:n>7?0:1);if(a==='son')sayac(3)}},
her(t,dt){const a=M.se[M.ku].id,h=HAL[a],q=Math.min(1,dt*2.4);he.k+=((a==='gunes'?karar:h.k||0)-he.k)*q*2;if(h.r!==undefined)he.r+=(h.r-he.r)*q;if(h.g!==undefined)he.g+=(h.g-he.g)*q;const u=h.gun||[.5,.3];he.x+=(u[0]-he.x)*q;he.y+=(u[1]-he.y)*q;
  gok.koyu=he.k;gok.renk=he.r;gok.gunG=he.g;gok.gun=[he.x,he.y];gok.tek+=((h.tek||0)-gok.tek)*Math.min(1,dt*3);if(gok.tek<.02)gok.tek=0;
  if(gok.tek){const s=1-gok.tek;gok.tx=-3.6*s+.15*Math.sin(t*.4);gok.ty=(a==='yillar'?-.45:.25)+.12*Math.sin(t*.7);gok.tz=a==='yillar'?4.4:5}
  if(ACIK.includes(a)||M.mes)gok.ciz(t,dt)},
boyut(){const d=Math.min(2,devicePixelRatio||1);gok.boyut(this.W,this.H,d);gec.boyut(this.W,this.H,d*.8)},
on(){this.boyut();if(!gok.iyi)$('#gok').style.background='linear-gradient(#5b89a8,#e9dcc4)';kaynakBag()}
});
window.M=M;
