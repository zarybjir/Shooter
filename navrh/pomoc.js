// Drobná matematika společná pro všechny moduly.
export const{abs,sin,cos,atan2,hypot,PI,min,max,exp,floor,round}=Math;
// čte Math.random až při volání, aby ji seminko.js mohl pro náhodu světa vyměnit
export const R=()=>Math.random();
// měřítko síly podle pořadí vlny (0 = první): výdrž nepřátel a bossů, lopata a zařízení, relikvie, speciální útoky, zranění hrdiny
// Tempo boje: méně, ale odolnějších nepřátel a pomalejší pohyb, aby šlo stát a bojovat, ne jen utíkat. Všechno je tady na jednom místě.
// cena = kolikrát dražší je nepřítel v rozpočtu místnosti a vlny; o totéž víc dá zkušeností a mincí, takže odměna za běh zůstává.
// postoj = kdo se zastaví, dává víc ran a rychleji se mu vrací výdrž (hra.js, vydrz.js).
export const TEMPO={hrdina:.88,nepr:.82,cena:1.5,strop:.68,hp:1.42,predzvest:1.6,postoj:{za:.45,sila:1.25,vydrz:1.7}};
const{sqrt}=Math;
// v hlubinách přibývá mrtvých pomaleji, než sílí, jinak by místnost nešla dohrát ani vykreslit
export const pocV=v=>v>18?18+(v-18)*.12:v;
export const rust=v=>1+.4*v+.18*v*v+.0095*v*v*v;
export const mira=(k,v)=>k=='spec'?1.5*(1+.03*v):k=='rana'?(v>18?10.68+1.5*sqrt(v-18):1+.16*v+.021*v*v):({hp:1,boss:.8,lop:1.7,rel:1.05}[k])*rust(v);
export const cl=(v,a,b)=>v<a?a:v>b?b:v,uh=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,los=a=>a[R()*a.length|0],D=(a,b)=>hypot(a.x-b.x,a.z-b.z),mich=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// náhodný výběr podle vah {klíč: váha}
export const vaha=o=>{let s=0;for(const k in o)s+=o[k];s*=R();for(const k in o)if((s-=o[k])<0)return k;return Object.keys(o)[0]};
