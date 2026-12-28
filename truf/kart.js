'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, siyah trüf", "elisabetta ventura, Unsplash"], ["Meşenin çevresindeki çıplak toprak", "Marianne Casamance, CC BY-SA 3.0, Wikimedia Commons"], ["Kesilmiş yaz trüfü", "Rippitippi, Kamu malı, Wikimedia Commons"], ["Trüf arayan domuz", "Vayssie Robert Robert Vayssié, CC BY-SA 3.0, Wikimedia Commons"], ["Lagotto Romagnolo köpeği", "Jcr13, Kamu malı, Wikimedia Commons"], ["Beyaz trüfler", "CHUTTERSNAP, Unsplash"], ["Siyah trüfler", "elisabetta ventura, Unsplash"], ["Üstüne trüf dilimlenmiş makarna", "Missvain, CC BY 4.0, Wikimedia Commons"], ["Geçişteki trüf dilimi", "Daieuxetdailleurs, CC BY-SA 4.0, Wikimedia Commons"]],OY=-1,NOT='Trüflerin ve köpeğin çevresi silinip renkli zemine yerleştirildi. Bazı fotoğraflar ekrana göre kırpıldı, alt kısımları fotoğrafın kendi renkleriyle uzatıldı.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['hardal','<h1>Trüf<br>Mantarı</h1><img class="kp" src="truf/truf.avif" alt="Pürüzlü siyah kabuklu trüf mantarı"><div class="alt"><b>Toprağın altında büyüyen bu mantar, dünyanın en pahalı yiyeceklerinden biri.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['agac','<h2>Neden toprağın altında?</h2><p>Trüf, meşe ve fındık gibi ağaçların köklerine tutunarak yaşar. Ağaca su ve mineral taşır, karşılığında ağaçtan şeker alır.</p><p>Çevresindeki otların büyümesini de engeller. Fotoğraftaki ağacın etrafındaki çıplak halka, aşağıda trüf olabileceğini gösterir.</p><p>Türkiye’de de var. Denizli, Muğla ve Aydın’daki ormanlarda doğal olarak yetişiyor.</p>','a','linear-gradient(#1a240800 38%,#1a2408d8 53%,#1a2408)'],
['yesil','<h2>Neden bu kadar kokuyor?</h2><p>Çoğu mantar sporlarını rüzgâra bırakır. Trüf toprağın altında olduğu için bunu yapamaz.</p><img class="ke" src="truf/kesik.avif" alt="İçi kahverengi, beyaz damarlı kesilmiş trüf"><p>Onun yerine güçlü bir koku yayar.</p><p>Kokuyu alan hayvanlar toprağı kazıp trüfü yer.</p><p>Sporlar da dışkılarıyla ormanın başka köşelerine dağılır.</p><p style="clear:both">Trüfü kesince içinden mermer gibi beyaz damarlar çıkar.</p>','x','none'],
['domuz','<h2>Domuzla trüf aramak</h2><p>Avrupa’da trüfü yüzyıllarca domuzlar buldu. Kokuyu toprağın üstünden alıyor, eğitim bile gerekmiyordu.</p><p>Ama bir sorun vardı. Domuz trüfü seviyor ve bulduğunu yiyordu.</p><p>Kazarken mantarın toprak altındaki ince iplerine de zarar veriyordu. İtalya 1985’te domuzla aramayı yasakladı.</p>','a','linear-gradient(#2a140400 38%,#2a1404d8 53%,#2a1404)'],
['mavi','<h2>Şimdi iş köpeklerde</h2><p>Köpek de kokuyu alıyor, ama trüfü yemeye pek meraklı değil. Bulunca bir ödül maması ona yetiyor.</p><p>Fotoğraftaki Lagotto Romagnolo, İtalya’nın ünlü trüf köpeği. Eskiden su kuşu avında kullanılırdı.</p><p>Köpek yeri gösterince sahibi toprağı küçük bir aletle dikkatle açıyor.</p><img class="kg" src="truf/kopek.avif" alt="Kıvırcık kahverengi tüylü Lagotto köpeği">','x','none'],
['beyaz','<h2>Kilosu ne kadar?</h2><p>İyi bir siyah trüfün kilosu çoğu zaman 1.000 avroyu geçiyor. Fotoğraftaki gibi beyaz trüfler daha da pahalı, çünkü onları yetiştirmek çok zor.</p><p>2007’de Makaolu iş insanı Stanley Ho, tek bir beyaz trüfe 330.000 dolar ödedi. Bu bir yardım açık artırmasıydı.</p>','a','linear-gradient(#120a0a00 44%,#120a0ad0 60%,#120a0a)'],
['yigin','<h2>Tarlada yetişir mi?</h2><p>Siyah trüf yetişir, ama sabır ister. Fransa’da 1800’lerin başında çiftçiler, trüflü meşelerin palamudunu ekerek bunu başardı.</p><p>Bugün köküne trüf aşılanmış fidanlar dikiliyor. İlk ürün için 7-10 yıl beklemek gerekiyor.</p>','x','none'],
['makarna','<h2>Nasıl yenir?</h2><p>Siyah trüf genelde sıcak makarnanın, yumurtanın ya da pilavın üstüne incecik dilimlenir. Birkaç dilim bütün tabağı kokutur.</p><p>Beyaz trüf pişirilmez, çünkü ısı kokusunu uçurur.</p><p>Marketteki trüf yağlarının çoğunda ise gerçek trüf yok. Koku, laboratuvarda yapılan tek bir maddeden geliyor.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#17120f00 34%,#17120fd8 48%,#17120f)']];
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
/* yazı katmanındaki resimler kart açılırken yüklenip çözülür; sayfaya yaklaşınca yeniden çözülür ki hızlı geçişte boş kalmasın */
const ONC=[];sah.querySelectorAll('article img').forEach(x=>{x.decoding='sync';x.fetchPriority='high';const q=new Image;q.fetchPriority='high';q.src=x.src;ONC.push(q);q.decode().catch(()=>{})});
const coz=s=>{for(const i of[s,s+1,s+2,s-1])if(L[i])L[i].t.querySelectorAll('img').forEach(x=>x.decode&&x.decode().catch(()=>{}))};
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);coz(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* geçiş: gerçek trüf dilimleri yukarıdan düşüp ekrana serilir, her dilimin içi yeni sayfaya açılan bir pencere olur */
const DL=new Image;DL.src='truf/dilim.avif';
const YR=[[.24,.14,0],[.78,.24,.07],[.4,.4,.13],[.86,.55,.19],[.14,.62,.24],[.56,.74,.29],[.2,.93,.34],[.86,.92,.38]];
const kn=t=>t<.62?Math.pow(t/.62,2):1-Math.sin((t-.62)/.38*Math.PI)*.045;
const dl=(j,e,W,H)=>{const z=YR[j],t=sin(0,1,(e-z[2])/.3),q=kn(t),b=yum(sin(0,1,(e-z[2]*.55-.36)/.42)),g=b*b;return{t,x:z[0]*W+(1-q)*(rast(j)-.5)*W*.7,y:z[1]*H-(1-q)*H*1.15,r:W*(.235+.05*rast(j+4))*(1+.7*(1-q))+g*W*1.05,a:(rast(j+2)-.5)*1.6+(1-q)*(rast(j+8)>.5?4:-4),i:b?.12+.88*Math.pow(b,.45):0}};
/* dilimin tırtıklı iç kenarı */
const pen=(d,k=1)=>{const R=d.r*d.i*.93*k;if(R<1)return'';let s='';for(let i=0;i<40;i++){const a=i/40*6.2832+d.a,q=R*(1+.035*Math.sin(i*2.1)+.025*Math.sin(i*5.3));s+=(i?'L':'M')+(d.x+Math.cos(a)*q).toFixed(1)+' '+(d.y+Math.sin(a)*q).toFixed(1)}return s+'Z'};
const yolu=(e,W,H)=>YR.map((_,j)=>pen(dl(j,e,W,H))).join('');
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',.22*Math.min(1,e*3));return}const d=yolu(e,W,H);z.style.clipPath=e>.93?'none':d?`path("${d}")`:'inset(100% 0 0 0)';z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){if(!DL.naturalWidth)return;const s=1-sin(0,1,(e-.8)/.14);if(s<=0)return;c.globalAlpha=s;
for(let j=0;j<YR.length;j++){const d=dl(j,e,W,H);if(d.t<=0)continue;const k=d.r*2,yk=1-sin(0,1,d.t/.62);c.save();c.translate(d.x,d.y);c.fillStyle='#0003';c.beginPath();c.ellipse(5+yk*30,8+yk*60,d.r*.96,d.r*.96,0,0,7);c.fill();c.rotate(d.a);c.scale(1,1-.55*yk*Math.abs(Math.sin(e*18+j)));c.drawImage(DL,-d.r,-d.r*1.03,k,k*1.03);c.restore()}
/* pencereler */
const p=new Path2D(yolu(e,W,H));c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.fill(p);c.globalCompositeOperation='source-over';
/* kırıntılar */
c.globalAlpha=s;for(let i=0;i<40;i++){const j=i%8,d=dl(j,e,W,H);if(d.t<.62)continue;const v=(d.t-.62)/.38,a=rast(i)*6.283,q=W*.25+v*W*(.05+rast(i+3)*.16);c.fillStyle=i%3?'#2a1d16':'#cbb08c';c.beginPath();c.arc(YR[j][0]*W+Math.cos(a)*q,YR[j][1]*H+Math.sin(a)*q,(1+rast(i+6)*2.4)*(1-v*.5),0,7);c.fill()}c.globalAlpha=1}
hazir=s=>{const a=[0,1,2,4,6].includes(s);$('#kapat').style.color=a?'#1c1410':'';$('#kapat').style.filter=a?'none':''};(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
