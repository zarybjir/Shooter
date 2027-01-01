// Která patra mají souvislý plán (plan.js). Ostatní staví kobka.js z místností.
import{krypty}from'./planKrypty.js';import{kat}from'./planKat.js';import{chr}from'./planChr.js';import{ves}from'./planVes.js';import{sul}from'./planSul.js';import{hut}from'./planHut.js';
// Katedrála (2:chr) a Huť (5:hut) ještě nejsou odladěné, do té doby mají místnosti z kobka.js. Zkouší se přes ?patra=vse.
const VSE=new URLSearchParams(globalThis.location?.search).get('patra')=='vse';
export const PLANY={0:krypty,1:kat,3:ves,4:sul,...(VSE?{2:chr,5:hut}:{})};
