// Charakter zbraní a jejich řady: co která zbraň odměňuje už bez vylepšení, a co k tomu přidají stupně II až V cestou k proměně.
// Stupně jsou data v PR (zbrane.js), sem chodí jako čísla v w.s. Všechno běží přes háčky C.Q jako u relikvií, na střelách a v boji se nic jiného nemění.
// Základ: brokovnice zblízka rozmetá a kosti zraní další, revolver odměňuje výdrž prstu, kosa žne se zpožděním, lucerna rozžhaví, až cíl povolí,
// provaz chytí špičkou, samopal rozkolísá, puška přišpendlí posledního v řadě, lopata řetězí dorážky.
// Meze: střela z účinku nese rgen (kolikátá v řetězu, nejvýš DEL), kostí vznikne nejvýš KOSTI za třetinu vteřiny a s plným polem střel žádná.
import{sin,cos,atan2,hypot,PI,min,max,abs,R,D,uh}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ZB}from'./zbrane.js';
export const DEL=2,KOSTI=30,MOJE=210,USTAL=.5,ZNE=.42,ZAR=1.25;
// dvojice živlů na jednom těle: co s čím reaguje a které spojení duší reakci zdvojnásobí
const PARY=[['mraz','ohen','para'],['mor','ohen','hmor'],['blesk','mraz','boure'],['blesk','mor',''],['blesk','ohen',''],['mor','mraz','']];
export function rady(C){
const ziv=e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.klam&&!e.jam,kol=(o,r,krom)=>C.G.foes.filter(e=>e!=krom&&ziv(e)&&D(e,o)<r+e.r),blizci=(o,r,n,krom)=>kol(o,r,krom).sort((a,b)=>D(a,o)-D(b,o)).slice(0,n),
 pevny=e=>e.boss||['lihen','varhanik'].includes(e.k),omr=(e,t)=>{if(e.dead||pevny(e))return;e.t=max(e.st=='omr'?e.t:0,t);e.st='omr';if(!['lebka','netopyr'].includes(e.k))e.y=0};
let zat=[],pas=[],letci=[],okT=0,okN=0,hra=null,reT=0,reN=0;
// kolik kostí ještě smí vzniknout
const smi=n=>{const t=C.G.t;if(t-okT>.33||t<okT){okT=t;okN=0}n=min(n,KOSTI-okN,MOJE-C.G.moje.length);if(n<=0)return 0;okN+=n;return n};
// střepina: kost z rozbitého nepřítele. w zbraň, které patří, g kolikátá v řetězu
function kost(w,e,a,d,g,o={}){const v=o.v||23;C.G.moje.push({typ:'zebro',w:null,rw:w,rgen:g,s:o.s||null,x:e.x,z:e.z,y:e.mala?.6:1.1,vx:sin(a)*v,vz:cos(a)*v,d,r:.3,t:.3,m:.3,k:3,pr:0,od:0,nav:0,ret:0,bum:0,mrak:0,dite:1,hit:new Map([[e,C.G.t+9]]),...o})}
const vejir=(w,e,a,n,sir,d,g,o)=>{n=smi(n);for(let i=0;i<n;i++)kost(w,e,a+(n>1?(i+.5)/n-.5:0)*sir+(R()-.5)*.12,d,g,o)};
// zásah z účinku: patří zbrani a řetěz se na něm počítá dál
const jako=(w,g,f)=>{const q=C.strz;C.strz={rw:w,rgen:g,du:0};f();C.strz=q};
const mira_=w=>w.s.d*(w.s.ks>2?w.s.ks*.55:1)*max(1,min(3,w.s.kad/.3));// síla účinku podle jedné rány zbraně, rychlopalné aspoň její náboj
// ---------- společné mezistupně podle vlastní duše zbraně: co udělá zabití (n = 1 nebo 2) ----------
const ZAB={
kad(w,e,a,n){w.parN=4*n},
prur(w,e,a,n){for(const f of blizci(e,6,n,e)){if(pevny(f))continue;omr(f,.7+.4*n);C.fx({k:'sip_',x:f.x,z:f.z,t:.16,m:.16,c:w.s.bar,hr:1});ruch('zabod',f)}},
vyb(w,e,a,n,g){const{x,z}=e,d=mira_(w)*.45;C.G.casy.push({t:.13,f:()=>jako(w,g+1,()=>C.vybuch(x,z,1.35+.35*n,d,{c:w.s.bar}))})},
sila(w,e,a,n,g){vejir(w,e,a,3*n,.9,mira_(w)*.34,g+1,{t:.34,m:.34,v:26})},
ohen(w,e,a,n){for(let i=0;i<3*n;i++){const b=i*2.1+R(),q=i?.5+.3*n:0;C.G.ohne.push({x:e.x+cos(b)*q,z:e.z+sin(b)*q,t:2+n*.6,d:3+w.s.e_ohen})}},
blesk(w,e,a,n,g){const c=blizci(e,5.6,1,e)[0];if(c)jako(w,g+1,()=>C.retez(c,2*n,mira_(w)*.5,w.s,{x:e.x,z:e.z}))},
navrat(w,e,a,n,g){if(smi(1))kost(w,e,a,mira_(w)*.6,g+1,{typ:ZB[w.id].typ=='sekr'?'sekr':'zebro',r:.5,nav:11,t:.9,m:.9,pr:2*n-1,v:20})},
nav(w,e,a,n,g){for(let i=smi(2*n);i--;)kost(w,e,a+(i-n+.5)*1.1,mira_(w)*.5,g+1,{typ:'moucha',nav:9,t:1.7,m:1.7,v:13,r:.26,k:1})},
odr(w,e,a,n,g){if(smi(1))kost(w,e,a+PI*.5*(R()<.5?-1:1),mira_(w)*.55,g+1,{nav:12,t:1,m:1,pr:2*n,v:21,r:.36})},
vel(w,e,a,n,g){ruch('udus',e);C.fy.vlna(e.x,e.z,3.6+n,.6);C.fy.prach(e.x,e.z,1.2);jako(w,g+1,()=>{for(const f of kol(e,2.3+.5*n,e)){const b=atan2(f.x-e.x,f.z-e.z);C.zran(f,mira_(w)*.3,b,11);if(n>1)omr(f,.7)}})},
lebka(w,e,a,n,g){if((w.zbN_=(w.zbN_||0)+1)%(4-n)||!smi(1))return;kost(w,e,a,mira_(w)*.7,g+1,{typ:'lebka',s:w.s,nav:8,t:1.9,m:1.9,v:12,bum:1.5,r:.45})},
mraz(w,e,a,n){ruch('led',e);for(const f of kol(e,2.1+.5*n,e))C.mraz(f,.35+.3*n);if(!C.sim)C.ruk.trist(e.x,1,e.z,a||0,8*n,6.28,6)},
zpet(w,e,a,n){const h=C.G.h;if(w!=C.zb())return;for(const f of blizci(h,min(13,w.s.dos+2),n,e))if(C.S.vidi(h.x,h.z,f.x,f.z))C.G.casy.push({t:.06,f:()=>{if(C.zb()==w&&!w.s.mel){const c=ZB[w.id].typ;C.kulka(w,w.s,h.x+sin(h.a),h.z+cos(h.a),atan2(f.x-h.x,f.z-h.z),{d:w.s.d*.9,...(c?{typ:''}:{}),dite:1,ne:1})}}})},
hak(w,e,a,n){for(const f of blizci(e,6,2*n,e))if(!pevny(f)){const b=atan2(e.x-f.x,e.z-f.z),v=min(24,D(e,f)*8);f.kx+=sin(b)*v;f.kz+=cos(b)*v}},
mor(w,e,a,n){const G=C.G;if(G.mraky.length<24)G.mraky.push({x:e.x,z:e.z,r:1.4+.6*n,t:1.6+.5*n,m:1.6+.5*n,mo:1+n});ruch('flas2',e)},
upir(w,e,a,n){for(const f of kol(e,2.4,e))C.nab.krvacej(f,w,w.s,2*n)},
krit(w,e,a,n,g,o){if(!o.krit)return;const f=blizci(e,9,1,e)[0];if(f&&smi(1))kost(w,e,atan2(f.x-e.x,f.z-e.z),mira_(w)*.6,g+1,{typ:'sip',nav:10,t:.6,m:.6,pr:n-1,v:34,r:.32})}};
// ---------- základ: brokovnice ----------
// kdo schytal zblízka většinu broků, letí na ostatní; rozbitý nepřítel je zasype kostmi
function brok(e,b,w){const t=w.tkS,h=C.G.h;e.brN=e.brT==t?(e.brN||0)+1:1;e.brT=t;if(e.brN==5&&!e.dead&&D(e,h)<5)C.fy.odhod(e,atan2(e.x-h.x,e.z-h.z),11);
 if(w.s.qtr&&b.pr>0&&!b.dite&&b.hit.size==1)vejir(w,e,atan2(b.vx,b.vz),w.s.qtr,1.1,b.d*.5,1,{t:w.s.qvr?.2:.26,m:.26,ret:w.s.qvr?1:0,s:w.s})}
function rozmet(w,e,a){const s=w.s,c=e.brT==w.tkS&&e.brN>4?7:e.mala?4:5;ruch('kosti',e);vejir(w,e,a,c,1.5,s.d*1.1,1,{t:.28,m:.28,r:.42});if(s.qps){const f=blizci(e,8,1,e)[0];C.G.casy.push({t:.12,f:()=>{ruch('brok',e);C.fx({k:'hvez',x:e.x,z:e.z,y:1.1,r:1,t:.07,m:.07,c:'#fff3d8',a:R()});vejir(w,e,f?atan2(f.x-e.x,f.z-e.z):a,7,.6,s.d*.8,2,{typ:'',s,t:.3,m:.3,v:32,r:.24})}})}}
// ---------- základ: kosa ----------
// první řez jen označí, žeň přijde naráz; čím delší řada, tím těžší
function kosa(e,b,w,kr){let z=zat.find(q=>q.b==b);if(!z)zat.push(z={b,w,t:ZNE,l:[],k:b.zp?.5:1});z.l.push([e,kr]);if(e.krv>0&&!b.zp&&(b.prod=(b.prod||0)+1)<4){b.t+=.06;b.m+=.06}if(w.s.qkr&&!e.dead)C.nab.krvacej(e,w,w.s,1)}
function zne(z){const G=C.G,w=z.w,s=w.s,l=z.l.filter(([e])=>ziv(e)),n=z.l.length;if(!l.length)return;ruch('srpy_t',l[0][0]);C.stopni(min(.05,.018+.006*n));C.chvej?.(min(1,.25+.12*n),.3,70);
 for(const[e,kr]of l){const a=atan2(e.x-G.h.x,e.z-G.h.z);if(!C.sim)C.nabO.rana(e,w,a+1.57,.35,1,a);jako(w,0,()=>C.zran(e,z.b.d*ZB.kosa.zne*z.k*(1+.14*min(6,n-1))*(kr?C.kritS(s):1),a,n>2?9:5,{krit:kr,sp:s.sp}));if(e.dead&&s.qsm){const{x,z:y}=e;jako(w,1,()=>{for(const f of kol({x,z:y},2.2,e)){C.zran(f,z.b.d*.8,atan2(f.x-x,f.z-y),4);if(!f.dead)C.nab.krvacej(f,w,s,2)}})}}}
// ---------- základ: lucerna ----------
// duše pohlcené lucernou ji rozpalují: w.duN kolik jich hoří, w.duT dokdy
const duchu=w=>w.duT>C.G.t?w.duN||0:0;
function lucerna(e,w){const G=C.G,s=w.s,pr=['duch','vdova','lebka','netopyr'].includes(e.k)?1:0;e.svN=(e.svN||0)+s.kad*(.14*duchu(w)+pr);
 if(e.svN>ZAR*.5&&!e.dead){e.oh=max(e.oh||0,1.2);e.oht=max(e.oht||0,.5);e.ohS=max(e.ohS||1,s.ur)}
 if(s.qdv&&!(e.dvT>G.t)){e.dvT=G.t+.085;let n=0;for(const f of blizci(e,5,s.qdv,e)){if(f.svT==G.t||!C.S.vidi(e.x,e.z,f.x,f.z))continue;const a=atan2(f.x-e.x,f.z-e.z);f.svN=(G.t-(f.svT??-9)<(f.svD||.4)?f.svN||0:0)+s.kad*.7;f.svT=G.t;jako(w,1,()=>C.zran(f,s.d*.55*(1+min(1,f.svN/1.3)),a,.2));C.fx({k:'paprsek',x:e.x,z:e.z,x2:f.x,z2:f.z,t:.1,m:.1,c:s.bar,w:s.r*.5,sv:1,h:.5});n++}}
 if(e.svN>=ZAR&&!(e.povT>G.t)&&!e.dead)povol(e,w)}
function povol(e,w){const G=C.G,s=w.s;e.povT=G.t+(e.boss?3.2:1.8);e.svN=.3;if(e.arm)e.arm*=.4;e.kryt=0;ruch('plamen',e);ruch('kamen',e);C.stopni(.03);C.chvej?.(.5,.3,80);C.fx({k:'hvez',x:e.x,z:e.z,y:1.2,r:1.5,t:.1,m:.1,c:'#fff0c8',a:R()});if(!C.sim)C.jiskry(e.x,1.2,e.z,12,'#ffd9a8',13);
 if(s.qoh){const{x,z}=e;jako(w,1,()=>C.vybuch(x,z,1.9,s.d*7,{c:s.bar}));for(let i=0;i<4;i++)G.ohne.push({x:x+cos(i*1.6)*1.1,z:z+sin(i*1.6)*1.1,t:2,d:4})}
 if(ziv(e)){jako(w,0,()=>C.zran(e,s.d*ZB.lucr.pov,atan2(e.x-G.h.x,e.z-G.h.z),8,{krit:1,sp:s.sp}));omr(e,.9)}preskoc(e,w)}
const preskoc=(e,w)=>{if(!w.s.qpl)return;const f=blizci(e,6,1,e)[0];if(!f||f.svN>.8&&C.G.t-f.svT<.4)return;f.svN=ZAR*.7;f.svT=C.G.t;f.svD=1.6;C.fx({k:'blesk',x:e.x,z:e.z,x2:f.x,z2:f.z,t:.16,m:.16,c:w.s.bar})};
function pohlt(e,w){const h=C.G.h;if(!(e.svN>.25)||e.k=='lihen')return;w.duN=min(5,duchu(w)+(C.stat('duch')>0?2:1));w.duT=C.G.t+7;ruch('duh',e);if(!C.sim)C.ef.st?.usek&&C.fx({k:'blesk',x:e.x,z:e.z,x2:h.x,z2:h.z,t:.18,m:.18,c:'#fff0c8'})}
// ---------- základ: provaz ----------
// špička smyčku utáhne, chyceného přitáhne k nohám a drží; první jiná rána do něj platí dvaapůlkrát. Volá zbrojir.js.
function chyt(e,w){const G=C.G,h=G.h;if(e.svC>G.t||w.svS===w.tkS)return true;/* jedno švihnutí chytí jednoho a ten se pak chvíli smyčce vyhne, jinak by stál pořád */if(pevny(e)||e.elit||e.le)return false;e.svC=G.t+3.2;w.svS=w.tkS;const a=atan2(h.x-e.x,h.z-e.z),v=min(42,max(0,D(e,h)-2.3)*7.5);e.kx+=sin(a)*v;e.kz+=cos(a)*v;omr(e,.8);e.svaz=G.t+2.4;if(!(G.svZ>G.t)){G.svZ=G.t+.1;ruch('retez',e);if(!C.sim)C.sl.lano(atan2(e.x-h.x,e.z-h.z),D(e,h),e)}return true}
// ---------- háčky ----------
const haky={
boj(){zat=[];pas=[];letci=[]},
vystrel(w){const G=C.G;let m=1;w.ust=0;
 if(w.id=='revo'&&G.t-(w.tkS??-9)>=USTAL*(G.h.pevne?.8:1)){w.ust=1;w.prv=1;m=1.3}
 if(w.parN>0&&!w.s.mel&&G.t-(w.paT||-9)>.001){w.parN--;w.paT=G.t;G.casy.push({t:.04,f:()=>{if(C.zb()==w)C.salva(w,G.h.a+(R()-.5)*.12,.6)}})}return m},
nasobek(e,b){const G=C.G;if(!(e.svaz>G.t)||b?.w?.id=='bic'||!b&&C.zb().id=='bic')return 1;/* celá salva platí jako jedna rána */if(!e.svU){e.svU=1;e.svaz=G.t+.05;ruch('parir',e);C.stopni(.04);if(!C.sim)C.ruk.bod(e.x,1.3,e.z,b?atan2(b.vx,b.vz):0,1,9,'#fff3d8')}return 2.5},
zasah(e,b,kr,w){if(!w||b?.du)return;const G=C.G;
 switch(w.id){
 case'brok':if(b&&!b.ne)brok(e,b,w);break;
 case'kosa':if(b)kosa(e,b,w,kr);break;
 case'lucr':if(!b)lucerna(e,w);break;
 case'samo':/* dávka do jednoho cíle ho rozkolísá */if(!e.dead&&!e.boss)e.poi=(e.poi||0)+.03;break;
 case'puska':if(b&&!b.ne)b.posl=e,pas.includes(b)||pas.push(b);break;
 case'palc':if(w.s.qdo&&!e.dead&&e.le&&!letci.some(q=>q.e==e)&&letci.length<10)letci.push({e,w,t:1.6})}},
zabiti(e,a,o){const G=C.G,b=C.strz,w=b?.w||b?.rw,g=b?.rgen||0;if(e.klam||!G.boj)return;if(!Number.isFinite(a))a=R()*6.28;
 // lopata: dorážka a pohřeb navazují, další švih je hned
 if(o.lop){const h=G.h;h.doN=min(3,(h.doT>G.t?h.doN||0:0)+1);h.doT=G.t+1.7;return}
 if(!w){const q=C.zb();if(o.tik&&q.s.zab&&ZB[q.id].e=='ohen'&&e.oh>0)ZAB.ohen(q,e,a,q.s.zab);return}if(o.tik)return;
 if(w.id=='brok'&&!g&&!b.ne&&b.w&&D(e,G.h)<5.4)rozmet(w,e,a);
 if(w.id=='revo'&&b.ust){w.tkS=-9;G.h.kad=min(G.h.kad,.12);if(w.s.qtl&&!g){const l=blizci(e,9,w.s.qtl,e);for(const f of l)if(smi(1))kost(w,e,atan2(f.x-e.x,f.z-e.z),w.s.d*1.1,1,{typ:'',s:w.s,nav:6,t:.45,m:.45,v:36,r:.24})}}
 if(w.id=='lucr'){pohlt(e,w);preskoc(e,w)}
 if(w.s.zab&&g<DEL)ZAB[ZB[w.id].e]?.(w,e,a,w.s.zab,g,o)},
lopata(){const h=C.G.h;if(h.doT>C.G.t)h.scd=min(h.scd,.62-.11*(h.doN||0))},
krok(dh,dw){const G=C.G,h=G.h;if(hra!=G){hra=G;zat=[];pas=[];letci=[]}
 for(const z of zat)if((z.t-=dh)<=0)zne(z);zat=zat.filter(z=>z.t>0);
 // puška: poslední zasažený zůstane přišpendlený, silná rána ho nejdřív odnese
 if(pas.length){for(const b of pas)if(!(b.t>0)||!G.moje.includes(b)){b.hot_=1;const e=b.posl;if(e&&ziv(e)&&!pevny(e)){const a=atan2(b.vx,b.vz);C.fy.odhod(e,a,10);G.casy.push({t:.3,f:()=>{if(!ziv(e))return;e.le=0;omr(e,1.3);ruch('zabod',e);C.fx({k:'sip_',x:e.x,z:e.z,t:.16,m:.16,c:'#e8e0cc',hr:1})}})}}pas=pas.filter(b=>!b.hot_)}
 if(letci.length){for(const q of letci){q.t-=dh;if(q.e.le||q.e.dead&&q.t>1.5)continue;q.t=0;const{e,w}=q;ruch('palc_d',e);C.fy.vlna(e.x,e.z,3,.5);C.fy.prach(e.x,e.z,1);if(!C.sim)C.nabO.dopad(e.x,e.z,1.7,.35,0);jako(w,1,()=>{for(const f of kol(e,1.9,e))C.zran(f,w.s.d*.55,atan2(f.x-e.x,f.z-e.z),9)})}letci=letci.filter(q=>q.t>0)}
 // revolver: cvaknutí, když je ruka klidná
 const w=C.zb();if(w.id=='revo'&&G.boj){const u=ustal(w);if(u&&!w.ustC){ruch('klep');C.chvej?.(0,.28,24)}w.ustC=u}
 for(const e of G.foes)if(e.svU&&!(e.svaz>G.t))e.svU=0;
 if((reT-=dw)<=0){reT=.1;reakce()}}};
const ustal=w=>w.id=='revo'&&w.nab>0&&!(w.pre>0)&&C.G.t-(w.tkS??-9)>=USTAL*(C.G.h.pevne?.8:1);
// po výstřelu: označí střely klidné ruky a žhavého zásobníku (volá strel v hra.js)
function strela(w,nS,zbt){if(!w.ust&&!(zbt&&w.id=='samo'))return;for(const b of C.G.moje.slice(nS))if(b.w==w){if(w.ust){b.ust=1;b.pr+=w.s.qpr||0;b.od+=w.s.qod||0;b.jas=2;b.zes=w.s.qze?1.25:0}else b.hori=1}}
// dopad palice: z otřesu vyletí kameny na ty, kdo stojí dál
const palice=(m,x,z,r)=>{const w=m.w;if(!w.s.qka)return;const n=smi(7);for(let i=0;i<n;i++){const a=m.a+i/n*6.283;kost(w,{x:x+sin(a)*r*.7,z:z+cos(a)*r*.7},a,w.s.d*m.sil*.3,1,{r:.34,t:.24,m:.24,v:20,typ:'kamen_'})}};
// dorážka lopatou: s každou další roste práh i dosah
const rada=()=>{const h=C.G.h;return h.doT>C.G.t?h.doN||0:0};
// ---------- živly: jedno pravidlo ----------
// Dva různé živly na jednom těle spolu hned reagují a zmizí. Zmrzlého roztříští těžká rána. Blesk vede voda. Platí pro každého a ze všech zdrojů, duše a vdovcovy značky to jen zesilují.
function reakce(){const G=C.G;if(!G.boj||G.rem=='vdovec'||G.prom)return;reN=max(0,reN-.45);const sp=C.zb().s.sp;for(const e of G.foes){if(reN>=2)return;if(e.reaT>G.t||!ziv(e))continue;const m={mraz:e.zm>0||e.mr>.45,ohen:e.oh>.9,mor:e.mo>1.2,blesk:e.blT>G.t},p=PARY.find(p=>m[p[0]]&&m[p[1]]);if(!p)continue;e.reaT=G.t+(e.boss?5:3.2);reN++;for(const k of[p[0],p[1]])if(k=='mraz')e.mr=e.zm=0;else if(k=='ohen')e.oh=0;else if(k=='mor')e.mo=0;else e.blT=0;C.G.reN=(C.G.reN||0)+1;C.sy.zazeh(e,p[0],p[1],sp[p[2]]?1.15:.6,2)}}
// zmrzlé tělo pod těžkou ranou: pětina zdraví navíc a led do okolí. Vrací zvýšenou ránu.
function tristi(e,d,a,led){e.zm=0;G_(e);led(e,a,6,max(1.6*C.zb().s.ur,d*.3));return d+e.max*(e.elit?.1:.3)}
const G_=e=>{ruch('led',e);C.stopni(.035);C.G.trN=(C.G.trN||0)+1};
// jiskra u ústí, dokud je ruka klidná
function kresli(t){const w=C.zb();if(C.G.boj&&C.usti?.id=='revo'&&ustal(w)){const u=C.usti,a=C.G.h.a;C.ef.os.dej(21,u.x+sin(a)*.1,u.y,u.z+cos(a)*.1,(C.fp?.1:.2)+.04*sin(t*26),u.x+sin(a),u.y,u.z+cos(a),1,w.s.bar,1,.1,.3,4)}}
return C.ra={haky,strela,chyt,palice,rada,tristi,kresli,ustal,duchu,get zneni(){return zat.length}}}
