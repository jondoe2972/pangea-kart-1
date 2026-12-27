/* Mercek: gerçek haritanın üstünde gezen büyüteç. Rulo: haritanın kayıp bölümünü açan merdane. */
'use strict';
class Mercek{
  constructor(c,img,T,on){Object.assign(this,{c,x:c.getContext('2d'),img,T,on,bul:new Set,hd:0,acik:-1,a:0,px:0,py:0,hx:0,hy:0,bas:0,bek:0,t:0,kare:1,yol:0})}
  yer(m,W,H,dpr,ustu,alti){const e=this.img.naturalWidth/this.img.naturalHeight;let h=H-ustu-alti,w=h*e;if(w>W-16){w=W-16;h=w/e}
    Object.assign(this,{W,H,o:dpr,mw:w,mh:h,mx:(W-w)/2,my:ustu+(H-ustu-alti-h)/2,R:Math.min(w*.29,h*.22,120)});if(!this.kur){this.kur=1;this.px=this.hx=this.mx+w*.62;this.py=this.hy=this.my+h*.42}
    this.hx=kis(this.hx,this.mx,this.mx+w);this.hy=kis(this.hy,this.my,this.my+h);this.kare=1;return{x:this.mx,y:this.my,w,h}}
  n(i){const t=this.T[i];return[this.mx+t.x*this.mw,this.my+t.y*this.mh]}
  git(x,y,dok){if(this.acik>=0)return;this.yol=0;this.oyn=1;this.hx=kis(x,this.mx,this.mx+this.mw);this.hy=kis(y-(dok?this.R*.62:0),this.my,this.my+this.mh);this.kare=1}
  goster(){if(this.acik<0&&this.hd>=0){[this.hx,this.hy]=this.n(this.hd);this.yol=1;this.oyn=1;this.kare=1}}
  ac(i){this.acik=i;this.bek=0;this.yol=0;const y=!this.bul.has(i);this.bul.add(i);[this.hx,this.hy]=this.n(i);this.kare=1;this.on('ac',i,y)}
  kapa(){if(this.acik<0)return;this.acik=-1;this.oyn=0;this.hd=this.T.findIndex((t,i)=>!this.bul.has(i));this.kare=1;this.on('kapa',this.hd)}
  basa(){this.bul.clear();this.acik=-1;this.a=0;this.hd=0;this.kur=0;this.kare=1}
  adim(dt){if(!this.mw)return;this.t+=dt;const k=1-Math.exp(-dt*(this.yol?5:this.acik>=0?9:16)),dx=this.hx-this.px,dy=this.hy-this.py;
    if(Math.abs(dx)+Math.abs(dy)>.15){this.px+=dx*k;this.py+=dy*k;this.kare=1}
    const h=this.acik>=0?1:0;if(this.a!==h){this.a=sakin?h:h?Math.min(1,this.a+dt*2.2):Math.max(0,this.a-dt*3);this.kare=1}
    if(this.acik>=0)this.son=this.acik;
    else if(this.a<.1&&this.oyn){let e=-1,d=this.R*.34;this.T.forEach((_,i)=>{if(this.yol&&i!==this.hd)return;const[x,y]=this.n(i),q=Math.hypot(x-this.px,y-this.py);if(q<d){d=q;e=i}});
      if(e>=0&&!this.bul.has(e)){this.bek+=dt;if(this.bek>.28)this.ac(e)}else this.bek=0}
    const v=this.kare;if(v||!sakin&&this.acik<0){this.kare=0;this.ciz()}}
  ciz(){const{x,o,W,H,img,T,a}=this,E=yum(0,1,a),TAU=Math.PI*2;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);
    /* bulunanların halkaları */
    this.bul.forEach(i=>{const[X,Y]=this.n(i);x.lineWidth=2.5;x.strokeStyle='#ffd77a';x.shadowColor='#1b0703';x.shadowBlur=5;x.beginPath();x.arc(X,Y,8,0,TAU);x.stroke();x.shadowBlur=0});
    if(E>0){x.fillStyle=`rgba(22,7,5,${.8*E})`;x.fillRect(0,0,W,H)}
    const s=this.son!==undefined&&E>0?T[this.son]:null,R0=this.R,R1=Math.min(W*.44,this.bu||H*.27),R=lerp(R0,R1,E),cx=lerp(this.px,W/2,E),cy=lerp(this.py,(this.bm||H*.4),E),
      fx=(this.px-this.mx)/this.mw,fy=(this.py-this.my)/this.mh,z0=2.9*this.mw/img.naturalWidth,z1=s?R1*2/(s.r*2*img.naturalWidth):z0,z=lerp(z0,z1,E),iw=2*R/z,sx=fx*img.naturalWidth-iw/2,sy=fy*img.naturalHeight-iw/2;
    /* cam */
    x.save();x.shadowColor='#0009';x.shadowBlur=26;x.shadowOffsetY=10;x.fillStyle='#2a0f08';x.beginPath();x.arc(cx,cy,R+8,0,TAU);x.fill();x.restore();
    x.save();x.beginPath();x.arc(cx,cy,R,0,TAU);x.clip();x.fillStyle='#3a1a0c';x.fillRect(cx-R,cy-R,2*R,2*R);x.imageSmoothingQuality='high';
    if(s&&s.d&&E>0){x.translate(cx,cy);x.rotate(Math.PI*E);x.translate(-cx,-cy)}x.drawImage(img,cx-R-sx*z,cy-R-sy*z,img.naturalWidth*z,img.naturalHeight*z);
    x.restore();
    x.save();x.beginPath();x.arc(cx,cy,R,0,TAU);x.clip();const g=x.createRadialGradient(cx,cy,R*.72,cx,cy,R);g.addColorStop(0,'#0000');g.addColorStop(1,'#1b070388');x.fillStyle=g;x.fillRect(cx-R,cy-R,2*R,2*R);
    const p=x.createLinearGradient(cx-R*.7,cy-R*.8,cx-R*.1,cy);p.addColorStop(0,'#ffffff38');p.addColorStop(1,'#fff0');x.fillStyle=p;x.beginPath();x.ellipse(cx-R*.36,cy-R*.5,R*.5,R*.24,-.65,0,TAU);x.fill();x.restore();
    /* pirinç çerçeve ve ölçek çubuğu */
    const c=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);c.addColorStop(0,'#fff0b8');c.addColorStop(.28,'#d49a34');c.addColorStop(.55,'#7c4a12');c.addColorStop(.8,'#e7b550');c.addColorStop(1,'#8a5518');x.lineWidth=11;x.strokeStyle=c;x.beginPath();x.arc(cx,cy,R+5,0,TAU);x.stroke();
    const N=32;x.lineWidth=3.6;for(let i=0;i<N;i++){x.strokeStyle=i%2?'#8e1b22':'#132c52';x.beginPath();x.arc(cx,cy,R+5,i*TAU/N+.03,(i+1)*TAU/N-.03);x.stroke()}
    x.lineWidth=1.2;x.strokeStyle='#4a240c';x.beginPath();x.arc(cx,cy,R+10.5,0,TAU);x.stroke();x.beginPath();x.arc(cx,cy,R,0,TAU);x.stroke();
    /* yol gösteren ok */
    if(this.hd>=0&&E<.02){const[X,Y]=this.n(this.hd),A=Math.atan2(Y-cy,X-cx),d=Math.hypot(X-cx,Y-cy);if(d>R*.34){const k=R+15+(sakin?0:2.5*Math.sin(this.t*5));x.save();x.translate(cx,cy);x.rotate(A);x.shadowColor='#1b0703';x.shadowBlur=6;x.fillStyle='#ffcf4d';x.strokeStyle='#4a1408';x.lineWidth=1.6;x.beginPath();x.moveTo(k+21,0);x.lineTo(k,-13);x.lineTo(k+5,0);x.lineTo(k,13);x.closePath();x.fill();x.shadowBlur=0;x.stroke();x.restore()}}
  }
}
class Rulo{
  constructor(c,img){Object.assign(this,{c,x:c.getContext('2d'),img,u:0,h:0,kare:1,t:0})}
  boyut(W,H,o,ust,alt,alt2){Object.assign(this,{W,H,o,ust,alt,alt2:alt2??alt});this.kare=1}
  doku(){if(this.d)return this.d;const n=this.d=document.createElement('canvas');n.width=900;n.height=600;const x=n.getContext('2d');x.fillStyle='#c39a63';x.fillRect(0,0,900,600);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    for(let i=0;i<420;i++){const X=r()*900,Y=r()*600,R=20+r()*110,g=x.createRadialGradient(X,Y,0,X,Y,R),k=r()<.5?'92,48,18':'232,196,136';g.addColorStop(0,`rgba(${k},${.05+r()*.06})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
    for(let i=0;i<5200;i++){x.fillStyle=`rgba(70,34,12,${r()*.16})`;x.fillRect(r()*900,r()*600,1+r()*2,1)}
    const e=x.createLinearGradient(0,0,0,600);e.addColorStop(0,'#4a220caa');e.addColorStop(.07,'#4a220c00');e.addColorStop(.93,'#4a220c00');e.addColorStop(1,'#4a220caa');x.fillStyle=e;x.fillRect(0,0,900,600);return n}
  olc(){const e=this.img.naturalHeight/this.img.naturalWidth,k=yum(0,1,this.u),b0=this.H-this.ust-this.alt,b1=this.H-this.ust-this.alt2,b=lerp(b0,b1,k),w0=Math.min(this.W*.74,(b0-30)/e),w1=Math.min((this.W-40)/3,(b1-30)/e),w=lerp(w0,w1,k),x0=lerp((this.W-w0)*.32,10,k);return{w,h:w*e,x0,y0:this.ust+(b-w*e)/2,en:w*2*this.u,b,w0,w1}}
  tut(X){const m=this.olc();return X-(m.x0+m.w+m.en)}
  cek(d){this.h=kis(this.h+d/(this.W*.62),0,1);this.kare=1}
  adim(dt){if(!this.W||!this.img.naturalWidth)return;this.t+=dt;const f=this.h-this.u;if(Math.abs(f)>.0008){this.u+=f*(1-Math.exp(-dt*14));this.kare=1}if(this.kare||!sakin&&this.u<.05){this.kare=0;this.ciz()}}
  ciz(){const{x,o,W,H,img}=this,m=this.olc(),{w,h,x0,y0,en}=m;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);const X1=x0+w,X2=X1+en,rr=lerp(17,13,this.u);
    if(en>1){x.save();x.shadowColor='#000b';x.shadowBlur=26;x.shadowOffsetY=12;x.fillStyle='#4a220c';x.fillRect(X1+2,y0+3,en,h-6);x.restore()}
    if(en>1){x.save();x.beginPath();x.rect(X1-1,y0,en+2,h);x.clip();x.drawImage(this.doku(),X1-1,y0,w*2+2,h);const g=x.createLinearGradient(X1,0,X1+16,0);g.addColorStop(0,'#2a0f08aa');g.addColorStop(1,'#2a0f0800');x.fillStyle=g;x.fillRect(X1,y0,16,h);
      if(this.u>.35){x.globalAlpha=kis((this.u-.35)/.4,0,1);x.fillStyle='#43170b';x.textAlign='center';const f=Math.min(Math.max(20,w*.215),en*.165);x.font=`700 ${f}px "El Messiri"`;const c=X1+en/2;x.fillText('Kayıp bölüm',c,y0+h*.5);x.font=`500 ${Math.max(14,f*.62)}px "El Messiri"`;if(x.measureText('Genişliği temsilîdir.').width<en-26)x.fillText('Genişliği temsilîdir.',c,y0+h*.5+f*1.15);x.globalAlpha=1}x.restore()}
    x.save();x.shadowColor='#000b';x.shadowBlur=22;x.shadowOffsetY=10;x.drawImage(img,x0,y0,w,h);x.restore();
    /* merdane */
    const by=y0-15,bh=h+30,g=x.createLinearGradient(X2-rr,0,X2+rr,0);g.addColorStop(0,'#5d3112');g.addColorStop(.3,'#e3b777');g.addColorStop(.45,'#f3d59c');g.addColorStop(.75,'#9a6430');g.addColorStop(1,'#3a1a0a');x.save();x.shadowColor='#000a';x.shadowBlur=16;x.shadowOffsetX=6;x.fillStyle=g;x.fillRect(X2-rr,y0-2,2*rr,h+4);x.restore();
    const b=x.createLinearGradient(X2-rr*.5,0,X2+rr*.5,0);b.addColorStop(0,'#4d0d14');b.addColorStop(.4,'#c43a3f');b.addColorStop(1,'#3a070d');x.fillStyle=b;for(const y of[by-6,by+bh-15]){x.beginPath();x.roundRect(X2-rr*.62,y,rr*1.24,21,5);x.fill()}x.fillStyle='#e7b550';for(const y of[by-11,by+bh+2]){x.beginPath();x.arc(X2,y+4,rr*.42,0,7);x.fill()}
    if(this.u<.05){const k=sakin?0:6*(.5+.5*Math.sin(this.t*4));x.fillStyle='#ffcf4d';x.strokeStyle='#4a1408';x.lineWidth=1.6;x.beginPath();const a=X2+rr+8+k,c=y0+h/2;x.moveTo(a+22,c);x.lineTo(a,c-14);x.lineTo(a+5,c);x.lineTo(a,c+14);x.closePath();x.fill();x.stroke()}}
}
/* geçiş: sayfa bir parşömen gibi rulo olup gider */
const RULOFS=`void main(){float x=y>0.?v.x:1.-v.x,k=p*p*(3.-2.*p),r=.055+.05*k,e=mix(1.0,-2.*r-.03,k)+.007*sin(v.y*5.+1.)*sin(3.1416*p),h=v.y*en.y/en.x;
 if(x<e){vec3 c=texture(a,v).rgb;c*=1.-.45*smoothstep(e-.09,e,x);o=vec4(c,1.);return;}
 float s=(x-e)/(2.*r);
 if(s<1.){float q=2.*s-1.,n=sqrt(max(0.,1.-q*q)),u=asin(q)*r+e*1.7;vec2 d=vec2(u*9.,h*9.);float f=bul(d)*.6+bul(d*5.+3.)*.4;vec3 c=mix(vec3(.50,.28,.12),vec3(.86,.62,.34),f);
  float ip=step(.965,h1(floor(vec2(u*420.,h*420.))))*.1;c-=ip;float g=y>0.?v.x-2.*(x-e)-.04:v.x+2.*(x-e)+.04;c=mix(c,texture(a,clamp(vec2(g,v.y),0.,1.)).rgb,.10);
  c*=.26+.86*pow(max(0.,n*.86-q*.42),.9);c+=vec3(1.,.8,.5)*.18*pow(max(0.,1.-abs(q+.38)*2.6),2.);c*=.72+.28*smoothstep(0.,.02,min(v.y,1.-v.y));o=vec4(c,1.);return;}
 float g=.55*exp(-(x-e-2.*r)*13.)*(1.-smoothstep(.85,1.,p));o=vec4(0.,0.,0.,g);}`;
