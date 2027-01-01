// Břemena: každé povolání má tři. Břemeno dá jiný začátek a jedno jiné pravidlo na celý běh. Volí se na obrazovce povolání (ul.br[rem] = 0 žádné, 1 až 3).
// Pravidla jsou háčky na stejných místech jako relikvie a schopnosti. G.mnP přidává násobky do slozMn (zmeny.js), G.zmP místa na zbraně.
import{mira,sin,cos,atan2,hypot,min,max,R,los,D,mich,round}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ul}from'./ulozeni.js';import{ZB,nova}from'./zbrane.js';import{maZb}from'./skutky.js';
export const BREM={
hrobnik:[['ruce','Working hands','Magazines never refill on their own. A shovel hit loads a third of every weapon. +60% shovel'],['matrika','Open ledger','Levels give no upgrades. Every second burial adds a lasting trait'],['pritel','Old friend','One weapon for the whole run. It gains a level after every hall, and there is no room for another']],
kopac:[['krtek','Tunneller','Every eighth shovel strike opens a pit in front of you'],['kamen','Stone heart','Nothing heals you. Every third burial or shovel kill adds a shield, up to three'],['jamy','Deep graves','Every hall starts with four open pits, and nobody climbs out on their own']],
posel:[['expres','Express','A hall cleared in time gives its reward twice. A late one gives nothing'],['papir','Paper boots','Dodges are free. Every hit takes at least a third of your health'],['dopisy','Undelivered letters','You fire half as fast. A perfect dodge empties every weapon you carry at once']],
zvonik:[['mse','Perpetual mass','Secondary attacks release themselves as soon as they are charged, floating weapons included. Primary attacks are a third weaker'],['hodiny','Hour bell','Secondary attacks cannot be used by hand. Every 30 s the bell strikes and every weapon releases one'],['puklina','Cracked bell','Secondary attacks need no charge. Each one costs a tenth of your health']],
vdovec:[['pecet','Sealed satchel','Start with four souls at stage II. No other soul will join them, except from the weapons you carry'],['jed','Slow poison','Hits deal half damage. Fire, lightning, frost and plague are three times as strong'],['zal','Three griefs','Whatever burns, freezes or rots does all three at once']],
kramar:[['zaloha','Advance payment','Start with three relics. Everything costs twice as much'],['hotove','Cash only','Halls pay only in coins, but plenty of them. The peddler sells at half price'],['zuby','Golden teeth','8 health. Wounds are paid in coins as long as you have them. Start with 60']],
medium:[['prazdne','Empty hands','The weapon in your hand does not fire. Floating weapons hit with full strength, and there is room for two more'],['kolo','Round table','After every hall all your weapons change into others of the same level'],['telo','Shared body','A shade with your weapon always fights beside you. Your own shots deal half damage, and you have half the health']]};
// podmínky odemčení: [popis, počitadlo, cíl]; počitadla zapisuje konecBehu ve skutky.js
export const PODM=[['Finish a run','b_',1],['Bury 3 bosses','bo_',3],['Win a run','v_',1]];
export const maBrem=(rem,i)=>i<1||(ul.st[PODM[i-1][1]+rem]||0)>=PODM[i-1][2];
export const bremK=(rem,i)=>i>0&&maBrem(rem,i)?BREM[rem][i-1][0]:null;
export const popisB=k=>{for(const r in BREM)for(const b of BREM[r])if(b[0]==k)return b;return null};
export function bremena(C){const j=k=>C.G.brem==k,sil=()=>mira('rel',C.G.vi),ztr=n=>C.Q.ztrata(n),
 pal=(w,q)=>{C.sa.pal(w,q*(C.Q.silaS?.()||1));C.Q.special();C.G.sp++},
 misto=(od)=>C.G.rez=='kobka'&&C.G.mb?C.kob.misto(C.G.mb,od,C.G.h,2):C.misto(od,od+8);
return{
zacatek(){const G=C.G,h=G.h,H=C.obch.H,b=G.brem;if(!b)return;
 if(b=='ruce')H.stat('lopata',60);
 else if(b=='pritel'){h.zbr=h.zbr.slice(0,1);h.iz=0;G.zmP=-20;G.jedna=1}
 else if(b=='kamen')G.mnP={...G.mnP,lec:0};
 else if(b=='jamy')G.nevyl=1;
 else if(b=='papir')G.volnyU=1;
 else if(b=='hodiny')G.bezSp=1;
 else if(b=='pecet'){for(const k of mich(Object.keys(C.EF).filter(k=>!G.duse[k])).slice(0,4))G.duse[k]=2;G.bezDusi=1}
 else if(b=='jed')H.stat('zivly',200);
 else if(b=='zaloha'){G.mnP={...G.mnP,cena:2};for(let i=0;i<3;i++)H.relikvie()}
 else if(b=='hotove')G.mnP={...G.mnP,cena:.5};
 else if(b=='zuby'){H.stat('zivot',8-h.mhp);H.mince(60)}
 else if(b=='prazdne'){G.zmP=(G.zmP||0)+2;G.bezPal=1;G.silD=2.7;const id=los(Object.keys(ZB).filter(k=>maZb(k)&&!h.zbr.some(w=>w.id==k)));h.zbr.push(nova(id))}
 else if(b=='telo')H.stat('zivot',-round(h.mhp/2));
 C.prepocti(true)},
vystrel(){return j('mse')?.67:j('jed')||j('telo')?.5:1},
tempo(){return j('dopisy')?.5:1},
hitLop(e){if(!j('ruce'))return;for(const w of C.G.h.zbr){w.nab=min(max(w.s.nab,w.nab),w.nab+Math.ceil(w.s.nab/3));w.pre=0}},
pohrbeno(n,c){const G=C.G,h=G.h;if(!c)return;if(j('kamen')){G.brN=(G.brN||0)+n;while(G.brN>=3){G.brN-=3;h.stit=min(3,(h.stit||0)+1);ruch('cink')}}
 if(j('matrika')){const t=c.jama?(c.p||[]).filter(e=>!e.mala).length:1;for(let i=0;i<t;i++)if((G.brN=(G.brN||0)+1)%2==0)C.ui.vzal('Trait: '+C.obch.H.nahS(),true)}},
zabiti(e,a,o){if(j('kamen')&&o.lop)this.pohrbeno(1,e)},
lopata(){const G=C.G,h=G.h;if(!j('krtek')||!G.boj||(G.brN=(G.brN||0)+1)%8)return;const x=h.x+sin(h.a)*2.3,z=h.z+cos(h.a)*2.3,S=C.S;if(S.dl(x/2|0,z/2|0)!=1||G.jamy.some(q=>hypot(q.x-x,q.z-z)<2.6)||S.blizko(x,z).some(o=>hypot(o.x-x,o.z-z)<o.r+1)){G.brN--;return}C.jam.otevri({x,z});ruch('hrob');C.otres(.5);C.kour(x,.3,z,10,1,['#4a3c2e','#3a3028'],6)},
dokonaly(){const G=C.G,h=G.h;if(!j('dopisy')||!G.boj)return;for(const w of h.zbr){const n=min(10,max(3,w.nab));for(let i=0;i<n;i++)G.casy.push({t:i*.03,f:()=>C.salva(w,h.a+(R()-.5)*.4,1)})}},
zraneni(d){const G=C.G,h=G.h;if(j('papir'))h.hp-=max(0,Math.ceil(h.mhp/3)-d)},
uhrad(k){const G=C.G;if(!j('zuby'))return false;const c=max(2,round(k*mira('rana',G.vi)*1.1));if(G.mince<c)return false;G.mince-=c;G.h.inv=.6;ruch('mince');C.jiskry(G.h.x,1.2,G.h.z,12,'#e8d8a8',12);C.ui.mince(G);return true},
special(){const G=C.G,h=G.h;if(j('puklina')){const n=Math.ceil(h.mhp*.1);h.hp=max(1,h.hp-n);h.crT=G.t+1.6;ztr(n);C.ui.zdravi(G)}},
boj(){const G=C.G,h=G.h;G.exT=0;h.hoB=12;if(j('jamy')&&!G.V?.boss)for(let i=0;i<4;i++){const q=misto(4);if(q&&!G.jamy.some(o=>hypot(o.x-q[0],o.z-q[1])<3.4))C.jam.otevri({x:q[0],z:q[1]})}},
konec(){const G=C.G,h=G.h;
 if(j('expres')){const m=G.mb,vc=G.exT<=45+2*min(20,G.vi);if(G.rez=='kobka'){if(m&&m.typ!='boss'){m.x2=vc?1:0;m.bez=vc?0:1}}else if(!vc)G.V.odm=null;C.ui.vzal(vc?'On time':'Too late',vc)}
 if(j('pritel')){const w=C.zb();w.ur++;if(G.brN=!G.brN)w.u2++;C.prepocti(true);C.ui.vzal('Your weapon grows',true)}
 if(j('hotove')&&G.rez=='kobka'&&G.mb?.odm){G.mb.odm='mince';G.mb.od2='mince';G.mb.x2=1}
 if(j('kolo')){const l=mich(Object.keys(ZB).filter(maZb));h.zbr=h.zbr.map(w=>{const n=nova(l.pop(),w.ur,w.ef,w.u2);if(w.evo)n.evo=1;return n});C.prepocti(true);C.ui.vzal('New weapons')}},
krok(dt,dw){const G=C.G,h=G.h,b=G.brem;if(!b)return;if(b=='matrika')G.urov=0;if(!G.boj||G.boj.kon)return;
 if(b=='expres')G.exT+=dt;
 else if(b=='ruce'){for(const w of h.zbr)if(w.pre>0){w.pre+=dt*1.01;if(h.klid>1&&w.nab>0)w.pre=0}}
 else if(b=='mse'){for(const w of h.zbr)if(w.zar>=C.zarC()&&G.foes.some(e=>!e.dead&&!(e.sn>0)&&D(e,h)<11)){w.zar-=C.zarC();pal(w,w==C.zb()?1:.55);break}}
 else if(b=='hodiny'){if((h.hoB=(h.hoB??12)-dw)<=0){h.hoB=30;ruch('zvon');C.ui.vzal('The hour strikes',true);h.zbr.forEach((w,i)=>G.casy.push({t:i*.3,f:()=>pal(w,.9)}))}}
 else if(b=='puklina'){const w=C.zb();if(!(h.crT>G.t)&&h.hp>Math.ceil(h.mhp*.1))w.zar=C.zarM(w);else w.zar=min(w.zar,C.zarC()-1)}
 else if(b=='telo'){if(!G.klon)G.klon={t:1e6,st:1,k:1.15,w:C.zb(),x:h.x,z:h.z,kad:0,a:h.a};else if(G.klon.st)G.klon.w=C.zb()}
 else if(b=='zal'&&(h.zaT=(h.zaT||0)-dw)<=0){h.zaT=.3;for(const e of G.foes)if(!e.dead&&!(e.sn>0)){const o=e.oh>0,m=e.mr>.12||e.zm>0,r=e.mo>.4;if(!(o||m||r)||o&&m&&r)continue;if(!o){e.oh=2;e.oht=1.5;e.ohS=max(e.ohS||1,sil())}if(!r){e.mo=2;e.ohS=max(e.ohS||1,sil())}if(!m)C.stavy(e,{e_mraz:1},1)}}}}}
