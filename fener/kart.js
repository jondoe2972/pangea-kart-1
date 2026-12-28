'use strict';
/* Fener Balığı: derin denizin ışıklı oltası */
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`;
const g=(ad,alt='',c='',i=0)=>`<img class="r ${c}" ${i?'src':'data-src'}="fener/${ad}.avif" alt="${alt}">`;
const E=t=>`<small class="et">${t}</small>`;
Kur('fener','M4 14c0-4 4-7 9-7 4 0 7 2.500 8 5-1 4-4 7-9 7-3 0-5-1-6-2l3-2zM13 7c0-3-2-4-5-3.500M7 3.500h.01M14 11.500h.01',[
['kapak','Fener Balığı',{html:`${g('isi','','isi',1)}${g('kapak','Ağzı açık, ince uzun dişli, başından ucu topuzlu bir olta çıkan koyu kahverengi fener balığı. 1906 tarihli bilim çizimi.','',1)}<div class="yz"><h1>Fener<br>Balığı</h1><p class="yan">Güneşin ulaşmadığı derinlikte yaşar. Başından çıkan canlı ışıkla avını kendine çağırır.</p></div>${E('Bilim çizimi, 1906')}`}],
['gel','Işığa gel',{html:`<canvas id="sahne" data-tut="yan" role="img" aria-label="Karanlık denizde tek bir küçük ışık. Parmakla gezdirilir, küçük balıklar ışığa yaklaşır, sonunda ışığın arkasındaki dev ağızlı fener balığı görünür."></canvas><img id="yedek" class="f" alt="Karanlıkta kendi ışığıyla aydınlanan, uzun dişli fener balığı" data-src="fener/yedek.avif"><div class="yz"><div id="un" aria-live="polite"><h2 id="ub"></h2><p id="us"></p></div></div><button id="bastan" class="dg yok">Baştan izle</button><small class="et">Canlandırma. Balıklar 1906 tarihli bilim çizimlerinden, oltanın ucu gerçek fotoğraftan.</small>`}],
['isik','Işığı nasıl yanıyor?',{html:`${g('isi','','isi',1)}${g('uc','Bir fener balığının oltasının ucu: topuzlarla ve ince uzantılarla kaplı bir kese','uc')}<div class="yz"><h2>Işığı nasıl yanıyor?</h2>${B('Işığı bakteriler üretir','Oltanın ucundaki küçük kesede ışık saçan bakteriler yaşar.')}${B('Onları denizden alır','Balık bu bakterilerle doğmaz. Büyürken deniz suyundan kesesine alır.')}${B('Kendisi görünmez','Bazı türlerin kapkara derisi, üstüne düşen ışığın yüzde 99’undan fazlasını yutar. Av yalnız ışığı görür.')}</div>${E('Bir olta ucu, 27 kat büyütülmüş. Bilim çizimi, 1906.')}`}],
['derin','Ne kadar derinde yaşar?',{html:`<img class="f" data-src="fener/zemin.avif" alt=""><ol class="olc" aria-hidden="true"><li style="top:10%">200 m</li><li style="top:50%">1.000 m</li></ol>${g('siyah','Kabarcıklı siyah derili, kısa oltalı, saydam yüzgeçli gerçek bir fener balığı')}<div class="yz"><h2>Ne kadar derinde yaşar?</h2><div class="al">${B('200 ile 2.000 metre arasında','Türlerin çoğu bu derinliklerde, büyük okyanuslarda yaşar. Bu ekranın dibi 2.000 metreyi gösterir.')}${B('1.000 metreden sonra güneş yok','Orada gece ile gündüz aynıdır. Tek ışığı canlılar çıkarır.')}${B('Yavruları yukarıda büyür','Yüzeye yakın beslenir, büyüyünce derine inerler.')}</div></div>${E('Meksika Körfezi’nden bir dişi')}`}],
['yutma','Büyük avı nasıl yutar?',{html:`${g('ag','Ağzı sonuna kadar açık, saydam ve kıvrık dişli gerçek bir fener balığı')}<div class="yz"><h2>Büyük avı nasıl yutar?</h2>${B('Kemikleri esner, midesi genişler','Kendisinin iki katı büyüklüğünde bir avı bile yutabilir.')}${B('Avı suyla birlikte çeker','Ağzını birden açar. İçeri akan su, balığı da sürükler.')}${B('Bunu daha yeni gördük','Bilinen ilk beslenme görüntüleri Kasım 2026’da yayımlandı. Gemide, bir akvaryumda çekildi.')}</div>${E('Gerçek fotoğraf. Dişi, Meksika Körfezi.')}`}],
['es','Erkeği ne kadar küçük?',{html:`${g('yuzu','Önden bakan bir erkek fener balığı: iki yanda iri gözler, ortada kocaman burun delikleri')}<div class="yz"><h2>Erkeği ne kadar küçük?</h2><p class="dev"><b>500.000</b><span>En uç türlerde dişi, erkekten yaklaşık bu kadar kat ağırdır.</span></p>${B('Dişiyi kokusundan bulur','Kocaman burun delikleri ve iri gözleri bunun içindir.')}${B('Bazı türlerde bir daha ayrılmaz','Erkek dişiye tutunur. Derileri kaynaşır, kan dolaşımları birleşir.')}<p class="ak">Aşağıda bir erkeğin yüzü, 10 kat büyük. 1906’da çizildiğinde ayrı bir balık sanılıyordu.</p></div>`}],
['boy','Gerçekte ne kadar büyük?',{html:`${g('boy','Kahverengi bir dişi fener balığının bütün gövdesi','dis')}${g('erkek','Dişinin yanında küçük bir erkek fener balığı','erk')}<div class="yz"><h2>Gerçekte ne kadar büyük?</h2>${B('Filmlerdeki gibi dev değil','Çoğu 30 santimetreden kısadır. En iri türün dişisi 1,2 metreye varır.')}<p class="olcu o1"><b id="cm1">8 cm</b>Bu dişi telefonunda<br>gerçek boyuna yakın.</p><p class="olcu o2"><b id="cm2">3 cm</b>Erkeği</p></div>${E('Bilim çizimleri, 1906')}`}],
['canli','İlk ne zaman görüldü?',{html:`${g('canli','Uzun oltalı, kapkara bir fener balığının yandan görünüşü')}<div class="yz"><h2>İlk canlı görüntüleri ne zaman çekildi?</h2><p class="on">Bilim onu 1837’den beri tanıyor. Ama yaşarken görmek çok yeni.</p>${B('2014','Kaliforniya açığında, 600 metrede, bir robot denizaltı 9 santimetrelik bir dişiyi filme aldı.')}${B('2016','Azorlar’da, 800 metrede, üstünde erkeğini taşıyan bir dişi çekildi.')}${B('2025','Tenerife açığında bir dişi güpegündüz yüzeye çıktı. Birkaç saat yaşayabildi.')}</div>${E('Eskiden ağlara takılan örneklerden çizilirdi. 1906.')}`}],
['balikci','Balıkçıdaki fener balığı bu mu?',{html:`${g('balikci','Beyaz tepside, geniş yassı kafalı bir fener balığı')}<div class="yz"><h2>Balıkçıdaki fener balığı bu mu?</h2>${B('Hayır, o akrabası','Tezgâhtaki fener balığı deniz dibinde, daha sığ suda yaşar. Türkiye’de iki türü vardır.')}${B('Oltası var, ışığı yok','Dibe yatar, başındaki et parçasını yem gibi oynatır. Yaklaşan balığı kapar.')}${B('Çok daha büyüktür','Boyu bir metreyi geçebilir.')}</div>${E('Vigo, İspanya, 2004')}`}],
['soru','Merak edilenler',{html:`${g('olta2','Oltası gövdesinden uzun, ince siyah bir fener balığı')}<div class="yz"><h2>Merak edilenler</h2><div class="kay sss">${[
['İnsana zarar verir mi?','Hayır. İnsanın dalamadığı derinlikte yaşar ve çoğu türü küçüktür.'],
['Hepsinin ışığı var mı?','Hayır. Işıklı olta yalnız dişilerde bulunur. Birkaç türün dişisinde de ışık yoktur.'],
['Kaç türü var?','Yaklaşık 170 türü biliniyor. Resimdeki türün oltası gövdesinden uzundur.'],
['Kaç yıl yaşar?','Kesin bilinmiyor. Canlısı çok az görüldüğü için ömrü tam ölçülemedi.'],
['Akvaryumda görebilir miyim?','Çok zor. Yüzeye çıkarılan balıklar kısa sürede ölüyor.'],
['Nemo filmindeki balık gerçek mi?','Evet, o bir fener balığı. Ama filmde gerçeğinden çok daha büyük görünür.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div><button class="i" id="kay">Kaynaklar ve görseller</button></div>${E('Bilim çizimi, 1906')}`}]
],{k:['Hendry ve ark., mBio, 2018; Baker ve ark., eLife, 2019: ışık saçan bakteriler ve denizden alınmaları','Davis ve ark., Current Biology, 2020: ışığı yutan deri','Miya ve ark., BMC Evolutionary Biology, 2010; T. W. Pietsch, Oceanic Anglerfishes: derinlik, tür sayısı, erkeklerin tanınması','NOAA Ocean Today: boy, esnek kemik ve mide, iki katı av','Paulus ve Zankl, Marine Biodiversity 56:125, 25 Kasım 2026; Live Science; Phys.org: beslenme görüntüsü (Namibya açığı, 2021 çekimi)','Washington Üniversitesi, 2018 ve 2020; Swann ve ark., Science, 2020: erkek ile dişinin kaynaşması, ağırlık farkı','FishBase; IUCN Kırmızı Liste: boylar','MBARI, 2014: Monterey Kanyonu görüntüsü','Rebikoff-Niggeler Vakfı ve Science, 2018: Azorlar görüntüsü (2016 çekimi)','BBC Wildlife ve CBS News, 2025: Tenerife','Reinhardt, 1837; WoRMS: ilk tanımlanan tür','FishBase; Ege Üniversitesi Su Ürünleri Dergisi: Türkiye’deki fener balıkları'],
 n:'“Bilinen ilk” görüntüler, yayımlayan araştırmacıların ifadesidir. Telefondaki boy, ekran yoğunluğuna göre küçük farklar gösterebilir.',
 f:['Bütün çizimler (kapak, Işığa gel, ışık, erkek, boy, ilk görüntüler, sorular): August Brauer, “Die Tiefsee-Fische”, 1906, levhalar Friedrich Wilhelm Winter. Kamu malı. Tarama: Biodiversity Heritage Library, MBLWHOI Kütüphanesi. Kâğıt rengi ve lekeleri kaldırıldı, bilgisayarla büyütülüp netleştirildi. Kapakta ışık parıltısı eklendi.','“Işığa gel” canlandırması: Yüz ve balıklar bu çizimlerden canlandırıldı, yüzün çizilmiş oltası kaldırıldı. Oltanın ucu ve sapı aşağıdaki fotoğraftan alındı. Işık, parçacıklar ve hareket bilgisayarda üretildi.','“Ne kadar derinde” ve “Büyük avı nasıl yutar” sayfaları ile oltanın ucu: Fotoğraf Danté Fenolio; Hendry ve ark., mBio, 2018. CC BY 4.0. İki fotoğraf ayrıldı, siyah zemin değiştirildi ya da karartıldı, bilgisayarla büyütülüp netleştirildi.','“Balıkçıdaki fener balığı”: “Rape”, FreeCat, Flickr. CC BY 2.0. Kırpıldı, bilgisayarla büyütüldü, alt kenarı yumuşatıldı.'],fn:'Yazı tipleri: Tagesschrift ve STIX Two Text.'});

let M;const SK=sakin,cs=$('#sahne'),ub=$('#ub'),us=$('#us'),un=$('#un'),bastan=$('#bastan');
let glv=0;try{glv=document.createElement('canvas').getContext('webgl2')?1:0}catch(e){}
if(!glv)$('#gel').classList.add('glsiz');
const SOZ=[['Burada güneş yok','Tek ışık onun. Parmağınla gezdir, karanlıkta ne var gör.'],
 ['Işık canlıları çeker','Karanlıkta parlayan şey yiyecek olabilir. Küçük balıklar bakmaya gelir.'],
 ['Işığın arkasında bir şey var','Kara derisi ışığı yutar. Önce yalnız dişleri parlar.'],
 ['Işık, onun oltasıydı','Ucundaki ışığı ağzının önünde sallar. Yaklaşan balığı bir anda içine çeker.']];
const eg=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const G={T:0,z:0,ev:-1,hazir:0,oran:0,yn:0,ya:0,x:0,y:0,vx:0,vy:0,hx:null,hy:null,id:null,yut:0,s:{av:[],isik:[0,0,0,1],yuz:[0,0,0,0,0],agiz:[0,0],taban:[0,0],em:0,sallan:0,cene:0},
 yaz(n){if(this.ev===n)return;this.ev=n;ub.textContent=SOZ[n][0];us.textContent=SOZ[n][1];un.classList.remove('gir');void un.offsetWidth;un.classList.add('gir')},
 bastan(){this.z=SK?40:0;this.yut=SK?2:0;this.hx=this.hy=null;this.vx=this.vy=0;this.ev=-1;this.yaz(SK?3:0);bastan.classList.add('yok');this.yer(0);const e=this.ev0();this.x=e[0];this.y=e[1];this.a1=null;this.a2=null},
 yer(o){const W=M.W,H=M.H,F=Math.min(W*1.36,H*.78)*(1.16-.16*o),Y=F*1054/1100,ax=W*.49,ay=H*(.655+.05*(1-o));this.F=F;const l=ax-.365*F,t=ay-.56*Y,s=this.s;s.yuz=[l+F/2+Math.sin(this.T*.31)*3,t+Y/2+Math.sin(this.T*.43)*4,F,Y,Math.sin(this.T*.27)*.008];const cx=s.yuz[0]-F/2,cy=s.yuz[1]-Y/2;s.agiz=[cx+.257*F,cy+.70*Y];s.taban=[cx+.2187*F,cy+.428*Y];this.cx=cx;this.cy=cy},
 ev0(){const o=eg(20.6,23.2,this.z),W=M.W,H=M.H;return[lerp(W*.50,this.cx+.335*this.F,o)+Math.sin(this.T*.7)*lerp(16,9,o),lerp(H*.47,this.cy+.500*this.F,o)+Math.sin(this.T*.93+1)*lerp(11,7,o)]},
 adim(dt){const s=this.s,W=M.W,H=M.H;this.T+=dt;this.z+=dt*(this.id!=null?1.15:1);const z=this.z,o=eg(20.4,23.4,z);this.yer(o);
  /* ışık: yaylı, ağır su içinde */
  const e=this.hx==null?this.ev0():[this.hx,this.hy],k=this.id!=null?46:10,c=this.id!=null?11:4.2;this.vx+=((e[0]-this.x)*k-this.vx*c)*dt;this.vy+=((e[1]-this.y)*k-this.vy*c)*dt;this.x+=this.vx*dt;this.y+=this.vy*dt;
  if(this.id==null&&this.hx!=null){this.bos+=dt;if(this.bos>2.5)this.hx=null}
  const kr=1+.05*Math.sin(this.T*3.1)+.04*Math.sin(this.T*7.3),av=eg(11.6,13.6,z);
  let gu=.92*kr*eg(-.4,1.6,z),kis_=1;const y0=19.4,q=z-y0;
  if(q>0&&q<4){gu*=q<.12?1:lerp(.20,1.12,eg(.75,2.6,q));if(q<.16)gu*=1.7}else if(q>=4)gu*=1.12;
  s.isik=[this.x,this.y,lerp(this.F*.33,this.F*.40,o),gu];s.t=this.T%600;s.kis=1;
  s.dis=Math.max(.95*av*(1-o),o);s.kara=Math.max(.014*av,o);if(q>0&&q<.5){s.kara=Math.max(s.kara,.55*Math.exp(-q*7));s.dis=1.1}
  s.sallan=Math.sin(this.T*1.7);s.cene=.007*Math.sin(this.T*1.15)-.030*eg(13,16,z)*(1-eg(-.35,-.02,q))+(q>-.35?.075*eg(-.35,.02,q)*(1-eg(.10,.34,q)):0)-(q>.1?.040*eg(.10,.34,q)*(1-eg(1.2,2.8,q)):0);
  s.em=q>-.12&&q<.9?26*eg(-.12,.10,q)*(1-eg(.15,.9,q)):0;s.sap=.30+.5*o;s.egim=kis(-this.vx*.12,-60,60);s.kal=.00039*W*(.92+.10*(1-o));
  /* gümüş balık gelir, bakar, kaçar */
  s.av=[];const lx=this.x,ly=this.y;
  if(!SK&&z>4.4&&z<12.6){const w=W*.40;if(!this.a2)this.a2={x:W*1.35,y:H*.36,v:0};const a=this.a2,kc=eg(10.6,11.1,z);const tx=lx+w*.62+10,ty=ly-6+Math.sin(this.T*1.3)*7;if(z<10.6){a.x+=(tx-a.x)*Math.min(1,dt*lerp(.75,1.5,eg(5,8,z)));a.y+=(ty-a.y)*Math.min(1,dt*1.3)}else{a.v+=dt*1500;a.x-=a.v*dt;a.y-=a.v*dt*.34}
   s.av.push({tur:1,x:a.x,y:a.y,en:w,aci:kc*.34+Math.sin(this.T*.9)*.04,ayna:1,ev:this.T*(4.5+13*kc),gen:.028+.05*kc,kar:1})}
  if(!SK&&z>10.8&&!this.yut){const w=W*.56;if(!this.a1)this.a1={x:W*1.45,y:H*.66};const a=this.a1,tx=lx+w*.5+14,ty=ly+10+Math.sin(this.T*1.1)*6;a.x+=(tx-a.x)*Math.min(1,dt*lerp(.55,1.7,eg(12,17,z)));a.y+=(ty-a.y)*Math.min(1,dt*1.2);a.ac=kis((a.y-ty)/90,-.3,.3)*.6;
   if(q>-.05){this.yut=1;this.yx=a.x;this.yy=a.y;if(M.sn[M.ku]===sn.gel){Ses.vur(90,.8,.55,.34,'lowpass',0,38);Ses.vur(700,.5,.12,.22,'bandpass',0,180);Ses.vur(2600,1.2,.10,.03,'bandpass',.17)}}
   s.av.push({tur:0,x:a.x,y:a.y,en:w,aci:a.ac+Math.sin(this.T*.8)*.03,ayna:1,ev:this.T*6,gen:.022,kar:1})}
  if(this.yut===1){const f=kis((q+.05)/.24,0,1),h=f*f;if(f>=1)this.yut=2;else{const w=W*.56*lerp(1,.30,h);s.av.push({tur:0,x:lerp(this.yx,s.agiz[0]+w*.2,h),y:lerp(this.yy,s.agiz[1],h),en:w,aci:lerp(0,-.5,h),ayna:1,ev:this.T*26,gen:.07,kar:lerp(1.2,.25,h)})}}
  this.yaz(z<4.9?0:z<12.4?1:z<20.6?2:3);if(z>25&&!SK){bastan.style.top=un.offsetTop+un.offsetHeight+14+'px';bastan.classList.remove('yok')}},
 ciz(){if(!glv||!this.hazir||!M||!M.W)return;Der.ciz(this.s)},
 boyut(){if(!M||!glv||!this.hazir)return;Der.boyut(M.W,M.H,this.oran);this.adim(0);this.ciz()}};
if(glv){let x0=0,y0=0,bx=0,by=0;const sinir=(x,y)=>[kis(x,M.W*.06,M.W*.94),kis(y,M.H*.27,M.H*.90)];
 cs.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;G.id=e.pointerId;x0=e.clientX;y0=e.clientY;bx=G.x;by=G.y;G.bos=0;try{cs.setPointerCapture(e.pointerId)}catch(h){}});
 cs.addEventListener('pointermove',e=>{if(e.pointerId!==G.id)return;const dx=e.clientX-x0,dy=e.clientY-y0;/* ışık, parmağın altında kalmasın: parmakla birlikte aynı ölçüde kayar */[G.hx,G.hy]=sinir(bx+dx*1.15,by+dy*1.15);G.bos=0});
 const bit=e=>{if(e.pointerId!==G.id)return;if(Math.hypot(e.clientX-x0,e.clientY-y0)<8){const r=cs.getBoundingClientRect();[G.hx,G.hy]=sinir(e.clientX-r.x,e.clientY-r.y-26)}G.id=null;G.bos=0};cs.addEventListener('pointerup',bit);cs.addEventListener('pointercancel',bit);bastan.onclick=()=>G.bastan()}
