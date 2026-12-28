/* Özgürlük Heykeli: heykel okudukça yaşlanır. Bütün sayfalar tek tuvalde (heykel.js) çizilir; gök, zemin ve yazı renkleri de bakırdan yeşile geçer */
'use strict';
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`,H3=(r,m)=>`<div class="b"><h3>${r}</h3><p>${m}</p></div>`,P=m=>`<div class="b"><p>${m}</p></div>`;
/* tu: ortak tuvalin yeri; et: köşedeki küçük not */
const Y=(id,ad,alt,u,a,ic='',et='')=>[id,ad,{ek:'ya',html:`<div class="tu" role="img" aria-label="${alt}"></div>${ic}<div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div><small class="et">${et}<span></span></small>`}];
const ust=id=>`<canvas class="us" id="${id}" aria-hidden="true"></canvas>`;
Kur('ozgurluk','M4 17a8 8 0 0 1 16 0M12 8.500V3M8 9.800 5.500 5M16 9.800 18.500 5M4.800 13.500 1.500 11M19.200 13.500 22.500 11M3 20h18',[
Y('kapak','Özgürlük Heykeli','Özgürlük Heykeli, yeni yapıldığı günkü parlak bakır renginde','<h1>Özgürlük Heykeli</h1>',P('New York Limanı’ndaki bu anıt 93 metre, ama bakır derisi üst üste iki madenî para kadar ince. 1884’te yepyeniyken böyle parlıyordu.')+P('<strong>Sen okudukça heykel yaşlanacak ve yeşerecek.</strong>')),
Y('renk','Hep yeşil miydi?','Heykelin yüzü. Parmak sağa kaydıkça parlak bakır önce kahverengi, sonra yeşil oluyor','<h2>Hep yeşil miydi?</h2><p>Parmağını sağa kaydır, heykel 1884’ten bugüne yaşlansın.</p>','<div id="rb"><div id="rz"><b id="rs">1884</b><small>Renkler<br>canlandırma,<br>yıllar yaklaşık</small></div><p id="rm" aria-live="polite"></p></div><input id="rg" type="range" min="0" max="1000" value="0" aria-label="Heykelin yaşı: solda 1884, sağda bugün">'),
Y('neden','Neden yeşerdi?','Heykelin yüzü çok yakından. Gözlerin altından yeşil izler akıyor','<h2>Neden yeşerdi, zararlı mı?</h2>',H3('Bu renk boya değil','Bakır havayla, yağmurla ve denizin tuzuyla birleşti. Üzerinde oluşan ince yeşil tabaka metali çürütmez, altındaki bakırı korur.')+H3('Az kalsın boyanacaktı','1906’da yeşillenmeyi gören Amerikan Kongresi boya için para ayırdı. Halk karşı çıktı, mühendisler de tabakanın bakırı koruduğunu gördü. Sonunda heykelin dışı hiç boyanmadı.')),
Y('deri','Derisi ne kadar ince?','Heykelin bakır derisi saydamlaşıyor, içindeki demir iskelet görünüyor','<h2>Derisi ne kadar ince?</h2>','<div class="b"><b>2,4 mm</b><canvas id="sr" aria-hidden="true"></canvas><p>Bu şerit, bakırın yaklaşık gerçek kalınlığında. Bu kadar ince bir deri tek başına ayakta duramaz; onu içindeki demir iskelet taşır.</p></div>'+P('İskeleti, Eiffel Kulesi’nin mühendisi Gustave Eiffel tasarladı.'),ust('ik'),'İskelet temsilî. '),
Y('boy','Ne kadar büyük?','Heykelin tableti tutan eli; işaret parmağının yanında yetişkin bir insan gölgesi','','<h2>Ne kadar büyük?</h2>'+B('2,44 m','Yalnız işaret parmağı bu uzunlukta. Yanındaki gölge, 1,70 boyunda bir insan.')+P('Heykel 46 metre. Kaidesiyle birlikte meşalenin ucu yerden 93 metre yukarıda; bu, üst üste duran yaklaşık 55 insan demek.'),ust('ip')),
Y('hediye','Neden hediye edildi?','Heykelin ayakları ve kaidesi havadan; ayakların dibinde kırık bir zincir var','<h2>Neden hediye edildi?</h2><p>Fikir 1865’te kölelik karşıtı Fransız düşünür Édouard de Laboulaye’den çıktı. Amerika’nın bağımsızlığını, köleliğin kaldırılmasını ve iki halkın dostluğunu kutlamak istiyordu. Heykeli Frédéric Auguste Bartholdi tasarladı.</p>',P('Ayaklarının dibindeki kırık zincir, köleliğin ve baskının sona erdiğini anlatır.'),ust('iz')),
Y('gemi','Denizi nasıl geçti?','Bakırdan dövülmüş yerküre. Perçinlerden bir yol Fransa’daki Rouen’den New York’a uzanıyor','<h2>Denizi nasıl geçti?</h2>',P('Heykel Fransa’da yapıldı, sonra yaklaşık 350 parçaya ayrılıp 214 sandığa kondu. Isère adlı gemi Mayıs 1885’te Rouen’den yola çıktı, haziranda New York’a ulaştı.')+P('Parçalar orada yeniden birleştirildi ve heykel 28 Ekim 1886’da açıldı.'),ust('iy')+'<i class="yr" id="y0">Rouen</i><i class="yr" id="y1">New York</i><i class="yr" id="y2">İstanbul</i>','Yol temsilî. '),
Y('ruzgar','Rüzgârda sallanır mı?','Heykel rüzgârda sallanıyor, meşalesine yıldırım düşüyor','<h2>Rüzgârda sallanır mı?</h2>','<ul class="iki"><li><b>7,6 cm</b>gövde</li><li><b>12,7 cm</b>meşale</li></ul>'+P('Evet. Saatte 80 kilometre hızla esen rüzgârda gövde telefonunun eni kadar, meşale neredeyse boyu kadar oynar. Heykele yılda birçok kez yıldırım da düşer.'),ust('im'),'Sallanma abartıldı. '),
Y('mesale','Meşale neden kapalı?','Heykelin meşalesi yakından; alevi altın gibi parlıyor','','<h2>Meşale neden kapalı?</h2>'+P('1916’da limandaki bir cephane deposu havaya uçtu, patlama heykelin kolunu da sarstı. O günden beri meşaleye ziyaretçi çıkmıyor.')+P('Eski meşale 1984’te indirildi, şimdi adadaki müzede. 1986’da takılan yeni meşalenin alevi 24 ayar altınla kaplı.')),
['anlam','Neyi simgeliyor?',{ek:'bel',html:'<div class="sgk"></div>'}],
['gidis','Gidilir mi?',{ek:'ya',html:`<img class="f" data-src="ozgurluk/hava.avif" alt="Liberty Adası, Özgürlük Heykeli ve arkada Manhattan, havadan"><div class="yz"><div class="u"><h2>Gidilir mi?</h2></div><div class="a">${P('Evet. Heykel New York’ta, Liberty Adası’nda. Vapurlar Manhattan’ın ucundaki Battery Park’tan ve karşı kıyıdaki New Jersey’den kalkıyor.')+P('Taca çıkmak için önceden ayrı bilet ayırtmak gerekiyor. Oraya asansör yok; yerden 377 basamak tırmanılıyor.')}</div></div><small class="et">Bugünkü rengi</small>`}],
['sss','Merak edilenler',{ek:'ya',html:`<img class="f" id="tb" data-src="ozgurluk/tablet.avif" alt="Heykelin tabletindeki Romen rakamlı tarih"><div class="yz"><div class="u"><h2>Merak edilenler</h2></div></div><div class="kay sss">${[['Elindeki tablette ne yazıyor?','Romen rakamlarıyla 4 Temmuz 1776. Bu, Amerika’nın bağımsızlığını ilan ettiği gün.'],['Tacındaki yedi ışın ne demek?','Genellikle yedi deniz ve yedi kıta diye yorumlanır. Işınlar, başının çevresinde bir ışık halkası gibi durur.'],['Yüzü kime ait?','Kesin bilinmiyor. En çok, heykeltıraş Bartholdi’nin annesi olduğu anlatılır, ama bunu kanıtlayan bir belge yok.'],['Yapımında ne kadar bakır kullanıldı?','Yaklaşık 28 ton. Kaynakların verdiği sayılar biraz değişiyor.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button>`}]
],{k:['Amerika Birleşik Devletleri Ulusal Park Servisi (nps.gov/stli): sık sorulanlar, ölçüler, yapılışı, Gustave Eiffel, taç ziyareti, Black Tom patlaması','American Chemical Society: “Statue of Liberty: How it became green”','copper.org: heykelin bakırı ve yeşil tabakası','History.com: heykelin rengi yıllara göre nasıl değişti','Snopes: 1906’daki boya parası ve mühendislerin yeşil tabakaya dokunmama kararı','Smithsonian Magazine ve Library of Congress: Isère, 350 parça, 214 sandık','Statue of Liberty – Ellis Island Foundation: hediyenin öyküsü','NBC News ve New York Public Library: 1916 patlaması ve meşale','Biography.com: yüzün modeli tartışması','Ulusal Park Servisi, PBS ve New Jersey eyaleti: meşale, taç ve levhanın anlamı','Statue of Liberty – Ellis Island Foundation: yedi ışın yorumunun doğrulanmadığı','The Battery Conservancy: öne atılan adım'],
n:'Renk değişiminin yılları kaynaktan kaynağa değişir; heykelin baştan aşağı yeşile dönmesi yaklaşık 1906 ile 1920 arasına konur.',
f:['Kapak: Gautam Krishnan, Unsplash','Hep yeşil miydi: Brandon Mowinkel, Unsplash','Neden yeşerdi: Cibi Chakravarthi, Unsplash','Derisi, hediye, zincir ve simgeler: Chris Leipelt, Unsplash','İşaret parmağı, tablet ve yerkürenin yeşil dokusu: Charles Nouwen, Unsplash','Rüzgâr: Manish Tulaskar, Unsplash','Meşale: Martin Zenker, Unsplash','Ada ve Manhattan: Illia Panasenko, Unsplash','Kıyı çizgileri: Natural Earth, kamu malı'],
fn:'Bütün heykel fotoğrafları gerçektir ve bugünkü yeşil hâlini gösterir. Bakır ve kahverengi hâlleri bu fotoğrafların üzerinde canlandırıldı, gökyüzü değiştirildi. Yeşilin hangi noktadan başladığı tahminîdir. İskelet, yol, insan gölgesi ve yıldırım temsilîdir.'});

/* heykelin parçaları ne anlatıyor: simge.js. Fotoğraf, 4. sayfadaki dokunun gerçek renkli bölümü */
const SG=Simge('#anlam .sgk',{h:'Heykel neyi simgeliyor?',f:'ozgurluk/butun.avif',en:1560,boy:2484,kad:[90,30,860,1540],ox:.5,oy:.16,alt:'Özgürlük Heykeli önden: sağ elinde meşale, başında ışınlı taç, sol kolunda levha',koyu:'5,48,40',guc:.8,yumusak:9,parlak:.3,isik:'#fff',yak:1.95,ken:['195,229,218',.12,0],ipucu:'Heykelin parçalarına dokun',bas:'Meşale, taç, levha ve adım. Dördünün de ayrı bir anlamı var.',parca:[
{ad:'Meşale',s:'Aydınlanmayı simgeler. Heykelin asıl adı “Dünyayı Aydınlatan Özgürlük”tür.',yol:[[[296,95],[320,88],[345,68],[368,64],[360,125],[352,148],[380,156],[377,207],[353,214],[356,245],[370,262],[372,322],[346,342],[336,370],[317,367],[310,330],[298,287],[300,245],[296,214],[273,207],[274,158],[299,149]]]},
{ad:'Taçtaki ışınlar',s:'Aklın ve aydınlanmanın ışığını anlatır. Yedi kıta ve yedi deniz yorumu yaygındır ama doğrulanmadı.',yol:[[[398,432],[410,398],[450,412],[488,374],[506,376],[522,402],[584,391],[594,400],[580,422],[642,421],[643,438],[592,446],[662,449],[658,464],[588,464],[580,484],[556,462],[510,455],[480,461],[462,502],[446,472],[392,463],[398,449],[444,450],[440,440]]]},
{ad:'Levha',s:'Yasayı simgeler. Üzerindeki Romen rakamları Amerika’nın bağımsızlık gününü gösterir.',yol:[[[737,681],[804,748],[790,802],[768,835],[742,850],[724,818],[690,842],[664,846],[664,782],[698,735],[712,700]]]},
{ad:'Öne atılan adım',s:'Özgürlüğün ileri yürüdüğünü anlatır. Sağ topuğu kalkıktır. Bu, en iyi arkadan görülür.',yol:[[[393,1290],[460,1312],[520,1292],[575,1252],[545,1205],[660,1150],[672,1290],[678,1345],[694,1400],[690,1452],[520,1462],[400,1452],[346,1432],[362,1360]]]}]});
let M;
/* yaşa göre renkler: göğün üstü, altı, koyu zemin, gökteki yazı, zemindeki yazı, vurgu */
const TM=[[0,'c98a72','edc8b6','4a180c','41130a','fff3ec','ffd0b5'],[.38,'b08b76','dfc9ba','4d2a1b','33180e','fbf2ea','f4c8a8'],[.55,'a59884','dbd2c3','45291d','2e1d13','faf3ea','f5c9a8'],[.67,'92a18d','d1dbcc','1f473b','18302a','f4f9f1','fbc6a4'],[.8,'82ab98','cbdfd3','12443a','0f3129','f0faf4','ffc3a0'],[1,'6cb3a1','c3e5da','07443b','06382f','effcf7','ffb995']].map(a=>a.map((h,i)=>i?[0,2,4].map(k=>parseInt(h.slice(k,k+2),16)):h));
const tema=y=>{let i=1;while(i<TM.length-1&&y>TM[i][0])i++;const a=TM[i-1],b=TM[i],k=kis((y-a[0])/(b[0]-a[0]));return a.slice(1).map((c,j)=>c.map((v,n)=>lerp(v,b[j+1][n],k)))};
const lin=c=>c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),css=c=>`rgb(${c.map(Math.round)})`;
const YL=[[0,1884],[.1,1886],[.35,1900],[.42,1903],[.65,1910],[.9,1920],[.985,2026]],yil=y=>{if(y>=.985)return'bugün';let i=1;while(y>YL[i][0])i++;const a=YL[i-1],b=YL[i];return String(Math.round(lerp(a[1],b[1],(y-a[0])/(b[0]-a[0]))))};
const yaz=(s,y)=>{const T=tema(y);[['--mu',3],['--al',4],['--vu',5],['--ko',2]].forEach(([k,i])=>s.style.setProperty(k,css(T[i])));return T};
const kutu=(id,q)=>{const r=$('#'+id+' '+q).getBoundingClientRect(),k=M.K.getBoundingClientRect().top;return[r.top-k,r.bottom-k]};
const ort=(asp,z,px,py)=>()=>{const h=Math.max(M.H,M.W*asp)*z,w=h/asp;return[(M.W-w)*px,(M.H-h)*py,w,h]};
const BK=[.96,.43,.235];
/* sayfa: doku, varılan yaş, fotoğrafın yeri, çizim seçenekleri */
const S={
 kapak:{a:'govde',y:0,yer:ort(1.6889,1,.35,1)},
 renk:{a:'yuz',y:0,yer(){const t=kutu('renk','.u')[1]-6,h=Math.max(M.W*1.5,M.H-t+4),w=h/1.5;return[(M.W-w)*.5,t,w,h]}},
 neden:{a:'goz',y:.58,/* yakın plan: gözler görünür, burnun altı yazının arkasında kalır */yer(){const t=kutu('neden','.a')[0],b=M.W*2.1958,h=Math.min(b*1.75,Math.max(b*1.2,(t+6)/.318)),w=h/2.1958;return[(M.W-w)*.49,0,w,h]}},
 deri:{a:'butun',y:.56,yer(){const h=Math.max(M.H*.98,M.W*1.6),w=h/1.5923;return[(M.W-w)*.4,0,w,h]},o:()=>({fon:1,rx:1,ry:rf})},
 boy:{a:'parmak',y:.61,yer(){const w=Math.min(M.W*.90,(kutu('boy','.a')[0]+6)/.80/1.6083),h=w*1.6083;return[0,0,w,h]}},
 hediye:{a:'zincir',y:.67,yer(){const W=Math.max(M.W*1.36,M.H*.62),h=W*1.8844;return[M.W*.5-.4375*W,Math.min(0,(kutu('hediye','.u')[1]*.30+kutu('hediye','.a')[0]*.70)-.785*h),W,h]},o:()=>({fon:1})},
 gemi:{a:'kure',y:.78,yer(){const s=Math.min(M.W*1.42,M.H*.76);return[M.W*.5-.5175*s,kutu('gemi','.u')[1]+8,s,s]},o:()=>({alt:1,am:BK,bulut:.35})},
 ruzgar:{a:'man',y:.82,yer(){const h=Math.max(M.H*.82,M.W*1.59),w=h/1.5;return[M.W-w,M.H*.072,w,h]},o:z=>({t:z*7+20,sal:sl,sac:sc,bulut:1.05})},
 mesale:{a:'mesale',y:1,yer:ort(1.82,1,.3,0),o:()=>({alt:al})}
};
for(const id in S)S[id].r=S[id].b=S[id].y;S.neden.y0=.46;
let rf=1,sl=0,sc=0,al=0,IS=[.35,.35],IH=null,ih=0,son=0;

