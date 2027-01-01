// Trvalý postup mezi běhy: počitadla, objevené věci, skutky, kosti a kaple. Uloženo v localStorage, bez něj hra běží dál, jen si nic nepamatuje.
const KL='hrobnik.meta1',ZAKL=()=>({kosti:0,celkem:0,st:{},vid:{z:{},e:{},r:{},s:{},n:{},u:{},k:{},ep:{},taj:{}},sk:{},pom:{},vyh:{},den:{},vol:{rem:'hrobnik',obt:'bezna',fp:0,rez:'kobka',znam:[],hlas:1},nove:[],sv:{},mat:{},hrob:null,posB:{},tro:{},v:2});
// starší uložení: výhry se přepočtou na zhasnuté svíce a stránky příběhu
const prevod=u=>{u.v=2;u.sv=u.sv||{};u.mat=u.mat||{};for(const r in u.vyh){u.sv[r]=Math.min(8,1+Math.max(0,...Object.values(u.vyh[r]).map(x=>x||0)));u.mat[r+0]=1}u.vol.znam=[];if(u.vol.obt=='kruta')u.vol.obt='bezna'};
export let ul=ZAKL();
try{const o=JSON.parse(localStorage.getItem(KL)||'null');if(o)ul={...ul,...o,st:o.st||{},vid:{...ul.vid,...o.vid},vol:{...ul.vol,...o.vol}};if(o&&!(o.v>1))prevod(ul);// trofeje jsou novější než bossové: kdo už nějaké pohřbil, má je vystavené hned a bez ukázky
if(o&&!o.tro){ul.tro={};for(const k of['brez','bvdo','kat','potap','zenich','mernik','loutk','marg','sbor','opat','prvni','provaz','hrobar']){let n=+ul.vid.n[k]||0;if(k=='zenich')n=Math.ceil((n+(+ul.vid.n.nevesta||0))/2);/* ženich se při jednom pohřbu počítal i za nevěstu */if(n>0)ul.tro[k=='zenich'?'novo':k]={n,uk:1}}}
// příběh měl dřív stránky podle povolání, teď je jeden po řadě: počet nalezených zůstane
{const st=Object.keys(ul.mat).filter(k=>!/^(p\d|konec\d)$/.test(k));if(st.length){ul.mat={...ul.mat};for(const k of st)delete ul.mat[k];for(let i=0;i<Math.min(7,st.length);i++)ul.mat['p'+i]=1}}if(o);else{const s=JSON.parse(localStorage.getItem('hrobnik.vol')||'{}');for(const k of['obt','fp'])if(s[k]!=null)ul.vol[k]=s[k]}}catch{}
let zapis=true;export const jenPamet=()=>{zapis=false;ul=ZAKL()};
export const uloz=()=>{if(!zapis)return;try{localStorage.setItem(KL,JSON.stringify(ul))}catch{}};
export const pric=(k,n=1)=>{ul.st[k]=(ul.st[k]||0)+n},nejv=(k,n)=>{if(n>(ul.st[k]||0))ul.st[k]=n},videl=(sk,id,n=1)=>{const o=ul.vid[sk],b=!o[id];o[id]=(o[id]||0)+n;return b};
export const smaz=()=>{ul=ZAKL();uloz();try{localStorage.removeItem(BEH)}catch{}};
// záloha do souboru a zpět; obnova projde stejným převodem jako běžné načtení (stránka se po ní načte znovu)
export const zaloha=()=>JSON.stringify({hra:'gravedigger',v:2,ul});
export function obnov(t){try{const o=JSON.parse(t),u=o.hra=='gravedigger'?o.ul:null;if(!u||typeof u!='object'||!u.st||!u.vid)return false;localStorage.setItem(KL,JSON.stringify(u));return true}catch{return false}}
// rozehraný běh: jeden, samostatně, ať se trvalý postup nezapisuje pokaždé s ním
const BEH='hrobnik.beh1';
export const ulozBeh=o=>{if(!zapis)return;try{o?localStorage.setItem(BEH,JSON.stringify(o)):localStorage.removeItem(BEH)}catch{}};
export const nactiBeh=()=>{try{return JSON.parse(localStorage.getItem(BEH)||'null')}catch{return null}};
export const dnes=(d=new Date)=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
// opakovatelná náhoda pro denní běh
export const kostka=s=>{let a=s>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
