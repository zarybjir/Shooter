import{nastup}from'./obri.js';
// Vlny: složení, nasazování nepřátel, místa zájmu na mapě, dočasná posílení a žeň (série zabití).
import{tlak_,TEMPO,mira,abs,sin,cos,atan2,hypot,PI,min,max,R,floor,round,cl,los,D,mich,vaha}from'./pomoc.js';import{ruch,zvuk}from'./zvuk.js';import{E}from'./nepratele.js';import{ZMENY,slozMn}from'./zmeny.js';import{UKOL}from'./ukoly.js';import{ODM}from'./posily.js';import{OSOBY}from'./farnost.js';import{svet}from'./seminko.js';
// h = horda (váhy slabých druhů), t = těžší nepřátelé; první v seznamu patra jde vždy první
export const VLNY=[[
{n:'Fresh graves',h:{drobek:1},t:{kostra:1}},{n:'The pack',h:{krysa:2,drobek:1},t:{pes:3,kostra:1}},{n:'Archery',h:{drobek:3,netopyr:1},t:{strel:3,kostra:1}},{n:'Belfry',h:{netopyr:3,drobek:1},t:{zvonik:2,strel:1}},{n:'Bloaters',h:{nafouk:2,drobek:3},t:{kostra:2,pes:1}},{n:'Cobwebs',h:{krysa:2,drobek:2},t:{pavouk:2,kostra:1}},{n:'Slaughterhouse',h:{drobek:3,nafouk:1},t:{reznik:1,kostra:2}}],[
{n:'Rat stream',h:{krysa:5,drobek:1},t:{plivac:2,pes:1}},{n:'Plague',h:{drobek:3,nafouk:2},t:{doktor:2,kostra:2}},{n:'Wraiths',h:{netopyr:3,drobek:2},t:{duch:3}},{n:'Bearers',h:{drobek:3,krysa:1},t:{rakvar:2,strel:2}},{n:'Incantation',h:{drobek:3,nafouk:1},t:{mnich:2,kostra:2,novic:1}},{n:'Rain of fire',h:{lebka:1,netopyr:2,drobek:1},t:{plivac:2,strel:2}},{n:'Lair',h:{krysa:2,netopyr:2},t:{pavouk:3,zvonik:1}}],[
{n:'Evening watch',h:{drobek:3,netopyr:1},t:{novic:4}},{n:'Cavalry',h:{krysa:4,drobek:1},t:{jezdec:2,pes:2}},{n:'Ropes',h:{krysa:3,drobek:1},t:{vazac:2,novic:2}},{n:'Candlemas',h:{drobek:3,lebka:1},t:{svicnik:2,novic:3}},{n:'The vow',h:{drobek:2,netopyr:2},t:{novic:3,vazac:2,svicnik:1}},{n:'Quarantine',h:{nafouk:2,krysa:2},t:{doktor:3,plivac:2}},{n:'All at once',h:{drobek:2,krysa:1,netopyr:1,nafouk:1},t:{vdova:1,reznik:1,duch:1,doktor:1,vazac:1,svicnik:1,novic:2}}],[
{n:'High street',h:{drobek:3,krysa:1},t:{plavec:2,kostra:1}},{n:'Angling club',h:{drobek:3,netopyr:1},t:{rybar:2,plavec:1}},{n:'Sunday school',h:{drobek:4},t:{plavec:2,zvonik:1}},{n:'Low tide',h:{krysa:3,drobek:1},t:{rybar:1,plavec:2}},{n:'Ferry queue',h:{nafouk:2,drobek:2},t:{rybar:1,strel:2}},{n:'Harbour watch',h:{drobek:2,krysa:2},t:{rybar:2,strel:1}},{n:'Kelp',h:{netopyr:2,drobek:2},t:{plavec:3,pavouk:1}}],[
{n:'First shift',h:{drobek:3,krysa:1},t:{havir:2,kostra:1}},{n:'The wives',h:{drobek:3},t:{solna:2,strel:1}},{n:'Bad air',h:{nafouk:3,drobek:1},t:{havir:3}},{n:'Pillar of salt',h:{netopyr:2,drobek:2},t:{solna:3}},{n:'Payday',h:{drobek:3,krysa:2},t:{havir:2,solna:1}},{n:'Chapel hour',h:{drobek:3,lebka:1},t:{solna:2,novic:1}},{n:'Haulage',h:{krysa:4,drobek:1},t:{havir:1,rakvar:2}}],[
{n:'Night shift',h:{drobek:3,lebka:1},t:{topic:1,novic:3}},{n:'Castings',h:{drobek:3,krysa:1},t:{odlitek:3}},{n:'Bell guard',h:{netopyr:3,drobek:1},t:{novic:3,svicnik:1,zvonik:1}},{n:'Coke yard',h:{lebka:2,drobek:2},t:{topic:3}},{n:'Rope works',h:{nafouk:2,drobek:2},t:{vazac:3,novic:1}},{n:'Procession',h:{krysa:3,drobek:1},t:{svicnik:1,novic:3,vazac:1}},{n:'Last pour',h:{drobek:2,lebka:1,nafouk:1},t:{topic:1,odlitek:1,vazac:1,svicnik:1,novic:2}}]];
export const NAV=5;
const LIM={reznik:1,vdova:2,doktor:2,strel:3,mnich:1,plivac:2,zvonik:1,duch:2,jezdec:1,pavouk:2,varhanik:1,rakvar:1,novic:4,vazac:2,svicnik:1};
// místa zájmu: [název, doba stání v kruhu, poloměr, barva]
export const MISTA={truhla:['Chest',1.1,2.3,'#d8a848'],oltar:['Blood altar',2,2.7,'#c04850'],hrobka:['Guardian’s tomb',1.8,2.7,'#d08040'],kruh:['Ritual circle',9,3.6,'#9a6ab8'],studna:['Well',1.8,3.4,'#7aa8c0'],kram:['Peddler',.45,2.3,'#cfa552'],udalost:['Encounter',.45,2.2,'#b59ad8'],odmena:['Reward',.2,1.5,'#e2d6bd'],sestup:['Stairs down',1.7,2.4,'#7aa8c0']};
export const MOC={zbesil:['Frenzy','#ffd24a'],bomba:['Explosion','#ff7a1a'],led:['Frost','#9fe8ff'],magnet:['Magnet','#a88ac0'],stit:['Shield','#ffe9b8'],srdce:['Health','#ff3a5a']};
export const ZEN=[12,30,60,110,180];
export function vlny(C){
const strop=C.strop=()=>min(54,round(TEMPO.strop*(26+2.9*tlak_(C.G.vi))*C.G.ob.n*min(1.35,C.G.mn.n))),delka=v=>min(56,28+v*2.6);
// složení pater se losuje při startu běhu
function rozpis(){return VLNY.map(l=>[l[0],...mich(l.slice(1)).slice(0,NAV-1)])}
const popis=()=>{const G=C.G,b=G.vp>=NAV;if(b)return{n:OSOBY[G.bossK][0],boss:1,k:[G.bossK]};const c=G.cesta,q=c?.tm||G.rozpis[G.kde][G.vp];return{...q,uk:c?.uk,zm:c?.zm,odm:c?.odm,k:Object.keys({...q.h,...q.t})}};
// křižovatka: tři cesty s různým tématem, úkolem, podmínkou a odměnou
function krizovatka(){svet('cesty'+C.G.patro+'.'+C.G.vp,krizovatka_)}
function krizovatka_(){const G=C.G,p=G.kde;if(G.vp>=NAV){G.mz=null;G.cesta=null;C.dalsiVlna();return}const zb=mich(VLNY[p].filter(q=>!G.bylo?.includes(q.n))),od=mich(['zbran','relikvie','duse','posila','bod','mince','zivot']);G.mz.krok='cesta';G.mz.l=[0,1,2].map(i=>{const t=i==0||G.vi<1?null:['lov','obrad','exhum'][R()*3|0];return{tm:zb[i%zb.length],uk:R()<.62?t:null,zm:G.vi>1&&R()<(i==0?.2:.5)?los(Object.keys(ZMENY)):null,odm:od[i]}});C.ui.mezi(G)}
function cesta(i){const G=C.G;G.cesta=G.mz.l[i];(G.bylo||(G.bylo=[])).push(G.cesta.tm.n);G.mz=null;C.ui.zavri();C.dalsiVlna()}
function zacni(){const G=C.G,P=popis();G.zmena=G.pristi||P.zm||null;G.pristi=null;const mn=slozMn(G),V=G.V={n:P.n,boss:P.boss,h:P.h,tt:P.t,t:0,bH:2,bT:0,ko:0,pu:1.2,tr:.4,el:0,smer:R()*6.283};V.d=V.boss?1e9:delka(G.vi);V.odm=P.odm;V.uk=P.uk;V.dR=V.d;if(mn.zur&&V.boss)V.zur=1;G.boj={zas:0};G.stav='hra';G.vlC=V.d;G.konV=0;zvuk.klid=false;zvuk.hraje=true;zvuk.tempo=1+min(.14,G.vi*.008);for(const w of G.h.zbr){w.nab=w.s.nab;w.pre=0}C.vy.vrat(999);G.h.inv=1.2;ruch('mriz');
 G.ukol=null;if(V.uk){V.d=1e9;G.vlC=1e9;C.uk.zacni(V.uk,{misto:(od,o=G.h)=>C.misto(od,od+9),t:V.tt},{d:14+min(8,G.vi*.5)})}if(G.zmena)C.ui.vzal(ZMENY[G.zmena].n+': '+ZMENY[G.zmena].p,true);else if(V.uk)C.ui.vzal(UKOL[V.uk][0],true);
 if(V.boss){G.boss=nastup(C,G.bossK,kraj);if(V.zur)G.boss.hp=G.boss.max*.499;ruch('boss');zvuk.tempo=1.08;C.ui.boss(G,OSOBY[G.bossK][0],C.vetaP(G.boss)||OSOBY[G.bossK][1])}else C.ui.nadpis(V.n);
 truhly(1+(G.up.mapa?1:0));if(!V.boss&&(G.vi>=2&&R()<.75||mn.straz)){V.el=V.dR*(.35+R()*.3);V.elN=1+mn.straz}C.Q.boj();C.ui.hud(G)}
// místo na kraji obrazu, odkud nepřátelé přicházejí
function kraj(a=15.5,b=20){const G=C.G,S=C.S,h=G.h;for(let i=0;i<40;i++){const u=G.V&&R()<.5?G.V.smer+(R()-.5)*1.7:R()*6.283,l=a+R()*(b-a)-(i>24?6:0),x=h.x+sin(u)*l,z=h.z+cos(u)*l*.78;if(S.dl(x/2|0,z/2|0)==1&&S.dosah(x,z)&&!S.blizko(x,z).some(o=>hypot(o.x-x,o.z-z)<o.r+.8))return[x,z]}return C.misto(7,14)}
const skupina=(k,n,x,z,sn)=>{const S=C.S;for(let i=0;i<n;i++){let a=x,b=z;for(let g=0;g<6;g++){const u=R()*6.283,l=Math.sqrt(R())*(1+n*.17);a=x+sin(u)*l;b=z+cos(u)*l;if(S.dl(a/2|0,b/2|0)==1&&S.dosah(a,b))break;a=x;b=z}C.nepr(k,a,b,sn+R()*.35)}};
function nasad(dt){const G=C.G,V=G.V,vi=tlak_(G.vi),zive=G.foes.length,st=strop()*(V.boss?.28:1);V.t+=dt;const cil=st*(V.boss?.8:.45+.5*min(1,V.t/V.dR)),q=V.boss?.34:.75+1.9*max(0,1-zive/cil),t=(2.6+.5*vi+.02*vi*vi)*q*G.ob.n*G.mn.n;V.bH+=t*.66*dt;if(!V.boss)V.bT+=t*.62*dt;
 const H=V.boss?{drobek:3,netopyr:1,krysa:1}:V.h;
 // jednotlivci přicházejí průběžně, větší část hordy v nárazech z jednoho směru
 if((V.tr-=dt)<=0&&zive<st&&V.bH>1){V.tr=.55+R()*.7;const k=vaha(H),p=kraj();C.nepr(k,...p,.55);V.bH-=E[k].c}
 if((V.pu-=dt)<=0){V.pu=6.5+R()*2.5-min(2,vi*.12);V.smer=R()*6.283;const k=vaha(H),n=min(floor(V.bH*.85/E[k].c),floor(st-zive),6+floor(vi*.9));if(n>1){const p=kraj(R()<.4?9:15,R()<.4?13:19);skupina(k,n,...p,.75);V.bH-=n*E[k].c;ruch('hrob')}}
 if(!V.boss){const pt={};let nt=0;for(const e of G.foes)if(!e.mala){pt[e.k]=(pt[e.k]||0)+1;nt++}if(!V.dal)V.dal=vaha(V.tt);if(V.bT>=E[V.dal].c){if((pt[V.dal]||0)<(LIM[V.dal]||5)+floor(vi/6)&&nt<3+vi*.5&&zive<st+4){V.bT-=E[V.dal].c;C.nepr(V.dal,...kraj(12,18),.8)}V.dal=null}
  if(V.el&&V.t>V.el){V.el=0;for(let i=0;i<(V.elN||1);i++){const k=vaha(V.tt);C.nepr(k,...kraj(10,14),1,{elit:1,straz:G.zmena=='lov'&&!i?1:0})}ruch('boss')}}
 // boss, který hrdinu ztratil, vystoupí ze země poblíž, jinak by se souboj na otevřené mapě vlekl
 for(const e of G.foes)if(e.boss&&!e.lod&&!e.druh&&!e.leva&&!e.tel&&e.st=='jde'&&e.sn<=0&&D(e,G.h)>23){const p=kraj(11,14);C.kour(e.x,.6,e.z,8,1,['#3a3028','#1e1a18'],4);e.x=p[0];e.z=p[1];e.sn=e.sn0=.8;e.t=.9;e.vx=e.vz=e.kx=e.kz=0;ruch('hrob')}
 // kdo zůstal daleko, přijde z jiné strany
 for(const e of G.foes)if(!e.boss&&e.k!='lihen'&&!e.straz&&!e.cil&&e.sn<=0&&D(e,G.h)>31){const p=kraj();e.x=p[0];e.z=p[1];e.sn=e.sn0=.5;e.st='jde';e.t=.4;e.vx=e.vz=e.kx=e.kz=0}}
function konec(){const G=C.G,V=G.V;C.lec(round(G.h.mhp*.4*G.mn.klid));G.boj.kon=1;G.konV=V.boss?2.1:1.35;G.kul=[];G.vlny=[];G.cary=[];G.lah=[];G.pap=[];G.pruhy=[];G.zle=[];G.site=[];for(const e of G.foes)if(!e.dead&&e.k!='lihen'){C.kour(e.x,.4,e.z,3,.6,['#3a3028','#1e1a18'],4);if(!C.sim)C.umri(e,Math.random()*6.283,{});e.dead=1}G.foes=G.foes.filter(e=>!e.dead);for(const c of G.minc)c.sber=1;G.ukol=null;if(V.odm){const o=V.odm;if(o=='mince')C.hodM(G.h.x,G.h.z,round(14+G.vi*2.2));else if(o=='zivot'){C.obch.pridejS('zivot',3);C.lec(round(G.h.mhp*.45))}else if(o=='bod')G.bodN=(G.bodN||0)+3;else(G.fronta||(G.fronta=[])).push({typ:o,v:V.uk?1:0});if(V.boss)(G.fronta||(G.fronta=[])).push({typ:'trofej',k:G.bossK,v:1});for(const c of G.minc)c.sber=1}G.cesta=null;zvuk.klid=true;zvuk.tempo=1;ruch('mriz');C.fx({k:'kruh',x:G.h.x,z:G.h.z,r0:1,r1:12,t:.5,m:.5,c:'#ffe9b8'});C.ui.nadpis(V.boss?'Defeated':'Wave survived');zenKonec();C.Q.konec(!G.boj.zas)}
// ---------- místa zájmu ----------
function osad(){const G=C.G,S=C.S,p=G.kde;G.body=[];G.volna=[...S.K.mista];const dej=(typ,o={})=>{const m=G.volna.pop();if(!m)return;const b={typ,x:m.x,z:m.z,p:0,...o};G.body.push(b);const r=typ=='oltar'?'oltar':typ=='hrobka'?'sarkofag':typ=='studna'?'fontana':null;if(r)S.rek({id:0},m.x,m.z,r);return b};dej('studna');dej('oltar');dej('oltar');dej('hrobka');dej('hrobka');dej('kruh');dej('kruh');for(let i=0;i<2+(G.patro>0);i++){const m=G.volna.pop();if(m)C.nepr('lihen',m.x,m.z,0,{sn:0,a:0})}}
function truhly(n){const G=C.G,l=G.volna.filter(m=>hypot(m.x-G.h.x,m.z-G.h.z)>13&&!G.body.some(b=>b.typ=='truhla'&&b.x==m.x&&b.z==m.z));mich(l);for(let i=0;i<n&&l.length&&G.body.filter(b=>b.typ=='truhla').length<6;i++){const m=l.pop();G.body.push({typ:'truhla',x:m.x,z:m.z,p:0,f:R()*6})}}
function mista(dt){const G=C.G,h=G.h;for(const b of G.body){const M=MISTA[b.typ],kb=G.rez=='kobka',u=D(b,h)<M[2]&&h.hp>0&&(kb?!G.boj&&(!b.m||b.m==G.m):G.boj&&!G.boj.kon);if(b.uz){if(!u)b.uz=0;b.p=0;b.uv=0;continue}if(b.typ=='studna'&&h.hp>=h.mhp){b.p=0;b.uv=0;continue}if(u){if(b.kam!=null&&!b.uv)C.kob.kamJde(b);const p=b.p;b.p+=dt/M[1];if(floor(p*5)<floor(b.p*5))ruch('mince');if(b.p>=1){hotovo(b);if(G.mz)break}}else if(b.typ!='kruh')b.p=max(0,b.p-dt*.8);b.uv=u}G.body=G.body.filter(b=>!b.pryc)}
function hotovo(b){const G=C.G,h=G.h;if(G.rez=='kobka'&&C.kob.kruh(b))return;b.pryc=1;C.jiskry(b.x,1.2,b.z,26,MISTA[b.typ][3],18);C.svetlo(b.x,1.5,b.z,9,MISTA[b.typ][3],.4);C.stopni(.04);C.otres(.5);
 if(b.typ=='truhla'){C.obch.truhlaHned()}
 else if(b.typ=='studna'){C.lec(max(5,round(h.mhp*.4)));C.ui.vzal('The well restored health')}
 else if(b.typ=='oltar'){const c=max(1,round(h.hp*.3));h.hp=max(1,h.hp-c);C.skvrna(h.x,h.z,1.2,'#e01b2d');G.urov++;ruch('tajna');C.ui.vzal(`Altar: extra upgrade for ${c} health`,true)}
 else if(b.typ=='kruh'){C.hodM(b.x,b.z,round(10+G.vi*2));C.zar(100);ruch('tajna');C.ui.vzal('Ritual complete',true)}
 else{const k=los([['reznik','pavouk','zvonik'],['rakvar','doktor','duch'],['jezdec','vdova','reznik']][G.patro%3]),e=C.nepr(k,b.x,b.z+1.6,.9,{elit:1,straz:1});e.hp=e.max*=1.35;ruch('boss');C.ui.vzal('Tomb guardian')}C.ui.hud(G)}
// ---------- dočasná posílení a žeň ----------
function moc(k){const G=C.G,h=G.h,z=[...G.foes].filter(e=>!e.dead&&!(e.sn>0)),bl=e=>D(e,h)<17;ruch(k=='srdce'?'leci':'special');C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:k=='bomba'||k=='led'?15:4,t:.45,m:.45,c:MOC[k][1]});
 if(k=='srdce')C.lec(max(3,round(h.mhp*.16)));else if(k=='zbesil')h.zbes=7;else if(k=='stit')h.stit=(h.stit||0)+2;else if(k=='magnet'){for(const m of G.minc)m.sber=1}else if(k=='bomba'){C.otres(1);C.tlak(h.x,1,h.z,1.4);for(const e of z)if(bl(e))C.zran(e,9*mira('hp',G.vi),atan2(e.x-h.x,e.z-h.z),14,{past:1})}else for(const e of z)if(bl(e)){if(e.boss)e.mr=.9,e.mrt=3;else{e.zm=3.2;e.st='jde';e.t=.6}}
 if(k!='srdce')C.ui.vzal(MOC[k][0])}
