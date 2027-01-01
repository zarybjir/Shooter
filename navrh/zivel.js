import{T,Plocha}from'./jadro.js';
import{vyska}from'./podzemi.js';
const {sin}=Math;
export function ohen(sc){
 const plocha=new Plocha(sc,new T.PlaneGeometry(1,1),620,{ro:7.5,svit:1,jas:.78,h:`float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`,f:`
 // jazyky ohně: dvě vrstvy šumu běží vzhůru a okusují obrys, barva jde od bílého jádra k tmavému lemu
 vec2 p=vU;float t=uCas,y=p.y,q=(p.x-.5)*2.,s=vS_;
 float a=n(vec2(q*1.5+s,y*2.1-t*2.7)),b=n(vec2(q*3.6-s*1.7,y*4.4-t*4.6)),c=n(vec2(q*8.+s,y*8.5-t*7.4));
 float m=a*.55+b*.3+c*.15;q+=(a-.5)*.95*y+(b-.5)*.34*y;
 float w=mix(.82,.05,pow(y,.7))*smoothstep(-.02,.16,y)*(.82+.36*n(vec2(s,t*3.1)));
 float f=1.-abs(q)/max(w,.02)+(m-.52)*1.9*(.25+y);f*=smoothstep(1.,.62,y+(.5-m)*.5);
 float o=smoothstep(.0,.42,f),z=clamp(f*.95-y*.38,0.,1.);
 vec3 S=vT.rgb/max(.001,max(vT.r,max(vT.g,vT.b)));
 vec3 k=S*S*vec3(1.,.8,.7)*.8+S*smoothstep(.18,.6,z)*1.5+(S+(1.-S)*vec3(.9,.72,.4))*smoothstep(.45,.95,z)*2.6;
 k+=mix(vec3(.1,.22,.6),S,.6)*smoothstep(.2,.02,y)*.35;
 gl_FragColor=vec4(k,vT.a*o*smoothstep(0.,.05,y));`});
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
