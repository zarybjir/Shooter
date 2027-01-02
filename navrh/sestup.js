import{povys}from'./obri.js';
// Sestup kobkou: vstup do místností, mříže, souboje v nich, odměny, klíče, tajné místnosti a cesta dolů. Rozvržení patra dělá kobka.js.
import{pribuzny}from'./tajemstvi.js';import{svet}from'./seminko.js';import{tlak_,TEMPO,mira,sin,cos,atan2,hypot,PI,min,max,R,floor,round,los,D,mich,vaha,BOSS_H}from'./pomoc.js';import{ruch,zvuk}from'./zvuk.js';import{E}from'./nepratele.js';import{VLNY}from'./vlny.js';import{BOJ}from'./kobka.js';import{ODM}from'./posily.js';import{ZMENY,slozMn}from'./zmeny.js';import{UKOL}from'./ukoly.js';import{ul}from'./ulozeni.js';import{SINE}from'./sine.js';import{kap,maKus,dalsiStrana,poleOtevreno}from'./skutky.js';import{BOSSI,kusy}from'./farnost.js';import{dalsiUd,UD}from'./udalosti.js';import{PATRA,KUSY,OSOBY,ZVONI,osoba}from'./farnost.js';
const TS=2,PECETI=3;
export const JMENA={start:'Entrance',poklad:'Treasury',kram:'Peddler',udalost:'Encounter',oltar:'Blood altar',studna:'Well',tajna:'Hidden chamber',vedl:'Side floor',boss:'The last room',straz:'Guardian',ukol:'Trial',boj:'Hall'};
export function sestup(C){
const m_=id=>C.G.mist?.[id];
// připraví patro: témata, odměny, zvláštní podmínky, místa k zastavení
function osad(){const G=C.G,S=C.S,p=G.kde;G.stav='hra';G.mapO=0;G.mist=S.K.mist;G.mrt=[];G.hrany=S.K.hrany;G.body=[];G.jamy=[];G.m=null;G.klice=0;G.vyc=0;G.bud=0;G.trof=0;G.ukol=null;G.udP=[];
 const tm=mich([...(VLNY[p]||VLNY[2])]),B=G.mist.filter(m=>m.typ=='boj'),od=['zbran','duse','posila','duse','posila','zbran'],prvni=B.slice().sort((a,b)=>a.dal-b.dal)[0];
 // první síň dá vždy zbraň, ostatní po jedné od každého druhu
 // hlavní odměna je volba, vedlejší se bere rovnou, ať se po síni neotvírají tři obrazovky za sebou
 let vol=mich(od.slice(1)),v2=mich(['bod','mince','zivot','bod']);for(const m of B){m.odm=m==prvni?'zbran':vol.length?vol.pop():los(od);m.od2=v2.length?v2.pop():los(['mince','bod','zivot']);const r=R(),q=los(Object.keys(ZMENY));m.zm=G.patro*6+m.dal>2&&r<.34?q:null}
 /* nejvzdálenější důležitá místa souvislého patra hlídají relikvie */B.filter(m=>m.hlavni).sort((a,b)=>b.dal-a.dal).forEach((m,i)=>m.odm=i?i==1?los(['duse','posila']):'bod':'relikvie');// jedna relikvie, jedna volba a body: o síle rozhoduje boj, ne počet obrazovek
 for(const m of G.mist){m.stav=BOJ.includes(m.typ)?'nova':'klid';m.vid=0;m.zn=0;if(m.stav=='nova'){m.tm=tm.length?tm.pop():los(VLNY[p]||VLNY[2]);if(m.plan)m.mn=m.n;else m.n=m.tm.n}else if(m.plan)m.mn=m.n;if(m.plan&&S.plan.tema&&m.tm){const t=S.plan.tmz?.get(m);if(t)m.tm={n:m.tm.n,h:t[0],t:t[1]}}if(m.plan&&m.typ=='boj'&&!m.hlavni){m.odm=los(['mince','zivot','bod']);m.od2=null}
  if(m.typ=='straz'){m.odm='relikvie';m.klic=1}if(m.typ=='ukol'){m.odm=los(['posila','bod','zbran']);m.uk=los(['obrad','exhum','lov','preziti'])}
  const b=(typ,o={})=>{const q={typ,x:m.x,z:m.z,p:0,m,...o};G.body.push(q);return q};
  if(m.typ=='kram')b('kram');else if(m.typ=='udalost'){const u=G.obn?.ud?.shift()||svet('ud'+G.patro,()=>dalsiUd(G)),q=b('udalost',{u,z:m.z+1.1});const t=UD[u].m;(G.udP||(G.udP=[])).push(u);S.rek({id:0},m.x,m.z-.9,t,{hp:1e9,ry:0,s:1.15,kop:9})}
  else if(m.typ=='poklad'){b('odmena',{odm:'mince',x:m.x-1.6});b('odmena',{odm:'relikvie',x:m.x+1.6,v:1})}
  else if(m.typ=='tajna'){b('odmena',{odm:los(['relikvie','zbran','bod']),v:1,x:m.x})}
  else if(m.typ=='studna'){S.rek({id:0},m.x,m.z,'fontana');b('studna')}else if(m.typ=='oltar'){S.rek({id:0},m.x,m.z,'oltar');b('oltar')}
  // hroby: v části síní jeden nebo dva
  if(m.typ=='boj'&&!m.si&&R()<.3||m.typ=='tajna'&&R()<.4){const q=misto(m,0,null,2.1);if(q)S.rek({id:0},q[0],q[1],'hrob')}
  if(['kram','poklad'].includes(m.typ)&&kap('plan'))m.zn=1}
 for(const[x,z]of S.jamy0||[])if(S.dl(x/2|0,z/2|0)==1&&!S.ob.some(o=>hypot(o.x-x,o.z-z)<o.r+1.3))G.jamy.push({x,z,p:[],t:0,m:1,hrob:1});
 svet('hrob'+G.patro,()=>C.hrob.osad(misto));C.zv.osad();C.ve.osad();
 S.ob=[...S.ob];S.hrobM=S.ob.filter(o=>o.typ=='hrob');
 provazek(S.K.mist);svet('skup'+G.patro,()=>C.pl.osad());
 for(const g of S.brany){const m=g.m;if(g.zkratka){g.zkratka=S.plan.zona0;g.zam=1;zav(g,1)}else if(m.typ=='poklad'||m.typ=='boss'&&p!=6){g.zam=1;zav(g,1)}}
 S.odk=null;zvuk.klid=true;zvuk.hraje=true;zvuk.tempo=1;G.V={n:'',t:0,tr:0,pu:0,ko:0,d:1e9};const s=G.mist[0];vstup(s);C.ui.inkoust?.();C.ui.nadpis(PATRA[p]);C.ui.hud(G);if(G.patro<4&&!(G.patro==3&&p!=6))G.casy.push({t:2,f:()=>C.ui.epitaf?.(...ZVONI[p==6?3:G.patro])},{t:6.2,f:()=>C.ui.hlas?.(p==6?'patro3':'patro'+G.patro)})}
// provázek: od vchodu nejkratší cestou až k bossovi
function provazek(M){const G=C.G,S=C.S,b=M.find(m=>m.typ=='boss'),s=M[0],D=S.pole(b.x,b.z,true,G.snP||(G.snP=new Int16Array(S.t.length)),400),l=[];let x=s.x/2|0,z=s.z/2|0;for(let i=0;i<400;i++){const v=D[S.i(x,z)];l.push([x,z]);if(v<=0)break;let n=null,q=v;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const w=D[S.i(x+a,z+c)];if(w>=0&&w<q){q=w;n=[x+a,z+c]}}if(!n)break;[x,z]=n}
 // zkrátit rovné úseky a trochu rozházet, ať leží jako provázek
 const p=[];for(let i=0;i<l.length;i+=2)p.push({x:l[i][0]*2+1+(R()-.5)*1.1,z:l[i][1]*2+1+(R()-.5)*1.1});p.push({x:b.x,z:b.z});let q=p;for(let k=0;k<2;k++){const n=[q[0]];for(let i=0;i<q.length-1;i++){const a=q[i],c=q[i+1];n.push({x:a.x*.75+c.x*.25,z:a.z*.75+c.z*.25},{x:a.x*.25+c.x*.75,z:a.z*.25+c.z*.75})}n.push(q[q.length-1]);q=n}G.snura=q;G.snT=3}
