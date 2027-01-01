// Částice počítané na grafické kartě. Procesor je jen vypustí (poloha, rychlost, život), dráhu, odraz od země, vychladnutí i tvar počítá shader.
// Všechny druhy jdou jedním kreslicím příkazem: barva je předem vynásobená krytím, svítící částice mají krytí nula.
import{T,U,LIT}from'./jadro.js';import{vyska}from'./podzemi.js';
export const D={kour:0,ohen:1,jiskra:2,uhlik:3,ulomek:4,kapka:5,zar:6,duch:7,led:8,zasah:9,nabojnice:10};
// ---------- kniha oblaků: 32 snímků ohnivé koule a 32 snímků kouře, spočtené jednou při startu průchodem objemem ----------
// R teplo, G světlo shora, B světlo ze strany, A krytí
const KN=`precision highp float;varying vec2 u;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){return .53*n3(p)+.27*n3(p*2.1+3.)+.13*n3(p*4.3+7.)+.07*n3(p*8.7+1.);}
float T_,K_;
float hu(vec3 q){float l=length(q);vec3 s=q/(.42+.5*T_)*1.9+vec3(K_*7.,-T_*1.7,K_*3.);float n=fb(s),R=K_<.5?mix(.3,.74,pow(T_,.34)):mix(.4,.76,sqrt(T_));
 float d=R-l+(n-.5)*(1.15+.35*T_);d-=T_*T_*(K_<.5?.55:.42)*(.4+1.4*n3(s*2.6+9.));return clamp(d*(K_<.5?4.2:2.9),0.,1.)*smoothstep(.99,.84,l);}
void main(){vec2 c=vec2(u.x,1.-u.y)*8.,k=floor(c);float i=k.x+k.y*8.;K_=step(32.,i);T_=(i-K_*32.)/31.;vec2 p=fract(c)*2.-1.;p.y=-p.y;float t=1.,te=0.,sh=0.,st=0.,w=0.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);
 for(int s=0;s<18;s++){vec3 q=vec3(p,1.-(float(s)+j)/9.);float d=hu(q);if(d<.01)continue;float a=1.-exp(-d*.62),l1=hu(q+vec3(.05,.2,.1)),l2=hu(q+vec3(.08,.42,.16)),m=hu(q+vec3(-.26,.03,.14));
  float g=exp(-(l1+l2)*1.25),b=exp(-m*2.1),e=clamp(1.2-T_*1.75-length(q)*.42+(fb(q*3.1+K_*5.+T_)-.45)*1.7,0.,1.);float x=t*a;te+=x*e;sh+=x*g;st+=x*b;w+=x;t*=1.-a;if(t<.02)break;}
 w=max(w,1e-4);gl_FragColor=vec4(te/w,sh/w,st/w,1.-t);}`;
export function kniha(r){const N=1024,rt=new T.WebGLRenderTarget(N,N,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
 const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:KN,depthTest:false,depthWrite:false,blending:T.NoBlending})),s=new T.Scene,c=new T.Camera,p=r.getRenderTarget();m.frustumCulled=false;s.add(m);
 // po řádcích, aby jeden dlouhý příkaz nezdržel slabší kartu
 rt.scissorTest=true;for(let i=0;i<8;i++){rt.scissor.set(0,i*N/8,N,N/8);r.setRenderTarget(rt);r.render(s,c)}rt.scissorTest=false;r.setRenderTarget(p);g.dispose();m.material.dispose();return rt.texture}
