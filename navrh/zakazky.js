// Zakázky: ručně vymyšlené běhy s vlastním pravidlem, podmínkou a jedinečnou odměnou. Odměnou je památka (PAM): malá věc, kterou si hráč smí vzít na každý další běh, vždy jen jednu.
// Rozhraní pro dvůr: nabidka() = tři zakázky, prijmi(id), zrus(), stav(). Přijatá zakázka platí pro příští běh (doBehu ji promítne do voleb).
// zakázka: [název, pravidlo, úkol, nastavení, podmínka [druh, cíl, upřesnění], památka [název, účinek, funkce(H,G,C)]]
// nastavení: rem povolání, zb zbraně, br břemeno, kl kletby (hlubina.js), mn násobky (zmeny.js), v zvláštní pravidlo (viz dole)
import{R,los,mich,min,max,round,D}from'./pomoc.js';import{ul,uloz,pric,kostka}from'./ulozeni.js';import{ZB,EVO,SP,spoje}from'./zbrane.js';import{ruch}from'./zvuk.js';
const st=(k,n)=>H=>H.stat(k,n),rel=k=>(H,G)=>{if(!G.up[k])H.dejRel(k)},du=(k,n=1)=>(H,G)=>{G.duse[k]=min(4,(G.duse[k]||0)+n)};
export const ZAK={
lopata:['Spade only','Your weapons do not fire. The shovel is twice as strong.','Bury 25 of the dead',{v:'lopata'},['pohr',25],['Worn handle','Start with the Long handle',rel('lopata')]],
ticho:['A quiet funeral','No spells, no secondary attacks.','Defeat 2 bosses',{kl:['ticho'],v:'bezspec'},['boss',2],['Black ribbon','+40% charge',st('zar',40)]],
reznik:['Meat inspection','The dead are a fifth larger and slower.','Bury the Butcher',{mn:{hp:1.25,v:.85}},['bosek',1,'brez'],['Meat ticket','Start with the Butcher’s hook',rel('hak')]],
vdova:['Condolences','Nothing heals you. A burial gives back 2 health.','Bury the Widow',{kl:['krev']},['bosek',1,'bvdo'],['Mourning band','Start with the Four wedding rings',rel('prsteny')]],
kat:['Last request','You never change your weapon.','Bury the Hangman',{v:'jedna'},['bosek',1,'kat'],['Cut rope','Start with the Hangman’s hood',rel('kapuce')]],
potap:['Dry land','Stamina returns only while you stand still.','Bury the Diver',{kl:['dech']},['bosek',1,'potap'],['Brass valve','+6 armor',st('pancir',6)]],
novo:['Best man','Larger dead come in pairs.','Bury the Newlyweds',{kl:['dvojice']},['bosek',1,'zenich'],['Dry bouquet','Start with the Wedding ribbon',rel('svatba')]],
mernik:['Boundary dispute','A string ties you to the place where the fight began.','Bury the Surveyor',{kl:['kul']},['bosek',1,'mernik'],['Brass ruler','Start with the Surveyor’s chain',rel('retizek')]],
loutk:['Stage hands','Firing for 3 s without a pause jams the weapon for a second.','Bury the Puppeteer',{kl:['jednaruka']},['bosek',1,'loutk'],['Wooden finger','Start with the Cut strings',rel('nitky')]],
marg:['Noise complaint','The bell rings every 18 s and the dead speed up.','Bury the Great Bell',{kl:['zvonec']},['bosek',1,'marg'],['Cotton wool','Start with the Bell shard',rel('puklina')]],
zvoboss:['Full peal','The bell rings every 18 s and the dead speed up. Every fight begins without charge.','Bury the Toller',{kl:['zvonec','prazdne']},['bosek',1,'zvoboss'],['Frayed end','Start with the Bell rope',rel('provazZ')]],
sbor:['Late for service','Hands reach out much sooner when you stand still.','Bury the Congregation',{kl:['ruce']},['bosek',1,'sbor'],['Hymn number','Start with the List of names',rel('zapis')]],
cisto:['White gloves','','Clear 4 halls without a scratch',{},['cisto',4],['White gloves','Start with 2 shields',(H,G)=>{G.h.stit=2}]],
sklo:['Handle with care','Half the health. Every burial gives a shield.','Clear 8 halls',{kl:['sklo']},['mist',8],['Straw padding','+8 health',st('zivot',8)]],
chudak:['Vow of poverty','Coins you carry over 40 are lost.','Defeat 2 bosses',{v:'chudak'},['boss',2],['Begging bowl','Start with 35 coins',H=>H.mince(35)]],
bohac:['Rich man’s grave','Everything costs twice as much.','Hold 250 coins at once',{mn:{cena:2}},['mince',250],['Gold button','Start with the Heavy purse',rel('mesec')]],
spech:['Before the rain','','Reach the second floor within 6 minutes',{},['patroCas',2,360],['Oilcloth','+10% move speed',st('pohyb',10)]],
hodina:['One candle’s length','','Win a run within 25 minutes',{},['vyhCas',1,1500],['Candle clock','Start with the Dead man’s watch',rel('hodinky')]],
dav:['Market day','Twice as many dead, less than half as strong.','Kill 900 of the dead',{mn:{n:1.9,hp:.45}},['zab',900],['Crowd bell','+20% fire rate',st('tempo',20)]],
obri:['Big funerals','Half as many dead, twice as tough.','Clear 7 halls',{mn:{n:.5,hp:2.2}},['mist',7],['Wide straps','+15% damage',st('sila',15)]],
tma:['Lights out','Darkness closes in during every fight.','Defeat 2 bosses',{kl:['tma']},['boss',2],['Night eyes','+10% crit chance',st('krit',10)]],
kopani:['Overtime','Every hall starts with open pits.','Bury 40 of the dead',{v:'jamy'},['pohr',40],['Second spade','Start with the Hungry pit',rel('hladhrob')]],
kopac:['Apprentice work','Play as the Digger. Your weapons do not fire.','Defeat a boss',{rem:'kopac',v:'lopata'},['boss',1],['Master’s mark','+80% shovel damage',st('lopata',80)]],
posel:['Registered mail','Play as the Messenger. A wound gives you no moment of safety.','Make 25 perfect dodges',{rem:'posel',kl:['nahe']},['zlm',25],['Wax seal','Start with the Hourglass',rel('zlom')]],
zvonik:['Change ringing','Play as the Bell ringer. Every fight begins without charge.','Use 60 secondary attacks',{rem:'zvonik',kl:['prazdne']},['spec',60],['Tuning peg','Start with a Second vessel',rel('nadoba')]],
vdovec:['Two graves','Play as the Widower. The fallen get up after three seconds.','Discover 6 combos in one run',{rem:'vdovec',kl:['kratky']},['spoj',6],['Second ring','Start with a random soul at stage II',(H,G)=>{const k=los(Object.keys(G.EFk||{ohen:1,mraz:1,blesk:1,mor:1}));G.duse[k]=2}]],
kramar:['Closing sale','Play as the Peddler. A wound costs 15 coins as well.','Collect 1,000 coins',{rem:'kramar',kl:['vyberci']},['mincC',1000],['Price list','Start with the Peddler’s contract',rel('sleva')]],
medium:['Empty chair','Play as the Medium. Only ghosts fire, and they choose the target.','Clear 7 halls',{rem:'medium',br:'prazdne'},['mist',7],['Spirit board','+30% haunting',st('duch',30)]],
hrobnik:['Old habits','Play as the Gravedigger. Magazines are loaded by the shovel.','Defeat 2 bosses',{rem:'hrobnik',br:'ruce'},['boss',2],['Tin mug','+4 regeneration',st('regen',4)]],
brok:['Seven pellets','Shotgun and Revolver only. The first hit on every enemy does nothing.','Clear 8 halls',{zb:['brok','revo'],kl:['lebky'],v:'dve'},['mist',8],['Spent shell','Start with a soul of extra shots',du('broky',2)]],
luky:['No powder','Crossbow and Longbow only.','Defeat 2 bosses',{zb:['kuse','luk'],v:'dve'},['boss',2],['Goose feather','Start with a soul of piercing',du('prur',2)]],
ohne:['Fire permit','Candelabra and Censer only. Your dodges leave embers that burn you too.','Kill 400 of the dead',{zb:['svice','kadi'],kl:['uhliky'],v:'dve'},['zab',400],['Matchbox','Start with a soul of fire at stage II',du('ohen',2)]],
zvony:['Three bells','Handbell and Tuning fork only.','Defeat 2 bosses',{zb:['zvek','ladi'],v:'dve'},['boss',2],['Bell clapper','Start with a soul of lightning at stage II',du('blesk',2)]],
nastroje:['Honest tools','Coffin nailer and Hatchets only.','Clear 9 halls',{zb:['hreb','sekr'],v:'dve'},['mist',9],['Bent nail','Start with the Coffin nails',rel('hrebiky')]],
omen:['Bad day','Three curses at once: dark, slow breath, thick skulls.','Reach the third floor',{kl:['tma','dech','lebky']},['patro',3],['Black cat hair','+25 luck',st('stesti',25)]],
rostou:['Late harvest','Whoever survives 12 s grows larger and stronger.','Reach a harvest of 150',{kl:['rustm']},['zen',150],['Dry ear of wheat','+35% pickup range and +4 income',H=>{H.stat('magnet',35);H.stat('sklizen',4)}]],
odraz:['Return address','Your weapons deal a third less damage.','Deflect 30 attacks',{mn:{sil:.67}},['odr',30],['Rubber stamp','Start with the Polished spade',rel('odraz')]],
kouzla:['Long litany','Spells return twice as fast. Your weapons deal a third less damage.','Cast 90 spells',{mn:{sil:.67,kouz:.5}},['kouz',90],['Loose page','Start with the Choirbook',rel('zpevnik')]],
promeny:['Alterations','','Evolve 3 weapons in one run',{},['evo',3],['Sewing kit','Start with a weapon at level II',(H,G,C)=>{G.h.zbr[0].ur=2;G.h.zbr[0].u2=2}]],
sbirka:['Inventory','','Carry 14 relics at once',{},['relik',14],['Paper label','Start with a random relic',H=>H.relikvie()]],
sam:['Bare walls','The peddler does not sell to you.','Win a run',{v:'bezkramu'},['vyh',1],['Old receipt','One free reroll in every shop and choice',(H,G)=>{G.um.e_sle=(G.um.e_sle||0)+1}]],
bezlopaty:['Bad back','Shovel strikes cost three times the stamina.','Bury 20 of the dead',{v:'zada'},['pohr',20],['Liniment','Shovel strikes cost no stamina',(H,G)=>{G.volnaL=1}]],
neklid:['Shaking hands','Every 14 s the magazine slips out and you have to reload.','Clear 9 halls',{kl:['namesicne']},['mist',9],['Steady glove','Start with the Spare cylinder',rel('pouzd')]],
sklon:['Crooked house','The floor slopes toward the largest of the dead.','Defeat 5 guardians',{kl:['sklon']},['straz',5],['Spirit level','+4 armor, +5% move speed',H=>{H.stat('pancir',4);H.stat('pohyb',5)}]],
ja:['Family likeness','In every third hall you meet yourself.','Defeat yourself twice',{kl:['predchudce']},['predek',2],['Hand mirror','Start with the Second shadow',rel('stinek')]],
hlub5:['The long way down','Win, then keep digging.','Reach depth 3 of the Long Night',{},['hlub',3],['Miner’s tag','Start each depth with a shield',(H,G)=>{G.stitP=1}]],
hlub10:['Below the map','Win, then keep digging.','Reach depth 8 of the Long Night',{},['hlub',8],['Lead weight','Start with a cursed relic and +15 health',H=>{H.relikvie(3);H.stat('zivot',15)}]],
desatek:['Tithe','Every staircase takes one of your relics.','Win a run',{kl:['desatek']},['vyh',1],['Collection plate','Start with the Empty reliquary',rel('schranka')]],
smrt:['A knock at the door','Two shadows and Paid in blood.','Win a run',{kl:['stinboss','krev']},['vyh',1],['Doorknob','Once per run, a lethal wound leaves you with 1 health',(H,G)=>{G.andel0=1}]]};
export const PORADI=['kopani','cisto','reznik','dav','lopata','tma','brok','spech','kopac','ticho','odraz','nastroje','vdova','posel','sklo','promeny','chudak','potap','obri','zvonik','novo','luky','neklid','sbirka','kat','bohac','vdovec','mernik','ohne','kouzla','loutk','rostou','hrobnik','zvony','marg','zvoboss','bezlopaty','kramar','sklon','sbor','ja','medium','omen','hodina','hlub5','sam','desatek','hlub10','smrt'];
const z=()=>ul.zak||(ul.zak={hot:{},akt:null,pam:null,n:0});
const zbyva=()=>PORADI.filter(k=>!z().hot[k]);
// tři zakázky: po splnění nebo výměně se nabídka posune; povolání a zbraně, které hráč nemá, čekají
let maRem=()=>true,maZb=()=>true;export const napoj=(r,b)=>{maRem=r;maZb=b};
export function nabidka(){const Z=z(),l=zbyva().filter(k=>{const c=ZAK[k][3];return(!c.rem||maRem(c.rem))&&(!c.zb||c.zb.every(maZb))}).slice(0,6),r=kostka(7919*(Z.n+1)+Object.keys(Z.hot).length),o=[];while(l.length&&o.length<3)o.push(l.splice(r()*l.length|0,1)[0]);if(Z.akt&&!o.includes(Z.akt)){o.pop();o.unshift(Z.akt)}return o.map(id=>popis(id))}
export const popis=id=>{const[n,p,u,c,q,m]=ZAK[id];return{id,n,p,u,rem:c.rem,zb:c.zb,pam:{n:m[0],p:m[1]},prijata:z().akt==id,hotova:!!z().hot[id]}};
export function prijmi(id){if(!ZAK[id]||z().hot[id])return false;z().akt=id;uloz();return true}
export function zrus(){z().akt=null;uloz()}
export function vymen(){z().akt=null;z().n++;uloz()}
export const stav=()=>({akt:z().akt,hotovo:Object.keys(z().hot).length,celkem:PORADI.length,pamatka:z().pam,pamatky:Object.keys(z().hot).map(id=>({id,n:ZAK[id][5][0],p:ZAK[id][5][1]}))});
export function vezmiPam(id){z().pam=id&&z().hot[id]?id:null;uloz()}
// volby běhu podle přijaté zakázky; denní běh zakázky nebere
export const doBehu=v=>{const id=v.den?null:z().akt;if(!id)return v;const c=ZAK[id][3];return{...v,zak:id,rem:c.rem||v.rem,brem:c.br||(c.rem?null:v.brem),zbrZ:c.zb||null}};
export function zakazky(C){const j=k=>C.G.zakV==k,A=()=>C.G.zak&&ZAK[C.G.zak];
const mer={pohr:G=>G.pohr||0,boss:G=>G.bossu||0,bosek:(G,p)=>G.bossK_?.[p]?1:0,cisto:G=>G.cistych||0,mist:G=>(G.mistC||0)+(G.vlnC||0),mince:G=>G.mince,patro:G=>G.patro+1,patroCas:(G,p)=>G.cas<=p?G.patro+1:0,vyh:G=>G.dalsi||G.vyhral?1:0,vyhCas:(G,p)=>(G.dalsi||G.vyhral)&&G.cas<=p?1:0,zab:G=>G.zab,zlm:G=>G.zlm,spec:G=>G.sp,spoj:G=>spoje(G.D).length,mincC:G=>G.mincC,zen:G=>G.max,odr:G=>G.odr,kouz:G=>G.kouz||0,evo:G=>G.evoN||0,relik:G=>G.rel.length,straz:G=>G.strazu,predek:G=>G.predP||0,hlub:G=>max(0,(G.hlub||1)-1)};
// postup: [kolik, z kolika]
C.zakP=()=>{const a=A();if(!a)return null;const[k,c,p]=a[4];return[min(c,Math.floor(mer[k](C.G,p))),c]};
function hotovo(){const G=C.G,id=G.zak;G.zakH=1;if(!G.zkus){const Z=z();Z.hot[id]=1;Z.akt=null;if(!Z.pam)Z.pam=id;pric('zakazek');uloz()}ruch('tajna');C.ui.oznam?.('jmeno',`Contract done: ${ZAK[id][0]}`,`Keepsake: ${ZAK[id][5][0]}. ${ZAK[id][5][1]}`)}
return{
zacatek(){const G=C.G,h=G.h,a=A();
 // památka: účinek na začátku každého běhu mimo denní
 if(!G.den){const p=G.pam!==undefined?G.pam:G.zkus?null:z().pam;if(p&&ZAK[p]){ZAK[p][5][2](C.obch.H,G,C);C.prepocti(true)}}
 if(!a)return;const c=a[3];G.zakV=c.v;if(c.mn)G.mnP={...G.mnP,...c.mn,...(G.mnP?.cena&&c.mn.cena?{cena:G.mnP.cena*c.mn.cena}:{})};for(const k of c.kl||[])C.hlub.pridej(k);
 if(c.v=='lopata'){G.bezPal=1;C.obch.H.stat('lopata',100)}else if(c.v=='bezspec')G.bezSp=1;else if(c.v=='jedna')G.jedna=1;else if(c.v=='dve')G.jedna=2;
 C.prepocti(true)},
boj(){const G=C.G;if(j('jamy')&&!G.V?.boss)for(let i=0;i<3;i++){const q=G.rez=='kobka'&&G.mb?C.kob.misto(G.mb,4,G.h,2):C.misto(5,12);if(q&&!G.jamy.some(o=>D(o,{x:q[0],z:q[1]})<3.4))C.jam.otevri({x:q[0],z:q[1]})}if(G.stitP&&G.hlub)G.h.stit=max(1,G.h.stit||0)},
zabiti(e){const G=C.G;if(e.boss)(G.bossK_||(G.bossK_={}))[e.k]=1;if(e.k=='predek')G.predP=(G.predP||0)+1},
konec(cisto){const G=C.G;if(cisto)G.cistych=(G.cistych||0)+1},
zachrana(){const G=C.G;if(!G.andel0)return false;G.andel0=0;G.h.hp=1;G.h.inv=2.5;G.kul=[];ruch('tajna');C.ui.vzal('The door stays shut',true);return true},
krok(dt){const G=C.G;if(j('chudak')&&G.mince>40){G.mince=40;C.ui.mince(G)}if(!G.zak||G.zakH||(G.zakT=(G.zakT||0)-dt)>0)return;G.zakT=.5;const[p,c]=C.zakP();if(p>=c)hotovo()},
kontrola(){const G=C.G;if(G.zak&&!G.zakH){const[p,c]=C.zakP();if(p>=c)hotovo()}}}}
