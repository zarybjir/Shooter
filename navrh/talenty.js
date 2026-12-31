// Strom povolání: tři větve po devíti uzlech. Uzel větve b má číslo b*9+j:
// j 0 kouzlo, 1 a 2 vlastnosti (tři stupně), 3 a 4 varianty kouzla (jen jedna), 5 a 6 schopnosti, 7 mistrovství, 8 klíčový uzel (jen jeden v celém stromu).
// Bod za každou úroveň. Účinky schopností a klíčových uzlů jsou v umeni.js, varianty kouzel v magie.js.
import{VAR,UM,KLIC}from'./umeni.js';
const v=(id,n,c,cd,p,a,b,x,y,s,q,m,k)=>({id,n,c,cd,p,a,b,x,y,s,q,m,k});
export const NV=9,STUP=3;
export const stromy={
hrobnik:[
 v('hrob','Death knell','#a9ecc2',12,'Drains up to four targets. Each restores 1 health.',['Steady hand','sila',5],['Grave soil','zivot',3],['Second toll','ozv'],['Mass funeral','sir'],['Final breath','z_slab'],['Ledger of the dead','k_ser'],'Double healing','kl_zen'),
 v('rubas','Shroud','#88baff',14,'Invulnerable for 2 s and clears nearby shots.',['Iron hem','pancir',2],['Eternal rest','regen',2],['Quiet hour','cas'],['Cold linen','led'],['Close call','d_lec'],['Grudge','r_msta'],'Protection lasts 3 s','kl_smrt'),
 v('exhum','Exhumation','#ffbf70',10,'Three explosions in a line ahead of you.',['Deep dig','lopata',16],['Gunpowder','vybuch',9],['Bone harvest','leb'],['Grave fire','ohen'],['Practised hands','l_hrob'],['Volatile dead','k_vyb'],'Five explosions in a line','kl_zeme')],
kopac:[
 v('otres','Earthquake','#ff9952',9,'Breaks nearby walls and knocks enemies back.',['Heavy blade','lopata',20],['Iron boots','pancir',2],['Aftershock','ozv'],['Dizzying blow','omr'],['Ground wave','l_vlna'],['Full swing','l_kruh'],'50% larger radius','kl_obr'),
 v('kov','Iron skin','#e2c294',16,'Shield that absorbs two hits.',['Riveting','pancir',3],['Granite heart','zivot',3],['Forge charge','zar'],['Quick rivets','ryc'],['Stand firm','r_zem'],['Shock plate','r_vlna'],'Shield absorbs three hits','kl_brn'),
 v('zaval','Cave-in','#ffda7e',12,'Drops rocks on the three nearest targets.',['Powder store','vybuch',11],['Wide swing','dosah',8],['Rockslide','sir'],['Smelter','ohen'],['Against the wall','l_zed'],['Buried alive','l_lec'],'Hits up to five targets','kl_lom')],
posel:[
 v('cas','Stolen time','#6eeaff',11,'Slows the world around you for 2 s.',['Light step','pohyb',5],['Haste','tempo',7],['Reloaded','nab'],['Second breath','usk'],['Momentum','b_beh'],['Fast hands','p_ryc'],'Slowdown lasts 3 s','kl_cas'),
 v('stih','Unerring','#ff9282',12,'All shots are critical for 2 s.',['Sharp eye','krit',4],['Long road','dosah',10],['Full magazine','nab'],['Choir of aim','duch'],['Opening shot','z_prvni'],['Blind side','z_zad'],'Critical shots for 3 s','kl_oko'),
 v('vitr','Following wind','#9defbf',10,'Restores stamina, reloads and speeds up fire for 3 s.',['Second wind','regen',2],['Runner','pohyb',5],['Tail wind','ryc'],['Swept along','hak'],['Slipstream','d_sil'],['Loading roll','d_nab'],'Faster fire lasts 5 s','kl_beh')],
zvonik:[
 v('blesk','Storm bell','#bb9dff',9,'Calls lightning on the five nearest targets.',['Lightning rod','zivly',13],['Rhythm','tempo',6],['Rolling thunder','ozv'],['Stunning peal','omr'],['Struck by toll','k_kou'],['Overcharge','m_sil'],'Lightning on eight targets','kl_bou'),
 v('rez','Resonance','#ffd961',14,'Adds 30% charge before bonuses and deflects nearby shots.',['Glowing metal','zar',12],['Echo','vybuch',9],['Tempered','stit'],['Shared note','duch'],['Afterglow','s_kou'],['Thick bronze','s_stit'],'Adds 50% charge before bonuses','kl_pret'),
 v('puls','Triple strike','#ff8a4c',12,'Three pressure waves knock the crowd back.',['Heavy bell','sila',6],['Resounding','dosah',8],['Frozen bronze','led'],['Wider ring','sir'],['Deafening','s_omr'],['Bell spade','l_zar'],'Two more waves','kl_zvon')],
vdovec:[
 v('led','Winter mourning','#79deff',10,'Freezes nearby regular enemies and dissolves shots.',['Ice veins','zivly',12],['Hardiness','pancir',2],['Long winter','sir'],['Ice bones','leb'],['Frostbite','z_mraz'],['Cold wake','d_led'],'Doubles freeze duration','kl_tri'),
 v('ohen','Funeral pyre','#ff844a',11,'Three fire strikes on enemies.',['Ashes','vybuch',11],['Quick pyre','zar',10],['Rekindled','ozv'],['Drawn to light','hak'],['Kindling','z_hori'],['Bone dust','p_kruh'],'Five fire strikes','kl_poh'),
 v('mor','Black veil','#cbff6a',10,'Infects visible enemies nearby with plague.',['Poison tip','zivly',14],['Blood bond','kradez',1],['Bitter cure','lec'],['Creeping rot','sir'],['Weakened','z_jed'],['Restless skulls','k_leb'],'Double plague dose','kl_nos')],
kramar:[
 v('zlato','Golden rain','#ffcc54',10,'Hits up to five targets and pulls in all coins.',['Gold digger','sklizen',3],['Lucky hand','stesti',7],['Tip jar','min'],['Bright coins','cas'],['Appraisal','k_min'],['Compound interest','e_uro'],'Each hit is 60% stronger','kl_zla'),
 v('dluh','Blood debt','#fa7e83',12,'Hits nearby targets. Every 10 coins held add 1 power, up to 8. Coins are kept.',['Collection','sila',7],['Long fingers','magnet',19],['Repossession','lec'],['Bailiff','hak'],['Haggling','e_sle'],['Second offer','e_odm'],'Bonus limit rises to 16','kl_dlu'),
 v('sklad','Black market','#97ebce',14,'Reloads all weapons and firing uses no ammo for 2 s.',['Supplies','tempo',6],['Insurance','zivot',3],['Hired hands','duch'],['Hot goods','zar'],['Deep pockets','a_mag'],['Relay trade','a_sta'],'Free ammo for 3 s','kl_zbr')],
medium:[
 v('seance','Séance','#b9a2ff',14,'Floating weapons fire three times as fast for 4 s.',['Open door','duch',9],['Whispers','tempo',5],['Answered call','leb'],['Shared breath','lec'],['Restless arms','a_ryc'],['Guided hand','a_kri'],'Lasts 6 s','kl_sbo'),
 v('polter','Poltergeist','#8fd8ff',11,'Floating weapons whirl around you for 4 s and cut everything nearby.',['Rattling','lopata',14],['Cold spot','pancir',2],['Slammed doors','omr'],['Undertow','hak'],['Warding circle','a_stit'],['Haunted step','d_omr'],'Whirl lasts 6 s','kl_zrc'),
 v('stin','Shade','#ff9ad0',16,'A shade with your weapon fights beside you for 6 s.',['Pale twin','sila',5],['Thin veil','krit',4],['Full hands','nab'],['Borrowed breath','zar'],['Spirit toll','m_rez'],['Soul reserve','d_zab'],'The shade stays for 9 s','kl_dum')]
};
export function zaloz(G,i=0){G.tal={uzly:{[i*NV]:1},kouzla:[i]};G.um={};G.h.mg=[0,0,0]}
// body: tři do začátku, pak jeden za úroveň; odměny a kaple přidávají G.bodN
export const ziskane=G=>1+(G.bodN||0)+G.lv,utracene=G=>Object.values(G.tal.uzly).reduce((a,b)=>a+b,0)-1,body=G=>Math.max(0,ziskane(G)-utracene(G));
export const st=(G,k)=>G.tal?.uzly[k]||0,vetev=(G,b)=>{let n=0;for(let j=1;j<NV;j++)n+=st(G,b*NV+j);return n};
export const maKlic=G=>[0,1,2].find(b=>st(G,b*NV+8))??-1;
// proč uzel nejde koupit; prázdný řetězec = jde
export function proc(G,k){const b=k/NV|0,j=k%NV,u=st(G,k),n=vetev(G,b);
 if(j==1||j==2?u>=STUP:u)return 'Learned';
 if(j&&!st(G,b*NV))return 'Needs the spell above it';
 if(j==3||j==4){if(st(G,b*NV+7-j))return 'Excludes the other variant';if(n<2)return `Needs ${2-n} more in this branch`}
 if((j==5||j==6)&&n<3)return `Needs ${3-n} more in this branch`;
 if(j==7&&n<5)return `Needs ${5-n} more in this branch`;
 if(j==8){if(!st(G,b*NV+7))return 'Needs mastery';if(maKlic(G)>=0)return 'Only one keystone per run'}
 return body(G)>0?'':'No points'}
