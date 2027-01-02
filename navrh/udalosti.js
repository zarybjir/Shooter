// Události: krátká setkání s volbou. vol = [popis, důsledek, podmínka(G) nebo 0, akce(H,G)], akce vrací větu, která se ukáže jako výsledek. H jsou pomocné funkce z posily.js.
import{ucZ}from'./zvyky.js';import{R,los,mich,min,max,round}from'./pomoc.js';import{RE,TROFEJ}from'./relikvie.js';import{EF,ZB,jmZ}from'./zbrane.js';import{UD2,nasledky}from'./udalosti2.js';import{svet}from'./seminko.js';import{tretiJde}from'./hlasyVyber.js';
// sliby u oltáře: mírnější kletby z hlubin (hlubina.js) a jejich věta
const SLIB={kratky:'the fallen get up again after three seconds.',vapno:'the dead burst a moment after they fall.',pudr:'the weapon reloads only while you are moving.',hladmince:'coins on the ground are gone after three seconds.',lebky:'the first hit on every enemy does nothing.',uhliky:'your dodges leave embers that burn you as well.'};
const jm=k=>EF[k][0].replace('+','');
export const UD={
// gotický oltář v kapli (domPlan.js): jen tam, náhodně se neobjeví. Krev je totéž co krvavý oltář, slib je kletba z hlubin.
obet:{n:'The Offering Bowl',ik:'m_oltar',m:'oltar',skr:1,kdy:()=>false,t:'The saints above the altar have no faces left. The bowl in front of them is empty and very clean.',vol:[
 ['Fill it','Lose 30% of maximum health, gain an extra upgrade',0,(H,G)=>{H.zran(max(1,round(G.h.mhp*.3)));G.urov++;return 'The bowl does not overflow. It never does.'}],
 ['Leave a relic in it','Trade a random relic for 2 talent points and 30 coins',G=>G.rel.length>0,(H,G)=>{const k=H.ztratRel();G.bodN=(G.bodN||0)+2;H.mince(30);return `${RE[k][0]} is gone before you let go of it.`}],
 ['Make a vow','Gain a relic and a random curse until the end of the run',0,(H,G)=>{const l=Object.keys(SLIB).filter(k=>!(G.klet||[]).includes(k)),k=l.length?los(l):'pudr';H.kletba(k);return `You receive ${H.relikvie()}. In return: ${SLIB[k]}`}],
 ['Leave it empty','Nothing happens',0,()=>'Nobody has asked you for anything.']]},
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
 ['Lay down your weapon','Both its attacks lose a level, you gain 3 talent points',G=>G.h.zbr[0].ur>1,(H,G)=>{const w=H.oslab();G.bodN=(G.bodN||0)+3;return `${jmZ(w)} comes back lighter than it went.`}],
 ['Steady the pan',ucZ('zbytek')+'. −2 maximum health',0,H=>{H.zvyk('zbytek');H.stat('zivot',-2);return 'It balances, at a price. Nothing is wasted now.'}]]},
obesenec:{n:'The Hanged Man',ik:'obesenec',m:'stromN',t:'He turns slowly on the rope and speaks without moving his lips. He offers advice.',vol:[
 ['“Strike harder”','+12% damage, −3 maximum health',0,H=>{H.stat('sila',12);H.stat('zivot',-3);return 'Your hands feel heavier.'}],
 ['“Strike back”',ucZ('zast')+'',0,H=>{H.zvyk('zast');return 'He tells you who did it. He has had time to think about it.'}],
 ['Cut him down','+1 talent point',0,(H,G)=>{G.bodN=(G.bodN||0)+1;return 'He thanks you and walks into the wall.'}]]},
kovar:{n:'The Blind Smith',ik:'kovar',m:'kovadl',t:'He weighs your weapon in his palms and names its faults without looking.',vol:[
 ['Let him sharpen it','30 coins: the primary attack of your weapon gains a level',G=>G.mince>=30,(H,G)=>{G.mince-=30;const w=G.h.zbr[0];w.ur++;H.prepocti();return `${jmZ(w)} comes back brighter.`}],
 ['Let him melt it','Your weapon becomes a random one, one level higher',0,(H,G)=>{const w=H.promen();return `He hands you a ${ZB[w.id].n.toLowerCase()}, still hot.`}],
 ['Work the bellows',ucZ('hlaven')+'',0,H=>{H.zvyk('hlaven');return 'The heat stays in your hands.'}]]},
