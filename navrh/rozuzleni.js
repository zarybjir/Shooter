// Nikdo nesmí zůstat viset: odstup od zdí při chůzi a postupné rozuzlení, když nepřítel chce jít a nehýbe se.
// Po půl vteřině zkusí volnou stranu, pak přeskočí nízkou hráz nebo se protáhne, nakonec se přesune mimo záběr, v záběru zapadne do země a vstane blíž.
import{sin,cos,atan2,hypot,PI,min,max,R,D}from'./pomoc.js';import{ruch}from'./zvuk.js';
const TEZCI=new Set(['reznik','rakvar','zvonik','mimik','jezdec','bezhl','svicnik','topic']);
export function rozuzleni(C,{CE,CH,zdR}){
// místo na cestě k hrdinovi: dojde se odtud, není v předmětu ani u zdi. dal = [nejblíž, nejdál] od hrdiny
function misto(od,do_){const G=C.G,h=G.h,S=C.S;let w=null,q=1e9;for(let i=0;i<60;i++){const a=R()*6.283,l=od+R()*(do_-od),x=h.x+sin(a)*l,z=h.z+cos(a)*l;if(S.dl(x/2|0,z/2|0)!=1)continue;const f=CE.hod(x,z);if(f<0||f>l*2.6+8||S.blizko(x,z).some(o=>!o.plo&&hypot(o.x-x,o.z-z)<o.r+.9))continue;const o=CE.odZdi(x,z,1.1),s=f*.3+hypot(o[0],o[1])*8+R()*3;if(s<q){q=s;w=[x,z]}}return w}
// vidí na něj kamera? shora je záběr asi 17 × 12 jednotek na každou stranu
const vidno=(x,z)=>{const h=C.G.h;return Math.abs(x-h.x)<17&&Math.abs(z-h.z)<12};
function presun(e){const G=C.G,v=vidno(e.x,e.z),q=v?misto(6,11):misto(17,24)||misto(12,17);e.uN=0;e.uT=0;e.beP=G.t;if(!q)return;const ticho=!v&&!vidno(q[0],q[1]);
 if(!ticho){/* zapadne a vstane po niti */if(!C.sim){C.kour(e.x,.4,e.z,8,.8,['#4a3c2e','#2a221a'],5);C.fx({k:'blesk',x:e.x,z:e.z,x2:q[0],z2:q[1],t:.25,m:.25,c:'#c8a8ff'})}ruch('nit',e);e.sn0=1;e.sn=.75;e.t=.3}
 e.x=q[0];e.z=q[1];e.vx=e.vz=e.kx=e.kz=0;e.cx=e.gx=null;e.tv=0;e.dbx=null;e.a=atan2(G.h.x-e.x,G.h.z-e.z);G.presN=(G.presN||0)+1}
// volá se po rozhodnutí, když nepřítel jde (stav jde)
function krok(e,dt,d,sm){const G=C.G,S=C.S,h=G.h;if(dt<=0)return;const ch=hypot(e.wx,e.wz);
 // skutečný pohyb od minulého kroku
 const px=e.upx??e.x,pz=e.upz??e.z,sk=hypot(e.x-px,e.z-pz)/dt;e.upx=e.x;e.upz=e.z;if(sk>40)return;
 if(ch>1.1&&sk<ch*.28&&!(e.pli&&sk>.3))e.uT=(e.uT||0)+dt;else e.uT=max(0,(e.uT||0)-dt*1.5);
 const f=CE.hod(e.x,e.z);
 // postup po cestě: kdo jde a nejbližší vzdálenost se nemění, motá se v koutě
 if(d<4||hypot(e.x-(e.koX??-99),e.z-(e.koZ??0))>2.6||f>=0&&f<(e.bes??1e9)-1.5){e.bes=f<0?1e9:f;e.koX=e.x;e.koZ=e.z;e.beP=G.t;if(d<4||e.uT<.05)e.uN=0}
 if(e.su||ch<1.1)e.beP=max(e.beP||0,G.t-2);const bez=G.t-(e.beP??(e.beP=G.t));
 if(f<0&&!e.su&&d>4&&C.G.h.sk<=0)e.neT=(e.neT||0)+dt;else e.neT=0;
 if(e.uT>.5&&!(e.obj>G.t)){e.uT=0;/* fronta za jiným nepřítelem není zaseknutí, jen ho obejde */if(!G.foes.some(f=>f!=e&&!f.dead&&!(f.sn>0)&&D(f,e)<e.r+f.r+.8&&cos(atan2(f.x-e.x,f.z-e.z)-sm)>.3))e.uN=(e.uN||0)+1;let w=null,q=1e9;for(let i=0;i<8;i++){const b=sm+i*PI/4,x=e.x+sin(b)*1.7,z=e.z+cos(b)*1.7;if(!CE.volno(e.x,e.z,x,z,.42))continue;const v=CE.hod(x,z),s=(v<0?60:v)+R()*3+(i?0:4);if(s<q){q=s;w=b}}
  if(e.uN>1&&!TEZCI.has(e.k)&&CH.preskoc(e,sm,max(d,3)))return;if(e.uN>1)e.uzk=G.t+.9;if(w!=null){e.oa=w;e.obj=G.t+.5}}
 if(e.uN>3||bez>4.5||e.neT>2.2){if(f<0&&!TEZCI.has(e.k)&&e.neT>2.2&&!e.prZ&&(e.prZ=1,CH.preskoc(e,atan2(h.x-e.x,h.z-e.z),max(d,3))))return;if(G.zkus)(G.presD=G.presD||[]).push([e.k,e.uN>3?'nehýbe se':bez>4.5?'bez postupu':'bez cesty',e.x|0,e.z|0,'f'+f,'d'+(d|0),e.vi?'vidí':'',e.su?'přímo':'',S.dl(e.x/2|0,e.z/2|0),'h'+(h.x|0)+','+(h.z|0)+':'+S.dl(h.x/2|0,h.z/2|0)].join(' '));e.prZ=0;e.neT=0;presun(e);return}
 if(e.obj>G.t){const v=max(ch,e.v*.8);e.wx=sin(e.oa)*v;e.wz=cos(e.oa)*v;return}
 // při chůzi se drží kus od zdi, aby tělo neprocházelo modelem; v úzkém průchodu se obě strany vyruší
 if(ch>.3){const q=zdR(e)+.4,o=CE.odZdi(e.x,e.z,q);if(o[0]||o[1]){const k=min(2.6,ch);e.wx+=o[0]*k;e.wz+=o[1]*k}}}
return{krok,presun,misto}}
