import{T,Plocha}from'./jadro.js';
import{vyska}from'./podzemi.js';
const {sin}=Math;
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
 const fp=C.fp,b=fp?C.yaw:0;
 for(const [j,p] of C.knoty.entries()){
  const {x,y,z}=p,u=.14+.032*sin(t*21+j*5);
  X.plamen.dej(x,y+u*.36,z,u,u*1.62,1,fp?0:-.74,b,0,'#ff912a',.91);
  zare.dej(x,y,z,u*1.5,t*2,14,'#ffa850',.25,1);
  }
 sv.dej(h.x,h.z,3.8,'#ff8624',.29);
}
