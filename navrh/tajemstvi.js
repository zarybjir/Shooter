// Tajemství: nikde se nepíše, že existují, ale dají se vymyslet z příběhu a z toho, co hra ukazuje.
// 1 klepani: Smrt klepe třikrát. Kdo na začátku patra třikrát udeří lopatou do provázku, dostane odpověď.
// 2 rodina: strážci mají jména. Kdo v jednom běhu pohřbí dva stejného příjmení, spojí je. Druhý z nich se po prvním ptá v epitafu.
// 3 klid: kdo vlastní předchozí tělo porazí a nic si z jeho věcí nevezme, toho předchůdce ohlídá (posily.js, nechat).
// 4 pulnoc: běh začatý mezi půlnocí a jednou hodinou má vzácné setkání.
// 5 slova: některá slova z příběhu fungují jako semínko běhu (seminko.js, SLOVA).
import{R,los,D,hypot,min,max}from'./pomoc.js';import{ruch}from'./zvuk.js';import{pric,uloz}from'./ulozeni.js';import{SLOVA,cti}from'./seminko.js';
const prij=n=>String(n||'').split(' ').pop();
const nasel=(C,k)=>{const G=C.G;G.tajV=(G.tajV||0)+1;if(!G.zkus){pric('tj_'+k);uloz()}};
// jméno strážce: občas příbuzný toho, koho hrdina už potkal
export function pribuzny(G,o){const l=G.znami||(G.znami=[]);if(l.length&&R()<.42){const p=los(l);if(prij(o.n)!=p){o.n=o.n.split(' ')[0]+' '+p;o.k=los(['Is looking for the other '+p+'.','There were two of them once.','Will not lie down alone.'])}}l.push(prij(o.n));return o}
export function tajemstvi(C){
// v síni s propastí se odměna posune tam, kam se dojde pěšky
const odmena=(x,z,odm,v=1)=>{const G=C.G;if(G.m&&C.kob?.polozky){C.kob.polozky(G.m)('odmena',{odm,v,x,z,s:'taj'+G.patro+odm});return}G.body.push({typ:'odmena',odm,v,x,z,p:0,m:G.m,s:'taj'+G.patro+odm})};
return{
lopata(){const G=C.G,h=G.h;if(G.boj||G.rez!='kobka'||!G.snura||G.m?.typ!='start'||G.klepP==G.patro||G.taj?.tk==G.cas)return;if(!G.snura.slice(0,40).some(p=>hypot(p.x-h.x,p.z-h.z)<2.6))return;const t=G.cas;G.klep=t-(G.klepT??-9)<2.2?(G.klep||0)+1:1;G.klepT=t;ruch('zvonecek3');if(G.klep<3)return;G.klepP=G.patro;G.klep=0;const x=h.x+Math.sin(h.a)*2.2,z=h.z+Math.cos(h.a)*2.2;
 for(let i=0;i<3;i++)G.casy.push({t:1.3+i*.5,f:()=>{ruch('udus');ruch('zabod');C.otres(.6)}});G.casy.push({t:3.1,f:()=>{const q=C.S.pev(x,z)?h:{x,z};C.ui.epitaf?.('Something knocks back','Three times.');odmena(q.x,q.z,'relikvie');nasel(C,'klepani')}})},
pohrbeno(n,c){const G=C.G;if(!c?.os)return;const p=prij(c.os.n),l=G.rodina||(G.rodina={});if(l[p]){G.casy.push({t:.8,f:()=>{C.ui.epitaf?.('The '+p+'s','Together now.');odmena(c.x+1.5,c.z,'relikvie');if(G.boj&&!G.boj.kon)G.andel=(G.andel||0)+1;nasel(C,'rodina')}});l[p]=0}else l[p]=1},
zacatek(){const G=C.G,H=C.obch.H;if(!G.zkus&&!G.den&&new Date().getHours()==0){G.udPul=1;G.casy.push({t:4,f:()=>{ruch('zvon');C.ui.epitaf?.('Midnight','Everyone is up.')}});nasel(C,'pulnoc')}
 const s=G.slovo;if(!s)return;const k=SLOVA[s][0];if(!G.zkus)pric('sl_'+k);
 if(k=='klepani')H.relikvie(2);else if(k=='nell'){H.stat('zivot',12);G.andel0=1}else if(k=='smrt'){C.hlub.pridej('predchudce');C.hlub.pridej('kratky');H.relikvie(2);H.relikvie(2);H.relikvie(3)}
 else if(k=='kopac'){G.kolega=1;H.stat('lopata',60);H.dejRel('hladhrob')}else if(k=='ticho'){C.hlub.pridej('ticho');H.stat('zar',60);H.stat('sila',20)}else if(k=='rano'){G.mapV=1;H.stat('pohyb',8)}
 C.casy_=0;G.casy.push({t:4.5,f:()=>C.ui.epitaf?.(s,SLOVA[s][1])})},
krok(){const G=C.G;if(G.mapV&&G.mapV!=G.patro+1&&G.rez=='kobka'){G.mapV=G.patro+1;C.kob.mapa()}}}}
export{cti};