jmeno:{n:'The Nameless Grave',ik:'jmeno',m:'nahrob',t:'The stone is blank and the soil is fresh. A chisel lies on top.',vol:[
 ['Carve your own name','+6 maximum health, the next fight is hunted',0,(H,G)=>{H.stat('zivot',6);G.pristi='lov';return 'Somewhere below, someone reads it aloud.'}],
 ['Dig','20 coins, the next fight is a swarm',0,(H,G)=>{H.mince(20);G.pristi='dav';return 'You are not the first to dig here.'}],
 ['Say a prayer','Restores 40% health',0,(H,G)=>{H.lec(round(G.h.mhp*.4));return 'The silence answers kindly.'}]]},
sbor:{n:'The Choir of Skulls',ik:'sbor',m:'hromada',t:'Forty skulls on forty shelves draw breath at the same time.',vol:[
 ['Sing with them','Spells are 20% stronger for the rest of the run',0,(H,G)=>{G.kouzS=(G.kouzS||1)*1.2;return 'You learn the second voice.'}],
 ['Conduct',ucZ('sbor')+'',0,H=>{H.zvyk('sbor');return 'They follow your hand exactly.'}],
 ['Take one from the shelf','+16% haunting',0,H=>{H.stat('duch',16);return 'It hums whenever your weapon moves.'}]]},
zrcadlo:{n:'The Dust Mirror',ik:'zrcadlo',m:'zrcadlo',t:'Your reflection arrives a moment late and holds things you do not.',vol:[
 ['Take what it holds','Copy one of your relics',G=>G.rel.some(k=>RE[k][2]==1),(H,G)=>{const k=los(G.rel.filter(k=>RE[k][2]==1));H.dejRel(k);return `Now there are two: ${RE[k][0]}.`}],
 ['Trade places','Damage +20%, armor −4',0,H=>{H.stat('sila',20);H.stat('pancir',-4);return 'The room is reversed. You are too.'}],
 ['Break it','Two random upgrades, lose 4 health',G=>G.h.hp>5,(H,G)=>{H.zran(4);return `The shards cut in two places: ${H.nahS()} and ${H.nahS()}.`}]]},
hrac:{n:'The Gambler',ik:'hrac',m:'sarkofag',t:'He deals cards on a sarcophagus lid. The deck is missing its hearts.',vol:[
 ['Bet 20 coins','Even odds: win 55 coins or lose the bet',G=>G.mince>=20,(H,G)=>{G.mince-=20;if(R()<.5){H.mince(55);return 'He turns over his last card and laughs.'}return 'He sweeps the coins into his sleeve.'}],
 ['Bet your health','Two in three: a rare relic. Otherwise health falls to a quarter',G=>G.h.hp>G.h.mhp*.3,(H,G)=>{if(R()<.67)return `He pushes ${H.relikvie(2)} across the lid.`;G.h.hp=max(1,round(G.h.mhp*.25));return 'He collects.'}],
 ['Watch how he leaves',ucZ('rozlouc')+'',0,H=>{H.zvyk('rozlouc');return 'He stands up from the table and nobody sees him do it.'}]]},
svickar:{n:'The Candle Maker',ik:'svickar',m:'svicen',t:'Every candle on her table burns with a different name.',vol:[
 ['Give her a soul','Lose the weakest soul, all others grow by one',G=>Object.keys(G.duse).length>1,(H,G)=>{const k=H.ztratDuse();for(const q in G.duse)G.duse[q]=min(4,G.duse[q]+1);H.prepocti();return `The soul of ${jm(k)} burns, the rest lean closer to the light.`}],
 ['Buy a light','15 coins: the whole floor appears on the map',G=>G.mince>=15&&G.rez=='kobka',(H,G)=>{G.mince-=15;H.mapa();return 'You see every door at once.'}],
 ['Take the wax','+18% elements',0,H=>{H.stat('zivly',18);return 'It never quite cools.'}]]},
