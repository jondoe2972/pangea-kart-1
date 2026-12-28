'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Genç beluga (kapak ve oyun)", "Sheila Sund from Salem, United States, Wikimedia Commons, CC BY 2.0"], ["Suyun altında beluga", "NOAA Photo Library, Wikimedia Commons, kamu malı"], ["Nefes alan beluga", "Ansgar Walk, Wikimedia Commons, CC BY-SA 2.5"], ["Beluga sürüsü", "Ansgar Walk, Wikimedia Commons, CC BY 2.5"], ["Beluganın alnı", "Lars Plougmann, Flickr, CC BY-SA 2.0"], ["Cama eğilen beluga", "David Paul Ohmer, Flickr, CC BY 2.0"], ["Su fışkırtan belugalar", "Dafna Ben nun, Wikimedia Commons, CC BY-SA 4.0"], ["Koyu ve beyaz sırt", "Janice Waite, NOAA, Wikimedia Commons, kamu malı"], ["Sığ suda belugalar", "Henrik Kibak, iNaturalist, CC BY 4.0"], ["Nefes deliği", "Henrik Kibak, iNaturalist, CC BY 4.0"], ["Deniz buzu ve çatlak", "NASA"], ["Rus buzkıranı", "ВикиКорректор, Wikimedia Commons, kamu malı"], ["Hvaldimir teknenin yanında", "Ein Dahmer, Wikimedia Commons, CC BY-SA 4.0"], ["Hvaldimir ve balıkçı teknesi", "Ein Dahmer, Wikimedia Commons, CC BY-SA 4.0"], ["Beluga kuyruğu", "Luca Galuzzi ( Lucag ), Wikimedia Commons, CC BY-SA 2.5"]],OY=3,NOT='Fotoğrafların renkleri birbirine yaklaştırıldı, kenarları uzatıldı, kapaktaki fotoğraf döndürüldü. Ses hikâyesindeki belugalar NOC değil, başka belugalar. Buzkıran da Moskva değil, başka bir Rus buzkıranı. Oyundaki sesler bilgisayarla üretildi.';
const HARF=(s,f)=>[...s].map((c,i)=>`<i style="--n:${i};${f?f(i):''}">${c}</i>`).join('');
const S=[
['kapak','<h1 aria-label="Beluga">'+HARF('BELUGA',i=>`--y:${[3.6,1.5,.2,0,.9,2.9][i]}cqh;--r:${[-13,-8,-3,2,7,12][i]}deg`)+'</h1><div class="alt"><p>Alnının şeklini değiştirebilen ve insan sesini taklit edebilen beyaz bir balinadır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['noc','<div class="yuk soru"><h2><span>“BANA</span><span>ÇIKMAMI KİM</span><span>SÖYLEDİ?”</span></h2><p>1984’te San Diego’da bir dalgıç sudan çıktı ve bunu sordu. Oysa kimse konuşmamıştı.</p></div><div class="alt"><p>Ses, havuzdaki balinadan gelmişti. Balinanın adı <b>NOC</b> idi ve bir belugaydı.</p></div>','x',''],
['taklit','<h2>İNSAN GİBİ KONUŞMAYA ÇALIŞTI</h2><p>Bunu ona kimse öğretmedi. NOC sesini çok kalınlaştırdı ve insan sesine yaklaştırdı. Bunun için burnundaki hava keselerini iyice şişiriyordu.</p><p>Kelime söylemiyordu. Ama duyanlar uzakta <b>iki kişinin konuştuğunu</b> sanıyordu.</p><p>Dört yıl kadar böyle ses çıkardı. Büyüyünce bıraktı.</p>','a',''],
['ses','','',''],
['suru','<h2>DENİZLERİN KANARYASI</h2><p>Denizciler ona bu adı verdi. Beluga ıslık çalar, cıvıldar, gıcırdar ve tıkırdar.</p><p>Tıkırtısının işi başkadır. Ses balığa çarpıp geri döner. Beluga bu <b>yankıyı</b> dinler ve avını karanlık suda bile bulur.</p>','a',''],
['alin','<h2>ALNI <span class="jole">'+HARF('JÖLE')+'</span> GİBİ OYNAR</h2><p>Alnı yağla doludur. Kaslarıyla onu öne iter, bastırır, yassıltır ya da titretir.</p><p>2024’te araştırmacılar beş ayrı şekil saydı. Belugalar bunları birbirleriyle ilgilenirken <b>34 kat</b> daha sık yapıyordu. Titretmeyi en çok erkekler, dişilerin yanında yapıyordu.</p>','a',''],
['boyun','<h2>BAŞINI SANA ÇEVİREBİLİR</h2><p>Çoğu balinanın boyun kemikleri birbirine kaynaşmıştır. Bakmak için bütün gövdesini döndürür.</p><p>Belugada <b>yedi boyun kemiği</b> de ayrıdır. Başını sağa sola çevirir, aşağı yukarı sallar. Geri geri de yüzebilir.</p>','a',''],
['fiskir','<div class="yuk"><h2>AĞZINDAN SU FIŞKIRTIR</h2><p>Deniz dibindeki çamura su püskürtür ve altında saklanan avını ortaya çıkarır. Sonra onu <b>elektrikli süpürge gibi</b> içine çeker.</p></div>','x acik',''],
['gri','<div class="yuk"><h2>BEYAZ DOĞMAZ</h2><p>Yavru koyu gri doğar ve rengi yıllar içinde açılır. Dişiler yedi, erkekler dokuz yaş civarında bembeyaz olur.</p><p>Fotoğraftaki koyu sırt genç bir belugaya ait. Beyaz renk büyükleri buzların arasında <b>gizler.</b></p></div>','x',''],
['soyun','<div class="yuk"><h2>YAZIN DERİSİNİ DEĞİŞTİRİR</h2><p>Kış boyunca derisi sararır. Yazın sığ nehir ağızlarına girer ve <b>çakıllara sürtünür.</b> Eski deri dökülür, altından yine beyaz deri çıkar.</p><p>Yavrular da yazın doğar. Anne yavrusunu iki yıla yakın emzirir.</p></div>','x',''],
['buz','<h2>SIRTINDA YÜZGEÇ YOK</h2><p>Yüzgeci olsaydı buzun altında takılırdı. Onun yerine sırtında sert bir çıkıntı vardır. İnce buzu başıyla ve sırtıyla kırıp nefes alır.</p><p>Fotoğraftaki delik onun <b>burnudur.</b> Bir nefesle 20 dakika kadar dayanabilir.</p>','a',''],
['kapan','<div class="yuk kapan"><span class="var">2.000</span><h2>BELUGA BUZUN ALTINDA KALDI</h2></div><div class="kapan"><div class="alt"><p>Aralık 1984’te rüzgâr, Rusya’nın Alaska’ya bakan kıyısında bir boğazı buzla doldurdu. Yaklaşık iki bin beluga açık denize çıkamadı.</p><p>Nefes almak için yalnız <b>birkaç delik</b> kalmıştı. O delikler de gittikçe küçülüyordu.</p></div></div>','x acik',''],
['gemi','<h2>GEMİ ONLARA MÜZİK ÇALDI</h2><p>Şubat 1985’te Moskva adlı buzkıran buzu yarıp geldi. Belugalar pervanenin gürültüsünden korktu ve yaklaşmadı.</p><p>Gemiciler hoparlörü açtı. O günkü Sovyet haberlerine göre en çok <b>klasik müziği</b> sevdiler. Sürü geminin peşine takıldı ve açık denize ulaştı.</p>','a',''],
['casus','<div class="alt"><h2>CASUS DİYE ANILAN BELUGA</h2><p>2019’da Norveç’te balıkçılara bu beluga yanaştı. Üstünde bir kemer, kemerde kamera takılacak bir yer vardı. Kemerde İngilizce <b>“St. Petersburg ekipmanı”</b> yazıyordu.</p><p>Ona Hvaldimir dediler. “Hval” Norveççe balina demek, gerisi Vladimir Putin’den geliyor.</p></div>','x',''],
['olum','<h2>GERÇEKTEN CASUS MUYDU?</h2><p>Kesin bilinmiyor. Rusya hiç açıklama yapmadı. İnsana alışıktı ve teknelerin yanından ayrılmıyordu.</p><p>31 Ağustos 2024’te ölü bulundu. Vurulduğu söylendi ama incelemede <b>kurşun izi çıkmadı.</b> Ağzına 35 santimlik bir sopa sıkışmıştı. Yarası büyük olasılıkla mikrop kapmıştı.</p>','a',''],
['sorular','<h2>MERAK EDİLENLER</h2><dl><div><dt>NE KADAR BÜYÜKTÜR?</dt><dd>Erkekler yaklaşık 5,5 metre, dişiler 4 metredir. Ağırlığı 1.600 kiloya çıkabilir.</dd></div><div><dt>NEREDE YAŞAR?</dt><dd>Kanada, Alaska, Grönland ve Rusya’nın buzlu kuzey denizlerinde.</dd></div><div><dt>NE YER?</dt><dd>Somon, ringa, karides ve yengeç. Avını çiğnemeden yutar.</dd></div><div><dt>DÜŞMANI KİMDİR?</dt><dd>Katil balina ve kutup ayısı. Ayı, buza sıkışan belugayı avlar.</dd></div><div><dt>KAÇ YIL YAŞAR?</dt><dd>90 yıla kadar yaşayabilir.</dd></div><div><dt>BELUGA HAVYARI ONDAN MI ÇIKAR?</dt><dd>Hayır. O havyar aynı adı taşıyan bir mersin balığının yumurtasıdır. İkisinin adı da Rusça “beyaz” sözünden gelir.</dd></div></dl>','u',''],
['bitis','<h2>ANLATACAK ÇOK ŞEYİ VAR</h2><p>Beluga duyduğunu taklit eder, alnını oynatır ve yüzünü sana döner. <b>Ne demek istediğini</b> ise henüz çözemedik.</p><div class="ikili"><button data-git="3">Yeniden çiz</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
const rnd=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
/* geçiş: sayfa bir ses kaydının çubuklarından açılır */
const CN=19;
function cubuk(i,e,n,W,H){const o=n*37,a=kad(0,.16,e)*(.35+.65*kad(-.1,.35,e)),son=.40+.24*rnd(i+o)+.10*Math.abs(i-(CN-1)/2)/CN,q=kad(son,son+.27,e),ses=Math.abs(Math.sin(i*.83+o+e*17)*.62+Math.sin(i*2.1-e*23+o)*.38),zarf=.45+.55*Math.sin(3.1416*(i+.5)/CN),y=a*(.012+.25*ses*zarf)*(1-q)+q*.60,en=W/CN,w=en*(.46+.56*kad(.0,1,q)),x=(i+.5)*en;return{x,w,y:y*H,r:Math.min(w/2,y*H)*(1-kad(.75,1,q)),q}}
function kes(z,yeni,e,n,W,H){const s=z.style;if(!yeni){s.setProperty('--k',(.62*kad(0,.35,e)).toFixed(3));return}if(e>.985){s.clipPath='none';s.setProperty('--k',0);return}let d='';for(let i=0;i<CN;i++){const{x,w,y,r}=cubuk(i,e,n,W,H),l=x-w/2,m=x+w/2,u=H*.5-y,v=H*.5+y,f=k=>k.toFixed(1);d+=`M${f(l)} ${f(u+r)}A${f(r)} ${f(r)} 0 0 1 ${f(l+r)} ${f(u)}L${f(m-r)} ${f(u)}A${f(r)} ${f(r)} 0 0 1 ${f(m)} ${f(u+r)}L${f(m)} ${f(v-r)}A${f(r)} ${f(r)} 0 0 1 ${f(m-r)} ${f(v)}L${f(l+r)} ${f(v)}A${f(r)} ${f(r)} 0 0 1 ${f(l)} ${f(v-r)}Z`}s.clipPath=`path("${d}")`;s.setProperty('--k',0)}
const temiz=()=>{};
function ust(c,e,n,W,H){for(let i=0;i<CN;i++){const{x,w,y,r,q}=cubuk(i,e,n,W,H),a=(1-kad(.0,.5,q))*kad(0,.06,e);if(a<.02)continue;c.globalAlpha=a;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.roundRect(x-w/2,H*.5-y,w,2*y,Math.max(.1,r));c.stroke()}c.globalAlpha=1}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- ortak ---- */
const KOYU=[0,1,2,3,4,5,6,8,9,10,12,13,14,15,16];
/* ---- oyun: ses çiz. Parmağın yüksekliği sesin inceliği olur, beluga aynı çizgiyi kendi sesiyle söyler ---- */
const Z=L[OY].z,C=L[OY].m,K=L[OY].t,EL=$('#el'),IP=$('#ipucu',K);Z.classList.add('cizim');K.dataset.mod='bekle';
const CZ=document.createElement('canvas'),q2=CZ.getContext('2d');CZ.id='cz';Z.insertBefore(CZ,K);
/* fotoğraf: alın sese göre öne çıkar ve titrer, baş hafifçe sallanır */
const g=C.getContext('webgl',{antialias:false});let PR=null,hazirGl=false;const DR=new Image,ALIN=[.515,.485];
if(g){const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o};PR=g.createProgram();
 g.attachShader(PR,mk(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
 g.attachShader(PR,mk(g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec4 r;uniform vec2 e,c,d,o;uniform float R;
 void main(){vec2 p=v*e;vec2 q=p-c;float a=max(R*R-dot(q,q),0.),m=dot(d,d),w=a/(a+m+.0001);w*=w;vec2 s=(p-d*w-o-r.xy)/r.zw;gl_FragColor=vec4(texture2D(t,s).rgb,1.);}`));
 g.linkProgram(PR);if(g.getProgramParameter(PR,g.LINK_STATUS)){g.useProgram(PR);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(PR,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  DR.onload=()=>{g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,DR);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);hazirGl=true};DR.src=KLS+'/ses.avif'}}
const U=n=>g.getUniformLocation(PR,n);
const kare=()=>{const W=yol.clientWidth,H=yol.clientHeight,o=Math.max(W/1080,H/2340);return{W,H,x:(W-1080*o)/2,y:(H-2340*o)/2,w:1080*o,h:2340*o}};
/* ses */
let AC=null;const hz=y=>320*Math.pow(6.2,1-kos(0,1,y));
function ses(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(_){AC=null}return AC}
let TON=null;
function tonAc(y){const a=ses();if(!a)return;const o=a.createOscillator(),k=a.createGain();o.type='sine';o.frequency.value=hz(y);k.gain.setValueAtTime(0,a.currentTime);k.gain.linearRampToValueAtTime(.16,a.currentTime+.04);o.connect(k).connect(a.destination);o.start();TON={o,k}}
function tonKapa(){if(!TON)return;const t=AC.currentTime;TON.k.gain.cancelScheduledValues(t);TON.k.gain.setTargetAtTime(0,t,.03);TON.o.stop(t+.25);TON=null}
/* belugaca: aynı çizgi, biraz ince, cıvıltılı ve hafif gıcırtılı */
function belugaSes(a,D,sure,t0){const N=Math.max(8,Math.round(sure*60)),f=new Float32Array(N),v=new Float32Array(N);for(let i=0;i<N;i++){const s=i/(N-1)*sure,y=yerde(D,s)[1];f[i]=hz(y)*1.5*(1+.045*Math.sin(s*2*Math.PI*11)+.02*Math.sin(s*2*Math.PI*4.3));v[i]=.13*Math.min(1,s/.06,(sure-s)/.12)*(.62+.38*Math.sin(s*2*Math.PI*17+1))}v[0]=v[N-1]=0;
 const k=a.createGain(),b=a.createBiquadFilter();b.type='peaking';b.frequency.value=2300;b.gain.value=7;b.Q.value=1.2;for(const[c,h,t]of[[1,1,'sine'],[2.01,.32,'sine'],[3.02,.14,'triangle']]){const o=a.createOscillator(),w=a.createGain();o.type=t;o.frequency.setValueCurveAtTime(f.map(x=>x*c),t0,sure);w.gain.value=h;o.connect(w).connect(k);o.start(t0);o.stop(t0+sure+.02)}
 k.gain.value=0;k.gain.setValueCurveAtTime(v,t0,sure);k.connect(b).connect(a.destination);
 const y=a.createDelay(1),z=a.createGain();y.delayTime.value=.23;z.gain.value=.26;b.connect(y).connect(z).connect(a.destination)}
/* D: [saniye, yükseklik 0-1, x, y] */
function yerde(D,s){let i=1;while(i<D.length-1&&D[i][0]<s)i++;const a=D[i-1],b=D[i]||a,t=b[0]>a[0]?kos(0,1,(s-a[0])/(b[0]-a[0])):0;return a.map((v,j)=>v+(b[j]-v)*t)}
const G={D:[],ciz:0,t0:0,cev:0,ct:0,tur:0,alan:[0,1]};let HAL=[];
const alan=()=>{const c=kare();return[c.H*.15,c.H*.62]};
function mod(m){K.dataset.mod=m;yol.style.overflowY=m==='oyna'?'hidden':'';EL.hidden=m!=='oyna'}
function sus(){tonKapa();G.ciz=0;G.cev=0}
function basla(){sus();Object.assign(G,{D:[],tur:0});HAL=[];ses();IP.textContent='Parmağını bas ve bir çizgi çiz';mod('oyna')}
for(const b of K.querySelectorAll('.basla'))b.onclick=basla;
KB.gec=()=>{if(K.dataset.mod!=='oyna')return false;sus();mod('bitti');return true};
const yr=e=>{const r=yol.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},nok=(x,y)=>{const[a,b]=alan();return[(performance.now()-G.t0)/1000,kos(0,1,(y-a)/(b-a)),x,kos(a,b,y)]};
function bitir(){if(!G.ciz)return;G.ciz=0;tonKapa();const s=G.D.at(-1)[0];if(s<.3||G.D.length<4){G.D=[];IP.textContent='Biraz daha uzun çiz';return}IP.textContent='Beluga dinledi';G.cev=1;G.sure=s;G.ct=performance.now()/1000+.55;if(AC)try{belugaSes(AC,G.D,s,AC.currentTime+.55)}catch(_){}}
EL.addEventListener('pointerdown',e=>{if(G.cev)return;const[x,y]=yr(e);try{EL.setPointerCapture(e.pointerId)}catch(_){}G.ciz=1;G.t0=performance.now();G.D=[nok(x,y)];HAL=[];tonAc(G.D[0][1]);IP.textContent='Dinliyor'});
EL.addEventListener('pointermove',e=>{if(!G.ciz)return;const n=nok(...yr(e));G.D.push(n);if(TON)TON.o.frequency.setTargetAtTime(hz(n[1]),AC.currentTime,.015);if(n[0]>6)bitir()});
for(const t of['pointerup','pointercancel'])EL.addEventListener(t,bitir);
let sg=0,sv=0,bs=0,sonHal=0;
function cizgi(D,s,renk,kal){q2.strokeStyle=renk;q2.lineWidth=kal;q2.lineCap=q2.lineJoin='round';q2.beginPath();let ilk=1;for(const n of D){if(n[0]>s)break;ilk?q2.moveTo(n[2],n[3]):q2.lineTo(n[2],n[3]);ilk=0}if(s<D.at(-1)[0]){const n=yerde(D,s);q2.lineTo(n[2],n[3])}q2.shadowColor='rgba(0,8,16,.75)';q2.shadowBlur=10;q2.stroke();q2.shadowBlur=0}
function oyunCiz(t,dt){const c=kare(),d=Math.min(2,devicePixelRatio||1),w=Math.round(c.W*d),h=Math.round(c.H*d),m=K.dataset.mod;for(const k of[C,CZ])if(k.width!==w||k.height!==h){k.width=w;k.height=h}
 q2.setTransform(d,0,0,d,0,0);q2.clearRect(0,0,c.W,c.H);const an=performance.now()/1000,ax=c.x+c.w*ALIN[0],ay=c.y+c.h*ALIN[1];let gur=0,yk=.5;
 if(G.cev){const s=an-G.ct;if(s>=0){const n=yerde(G.D,Math.min(s,G.sure));gur=s<G.sure?.7+.3*Math.sin(s*60):0;yk=n[1];if(gur&&IP.textContent!=='Şimdi beluga söylüyor')IP.textContent='Şimdi beluga söylüyor';if(gur&&an-sonHal>.16){sonHal=an;HAL.push({t:an,y:n[1]})}}
  if(s>G.sure+.9){G.cev=0;G.tur++;if(G.tur>=3){if(m==='oyna')mod('bitti')}else IP.textContent=G.tur===1?'Bir ses daha çiz':'Bu kez zor bir şey dene'}}
 if(m==='bekle'){gur=.35*Math.max(0,Math.sin(t*1.3))**2}
 /* alından yayılan ses halkaları */
 HAL=HAL.filter(o=>an-o.t<1.5);for(const o of HAL){const f=(an-o.t)/1.5;q2.globalAlpha=(1-f)*.5;q2.strokeStyle='#ff9db0';q2.lineWidth=2.5;q2.beginPath();q2.arc(ax+c.w*.06,ay-c.h*.02,c.w*(.13+f*(.55+.35*(1-o.y))),-2.25,-.05);q2.stroke()}q2.globalAlpha=1;
 if(m==='bekle'){/* örnek çizgi */const s=(t*.42)%1.5,a=s<1.1?1:1-(s-1.1)/.4,D=[];for(let i=0;i<=40;i++)D.push([i/40,0,c.W*(.12+.76*i/40),c.H*(.25-.075*Math.sin(i/40*7.2)*(1-.3*i/40)-.02*i/40)]);q2.globalAlpha=Math.max(0,a)*.9;cizgi(D,Math.min(1,s),'#fff',5);q2.globalAlpha=1}
 else if(G.D.length>1){q2.globalAlpha=G.cev?.34:.96;cizgi(G.D,99,'#fff',7);q2.globalAlpha=1;if(G.cev&&an>G.ct){const s=Math.min(an-G.ct,G.sure);cizgi(G.D,s,'#ff8fa5',9);const n=yerde(G.D,s);if(gur){q2.fillStyle='#fff';q2.beginPath();q2.arc(n[2],n[3],9,0,7);q2.fill()}}}
 if(!g||!hazirGl){C.style.opacity=0;return}C.style.opacity=1;
 sv+=((gur*(.6+.7*(1-yk))-sg)*520-sv*13)*Math.min(dt,.02);sg+=sv*Math.min(dt,.02);bs+=((G.ciz?1:gur?-.6+Math.sin(an*9)*.5:0)-bs)*Math.min(1,dt*5);
 const B=c.w*.075*sg;g.viewport(0,0,w,h);g.uniform4f(U('r'),c.x,c.y,c.w,c.h);g.uniform2f(U('e'),c.W,c.H);g.uniform2f(U('c'),ax+B*.6,ay-B*.8);g.uniform2f(U('d'),B*.6+Math.sin(an*47)*gur*c.w*.006,-B*.8);g.uniform2f(U('o'),0,-c.h*.006*bs);g.uniform1f(U('R'),c.w*.175);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
hazir=i=>{$('#k').classList.toggle('ak',KOYU.includes(i));L[i].z.classList.add('gor');if(i!==OY&&K.dataset.mod!=='bekle'){sus();G.D=[];HAL=[];mod('bekle')}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.ciz)bitir();if(AC)AC.suspend()}else if(AC)AC.resume()});
let once=0,g0=0;(function don(z){const t=z/1000,dt=Math.min(.04,t-once);once=t;ciz();const p=KB.p,q=!gec.hidden;if(g0&&!q)temiz();g0=q;if(Math.abs(p-OY)<1)oyunCiz(t,dt);requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
