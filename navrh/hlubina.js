// Hlubiny (The Long Night): po výhře jde sestupovat bez konce. Před každým patrem si hráč vybere jednu ze tří kleteb, kletby se sčítají a ke každé patří odměna.
// Síla mrtvých roste s G.vi (pomoc.js: rust, mira, tlak_), růst je napsaný tak, aby vydržel i stovky pater. Kletby používají i zakázky: stačí je dát do G.klet.
// kletba: [název, pravidlo, násobky pro slozMn]
import{mira,sin,cos,atan2,hypot,min,max,R,los,D,mich,round}from'./pomoc.js';import{ruch}from'./zvuk.js';import{slozMn}from'./zmeny.js';import{ul,uloz,nejv}from'./ulozeni.js';import{svet}from'./seminko.js';
export const KLETBY={
tma:['No lamps','Darkness closes in during every fight.',{mlha:1}],
kratky:['Short rest','The fallen get up again after three seconds.',{vstan3:1}],
dvojice:['In pairs','Larger dead often bring a twin.'],
vapno:['Quicklime','The dead burst a moment after they fall.'],
krev:['Paid in blood','Nothing heals you. A burial gives back 2 health.',{lec:0}],
ticho:['Held tongue','Spells are silenced. Secondary attacks charge twice as fast.',{tich:1,zar:2}],
pudr:['Damp powder','The weapon in your hand does not reload. Put it away and it will.'],
kul:['On a leash','A string ties you to the place where the fight began.'],
predchudce:['Unwelcome company','In every third hall you meet yourself.'],
zvonec:['Counting bell','The bell rings every 18 s and the dead speed up.'],
ruce:['Hungry ground','Hands reach out much sooner when you stand still.',{ruce:1}],
hladmince:['Grave robbers','Coins on the ground are gone after three seconds.'],
jednaruka:['Hot breech','Firing for 3 s without a pause jams the weapon for a second.'],
lebky:['Thick skulls','The first hit on every enemy does nothing.'],
treme:['Stage fright','While a dozen of the dead are up, they hit much harder.'],
uhliky:['Hot coals','Your dodges leave embers that burn you as well.'],
sklo:['Bones of glass','Half the health. Every burial gives a shield against one hit.'],
vyberci:['Collectors','A wound costs 15 coins as well.'],
nahe:['Bare skin','Wounds give you no moment of safety.'],
namesicne:['Shaking hands','Every 14 s the magazine slips out and you have to reload.'],
rustm:['Growing dead','Whoever survives 12 s grows larger and stronger.'],
sklon:['Leaning floor','The floor slopes toward the largest of the dead.'],
stinboss:['Two shadows','The shadow of another boss joins every boss fight.',{stin:1}],
prazdne:['Empty chambers','Every fight begins with an empty magazine and no charge.'],
dech:['Slow breath','Stamina returns only while you stand still.'],
desatek:['Tithe','Every staircase takes one of your relics.'],
hloub:['Deeper still','The dead have a third more health and hit harder.',{hp:1.33,dm:1.12}]};
// co kletba přinese: druh odměny (posily.js, ODM) a kvalita
const OD=['relikvie','trofej','posila','bod','duse','zbran'];
export const nasobH=G=>1+.25*(G.klet?.length||0);
export function hlubina(C){const m=k=>C.G.klet?.includes(k),pocet=k=>(C.G.klet||[]).filter(q=>q==k).length,ziv=e=>!e.dead&&!(e.sn>0)&&!e.klam;
// násobky všech kleteb najednou
const uloz_=G=>{const o={...(G.mnZ||{})};for(const k of G.klet||[]){const q=KLETBY[k]?.[2];if(q)for(const a in q)o[a]=['hp','dm','lec','zar'].includes(a)?(o[a]??1)*q[a]:q[a]}G.mnK=o;slozMn(G);C.G.mhN=m('sklo')?.5:1;C.prepocti()};
function pridej(k){const G=C.G;(G.klet||(G.klet=[])).push(k);uloz_(G)}
// nabídka před patrem; stejné semínko dá v téže hloubce stejnou trojici
function nabidka(G){return svet('kletba'+G.hlub,()=>{const l=mich(Object.keys(KLETBY).filter(k=>k!='hloub'&&!m(k)&&!(k=='krev'&&G.up.pust))),o=mich([...OD]);while(l.length<3)l.push('hloub');return l.slice(0,3).map((k,i)=>({k,od:o[i]}))})}
C.hlub={pridej,uloz:()=>uloz_(C.G),
// další patro hlubin: rekord, desátek a volba
patro(){const G=C.G;if(!G.hlub)return;G.hlub++;const d=G.hlub-1;if(!G.zkus){const s=ul.hl||(ul.hl={});if(d>(s[G.rem]||0)){s[G.rem]=d;G.hlRek=1}nejv('mHl',d);uloz()}if(m('desatek')&&G.rel.length)G.casy.push({t:1,f:()=>{const k=C.obch.H.ztratRel();C.ui.vzal('Taken: '+C.RE[k][0],true)}});G.mz={krok:'kletba',kob:1,l:nabidka(G)};G.stav='mezi';C.ui.mezi(G)},
vyber(i){const G=C.G,o=G.mz?.l[i];if(!o||G.mz.krok!='kletba')return;pridej(o.k);ruch('umir');const q=C.obch;G.mz=null;G.stav='hra';C.ui.zavri();(G.fronta||(G.fronta=[])).push({typ:o.od=='bod'?'posila':o.od,v:2,k:los(['brez','bvdo','kat','potap','novo','mernik','loutk','marg','sbor']),s:'klet'+G.hlub});if(o.od=='bod')G.bodN=(G.bodN||0)+3;C.ui.vzal(KLETBY[o.k][0],true);if(G.rez=='kobka')q.fronta();C.ui.hud(G)}};
return{
boj(){const G=C.G,h=G.h;G.klT=18;G.kuX=h.x;G.kuZ=h.z;h.nmK=14;if(!G.klet?.length)return;
 if(m('prazdne'))for(const w of h.zbr){w.nab=0;w.pre=w.s.pre;w.zar=0}
 if(m('predchudce')&&(G.pcN=(G.pcN||0)+1)%3==0&&!G.V?.boss){const q=G.rez=='kobka'&&G.mb?C.kob.misto(G.mb,7,h,1.4):C.misto(7,12);if(q)G.casy.push({t:3,f:()=>{if(!G.boj||G.boj.kon)return;const e=C.nepr('predek',q[0],q[1],1.1);e.zbr=los(h.zbr).id;C.ui.vzal('You, again',true)}})}},
pohrbeno(n,c){const h=C.G.h;if(!c)return;if(m('krev')){h.hp=min(h.mhp,h.hp+2*min(n,4));C.ui.zdravi(C.G)}if(m('sklo'))h.stit=max(h.stit||0,1)},
zabiti(e,a,o){const G=C.G;if(m('vapno')&&!e.boss&&!o.hrob&&(!e.mala||R()<.3)&&!((G.vaT||0)>G.t)){G.vaT=G.t+.3;G.lah.push({typ:'puk',x:e.x,z:e.z,t:1,m:1,r:1.9})}},
vystrel(w){if(m('jednaruka')){const G=C.G,h=G.h;if(G.t-(h.jaT??-9)>max(.5,w.s.kad*1.6))h.jaO=G.t;h.jaT=G.t;if(G.t-h.jaO>3){h.jaO=G.t+1;w.pre=max(w.pre,1);w.nab=max(1,w.nab);ruch('prazdno');C.ui.vzal('Jammed')}}return 1},
obrana(){return m('treme')&&C.G.foes.length>11?1.6:1},
behemUskoku(){const G=C.G,h=G.h;if(m('uhliky')&&h.sk>.09&&!((h.uhT||0)>G.t)){h.uhT=G.t+.05;G.zle.push({x:h.x,z:h.z,t:2.4})}},
zraneni(){const G=C.G,h=G.h;if(m('nahe'))h.inv=.14;if(m('vyberci')&&G.mince>0){const n=min(15,G.mince);G.mince-=n;C.ui.mince(G)}},
krok(dt,dw){const G=C.G,h=G.h;if(!G.klet?.length||!G.boj||G.boj.kon)return;const zv=m('dvojice'),le=m('lebky');
 if(zv||le||m('rustm')){let n=0;for(const e of[...G.foes]){if(e.klam||e.k=='lihen')continue;if(!e.kl_){e.kl_=G.t;if(le&&!e.boss)e.stit=max(e.stit||0,.001);if(zv&&!e.mala&&!e.boss&&!e.elit&&!e.vst&&!e.cil&&e.k!='predek'&&n<3&&R()<.35&&G.foes.length<46){n++;const q=C.nepr(e.k,e.x+R()*2-1,e.z+R()*2-1,max(.4,e.sn));q.kl_=G.t}}
  else if(m('rustm')&&!e.boss&&!e.vel_&&!e.jam&&G.t-e.kl_>12){e.vel_=1;e.max*=1.7;e.hp+=e.max*.45;e.s*=1.28;e.r*=1.2;e.u*=1.3;C.kour(e.x,.6,e.z,8,.8,['#3a3028','#6a5a48'],5)}}}
 if(m('pudr')&&h.zbr.length>1){const w=C.zb();if(w.pre>0)w.pre+=dt}
 if(m('kul')){const d=hypot(h.x-G.kuX,h.z-G.kuZ),r=11;if(d>r){h.x=G.kuX+(h.x-G.kuX)/d*r;h.z=G.kuZ+(h.z-G.kuZ)/d*r;C.S.srazka(h,.38)}if(!C.sim&&d>5)C.fx({k:'sek_',x:G.kuX,z:G.kuZ,x2:h.x,z2:h.z,y:.3,t:.05,m:.05,c:'#e8dfc4',w:.05+.05*(d>9)})}
 if(m('zvonec')&&(G.klT-=dw)<=0){G.klT=18;ruch('zvon');C.fx({k:'kruh',x:h.x,z:h.z,r0:1,r1:14,t:.6,m:.6,c:'#cfe6ff'});for(const e of G.foes)if(ziv(e)&&!e.boss)e.zur=G.t+5}
 if(m('hladmince'))for(const c of G.minc)if(c.n>0&&c.t>3&&!c.sber)c.pr=1;
 if(m('namesicne')&&(h.nmK-=dw)<=0){h.nmK=14;const w=C.zb();if(!(w.pre>0)){w.nab=0;w.pre=w.s.pre;ruch('prazdno')}}
 if(m('sklon')){const e=G.foes.filter(e=>ziv(e)&&!e.mala).sort((a,b)=>b.max-a.max)[0];if(e&&D(e,h)>2.6&&h.sk<=0){const a=atan2(e.x-h.x,e.z-h.z);h.x+=sin(a)*1.5*dt;h.z+=cos(a)*1.5*dt;C.S.srazka(h,.38)}}
 if(m('dech')&&!(h.stoj>.1))h.vyP=max(h.vyP||0,.12)}}}
