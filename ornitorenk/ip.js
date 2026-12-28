/* ip.js: kalın bükümlü ip, başlığın dikişleri, 1799 gravüründeki dikişin sökülmesi ve dikişli sayfa geçişi */
'use strict';
const IP={
  /* çoklu çizgiyi eşit aralıklı noktalara böler: [x,y,tx,ty] */
  bol(P,a){const o=[];let k=0;for(let i=1;i<P.length;i++){const[x,y]=P[i-1],[X,Y]=P[i],d=Math.hypot(X-x,Y-y);if(!d)continue;for(;k<=d;k+=a)o.push([x+(X-x)*k/d,y+(Y-y)*k/d,(X-x)/d,(Y-y)/d]);k-=d}return o},
  boy(P){let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s},
  /* yolun a ile b uzunlukları arası */
  dilim(P,a,b){const o=[];let s=0;for(let i=1;i<P.length;i++){const[x,y]=P[i-1],[X,Y]=P[i],d=Math.hypot(X-x,Y-y),u=Math.max(0,(a-s)/d),v=Math.min(1,(b-s)/d);if(d&&u<1&&v>0&&v>u){if(!o.length)o.push([x+(X-x)*u,y+(Y-y)*u]);o.push([x+(X-x)*v,y+(Y-y)*v])}s+=d}return o},
  ciz(x,P,k,kay=0,gol=1){if(P.length<2)return;x.lineCap='round';x.lineJoin='round';const yol=(dx=0,dy=0)=>{x.beginPath();P.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a+dx,b+dy));x.stroke()};
    if(gol){x.strokeStyle='#0000006e';x.lineWidth=k*1.12;yol(k*.18,k*.42)}
    x.strokeStyle='#0a4a3c';x.lineWidth=k;yol();x.strokeStyle='#35cfa3';x.lineWidth=k*.80;yol();x.strokeStyle='#7dffdb';x.lineWidth=k*.40;yol(-k*.05,-k*.12);
    /* büküm */const a=k*.74;x.lineWidth=Math.max(.7,k*.15);x.strokeStyle='#0b5746c8';x.beginPath();for(const[X,Y,t,u]of this.bol(this.dilim(P,((kay%a)+a)%a,1e6),a)){const n=k*.34,m=k*.25;x.moveTo(X-u*n-t*m,Y+t*n-u*m);x.lineTo(X+u*n+t*m,Y-t*n+u*m)}x.stroke();
    x.strokeStyle='#e6fff6a0';x.lineWidth=k*.12;yol(-k*.10,-k*.23)},
  delik(x,a,b,k){x.fillStyle='#0a0604c0';x.beginPath();x.ellipse(a,b,k*.62,k*.5,0,0,7);x.fill()}
};
/* başlık: harfler hazır resim, ip burada dikilir (1200x200'lük resim ölçüsünde uçlar) */
const BD=[[118,92,172,86,0],[227,76,270,70,1],[214,172,266,166,1],[335,76,380,70,2],[342,177,385,171,2],[419,72,483,66,3],[434,172,484,166,3],[542,72,596,66,4],[519,169,586,163,4],[637,82,693,76,5],[638,170,691,165,5],[791,96,840,90,6],[935,90,987,84,7],[936,167,984,161,7],[1049,72,1104,66,8],[1065,174,1109,168,8]];
const baslikCiz=(c,p)=>{const W=c.offsetWidth,o=Math.min(devicePixelRatio||1,3);if(!W)return;const H=c.offsetHeight,x=c.getContext('2d');if(c.width!==Math.round(W*o)){c.width=Math.round(W*o);c.height=Math.round(H*o)}const s=W/1200*o,k=11.5;x.setTransform(s,0,0,s,0,0);x.clearRect(0,0,1200,900);const n=BD.length,f=p*(n+1.5);
  /* baştaki ve sondaki gevşek uçlar */const u=yum(0,1.2,f),v=yum(n,n+1.5,f);if(u>0){const P=[];for(let i=0;i<=18;i++){const t=i/18*u;P.push([120-t*20-Math.sin(t*3)*12,76+t*118+Math.sin(t*5)*5])}IP.ciz(x,P,k)}
  BD.forEach(([a,b,X,Y],i)=>{const t=kis(f-i-.5,0,1);if(t<=0)return;IP.delik(x,a,b,k);if(t>.95)IP.delik(x,X,Y,k);IP.ciz(x,[[a,b],[a+(X-a)*t,b+(Y-b)*t]],k)});
  if(v>0){const[,,X,Y]=BD[n-1],P=[];for(let i=0;i<=20;i++){const t=i/20*v;P.push([X+t*64+Math.sin(t*3.1)*8,Y+Math.sin(t*4.2)*20+t*28])}IP.ciz(x,P,k)}};
