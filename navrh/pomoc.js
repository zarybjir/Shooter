// Drobná matematika společná pro všechny moduly.
export const{abs,sin,cos,atan2,hypot,PI,min,max,exp,floor,round}=Math;
// čte Math.random až při volání, aby ji seminko.js mohl pro náhodu světa vyměnit
export const R=()=>Math.random();
// měřítko síly podle pořadí vlny (0 = první): výdrž nepřátel a bossů, lopata a zařízení, relikvie, speciální útoky, zranění hrdiny
// Tempo boje: méně, ale odolnějších nepřátel a pomalejší pohyb, aby šlo stát a bojovat, ne jen utíkat. Všechno je tady na jednom místě.
// cena = kolikrát dražší je nepřítel v rozpočtu místnosti a vlny; o totéž víc dá zkušeností a mincí, takže odměna za běh zůstává.
// postoj = kdo se zastaví, dává víc ran a rychleji se mu vrací výdrž (hra.js, vydrz.js).
export const TEMPO={hrdina:.88,nepr:.82,cena:1.5,strop:.68,hp:1.42,predzvest:1.6,postoj:{za:.45,sila:1.25,vydrz:1.7}};
// Do konce běžného běhu (18) roste síla kubicky. V hlubinách zrychluje s každým patrem (hl_): hrdina tam sílí asi o třetinu za patro a při stálém růstu neměl sestup konec.
// První patro navíc přidá 40 % životů a 30 % zranění, páté už dvakrát tolik co první.
const KON=18,r0=v=>1+.4*v+.18*v*v+.0095*v*v*v,hl_=(v,z)=>{const d=Math.max(0,v-KON);return d+d*d/z};
export const rust=v=>v<=KON?r0(v):r0(KON)*1.05**hl_(v,110);
// Relikvie za mrtvými v hlubinách zaostávají (o pětinu za patro), jinak by se čas síně nikdy neprodloužil.
// Zranění má od druhého patra přirážku (q > 5): první patro zůstává mírné, ale první výhra nemá přijít hned v prvním běhu.
// pořadí vlny pro počty nepřátel, rychlosti a souběh útoků: ty už za koncem běhu nerostou
export const tlak_=v=>Math.min(v,17);
export const mira=(k,v)=>k=='spec'?1.5*(1+.03*v):k=='rana'?(q=>(1+.16*q+.044*q*q+(q>5?.12*(q-5)+.01*(q-5)**2:0))*1.04**hl_(v,60))(Math.min(v,KON)):({hp:1+.022*Math.min(v,KON),boss:.95*(1+.035*Math.min(v,KON)),lop:1.7,rel:1.5*.965**Math.max(0,v-KON)}[k])*rust(v);
// násobek zranění v souboji s bossem, srovnává je na jejich patře (měřeno: node nastroje/turnaj.js plan=bossove)
export const BOSS_U={kat:.55,loutk:.65,mernik:.5,marg:.55,opat:.65,prvni:.7,sbor:.85,bvdo:.8,brez:1,novo:1.6,provaz:1.7,hrobar:1.5};
export const cl=(v,a,b)=>v<a?a:v>b?b:v,uh=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,los=a=>a[R()*a.length|0],D=(a,b)=>hypot(a.x-b.x,a.z-b.z),mich=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// náhodný výběr podle vah {klíč: váha}
export const vaha=o=>{let s=0;for(const k in o)s+=o[k];s*=R();for(const k in o)if((s-=o[k])<0)return k;return Object.keys(o)[0]};
