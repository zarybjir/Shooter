// Vypíše tvar stromu dovedností (navrh/stromTvar.js) v podobě, kterou čte strom_malba.c.
// node nastroje/strom_data.mjs > strom.txt
import{POZ,HRANY,ZEM,SIR,VYS}from'../navrh/stromTvar.js';
console.log(SIR,VYS,ZEM,POZ.length,HRANY.length);
for(const p of POZ)console.log(p.join(' '));
for(const h of HRANY)console.log(h.od,h.k,h.p.flat().map(v=>v.toFixed(2)).join(' '),h.r0,h.r1);