/* WebGL yoksa aynı fotoğraf iki boyutlu tuvalde yaşlanır */
class Duz{constructor(c){this.c=c;this.D={}}
 yukle(ad,u){if(this.D[ad])return this.D[ad].s;const d=this.D[ad]={};return d.s=GL.yuk(u).then(i=>{const W=d.W=i.naturalWidth*2/3,Hh=d.H=i.naturalHeight*2/3,w=d.w=300,h=d.h=Math.round(300*Hh/W),k=d.k=document.createElement('canvas');k.width=w;k.height=h;const x=d.x=k.getContext('2d',{willReadFrequently:true}),al=(a,b,c,e)=>{x.drawImage(i,a,b,c,e,0,0,w,h);return x.getImageData(0,0,w,h).data};d.T=al(0,Hh,W/2,Hh/2);d.S=al(W/2,Hh,W/2,Hh/2);d.C=al(0,0,W,Hh);d.i=i;d.t=1}).catch(()=>{delete this.D[ad]})}
 sil(){}
 ciz(o){const d=this.D[o.ad];if(!d?.t)return 0;const c=this.c,x=c.getContext('2d'),e=c.width/M.W,[X,Y,w,h]=o.yer.map(v=>v*e),T=tema(o.yas),g=x.createLinearGradient(0,0,0,c.height),A=kis((o.yas-.34)/.62)*1.4-.02,kr=kis(o.yas/.38),m=d.x.createImageData(d.w,d.h),q=m.data;g.addColorStop(0,css(T[0]));g.addColorStop(1,css(T[1]));x.fillStyle=g;x.fillRect(0,0,c.width,c.height);if(o.fon)x.drawImage(d.i,0,0,d.W,d.H,X,Y,w,h);
  for(let i=0;i<q.length;i+=4){const s=(d.S[i]/255-.5)*20,a=kis(s+.5);if(!a)continue;const t=d.T[i]/255,L=(d.C[i]*.3+d.C[i+1]*.59+d.C[i+2]*.11)/255,p=kis(Math.pow(L*1.45,1.15)),f=t>.98,gg=f?0:yum(0,.3,A-t),z=f&&o.alt?o.alt:0,k=kr*(1-z);let R0=lerp(70+190*p,30+95*p,k),G0=lerp(22+140*p,17+58*p,k),B0=lerp(12+95*p,12+40*p,k);if(z&&o.ad==='mesale'){R0=d.C[i];G0=d.C[i+1];B0=d.C[i+2]}q[i]=lerp(R0,d.C[i],gg);q[i+1]=lerp(G0,d.C[i+1],gg);q[i+2]=lerp(B0,d.C[i+2],gg);if(o.rx&&(i>>2)/d.w/d.h>o.ry){const r=.35+.65*kis(1-s/2.2);q[i]=lerp(34,214,r*r*.6);q[i+1]=lerp(15,128,r*r*.6);q[i+2]=lerp(9,92,r*r*.6)}q[i+3]=a*255}
  d.x.putImageData(m,0,0);x.imageSmoothingQuality='high';x.drawImage(d.k,X,Y,w,h);return 1}}
