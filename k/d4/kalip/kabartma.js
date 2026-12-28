/* kabartma: dağ, yanardağ, krater, yeryüzü şekli. Gerçek arazi parmakla döner, iki parmakla yaklaşır; güneş gün boyu gezer.
   Veri alanları: kalip/KALIP.md, "komuta ve kabartma: veri alanları". */
'use strict';
/* arazi motoru ayrı dosyada; ilk açılışta iner */
{const yuk=()=>window.ARZ=window.ARZ||new Promise((o,x)=>{const s=document.createElement('script');s.src=KY+'arazi.js';s.onload=()=>o(AraziSahne);s.onerror=()=>x(Error('arazi.js'));document.head.append(s)});
const bilgi=(K,v)=>K.bilgi().map((p,i)=>v.bilgi[i].kam?{...p,foto:null,ek:p.ek+' arb',nu:[255,255,255],na:[255,255,255],html:'<span class="adk"></span>'+p.html}:p);
/* arazili bilgi sayfalarının sahnesi, motor inince bağlanır */
const zemin=(K,v,al,sn)=>{let B=null;const bag=async()=>{const A=await yuk();return B=B||A.bagla(K,v,al,{})};v.bilgi.forEach((b,i)=>{if(b.kam){const n='b'+i;sn[n]={yukle:async()=>(await bag())[n].yukle(),gir(){bag().then(x=>x[n].gir())},boyut(){B?.[n].boyut()},her(z,dt){B?.[n].her(z,dt)}}}});return sn};
KALIP.kabartma={css:1,kunye:{n:'Sayılar yaklaşıktır.',c:'Arazi gerçek yükseklik verisi ve uydu görüntüsünden çizildi. Güneş ışığı canlandırmadır.'},
 sayfalar(K,v){return[K.kapak(),{id:'kabartma',ad:v.sahne.baslik||'Üç boyutlu',foto:null,ek:'arzs kab y-'+(v.sahne.duzen||'alt'),yer:'alt',html:`<div class="ust"></div><div class="alt"></div><span class="adk"></span><div class="acl"><h2>${v.sahne.giris}</h2><p>${v.sahne.ipucu||'Dokundukça ilerler. Yana çekince döner, iki parmakla yaklaşır.'}</p></div><div class="anl" aria-live="polite"><b class="trh"></b><p class="c"></p></div><div class="gun" aria-hidden="true"><i></i></div><div class="yo" data-tut="yan"></div><small class="cn"><b class="st"></b> <span>${v.sahne.not||'Gerçek yükseklik verisi, canlandırma'}</span></small>`},...bilgi(K,v),K.soru()]},
 kur(K,v){const q=s=>$('#kabartma '+s),an=v.sahne.an,N=an.length;let S=null,yaz=-1,bek=0,sn=0,hz=0,top=0;const P=new Map;let p=null,cim=null;
  const al=async()=>{const AraziSahne=await yuk();if(!S)S=new AraziSahne(K,v,{salin:0,adim,ad:()=>q('.adk'),ust:()=>{const a=K.kutu(q(S.T<.4?'.acl':'.anl'));return a[1]>S.h*.4?[96,a[1]-6]:[a[1]+a[3]+4,S.h-86]}});return S};
  const metin=i=>{if(i===yaz)return;const ilk=yaz<0;yaz=i;q('.acl').classList.toggle('git',i>0);const e=q('.anl');clearTimeout(metin.z);e.classList.add('git');metin.z=setTimeout(()=>{if(!i)return;const a=an[i-1];dal(q('.trh'),a.b);dal(q('.c'),a.t);e.classList.remove('git')},ilk||sakin?0:230)};
  function adim(s,d,dt){if(!s.A.hazir&&!s.duz)return;const dok=P.size>0;top+=dt;
   if(s.hd!=null){const f=s.hd-s.T;s.T+=Math.sign(f)*Math.min(Math.abs(f),dt*(sakin?9:Math.abs(f)>.98||s.hd===1?.42:.5));if(Math.abs(f)<.002){s.T=s.hd;s.hd=null;bek=3.6}}
   /* parmağın bıraktığı dönüş yavaşlayarak sürer; kimse dokunmuyorsa arazi çok ağır döner */
   if(!dok){s.sal+=hz*dt;hz*=Math.exp(-dt*2.2);if(!sakin)s.sal+=dt*.7}
   /* gün akar: anın kendi saatinden başlar, sonda gün doğumundan batımına kadar gezer */
   const w=Math.max(0,Math.min(1,s.T-N+1));if(s.T>=N)sn+=dt;if(!sakin){const[a,b]=v.sahne.gunboyu||[5.6,19.2];const o=an[N-1].saat,u=(((o-a)/(b-a)+Math.max(0,sn-3)*.028)%1);if(s.T>=N&&sn>3)d.saat=a+(b-a)*u;else d.saat+=Math.sin(top*.25)*.10}
   const m=Math.round(d.saat*12)*5;dal(q('.st'),String(m/60|0).padStart(2,'0')+'.'+String(m%60).padStart(2,'0'));q('.gun i').style.left=kis((d.saat-4.5)/16)*100+'%';
   metin(s.T<.3?0:Math.max(1,Math.min(N,Math.round(s.T))))}
  const yo=q('.yo'),mes=()=>{const[a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  yo.addEventListener('pointerdown',e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===1)p={x:e.clientX,y:e.clientY,s:S?.sal||0,o:0,t:e.timeStamp};if(P.size===2){cim={d:mes(),k:S.yk};p&&(p.o=2)}});
  addEventListener('pointermove',e=>{const a=P.get(e.pointerId);if(!a||!S)return;const X=a.x;a.x=e.clientX;a.y=e.clientY;if(P.size===2&&cim){S.yk=kis(cim.k*cim.d/Math.max(30,mes()),.42,1.9);return}if(!p||P.size>1)return;const dx=e.clientX-p.x;if(!p.o){if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-p.y))return;p.o=1;p.x=e.clientX;p.s=S.sal;return}if(p.o===1){S.sal=p.s+(e.clientX-p.x)/K.M.W*130;const d=e.timeStamp-p.t;if(d>0)hz=lerp(hz,(a.x-X)/K.M.W*130/d*1000,.5);p.t=e.timeStamp}});
  const bit=e=>{if(!P.delete(e.pointerId))return;if(P.size<2)cim=null;if(!P.size){const o=p;p=null;if(!o)return;if(o.o!==1||e.timeStamp-o.t>90)hz=0;hz=kis(hz,-160,160);if(!o.o&&e.type==='pointerup'&&S&&Math.hypot(e.clientX-o.x,e.clientY-o.y)<12){const n=Math.floor(S.T+1e-6);S.hd=n>=N?1:n+1;if(n>=N){sn=0}}}};
  addEventListener('pointerup',bit);addEventListener('pointercancel',bit);
  yo.addEventListener('wheel',e=>{if(e.ctrlKey&&S){e.preventDefault();S.yk=kis(S.yk*Math.exp(e.deltaY*.01),.42,1.9)}},{passive:false});
  window.KABARTMA={get s(){return S},git(T){S.T=T;S.hd=null;bek=99;S.sal=0}};
  return zemin(K,v,al,{kabartma:{oyun:1,yukle:()=>al().then(s=>s.yukle()),boyut(){S?.boyut()},gir(){al().then(s=>{s.yukle();s.yerles($('#kabartma'));s.T=0;s.sal=0;s.yk=1;s.hd=null;yaz=-1;bek=1.6;sn=0;hz=0;metin(0)})},her(z,dt){if(S&&S.c.parentElement?.id==='kabartma')S.her(z,dt)}}})}};}
