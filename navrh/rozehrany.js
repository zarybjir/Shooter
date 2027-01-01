// Rozehraný běh: uloží se na začátku patra, v klidu mezi síněmi a na křižovatce vln, po zavření hry jde v něm pokračovat.
// Patro se neukládá, vznikne znovu ze semínka (seminko.js). Ukládá se stav hrdiny a běhu, síně, odměny na zemi, mříže a hroby. Boj se neukládá: kdo odejde uprostřed, vrátí se před něj.
import{ul,uloz,pric,ulozBeh,nactiBeh}from'./ulozeni.js';import{ZB,nova}from'./zbrane.js';import{UD}from'./udalosti.js';import{kostiBehu}from'./skutky.js';import{citace,nastav}from'./seminko.js';import{KUSY}from'./farnost.js';import{REM}from'./posily.js';
const VERZE=1;
// co vzniká s patrem nebo jen na obrazovku, se do uložení nedává
const VEN=new Set('h mz V boj boss ob mn D mist hrany body m mb snura snP foes kul moje mraky vlny lah pap pruhy zle site tlak casy klon vir vez prst seky dest minc veci ohne fx sut hrudy kosti tela skv jis kou stiny nabk svet epi_ eSv eDy eSit mrt cary sul tav_ pril hrobM ukol nasl novSk novMat obn zkus smT posk hav zmena sala jamy drz'.split(' '));
const prosty=o=>{const p=Object.getPrototypeOf(o);return p===Object.prototype||p===null};
// zápis hodnoty: zbraň zkráceně, místnost číslem, množina jako pole; funkce a modely se vynechají
function zap(v,M,hl=0){if(v===null||typeof v=='string'||typeof v=='boolean')return v;if(typeof v=='number')return Number.isFinite(v)?v:undefined;if(typeof v!='object'||hl>7)return undefined;if(v instanceof Set)return{_s:[...v].map(q=>zap(q,M,hl+1))};if(Array.isArray(v))return v.map(q=>zap(q,M,hl+1)??null);if(!prosty(v))return undefined;if(M&&M.includes(v))return{_m:v.id};
 if(v.ef&&v.ur&&ZB[v.id]){const o={};for(const k of['id','ur','u2','evo','zar'])o[k]=v[k];o.ef={...v.ef};return{_z:o}}const o={};for(const k in v){if(k=='an')continue;const q=zap(v[k],M,hl+1);if(q!==undefined)o[k]=q}return o}
