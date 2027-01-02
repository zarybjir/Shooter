// Zbraně, duše a spojení. Zbraň je vyměnitelný základ, duše každé získané zbraně zůstává hrdinovi a platí pro všechno, čím střílí.
import{PREB}from'./pomoc.js';
export const EF={broky:['+shots','#ffd23f'],krit:['crit','#ff4a5a'],kad:['rapid fire','#ffe9a0'],prur:['pierce','#e6edff'],vyb:['blast','#ff8a1a'],sila:['power','#ff2a3a'],ohen:['fire','#ff6a1a'],blesk:['lightning','#7fd8ff'],navrat:['return','#f4e7c8'],nav:['homing','#ffb52e'],odr:['bounce','#c4d0e4'],vel:['size','#ffc928'],lebka:['skulls','#f4e7c8'],mraz:['frost','#bff0ff'],zpet:['second target','#ff7ac0'],hak:['pull','#c9a24a'],mor:['plague','#a8ff2e'],upir:['vampire','#ff3a5a']};
// n název, c vlastní odstín, p popis, e efekt duše, kad perioda, nab zásobník, pre přebití, ks střel, roz rozptyl, v rychlost, d poškození, t dolet v s, r poloměr, k odhoz, pc váha efektů na zásah
export const ZB={
brok:{n:'Shotgun',c:'#ffb48a',p:'Up close a kill bursts apart and its bones hit the others',e:'broky',kad:.38,nab:5,pre:.75,ks:7,roz:.46,v:36,d:.93,t:.27,r:.24,k:3,pc:.35,ot:.5},
revo:{n:'Revolver',c:'#e4d4ff',p:'Hold your fire for a moment and the next shot always crits. If it kills, the next one is ready at once',e:'krit',kad:.2,nab:7,pre:.65,ks:1,roz:.02,v:50,d:3.2,t:.6,r:.24,k:6,krit:.25,ot:.32},
samo:{n:'Submachine gun',c:'#5affc0',p:'Steady fire staggers its target. The last third of the magazine runs hot and hits twice as hard',e:'kad',kad:.068,nab:34,pre:.9,ks:1,roz:.16,v:42,d:.95,t:.5,r:.22,k:1.5,pc:.3,ot:.12},
kuse:{n:'Crossbow',c:'#36d6c8',p:'Bolt pierces a whole line',e:'prur',kad:.46,nab:5,pre:.7,ks:1,roz:0,v:56,d:6,t:.7,r:.28,k:9,pr:4,ot:.38,typ:'sip'},
kadi:{n:'Censer',c:'#cf6aff',p:'Explosive ball',e:'vyb',kad:.52,nab:4,pre:.95,ks:1,roz:.03,v:23,d:4.9,t:.85,r:.38,k:0,bum:2.3,ot:.45,typ:'koule'},
puska:{n:'Bone rifle',c:'#8fe6ff',p:'Goes through a whole line and pins the last one',e:'sila',kad:.85,nab:3,pre:.9,ks:1,roz:0,v:95,d:10.2,t:.35,r:.34,k:14,pr:9,ot:.8,typ:'paprsek'},
svice:{n:'Candelabra',c:'#ff8a1a',p:'Stream of flames',e:'ohen',kad:.045,nab:60,pre:1,ks:1,roz:.36,v:17,d:.42,t:.36,r:.5,k:.4,pr:9,pc:.28,vl:{ohen:1},ot:.05,typ:'plamen'},
hromn:{n:'Storm candle',c:'#5f86ff',p:'Lightning jumps between targets',e:'blesk',kad:.24,nab:12,pre:.8,ks:1,roz:0,v:0,d:2,t:0,r:0,k:2,pc:.8,skok:3,ot:.2,typ:'blesk'},
zebro:{n:'Rib',c:'#ffe8c4',p:'Flies out and back',e:'navrat',kad:.42,nab:4,pre:.55,ks:1,roz:.05,v:27,d:4.7,t:.36,r:.55,k:5,pr:99,ret:1,ot:.2,typ:'zebro'},
roj:{n:'Hive',c:'#c6ec3a',p:'Stings add up on one enemy. At ten the swarm bursts out of it',e:'nav',kad:.11,nab:22,pre:.9,ks:1,roz:.9,v:16,d:1.3,t:1.7,r:.24,k:.6,nav:9,pc:.4,ot:.08,typ:'moucha'},
pila:{n:'Saw',c:'#8fb0ff',p:'Blade bounces off walls',e:'odr',kad:.6,nab:3,pre:.85,ks:1,roz:0,v:24,d:3.7,t:2.2,r:.55,k:2,pr:99,od:4,opak:.22,pc:.7,ot:.3,typ:'pila'},
pist:{n:'Organ pipe',c:'#a884ff',p:'Wide wave knocks everyone back',e:'vel',kad:.5,nab:5,pre:.8,ks:1,roz:0,v:22,d:3.4,t:.5,r:1.0,k:15,pr:99,rust:2.6,ot:.35,typ:'vlna'},
lebk:{n:'Ossuary Maw',c:'#62ff86',p:'Homing skulls. Three blast kills empower the next shot (+50%)',e:'lebka',kad:.48,nab:5,pre:.85,ks:1,roz:.2,v:19,d:4.6,t:1.6,r:.45,k:4,nav:4.5,bum:1.7,ot:.35,typ:'lebka'},
slzy:{n:'Widow’s tears',c:'#5cdcff',p:'Three ice shards that freeze',e:'mraz',kad:.26,nab:8,pre:.75,ks:3,roz:.26,v:38,d:1.42,t:.5,r:.24,k:2,pc:.6,vl:{mraz:1},ot:.2,typ:'led'},
dvoj:{n:'Twin',c:'#ff86d0',p:'One barrel for your target, the other for the next enemy',e:'zpet',kad:.13,nab:18,pre:.75,ks:1,roz:.06,v:44,d:2,t:.5,r:.23,k:3,pc:.6,vl:{zpet:1},ot:.16},
harp:{n:'Harpoon',c:'#3fa0ff',p:'Pulls targets toward you',e:'hak',kad:.5,nab:4,pre:.7,ks:1,roz:0,v:52,d:3.48,t:.45,r:.34,k:0,pr:2,vl:{hak:2},ot:.3,typ:'harp'},
flas:{n:'Plague flask',c:'#a2ff22',p:'Poison cloud that spreads',e:'mor',kad:.55,nab:4,pre:.9,ks:1,roz:.03,v:20,d:1.15,t:.75,r:.36,k:0,mrak:2.1,vl:{mor:2},ot:.2,typ:'flaska'},
kosa:{n:'Blood scythe',c:'#ff52e0',p:'Cuts a whole row. A moment later they all fall at once, harder the longer the row',e:'upir',kad:.4,nab:5,pre:.6,ks:1,roz:0,v:27,zne:1.1,d:2.1,t:.15,r:1.6,k:9,pr:99,ot:.35,typ:'kosa'},
// zbraně se zvláštní střelbou, pravidla jsou ve zbrojir.js: dlk = dosah, hr = po kolika hřebech se vytrhnou, tah = natahuje se, toc = roztáčí se, rez = podíl poškození pro označené
hreb:{n:'Coffin nailer',c:'#c2cfda',p:'Nails stay in. The sixth tears them all out',e:'prur',kad:.15,nab:18,pre:.85,ks:1,roz:.07,v:48,d:1.4,t:.5,r:.22,k:2,pc:.45,ot:.16,typ:'hreb',hr:6},
cep:{n:'Thurible',c:'#ecd2b4',p:'Swings a heavy censer around you',e:'vel',kad:.6,nab:6,pre:.6,ks:1,roz:0,v:28,d:4.4,t:.62,r:.66,k:8,pr:99,pc:.8,ot:.22,typ:'cep',dlk:3},
zvek:{n:'Handbell',c:'#9be0d0',p:'Each toll rings louder. The last one throws everyone around you',e:'zpet',kad:.56,nab:4,pre:.8,ks:1,roz:0,v:17,d:3,t:.3,r:.5,k:7,pc:.7,ot:.3,typ:'kruh',dlk:4.8},
mozd:{n:'Grave mortar',c:'#c3d488',p:'Lobs shells over walls',e:'vyb',kad:.78,nab:3,pre:1,ks:1,roz:0,v:18,d:7.8,t:.6,r:.4,k:0,bum:2.7,pc:.8,ot:.5,typ:'mina',dlk:12},
luk:{n:'Longbow',c:'#d6f0a0',p:'The longer the draw, the harder the hit',e:'krit',kad:.8,nab:8,pre:.6,ks:1,roz:0,v:62,d:11,t:.55,r:.3,k:10,pr:3,krit:.15,ot:.3,typ:'sip',tah:1},
lucr:{n:'Miner’s lantern',c:'#fff0c8',p:'Keep the beam on one enemy until it glows and gives way. The lantern swallows the souls of those it burns',e:'blesk',kad:.09,nab:55,pre:.9,ks:1,roz:0,v:40,d:.46,pov:7,t:.3,r:.32,k:.3,pc:.14,pr:2,ot:.04,typ:'svit',dlk:8.5},
flin:{n:'Hurdy-gurdy',c:'#d0a0ff',p:'Fires faster the longer it plays',e:'kad',kad:.17,nab:60,pre:1.2,ks:1,roz:.13,v:42,d:1.35,t:.52,r:.22,k:1.5,pc:.35,ot:.13,toc:1},
cibu:{n:'Bulb planter',c:'#e8b0ff',p:'Bulbs burst under whoever steps on them',e:'mor',kad:.36,nab:5,pre:.8,ks:1,roz:0,v:14,d:6.2,t:14,r:.95,k:0,bum:2,pc:.7,ot:.15,typ:'cibule',dlk:4.6},
sekr:{n:'Hatchets',c:'#9fc4d8',p:'Stick where they land. Reloading calls them back',e:'navrat',kad:.28,nab:5,pre:.7,ks:1,roz:.03,v:31,d:3.6,t:.4,r:.42,k:5,pr:1,ot:.2,typ:'sekr'},
bic:{n:'Bell rope',c:'#e0c0a0',p:'The tip catches one enemy and drags it to you. Whatever else hits a caught enemy hits far harder',e:'hak',kad:.44,nab:6,pre:.55,ks:1,roz:0,v:30,d:2.3,t:.2,r:.5,k:3,pr:99,pc:.8,ot:.25,typ:'bic',dlk:5.6},
zalm:{n:'Hymnal',c:'#e6f2ff',p:'Pages circle you and fly at whoever comes near',e:'nav',kad:.16,nab:12,pre:.7,ks:1,roz:0,v:25,d:2.8,t:5,r:.3,k:2,nav:8,pc:.5,ot:.08,typ:'list',dlk:9},
ladi:{n:'Tuning fork',c:'#7ef0e8',p:'Struck enemies ring together and share the damage',e:'odr',kad:.27,nab:8,pre:.7,ks:1,roz:.02,v:37,d:2.44,t:.42,r:.3,k:3,ot:.2,typ:'ton',rez:.45},
// nablízko (pravidla v nablizko.js): mel = nemá střely ani zásobník, nab je počet ran v řadě, poslední je závěr; dlk dosah, nat nápřah palice v s, krv otevírá krvácející rány. v, t a r platí pro letící seky z duší
mec:{n:'Headsman’s sword',c:'#cfdcec',p:'Two cuts, then a heavy third that finishes the stunned and the wounded',e:'sila',kad:.34,nab:3,pre:.25,ks:1,roz:0,v:30,d:2.15,t:.3,r:.5,k:4,krit:.08,ot:.1,typ:'cepel',dlk:2.5,mel:1},
palc:{n:'Tombstone maul',c:'#b9c7b0',p:'Hold to raise it. The longer the hold, the wider the quake. Breaks armor',e:'vel',kad:1.05,nab:3,pre:.25,ks:1,roz:0,v:30,d:5,t:.3,r:.5,k:14,ot:.3,typ:'cepel',dlk:2.6,nat:.55,mel:1},
srpy:{n:'Twin sickles',c:'#bfe8dc',p:'Every cut lunges at your target and opens a bleeding wound. After a dodge they strike from behind',e:'upir',kad:.17,nab:5,pre:.2,ks:1,roz:0,v:30,d:1.85,t:.3,r:.5,k:2,pc:.5,krit:.12,ot:.06,typ:'cepel',dlk:2.1,krv:1,mel:1}};
// proměny: zbraň aspoň IV. úrovně a duše s druhého stupně dají novou zbraň se stejným základem. z = změněné hodnoty, poškození navíc o čtvrtinu
export const EVO={
brok:{n:'Widowmaker',p:'Twelve pellets, each piercing two targets',s:'prur',z:{ks:12,roz:.62,pr:3,nab:6,d:1.2,ot:.65}},
revo:{n:'Devil’s Six',p:'Every round ricochets to four more targets',s:'odr',z:{od:4,krit:.35,kad:.17,pr:1,d:4.9}},
samo:{n:'Hellspitter',p:'Incendiary stream with a double magazine',s:'ohen',z:{nab:72,kad:.055,vl:{ohen:2},d:1.45}},
kuse:{n:'Ballista Choir',p:'Fan of five bolts through the whole crowd',s:'broky',z:{ks:5,roz:.34,pr:9,d:4.6}},
kadi:{n:'Black Censer',p:'Larger blast that leaves a plague cloud',s:'mor',z:{bum:3.1,mrak:2.4,vl:{mor:2},d:6}},
puska:{n:'Judgement',p:'The shot calls lightning on everyone it hits',s:'blesk',z:{vl:{blesk:5},d:12.5,kad:.72}},
svice:{n:'Dragon’s Breath',p:'Long, wide cone of fire',s:'vel',z:{t:.54,r:.76,d:.62,vl:{ohen:3}}},
hromn:{n:'Tempest',p:'Two bolts, each jumping between eight targets',s:'nav',z:{ks:2,skok:7}},
zebro:{n:'Ribcage',p:'Four ribs fan out and return',s:'broky',z:{ks:4,roz:1.3,nab:6,d:4.3}},
roj:{n:'Plague Queen',p:'Twin swarms that infect',s:'mor',z:{ks:2,roz:1.2,vl:{mor:2},nab:30}},
pila:{n:'Reaper’s Disc',p:'Two huge blades with nine bounces',s:'navrat',z:{ks:2,roz:.3,od:9,r:.8,t:3.2}},
pist:{n:'Thunder Organ',p:'Enormous wave charged with lightning',s:'blesk',z:{r:1.45,vl:{blesk:3},kad:.42}},
lebk:{n:'Burning Legion',p:'Three flaming skulls at once',s:'ohen',z:{ks:3,roz:.7,vl:{ohen:2},d:4}},
slzy:{n:'Glacier',p:'Seven shards that pierce and freeze',s:'prur',z:{ks:7,roz:.6,pr:2}},
dvoj:{n:'Quartet',p:'Fires at four enemies at once',s:'kad',z:{vl:{zpet:3},kad:.11,nab:26,d:2.9}},
harp:{n:'Leviathan',p:'The hook explodes and drags the crowd in',s:'vyb',z:{bum:2.1,vl:{hak:4},d:5.4}},
flas:{n:'Pandemic',p:'Three flasks with larger clouds',s:'vyb',z:{ks:3,roz:.7,mrak:2.8}},
kosa:{n:'Harvest Moon',p:'Vast arc that flies back',s:'sila',z:{r:2.2,t:.2,ret:1,d:2.2}},
hreb:{n:'Undertaker’s Due',p:'Four nails are enough and the magazine is larger',s:'sila',z:{hr:4,nab:28,d:1.9}},
cep:{n:'High Mass',p:'Two burning censers on longer chains',s:'ohen',z:{ks:2,dlk:3.7,vl:{ohen:2},d:3.6}},
zvek:{n:'Passing Bell',p:'Six tolls that carry much farther, each louder than the last',s:'vel',z:{dlk:6.4,nab:6,d:3.7}},
mozd:{n:'Last Battery',p:'Three shells with every shot',s:'broky',z:{ks:3,d:6}},
luk:{n:'Hunter’s Moon',p:'Three arrows through the whole crowd',s:'prur',z:{ks:3,roz:.2,pr:9,d:7.6}},
lucr:{n:'Lighthouse',p:'Three beams at once',s:'broky',z:{ks:3,roz:.55}},
flin:{n:'Danse Macabre',p:'Charged shots from an enormous magazine',s:'blesk',z:{nab:110,vl:{blesk:2}}},
cibu:{n:'Night Garden',p:'Two bulbs at a time, some of them grow skulls',s:'lebka',z:{ks:2,bum:2.3,vl:{lebka:2},d:5}},
sekr:{n:'Headsman’s Set',p:'Two hatchets per throw with frequent crits',s:'krit',z:{ks:2,roz:.3,krit:.35,d:3.3}},
bic:{n:'Nine Tails',p:'Three ropes in a wide fan',s:'broky',z:{ks:3,roz:1.1,d:1.3}},
zalm:{n:'Day of Wrath',p:'Twenty burning pages that pierce',s:'ohen',z:{nab:20,pr:1,vl:{ohen:2}}},
ladi:{n:'Perfect Pitch',p:'Most of the damage is shared, and the sound chills',s:'mraz',z:{rez:.8,nab:12,vl:{mraz:2}}},
mec:{n:'The King’s Mercy',p:'The third blow also sends a cut flying through everyone ahead',s:'upir',z:{rezN:1,dlk:2.8,d:2.4}},
palc:{n:'Family Vault',p:'Two aftershocks follow every quake',s:'vyb',z:{otr:2,d:5.2}},
srpy:{n:'The Two Sisters',p:'Every cut lands twice',s:'mor',z:{dvoj:1,d:1.85}}};
export const EVU=4,EVD=2,jmZ=w=>w.evo?EVO[w.id].n:ZB[w.id].n,poZ=w=>w.evo?EVO[w.id].p:ZB[w.id].p,jdeEvo=(w,D)=>!w.evo&&w.ur>=EVU&&(D[EVO[w.id].s]||0)>=EVD;
// spojení: vzniknou, jakmile má hrdina všechny uvedené duše, a platí pro každou jeho zbraň
export const SP={
hmor:[['ohen','mor'],'Burning plague','Burning infected enemies burst twice as hard'],boure:[['mraz','blesk'],'Ice storm','Lightning freezes'],peklo:[['ohen','vyb'],'Inferno','Explosions leave fire'],trist:[['odr','broky'],'Splinter shot','Shots split when they bounce'],bumer:[['navrat','vyb'],'Boomerang','Shots explode when they turn back'],zen:[['krit','upir'],'Blood harvest','Critical kills heal more'],hejno:[['lebka','nav'],'Flock','Skulls fly in pairs'],kul:[['prur','sila'],'Stake','Each pierce adds damage'],triska:[['mraz','vyb'],'Ice burst','Explosions freeze'],pretiz:[['kad','blesk'],'Overload','Rapid fire throws lightning'],kleste:[['hak','zpet'],'Pincers','Extra shots pull enemies in'],obr:[['vel','lebka'],'Giant skull','Skull explosions are twice as large'],
hlaven:[['kad','ohen'],'Hot barrel','Every sixth shot spews flames'],kreh:[['mraz','krit'],'Brittle','Crits shatter frozen enemies into shards'],nakaza:[['mor','nav'],'Plague swarm','Infected enemies release flies on death'],pijav:[['mor','upir'],'Leech','Deaths of infected enemies heal'],magnet:[['blesk','hak'],'Magnet','Lightning pulls its targets together'],jiskra:[['blesk','odr'],'Spark gap','Wall bounces release lightning'],delo:[['sila','vyb'],'Artillery','Explosions are 40% larger'],lavina:[['vel','odr'],'Avalanche','Each wall bounce enlarges the shot'],pilka:[['navrat','prur'],'Hacksaw','Returning shots deal double damage'],rybar:[['navrat','hak'],'Fisherman','Returning shots drag enemies'],lovec:[['nav','krit'],'Hunter','After a kill the shot flies to another target'],kartac:[['broky','sila'],'Buckshot','50% more damage at close range'],hvezda:[['zpet','broky'],'Starburst','Every fourth shot sends seven more at other enemies'],plan:[['lebka','ohen'],'Flaming skulls','Skulls ignite the ground where they land'],moreb:[['lebka','mor'],'Plague skulls','Skulls leave poison behind'],hlad:[['lebka','upir'],'Hungry skulls','Skull hits heal a little'],kulomet:[['kad','krit'],'Machine gun','Crits return a round to the magazine'],hnev:[['upir','sila'],'Blood rage','60% more damage below half health'],para:[['ohen','mraz'],'Steam','Steam bursts twice as hard when frost meets fire'],kometa:[['navrat','ohen'],'Comet','Returning shots leave fire'],vytrus:[['mor','broky'],'Spores','Plague jumps to nearby enemies'],past:[['hak','vyb'],'Trap','Explosions pull enemies in'],rampouch:[['mraz','prur'],'Icicle','Piercing hits freeze'],snajpr:[['sila','krit'],'Sharpshooter','Crits are 40% stronger'],
zivly:[['ohen','mraz','blesk'],'Elements','Every twelfth hit unleashes fire, ice and lightning'],nekro:[['mor','lebka','upir'],'Necromancer','30% of kills rise as your skull'],popravci:[['krit','sila','prur'],'Verdict','Crits execute enemies below a quarter health'],supern:[['vyb','vel','ohen'],'Supernova','Explosion kills trigger another explosion'],vcely:[['nav','kad','broky'],'Queen’s swarm','Every fifth shot releases three flies'],bludny:[['odr','navrat','zpet'],'Vicious circle','Shots last 40% longer']};
export const MAXE=4;const{max,floor}=Math;
// základ zbraně sílí s úrovní, tu dává patro
export const UR=u=>1+.55*(u-1)+.05*(u-1)**2;
// duše, které zbraň předá: vlastní a případně jedna navíc
export const duseZ=w=>{const o={...w.ef},e=ZB[w.id].e;o[e]=(o[e]||0)+1;return o};
export const pridej=(kam,co)=>{for(const k in co)kam[k]=Math.min(MAXE,(kam[k]||0)+co[k]);return kam};
// všechny duše hrdiny: uvolněné i ty v nesených zbraních
export const soucet=(duse,zbr)=>zbr.reduce((o,w)=>pridej(o,duseZ(w)),{...duse});
export const spoje=D=>Object.keys(SP).filter(k=>SP[k][0].every(q=>D[q]>0));
// st = vlastnosti z posil (procenta), up = relikvie, D = duše
export function spocti(w,up={},D={},st={}){const b=zakl(w),q=k=>(D[k]||0)+(b.vl?.[k]||0),v=k=>(st[k]||0)/100,s=w.s={...b},u=UR(w.ur),op=up.opile?1:0,vic=b.ks>2,te=max(.35,1+v('tempo'));s.sp={};for(const k of spoje(D))s.sp[k]=1;s.ur=u*max(.3,1+v('sila'));s.zv=1+v('zivly');s.ks=b.ks+(vic?2:1)*q('broky')+(op?2:0);s.roz=b.roz+(vic?.05:.11)*q('broky')+op*.3;s.kad=b.kad/(1+.11*q('kad'))/te;s.nab=Math.ceil(b.nab*(1+.12*q('kad')));s.pre=b.pre*PREB/(1+.1*q('kad'))/te;
 s.d=b.d*s.ur*(1+.17*q('sila'))*(1+.06*(q('prur')+q('odr')+q('vel')))*(vic?1:(1+.5*q('broky'))/(1+q('broky')))*(up.sklen?1.7:1)*(w.evo?1.25:1);s.v=b.v*(1+.06*q('sila'));s.t=b.t*(1+.07*q('sila'))*(s.sp.bludny?1.4:1)*max(.5,1+v('dosah'));s.pr=(b.pr||0)+q('prur');s.od=(b.od||0)+q('odr')*(b.od?2:1)+(s.sp.bludny?1:0);s.nav=(b.nav||0)+2.2*q('nav');s.ret=(b.ret||0)+(q('navrat')>0?1:0)+(q('navrat')>2?1:0);s.r=b.r*(1+.18*q('vel'));s.k=b.k*(1+.35*q('vel'));s.krit=(b.krit||.05)+.09*q('krit')+v('krit');s.skok=b.skok||0;s.pc=b.pc||1;for(const k of['ohen','mraz','mor','blesk','vyb','lebka','zpet','hak','upir','vel'])s['e_'+k]=q(k);
 if(b.mel){/* blízko: střely navíc rozšíří oblouk, průraz a velikost prodlouží čepel, rychlost přidá ránu do řady */s.ks=b.ks;s.sirP=.16*q('broky')+.07*q('vel')+op*.25;s.d*=(1+.22*q('broky'))*(1+q('broky'))/(1+.5*q('broky'));s.nab=b.nab+floor(q('kad')/2)}
 const p=[['ohen','#ff8a1a'],['mraz','#9fe8ff'],['mor','#a8ff2e'],['blesk','#8fb8ff'],['vyb','#ff5a1a'],['krit','#ff4a5a']].filter(([k])=>q(k)).sort((a,c)=>q(c[0])-q(a[0]));s.bar=b.c;s.bar2=p[0]?.[1]||(w.id=='dvoj'?'#7ec8ff':b.c);if(b.typ=='sekr'){s.zpt=1+.25*q('navrat');s.ret=0}s.dos=b.dlk?b.dlk*max(.6,1+v('dosah'))*(['cep','kruh','bic','cepel'].includes(b.typ)?1+.1*q('vel'):1)+(b.mel?.2*s.pr:0):b.typ=='blesk'?(8.5+1.2*q('nav'))*max(.6,1+v('dosah')):s.v*s.t+(b.typ=='kosa'?1.2:.3);s.jed=(SEK[w.id].dva<=w.u2?2:1)+(up.nadoba||0);return s}