const VS=`attribute vec4 a0,a1,a2,a3,a4,a5;uniform float uT;uniform vec4 uHr;varying vec2 vQ,vH;varying vec4 vC,vI;varying vec3 vW,vK;
void main(){float t=uT-a0.w,L=a1.w,p=t/L;if(t<0.||p>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}float ty=floor(a3.z+.0001),rn=fract(a3.z),g=a4.x,k=a4.y,ze=a5.x;bool sk=ty==2.||ty==4.||ty==5.||ty==8.||ty==10.;
 float e=k>.01?exp(-k*t):1.;vec3 v=a1.xyz*e,x=a0.xyz+a1.xyz*(k>.01?(1.-e)/k:t);
 if(sk){float h=max(.02,a0.y-ze),vy=a1.y,tH=g>.1?(vy+sqrt(max(0.,vy*vy+2.*g*h)))/g:99.;x.y=a0.y+vy*t-.5*g*t*t;v.y=vy-g*t;if(t>tH){float q=t-tH,w=(ty==5.?0.:.36)*(g*tH-vy),y=w*q-.5*g*q*q;x.y=ze+max(.025,y);v.y=y>0.?w-g*q:0.;if(ty==5.)v*=.02;}}
 else{x.y-=.5*g*t*t;v.y-=g*t;x.y=max(x.y,ze+.02);}
 float tu=a4.z*(1.-exp(-t*2.5));x+=tu*vec3(sin(t*3.1+rn*40.)+.5*sin(t*7.3+rn*91.),.5*sin(t*2.3+rn*70.),cos(t*2.7+rn*55.)+.5*cos(t*6.1+rn*33.));
 float s=mix(a3.x,a3.y,1.-(1.-p)*(1.-p));vec2 q=position.xy,o;vec3 vc=(viewMatrix*vec4(x,1.)).xyz;
 if(ty==2.||ty==5.||ty==7.){vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);if(ty==7.){l*=smoothstep(0.,.25,p);d=normalize(d+vec2(d.y,-d.x)*.35*sin(t*5.+rn*30.));}o=d*q.y*(s+l*a5.y)+vec2(-d.y,d.x)*q.x*s;}
 else{float a=rn*6.2832+a5.z*(ty==10.?min(t,.72):t),c=cos(a),n=sin(a);o=mat2(c,n,-n,c)*(ty==10.?q*vec2(.39,1.):ty==8.||ty==4.?q*vec2(.5,1.):q)*s;}
 vW=x+vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*o.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*o.y;vK=vec3(ze,s,rn);vc.xy+=o;vH=vc.xy-(viewMatrix*vec4(uHr.xyz,1.)).xy;vQ=q;vC=vec4(a2.rgb*a2.rgb*(a2.rgb*.31+.69),a4.w);vI=vec4(ty,p,a2.w,length(vc));gl_Position=projectionMatrix*vec4(vc,1.);}`;
