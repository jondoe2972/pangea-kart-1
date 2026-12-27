/* Kar tanesi: bir kolun yarısı kurulur, on iki kez katlanır. Aynı ad hep aynı taneyi verir: ad, tanenin içinden geçtiği havayı seçer. */
'use strict';
const Tane=(()=>{
  function tohum(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return(h>>>0)/4294967296}}
  /* parça: [tür, x, y, yön cos, yön sin, boy, yarı en, başlangıç zamanı, bitiş zamanı, kalınlık] ; tür 0 çubuk, 1 altıgen levha */
  function buyut(ad){const r=tohum((ad||'kar').toLocaleLowerCase('tr').trim()+'·pangea');for(let i=0;i<9;i++)r();const P=[],ar=(a,b)=>a+(b-a)*r(),C=.5,S=.8660254,L=.93;
    const a0=ar(.10,.30),w0=ar(.026,.050),uc=r();P.push([1,0,0,1,0,0,a0,0,a0*.9,.55]);if(a0>.16)P.push([1,0,0,1,0,0,a0*ar(.42,.66),0,a0*.5,.85]);
    P.push([0,0,0,1,0,L,w0,0,1,1]);
    if(uc<.62){const p=ar(.09,.20);P.push([1,L-p*.92,0,1,0,0,p,1-p*1.2,1,.6]);if(r()<.6)P.push([1,L-p*.92,0,1,0,0,p*.5,1-p,1,.9])}
    const n=2+(r()*5|0),dl=r()<.5;let x=a0*ar(.9,1.35)+.05;const ad_=(L-.10-x)/n;for(let i=0;i<n;i++){const q=x+ad_*(i+ar(.2,.7)),en=Math.min(q*.84,(L-q)*ar(1.05,1.7)+.03)*ar(.55,1),w=w0*ar(.55,1.0);if(en<.05)continue;P.push([0,q,0,C,S,en,w,q,Math.min(1,q+en*.8),.85]);
      if(en>.16&&r()<.6){const p=Math.min(ar(.045,.11),en*.42);P.push([1,q+C*(en-p*.85),S*(en-p*.85),1,0,0,p,q+en*.6,Math.min(1,q+en*.95),.6])}
      if(en>.22&&dl)for(const f of[.45,.7]){const u=en*(1-f)*.75;if(u<.04)continue;P.push([0,q+C*en*f,S*en*f,1,0,u,w*.62,q+en*f*.8,Math.min(1,q+en*f*.8+u),.75])}}
    /* kolların arasını dolduran ince levha */if(r()<.55){const p=a0+ar(.07,.24);P.push([1,0,0,1,0,0,p,a0*.8,p*1.05,.30])}
    return{P,ad}}
  function doku(T,S=768){const n=S*S,R=new Float32Array(n),Z=new Float32Array(n),B=new Float32Array(n),o=2/S,ky=new Float32Array(n),PX=o;
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){let X=(x-S/2+.5)*o,Y=(y-S/2+.5)*o;if(X*X+Y*Y>1)continue;/* altıya katla, sonra aynala; kollar yukarı bakar */let a=Math.atan2(X,-Y);a=a-Math.round(a/1.0471976)*1.0471976;const u=Math.hypot(X,Y);X=u*Math.cos(a);Y=Math.abs(u*Math.sin(a));let h=0,z=9,D=-9;
      for(const p of T.P){const dx=X-p[1],dy=Y-p[2],q=dx*p[3]+dy*p[4],v=Math.abs(-dx*p[4]+dy*p[3]);let d,zz;if(p[0]){d=p[6]*.866-Math.max(v,Math.abs(q)*.866+v*.5);zz=p[7]+(p[8]-p[7])*(1-Math.max(0,d)/(p[6]*.866))}else{const w=p[6]*(1-.45*kis(q/p[5],0,1));d=Math.min(w-v,(p[5]-q)*.866-v*.5,q*.866+w-v*.5);zz=p[7]+(p[8]-p[7])*kis(q/p[5],0,1)}
        if(d>D)D=d;if(d<=0)continue;if(zz<z)z=zz;/* pahlı kenar + iç oluk + omurga */const be=p[0]?.016:p[6]*.55;let k=p[9]*Math.min(1,d/be);if(p[0]){const g=d-.030;k-=.20*Math.exp(-(g*g)/.00005);const sp=Math.abs(v);if(sp<.007&&q>0)k+=.12*(1-sp/.007)}else{k=p[9]*(.45*Math.min(1,d/be)+.55*Math.pow(kis(1-v/p[6],0,1),1.3))}h=Math.max(h,k)+(h>0&&k>0?.10*Math.min(h,k):0)}
      const i=y*S+x;B[i]=kis(D/PX+.5,0,1);R[i]=h;Z[i]=z>1?1:z}
    const bu=(f,r)=>{const g=new Float32Array(n),h=new Float32Array(n),w=1/(2*r+1);for(let y=0;y<S;y++){let q=0;for(let x=-r;x<S;x++){if(x+r<S)q+=f[y*S+x+r];if(x-r-1>=0)q-=f[y*S+x-r-1];if(x>=0)g[y*S+x]=q*w}}for(let x=0;x<S;x++){let q=0;for(let y=-r;y<S;y++){if(y+r<S)q+=g[(y+r)*S+x];if(y-r-1>=0)q-=g[(y-r-1)*S+x];if(y>=0)h[y*S+x]=q*w}}return h};
    const h1=bu(R,1),k=bu(bu(B,8),6),d=new Uint8Array(n*4);for(let i=0;i<n;i++){d[i*4]=kis(h1[i]/1.35*255,0,255);d[i*4+1]=Z[i]*250;d[i*4+2]=B[i]*255;d[i*4+3]=Math.max(1,k[i]*255)}return{d,S}}
  return{buyut,doku}})();
