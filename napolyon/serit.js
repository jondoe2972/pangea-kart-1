/* Minard'ın 1869 çizimindeki sayılarla yeniden çizilen şerit: kalınlık = asker sayısı. Aşağıdan yukarı gidiş, yukarıdan aşağı dönüş. */
'use strict';
const Serit={
 G:[[24,54.9,422],[25,54.9,400],[26.4,54.75,340],[28,54.9,280],[29.2,55.1,210],[30.3,55.25,175],[32,54.85,145],[33.2,54.95,140],[34.4,55.4,127],[36,55.45,100],[37.6,55.75,100]],
 D:[[37.6,55.7,100],[36.9,55.05,96],[35.5,55.2,87],[34.3,55.15,55],[33.3,54.85,37],[32,54.65,24],[30.4,54.45,20],[29.3,54.35,20],[28.2,54.35,28],[26.8,54.3,12],[26.4,54.35,14],[25,54.4,8],[24.5,54.4,4],[24.1,54.4,10]],
 yol(Q){/* yumuşak orta çizgi */const O=[];for(let i=0;i<Q.length-1;i++){const a=Q[Math.max(0,i-1)],b=Q[i],c=Q[i+1],d=Q[Math.min(Q.length-1,i+2)];for(let j=0;j<14;j++){const t=j/14,u=t*t,v=u*t,h=n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*u+(3*b[n]-a[n]-3*c[n]+d[n])*v);const g=t*t*(3-2*t);O.push([h(0),h(1),b[2]+(c[2]-b[2])*g])}}O.push(Q.at(-1));return O},
 bant(x,Y,oran,renk,ince,duz){const n=Math.max(2,Math.floor(Y.length*oran)),S=[],T=[];for(let i=0;i<n;i++){const a=Y[Math.max(0,i-1)],b=Y[Math.min(Y.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;if(duz){dx=0;dy=-1}const w=Y[i][2]/2;S.push([Y[i][0]-dy*w,Y[i][1]+dx*w]);T.push([Y[i][0]+dy*w,Y[i][1]-dx*w])}
  x.fillStyle=renk;x.beginPath();S.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));T.reverse().forEach(p=>x.lineTo(p[0],p[1]));x.closePath();x.fill();T.reverse();
  /* gravür çizgileri: şerit inceldikçe çizgiler sona erer */
  x.lineWidth=.8;x.strokeStyle=ince;for(let o=4;o<70;o+=4)for(const y of[1,-1]){x.beginPath();let k=0;for(let i=0;i<n;i++){const w=Y[i][2]/2;if(w-1.2<o){k=0;continue}const m=[(S[i][0]+T[i][0])/2,(S[i][1]+T[i][1])/2],q=o/w*y,p=[m[0]+(S[i][0]-m[0])*q,m[1]+(S[i][1]-m[1])*q];x[k++?'lineTo':'moveTo'](p[0],p[1])}x.stroke()}},
 ciz(c,W,H,y0,y1,p){const o=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(W*o)||c.height!==Math.round(H*o)){c.width=Math.round(W*o);c.height=Math.round(H*o)}const x=c.getContext('2d');x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);
  const b=Math.min(1.14,W/393),k=.30*b,ry=Math.min(44*b,(y1-y0)*.16),u0=y0+15*b+ry,fy=l=>y1-(l-24)/13.6*(y1-u0),gx=l=>(94+(55-l)*20)*b,dx=l=>(238+(55-l)*24)*b;
  const G=this.yol(this.G.map(q=>[gx(q[1]),fy(q[0]),q[2]*k])),ax=gx(55.75),bx=dx(55.2),yay=[[ax,u0+3*b,100*k]];for(let i=0;i<=12;i++){const a=Math.PI*(1-i/12);yay.push([(ax+bx)/2+(bx-ax)/2*Math.cos(a),u0-ry*Math.sin(a),100*k])}
  const D=this.yol(yay.concat(this.D.slice(1).map(q=>[dx(q[1]),fy(q[0])+(q[0]>36?6*b:0),q[2]*k])));
  const g=Math.min(1,p*2),d=Math.max(0,p*2-1);if(d>0)this.bant(x,D,d,'#12291f','#ffffff30');this.bant(x,G,g,'#c4973a','#5d420f3d',1);
  const ya=(s,a,X,Y,e,r='#12352a')=>{const q=Math.max(0,Math.min(1,e*8));if(!q)return;x.globalAlpha=q;x.fillStyle=r;x.textBaseline='alphabetic';x.font=`700 ${22*b}px "Noto Serif Display",serif`;x.fillText(s,X,Y);x.font=`600 ${15.5*b}px "Source Serif 4",serif`;x.fillText(a,X,Y+18*b);x.globalAlpha=1};
  ya('422 bin','yola çıktı',gx(54.9)-39*b,y1-34*b,p-.03,'#2a1c03');ya('145 bin','Smolensk',gx(54.85)+32*b,fy(32)+4,p-.33);ya('100 bin','Moskova',(ax+bx)/2-36*b,u0+6*b,p-.5);ya('28 bin','Berezina Irmağı',dx(54.35)+12*b,fy(28.6)-4,p-.86);ya('10 bin','geri döndü',dx(54.4)+12*b,y1-14*b,p-.985+.12)}};
