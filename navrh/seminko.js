// Semínko běhu: náhoda světa (mapy, odměny, nabídky, setkání, bossové, kletby) je oddělená od náhody souboje.
// svet(klic,f) spustí f s vlastní řadou náhodných čísel odvozenou ze semínka a klíče. Stejné semínko a stejný klíč dají vždy totéž, ať se mezitím stalo cokoli.
// Kdo potřebuje náhodu světa, musí číst Math.random až při volání (R z pomoc.js to dělá), ne si ji uložit při načtení.
import{kostka}from'./ulozeni.js';
const puv=Math.random,ZN='0123456789ABCDEFGHJKMNPQRSTVWXYZ';let sem=1,poc={};
const otisk=t=>{let h=2166136261;for(const c of String(t)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822519);return(h^h>>>13)>>>0};
export const nove=()=>puv()*4294967296>>>0;
export function nastav(s){sem=s>>>0;poc={}}
export function svet(klic,f){const z=Math.random;Math.random=kostka(otisk(sem+':'+klic));try{return f()}finally{Math.random=z}}
// totéž pro věci, které přicházejí po řadě a nemají vlastní místo
export const svetN=(druh,f)=>svet(druh+'#'+(poc[druh]=(poc[druh]||0)+1),f);
// čítače řad: pro uložení rozehraného běhu
export const citace=v=>v?void(poc={...v}):{...poc};
// zápis pro lidi: sedm znaků s pomlčkou, bez I, L, O a U
export const text=s=>{let t='',n=s>>>0;for(let i=0;i<7;i++){t=ZN[n%32]+t;n=Math.floor(n/32)}return t.slice(0,4)+'-'+t.slice(4)};
// slova, na která podzemí slyší: přijde na ně ten, kdo dával pozor na příběh
export const SLOVA={KNOCK:['klepani','Something knocks back.'],NELL:['nell','She left you something for the way.'],DEATH:['smrt','It is already waiting.'],DIGGER:['kopac','The ground remembers you.'],SILENCE:['ticho','No bell tonight.'],MORNING:['rano','It was a long night.']};
export function cti(t){const q=String(t||'').toUpperCase().replace(/[^0-9A-Z]/g,'');if(!q)return null;if(SLOVA[q])return{sem:otisk(q),slovo:q};const z=q.replace(/O/g,'0').replace(/[IL]/g,'1');if(z.length==7&&[...z].every(c=>ZN.includes(c))){let n=0;for(const c of z)n=n*32+ZN.indexOf(c);if(n<4294967296)return{sem:n>>>0}}return{sem:otisk(q)}}