class Buz{
  constructor(c){this.c=c;this.q=1;this.ol=.92;this.x=.5;this.y=.5;this.is=[.5,-.7]}
  kur(){const g=this.g=GL.ac(this.c,{alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:true});if(!g)return;this.va=g.createVertexArray();this.p=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;uniform sampler2D a;uniform vec2 en,k,is;uniform float ol,q,t,ds;out vec4 o;
void main(){vec2 d=(v-k)*en/min(en.x,en.y)/ol*2.;float c=cos(ds),s=sin(ds);d=mat2(c,-s,s,c)*d;vec2 u=d*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.){o=vec4(0.);return;}
 float e=1.4/768.;vec4 T=texture(a,u);vec4 X1=texture(a,u+vec2(e,0.)),X0=texture(a,u-vec2(e,0.)),Y1=texture(a,u+vec2(0.,e)),Y0=texture(a,u-vec2(0.,e));
 float don=smoothstep(q+.012,q-.012,T.g);float ag=smoothstep(.25,.75,T.b)*don;
 vec2 n1=vec2(X1.r-X0.r,Y1.r-Y0.r),n2=vec2(X1.a-X0.a,Y1.a-Y0.a);vec2 n=n1*3.6+n2*3.;n=mat2(c,s,-s,c)*n;
 float L=dot(n,-normalize(is)),P=dot(n,vec2(is.y,-is.x));vec3 ic=mix(vec3(.13,.36,.70),vec3(.50,.79,.97),clamp(T.r*1.2,0.,1.));vec3 K=ic;K+=vec3(.62,.86,1.)*max(L,0.)*1.7;K-=vec3(.16,.30,.40)*max(-L,0.)*1.25;K+=vec3(.95,.42,.72)*max(P,0.)*.55;K+=vec3(.25,.85,.75)*max(-P,0.)*.40;K+=pow(max(L,0.),2.)*2.;
 float uc=smoothstep(.035,.0,abs(T.g-q))*step(q,.985);K+=vec3(.8,.95,1.)*uc;K=max(K,vec3(.04,.12,.28));float A=ag*mix(.70,1.,clamp(length(n)*2.+T.r*.9,0.,1.));o=vec4(K*A,A);}`);this.iyi=1}
  tane(ad){const T=Tane.buyut(ad),k=Tane.doku(T),g=this.g;this.T=T;if(!g)return;if(!this.d)this.d=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.d);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,k.S,k.S,0,g.RGBA,g.UNSIGNED_BYTE,k.d);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)}
  boyut(M){tuval(this.c,M,2)}
  ciz(t,ds=0){const g=this.g;if(!this.iyi||!this.d||g.isContextLost())return;const W=this.c.width,H=this.c.height,u=this.p.u;g.viewport(0,0,W,H);g.disable(g.BLEND);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(this.p.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.d);g.uniform1i(u.a,0);g.uniform2f(u.en,W,H);g.uniform2f(u.k,this.x,this.y);g.uniform2f(u.is,...this.is);g.uniform1f(u.ol,this.ol);g.uniform1f(u.q,this.q);u.t&&g.uniform1f(u.t,t);g.uniform1f(u.ds,ds);g.drawArrays(g.TRIANGLES,0,3)}
}