else{ub.textContent=SOZ[3][0];us.textContent='Derin denizde güneş yok, tek ışık onun. Oltasının ucunu ağzının önünde sallar, yaklaşan balığı içine çeker.'}

/* ---- geçiş: yeni sayfa esnek bir mide gibi eskisini yutar; eski sayfa derinin altında kabarır, sonra erir */
let yd=null,ydN=-1;
const gecis=GecGL(`uniform sampler2D b;
float s(float x,float y,float z){return smoothstep(x,y,z);}
float sB(){return p;}
vec2 cv(vec2 q){return y>0.?q:vec2(q.x,1.-q.y);}
float lm(vec2 u){vec3 c=textureLod(a,clamp(u,.002,.998),2.6).rgb;return dot(c,vec3(.35,.5,.15));}
float kn(vec2 q,float g){float e=1.;vec2 k=vec2(q.x-.5,(q.y-.5));float w=.47*(1.-.55*g),h=.46*(1.-.62*g);vec2 d=abs(k*vec2(1.,1.))-vec2(w,h)+.09;float r=length(max(d*vec2(1.,en.y/en.x),0.))-.09;return s(.075,-.10,r);}
float yk(vec2 q,float f,float g){vec2 u=cv(q);/* gövdedeki kabarıklık + eski yazıların izi */
 float pk=kn(q,g),t=max(0.,1.-g);vec2 iz=(q-.5)/mix(1.,.62,g)+.5;float l=lm(cv(iz));
 float dl=.045*sin((q.y*7.5-p*17.)+.6*sin(q.x*3.))*s(0.,.3,q.y-f)*t;return pk*.115*pow(t,1.1)-(l-.5)*.020*t*t+dl*.35;}
void main(){vec2 q=cv(v);float or=en.y/en.x;
 float a1=clamp(p/.60,0.,1.);a1=a1*a1*(3.-2.*a1);float f=mix(1.24,-.36,a1);/* dudak, aşağıdan yukarı çıkar */
 float x=q.x*2.-1.;float ag=1.-x*x;float kv=f+.155*ag-.05+.010*sin(q.x*9.+p*20.)*sin(p*3.14);/* kenarlar önden gider: açık ağız */
 float g=clamp((p-.40)/.58,0.,1.);g=g*g*(3.-2.*g);
 float d=(q.y-kv)*or;/* >0: yutulan yer */float kl=.085*(1.+.35*abs(x));
 vec3 c;float A=1.;
 if(d<0.){/* henüz yutulmamış eski sayfa: dudağa doğru çekilir, kararır */
  float y_=exp(d*7.);vec2 u=q;u.x=.5+(u.x-.5)*(1.+.16*y_*s(1.2,.2,kv));u.y+=.05*y_;float dis=s(.0,.006,min(u.x,1.-u.x));c=texture(a,clamp(cv(u),.001,.999)).rgb;c*=1.-.62*exp(d*11.);vec3 ic=texture(b,cv(vec2(.5,clamp(kv+.1,0.,1.)))).rgb;c=mix(ic*.35,c,dis);}
 else{vec2 e=vec2(.006,0.);float h0=yk(q,f,g),hx=yk(q+e.xy,f,g)-yk(q-e.xy,f,g),hy=yk(q+e.yx,f,g)-yk(q-e.yx,f,g);vec2 gr=vec2(hx,hy/or)/.012;
  /* dudak: kalın, yuvarlak kıvrım */
  float t=clamp(d/kl,0.,1.);float ku=sqrt(max(0.,1.-pow(t*2.-1.,2.)));float da=(t*2.-1.)*step(d,kl);vec2 dy=normalize(vec2(.31*x*2./or,1.));float dg=step(d,kl)*(1.-s(.86,1.,p));gr+=-dy*(-da)*1.5*dg*.0+dy*da*-1.35*dg;
  /* gerilen deride ince boyuna çizgiler */
  float ge=exp(-max(d-kl,0.)*4.5)*(1.-g);gr.x+=ge*.20*(gur(vec2(q.x*46.,q.y*3.-p*5.))-.5)*2.;
  vec3 N=normalize(vec3(-gr*1.25,1.));vec2 u=q-gr*vec2(.030,.020)*(1.-g);u.y=mix(u.y,u.y+(d<kl?.05*(1.-t):0.),1.-g);
  vec3 n=texture(b,clamp(cv(u),.002,.998)).rgb;
  vec2 iz=(q-gr*.05-.5)/mix(1.,.62,g)+.5;float ici=kn(q,g);vec3 es=textureLod(a,clamp(cv(iz),.002,.998),1.6).rgb;n+=vec3(.27,.135,.085)*(1.-g)*s(.45,.05,dot(n,vec3(.35,.5,.15)))*(.55+.45*step(d,kl));float sd=(1.-g)*(1.-g)*ici*s(kl*.6,kl*1.8,d);
  c=mix(n,n*mix(vec3(1.),es,.85),sd*.62);/* av derinin altından seçilir */
  float is=dot(N,normalize(vec3(-.42,-.62,.86)*vec3(1.,y,1.)));float dz=normalize(vec3(-.42,-.62,.86)).z;c*=clamp(1.+(is-dz)*1.15*(1.-g*.9),.18,1.6);
  vec3 H=normalize(normalize(vec3(-.42,-.62*y,.86))+vec3(0.,0.,1.));float sp=pow(max(dot(N,H),0.),46.),s0=pow(max(H.z,0.),46.);c+=max(sp-s0*1.05,0.)*.55*(1.-g)*vec3(1.,.98,.95);
  float ls=step(d,kl);c*=1.-.22*exp(-abs(d-kl)*60.)*(1.-g);A=1.-s(.955,1.,p);}
 A*=1.-s(.97,1.,p);o=vec4(c*A,A);}`,1500,()=>{Ses.vur(140,.7,.34,.75,'lowpass',0,52);Ses.vur(520,.8,.10,.55,'bandpass',.05,190);Ses.ton(96,.11,.42,'sine',.72,46)},
 (g,u,m,e,n)=>{if(m._mp!==m._gs){m._mp=m._gs;g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}g.activeTexture(g.TEXTURE1);if(m.ku===n){if(!yd||ydN!==n||m._yk!==m._gs){m._yk=m._gs;ydN=n;if(yd)g.deleteTexture(yd);if(m.sn[n].dur)m.sn[n].dur(m);yd=GL.doku(g,m.resim(n,.75))}}
  g.bindTexture(g.TEXTURE_2D,m.ku===n&&yd?yd:null);if(m.ku!==n){g.activeTexture(g.TEXTURE0);const k=g.getParameter(g.TEXTURE_BINDING_2D);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,k)}g.uniform1i(u.b,1);g.activeTexture(g.TEXTURE0)});
