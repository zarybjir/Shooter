// Úchop zbraní: pro každou zbraň a ruku posun dlaně a ohyb kloubů, až se kůže dotkne povrchu. Čísla počítá nastroje/uchopy.js ze skutečné sítě zbraně,
// ručně je neupravuj. o = posun dlaně [k předmětu, k prstům], f = čtyři prsty [kořen, střed, špička], p = palec [kořen, špička] ve stupních, u = ukazovák na spoušti.
import{UCHOPY}from'./uchopy_data.js';
export{UCHOPY};
const{sin,cos,PI}=Math,ST=PI/180;
// délky článků v soustavě ruky (ukazovák až malík), kořeny prstů a palec
// VR = velikost ruky: kosti, dlaň (hrobnik.js) i dosednutí (kostra.js) se zvětšují stejně, po změně přepočítej úchopy
export const VR=1.12,vr_=a=>a.map(x=>x*VR),CL=[[.047,.028,.024],[.052,.032,.025],[.048,.030,.025],[.038,.021,.021]].map(vr_),KOR=i=>vr_([-.0335,-.0106-i*.0238,.004]),PAL=[[-.02,-.016,-.05],[.0,.006,-.035]].map(vr_),PALD=vr_([.037,.031]);
// sklon prstů podél zbraně: ukazovák ke spoušti dolů, ostatní se ke špičkám sbíhají
const SKL=(i,u)=>u&&i==0?[-.03,-.1,-.12]:[-.06*(i-1.5)*-1,-.1*(i-1.5)*-1,-.12*(i-1.5)*-1];
export const VOLNA={o:[0,0],f:[[22,38,24],[26,42,26],[30,44,28],[34,46,30]],p:[62,34]};
// klouby prstu: kořen, dva klouby, špička; úhel se měří v rovině kolmé na zbraň od směru prstů k dlani
export function klouby(i,a,u=0){const p=[KOR(i)],s=SKL(i,u);let t=0;for(let j=0;j<3;j++){t+=a[j]*ST;const q=p[j],l=CL[i][j],k=cos(Math.atan(s[j]));p.push([q[0]+sin(t)*l*k,q[1]+s[j]*l*k,q[2]+cos(t)*l*k])}return p}
// palec u rukojeti leží po boku krku pažby dopředu, jinak zbraň obemkne z druhé strany
const PALS=[[-.021,-.018,-.052],[-.0265,.009,-.032]].map(vr_);
export function palec(a,le=0,bok=0){const P=bok?PALS:PAL,p=[...P],s=bok?.42:le?.06:.1;let q=P[1];for(let j=0;j<2;j++){const t=a[j]*ST,l=PALD[j],k=cos(Math.atan(s));q=[q[0]+sin(t)*l*k,q[1]+s*l*k,q[2]+cos(t)*l*k];p.push(q)}return p}
