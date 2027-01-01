import{knoty}from'./zivel.js';
import{T}from'./jadro.js';
import{vyska}from'./podzemi.js';

const {min}=Math;
const delky=new Map;
export function usti(C,id,m,g){
 if(id=="svice")knoty(C,m);if(!delky.has(id)){
  if(!g.boundingBox)g.computeBoundingBox();
  delky.set(id,Math.min(-.17,g.boundingBox.min.y));
 }
 const p=new T.Vector3(0,delky.get(id),id=='brok'?.03:id=='puska'?.025:0).applyMatrix4(m);
 if(C.fp)p.y-=vyska(p.z);
 else p.y+=vyska(C.G.h.z)-vyska(p.z);
 C.usti={x:p.x,y:p.y,z:p.z,id,fp:C.fp};
}
// záblesk u ústí: při prvním snímku vypustí částice, světlo dožívá s ním
export function vyboj(C,f,p,X,zare,sv){
 const u=C.usti?.id===f.id&&C.usti.fp==C.fp?C.usti:f,c=f.c;
 if(!f.ef){f.ef=1;C.ruk.usti(f.w,u,f.u)}
 sv.dej(u.x,u.z,5*f.r,c,1.3*(1-p)**1.4);
}
