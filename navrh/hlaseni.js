// Nápisy uprostřed obrazu: v jednu chvíli nejvýš jeden. Druhy: n nadpis síně, ep jméno a věta, hs hlas Smrti, p krátké hlášení. Rada (#rd) se pod nápisem schová a pak se vrátí.
// Nadpis a jméno bosse mají přednost, ostatní počkají, až bude volno; co čekalo moc dlouho, už neplatí a zahodí se.
const DEL={n:1.7,ep:4.2,hs:5.6,p:2.2},PLATI={n:3,ep:12,hs:20,p:7},$=q=>document.querySelector(q),zn=e=>{e.classList.remove('j');void e.offsetWidth;e.classList.add('j')};
let akt=null,fr=[];const ted=()=>performance.now()/1000;
const zhas=()=>{if(akt)$('#'+akt.k).classList.remove('j');akt=null};
function ukaz(o){zhas();akt=o;o.do=ted()+DEL[o.k];o.f();zn($('#'+o.k));document.body.classList.add('hlasi')}
export function hlas(k,f,{ted:hned=0,sp=0}={}){const o={k,f,sp,od:ted()};
 // stejný druh nahradí předchozí, jen důležité krátké hlášení se nechá dočíst
 if(!akt||hned||k=='n'&&akt.k!='ep'||k=='p'&&akt.k=='p'&&!(akt.sp&&akt.do-ted()>1)){if(akt?.k=='hs'&&akt.do-ted()>2.5)fr.unshift({...akt,od:ted()});ukaz(o);return}
 fr.push(o);if(fr.length>12)fr.shift()}
export function krok(){const t=ted();if(akt&&t>akt.do){zhas();document.body.classList.remove('hlasi')}if(akt)return;fr=fr.filter(o=>t-o.od<PLATI[o.k]);if(!fr.length)return;const i=Math.max(0,['n','ep','p','hs'].map(k=>fr.findIndex(o=>o.k==k)).find(i=>i>=0));ukaz(fr.splice(i,1)[0])}
export const plno=()=>!!akt||fr.some(o=>o.k!='hs');
export function smaz(){fr=[];zhas();document.body.classList.remove('hlasi')}
