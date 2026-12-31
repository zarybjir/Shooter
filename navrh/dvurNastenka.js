// Nástěnka na dvoře: převádí zakázky ze zakazky.js do tvaru, který kreslí dvurUI.js. Dokud soubor chybí, je nástěnka prázdná.
let Z=null;import('./zakazky.js').then(m=>{Z=m}).catch(()=>{});
const L=()=>{try{return Z?.nabidka?.()||[]}catch{return[]}},pre=z=>({id:z.id,n:z.n,p:z.p||'',u:z.u||'',o:z.pam?`${z.pam.n}. ${z.pam.p}`:z.o||''});
// zakázky, které jde vzít; stav = ta přijatá, nebo null
export const nabidka=()=>L().filter(z=>!z.prijata).map(pre),stav=()=>{const z=L().find(z=>z.prijata);return z?pre(z):null},prijmi=id=>!!Z?.prijmi?.(id),zrus=()=>Z?.zrus?.();
export const popis=id=>{try{const z=id&&Z?.popis?.(id);return z?z.n:null}catch{return null}};
