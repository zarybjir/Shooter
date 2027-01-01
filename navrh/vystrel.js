import{knoty}from'./zivel.js';
import{T}from'./jadro.js';
import{vyska}from'./podzemi.js';
import{D}from'./castice.js';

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
 // Okénko závěru sleduje skutečnou polohu zbraně i při náklonu.
 if(id=='samo'||id=='brok'||id=='puska'){
  p.set(0,delky.get(id)*.29,.025).applyMatrix4(m);
  p.y+=(C.fp?0:vyska(C.G.h.z))-vyska(p.z);
  C.usti.zaver=p;
 }
 // nasycená čelist: z tlamy stoupají zelené duše, ať je silná salva poznat i shora
 if(id=='lebk'&&C.ef&&!C.G.mz){const w=C.zb(),t=C.G.t,pl=w.hlt>=3;if(pl&&!(w.sytT<=t&&t-w.sytT<.09)){const k=C.fp?.45:1,n=w.sytP?1:7;w.sytT=t;for(let i=0;i<n;i++)C.ef.p(D.duch,p.x+(Math.random()-.5)*.2*k,p.y+.1*k,p.z+(Math.random()-.5)*.2*k,(Math.random()-.5)*(n>1?3:.7)*k,(1.1+Math.random())*k,(Math.random()-.5)*(n>1?3:.7)*k,.55,.16*k,.3*k,'#6dff8e',.75,0,1,.3,0,.3)}w.sytP=pl?1:0}
}
// záblesk u ústí: při prvním snímku vypustí částice, světlo dožívá s ním
export function vyboj(C,f,p,X,zare,sv){
 const u=C.usti?.id===f.id&&C.usti.fp==C.fp?C.usti:f,c=f.c;
 if(!f.ef){f.ef=1;C.ruk.usti(f.w,u,f.u)}
 const palna=f.id=='samo'||f.id=='revo'||f.id=='brok'||f.id=='puska';
 const jas=palna?(C.klidE?.78:1)*(f.id=='samo'?.86:1.12):1;
 sv.dej(u.x,u.z,5*f.r,c,1.3*jas*(1-p)**(palna?2.1:1.4));
}
