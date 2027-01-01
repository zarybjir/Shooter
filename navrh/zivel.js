import{T,Plocha}from'./jadro.js';
import{vyska}from'./podzemi.js';
const {sin,cos,min,max,hypot}=Math;
export function ohen(sc){
 const plocha=new Plocha(sc,new T.PlaneGeometry(1,1),620,{ro:7.5,svit:1,jas:.78,h:`float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`,f:`
 // Společný pohyb obalu a jádra. Jemné turbulence potlačit na malých svíčkách.
 vec2 p=vU;float t=uCas,y=p.y,q=(p.x-.5)*2.,s=vS_;
 float px=fwidth(q),detail=1.-smoothstep(.06,.24,px);
 float a=n(vec2(q*1.5+s,y*2.1-t*2.7)),b=n(vec2(q*3.6-s*1.7,y*4.4-t*4.6)),c=n(vec2(q*8.+s,y*8.5-t*7.4));
 float m=a*.55+b*.3+mix(.5,c,detail)*.15;
 q+=((a-.5)*.84+(b-.5)*.32)*y;
 float w=mix(.78,.045,pow(y,.73))*smoothstep(-.03,.15,y)*(.85+.3*n(vec2(s,t*3.1)));
 float d=w*(1.+(m-.52)*1.85*(.25+y))-abs(q);
 float aa=max(.024,px*.62);
 float lem=smoothstep(-aa,aa+w*.39,d);
 float vrch=(1.-smoothstep(.59,.99,y+(.5-m)*.44))*(1.-smoothstep(.88,1.,y));
 float z=clamp(d/max(w,.035)-y*.55+(b-.5)*.24,0.,1.);
 vec3 S=vT.rgb/max(.001,max(vT.r,max(vT.g,vT.b)));
 // Horké jádro běžného ohně, barevné duše si zachovají svůj odstín.
 float ohen=smoothstep(.15,.68,S.r-max(S.g,S.b));
 vec3 k=S*S*vec3(.83,.64,.59)+S*smoothstep(.04,.58,z)*1.55;
 vec3 jadro=mix(S+(1.-S)*vec3(.9,.72,.4),vec3(1.,.89,.57),ohen);
 k+=jadro*smoothstep(.31,.91,z)*2.65;
 k+=mix(vec3(.1,.22,.6),S,.6)*(1.-smoothstep(.02,.2,y))*.35;
 // Druhý jazyk se odděluje v horní polovině bez dalšího vzorkování šumu.
 float jazyk=abs(q-(a-.5)*.8-(b-.5)*.24);
 float jiskra=(1.-smoothstep(.018,.11+aa,jazyk))*smoothstep(.42,.71,y)*smoothstep(.49,.74,b);
 k+=S*jiskra*.78*detail;
 lem=max(lem,jiskra*detail*.82);
 float okraj=1.-smoothstep(.88,1.,abs(p.x*2.-1.));
 gl_FragColor=vec4(k,vT.a*lem*vrch*okraj*smoothstep(0.,.05,y));`});
 return plocha;
}
export function knoty(C,m){
 C.knoty=[-1,0,1].map(s=>{
  const p=new T.Vector3(s*.115,s?-.452:-.474,0).applyMatrix4(m);
  p.y+=(C.fp?0:vyska(C.G.h.z))-vyska(p.z);return p;
 });
}
export function svicen(C,t,X,zare,sv){
 const h=C.G.h;if(C.zb().id!='svice'||!C.knoty||h.sk>0||h.sek<.32||h.kop)return;
 const a=h.a,fp=C.fp,b=fp?C.yaw:0,k=h.klid<.09&&h.zp>.1?1:0;
 for(const [j,p] of C.knoty.entries()){
  const {x,y,z}=p,u=.14+.032*sin(t*21+j*5);
  X.plamen.dej(x,y+u*.36,z,u,u*1.62,1,fp?0:-.74,b,0,'#ff912a',.91);
  zare.dej(x,y,z,u*2.35,t*2,14,'#ff8419',.48,1);
  if(!k)continue;
  const q=C.G.moje.findLast(o=>o.typ=='plamen'&&o.odpal);
  if(!q||hypot(q.x-x,q.z-z)>3.4)continue;
  const f=(j-1)*.063;
  C.ef.st.usek(q.x+cos(a)*f,q.y,q.z-sin(a)*f,x,y,z,fp?.05:.12,'#ff9a30',.55);
 }
 sv.dej(h.x,h.z,3.8,'#ff8624',.29);
}
// proud ohně: každá střela za sebou nechává valící se obláčky plamene, které stárnou samy
export function proud(C,b,p,t,X,zare,sv){
 const s=b.s,{x,z}=b,y=b.y+.25*p,fp=C.fp,v=hypot(b.vx,b.vz)||1,ef=C.ef;
 const c=s.e_mor>s.e_ohen?'#9adf3a':s.e_mraz>s.e_ohen?'#7fd8ff':'#ff8420';
 const q=(.3+p*1.05)*min(1.15,b.r/.5);
 if(!(b.pe>p)){b.pe=p+.13;const k=fp?.42:.8;
  ef.p(1,x,y,z,b.vx*.38,.5+p*1.4,b.vz*.38,.26+.16*p,q*.5,q*(fp?1.05:1.15),c,k,0,2.2,.1,0,0,(b.n-1)*3);
  if(p>.35&&b.n==1)ef.p(0,x,y+.3,z,b.vx*.2,1.2,b.vz*.2,.7,q*.4,q*1.1,'#3e3835',fp?.14:.24,0,1.6,.2,.05,0,1,.6);
  if(b.n!=0)ef.p(2,x,y,z,b.vx*.7+(cos(t*31+x)*3),1.5+p*2,b.vz*.7+sin(t*37+z)*3,.3,fp?.018:.032,.01,c,1,7,1.5,0,0,.036);
  if(b.n==2)ef.ch.dej(0,x,y+.4,z,q*1.3,.9,t*3)}
 if(p<.3)X.plamen.dej(x-b.vx/v*.1,y+q*.1,z-b.vz/v*.1,q*.8,q*1.5,1,fp?0:-.87,fp?C.yaw:0,.2*sin(t*13+b.n),c,(fp?.28:.5)*(1-p*3.3));
 sv.dej(x,z,3.8,c,.3*min(1,(1-p)*4));
}
const tvar=new Set(['sip','harp','lebka','moucha','led','koule','pila','zebro','flaska','paprsek','kosa','vlna']);
export function ocas(b,p,t,X,zare){
 if(!tvar.has(b.typ)||!b.w)return;const c=b.s.bar;
 const v=hypot(b.vx,b.vz)||1,a=b.vx/v,d=b.vz/v,y=b.typ=='flaska'?b.y+sin(p*Math.PI)*1.2:b.typ=='pila'?.7:b.y;
 const l=min(v*max(0,b.m-b.t),b.typ=='paprsek'?4.7:1.56);
 if(b.typ=='kosa'||b.typ=='vlna'){
  const r=b.r;
  for(let j=-4;j<=4;j++){
   const k=j*.265,x=b.x+(d*sin(k)+a*(cos(k)-1))*r,z=b.z+(d*(cos(k)-1)-a*sin(k))*r;
   X.usk.usek(x,y,z,x-a*l*.46,y+.19*cos(k*7+t*16),z-d*l*.46,.094,c,.66);
  }
  return;
 }
 const r=b.typ=='paprsek'?.24:b.typ=='moucha'?.056:.12;
 X.usk.usek(b.x,y,b.z,b.x-a*l,y-.03,b.z-d*l,r,c,.74);
 for(let j=0;j<4;j++){
  const u=j*.25,f=12*t+j*1.42,q=(.06+.15*u)*min(1,b.r*3);
  zare.dej(b.x-a*l*u+d*q*cos(f),y+q*sin(f),b.z-d*l*u-a*q*cos(f),r*2.4,f,9,c,.75-u*.6,1);
 }
}
