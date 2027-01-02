// Síň trofejí: co se pamatuje o pohřbených bossech (ul.tro), rozmístění podstavců na dvoře, ukázka nové trofeje a texty u podstavců. Modely jsou v trofejeModely.js, věty v hlasy.js.
import{ul,uloz}from'./ulozeni.js';import{ZB,EVO}from'./zbrane.js';import{OSOBY}from'./farnost.js';import{TROFEJE,PRAZDNE,BEZ_JMENA}from'./hlasy.js';import{RP,UH}from'./trofejeModely.js';import{MIRY_SV}from'./modelyMiry.js';import{sin,cos,atan2}from'./pomoc.js';
// pořadí zleva doprava; poslední místo nemá štítek a patří tajným bossům
export const PORT=['brez','bvdo','kat','potap','prvni','novo','mernik','loutk','marg','zvoboss','sbor','opat'],TAJNI=['provaz','hrobar'];
const klic=k=>k=='zenich'||k=='nevesta'?'novo':k;
// střed síně na dvoře a místa podstavců: [x, z, natočení, klíč]; stojí v oblouku a koukají doprostřed před síň
export const SIN_S=[3.4,-12.6];
export const MISTA_T=[...PORT,'x'].map((k,i)=>{const u=UH(i),r=RP(i),x=sin(u)*r,z=-cos(u)*r;return{k,x:SIN_S[0]+x,z:SIN_S[1]+z,a:atan2(-x,3.4-z),vy:i%2?1.52:1}});
// co na místě leží: seznam klíčů, u tajného místa nula až dva
export const lezi=k=>(k=='x'?TAJNI:[k]).filter(q=>ul.tro?.[q]?.n>0);
// zápis po pohřbení bosse: počet, nejlepší čas souboje a zbraň, kterou padl naposled
export function zapisTr(G,e){if(G.zkus||G.dvur)return;const k=klic(e.k);if(!TROFEJE[k])return;const o=(ul.tro||(ul.tro={}))[k]||(ul.tro[k]={n:0}),w=G.h.zbr[0],od=e.tB??e.druh?.tB;o.n++;if(od!=null){const t=Math.max(1,Math.round(G.cas-od));if(!o.t||t<o.t)o.t=t}if(w){o.z=w.id;o.ev=w.evo?1:0}uloz()}
// trofeje, které hráč na dvoře ještě neviděl
export const nove=()=>[...PORT,...TAJNI].filter(k=>ul.tro?.[k]?.n>0&&!ul.tro[k].uk);
export const ukazane=k=>{if(ul.tro?.[k]){ul.tro[k].uk=1;uloz()}};
export const mistoT=k=>MISTA_T.find(m=>m.k==(TAJNI.includes(k)?'x':k));
const vyskaT=k=>MIRY_SV['trofej_'+k]?.v||1;
// záběr na podstavec: kamera stojí uvnitř síně kousek před ním
// výška desky podstavce
export const deska=m=>.14+.72*m.vy;
const pred=(m,d,y)=>[m.x+sin(m.a)*d,y,m.z+cos(m.a)*d];
export const zaberT=m=>{const v=deska(m),h=vyskaT(lezi(m.k)[0]||'brez'),za=m.vy>1,b=za?.08:.55/* vzadu se dívá rovně mezi předními podstavci */,p=pred(m,2.3+h*.95,0);return{x:m.x,z:m.z,kam:[p[0]-m.x+b*cos(m.a),v+.5+h*.45+(za?.6:0),p[2]-m.z-b*sin(m.a)],cil:[0,v+.16+h*.42,0],f:36}};
// krátká scéna s novými trofejemi: každá má jeden záběr, první je delší (příchod k síni)
export const scenaT=l=>l.map((k,i)=>{const m=mistoT(k),v=deska(m),h=vyskaT(k),a=pred(m,i?3.9:5.4,v+(i?1.1:1.6)),b=pred(m,2.5+h*.9,v+.45+h*.35);return{d:i?3.2:4.4,kam:a,kam2:b,cil:[m.x,v+.25,m.z],cil2:[m.x,v+h*.36,m.z],t:`<b>${TROFEJE[k].n}</b> ${TROFEJE[k].uk}`,h:0,trof:k}});
const cas=t=>`${t/60|0}:${String(t%60).padStart(2,'0')}`,krat=n=>n==1?'once':n==2?'twice':n+' times';
// obsah okna u podstavce: nadpis, údaje a věta; kdo mluví, se střídá
let st=0;
export function popisT(k){const l=lezi(k);if(!l.length)return{kdo:k=='x'?'A stand without a plate':'An empty stand',vety:[k=='x'?BEZ_JMENA:PRAZDNE[(st++)%PRAZDNE.length]]};st++;
 return{kusy:l.map((q,i)=>{const o=ul.tro[q],T=TROFEJE[q],nell=!ul.mat.konec2&&(st+i)%2==1,z=o.z&&ZB[o.z]&&(o.ev?EVO[o.z]?.n:ZB[o.z].n);return{kdo:OSOBY[q][0],vec:T.n,udaje:[`${q=="prvni"?"Met":"Buried"} ${krat(o.n)}`,o.t?`Fastest in ${cas(o.t)}`:null,z?`Last with the ${z}`:null].filter(Boolean),rekl:nell?'nell':'smrt',t:nell?T.nell:T.smrt}})}}
