// Podmínky, které mění pravidla. ZNAM = znamení, hráč si je bere dobrovolně na celý běh za víc kostí. ZMENY = zvláštní podmínky jedné místnosti nebo vlny.
// m = násobky a příznaky: hp, dm, v, n, mince, xp, lec, zar, sil, boss, kouz, usk, srd se násobí; straz a sn se sčítají; ostatní jsou příznaky.
export const ZNAM={
rychli:['Swift dead','Enemies move 12% faster.',1,{v:1.12}],
bida:['Poor land','40% fewer coins.',1,{mince:.6}],
mrak:['Long night','Darkness closes in during every fight.',1,{mlha:1}],
brasna:['Torn satchel','Carries four kinds of souls instead of six.',1,{bras:4}],
kuze:['Thick hide','Enemies have 30% more health.',2,{hp:1.3}],
zuby:['Sharp teeth','Enemies deal 30% more damage.',2,{dm:1.3}],
neklid:['Restless graves','25% more enemies.',2,{n:1.25}],
strazci:['Watchful lords','One more guardian in every guarded fight.',2,{straz:1}],
sucho:['Dry wells','Healing is halved.',2,{lec:.5}],
nohy:['Heavy feet','Stamina for one dodge fewer.',2,{sn:-1}],
ticho:['Muffled prayers','Spells take 60% longer to return.',2,{kouz:1.6}],
pani:['Crowned dead','Bosses have 50% more health and start enraged.',3,{boss:1.5,zur:1}]};
export const ZNAM1=['rychli','bida','mrak','brasna','kuze','zuby'];
export const ZMENY={
krev:{n:'Blood moon',p:'Enemies are 20% faster. 60% more experience.',m:{v:1.2,xp:1.6,krev:1}},
mlha:{n:'Dense fog',p:'Darkness closes in. Twice as many coins.',m:{mlha:1,mince:2}},
dav:{n:'Swarm',p:'60% more enemies with 30% less health.',m:{n:1.6,hp:.7}},
lov:{n:'Hunted',p:'A guardian joins the fight and leaves a chest.',m:{straz:1}},
tich:{n:'Silence',p:'Spells are silenced. Secondary attacks charge twice as fast.',m:{tich:1,zar:2}},
ruce:{n:'Hungry ground',p:'Hands reach out sooner when you stand still. Half again as much experience.',m:{ruce:1,xp:1.5}},
sklo:{n:'Thin veil',p:'Everyone deals 40% more damage.',m:{dm:1.4,sil:1.4}},
mraz:{n:'Deep frost',p:'Enemies are 15% slower. Stamina returns half as fast.',m:{v:.85,usk:.5}},
hody:{n:'Funeral feast',p:'Enemies have 25% more health and drop far more hearts.',m:{hp:1.25,srd:4}}};
import{SVICE}from'./svice.js';
const NAS=['hp','dm','v','n','mince','xp','lec','zar','sil','boss','kouz','usk','srd','klid','cena','ry'],SOU=['straz','sn','vyb'];
// výsledné násobky pro běžící souboj
export function slozMn(G){const o={};for(const k of NAS)o[k]=1;for(const k of SOU)o[k]=0;const dej=m=>{for(const k in m)if(NAS.includes(k))o[k]*=m[k];else if(SOU.includes(k))o[k]+=m[k];else o[k]=k=='bras'?Math.min(o[k]||9,m[k]):m[k]};for(let i=0;i<(G.svic||0);i++)dej(SVICE[i][1]);for(const k of G.znam||[])if(ZNAM[k])dej(ZNAM[k][3]);if(G.zmena&&ZMENY[G.zmena])dej(ZMENY[G.zmena].m);// budík: každá síň vyčištěná navíc probudí mrtvé i to, co hlídají (sestup.js)
if(G.bud)dej({hp:1+.045*G.bud,dm:1+.02*G.bud,mince:1+.2*G.bud,xp:1+.08*G.bud});// hlubiny: mrtvých nepřibývá, ale útočí čím dál častěji (strop po deseti patrech), jinak síla ran sama běh neukončí
if(G.hlub>1){const q=Math.min(10,G.hlub-1);dej({ry:1+.07*q,v:1+.02*q})}for(const m of[G.mnP,G.mnK])if(m)dej(m);return G.mn=o}
export const vahaZ=l=>l.reduce((s,k)=>s+(ZNAM[k]?.[2]||0),0);