const TU=document.createElement('canvas');TU.className='gk';TU.setAttribute('aria-hidden','true');
let HE=new Heykel(TU);if(!HE.kur())HE=new Duz(TU);
TU.addEventListener('webglcontextlost',e=>e.preventDefault());TU.addEventListener('webglcontextrestored',()=>{HE.D={};HE.kur();const id=M?.se[M.ku].id;if(S[id])HE.yukle(S[id].a,dosya(id))});
const dosya=id=>`ozgurluk/${S[id].a}.avif`;
const ciz=(id,z)=>{const s=S[id],T=tema(s.r);return HE.ciz({ad:s.a,yas:s.r,t:M.t+8,isik:IS,g1:lin(T[0]),g2:lin(T[1]),yer:s.Y||(s.Y=s.yer()),...s.o?.(z)},M)};
const boyla=()=>{if(HE instanceof Duz)tuval(TU,M,1);else tuval(TU,M,2);for(const k in S)S[k].Y=0;for(const c of $$('.us'))tuval(c,M,2)};

/* yazının altında, sayfanın kendi renginde koyulaşan zemin: üst koyuluk, alt koyuluk */
const ZM={kapak:[0,.90],renk:[0,.88,54],neden:[.50,.93,80],deri:[0,.95,90],hediye:[.86,.93,70],gemi:[0,.92],ruzgar:[0,.94,80],mesale:[0,.92],gidis:[.0,.92]},ZC={};
for(const id in ZM){const c=ZC[id]=document.createElement('canvas');c.className='zm';c.width=4;c.setAttribute('aria-hidden','true');$('#'+id+' .yz').before(c)}
{const c=ZC.sss=document.createElement('canvas');c.className='zm';c.width=4;$('#sss .yz').before(c)}
const zemin=(tek)=>{const h=Math.round(M.H);for(const id in ZC){if(tek&&tek!==id)continue;const c=ZC[id],x=c.getContext('2d'),T=tema(S[id]?S[id].r:1),r=T[2].map(Math.round),R0=k=>`rgba(${r},${k})`;if(c.height!==h)c.height=h;else x.clearRect(0,0,4,h);
 if(id==='sss'){const g=x.createLinearGradient(0,0,0,h);[[0,.62],[.10,.36],[.22,.06],[.36,.42],[.47,.96],[1,1]].forEach(([k,v])=>g.addColorStop(k,R0(v)));x.fillStyle=g;x.fillRect(0,0,4,h);continue}
 const[ku,ka,b=100]=ZM[id];if(ku){const uy=kutu(id,'.u')[1],n=uy+90,g=x.createLinearGradient(0,0,0,n);[[0,1],[uy/n*.8,.94],[(uy+20)/n,.62],[(uy+50)/n,.22],[1,0]].forEach(([k,v])=>g.addColorStop(k,R0(v*ku)));x.fillStyle=g;x.fillRect(0,0,4,n)}
 const ay=kutu(id,'.a')[0],y0=ay-b,g=x.createLinearGradient(0,y0,0,ay+56);[[0,0],[.30,.16],[.62,.62],[1,1]].forEach(([k,v])=>g.addColorStop(k,R0(v*ka)));x.fillStyle=g;x.fillRect(0,y0,4,h-y0)}};
