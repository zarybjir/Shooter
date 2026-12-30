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
// záblesk u ústí: při prvním snímku vypustí částice, světlo dožívá s ním
export function vyboj(C,f,p,X,zare,sv){
 const u=C.usti?.id===f.id&&C.usti.fp==C.fp?C.usti:f,c=f.c=='#bfe6ff'?'#ff9b37':f.c;
 if(!f.ef){f.ef=1;C.ef.usti(u,f.u,f.r,c,C.fp?C.pitch:0)}
 sv.dej(u.x,u.z,5*f.r,c,1.3*(1-p)**1.4);
}
// střela: žhavá hlava, ocas se láme šumem a mizí
export function stopa(C,b,c,X,zare){
 const l=b.m-b.t;if(!(l>=0)||b.zp)return;
 const v=hypot(b.vx,b.vz)||1,d=min(l*v,b.duch?4.2:3.6);
 const u=b.odpal&&l<.065&&C.usti?.id===b.w?.id&&C.usti.fp==C.fp?C.usti:null;
 const x=u?.x??b.x-b.vx/v*d,z=u?.z??b.z-b.vz/v*d,y=u?.y??b.y,r=(b.duch?.24:b.s?.ks>3?.1:.15)*(C.fp?.42:1);
 C.ef.st.usek(x,y,z,b.x+b.vx/v*.12,b.y,b.z+b.vz/v*.12,r*1.5,c,1,1);
 zare.dej(b.x,b.y,b.z,r*2.4,0,14,c,.5,1);
}