const p6=G=>G.kde!=6;
const zav=(g,v)=>{const S=C.S;for(const k of g.k)S.t[k]=v?5:2};
// volné místo v místnosti aspoň od jednotek od bodu o
function misto(m,od=0,o=C.G.h,r=.8){const S=C.S,l=m.dl||(m.dl=[...Array((m.y1-m.y0+1)*(m.x1-m.x0+1)).keys()].map(i=>[m.x0+i%(m.x1-m.x0+1),m.y0+(i/(m.x1-m.x0+1)|0)]).filter(([x,y])=>S.rm[S.i(x,y)]==m.id));let b=null,q=-1;for(let g=0;g<60;g++){const[x,y]=los(l);if(S.t[S.i(x,y)]!=1)continue;const X=(x+.2+R()*.6)*TS,Z=(y+.2+R()*.6)*TS;if(od>0&&g<45&&C.G.boj&&m==C.G.mb&&!S.dosah(X,Z))continue;const d=o?hypot(X-o.x,Z-o.z):9;if(S.blizko(X,Z).some(p=>hypot(p.x-X,p.z-Z)<p.r+r)||r>1&&(S.dl(x-1,y)!=1||S.dl(x+1,y)!=1||S.dl(x,y-1)!=1||S.dl(x,y+1)!=1||m.dv.some(h=>h.lane(m).some(([a,b])=>a==x&&b==y))))continue;if(d>=od)return[X,Z];if(d>q){q=d;b=[X,Z]}}return b||(r>1?null:[m.x,m.z])}
const dlazd=m=>{const S=C.S,k=[];for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++)if(S.rm[S.i(x,y)]==m.id)k.push(S.i(x,y));return k};
// obraz místnosti předem: kdo vkročí do chodby, vidí místnost před sebou hotovou. Pravidla (m.vid, mapa, souboj) se nemění, ta čekají na vstup.
function rozsvitPred(){const G=C.G,S=C.S,h=G.h;if(S.plan)return;const k=S.i(h.x/2|0,h.z/2|0);if(k==S.kPred)return;S.kPred=k;for(const q of G.hrany)if(q.k.includes(k))for(const m of[q.a,q.b])if(!m.vid){const d=dlazd(m);if(S.vid[d[0]])continue;S.odk={m:m.id,x:h.x,z:h.z,t:S.cas()};S.odkryj(d,m.x0,m.y0,m.x1,m.y1)}}
function odkryj(m){const S=C.S,G=C.G;if(m.vid)return;m.vid=m.zn=1;S.odkryj(dlazd(m),m.x0,m.y0,m.x1,m.y1);
 if(S.plan)C.pl.rozsvit(m,m.x,m.z);for(const h of m.dv){const o=h.a==m?h.b:h.a;if(h.tajna&&!h.vid)continue;o.zn=1;h.vid=1;if(S.plan)continue;const xs=h.k.map(k=>k%92),ys=h.k.map(k=>k/92|0);S.odkryj(h.k,min(...xs),min(...ys),max(...xs),max(...ys))}}
