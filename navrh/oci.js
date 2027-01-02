import{TEX,povrchGlb}from'./zbraneGlb.js';import {povrch} from './kovani.js';
import {kuze} from './tlama.js';
import{usti}from'./vystrel.js';import{klicZ,matP,hotovaP}from'./podobaZbrane.js';
import{vyska}from'./podzemi.js';
// Pohled z první osoby: obloha, zbraň v ruce, kamera v očích hrdiny a ukazatele útoků mimo záběr. Pravidla hry se nemění.
import{T,U,Dil,mPostava,mZeme}from'./jadro.js';import{P}from'./postavy.js';import{an,rukyFP}from'./pohyb.js';import{abs,sin,cos,atan2,hypot,PI,min,max,R,exp,cl,uh}from'./pomoc.js';import{Ruce}from'./telo.js';
export function oci(C,sc,cam){
C.fp=false;C.yaw=0;C.pitch=-.07;
// obloha: přechod, hvězdy, měsíc a silueta na obzoru podle patra
const nebe=new T.Mesh(new T.SphereGeometry(110,40,24),new T.ShaderMaterial({uniforms:{...U,uP:{value:0},uA:{value:new T.Color},uB:{value:new T.Color},uC:{value:new T.Color}},side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',fragmentShader:`uniform float uP,uCas;uniform vec3 uBoure;uniform vec3 uA,uB,uC;uniform sampler2D uDet;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}float mr(vec2 p){return texture2D(uDet,p).r*.55+texture2D(uDet,p*2.3+.3).r*.3+texture2D(uDet,p*5.1+.7).a*.15;}
 // gotická silueta: věže se špicemi, štíty lodí
 // Každý úsek obzoru má loď, dvě věže s opěráky a jehlancovou střechu.
 vec3 mesto(vec3 c,vec3 b,float a,float y,float pocet,float z,float sila){
  float w=a*pocet/6.2831853+z,i=floor(w),x=abs(fract(w)-.5);
  float nah=h(vec2(i,z)),r=h(vec2(i,4.+z)),v=y/(.11+.18*r);
  float lod=.32+.32*nah-.42*x+.018*step(.5,fract(x*33.));
  float vez=abs(x-.24),hrana=.63+.33*nah;
  float vrch=hrana+max(0.,1.-vez*13.)*(.45+.32*r);
  float stit=.48+nah*.22+max(0.,.31-x*1.6);
  float sil=max(lod,stit-.17);
  if(nah>.38){
   sil=max(sil,vrch-step(.081,vez));
   sil=max(sil,hrana+.19-abs(vez-.082)*18.);
   sil=max(sil,hrana+.85-vez*86.);
   sil=max(sil,.78+nah*.25-abs(x-.145)*12.);
   if(abs(v-hrana)<.022&&vez<.105)sil=max(sil,v+.01);
   if(x<.016)sil=max(sil,stit+.23-x*12.);
  }
  if(v>sil)return c;
  float fen=abs(fract((x-.24)*20.+.5)-.5);
  float okenko=(1.-smoothstep(.17,.24,fen))*step(.42,v)*step(v,hrana-.11-fen*.43)*step(vez,.069);
  float roz=length(vec2(x*3.4,v-.49));
  float luc=abs(sin(atan(v-.49,x*3.4+.0001)*6.));
  float sklo=step(.38,nah)*max(okenko,step(roz,.099)*step(.02,roz)*step(.32,luc));
  sklo*=.48+.52*step(.16,fract(v*9.));
  float jas=step(.49,h(vec2(i+floor(x*20.),z)))*sklo;
  vec3 kamen=b*(.13+.28*(1.-smoothstep(.05,1.,v))+.04*step(.6,fract(x*42.)));
  return mix(c,kamen+vec3(.29,.089,.018)*jas*(.24+.65*nah),sila);
 }
 vec3 bourkoveNebe(vec3 c,float a,float y){
 if(uBoure.x<=0.)return c;
 c*=1.-.26*uBoure.x;
 if(uBoure.y>0.){
  float smer=sin(floor(uBoure.z/17.3)*13.17)*2.6;
  float x=abs(a-smer+.024*sin(y*49.)+.011*sin(y*113.)+.15*y);
  float vetve=(1.-smoothstep(.001,.006,x))*smoothstep(.09,.24,y)*(1.-smoothstep(.45,.72,y));
  c+=vec3(.54,.72,1.)*uBoure.y*(.11+.42*exp(-x*3.)+vetve*1.36);
 }
 return c;
}
void main(){vec3 n=normalize(d),A=uA*uA,B=uB*uB;float a=atan(n.x,n.z),y=n.y;vec3 c;
  if(uP<.5){vec2 p=n.xz/(abs(y)+.22);float o=mr(p*.11+vec2(uCas*.0016,uCas*.0007)),o2=mr(p*.11+vec2(uCas*.0016,uCas*.0007)+vec2(.012,-.02));vec3 m=normalize(vec3(-.4,.315,-.77));float l=distance(n,m);c=mix(B*1.1,A*.7,smoothstep(-.02,.5,y));float ob=smoothstep(.36,.68,o)*smoothstep(-.02,.2,y);vec3 sv=vec3(.62,.70,.82)*(.05+.55*exp(-l*2.6));c=mix(c,sv*(.35+1.6*max(0.,o-o2)*6.),ob*.85);float mk=1.-smoothstep(.088,.093,l);vec3 q=cross(m,vec3(0.,1.,0.));vec2 u=vec2(dot(n,normalize(q)),dot(n,cross(normalize(q),m)));c=mix(c,vec3(1.12,1.32,1.46)*(.22+1.1*mr(u*4.9+.2)),mk*(1.-ob*.75));c+=vec3(.5,.56,.66)*(exp(-l*9.)*.35+exp(-l*2.4)*.05);vec2 g=vec2(a*26.,y*30.),i=floor(g);if(h(i)>.95&&y>.14)c+=smoothstep(.09,.0,length(fract(g)-.5))*vec3(.5)*(1.-ob);
   c+=vec3(.085,.15,.22)*exp(-abs(y-.16)*8.);
   c=bourkoveNebe(c,a,y);c=mesto(c,B,a,y,29.,3.2,.72);
   c=mesto(c,B,a,y,15.,.51,.98);
  }
  else if(uP<1.5){vec2 p=n.xz/(abs(y)+.12);float k=mr(p*.16),k2=mr(p*.16+vec2(.015,-.02));c=mix(B*.55,A*.45,smoothstep(.0,.7,y))*(.4+k*.9+(k-k2)*5.);float r=abs(fract(a*2.55+.5)-.5)*2.;c*=mix(1.,.45,smoothstep(.86,1.,r));float s=h(vec2(floor(a*14.),3.)),t=abs(fract(a*14.)-.5)*2.;if(y>.6-s*.34+t*.32)c=A*.35*(.6+k);}
  else if(uP>5.5){float o=mr(n.xz/(abs(y)+.3)*.12+uCas*.001);c=mix(vec3(.27,.34,.45),vec3(.085,.125,.215),smoothstep(.0,.7,y))*(.7+.6*o);float l=distance(n,normalize(vec3(-.4,.3,-.77)));c+=vec3(1.,.9,.76)*(.34*exp(-l*4.)+.9*exp(-l*l*190.));float s=.045+.035*mr(vec2(a*.5,.3));c=mix(c,vec3(.10,.135,.19),1.-smoothstep(s-.01,s+.01,y));gl_FragColor=vec4(c,1.);return;}
  else if(uP>4.5){float zd=mr(vec2(a*3.,y*2.));float kr=abs(fract(a*2.55+.5)-.5)*2.;c=mix(B*.7,A*.3,smoothstep(.0,.8,y))*(.5+.8*zd);c+=vec3(.5,.13,.02)*exp(-abs(y-.06)*9.)*(.5+.5*mr(vec2(a*2.,uCas*.03)));if(y>.42)c*=1.-.6*step(.86,abs(sin(y*22.)));c*=mix(1.,.3,smoothstep(.93,.96,kr));}
  else if(uP>3.5){vec2 p=n.xz/(abs(y)+.12);float k=mr(p*.2),k2=mr(p*.2+vec2(.02,-.02));c=mix(B*.8,A*.6,smoothstep(.0,.7,y))*(.4+k*.9+(k-k2)*7.);vec2 g=vec2(a*24.,y*22.),i=floor(g);if(h(i)>.9)c+=vec3(.5,.36,.34)*smoothstep(.16,.0,length(fract(g)-.5))*(.4+.6*sin(uCas*1.4+h(i)*40.));}
  else if(uP>2.5){vec2 p=n.xz/(abs(y)+.2);c=mix(B*.9,vec3(.05,.17,.17),smoothstep(-.02,.8,y));float w=abs(mr(p*.5+uCas*.012)-mr(p*.5-uCas*.01+.4));c+=vec3(.25,.5,.42)*pow(max(0.,1.-w*7.),4.)*smoothstep(.15,.9,y)*.7;float r=mr(vec2(a*2.2,uCas*.012));c+=vec3(.06,.16,.14)*smoothstep(.5,.72,r)*smoothstep(-.05,.5,y);c=mesto(c,B,a,y,21.,1.9,.6);}
  else{float t=fract(a*2.0),k=abs(t-.5)*2.,vy=.62-k*k*.42;c=mix(B*.5,A*.35,smoothstep(.0,.9,y));float zd=mr(vec2(a*3.,y*2.));c*=.6+.7*zd;if(y<vy-.12&&k<.3){float rr=length(vec2(k,max(0.,y-.22)*1.05));if(rr<.285){vec2 q=vec2(t*16.,y*26.);float ol=min(abs(fract(q.x)-.5),abs(fract(q.y)-.5));vec3 g=mix(vec3(.55,.42,.24),.5+.5*cos(6.28*(h(floor(q+.5))+vec3(0.,.33,.67))),.16);c=g*g*.42*smoothstep(.285,.27,rr)*smoothstep(.0,.03,abs(k-.0)-.0)*smoothstep(.0,.09,ol)*smoothstep(-.05,.3,y)*(.6+.4*zd);}}c*=mix(1.,.35,smoothstep(.8,.95,k)*step(k,.99));if(y>vy)c*=.45;c*=smoothstep(1.05,.35,y);}
  if(uP>2.5&&uP<3.5)c=bourkoveNebe(c,a,y);c=mix(c,B*vec3(.6,.9,1.02),(1.-smoothstep(-.03,.15,y))*.94);gl_FragColor=vec4(c,1.);}`}));nebe.renderOrder=1.5;// až po zdech, ať se nepočítá pod nimi
nebe.frustumCulled=false;nebe.visible=false;sc.add(nebe);
// zbraň v ruce: vlastní materiál, který se kreslí vždy před scénou
const bl=m=>new T.ShaderMaterial({uniforms:U,side:m.side,fragmentShader:m.fragmentShader,vertexShader:m.vertexShader.replace(/gl_Position=projectionMatrix\*viewMatrix\*w;/,'gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z=gl_Position.z*.03-gl_Position.w*.97;')}),mt=bl(mPostava),V={},latka=k=>k==="lebk"?kuze(mt,.14):(k==="brok"||k==="svice"||k==="puska"||k==="hromn")?povrch(mt,k):TEX[k]?povrchGlb(mt,TEX[k]):mt,dil=(k,g)=>V[k]||(V[k]=new Dil(sc,g.clone(),3,{mat:k.endsWith('+')&&hotovaP(k.slice(0,-1))?matP(k.slice(0,-1),latka(k.slice(0,-1))):latka(k.replace('+','')),bezStinu:1}));
const M=new T.Matrix4,f=new T.Vector3,u=new T.Vector3,r=new T.Vector3,X=new T.Vector3,Y=new T.Vector3,e=new T.Vector3;let py=0,rce=null;const st={};
// ruce se zbraní: stejné díly a stejná kostra jako hrdina shora, jen zavěšené na kameru
let dolu=0;// na dvoře mimo střelnici drží zbraň dole
function ruce(G,dt){const h=G.h;if(rce)rce.m.visible=false;if(!C.zb()||G.stav=='smrt'||G.stav=='propad')return;const dy=uh(C.yaw-py);py=C.yaw;const ta=h.krit>0||h.zbes>0?[1,.85,.4,.1]:[0,0,0,0];M.makeBasis(X.copy(r).negate(),u,f).setPosition(e);{const v=G.dvur&&!G.boj?1:0;dolu+=(v-dolu)*min(1,dt*6);if(dolu>.01){const m=M.elements;m[12]-=u.x*.34*dolu;m[13]-=u.y*.34*dolu;m[14]-=u.z*.34*dolu}}const RU=rce||(rce=new Ruce(sc,C.hrub));RU.zacni();rukyFP(C,h,an(st),M,dt,dt>0?dy/dt:0,(d,m)=>{if(RU.put(d,m))return;const g=P.hrob[d];if(g&&d==klicZ(C.zb()))usti(C,C.zb().id,m,P.hrob[C.zb().id].m[0].geometry);g&&dil(d,g.m[0].geometry).m4(m,...ta)});RU.konec(ta)}
return{nebe,
// model zbraně se za běhu vyměnil (zbraneGlb.js): díl z první osoby vznikne znovu
zapomen(k){const d=V[k];if(d){sc.remove(d.m[0]);delete V[k]}},
// výřez, který má cenu kreslit
na(h){const s=sin(C.yaw),c=cos(C.yaw);return(x,z,q=3)=>{const dx=x-h.x,dz=z-h.z,v=dx*s+dz*c,l=abs(dx*c-dz*s);return v>-q-1&&v<44+q&&l<v*1.35*max(1,cam.aspect*.62)+q+3}},
kamera(G,dt,S){const h=G.h,o=G.ot*.2,mr=G.stav=='smrt'?min(1,h.mrt*1.6):0;const pt=C.pitch-h.zp*.012+mr*.3,cp=cos(pt);f.set(sin(C.yaw)*cp,sin(pt),cos(C.yaw)*cp);r.set(-cos(C.yaw),0,sin(C.yaw));u.crossVectors(r,f);e.set(h.x+(R()-.5)*o,1.74+vyska(h.z,true)-mr*1.35+(h.y||0)+abs(sin(h.f*.5))*.05*h.run-(h.sk>0?.28:0)+(R()-.5)*o,h.z+(R()-.5)*o);cam.position.copy(e);cam.up.copy(u).addScaledVector(r,mr*.5-(h.vx*r.x+h.vz*r.z)*.0025).normalize();cam.lookAt(X.copy(e).add(f));cam.up.set(0,1,0);const fo=(cam.aspect<1?84:64)+(h.sk>0?7:0)-(G.zl>0?6:0);if(abs(cam.fov-fo)>.1){cam.fov+=(fo-cam.fov)*min(1,dt*12);cam.updateProjectionMatrix()}cam.updateMatrixWorld();
 nebe.position.copy(e);nebe.updateMatrixWorld();const m=nebe.material.uniforms;m.uP.value=S.P;m.uA.value.copy(mZeme.uniforms.uDal.value);m.uB.value.copy(mZeme.uniforms.uDal2.value);m.uC.value.copy(U.uRimC.value);U.uMl.value.set(m.uB.value.r**2*.95,m.uB.value.g**2*.95,m.uB.value.b**2*.95,1);ruce(G,dt)},
konec(){for(const k in V)V[k].konec()},
nebeK(S,p){nebe.position.copy(p);nebe.updateMatrixWorld();const m=nebe.material.uniforms;m.uP.value=S.P;m.uA.value.copy(mZeme.uniforms.uDal.value);m.uB.value.copy(mZeme.uniforms.uDal2.value);m.uC.value.copy(U.uRimC.value);U.uMl.value.set(m.uB.value.r**2*.95,m.uB.value.g**2*.95,m.uB.value.b**2*.95,1)},
zapni(v){if(!v){this.konec();if(rce)rce.m.visible=false}C.fp=v;nebe.visible=v;C.yaw=C.G?.h.a||0;C.pitch=-.07;py=C.yaw;U.uMl.value.w=0;cam.near=v?.09:1;cam.fov=v?64:30;cam.up.set(0,1,0);C.skok=1;C.rozmer()},
// hrozby mimo záběr a směr posledního zásahu: [úhel vůči pohledu, barva, síla]
hrozby(G){const h=G.h,l=[],z=(x,y,c,s)=>{const a=uh(C.yaw-atan2(x-h.x,y-h.z));if(abs(a)>.62*max(1,cam.aspect*.6))l.push([a,c,s])};for(const q of G.foes)if(!(q.sn>0)){const d=hypot(q.x-h.x,q.z-h.z);if((q.st=='nap'||q.st=='utok'||q.st=='beh')&&d<13)z(q.x,q.z,q.zl?'#ffc928':'#ff3a2a',1);else if(d<4)z(q.x,q.z,'#ffe9b8',.35)}for(const k of G.kul){const dx=h.x-k.x,dz=h.z-k.z,d=hypot(dx,dz);if(d<8&&dx*k.vx+dz*k.vz>0)z(k.x,k.z,k.zl?'#ffc928':'#ff3a2a',.7)}return l}}}
