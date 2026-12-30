// Zbraně, duše a spojení. Zbraň je vyměnitelný základ, duše každé získané zbraně zůstává hrdinovi a platí pro všechno, čím střílí.
export const EF={broky:['+shots','#ffd23f'],krit:['crit','#ff4a5a'],kad:['rapid fire','#ffe9a0'],prur:['pierce','#e6edff'],vyb:['blast','#ff8a1a'],sila:['power','#ff2a3a'],ohen:['fire','#ff6a1a'],blesk:['lightning','#7fd8ff'],navrat:['return','#f4e7c8'],nav:['homing','#ffb52e'],odr:['bounce','#c4d0e4'],vel:['size','#ffc928'],lebka:['skulls','#f4e7c8'],mraz:['frost','#bff0ff'],zpet:['rear fire','#ff7ac0'],hak:['pull','#c9a24a'],mor:['plague','#a8ff2e'],upir:['vampire','#ff3a5a']};
// n název, p popis, e efekt duše, kad perioda, nab zásobník, pre přebití, ks střel, roz rozptyl, v rychlost, d poškození, t dolet v s, r poloměr, k odhoz, pc váha efektů na zásah
export const ZB={
brok:{n:'Shotgun',p:'Seven pellets at close range',e:'broky',kad:.38,nab:5,pre:.75,ks:7,roz:.46,v:36,d:.95,t:.27,r:.24,k:3,pc:.35,ot:.5},
revo:{n:'Revolver',p:'Accurate shots, frequent crits',e:'krit',kad:.2,nab:7,pre:.65,ks:1,roz:.02,v:50,d:2.7,t:.6,r:.24,k:6,krit:.25,ot:.32},
samo:{n:'Submachine gun',p:'Long, fast burst',e:'kad',kad:.068,nab:34,pre:.9,ks:1,roz:.16,v:42,d:1,t:.5,r:.22,k:1.5,pc:.3,ot:.12},
kuse:{n:'Crossbow',p:'Bolt pierces a whole line',e:'prur',kad:.46,nab:5,pre:.7,ks:1,roz:0,v:56,d:6,t:.7,r:.28,k:9,pr:4,ot:.38,typ:'sip'},
kadi:{n:'Censer',p:'Explosive ball',e:'vyb',kad:.52,nab:4,pre:.95,ks:1,roz:.03,v:23,d:4.9,t:.85,r:.38,k:0,bum:2.3,ot:.45,typ:'koule'},
puska:{n:'Bone rifle',p:'One massive shot',e:'sila',kad:.85,nab:3,pre:.9,ks:1,roz:0,v:95,d:10.2,t:.35,r:.34,k:14,pr:9,ot:.8,typ:'paprsek'},
svice:{n:'Candelabra',p:'Stream of flames',e:'ohen',kad:.045,nab:60,pre:1,ks:1,roz:.36,v:17,d:.42,t:.36,r:.5,k:.4,pr:9,pc:.28,vl:{ohen:1},ot:.05,typ:'plamen'},
hromn:{n:'Storm candle',p:'Lightning jumps between targets',e:'blesk',kad:.24,nab:12,pre:.8,ks:1,roz:0,v:0,d:2,t:0,r:0,k:2,pc:.8,skok:3,ot:.2,typ:'blesk'},
zebro:{n:'Rib',p:'Flies out and back',e:'navrat',kad:.42,nab:4,pre:.55,ks:1,roz:.05,v:27,d:4.3,t:.36,r:.55,k:5,pr:99,ret:1,ot:.2,typ:'zebro'},
roj:{n:'Hive',p:'Flies find their own targets',e:'nav',kad:.11,nab:22,pre:.9,ks:1,roz:.9,v:16,d:1.42,t:1.7,r:.24,k:.6,nav:9,pc:.4,ot:.08,typ:'moucha'},
pila:{n:'Saw',p:'Blade bounces off walls',e:'odr',kad:.6,nab:3,pre:.85,ks:1,roz:0,v:24,d:3.7,t:2.2,r:.55,k:2,pr:99,od:4,opak:.22,pc:.7,ot:.3,typ:'pila'},
pist:{n:'Organ pipe',p:'Wide wave knocks everyone back',e:'vel',kad:.5,nab:5,pre:.8,ks:1,roz:0,v:22,d:3.4,t:.5,r:1.0,k:15,pr:99,rust:2.6,ot:.35,typ:'vlna'},
lebk:{n:'Skull launcher',p:'Skulls chase a target and explode',e:'lebka',kad:.48,nab:5,pre:.85,ks:1,roz:.2,v:19,d:4.6,t:1.6,r:.45,k:4,nav:4.5,bum:1.7,ot:.35,typ:'lebka'},
slzy:{n:'Widow’s tears',p:'Three ice shards that freeze',e:'mraz',kad:.26,nab:8,pre:.75,ks:3,roz:.26,v:38,d:1.42,t:.5,r:.24,k:2,pc:.6,vl:{mraz:1},ot:.2,typ:'led'},
dvoj:{n:'Twin',p:'Fires forward and backward',e:'zpet',kad:.13,nab:18,pre:.75,ks:1,roz:.06,v:44,d:1.9,t:.5,r:.23,k:3,pc:.6,vl:{zpet:1},ot:.16},
harp:{n:'Harpoon',p:'Pulls targets toward you',e:'hak',kad:.5,nab:4,pre:.7,ks:1,roz:0,v:52,d:3.7,t:.45,r:.34,k:0,pr:2,vl:{hak:2},ot:.3,typ:'harp'},
flas:{n:'Plague flask',p:'Poison cloud that spreads',e:'mor',kad:.55,nab:4,pre:.9,ks:1,roz:.03,v:20,d:1.15,t:.75,r:.36,k:0,mrak:2.1,vl:{mor:2},ot:.2,typ:'flaska'},
kosa:{n:'Blood scythe',p:'Wide arc at close range',e:'upir',kad:.4,nab:5,pre:.6,ks:1,roz:0,v:27,d:4.2,t:.15,r:1.6,k:9,pr:99,ot:.35,typ:'kosa'}};
// proměny: zbraň aspoň IV. úrovně a duše s druhého stupně dají novou zbraň se stejným základem. z = změněné hodnoty, poškození navíc o čtvrtinu
export const EVO={
brok:{n:'Widowmaker',p:'Twelve pellets, each piercing two targets',s:'prur',z:{ks:12,roz:.62,pr:2,nab:6,ot:.65}},
revo:{n:'Devil’s Six',p:'Every round ricochets to four more targets',s:'odr',z:{od:4,krit:.35,kad:.17}},
samo:{n:'Hellspitter',p:'Incendiary stream with a double magazine',s:'ohen',z:{nab:72,kad:.055,vl:{ohen:2},d:1.15}},
kuse:{n:'Ballista Choir',p:'Fan of five bolts through the whole crowd',s:'broky',z:{ks:5,roz:.34,pr:9,d:4.6}},
kadi:{n:'Black Censer',p:'Larger blast that leaves a plague cloud',s:'mor',z:{bum:3.1,mrak:2.4,vl:{mor:2},d:6}},
puska:{n:'Judgement',p:'The shot calls lightning on everyone it hits',s:'blesk',z:{vl:{blesk:5},d:12.5,kad:.72}},
svice:{n:'Dragon’s Breath',p:'Long, wide cone of fire',s:'vel',z:{t:.54,r:.76,d:.62,vl:{ohen:3}}},
hromn:{n:'Tempest',p:'Two bolts, each jumping between eight targets',s:'nav',z:{ks:2,skok:7}},
zebro:{n:'Ribcage',p:'Four ribs fan out and return',s:'broky',z:{ks:4,roz:1.3,nab:6,d:3.4}},
roj:{n:'Plague Queen',p:'Twin swarms that infect',s:'mor',z:{ks:2,roz:1.2,vl:{mor:2},nab:30}},
pila:{n:'Reaper’s Disc',p:'Two huge blades with nine bounces',s:'navrat',z:{ks:2,roz:.3,od:9,r:.8,t:3.2}},
pist:{n:'Thunder Organ',p:'Enormous wave charged with lightning',s:'blesk',z:{r:1.45,vl:{blesk:3},kad:.42}},
lebk:{n:'Burning Legion',p:'Three flaming skulls at once',s:'ohen',z:{ks:3,roz:.7,vl:{ohen:2},d:3.4}},
slzy:{n:'Glacier',p:'Seven shards that pierce and freeze',s:'prur',z:{ks:7,roz:.6,pr:2}},
dvoj:{n:'Quartet',p:'Fires in four directions',s:'kad',z:{vl:{zpet:3},kad:.11,nab:26}},
harp:{n:'Leviathan',p:'The hook explodes and drags the crowd in',s:'vyb',z:{bum:2.1,vl:{hak:4},d:5.4}},
flas:{n:'Pandemic',p:'Three flasks with larger clouds',s:'vyb',z:{ks:3,roz:.7,mrak:2.8}},
kosa:{n:'Harvest Moon',p:'Vast arc that flies back',s:'sila',z:{r:2.2,t:.2,ret:1,d:5}}};
export const EVU=4,EVD=2,jmZ=w=>w.evo?EVO[w.id].n:ZB[w.id].n,poZ=w=>w.evo?EVO[w.id].p:ZB[w.id].p,jdeEvo=(w,D)=>!w.evo&&w.ur>=EVU&&(D[EVO[w.id].s]||0)>=EVD;
// spojení: vzniknou, jakmile má hrdina všechny uvedené duše, a platí pro každou jeho zbraň
export const SP={
hmor:[['ohen','mor'],'Burning plague','Infected enemies explode on death'],boure:[['mraz','blesk'],'Ice storm','Lightning freezes'],peklo:[['ohen','vyb'],'Inferno','Explosions leave fire'],trist:[['odr','broky'],'Splinter shot','Shots split when they bounce'],bumer:[['navrat','vyb'],'Boomerang','Shots explode when they turn back'],zen:[['krit','upir'],'Blood harvest','Critical kills heal more'],hejno:[['lebka','nav'],'Flock','Skulls fly in pairs'],kul:[['prur','sila'],'Stake','Each pierce adds damage'],triska:[['mraz','vyb'],'Ice burst','Explosions freeze'],pretiz:[['kad','blesk'],'Overload','Rapid fire throws lightning'],kleste:[['hak','zpet'],'Pincers','Rear shots pull enemies in'],obr:[['vel','lebka'],'Giant skull','Skull explosions are twice as large'],
hlaven:[['kad','ohen'],'Hot barrel','Every sixth shot spews flames'],kreh:[['mraz','krit'],'Brittle','Crits shatter frozen enemies into shards'],nakaza:[['mor','nav'],'Plague swarm','Infected enemies release flies on death'],pijav:[['mor','upir'],'Leech','Deaths of infected enemies heal'],magnet:[['blesk','hak'],'Magnet','Lightning pulls its targets together'],jiskra:[['blesk','odr'],'Spark gap','Wall bounces release lightning'],delo:[['sila','vyb'],'Artillery','Explosions are 40% larger'],lavina:[['vel','odr'],'Avalanche','Each wall bounce enlarges the shot'],pilka:[['navrat','prur'],'Hacksaw','Returning shots deal double damage'],rybar:[['navrat','hak'],'Fisherman','Returning shots drag enemies'],lovec:[['nav','krit'],'Hunter','After a kill the shot flies to another target'],kartac:[['broky','sila'],'Buckshot','50% more damage at close range'],hvezda:[['zpet','broky'],'Starburst','Every fourth shot fires in eight directions'],plan:[['lebka','ohen'],'Flaming skulls','Skulls ignite the ground where they land'],moreb:[['lebka','mor'],'Plague skulls','Skulls leave poison behind'],hlad:[['lebka','upir'],'Hungry skulls','Skull hits heal a little'],kulomet:[['kad','krit'],'Machine gun','Crits return a round to the magazine'],hnev:[['upir','sila'],'Blood rage','60% more damage below half health'],para:[['ohen','mraz'],'Steam','Freezing a burning enemy causes an explosion'],kometa:[['navrat','ohen'],'Comet','Returning shots leave fire'],vytrus:[['mor','broky'],'Spores','Plague jumps to nearby enemies'],past:[['hak','vyb'],'Trap','Explosions pull enemies in'],rampouch:[['mraz','prur'],'Icicle','Piercing hits freeze'],snajpr:[['sila','krit'],'Sharpshooter','Crits are 40% stronger'],
zivly:[['ohen','mraz','blesk'],'Elements','Every twelfth hit unleashes fire, ice and lightning'],nekro:[['mor','lebka','upir'],'Necromancer','30% of kills rise as your skull'],popravci:[['krit','sila','prur'],'Verdict','Crits execute enemies below a quarter health'],supern:[['vyb','vel','ohen'],'Supernova','Explosion kills trigger another explosion'],vcely:[['nav','kad','broky'],'Queen’s swarm','Every fifth shot releases three flies'],bludny:[['odr','navrat','zpet'],'Vicious circle','Shots last 40% longer']};
export const MAXE=4;const{max}=Math;
// základ zbraně sílí s úrovní, tu dává patro
export const UR=u=>1+.55*(u-1)+.05*(u-1)**2;
// duše, které zbraň předá: vlastní a případně jedna navíc
export const duseZ=w=>{const o={...w.ef},e=ZB[w.id].e;o[e]=(o[e]||0)+1;return o};
export const pridej=(kam,co)=>{for(const k in co)kam[k]=Math.min(MAXE,(kam[k]||0)+co[k]);return kam};
// všechny duše hrdiny: uvolněné i ty v nesených zbraních
export const soucet=(duse,zbr)=>zbr.reduce((o,w)=>pridej(o,duseZ(w)),{...duse});
export const spoje=D=>Object.keys(SP).filter(k=>SP[k][0].every(q=>D[q]>0));
// st = vlastnosti z posil (procenta), up = relikvie, D = duše
export function spocti(w,up={},D={},st={}){const b=w.evo?{...ZB[w.id],...EVO[w.id].z}:ZB[w.id],q=k=>(D[k]||0)+(b.vl?.[k]||0),v=k=>(st[k]||0)/100,s=w.s={...b},u=UR(w.ur),op=up.opile?1:0,vic=b.ks>2,te=max(.35,1+v('tempo'));s.sp={};for(const k of spoje(D))s.sp[k]=1;s.ur=u*max(.3,1+v('sila'));s.zv=1+v('zivly');s.ks=b.ks+(vic?2:1)*q('broky')+(op?2:0);s.roz=b.roz+(vic?.05:.11)*q('broky')+op*.3;s.kad=b.kad/(1+.11*q('kad'))/te;s.nab=Math.ceil(b.nab*(1+.12*q('kad')+.35*(up.sklad||0)));s.pre=b.pre/(1+.1*q('kad'))/te;
 s.d=b.d*s.ur*(1+.17*q('sila'))*(1+.06*(q('prur')+q('odr')+q('vel')))*(vic?1:(1+.5*q('broky'))/(1+q('broky')))*(up.sklen?1.7:1)*(w.evo?1.25:1);s.v=b.v*(1+.06*q('sila'));s.t=b.t*(1+.07*q('sila'))*(s.sp.bludny?1.4:1)*max(.5,1+v('dosah'));s.pr=(b.pr||0)+q('prur');s.od=(b.od||0)+q('odr')*(b.od?2:1)+(s.sp.bludny?1:0);s.nav=(b.nav||0)+2.2*q('nav');s.ret=(b.ret||0)+(q('navrat')>0?1:0)+(q('navrat')>2?1:0);s.r=b.r*(1+.18*q('vel'));s.k=b.k*(1+.35*q('vel'));s.krit=(b.krit||.05)+.09*q('krit')+v('krit');s.skok=b.skok||0;s.pc=b.pc||1;for(const k of['ohen','mraz','mor','blesk','vyb','lebka','zpet','hak','upir','vel'])s['e_'+k]=q(k);
 const p=[['ohen','#ff8a1a'],['mraz','#9fe8ff'],['mor','#a8ff2e'],['blesk','#8fb8ff'],['vyb','#ff5a1a'],['krit','#ff4a5a']].filter(([k])=>q(k)).sort((a,c)=>q(c[0])-q(a[0]));s.bar=p[0]?.[1]||'#bfe6ff';s.bar2=p[1]?.[1]||s.bar;s.dos=b.typ=='blesk'?(8.5+1.2*q('nav'))*max(.6,1+v('dosah')):s.v*s.t+(b.typ=='kosa'?1.2:.3);return s}