andel:{n:'The Weeping Angel',ik:'andel',m:'socha',t:'Water runs down the stone face and collects in the palms. Something glitters at the bottom.',vol:[
 ['Reach for it','A cursed relic',0,H=>`Your hand comes out with ${H.relikvie(3)}.`],
 ['Wash your hands','Lose a cursed relic, gain 3 talent points',G=>G.rel.some(k=>RE[k][2]==3),(H,G)=>{const k=H.ztratRel(3);G.bodN=(G.bodN||0)+3;return `${RE[k][0]} dissolves.`}],
 ['Drink','Restores 25% health, +2 regeneration',0,(H,G)=>{H.stat('regen',2);H.lec(round(G.h.mhp*.25));return 'Cold, and a little salty.'}]]},
kopac:{n:'The Old Digger',ik:'stary',m:'hrob',t:'He has been digging the same hole for thirty years and is glad of the company.',vol:[
 ['Ask about the trade',ucZ('dokonci')+'',0,H=>{H.zvyk('dokonci');return '“Let the blade do it,” he says, for an hour.'}],
 ['Ask about the dead','+2 talent points, lose 4 health',G=>G.h.hp>5,(H,G)=>{H.zran(4);G.bodN=(G.bodN||0)+2;return 'You did not need to know all of it.'}],
 ['Ask about the walls','Marks the secret room on the map, +8 coins',G=>G.rez=='kobka',(H,G)=>{H.mince(8);H.mapa('tajna');return '“Third stone from the left. Hit it properly.”'}]]},
kniha:{n:'The Chained Book',ik:'kniha',m:'knihy',t:'The pages turn on their own and stop where your name should be.',vol:[
 ['Read aloud','+2 talent points, the next fight is silent',0,(H,G)=>{G.bodN=(G.bodN||0)+2;G.pristi='tich';return 'The last word takes the others with it.'}],
 ['Tear out a page','A random soul, lose 3 maximum health',0,H=>{const d=H.duse();H.stat('zivot',-3);return `The page folds itself into the soul of ${d}.`}],
 ['Break the chain','+10% crit chance, enemies of the next fight are faster',0,(H,G)=>{H.stat('krit',10);G.pristi='krev';return 'It flaps away between the shelves.'}]]}};
// vzácná setkání (vz): zhruba jedno za deset setkání, v jednom běhu nejvýš jedno
Object.assign(UD,{
hostina:{vz:1,n:'The Long Table',ik:'hostina',m:'hostina',t:'A dinner is laid for twelve. Everyone you have buried is seated and eating politely. One chair is empty. Your name is on the card.',vol:[
 ['Sit down','A trophy that belongs to one of them. The next fight is worse for it',0,(H,G)=>{G.pristi='lov';const l=Object.values(TROFEJ).filter(k=>!G.up[k]);if(!l.length)return 'Nobody passes you anything.';const k=los(l);H.dejRel(k);return `Somebody passes you ${RE[k][0]} instead of the salt.`}],
 ['Ask who is paying','+60 coins',0,H=>{H.mince(60);return 'They all look at you. Then they start a collection.'}],
 ['Take a plate to go','Restores all health, +8 health',0,(H,G)=>{H.stat('zivot',8);H.lec(G.h.mhp);return 'Nobody minds. There has always been too much food.'}]]},
telefon:{vz:1,n:'The Telephone',ik:'telefon',m:'telefon',t:'A telephone on a small table, far below the ground. The wire goes straight down. It rings.',vol:[
 ['Answer','+4 talent points',0,(H,G)=>{G.bodN=(G.bodN||0)+4;return 'Breathing. Then, very close: “Are you coming?”'}],
 ['Let it ring','+30 luck, +12% haunting',0,H=>{H.stat('stesti',30);H.stat('duch',12);return 'It stops. Then every phone above you starts.'}],
 ['Call your own number','A rare relic, lose a quarter of your health',G=>G.h.hp>G.h.mhp*.4,(H,G)=>{H.zran(round(G.h.mhp*.25));return `It is answered at once. Your own voice tells you where ${H.relikvie(2)} is hidden, and asks you to hurry.`}]]},
pes_:{vz:1,n:'The Dog',ik:'pes_',m:'pesak',t:'A dog lies on a grave and will not leave. It has been waiting for someone to come back. Everyone else already has.',vol:[
 ['Sit with it','Restores all health, +5 regeneration',0,(H,G)=>{H.stat('regen',5);H.lec(G.h.mhp);return 'You sit for a while. It is warm. That is unusual down here.'}],
 ['Follow it','The whole floor and its secrets appear on the map, +25 coins',G=>G.rez=='kobka',H=>{H.mapa();H.mince(25);return 'It knows every door down here.'}],
 ['Dig where it lies','A weapon soul and 40 coins. The dog will not forgive you',0,H=>{const d=H.duse();H.mince(40);H.stat('stesti',-10);return `Under the dog: a box, 40 coins and the soul of ${d}. It watches you count.`}]]},
divadlo:{vz:1,n:'The Small Theatre',ik:'divadlo',m:'divadlo',t:'A puppet stage no bigger than a coffin. The puppet on it has your hat, your coat and your spade. It has just finished digging.',vol:[
 ['Applaud','+25% damage, +25% fire rate, −8 health',G=>G.h.mhp>16,H=>{H.stat('sila',25);H.stat('tempo',25);H.stat('zivot',-8);return 'It bows. You feel your own back bend.'}],
 ['Look behind the stage','A trophy of the puppeteer',G=>!G.up.nitky,H=>{H.dejRel('nitky');return 'Nobody is there. The strings go straight up into the dark.'}],
 ['Cut one string','Both attacks of your weapon gain a level',0,(H,G)=>{G.h.zbr[0].ur++;G.h.zbr[0].u2++;H.prepocti();return 'Its right arm drops. Yours feels lighter.'}]]},
snih_:{vz:1,n:'Snow',ik:'snih_',m:'kopecS_',t:'It is snowing in one corner of the room. There is no hole in the ceiling. Under the snow is a mound the size of a person, and no stone.',vol:[
 ['Clear the snow','+3 talent points, +20% spell strength',0,(H,G)=>{G.bodN=(G.bodN||0)+3;G.kouzS=(G.kouzS||1)*1.2;return 'The ground beneath is soft. Somebody dug here first, and dug properly.'}],
 ['Leave a coin','−10 coins. A guardian angel for this floor',G=>G.mince>=10,(H,G)=>{G.mince-=10;G.andel=(G.andel||0)+1;return 'The coin sinks without a sound.'}],
 ['Lie down','+20 health, the next fight is freezing',0,(H,G)=>{H.stat('zivot',20);G.pristi='mraz';return 'It is exactly your size. You get up again.'}]]}});
