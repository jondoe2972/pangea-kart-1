'use strict';
/* Geçiş: bozkır rüzgârı. Kuru otlar sıra sıra yükselip sayfayı örter, rüzgâr otları yatırıp götürür, altından yeni sayfa çıkar */
const Ot=(()=>{const SI=15,HER=330,BO=9;
const VS=`uniform float p,t,y;uniform vec2 en;out vec3 q;out vec4 r;out float hz;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
float yu(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
void main(){float id=float(gl_InstanceID),s=floor(id/${HER}.),k=mod(id,${HER}.),d=s/${SI-1}.;float kume=step(k,58.);
 float a=h(id+.3),b=h(id*1.7+4.),c=h(id*2.3+9.),e=h(id*3.1+2.);
 float j=float(gl_VertexID/2)/${BO}.,yan=float(gl_VertexID%2)*2.-1.;
 float x=(k<58.?(k+a)/58.:a)*1.36-.18;
 /* önce öndeki sıralar yükselir; giderken önce arkadakiler alçalır, böylece kökler görünmez */
 float gel=yu((1.-d)*.13,(1.-d)*.13+.33,p),git=yu(.52+d*.14,.84+d*.16,p);
 float ta=mix(.05,1.22,pow(d,.92));float yk=ta+(1.-gel)*(1.25-ta*.35)+git*(1.42-ta*.30);
 float boy=mix(.24,.50,d)*(.62+.55*b)*mix(1.,.80,kume)*mix(1.,.72,git);
 /* rüzgâr: soldan sağa ilerleyen dalgalar */
 float ru=.5+.5*sin(x*5.2-t*8.5+d*2.6+c*.7),es=yu(.0,.5,p)*.55+yu(.42,.80,p)*1.55;float eg=(a-.5)*.42+.10+es*(.38+.62*ru);
 float aci=eg*j*(1.15+.35*j);vec2 yol=vec2(0.);/* yay boyunca topla */
 float jj=0.;for(int i=0;i<6;i++){float m=(float(i)+.5)/6.*j;float an=eg*m*1.7;yol+=vec2(sin(an),cos(an))*j/6.;}
 float bas=step(.60,c)*(1.-kume);float gen=mix(mix(1.1,3.1,d)*(1.-.86*j),mix(1.0,2.3,d)*(.55+bas*yu(.66,.76,j)*yu(1.02,.86,j)*(2.6+1.2*sin(j*150.+a*9.))),bas);
 gen=mix(gen,mix(24.,36.,d)*(1.-j*.80),kume)*en.x/393.;
 float an=eg*j*1.7;vec2 P=vec2(x*en.x,yk*en.y)+vec2(yol.x,-yol.y)*boy*en.y+vec2(cos(an),sin(an))*yan*gen*.5;
 P.x+=git*en.x*.10;
 gl_Position=vec4(P/en*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);q=vec3(yan,j,d);r=vec4(b,e,kume,bas);hz=ru;}`;
const FS=`in vec3 q;in vec4 r;in float hz;out vec4 o;void main(){float j=q.y,d=q.z;vec3 dip=mix(vec3(.40,.25,.17),vec3(.20,.115,.065),d),or=mix(vec3(.80,.60,.36),vec3(.70,.47,.20),d),uc=mix(vec3(.97,.86,.66),vec3(.96,.78,.45),d);
 vec3 c=mix(dip,or,smoothstep(.05,.62,j));c=mix(c,uc,smoothstep(.55,1.,j));c*=.80+.42*r.x;c=mix(c,c*vec3(1.10,.86,.80),step(.72,r.y)*.75);c=mix(c,c*vec3(.86,1.0,.72),step(r.y,.16)*.7);
 c*=1.-.34*max(0.,q.x*.9)+.16*max(0.,-q.x);c*=.86+.30*hz*j;c=mix(c,vec3(.93,.78,.68),(1.-d)*.30);c=mix(c,mix(dip,or,.20+.45*j)*(.66+.36*r.x),r.z);
 o=vec4(c,1.);}`;
let g,P,va;
return async function(e,n,yon,degis){const c=$('#gecis');if(sakin){c.style.display='none';degis();return}
 const o=Math.min(devicePixelRatio||1,1.6),W=Math.round(this.W*o),H=Math.round(this.H*o);
 if(!g){g=GL.ac(c,{antialias:true,preserveDrawingBuffer:false});if(!g){degis();return}P=GL.prog(g,VS,FS);va=g.createVertexArray()}
 if(g.isContextLost()){g=null;degis();return}if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 const ciz=p=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(P.p);g.bindVertexArray(va);g.uniform1f(P.u.p,p);g.uniform1f(P.u.t,p*1.25);g.uniform2f(P.u.en,W,H);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,(BO+1)*2,SI*HER)};
 let y=0;ciz(.17);c.style.display='block';Ses.vur(500,.6,.11,.75,'bandpass',0,1500);Ses.vur(3400,.5,.055,.8,'highpass',.1,5200);Ses.vur(900,.5,.09,.8,'bandpass',.5,380);
 await oynat(1150,q=>{const p=.17+.62*q;if(p>=.5&&!y){y=1;degis()}ciz(p)});if(!y)degis();c.style.display='none'}})();