/* gravürdeki dikiş. Ölçüler 1200x2700'lük resimde; ilmekler alttan üste gider, ip yukarı çekilir */
class Dikis{
  constructor(){const N=7,S=t=>[727-30*t+Math.sin(t*3.14)*-7,1159+376*t];this.g=[];this.D=[];for(let i=0;i<N;i++){const[X,Y]=S(1-(i+.35)/(N-.3)),e=i%2?13:-11;this.D.push([X-60,Y+e,X+60,Y-e])}
    let s=0;const P=[];for(const[a,b,c,d]of this.D){P.push([a,b],[c,d])}for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(i%2)this.g.push([[P[i-1],P[i]],s,s+l]);s+=l*(i%2?1:.55)}this.L=s;this.uc=P[P.length-1]}
  /* s: çekilen uzunluk, t: süre (uç hafifçe sallanır), k: resim ölçüsünden ekrana [ölçek, x, y] */
  ciz(x,s,t,k,sal=1){x.save();x.translate(k[1],k[2]);x.scale(k[0],k[0]);const K=19;
    this.D.forEach(([a,b,c,d],i)=>{const z=kis(1-(s-this.L*.5)/this.L/.9);x.globalAlpha=z;IP.delik(x,a,b,K);IP.delik(x,c,d,K);x.globalAlpha=1});
    for(const[P,a,b]of this.g){if(s>=b)continue;IP.ciz(x,IP.dilim(P,Math.max(0,s-a),b-a),K,-s)}
    /* dışarıda kalan uç */const[X,Y]=this.uc,e0=150,D=[];for(let i=0;i<=70;i++){const r=i/70*2300,q=r/2300,g=Math.sin(r*.009+t*1.7)*(13+r*.03)*sal*(s?1.25:1);D.push([X+18*Math.min(1,r/60)+r*.33+q*q*330-g*.4,Y-r*.90+Math.sin(Math.min(r,160)/160*3.14)*34*(s?Math.max(0,1-s/300):1)+g*.35])}
    IP.ciz(x,IP.dilim(D,Math.max(0,s-this.L),e0+s),K,-s);x.restore()}
}
/* gravürden canlı fotoğrafa: dikişten yayılan su, çizimi gerçek hayvana çevirir */
class Canlan{
  constructor(c){this.c=c}
  async kur(){const g=this.g=GL.ac(this.c,{alpha:false});if(!g)return 0;this.P=GL.prog(g,GL.tam,`in vec2 v;uniform sampler2D a,b;uniform float p,t,o;uniform vec2 en;uniform vec3 k;out vec4 c;
float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 s=vec2(v.x,1.-v.y)*en;vec2 r=(s-k.yz)/k.x;/* resim pikseli */
 vec2 A=vec2(727.,1159.),B=vec2(697.,1535.),e=B-A;float z=clamp(dot(r-A,e)/dot(e,e),0.,1.);float d=length((r-A-e*z)*vec2(1.,.72))/1000.;
 d+=.16*(gu(r*.0065)-.5)+.07*(gu(r*.021+4.)-.5)+.02*(gu(r*.07)-.5);float f=p*2.05-.12;float m=smoothstep(f,f-.035,d);float ke=exp(-pow((d-f)*17.,2.))*step(.001,p)*(1.-smoothstep(.9,1.,p));
 vec2 yo=normalize(r-A-e*z+.001);vec2 dl=(1.-exp(-p*4.))*vec2(sin(r.y*.018+t*1.5)+.6*sin(r.y*.041-t*2.1+r.x*.013),cos(r.x*.015+t*1.2))*1.9;
 float ha=sin((d-f)*62.)*exp(-max(f-d,0.)*5.)*step(d,f)*(1.-smoothstep(.75,1.,p));
 vec2 u=(r+dl+yo*ha*15.+yo*ke*-34.)/vec2(1200.,2700.);vec3 G=texture(a,(r+yo*ke*-22.)/vec2(1200.,2700.)).rgb,F=texture(b,u).rgb;
 vec3 q=mix(G,F*(1.+ha*.16),m);q+=vec3(.42,.95,.78)*ke*.36+vec3(1.)*pow(ke,5.)*.22;c=vec4(q,1.);}`);this.va=g.createVertexArray();const[a,b]=await Promise.all(['gravur','canli'].map(n=>GL.yuk('ornitorenk/'+n+'.avif')));this.d=[GL.doku(g,a),GL.doku(g,b)];return 1}
  ciz(p,t,k,M){const g=this.g;if(!this.d||g.isContextLost())return;const{P,c}=this,u=P.u;g.viewport(0,0,c.width,c.height);g.useProgram(P.p);g.bindVertexArray(this.va);this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});g.uniform1i(u.a,0);g.uniform1i(u.b,1);g.uniform1f(u.p,p);g.uniform1f(u.t,t);g.uniform2f(u.en,M.W,M.H);g.uniform3f(u.k,...k);g.drawArrays(g.TRIANGLES,0,3)}
}
/* sayfa geçişi: ortadan kalın bir dikiş geçer, ip çekilir, ilmekler sırayla açılır, sayfa kumaş gibi iki yana ayrılır */
const DikisGec=()=>GecGL(`
void main(){float O=en.y/en.x;vec2 q=vec2(v.x,y>0.?v.y:1.-v.y);float di=p/.27,ac=max(0.,(p-.25)/.75),yu=1.-q.y;
 float R=floor(O/.088);
 /* yerel açılma: alttan başlar */
 #define AC(Y) clamp(ac*1.95-(Y)*.95,0.,1.)
 float k=AC(yu),w=k*k*(3.-2.*k)*.66;float x=q.x-.5,yn=x<0.?-1.:1.,dx=abs(x),s=dx-w;
 vec4 c=vec4(0.);
 if(s<0.){c=vec4(0.,0.,0.,.62*exp(s*26.)*(1.-smoothstep(.75,1.,ac)));}
 else{float g=k*(1.-k*.35),ph=s*34.+yu*8.+yn*1.3,kv=sin(ph)+.5*sin(ph*1.9+yu*13.);vec2 z=vec2(.5+yn*(s+kv*.0052*g),q.y+kv*.0016*g+s*g*.03);z.y=y>0.?z.y:1.-z.y;vec3 r=texture(a,z).rgb;
  float gl=1.+(cos(ph)*.30+.34*cos(ph*1.9+yu*13.))*g;r*=gl;
  /* dikiş boyunca büzülme */
  float bz=smoothstep(0.,.10,di-q.y)*exp(-dx*15.)*(1.-step(.001,k)*min(1.,k*7.));r*=1.-.34*bz*(.55+.45*sin(q.y*R*6.283+dx*46.));
  /* kumaş kenarı */
  float kn=smoothstep(.014,.0,s)*step(.0005,w);r=mix(r,r*.45+vec3(.05,.035,.02),kn);r+=vec3(.55,.62,.5)*.35*exp(-pow((s-.0035)*620.,2.))*step(.0005,w);c=vec4(r,1.);}
 /* orta çizgi: iki parçanın birleştiği yer */
 if(w<=0.&&di>q.y)c.rgb*=1.-.75*exp(-dx*dx*90000.);
 /* ilmekler */
 vec3 ip=vec3(0.);float ia=0.,gol=0.;float th=.0115;
 for(int j=-1;j<=1;j++){float n=floor(q.y*R)+float(j);float yc=(n+.5)/R;if(yc<0.||yc>1.)continue;float gk=AC(1.-yc),rw=gk*gk*(3.-2.*gk)*.66,rel=clamp(gk/.13,0.,1.);float gi=clamp((di-yc)*R*.55,0.,1.);if(gi<=0.||rel>=1.)continue;
  float hl=.058;vec2 A=vec2(.5-hl-rw,yc*O-.012),B=vec2(.5+hl+rw,yc*O+.012);vec2 S=mix(A,B,rel),E=mix(A,B,gi);vec2 P=vec2(q.x,q.y*O);vec2 e=E-S;float l=max(length(e),1e-4);float u=clamp(dot(P-S,e)/l/l,0.,1.);float d=length(P-S-e*u);
  gol=max(gol,.55*smoothstep(th*2.2,th*.6,length(P-vec2(.003,.008)-S-e*u)));
  if(d<th){float b=dot(P-S,vec2(-e.y,e.x))/l/th;float tw=.5+.5*sin((u*l)/th*2.7+b*2.2);vec3 r=mix(vec3(.10,.55,.43),vec3(.42,1.,.82),tw)*(.45+.75*sqrt(max(0.,1.-b*b)))+vec3(.35)*pow(max(0.,1.-abs(b+.35)*2.2),3.);float al=smoothstep(th,th*.82,d);ip=mix(ip,r,al);ia=max(ia,al);}}
 /* çekilen ip */
 if(ac>0.&&ac<.92){float on=1.-clamp(ac*1.95/.95,0.,1.2);/* ön cephe, q.y */float ge=q.y-on;if(ge>0.){float xi=.5+sin(ge*11.-p*34.)*.075*min(1.,ge*4.)*(1.-ac*.5);float eg=11.*.075*cos(ge*11.-p*34.)/O;float d=abs(q.x-xi)/sqrt(1.+eg*eg);gol=max(gol,.5*smoothstep(th*2.2,th*.6,abs(q.x-xi-.006)));if(d<th){float b=(q.x-xi)/th;float tw=.5+.5*sin((q.y*O)/th*2.7+b*2.2+p*160.);vec3 r=mix(vec3(.10,.55,.43),vec3(.42,1.,.82),tw)*(.45+.75*sqrt(max(0.,1.-b*b)));float al=smoothstep(th,th*.8,d);ip=mix(ip,r,al);ia=max(ia,al);}}}
 c=vec4(c.rgb*(1.-gol*c.a),max(c.a,gol*.6));o=vec4(mix(c.rgb*(c.a<1.?0.:1.),ip,ia),max(c.a,ia));
}`,1250,()=>{for(let i=0;i<9;i++)Ses.vur(900+i*90,5,.05,.05,'bandpass',i*.032);Ses.vur(700,1.4,.11,.62,'bandpass',.36,3800);Ses.vur(300,.7,.10,.5,'lowpass',.5)});
