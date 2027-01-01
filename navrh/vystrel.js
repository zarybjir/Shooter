import{knoty}from'./zivel.js';
import{T}from'./jadro.js';
import{vyska}from'./podzemi.js';
import{D}from'./castice.js';

const {min}=Math;
const delky=new Map;
export function usti(C,id,m,g){
 if(id=="svice")knoty(C,m);if(!delky.has(id)){
  if(!g.boundingBox)g.computeBoundingBox();
  // provaz vybíhá z objímky držadla, ne ze smyček pod ním
  delky.set(id,id=='bic'?-.13:Math.min(-.17,g.boundingBox.min.y));
 }
 const p=new T.Vector3(0,delky.get(id),id=='brok'?.03:id=='puska'?.025:0).applyMatrix4(m);
 if(C.fp)p.y-=vyska(p.z);
 else p.y+=vyska(C.G.h.z)-vyska(p.z);
 C.usti={x:p.x,y:p.y,z:p.z,id,fp:C.fp};
 // nasycená čelist: z tlamy stoupají zelené duše, ať je silná salva poznat i shora
 if(id=='lebk'&&C.ef&&!C.G.mz){const w=C.zb(),t=C.G.t,pl=w.hlt>=3;if(pl&&!(w.sytT<=t&&t-w.sytT<.09)){const k=C.fp?.45:1,n=w.sytP?1:7;w.sytT=t;for(let i=0;i<n;i++)C.ef.p(D.duch,p.x+(Math.random()-.5)*.2*k,p.y+.1*k,p.z+(Math.random()-.5)*.2*k,(Math.random()-.5)*(n>1?3:.7)*k,(1.1+Math.random())*k,(Math.random()-.5)*(n>1?3:.7)*k,.55,.16*k,.3*k,'#6dff8e',.75,0,1,.3,0,.3)}w.sytP=pl?1:0}
}
// výstřel: při prvním snímku vypustí plamen a kouř (rukopis.js). Světlo na okolí je malé, teplé a trvá dva snímky; co nehoří, nesvítí vůbec.
const SVIT={brok:1,revo:.75,samo:.45,dvoj:.5,puska:1.2,mozd:.9,kadi:.6};
export function vyboj(C,f,p,X,zare,sv){
 const u=C.usti?.id===f.id&&C.usti.fp==C.fp?C.usti:f,k=(SVIT[f.id]||0)*(1+.35*(f.sil||0));
 if(!f.ef){f.ef=1;C.ruk.usti(f.w,u,f.u,f.sil||0)}
 /* dva snímky, slabé a před ústím: osvětlí dlažbu a nepřítele ve směru rány, ne zem pod hrdinou */if(k&&p<.2)sv.dej(u.x+Math.sin(f.u)*2.4,u.z+Math.cos(f.u)*2.4,2.6+1.2*k,'#ffdcae',k*(p<.1?.17:.1));
}