const FS=LIT+`uniform float uZt;uniform sampler2D uKn;uniform vec4 uHr;varying vec2 vQ,vH;varying vec4 vC,vI;varying vec3 vW,vK;
vec4 snim(float z,float p){float f=clamp(p,0.,1.)*30.99,i=floor(f);vec2 q=vQ*.485+.5;q.y=1.-q.y;vec2 a=vec2(mod(i,8.),floor(i/8.)+z),b=vec2(mod(i+1.,8.),floor((i+1.)/8.)+z);vec2 A=(a+q)/8.,B=(b+q)/8.;return mix(texture2D(uKn,vec2(A.x,1.-A.y)),texture2D(uKn,vec2(B.x,1.-B.y)),f-i);}
// barva žáru podle tepla: od tmavé přes sytou k bílé, základ dává barva částice
vec3 zar(float t,vec3 c){vec3 s=c/max(.001,max(c.r,max(c.g,c.b)));vec3 n=s*s*vec3(1.,.8,.8);return n*smoothstep(.04,.45,t)*.5+s*s*smoothstep(.3,.8,t)*1.25+(s+(1.-s)*vec3(.85,.62,.28))*smoothstep(.7,1.05,t)*3.2;}
vec3 svet(vec4 k){vec2 z=vW.xz;return li(uAmb)*1.7*(.35+.8*k.g)+li(uKeyC)*(k.g*.75+k.b*.35)*.85+sv(z)*(.55+.9*k.g+.5*k.b)*1.25;}
void main(){float ty=vI.x,p=vI.y,s=vK.y,rn=vK.z,a=vC.a;vec3 c=vC.rgb,o=vec3(0.);float A=0.,r=length(vQ);float bl=smoothstep(.5,3.8,vI.w)*mix(1.,.3,uHr.w*smoothstep(2.1,.5,length(vH))),so=smoothstep(0.,max(.04,s*.45),vW.y-vK.x+.03);
 if(ty<.5){vec4 k=snim(4.,.08+p*.9);float f=smoothstep(0.,.1,p)*(1.-smoothstep(.45,1.,p));A=pow(k.a,mix(2.4,1.15,smoothstep(.2,1.2,s)))*a*f*so;o=c*svet(k)*A;o+=zar(clamp(k.r*vI.z*1.6-p*1.5,0.,1.),vec3(1.,.42,.12))*A*1.3;}
 else if(ty<1.5){float g0=exp(-r*r*3.2)*smoothstep(1.,.7,r);vec4 k=mix(vec4(clamp(1.15-p*1.1-r*.5,0.,1.),.7,.7,g0),snim(0.,p),smoothstep(.12,.75,s));float f=1.-smoothstep(.72,1.,p);A=k.a*a*f*so;float t=clamp(k.r*1.12-p*.42+.06,0.,1.)*(.55+.45*k.b+.2*k.g);o=vec3(.022,.018,.017)*svet(k)*A*2.+zar(t,c)*A*(1.15-.5*p);A*=mix(.85,.97,p)*(1.-.18*t);}
 else if(ty<2.5){float w=1.-abs(vQ.x),y=vQ.y*.5+.5;float h=w*w*smoothstep(0.,.9,y)*smoothstep(1.,.88,y);vec3 q=mix(mix(c,vec3(1.),.65),c*vec3(1.,.55,.4),smoothstep(.0,.75,p));o=q*h*(1.-p*p)*9.*a;}
 else if(ty<3.5){float g=exp(-r*r*5.5)*smoothstep(1.,.6,r),b=.55+.45*sin(p*38.+rn*50.);o=mix(c,vec3(1.),.25)*g*b*smoothstep(0.,.08,p)*(1.-p)*4.2*a;}
 else if(ty<4.5){float an=atan(vQ.y,vQ.x),e=.72+.2*sin(an*3.+rn*20.)+.12*sin(an*5.+rn*61.);if(r>e)discard;float f=step(0.,vQ.x+vQ.y*(rn-.5)*2.);A=a*(1.-smoothstep(.75,1.,p));vec4 k=vec4(0.,.3+.6*f,.4+.3*f,1.);o=c*svet(k)*A*1.2;o+=vec3(1.,.38,.08)*vI.z*max(0.,1.-p*2.2)*3.*A;}
 else if(ty<5.5){float y=vQ.y*.5+.5,w=.16+.84*smoothstep(0.,.85,y)*smoothstep(1.,.86,y),d=abs(vQ.x)/w;if(d>1.)discard;A=smoothstep(1.,.6,d)*a*(1.-smoothstep(.8,1.,p));float g=pow(max(0.,1.-length(vec2(vQ.x/w-.3,y*2.-1.5))),3.);o=(c*svet(vec4(0.,.7,.6,1.))+g*.5*(li(uKeyC)*.4+sv(vW.xz)))*A;}
 else if(ty<6.5){float g=exp(-r*r*7.),x=abs(vQ.x),y=abs(vQ.y),q=1.-smoothstep(.3,1.,r);float st=max(exp(-x*26.)*exp(-y*2.2),exp(-y*26.)*exp(-x*2.2));vec2 d=vec2(vQ.x+vQ.y,vQ.x-vQ.y)*.707;st+=.6*max(exp(-abs(d.x)*34.)*exp(-abs(d.y)*3.6),exp(-abs(d.y)*34.)*exp(-abs(d.x)*3.6));o=(c*(g*1.6+st*1.8)+vec3(1.)*(pow(g,3.)*2.6+st*st*1.6))*q*a*(1.-p)*2.4;}
 else if(ty<7.5){float y=vQ.y*.5+.5,x=vQ.x+.38*sin(y*7.-p*9.+rn*40.)*(1.-y),w=mix(.12,.62,y*y)*smoothstep(1.,.78,y),d=abs(x)/max(w,.01),h=smoothstep(1.,.0,d)*smoothstep(0.,.35,y);float e=smoothstep(0.,.15,p)*(1.-p);o=(c*h*1.3+mix(c,vec3(1.),.6)*pow(h,4.)*1.8*y)*e*a;A=h*e*a*.1;}
 else if(ty<8.5){float d=abs(vQ.x)*1.35+abs(vQ.y);if(d>1.)discard;float f=.5+.5*sin(vQ.x*9.+vQ.y*4.+rn*30.),q=1.-smoothstep(.7,1.,p),e=smoothstep(.55,1.,d);A=.5*a*q;o=(c*svet(vec4(0.,.9,.8,1.))*(.6+.6*f)+c*(e*1.7+step(.93,f)*2.4))*a*q;}
 else if(ty>9.5){
  // Mosazný lem a odlesk na otáčejícím se válci.
  float lem=1.-smoothstep(-.8,-.67,vQ.y);
  float sirka=.79+.2*lem;
  if(abs(vQ.x)>sirka)discard;
  float odlesk=1.-smoothstep(.0,.32,abs(vQ.x-.24*sin(min(p,.56)*25.+rn*6.28)));
  A=a*(1.-smoothstep(.66,1.,p));
  o=(mix(c,vec3(.86,.56,.18),lem)*(.68+.32*(1.-abs(vQ.x)))+vec3(.48,.37,.21)*odlesk)*A;
  bl=smoothstep(.15,.43,vI.w);
 }
 else{float an=atan(vQ.y,vQ.x),b=0.;for(int i=0;i<3;i++){float n=5.+float(i)*4.,z=an/6.2832*n+rn*17.*float(i+1),q=fract(sin(floor(z)*91.7+rn*300.)*4375.5),w=abs(fract(z)-.5)*2.;b+=smoothstep(.3+.1*r,0.,w)*step(.45,q)*smoothstep(.1+.75*q*q,.05*q,abs(r-p*.8)*1.25);}float g=exp(-r*r*16.)*(1.-p);o=(mix(c,vec3(1.),.2)*b*1.7+mix(c,vec3(1.),.6)*g*2.2)*smoothstep(1.,.75,r)*(1.-p)*a*2.;}
 bl*=ty<1.5?uZt:mix(1.,uZt,.45);o*=bl;A*=bl;if(uMl.a>0.){float f=1.-exp(-pow(vI.w*.032,1.6));o=mix(o,uMl.rgb*A,f*uMl.a);}
 // svítící částice trochu zakryjí pozadí, jejich barva pak nezávisí na podlaze a závěr obrazu ji pozná
 if(ty>1.5&&A<.02)A=min(.55,max(o.r,max(o.g,o.b))*.5);
 gl_FragColor=vec4(min(o,vec3(ty>.5&&ty<1.5?3.2:9.)),clamp(A,0.,1.));}`;