function vstup(m){const G=C.G,h=G.h,S=C.S;G.m=m;if(m.stav=='boj')return;if(!m.vid){if(!S.vid[dlazd(m)[0]])S.odk={m:m.id,x:h.x,z:h.z,t:S.cas()};odkryj(m);if(m.typ=='tajna'){G.tajnych=(G.tajnych||0)+1;ruch('tajna');C.ui.vzal('Hidden chamber',true)}}C.ui.mapaK?.();if(m.stav=='nova'&&!m.plan)zacniBoj(m)}
// ---------- souboj v místnosti ----------
function zacniBoj(m){const G=C.G,S=C.S,h=G.h;if(m.typ=='boss')/* koho už hráč pohřbil, má povahu; G.bossZ je něco jiného, rozzuřený boss ze setkání */G.bossV=ul.vid.n&&{[G.bossK]:ul.vid.n[G.bossK=='novo'?'zenich':G.bossK]>0};m.stav='boj';G.mb=m;for(const g of S.brany)if(g.m==m){g.zav=1;zav(g,1)}S.pole(h.x,h.z,1);ruch('mriz');C.otres(.4);
 G.zmena=G.pristi||m.zm||null;G.pristi=null;const mn=slozMn(G),vi=tlak_(G.vi),boss=m.typ=='boss';if(G.x2p&&!boss){G.x2p=0;m.x2=1}const nov=G.prvni==1&&!G.mistC&&!boss;G.V={n:m.n,boss,h:nov?{drobek:1}:m.tm.h,tt:nov?{kostra:1}:m.tm.t,t:0,ko:0,d:30};G.boj={zas:0};G.stav='hra';G.konV=0;zvuk.klid=false;zvuk.hraje=true;zvuk.tempo=1+min(.14,vi*.008);
 for(const w of h.zbr){w.nab=w.s.nab;w.pre=0}C.vy.vrat(999);h.inv=max(h.inv,.7);G.body=G.body.filter(b=>b.m!=m||b.typ!='odmena');
 const sir=(m.sir>1?1.8:1.4)*(G.prvni==1?.65:1);m.b={H:boss?1e9:(27+11*vi+.1*vi*vi)*mn.n*sir*G.ob.n,T:boss?0:(5+3.7*vi)*sir*G.ob.n,cap:min(42,round(TEMPO.strop*(20+2.7*vi)*mn.n*G.ob.n)),t:.5,kolo:0,hot:0};// první běh: v první síni jen pár plazivců a jeden šermíř, ve druhé polovina, ať se dá v klidu naučit ovládání
 if(nov){m.b.H=14;m.b.T=E.kostra.c*.9;m.b.cap=5}else if(G.prvni==1&&!boss){m.b.cap=9;m.b.T*=.6}
 if(boss){const q=misto(m,9);G.boss=povys(C.vyvolej(G.bossK,q[0],q[1],C.rz.ma(G.bossK)?0:1.4),m);if(!G.bud&&p6(G)){for(const e of[G.boss,G.boss.druh])if(e){e.hp=e.max*=.85;e.t=2.6}C.ui.vzal('Still half asleep',true)}/* obě fáze dohromady mají trvat minutu až dvě */for(const e of[G.boss,G.boss.druh,G.boss.leva])if(e){e.hp=e.max*=BOSS_H[G.bossK]??.66;/* první fáze je kratší než druhá */e.pf=e.pf||.58}if(mn.zur||G.bossZ){G.boss.hp=G.boss.max*.499;G.bossZ=0}m.b.cap=round(m.b.cap*.34);zvuk.tempo=1.08;{const jm=()=>C.ui.boss(G,OSOBY[G.bossK][0],C.vetaP(G.boss)||OSOBY[G.bossK][1]);if(C.rz.ma(G.bossK))C.rz.prichod(G.boss,m,jm);else{ruch('boss');jm()}}G.ukol=null;C.zv.zacatek(m)}
 else{if(nov)m.uk=null;const typ=m.uk||'vycisti';C.uk.zacni(typ,{misto:(od,o)=>misto(m,od,o||h),t:m.tm.t},{d:typ=='obrad'?13+min(6,vi*.4):typ=='preziti'?22+min(14,vi):0});C.ui.nadpis(m.si?SINE[m.si].n:m.n);if(m.si&&!(G.siV||(G.siV={}))[m.si]){G.siV[m.si]=1;G.casy.push({t:1.4,f:()=>C.ui.vzal(SINE[m.si].p)})}if(m.typ=='straz'||mn.straz)for(let i=0;i<(m.typ=='straz'?1:0)+mn.straz*(m.typ=='straz'||G.zmena=='lov'?1:0);i++)strazce(m)}
 if(!boss)C.zv.zacatek(m);if(G.zmena)C.ui.vzal(ZMENY[G.zmena].n+': '+ZMENY[G.zmena].p,true);else if(m.uk)C.ui.vzal(UKOL[m.uk][0],true);C.Q.boj();C.ui.hud(G)}
