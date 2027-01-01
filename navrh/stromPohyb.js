// Pohyb po stromu dovedností šipkami a ovladačem. Nahoru a dolů se jde po větvi, do stran na nejbližší uzel vedle, nikdy ven ze stromu.
import{POCET,NV,N_VET,HAV,POZ,RODIC,DRUHA}from'./stromTvar.js';
import{proc}from'./talenty.js';
const spoj=(a,b)=>RODIC[a].includes(b)||RODIC[b].includes(a),pas=k=>k>=HAV?3:k>=56?4:k>=N_VET?-1:k/NV|0;// 0 až 2 větve, 3 havran, 4 kořeny
// nejlepší soused v daném směru: ve směru blízko a málo stranou; spojení větví má přednost, výlučná dvojice je vedle sebe
function soused(k,dx,dy){const[x0,y0]=POZ[k];let b=-1,q=1e9;for(const sir of[1,2.6]){for(let t=0;t<POCET;t++){if(t==k)continue;const x=POZ[t][0]-x0,y=POZ[t][1]-y0,l=x*dx+y*dy,s=Math.abs(x*dy-y*dx);if(l<14||s>l*sir)continue;const d=(l+s*(dy?1.3:2))*(dy&&spoj(k,t)?.5:dx&&DRUHA[k]==t?.5:1);if(d<q){q=d;b=t}}if(b>=0)return b}return-1}
let posl=null;
// vrátí číslo uzlu, na který se má jít; opačný krok vrací tam, odkud se přišlo
export function krokS(k,dx,dy){if(posl&&posl.na==k&&posl.dx==-dx&&posl.dy==-dy){const z=posl.z;posl={z:k,na:z,dx,dy};return z}const t=soused(k,dx,dy);if(t<0)return k;posl={z:k,na:t,dx,dy};return t}
const otevrene=G=>POZ.map((_,k)=>k).filter(k=>!proc(G,k)).sort((a,b)=>pas(a)-pas(b)||POZ[a][0]-POZ[b][0]);
// kde začít: volný uzel ve větvi, kam už padlo nejvíc bodů, jinak první kouzlo
export function zacatek(G){const u=G.tal.uzly,n=[0,0,0,0,0];for(const k in u)if(u[k]&&pas(+k)>=0)n[pas(+k)]+=u[k];const v=n.indexOf(Math.max(...n.slice(0,3))),o=otevrene(G);return o.find(k=>pas(k)==v&&k%NV)??o.find(k=>pas(k)==v)??v*NV}
// další volný uzel po řadě zleva
export function dalsi(G,k){const o=otevrene(G);if(!o.length)return k;const i=o.indexOf(k);return o[(i+1)%o.length]}
// přeskok na vedlejší větev: levá, prostřední, pravá, havran, kořeny
export function vetevK(k,d){const v=((pas(k)<0?0:pas(k))+d+5)%5;return v==4?59:v==3?HAV:v*NV}
