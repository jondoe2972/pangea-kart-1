'use strict';
/* Megalodon */
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`;
const Y=(id,ad,f,alt,u,a,et='',ic='')=>[id,ad,{ek:'bel',html:`${ic}<img class="f" ${id==='kapak'?'src':'data-src'}="megalodon/${f}.webp" alt="${alt}"><div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
const BOY=[[5,'5 metre','İri bir beyaz köpekbalığı. Kanoyla aynı boyda.','5'],[10.5,'Ortalama 10 metre','Sıradan bir megalodon için 2015’teki tahmin.','10'],[16,'En çok 16 metre','Dişlerden çıkarılan eski tahmin.','16'],[24.3,'En çok 24 metre','2025’teki yeni tahmin. Hâlâ tartışılıyor.','24']];
Kur('megalodon','M3 4h18c-1 2-2 4-3 6-2 4-4 8-6 11-2-3-4-7-6-11-1-2-2-4-3-6zM6 9c4-2 8-2 12 0',[
Y('kapak','Megalodon','cene','1909’da müzede yapılan dev megalodon çenesi; içinde bir adam oturuyor','<h1>Megalodon</h1><p class="yan">Bilinen en büyük avcı köpekbalığıydı. Yavrusu bile doğduğunda neredeyse 4 metreydi.</p>','','Çene 1909’da yapılan bir model. Bugünkü bilgilere göre fazla büyük.'),
['golge','Altından ne geçiyor?',{ek:'bel',html:`<canvas id="deniz" data-tut="yan" role="img" aria-label="Yukarıdan açık deniz. Küçük bir kanonun altından ondan kat kat uzun bir köpekbalığı gölgesi geçiyor."></canvas><img id="yedek" class="f" alt="Yukarıdan açık deniz: küçük kanonun altında dev bir köpekbalığı gölgesi" data-src="megalodon/yedek.webp"><div class="yz"><div class="u" aria-live="polite"><h2 id="gb"></h2><p id="gs"></p></div></div><button id="bak" class="dg" data-ses>Suya bak</button><div id="boylar" class="yok" role="group" aria-label="Boy tahmini">${BOY.map((b,i)=>`<button data-i="${i}" aria-label="${b[1]}">${b[3]}<small> m</small></button>`).join('')}<i></i></div><small class="et">Canlandırma. Bütün bir iskeleti hiç bulunmadı.</small>`}],
Y('dis','Dişi avcundan büyük','dis','Gerçek bir megalodon dişi; kenarları testere gibi tırtıklı','<h2>Dişi avcundan büyük</h2>',B('18 santim','En büyük dişleri bu boya ulaşır. Ekranda yaklaşık gerçek boyunu görüyorsun, bu yüzden sığmıyor. Avucunu üstüne koy.')+'<p>Kenarı testere gibi tırtıklıydı. Ağzında yaklaşık 276 diş olduğu hesaplanıyor.</p>',''),
Y('boy','Boyunu nereden biliyoruz?','disler','Müze koleksiyonundan yedi gerçek megalodon dişi: gri, kahverengi, siyah ve bej','','<h2>Boyunu nereden biliyoruz?</h2><p>İskeleti kıkırdaktı ve çürüyüp gitti. Geriye dişleri ve birkaç omuru kaldı.</p>'+B('16 mı, 24 mü?','Dişleri ölçenler en çok 15-16 metre dedi. 2025’te omurlara bakanlar sınırı 24 metreye çıkardı. Tartışma sürüyor.'),'Hepsi gerçek megalodon dişi.'),
Y('beden','Neye benziyordu?','limon','Kumlu dibin üstünde yüzen ince uzun bir limon köpekbalığı','<h2>Neye benziyordu?</h2><p>Uzun süre dev bir beyaz köpekbalığı gibi, kalın gövdeli çizildi. Bütün bir gövdesi bulunmadığı için kimse emin değil.</p>',B('İnce ve uzun','2025’teki çalışmaya göre gövdesi daha çok limon köpekbalığına benziyordu. Fotoğraftaki hayvan bir limon köpekbalığı.')),
Y('yemek','Ne yerdi?','kambur','Sudan dışarı sıçrayan bir kambur balina','<h2>Ne yerdi?</h2><p>Balina gibi büyük hayvanları avlardı. Ama dişlerindeki çinko, yalnız balinayla beslenmediğini gösteriyor. Küçük avları da yiyordu.</p>',B('En az 80 kat','Isırığının bir insanınkinden en az bu kadar güçlü olduğu tahmin ediliyor.')),
Y('yavru','Yavrusu ne kadardı?','beyaz','Sudan ağzı açık çıkan büyük beyaz köpekbalığı','<h2>Yavrusu ne kadardı?</h2>'+B('Neredeyse 4 metre','Yeni doğan bir megalodon, bugünün yetişkin beyaz köpekbalığı kadardı. Fotoğraftaki hayvan bir beyaz köpekbalığı.')+'<p>Bilim insanlarına göre yavrular daha annelerinin karnındayken öteki yumurtaları yiyordu.</p>',''),
Y('dil','Dişlerini taş sanıyorlardı','steno','1667’den bir gravür: açık ağızlı köpekbalığı başı ve altında iki diş','<h2>Dişlerini taş sanıyorlardı</h2><p>Avrupa’da bu dişlere yüzyıllarca “dil taşı” dendi. Gökten düştüklerine inananlar vardı.</p>',B('1667','Hekim Niels Steno, İtalya’da yakalanan dev&nbsp;bir köpekbalığının başını inceledi. Bu çizimi yayımladı ve taşların aslında köpekbalığı dişi olduğunu anlattı.')),
Y('yok','Neden yok oldu?','soguk','Bulutların altında gümüş rengi parlayan soğuk deniz','<h2>Neden yok oldu?</h2>'+B('3,6 milyon yıl önce','Son megalodonlar yaklaşık bu tarihte öldü. Bilim insanları üç neden sayıyor.'),'<ul class="uc"><li>Denizler soğudu.</li><li>Avladığı hayvanlar azaldı.</li><li>Beyaz köpekbalığı aynı ava ortak oldu.</li></ul><p>Hangisinin ağır bastığı bilinmiyor.</p>'),
Y('yasiyor','Hâlâ yaşıyor olabilir mi?','ufuk','Ufka kadar uzanan boş, yeşil deniz','<h2>Hâlâ yaşıyor olabilir mi?</h2><div class="dev">Hayır.</div><p>Köpekbalıkları ömür boyu diş döker. 3,6 milyon yıldan genç tek bir megalodon dişi bulunmadı.</p>',B('Derinde saklanamaz mı?','Derin deniz soğuktur ve yiyecek azdır. O ise sıcak denizlerde yaşardı.')+B('Söylenti nereden çıktı?','2013’te bir televizyon programı yaşadığını öne sürdü. Oradaki bilim insanları oyuncuydu.')),
['soru','Merak edilenler',{ek:'bel',html:`<div class="yz"><div class="a"><h2>Merak edilenler</h2><div class="kay sss">${[['Dinozorlarla birlikte yaşadı mı?','Hayır. Dinozorlar 66 milyon yıl önce yok oldu. Megalodon yaklaşık 23 milyon yıl önce ortaya çıktı.'],['Kaç kiloydu?','En büyüğünün yaklaşık 94 ton olduğu hesaplandı. Bu, aşağı yukarı 16 fil eder.'],['Hızlı yüzer miydi?','Sakin yüzerken pek değil. Hızı saatte 2 ile 3,5 kilometre arasında tahmin ediliyor. İnsan daha hızlı yürür. Avlanırken hızlanmış olmalı.'],['Müzedeki çeneler gerçek mi?','Hayır, çeneler modeldir. Kıkırdak çürüdüğü için bugüne bütün bir çene kalmadı.'],['Isısı deniz suyuyla aynı mıydı?','Hayır. Dişlerindeki kimyaya göre gövdesi, içinde yüzdüğü sudan daha sıcaktı.'],['Antalya’da megalodon bulundu mu?','2022’de öyle haberler çıktı. Ama bulunan şey köpekbalığı değil, aynı adı taşıyan midye benzeri bir kabukluydu.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button></div></div><img class="f" alt="Gri bir megalodon dişi" data-src="megalodon/gecis.webp">`}]
],{k:['Shimada ve ekibi, Palaeontologia Electronica, 2025; DePaul Üniversitesi ve UC Riverside duyuruları: 24,3 metre üst sınırı, 94 ton, ince gövde, yavru boyu, yüzme hızı','Doğa Tarihi Müzesi, Londra: Megalodon hakkında gerçekler; Megalodon hâlâ yaşıyor mu?','Pimiento ve Balk, Paleobiology, 2015: 544 dişten ortalama 10,5 metre','Cooper ve ekibi, Scientific Reports, 2020: yüzgeç ve gövde oranları','McCormack ve ekibi, 2025 (Goethe Üniversitesi): diş çinkosu ve beslenme; 2022 (Max Planck): yok oluş','National Geographic: megalodon neden yok oldu','Griffiths ve ekibi, PNAS, 2023: vücut ısısı','UC Berkeley Paleontoloji Müzesi ve NASA Earth Observatory: Niels Steno ve dil taşları','Amerikan Doğa Tarihi Müzesi: 1909 çene modeli','Snopes ve Wikipedia: 2013 televizyon programı','Bianet, 2022: Antalya’daki “Megalodon” kabuklusu'],
n:'Megalodonun boyu kesin bilinmiyor. 24 metre ortalama değil, 2025 çalışmasının en üst tahminidir. Isırık gücü bilgisayar modelinden gelir. Dil taşlarının diş olduğunu Steno’dan önce Fabio Colonna da yazmıştı. Diş, ekranda 18 santim olacak biçimde büyütüldü; telefona göre biraz değişebilir. Gölge sahnesinde deniz ve köpekbalığı bilgisayarla hesaplanır, kano gerçek fotoğraftır. Kanonun boyu sahnede 5 metre kabul edildi.',
f:['Kapak: H. S. Rice, 1909, Amerikan Doğa Tarihi Müzesi (megalodon çenesi, Bashford Dean modeli), Wikimedia Commons','Bütün dişler: Smithsonian Ulusal Doğa Tarihi Müzesi, CC0 (USNM PAL 356966, 281392, 531643, 489131, 537808, 474916, 356972)','Kano: Elvert Barnes, Flickr, CC BY 2.0','Limon köpekbalığı: pony_33406, Flickr, CC BY-SA 2.0','Kambur balina: paulcjones, Flickr, CC BY 2.0','Beyaz köpekbalığı: James Mostert, Flickr, CC BY 2.0','Köpekbalığı başı gravürü: Niels Steno, 1667, kamu malı, Wikimedia Commons','Soğuk deniz: Patricia Parker, Flickr, CC BY 2.0','Deniz ufku: Ashok666, Flickr, CC BY-SA 2.0'],
fn:'Kapak fotoğrafının zemini kesildi, ağzın içi renklendirildi. Dişler ve kano fotoğraflardan kesildi. Limon köpekbalığı fotoğrafının rengi değiştirildi. CC BY-SA fotoğrafların bu karttaki hâli de aynı lisansla paylaşılır.'});
let M;
/* yumuşak zemin: yazının gerçek yerini ölçer, fotoğrafı orada sayfanın rengine götürür */
const SIS={dis:[['229,216,196',.62,'a',70]],beden:[['22,38,45',1,'u',70],['212,212,204',1,'a',60]],yemek:[['222,221,214',1,'u',90],['27,40,50',.86,'a',110]],yavru:[['14,74,70',1,'u',130]],yok:[['38,44,49',.72,'u',150],['24,29,33',.84,'a',120]],yasiyor:[['166,211,249',1,'u',30],['12,66,70',.92,'a',110]]},ZC=[];
for(const id in SIS)for(const s of SIS[id]){const c=document.createElement('canvas');c.className='zm';c.setAttribute('aria-hidden','true');$('#'+id+' .yz').before(c);ZC.push([id,c,s])}
const yumus=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
const yerles=()=>{if(!M||!M.W)return;const k=M.K.getBoundingClientRect(),H=M.H,ust=q=>$(q).getBoundingClientRect();
  for(const[id,c,[r,m,t,f]]of ZC){const h=c.height=240,x=(c.width=4,c.getContext('2d')),d=x.createImageData(4,h),q=r.split(',').map(Number),e=ust('#'+id+(t==='u'?' .u':' .a')),g=ust('#'+id+' .f'),gb=id==='dis'?H:g.bottom-k.top,gt=id==='dis'?0:g.top-k.top,y0=gb<H-1?Math.min(e.top-k.top,gb-14):e.top-k.top,y1=id==='yasiyor'?gt+6:gt>1?Math.max(e.bottom-k.top,gt+14):e.bottom-k.top;
    for(let j=0;j<h;j++){const Y=(j+.5)/h*H,u=t==='u'?Y-y1+4:y0+4-Y,a=m*(1-yumus(0,f,u));for(let i=0;i<4;i++){const n=(j*4+i)*4;d.data[n]=q[0];d.data[n+1]=q[1];d.data[n+2]=q[2];d.data[n+3]=a*255}}x.putImageData(d,0,0)}
  /* diş: en küçük hâli yazıların arasına bütün olarak sığar */
  const u=ust('#dis .u').bottom-k.top,a=ust('#dis .a').top-k.top;$('#dis').style.setProperty('--ku',kis((a-u-22)/1087,.1,.6).toFixed(3));$('#dis').style.setProperty('--ty',Math.round(u+12)+'px')};
