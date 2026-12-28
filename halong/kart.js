'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, siste bir ada", "Kevin Charit, Unsplash"], ["Kireçtaşı ada", "Veronica Tironi, Unsplash"], ["Havadan adalar", "Ryan Le, Unsplash"], ["Kaya geçidinden çıkan kayık", "Geoff Brooks, Unsplash"], ["Mağarayı gezenler", "Nguyễn Văn Đức, Unsplash"], ["Yüzen köy", "Ama Journey, Unsplash"], ["Cát Bà önünde balıkçı tekneleri", "David Emrich, Unsplash"], ["Gün batımında adalar", "Silas Baisch, Unsplash"]],OY=-1,NOT='Adalardan birinin çevresi silinip renkli zemine yerleştirildi. Bazı fotoğraflar ekrana göre kırpıldı, alt kısımları fotoğrafın kendi renkleriyle uzatıldı. Savaş sayfasındaki tekneler bugünün balıkçı tekneleri.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['sis','<h1>Ha Long<br>Körfezi</h1><div class="alt"><b>Vietnam’daki bu körfezde, denizin içinden iki bine yakın kayalık ada yükseliyor.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['yesim','<h2>Bu kadar ada nasıl oluştu?</h2><img class="ka" src="halong/kaya.avif" alt="Denizden dimdik yükselen, üstü yeşil bir ada"><div class="ic"><p>Burası eskiden kireçtaşı bir karaydı.</p><p>Yağmur suyu kireçtaşını yavaş yavaş eritir. Yaklaşık 20 milyon yılda çatlaklar vadiye döndü, aralarda sivri tepeler kaldı.</p><p>Sonra deniz yükseldi ve vadileri doldurdu. Bugün gördüğün adalar, o tepelerin su üstünde kalan uçları.</p><p style="clear:both">Ha Long, “alçalan ejderha” demek; yerel bir masala göre adalar, bir ejderhanın denize saçtığı incilerden oluştu.</p></div>','x','none'],
['hava','<h2>1.969 ada</h2><p>Çoğu 50 ile 100 metre arasında, yani <span style="white-space:nowrap">15-30</span> katlı binalar kadar yüksek. Yamaçları öyle dik ki pek çoğuna çıkılamıyor.</p><p>Yalnız kırk kadarında insan yaşıyor. Ötekiler ağaçlara, kuşlara ve kertenkelelere kalmış.</p>','a','linear-gradient(#06403800 50%,#064038cc 68%,#064038)'],
['gecit','<h2>Kayanın altından girilen göller</h2><p>Bazı adaların ortası çökmüş ve içine deniz dolmuş. Dışarıdan bakınca orada bir göl olduğunu anlamazsın.</p><p>İçeri, kayanın altındaki alçak geçitten kayıkla giriliyor.</p><p>Denizin yüksekliği gün içinde 3,5-4 metreye kadar değişiyor. Bu yüzden su yükselince bazı geçitler kapanıyor.</p>','a','linear-gradient(#0a2b2600 42%,#0a2b26bb 56%,#0a2b26)'],
['magara','<h2>Adaların içi de boş</h2><p>Kireçtaşını eriten su, içeride kocaman mağaralar açtı. En ünlüsü Sửng Sốt, adı “şaşkınlık” demek.</p><p>Tavandan damlayan su, içindeki kireci bırakıyor. Damla damla biriken kireç, sarkıtlara ve taş perdelere dönüşüyor.</p><p>Fotoğraftaki insanlara bak, tavanın ne kadar yüksek olduğunu onlardan anlarsın.</p>','a','linear-gradient(#0b0704 0,#0b070400 12%,#0b070400 34%,#0b0704cc 48%,#0b0704)'],
['tekneler','<h2>Nehre çakılan kazıklar</h2><p>1288’de Moğol donanması, körfezin yanındaki Bạch Đằng Nehri’nden çekiliyordu.</p><p>Vietnamlılar nehrin dibine ucu demirli kazıklar çakmıştı. Su yüksekken kazıklar görünmüyordu.</p><p>Su çekilince büyük gemiler kazıklara takıldı. Vietnamlılar küçük teknelerle saldırıp donanmayı yendi.</p>','x','none'],
['koy','<h2>Suyun üstünde köyler</h2><p>Bazı aileler nesiller boyunca denizde yaşadı. Evleri, bidonların ve köpüklerin üstünde yüzüyordu. Çocuklar okula kayıkla giderdi.</p><p>Balık tutup kafeslerde balık yetiştirerek geçiniyorlardı.</p><p>2014’ten sonra 300’den fazla aile karaya taşındı. Bugün bu köylerde çok daha az insan kaldı, bazıları gezginlere açık.</p>','a','linear-gradient(#0b242e00 40%,#0b242ed0 52%,#0b242e)'],
['gun','<h2>Bugün nasıl bir yer?</h2><p>1994’ten beri Dünya Mirası. Her yıl milyonlarca kişi geliyor, kimi geceyi körfezde demirleyen bir teknede geçiriyor.</p><p>Bu kalabalığın bir bedeli var. Tekneler, limanlar ve kıyıdaki kömür ocakları suyu kirletiyor.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#2a100600 44%,#2a1006cc 60%,#2a1006)']];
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
/* geçiş: aşağıdan savrulan yuvarlak balık ağı havada açılır; ağın içinden yeni sayfa görünür, ipler gerilip kaybolur */
const ag=(e,W,H)=>{const a=1-Math.pow(1-sin(0,1,e/.62),2.4),b=sin(0,1,(e-.5)/.45);return{x:W*(.12+.38*a),y:H*(1.12-.64*a),r:W*(.04+.5*a)+b*b*Math.hypot(W,H)*.62,d:-1.5+e*2.6,k:.62+.38*a}};
const uc=(q,t,s=1)=>{const w=1+.05*Math.sin(t*5+q.d*2)+.028*Math.sin(t*11-q.d*3),c=Math.cos(t)*q.r*w*s,b=Math.sin(t)*q.r*w*s*q.k,a=-.35*(1-q.k)/.38;return[q.x+c*Math.cos(a)-b*Math.sin(a),q.y+c*Math.sin(a)+b*Math.cos(a)]};
const cev=(q)=>{let d='';for(let i=0;i<72;i++){const p=uc(q,i/72*6.2832);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}return d+'Z'};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',.2*Math.min(1,e*3));return}z.style.clipPath=e>.985?'none':e<.01?'inset(100% 0 0 0)':`path("${cev(ag(e,W,H))}")`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){const s=1-sin(0,1,(e-.62)/.3);if(s<=0||e<.01)return;const q=ag(e,W,H),p=new Path2D(cev(q)),N=44;c.lineCap='round';c.globalAlpha=s;
/* çekme ipi */
c.strokeStyle='#e9e2cc';c.lineWidth=2.6;c.beginPath();c.moveTo(-10,H*1.02);const o=uc(q,2.4,.98);c.quadraticCurveTo(W*.02,(H+o[1])/2+H*.1*(1-e),o[0],o[1]);c.stroke();
/* baklava örgü: iki yönde dönen sarmallar */
for(const [renk,kal,kay]of[['#0a2b2a88',2.6,1.5],['#f4efdc',1.25,0]]){c.strokeStyle=renk;c.lineWidth=kal;c.beginPath();for(const y of[1,-1])for(let i=0;i<N;i++){for(let j=0;j<=12;j++){const u=j/12,t=(i+y*u*5)/N*6.2832+q.d,g=uc(q,t,.06+.94*Math.pow(u,.8));j?c.lineTo(g[0]+kay,g[1]+kay):c.moveTo(g[0]+kay,g[1]+kay)}}c.stroke()}
c.strokeStyle='#0a2b2aaa';c.lineWidth=7;c.stroke(p);c.strokeStyle='#d8c9a0';c.lineWidth=4;c.stroke(p);
for(let i=0;i<N;i++){const g=uc(q,i/N*6.2832+q.d,1.01);c.fillStyle='#33403f';c.beginPath();c.ellipse(g[0],g[1],6.2,4,i/N*6.2832+1.57,0,7);c.fill();c.fillStyle='#9fb0ad';c.beginPath();c.arc(g[0]-1.4,g[1]-1.6,1.5,0,7);c.fill()}
/* su damlaları */
for(let i=0;i<34;i++){const t=rast(i)*6.283,g=uc(q,t,1.03+rast(i+9)*.22*sin(0,1,e*2)),b=(1+rast(i+3)*2.6);c.fillStyle='#ffffffcc';c.beginPath();c.arc(g[0],g[1]+e*e*60*rast(i+5),b,0,7);c.fill()}}
hazir=s=>{const a=[0,1,2,5,7].includes(s);$('#kapat').style.color=a?'#0c3a37':'';$('#kapat').style.filter=a?'none':''};(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
