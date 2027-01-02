// Pohyb po stromu dovedností šipkami a ovladačem. Nahoru a dolů se jde po větvi, do stran na nejbližší uzel vedle, nikdy ven ze stromu.
import{POCET,NV,N_VET,HAV,POZ,RODIC,DRUHA}from'./stromTvar.js';
import{proc}from'./talenty.js';
const spoj=(a,b)=>RODIC[a].includes(b)||RODIC[b].includes(a),pas=k=>k>=HAV?3:k>=56?4:k>=N_VET?-1:k/NV|0;// 0 až 2 větve, 3 havran, 4 kořeny
// Kam vede který směr z každého uzlu, spočítané předem. Nejdřív dostanou směr uzly, na které větev navazuje (i když visí o patro výš nebo níž), a výlučná dvojice,
// teprve volné směry vedou na nejbližší uzel vedle. Dřív krok do strany navazující uzel přeskočil, když za ním visel jiný přesněji ve vodorovné.
const SM=[[1,0],[-1,0],[0,1],[0,-1]],uhel=(k,t,dx,dy)=>{const x=POZ[t][0]-POZ[k][0],y=POZ[t][1]-POZ[k][1];return Math.acos(Math.max(-1,Math.min(1,(x*dx+y*dy)/Math.hypot(x,y)/Math.hypot(dx,dy))))},
 dal_=(k,t)=>Math.hypot(POZ[t][0]-POZ[k][0],POZ[t][1]-POZ[k][1]),navaz=k=>POZ.map((_,t)=>t).filter(t=>t!=k&&(spoj(k,t)||DRUHA[k]==t));
const KAM=POZ.map((_,k)=>{const r=[-1,-1,-1,-1],l=[];for(const t of navaz(k))SM.forEach(([dx,dy],i)=>{const u=uhel(k,t,dx,dy);if(u<1.2)l.push([u+(DRUHA[k]==t?.15:0),t,i])});l.sort((a,b)=>a[0]-b[0]);const je=new Set;for(const[,t,i]of l)if(r[i]<0&&!je.has(t)){r[i]=t;je.add(t)}
 SM.forEach(([dx,dy],i)=>{if(r[i]>=0)return;let b=-1,q=1e9;for(let t=0;t<POCET;t++){if(t==k)continue;const u=uhel(k,t,dx,dy);if(u>1.2)continue;const d=dal_(k,t)*(1+1.6*u*u);if(d<q){q=d;b=t}}r[i]=b});return r});
// šikmý směr (páčka, dvě šipky křížového ovladače naráz): uzel nejblíž tomu úhlu, navazující má přednost
function sikmo(k,dx,dy){let b=-1,q=1e9;for(let t=0;t<POCET;t++){if(t==k)continue;const u=uhel(k,t,dx,dy);if(u>.62)continue;const d=dal_(k,t)*(1+2.2*u*u)*(spoj(k,t)||DRUHA[k]==t?.5:1);if(d<q){q=d;b=t}}return b}
const soused=(k,dx,dy)=>dx&&dy?sikmo(k,dx,dy):KAM[k][dx>0?0:dx<0?1:dy>0?2:3];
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