/* 4. sayfa: Eiffel iskeleti (temsilî). SO/SA: derinin sol ve sağ sınırı, fotoğraf enine oran; .36'dan başlayıp .02 aralıkla */
const SO=[.336,.362,.360,.362,.381,.383,.370,.357,.355,.379,.377,.365,.365,.377,.380,.383,.381,.384,.381,.385,.394,.394,.391,.370],SA=[.594,.618,.634,.643,.650,.653,.653,.653,.653,.653,.653,.649,.652,.656,.660,.664,.668,.661,.653,.650,.652,.652,.638,.642];
const KOL=[[.455,.362],[.412,.326],[.374,.292],[.350,.250],[.335,.212],[.324,.176],[.315,.142],[.315,.112]];
let IK=null;
const iskelet=()=>{{const o=M.K.getBoundingClientRect();PS=['#kapat','#menu'].map(q=>{const r=$(q).getBoundingClientRect();return[r.left+r.width/2-o.left,r.top+r.height/2-o.top]})}const[X,Y,w,h]=S.deri.yer(),e=$('#ik').width/M.W,c=IK=IK||document.createElement('canvas');c.width=$('#ik').width;c.height=$('#ik').height;const x=c.getContext('2d');x.scale(e,e);x.lineCap=x.lineJoin='round';
 const n=(a,b)=>[X+a*w,Y+b*h],hat=(P,l,r)=>{x.lineWidth=l;x.strokeStyle=r;x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...n(...p)));x.stroke()};
 const F0=.335,F1=.846,ox=f=>lerp(.496,.508,(f-F0)/(F1-F0)),yr=f=>lerp(.037,.066,(f-F0)/(F1-F0)),k=w/470;
 /* deriyi izleyen ince çubuklar ve yaylar */
 SO.forEach((s,i)=>{const f=.36+i*.02,a=SA[i],m=ox(f);x.lineWidth=.9*k;x.strokeStyle='#ffc9a84d';x.beginPath();x.moveTo(...n(s+.008,f));x.quadraticCurveTo(...n(m,f+.020),...n(a-.008,f));x.stroke();if(i%2===0){hat([[m-yr(f),f],[s+.010,f+.002]],1.1*k,'#ffd9c08c');hat([[m+yr(f),f],[a-.010,f+.002]],1.1*k,'#ffd9c08c')}});
 for(const q of[.14,.32,.68,.86])hat(SO.map((s,i)=>[lerp(s,SA[i],q),.36+i*.02+.014*Math.sin(q*Math.PI)]),.8*k,'#ffc9a840');
 /* arka ayaklar, ön ayaklar, çaprazlar */
 const N=9,B2=(f,q)=>[ox(f)+.020+q*yr(f)*.78,f-.006],O=(f,q)=>[ox(f)-.006+q*yr(f),f];
 for(const[K,l,r]of[[B2,1,'#ffcfb070'],[O,1.5,'#ffe9dc']]){for(let i=0;i<N;i++){const a=lerp(F0,F1,i/N),b=lerp(F0,F1,(i+1)/N);hat([K(a,-1),K(b,1)],l*.85*k,r);hat([K(a,1),K(b,-1)],l*.85*k,r);hat([K(b,-1),K(b,1)],l*1.15*k,r);if(!i)hat([K(a,-1),K(a,1)],l*1.15*k,r)}for(const q of[-1,1])hat([K(F0,q),K(F1,q)],l*1.75*k,r)}
 for(let i=0;i<=N;i+=3)for(const q of[-1,1]){const f=lerp(F0,F1,i/N);hat([O(f,q),B2(f,q)],1*k,'#ffcfb090')}
 /* çift sarmal merdiven */
 for(const o of[0,Math.PI]){let on=null;for(let i=0;i<=260;i++){const f=lerp(F1,.262,i/260),a=i*.235+o,p=[ox(f)+.004+Math.cos(a)*.019,f+Math.sin(a)*.0035];if(on)hat([on,p],(Math.sin(a)>0?1.5:.8)*k,Math.sin(a)>0?'#9ff0d6':'#9ff0d666');on=p}}
 /* kol: ince uzun kafes */
 const yn=KOL.map((p,i)=>{const a=KOL[Math.max(0,i-1)],b=KOL[Math.min(KOL.length-1,i+1)],dx=(b[0]-a[0])*w,dy=(b[1]-a[1])*h,l=Math.hypot(dx,dy),g=lerp(.021,.012,i/(KOL.length-1));return[[p[0]-dy/l*g,p[1]+dx/l*g*w/h],[p[0]+dy/l*g,p[1]-dx/l*g*w/h]]});
 for(const j of[0,1])hat(yn.map(q=>q[j]),1.6*k,'#ffe9dc');yn.forEach((q,i)=>{hat(q,1.1*k,'#ffe9dc');if(i){hat([yn[i-1][0],q[1]],.9*k,'#ffe9dcb0');hat([yn[i-1][1],q[0]],.9*k,'#ffe9dcb0')}});
 /* baş */
 for(const g of[.036,.020]){x.lineWidth=1.3*k;x.strokeStyle='#ffe9dcc0';x.beginPath();x.moveTo(...n(.503-g,.335));x.lineTo(...n(.503-g,.285));x.ellipse(...n(.503,.285),g*w,.040*h,0,Math.PI,Math.PI*2);x.lineTo(...n(.503+g,.335));x.stroke()}
 for(const f of[.262,.285,.31])hat([[.467,f],[.539,f]],1*k,'#ffe9dca0')};