export function ucit(C,k){const G=C.G,b=k/NV|0,j=k%NV;if(!(k>=0&&k<27)||proc(G,k))return false;const V=stromy[G.rem][b];G.tal.uzly[k]=st(G,k)+1;
 if(!j){if(G.tal.kouzla.length<2)G.tal.kouzla.push(b)}
 else if(j<3){const[,s,n]=V[j==1?'a':'b'];C.obch.pridejS(s,n)}
 else if(j==5||j==6)pridejUm(G,V[j==5?'s':'q'][1]);else if(j==8)pridejUm(G,V.k);
 C.prepocti();return true}
const pridejUm=(G,id)=>G.um[id]=(G.um[id]||0)+1;
// nasazení naučeného kouzla do pozice 0 (E) nebo 1 (R)
export function nasad(G,b,i){const l=G.tal.kouzla;if(!st(G,b*NV))return;const j=l.indexOf(b);if(j>=0)l[j]=l[i]??l[j];l[i]=b;G.tal.kouzla=l.filter((q,a)=>q!=null&&l.indexOf(q)==a)}
export const kouzla=G=>G.tal?G.tal.kouzla.map(b=>({...stromy[G.rem][b],b})):[];
export const varianta=(G,b)=>st(G,b*NV+3)?stromy[G.rem][b].x:st(G,b*NV+4)?stromy[G.rem][b].y:null;
// popis uzlu pro obrazovku: název, text, stupeň, nejvyšší stupeň
export function uzel(rem,k,ST){const V=stromy[rem][k/NV|0],j=k%NV;return j==0?{n:V.n,p:V.p,d:`Cooldown ${V.cd} s`,m:1,typ:'Spell'}:j<3?(([n,s,q])=>({n,p:`${ST[s][0]} +${q}${ST[s][1]} per rank`,m:STUP,typ:'Trait',ik:ST[s][4]}))(V[j==1?'a':'b']):j<5?(([n,x])=>({n,p:VAR[x][0],m:1,typ:'Spell variant',ik:'v_'+x}))(V[j==3?'x':'y']):j<7?(([n,x])=>({n,p:UM[x],m:1,typ:'Skill',ik:x}))(V[j==5?'s':'q']):j==7?{n:'Mastery',p:`${V.m}. Cooldown 2 s shorter.`,m:1,typ:'Mastery',ik:'mistr'}:{n:KLIC[V.k][0],p:KLIC[V.k][1],m:1,typ:'Keystone',ik:V.k}}