function cti(v,M){if(v===null||typeof v!='object')return v;if(Array.isArray(v))return v.map(q=>cti(q,M));if(v._s)return new Set(v._s.map(q=>cti(q,M)));if('_m'in v)return M?.[v._m];if(v._z){const w=nova(v._z.id,v._z.ur,v._z.ef,v._z.u2);w.evo=v._z.evo;w.zar=v._z.zar||0;return w}const o={};for(const k in v)o[k]=cti(v[k],M);return o}
export function rozehrany(C){let otisk='';
const jde=G=>G&&!G.zkus&&!C.sim&&!G.dvur&&!G.vedl&&(G.stav=='hra'||G.stav=='mezi')&&G.h.hp>0&&!G.konecP;
// uložit se dá jen v klidu: bez souboje, bez nevyřízené odměny a bez otevřené obrazovky
function klid(G){return G.rez=='kobka'?G.stav=='hra'&&!G.mz&&!G.boj&&!(G.urov>0)&&!G.truhly.length&&!G.fronta?.length&&!G.foes.length&&!!G.m:!!G.krizN}
function sber(){const G=C.G,S=C.S,M=G.mist||[],kb=G.rez=='kobka',g={},h={};for(const k in G)if(!VEN.has(k)){const q=zap(G[k],kb?M:null);if(q!==undefined)g[k]=q}for(const k in G.h)if(!['sh','usk','kop','an','mgM'].includes(k)){const q=zap(G.h[k]);if(q!==undefined)h[k]=q}
 const o={v:VERZE,kdy:Date.now(),rem:G.rem,rez:G.rez,kde:G.kde,patro:G.patro,cas:G.cas,kosti:kostiBehu(G),poc:citace(),G:g,h,nasl:(G.nasl||[]).filter(q=>q.u).map(q=>({za:q.za,u:q.u,i:q.i}))};
 if(kb){o.mi=M.map(m=>({stav:m.stav=='boj'?'nova':m.stav,vid:m.vid,zn:m.zn,odm:m.odm,od2:m.od2,zm:m.zm,uk:m.uk,bez:m.bez,x2:m.x2,stN:m.stN,utop:m.utop,vodaN:m.vodaN,pec:m.pec,pru:m.pru,vst:m.vst,n:m.n}));o.mi.m=0;o.m=G.m.id;o.te=G.body.filter(b=>!b.pryc).map(b=>zap(b,M));o.ud=G.udP||[];o.br=S.brany.map(b=>b.zam?1:0);o.ta=G.hrany.map(q=>q.zed&&q.vid?1:0);o.hr=(S.hrobM||[]).map(q=>q.prazdny||!S.ob.includes(q)?1:0);o.hp=(S.hrobM||[]).map(q=>[+q.x.toFixed(2),+q.z.toFixed(2),q.vlastni?1:0]);o.ja=G.jamy.filter(j=>!j.p?.length).map(j=>zap(j,M));if((S.hrobM||[]).some(q=>q.vlastni&&!q.prazdny))o.G.hrobH=0}
 return o}
function uloz_(){const G=C.G;if(!jde(G)||!klid(G))return false;try{ulozBeh(sber());return true}catch(e){console.warn('běh se neuložil',e);return false}}
// v klidu stačí uložit při změně: jiná místnost, sebraná věc, vydané mince
let t=0;function krok(dt){const G=C.G;if((t-=dt)>0)return;t=1.2;if(!jde(G)||!klid(G)||G.minc.some(c=>!c.kl))return;const o=[G.sem,G.patro,G.m?.id,G.vyc,G.body.length,G.mince,G.h.hp,G.h.zbr.length,G.tal&&Object.keys(G.tal.uzly).length,G.pohr].join();if(o==otisk)return;if(uloz_())otisk=o}
const zahod=()=>{ulozBeh(null);otisk=''};
// slib z události (udalosti2.js) drží funkci: znovu ji vydá stejná volba puštěná naprázdno na kopii běhu
function slib(q,G){try{const v=UD[q.u]?.vol[q.i];if(!v)return null;let f=null;const H=new Proxy({},{get:(_,k)=>k=='pozdeji'?(n,g)=>{f=g}:()=>''});const kop={...cti(JSON.parse(JSON.stringify(zap(Object.fromEntries(Object.entries(G).filter(([k])=>!VEN.has(k)))))))};kop.h={...G.h};kop.mist=G.mist;v[3](H,kop);return f?{za:q.za,f,u:q.u,i:q.i}:null}catch{return null}}
// zvláštnost patra, stopy tajných míst a kruhy drží funkce a odkazy na věci v mapě: nechají se ty čerstvě vytvořené a doplní se do nich uložený stav
const vec=v=>v&&typeof v=='object'&&(Array.isArray(v)?v.some(vec):v.typ=='zvl');
function slouc(G,o,gen){if(gen.zv&&o.G.zv?.typ==gen.zv.typ){const q=o.G.zv;for(const k in q)if(!vec(q[k]))gen.zv[k]=cti(q[k],G.mist);G.zv=gen.zv}if(gen.taj&&o.G.taj){for(const k in o.G.taj)if(typeof o.G.taj[k]!='object')gen.taj[k]=o.G.taj[k];G.taj=gen.taj}}
function kruh(b,gen){if(b.typ!='zvl')return b;const q=gen.find(q=>q.typ=='zvl'&&q.n==b.n&&Math.hypot(q.x-b.x,q.z-b.z)<.1);if(q)return Object.assign(q,b);const id=Object.keys(C.ve.MIST).find(k=>C.ve.MIST[k].n==b.n);if(id)b.f=b=>{b.pryc=1;C.ve.vstup(id,b)};return b}
function obnov(o){const kb=o.rez=='kobka';C.dv.vypni();C.novy({},1);const G=C.G;G.mz=null;G.stav='hra';const dej=()=>{Object.assign(G,cti(o.G,G.mist));const h=cti(o.h);Object.assign(G.h,h)};
 nastav(o.G.sem);dej();G.ob=C.OBT[G.obt][1];C.slozMn(G);G.obn={kde:o.kde,boss:o.G.bossK,ud:o.ud?[...o.ud]:null};C.patro(o.patro,undefined);const po={x:o.h.x,z:o.h.z},gen={zv:G.zv,taj:G.taj,body:G.body};dej();slouc(G,o,gen);G.obn=null;nastav(o.G.sem);citace(o.poc);G.h.sh=new Set;G.h.usk=new Set;G.h.kop=null;G.casy=[];G.nasl=(o.nasl||[]).map(q=>slib(q,G)).filter(Boolean);C.slozMn(G);
 if(kb){const S=C.S,M=G.mist;o.ta?.forEach((v,i)=>{const q=G.hrany[i];if(v&&q?.zed)C.kob.tajna(q.zed[0],1)});o.mi.forEach((q,i)=>{const m=M[i];if(!m)return;const vid=q.vid;Object.assign(m,q);m.vid=0;if(vid)C.kob.odkryj(m);m.zn=q.zn});S.brany.forEach((g,i)=>{g.zav=0;g.zam=o.br[i];C.kob.zav(g,g.zam)});// označená místa ke kopání se losují znovu a pokaždé jinak: vrátí se tam, kde byla
  if(o.hp&&S.hrobM){S.hrobM.slice(o.hp.length).forEach(q=>{S.ob=S.ob.filter(b=>b!=q)});o.hp.forEach(([x,z,vl],i)=>{const q=S.hrobM[i];if(q){q.x=x;q.z=z;q.vlastni=vl||undefined}else S.rek({id:0},x,z,'hrob',vl?{vlastni:1}:{})});S.ob=[...S.ob];S.hrobM=S.ob.filter(q=>q.typ=='hrob')}
  o.hr?.forEach((v,i)=>{const q=S.hrobM[i];if(v&&q){if(q.jm)S.ob=S.ob.filter(b=>b!=q);else q.prazdny=1}});if(G.taj?.pry)G.snura=null;S.odk=null;
  G.body=o.te.map(b=>kruh(cti(b,M),gen.body));G.jamy=(o.ja||[]).map(j=>cti(j,M));Object.assign(G.h,po,{vx:0,vz:0,y:0});G.h.bx=po.x;G.h.bz2=po.z;S.pole(po.x,po.z,1);C.skok=1;G.m=M[o.m];if(!G.taj?.pry)C.kob.provaz?.()}
 C.prepocti(true);G.h.hp=Math.min(G.h.mhp,o.h.hp);C.ui.mapaK?.();C.ui.hud(G);if(!kb){G.krizN=0;C.obch.otevri()}else if(o.G.hlub&&G.mz){G.mz=null;G.stav='hra'}G.casy=[];return G}
return{uloz:uloz_,krok,zahod,obnov}}
// pro nabídku: co je uložené, jednou větou; poškozené nebo novější uložení se zahodí
export function ulozeny(){const o=nactiBeh();if(!o)return null;if(o.v!==VERZE||!o.G||!o.h||!REM[o.rem]){ulozBeh(null);return null}return{o,t:`${REM[o.rem][0]}, ${o.rez=='kobka'?`${KUSY[o.kde][0]}, floor ${o.patro+1}`:`wave ${(o.G.vi||0)+1}`}, ${Math.max(1,Math.round(o.cas/60))} min`}}
// nový běh místo rozehraného: starý se počítá jako skončený a jeho kosti zůstanou
export function opust(){const o=nactiBeh();if(!o)return 0;ulozBeh(null);const k=Math.max(0,Math.round(o.kosti||0)-(o.G?.kostD||0));ul.kosti+=k;ul.celkem+=k;pric('behy');uloz();return k}