/* iki köşe düğmesinin arkasındaki iskele ayakları suyun rengindeki hafif pusta kalır, düğmeler okunur */
let PS=[];const pus=(x,e)=>{for(const[X,Y]of PS){const R=60,g=x.createRadialGradient(X*e,Y*e,8*e,X*e,Y*e,R*e);[['0','e6'],['.4','b8'],['.72','4a'],['1','00']].forEach(([k,a])=>g.addColorStop(+k,'#b3a99c'+a));x.fillStyle=g;x.fillRect((X-R)*e,(Y-R)*e,2*R*e,2*R*e)}};
const ikCiz=()=>{const c=$('#ik'),x=c.getContext('2d'),[,Y,,h]=S.deri.Y||S.deri.yer(),e=c.width/M.W,y=Math.max(0,(Y+rf*h)*e);x.clearRect(0,0,c.width,c.height);pus(x,e);if(IK&&y<c.height)x.drawImage(IK,0,y,c.width,c.height-y,0,y,c.width,c.height-y)};
/* gerçek kalınlık: 2,4 mm ≈ 14,5 css pikseli (telefon ekranı) */
const serit=()=>{const c=$('#sr'),r=c.getBoundingClientRect(),o=2;c.width=Math.max(2,Math.round(r.width*o));c.height=29;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,29);[[0,'#ffd9bd'],[.12,'#f0a47a'],[.45,'#c96f45'],[.8,'#8c4224'],[1,'#5a2613']].forEach(([k,v])=>g.addColorStop(k,v));x.fillStyle=g;x.fillRect(0,0,c.width,29);const q=x.createLinearGradient(0,0,c.width,0);[[0,0],[.18,.55],[.30,.05],[.55,.35],[.68,0],[.9,.42],[1,0]].forEach(([k,v])=>q.addColorStop(k,`rgba(255,236,220,${v})`));x.fillStyle=q;x.fillRect(0,0,c.width,29);let s=7;for(let i=0;i<220;i++){s=(s*16807)%2147483647;const a=s/2147483647;s=(s*16807)%2147483647;x.fillStyle=i&1?'#ffffff14':'#3a120714';x.fillRect(a*c.width,s/2147483647*29,30+a*90,1)}};

/* yetişkin insan gölgesi: ayak ortası X, Y; boy B */
const insan=(x,X,Y,B,r)=>{const hb=B*.132,om=B*.118,kl=B*.505,ot=B-hb*1.13;x.save();x.translate(X,Y);x.scale(1,-1);x.fillStyle=r;
 x.beginPath();x.ellipse(0,B-hb*.5,hb*.385,hb*.5,0,0,7);x.fill();x.fillRect(-hb*.17,ot-hb*.12,hb*.34,hb*.4);
 x.beginPath();x.moveTo(-hb*.16,ot+hb*.10);x.bezierCurveTo(-om*.5,ot,-om*.95,ot-B*.004,-om*1.03,ot-B*.045);x.bezierCurveTo(-om*.86,ot-B*.14,-om*.66,ot-B*.2,-om*.76,kl-B*.012);x.lineTo(om*.76,kl-B*.012);x.bezierCurveTo(om*.66,ot-B*.2,om*.86,ot-B*.14,om*1.03,ot-B*.045);x.bezierCurveTo(om*.95,ot-B*.004,om*.5,ot,hb*.16,ot+hb*.10);x.fill();
 for(const q of[-1,1]){x.beginPath();x.moveTo(q*om*.78,kl+B*.03);x.bezierCurveTo(q*om*.86,kl*.75,q*om*.66,kl*.55,q*om*.66,kl*.45);x.bezierCurveTo(q*om*.72,kl*.3,q*om*.56,kl*.12,q*om*.54,B*.022);x.lineTo(q*om*.80,B*.004);x.lineTo(q*om*.78,0);x.lineTo(q*om*.18,0);x.lineTo(q*om*.20,B*.03);x.bezierCurveTo(q*om*.16,kl*.25,q*om*.16,kl*.42,q*om*.13,kl*.55);x.lineTo(q*om*.02,kl);x.fill();
  x.beginPath();x.moveTo(q*om*.70,ot-B*.004);x.bezierCurveTo(q*om*1.18,ot-B*.012,q*om*1.20,ot-B*.10,q*om*1.22,ot-B*.17);x.bezierCurveTo(q*om*1.30,ot-B*.26,q*om*1.32,ot-B*.31,q*om*1.30,ot-B*.385);x.bezierCurveTo(q*om*1.28,ot-B*.415,q*om*1.10,ot-B*.415,q*om*1.10,ot-B*.38);x.bezierCurveTo(q*om*1.10,ot-B*.29,q*om*1.0,ot-B*.24,q*om*.97,ot-B*.17);x.bezierCurveTo(q*om*.90,ot-B*.12,q*om*.8,ot-B*.07,q*om*.70,ot-B*.004);x.fill()}
 x.restore()};
/* parmağın boyunca kıvrılan ölçü çizgisi ve yanındaki insan; k: 0→1 çizilir */
const PR=[[.548,.404],[.604,.452],[.622,.520],[.604,.590],[.566,.682]];
const ipCiz=k=>{const c=$('#ip'),x=c.getContext('2d'),e=c.width/M.W,[X,Y,w,h]=S.boy.Y||S.boy.yer(),r=css(tema(.61)[3]),n=(a,b)=>[X+a*w,Y+b*h];x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,M.W,M.H);x.lineCap='round';x.lineJoin='round';
 const eg=t=>{const u=t*(PR.length-1),i=Math.min(PR.length-2,Math.floor(u)),f=u-i,q=j=>PR[kis(j,0,PR.length-1)],[a,b,g,d]=[q(i-1),q(i),q(i+1),q(i+2)];return[0,1].map(j=>.5*(2*b[j]+(g[j]-a[j])*f+(2*a[j]-5*b[j]+4*g[j]-d[j])*f*f+(3*b[j]-a[j]-3*g[j]+d[j])*f*f*f))};
 const L=(l,s)=>{x.lineWidth=l;x.strokeStyle=s;x.beginPath();for(let i=0;i<=40;i++){const p=n(...eg(i/40*yum(0,.7,k)));x[i?'lineTo':'moveTo'](...p)}x.stroke()};L(5,'#ffffff59');L(2.2,'#fff');for(const t of[0,1])if(t<=yum(0,.7,k)+.01){const p=n(...eg(t));x.beginPath();x.arc(...p,4.2,0,7);x.fillStyle='#fff';x.fill()}
 {const a=yum(.3,.7,k),[u,v]=n(.655,.575);if(a){x.globalAlpha=a;x.font=`700 ${Math.max(16,Math.min(19,M.W*.046))}px Bitter,serif`;x.textAlign='left';x.lineWidth=5;x.strokeStyle='#ffffffb0';x.strokeText('2,44 m',u,v);x.fillStyle=r;x.fillText('2,44 m',u,v);x.globalAlpha=1}}
 const q=yum(.45,1,k);if(q>0){const[gx,gy]=n(.985,.690),Bo=.277*h;x.globalAlpha=q;insan(x,gx,gy,Bo,r);x.fillStyle=x.strokeStyle=r;x.lineWidth=1.6;x.beginPath();x.moveTo(n(.61,0)[0],gy+1);x.lineTo(gx+Bo*.24,gy+1);x.stroke();x.font=`600 ${Math.max(14,Math.min(16,M.W*.039))}px Bitter,serif`;x.textAlign='center';x.fillText('1,70 m',gx,gy-Bo-9);x.globalAlpha=1}
 x.setTransform(1,0,0,1,0,0)};
