// Paměť stisků: žádný krátký stisk se nesmí ztratit. Co hráč zmáčkne při zastavení obrazu po ráně nebo těsně před koncem čekání (kouzlo, havran, prohození),
// provede se hned, jak to jde. Na co se čeká déle, to se ozve a ukazatel se zachvěje, ať je poznat, že stisk dorazil. Úskok, lopatu a sekundární útok drží h.bk, h.bs a h.bp v hra.js.
import{ruch}from'./zvuk.js';import{kouzla}from'./talenty.js';
const DRZ=.35,STR=.22,JED=['mag','mag2','havran','vym'];
export function pametStisku(C){const p={};let strB=false;
// za jak dlouho půjde akce provést; 0 = hned
const ceka=(k,h)=>{const G=C.G;if(k=='vym')return Math.max(0,h.vym||0);if(k=='havran')return C.sy.ma()||!G.vr?0:C.ha.volny?.()===false?9:Math.max(0,G.vr.cd);const V=kouzla(G)[k=='mag2'?1:0];return V?Math.max(0,h.mg[V.b]||0):0};
const nema=k=>{if(!C.sim){ruch('prazdno');C.ui.nema?.(k)}};
function krok(I,dt,h){const G=C.G,stoj=G.stop>0,J={...I};
 // střelba: klepnutí těsně před koncem prodlevy nebo přebíjení platí
 if(I.str&&!strB)h.bf=STR;else if(h.bf>0&&!stoj)h.bf-=dt;strB=!!I.str;
 if(I.spec&&G.boj&&!G.boj.kon&&!G.dvur&&C.zb().zar<C.zarC()-.01)nema('spec');
 for(const k of JED){if(I[k])p[k]=DRZ;J[k]=0;if(!(p[k]>0)||stoj)continue;const t=ceka(k,h);if(t<=.001){J[k]=1;p[k]=0}else if(t>p[k]){if(p[k]==DRZ&&G.boj)nema(k);p[k]=0}else p[k]-=dt}
 return J}
return{krok,smaz(){for(const k of JED)p[k]=0;strB=false}}}
