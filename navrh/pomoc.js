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
// První patra navíc přidají kolem 30 % životů a 20 % zranění, od pátého rychle víc.
const KON=18,r0=v=>1+.4*v+.18*v*v+.0095*v*v*v,hl_=(v,z)=>{const d=Math.max(0,v-KON);return d+d*d/z};
export const rust=v=>v<=KON?r0(v):r0(KON)*1.04**hl_(v,70);
// Relikvie za mrtvými v hlubinách zaostávají (o pětinu za patro), jinak by se čas síně nikdy neprodloužil.
// Zranění hrdiny začíná pod jednou a roste strměji: první patro je mírné kvůli jedné zbrani na začátku a dražší výdrži, závěr běhu ne.
// pořadí vlny pro počty nepřátel, rychlosti a souběh útoků: ty už za koncem běhu nerostou
export const tlak_=v=>Math.min(v,17);
// První patro (v < 6) je mírné: souvislé patro má všechny houfy na místě od začátku a hrdina teprve sbírá výbavu.
export const mira=(k,v)=>k=='spec'?1.5*(1+.03*v):k=='rana'?(q=>1.13*(.82+.13*q+.044*q*q)*(q<6?.72+.047*q:1)*1.025**hl_(v,30))(Math.min(v,KON)):({hp:1+.022*Math.min(v,KON),boss:(v<6?.82:.95)*(1+.035*Math.min(v,KON)),lop:1.7,rel:1.5*.965**Math.max(0,v-KON)}[k])*rust(v);
// násobek zranění v souboji s bossem, srovnává je na jejich patře (měřeno: node nastroje/turnaj.js plan=zaklad, celé běhy; plan=bossove má slabší výbavu a souboje vycházejí delší)
export const BOSS_U={kat:.52,loutk:.52,mernik:.5,marg:.35,opat:.5,prvni:.6,sbor:.56,bvdo:.7,brez:.73,zvoboss:.43,novo:1.2,potap:.9,provaz:1.7,hrobar:1.5};
// podíl zdraví bosse v jeho síni: souboj má dvě fáze, celý má trvat 50 až 75 vteřin podle patra, měřeno robotem (v hlídce platí celé zdraví)
export const BOSS_H={brez:1.95,novo:1.10,potap:.74,bvdo:.67,loutk:.94,mernik:.72,kat:.74,sbor:.67,marg:.96,zvoboss:.60,opat:.50};
export const cl=(v,a,b)=>v<a?a:v>b?b:v,uh=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,los=a=>a[R()*a.length|0],D=(a,b)=>hypot(a.x-b.x,a.z-b.z),mich=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// náhodný výběr podle vah {klíč: váha}
export const vaha=o=>{let s=0;for(const k in o)s+=o[k];s*=R();for(const k in o)if((s-=o[k])<0)return k;return Object.keys(o)[0]};

// Síla jediné zbraně: nahrazuje to, co dřív přidávaly létající zbraně (na konci prvního patra asi polovinu). Roste s pořadím síně, protože i jich přibývalo.
export const RUKA=(v=0)=>1.32+.15*(1-Math.exp(-Math.min(v||0,18)/4));
// 1,37 snížené o 4 %: zbraně teď zabíjejí i střepinami a účinky stupňů (rady.js)
// přebití je kratší, není čím střílet mezitím
export const PREB=.95;