/* zinciri gösteren iki halka */
const izCiz=(k,t)=>{const c=$('#iz'),x=c.getContext('2d'),e=c.width/M.W,[X,Y,w,h]=S.hediye.Y||S.hediye.yer(),r=css(tema(.67)[5]);x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,M.W,M.H);
 [[.178,.776,.080],[.700,.804,.074]].forEach(([a,b,g],i)=>{const q=yum(i*.25,.6+i*.25,k);if(!q)return;const X0=X+a*w,Y0=Y+b*h,G=g*w*(1.35-.35*q);x.globalAlpha=q;x.lineWidth=5;x.strokeStyle='#00000030';x.beginPath();x.ellipse(X0,Y0,G,G*.62,-.08,0,7);x.stroke();x.lineWidth=2.4;x.strokeStyle=r;x.beginPath();x.ellipse(X0,Y0,G,G*.62,-.08,0,7);x.stroke();const z=(t*.35+i*.5)%1;if(!sakin&&k>=1){x.globalAlpha=.55*(1-z);x.lineWidth=1.6;x.beginPath();x.ellipse(X0,Y0,G*(1+z*.45),G*.62*(1+z*.45),-.08,0,7);x.stroke()}});x.globalAlpha=1;x.setTransform(1,0,0,1,0,0)};
/* yerküredeki yol: büyük çember üzerinde perçinler */
const DG=Math.PI/180,izd=(e,b)=>{const a=e*DG,l=(b+27)*DG,q=37*DG;return[.5+.492*Math.cos(a)*Math.sin(l),.5-.492*(Math.cos(q)*Math.sin(a)-Math.sin(q)*Math.cos(a)*Math.cos(l))]};
const YO=(()=>{const v=(e,b)=>[Math.cos(e*DG)*Math.cos(b*DG),Math.cos(e*DG)*Math.sin(b*DG),Math.sin(e*DG)],a=v(49.44,1.10),b=v(40.69,-74.04),w=Math.acos(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]),N=22;return Array.from({length:N+1},(_,i)=>{const t=i/N,p=Math.sin((1-t)*w)/Math.sin(w),q=Math.sin(t*w)/Math.sin(w),c=a.map((m,j)=>m*p+b[j]*q);return izd(Math.asin(c[2])/DG,Math.atan2(c[1],c[0])/DG)})})();
const yrYer=()=>{const[X,Y,s]=S.gemi.Y||S.gemi.yer();[[49.44,1.10,'y0'],[40.69,-74.04,'y1'],[41.01,28.98,'y2']].forEach(([e,b,id])=>{const[a,c]=izd(e,b),n=$('#'+id);n.style.left=X+a*s+'px';n.style.top=Y+c*s+'px'})};
const iyCiz=(k,t)=>{const c=$('#iy'),x=c.getContext('2d'),e=c.width/M.W,[X,Y,s]=S.gemi.Y||S.gemi.yer();x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,M.W,M.H);const N=YO.length;
 const pr=(a,b,r,q)=>{x.globalAlpha=q;x.fillStyle='#02241d8c';x.beginPath();x.arc(a+r*.22,b+r*.42,r*1.18,0,7);x.fill();const g=x.createRadialGradient(a-r*.38,b-r*.45,r*.08,a,b,r);g.addColorStop(0,'#fff4ea');g.addColorStop(.35,'#ffc09a');g.addColorStop(.8,'#d2713f');g.addColorStop(1,'#8e3f1f');x.fillStyle=g;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.globalAlpha=1};
 YO.forEach(([a,b],i)=>{const q=kis(k*(N+2)-i);if(q<=0)return;const uc=!i||i===N-1,pa=!sakin&&k>=1?Math.max(0,1-Math.abs((t*9)%(N+16)-i)/2):0;pr(X+a*s,Y+b*s,(uc?6.4:3.9)*(1+(1-q)*.9+pa*.35),q)});
 const[a,b]=izd(41.01,28.98);pr(X+a*s,Y+b*s,4,1);x.setTransform(1,0,0,1,0,0)};
/* meşaleye düşen yıldırım */
let YD=null,yt=-9;
const yildirim=()=>{const[X,Y,w,h]=S.ruzgar.Y||S.ruzgar.yer(),hx=X+(.383+sl*.82)*w,hy=Y+.110*h,P0=[hx+M.W*(.02+.10*R()),-12],kir=(a,b,s,n)=>{let L=[a,b];for(let i=0;i<n;i++){const Q=[L[0]];for(let j=1;j<L.length;j++){const p=L[j-1],q=L[j],dx=q[0]-p[0],dy=q[1]-p[1],k=(R()-.5)*s;Q.push([(p[0]+q[0])/2-dy*k,(p[1]+q[1])/2+dx*k],q)}L=Q;s*=.92}return L},A=kir(P0,[hx,hy],.62,6);YD=[[A,1]];for(let i=0;i<4;i++){const j=Math.floor(A.length*(.12+.55*R())),p=A[j],g=(R()<.5?-1:1)*(18+46*R());YD.push([kir(p,[p[0]+g,p[1]+20+40*R()],.6,4),.45])}yt=M.t;Ses.vur(1800,.6,.10,.18,'highpass');Ses.vur(120,.7,.30,1.9,'lowpass',.10,48);Ses.vur(70,.8,.24,2.4,'lowpass',.35,36)};
const imCiz=()=>{const c=$('#im'),x=c.getContext('2d'),e=c.width/M.W,d=M.t-yt,k=d<0||d>.62?0:d<.07?1:d<.12?.25:d<.20?.95:1-yum(.20,.62,d);sc=k*k*.42;if(!k&&!c.k)return;c.k=k;x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,M.W,M.H);if(k&&YD){x.lineJoin=x.lineCap='round';for(const[L,g]of YD)for(const[l,r,q]of[[13,'#dffff2',.10],[6,'#dffff2',.28],[2.3,'#ffffff',1]]){x.globalAlpha=k*q*(g<1?.8:1);x.lineWidth=l*(g<1?.5:1);x.strokeStyle=r;x.beginPath();L.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.stroke()}x.globalAlpha=1}x.setTransform(1,0,0,1,0,0)};