/* telefonda gerçek boy: iPhone ekranlarında 1 cm yaklaşık 60-64 noktadır */
const boyYaz=()=>{const i=$('#boy .dis');if(!i)return;const h=i.offsetHeight,cm=h*1.209/((devicePixelRatio||3)>2.5?60.5:64.2);if(h){$('#cm1').textContent=Math.round(cm)+' cm';$('#cm2').textContent=Math.round($('#boy .erk').offsetWidth/((devicePixelRatio||3)>2.5?60.5:64.2))+' cm'}};
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5)}},boy:{gir:boyYaz,boyut:boyYaz},
 gel:{oyun:glv?1:0,async yukle(){while(!M)await bekle(5);if(glv&&!G.hazir){try{G.hazir=await Der.kur(cs)}catch(e){}if(G.hazir){G.bastan()}}G.boyut()},gir(){if(glv){G.bastan();G.boyut()}},boyut(){G.boyut()},dur(){G.ciz()},
  her(z,dt){if(!glv||!G.hazir)return;dt=Math.min(dt||0,.05);G.adim(dt);G.ciz();if(dt>0){G.yn++;G.ya+=dt;if(G.yn>=20){const o=G.ya/G.yn;G.yn=G.ya=0;if(o>.027&&(G.oran||9)>.75){G.oran=Math.max(.75,(G.oran||Math.min(devicePixelRatio||1,1.6))*.8);Der.boyut(M.W,M.H,G.oran)}}}}}};
new Motor({sn,boyut(){},gec(e,n,y,d){this._gs=(this._gs||0)+1;return gecis.call(this,e,n,y,d)},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all([document.fonts.load('400 30px Tagesschrift','Şğıİ'),document.fonts.load('400 18px "STIX Two Text"','Şğıİ'),document.fonts.load('600 18px "STIX Two Text"','Şğıİ')]),bekle(2500)]).catch(()=>{})}});
