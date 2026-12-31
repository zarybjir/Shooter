// Účinky stromu povolání: UM = schopnosti, KLIC = klíčové uzly, VAR = varianty kouzel. G.um[id] říká, co hrdina umí. Háčky se volají na stejných místech jako relikvie (viz spoj v hra.js).
import{mira,sin,cos,atan2,hypot,PI,min,max,R,los,D,uh,abs}from'./pomoc.js';import{ruch}from'./zvuk.js';
export const UM={
d_nab:'Dodging reloads a quarter of the magazine.',d_sil:'After a dodge, +30% damage for 2 s.',d_omr:'Dodging through an enemy stuns it.',d_led:'Dodging chills everyone nearby.',d_lec:'A perfect dodge heals 1 health.',d_zab:'Every 12 kills restore stamina for one dodge.',
l_vlna:'Shovel strikes send a shockwave along the ground.',l_kruh:'Every third strike hits all around you with double damage.',l_zar:'Each enemy struck with the shovel gives 3% charge.',l_lec:'Burying enemies heals 1 health each, up to 4.',l_zed:'Enemies knocked into walls are stunned.',l_hrob:'Marked spots take a single strike and always hold loot.',
k_vyb:'A tenth of kills explode.',k_leb:'One kill in twelve releases a homing skull.',k_ser:'Every 10 kills in a harvest add 4% damage, up to 24%.',k_kou:'Every 25 kills cut spell cooldowns by 3 s.',k_min:'Heavy enemies drop 2 extra coins.',
z_slab:'Enemies below a quarter health take 40% more damage.',z_prvni:'The first hit on an unhurt enemy deals double damage.',z_hori:'Burning enemies take 20% more damage.',z_jed:'Infected enemies take 20% more damage.',z_mraz:'Chilled and frozen enemies take 25% more damage.',z_zad:'Enemies hit from behind take 35% more damage.',
p_kruh:'Reloading releases a ring of shards.',p_ryc:'Reload 25% faster, 45% faster below half health.',
r_msta:'Taking damage gives +40% damage for 4 s.',r_zem:'Below 40% health you take 30% less damage.',r_vlna:'Taking damage knocks back and chills everyone nearby.',
s_stit:'A secondary attack grants a shield against one hit, at most every 12 s.',s_kou:'A secondary attack resets your spells, at most every 12 s.',s_omr:'A secondary attack stuns everyone nearby, at most every 6 s.',
a_ryc:'Floating weapons fire 25% faster.',a_stit:'Floating weapons block one shot every 5 s.',a_sta:'The relay bonus lasts twice as long and gives 6% charge.',a_mag:'All magazines are 30% larger.',a_kri:'Floating weapons crit 20% more often.',
b_beh:'After 2 s of constant movement, +20% fire rate.',
e_uro:'8% interest on your coins after each fight, up to 10.',e_sle:'One free reroll in every shop and level choice.',e_odm:'Rewards offer one more option.',
m_sil:'Spells are 30% stronger.',m_rez:'Casting a spell gives +20% damage for 4 s.'};
export const KLIC={
kl_zen:['Reaper','Enemies below 12% health die at once.'],kl_smrt:['Last rites','Once per floor, a lethal hit leaves you with 1 health and 3 s of invulnerability.'],kl_zeme:['Restless ground','Every 30th kill opens a pit under the crowd.'],
kl_obr:['Colossus','The shovel reaches 60% farther and always hits all around. Fire rate −25%.'],kl_brn:['Walking tomb','Each point of armor adds 2% damage.'],kl_lom:['Quarry','Walls and objects you break explode.'],
kl_cas:['Borrowed time','You deal double damage while time is slowed.'],kl_oko:['Deadeye','Critical hits deal 80% more, other hits 25% less.'],kl_beh:['Perpetual motion','Stamina for one more dodge, and it returns twice as fast.'],
kl_bou:['Storm front','Lightning strikes a nearby enemy every second.'],kl_pret:['Overflow','Secondary attacks cost half the charge.'],kl_zvon:['Great bell','Every eighth shot in hand rings out and stuns nearby enemies.'],
kl_tri:['Absolute zero','Frozen enemies shatter on death and freeze their neighbours.'],kl_poh:['Funeral march','Burning enemies take 35% more damage and pass the fire on when they die.'],kl_nos:['Carrier','Infected enemies pass the plague to two others on death.'],
kl_zla:['Golden bullets','+1% damage for every 4 coins you hold, up to 50%.'],kl_dlu:['Blood money','Missing coins can be paid with health, 1 for every 4.'],kl_zbr:['Arms dealer','One more weapon slot. Floating weapons are 20% stronger.'],
kl_sbo:['Full choir','Floating weapons deal 80% more damage, the weapon in hand 40% less.'],kl_zrc:['Mirror hall','Every floating weapon repeats its own secondary attack after yours, at a third of the strength.'],kl_dum:['Haunted house','One more weapon slot. Swapping weapons fires all of them at once.']};
// varianty kouzel: [popis, zkratka]
export const VAR={ozv:['The spell repeats after 0.8 s at half strength.'],sir:['Reaches 40% farther and hits two more targets.'],ohen:['Sets everything it hits on fire.'],led:['Chills everything it hits.'],leb:['Releases three skulls that hunt enemies.'],nab:['Also reloads all weapons.'],zar:['Also gives 20% charge.'],usk:['Also restores all stamina.'],stit:['Also grants a shield against one hit.'],lec:['Also heals 2 health.'],cas:['Also slows time for a second.'],hak:['Pulls nearby enemies toward you first.'],duch:['Floating weapons fire twice as fast for 5 s.'],ryc:['Cooldown is 4 s shorter.'],min:['Every target drops a coin.'],omr:['Stuns everything it hits for a second.']};
export function umeni(C){
const u=k=>C.G.um[k]||0,sl=()=>mira('rel',C.G.vi)*(1+C.stat('sila')/200),zive=(o,r)=>C.G.foes.filter(e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.klam&&D(e,o)<r+e.r),omr=(e,t)=>{if(e.dead||e.boss||e.k=='lihen'||e.k=='varhanik')return;e.st='omr';e.t=t;if(!['lebka','netopyr'].includes(e.k))e.y=0},led=(e,q)=>C.stavy(e,{e_mraz:q},1),
 leb=(x,z,n)=>{for(let i=0;i<n;i++){const a=R()*6.283;C.G.moje.push({typ:'lebka',x,z,y:1.2,vx:sin(a)*13,vz:cos(a)*13,d:3.4*sl(),r:.45,t:2,m:2,k:4,pr:0,od:0,nav:8,ret:0,bum:1.5,hit:new Map})}};
const Q={
uskok(){const G=C.G,h=G.h;if(u('d_nab')){const w=C.zb();w.nab=min(w.s.nab,w.nab+Math.ceil(w.s.nab*.25));if(w.nab>0)w.pre=0}if(u('d_sil'))h.uS=2;if(u('d_led'))for(const e of zive(h,3))led(e,3);h.uO=new Set},
behemUskoku(){const h=C.G.h;if(u('d_omr'))for(const e of zive(h,.8))if(!h.uO?.has(e)){h.uO?.add(e);omr(e,.8)}},
dokonaly(){if(u('d_lec'))C.lec(1)},
lopata(){const G=C.G,h=G.h;if(u('l_vlna'))G.moje.push({typ:'vlna',x:h.x,z:h.z,y:.6,vx:sin(h.ska)*17,vz:cos(h.ska)*17,d:3*sl(),r:.9,t:.5,m:.5,k:9,pr:99,od:0,nav:0,ret:0,hit:new Map});h.sekN=(h.sekN||0)+1},
zabiti(e,a,o){const G=C.G,h=G.h;G.uZ=(G.uZ||0)+1;const n=G.uZ;
 if(u('k_vyb')&&R()<.1&&!o.ret)G.casy.push({t:.08,f:()=>C.vybuch(e.x,e.z,2,4*sl(),{s:C.zb().s})});if(u('k_leb')&&n%12==0)leb(e.x,e.z,1);if(u('k_kou')&&n%25==0)h.mg=h.mg.map(t=>max(0,t-3));if(u('d_zab')&&n%12==0)C.vy.vrat(26);if(u('k_min')&&!e.mala&&!e.boss)C.hodM(e.x,e.z,2);
 if(u('kl_zeme')&&n%30==0&&G.boj){const c=[...G.foes].filter(f=>!f.dead&&!(f.sn>0)&&!f.boss&&D(f,h)<11).sort((p,q)=>zive(q,2.4).length-zive(p,2.4).length)[0]||e;const x=c.x,z=c.z;if(C.S.dl(x/2|0,z/2|0)==1&&D({x,z},h)>1.8&&!G.jamy.some(j=>hypot(j.x-x,j.z-z)<3)){const v=G.jamy.filter(j=>j.um);if(v.length>3){const j=v.find(j=>!j.p.length);if(j)G.jamy=G.jamy.filter(q=>q!=j)}const j=C.jam.otevri({x,z});j.um=1;ruch('hrob');C.otres(.5);C.kour(x,.3,z,10,1,['#4a3c2e','#3a3028'],6);for(const f of zive(j,2.3)){const b=atan2(x-f.x,z-f.z);f.kx+=sin(b)*9;f.kz+=cos(b)*9}}}
 if(u('kl_tri')&&(e.zm>0||e.mr>.6)&&!o.ret){C.fx({k:'kruh',x:e.x,z:e.z,r0:.4,r1:2.6,t:.25,m:.25,c:'#bff0ff'});for(const f of zive(e,2.6)){C.zran(f,2.6*sl(),atan2(f.x-e.x,f.z-e.z),4,{ret:1});if(!f.dead)led(f,6)}}
 if(u('kl_poh')&&e.oh>0)for(const f of zive(e,2.8)){f.oh=max(f.oh||0,min(8,e.oh));f.oht=2.6;f.ohS=max(f.ohS||1,e.ohS||1)}
 if(u('kl_nos')&&e.mo>.5)for(const f of zive(e,5).sort((a,b)=>D(a,e)-D(b,e)).slice(0,2)){f.mo=max(f.mo||0,min(10,e.mo+1));f.ohS=max(f.ohS||1,e.ohS||1);C.fx({k:'blesk',x:e.x,z:e.z,x2:f.x,z2:f.z,t:.16,m:.16,c:'#a8ff2e'})}},
nasobek(e,b){const G=C.G,h=G.h;let m=1;if(u('z_slab')&&e.hp<e.max*.25)m*=1.4;if(u('z_prvni')&&e.hp>=e.max-.01)m*=2;if(u('z_hori')&&e.oh>0)m*=1.2;if(u('kl_poh')&&e.oh>0)m*=1.35;if(u('z_jed')&&e.mo>0)m*=1.2;if(u('z_mraz')&&(e.mr>.15||e.zm>0))m*=1.25;if(u('z_zad')&&b&&abs(uh(atan2(b.vx,b.vz)-e.a))<1)m*=1.35;return m},
// násobek platný pro všechno, čím hrdina zraňuje
sila(){const G=C.G,h=G.h;let m=1;if(h.uS>0)m*=1.3;if(h.uM>0)m*=1.4;if(h.uK>0)m*=1.2;if(u('k_ser'))m*=1+.04*min(6,G.komb/10|0);if(u('kl_cas')&&G.zl>0)m*=2;if(u('kl_brn'))m*=1+.02*max(0,C.stat('pancir'));if(u('kl_zla'))m*=1+min(.5,(G.mince/4|0)/100);return m},
tempo(){const h=C.G.h;let m=1;if(u('b_beh')&&h.uB>2)m*=1.2;if(u('kl_obr'))m*=.75;return m},
prebiti(){const h=C.G.h;return u('p_ryc')?(h.hp*2<=h.mhp?1.45:1.25):1},
prebito(w){if(u('p_kruh')&&C.G.boj&&w==C.zb()){const h=C.G.h;for(let i=0;i<9;i++)C.strep(h,i/9*6.283,2.4*sl(),'kost')}},
vymena(st){if(u('kl_dum')&&C.G.boj)for(const w of C.G.h.zbr)if(w!=C.zb()&&w.nab>0)C.salva(w,C.G.h.a,.7)},
vystrel(w){const G=C.G,h=G.h;if(u('kl_zvon')&&(h.uV=(h.uV||0)+1)%8==0){ruch('zvonek');C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:5,t:.35,m:.35,c:'#cfe6ff'});for(const e of zive(h,5))omr(e,.7)}return u('kl_sbo')?.6:1},
special(){const G=C.G,h=G.h,jd=(k,t)=>{if(!u(k)||(h[k]??-99)>G.t)return 0;h[k]=G.t+t;return 1};if(jd('s_stit',12))h.stit=max(h.stit||0,1);if(jd('s_kou',12))h.mg=[0,0,0];if(jd('s_omr',6))for(const e of zive(h,7))omr(e,1.1)},
zraneni(){const G=C.G,h=G.h;if(u('r_msta'))h.uM=4;if(u('r_vlna')){C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:4.6,t:.3,m:.3,c:'#bff0ff'});for(const e of zive(h,4.6)){const a=atan2(e.x-h.x,e.z-h.z);e.kx+=sin(a)*(e.boss?2:15);e.kz+=cos(a)*(e.boss?2:15);led(e,4)}}},
// zmenšení zranění hrdiny
obrana(){const h=C.G.h;return u('r_zem')&&h.hp<h.mhp*.4?.7:1},
// smrtelná rána: vrací true, když ji schopnost odvrátila
zachrana(){const G=C.G,h=G.h;if(!u('kl_smrt')||G.uSm==G.patro)return false;G.uSm=G.patro;h.hp=1;h.inv=3;G.kul=[];ruch('tajna');C.tlak(h.x,1,h.z,1.5);C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:7,t:.5,m:.5,c:'#88baff'});C.ui.vzal('Last rites',true);return true},
// úder lopatou zasáhl nepřítele
hitLop(e){if(u('l_zar'))C.zar(3)},
kruh(){return u('kl_obr')||u('l_kruh')&&(C.G.h.sekN||0)%3==0},
pohrbeno(n){if(u('l_lec'))C.lec(min(4,n))},
zed(e){if(u('l_zed'))omr(e,1.1)},
rozbito(x,z){if(u('kl_lom')&&!((C.G.uL||0)>C.G.t)){C.G.uL=C.G.t+.12;C.G.casy.push({t:.05,f:()=>C.vybuch(x,z,2.1,4.5*sl()*(1+C.stat('lopata')/200),{s:C.zb().s})})}},
kouzlo(){const h=C.G.h;if(u('m_rez'))h.uK=4},
krok(dt,dw){const G=C.G,h=G.h;for(const k of['uS','uM','uK'])if(h[k]>0)h[k]-=dt;h.uB=hypot(h.vx,h.vz)>3?(h.uB||0)+dt:0;
 if(u('kl_bou')&&G.boj&&(h.uBl=(h.uBl||0)-dw)<=0){h.uBl=1;const c=los(zive(h,10));if(c){C.fx({k:'hrom',x:c.x,z:c.z,t:.2,m:.2,c:'#bb9dff'});ruch('blesk');C.zran(c,5*sl()*(1+C.stat('zivly')/100),R()*6,3)}}
 if(u('kl_zen'))for(const e of G.foes)if(!e.dead&&!e.boss&&!(e.sn>0)&&!e.klam&&e.hp<e.max*.12&&e.hp>0&&!(e.nehm>0)){C.fx({k:'duse',x:e.x,z:e.z,y:.4,t:.5,m:.5,s:.8});C.smrt(e,R()*6,{tik:1})}}};
return Q}
