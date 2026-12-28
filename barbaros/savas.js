'use strict';
const yu=v=>v*v*(3-2*v);
/* Preveze sahnesi: 1543 tarihli minyatürden kadırgalar, 1560'ların gravüründen yelkenliler. Yelken ve bayrak rüzgârla biçim değiştirir, kürekler ayrı çizilir. */
class Savas{
  constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,antialias:true});this.r=1;this.t=0;this.akis=0;this.K=[];this.hz=0;this.ph=0;if(!g)return;
    this.A=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',
`in vec2 v;uniform vec2 b;uniform float uf,r,ak,t;uniform sampler2D d;out vec4 o;
void main(){vec2 p=v*b;float ke=texture(d,p/vec2(340.,85.)).b-.5;vec3 k=vec3(.955,.949,.918);float g0=.5+.5*sin(p.x*.011+1.)*sin(p.x*.004+2.);
 float ys=uf+1.6*sin(p.x*.05+t*.3)*.6,D=max(p.y-ys,0.)/(b.y-uf),s=1./(D*1.25+.20);
 /* ufkun üstünde ince suluboya */
 float su=exp(-max(ys-p.y,0.)/(46.+26.*g0));k=mix(k,vec3(.71,.83,.77),su*.55);
 vec2 u=vec2((p.x-b.x*.5)*s*.0021,log(1.+D*6.)*2.05);
 vec2 w1=vec2(sin(u.y*9.+t*1.3)*.010+sin(u.x*14.+t*.9)*.006,sin(u.x*17.-t*1.7)*.030+sin(u.x*6.+u.y*4.+t)*.022)*r;
 float w=texture(d,u*vec2(.62,1.)+w1+vec2(ak*.016,ak*.006)).r,w2=texture(d,u*vec2(.41,.63)+w1*1.3+vec2(ak*.026+.37,.21)).r;w=mix(w,w2,.32);
 float c=texture(d,u*vec2(.5,.8)+vec2(sin(u.y*7.+t*.35)*.004+t*.0012,sin(u.x*5.+t*.3)*.004)).g;
 float m=smoothstep(.08,.92,r),ink=mix((c-.5)*.55+.5,(w-.5)*1.05+.47,m);
 vec3 uz=mix(vec3(.74,.86,.79),vec3(.60,.77,.68),m),yk=mix(vec3(.50,.72,.61),vec3(.27,.52,.42),m);
 vec3 e=mix(uz,yk,smoothstep(0.,.95,D));e*=.50+ink*1.0;e=mix(e,vec3(.95,.96,.92),smoothstep(.70,.93,ink)*(.35+.45*m));
 float pr=(1.-m)*smoothstep(.55,.8,texture(d,u*vec2(.17,.12)+.3).g);e+=pr*.10;
 float al=smoothstep(-.6,.9,p.y-ys);vec3 z=mix(k,e,al);z*=1.+ke*mix(.20,.15,al);o=vec4(z,1.);}`);
    this.B=GL.prog(g,`in vec2 a;uniform vec2 b;uniform vec4 y,uv,al;uniform float md,c,t,yan;out vec2 q,f;out float kt;
void main(){vec2 p=a;f=a;kt=0.;
 if(md>.5&&md<1.5){float bu=sin(3.14159*pow(clamp(a.y,0.,1.),.80)),x=a.x-.52,dal=(1.-c)*(.012*sin(t*2.3+a.y*4.)+.008*sin(t*3.7+a.x*5.));
  p.x=.52+x*(x<0.?mix(1.,.66-.02*sin(t*.8+a.y*3.),c*smoothstep(-.02,.30,a.y)):mix(1.,1.+.36*bu,c))+dal*bu*(x<0.?2.2:.6);p.x+=c*.012*sin(a.y*5.+t*.7)*a.y;p.y=a.y*(1.+.035*c)+dal*bu;kt=c;}
 if(md>1.5&&md<2.5){float z=smoothstep(.80,.70,a.y)*smoothstep(.10,.16,a.y),mx=.52,bu=z*(.5+.5*sin(a.y*20.));p.x=mix(p.x,mx+(p.x-mx)*mix(1.,.70,z),c);p.x+=(1.-c)*z*.010*sin(t*2.6+a.y*6.);kt=c*z;}
 q=mix(uv.xy,uv.zw,a);vec2 s=(p-al.xy)*y.zw;s.x*=yan;float C=cos(al.z),S=sin(al.z);s=vec2(s.x*C-s.y*S,s.x*S+s.y*C)+y.xy;s=s/b*2.-1.;gl_Position=vec4(s.x,-s.y,0.,1.);}`,
`in vec2 q,f;in float kt;uniform sampler2D d;uniform vec4 rk,sk;uniform float t,md;out vec4 o;
void main(){vec2 u=q;if(sk.y>.5)u.x+=.006*sin(f.y*60.+t*2.);vec4 c=texture(d,u);
 if(kt>0.){float x=f.x*34.+1.4*sin(f.y*5.)+.8*sin(f.y*11.+f.x*6.);float kv=.5+.5*sin(x);c.rgb*=1.-kt*(.30*kv*kv)*smoothstep(0.,.25,f.y);}
 float k=sk.x+.008*sin(f.x*46.+t*2.2)+.004*sin(f.x*97.-t*3.);
 float s=1.-smoothstep(k-.004,k+.006,f.y);c.rgb=mix(c.rgb,vec3(.90,.96,.92)*c.a,smoothstep(k-.016,k-.004,f.y)*.85);
 if(sk.y>.5)s*=smoothstep(k-.62,k,f.y);
 c.rgb*=rk.rgb;o=c*(rk.a*s);}`);
    this.C=GL.prog(g,'layout(location=0)in vec4 a;layout(location=1)in vec2 e;uniform vec2 b;out vec2 q,z;void main(){q=a.zw;z=e;vec2 s=a.xy/b*2.-1.;gl_Position=vec4(s.x,-s.y,0.,1.);}','in vec2 q,z;uniform sampler2D d;out vec4 o;void main(){vec4 c=q.x<-.5?vec4(.94,.97,.93,1.):texture(d,q);o=vec4(c.rgb*z.x,c.a)*z.y;}');
    const N=18,v=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N,d=1/N;v.push(x,y,x+d,y,x,y+d,x+d,y,x+d,y+d,x,y+d)}
    this.n=v.length/2;this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);const l=g.getAttribLocation(this.B.p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    this.vc=g.createVertexArray();g.bindVertexArray(this.vc);this.bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,24,16);this.vb=g.createVertexArray();this.P=[]}
  async yukle(){const g=this.g,al=n=>new Promise((o,h)=>{const i=new Image;i.onload=()=>i.decode().then(()=>o(i),()=>o(i));i.onerror=h;i.src='barbaros/'+n+'.avif'}),A=['deniz','kad','kalyon','yelken','kalyon2','kiyi','parca'],R=await Promise.all(A.map(al));this.D={};R.forEach((i,k)=>{this.D[A[k]]=GL.doku(g,i,{alfa:k>0,tekrar:k===0,mip:1});if(k===0)g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)});this.hazir=1}
  /* yerleşim: ekran ölçülerine göre gemilerin yeri. ust = yazının bittiği yer */
  kur(W,H,ust){this.W=W;this.H=H;const uf=this.uf=Math.max(H*.33,ust+34),alt=H-Math.min(118,H*.17),a=alt-uf;this.alt=alt;this.a=a;const gw=Math.min(W*.47,a*.62);
    this.bas={x:W*.50,y:uf+a*.47,w:Math.min(W*.80,(uf+a*.47-ust-10)*1.265)};
    this.yan=[[.115,.17,.205],[.905,.145,.185],[.30,.06,.105],[.70,.055,.10],[.045,.045,.085],[.80,.03,.075],[.47,.03,.07]].map(([x,y,w])=>({x:x*W,y:uf+a*y,w:w*W}));
    /* kadırga: başlangıç, saldırı yeri, bakış yönü */
    this.KD=[[.23,.665,.19,.575,1],[.80,.675,.83,.585,-1],[.07,.80,.13,.735,1],[.95,.825,.89,.745,-1],[.50,.885,.51,.70,1],[.16,.97,.08,.34,1],[.86,.985,.93,.345,-1]].map(([x,y,x2,y2,yn],i)=>({x:x*W,y:uf+a*y,x2:x2*W,y2:uf+a*y2,yn,w:gw*(.52+.52*y),w2:gw*(.52+.52*y2),f:i*.9}))}
  spr(ad,x,y,w,h,o={}){const g=this.g,u=this.B.u;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.D[ad]);g.uniform4f(u.y,x,y,w,h);g.uniform4f(u.uv,...(o.uv||[0,0,1,1]));g.uniform4f(u.al,o.ax??.5,o.ay??1,o.d||0,0);g.uniform1f(u.md,o.md||0);g.uniform1f(u.c,o.c||0);g.uniform1f(u.yan,o.yan||1);g.uniform4f(u.rk,...(o.rk||[1,1,1,1]));g.uniform4f(u.sk,o.su||2,o.yns||0,0,0);g.drawArrays(g.TRIANGLES,0,this.n)}
  /* şerit: bayrak. rüzgârda yana uçar, kesilince direkten sarkar */
  bayrak(x,y,boy,en,f,uv,yn=-1){const P=this.P,N=16,c=1-this.r,t=this.t;let a=x,b=y,q=[];for(let i=0;i<=N;i++){const s=i/N,ac=lerp((yn<0?Math.PI:0)+Math.sin(t*6.2-s*7+f)*.42*Math.min(1,s*3)-.05,Math.PI/2+Math.sin(t*.9+f+s*2)*.07-(yn<0?-1:1)*.16*(1-s),yu(c)),nx=-Math.sin(ac),ny=Math.cos(ac),e=en*(1-.55*s*s)*.5*lerp(1,.62,c),isik=lerp(.86+.30*Math.cos(t*6.2-s*7+f),.80+.22*Math.sin(s*9+f),c);q.push([a+nx*e,b+ny*e,a-nx*e,b-ny*e,s,isik]);a+=Math.cos(ac)*boy/N;b+=Math.sin(ac)*boy/N}
    for(let i=0;i<N;i++){const A=q[i],B=q[i+1],U=s=>lerp(uv[0],uv[2],s);P.push(A[0],A[1],U(A[4]),uv[1],A[5],1,A[2],A[3],U(A[4]),uv[3],A[5],1,B[0],B[1],U(B[4]),uv[1],B[5],1,A[2],A[3],U(A[4]),uv[3],A[5],1,B[2],B[3],U(B[4]),uv[3],B[5],1,B[0],B[1],U(B[4]),uv[1],B[5],1)}}
  cizgi(x0,y0,x1,y1,en,uv,is=1,al=1){const P=this.P,d=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/d*en/2,ny=(x1-x0)/d*en/2,[a,b,c,e]=uv;P.push(x0+nx,y0+ny,a,b,is,al,x0-nx,y0-ny,a,e,is,al,x1+nx,y1+ny,c,b,is,al,x0-nx,y0-ny,a,e,is,al,x1-nx,y1-ny,c,e,is,al,x1+nx,y1+ny,c,b,is,al)}
  bas_(){const g=this.g;if(!this.P.length)return;g.useProgram(this.C.p);g.uniform2f(this.C.u.b,this.W,this.H);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.D.parca);g.uniform1i(this.C.u.d,0);g.bindVertexArray(this.vc);g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.bufferData(g.ARRAY_BUFFER,new Float32Array(this.P),g.DYNAMIC_DRAW);g.drawArrays(g.TRIANGLES,0,this.P.length/6);this.P.length=0;this.hazB()}
  hazB(){const g=this.g,u=this.B.u;g.useProgram(this.B.p);g.uniform2f(u.b,this.W,this.H);g.uniform1f(u.t,this.t);g.uniform1i(u.d,0);g.bindVertexArray(this.va)}
  kadirga(k,s,geri){const t=this.t,r=this.r,sk=sakin?0:1,w=lerp(k.w,k.w2,s),x=lerp(k.x,k.x2,s)-geri*k.yn*this.W*.05,y=lerp(k.y,k.y2,s)+geri*this.a*.055+sk*Math.sin(t*1.5+k.f)*(1.2*r+.5),h=w*464/780,yn=k.yn,d=(sk*Math.sin(t*1.2+k.f)*.010*(r+.3)-.045)*yn,C=Math.cos(d),S=Math.sin(d);
    const n=(u,v)=>{let a=(u-.5)*w*yn,b=(v-.88)*h;return[x+a*C-b*S,y+a*S+b*C]};
    if(r<.6)this.spr('kad',x,y+h*.02,w,-h*.55,{ay:.84,d,yan:yn,rk:[.55,.72,.64,.34*(1-r/.6)],su:.84,yns:1});
    this.spr('kad',x,y,w,h,{ay:.88,d,yan:yn,su:.875});
    /* kürekler: suya girer, çeker, kalkıp döner */
    const uv=[0,105/256,.5,127/256],N=17;for(let i=0;i<N;i++){const q=i/(N-1),[ax,ay]=n(.125+.625*q,.655+.118*q),f=this.ph-q*.55+k.f*.25,ce=Math.sin(f),kal=Math.max(0,Math.cos(f)),ac=Math.PI/2+yn*(.62*ce*this.gn+.30)-yn*kal*.34*this.gn,L=h*(.300-.055*kal*this.gn),bx=ax+Math.cos(ac)*L,by=ay+Math.sin(ac)*L;this.cizgi(ax,ay,bx,by,Math.max(2.6,h*.034),uv,.84+.22*q,1);
      if(kal<.25&&this.gn>.35)this.cizgi(bx-3.2*(1-kal*4),by+.6,bx+3.2*(1-kal*4),by+.6,1.5,[-1,0,-1,0],1,.75)}
    const b1=n(.181,.30);this.bayrak(b1[0],b1[1]+h*.06,w*.25,h*.16,k.f,[0,133/256,.5,255/256]);const b2=n(.533,.10);this.bayrak(b2[0],b2[1]+1,w*.17,h*.075,k.f+2,[0,133/256,.5,255/256]);this.bas_()}
  ciz(s,geri){const g=this.g,{W,H,r,t}=this;if(!this.hazir||g.isContextLost())return;const sk=sakin?0:1,cal=1-r;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.A.p);const a=this.A.u;g.bindVertexArray(this.vb);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.D.deniz);g.uniform1i(a.d,0);g.uniform2f(a.b,W,H);g.uniform1f(a.uf,this.uf);g.uniform1f(a.r,r);g.uniform1f(a.ak,this.akis);g.uniform1f(a.t,t);g.drawArrays(g.TRIANGLES,0,3);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);this.hazB();
    const yk=(o,i)=>{const gi=geri*(1.0+i*.04),w=o.w*(1+gi*.42),x=o.x-gi*W*.03,y=o.y+gi*this.a*.075+sk*Math.sin(t*1.1+i)*(1.4*r+.25),h=w*562/425,u=1-Math.exp(-o.w/40);if(cal>.35)this.spr('kalyon2',x,y,w,-h*.5,{ay:.93,rk:[.6,.75,.68,.30*(cal-.35)/.65],su:.93,yns:1,md:2,c:cal});this.spr('kalyon2',x,y,w,h,{ay:.93,su:.925,md:2,c:cal,d:sk*Math.sin(t*.9+i*2)*.022*r,rk:[.82+.18*u,.88+.12*u,.86+.14*u,.80+.20*u]});
      if(o.w>40){this.bayrak(x-w*.02,y-h*.915,w*.42,Math.max(3,w*.055),i,[.51,133/256,1,255/256]);this.bas_()}};
    this.yan.slice(2).forEach((o,i)=>yk(o,i+2));this.yan.slice(0,2).forEach(yk);
    const KS=[...this.KD].sort((a,b)=>lerp(a.y,a.y2,s)-lerp(b.y,b.y2,s)),by=this.bas.y;KS.forEach(k=>{if(lerp(k.y,k.y2,s)<by)this.kadirga(k,s,geri)});
    {const o=this.bas,w=o.w*(1+geri*.17),h=w*1000/1225,x=o.x-geri*W*.04,y=o.y+geri*this.a*.17+sk*Math.sin(t*1.25)*(2.2*r+.4),d=sk*Math.sin(t*.95)*(.018*r+.003)-geri*.02,ax=.5,ay=.968,C=Math.cos(d),S=Math.sin(d),n=(u,v)=>{const p=(u-ax)*w,q=(v-ay)*h;return[x+p*C-q*S,y+p*S+q*C]};
     if(cal>.25)this.spr('kalyon',x,y,w,-h*.5,{ax,ay,d,rk:[.55,.72,.64,.30*(cal-.25)/.75],su:ay,yns:1});
     this.spr('kalyon',x,y,w,h,{ax,ay,d,su:.955});const Y=[.1163,.4045,.4408,.8055],p=n(Y[0],Y[1]);this.spr('yelken',p[0],p[1],w*(Y[2]-Y[0]),h*(Y[3]-Y[1]),{ax:0,ay:0,d,md:1,c:cal});
     for(const[u,v,b,e]of[[.5595,.008,.20,.030],[.2935,.098,.15,.026],[.713,.236,.12,.022]]){const q=n(u,v);this.bayrak(q[0],q[1]+h*e*.5,w*b,h*e,u*9,[.51,133/256,1,255/256])}this.bas_()}
    KS.forEach(k=>{if(lerp(k.y,k.y2,s)>=by)this.kadirga(k,s,geri)});
    const kh=Math.min(H-this.alt+30,W*.36),kw=Math.max(W*1.02,kh*946/255);this.spr('kiyi',W/2,H,kw,kw*255/946,{ay:1,su:3})}
}