const zeny=()=>{const n=C.G.komb;let i=0;while(i<ZEN.length&&n>=ZEN[i])i++;return i};
function zenPlus(n=1){const G=C.G,a=G.zen||0;G.komb+=n;G.kombT=3;G.max=max(G.max,G.komb);const b=G.zen=zeny();if(b>a){ruch('nabitoS');C.fx({k:'kruh',x:G.h.x,z:G.h.z,r0:.5,r1:5+b,t:.4,m:.4,c:'#ffc928'});C.ui.zen(G,1)}else C.ui.zen(G)}
function zenKonec(){const G=C.G,n=G.zen||0;if(n){const m=round(G.komb*(.05+.02*n));G.mince+=m;G.zenM=(G.zenM||0)+m;C.ui.vzal(`Harvest ${G.komb}: +${m}`)}G.komb=0;G.zen=0;G.kombT=0;C.ui.zen(G);C.ui.mince(G)}
// kořist z nepřítele: zkušenosti (zelené) skoro vždy, mince občas; čím víc zabitých nad plán vlny, tím řidčeji
function korist(e,c){const G=C.G,V=G.V,pl=18+5.5*G.vi,k=V.boss?.35:V.ko<pl?1:pl/V.ko,x=c*.75*k*G.mn.xp*(G.rez=='kobka'?1.7:1),hod=(o)=>{const a=R()*6.283,v=1+R()*3;G.minc.push({x:e.x,z:e.z,y:1,vx:cos(a)*v,vz:sin(a)*v,vy:4+R()*3,t:0,n:0,x_:0,...o})};V.ko+=x;const n=floor(x)+(R()<x%1?1:0);if(n)hod({x_:n});const m=c*.2*k*G.mn.mince*(G.rez=='kobka'?1.25:1)*(G.up.kyvadlo?1.5:1);if(R()<m)hod({n:max(1,round(m))})}
function padne(e){const G=C.G;if(G.V?.boss&&e.mala&&R()<.5)return;const l=1+C.stat('stesti')/100;if(R()<(e.mala?.009:.035)*l*G.mn.srd*(1+1.2*(1-G.h.hp/G.h.mhp))*(G.up.pust?0:1))G.veci.push({typ:'moc',k:'srdce',x:e.x,z:e.z,y:.45,f:R()*6,t:16});else if(!(G.mocT>G.t)&&R()<.012*l){G.mocT=G.t+9;G.veci.push({typ:'moc',k:los(['zbesil','bomba','led','magnet','stit']),x:e.x,z:e.z,y:.45,f:R()*6,t:14})}}
// kdo stojí na místě, po tom ze země sáhnou ruce; čím déle stojí, tím častěji
function stani(dw){const G=C.G,h=G.h,m=G.stM||(G.stM={x:h.x,z:h.z,t:0,p:0});if(hypot(h.x-m.x,h.z-m.z)>1.6){m.x=h.x;m.z=h.z;m.t=0;m.n=0;return}m.t+=dw*(G.mn.ruce?1.9:1);if(m.t>2.6){m.n=(m.n||0)+1;m.t=min(2,.9+m.n*.25);G.lah.push({typ:'ruce',x:h.x,z:h.z,t:.85,m:.85,r:1.25});ruch('hrob')}}
const sber=dw=>{const G=C.G,h=G.h;for(const v of G.veci){v.t-=dw;if(D(v,h)<1.5){v.pr=1;moc(v.k)}else if(v.t<=0)v.pr=1}G.veci=G.veci.filter(v=>!v.pr)};
// společné pro oba režimy: série zabití, místa k zastavení, předměty na zemi
function spol(dw){const G=C.G;if(G.kombT>0&&(G.kombT-=dw)<=0)zenKonec();mista(dw);if(G.mz)return;if(G.boj&&!G.boj.kon)stani(dw);sber(dw)}
function krok(dw){const G=C.G,h=G.h;if(G.kombT>0&&(G.kombT-=dw)<=0)zenKonec();if(!G.boj)return;
 if(G.boj.kon){G.konV-=dw;return}
 G.vlC-=dw;nasad(dw);mista(dw);stani(dw);if(G.ukol&&C.uk.krok(dw)){konec();return}sber(dw);
 if(G.V.boss?G.boss?.dead||!G.boss:G.vlC<=0)konec()}
return{krizovatka,cesta,spol,rozpis,popis,zacni,konec,osad,krok,korist,zenPlus,zenKonec,padne,moc,kraj}}
