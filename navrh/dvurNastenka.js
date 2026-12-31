// Zdroj zakázek pro nástěnku na dvoře. Až bude hotové zakazky.js (tým Znovuhratelnost), stačí tenhle soubor nahradit řádkem: export{nabidka,prijmi,stav}from'./zakazky.js';
// nabidka() vrací až tři zakázky [{id,n název,p popis,o odměna}], prijmi(id) jednu vezme, stav() vrátí přijatou {id,n,p,o,hotovo,t postup} nebo null.
export const nabidka=()=>[],prijmi=()=>false,stav=()=>null;