/* ---- altından geçen gölge */
const cs=$('#deniz'),dz=new Deniz(cs),glv=!!dz.g,SK=typeof sakin==='function'?sakin():!!sakin,bak=$('#bak'),byl=$('#boylar');
if(!glv){cs.hidden=true;bak.remove();byl.remove()}else $('#yedek').remove();
const G={ev:0,T:0,t:0,fi:3,fh:3,oran:2,yn:0,ya:0,faz:0,hazir:0,yazi:'',
  yaz(h,s){if(this.yazi===h)return;this.yazi=h;dal($('#gb'),h);dal($('#gs'),s)},
  bastan(){this.ev=0;this.T=0;this.fi=this.fh=3;this.yazi='';this.yaz('Bu kano beş metre.','Altından ne geçiyor, bak.');bak.classList.remove('yok');byl.classList.add('yok');for(const b of byl.querySelectorAll('button'))b.setAttribute('aria-pressed','false')},
  basla(){if(this.ev)return;this.ev=1;this.T=SK?99:0;bak.classList.add('yok');Ses.ton(41,5.5,.22,'sine',.3,58);Ses.ton(62,6,.10,'sine',1.6,46)},
  sec(i,ses){this.fh=i;if(ses)Ses.ton(70-i*9,.9,.12,'sine',0,60-i*9);this.et()},
  et(){const i=Math.round(this.fh);byl.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));byl.style.setProperty('--i',this.fh);this.yaz(BOY[i][1],BOY[i][2])},
  /* sahnenin bütün ölçüleri: metre, saniye */
  kur(dt){const W=M.W,H=M.H,d=dz.d,ks=H<620,ust=ks?128:H<800?158:176,alt=ks?96:112,o0=W*.60/5,oF=(H-ust-alt+24)/24.3,T=this.T,yu=(a,b,v)=>yumus(a,b,v);
    const kf=(ust+9.1*oF)/H,cz=this.ev===0?0:yu(2.0,9.6,T),ol=o0*Math.pow(oF/o0,cz),ky=lerp(.52,kf,cz);
    this.t+=dt*(SK?.25:1);const t=this.t;
    this.fi+=(this.fh-this.fi)*(1-Math.exp(-dt*(SK?30:4.2)));const f=kis(this.fi,0,3),i=Math.min(2,Math.floor(f)),b=lerp(BOY[i][0],BOY[i+1][0],f-i),q=(b-5)/19.3;
    d.olc=ol;d.kam=[0,(ky-.5)*H/ol];d.boy=b;d.gen=lerp(1.17,1,kis(q*3));
    const gl=1-Math.pow(1-kis(T/9.8),1.75),x=lerp(3.7,.75,Math.pow(q,.8)),y=lerp(-.2,.35,q);
    d.yer=[lerp(-1.6,x,yu(0,8,T))+Math.sin(t*.31)*.18,lerp(-21.5,y,gl)+Math.sin(t*.23)*.25];d.yon=lerp(-.22,-.085,yu(0,9,T))+Math.sin(t*.27)*.012;d.der=lerp(15,lerp(2.3,3.3,q),yu(.6,7.2,T));d.var=this.ev?yu(0,1.4,T+(SK?9:0)):0;
    this.faz+=dt*(SK?.2:1)*lerp(3.4,1.25,Math.pow(q,.6))*(1+.5*(1-gl)*(this.ev?1:0));d.kd=this.faz;
    d.kar=Math.sin(t*.8)*.022+.05*Math.exp(-(((T-4.6)/1.3)**2))*Math.sin(T*3.1);d.kac=1+Math.sin(t*1.1)*.006;
    if(this.ev===1){this.T+=dt;if(this.T>9.4){this.ev=2;byl.classList.remove('yok');this.et()}else if(this.T>5.2)this.yaz('Hâlâ bitmedi.','Kanonun altından geçiyor.');else if(this.T>1)this.yaz('Bir şey geliyor.','Derinden yükseliyor.')}
    else if(this.ev===2)this.T=Math.max(this.T,20)},
  ciz(tek){if(glv&&this.hazir)dz.ciz(this.t,cs.width/M.W,tek)},
  boyut(){if(!M||!glv)return;tuval(cs,M,this.oran);this.kur(0);this.ciz()}};