function strazce(m){return svet('straz'+C.G.patro+'.'+m.id+'.'+(m.stN=(m.stN||0)+1),()=>strazce_(m))}
function strazce_(m){const G=C.G,k=vaha(m.tm.t),q=misto(m,7),e=C.nepr(k,q[0],q[1],1.1,{elit:1,straz:1});e.hp=e.max*=1.3;zapisOs(e);return e}
// strážce má jméno, řemeslo a zápis v matrice
const zapisOs=e=>{const o=e.os=pribuzny(C.G,osoba());C.G.casy.push({t:1.6,f:()=>C.ui.epitaf?.(o.n,o.k)})};
function nasad(m,dw){if(C.G.kde==6||C.G.prom||C.G.boss?.ticho)return;const G=C.G,b=m.b,vi=tlak_(G.vi);b.t-=dw;if(b.t>0)return;const zive=G.foes.filter(e=>e.k!='lihen'&&!e.klam).length,U=G.ukol,stale=U&&U.typ!='vycisti';if(zive>=b.cap){b.t=.3;return}
 const horda=G.V.boss?{drobek:3,netopyr:1,krysa:1}:G.V.h;
 // první vlna hned, další až když se síň vyprázdní; úkoly mají přísun stálý
 const kol=b.kolo++,n0=kol==0?.42:.2;let H=stale||G.V.boss?(2+vi*.55)*(G.V.boss?1:1.6):min(b.H,max(5,(27+11*vi)*n0));b.t=G.V.boss?3.2:stale?1.5:kol==0?2.2:.9+zive/b.cap*2.4;
 if(kol>0&&!stale&&!G.V.boss&&zive>b.cap*.5){b.kolo--;b.t=.3;return}
 let n=0;const sk=misto(m,5.5);while(H>=.8&&zive+n<b.cap&&(stale||b.H>0)){const k=vaha(horda),c=E[k].c;const u=R()*6.283,l=Math.sqrt(R())*2.6,x=sk[0]+sin(u)*l,z=sk[1]+cos(u)*l,q=n%5==4||C.S.mist(x,z)!=m.id||C.S.pev(x,z)||C.S.dl(x/2|0,z/2|0)!=1?misto(m,4.5):[x,z];C.nepr(k,q[0],q[1],.65+R()*.45);H-=c;b.H-=c;n++;if(n%5==4)sk.splice(0,2,...misto(m,5.5))}
 if(!stale&&!G.V.boss&&b.H<.8)b.H=0;
 if(!G.V.boss){const pt={};let nt=0;for(const e of G.foes)if(!e.mala&&!e.klam){pt[e.k]=(pt[e.k]||0)+1;nt++}for(let i=0;i<(kol==0?2:1);i++){const k=vaha(G.V.tt),c=E[k].c;if((stale?(b.Tp=(b.Tp||0)+(.55+.16*vi))<c:b.T<c*.6)||nt>=4+vi*.45||(pt[k]||0)>=2+(vi>8)||k=='varhanik'&&pt[k])continue;const q=misto(m,7);C.nepr(k,q[0],q[1],.95);if(stale)b.Tp-=c;else b.T-=c;pt[k]=(pt[k]||0)+1;nt++}}
 if(n)ruch('hrob')}
