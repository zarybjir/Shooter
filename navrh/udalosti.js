// Události: krátká setkání s volbou. vol = [popis, důsledek, podmínka(G) nebo 0, akce(H,G)], akce vrací větu, která se ukáže jako výsledek. H jsou pomocné funkce z posily.js.
import{R,los,mich,min,max,round}from'./pomoc.js';import{RE}from'./relikvie.js';import{EF,ZB,jmZ}from'./zbrane.js';
const jm=k=>EF[k][0].replace('+','');
export const UD={
prevoz:{n:'The Ferryman',ik:'prevoz',m:'socha',t:'A ferryman waits beside a dry riverbed and holds out an open hand.',vol:[
 ['Pay 25 coins','Restores all health, +3 maximum health',G=>G.mince>=25,(H,G)=>{G.mince-=25;H.stat('zivot',3);H.lec(999);return 'The river rises for a moment and washes your wounds.'}],
 ['Pay in blood','Lose 5 health, gain a random soul',G=>G.h.hp>6,(H,G)=>{H.zran(5);return `The soul of ${H.duse()} climbs into your satchel.`}],
 ['Walk along the bank','Nothing happens',0,()=>'The ferryman closes his hand.']]},
rakev:{n:'The Open Coffin',ik:'rakev',m:'rakevO',t:'The lid lies aside. Something inside is still breathing.',vol:[
 ['Reach inside','Three in five: a relic. Otherwise lose 7 health',0,(H,G)=>{if(R()<.6)return `You pull out ${H.relikvie()}.`;H.zran(7);return 'It bites.'}],
 ['Nail it shut','+2 armor',0,H=>{H.stat('pancir',2);return 'The breathing stops. The nails were good iron.'}],
 ['Leave it open','+15 coins from the lining',0,(H,G)=>{H.mince(15);return 'The lining was sewn with coins.'}]]},
vaha:{n:'The Crooked Scale',ik:'vaha',m:'oltar',t:'A brass scale hangs over the altar. One pan is empty, the other is heavy with something unseen.',vol:[
 ['Lay down a relic','Trade a random relic for two others',G=>G.rel.length>0,(H,G)=>{const k=H.ztratRel();return `${RE[k][0]} sinks out of sight. In its place: ${H.relikvie()} and ${H.relikvie()}.`}],
 ['Lay down a weapon','Trade your weakest floating weapon for 3 talent points',G=>G.h.zbr.length>1,(H,G)=>{const w=H.ztratZbr();G.bodN=(G.bodN||0)+3;return `${jmZ(w)} turns to dust on the pan.`}],
 ['Steady the pan','+6% crit chance, −2 maximum health',0,H=>{H.stat('krit',6);H.stat('zivot',-2);return 'It balances, at a price.'}]]},
obesenec:{n:'The Hanged Man',ik:'obesenec',m:'stromN',t:'He turns slowly on the rope and speaks without moving his lips. He offers advice.',vol:[
 ['“Strike harder”','+12% damage, −3 maximum health',0,H=>{H.stat('sila',12);H.stat('zivot',-3);return 'Your hands feel heavier.'}],
 ['“Strike sooner”','+12% fire rate, −5% move speed',0,H=>{H.stat('tempo',12);H.stat('pohyb',-5);return 'Your fingers move before you think.'}],
 ['Cut him down','+1 talent point',0,(H,G)=>{G.bodN=(G.bodN||0)+1;return 'He thanks you and walks into the wall.'}]]},
kovar:{n:'The Blind Smith',ik:'kovar',m:'kovadl',t:'He weighs your weapon in his palms and names its faults without looking.',vol:[
 ['Let him sharpen it','30 coins: the weapon in hand gains a level',G=>G.mince>=30,(H,G)=>{G.mince-=30;const w=G.h.zbr[G.h.iz];w.ur++;H.prepocti();return `${jmZ(w)} comes back brighter.`}],
 ['Let him melt it','The weapon in hand becomes a random one, one level higher',0,(H,G)=>{const w=H.promen();return `He hands you a ${ZB[w.id].n.toLowerCase()}, still hot.`}],
 ['Work the bellows','+20 explosion damage',0,H=>{H.stat('vybuch',20);return 'The heat stays in your lungs.'}]]},
jmeno:{n:'The Nameless Grave',ik:'jmeno',m:'nahrob',t:'The stone is blank and the soil is fresh. A chisel lies on top.',vol:[
 ['Carve your own name','+6 maximum health, the next fight is hunted',0,(H,G)=>{H.stat('zivot',6);G.pristi='lov';return 'Somewhere below, someone reads it aloud.'}],
 ['Dig','20 coins, the next fight is a swarm',0,(H,G)=>{H.mince(20);G.pristi='dav';return 'You are not the first to dig here.'}],
 ['Say a prayer','Restores 40% health',0,(H,G)=>{H.lec(round(G.h.mhp*.4));return 'The silence answers kindly.'}]]},
sbor:{n:'The Choir of Skulls',ik:'sbor',m:'hromada',t:'Forty skulls on forty shelves draw breath at the same time.',vol:[
 ['Sing with them','Spells are 20% stronger for the rest of the run',0,(H,G)=>{G.kouzS=(G.kouzS||1)*1.2;return 'You learn the second voice.'}],
 ['Conduct','+30% heat',0,H=>{H.stat('zar',30);return 'They follow your hand exactly.'}],
 ['Take one from the shelf','+16% haunting',0,H=>{H.stat('duch',16);return 'It hums whenever your weapons move.'}]]},
zrcadlo:{n:'The Dust Mirror',ik:'zrcadlo',m:'zrcadlo',t:'Your reflection arrives a moment late and holds things you do not.',vol:[
 ['Take what it holds','Copy one of your relics',G=>G.rel.some(k=>RE[k][2]==1),(H,G)=>{const k=los(G.rel.filter(k=>RE[k][2]==1));H.dejRel(k);return `Now there are two: ${RE[k][0]}.`}],
 ['Trade places','Damage +20%, armor −4',0,H=>{H.stat('sila',20);H.stat('pancir',-4);return 'The room is reversed. You are too.'}],
 ['Break it','Two random upgrades, lose 4 health',G=>G.h.hp>5,(H,G)=>{H.zran(4);return `The shards cut in two places: ${H.nahS()} and ${H.nahS()}.`}]]},
hrac:{n:'The Gambler',ik:'hrac',m:'sarkofag',t:'He deals cards on a sarcophagus lid. The deck is missing its hearts.',vol:[
 ['Bet 20 coins','Even odds: win 55 coins or lose the bet',G=>G.mince>=20,(H,G)=>{G.mince-=20;if(R()<.5){H.mince(55);return 'He turns over his last card and laughs.'}return 'He sweeps the coins into his sleeve.'}],
 ['Bet your health','Two in three: a rare relic. Otherwise health falls to a quarter',G=>G.h.hp>G.h.mhp*.3,(H,G)=>{if(R()<.67)return `He pushes ${H.relikvie(2)} across the lid.`;G.h.hp=max(1,round(G.h.mhp*.25));return 'He collects.'}],
 ['Watch a round','+14 luck',0,H=>{H.stat('stesti',14);return 'You see how it is done.'}]]},
svickar:{n:'The Candle Maker',ik:'svickar',m:'svicen',t:'Every candle on her table burns with a different name.',vol:[
 ['Give her a soul','Lose the weakest soul, all others grow by one',G=>Object.keys(G.duse).length>1,(H,G)=>{const k=H.ztratDuse();for(const q in G.duse)G.duse[q]=min(4,G.duse[q]+1);H.prepocti();return `The soul of ${jm(k)} burns, the rest lean closer to the light.`}],
 ['Buy a light','15 coins: the whole floor appears on the map',G=>G.mince>=15&&G.rez=='kobka',(H,G)=>{G.mince-=15;H.mapa();return 'You see every door at once.'}],
 ['Take the wax','+18% elements',0,H=>{H.stat('zivly',18);return 'It never quite cools.'}]]},
andel:{n:'The Weeping Angel',ik:'andel',m:'socha',t:'Water runs down the stone face and collects in the palms. Something glitters at the bottom.',vol:[
 ['Reach for it','A cursed relic',0,H=>`Your hand comes out with ${H.relikvie(3)}.`],
 ['Wash your hands','Lose a cursed relic, gain 3 talent points',G=>G.rel.some(k=>RE[k][2]==3),(H,G)=>{const k=H.ztratRel(3);G.bodN=(G.bodN||0)+3;return `${RE[k][0]} dissolves.`}],
 ['Drink','Restores 25% health, +2 regeneration',0,(H,G)=>{H.stat('regen',2);H.lec(round(G.h.mhp*.25));return 'Cold, and a little salty.'}]]},
kopac:{n:'The Old Digger',ik:'stary',m:'hrob',t:'He has been digging the same hole for thirty years and is glad of the company.',vol:[
 ['Ask about the trade','+40% shovel damage',0,H=>{H.stat('lopata',40);return '“Let the blade do it,” he says, for an hour.'}],
 ['Ask about the dead','+2 talent points, lose 4 health',G=>G.h.hp>5,(H,G)=>{H.zran(4);G.bodN=(G.bodN||0)+2;return 'You did not need to know all of it.'}],
 ['Ask about the walls','Marks the secret room on the map, +8 coins',G=>G.rez=='kobka',(H,G)=>{H.mince(8);H.mapa('tajna');return '“Third stone from the left. Hit it properly.”'}]]},
kniha:{n:'The Chained Book',ik:'kniha',m:'knihy',t:'The pages turn on their own and stop where your name should be.',vol:[
 ['Read aloud','+2 talent points, the next fight is silent',0,(H,G)=>{G.bodN=(G.bodN||0)+2;G.pristi='tich';return 'The last word takes the others with it.'}],
 ['Tear out a page','A random soul, lose 3 maximum health',0,H=>{const d=H.duse();H.stat('zivot',-3);return `The page folds itself into the soul of ${d}.`}],
 ['Break the chain','+10% crit chance, enemies of the next fight are faster',0,(H,G)=>{H.stat('krit',10);G.pristi='krev';return 'It flaps away between the shelves.'}]]}};
export const dalsiUd=G=>{if(!G.udP?.length)G.udP=mich(Object.keys(UD));return G.udP.pop()};
