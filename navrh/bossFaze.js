// Fáze bossů jako data. Kdo má záznam ve FAZE, tomu výběr útoků, tempo a přechody řídí tahle tabulka a v umělé inteligenci bosse zůstanou jen útoky samé.
// Nový boss: záznam ve FAZE (a v PRICHOD, má-li vlastní příchod), chování jako v reznik.js. Proměnu do druhého modelu dál dělá promena.js.
import{R}from'./pomoc.js';
// od    pod jakým podílem zdraví fáze začíná (první má 1)
// prech jméno obřadu, kterým se do ní vstupuje: 'promena' je promena.js, ostatní dodá chování bosse
// pauza kolikrát rychleji běží odpočet mezi útoky, rych násobek chůze, odkr násobek zranění, které boss dostává
// utoky jméno: {v váha, od a do vzdálenost hrdiny, jen kolikrát nejvýš za fázi, kdy jméno podmínky z chování}
// rady  (volitelné) pořadí útoků, které na sebe navazují; po poslední z nich boss zůstane odkrytý
export const FAZE={
brez:[
 {od:1,pauza:1.1,rych:1,odkr:1,utoky:{sek:{v:2.3,do:7},hak:{v:4,od:4.2,do:14.5,kdy:'nahak'},beh:{v:2.4,od:4.5},hod:{v:1.6,od:5,kdy:'vidi'},psi:{v:1,jen:1,kdy:'maloPsu'}}},
 {od:.7,prech:'strzeni',pauza:1.25,rych:1.08,odkr:1,utoky:{sek:{v:1.6,do:7},hak:{v:3.4,od:4.2,do:14.5,kdy:'nahak'},smyk:{v:4,do:8.5,kdy:'volnyKruh'},strhni:{v:4,kdy:'sloupU'},beh:{v:2.4,od:4.5}}},
 {od:.38,prech:'promena',pauza:1.5,rych:1.16,odkr:1.2,rady:[['skok2','skus'],['skus','skok2'],['skok2','skok2','skus'],['beh','skus'],['skus','skus','skok2']],utoky:{beh:{v:1,od:4},sek:{v:1.1,do:7.5}}}]};
// příchod bosse: délka, okamžik, kdy vtrhne dovnitř, a jak daleko od brány musí hrdina dojít, než začne
export const PRICHOD={brez:{m:3.45,uder:2.15,odBrany:7.5}};
// kde v síni stojí sloupy: dvě řady po čtyřech kolem volného středu (levý horní roh dlaždice od středu síně). Plán Krypt je staví rovnou, síni v hlubinách je dodá arena.js.
export const RADY_S=[-20,-8,6,18].flatMap(x=>[-4,4].map(z=>[x,z]));
export const maFaze=e=>!!FAZE[e.k];
export const faze=e=>FAZE[e.k]?.[(e.fz||1)-1];
// povaha „spěchá" posouvá začátky fází výš
const posun=e=>e.fzP||0,prah=(e,i)=>{const f=FAZE[e.k]?.[i];return f?Math.min(.95,f.od+posun(e)):0};
export function zaloz(e){e.fz=1;e.fzN={};e.fzP=e.pf>.6?.1:0;e.pf=prah(e,1)||.02}
// má začít další fáze? vrátí její obřad
export function prechod(e){const F=FAZE[e.k],n=e.fz||1;return n<F.length&&e.hp<e.max*prah(e,n)?F[n].prech:null}
// vstup do další fáze; velká rána ji nepřeskočí, zdraví se srovná těsně pod její začátek
export function dal(e){const i=e.fz||1;e.hp=Math.max(e.hp,e.max*prah(e,i)*.94);e.fz=i+1;e.fzN={};e.rada=null;e.pf=prah(e,e.fz)||.02;e.fzKr=FAZE[e.k][e.fz-1].odkr}
// další útok: váhy podle vzdálenosti a podmínek, dvakrát po sobě stejný jen z nouze
export function vyber(e,d,kdy){const U=faze(e).utoky,l=[];let s=0;for(const k in U){const u=U[k];if(k==e.nez||d<(u.od||0)||d>(u.do||99)||u.jen&&(e.fzN[k]||0)>=u.jen||u.kdy&&!kdy[u.kdy]?.())continue;const v=u.v*(k==e.ak?.15:1);s+=v;l.push([k,v])}let r=R()*s;for(const[k,v]of l)if((r-=v)<=0){e.fzN[k]=(e.fzN[k]||0)+1;return k}return l[0]?.[0]||null}
export const rada=e=>{const l=faze(e).rady;if(!l)return null;const i=e.radI=((e.radI??-1)+1+(R()*(l.length-1)|0))%l.length;return[...l[i]]};
