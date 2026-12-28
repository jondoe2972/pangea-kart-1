/* oan: "O an". Altta büyük bir saat kadranı durur; parmak yana çektikçe kadran döner, olay an an ilerler (önce / o an / sonra).
   Hiçbir şey kendi ilerlemez. veri.sahne: [{f:foto, z:'05.12', t:'18 Nisan 1906', b:'Yer sarsılıyor', c:'cümle', od?, ef?:'sars'|'flas'|'dalga', an?:1}]
   veri.iz: kadranın çizgileri o anda neye döner: 'sarsinti' (deprem kaydı) | 'isik' (buluş, patlama) | 'dalga' | 'nabiz' */
'use strict';
KALIP.oan={css:1,
 kunye:{n:'Saatler ve sayılar kaynaklardaki yaklaşık değerlerdir.',c:'Sarsıntı, ışık ve derinlik hareketi canlandırmadır.'},
 sayfalar(K,v){return[K.kapak(),{id:'an',ad:'O an',foto:v.sahne[0].f,oz:1,ek:'oan',yer:'alt',html:`<div class="ort"></div><i class="fl"></i><canvas class="kd" aria-hidden="true"></canvas><div class="yz"><div class="ev" aria-live="polite"><b class="e"></b><p class="c"></p></div></div><div class="yo" data-tut="yan" tabindex="0" role="slider" aria-label="Olayın anları" aria-valuemin="1"></div><div class="yd"><button class="g" aria-label="Önceki an"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="sa"><b></b><i></i></div><button class="i" aria-label="Sonraki an"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`},...K.bilgi(),K.soru()]},
 kur(K,v){const S=K.S,q=s=>$('#an '+s),D=v.sahne,N=D.length,kd=q('.kd'),x=kd.getContext('2d'),ort=q('.ort'),yo=q('.yo'),fl=q('.fl'),ADIM=.4,CZ=22,KH=170;
  const gur=i=>{const a=Math.sin(i*127.1+3.7)*43758.5453;return a-Math.floor(a)};
  D.forEach(d=>{const p=v.foto[d.f].poz;d.od=d.od||[p[0],p[1],1]});let ai=D.findIndex(d=>d.an);if(ai<0)ai=Math.min(1,N-1);
  const O={s:0,h:0,dok:0,ey:-1,z:0,et:99,ef:'',
   duzen(){const m=K.M;if(!m)return;this.W=m.W;this.H=m.H;const o=this.o=Math.min(devicePixelRatio||1,2);kd.width=Math.round(m.W*o);kd.height=Math.round(KH*o);const yz=q('.yz'),e=q('.e'),c=q('.c'),t=[e.textContent,c.textContent];let h=0;for(const d of D){e.textContent=d.b;c.textContent=d.c;h=Math.max(h,q('.ev').offsetHeight)}e.textContent=t[0];c.textContent=t[1];yz.style.height=h+'px';
     const z=K.kutu(yz);for(const d of D){d.A=Math.max(.34,K.gerek(S.piksel(d.f,d.od,[z[0],z[1]-10,z[2],m.H-z[1]-20]),K.R.kd,[K.R.ky,K.R.kv],5));d.nu=K.dugme(d.f,d.od,0)}this.ap=-1;this.kc=-1;if(this.ey>=0){const n=this.ey;this.ey=-1;this.yaz(n,1)}this.kare()},
   yaz(n,hemen){if(n===this.ey)return;this.ey=n;const d=D[n],e=q('.ev'),k=()=>{q('.e').textContent=d.b;dal(q('.c'),d.c);e.classList.remove('git')};clearTimeout(this.zm);if(sakin||hemen)k();else{e.classList.add('git');this.zm=setTimeout(k,150)}q('.sa b').textContent=d.z;q('.sa i').textContent=d.t||'';q('.sa').classList.toggle('uz',d.z.length>7);yo.setAttribute('aria-valuenow',n+1);yo.setAttribute('aria-valuetext',[d.z,d.t,d.b,d.c].filter(Boolean).join('. '));q('.g').disabled=n===0;q('.i').disabled=n===N-1;K.M.K.style.setProperty('--nu',Renk.hex(d.nu||K.R.ky));K.M.K.classList.toggle('nuk',d.nu===K.R.ay);this.et=0;this.ef=d.ef||'';
     if(!hemen){if(d.ef==='sars')Ses.vur(64,.5,.16,2.2,'lowpass',0,38);else if(d.ef==='flas')Ses.vur(120,.5,.12,1.9,'lowpass',0,50);else if(d.ef==='dalga')Ses.vur(300,.5,.08,2.4,'bandpass',0,140);else Ses.vur(1500,.6,.03,.06,'bandpass',0,900)}},
   kare(){const i=Math.min(this.s|0,N-2),u=this.s-i,a=D[i],b=D[i+1],e=u*u*(3-2*u),h=S.h;
     if(a.f===b.f){h.a=a.f;h.b=null;h.u=0;h.od=[0,1,2].map(j=>lerp(a.od[j]||1,b.od[j]||1,e))}
     else if(u<.0011){h.a=a.f;h.b=null;h.u=0;h.od=[...a.od]}else if(u>.9989){h.a=b.f;h.b=null;h.u=0;h.od=[...b.od]}
     else{h.a=a.f;h.b=b.f;h.od=[...a.od];h.ob=[...b.od];h.u=e;h.md=b.md??(b.ef==='flas'?3:b.ef==='sars'?0:[1,2,0,3][i%4])}
     h.od[2]=(h.od[2]||1)*(1+.03*Math.sin(Math.min(this.z,20)*.12));
     /* o ana gelince: sarsıntı ya da ışık bir kez yaşanır ve diner */const t=this.et;let sr=0;if(!sakin&&this.ef==='sars'&&t<3){sr=Math.exp(-t*1.25)*(1-Math.exp(-t*9));const w=n=>Math.sin(t*n)*.6+Math.sin(t*n*1.73+1)*.4;h.od[2]*=1+.05*sr;h.od[0]+=w(47)*.012*sr;h.od[1]+=w(39)*.008*sr}
     if(!sakin&&this.ef==='dalga'&&t<4){const g=Math.exp(-t*.8)*(1-Math.exp(-t*5));h.od[2]*=1+.05*g;h.od[0]+=Math.sin(t*3.1)*.014*g;h.od[1]+=Math.sin(t*2.3)*.01*g}
     const fo=!sakin&&this.ef==='flas'&&t<2?.72*Math.exp(-t*2.6)*(1-Math.exp(-t*24)):0;if(fo!==this.fo){this.fo=fo;fl.style.opacity=fo.toFixed(3)}
     const Aa=lerp(a.A,b.A,e);if(Math.abs(Aa-this.ap)>.012){this.ap=Aa;const k=K.kutu(q('.yz'));K.ortCiz(ort,'alt',K.R.kd,Aa,k[1]-14,K.M.H,.22)}
     this.kadran(sr)},
   kadran(sr){if(this.kc===this.s&&!sr&&!this.nb)return;this.kc=this.s;const{W,o}=this,R=Math.min(W*1.05,560),cx=W/2,cy=52+R,s=this.s,ky=K.R.ky,kv=K.R.kv,rg=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`,iz=v.iz||'isik',gz=Math.asin(Math.min(1,(W/2+20)/R));
     x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,KH);x.lineCap='round';const n0=Math.ceil((s-gz/ADIM)*CZ),n1=Math.floor((s+gz/ADIM)*CZ);
     for(let n=n0;n<=n1;n++){const p=n/CZ,an=(p-s)*ADIM,sn=Math.sin(an),cs=Math.cos(an),du=p-ai,ana=n%CZ===0&&p>=0&&p<=N-1,yar=n%(CZ/2)===0;if(p<-.001||p>N-1+.001)continue;let di=ana?17:yar?11:7,ic=0;
       /* olayın izi: çizgiler o anın çevresinde uzar */
       if(iz==='sarsinti'){if(du>-.04){const g=Math.exp(-du*2.4)*(du<.1?.75+du*2.5:1);const a=38*g*(.25+.75*gur(n))+sr*9*gur(n+Math.floor(this.et*30));di+=a*(n%2?.9:.35);ic=a*(n%2?.35:.9)}}
       else if(iz==='dalga'){if(du>-.3){const a=30*Math.exp(-Math.max(0,du)*1.1)*kis((du+.3)/.3);di+=a*(.5+.5*Math.sin(n*.62))}}
       else if(iz==='nabiz'){const f=((n%CZ)+CZ)%CZ;const g=du<-.02?1:Math.exp(-du*.9);if(f===10)di+=30*g;else if(f===11)ic+=20*g;else if(f===9)ic+=6*g}
       else{const g=Math.exp(-((du*2.6)**2));di+=26*g*(n%2?.55:1)}
       const y1=R+di*.72,y0=R-ic,gec=p<=s+.0005,uz=kis((gz-Math.abs(an))/(gz*.3));x.strokeStyle=gec?rg(kv,.35+.65*uz):rg(ky,(ana?.95:.62)*(.3+.7*uz));x.lineWidth=ana?3:1.7;x.beginPath();x.moveTo(cx+sn*y0,cy-cs*y0);x.lineTo(cx+sn*y1,cy-cs*y1);x.stroke()}
     /* komşu anların saati */x.textAlign='center';x.textBaseline='middle';const ff=getComputedStyle(q('.c')).fontFamily;for(let k=Math.max(0,Math.floor(s-1.4));k<=Math.min(N-1,Math.ceil(s+1.4));k++){const an=(k-s)*ADIM,dar=W<=360||this.H<=620,ya=kis((Math.abs(k-s)-.45)/.3)*(dar?1-kis((Math.abs(k-s)-1.1)/.2):1);if(ya<=0)continue;const r=dar?R-15:R-20;x.font=`700 ${dar?13:14}px ${ff}`;let et=D[k].k||D[k].z,bo=et.lastIndexOf(' '),sat=et.length>9&&bo>0?[et.slice(0,bo),et.slice(bo+1)]:[et],w=Math.max(...sat.map(m=>x.measureText(m).width))/2+10,yn=Math.sign(k-s),yr=q('.yd').offsetWidth/2-6,X=kis(cx+Math.sin(an)*r,w,W-w),ic=(cx+yn*yr-(X-yn*(w-10)))*yn;if(Math.abs(k-s)<1.05&&Math.abs(k-s)>.6&&ic>0){X=kis(X+yn*ic,w-6,W-w+6);if((cx+yn*yr-(X-yn*(w-10)))*yn>5)continue}x.fillStyle=rg(ky,.92*ya);sat.forEach((m,j)=>x.fillText(m,X,cy-Math.cos(an)*r+(dar?0:3)+j*(dar?14:16)))}
     /* gösterge */x.fillStyle=rg(ky,1);x.beginPath();x.moveTo(cx,cy-R+3);x.lineTo(cx-7,cy-R+15);x.lineTo(cx+7,cy-R+15);x.closePath();x.fill()},
   git(n){n=kis(Math.round(n),0,N-1);this.h=n;this.yaz(n)},
   adim(dt){this.z+=dt;this.et+=dt;const es=this.s;if(!this.dok){const f=this.h-this.s;this.s=Math.abs(f)<.0008?this.h:this.s+f*(1-Math.exp(-dt*(sakin?60:4.2)))}S.hz=kis(S.hz+(this.s-es)*.12,-.05,.05);this.kare()}};
  yo.setAttribute('aria-valuemax',N);q('.g').onclick=()=>O.git(O.h-1);q('.i').onclick=()=>O.git(O.h+1);
  {let p=null;const PX=()=>Math.min(K.M.W*1.05,560)*ADIM;yo.addEventListener('pointerdown',e=>{if(e.isPrimary)p={x:e.clientX,y:e.clientY,s:O.s,o:0,X:e.clientX,T:e.timeStamp,hz:0}});
   addEventListener('pointermove',e=>{if(!p||!e.isPrimary)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.o){if(Math.abs(dx)<7&&Math.abs(dy)<7)return;if(Math.abs(dy)>Math.abs(dx)*1.2){p=null;return}p.o=1;p.x=e.clientX;p.s=O.s;O.dok=1;return}const d=e.timeStamp-p.T;if(d>0){p.hz=lerp(p.hz,(e.clientX-p.X)/d,.5);p.X=e.clientX;p.T=e.timeStamp}O.s=kis(p.s-dx/PX(),0,N-1);const n=Math.round(O.s);if(n!==O.ey){O.h=n;O.yaz(n)}});
   const bit=e=>{if(!p||!e.isPrimary)return;const q=p;p=null;if(q.o){O.dok=0;const b=Math.round(q.s);let n=Math.round(O.s-(e.timeStamp-q.T<90?q.hz:0)*90/PX());if(n===b&&Math.abs(O.s-q.s)>.14)n=b+Math.sign(O.s-q.s);O.git(n)}else if(e.type==='pointerup'){const r=K.M.K.getBoundingClientRect();if(e.clientY-r.top>62)O.git(O.h+(e.clientX-r.left<r.width*.3?-1:1))}};addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
  yo.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();O.git(O.h+d)}});
  K.P.find(p=>p.id==='an').duzen=()=>O.duzen();window.OAN=O;O.D=D;
  return{an:{oyun:1,yukle(){},boyut(){},gir(){O.s=O.h=0;O.dok=0;O.z=0;O.ey=-1;S.yazi(null);O.yaz(0,1);O.duzen()},her(t,dt){if(!K.gecer)O.adim(Math.min(dt,.05))},cik(){fl.style.opacity=0}}}}};