// uklidí po souboji a otevře mříže
function uklid(m){const G=C.G,S=C.S;if(m.typ!='boss'){C.stopni(.13);C.otres(.35)}m.stav='hotovo';G.boj.kon=1;G.konV=.9;for(const e of G.foes)if(!e.dead&&e.k!='lihen'){C.kour(e.x,.4,e.z,3,.6,['#3a3028','#1e1a18'],4);if(!C.sim)C.umri(e,R()*6.283,{});e.dead=1}G.foes=G.foes.filter(e=>!e.dead);G.kul=[];G.vlny=[];G.cary=[];G.lah=[];G.pap=[];G.pruhy=[];G.zle=[];G.site=[];for(const c of G.minc)c.sber=1;ruch('mriz');
 for(const g of S.brany)if(g.m==m&&!g.zam){g.zav=0;zav(g,0)}zvuk.klid=true;zvuk.tempo=1;G.mistC=(G.mistC||0)+1;C.fx({k:'kruh',x:G.h.x,z:G.h.z,r0:1,r1:12,t:.5,m:.5,c:'#ffe9b8'});C.vln.zenKonec();C.Q.konec(!G.boj.zas);C.lec(round(G.h.mhp*(m.typ=='boss'?.5:.12*G.mn.klid)))}
// (x,z) => dojde se tam pěšky ode dveří místnosti? Ostrůvek za propastí nebo bazénem se nepočítá.
let dP=null;function odDveri(m){const S=C.S,g=S.plan?C.G.h:m.dv?.flatMap(h=>h.br).find(g=>g.m==m&&!S.plna(g.x/TS|0,g.z/TS|0))||C.G.h,D=S.pole(g.x,g.z,true,dP||(dP=new Int16Array(S.t.length)),S.plan?300:60);return(x,z)=>D[S.i(x/TS|0,z/TS|0)]>=0}
// vrací funkci, která položí tělo (odměnu, truhlu, schody) na volné místo kolem středu místnosti
const polozky=m=>{const G=C.G,S=C.S,jde=odDveri(m),u=[m.x,m.z],klid=(x,z)=>{for(const o of[...S.ob])if(o.typ!='hrob'&&o.hp<1e6&&hypot(o.x-x,o.z-z)<1.6)C.rozbij(o,99)},b=(typ,o={})=>{const q={typ,x:u[0],z:u[1],p:0,m,...o};let g=0;while((C.S.blizko(q.x,q.z).some(p=>hypot(p.x-q.x,p.z-q.z)<p.r+.9)||C.S.dl(q.x/2|0,q.z/2|0)!=1||!jde(q.x,q.z))&&g++<90){const p=misto(m,0,null,1);[q.x,q.z]=p||[m.x,m.z]}klid(q.x,q.z);G.body.push(q);return q};return b};
function hotovoBoj(m){const G=C.G,S=C.S;uklid(m);C.obch.vynos();const u=[m.x,m.z],b=polozky(m);
 if(m.typ=='boss'){G.boss=null;C.ui.boss(G,null);G.bossu=(G.bossu||0)+1;if(!G.den&&!G.zkus)dalsiStrana(G);G.vi=G.patro*6+6;if(G.kde==6){G.konecP=1;G.dalsi=1;G.stav='vitez';G.vit=3;zvuk.hraje=false;for(const o of G.mist)o.zn=1;G.ukol=null;C.ui.hud(G);return}b('odmena',{odm:'trofej',k:G.bossK,x:u[0]});if(G.bud>1)b('odmena',{odm:'posila',x:u[0]-3});if(G.bud>3)b('odmena',{odm:'relikvie',v:1,x:u[0]+3});for(const[odm,o]of C.zv.konec(m,1))b('odmena',{odm,...o,x:u[0]-5.5});G.bud=0;const kam=schody(G);kam.forEach((k,i)=>b('sestup',{kam:k,x:u[0]+(i-(kam.length-1)/2)*7,z:u[1]-3.5}));C.ui.nadpis('Defeated');for(const o of G.mist)o.zn=1}
 else{const s=G.patro+'.'+m.id;if(!m.bez){b('odmena',{odm:m.odm,s:s+'a'});if(m.x2)b('odmena',{odm:m.odm,x:u[0],z:u[1]+2.8,s:s+'c'});if(m.od2)b('odmena',{odm:m.od2,x:u[0]+(m.klic?-2.6:2.6),s:s+'b'})}if(m.klic)b('odmena',{odm:'klic',x:u[0]+2.6});if(G.zmena=='lov'||G.up.mapa&&m.typ=='straz')b('truhla',{x:u[0]-2.6});C.zv.konec(m).forEach(([odm,o],i)=>b('odmena',{odm,...o,x:u[0]-2.6+i*5.2,z:u[1]+2.6}));G.vyc++;if(G.vyc>PECETI&&G.kde!=6){G.bud=min(5,G.vyc-PECETI);C.ui.vzal(`The dead stir. Rewards rise`)}G.vi=min(G.vi+1,G.patro*6+5);C.ui.nadpis('Cleared');if(G.vyc==PECETI&&C.zv.otevreno()){C.ui.oznam?.('budik','The last room is open','Go now and it is still half asleep. Every hall you clear from here wakes the dead and raises what they guard.');G.casy.push({t:3,f:()=>C.ui.hlas?.('sal')})}}
 G.ukol=null;C.ui.mapaK?.();C.ui.hud(G)}
