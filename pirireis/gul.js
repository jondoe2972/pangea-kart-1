/* İmza ekran: haritadaki gerçek pusula gülü ortada, kenarlardan gelen yaklaşık yirmi çizgi gülde birleşir. Adı bilinen kaynakların adı çizginin üstünde güle yürür. */
'use strict';
class Gul{
  /* adlar: {çizgi sırası: [ad, renk, başlangıç]} */
  constructor(c,yol,adlar,say){Object.assign(this,{c,x:c.getContext('2d'),yol,adlar,say,N:20,t:0,a:0,v:0,n:-1,tut:0,kare:1,vur:0})}
  async yukle(){this.im=await GL.yuk(this.yol).catch(()=>null);this.kare=1}
  bas(){this.t=0;this.n=-1;this.a=this.v=0;this.kare=1}
  boyut(W,H,o,ust,alt){const b=H-ust-alt;Object.assign(this,{W,H,o,ust,alt,cx:W/2,cy:ust+b/2,R:Math.min(W*.29,b*(b<300?.3:.36),170)});this.L=Math.hypot(W,H)*.62;this.kare=1}
  aci(i){return i*Math.PI*2/this.N+.12+.05*Math.sin(i*7.3)+(i===17?.1:0)}
  var(i){return kis((this.t-.15-((i*7)%this.N)*.085)/.55,0,1)}
  adim(dt){if(!this.W)return;this.t+=sakin?9:dt;if(!this.tut&&Math.abs(this.v)>.0005){this.a+=this.v*dt;this.v*=Math.exp(-dt*2.2);this.kare=1}
    let n=0;for(let i=0;i<this.N;i++)if(this.var(i)>=1)n++;if(n!==this.n){if(n>this.n)this.vur=1;this.n=n;this.say(n);this.kare=1}this.vur*=Math.exp(-dt*9);
    if(!sakin||this.kare){this.kare=0;this.ciz()}}
  ciz(){const{x,o,W,H,cx,cy,R,L,N,im,t}=this,T=Math.PI*2,F='"El Messiri"';x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);
    const ku=this.n/N;x.save();x.beginPath();x.rect(10,0,W,H);x.clip();x.save();x.translate(cx,cy);x.rotate(this.a);
    for(let i=0;i<N;i++){const k=this.var(i);if(!k)continue;const e=1-(1-k)**3,u=lerp(L,R*.9,e),ad=this.adlar[i],r=ad?ad[1]:i%2?'#e0563f':'#f0c469';x.save();x.rotate(this.aci(i));
      x.strokeStyle=r;x.globalAlpha=ad?1:.62;x.lineWidth=ad?2.4:1.5;x.beginPath();x.moveTo(L,0);x.lineTo(u,0);x.stroke();
      /* çizgi boyunca güle akan ışık */
      if(!sakin&&k>=1&&!ad){const q=(t*.24+i*.37)%1,s=lerp(L*.86,R*.9,q);x.globalAlpha=.95*Math.sin(q*Math.PI);x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(s,0);x.lineTo(s+22,0);x.stroke();x.lineCap='butt'}
      x.restore()}
    x.restore();
    /* çizgiler yazının altında söner */
    for(const[y0,y1,yy,hh]of[[this.ust-34,this.ust+26,0,this.ust+26],[H-this.alt+34,H-this.alt-26,H-this.alt-26,this.alt+26]]){const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(18,41,76,.93)');g.addColorStop(1,'rgba(18,41,76,0)');x.fillStyle=g;x.fillRect(0,yy,W,hh)}x.restore();
    /* güle yürüyen adlar */
    for(const i in this.adlar){const k=this.var(+i);if(k<1)continue;const[ad,r,b]=this.adlar[i],f=Math.max(16.5,Math.min(21,W*.047)),A=this.aci(+i)+this.a,ters=Math.cos(A)<0;x.font=`700 ${f}px ${F}`;const g=x.measureText(ad).width,yer=(this.t*.085+b)%1,q=sakin?.5:yer<.3?.5*(1-(1-yer/.3)**2):yer<.72?.5+.06*(yer-.3)/.42:.56+.44*((yer-.72)/.28)**2;
      /* q: 0 dışarıda, 0,5 okunur yerde, 1 gülün altında */
      const sn=Math.sin(A),dis=Math.min(L,(W/2+22)/Math.max(.01,Math.abs(Math.cos(A))),((sn<0?cy-this.ust+18:H-this.alt+34-cy))/Math.max(.01,Math.abs(sn))),ok=R+Math.max(10,(dis-26-R-g)/2),d=q<.5?lerp(dis+20,ok,q*2):lerp(ok,R-g-10,(q-.5)*2);
      x.save();x.translate(cx,cy);x.rotate(A);x.translate(d+g/2,0);if(ters)x.rotate(Math.PI);x.globalAlpha=Math.min(q>.8?kis((1-q)*5,0,1):1,kis(1-(d+g-dis)/60,0,1));x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';x.lineWidth=6;x.strokeStyle='#12294c';x.strokeText(ad,0,-7);x.fillStyle=r;x.fillText(ad,0,-7);x.restore()}
    /* gül: çizgiler geldikçe büyür */
    const z=R*(.34+.66*yum(0,1,ku))*(1+.035*this.vur);x.save();x.translate(cx,cy);x.save();x.shadowColor='#050d1ccc';x.shadowBlur=30;x.shadowOffsetY=10;x.fillStyle='#2a0c06';x.beginPath();x.arc(0,0,z+3,0,T);x.fill();x.restore();x.rotate(this.a);if(im){x.imageSmoothingQuality='high';x.drawImage(im,-z,-z,2*z,2*z)}x.lineWidth=3;x.strokeStyle='#f0c469';x.beginPath();x.arc(0,0,z+2,0,T);x.stroke();x.lineWidth=1.5;x.strokeStyle='#2a0c06';x.beginPath();x.arc(0,0,z+.4,0,T);x.stroke();x.restore()}
}
