/* gelgit (özel kart): parmağı yana çekince deniz kumsalın üstüne yükselir, su altı görünür.
   v.dz: [{h:bugüne göre metre, k:düğme adı, y:rozet, b:başlık, c:cümle}]. Resimler veri/gelgit-u (kumsal), gelgit-a (su altı) */
'use strict';
KALIP.gelgit={css:1,
 foto:()=>[['','Bathala Adası kumsalı','Gzzz','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Bathala_(Maldives)_8.JPG'],['','Maldivler’de şeritli tatlıdudak balıkları','Uxbona','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Maldives_Oriental_sweetlips,_Plectorhinchus_vittatus.jpg']].map(a=>({konu:a[1],yazar:a[2],lisans:a[3],kaynak:a[4],islem:'kırpıldı'})),
 kunye:{n:'Kumsal ve su altı gerçek fotoğraftır. Suyun yükselişi canlandırmadır, ölçekli değildir.'},
 sayfalar(K,v){return[K.kapak(),{id:'deniz',ad:'Yükselt',ek:'glg',yer:'alt',html:`<canvas class="gl" role="img" aria-label="Maldivler’de bir kumsal ve yükselen deniz"></canvas><div class="yo" data-tut="yan"></div><b class="su"></b><span class="cn">Canlandırma</span><div class="yz" aria-live="polite"><b class="e"></b><p class="c"></p></div><div class="yd"><button class="g" aria-label="Geri"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="sc">${v.dz.map((d,i)=>`<button data-k="${i}">${d.k}</button>`).join('')}</div><button class="i" aria-label="İleri"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`},...K.bilgi(),K.soru()]},
 kur(K,v){const q=s=>$('#deniz '+s),cv=q('.gl'),x=cv.getContext('2d'),yo=q('.yo'),A=v.dz,N=A.length;let U,B;
  const O={n:-1,s:1,hd:1,z:0,
   async yukle(){if(this.hz||this.yk)return;this.yk=1;try{[U,B]=await Promise.all(['u','a'].map(f=>GL.yuk('kalip/veri/gelgit-'+f+'.avif')));this.hz=1;this.ciz()}catch(e){this.yk=0}},
   duzen(){const m=K.M;if(!m)return;this.W=m.W;this.H=m.H;this.d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(m.W*this.d);cv.height=Math.round(m.H*this.d);const e=q('.e'),c=q('.c'),t=[e.textContent,c.textContent];let h=0;for(const a of A){e.textContent=a.b;c.textContent=a.c;h=Math.max(h,e.offsetHeight+c.offsetHeight+7)}e.textContent=t[0];c.textContent=t[1];q('.yz').style.height=h+'px';
     this.alt=q('.yz').getBoundingClientRect().top-cv.getBoundingClientRect().top;yo.style.height=this.alt+'px';this.ciz()},
   /* durak sayısı (0-N) -> metre -> ekrandaki su çizgisi */
   m(s){const i=Math.min(N-2,Math.floor(s));return lerp(A[i].h,A[i+1].h,s-i)},
   yer(s){const m=this.m(s),a=A[0].h,b=A[N-1].h;return this.alt*lerp(.86,.4,Math.pow((m-a)/(b-a),.8))},
   ciz(){if(!this.hz||!this.W)return;const{W,H,d,alt,z}=this;x.setTransform(d,0,0,d,0,0);x.fillStyle='#062b36';x.fillRect(0,0,W,H);const bo=alt+70;
     let k=Math.max(bo/U.height,W/U.width);x.drawImage(U,0,0,U.width*k,U.height*k);
     const y=this.yer(this.s),dal=X=>y+Math.sin(X*.021+z*1.1)*4+Math.sin(X*.047-z*1.7)*2;
     const yol=o=>{x.beginPath();x.moveTo(-4,dal(-4)+o);for(let X=4;X<=W+8;X+=8)x.lineTo(X,dal(X)+o)};
     x.save();yol(0);x.lineTo(W+8,H);x.lineTo(-4,H);x.closePath();x.clip();k=Math.max(bo/B.height,W/B.width)*1.05;x.drawImage(B,(W-B.width*k)/2+Math.sin(z*.5)*W*.018,bo-B.height*k+Math.sin(z*.8)*3,B.width*k,B.height*k);
     let g=x.createLinearGradient(0,y,0,y+150);g.addColorStop(0,'#5fe0e4d0');g.addColorStop(.25,'#1fb4c680');g.addColorStop(1,'#0b7f9a26');x.fillStyle=g;x.fillRect(0,y-10,W,H);x.restore();
     x.lineCap='round';yol(3);x.strokeStyle='#bffcff80';x.lineWidth=7;x.stroke();yol(0);x.strokeStyle='#ffffffe6';x.lineWidth=2;x.stroke();
     g=x.createLinearGradient(0,alt-60,0,alt+60);g.addColorStop(0,'#062b3600');g.addColorStop(.6,'#062b36dd');g.addColorStop(1,'#062b36');x.fillStyle=g;x.fillRect(0,alt-60,W,H);g=x.createLinearGradient(0,0,0,90);g.addColorStop(0,'#0a1f4a66');g.addColorStop(1,'#0a1f4a00');x.fillStyle=g;x.fillRect(0,0,W,90);
     q('.su').style.transform=`translateY(${(y-46).toFixed(1)}px)`},
   adim(dt){const o=this.s;this.z+=sakin?0:dt;if(!this.tut)this.s+=(this.hd-this.s)*(1-Math.exp(-dt*5));if(sakin&&Math.abs(o-this.s)<1e-4)return;this.ciz()},
   yaz(k,hemen){if(k===this.n)return;this.n=k;const d=A[k],e=q('.yz'),f=()=>{q('.e').textContent=d.b;q('.c').textContent=d.c;e.classList.remove('git')};q('.su').textContent=d.y;q('.yd').classList.toggle('bas',!k);q('.yd').classList.toggle('son',k===N-1);$$('#deniz .sc button').forEach((b,i)=>b.classList.toggle('v',i===k));clearTimeout(this.zm);if(sakin||hemen)f();else{e.classList.add('git');this.zm=setTimeout(f,150)}},
   git(k,hemen){k=kis(k,0,N-1);if(!hemen&&k!==this.hd){Ses.ac();Ses.vur(k>this.hd?240:320,1,.07,.7,'lowpass',0,k>this.hd?520:180)}this.hd=k;if(hemen)this.s=k;this.yaz(k,hemen)}};
  q('.g').onclick=()=>O.git(O.n-1);q('.i').onclick=()=>O.git(O.n+1);$$('#deniz .sc button').forEach(b=>b.onclick=()=>O.git(+b.dataset.k));
  /* yana çekmek suyu yükseltir, dokunmak bir sonraki durağa götürür; düz yukarı çekiş sayfayı geçirir */
  {let p=null;yo.addEventListener('pointerdown',e=>{if(e.isPrimary)p={x:e.clientX,y:e.clientY,t:e.timeStamp,o:0,s:O.s}});
   addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.o){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;if(Math.abs(dy)>Math.abs(dx)*1.2){p=null;return}p.o=1;O.tut=1}O.s=kis(p.s+dx/O.W*4.2,0,N-1);O.yaz(Math.round(O.s))});
   const bit=e=>{if(!p||!e.isPrimary)return;const s=p;p=null;O.tut=0;if(s.o)O.git(Math.round(O.s));else if(e.type!=='pointercancel'&&e.timeStamp-s.t<500&&O.n<N-1)O.git(O.n+1)};addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
  K.P.find(p=>p.id==='deniz').duzen=()=>O.duzen();window.OZEL=O;
  return{deniz:{oyun:1,yukle(){return O.yukle()},boyut(){},gir(){O.git(1,1);O.duzen();O.yukle()},her(t,dt){if(!K.gecer)O.adim(Math.min(dt,.05))},cik(){}}}}};
