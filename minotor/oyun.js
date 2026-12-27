'use strict';
/* Labirent oyunu: ip bırakarak ortaya var, fener sönünce aynı iple dön */
const NB=13,IPB=768;
const O={hal:'yok',t:0,sure:0,rk:Rekor.al('minotor')};
const ipT=document.createElement('canvas');ipT.width=ipT.height=IPB;const ix=ipT.getContext('2d');
const D4=[[1,0],[0,1],[-1,0],[0,-1]];
function kur(){let H,kapi,giris,yol,hedef;
  for(let dene=0;dene<60;dene++){H=new Uint8Array(NB*NB).fill(255);const at=(x,z)=>z*NB+x;const y=[[6-(6%2?0:1)+0,11]];giris=[5+2*Math.floor(R()*2),11];y[0]=[...giris];H[at(...giris)]=0;
    while(y.length){const[a,b]=y[y.length-1],L=D4.filter(([p,q])=>{const X=a+p*2,Z=b+q*2;return X>0&&Z>0&&X<NB-1&&Z<NB-1&&H[at(X,Z)]});if(!L.length){y.pop();continue}const[p,q]=L[Math.floor(R()*L.length)];H[at(a+p,b+q)]=0;H[at(a+p*2,b+q*2)]=0;y.push([a+p*2,b+q*2])}
    /* hedef: çıkmaz sokaklardan 20-28 adım uzakta olan */
    const U=uzak(H,giris[0],giris[1]);const A=[];for(let z=1;z<NB;z+=2)for(let x=1;x<NB;x+=2){const c=D4.filter(([p,q])=>!H[at(x+p,z+q)]).length,u=U[at(x,z)];if(c===1&&u>=20&&u<=28&&!(x===giris[0]&&z===giris[1]))A.push([x,z,u])}
    if(A.length){A.sort((a,b)=>Math.hypot(a[0]-6,a[1]-6)-Math.hypot(b[0]-6,b[1]-6));hedef=A[0];break}}
  H[(giris[1]+1)*NB+giris[0]]=190;kapi=[giris[0]+.5,giris[1]+1];
  Object.assign(O,{H,kapi,giris,hedef,U:uzak(H,hedef[0],hedef[1]),x:giris[0]+.5,z:giris[1]+.35,a:0,hz:0,don:0,yig:[giris[0]+giris[1]*NB],kay:Array.from({length:NB*NB*2},()=>(R()-.5)*.42),fener:1,kor:0,kan:0,bas:0,adim:0,sure:0,sus:0,nefes:0,ipBoy:Math.ceil(hedef[2]*1.2)+3,av:null});
  /* girişte açık yöne bak */
  const y=D4.map(([p,q])=>!H[(giris[1]+q)*NB+giris[0]+p]?1:0);O.a=y[3]?Math.PI:y[0]?Math.PI/2:y[2]?-Math.PI/2:Math.PI;
  if(sahne.iyi)sahne.harita(NB,H);ipCiz(1)}
function uzak(H,x,z){const U=new Int16Array(NB*NB).fill(999),S=[[x,z]];U[z*NB+x]=0;for(const[a,b]of S)for(const[p,q]of D4){const X=a+p,Z=b+q,i=Z*NB+X;if(X>=0&&Z>=0&&X<NB&&Z<NB&&!H[i]&&U[i]===999){U[i]=U[b*NB+a]+1;S.push([X,Z])}}return U}
const nok=i=>[i%NB+.5+O.kay[i*2]*.9,Math.floor(i/NB)+.5+O.kay[i*2+1]*.9];
function ipYol(){const P=[[O.giris[0]+.5,O.giris[1]+1],...O.yig.map(nok)];if(O.hal!=='donus'){P.pop();P.push([O.x-Math.sin(O.a)*.02,O.z-Math.cos(O.a)*.02])}return P}
let ipZ=0;function ipCiz(z){if(!z&&O.t-ipZ<.09)return;ipZ=O.t;const k=IPB/NB;ix.fillStyle='#000';ix.fillRect(0,0,IPB,IPB);ix.strokeStyle='#fff';ix.lineWidth=3.2;ix.lineJoin=ix.lineCap='round';const P=O.hal==='donus'?O.donYol:ipYol();ix.beginPath();ix.moveTo(P[0][0]*k,P[0][1]*k);for(let i=1;i<P.length-1;i++)ix.quadraticCurveTo(P[i][0]*k,P[i][1]*k,(P[i][0]+P[i+1][0])/2*k,(P[i][1]+P[i+1][1])/2*k);const s=P[P.length-1];ix.lineTo(s[0]*k,s[1]*k);ix.stroke();if(sahne.iyi)sahne.ip(ipT)}
const bos=(x,z)=>{const v=O.H[Math.floor(z)*NB+Math.floor(x)];return v===0||(v===190&&O.hal==='donus')};
function yuru(dx,dz){const r=.24,X=O.x+dx,Z=O.z+dz;if([-r,r].every(a=>[-r,r].every(b=>bos(X+a,O.z+b))))O.x=X;if([-r,r].every(a=>[-r,r].every(b=>bos(O.x+a,Z+b))))O.z=Z}
/* parmak: basılı tut yürü, yana kaydır dön */
const EL={bas:0,x:0,y:0,x0:0,y0:0,dx:0,t:0,w:0,s:0,sol:0,sag:0};
function elKur(e){let id=null;e.addEventListener('pointerdown',v=>{if(v.target.closest('button'))return;id=v.pointerId;e.setPointerCapture(id);EL.bas=1;EL.x=EL.x0=v.clientX;EL.y=EL.y0=v.clientY;EL.t=0});e.addEventListener('pointermove',v=>{if(v.pointerId!==id)return;EL.dx+=v.clientX-EL.x;EL.x=v.clientX;EL.y=v.clientY});const b=v=>{if(v.pointerId!==id)return;id=null;EL.bas=0};e.addEventListener('pointerup',b);e.addEventListener('pointercancel',b);
  addEventListener('keyup',v=>{const k={ArrowUp:'w',w:'w',ArrowDown:'s',s:'s',ArrowLeft:'sol',a:'sol',ArrowRight:'sag',d:'sag'}[v.key];if(k)EL[k]=0})}
