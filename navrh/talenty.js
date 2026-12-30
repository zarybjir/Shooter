// Jedna větev má aktivní schopnost, dvojici trvalých talentů a mistrovství.
const v=(id,n,c,cd,p,a,b,m)=>({id,n,c,cd,p,a,b,m});
export const stromy={
 hrobnik:[
 v('hrob','Death knell','#a9ecc2',12,'Drains up to four targets. Each restores 1 health.',['Steady hand','sila',10],['Grave soil','zivot',5],'Double healing'),
 v('rubas','Shroud','#88baff',14,'Invulnerable for 2 s and clears nearby shots.',['Iron hem','pancir',4],['Eternal rest','regen',3],'Protection lasts 3 s'),
 v('exhum','Exhumation','#ffbf70',10,'Three explosions in a line ahead of you.',['Deep dig','lopata',32],['Gunpowder','vybuch',18],'Five explosions in a line')],
 kopac:[
 v('otres','Earthquake','#ff9952',9,'Breaks nearby walls and knocks enemies back.',['Heavy blade','lopata',40],['Iron boots','pancir',3],'50% larger radius'),
 v('kov','Iron skin','#e2c294',16,'Shield that absorbs two hits.',['Riveting','pancir',5],['Granite heart','zivot',6],'Shield absorbs three hits'),
 v('zaval','Cave-in','#ffda7e',12,'Drops rocks on the three nearest targets.',['Powder store','vybuch',22],['Wide swing','dosah',16],'Hits up to five targets')],
 posel:[
 v('cas','Stolen time','#6eeaff',11,'Slows the world around you for 2 s.',['Light step','pohyb',9],['Haste','tempo',13],'Slowdown lasts 3 s'),
 v('stih','Unerring','#ff9282',12,'All shots are critical for 2 s.',['Sharp eye','krit',7],['Long road','dosah',19],'Critical shots for 3 s'),
 v('vitr','Following wind','#9defbf',10,'Restores dodges, reloads and speeds up fire for 3 s.',['Second wind','regen',3],['Runner','pohyb',10],'Faster fire lasts 5 s')],
 zvonik:[
 v('blesk','Storm bell','#bb9dff',9,'Calls lightning on the five nearest targets.',['Lightning rod','zivly',25],['Rhythm','tempo',11],'Lightning on eight targets'),
 v('rez','Resonance','#ffd961',14,'Adds 30 heat before bonuses and deflects nearby shots.',['Glowing metal','zar',24],['Echo','vybuch',18],'Adds 50 heat before bonuses'),
 v('puls','Triple strike','#ff8a4c',12,'Three pressure waves knock the crowd back.',['Heavy bell','sila',12],['Resounding','dosah',16],'Two more waves')],
 vdovec:[
 v('led','Winter mourning','#79deff',10,'Freezes nearby regular enemies and dissolves shots.',['Ice veins','zivly',24],['Hardiness','pancir',4],'Doubles freeze duration'),
 v('ohen','Funeral pyre','#ff844a',11,'Three fire strikes on enemies.',['Ashes','vybuch',22],['Pyre heat','zar',19],'Five fire strikes'),
 v('mor','Black veil','#cbff6a',10,'Infects visible enemies nearby with plague.',['Poison tip','zivly',27],['Blood bond','kradez',2],'Double plague dose')],
 kramar:[
 v('zlato','Golden rain','#ffcc54',10,'Hits up to five targets and pulls in all coins.',['Gold digger','sklizen',6],['Lucky hand','stesti',13],'Each hit is 60% stronger'),
 v('dluh','Blood debt','#fa7e83',12,'Hits nearby targets. Every 10 coins held add 1 power, up to 8. Coins are kept.',['Collection','sila',13],['Long fingers','magnet',38],'Bonus limit rises to 16'),
 v('sklad','Black market','#97ebce',14,'Reloads all weapons and firing uses no ammo for 2 s.',['Supplies','tempo',12],['Insurance','zivot',5],'Free ammo for 3 s')]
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