const K=new T.Color,P=24;
export class Castice{constructor(sc,r,n){this.n=n;this.i=0;this.t=0;this.konecT=0;this.lo=1e9;this.hi=-1;this.pl=0;const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);
  this.f=new Float32Array(n*P);for(let i=0;i<n;i++)this.f[i*P+3]=-1e6;const b=this.b=new T.InstancedInterleavedBuffer(this.f,P);b.setUsage(T.DynamicDrawUsage);for(let i=0;i<6;i++)g.setAttribute('a'+i,new T.InterleavedBufferAttribute(b,4,i*4));g.instanceCount=n;
  this.u={uT:{value:0},uHr:{value:new T.Vector4},uKn:{value:kniha(r)},uZt:{value:1},uKl:{value:1}};this.zt=0;this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{...U,...this.u},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor}));this.m.frustumCulled=false;this.m.renderOrder=7.6;this.m.visible=false;sc.add(this.m)}
 // druh, poloha, rychlost, život, velikost na začátku a na konci, barva, krytí; o: g tíha, k odpor, tu víření, zp zpoždění, st protažení, ro otáčení, te teplo
 dej(ty,x,y,z,vx,vy,vz,L,s0,s1,c,a=1,g=0,k=0,tu=0,zp=0,st=.05,ro=0,te=0){const i=this.i,q=i*P,f=this.f,v=vyska(z);this.i=(i+1)%this.n;K.set(c);
  f[q]=x;f[q+1]=y+v;f[q+2]=z;f[q+3]=this.t+zp;f[q+4]=vx;f[q+5]=vy;f[q+6]=vz;f[q+7]=L;f[q+8]=K.r;f[q+9]=K.g;f[q+10]=K.b;f[q+11]=te;f[q+12]=s0;f[q+13]=s1;f[q+14]=ty+.001+Math.random()*.99;f[q+15]=0;f[q+16]=g;f[q+17]=k;f[q+18]=tu;f[q+19]=a;f[q+20]=v;f[q+21]=st;f[q+22]=ro;f[q+23]=0;
  if(i<this.hi-this.n/2)this.pl=1;if(i<this.lo)this.lo=i;if(i>this.hi)this.hi=i;if(ty<1.5)this.zt+=L*s1*s1*a;const e=this.t+zp+L;if(e>this.konecT)this.konecT=e}
 vymaz(){for(let i=0;i<this.n;i++)this.f[i*P+3]=-1e6;this.pl=1;this.lo=0;this.hi=this.n-1;this.konecT=0}
 // zt = kolik plochy právě zabírá kouř a oheň: když je ho moc naráz (velká palba), zprůhlední, aby pod ním zůstal vidět boj
 posun(dt){this.t+=dt;this.zt*=Math.exp(-dt*2)}
 konec(){this.m.visible=this.t<this.konecT;this.u.uT.value=this.t;this.u.uZt.value=this.u.uKl.value*Math.max(.18,1/(1+Math.max(0,this.zt-45)/45));if(this.hi>=0){const b=this.b;b.clearUpdateRanges();if(!this.pl)b.addUpdateRange(this.lo*P,(this.hi-this.lo+1)*P);b.needsUpdate=true;this.lo=1e9;this.hi=-1;this.pl=0}}}
