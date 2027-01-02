// Rozehraný běh: uloží se na začátku patra, v klidu mezi síněmi a na křižovatce vln, po zavření hry jde v něm pokračovat.
// Patro se neukládá, vznikne znovu ze semínka (seminko.js) a ze stavu běhu těsně před jeho vznikem (G.pred), takže vyjde totéž i s pytli, ze kterých se losuje. Ukládá se stav hrdiny a běhu, síně, odměny na zemi, mříže a hroby. Boj se neukládá: kdo odejde uprostřed, vrátí se před něj.
import{ul,uloz,pric,ulozBeh,nactiBeh}from'./ulozeni.js';import{ZB,nova}from'./zbrane.js';import{UD}from'./udalosti.js';import{kostiBehu}from'./skutky.js';import{citace,nastav}from'./seminko.js';import{KUSY}from'./farnost.js';import{REM}from'./posily.js';
const VERZE=4;
// co vzniká s patrem nebo jen na obrazovku, se do uložení nedává
const VEN=new Set('zjev prom vzd spi skup akt hlad h mz V boj boss ob mn D mist hrany body m mb snura snP foes kul moje mraky vlny lah pap pruhy zle site tlak casy klon vir vez prst seky dest minc veci ohne fx sut hrudy kosti tela skv jis kou stiny nabk svet epi_ eSv eDy eSit mrt cary sul tav_ stt pril hrobM ukol nasl novSk novMat obn pred vedl zkus smT posk hav vr vrM zmena sala jamy drz sbor'.split(' '));
const prosty=o=>{const p=Object.getPrototypeOf(o);return p===Object.prototype||p===null};
// zápis hodnoty: zbraň zkráceně, místnost číslem, množina jako pole; funkce a modely se vynechají
function zap(v,M,hl=0){if(v===null||typeof v=='string'||typeof v=='boolean')return v;if(typeof v=='number')return Number.isFinite(v)?v:undefined;if(typeof v!='object'||hl>7)return undefined;if(v instanceof Set)return{_s:[...v].map(q=>zap(q,M,hl+1))};if(Array.isArray(v))return v.map(q=>zap(q,M,hl+1)??null);if(!prosty(v))return undefined;if(M&&M.includes(v))return{_m:v.id};
 if(v.ef&&v.ur&&ZB[v.id]){const o={};for(const k of['id','ur','u2','evo','zar'])o[k]=v[k];o.ef={...v.ef};return{_z:o}}const o={};for(const k in v){if(k=='an')continue;const q=zap(v[k],M,hl+1);if(q!==undefined)o[k]=q}return o}
