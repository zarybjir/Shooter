// Druhá zbraň v brašně: h.zbr[0] je v ruce, h.zbr[1] schovaná. Schovaná nestřílí, nepřebíjí se a její duše neplatí, pamatuje si zásobník i nabití.
// Prohození trvá VYM, zbraň se vymění uprostřed, když je ruka dole. Zruší přebíjení, prázdná zbraň se po vytažení začne nabíjet.
import{ruch}from'./zvuk.js';
export const VYM=.36;const ZA=.17;
// slabší z obou nezaostane o víc než jeden stupeň, jinak by se vylepšení dělila na půl a druhá zbraň by se nevyplatila
export const dorovnej=zbr=>{if(zbr.length<2)return;const[a,b]=zbr;for(const d of['ur','u2']){a[d]=Math.max(a[d],b[d]-1);b[d]=Math.max(b[d],a[d]-1)}};
export function brasna(C){
const muze=()=>{const G=C.G,h=G.h;return h.zbr.length>1&&!(h.vym>0)&&h.hp>0&&!G.dvur};
function prohod(){const h=C.G.h;C.G.vymN=(C.G.vymN||0)+1;h.zbr.reverse();C.prepocti();const w=h.zbr[0];w.pre=w.nab<=0?w.s.pre:0;h.tah=0;w.pro=C.G.t+1.2/* první rána do vteřiny projde krytem (kryt.js) */}
// dt s, chce = tlačítko prohození
function krok(dt,chce){const h=C.G.h;if(chce){if(muze()){h.vym=VYM;h.vymH=0;h.tah=0;h.zbr[0].pre=0;ruch('vymena')}else if(h.zbr.length<2&&!C.G.dvur)C.ui.vzal('No second weapon in the bag')}
 if(!(h.vym>0))return;h.vym-=dt;if(!h.vymH&&h.vym<=VYM-ZA){h.vymH=1;prohod()}}
return{krok,muze,prohod,VYM}}
// průběh výměny pro pózu: 0 nic, 1 zbraň úplně dole
export const dole=h=>{if(!(h.vym>0))return 0;const t=VYM-h.vym,q=t<ZA?t/ZA:1-(t-ZA)/(VYM-ZA);return q*q*(3-2*q)};