// ---------- chvění vzduchu: malý obraz s posuny, podle kterého se závěrečný obraz ohne ----------
export class Chveni{constructor(n=48){this.n=n;this.i=0;const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);this.a=['iP','iR'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b});
  this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uCas:U.uCas},transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'attribute vec4 iP,iR;varying vec2 q;varying vec4 r;void main(){q=position.xy;r=iR;vec4 v=viewMatrix*vec4(iP.xyz,1.);v.xy+=q*iP.w*vec2(1.,iR.z);r.w*=smoothstep(.5,3.,-v.z);gl_Position=projectionMatrix*v;}',
   fragmentShader:'uniform float uCas;varying vec2 q;varying vec4 r;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float l=length(q);vec2 o;if(r.x<.5){vec2 p=q*2.6+vec2(r.y,-uCas*2.6);o=vec2(n(p)-.5,n(p+7.)-.5)*smoothstep(1.,.2,l);}else{float d=(l-.72)/.2;o=q/max(l,.01)*exp(-d*d)*smoothstep(1.,.9,l);}gl_FragColor=vec4(o*r.w,0.,0.);}'}));this.m.frustumCulled=false;this.sc=new T.Scene;this.sc.add(this.m)}
 // druh 0 žár, 1 tlaková čočka; pom = poměr výšky k šířce
 dej(ty,x,y,z,v,sila,f=0,pom=1){if(this.i>=this.n)return;const i=this.i++;this.a[0].setXYZW(i,x,y+vyska(z),z,v);this.a[1].setXYZW(i,ty,f,pom,sila)}
 konec(){this.ma=this.i;this.m.geometry.instanceCount=this.i;if(this.i)for(const b of this.a)b.needsUpdate=true;this.i=0}}