function cti(v,M){if(v===null||typeof v!='object')return v;if(Array.isArray(v))return v.map(q=>cti(q,M));if(v._s)return new Set(v._s.map(q=>cti(q,M)));if('_m'in v)return M?.[v._m];if(v._z){const w=nova(v._z.id,v._z.ur,v._z.ef,v._z.u2);w.evo=v._z.evo;w.zar=v._z.zar||0;return w}const o={};for(const k in v)o[k]=cti(v[k],M);return o}
export function rozehrany(C){let otisk='';
const jde=G=>G&&!G.zkus&&(!C.sim||C.simUloz)&&!G.dvur&&(G.stav=='hra'||G.stav=='mezi')&&G.h.hp>0&&!G.konecP;
// uložit se dá jen v klidu: bez souboje, bez nevyřízené odměny a bez otevřené obrazovky
function klid(G){return G.vedl?false:G.rez=='kobka'?G.stav=='hra'&&!G.mz&&!G.boj&&!(G.urov>0)&&!G.truhly.length&&!G.fronta?.length&&!G.foes.length&&!!G.m:!!G.krizN}
function sber(){const G=C.G,S=C.S,M=G.mist||[],kb=G.rez=='kobka',g={},h={};for(const k in G)if(!VEN.has(k)){const q=zap(G[k],kb?M:null);if(q!==undefined)g[k]=q}for(const k in G.h)if(!['sh','usk','kop','an','mgM','mel','vir_','sy'].includes(k)){const q=zap(G.h[k]);if(q!==undefined)h[k]=q}
 const o={v:VERZE,pred:G.pred||null,kdy:Date.now(),rem:G.rem,rez:G.rez,kde:G.kde,patro:G.patro,cas:G.cas,kosti:kostiBehu(G),poc:citace(),G:g,h,nasl:(G.nasl||[]).filter(q=>q.u).map(q=>({za:q.za,u:q.u,i:q.i}))};
 if(kb){o.mi=M.map(m=>{const q={};for(const k in m)if(k!='id'&&(m[k]===null||/^(string|number|boolean)$/.test(typeof m[k])))q[k]=m[k];if(q.stav=='boj')q.stav='nova';return q});o.m=G.m.id;o.nit=G.snura?1:0;o.ud=G.udP||[];o.br=S.brany.map(b=>b.zam?1:0);o.ta=G.hrany.map(q=>q.zed&&q.vid?1:0);o.hr=(S.hrobM||[]).map(q=>q.prazdny||!S.ob.includes(q)?1:0);o.ja=G.jamy.filter(j=>!j.p?.length).map(j=>zap(j,M));if((S.hrobM||[]).some(q=>q.vlastni&&!q.prazdny))o.G.hrobH=0}
 o.te=G.body.filter(b=>!b.pryc).map(b=>zap(b,M));return o}
// otisk rozvržení patra hned po jeho vzniku: nová verze hry může ze stejného semínka postavit patro jinak, uložená místa by pak neseděla
const otiskP=()=>{const S=C.S;let q=2166136261^(C.G.mist?.length||0);for(let i=0;i<S.t.length;i++)q=Math.imul(q^S.t[i],16777619);return q>>>0};
// stav běhu před vznikem patra
const predem=()=>{const G=C.G;if(G.zkus||G.dvur||C.sim&&!C.simUloz)return null;const g={};for(const k in G)if(!VEN.has(k)&&!['zv','taj','pred'].includes(k)){const q=zap(G[k]);if(q!==undefined)g[k]=q}return g};
// zvláštnosti patra: čísla a místnosti z uložení, odkazy na kruhy a hroby zůstanou z nového patra
const dopln=(n,s,M)=>{if(!n||!s)return n;for(const k in s){const v=s[k],r=v&&typeof v=='object';if(!r||'_m'in v||Array.isArray(v)&&v.every(q=>q&&typeof q=='object'&&'_m'in q))n[k]=cti(v,M)}return n};
// kruhy na zemi: nové patro má tytéž i s účinkem, uložené jim jen přepíšou stav
const tela=(te,M)=>{const st=[...C.G.body];C.G.body=te.map(b=>{const q=cti(b,M),i=st.findIndex(n=>n.typ==q.typ&&Math.hypot(n.x-q.x,n.z-q.z)<.3);return i<0?q:Object.assign(st.splice(i,1)[0],q)}).filter(b=>b.typ!='zvl'||b.f)};
function uloz_(zac){const G=C.G;if(!jde(G)||!(zac===1)&&!klid(G))return false;try{const o=sber();if(zac===1)o.zac=1;ulozBeh(o);return true}catch(e){console.warn('běh se neuložil',e);return false}}
// v klidu stačí uložit při změně: jiná místnost, sebraná věc, vydané mince
let t=0;function krok(dt){const G=C.G;if((t-=dt)>0)return;t=.7;if(!jde(G)||!klid(G)||G.minc.some(c=>!c.kl))return;const o=[G.sem,G.patro,G.m?.id,G.vyc,G.body.length,G.mince,G.h.hp,G.h.zbr.map(w=>w.id+w.ur+w.u2),G.tal&&Object.keys(G.tal.uzly).length,G.pohr].join();if(o==otisk)return;if(uloz_())otisk=o}
const zahod=()=>{ulozBeh(null);otisk=''};
// slib z události (udalosti2.js) drží funkci: znovu ji vydá stejná volba puštěná naprázdno na kopii běhu
function slib(q,G){try{const v=UD[q.u]?.vol[q.i];if(!v)return null;let f=null;const H=new Proxy({},{get:(_,k)=>k=='pozdeji'?(n,g)=>{f=g}:()=>''});const kop={...cti(JSON.parse(JSON.stringify(zap(Object.fromEntries(Object.entries(G).filter(([k])=>!VEN.has(k)))))))};kop.h={...G.h};kop.mist=G.mist;v[3](H,kop);return f?{za:q.za,f,u:q.u,i:q.i}:null}catch{return null}}
// uzel stromu mohl v nové verzi dostat jinou schopnost: naučený uzel platí i s ní
const uzly=G=>{for(const k in G.tal?.uzly||{}){const d=C.TAL.data(G.rem,+k);if(d.t=='um'&&!G.um[d.id])G.um[d.id]=1}};
function obnov(o){const kb=o.rez=='kobka';C.dv.vypni();C.novy({},1);const G=C.G;G.mz=null;G.stav='hra';const dej=()=>{Object.assign(G,cti(o.G,G.mist));const h=cti(o.h);Object.assign(G.h,h)};
 nastav(o.G.sem);if(o.pred){Object.assign(G,cti(o.pred));Object.assign(G.h,cti(o.h))}else dej();G.ob=C.OBT[G.obt][1];C.slozMn(G);G.obn={kde:o.kde,boss:o.G.bossK,ud:o.ud?[...o.ud]:null,kudR:o.G.kudR};C.patro(o.patro,undefined);
 // patro vyšlo jinak než při uložení: hráči zůstane hrdina, patro začne od začátku se stavem běhu před ním
 if(kb&&o.pred&&G.otP!==o.G.otP){G.obn=null;G.pred=o.pred;G.kudR=o.G.kudR;uzly(G);G.cas=o.G.cas;G.mince=Math.max(G.mince||0,o.G.mince||0);if(G.hlub)C.hlub.patro();nastav(o.G.sem);citace(o.poc);Object.assign(G.h,{sh:new Set,usk:new Set,kop:null,vx:0,vz:0,y:0});G.casy=[];G.nasl=(o.nasl||[]).map(q=>slib(q,G)).filter(Boolean);C.slozMn(G);C.prepocti(true);G.h.hp=Math.min(G.h.mhp,o.h.hp);C.skok=1;C.ui.mapaK?.();C.ui.hud(G);return G}
 const po={x:o.h.x,z:o.h.z},zv=G.zv,taj=G.taj;dej();G.zv=dopln(zv,o.G.zv,G.mist);G.taj=dopln(taj,o.G.taj,G.mist);G.obn=null;G.pred=o.pred;nastav(o.G.sem);citace(o.poc);uzly(G);G.h.sh=new Set;G.h.usk=new Set;G.h.kop=null;G.casy=[];G.nasl=(o.nasl||[]).map(q=>slib(q,G)).filter(Boolean);C.slozMn(G);
 if(kb){const S=C.S,M=G.mist;o.ta?.forEach((v,i)=>{const q=G.hrany[i];if(v&&q?.zed)C.kob.tajna(q.zed[0],1)});o.mi.forEach((q,i)=>{const m=M[i];if(!m)return;const vid=q.vid;Object.assign(m,q);m.vid=0;if(vid)C.kob.odkryj(m);m.zn=q.zn});S.brany.forEach((g,i)=>{g.zav=0;g.zam=o.br[i];C.kob.zav(g,g.zam)});o.hr?.forEach((v,i)=>{const q=S.hrobM[i];if(v&&q)q.prazdny=1});S.odk=null;
  if(!o.nit)G.snura=null;G.jamy=(o.ja||[]).map(j=>cti(j,M));Object.assign(G.h,po,{vx:0,vz:0,y:0});G.h.bx=po.x;G.h.bz2=po.z;C.pl.obnov();C.ar.obnov();C.ve.tajem.obnov();S.pole(po.x,po.z,1);C.skok=1;G.m=M[o.m];C.kob.provaz?.()}
 tela(o.te||[],G.mist);C.prepocti(true);G.h.hp=Math.min(G.h.mhp,o.h.hp);C.ui.mapaK?.();C.ui.hud(G);if(!kb){G.krizN=0;o.zac?C.vln.zacni():C.obch.otevri()}else if(o.G.hlub&&G.mz){G.mz=null;G.stav='hra'}G.casy=[];return G}
return{predem,otisk:otiskP,uloz:uloz_,krok,zahod,obnov}}
// pro nabídku: co je uložené, jednou větou; poškozené nebo ze starší verze se uzavře a kosti z něj zůstanou
export function ulozeny(){const o=nactiBeh();if(!o)return null;if(o.v!==VERZE||!o.G||!o.h||!REM[o.rem]){opust();return null}return{o,t:`${REM[o.rem][0]}, ${o.rez=='kobka'?`${KUSY[o.kde][0]}, floor ${o.patro+1}`:`wave ${(o.G.vi||0)+1}`}, ${Math.max(1,Math.round(o.cas/60))} min`}}
// nový běh místo rozehraného: starý se počítá jako skončený a jeho kosti zůstanou
export function opust(){const o=nactiBeh();if(!o)return 0;ulozBeh(null);const k=Math.max(0,Math.round(o.kosti||0)-(o.G?.kostD||0));ul.kosti+=k;ul.celkem+=k;pric('behy');uloz();return k}
