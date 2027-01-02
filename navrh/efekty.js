// Skladby efektů z částic, kresby na zemi, blesky a stopy střel. Nic odtud nemění pravidla, v C.sim se nic nevypouští.
import{T,U,LIT}from'./jadro.js';import{Castice,Chveni,D}from'./castice.js';import{Ostre,O}from'./ostre.js';import{vyska}from'./podzemi.js';
const{sin,cos,min,max,hypot,PI,random:R,ceil}=Math,K=new T.Color;
const SUM=`float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fb(vec2 p){return .55*n(p)+.29*n(p*2.1+3.)+.16*n(p*4.3+7.);}`;
const ctverec=()=>{const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);return g};
class Davka{constructor(sc,n,at,ro,vs,fs){this.n=n;this.i=0;const g=ctverec();this.a=at.map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b});this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor}));this.m.frustumCulled=false;this.m.renderOrder=ro;this.m.visible=false;sc.add(this.m)}
 konec(){this.m.geometry.instanceCount=this.i;this.m.visible=this.i>0;if(this.i)for(const b of this.a){b.clearUpdateRanges();b.addUpdateRange(0,this.i*4);b.needsUpdate=true}this.i=0}}
const LI='vec3 lin(vec3 c){return c*c*(c*.31+.69);}';
// ---------- na zemi ----------
export const Z={vlna:0,spalenina:1,runa:2,mraz:3,paprsky:4,jed:5,ryha:6,cakanec:7};
class NaZemi extends Davka{constructor(sc,n){super(sc,n,['iP','iR','iC'],2.8,`attribute vec4 iP,iR,iC;varying vec2 q;varying vec4 r,c;varying vec3 vW;void main(){q=position.xy;r=iR;c=iC;float a=iR.w,s=sin(a),k=cos(a);vec2 o=q*iP.w;vW=vec3(iP.x+o.x,iP.y,iP.z-o.y);q=mat2(k,s,-s,k)*q;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 LIT+SUM+`varying vec2 q;varying vec4 r,c;varying vec3 vW;
 float car(float x,float w){return exp(-x*x/(w*w));}
 void main(){if(uJamN>0&&vJame(vW.xz))discard;float ty=r.x,p=r.y,l=length(q),an=atan(q.y,q.x),f=r.z,A=0.;if(l>1.)discard;vec3 o=vec3(0.),b=li(c.rgb);
 if(ty<.5){float k=1.-pow(1.-p,2.6),w=fb(vec2(an*3.+f,l*3.-p*2.))-.5,d=l-k*.9-w*.06;float h=car(d,.018+.03*p)*1.5+smoothstep(-.42-.1*p,0.,d)*step(d,0.)*(.25+.6*fb(vec2(an*9.+f,l*7.-p*7.)))*.55;o=mix(b,vec3(1.),.35*car(d,.02))*h*(1.-p)*(1.-p)*2.6*c.a;A=.0;}
 else if(ty<1.5){float w=fb(q*3.+f)-.5,e=smoothstep(.95,.35,l+w*.75);A=e*.8*(1.-smoothstep(.75,1.,p))*c.a;vec2 z=q*5.+f+vec2(fb(q*6.+f),fb(q*6.+f+9.))*1.3;float g=abs(n(z)-.5)*2.,t=smoothstep(.16,.0,g)*smoothstep(.85,.15,l+w*.5),x=max(0.,1.-p*3.4);o=b*t*x*x*(1.5+.6*sin(uCas*7.+f*9.+l*9.))+b*smoothstep(.5,.0,l+w)*max(0.,1.-p*9.)*.9;o+=vec3(.008,.007,.007)*A;}
 else if(ty<2.5){float e=1.-pow(1.-min(1.,p*3.2),3.),x=(1.-smoothstep(.62,1.,p))*c.a,k=an/6.2832+.5,t=uCas*.35;float g=car(l-.95,.012)+car(l-.86,.007)+car(l-.6,.008)+.5*car(l-.3,.007);
  // písmena v prstenci: náhodné tahy v mřížce 3×5
  float m=22.,kk=fract(k+t*.12)*m,ci=floor(kk);vec2 u=vec2(fract(kk)*5.-1.,(l-.64)/.18*7.-1.);if(u.x>0.&&u.x<3.&&u.y>0.&&u.y<5.){vec2 j=floor(u),w=abs(fract(u)-.5);float a=h(j+vec2(ci*7.+floor(f),2.)),z=j.x==1.?.62:.42;g+=step(z,a)*smoothstep(.5,.3,max(w.x,w.y))*1.1;}
  // dvě hvězdice proti sobě
  for(int i=0;i<2;i++){float s=i==0?1.:-1.,N=i==0?7.:5.,R=i==0?.6:.3,z=an*s+t*(i==0?1.3:-2.);float a=6.2832/N,w=mod(z,a)-a*.5,d1=1e3;vec2 v=l*vec2(cos(w),sin(w));for(int k2=0;k2<2;k2++){float y=(k2==0?1.:-1.)*a*.5;vec2 nn=vec2(cos(y),sin(y));d1=min(d1,abs(dot(v,nn)-R*cos(a)));}g+=car(d1,.007)*step(l,R)*.9;}
  float od=smoothstep(e*1.02,e*.98,fract(k+.25)),v=smoothstep(e,e-.15,l);g*=mix(od,1.,step(.999,e))*v;float zr=.22*smoothstep(1.,.2,l)*fb(q*4.+t*3.+f)*e;o=(mix(b,vec3(1.),.35*g)*g*2.4+b*zr*1.2)*x;A=0.;}
 else if(ty<3.5){float R=min(1.,p*3.4),w=fb(q*4.+f),z=0.;for(int i=0;i<3;i++){float N=6.+float(i)*5.,a=an/6.2832*N+f*float(i+1)+(fb(vec2(l*7.,f+float(i)))-.5)*1.1;z=max(z,smoothstep(.16,.0,abs(fract(a)-.5)*(.3+l*1.6))*(1.-.2*float(i)));}z=max(z,smoothstep(.12,.02,abs(n(q*11.+f)-.5))*.55);float e=smoothstep(R,R-.3,l+w*.45),x=1.-smoothstep(.6,1.,p);A=e*(.34+.45*z)*x*c.a;vec3 al=vec3(.5,.68,.78);o=al*(li(uAmb)*1.8+li(uKeyC)*.6+sv(vW.xz)*.8)*A+b*z*e*x*.12*c.a+b*car(l+w*.45-R+.05,.05)*(1.-R)*.7*c.a;}
 else if(ty<4.5){float w=0.;for(int i=0;i<2;i++){float N=17.+float(i)*22.,a=an/6.2832*N+f*float(i+3),k=h(vec2(floor(a),f+float(i)));w+=smoothstep(.5,0.,abs(fract(a)-.5))*step(.3,k)*smoothstep(k,k*.3,l)*smoothstep(.0,.25,l);}o=b*w*(1.-p)*(1.-p)*2.4*c.a;}
 else if(ty<5.5){float w=fb(q*2.6+vec2(uCas*.12,f)),e=smoothstep(1.,.7,l+(w-.5)*.5);vec2 g=q*6.+f,z=floor(g),u=fract(g)-.5;float a=h(z),t=fract(a*7.+uCas*(.35+a*.6)),d=length(u-(vec2(a,fract(a*17.))-.5)*.5),bu=step(.5,a)*(smoothstep(.05,0.,abs(d-.26*t))*(1.-t)+.6*smoothstep(.22*t,0.,d)*(1.-t));float x=c.a;A=e*.62*x;o=b*b*(li(uAmb)*2.+sv(vW.xz)*.6+.05)*A*.8+b*(.03+w*w*w*.75+bu*.85+car(l+(w-.5)*.5-.8,.05)*.5)*e*x*.8;}
 else if(ty<6.5){// rýha: tmavý škrábanec po směru střely, chvíli v něm doutná žár
  float w=.055*(.6+.7*n(vec2(q.y*6.+f,f)))*pow(max(0.,1.-q.y*q.y),.5),d=abs(q.x+.06*sin(q.y*5.+f))-w,e=smoothstep(.02,-.02,d),x=1.-smoothstep(.55,1.,p);A=e*.62*x*c.a;o=vec3(.006,.005,.005)*A+b*smoothstep(.0,-.03,d)*max(0.,1.-p*26.)*.6*c.a;}
 else{// cákanec: kapky protažené po směru rány, dál od těla řidší
  float e=0.,x=1.-smoothstep(.7,1.,p);for(int i=0;i<9;i++){float j=float(i),u=h(vec2(j,f)),v=h(vec2(j+9.,f)),y=-.75+1.55*u,s=(.2-.13*u)*(.5+.8*v);vec2 z=(q-vec2((v-.5)*(.25+.85*u),y))*vec2(1.5,mix(1.1,.5,u));e=max(e,smoothstep(s,s*.72,length(z)+.05*n(q*9.+f)));}
  A=e*.88*x*c.a;vec3 al=b;o=al*(li(uAmb)*1.6+li(uKeyC)*.7+sv(vW.xz)*.9)*A+(li(uKeyC)*.03+sv(vW.xz)*.05)*smoothstep(.5,1.,n(q*13.+f))*A;}
 if(A<.02)A=min(.5,max(o.r,max(o.g,o.b))*.45);gl_FragColor=vec4(min(o,vec3(12.)),A);}`)}
 dej(ty,x,z,r,p,c,a=1,f=0,ro=0){if(this.i>=this.n)return;const i=this.i++;K.set(c);this.a[0].setXYZW(i,x,.035+vyska(z)+min(ty,5)*.002,z,r);this.a[1].setXYZW(i,ty,p,f,ro);this.a[2].setXYZW(i,K.r,K.g,K.b,a)}}
// ---------- plocha natažená mezi dvěma body a natočená ke kameře ----------
const VU=`attribute vec4 iA,iB,iC;varying vec2 q;varying vec4 c;varying vec3 e;`+LI+`void main(){vec3 a=(viewMatrix*vec4(iA.xyz,1.)).xyz,b=(viewMatrix*vec4(iB.xyz,1.)).xyz,d=b-a;float L=length(d);d/=max(L,1e-4);vec3 m=mix(a,b,position.y*.5+.5),s=cross(d,normalize(m));s/=max(length(s),1e-4);float w=iA.w;m+=s*position.x*w+d*position.y*w*KR;q=vec2(position.x,position.y*.5+.5);c=vec4(lin(iC.rgb),iC.a);e=vec3(L,iB.w,w);gl_Position=projectionMatrix*vec4(m,1.);c.a*=smoothstep(.35,2.4,-m.z);}`;
// stopa: f<1 zář po celé délce, f>=1 střela s hlavou u bodu B a mizejícím koncem u A
class Stuha extends Davka{constructor(sc,n){super(sc,n,['iA','iB','iC'],7.4,VU.replace('KR','.35'),SUM+`uniform float uCas;varying vec2 q;varying vec4 c;varying vec3 e;void main(){float x=abs(q.x),y=q.y,s=fract(e.y)*37.,w=1.-x;vec3 o;
 if(e.y<1.){float z=n(vec2(y*e.x*2.2-uCas*7.,q.x*1.6+s)),k=smoothstep(0.,.12,y)*smoothstep(1.,.88,y);float a=w*w*(.55+.9*z*z),j=smoothstep(.42,0.,x);o=(c.rgb*a*1.5+mix(c.rgb,vec3(1.),.6)*j*j*1.3)*k;}
 else{float t=y*y,z=fb(vec2(y*e.x*3.-uCas*3.,q.x*2.+s)),W=mix(.12,1.,smoothstep(0.,.92,y))*smoothstep(1.02,.9,y),d=x/max(W,.01),g=max(0.,1.-d);float j=smoothstep(.45,0.,d);o=c.rgb*g*g*t*(.6+1.1*z)*2.+mix(c.rgb,vec3(1.),.72)*j*j*t*3.4;}
 o*=c.a;gl_FragColor=vec4(min(o,vec3(12.)),min(.6,max(o.r,max(o.g,o.b))*.5));}`)}
 usek(ax,ay,az,bx,by,bz,r,c,a=1,f=0){if(this.i>=this.n)return;const i=this.i++;K.set(c);this.a[0].setXYZW(i,ax,ay+vyska(az),az,r);this.a[1].setXYZW(i,bx,by+vyska(bz),bz,f+(i%31)/32);this.a[2].setXYZW(i,K.r,K.g,K.b,a)}}
// blesk: tři vlákna, větve a zář počítané v jedné ploše
class Blesk extends Davka{constructor(sc,n){super(sc,n,['iA','iB','iC'],7.5,VU.replace('KR','0.'),SUM+`varying vec2 q;varying vec4 c;varying vec3 e;
 float dr(float y,float s){float o=0.,a=.5,f=1.6;for(int i=0;i<5;i++){o+=(n(vec2(y*f*e.x*.42+s*7.3,s*3.1+float(i)*9.))-.5)*a;f*=2.15;a*=.5;}return o;}
 void main(){float y=q.y,s=e.y,o=0.,j=0.,ob=pow(clamp(sin(3.14159*y),0.,1.),.45);
 float z0=dr(y,s)*ob*1.15;{float d=abs(q.x-z0);float g=fwidth(q.x-z0)+.004;j+=smoothstep(3.2,.5,d/g);o+=.007/(d+.012);}
 for(int i=1;i<3;i++){float z=dr(y,s+float(i)*3.7)*ob*1.25,d=abs(q.x-z),g=fwidth(q.x-z)+.004;o+=.002/(d+.012);j+=.42*smoothstep(1.8,.2,d/g);}
 for(int i=0;i<4;i++){float k=h(vec2(s,float(i)*3.+1.)),y0=.12+.7*k,l=.1+.22*h(vec2(s+5.,float(i))),u=(y-y0)/l;if(u<0.||u>1.)continue;float sm=h(vec2(s+9.,float(i)))<.5?-1.:1.,zz=dr(y0,s)*pow(sin(3.14159*y0),.45)*1.15+sm*u*(.35+.5*k)+dr(y,s+20.+float(i))*.35*u,d=abs(q.x-zz),g=fwidth(q.x)+.006;j+=.5*(1.-u)*smoothstep(2.2,.2,d/g);o+=.0025*(1.-u)/(d+.012);}
 float k=smoothstep(1.,.55,abs(q.x));gl_FragColor=vec4(min((c.rgb*o*1.5+mix(c.rgb,vec3(1.),.5)*j*4.4)*k*c.a,vec3(14.)),min(.9,(o*.5+j)*k*c.a));}`)}
 dej(ax,ay,az,bx,by,bz,w,c,a,s){if(this.i>=this.n)return;const i=this.i++;K.set(c);this.a[0].setXYZW(i,ax,ay+vyska(az),az,w);this.a[1].setXYZW(i,bx,by+vyska(bz),bz,s);this.a[2].setXYZW(i,K.r,K.g,K.b,a)}}
// tlaková vlna ve vzduchu: průhledná kupole, vidět je jen její hrana a proudy vzduchu, obraz za ní ohýbá Chveni
class Kopule{constructor(sc,n=24){this.n=n;this.i=0;const g=new T.InstancedBufferGeometry,z=new T.SphereGeometry(1,48,12,0,Math.PI*2,0,Math.PI/2);g.setAttribute('position',z.attributes.position);g.setIndex(z.index);this.a=['iK','iB'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b});
 this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uCas:U.uCas},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:'attribute vec4 iK,iB;varying vec3 p,N,V;varying vec4 c;void main(){p=position;c=iB;vec3 s=vec3(1.,.6,1.)*iK.w,w=iK.xyz+position*s;N=normalize(position/vec3(1.,.6,1.));V=normalize(cameraPosition-w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:`uniform float uCas;varying vec3 p,N,V;varying vec4 c;float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){float f=1.-abs(dot(normalize(N),normalize(V))),a=atan(p.x,p.z),z=n(vec2(a*9.,p.y*5.-uCas*6.))*.6+n(vec2(a*23.,p.y*11.-uCas*9.))*.4,hr=pow(f,5.)*1.25,te=smoothstep(.62,.95,f)*z*.5,pa=exp(-p.y*p.y*90.)*(.25+.55*z),k=(hr+te+pa)*c.a;if(k<.004)discard;vec3 o=mix(c.rgb,vec3(1.),.45+.4*hr);gl_FragColor=vec4(o*k*1.15,min(.55,k*.5));}`}));this.m.frustumCulled=false;this.m.renderOrder=7.2;this.m.visible=false;sc.add(this.m)}
 dej(x,y,z,r,c,a){if(this.i>=this.n)return;const i=this.i++;K.set(c);this.a[0].setXYZW(i,x,y+vyska(z),z,r);this.a[1].setXYZW(i,K.r,K.g,K.b,a)}
 konec(){this.m.geometry.instanceCount=this.i;this.m.visible=this.i>0;if(this.i)for(const b of this.a)b.needsUpdate=true;this.i=0}}
// ---------- skladby ----------
export function efekty(C,sc,r,hrub){
const cs=new Castice(sc,r,hrub?2200:4800),ch=new Chveni(hrub?24:48),zem=new NaZemi(sc,hrub?80:190),bl=new Blesk(sc,60),st=new Stuha(sc,1300),vz=new Kopule(sc),os=new Ostre(sc,hrub?500:1100);
const kv0=hrub?.55:1;let kv=kv0,kvN=1;const N=x=>{const v=x*kv;return v<1?(R()<v?1:0):ceil(v)},p=cs.dej.bind(cs);
// kresby na zemi, které samy dožijí
let na=[],vln=[];const maxNa=hrub?60:150;
// vlastní vlny nekreslí svítivý kruh: jsou to průhledné kupole stlačeného vzduchu, které ohnou obraz a ženou prach
const vlnaV=(x,z,r,m,c,a=1,zp=0)=>{if(C.sim||r<.5)return;if(vln.length>16)vln.shift();vln.push({x,z,r,m,c,a,t:-zp})},
// krátký ohyb obrazu: r poloměr, s síla, m trvání
ohyb=(x,y,z,r,s,m)=>{if(C.sim)return;horko.push({ty:1,x,y,z,r,s:s*.7,t:0,m})};
const kresba=(ty,x,z,r,m,c,a=1,zp=0,ro)=>{if(C.sim)return;if(ty==Z.vlna&&c!='#ff3a2a'&&c!='#ffb222')return vlnaV(x,z,r,m,c,a,zp);/* paprsky na zemi kreslí jen nepřátelé, vlastní rána zvedne prach */if(ty==Z.paprsky&&c!='#ff3a2a'&&c!='#ffb222'){for(let i=N(2+r);i--;){const b=R()*6.283,v=r*(1.2+R());p(D.kour,x+sin(b)*.3,.16,z+cos(b)*.3,sin(b)*v,.3,cos(b)*v,.4+R()*.35,.12,.5,'#988c7a',.28,0,2.8,.1,0,0,(R()-.5)*2)}return}if(na.length>maxNa)na.shift();na.push({ty,x,z,r,m,t:-zp,c,a,f:R()*40|0,ro:ro??R()*6.283})};
const F1=()=>C.fp;
// c = barva žáru
function vybuchD(x,z,q,c,f){const sl=f?.7:1,g=q*sl;
 for(let i=0;i<15;i++){const a=i*2.4+R(),b=a+(R()-.5)*1.3,r=g*(.12+.45*R()),l=g*(.4+R()*.55),e=.35+R()*1.3,x0=x+sin(a)*r,z0=z+cos(a)*r;os.pust(O.duse,x0+sin(b)*l,e+.35*R(),z0+cos(b)*l,.02,x0,e,z0,g*(.08+.1*R()),c,.1+R()*.14,{v:-1.9,zp:.02+R()*.06})}
 for(let i=N(8+q*3);i--;){const a=R()*6.283,v=1+R()*3.5;p(D.kour,x+sin(a)*q*.25,.6+R()*.6,z+cos(a)*q*.25,sin(a)*v,1+R()*1.6,cos(a)*v,.7+R()*.6,q*.3,q*(.6+R()*.4),i%3?'#8d836f':'#3e393b',(f?.28:.5)/max(1,q*.55),-.2,2.2,.25,R()*.05,0,(R()-.5)*2)}
 for(let i=N(9+q*2);i--;){const a=R()*6.283,v=q*(2.6+R()*2);p(D.kour,x+sin(a)*q*.3,.18,z+cos(a)*q*.3,sin(a)*v,.25,cos(a)*v,.4+R()*.4,q*.1,q*.34,'#9a8d7c',.34,0,3.2,.1,0,0,(R()-.5)*2)}
 for(let i=N(9+q*5);i--;){const a=R()*6.283,v=5+R()*8;p(D.ulomek,x,y_,z,sin(a)*v,3+R()*6,cos(a)*v,.8+R()*.7,.06+R()*.06,.05,i%3?'#e6dac0':'#6a6058',1,24,.9,0,0,0,(R()-.5)*22)}
 for(let i=N(6+q*3);i--;){const a=R()*6.283,v=5+R()*9;p(D.jiskra,x,y_,z,sin(a)*v,2+R()*7,cos(a)*v,.3+R()*.4,.035,.01,c,1,18,1.2,0,0,.036)}
 kresba(Z.spalenina,x,z,q*.8,4,'#2a2624',.9);horko.push({ty:1,x,y:.75,z,r:q*1.1,t:0,m:.2,s:.45})}
const y_=.8;function vybuch(x,z,r0,c='#ff8a2a',o={}){if(C.sim)return;const q=min(r0,5),led=o.led,y=.75,f=F1(),sl=f?.7:1;
 // barevný výbuch (duše, jed, jiskry kadidla) nemá ohnivou kouli té barvy: bílý záblesk, tmavý kouř a cáry duše letící od středu
 K.set(o.c||'#ff8a2a');const studena=(o.duse||o.tlama)&&!led,ac=o.ac||o.c&&!o.zly&&!(K.r>.9&&K.g>.3&&K.g<.85&&K.b<.62)&&o.c,bi=led?'#d8f2ff':'#fff0dc';if(o.duse&&!o.c)o.c='#bfe0c8';if(!studena&&!led&&!o.zly)c='#ffd8ae';
 os.pust(O.puk,x,y+.45,z,q*.74*sl,x+1,y+.45,z,1,studena?o.c:bi,.085,{k:11});
 if(led){kresba(Z.mraz,x,z,q*1.35,3.4,'#8fd8ff',.95);
  for(let i=N(16+q*8);i--;){const a=R()*6.283,v=4+R()*9;p(D.led,x,y,z,sin(a)*v,3+R()*8,cos(a)*v,.6+R()*.6,.1+R()*.2,.08,'#bfe8ff',.95,24,1.2,0,0,0,(R()-.5)*16)}
  for(let i=N(5+q*2);i--;){const a=R()*6.283,v=1+R()*2.5;p(D.kour,x+sin(a)*q*.3,.4+R()*.5,z+cos(a)*q*.3,sin(a)*v,.5+R(),cos(a)*v,.9+R()*.7,q*.3,q*.75,'#cfe8f4',.36,0,2,.2,R()*.08,0,(R()-.5)*1.2)}
  for(let i=N(10+q*4);i--;){const a=R()*6.283,l=R()*q;p(D.uhlik,x+sin(a)*l,.3+R(),z+cos(a)*l,0,.6+R()*1.4,0,.8+R()*.9,.05,.03,'#cff2ff',1,0,.5,.4)}return}
 if(studena){vybuchD(x,z,q,o.c,f);return}
 // jiskry v barvě zbraně, která vybuchla
 if(ac)for(let i=N(6+q*4);i--;){const a=R()*6.283,v=6+R()*9;p(D.jiskra,x,y,z,sin(a)*v,2+R()*8,cos(a)*v,.35+R()*.4,.04,.012,ac,1,20,1,0,0,.04)}
 // ohnivé koule: jedna velká a několik menších kolem, každá se rozhoří o chvíli později
 p(D.ohen,x,y+q*.12,z,0,1.6,0,.34+q*.03,q*.5,q*1.1,c,1,0,2,0,0,0,(R()-.5)*1.5);
 for(let i=N(3+q*1.6);i--;){const a=R()*6.283,l=q*(.25+R()*.4);p(D.ohen,x+sin(a)*l,.35+R()*q*.4,z+cos(a)*l,sin(a)*2.4,1+R()*2,cos(a)*2.4,.24+R()*.2,q*.2,q*(.42+R()*.3),c,.95,0,2.4,0,.02+R()*.12,0,(R()-.5)*3)}
 // kouř: nahoru a do stran, nejdřív ještě žhne
 for(let i=N(4+q*1.7);i--;){const a=R()*6.283,v=.6+R()*1.8;p(D.kour,x+sin(a)*q*.3,.7+R()*q*.35,z+cos(a)*q*.3,sin(a)*v,1.6+R()*2.2,cos(a)*v,1+R()*.8,q*.3,q*(.75+R()*.45),'#4a4440',f?.34:.5,0,1.3,.35,.1+R()*.16,0,(R()-.5)*1.4,.75)}
 // prach po zemi
 for(let i=N(7+q*2);i--;){const a=i*2.4+R(),v=q*(2.4+R()*1.6);p(D.kour,x+sin(a)*q*.35,.22,z+cos(a)*q*.35,sin(a)*v,.25,cos(a)*v,.5+R()*.45,q*.14,q*.42,'#8a7a68',.3,0,3.2,.1,0,0,(R()-.5)*2)}
 for(let i=N(8+q*5);i--;){const a=R()*6.283,v=5+R()*(9+q*2);p(D.jiskra,x,y,z,sin(a)*v,2+R()*9,cos(a)*v,.4+R()*.7,.045,.016,'#ffb050',1,22,.9,0,0,.036)}
 for(let i=N(6+q*3);i--;){const a=R()*6.283,v=1+R()*3;p(D.uhlik,x+sin(a)*q*.4,.6+R(),z+cos(a)*q*.4,sin(a)*v,1.5+R()*2.6,cos(a)*v,1+R()*1.4,.055,.03,'#ff9a40',1,-.6,1.5,.7,R()*.2)}
 for(let i=N(5+q*2);i--;){const a=R()*6.283,v=3+R()*6;p(D.ulomek,x,.5,z,sin(a)*v,4+R()*6,cos(a)*v,.8+R()*.8,.05+R()*.07,.05,'#6a6058',1,24,.8,0,0,0,(R()-.5)*22,.9)}
 kresba(Z.spalenina,x,z,q*.95,5.5,c,.9);horko.push({ty:1,x,y,z,r:q*1.15,t:0,m:.22,s:.5},{ty:0,x,y:y+.6,z,r:q*.9,t:-.05,m:1.1,s:1.1})}
// jiskry a krev: v = rychlost, a = směr, ro = rozptyl
let zT=0;function jiskry(x,y,z,n,c,v=14,a=null,ro=PI){if(C.sim)return;const krev=c==C.S.S?.krev,f=F1();n=min(n,40);
 // hvězdice zásahu nejvýš jedna za chvilku, aby se u dávky neslévaly
 const hv=cs.t-zT>.035||cs.t<zT;if(hv)zT=cs.t;
 if(krev){for(let i=N(n*1.5+1);i--;){const b=a==null?R()*6.283:a+(R()-.5)*2*ro,q=v*(.2+R()*.6);p(D.kapka,x,y+(R()-.5)*.5,z,sin(b)*q,1+R()*v*.32,cos(b)*q,.6+R()*.7,.028+R()*.04,.035,'#3a070a',1,26,1.1,0,0,.03)}
  if(n>2)for(let i=N(1.4);i--;){const b=a??R()*6.283;p(D.kour,x,y,z,sin(b)*v*.16,.5,cos(b)*v*.16,.4+R()*.2,.14,.55,'#5a0a0e',.32,1,3,0,0,0,R()*2)}
  return}
 for(let i=N(n*.95+1);i--;){const b=a==null?R()*6.283:a+(R()-.5)*2*ro,q=v*(.35+R()*.8);p(D.jiskra,x,y,z,sin(b)*q,.5+R()*v*.5,cos(b)*q,.24+R()*.42,.032+R()*.014,.012,c,1,24,1.4,0,0,.036)}
 if(n>=4&&hv){const r=min(1.1,.3+n*.035)*(f?.3:1),b=a??R()*6.283;os.pust(O.zasah,x,y+(f?0:.2),z,r,x+sin(b),y+(f?0:.2),z+cos(b),1,c,.065,{k:7})}
 if(n>=8)for(let i=N(n*.22);i--;)p(D.uhlik,x+(R()-.5)*.4,y,z+(R()-.5)*.4,(R()-.5)*3,1+R()*2,(R()-.5)*3,.7+R()*.8,.045,.025,c,1,-.3,1.4,.5)}
const sytost=new Map,sviti=c=>{let v=sytost.get(c);if(v==null){K.set(c);v=max(K.r,K.g,K.b)>.92&&max(K.r,K.g,K.b)-min(K.r,K.g,K.b)>.4?1:0;sytost.set(c,v)}return v};
function kour(x,y,z,n,s,c,v=3){if(C.sim)return;const f=F1();for(let i=n>1?N(n*.55):N(.8);i--;){const b=Array.isArray(c)?c[R()*c.length|0]:c,a=R()*6.283,q=R()*v,w=s*(.55+R()*.5);
  if(sviti(b))p(D.ohen,x+cos(a)*s*.35,y+R()*s*.3,z+sin(a)*s*.35,cos(a)*q,.4+R()*v*.45,sin(a)*q,.24+R()*.22,w*.6,w*1.35,b,.9,0,3,0,0,0,(R()-.5)*3);
  else p(D.kour,x+cos(a)*s*.4,y+R()*s*.35,z+sin(a)*s*.4,cos(a)*q,.3+R()*v*.4,sin(a)*q,.55+R()*.55,w*.7,w*1.9,b,f?.3:.42,0,2.6,.15,0,0,(R()-.5)*2)}}
// záblesk u ústí: hvězdice, jazyky plamene, kouř a jiskry dopředu
function usti(u,a,r0,c,elev=0){if(C.sim)return;const f=F1(),k=r0*(f?.26:1),dx=sin(a),dz=cos(a),{x,y,z}=u;
 p(D.zar,x+dx*.12*k,y,z+dz*.12*k,0,0,0,.075,k*.8,k*1.15,c,f?.55:.9);
 for(let i=0;i<3;i++)p(D.ohen,x+dx*k*(.15+i*.28),y+elev*k*i*.3,z+dz*k*(.15+i*.28),dx*4.5,elev*4,dz*4.5,.12+.03*i,k*(.34-.07*i),k*(.52-.12*i),c,f?.6:.9,0,3,0,0,0,(R()-.5)*8);
 for(let i=N(f?2:3);i--;)p(D.kour,x+dx*k*.4,y,z+dz*k*.4,dx*(2+R()*2)+(R()-.5),.5+R()*.8,dz*(2+R()*2)+(R()-.5),.5+R()*.5,k*.16,k*.62,'#8a8480',f?.16:.3,-.4,3,.12,.02*i,0,(R()-.5)*2);
 for(let i=N(3+r0*4);i--;){const b=a+(R()-.5)*.9,v=7+R()*11;p(D.jiskra,x,y,z,sin(b)*v,R()*3.4-1+elev*8,cos(b)*v,.12+R()*.2,.015,.008,c,1,14,1.5,0,0,.03)}}
// rozpad nepřítele: žhavé vločky a duše stoupají z těla
function popel(x,y,z,s,c,n){if(C.sim)return;for(let i=N(n);i--;){const a=R()*6.283,l=R()*.55*s;p(D.uhlik,x+sin(a)*l,y+R()*.8*s,z+cos(a)*l,sin(a)*.5,.7+R()*1.5,cos(a)*.5,.8+R()*1.1,.05+R()*.03,.02,c,1,-.25,.9,.55,R()*.25)}if(R()<n*.12)p(D.kour,x,y+.3,z,0,.7,0,.9+R()*.5,.3*s,.8*s,'#3a3634',.3,0,1,.25,0,0,(R()-.5),.35)}
// Dění zůstává u těla. Bez kruhů na podlaze, ty patří útokům.
function obrad(f,u,sv){
 if(C.sim)return;
 const {x,z,druh}=f,konec=f.k=='obrKonec',zmena=f.k=='obrZmena';
 const barva=konec?'#b8e4ef':druh=='bvdo'?'#9ccfff':druh=='kat'?'#ceb2ed':druh=='brez'?'#ecb79b':'#9ed0c8';
 const r=min(2.3,max(.8,(f.s||2)*.55)),k=C.klidE?.48:1;
 const jas=sin(PI*u)*(1-u*.48)*k;
 sv.dej(x,z,r*(konec?3.6:2.9),barva,jas*(zmena?.68:.49),r*(konec?.6+1.6*u:1));
 if(f.ef||u>.4)return;
 f.ef=1;
 const n=min(18,N(konec?18:zmena?14:10));
 for(let i=0;i<n;i++){
  const a=i*2.39996+x*.37+z*.13,dx=sin(a),dz=cos(a),b=(i+.5)/n;
  if(konec){
   // Duše se sbíhají nad místem pohřbu a dohasínají ve výšce.
   const l=r*(.4+.46*b);
   p(i%3?D.uhlik:D.duch,x+dx*l,.22,z+dz*l,-dx*l*.94,1.8+b*1.35,-dz*l*.94,1.04+b*.34,
    i%3?.055:.13,i%3?.012:.19,barva,.74*k,0,.52,.15,b*.36,.19)
  }else if(zmena){
   const l=r*(1.12-.45*b);
   p(D.uhlik,x+dx*l,.3+b*r,z+dz*l,-dx*l*1.6+dz*.64,1.2+b,-dz*l*1.6-dx*.64,
    .52+b*.16,.061,.018,barva,.86*k,0,.84,.07,b*.09)
  }else{
   p(D.kour,x+dx*r*.42,.12,z+dz*r*.42,dx*r*1.55,.22+b*.24,dz*r*1.55,
    .58+b*.31,.18*r,.64*r,'#888684',.27*k,0,1.9,.12,b*.11,0,dx*1.4)
  }
 }
}
function duse(x,y,z,s,c='#9fd8ff'){
 if(C.sim)return;
 // Nejdřív vystoupá světlé jádro, za ním se rozevřou dva tenčí prameny.
 const a=R()*PI*2,r=min(1.6,max(.5,s||1)),jas=C.klidE?.48:.73;
 for(let i=0;i<3;i++){
  const bok=i==0?0:i==1?-1:1,dx=sin(a)*bok,dz=cos(a)*bok;
  p(D.duch,x+dx*.06,y,z+dz*.06,dx*.54,i?1.86:2.65,dz*.54,1.08+R()*.22,
    (i?.10:.17)*r,(i?.17:.25)*r,c,jas,0,.5,.26,i*.07,.3)
 }
 for(let i=N(5);i--;){
  const u=a+i*2.4,dx=sin(u),dz=cos(u);
  p(D.uhlik,x+dx*.34,y+R()*.4,z+dz*.34,-dx*.48,1.4+R()*1.6,-dz*.48,.9+R()*.45,.055,.02,c,jas,0,.5,.45)
 }
}
// plamen, který občas vypustí uhlík; sila 0..1 podle velikosti
const oh=(x,y,z,v,dt,c='#ff9a40')=>{if(C.sim||R()>dt*(1.2+v*2.4)*kv)return;p(D.uhlik,x+(R()-.5)*v*.5,y+v*.5,z+(R()-.5)*v*.5,(R()-.5)*.6,1+R()*1.4,(R()-.5)*.6,1+R()*1.3,.035+R()*.02,.015,c,1,-.35,.6,.7)};
// prachový prstenec za tlakovou vlnou, blesk do země
function vlnaPrach(x,z,r,m,c){if(C.sim)return;for(let i=N(12+r*2);i--;){const a=R()*6.283,v=r*(1.5+R()*.8);p(D.kour,x+sin(a)*.7,.2,z+cos(a)*.7,sin(a)*v,.3,cos(a)*v,.5+R()*.4,.3,.95,'#9a8f80',.22,0,2.2,.1,0,0,(R()-.5)*2)}for(let i=N(r);i--;){const a=R()*6.283,v=r*(1.8+R());p(D.jiskra,x,.3,z,sin(a)*v,1+R()*3,cos(a)*v,.35+R()*.3,.022,.01,c,1,14,1.8,0,0,.035)}horko.push({ty:1,x,y:.6,z,r:r*1.05,t:0,m:m*1.1,s:.9})}
// runa: po obvodu stoupají jiskřičky a tenké prameny světla
function runa(x,z,r,c,i,m){if(C.sim)return;for(let k=N(10+r*4);k--;){const a=R()*6.283,l=r*(.85+R()*.2);p(D.uhlik,x+sin(a)*l,.1,z+cos(a)*l,-sin(a)*.4,1.4+R()*2.4,-cos(a)*.4,.6+R()*.8,.06,.02,c,1,0,.8,.4,R()*m*.5)}for(let k=N(4+r);k--;){const a=k*6.283/N(4+r)+R()*.4,l=r*.9;p(D.duch,x+sin(a)*l,.15,z+cos(a)*l,-sin(a)*.6,2+R(),-cos(a)*.6,.7+R()*.4,.09,.13,c,.8,0,.5,.2,R()*.15,.42)}if(i==1)for(let k=N(14+r*3);k--;){const a=R()*6.283,l=r*(.3+R()*.7);p(D.led,x+sin(a)*l,.15,z+cos(a)*l,sin(a)*2,3+R()*4,cos(a)*2,.7+R()*.5,.1+R()*.16,.05,'#c8ecff',.9,14,1,0,R()*.12,0,(R()-.5)*10)}}
// padající ohnivá koule
function meteor(x,y,z,c){if(C.sim)return;p(D.ohen,x,y,z,(R()-.5),2,(R()-.5),.22,.55,.8,c,1,0,1,0,0,0,R()*6);p(D.kour,x,y+.7,z,(R()-.5),1,(R()-.5),.7,.4,1.1,'#4a4440',.35,0,1,.3,0,0,1,.7);p(D.jiskra,x,y,z,(R()-.5)*6,4,(R()-.5)*6,.4,.04,.01,c,1,16,1,0,0,.04);horko.push({ty:0,x,y:y+.5,z,r:1.1,t:0,m:.25,s:1})}
function hrom(x,z,c){if(C.sim)return;p(D.zar,x,.5,z,0,0,0,.16,1.1,1.7,c,.9);kresba(Z.vlna,x,z,2.4,.34,c,.8);kresba(Z.spalenina,x,z,1.15,4,c,.8);jiskry(x,.3,z,16,c,13);for(let i=N(4);i--;)p(D.kour,x+(R()-.5)*.6,.3,z+(R()-.5)*.6,(R()-.5),1+R(),(R()-.5),.9+R()*.6,.25,.9,'#5a5c66',.35,0,1.2,.3,.05,0,1)}
// jedovaté výpary a námraza kolem zmrzlého
function vypar(x,z,r,dt,y=.2){if(C.sim||R()>dt*(3+r*5)*kv)return;const a=R()*6.283,l=Math.sqrt(R())*r*.85;p(D.kour,x+sin(a)*l,y,z+cos(a)*l,(R()-.5)*.5,.5+R()*.5,(R()-.5)*.5,1+R()*.8,.35+r*.12,.8+r*.3,R()<.5?'#5a9a50':'#84b048',.2,0,.4,.3,0,0,(R()-.5));if(R()<.6)p(D.uhlik,x+sin(a)*l,y+.1,z+cos(a)*l,0,.8+R()*.9,0,.8+R()*.6,.05,.02,'#c8ff6a',.8,0,.3,.4)}
function jinovatka(x,y,z,s,dt){if(C.sim||R()>dt*7*kv)return;const a=R()*6.283;p(D.uhlik,x+sin(a)*.5*s,y+R()*.7*s,z+cos(a)*.5*s,0,-.5,0,.7+R()*.5,.05,.02,'#cff0ff',.9,0,.4,.3);if(R()<.4)p(D.kour,x+sin(a)*.3,y*.4,z+cos(a)*.3,sin(a)*.4,-.1,cos(a)*.4,1,.3,.8,'#cfe4f0',.2,0,1,.1)}
// líná mlha u země, osvětlují ji lampy
let mt=0;function mlha(dt,cx,cz,w,h,c,sila=1){if(C.sim||(mt-=dt)>0)return;mt=(hrub?.5:.26)/sila;const x=cx+(R()-.5)*w,z=cz+(R()-.5)*h;if(C.S.pev(x,z))return;// Nízké cáry postupují společně, vyšší vrstva je řidší a pomalejší.
 const v=(R()-.5)*.28,horni=R()<.28,proud=.19+.09*sin(U.uCas.value*.21+z*.13);
 p(D.kour,x,horni?.49:.23,z,proud*(horni?.6:1)+v,.012,v*.65,7+R()*4,1.5+R(),3+R()*1.4,c,(horni?.065:.093)+R()*.045,0,0,.5,0,0,(R()-.5)*.085)}
let horko=[];
function kresli(dt){os.krok(dt,C.na);for(const k of vln){k.t+=dt;if(k.t<0||k.t>k.m||C.na&&!C.na(k.x,k.z,k.r))continue;const u=k.t/k.m,q=k.r*(1-(1-u)**2.2)+.15,s=k.a*(1-u)*(1-u*.5);vz.dej(k.x,.05,k.z,q,'#e6ebe8',s*.36);ch.dej(1,k.x,.5,k.z,q/.72,s*1.8,0,.92);if(!k.pr&&k.r>2){k.pr=1;for(let i=N(5+k.r);i--;){const a=R()*6.283,v=k.r*(1.6+R()*.8);p(D.kour,k.x+sin(a)*.6,.16,k.z+cos(a)*.6,sin(a)*v,.3,cos(a)*v,.45+R()*.4,.18,.7,'#a59b8a',.26,0,2.4,.1,0,0,(R()-.5)*2)}}}if(vln.length)vln=vln.filter(k=>k.t<k.m);for(const k of horko){k.t+=dt;if(k.t>=0&&k.t<k.m){const u=k.t/k.m;k.ty?ch.dej(1,k.x,k.y,k.z,k.r*(1-(1-u)**2.4)*1.35+.2,k.s*(1-u)):ch.dej(0,k.x,k.y+u*.9,k.z,k.r*(.7+u*.6),k.s*(1-u),k.x)}}horko=horko.filter(k=>k.t<k.m);for(const k of na)k.t+=dt;na=na.filter(k=>k.t<k.m);for(const k of na)if(k.t>=0&&(!C.na||C.na(k.x,k.z,k.r)))zem.dej(k.ty,k.x,k.z,k.r,k.t/k.m,k.c,k.a,k.f,k.ro)}
// klidné efekty (výchozí): vlastní kruhy, runy, blesky a kouř jsou slabší, předzvěsti nepřátel (červená a zlatá) zůstávají v plné síle
{const z=zem.dej.bind(zem),b=bl.dej.bind(bl);zem.dej=(ty,x,zz,r,p,c,a=1,f,ro)=>z(ty,x,zz,r,p,c,C.klidE&&ty<6&&c!='#ff3a2a'&&c!='#ffb222'?a*.55:a,f,ro);bl.dej=(ax,ay,az,bx,by,bz,w,c,a,s)=>b(ax,ay,az,bx,by,bz,C.klidE?w*.75:w,c,C.klidE?a*.72:a,s)}
return C.ef={cs,ch,zem,bl,st,vz,os,p,N,kresba,vlnaV,ohyb,vybuch,jiskry,kour,usti,popel,duse,obrad,vlnaPrach,hrom,runa,meteor,mlha,vypar,jinovatka,ohynek:oh,kresli,urci(n){kvN=n;kv=kv0*n*(C.klidE?.62:1)},klidne(v){C.klidE=v?1:0;cs.u.uKl.value=v?.7:1;kv=kv0*kvN*(v?.62:1)},vymaz(){cs.vymaz();na=[];horko=[];vln=[];os.vymaz();C.ruk?.vymaz();C.sl?.vymaz()},konec(){cs.konec();os.konec();zem.konec();bl.konec();st.konec();vz.konec();ch.konec()},get kv(){return kv}}}
export{D};
