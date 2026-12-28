'use strict';
/* Amazonlar */
const Y=(id,ad,f,alt,u,a,et='',ic='')=>[id,ad,{ek:'bel',html:`<img class="f" data-src="amazonlar/${f}.avif" alt="${alt}">${ic}<div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
const B=t=>`<b class="by">${t}</b>`;
Kur('amazonlar','M7 3c9 2 11 7 11 9s-2 7-11 9M7 3v18M2 12h13M12 9l3 3-3 3',[
['kapak','Amazonlar',{ek:'bel',html:`<img class="f" src="amazonlar/kapak.avif" alt="Bozkır sırtında yürüyen atın üstünde, saçları rüzgârda savrulan bir kadının gölgesi"><div class="yz"><div class="u"><h1>Amazonlar</h1></div><div class="a"><p>Yüzyıllarca masal sanıldılar. Sonra bozkır mezarlarından, silahlarıyla gömülmüş gerçek savaşçı kadınlar çıktı.</p></div></div><small class="et">Temsilî. Bugünden bir binici.</small>`}],
['ok','Dörtnala ok at',{ek:'bel',html:`<img id="yedek" class="f" data-src="amazonlar/yedek.avif" alt="Dörtnala giden atın üstünden görünen bozkır: gerilmiş yay, ok ve ilerideki keçe hedef" hidden><canvas id="sahne" data-tut="yan" role="button" tabindex="0" aria-label="Sağa çekince yay gerilir, bırakınca ok gider."></canvas>
<div id="ilk"><h2>Dörtnala ok at</h2><p>Amazon diye anlatılan bozkır kadınları at üstünde ok atardı. Sen de dene.</p></div>
<div id="ipucu" aria-live="polite"><p></p></div>
<div id="ayak" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<div id="cek" aria-hidden="true"><svg viewBox="0 0 120 30"><path d="M4 15h106M98 4l12 11-12 11"/></svg><b>Sağa çek ve bırak</b></div>
<div id="bit" inert><b id="say"></b><p>At havadayken sarsıntı durur. Bugünün atlı okçuları da oku bu kısa anda bırakmaya çalışır.</p><button id="bir">Yeniden dene</button></div><small class="et">Canlandırma. Vadi ve at gerçek fotoğraftandır.</small>`}],
Y('gercek','Gerçekten yaşadılar mı?','bozkir','Uçsuz bozkırda yan yana duran atlar','<h2>Gerçekten yaşadılar mı?</h2><p>Savaşçı kadınlar gerçekti. Yalnız kadınlardan oluşan bir ülkenin kanıtı ise yok.</p>'+B('Yaklaşık 300')+'<p>Karadeniz’in kuzeyinden Sibirya’ya uzanan bozkırda, silahıyla ya da at takımıyla gömülmüş bu kadar kadın iskeleti sayıldı. Bazılarının kemiğinde savaş yarası var.</p><p>Bu kadınlar İskitler gibi atlı göçebe halklardandı. Birçok araştırmacıya göre Yunanlıların Amazon öyküleri onlardan doğdu.</p>','','Moğolistan bozkırı'),
Y('kiz','13 yaşında bir savaşçı','altay','Altay Dağları’nda kuru otlarla kaplı bir yamaç ve kayın ağaçları','<h2>13 yaşında bir savaşçı</h2>','<p>Sibirya’daki bu mezarda bir yay, on kadar ok ve bir balta vardı. Kazıyı yapanlar silahları görünce onu erkek sandı.</p><p>Rusya’nın Voronej bölgesindeki başka bir mezarda dört kadın birlikte yatıyordu. En küçüğü <span>12-13</span>, en büyüğü <span>45-50</span> yaşındaydı.</p>','Altay Dağları. Mezar komşu bölge Tuva’dadır.','<div id="etk"><img src="amazonlar/etiket.avif" alt=""><dl><dt>Kazı, 1988</dt><dd class="yan">Erkek çocuk</dd><dt>DNA sonucu, 2020</dt><dd class="dog">Kız</dd></dl></div>'),
Y('gogus','Göğüslerini kestiler mi?','okcu','Şaha kalkan atın üstünde, sivri başlıklı bir okçuyu gösteren yeşil bronz heykelcik','<h2>Göğüslerini kestiler mi?</h2>'+B('Hayır.'),'<p>Eski Yunan sanatında tek göğüslü Amazon yok. Kadın okçular da yayı rahatça çeker.</p><p>Söylenti bir ses benzerliğinden çıktı. Bazı Yunan yazarlar “Amazon” adını, dillerindeki “göğüssüz” sözüne benzetti. Bugün adın başka bir dilden geldiği düşünülüyor.</p>','İskit giysili atlı okçu, bronz, yaklaşık 2.500 yıllık'),
Y('savas','Nasıl savaşırlardı?','kin','Üstü savaş sahneleriyle kaplı, altın kılıç kını süsü','','<h2>Nasıl savaşırlardı?</h2><p>Atla yaklaşır, ok yağdırır ve hızla uzaklaşırlardı. Ata rahat binmek için pantolon giyerlerdi.</p><dl class="sl"><dt>Yay</dt><dd>Kadın mezarlarında en çok ok takımı bulunur.</dd><dt>Balta</dt><dd>Yakın dövüşte kullanılırdı.</dd><dt>Kılıç</dt><dd>Güney Ural’daki kadın mezarlarında seyrek çıkar.</dd></dl>','Altın kın süsü, yaklaşık 2.350 yıllık'),
Y('esit','Erkeklerle neden eşitlerdi?','kavis','Kırmızı keçe üstünde, iki kez kıvrılan kısa İskit yayı','<h2>Erkeklerle neden eşitlerdi?</h2><p>At ve yay, kol gücü farkını azaltır. Hızı at verir, oku yay fırlatır.</p>',`${B('1 metre')}<p>İskit yayı yaklaşık bu kadar kısaydı. At üstünde kolayca bir yandan öbür yana geçerdi.</p><p>Boynuz, ağaç ve hayvan siniri üst üste yapıştırılırdı. Bu yüzden kısa yay bile güçlüydü.</p>`,'Canlandırma'),
Y('terme','Türkiye’yle ilgisi ne?','terme','Terme ve Karadeniz kıyısının uydu görüntüsü','<h2>Türkiye’yle ilgisi ne?</h2><p>Yunanlılar Amazonların başkentinin Themiskyra olduğunu anlattı. Bu yer bugünkü Terme’nin çevresidir.</p>','<p>Terme Çayı’nın eski adı Thermodon’du. Kentin yeri kazıyla kesinleşmedi, yani elimizdeki yalnızca bir anlatıdır.</p><p>Samsun’da bugün bir Amazon Köyü var. Terme’de Amazon şenliği yapılır.</p>','Uydu görüntüsü, 3 Temmuz 2024','<div class="ig"><b data-x=".49" data-y=".447"><i></i><span>Terme</span></b></div>'),
Y('irmak','Amazon Nehri’nin adı','irmak','Yağmur ormanının içinden geçen kahverengi Amazon Nehri’nin uydu görüntüsü','<h2>Amazon Nehri’nin adı onlardan mı?</h2><p>En yaygın anlatıma göre evet.</p>',`${B('1542')}<p>İspanyol Francisco de Orellana nehirde saldırıya uğradı. Ekibindeki Gaspar de Carvajal, savaşanların başında uzun boylu kadınlar olduğunu yazdı.</p><p>Avrupalılar onları Amazonlara benzetti, nehir de bu adı aldı. O kadınların kim olduğu bilinmiyor.</p>`,'Olayın geçtiği sanılan bölge, uydu, 2024'),
Y('soru','Merak edilenler','aksam','Gün batımında bozkırda otlayan üç at','','<h2>Merak edilenler</h2><div class="kay sss">'+[['Erkeksiz mi yaşarlardı?','Bunu masallar söyler. Kazılarda silahlı kadınlar, erkeklerin de gömüldüğü mezarlıklarda bulunur.'],['Her kadın savaşçı mıydı?','Hayır. Birçok kadın mezarında silah yok. Kadınların ne kadarının savaştığı hâlâ tartışılıyor.'],['Herodotos ne yazdı?','Sauromat adlı halkın kadınlarının ata bindiğini, avlandığını ve savaşa gittiğini yazdı. Erkekler gibi giyindiklerini de ekledi.'],['Adlarını biliyor muyuz?','Kesin değil. 2014’te üç araştırmacı, Yunan vazolarındaki anlaşılmaz yazıları Kafkas dilleriyle okudu. Birinin “Zırha Layık” demek olduğunu öne sürdüler.'],['Takı takarlar mıydı?','Evet. Voronej’deki mezarda, yaşı en büyük kadının başında işlemeli altın bir başlık vardı.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')+'</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button>','Moğolistan bozkırı')
],{k:['National Geographic: The fierce Amazons were more than just a myth (2020); Adrienne Mayor söyleşisi (2014)','NPR: Remains of ancient female fighters discovered (2020)','Kilunovskaya ve ark., Stratum Plus, 2020; MIPT duyurusu: Sarıg-Bulun mezarı ve DNA sonucu','Smithsonian Magazine, Archaeology ve EurekAlert: Voronej’deki dört kadın','Archaeology, Ethnology and Anthropology of Eurasia 50/1, 2022: Güney Ural’da silahlı kadın mezarları','World History Encyclopedia: Amazonlar, İskit savaşı','Herodotos, Tarih, 4. kitap, 110-117','Barrington Atlas ve Strabon: Themiskyra ve Thermodon','PBS Conquistadors ve Encyclopedia.com: Orellana ve Carvajal','Mayor, Colarusso ve Saunders, Hesperia 83/3, 2014: vazolardaki yazılar','World Archery ve DergiPark: atlı okçuluk'],
n:'300 sayısı, araştırmacı Adrienne Mayor ve National Geographic’in verdiği yaklaşık sayıdır. Sarıg-Bulun’daki kızın yaşı kaynaklarda 12 ile 14 arasında değişir. Nehrin adı için başka görüşler de vardır.',
f:['Kapak: longhorndave, Flickr, CC BY 2.0 (Arjantin; gökyüzü yukarı uzatıldı, renklendirildi)','Etkileşimdeki vadi: Obakeneko, Flickr, CC BY 2.0 (Altay; öndeki insanlar ve bir yapı silindi, çayırın bir bölümü aynalandı)','Etkileşimdeki at: Obakeneko, Flickr, CC BY 2.0 (Altay; zeminden kesildi, mavi kayış kahverengiye boyandı)','Yay, eller, keçe hedef: bu kart için hazırlanan bilgisayar canlandırması; el modeli MakeHuman, ot ve gök ışığı Poly Haven, CC0','Bozkır atları: seafaringwoman, Flickr, CC BY 2.0 (gökyüzü yukarı uzatıldı)','Altay: Obakeneko, Flickr, CC BY 2.0','Atlı okçu heykelciği: Metropolitan Museum of Art, 255955, CC0 (zemin uzatıldı)','Altın kın süsü: Metropolitan Museum of Art, 30.11.12, CC0 (zemini değiştirildi)','Terme ve Amazon Nehri: değiştirilmiş Copernicus Sentinel verisi, 2024','Akşam atları: frans16611, Flickr, CC BY 2.0'],
fn:'Fotoğraflar kırpıldı, büyütüldü ve renkleri değiştirildi.'});
let M;const yumus=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
/* yazının arkasında fotoğrafın kendi renginden yumuşak geçiş */
const SIS={kiz:['68,40,20',1,'f',130],gogus:['204,216,215',1,'f',120],savas:['10,50,57',1,'f',120],soru:['51,32,26',1,'f',70],terme:['24,52,40',.86,'ua',80],irmak:['22,42,26',.84,'ua',56]},ZC={};
for(const id in SIS){const c=ZC[id]=document.createElement('canvas');c.className='zm';c.setAttribute('aria-hidden','true');$('#'+id+' .f').after(c)}
const sisler=()=>{if(!M||!M.W)return;const k=M.K.getBoundingClientRect(),H=M.H;for(const id in SIS){const[r,m,t,f0]=SIS[id],c=ZC[id],h=c.height=240,x=c.getContext('2d');c.width=2;const d=x.createImageData(2,h),R=r.split(',').map(Number);
  const kut=[...t].map(q=>{if(q==='f')return[$('#'+id+' .f').getBoundingClientRect().bottom-k.top-3,1e4,f0];const e=$('#'+id+(q==='u'?' .u':' .a')).getBoundingClientRect(),a=e.top-k.top,b=e.bottom-k.top;return q==='u'?[-1e4,b-6,f0]:[a+6,1e4,f0]});
  for(let j=0;j<h;j++){const y=(j+.5)/h*H;let a=0;for(const[y0,y1,f]of kut)a=Math.max(a,m*(1-yumus(0,f,Math.max(y0-y,y-y1,0))));for(let i=0;i<2;i++)d.data.set([...R,a*255],(j*2+i)*4)}x.putImageData(d,0,0)}};
/* ---- dörtnala ok at */
const sah=new Dortnala.S($('#sahne')),glv=!!sah.g,Mn=$('#ok'),YAN=-2.3,Bn=$$('#ayak i'),VUR=[.02,.16,.32,.46];
if(!glv){$('#sahne').hidden=true;$('#yedek').hidden=false;Mn.classList.add('glsiz')}
const Oy={
 bas(){Object.assign(this,{d:'bekle',n:0,isabet:0,sure:0,za:1,s:0,tuttu:0,c:0,ch:0,gec:0,msj:'',yy:0});Object.assign(sah,{al:1,cek:0,bos:0,ok:null,sap:[],hd:[sah.X+YAN,sah.Z+44],yon:0,tit:0,sal:0,yak:0,akis:11});Mn.classList.remove('oyn','bitti','cekti','ger');$('#bit').inert=true;this.yaz('')},
 yaz(m,k=''){if(m===this.msj)return;this.msj=m;const e=$('#ipucu');e.className=(m?'g ':'')+k;if(m)e.firstChild.textContent=m},
 tut(x){if(this.d!=='bekle'||this.n>=3)return;this.tuttu=1;this.x0=x;this.cm=0;Mn.classList.add('oyn','ger');Ses.vur(900,2,.05,.25,'bandpass',0,1500)},
 cekme(x){if(this.tuttu)this.cm=kis((x-this.x0)/Math.min(150,M.W*.38))},
 birak(){if(!this.tuttu)return;this.tuttu=0;Mn.classList.remove('ger');if(this.c<.5||sah.hd[1]-sah.Z<4.5){this.cm=0;this.yaz(this.c<.5?'Yayı biraz daha ger.':'');return}this.at()},
 hava(){return sah.f%1>.56},
 at(){const h=sah.hd,z=h[1]-sah.Z,iyi=this.hava();this.n++;this.yaz('');Mn.classList.add('cekti');Ses.ton(196,.16,.5,'triangle',0,92);Ses.vur(1500,.7,.24,.22,'bandpass',0,400);
  const a=[sah.X-.06,sah.Z+.9,2.18],r=R()*6.28,k=.03+R()*.15;let v;if(iyi)v=[h[0]+Math.cos(r)*k,h[1]-.02,1.64+Math.sin(r)*k];else v=[h[0]-.95-R()*.4,h[1]+1+R(),-.06];
  this.uc={a,v,s:0,T:.55+z*.018,iyi};this.d='uc';sah.bos=1;sah.cek=0;this.c=this.cm=0;this.tt=.6},
 her(dt){const h=sah;sah.t+=dt;this.s+=dt;
  /* yay gerilince zaman yavaşlar */
  const yv=this.tuttu&&this.cm>.12||this.d==='uc'||this.d==='bak'?.27:1;this.za+=((this.d==='son'?.8:yv)-this.za)*(1-Math.exp(-dt*(yv<1?7:3.2)));const D=dt*this.za,f0=h.f;h.f+=D*2.05;h.Z+=D*11;h.akis=11*this.za;h.gu=lerp(.62,1,this.za);
  const f=h.f%1,g=f0%1;VUR.forEach((v,i)=>{if(g<v&&f>=v||f<g&&(v<=f)){Ses.vur(120+i*14,.9,.20*(.5+.5*this.za),.16,'lowpass',0,60);Bn[i].classList.add('y')}});const hv=f>.56;if(hv&&!this.hv)Bn.forEach(b=>b.classList.remove('y'));if(hv!==this.hv){this.hv=hv;Mn.classList.toggle('hava',hv)}
  if(this.sure>0||this.tuttu)this.sure+=dt;
  const yk=this.d==='uc'||this.d==='bak'&&this.s<1.0?1:0;h.yak=(h.yak||0)+(yk-(h.yak||0))*(1-Math.exp(-dt*(yk?5.5:5)));if(this.ts!==undefined){this.ts+=dt;h.sal=.07*Math.exp(-this.ts*4.2)*Math.sin(this.ts*34);if(this.ts>1.6){this.ts=undefined;h.sal=0}}
  if(this.d==='son'){h.al=Math.min(1,h.al+dt*1.6);h.yon*=Math.exp(-dt*1.5);return}
  this.c+=((this.cm||0)-this.c)*(1-Math.exp(-dt*14));h.cek=this.c+(this.c>.9?.006*Math.sin(h.t*31):0);
  h.al=Math.max(0,h.al-dt*1.7);
  const z=h.hd[1]-h.Z,hedefY=z>3&&z<46?kis(Math.atan2(h.X-h.hd[0],z)-(yk?.12:.085),0,.24):this.yy;this.yy+=((z<3?0:hedefY)-this.yy)*(1-Math.exp(-dt*3.4));h.yon=this.yy;
  if(this.d==='bekle'){
   if(this.tuttu&&this.cm>.5)this.yaz(hv?'Şimdi bırak':'Bekle…',hv?'simdi':'');else if(!this.tuttu&&(this.n>0||this.s>4.5)&&this.gec<=0)this.yaz('');
   if(this.gec>0)this.gec-=dt;
   if(z<2.2){if(this.tuttu){this.tuttu=0;this.cm=0;Mn.classList.remove('ger')}h.hd=[h.X+YAN,h.Z+34];h.sap=[]}
   if(this.sure>30)this.bitir()}
  if(this.d==='uc'){const u=this.uc;u.s+=dt;const q=Math.min(1,u.s/u.T),n=t=>[0,1,2].map(i=>lerp(u.a[i],u.v[i],t)+(i===2?(u.iyi?.10:.55)*4*t*(1-t):0)),uz=Math.hypot(u.v[1]-u.a[1],u.v[0]-u.a[0]),b=n(q),a=n(q-.72/uz);a[0]+=.10;a[2]+=.13;h.ok=[a,b];h.tit=.010*Math.exp(-u.s*9)*Math.sin(u.s*95);
   if(q>=1){h.ok=null;const b2=[...u.v],a2=n(1-.66/uz);if(u.iyi){b2[1]+=.10;a2[1]+=.10}a2[0]+=u.iyi?.40:.16;a2[2]+=u.iyi?.27:.50;h.sap.push([a2,b2]);if(u.iyi){this.isabet++;this.ts=0;Ses.vur(210,1.1,.5,.20,'lowpass',0,90);Ses.vur(1300,1,.12,.07)}else Ses.vur(700,.8,.14,.12);this.yaz(u.iyi?'İsabet! At havadaydı.':'Ok saptı. Ayaklar yerdeydi.',u.iyi?'simdi':'');this.d='bak';this.s=0}}
  if(this.d==='bak'){if(this.s>1.5){this.gec=1.1;if(this.n>=3){this.bitir()}else{this.d='yeni';this.s=0}}}
  if(this.d==='yeni'){/* yay iner, yeni okla kalkar */h.al=this.s<.45?Math.max(h.al,yumus(0,.45,this.s)):h.al;if(this.s>=.45&&h.bos){h.bos=0;h.cek=0;this.c=0}if(this.s>.5){this.d='bekle'}if(z<2.2)h.hd=[h.X+YAN,h.Z+34],h.sap=[]}},
 bitir(){this.d='son';this.s=0;this.tuttu=0;this.yaz('');h_say();Mn.classList.add('bitti');Mn.classList.remove('oyn','ger');$('#bit').inert=false},
 ciz(){if(glv)sah.ciz()},
 sade(){/* azaltılmış hareket: tek durağan kare */Object.assign(sah,{al:0,cek:1,bos:0,ok:null,sap:[],X:0,Z:0,hd:[YAN,15],yon:.077,f:.7,t:2,akis:0,gu:.6});this.ciz()},
 ol:1,yn:0,ya:0,boyut(){if(!M||!glv)return;sah.dpr=tuval($('#sahne'),M,1.6*this.ol)}};
const h_say=()=>{const n=Oy.isabet;$('#say').textContent=Oy.n?`${Oy.n} okta ${n} isabet`:'Süre bitti'};
{const c=$('#sahne');let id=null;c.addEventListener('pointerdown',e=>{if(!e.isPrimary||sakin)return;id=e.pointerId;try{c.setPointerCapture(id)}catch(h){}Oy.tut(e.clientX)});c.addEventListener('pointermove',e=>{if(e.pointerId===id)Oy.cekme(e.clientX)});for(const o of['pointerup','pointercancel'])c.addEventListener(o,e=>{if(e.pointerId!==id)return;id=null;if(o==='pointercancel'){Mn.classList.remove('ger');Oy.tuttu=0;Oy.cm=0}else Oy.birak()});c.addEventListener('contextmenu',e=>e.preventDefault())}
addEventListener('keyup',e=>{if((e.key==='Enter'||e.key===' ')&&Oy.tuttu)Oy.birak()});
$('#bir').onclick=()=>{const Z=sah.Z;Oy.bas();Mn.classList.add('oyn')};
/* ---- uydu: işaretler gerçek yerinde */
const adKoy=()=>{const i=$('#terme .f');if(!i.naturalWidth)return;const k=M.K.getBoundingClientRect(),r=i.getBoundingClientRect(),op=getComputedStyle(i).objectPosition.split(' ').map(v=>parseFloat(v)/100),w0=i.naturalWidth,h0=i.naturalHeight,o=Math.max(r.width/w0,r.height/h0),X=r.left-k.left+(r.width-w0*o)*op[0],Yy=r.top-k.top+(r.height-h0*o)*op[1];
  $$('.ig b').forEach(b=>b.style.transform=`translate(${(X+w0*o*b.dataset.x).toFixed(1)}px,${(Yy+h0*o*b.dataset.y).toFixed(1)}px)`)};
/* ---- geçiş: kiriş. Sayfa yay kirişi gibi geri çekilir, bırakılınca ok gibi fırlar; altından yeni sayfa çıkar */
const gecis=(()=>{let g,P,va,D=[];return async function(e,n,yon,degis){const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.5),W=Math.round(this.W*o),H=Math.round(this.H*o);
  if(!g||g.isContextLost()){g=GL.ac(c,{preserveDrawingBuffer:false});if(!g){degis();return}D=[];va=g.createVertexArray();P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D a,b;uniform float p,y,cp;uniform vec2 en;
  const float BR=.46;float V(float x){float d=abs(x-.5)*2.;return 1.-sqrt(d*d+.0016)/1.0008;}
  /* üst kenarın (kirişin) yeri ve sayfanın kayması */
  float A(){float q=clamp(p/BR,0.,1.);return .36*(1.-pow(1.-q,2.6));}
  float U(){float q=max(p-BR,0.)/(1.-BR);return q*q*1.1+q*.75;}
  float kir(float x){float q=max(p-BR,0.)/(1.-BR);float v=V(x);if(p<BR)return A()*v;float s=exp(-q*7.);return .36*v*s*cos(q*24.)-.10*v*(1.-s)-U()+.012*sin(x*28.+q*90.)*exp(-q*4.)*smoothstep(0.,.05,q);}
  vec2 eski(vec2 u,out float ic){float k=kir(u.x),v=V(u.x);float q=max(p-BR,0.)/(1.-BR);float yo;if(p<BR){yo=(u.y-k)/(1.-k*.62);}else{float bz=mix(.62,0.,smoothstep(0.,.30,q));yo=(u.y-k)/(1.-max(k+U(),0.)*bz-0.);}
   float x=u.x+(u.x-.5)*.10*A()*(1.-yo)*step(p,BR);ic=(u.y-k)*en.y;return vec2(x,yo);}
  float lif(vec2 q){return .5+.5*sin(q.x*.9+q.y*1.7);}
  void main(){vec2 u=v;if(y<0.)u.y=1.-u.y;float ic;vec2 e=eski(u,ic);float q=max(p-BR,0.)/(1.-BR);
   vec2 w=(v-.5)*mix(.94,1.,smoothstep(0.,1.,p))+.5;vec3 c=texture(b,w).rgb;
   /* gerilen sayfanın gölgesi yeni sayfada */
   float gv=smoothstep(-.06*en.y,0.,ic)*.42*step(ic,0.);float alt=(1.-e.y)*en.y;float ga=smoothstep(-.09*en.y,0.,alt)*step(alt,0.)*.40;c*=1.-max(gv,ga);c*=mix(.84,1.,smoothstep(.3,1.,p));
   if(ic>0.&&e.y<1.){vec3 z=vec3(0.);float hz=.085*smoothstep(0.,.35,q),h=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);for(int i=0;i<7;i++){vec2 s=e+vec2(0.,((float(i)+h)/7.-.5)*hz);if(y<0.)s.y=1.-s.y;z+=texture(a,clamp(s,.001,.999)).rgb;}z/=7.;
    /* gerilim: çekilen yer koyulaşır, kıvrım çizgileri kirişe toplanır */
    float t=A()/.36*step(p,BR)+step(BR,p)*exp(-q*9.);float d=abs(u.x-.5),r=length(vec2((u.x-.5)*en.x/en.y,u.y-A()));float kv=sin(atan(u.x-.5,(u.y-A()+.02)*1.9)*34.);z*=1.-t*.20*exp(-r*5.)*(1.+.7*kv);z*=1.+t*.10*exp(-r*9.);c=z;}
   /* kiriş: burulmuş hayvan siniri */
   float px=en.y/739.;float eg=1./sqrt(1.+pow((kir(u.x+.004)-kir(u.x-.004))/.008*en.y/en.x,2.));float kd=abs(ic)*eg/px;if(p>.004){float s=smoothstep(3.6,2.4,kd);vec3 r=mix(vec3(.40,.27,.15),vec3(.93,.84,.66),lif(vec2(u.x*en.x/px,ic/px))*.7+.3*smoothstep(3.,-1.,ic/px));c=mix(c,r*(1.-.4*smoothstep(1.,3.2,kd)),s*smoothstep(0.,.03,p));}
   /* ok: kirişin ortasında, yukarı bakar */
   float ok=p<BR?A():.36*0.+A()-q*4.2;float ay=(ok-u.y)*en.y/px,ax=abs(u.x-.5)*en.x/px;float ag=smoothstep(.02,.10,p);if(ay>-5.&&ay<460.&&p<.9){float sf=smoothstep(3.1,2.1,ax);vec3 oc=mix(vec3(.44,.30,.16),vec3(.93,.80,.58),smoothstep(3.,-2.,(u.x-.5)*en.x/px+1.));
     float ty=clamp((ay-10.)/86.,0.,1.),gn=15.*smoothstep(0.,.10,ty)*pow(1.-ty,.55)*step(10.,ay)*step(ay,96.);float tu=smoothstep(gn+.8,gn-.8,ax)*step(.5,gn);vec3 tc=mix(vec3(.93,.90,.83),vec3(.60,.10,.08),smoothstep(.62,.66,ty))*(.80+.20*sin((ay-ax*1.5)*1.9));c=mix(c,tc*(ax<4.?.8:1.),tu*ag);c=mix(c,oc,sf*ag);}
   o=vec4(c,1.);}`)}
  if(c.width!==W||c.height!==H){c.width=W;c.height=H}const u=P.u,dk=i=>{const t=GL.doku(g,i);D.push(t);return t};D.splice(0).forEach(t=>g.deleteTexture(t));
  const e1=dk(this.resim(e,o));let e2=null;const ciz=p=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);[[u.a,e1],[u.b,e2||e1]].forEach(([l,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(l,i)});g.uniform1f(u.p,p);g.uniform1f(u.y,yon);g.uniform2f(u.en,W,H);g.drawArrays(g.TRIANGLES,0,3)};
  ciz(0);c.style.display='block';degis();e2=dk(this.resim(n,o));
  Ses.vur(420,5,.07,.5,'bandpass',0,900);Ses.ton(174,.15,.55,'triangle',.50,88);Ses.vur(1500,.6,.22,.35,'bandpass',.50,500);
  await oynat(1120,q=>ciz(q));c.style.display='none'}})();
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5)}},
 ok:{oyun:1,async yukle(){if(glv&&!sah.hazir&&!Oy.yk){Oy.yk=1;try{await sah.yukle()}catch(h){console.error(h)}Oy.yk=0}Oy.boyut();Oy.bas();sakin?Oy.sade():Oy.ciz()},gir(){Oy.bas();if(sakin)Oy.sade();else{sah.al=.35;Oy.ciz()}},cik(){Oy.tuttu=0},boyut(){Oy.boyut();Oy.ciz()},
  tus(e){if((e.key==='Enter'||e.key===' ')&&document.activeElement===$('#sahne')){if(!sakin&&!e.repeat){Oy.tut(0);Oy.cm=1}return true}},
  her(z,dt){if(!glv||sakin||!sah.hazir)return;Oy.her(Math.min(dt,.05));Oy.ciz();
   if(dt>0&&z>.8){Oy.yn++;Oy.ya+=dt;if(Oy.yn>=40){const o=Oy.ya/Oy.yn;Oy.yn=Oy.ya=0;if(o>.026&&Oy.ol>.5){Oy.ol*=.8;Oy.boyut();Oy.ciz()}}}}},
 kiz:{gir(){$('#etk').classList.add('g')},cik(){$('#etk').classList.remove('g')}},
 terme:{gir(){adKoy()},boyut(){adKoy()}}};
if(sakin||!glv){Mn.classList.add('dur');$('#ilk p').textContent='Amazon diye anlatılan bozkır kadınları at üstünde ok atardı. Bugünün atlı okçuları oku, atın dört ayağı da havadayken bırakmaya çalışır.'}
new Motor({sn,gec:gecis,boyut(){sisler()},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all(['900 40px Merienda','500 17px "Ancizar Sans"','700 17px "Ancizar Sans"'].map(f=>document.fonts.load(f,'Şğıİ'))),bekle(3000)]).catch(()=>{});sisler();document.fonts.addEventListener?.('loadingdone',sisler);Oy.boyut()}});