// co se stane, když hrdina dokončí stání v kruhu
function kruh(b){const G=C.G,h=G.h,m=b.m;if(b.typ=='kram'){b.uz=1;b.p=0;ruch('paka');C.obch.otevriKram(b);return true}
 if(b.typ=='udalost'||b.typ=='oltar'&&b.u){b.uz=1;b.p=0;C.obch.otevriUd(b);return true}
 if(b.typ=='zvl'){b.p=0;b.uz=1;ruch('paka');b.f?.(b);return true}
 if(b.typ=='deko')return true;
 if(b.typ=='sestup'){b.pryc=1;dolu(b.kam);return true}
 if(b.typ=='truhla'){b.pryc=1;C.obch.truhlaHned();return true}
 if(b.typ=='odmena'){b.pryc=1;const o=b.odm;C.jiskry(b.x,1.2,b.z,20,ODM[o][3],15);C.svetlo(b.x,1.5,b.z,7,ODM[o][3],.4);ruch('vezmi');
  if(o=='mince')C.hodM(b.x,b.z,round(14+G.vi*2.2));else if(o=='zivot'){C.obch.pridejS('zivot',3);C.lec(round(h.mhp*.45));C.ui.vzal('Rested')}else if(o=='bod'){G.bodN=(G.bodN||0)+3;C.ui.vzal('3 talent points',true)}else if(o=='klic'){G.klice++;ruch('klic');C.ui.vzal('Treasury key',true);C.ui.mapaK?.()}else(G.fronta||(G.fronta=[])).push({typ:o,v:b.v||0,k:b.k,s:b.s||'m'+G.patro+'.'+b.m?.id+o});return true}
 return false}
