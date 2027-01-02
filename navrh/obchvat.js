// Hrdina se nezasekává o rohy: překážky jsou po dlaždicích hranaté, i když živý plot nebo zídka vypadají oble. Když jde proti hraně a kousek stranou je volno,
// sám ji obejde a drží směr páčky. O dlouhou zeď se zastaví jako dřív, stranou ho nic netahá.
import{hypot,min}from'./pomoc.js';
const STR=[.45,.85,1.25,1.65],VPR=[.45,.95,1.45],P=.34;
export function obchvat(S){
/* stejně jako při chůzi: ani nízká hráz, přes kterou jde střílet, ani propast */const pl=(x,z)=>S.plna(Math.floor(x/2),Math.floor(z/2),1),volno=(x,z)=>{if(pl(x-P,z-P)||pl(x+P,z-P)||pl(x-P,z+P)||pl(x+P,z+P))return false;for(const o of S.blizko(x,z))if(!o.plo&&hypot(o.x-x,o.z-z)<o.r+P)return false;return true};
// o kolik stranou (se znaménkem) je průchod, nebo 0
function strana(h,mx,mz){const l=h.obS||1;for(const q of STR)for(const s of[l,-l]){const x=h.x+mz*q*s,z=h.z-mx*q*s;if(volno(h.x+mz*q*s*.5,h.z-mx*q*s*.5)&&volno(x,z)&&VPR.every(v=>volno(x+mx*v,z+mz*v)))return q*s}return 0}
// px, pz = místo před krokem, v = rychlost chůze, m = jak moc je páčka vychýlená
return(h,px,pz,mx,mz,v,m,dt)=>{const l=hypot(mx,mz);if(l<.3)return;mx/=l;mz/=l;const d=((h.x-px)*mx+(h.z-pz)*mz)/dt;if(d>v*m*.55){if(h.obT>0)h.obT-=dt;else h.obS=0;return}
 const q=strana(h,mx,mz);if(!q)return;h.obS=q>0?1:-1;h.obT=.3;const k=min(Math.abs(q)+.05,v*m*.85*dt);h.x+=mz*k*h.obS;h.z-=mx*k*h.obS;S.srazka(h,.38)}}