// konec na poli: volba, která rozhodne, kdo zůstane dole
UD.konec_={skr:1,n:'Death',ik:'r_hrobnik',m:'hrob',t:'It has your face, and the string is tied to its hand. “Let me up,” it says. “They could not hold me without you.”',get vol(){return tretiJde()?KON:KON.slice(0,2)}};
const KON=[
 ['Let Death out','People will die again. The dead will rest',0,(H,G)=>{G.konecV=0;return 'You take its hand. All over the world, the dead stop walking.'}],
 ['Cut the string','Nobody will ever die. Nobody will ever rest',0,(H,G)=>{G.konecV=1;return '“Then it is your world,” it says. You fill in the grave.'}],
 // skrytý konec: jen pro toho, kdo viděl oba a pohřbil každého bosse
 ['Take its place','It has had your face long enough',0,(H,G)=>{G.konecV=2;return '“You are never late,” it says, and it gives you the list. It is very long. Your own street is at the top.'}]];
Object.assign(UD,UD2);export{nasledky};
// pokračování z minulých běhů má přednost (nejvýš jedno na patro), pak vzácné, pak běžná bez opakování
export const dalsiUd=G=>{const jde=k=>!UD[k].kdy||UD[k].kdy(G),p=Object.keys(UD).filter(k=>UD[k].ret&&jde(k)&&!(G.udB||(G.udB=[])).includes(k)).sort((a,b)=>UD[b].ret-UD[a].ret);
 if(p.length&&(UD[p[0]].ret>1||R()<.6)){const k=UD[p[0]].ret>1?p[0]:los(p);G.udB.push(k);return k}
 if(!G.udV&&(G.udPul||R()<.04)){G.udV=1;return los(Object.keys(UD).filter(k=>UD[k].vz))}
 // pořadí je dané semínkem na celý běh, takže nezáleží na tom, co se mezitím stalo
 const X=G.udX||(G.udX=[]);let l=svet('setkani',()=>mich(Object.keys(UD).filter(k=>!UD[k].vz&&!UD[k].skr&&!UD[k].ret)));let k=l.find(k=>!X.includes(k)&&jde(k));if(!k){X.length=0;k=l.find(jde)||'prevoz'}X.push(k);return k};
