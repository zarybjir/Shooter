// Dary ze dvora: co si hráč vezme s sebou na jeden běh. Rubáš od jeptišky, lahvička od alchymisty a záloha od obchodníka.
// Co je připravené, drží ul.dv.dar, rozešívaný rubáš ul.dv.rub (0 až 3 noci). Při startu běhu se to přestěhuje do G.dar a na dvoře zmizí. Denní běh a zkušební běhy robota dary nemají.
import{ul,uloz}from'./ulozeni.js';import{ruch}from'./zvuk.js';
export const NOCI=3,ZALOHA=[45,15];
// lahvičky: [název, co slibuje, vlastnosti, háček]; vždy něco dá a něco vezme
export const LAHVE={
krev:['Cherry bark','+8 health. You move 8% slower',{zivot:8,pohyb:-8}],
dech:['Swallow’s breath','+12% move speed. 5 less health',{pohyb:12,zivot:-5}],
ruce:['Hot hands','+16% damage. Healing works half as well',{sila:16},{lec:.5}],
hlina:['Grave mud','+60% shovel. 12% slower fire',{lopata:60,tempo:-12}],
oci:['Owl water','+10% critical hit. 2 less armor',{krit:10,pancir:-2}]};
const d=()=>{const v=ul.dv||(ul.dv={});v.dar??={};v.rub??=0;return v};
export const dar=()=>d().dar,rubN=()=>Math.min(NOCI,d().rub);
// po každém skončeném běhu přišije jeptiška další kus; volá zapisPosl v hlasyVyber.js
export const sij=()=>{const v=d();if(v.byl?.jeptiska&&!v.dar.rub)v.rub=Math.min(NOCI,v.rub+1)};
// co má kdo dnes na výběr: [{id, n název, p účinek, u co to stojí nebo stav, ma = už si to hráč vzal, ne = nejde}]
export function nabidkaD(k){const v=d(),D=v.dar;
 if(k=='jeptiska'){if(D.rub)return[{id:'rub',n:'The shroud',p:'One blow that should kill you will not.',u:'Folded inside your coat',ma:1}];const z=NOCI-rubN();return[{id:'rub',n:'A shroud, your size',p:'One blow that should kill you will not.',u:z?`${z==1?'One more night':z==2?'Two more nights':'Three more nights'} of sewing`:'Finished. For one run',ne:z>0}]}
 if(k=='alchymista'){const K=Object.keys(LAHVE),n=(v.nav||0);return[0,1].map(i=>K[(n*2+i)%K.length]).map(id=>({id:'lek:'+id,n:LAHVE[id][0],p:LAHVE[id][1],u:D.lek==id?'In your pocket':'For one run',ma:D.lek==id?1:0}))}
 if(k=='obchodnik')return[{id:'zal',n:'An advance',p:`Start the next run with ${ZALOHA[0]} coins.`,u:D.zal?'Already in your pocket':`${ZALOHA[1]} bones`,ma:D.zal?1:0,ne:!D.zal&&(ul.kosti||0)<ZALOHA[1]}];return[]}
// vezme nebo vrátí dar; vrací pravdu, když se něco stalo
export function vezmiD(id){const v=d(),D=v.dar,[a,b]=id.split(':');
 if(a=='rub'){if(D.rub)return false;if(rubN()<NOCI)return false;D.rub=1;v.rub=0}
 else if(a=='lek'){if(!LAHVE[b])return false;if(D.lek==b)delete D.lek;else D.lek=b}
 else if(a=='zal'){if(D.zal||(ul.kosti||0)<ZALOHA[1])return false;ul.kosti-=ZALOHA[1];D.zal=1}
 uloz();return true}
// háčky běhu (C.Q)
export function dary(C){return{
zacatek(){const G=C.G;if(G.den||G.zkus||!ul.dv?.dar)return;const D=ul.dv.dar;if(!D.rub&&!D.lek&&!D.zal)return;G.dar={...D};ul.dv.dar={};uloz();const H=C.obch.H,l=[];
 if(D.zal){H.mince(ZALOHA[0]);l.push(['mince','An advance',`${ZALOHA[0]} coins from the merchant.`])}
 if(D.lek&&LAHVE[D.lek]){const L=LAHVE[D.lek];for(const k in L[2])H.stat(k,L[2][k]);if(L[3]?.lec)G.mnP={...G.mnP,lec:(G.mnP?.lec??1)*L[3].lec};l.push(['r_alembik',L[0],L[1]+'.'])}
 if(D.rub)l.push(['r_rubas','The shroud','One blow that should kill you will not.']);
 C.prepocti(true);if(!C.sim)l.forEach((q,i)=>setTimeout(()=>{if(C.G==G)C.ui.oznam?.(...q)},1500+i*400))},
// rubáš: smrtelná rána jednou nechá jeden život
zachrana(){const G=C.G,h=G.h;if(G.dar?.rub!==1||h.hp>0)return false;G.dar.rub=2;h.hp=1;h.inv=2.4;G.kul=[];ruch('tajna');C.tlak?.(h.x,1,h.z,1.2);C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:5,t:.5,m:.5,c:'#e6e0d2'});C.ui.vzal('The shroud tore',true);return true}}}