// kam vedou schody: dva kusy farnosti v další hloubce, z poslední hloubky ven a na pole
function schody(G){const n=G.patro+1;if(n%3||G.hlub)return kusy(n).filter(k=>maKus(k)||G.zkus&&!G.jedny);if(G.dalsi)return[-1];return!G.den&&G.patro==2&&(poleOtevreno()||G.poleZ)?[-1,6]:[-1]}
function dolu(kam){const G=C.G;if(kam>=0)G.kam=kam;if(G.patro%3==2&&!G.dalsi&&!G.hlub&&kam!=6){G.dalsi=1;G.stav='vitez';G.vit=.8;zvuk.hraje=false;return}G.stav='propad';G.pt=.7;ruch('zlomek');C.ui.propad()}
// prasklá zeď padla: chodba za ní se odkryje
function tajna(k,ticho){const G=C.G,S=C.S,h=G.hrany.find(h=>h.zed?.includes(k));if(!h)return;for(const q of h.zed)if(S.t[q]==7){S.t[q]=2;S.data[q*4]=2;S.bourano.add(q)}h.vid=1;const xs=h.k.map(k=>k%92),ys=h.k.map(k=>k/92|0);S.odkryj(h.k,min(...xs),min(...ys),max(...xs),max(...ys));(h.a.typ=='tajna'?h.a:h.b).zn=1;if(ticho)return;ruch('tajna');C.ui.vzal('A hidden passage',true);C.ui.mapaK?.()}
function mapa(t){for(const m of C.G.mist)if(t?m.typ==t:m.typ!='tajna')m.zn=1;C.ui.mapaK?.()}
let tKl=0;
function krok(dw){const G=C.G,h=G.h,S=C.S;if(G.snura&&(G.snT-=dw)<=0){G.snT=G.boj?9:6.5-Math.min(2.5,G.patro*.9);G.snZ=0;if(!G.boj)ruch('zvonecek'+min(3,G.patro))}G.snZ=(G.snZ??9)+dw;G.V.t+=dw;rozsvitPred();const id=S.mist(h.x,h.z),m=m_(id);if(C.pl.jede()){C.pl.krok(dw);if(G.mz)return}else
 if(m&&m!=G.m&&(!G.boj||m==G.mb||m.typ=='tajna')&&h.x>m.x0*TS+.7&&h.x<(m.x1+1)*TS-.7&&h.z>m.y0*TS+.7&&h.z<(m.y1+1)*TS-.7){for(const b of G.body)if(b.uz&&b.m==m)b.uz=1;vstup(m);if(G.mz)return}
 // zamčené mříže
 if(G.up.mapa&&!G.mapO){G.mapO=1;mapa()}
 for(const g of S.brany)if(g.zam&&!g.zkratka&&hypot(g.x-h.x,g.z-h.z)<2.9){if(g.m.typ=='poklad'&&G.klice>0){G.klice--;g.zam=0;zav(g,0);ruch('klic');ruch('mriz');C.ui.vzal('Treasury unlocked');C.ui.mapaK?.()}else if(g.m.typ=='boss'&&C.zv.otevreno()){g.zam=0;zav(g,0);ruch('mriz');C.otres(.6)}else if(!(tKl>G.t)){tKl=G.t+3;C.ui.vzal(g.m.typ=='poklad'?'Locked. The guardian holds the key':C.zv.proc())}}
 C.ve.krok(dw);if(C.pl.souboj(dw))return;
 if(G.boj&&!G.boj.kon){if(G.boj.vl)return;const M=G.mb;nasad(M,dw);let hot;if(G.V.boss){hot=!G.boss||G.boss.dead;if(hot&&G.kde==6&&G.bossK=='opat')hot=vstane(M,dw)}else if(G.ukol?.typ=='vycisti'){const zb=G.foes.filter(e=>!e.klam&&e.k!='lihen').length,b=M.b,sp=b.H<=0&&b.T<3;G.ukol.p=max(0,min(1,1-(max(0,b.H)+zb)/max(8,(27+11*tlak_(G.vi)))));G.ukol.zb=zb;hot=(b.H<=.5)&&b.kolo>1&&!zb}else hot=C.uk.krok(dw);if(hot)hotovoBoj(M)}
 else if(G.boj?.kon&&(G.konV-=dw)<=0){G.boj=null;G.zmena=null;slozMn(G);C.beh?.();if(G.zlC)G.zl=0;C.obch.fronta()}
 else if(!G.boj&&!G.mz&&(G.urov>0||G.truhly.length||G.fronta?.length)&&!(G.minc.some(c=>c.sber))&&(G.fr=(G.fr||0)+dw)>.45){G.fr=0;C.obch.fronta()}}