/* büyük etkileşim: parmak sağa, heykel yaşlanır */
let ry=0,rh=0,rd=null,ro=0;
const CM=[[.05,'Hayır. 1884’te Paris’te yepyeniyken parlak bakır rengindeydi.'],[.24,'1886’da New York’ta açıldığında parlaklığı azalmış, kahverengiye dönmeye başlamıştı.'],[.42,'1900’e doğru heykel koyu ve mat bir kahverengi olmuştu.'],[.56,'1903’e gelindiğinde yeşillenme gözle görülüyordu.'],[.80,'1910’da heykelin yaklaşık yarısı yeşildi.'],[.975,'1920’ye doğru heykel baştan aşağı yeşile dönmüştü.'],[2,'Bakır yaklaşık 30 yılda kendi kendine yeşerdi. O günden beri bu renkte.']];
const rYaz=()=>{const s=$('#renk'),y=son=S.renk.r=ry,T=yaz(s,y);dal($('#rs'),yil(y).replace('b','B'));dal($('#rm'),CM.find(c=>y<=c[0])[1]);const g=$('#rg');if(document.activeElement!==g||!rd)g.value=Math.round(y*1000);g.style.setProperty('--o',y*100+'%');g.setAttribute('aria-valuetext',yil(y));zemin('renk');usRenk(T)};
/* kapat, liste, ileri, geri düğmeleri de sayfanın renginde */
const usRenk=(T,ac)=>{M.K.style.setProperty('--us',css(ac?T[4]:T[3]));M.K.style.setProperty('--uk',css(ac?T[4]:T[3]));M.K.style.setProperty('--uy',css(T[4]));M.K.style.setProperty('--li',css(T[2]))};
function parmak(c,f,b0,bit){let p=null;c.style.touchAction='none';c.dataset.tut='yan';c.addEventListener('pointerdown',e=>{p=[e.clientX,e.clientY,b0(),0];try{c.setPointerCapture(e.pointerId)}catch(_){}});c.addEventListener('pointermove',e=>{if(!p)return;const x=e.clientX-p[0],y=e.clientY-p[1];if(!p[3]&&Math.hypot(x,y)>7){p[3]=Math.abs(x)>Math.abs(y)?1:2;if(p[3]===1)p[0]+=Math.sign(x)*7}if(p[3]===1)f(e.clientX-p[0],p[2])});const b=()=>{if(p?.[3]===1)bit?.();p=null};c.addEventListener('pointerup',b);c.addEventListener('pointercancel',b)}
{const c=$('#renk .tu');parmak(c,(d,b)=>{rd=null;ro=1;rh=kis(b+d/(M.W*.80))},()=>{rd=null;return rh=ry});const g=$('#rg');g.oninput=()=>{rd=null;ro=1;rh=g.value/1000}}

/* geçiş: sayfa ince bir bakır levha gibi köşesinden kalkıp kıvrılır; arkasında sayfanın resmi dövülmüş kabartma olarak durur */
const FS=`uniform float ys;
vec3 cv(float a,float b){float h=a+.10*(b-.5);vec3 g=mix(vec3(1.25,1.02,.86),vec3(.40,.33,.28),smoothstep(.05,.95,h))*(.55+.8*b);vec3 k=mix(vec3(.30,.20,.15),vec3(.045,.028,.020),smoothstep(-.02,-.55,h));k=mix(k,vec3(.34,.23,.18),smoothstep(-.70,-1.05,h));return mix(k*(.6+.8*b),g,smoothstep(-.14,.20,h))+vec3(1.,.86,.72)*.55*exp(-pow((h+.02)*7.,2.));}
float L(vec2 q){vec2 k=vec2(2.1,-2.1);return dot(texture(a,(q+k.xx)/en).rgb+texture(a,(q+k.xy)/en).rgb+texture(a,(q+k.yx)/en).rgb+texture(a,(q+k.yy)/en).rgb,vec3(.0833));}
void main(){float q=smoothstep(0.,1.,p);q=mix(p,q,.72);vec2 P=v*en,O=vec2(y>0.?en.x:0.,en.y),d=normalize(vec2(y>0.?-1.:1.,-1.28));float r=en.x*.21,U=en.x*abs(d.x)+en.y*abs(d.y),c=mix(-r*.02,U+r*1.35,q),u=dot(P-O,d);vec2 w=P-O-d*u;
 float m=-1.,te=0.;vec4 s=vec4(0.);bool ar=false;
 if(u<c-r){float g=(c-r-u)/(en.x*.16);o=vec4(0.,0.,0.,.42*exp(-g*1.9)*smoothstep(0.,.06,p));return;}
 /* üstte kalan arka yüz */
 if(u<c){te=3.14159-asin(clamp((c-u)/r,0.,1.));m=c-r*te;}else{te=3.14159;m=2.*c-u-r*3.14159;}
 vec2 T=O+d*m+w;float ic=min(min(T.x,en.x-T.x),min(T.y,en.y-T.y));ar=m>=0.&&ic>=0.;
 if(ar){vec2 k=vec2(2.4,0.);float gx=L(T+k.xy)-L(T-k.xy),gy=L(T+k.yx)-L(T-k.yx);float kn=te-1.5708;vec3 n=normalize(vec3(d*(-cos(te)*0.-sin(te))*1.,0.)+vec3(0.,0.,max(-cos(te),0.)));
  vec2 dv=vec2(gur(T/en.x*26.)-.5,gur(T/en.x*26.+19.)-.5)*.16+vec2(gur(T/en.x*8.)-.5,gur(T/en.x*8.+7.)-.5)*.14;vec2 gv=vec2(gx,gy);gv/=1.+3.2*length(gv);n=normalize(n+vec3(-gv*3.4+dv,0.));
  vec3 R=reflect(vec3(0.,0.,-1.),n);float b=bul(vec2(R.x*2.2+p*1.6,R.y*2.4-p));vec3 F=mix(vec3(.96,.43,.235),vec3(.42,.20,.115),smoothstep(0.,.45,ys));vec3 e=cv(-R.y*.9+.34*R.z+.10,b)*F;
  float ka=pow(max(dot(R,normalize(vec3(-.42+p*1.1,-.42,.8))),0.),26.);float bn=dot(R.xy,-d);e+=F*(ka*2.1+1.5*exp(-pow((bn-.62)*5.5,2.))*step(0.,R.z+.3)+.7*exp(-pow((bn-.20+.3*p)*9.,2.)))+vec3(.05,.022,.012);
  float ye=smoothstep(.35,1.,ys)*smoothstep(.62,.30,bul(T/en.x*vec2(9.,4.5)+3.))*.85;e=mix(e,vec3(.085,.27,.205)*(.45+.75*max(n.z,0.)+ka*.5),ye);
  e*=mix(.62,1.,smoothstep(0.,.5,1.-abs(cos(te))*.5));float kb=smoothstep(2.6,.4,ic);e+=vec3(1.,.62,.42)*kb*.55;
  float mx=max(e.r,max(e.g,e.b)),kk=mx<.6?mx:.6+.4*(1.-exp(-(mx-.6)/.4));e*=kk/max(mx,1e-4);o=vec4(pow(e,vec3(.4545)),1.);return;}
 /* kıvrımın içi ya da düz duran eski sayfa */
 if(u<c){te=asin(clamp((c-u)/r,0.,1.));m=c-r*te;T=O+d*m+w;ic=min(min(T.x,en.x-T.x),min(T.y,en.y-T.y));if(m<0.||ic<0.){o=vec4(0.,0.,0.,.42*smoothstep(0.,.06,p));return;}o=vec4(texture(a,T/en).rgb*(1.-.55*te/1.5708),1.);return;}
 float gl=0.;{float e2=-min(m,ic);gl=.40*exp(-max(e2,0.)/(en.x*.055))*smoothstep(0.,.05,p);}
 vec3 z=texture(a,v).rgb;z+=vec3(.9,.7,.55)*.10*exp(-pow((u-c-en.x*.30)/(en.x*.10),2.))*smoothstep(0.,.2,p);o=vec4(z*(1.-gl),1.);}`;