const tusla=v=>{const k={ArrowUp:'w',w:'w',ArrowDown:'s',s:'s',ArrowLeft:'sol',a:'sol',ArrowRight:'sag',d:'sag'}[v.key];if(k){EL[k]=1;return 1}};
function basla(){kur();O.hal='gidis';O.t=0;EL.dx=0;EL.bas=0;hud()}
function hud(){const g=O.hal==='gidis',k=Math.max(0,O.ipBoy-(O.yig?O.yig.length-1:0));dal($('#ipk'),g?k*2+' m':'');dal($('#sur'),(O.sure||0).toFixed(1).replace('.',',')+' sn');$('#yumak').style.setProperty('--y',g?k/O.ipBoy:0)}
function soyle(m,s=2.6){const e=$('#soz');dal(e,m);e.classList.add('var');O.sozT=s}
function oyunHer(t,dt){O.t+=dt;if(O.sozT>0&&(O.sozT-=dt)<=0)$('#soz').classList.remove('var');
  const oyna=O.hal==='gidis'||O.hal==='donus';
  if(oyna){O.sure+=dt;const w=M.W;O.a+=EL.dx/w*2.9;const el=Math.abs(EL.dx);EL.dx=0;O.a+=(EL.sag-EL.sol)*dt*2.4;
    const geri=EL.s||(EL.bas&&EL.y-EL.y0>70&&Math.abs(EL.x-EL.x0)<60),ile=(EL.w||EL.bas)&&!geri;const hd=ile?1.95:geri?-1.1:0;O.hz+=(hd-O.hz)*Math.min(1,dt*7);
    /* koridora kendiliğinden hizalan */
    if(ile&&el<1.2&&!EL.sol&&!EL.sag){const h=Math.round(O.a/(Math.PI/2))*Math.PI/2,f=h-O.a;if(Math.abs(f)<.5)O.a+=f*Math.min(1,dt*2.2)}
    const x0=O.x,z0=O.z;yuru(Math.sin(O.a)*O.hz*dt,Math.cos(O.a)*O.hz*dt);
    if(ile){const q=Math.abs(Math.sin(O.a))>.7;if(q)yuru(0,(Math.floor(O.z)+.5-O.z)*Math.min(1,dt*2.6));else yuru((Math.floor(O.x)+.5-O.x)*Math.min(1,dt*2.6),0)}
    const yl=Math.hypot(O.x-x0,O.z-z0);O.adim+=yl;O.bas=Math.sin(O.adim*8.2)*.018*(sakin?0:1);if(Math.floor(O.adim*1.3)!==O.sonAd){O.sonAd=Math.floor(O.adim*1.3);if(yl>.001){Ses.vur(170+R()*60,1.2,.30,.11,'lowpass');Ses.vur(1800,1,.035,.05,'bandpass',.03)}}
    const c=Math.floor(O.z)*NB+Math.floor(O.x);
    if(O.hal==='gidis'){const y=O.yig,s=y[y.length-1];if(c!==s&&!O.H[c]){if(y.length>1&&y[y.length-2]===c)y.pop();else if(y.length-1>=O.ipBoy){O.x=x0;O.z=z0;O.hz=0;const S=nok(s);O.x+=(s%NB+.5-O.x)*.1;O.z+=(Math.floor(s/NB)+.5-O.z)*.1;if(!(O.sozT>1))soyle('İp bitti. Yanlış koldasın, geri dön.')}else y.push(c)}
      ipCiz();const u=O.U[c];O.yakin=u;
      if(u<=1&&Math.hypot(O.hedef[0]+.5-O.x,O.hedef[1]+.5-O.z)<1.15)karsilas()}
    else{const y=O.donYol;/* arkadan gelen */
      O.av+=dt*O.avH;const kalan=O.donUz-ipte(O.x,O.z);O.fark=O.av<0?9:kalan-O.av;O.kan+=((O.fark<4.5?(1-O.fark/4.5):0)-O.kan)*Math.min(1,dt*4);
      if(O.fark<.35){yakalan();return}
      if(O.z>O.giris[1]+1.02&&Math.floor(O.x)===O.giris[0]){cik();return}}
    hud();ses(dt)}
  if(O.hal==='karsi'){O.kt+=dt;const k=O.kt;O.fener=k<1.35?1:k<1.5?R()>.5?1:0:0;O.cev=lerp(1,.22,yum(.1,.9,k));if(k>1.75&&k<2.4&&!O.kos){O.kos=1;Ses.vur(300,1,.3,.4)}if(k>2.35)donus()}
  if(O.hal==='yakalandi'){O.kt+=dt}
  if(O.hal==='donus'){O.kor=Math.min(1,O.kor+dt*1.4);O.fener=0}
}
/* ip boyunca girişten uzaklık */
function ipte(x,z){let en=1e9,s=0,t=0;const P=O.donYol;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],dx=P[i][0]-a,dz=P[i][1]-b,L=Math.hypot(dx,dz)||1e-6,k=kis(((x-a)*dx+(z-b)*dz)/(L*L)),u=Math.hypot(a+dx*k-x,b+dz*k-z);if(u<en){en=u;t=s+L*k}s+=L}O.donUz=s;return t}
function karsilas(){O.donYol=ipYol();O.hal='karsi';O.kt=0;O.kos=0;O.hz=0;O.kaSon=Math.atan2(O.hedef[0]+.5-O.x,O.hedef[1]+.5-O.z);$('#soz').classList.remove('var');bogur(1)}
function bogur(g){Ses.ton(92,.42*g,1.5,'sawtooth',.05,58);Ses.ton(61,.40*g,1.7,'square',.05,44);Ses.vur(240,.9,.55*g,1.5,'lowpass',.05,110);Ses.vur(900,.8,.16*g,.8,'bandpass',.1,300)}
function donus(){O.hal='donus';O.a+=Math.PI;O.av=-2.2;ipte(O.x,O.z);O.avH=1.42;O.fark=9;ipCiz(1);soyle('Fener söndü. İpi izle, durma!',3);if(navigator.vibrate)navigator.vibrate(60)}
function cik(){O.hal='bitti';const s=O.sure,r=O.rk;const y=!r||s<r;if(y){O.rk=s;Rekor.koy('minotor',s)}O.kan=0;Ses.vur(500,.6,.3,1.6,'bandpass',0,1500);[0,.12,.26].forEach((g,i)=>Ses.ton([392,523,659][i],.13,1.2,'sine',g));son('Çıktın',`${s.toFixed(1).replace('.',',')} saniye. ${y&&r?'Yeni rekor!':y?'İlk rekorun.':'Rekorun '+r.toFixed(1).replace('.',',')+' saniye.'}`)}
function yakalan(){O.hal='yakalandi';O.kt=0;bogur(1.1);if(navigator.vibrate)navigator.vibrate([90,40,140]);setTimeout(()=>{if(O.hal==='yakalandi')son('Yakalandın','Dönerken durma, ipten ayrılma.')},1500)}
function son(b,m){const p=$('#pano');$('h2',p).textContent=b;$('p',p).textContent=m;$('#basla').textContent='Yeniden gir';p.classList.toggle('gun',b==='Çıktın');p.classList.add('var');p.inert=false;$('#hud').classList.remove('var')}
function ses(dt){O.nefes-=dt;if(O.nefes<=0){if(O.hal==='gidis'){const u=O.yakin??20,g=kis(1-(u-1)/11);O.nefes=lerp(3.4,1.7,g);if(g>0){Ses.vur(330,.9,.05+.30*g*g,.8,'bandpass',0,170);Ses.vur(210,.8,.04+.22*g*g,1,'bandpass',.85,120)}}
    else{const g=kis(1-O.fark/6);O.nefes=lerp(.9,.34,g);Ses.ton(54,.36,.14);Ses.ton(48,.26,.16,'sine',.16);if(g>.15){Ses.vur(120,1,.5*g,.16,'lowpass');Ses.vur(300,.8,.24*g,.3,'bandpass',.1,150)}}}}