// ur úroveň základního útoku, u2 sekundárního, zar jeho nabití (100 = jedno)
export const nova=(id,ur=1,ef={},u2=1)=>({id,ur,u2,zar:0,ef:{...ef},nab:99,pre:0});
// jak zbraň dopadne po vzetí, s je ta v ruce: stejná ji posílí, jiná převezme její stupně, aby se dala vzít kdykoli (karta i skutečná výměna)
export const poVzeti=(s,w)=>s.id==w.id?{...s,ur:max(s.ur,w.ur)+1,u2:max(s.u2,w.u2)+1}:{...w,ur:max(w.ur,s.ur),u2:max(w.u2,s.u2)};
// přepočet papírové síly na naměřenou v síních (turnaj plan=sine, převrácený čas čištění), jen pro číslo Power na kartách
export const VK={puska:1.9,harp:3.02,flas:9.09,brok:0.64,kuse:1.19,zebro:1.11,kosa:2.76,revo:1.52,samo:1.2,hromn:2.4,svice:1.77,pist:2.69,kadi:1.99,lebk:1.9,dvoj:0.979,slzy:0.712,roj:1.33,pila:1.16,hreb:1.57,cep:2.09,zvek:3.62,mozd:1.78,luk:1.01,lucr:3.9,flin:1.7,cibu:1.18,sekr:1.51,bic:4.2,zalm:1.14,ladi:1.75,mec:3.2,palc:2.5,srpy:2.2};
// ---------- stupně základního útoku ----------
// Každá úroveň II až V zvedne poškození a změní, co zbraň dělá: je to řada, na jejímž konci je proměna. Brokovnice, revolver, kosa, lucerna a palice mají vlastní (q… čte rady.js), ostatní společnou podle duše. Klíč s hvězdičkou násobí, ostatní se přičítají, vl jsou vrozené duše.
// Společné mezistupně podle vlastní duše zbraně: druhá úroveň přidá, co udělá zabití, čtvrtá to zdvojnásobí. Pravidla jsou v rady.js (ZAB).
export const SPOL={
kad:['A kill sends the next four shots out in pairs','Now the next eight shots'],prur:['A kill nails the nearest enemy to the floor','Now two enemies, for longer'],vyb:['Whoever it kills bursts as well','Those blasts are wider'],sila:['A kill drives three splinters into whoever stands behind','Now six splinters'],
ohen:['The dead keep burning where they fall','The fire spreads wider'],blesk:['A kill releases lightning at two others','Now at four'],navrat:['A kill sends a rib at the next enemy','It goes on to two more'],nav:['A kill releases two seekers','Now four'],odr:['A kill sends a splinter leaping between three enemies','Now between five'],
vel:['A kill sends out a shockwave that throws the others back','It is wider and stuns'],lebka:['Every third kill flies off as a skull','Now every second'],mraz:['A kill chills everyone beside it','It freezes them at once'],zpet:['A kill fires a free shot at the next enemy','Now at two enemies'],hak:['A kill drags two others to the spot','Now four'],
mor:['The dead leave a poison cloud','The cloud is wider and stronger'],upir:['A kill opens wounds on everyone beside it','The wounds are twice as deep'],krit:['A critical kill lets the shot fly on to the next enemy','Now to two enemies']};
const spol=(z,i)=>[SPOL[ZB[z].e][i],{zab:1}];
export const PR={
brok:[['Pellets pierce one target',{pr:1}],['A pellet that goes through breaks into bone splinters',{qtr:2}],['The splinters fly back to you through everyone',{qvr:1}],['Whoever the gun kills up close fires one last salvo',{qps:1}]],
revo:[['A steady shot ricochets to another enemy',{qod:1}],['A steady kill sends the round on into two others',{qtl:2}],['Ricochets hit harder instead of weaker, two more rounds',{qze:1,nab:2}],['Every bullet ricochets',{od:1}]],
samo:[spol('samo',0),['Magazine half again as large',{'*nab':1.5}],spol('samo',1),['Bullets pierce one target',{pr:1}]],
kuse:[spol('kuse',0),['Fires two bolts',{ks:1,roz:.1,'*d':.65}],spol('kuse',1),['Fires and reloads 30% faster',{'*kad':.77,'*pre':.7}]],
kadi:[spol('kadi',0),['Blast 25% wider',{'*bum':1.25}],spol('kadi',1),['Throws two balls',{ks:1,roz:.34,'*d':.65}]],
puska:[spol('puska',0),['One more round, wider shot',{nab:1,'*r':1.5}],spol('puska',1),['Fires and reloads 30% faster',{'*kad':.77,'*pre':.7}]],
svice:[spol('svice',0),['Flames reach 30% farther',{'*t':1.3}],spol('svice',1),['Wider flames that burn hotter',{'*r':1.3,vl:{ohen:1}}]],
hromn:[spol('hromn',0),['Jumps to two more targets',{skok:2}],spol('hromn',1),['Two bolts at once',{ks:1}]],
zebro:[spol('zebro',0),['Throws two ribs',{ks:1,roz:.4,'*d':.7}],spol('zebro',1),['Comes back twice',{ret:1}]],
roj:[spol('roj',0),['A third more flies',{'*nab':1.33,'*kad':.77}],spol('roj',1),['Flies sting twice',{pr:1}]],
pila:[spol('pila',0),['Three more bounces',{od:3}],spol('pila',1),['Throws two blades',{ks:1,roz:.34,'*d':.7}]],
pist:[spol('pist',0),['Wave 30% wider',{'*r':1.3}],spol('pist',1),['Plays 30% faster, pushes harder',{'*kad':.77,'*k':1.5}]],
lebk:[spol('lebk',0),['Explosion 30% larger',{'*bum':1.3}],spol('lebk',1),['Launches two skulls',{ks:1,roz:.5,'*d':.65}]],
slzy:[spol('slzy',0),['Two more shards',{ks:2,roz:.1}],spol('slzy',1),['Shards pierce one target',{pr:1}]],
dvoj:[spol('dvoj',0),['Magazine half again as large',{'*nab':1.5}],spol('dvoj',1),['Fires at one more enemy',{vl:{zpet:1}}]],
harp:[spol('harp',0),['Pierces two more targets',{pr:2}],spol('harp',1),['Fires and reloads 30% faster',{'*kad':.77,'*pre':.7}]],
flas:[spol('flas',0),['Cloud 25% larger',{'*mrak':1.25}],spol('flas',1),['Throws two flasks',{ks:1,roz:.42,'*d':.7}]],
kosa:[['Cuts bleed, and the arc flies farther through the bleeding',{qkr:1}],['The arc flies back',{ret:1}],['Those who fall cut everyone beside them',{qsm:1}],['Arc a quarter wider',{'*r':1.25}]],
hreb:[spol('hreb',0),['Magazine half again as large',{'*nab':1.5}],spol('hreb',1),['Nails pierce one target',{pr:1}]],
cep:[spol('cep',0),['Chain 20% longer',{'*dlk':1.2}],spol('cep',1),['Swings a second censer',{ks:1,'*d':.65}]],
zvek:[spol('zvek',0),['Rings reach 25% farther',{'*dlk':1.25}],spol('zvek',1),['Rings 30% faster',{'*kad':.77,'*pre':.7}]],
mozd:[spol('mozd',0),['Blast 25% wider',{'*bum':1.25}],spol('mozd',1),['Fires two shells',{ks:1,'*d':.65}]],
luk:[spol('luk',0),['Draws 25% faster',{'*kad':.77}],spol('luk',1),['Arrows pierce five more targets',{pr:5}]],
lucr:[['When one gives way, the heat leaps to the next',{qpl:1}],['Whoever gives way bursts into flames',{qoh:1}],['The beam splits behind the first enemy',{qdv:2}],['Heats up twice as fast',{rz:1}]],
flin:[spol('flin',0),['Magazine half again as large',{'*nab':1.5}],spol('flin',1),['Shots pierce one target',{pr:1}]],
cibu:[spol('cibu',0),['Burst 25% wider',{'*bum':1.25}],spol('cibu',1),['Plants two bulbs',{ks:1,'*d':.7}]],
sekr:[spol('sekr',0),['Two more hatchets',{nab:2}],spol('sekr',1),['Hatchets pierce two more targets',{pr:2}]],
bic:[spol('bic',0),['Rope 20% longer',{'*dlk':1.2}],spol('bic',1),['Lashes with two ropes',{ks:1,roz:.4,'*d':.5}]],
zalm:[spol('zalm',0),['Four more pages',{nab:4}],spol('zalm',1),['Pages pierce one target',{pr:1}]],
ladi:[spol('ladi',0),['Marked enemies share more damage',{rez:.2}],spol('ladi',1),['Two notes at once',{ks:1,roz:.3,'*d':.65}]],
mec:[spol('mec',0),['Blade reaches 20% farther',{'*dlk':1.2}],spol('mec',1),['The third blow strikes all around you',{kruh:1}]],
palc:[['The quake throws stones at those farther away',{qka:1}],['Raised a third faster',{'*nat':.7}],['Whoever is thrown up lands with a quake of their own',{qdo:1}],['Quake 30% wider',{'*vln':1.3}]],
srpy:[spol('srpy',0),['Lunges 1.5 m farther',{lun:1.5}],spol('srpy',1),['Wounds bleed twice as long',{krvT:6}]]};
export const PRU=[2,3,4,5];
// základ zbraně po stupních; proměněná zbraň střílí víc kusů už sama, proto jí stupeň poškození nesníží
const zakl=w=>{const b=w.evo?{...ZB[w.id],...EVO[w.id].z}:{...ZB[w.id]};PRU.forEach((u,i)=>{if(w.ur<u)return;const z=PR[w.id][i][1];for(const k in z)if(k=='vl'){b.vl={...b.vl};for(const q in z.vl)b.vl[q]=(b.vl[q]||0)+z.vl[q]}else if(k[0]=='*'){const q=k.slice(1);b[q]=(b[q]||(q=='vln'?1:0))*(q=='d'&&w.evo?1:z[k]);if(q=='nab')b.nab=Math.round(b.nab)}else b[k]=(b[k]||0)+z[k]});return b};
// ---------- sekundární útok ----------
// n název, p popis, t vteřiny zásahů na jedno nabití, l stupně II až V, dva = od kterého stupně drží dvě nabití
export const SEK={
brok:{n:'Salvo',p:'Two rings of pellets all around',t:8,l:['A third ring','Pellets pierce two more targets','Holds two charges','The last ring explodes'],dva:4},
revo:{n:'High noon',p:'Time slows for four aimed shots',t:10,l:['Six shots','Each kill returns 15% charge','Shots bounce to another enemy','Ten shots']},
samo:{n:'Tripod',p:'Plants a gun that fires for 5 s',t:10,l:['Stands for 8 s','Its bullets pierce','Holds two charges','Explodes when it runs dry'],dva:4},
kuse:{n:'Gate',p:'Seven bolts side by side',t:8,l:['A second volley follows','Bolts pin enemies for 1.5 s','Eleven bolts','Holds two charges'],dva:5},
kadi:{n:'Procession',p:'Five explosions in a line',t:9,l:['Seven explosions','Leaves burning ground','Explosions 30% wider','Three lines in a fan']},
puska:{n:'Last word',p:'A beam through everything in line',t:12,l:['Beam twice as wide','Reloads every weapon','Lightning jumps from the enemies it hits','A second beam follows']},
svice:{n:'Ring of fire',p:'Flames spread out around you',t:9,l:['Spreads a third farther','Burns twice as long','Grants a shield against one hit','A second ring follows']},
hromn:{n:'Storm',p:'Eight lightning strikes on targets',t:10,l:['Twelve strikes','Strikes stun for 1 s','Eighteen strikes','Each strike jumps to three more']},
zebro:{n:'Cage',p:'Ribs circle you and block shots, 4 s',t:12,l:['Lasts 6 s','Twelve ribs','The ribs fly outward at the end','Each blocked shot returns 3% charge']},
roj:{n:'Queen',p:'Releases 18 homing flies',t:8,l:['Twenty-eight flies','Flies carry plague','Holds two charges','Flies sting three targets'],dva:4},
pila:{n:'Buzzsaws',p:'Two giant bouncing blades',t:9,l:['Three blades','Blades last half again as long','Blades drag enemies along','Five blades']},
pist:{n:'Conductor',p:'Clears shots and stuns everyone nearby',t:10,l:['Stuns 1 s longer','Restores stamina for one dodge','Holds two charges','A second, stronger chord follows'],dva:4},
lebk:{n:'Giant',p:'A large skull with a large explosion',t:10,l:['Explosion 30% larger','Bursts into four small skulls','Holds two charges','Two giants'],dva:4},
slzy:{n:'Ice age',p:'Freezes everyone, clears shots',t:12,l:['Reaches 40% farther','Frozen 1 s longer','Throws shards in every direction','A second wave follows']},
dvoj:{n:'Double',p:'A twin fires beside you for 5 s',t:12,l:['Stays for 8 s','The twin fires 40% faster','Its bullets pierce','Explodes when it leaves']},
harp:{n:'Vortex',p:'Pulls everyone in and explodes',t:10,l:['Explosion 30% larger','Pulls from twice as far','Holds two charges','Survivors are stunned for 2 s'],dva:4},
flas:{n:'Epidemic',p:'Infects everyone, leaves four clouds',t:10,l:['Seven clouds','Clouds last twice as long','Holds two charges','Double plague dose'],dva:4},
kosa:{n:'Reaping',p:'Two untouchable lunges',t:8,l:['Three lunges','Kills on the way heal 1','Holds two charges','Five lunges'],dva:4},
hreb:{n:'Lid',p:'Nails everyone nearby to the floor for 2 s',t:10,l:['Holds them 1 s longer','Leaves three nails in each','Holds two charges','Tears the nails out at the end'],dva:4},
cep:{n:'Full swing',p:'A giant censer circles you for 4 s',t:11,l:['Lasts 6 s','Swings a third wider','Leaves fire behind','Two giant censers']},
zvek:{n:'Vespers',p:'Six tolls, each wider than the last',t:10,l:['Eight tolls','Tolls clear shots','Holds two charges','Every toll stuns'],dva:4},
mozd:{n:'Barrage',p:'Eight shells rain on enemies',t:10,l:['Twelve shells','Blasts 25% wider','Leaves burning ground','Eighteen shells']},
luk:{n:'Arrow rain',p:'Arrows fall on a wide area for 2 s',t:10,l:['Lasts 3 s','Arrows chill','Holds two charges','Falls in a second place as well'],dva:4},
lucr:{n:'Revolving light',p:'A wide beam sweeps a full circle',t:10,l:['Reaches 30% farther','Blinds everyone for 1 s','Two beams','Sweeps twice']},
flin:{n:'Encore',p:'Full speed and no ammo used for 4 s',t:12,l:['Lasts 5 s','Shots turn toward enemies','Lasts 7 s','Plays to both sides as well']},
cibu:{n:'Flower bed',p:'Ten bulbs in a ring around you',t:9,l:['Fourteen bulbs','Bursts spread plague','Holds two charges','A second ring'],dva:4},
sekr:{n:'Clearing',p:'Ten hatchets fly out and come back',t:9,l:['Fourteen hatchets','They return twice as strong','Holds two charges','A second volley'],dva:4},
bic:{n:'Lasso',p:'Drags everyone in front of you close and stuns them',t:9,l:['Reaches 30% farther','Stunned 1 s longer','Catches enemies all around','Ends with a heavy blow']},
zalm:{n:'Litany',p:'Twenty pages circle you, then fly out',t:10,l:['Thirty pages','Pages block shots','Holds two charges','Pages pierce two targets'],dva:4},
ladi:{n:'Standing wave',p:'Marks everyone in sight, then strikes them all at once',t:10,l:['Strikes twice','Strikes are 30% stronger','Holds two charges','Stuns everyone marked'],dva:4},
mec:{n:'Last sentence',p:'Leap at an enemy. The blow kills anyone below half health',t:10,l:['Blow 30% wider','Each kill returns 25% charge','Holds two charges','Leaps twice'],dva:4},
palc:{n:'Procession of graves',p:'Three quakes run ahead and throw everyone up',t:10,l:['Five quakes','Quakes stun for 1 s','Quakes 30% wider','They run in three directions']},
srpy:{n:'Threshing',p:'Spin for 1.5 s, cutting everyone near. Nothing hits you meanwhile',t:10,l:['Lasts 2 s','Cuts twice as deep','Holds two charges','Ends by tearing every wound open'],dva:4}};
// co přinese další úroveň: k = 'ur' základní útok, 'u2' sekundární
export const stupen=(w,k,u=w[k]+1)=>k=='ur'?(PRU.includes(u)?PR[w.id][PRU.indexOf(u)][0]:'')||'':SEK[w.id].l[u-2]||'';
