// Trvalý postup mezi běhy: počitadla, objevené věci, skutky, kosti a kaple. Uloženo v localStorage, bez něj hra běží dál, jen si nic nepamatuje.
const KL='hrobnik.meta1',ZAKL=()=>({kosti:0,celkem:0,st:{},vid:{z:{},e:{},r:{},s:{},n:{},u:{},k:{}},sk:{},pom:{},vyh:{},den:{},vol:{rem:'hrobnik',obt:'bezna',fp:0,rez:'kobka',znam:[],hlas:1},nove:[],v:1});
export let ul=ZAKL();
try{const o=JSON.parse(localStorage.getItem(KL)||'null');if(o)ul={...ul,...o,st:o.st||{},vid:{...ul.vid,...o.vid},vol:{...ul.vol,...o.vol}};else{const s=JSON.parse(localStorage.getItem('hrobnik.vol')||'{}');for(const k of['obt','fp'])if(s[k]!=null)ul.vol[k]=s[k]}}catch{}
let zapis=true;export const jenPamet=()=>{zapis=false;ul=ZAKL()};
export const uloz=()=>{if(!zapis)return;try{localStorage.setItem(KL,JSON.stringify(ul))}catch{}};
export const pric=(k,n=1)=>{ul.st[k]=(ul.st[k]||0)+n},nejv=(k,n)=>{if(n>(ul.st[k]||0))ul.st[k]=n},videl=(sk,id,n=1)=>{const o=ul.vid[sk],b=!o[id];o[id]=(o[id]||0)+n;return b};
export const smaz=()=>{ul=ZAKL();uloz()};
export const dnes=(d=new Date)=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
// opakovatelná náhoda pro denní běh
export const kostka=s=>{let a=s>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