export const nova=(id,ur=1,ef={})=>({id,ur,ef:{...ef},nab:99,pre:0});
// přepočet papírové síly na naměřenou (horda i jeden cíl), jen pro karty v kramu
export const VK={puska:1.4,harp:2.6,flas:9.5,brok:.85,kuse:1.3,zebro:1.7,kosa:1.6,revo:1.05,samo:1,hromn:1.85,svice:1.75,pist:2.1,kadi:1.65,lebk:1.5,dvoj:1.05,slzy:.95,roj:1.15,pila:.8};
// speciální útoky, nabíjí je uhýbání
export const SPEC={brok:['Salvo','Three waves of pellets in all directions'],revo:['High noon','Time slows, six guaranteed hits'],samo:['Hailstorm','Two seconds without reloading'],kuse:['Gate','Nine bolts side by side'],kadi:['Air raid','Line of explosions ahead of you'],puska:['Cannon shot','Beam through the whole horde'],svice:['Ring of fire','Flames spread around you'],hromn:['Storm','Twelve lightning strikes on targets'],zebro:['Cage','Ribs circle you and block shots'],roj:['Queen','Releases the whole hive'],pila:['Buzzsaws','Three giant blades'],pist:['Conductor','Clears shots and stuns'],lebk:['Giant','Large skull with a large explosion'],slzy:['Ice age','Freezes everything nearby'],dvoj:['Double','Fires alongside you for six seconds'],harp:['Vortex','Pulls everyone to one spot'],flas:['Epidemic','Infects everyone nearby'],kosa:['Reaping','Three lunges through enemies']};
