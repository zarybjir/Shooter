import{knoty}from'./zivel.js';
import{T}from'./jadro.js';
import{vyska}from'./podzemi.js';

const {sin,cos,hypot,min,max}=Math;
const delky=new Map;
export function usti(C,id,m,g){
 if(id=="svice")knoty(C,m);if(!delky.has(id)){
  if(!g.boundingBox)g.computeBoundingBox();
  delky.set(id,Math.min(-.17,g.boundingBox.min.y));
 }
 const p=new T.Vector3(0,delky.get(id),id=='brok'?.03:0).applyMatrix4(m);
 if(C.fp)p.y-=vyska(p.z);
 else p.y+=vyska(C.G.h.z)-vyska(p.z);
 C.usti={x:p.x,y:p.y,z:p.z,id,fp:C.fp};
}
export function vyboj(C,f,p,X,zare,sv){
 const fp=C.fp,u=C.usti?.id===f.id&&C.usti.fp==fp?C.usti:f,{x,y,z}=u;
 const bar=f.c=='#bfe6ff'?'#ff9b37':f.c,k=(1-p)**1.4,q=(fp?.41:.94)*f.r*k,a=f.u;
 const smer=(l,b,r,c,o)=>X.usk.usek(x,y,z,x+sin(a+b)*l,y+(fp?C.pitch:0)*l,z+cos(a+b)*l,r,c,o);
 smer(2.4*q,0,.39*q,bar,.86);
 smer(1.7*q,0,.16*q,'#ffffdc',1);
 for(let i=0;i<8;i++){
  const b=i*.7854+p*.42,r=q*(i%2?.54:1),d=.35+p;
  X.usk.usek(x,y,z,x+cos(a)*cos(b)*r+sin(a)*d,y+sin(b)*r,z-sin(a)*cos(b)*r+cos(a)*d,.086*q,bar,k);
 }
 zare.dej(x,y,z,3.1*q,p,14,bar,.68*k,1);
 zare.dej(x,y,z,1.8*q,a+p*2,9,'#fffae2',1,1);
 sv.dej(x,z,5*f.r,bar,1.2*k);
}
export function stopa(C,b,c,X,zare){
 const l=b.m-b.t;if(!(l>=0)||b.zp)return;
 const v=hypot(b.vx,b.vz)||1,d=min(l*v,b.duch?4.7:3.3);
 const u=b.odpal&&l<.065&&C.usti?.id===b.w?.id&&C.usti.fp==C.fp?C.usti:null;
 const x=u?.x??b.x-b.vx/v*d,z=u?.z??b.z-b.vz/v*d,y=u?.y??b.y;
 const r=b.duch?.21:b.s?.ks>3?.058:.105;
 X.usk.usek(x,y,z,b.x,b.y,b.z,r*1.7,c,.65);
 X.jisk.usek(x,y,z,b.x,b.y,b.z,r*.34,'#fffada',.96);
 zare.dej(b.x,b.y,b.z,r*7,0,14,c,.85,1);
 if(b.duch)zare.dej(b.x,b.y,b.z,.65,l*9,9,c,1,1);
}
