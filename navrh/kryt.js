// Souboj na dovednosti: kryt, odkrytí a řada. Těžší nepřítel obyčejnou palbu z velké části vykryje. Kdo jen drží střelbu, prostřílí se hordou, ale na těžkého mu to nestačí.
// Kryt otevře to, co hráč udělá dobře: úskok na poslední chvíli, odražený útok nebo střela, lopata, sekundární útok, kouzlo, výbuch, past, dokonalé přebití,
// poslední rána zásobníku a první rána po prohození zbraně. Otevřený je i ten, kdo právě minul. Otevřený dostává mnohem víc než ten v krytu (ODKR proti KRYT).
// Řada: různé dovednosti po sobě zesilují všechny rány a dobíjejí ostatní dovednosti, tatáž dvakrát po sobě jen prodlouží čas.
import{min,max,hypot,D,sin,cos,atan2,uh,abs}from'./pomoc.js';import{ruch}from'./zvuk.js';
export const KRYT=.58,KRYT_B=.65,ODKR=1.3,RADA=.07,RADA_T=4,RADA_N=4;
// kdo kryt nemá: horda, létající, věže a podpora, která má vlastní pravidlo zranění
const BEZ=new Set(['lihen','lebka','netopyr','varhanik','plivac','mimik','odlitek','rakvar','zvonik','nafouk']);
export function kryt(C){
const ma=e=>!e.mala&&!e.klam&&!e.tel&&!e.druh&&!BEZ.has(e.k),
 otevreny=e=>e.odkr>C.G.t||e.zada>C.G.t||e.st=='omr'||e.st=='odd'||e.st=='kleci'||e.zm>0||!!e.le||e.klek>0;
// obyčejná rána ze zbraně v ruce: ne sekundární útok, lopata, past, výbuch, ne vlastní pravidlo zásobníku
const obyc=(s,o)=>s?.w&&!s.ne&&!o.lop&&!o.past&&!o.popr&&!(s.jas>0)&&!s.pro&&!(C.G.h.krit>0);
function otevri(e,t){if(e.dead||e.klam||e.boss&&C.G.prom)return;const G=C.G,byl=otevreny(e);e.odkr=max(e.odkr||0,G.t+t*(e.boss?.7:1));if(byl)return;e.otN=(e.otN||0)+1;G.otvN=(G.otvN||0)+1;
 if(!C.sim){C.fx({k:'lesk',e,t:.22,m:.22,c:'#e8f0ff'});if(!(G.otZ>G.t)){G.otZ=G.t+.12;ruch('odskok',e)}C.jiskry(e.x,1.5*(e.s||1),e.z,7,'#e6ecf4',13)}}
// rána podle krytu; volá ji zran. Vrací upravené poškození.
function zasah(e,d,a,k,o){const G=C.G;if(o.tik||!ma(e)&&!e.boss)return d;
 if(otevreny(e))return d*(e.boss?1.1:ODKR);
 if(obyc(C.strz,o)){/* rána se svezla po zbrani nebo po kosti: cinknutí a pár jisker, žádný velký zásah */if(!C.sim&&!(G.kryT>G.t)){G.kryT=G.t+.085;ruch('cink',e);C.jiskry(e.x+sin(a)*-.5,1.35,e.z+cos(a)*-.5,3,'#cfd6e0',9,a+3.14,.7)}e.kryC=G.t;return d*(e.boss?KRYT_B:KRYT)}
 if(d>=e.max*(e.boss?.03:.06)||o.lop||C.strz?.pro||C.strz?.jas)otevri(e,o.lop?1.3:C.strz?.typ=='odr'?1.8:1.1);
 return d}
// odražená střela vrací útok tomu, kdo ho poslal
function vracena(e,b){if(e.dead||e.mala||e.klam)return;otevri(e,1.8);if(!e.boss&&!e.elit&&!e.le){e.st='omr';e.t=max(e.t,1);e.y=0}}
// ---------- řada dovedností ----------
function dov(k){const G=C.G,h=G.h;if(!G.boj||G.boj.kon||G.dvur)return;const r=h.rada_||(h.rada_={n:0,t:0,l:[]});G.dovN=(G.dovN||0)+1;if(!(r.t>0)){r.n=0;r.l=[]}r.t=RADA_T;if(r.l.includes(k))return;r.l.push(k);if(r.l.length>2)r.l.shift();
 if(r.n>=RADA_N){C.zar(6);return}r.n++;G.radM=max(G.radM||0,r.n);if(r.n<2)return;C.zar(5+3*r.n);C.vy.vrat(5);for(let i=0;i<(h.mg||[]).length;i++)h.mg[i]=max(0,h.mg[i]-.7)}
const sila=()=>{const r=C.G.h.rada_;return r?.t>0&&r.n>1?1+RADA*(r.n-1):1};
// úskok na poslední chvíli odkryje každého, kdo právě útočil
function uskok(){const G=C.G,h=G.h;for(const e of G.foes)if(!e.dead&&!(e.sn>0)&&D(e,h)<6.5&&['nap','utok','beh'].includes(e.st))otevri(e,1.9)}
function krok(dt){const G=C.G,h=G.h,r=h.rada_;if(r?.t>0&&(r.t-=dt)<=0){r.n=0;r.l=[]}
 // kdo zaútočil a minul, zůstane na chvíli otevřený
 for(const e of G.foes){if(e.st===e.st_)continue;const p=e.st_;e.st_=e.st;if(p=='utok'&&e.st!='nap'&&!e.zas&&!e.dead&&ma(e))otevri(e,.9)}}
const haky={dokonaly(){uskok();dov('uskok')},dokonale(){dov('preb')},poprava(){dov('poprava')},kouzlo(){dov('mag')},silaR:sila};
return{zasah,otevri,otevreny,ma,vracena,dov,krok,haky,sila}}
