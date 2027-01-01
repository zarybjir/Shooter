// Další setkání. kdy(G) = podmínka nabídky, ret = pokračování příběhu z minulého běhu (dostane přednost), T(G) = paměť přes běhy (ul.tv).
// H.pozdeji(n,f) vrátí se k volbě po n vyčištěných síních nebo vlnách; f vrací větu, která se ukáže.
import{ucZ}from'./zvyky.js';import{R,los,min,max,round}from'./pomoc.js';import{RE}from'./relikvie.js';import{EF,jmZ}from'./zbrane.js';import{ul,uloz}from'./ulozeni.js';
export const T=G=>G.zkus?(G.tvZ||(G.tvZ={})):(ul.tv||(ul.tv={}));
const zap=(G,k,v)=>{T(G)[k]=v;if(!G.zkus)uloz()},je=(k,v)=>G=>T(G)[k]===v&&T(G)[k+'B']!==(G.behC||0),bylo=(G,k,v)=>{zap(G,k,v);T(G)[k+'B']=G.behC||0;if(!G.zkus)uloz()},jeste=k=>G=>T(G)[k]==null;
const jm=k=>EF[k][0].replace('+','');
export const UD2={
// ---------- dopis ----------
dopis1:{n:'The Letter',ik:'jmeno',m:'nahrob',kdy:jeste('dopis'),t:'A sealed letter is pinned to a headstone. The name on it is not the name on the stone.',vol:[
 ['Take it with you','Someone further down may be waiting for it',0,(H,G)=>{bylo(G,'dopis','nese');return 'It is heavier than paper should be.'}],
 ['Open it','+2 talent points',0,(H,G)=>{G.bodN=(G.bodN||0)+2;zap(G,'dopis','cetl');return 'It is a list of small apologies. Most of them are for being late.'}]]},
dopis2:{n:'The Addressee',ik:'prevoz',m:'socha',ret:1,kdy:je('dopis','nese'),t:'An old woman sits on her own coffin and holds out a hand. “You took your time,” she says.',vol:[
 ['Give her the letter','She writes an answer. Come back for it',0,(H,G)=>{bylo(G,'dopis','odpoved');H.lec(G.h.mhp);return 'She reads it twice and asks for a pencil. Your wounds have closed by the time she finds one.'}],
 ['Read it to her','A rare relic',0,(H,G)=>{zap(G,'dopis','hotovo');return `She laughs where nobody else would, and leaves you ${H.relikvie(2)}.`}]]},
dopis3:{n:'The Answer',ik:'jmeno',m:'nahrob',ret:1,kdy:je('dopis','odpoved'),t:'The same headstone. The pin holds a new letter, and this one has your name on it.',vol:[
 ['Read it','+6 talent points',0,(H,G)=>{G.bodN=(G.bodN||0)+6;zap(G,'dopis','hotovo');return '“Thank you. Do not keep yours waiting as long as I did.”'}],
 ['Put it in your pocket unread','Two rare relics',0,(H,G)=>{zap(G,'dopis','hotovo');return `Behind the letter were ${H.relikvie(2)} and ${H.relikvie(2)}.`}]]},
// ---------- kluk s lucernou ----------
kluk1:{n:'The Boy With a Lantern',ik:'svickar',m:'svicen',kdy:jeste('kluk'),t:'A boy of about nine holds up a lantern without a flame. He asks which way is home.',vol:[
 ['Point up','He leaves. +20 coins from his pocket',0,(H,G)=>{H.mince(20);bylo(G,'kluk','nahoru');return 'He thanks you and walks in the opposite direction.'}],
 ['Light his lantern','Lose 4 health. The whole floor appears on the map',G=>G.h.hp>5&&G.rez=='kobka',(H,G)=>{H.zran(4);H.mapa();bylo(G,'kluk','svetlo');return 'The flame takes something from your fingers. Now both of you can see.'}]]},
kluk2:{n:'The Boy, Further Down',ik:'svickar',m:'svicen',ret:1,kdy:G=>['nahoru','svetlo'].includes(T(G).kluk)&&T(G).klukB!==(G.behC||0),t:'The same boy, one floor lower than last time. “I think it is this way,” he says. It is not.',vol:[
 ['Walk with him','The next fight is hunted. He pays you back later',0,(H,G)=>{G.pristi='lov';bylo(G,'kluk','spolu');H.pozdeji(2,(H,G)=>`The boy left something at the door: ${H.relikvie()}.`);return 'He holds your sleeve and names every kind of beetle he knows.'}],
 ['Tell him he is dead','+4 talent points',0,(H,G)=>{G.bodN=(G.bodN||0)+4;zap(G,'kluk','vi');return '“Oh,” he says. “That explains the lunches.”'}]]},
kluk3:{n:'The Boy at the Gate',ik:'svickar',m:'svicen',ret:1,kdy:je('kluk','spolu'),t:'He is sitting by a small grave with a small stone. He has already cleaned the letters. “Found it,” he says.',vol:[
 ['Dig it for him','A guardian angel for this floor, +12 health',0,(H,G)=>{G.andel=(G.andel||0)+1;H.stat('zivot',12);zap(G,'kluk','doma');return 'It takes four strokes. He gives you the lantern and pulls the ground up like a blanket.'}],
 ['Sit with him first','Restores all health, +3 regeneration, a relic',0,(H,G)=>{H.lec(G.h.mhp);H.stat('regen',3);zap(G,'kluk','doma');return `You talk about beetles until the lantern goes out. Inside it was ${H.relikvie(2)}.`}]]},
// ---------- okov ----------
okov1:{n:'The Rope in the Wall',ik:'m_studna',m:'fontana',kdy:jeste('okov'),t:'A rope runs out of one wall and into another. It is under tension. Something at the far end is heavy.',vol:[
 ['Pull','Lose 3 health. It moves a little',G=>G.h.hp>4,(H,G)=>{H.zran(3);bylo(G,'okov',1);H.mince(15);return 'An arm’s length of rope and 15 coins that were caught in it. You tie a knot so it cannot slip back.'}],
 ['Cut it','+2 to the primary level of the weapon in hand',0,(H,G)=>{G.h.zbr[G.h.iz].ur+=2;H.prepocti();zap(G,'okov','pryc');return 'Far away, something large sits down.'}]]},
okov2:{n:'The Knot',ik:'m_studna',m:'fontana',ret:1,kdy:je('okov',1),t:'The rope again, in a different wall. Your knot is still in it, and it has come closer.',vol:[
 ['Pull harder','Lose 6 health, gain a random soul',G=>G.h.hp>7,(H,G)=>{H.zran(6);bylo(G,'okov',2);return `The soul of ${H.duse()} was holding on to it. You tie a second knot.`}],
 ['Leave it for today','+10 health',0,(H,G)=>{H.stat('zivot',10);return 'You rest with your back against the tight rope. It hums.'}]]},
okov3:{n:'The Far End',ik:'kl_zvon',m:'zvon',ret:1,kdy:je('okov',2),t:'Two knots. One more pull and it will be through the wall.',vol:[
 ['Pull it out','A string that cuts the dead, and a trophy',0,(H,G)=>{zap(G,'okov','hotovo');if(!G.up.struna)H.dejRel('struna');return `A bell, no bigger than a fist, and wrapped around it ${H.trofej()}. It rings once and will not ring again.`}],
 ['Let go','+5 talent points',0,(H,G)=>{G.bodN=(G.bodN||0)+5;zap(G,'okov','hotovo');return 'The rope shoots back into the dark. A long time later you hear a very polite knock.'}]]},
// ---------- druhý kopáč ----------
kolega1:{n:'A Shovel in the Dark',ik:'stary',m:'hrob',kdy:jeste('kolega'),t:'Someone is digging on the other side of the wall. When you stop, they stop.',vol:[
 ['Knock','Marks the secret room on the map',G=>G.rez=='kobka',(H,G)=>{H.mapa('tajna');bylo(G,'kolega',1);return 'Two knocks come back. Then a third, lower down, pointing the way.'}],
 ['Dig faster than them','+50% shovel damage, lose 3 health',0,(H,G)=>{H.stat('lopata',50);H.zran(3);bylo(G,'kolega',1);return 'You win. Nobody complains.'}]]},
kolega2:{n:'The Hole Between You',ik:'stary',m:'hrob',ret:1,kdy:je('kolega',1),t:'This time there is a hole in the wall the size of a hand. A hand comes through it, holding a spade much like yours.',vol:[
 ['Trade spades','Lose your shovel bonuses, both attacks of every weapon gain a level',G=>(G.st.lopata||0)>0,(H,G)=>{H.stat('lopata',-(G.st.lopata||0));for(const w of G.h.zbr){w.ur++;w.u2++}H.prepocti();bylo(G,'kolega',2);return 'Theirs is newer. You try not to think about that.'}],
 ['Shake the hand','A relic, the next fight is a swarm',0,(H,G)=>{G.pristi='dav';bylo(G,'kolega',2);return `It lets go and leaves ${H.relikvie(2)} in your palm.`}]]},
kolega3:{n:'The Colleague',ik:'stary',m:'hrob',ret:1,kdy:je('kolega',2),t:'The wall is gone. They have your hat, your coat and thirty more years. “I am digging out,” they say. “You are digging in. One of us is wrong.”',vol:[
 ['Dig together for a while','Every hall of this run opens a pit. +3 talent points',0,(H,G)=>{G.kolega=1;G.bodN=(G.bodN||0)+3;zap(G,'kolega','hotovo');return 'Neither of you is wrong. You agree not to mention it.'}],
 ['Take their lunch','Restores all health, +20% damage, +20% fire rate',0,(H,G)=>{H.lec(G.h.mhp);H.stat('sila',20);H.stat('tempo',20);zap(G,'kolega','hotovo');return 'Cheese. They look disappointed, but not surprised.'}]]},
// ---------- švadlena ----------
svadlena1:{n:'The Seamstress',ik:'r_vdovec',m:'zrcadlo',kdy:G=>!T(G).svad&&G.rel.some(k=>RE[k][2]<3),t:'She sews by touch and measures you without asking. “Leave something with me,” she says. “You will get it back better.”',vol:[
 ['Leave a relic','Lose a random relic. She returns it in a later run, with another',0,(H,G)=>{const k=H.ztratRel();bylo(G,'svad',k);return `${RE[k][0]} goes into the drawer. She writes your name on the drawer.`}],
 ['Have your coat mended','+4 armor',0,H=>{H.stat('pancir',4);return 'She finds eleven holes. You knew about two.'}]]},
svadlena2:{n:'The Drawer',ik:'r_vdovec',m:'zrcadlo',ret:1,kdy:G=>RE[T(G).svad]&&T(G).svadB!==(G.behC||0),t:'The seamstress is out. The drawer with your name on it is not locked.',vol:[
 ['Open it','What you left there, and what she added',0,(H,G)=>{const k=T(G).svad;H.dejRel(k);zap(G,'svad',null);return `${RE[k][0]}, clean and pressed. Next to it: ${H.relikvie(2)}.`}],
 ['Open someone else’s','Two cursed relics',0,(H,G)=>{zap(G,'svad',null);return `${H.relikvie(3)} and ${H.relikvie(3)}. Your own drawer has shut itself.`}]]},
// ---------- dluh ----------
dluh1:{n:'The Lender',ik:'r_kramar',m:'sarkofag',kdy:G=>!T(G).dluh,t:'He keeps his books on the lid of a tomb. “Take what you need. I will find you when it is due.”',vol:[
 ['Borrow 90 coins','He will want 130 back, in another run',0,(H,G)=>{H.mince(90);bylo(G,'dluh',130);return 'He does not ask for a signature. He already has one.'}],
 ['Ask for advice','+8 income',0,H=>{H.stat('sklizen',8);return '“Never lend to the dead,” he says. “They have all the time in the world.”'}]]},
dluh2:{n:'Payment Due',ik:'r_kramar',m:'sarkofag',ret:2,kdy:G=>T(G).dluh>0&&T(G).dluhB!==(G.behC||0),t:'The lender opens the book at your page and turns it so that you can read it.',vol:[
 ['Pay 130 coins','He is so surprised that he gives you a trophy',G=>G.mince>=130,(H,G)=>{G.mince-=130;zap(G,'dluh',null);return `“Nobody has ever done that.” He gives you ${H.trofej()} and closes the book.`}],
 ['Pay with yourself','−9 maximum health. The debt is settled',G=>G.h.mhp>16,(H,G)=>{H.stat('zivot',-9);zap(G,'dluh',null);return 'He takes it in small, equal parts.'}],
 ['Ask for more time','The next two fights are hunted. The debt grows by 40',0,(H,G)=>{G.pristi='lov';T(G).dluh+=40;bylo(G,'dluh',T(G).dluh);H.pozdeji(1,(H,G)=>{G.pristi='lov';return 'The lender’s people are still looking for you.'});return 'He writes it down. Somebody behind you starts walking.'}]]},
// ---------- jednotlivá, s následky později v běhu ----------
semeno:{n:'The Seed',ik:'m_poklad',m:'nahrob',t:'A single seed lies on a plate, under glass, as if it were a jewel. The label says: water with patience.',vol:[
 ['Plant it','In three halls: a rare relic and +8 health',0,(H,G)=>{H.pozdeji(3,(H,G)=>{H.stat('zivot',8);return `The seed has come up. In the flower: ${H.relikvie(2)}.`});return 'You press it into the ground with your thumb. Nothing happens, as expected.'}],
 ['Eat it','+7 health, +4% life steal',0,H=>{H.stat('zivot',7);H.stat('kradez',4);return 'It tastes of soil. You feel it take root.'}],
 ['Take the plate','+25 coins',0,H=>{H.mince(25);return 'Silver. The seed rolls away and does not look back.'}]]},
sazka:{n:'The Wager',ik:'hrac',m:'sarkofag',t:'Two skulls on a shelf are arguing about you. One says you will not get through the next hall without a scratch.',vol:[
 ['Bet on yourself','Next hall without a scratch: a trophy. Otherwise −6 health',0,(H,G)=>{H.pozdeji(1,(H,G)=>{if(G.boj?.zas){H.stat('zivot',-6);return 'The shelf is very pleased with itself. −6 health.'}return `One skull owes you: ${H.trofej()}.`});return '“Easy money,” says the one who bet against you.'}],
 ['Bet against yourself','Next hall with a wound: +60 coins. Otherwise nothing',0,(H,G)=>{H.pozdeji(1,(H,G)=>{if(!G.boj?.zas)return 'Not a scratch. You lost, technically.';H.mince(60);return 'You were wounded, as agreed. +60 coins.'});return 'They look at each other. They had not thought of that.'}],
 ['Turn the shelf to the wall',ucZ('dopad')+'',0,H=>{H.zvyk('dopad');return 'You put your shoulder into it. The arguing goes on, but quieter.'}]]},
pisar:{n:'The Scribe',ik:'jmeno',m:'knihy',kdy:G=>G.rez=='kobka',t:'A scribe is copying out what every hall on this floor will give you. He leaves the pen on the table and turns to the window. There is no window.',vol:[
 ['Write “weapons”','Every hall left on this floor gives a weapon',0,(H,G)=>{for(const m of G.mist)if(m.stav=='nova'&&m.odm)m.odm='zbran';return 'The ink dries at once.'}],
 ['Write “relics”','The next hall gives a relic, all others coins',0,(H,G)=>{const l=G.mist.filter(m=>m.stav=='nova'&&m.odm&&m.typ!='boss').sort((a,b)=>a.dal-b.dal);l.forEach((m,i)=>m.odm=i?'mince':'relikvie');return 'You try to write it twice. The second one comes out as “coins”.'}],
 ['Write “souls”','Every hall left on this floor gives a soul',0,(H,G)=>{for(const m of G.mist)if(m.stav=='nova'&&m.odm)m.odm='duse';return 'Something under the paper sighs.'}]]},
nozir:{n:'The Cutler',ik:'kovar',m:'kovadl',kdy:G=>G.h.zbr.length>1,t:'He has two of your weapons on the bench before you notice they are gone. “Uneven,” he says.',vol:[
 ['Let him even them out','Primary levels are pooled into the weapon in hand, the others drop to I',0,(H,G)=>{const h=G.h,w=h.zbr[h.iz];for(const q of h.zbr)if(q!=w){w.ur+=q.ur-1;q.ur=1}H.prepocti();return `${jmZ(w)} takes everything the others knew.`}],
 ['Let him turn them inside out','Primary and secondary levels change places on every weapon, and each gains one',0,(H,G)=>{for(const w of G.h.zbr)[w.ur,w.u2]=[w.u2+1,w.ur+1];H.prepocti();return 'They feel the same. They do not behave the same.'}],
 ['Ask for a new blade','+45% shovel damage',0,H=>{H.stat('lopata',45);return 'He sharpens the spade and refuses to say what for.'}]]},
pruvod:{n:'The Procession',ik:'m_straz',m:'rakevO',t:'Six of the dead carry a coffin past you. They are one short, and the front corner keeps dipping.',vol:[
 ['Carry the corner','The next hall is hunted and pays twice',0,(H,G)=>{G.pristi='lov';G.x2p=1;return 'It is lighter than it looks. You try not to work out why.'}],
 ['Walk behind them','Restores 30% health, +6 regeneration for the slow pace',0,(H,G)=>{H.lec(round(G.h.mhp*.3));H.stat('regen',3);return 'Nobody hurries. It does you good.'}],
 ['Look inside','A cursed relic and 30 coins',0,H=>{H.mince(30);return `${H.relikvie(3)}, and coins for two eyes. You leave the eyes.`}]]},
kucharka:{n:'The Cook',ik:'hostina',m:'hostina',t:'A pot hangs over a cold fire and boils anyway. The cook does not recommend it. She serves it anyway.',vol:[
 ['Eat now','+14 health at once. In two halls −7',0,(H,G)=>{H.stat('zivot',14);H.pozdeji(2,(H,G)=>{H.stat('zivot',-7);return 'The soup has decided to leave. −7 health.'});return 'It is the best thing you have eaten in years. This is not a high bar.'}],
 ['Take it with you','In two halls: restores all health, +5 health',0,(H,G)=>{H.pozdeji(2,(H,G)=>{H.stat('zivot',5);H.lec(G.h.mhp);return 'The soup is finally cool enough.'});return 'She lends you a jar and expects it back.'}],
 ['Ask for the knife','+14% crit chance',0,H=>{H.stat('krit',14);return '“It is for onions,” she says. You promise.'}]]},
ranhojic:{n:'The Bone Setter',ik:'r_retez',m:'oltar',t:'He puts things where they belong. He has noticed that yours are not.',vol:[
 ['Move the strength to the hands','Half of your health bonus becomes damage, three for one',G=>(G.st.zivot||0)>=6,(H,G)=>{const n=Math.floor(G.st.zivot/2);H.stat('zivot',-n);H.stat('sila',n*3);return 'It only hurts while he is explaining it.'}],
 ['Move it to the heart','Half of your damage bonus becomes health, one for three',G=>(G.st.sila||0)>=12,(H,G)=>{const n=Math.floor(G.st.sila/2);H.stat('sila',-n);H.stat('zivot',Math.floor(n/3));return 'You feel slower and much harder to interrupt.'}],
 ['Have him look at the feet',ucZ('pochod')+'',0,H=>{H.zvyk('pochod');return 'He turns one of them the right way round.'}]]},
hlidac:{n:'The Night Watchman',ik:'m_udalost',m:'socha',t:'He has been told to count the dead and has lost count twice. He would pay somebody to do it properly.',vol:[
 ['Count for him','In three halls: a coin for every four kills',0,(H,G)=>{const z=G.zab;H.pozdeji(3,(H,G)=>{const n=max(5,round((G.zab-z)/4));H.mince(n);return `The watchman pays for the count. +${n} coins.`});return 'He gives you a pencil and a very small notebook.'}],
 ['Tell him a round number','+20 coins',0,H=>{H.mince(20);return '“Four hundred,” you say. He is delighted.'}],
 ['Count him as well','+3 talent points, the next fight is hunted',0,(H,G)=>{G.bodN=(G.bodN||0)+3;G.pristi='lov';return 'He checks his own pulse and closes the notebook.'}]]},
poklop:{n:'The Trapdoor',ik:'sestup',m:'rakevO',kdy:G=>G.rez=='kobka'&&G.vyc<3,t:'A trapdoor, and a draught that smells of the last room. Next to it, somebody has scratched: not yet.',vol:[
 ['Open it','The last room is open now. The boss is already awake',0,(H,G)=>{G.vyc=3;G.bossZ=1;return 'It bangs against the floor. Everybody down there heard it.'}],
 ['Nail it shut','The last room needs two more halls. Every hall on this floor pays twice',G=>G.mist.filter(m=>m.stav=='nova'&&m.typ!='boss').length>=6-G.vyc,(H,G)=>{G.vyc-=2;for(const m of G.mist)if(m.stav=='nova'&&m.typ!='boss')m.x2=1;return 'You use good nails. The draught stops, and the floor settles in for a long night.'}],
 ['Shout down',ucZ('amen')+'',0,H=>{H.zvyk('amen');return 'Your own voice comes back three times.'}]]},
sklenar:{n:'The Glazier',ik:'zrcadlo',m:'zrcadlo',t:'He is repairing a window in a wall that has none. He offers to do you next.',vol:[
 ['Have your bones glazed','−10 health. Every fight begins with two shields',G=>G.h.mhp>18,(H,G)=>{H.stat('zivot',-10);G.sklenar=2;return 'He taps your knee with a spoon and listens. “Lovely.”'}],
 ['Buy a lens','20 coins: distant shots hit harder',G=>G.mince>=20&&!G.up.dalek,(H,G)=>{G.mince-=20;H.dejRel('dalek');return 'Everything far away becomes your problem.'}],
 ['Hold the ladder',ucZ('koreny')+'',0,H=>{H.zvyk('koreny');return 'He falls off it anyway. You do not move an inch.'}]]},
zavazadlo:{n:'Lost Property',ik:'m_poklad',m:'bedna',t:'A counter, a bell, and shelves of things people were buried without. The clerk asks you to describe what you lost.',vol:[
 ['Describe a weapon','A weapon two levels higher than usual',0,(H,G)=>{(G.fronta||(G.fronta=[])).push({typ:'zbran',v:2,s:'ztraty'});return 'He puts three on the counter and lets you pretend.'}],
 ['Describe a person','+16% haunting, a random soul',0,H=>{H.stat('duch',16);return `He is quiet for a while. Then he brings the soul of ${H.duse()}.`}],
 ['Ring the bell','Marks the secret room and the treasury',G=>G.rez=='kobka',H=>{H.mapa('tajna');H.mapa('poklad');return 'Every shelf turns to look at the same two walls.'}]]},
detskyhrob:{n:'The Small Stone',ik:'kap_plan',m:'nahrob',t:'A small headstone with fresh flowers. No name, only a drawing of a man with a spade.',vol:[
 ['Put the flowers in water','Restores half of your health, +5 health',0,(H,G)=>{H.stat('zivot',5);H.lec(round(G.h.mhp*.5));return 'Somebody has been here today. Nobody down here walks this quietly.'}],
 ['Turn the drawing over','+3 talent points',0,(H,G)=>{G.bodN=(G.bodN||0)+3;return 'On the back, in the same hand: “He said he would only be a minute.”'}],
 ['Leave it alone','+6 armor',0,H=>{H.stat('pancir',6);return 'You take the long way around it.'}]]},
kohoutek:{n:'The Weathercock',ik:'m_tajna',m:'zvon',t:'An iron weathercock, forty feet underground, turning. There is no wind. It stops when you look at it.',vol:[
 ['Set it to north','Every hall cleared without a scratch pays twice',G=>!G.up.kohout,(H,G)=>{H.dejRel('kohout');return 'It crows once, politely, with its beak shut.'}],
 ['Set it to down','+10% crit, the boss of this floor starts enraged and leaves +40 coins',0,(H,G)=>{H.stat('krit',10);G.bossZ=1;H.pozdeji('boss',H=>{H.mince(40);return 'The weathercock was right. +40 coins.'});return 'It takes some force. Something below agrees.'}],
 ['Break it off','+30% explosions',0,H=>{H.stat('vybuch',30);return 'You keep the arrow. It still points at you.'}]]}};
// zpracování slibů po vyčištění síně nebo vlny
export function nasledky(C){return{konec(){const G=C.G;if(G.sklenar)G.h.stit=max(G.h.stit||0,0);if(!G.nasl?.length)return;const l=G.nasl,b=G.V?.boss;G.nasl=[];for(const q of l){if(q.za=='boss'?!b:--q.za>0){G.nasl.push(q);continue}const t=q.f(C.obch.H,G);G.casy.push({t:1.2,f:()=>C.ui.oznam?.('m_udalost','A promise kept',t)})}},
boj(){const G=C.G,h=G.h;if(G.sklenar)h.stit=max(h.stit||0,G.sklenar);if(G.kolega&&G.rez=='kobka'&&G.mb&&!G.V?.boss){const q=C.kob.misto(G.mb,4,h,2);if(q&&!G.jamy.some(o=>Math.hypot(o.x-q[0],o.z-q[1])<3.4))C.jam.otevri({x:q[0],z:q[1]})}}}}
