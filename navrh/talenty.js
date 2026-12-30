// Jedna větev má aktivní schopnost, dvojici trvalých talentů a mistrovství.
const v=(id,n,c,cd,p,a,b,m)=>({id,n,c,cd,p,a,b,m});
export const stromy={
 hrobnik:[
 v('hrob','Umíráček','#a9ecc2',12,'Vysaj život až ze čtyř cílů. Každý vrátí 1 zdraví.',['Pevná ruka','sila',10],['Hrobová hlína','zivot',5],'Dvojnásobné léčení'),
 v('rubas','Rubáš','#88baff',14,'Získej na 2 s nezranitelnost a smaž okolní střely.',['Železný lem','pancir',4],['Věčný klid','regen',3],'Ochrana trvá 3 s'),
 v('exhum','Exhumace','#ffbf70',10,'Tři výbuchy v řadě před hrobníkem.',['Hluboký výkop','lopata',32],['Střelný prach','vybuch',18],'Pět výbuchů v řadě')],
 kopac:[
 v('otres','Zemětřesení','#ff9952',9,'Rozbij okolní zdivo a odhoď nepřátele.',['Těžké ostří','lopata',40],['Železné boty','pancir',3],'O polovinu větší dosah'),
 v('kov','Železná kůže','#e2c294',16,'Získej štít na dva zásahy.',['Nýtování','pancir',5],['Žulové srdce','zivot',6],'Štít na tři zásahy'),
 v('zaval','Zával','#ffda7e',12,'Sraž kameny na tři nejbližší cíle.',['Prachárna','vybuch',22],['Rozmach','dosah',16],'Zasáhne až pět cílů')],
 posel:[
 v('cas','Ukradený čas','#6eeaff',11,'Zpomal okolní svět na 2 s.',['Lehký krok','pohyb',9],['Spěch','tempo',13],'Zpomalení trvá 3 s'),
 v('stih','Neomylnost','#ff9282',12,'Po dobu 2 s střílej kritické zásahy.',['Ostrý zrak','krit',7],['Dlouhá cesta','dosah',19],'Kritické zásahy po 3 s'),
 v('vitr','Zadní vítr','#9defbf',10,'Obnov úskoky, přebij a na 3 s zrychli palbu.',['Druhý dech','regen',3],['Běžec','pohyb',10],'Zrychlení trvá 5 s')],
 zvonik:[
 v('blesk','Bouřný zvon','#bb9dff',9,'Svolej blesky na pět nejbližších cílů.',['Hromosvod','zivly',25],['Rytmus','tempo',11],'Blesky na osm cílů'),
 v('rez','Rezonance','#ffd961',14,'Doplň 30 žáru před bonusy a odraz blízké střely.',['Rozžhavený kov','zar',24],['Ozvěna','vybuch',18],'Doplň 50 žáru před bonusy'),
 v('puls','Trojí úder','#ff8a4c',12,'Tři tlakové vlny postupně odhodí dav.',['Těžký zvon','sila',12],['Zvučina','dosah',16],'Přidej dvě vlny')],
 vdovec:[
 v('led','Zimní smutek','#79deff',10,'Zmraz okolní běžné nepřátele a rozpusť střely.',['Ledové žíly','zivly',24],['Otužilost','pancir',4],'Zdvojnásob dobu mrazu'),
 v('ohen','Pohřební hranice','#ff844a',11,'Tři ohnivé údery na nepřátele.',['Popel','vybuch',22],['Žár hranice','zar',19],'Pět ohnivých úderů'),
 v('mor','Černý závoj','#cbff6a',10,'Nakaz viditelné nepřátele v okolí morem.',['Jedovatý hrot','zivly',27],['Krevní pouto','kradez',2],'Dvojnásobná dávka moru')],
 kramar:[
 v('zlato','Zlatý déšť','#ffcc54',10,'Zasáhni až pět cílů a přitáhni všechny mince.',['Zlatokopec','sklizen',6],['Šťastná ruka','stesti',13],'Každý zásah má o 60 % větší sílu'),
 v('dluh','Krvavý dluh','#fa7e83',12,'Za každých 10 mincí přidej 1 k síle úderu na okolní cíle, nejvýš 8. Mince zůstanou.',['Vymáhání','sila',13],['Dlouhé prsty','magnet',38],'Limit bonusu stoupne na 16'),
 v('sklad','Černý trh','#97ebce',14,'Přebij všechny zbraně a střílej 2 s bez spotřeby munice.',['Zásoby','tempo',12],['Pojistka','zivot',5],'Munice zdarma po 3 s')]
};
export function zaloz(G,i=0){G.tal={aktivni:i,uzly:[i*4]};G.h.mag=0}
export function body(G){return Math.max(0,Math.min(9,1+Math.floor(G.lv/2))-G.tal.uzly.length)}
export function lze(G,k){
 const u=G.tal.uzly,b=k-k%4;
 return Number.isInteger(k)&&k>=0&&k<12&&!u.includes(k)&&body(G)>0&&
 (k==b||u.includes(b)&&(k%4!=3||u.includes(b+1)&&u.includes(b+2)));
}
export function ucit(C,k){
 const G=C.G,t=G.tal,b=Math.floor(k/4),j=k%4;
 if(!G.mz||G.mz.krok!='strom'||!Number.isInteger(k)||k<0||k>=12)return false;
 if(G.mz.zpet=='start'){if(j)return false;zaloz(G,b);return true}
 if(!j&&t.uzly.includes(k)){t.aktivni=b;return true}
 if(!lze(G,k))return false;
 t.uzly.push(k);
 if(!j)t.aktivni=b;
 if(j==1||j==2){
  const [,stat,n]=stromy[G.rem][b][j==1?'a':'b'];
  C.obch.pridejS(stat,n);
 }
 return true;
}
export function vybrane(G){return G.tal&&stromy[G.rem]?.[G.tal.aktivni]}
