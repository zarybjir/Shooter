// Co v běhu odvedlo práci: podíl zdraví, které nepřátelům vzala která zbraň, lopata, kouzla, duchové nebo okolí. Čte to obrazovka konce.
// Počítá se v podílech životů cíle a jeho ceny, jinak by pozdní patra s velkými životy přehlušila začátek. G.podil jsou obyčejná čísla, takže se ukládá s během.
import{ZB,EVO,EF,EVU,EVD,jmZ}from'./zbrane.js';import{rim}from'./obrazovky.js';
export function podil(C){return(e,d,o)=>{const G=C.G;if(G.zkus||e.klam||!(d>0))return;const s=C.strz||{},w=s.rw||s.w,k=o.lop?'lop':s.sbor||s.typ=='sbor'||s.typ=='obet'?'duch':w?'z:'+w.id:o.tik?'tik':'jine',P=G.podil||(G.podil={});P[k]=(P[k]||0)+Math.min(d,Math.max(0,e.hp))/e.max*(e.boss?14:e.elit?6:e.mala?1:3)}}
const JM={lop:'The shovel',duch:'Your spirits',tik:'Fire and plague',jine:'Spells, relics and blasts'};
// věta o tom, co běh táhlo; null, když není co říct
export function tahoun(G){const P=G.podil||{},l=Object.entries(P).sort((a,b)=>b[1]-a[1]),s=l.reduce((a,q)=>a+q[1],0);if(s<12)return null;const[k,v]=l[0],w=k.startsWith('z:')&&(G.h.zbr.find(z=>z.id==k.slice(2))||{id:k.slice(2)});return[w?jmZ(w):JM[k],Math.round(v/s*100)]}
// proměna, ke které chyběl kousek: [jméno zbraně, co chybělo]
export function skoro(G){let b=null,q=9;for(const w of G.h.zbr){if(w.evo)continue;const u=Math.max(0,EVU-w.ur),n=Math.max(0,EVD-(G.D[EVO[w.id].s]||0));if(u+n<q&&u+n<=2&&w.ur>=2){q=u+n;b=[w,[u?`level ${rim(EVU)}`:'',n?`${n==1?'one more':'two'} ${EF[EVO[w.id].s][0].replace('+','')} ${n==1?'soul':'souls'}`:''].filter(Boolean).join(' and ')]}}return b&&b[1]?[ZB[b[0].id].n,b[1]]:null}
