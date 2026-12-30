import{T,Plocha}from'./jadro.js';
import{vyska}from'./podzemi.js';
const {sin,cos,min,max,hypot}=Math;
export function ohen(sc){
 const plocha=new Plocha(sc,new T.PlaneGeometry(1,1),290,{ro:7.7,svit:1,jas:1.04,f:`
 vec2 p=vU;float t=uCas*5.+vT.g*23.;
 float y=p.y;
 float x=(p.x-.5)*2.+.16*y*sin(y*8.-t*1.7)+.19*y*sin(5.*y+t*.9);
 float vlna=.12*sin(16.*x+8.*y-t*1.4)+.065*sin(29.*x-9.*y+t)+.06*cos(x*44.+y*18.-t*4.);
 float m=(1.-y)*(.79+.17*sin(y*12.-t))+vlna*y-abs(x);
 float o=smoothstep(.0,.19,m)*smoothstep(.0,.25,y)*(1.-smoothstep(.75,1.,y));
 float jadro=smoothstep(.1,.53,m);
 vec3 c=mix(vT.rgb*vec3(1.,.51,.3),vec3(1.,.69,.13),jadro);
 gl_FragColor=vec4(c,vT.a*o);`});
 return plocha;
}
export function knoty(C,m){
 C.knoty=[-1,0,1].map(s=>{
  const p=new T.Vector3(s*.12,s?-.473:-.463,0).applyMatrix4(m);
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
  X.usk.usek(x,y,z,q.x+cos(a)*f,q.y,q.z-sin(a)*f,.088,'#ff8b20',.46);
  X.jisk.usek(x,y,z,q.x,q.y,q.z,.026,'#fff5b4',.84);
 }
 sv.dej(h.x,h.z,3.8,'#ff8624',.29);
}
export function proud(C,b,p,t,X,zare,sv){
 const a=Math.atan2(b.vx,b.vz),s=b.s,x=b.x,z=b.z,y=b.y+.32*p,fp=C.fp;
 const c=s.e_mor>s.e_ohen?'#aaff43':s.e_mraz>s.e_ohen?'#86eaff':p<.35?'#ff9b27':'#ff5216';
 const q=(.32+p*1.26)*min(1,b.r/.5),u=min(1,(1-p)*5),f=b.n*1.9+t*13;
 for(let j=0;j<3;j++){
  const w=(j-1)*q*.33,l=.36*j;
  const X1=x+cos(a)*w-sin(a)*l,Z1=z-sin(a)*w-cos(a)*l;
  X.plamen.dej(X1,y+q*(.12+.09*sin(f+j)),Z1,q*1.24,q*(1.55+.25*cos(f+j)),1,fp?0:-.87,fp?C.yaw:0,.24*sin(f+j),c,.54*u);
  const Y=y+q*(.46+.33*sin(f+j*2.6));
  X.jisk.usek(X1,Y,Z1,X1+sin(a)*.14,Y+.12,Z1+cos(a)*.14,.023,'#ffce54',u);
 }
 X.usk.usek(x,y,z,x-sin(a)*min(.93,p*6),y-.03,z-cos(a)*min(.93,p*6),.21+q*.17,c,.36*u);
 zare.dej(x,y,z,q*1.4,f,14,c,.21*u,1);
 sv.dej(x,z,3.8,c,.26*u);
}
const paleta={sip:'#77e9db',harp:'#ffc568',lebka:'#90ff77',moucha:'#c6ec3a',led:'#6ddcff',koule:'#da82ff',pila:'#ff7a29',zebro:'#ffdfb5',flaska:'#aaff27',paprsek:'#a3ecff',kosa:'#ff2554',vlna:'#c494ff'};
export function ocas(b,p,t,X,zare){
 const c=paleta[b.typ];if(!c||!b.w)return;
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
