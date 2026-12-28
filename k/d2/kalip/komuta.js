/* komuta: savaş. Gerçek arazi üstünde iki ordunun hatları ve okları anlar boyunca ilerler. Kendiliğinden ilerlemez: dokununca sonraki an oynar, parmak yana çekilince ileri geri sarılır.
   Veri alanları: kalip/KALIP.md, "komuta ve kabartma: veri alanları". */
'use strict';
/* arazi motoru ayrı dosyada; ilk açılışta iner */
{const yuk=()=>window.ARZ=window.ARZ||new Promise((o,x)=>{const s=document.createElement('script');s.src=KY+'arazi.js';s.onload=()=>o(AraziSahne);s.onerror=()=>x(Error('arazi.js'));document.head.append(s)});
const bilgi=(K,v)=>K.bilgi().map((p,i)=>v.bilgi[i].kam?{...p,foto:null,ek:p.ek+' arb',nu:[255,255,255],na:[255,255,255],html:'<span class="adk"></span>'+p.html}:p);
/* arazili bilgi sayfalarının sahnesi, motor inince bağlanır */
const zemin=(K,v,al,sn)=>{let B=null;const bag=async()=>{const A=await yuk();return B=B||A.bagla(K,v,al,{})};v.bilgi.forEach((b,i)=>{if(b.kam){const n='b'+i;sn[n]={yukle:async()=>(await bag())[n].yukle(),gir(){bag().then(x=>x[n].gir())},boyut(){B?.[n].boyut()},her(z,dt){B?.[n].her(z,dt)}}}});return sn};
KALIP.komuta={css:1,kunye:{n:'Sayılar yaklaşıktır.',c:'Savaş alanı gerçek yükseklik verisi ve uydu görüntüsünden çizildi. Orduların yerleri, hatları ve okları canlandırmadır.'},
 sayfalar(K,v){return[K.kapak(),{id:'komuta',ad:'Savaşı izle',foto:null,ek:'arzs kom',yer:'alt',html:`<div class="ust"></div><div class="alt"></div><span class="adk"></span><div class="acl"><h2>${v.sahne.giris}</h2><p class="ipk">Dokundukça savaş ilerler</p></div><div class="anl" aria-live="polite"><b class="trh"></b><p class="c"></p></div><div class="cet" aria-hidden="true">${v.sahne.an.map(()=>'<i></i>').join('')}</div><div class="yo" data-tut="yan" role="slider" tabindex="0" aria-label="Savaşın anları" aria-valuemin="1" aria-valuemax="${v.sahne.an.length}"></div><small class="cn">${v.sahne.not||'Hatlar ve oklar yaklaşıktır'}</small>`},...bilgi(K,v),K.soru()]},
 kur(K,v){const q=s=>$('#komuta '+s),N=v.sahne.an.length;let S=null,yaz=-1,bek=0,oy=1,p=null;
  const al=async()=>{const AraziSahne=await yuk();if(!S){S=new AraziSahne(K,v,{adim,ad:()=>q('.adk'),ust:()=>[(S.T<.6?K.kutu(q('.acl'))[1]+K.kutu(q('.acl'))[3]:104),K.kutu(q('.anl'))[1]-8]});}return S};
  const metin=i=>{if(i===yaz)return;const ilk=yaz<0;yaz=i;const e=q('.anl'),yo=q('.yo');q('.acl').classList.toggle('git',i>0);if(i>0){yo.setAttribute('aria-valuenow',i);yo.setAttribute('aria-valuetext',v.sahne.an[i-1].b+'. '+v.sahne.an[i-1].t)}$$('#komuta .cet i').forEach((x,j)=>x.classList.toggle('d',j<i));clearTimeout(metin.z);e.classList.add('git');metin.z=setTimeout(()=>{if(!i)return;const a=v.sahne.an[i-1];dal(q('.trh'),a.b);dal(q('.c'),a.t);e.classList.remove('git')},ilk||sakin?0:210)};
  function adim(s,d,dt){if(!s.A.hazir&&!s.duz)return;
   if(p){}else if(oy&&s.T<N){if(bek>0)bek-=dt;else{const h=Math.floor(s.T+1e-6)+1,hz=s.T<1?1/3.4:1/2.5;s.T=Math.min(h,s.T+dt*hz*(sakin?9:1));if(s.T>=h-1e-6){s.T=h;bek=h===1?1.6:2.0}}}
   else if(s.hd!=null){const f=s.hd-s.T;s.T+=Math.sign(f)*Math.min(Math.abs(f),dt*(sakin?9:.5));if(Math.abs(f)<.002){s.T=s.hd;s.hd=null}}
   metin(s.T<.34?0:Math.max(1,Math.min(N,Math.round(s.T))))}
  const yo=q('.yo');const git=n=>{S.hd=kis(n,1,N);oy=0};
  yo.addEventListener('pointerdown',e=>{if(e.isPrimary&&S)p={x:e.clientX,y:e.clientY,T:S.T,X:e.clientX,o:0}});
  addEventListener('pointermove',e=>{if(!p||!e.isPrimary||!S)return;const dx=e.clientX-p.x;if(!p.o){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-p.y))return;p.o=1;p.x=e.clientX;return}p.hz=e.clientX-p.X;p.X=e.clientX;S.T=kis(p.T-(e.clientX-p.x)/(K.M.W*.55),.35,N)});
  const bit=e=>{if(!p||!e.isPrimary)return;const o=p;p=null;if(o.o){const n=Math.round(S.T-(o.hz||0)*.02);git(n===Math.round(o.T)&&Math.abs(S.T-o.T)>.14?n+Math.sign(S.T-o.T):n);return}if(e.type!=='pointerup'||Math.hypot(e.clientX-o.x,e.clientY-o.y)>12)return;const x=(e.clientX-K.M.K.getBoundingClientRect().left)/K.M.W;git(Math.round(S.T)+(x<.3?-1:1))};
  addEventListener('pointerup',bit);addEventListener('pointercancel',bit);
  yo.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&S){e.preventDefault();e.stopPropagation();git(Math.round(S.T)+d)}});
  window.KOMUTA={get s(){return S},git(T){S.T=T;S.hd=null;oy=0}};
  return zemin(K,v,al,{komuta:{oyun:1,yukle:()=>al().then(s=>s.yukle()),boyut(){S?.boyut()},gir(){al().then(s=>{s.yukle();s.yerles($('#komuta'));if(yaz<0||s.T>=N){s.T=0;yaz=-1}s.hd=null;oy=0;metin(0)})},her(z,dt){if(S&&S.c.parentElement?.id==='komuta'){S.her(z,dt)}}}})}};}