const levha=(yon)=>{Ses.vur(900,1.1,.10,.75,'bandpass',0,2600);Ses.vur(300,3,.12,.6,'bandpass',.05,150);[212,337,561,890].forEach((f,i)=>Ses.ton(f*(yon>0?1:.94),.022/(1+i*.5),.9-i*.12,'sine',.10+i*.015,f*1.035))};

/* gezinen ışık: parmak neredeyse oraya, yoksa kendi kendine */
const isik=dt=>{const e=IH&&M.t-ih<2.4,h=e?IH:sakin?[.36,.30]:[.5+.38*Math.sin(M.t*.62),.31+.20*Math.sin(M.t*.41+1)],k=1-Math.exp(-dt*(e?7:1.5));IS=[lerp(IS[0],h[0],k),lerp(IS[1],h[1],k)]};
const etiket=id=>{const y=yil(S[id].r),e=$('#'+id+' .et span');if(e)dal(e,y==='bugün'?'Bugünkü rengi':`Rengi: ${y==='1884'?'':'yaklaşık '}${y}, canlandırma`)};
let yavas=0,EO=2,eski=0;
const sahne=(id,ek={})=>({...ek,
 async yukle(){await 0;while(!M)await bekle(5);await HE.yukle(S[id].a,dosya(id))},
 gir(){const s=S[id];$('#'+id+' .tu').append(TU);s.Y=0;s.b=s.y0!==undefined&&M.ku>=eski?s.y0:son;s.r=s.b;ek.gir?.();s.r=sakin?s.y:s.b;etiket(id);TU.style.visibility=ciz(id,0)?'':'hidden'},
 her(z,dt){const s=S[id];isik(dt);if(id!=='renk'){s.r=sakin?s.y:lerp(s.b,s.y,yum(.2,2.9,z))+(s.y<1?Math.min(.03,Math.max(0,z-5)*.002):0);son=s.r}ek.her?.(z,dt);if(id!=='renk')etiket(id);TU.style.visibility=ciz(id,z)?'':'hidden';
  /* yavaş telefonda çözünürlüğü düşür */
  if(dt>.024&&dt<.05){if(++yavas>70&&EO>1.25){yavas=0;EO-=.35;tuval(TU,M,EO)}}else yavas=Math.max(0,yavas-1)},
 boyut(){S[id].Y=0;ek.boyut?.();ciz(id,M.zm)}});
const sayfaRenk=id=>{const T=tema(S[id]?S[id].y:1);usRenk(T,/neden|hediye|sss/.test(id));if(id==='boy')M.K.style.setProperty('--uy',css(T[3]));M.K.style.setProperty('--uk',css(/neden|hediye|sss|boy|gidis/.test(id)?T[4]:T[3]))};
M=new Motor({sn:{
 kapak:sahne('kapak',{gir(){S.kapak.b=0},her(z){if(!sakin&&z<2.8&&!IH)IS=[lerp(-.5,.66,yum(.1,2.8,z)),.24]}}),
 renk:sahne('renk',{oyun:1,gir(){ry=rh=0;ro=0;rd=null;rYaz()},her(z,dt){const e=ry;if(!ro&&!sakin)rh=z<4?.90*yum(.8,3.7,z):.90-.62*yum(4.3,6,z);ry=sakin?rh:ry+(rh-ry)*(1-Math.exp(-dt*9));if(Math.abs(rh-ry)<.0006)ry=rh;if(ro)IS[0]=lerp(IS[0],.10+.80*ry,1-Math.exp(-dt*6));if(e!==ry)rYaz()},boyut(){rYaz()}}),
 neden:sahne('neden'),
 deri:sahne('deri',{gir(){rf=sakin?.02:1;iskelet();serit();ikCiz()},her(z){if(!sakin)rf=z<7?1-.98*yum(.9,4,z):.02+.52*(.5-.5*Math.cos((z-7)*.55));ikCiz()},boyut(){iskelet();serit();ikCiz()}}),
 boy:sahne('boy',{gir(){ipCiz(sakin?1:0)},her(z){const k=sakin?1:kis((z-.5)/2);if(k!==this.k)ipCiz(this.k=k)},boyut(){ipCiz(sakin?1:kis((M.zm-.5)/2))}}),
 hediye:sahne('hediye',{gir(){izCiz(sakin?1:0,0)},her(z){izCiz(sakin?1:kis((z-1)/1.4),z)}}),
 gemi:sahne('gemi',{gir(){if(!sakin&&M.ku>=eski)S.gemi.b=.36;yrYer();iyCiz(sakin?1:0,0)},her(z){iyCiz(sakin?1:kis((z-1)/2.8),z)},boyut(){yrYer();iyCiz(1,0)}}),
 ruzgar:sahne('ruzgar',{gir(){sl=sc=0;yt=-9;YD=null},her(z){if(!sakin){sl=.021*Math.sin(z*1.9)*yum(0,1.5,z)*(.72+.28*Math.sin(z*.43));if(z>1.7&&M.t-yt>7.5)yildirim()}imCiz()}}),
 anlam:SG,
 mesale:sahne('mesale',{gir(){al=sakin?1:0},her(z){al=sakin?1:yum(1.7,3.6,z)}})
},
gir(n){const id=this.se[n].id;eski=n;sayfaRenk(id);if(!S[id])son=1;const k=i=>S[this.se[i]?.id]?.a;setTimeout(()=>{if(this.ku===n)HE.sil(k(n-1),k(n),k(n+1))},1200)},
boyut(){if(M){EO=2;boyla();zemin()}},
gec:GecGL(FS,1150,levha,(g,u)=>u.ys&&g.uniform1f(u.ys,son)),
async on(){window.M=M=this;for(const s of this.se){const id=s.id,T=yaz(s,S[id]?S[id].y:1);s.style.backgroundColor=css(T[id==='sss'?2:1])}
 $('#ruzgar .tu').addEventListener('click',()=>{if(!sakin&&M.t-yt>.7)yildirim()});
 M.K.addEventListener('pointermove',e=>{const r=M.K.getBoundingClientRect();IH=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];ih=M.t});M.K.addEventListener('pointerdown',e=>{const r=M.K.getBoundingClientRect();IH=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];ih=M.t});
 await Promise.all([document.fonts.load('900 60px Coustard','ÜĞİŞğı'),document.fonts.load('500 17px Bitter','ğşİ'),document.fonts.load('700 17px Bitter','ğşİ')]).catch(()=>0);kaynakBagla(this);boyla();zemin()}});
document.fonts?.addEventListener?.('loadingdone',()=>{if(M){for(const k in S)S[k].Y=0;zemin()}});