// pole: po pádu opata se hrob otevře a za chvíli vstane Smrt. Vrací, jestli souboj skončil.
function vstane(m,dw){const G=C.G;if(!G.smT){G.smT=2.5;G.boss=null;C.ui.boss(G,null);for(const e of G.foes)if(!e.dead){C.kour(e.x,.5,e.z,6,.7,['#3a3028','#c8b48a'],4);e.dead=1}G.kul=[];G.vlny=[];G.cary=[];G.lah=[];G.pruhy=[];G.pap=[];ruch('umir');C.otres(1.2);C.ui.vzal('The grave is open',true);C.lec(round(G.h.mhp*.45));return false}if((G.smT-=dw)>0){if(R()<dw*14)C.kour(m.x+R()*3-1.5,.3,m.z+R()*3-1.5,2,.8,['#dfe8f4','#8a98b0'],3);return false}
 G.bossK='prvni';G.bossi?.push('prvni');G.smT=0;const h=G.h,q=hypot(m.x-h.x,m.z-h.z)>4?[m.x,m.z]:misto(m,7);G.boss=C.vyvolej('prvni',q[0],q[1],1.4);ruch('boss');C.ui.boss(G,...OSOBY.prvni);return false}
const kamJde=b=>{const G=C.G,k=b.kam;if(b.n){C.ui.epitaf?.(b.n,b.t||'');return}C.ui.epitaf?.(k<0?'Out':KUSY[k][0],k<0?'Morning is close.':KUSY[k][1])};
return{zacniBoj,zapisOs,osad,odkryj,zav,krok,kruh,kamJde,schody,tajna,mapa,dolu,misto,vstup,strazce,odDveri,uklid,polozky,provazek,odkryj,zav,otevreno:()=>C.zv.otevreno(),PECETI}}