if(glv){bak.addEventListener('click',()=>G.basla());byl.addEventListener('click',e=>{const b=e.target.closest('button');b&&G.sec(+b.dataset.i,1)});
 let id=null,x0,y0,f0,ok;cs.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;f0=G.fh;ok=0});
 cs.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-x0,dy=e.clientY-y0;if(!ok&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)*1.2)ok=1;if(ok&&G.ev===2){G.fh=kis(f0+dx/M.W*3.6,0,3);G.et()}});
 const bit=e=>{if(e.pointerId!==id)return;id=null;const s=Math.hypot(e.clientX-x0,e.clientY-y0);if(e.type==='pointerup'&&s<10)G.basla();if(G.ev===2)G.sec(Math.round(G.fh),ok)};cs.addEventListener('pointerup',bit);cs.addEventListener('pointercancel',bit)}
else{$('#gb').textContent='Bu kano beş metre.';$('#gs').textContent='Altından geçen megalodon 24 metre olabilir. Beyaz köpekbalığı ise kano kadardır.'}
/* ---- geçiş: dev gerçek diş sayfaya saplanır, tırtıklı kenarı sayfayı ikiye yarar, yarılar iki yana itilir */
let disR=null,disD=null,disG=null;const disAl=()=>disR||(disR=GL.yuk('megalodon/gecis.webp').then(i=>disR=i).catch(()=>disR=null));
const gecis=GecGL(`uniform sampler2D di;uniform float dv;
/* tırtık: diş kenarındaki gibi sık ve biraz düzensiz */
float tir(float y,float s){float k=y*84.+s;return (abs(fract(k)-.5)*2.-.5)*.0052*(.35+1.3*h1(vec2(floor(k),s)))+(gur(vec2(y*9.,s))-.5)*.014+(gur(vec2(y*47.,s+3.))-.5)*.006;}
vec4 dis(vec2 q){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec4(0.);return texture(di,q);}
void main(){float yy=y>0.?v.y:1.-v.y,or=en.x/en.y;vec2 q=vec2((v.x-.5)*or,yy);
 float e=p<.16?.10*smoothstep(0.,.16,p):.10+.90*pow((p-.16)/.84,1.35);
 float sar=sin(p*70.)*.0035*smoothstep(0.,.05,p)*(1.-smoothstep(.12,.45,p));q.x+=sar;
 float gen=max(or*1.62,.86),boy=gen/.798,uc=-.10+e*(1.22+boy),ust=uc-boy;
 float ax=.02*(yy-.5);
 /* diş */
 vec2 dq=vec2((q.x-ax)/gen+.5,(yy-ust)/boy);vec4 d=dis(dq);
 vec4 g1=textureLod(di,clamp(dq-vec2(.0,.02),0.,1.),4.5);float gog=dq.y>-.1&&dq.y<1.04&&dq.x>-.05&&dq.x<1.05?g1.a:0.;
 /* sayfanın yarıları: dişin o yükseklikteki yarı genişliği kadar itilir */
 float s=q.x-ax,yn=s<0.?-1.:1.,u=clamp((uc-yy)/boy,0.,1.);
 float yg=gen*.5*pow(u,.72)*1.04+(yy<uc?.004:0.);yg=max(yg,(yy<ust+boy*.12)?gen*.5*1.05:0.);
 float cat=smoothstep(0.,.10,uc+.13-yy);
 float x=abs(s)-yg,k=tir(yy,yn*7.);vec4 c=vec4(0.);
 if(x>k*cat){vec2 m=vec2(ax+yn*x,yy);float eg=yg*.22;m.y+=eg*(x)*.9*(1.);vec2 uv=vec2(m.x/or+.5,m.y);uv.y=y>0.?uv.y:1.-uv.y;
  if(uv.x>=0.&&uv.x<=1.&&uv.y>=0.&&uv.y<=1.){vec3 a0=texture(a,uv).rgb;float kn=x-k;
   a0*=1.-.38*exp(-max(kn-.006,0.)/.05)*cat*smoothstep(0.,.02,yg+.01);
   a0=mix(a0,vec3(.96,.955,.93),smoothstep(.0042,.0026,kn)*cat*step(.0005,yg+.0006*cat));c=vec4(a0,1.);}}
 /* yeni sayfaya düşen gölge */
 float gl=max(gog*.55,(x<k&&x>-.07&&yy<uc)?.30*exp((x-k)/.03):0.);c=mix(vec4(0.,0.,0.,gl),c,c.a);
 vec3 dr=d.rgb;float pr=pow(clamp(1.-abs(dq.x-.40-.12*sin(p*5.))*5.,0.,1.),3.)*smoothstep(.42,.75,dq.y);dr+=pr*.10*d.a;
 c=vec4(dr,d.a)+c*(1.-d.a);
 float so=1.-smoothstep(.97,1.,p);o=c*so;}`,1150,()=>{for(let i=0;i<14;i++)Ses.vur(900+R()*1500,1.6,.018,.10,'bandpass',.05+i*.045+R()*.01);Ses.vur(140,.8,.5,.30,'lowpass',.12,60)},(g,u)=>{if(!disR||disR.then)return;if(disG!==g){disG=g;disD=GL.doku(g,disR,{alfa:true,mip:true})}g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,disD);u.di&&g.uniform1i(u.di,1);g.activeTexture(g.TEXTURE0)});
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5);disAl()}},
 golge:{oyun:glv?1:0,async yukle(){while(!M)await bekle(5);if(glv){try{await dz.yukle();G.hazir=1}catch(e){}}G.boyut()},gir(){if(glv){G.bastan();G.boyut()}},boyut(){G.boyut()},dur(){G.ciz()},
  her(z,dt){if(!glv)return;dt=Math.min(dt||0,.05);G.kur(dt);G.ciz(1);
   /* yavaş telefonda çözünürlük düşer */if(dt>0){G.yn++;G.ya+=dt;if(G.yn>=45){const o=G.ya/G.yn;G.yn=G.ya=0;if(o>.026&&G.oran>1){G.oran=Math.max(1,G.oran*.8);tuval(cs,M,G.oran)}}}}},
 dis:{gir(){const e=$('#dis');e.classList.remove('dv');clearTimeout(this.z);if(SK)e.classList.add('dv');else this.z=setTimeout(()=>e.classList.add('dv'),1500)},cik(){clearTimeout(this.z)}}};
new Motor({sn,gec:async function(...a){if(!disR||disR.then){await Promise.race([disAl(),bekle(400)])}return gecis.apply(this,a)},boyut(){yerles()},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all(['400 40px Sigmar','500 18px "Inclusive Sans"','700 18px "Inclusive Sans"'].map(f=>document.fonts.load(f,'Şğıİ'))),bekle(2500)]).catch(()=>{});yerles();document.fonts.addEventListener?.('loadingdone',()=>yerles());glv&&G.bastan();G.boyut()}});