/* çizim: labirent + gerekirse boğa başı */
function oyunCiz(t){if(!O.H)return;if(!sahne.iyi){yedek(t);return}
  let a=O.a;if(O.hal==='karsi'){let f=O.kaSon-O.a;f=Math.atan2(Math.sin(f),Math.cos(f));a=O.a+=f*.09}
  sahne.labirent({x:O.x,z:O.z,a,t,bas:O.bas,fener:O.fener*(O.hal==='karsi'?O.cev:1),kor:O.hal==='yakalandi'?1-yum(.8,1.4,O.kt):O.kor,kan:O.hal==='yakalandi'?1-yum(.8,1.4,O.kt):O.kan,kapi:O.kapi,gun:O.hal==='gidis'?.5:1});
  if(O.hal==='gidis'){/* uzaktan görünen baş */const dx=O.hedef[0]+.5-O.x,dz=O.hedef[1]+.5-O.z,d=Math.hypot(dx,dz);if(d<5&&gorur(O.hedef[0]+.5,O.hedef[1]+.5))bas3(dx,dz,d,a,t,.9)}
  else if(O.hal==='karsi'){const k=O.kt,y=yum(0,1.1,k);sahne.bas({y:Math.sin(t*2)*.05,x:lerp(.32,-.10,y)+.05*Math.sin(t*31)*(k>.5),s:lerp(.42,1.05,yum(.5,1.35,k)),o:[Math.sin(t*37)*.008*(k>.5),lerp(-.02,.02,y)],isik:[.5,-.5,1.35],renk:[2.6*O.fener,1.55*O.fener,.8*O.fener],j:[-1.3,.7,-.3],jr:[1.1*O.fener,.05,.07],k:1})}
  else if(O.hal==='yakalandi'){const k=O.kt;sahne.bas({y:Math.sin(t*29)*.03,x:-.12,s:lerp(.9,1.75,yum(0,.5,k)),o:[0,-.02],isik:[.2,-1.1,1.1],renk:[2.6*(1-yum(.9,1.4,k)),.12,.10],j:[-1.3,.9,-.2],jr:[1.4,.05,.06],k:1-yum(.9,1.4,k)})}
}
function bas3(dx,dz,d,a,t,k){const X=dx*Math.cos(a)-dz*Math.sin(a),Z=dx*Math.sin(a)+dz*Math.cos(a);if(Z<.5)return;const s=1.9/(.8*1.9)*.62/Z,as=M.W/M.H;sahne.bas({y:Math.sin(t*.8)*.12,x:.18+.05*Math.sin(t*1.7),s:s*1.0,o:[X/Z/.8/1.9,.02],isik:[.3,-.6,1.5+d*.4],renk:[1.6,.95,.5].map(v=>v*k/(.6+d*.35)),j:[-1.3,.7,-.3],jr:[.3,.02,.03],k:1})}
function gorur(x,z){const n=Math.ceil(Math.hypot(x-O.x,z-O.z)*8);for(let i=1;i<n;i++)if(O.H[Math.floor(lerp(O.z,z,i/n))*NB+Math.floor(lerp(O.x,x,i/n))])return 0;return 1}
/* WebGL yoksa kuşbakışı */
function yedek(){const c=sahne.c,w=c.width=M.W,h=c.height=M.H,x=c.getContext('2d'),k=w/4.6;x.fillStyle='#000';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h*.58);x.rotate(Math.PI+O.a);x.scale(-k,k);x.translate(-O.x,-O.z);x.fillStyle='#8a6b4a';for(let i=0;i<NB*NB;i++){if(O.H[i]===255){x.fillRect(i%NB,Math.floor(i/NB),1.01,1.01)}else if(O.H[i]===190){x.fillStyle='#dff0ff';x.fillRect(i%NB,Math.floor(i/NB),1,1);x.fillStyle='#8a6b4a'}}
  x.strokeStyle='#e0203a';x.lineWidth=.06;x.beginPath();(O.hal==='donus'?O.donYol:ipYol()).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();if(O.hal!=='donus'){x.font='.7px serif';x.fillStyle='#e0203a';x.beginPath();x.arc(O.hedef[0]+.5,O.hedef[1]+.5,.25,0,7);x.fill()}x.fillStyle='#fff2dc';x.beginPath();x.arc(O.x,O.z,.14,0,7);x.fill();x.restore();const g=x.createRadialGradient(w/2,h*.58,k*.4,w/2,h*.58,k*(O.hal==='donus'?1.1:1.9));g.addColorStop(0,'#0000');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h)}
