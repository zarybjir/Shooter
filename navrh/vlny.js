// Vlny: složení, nasazování nepřátel, místa zájmu na mapě, dočasná posílení a žeň (série zabití).
import{mira,abs,sin,cos,atan2,hypot,PI,min,max,R,floor,round,cl,los,D,mich,vaha}from'./pomoc.js';import{ruch,zvuk}from'./zvuk.js';import{E}from'./nepratele.js';
// h = horda (váhy slabých druhů), t = těžší nepřátelé; první v seznamu patra jde vždy první
export const VLNY=[[
{n:'Fresh graves',h:{drobek:1},t:{kostra:1}},{n:'The pack',h:{krysa:2,drobek:1},t:{pes:3,kostra:1}},{n:'Archery',h:{drobek:3,netopyr:1},t:{strel:3,kostra:1}},{n:'Belfry',h:{netopyr:3,drobek:1},t:{zvonik:2,strel:1}},{n:'Bloaters',h:{nafouk:2,drobek:3},t:{kostra:2,pes:1}},{n:'Cobwebs',h:{krysa:2,drobek:2},t:{pavouk:2,kostra:1}},{n:'Slaughterhouse',h:{drobek:3,nafouk:1},t:{reznik:1,kostra:2}}],[
{n:'Rat stream',h:{krysa:5,drobek:1},t:{plivac:2,pes:1}},{n:'Plague',h:{drobek:3,nafouk:2},t:{doktor:2,kostra:2}},{n:'Wraiths',h:{netopyr:3,drobek:2},t:{duch:3}},{n:'Bearers',h:{drobek:3,krysa:1},t:{rakvar:2,strel:2}},{n:'Incantation',h:{drobek:3,nafouk:1},t:{mnich:2,kostra:3}},{n:'Rain of fire',h:{lebka:1,netopyr:2,drobek:1},t:{plivac:2,strel:2}},{n:'Lair',h:{krysa:2,netopyr:2},t:{pavouk:3,zvonik:1}}],[
{n:'Widows',h:{netopyr:2,drobek:3},t:{vdova:3,kostra:1}},{n:'Cavalry',h:{krysa:4,drobek:1},t:{jezdec:2,pes:2}},{n:'Pipe organ',h:{drobek:3,nafouk:1},t:{varhanik:2,duch:2}},{n:'Massacre',h:{nafouk:3,drobek:3},t:{reznik:3,kostra:2}},{n:'Last mass',h:{drobek:3,lebka:1},t:{mnich:2,zvonik:2,rakvar:1}},{n:'Quarantine',h:{nafouk:2,krysa:2},t:{doktor:3,plivac:2}},{n:'All at once',h:{drobek:2,krysa:1,netopyr:1,nafouk:1},t:{vdova:1,reznik:1,duch:1,doktor:1,rakvar:1,strel:1}}]];
export const NAV=5,BOSS=['brez','bvdo','kat'];
const LIM={reznik:1,vdova:2,doktor:2,strel:3,mnich:1,plivac:2,zvonik:1,duch:2,jezdec:1,pavouk:2,varhanik:1,rakvar:1};
// místa zájmu: [název, doba stání v kruhu, poloměr, barva]
export const MISTA={truhla:['Chest',1.1,2.3,'#d8a848'],oltar:['Blood altar',2,2.7,'#c04850'],hrobka:['Guardian’s tomb',1.8,2.7,'#d08040'],kruh:['Ritual circle',9,3.6,'#9a6ab8'],studna:['Well',1.8,3.4,'#7aa8c0']};
export const MOC={zbesil:['Frenzy','#ffd24a'],bomba:['Explosion','#ff7a1a'],led:['Frost','#9fe8ff'],magnet:['Magnet','#a88ac0'],stit:['Shield','#ffe9b8'],srdce:['Health','#ff3a5a']};
export const ZEN=[12,30,60,110,180];
export function vlny(C){
const strop=C.strop=()=>min(80,round((26+2.9*C.G.vi)*C.G.ob.n)),delka=v=>min(56,28+v*2.6);
// složení pater se losuje při startu běhu
function rozpis(){return VLNY.map(l=>[l[0],...mich(l.slice(1)).slice(0,NAV-1)])}
const popis=()=>{const G=C.G,b=G.vp>=NAV;return b?{n:E[BOSS[G.patro%3]].n,boss:1,k:[BOSS[G.patro%3]]}:{...G.rozpis[G.patro%3][G.vp],k:Object.keys({...G.rozpis[G.patro%3][G.vp].h,...G.rozpis[G.patro%3][G.vp].t})}};
function zacni(){const G=C.G,P=popis(),V=G.V={n:P.n,boss:P.boss,h:P.h,tt:P.t,t:0,bH:2,bT:0,ko:0,pu:1.2,tr:.4,el:0,smer:R()*6.283};V.d=V.boss?1e9:delka(G.vi);G.boj={zas:0};G.stav='hra';G.vlC=V.d;G.konV=0;zvuk.klid=false;zvuk.hraje=true;zvuk.tempo=1+min(.14,G.vi*.008);for(const w of G.h.zbr){w.nab=w.s.nab;w.pre=0}G.h.sn=C.smax();G.h.inv=1.2;ruch('mriz');
 if(V.boss){const q=kraj(9,11);G.boss=C.nepr(BOSS[G.patro%3],q[0],q[1],1.3);ruch('boss');zvuk.tempo=1.08;C.ui.boss(G,E[G.boss.k].n)}else C.ui.nadpis(V.n);
 truhly(1+(G.up.mapa?1:0));if(!V.boss&&G.vi>=2&&R()<.75)V.el=V.d*(.35+R()*.3);C.Q.boj();C.ui.hud(G)}
// místo na kraji obrazu, odkud nepřátelé přicházejí
function kraj(a=15.5,b=20){const G=C.G,S=C.S,h=G.h;for(let i=0;i<40;i++){const u=G.V&&R()<.5?G.V.smer+(R()-.5)*1.7:R()*6.283,l=a+R()*(b-a)-(i>24?6:0),x=h.x+sin(u)*l,z=h.z+cos(u)*l*.78;if(S.dl(x/2|0,z/2|0)==1&&S.dosah(x,z)&&!S.blizko(x,z).some(o=>hypot(o.x-x,o.z-z)<o.r+.8))return[x,z]}return C.misto(7,14)}
const skupina=(k,n,x,z,sn)=>{const S=C.S;for(let i=0;i<n;i++){let a=x,b=z;for(let g=0;g<6;g++){const u=R()*6.283,l=Math.sqrt(R())*(1+n*.17);a=x+sin(u)*l;b=z+cos(u)*l;if(S.dl(a/2|0,b/2|0)==1&&S.dosah(a,b))break;a=x;b=z}C.nepr(k,a,b,sn+R()*.35)}};
function nasad(dt){const G=C.G,V=G.V,vi=G.vi,zive=G.foes.length,st=strop()*(V.boss?.28:1);V.t+=dt;const cil=st*(V.boss?.8:.45+.5*min(1,V.t/V.d)),q=V.boss?.34:.75+1.9*max(0,1-zive/cil),t=(2.6+.5*vi+.02*vi*vi)*q*G.ob.n;V.bH+=t*.66*dt;if(!V.boss)V.bT+=t*.62*dt;
 const H=V.boss?{drobek:3,netopyr:1,krysa:1}:V.h;
 // jednotlivci přicházejí průběžně, větší část hordy v nárazech z jednoho směru
 if((V.tr-=dt)<=0&&zive<st&&V.bH>1){V.tr=.55+R()*.7;const k=vaha(H),p=kraj();C.nepr(k,...p,.55);V.bH-=E[k].c}
 if((V.pu-=dt)<=0){V.pu=6.5+R()*2.5-min(2,vi*.12);V.smer=R()*6.283;const k=vaha(H),n=min(floor(V.bH*.85/E[k].c),floor(st-zive),6+floor(vi*.9));if(n>1){const p=kraj(R()<.4?9:15,R()<.4?13:19);skupina(k,n,...p,.75);V.bH-=n*E[k].c;ruch('hrob')}}
 if(!V.boss){const pt={};let nt=0;for(const e of G.foes)if(!e.mala){pt[e.k]=(pt[e.k]||0)+1;nt++}if(!V.dal)V.dal=vaha(V.tt);if(V.bT>=E[V.dal].c){if((pt[V.dal]||0)<(LIM[V.dal]||5)+floor(vi/6)&&nt<3+vi*.5&&zive<st+4){V.bT-=E[V.dal].c;C.nepr(V.dal,...kraj(12,18),.8)}V.dal=null}
  if(V.el&&V.t>V.el){V.el=0;const k=vaha(V.tt);C.nepr(k,...kraj(10,14),1,{elit:1});ruch('boss')}}
 // kdo zůstal daleko, přijde z jiné strany
 for(const e of G.foes)if(!e.boss&&e.k!='lihen'&&!e.straz&&e.sn<=0&&D(e,G.h)>31){const p=kraj();e.x=p[0];e.z=p[1];e.sn=e.sn0=.5;e.st='jde';e.t=.4;e.vx=e.vz=e.kx=e.kz=0}}
function konec(){const G=C.G,V=G.V;C.lec(round(G.h.mhp*.4));G.boj.kon=1;G.konV=V.boss?2.1:1.35;G.kul=[];G.vlny=[];G.lah=[];G.pap=[];G.pruhy=[];G.zle=[];G.site=[];for(const e of G.foes)if(!e.dead&&e.k!='lihen'){C.kour(e.x,.4,e.z,3,.6,['#3a3028','#1e1a18'],4);if(!C.sim)C.umri(e,Math.random()*6.283,{});e.dead=1}G.foes=G.foes.filter(e=>!e.dead);for(const c of G.minc)c.sber=1;zvuk.klid=true;zvuk.tempo=1;ruch('mriz');C.fx({k:'kruh',x:G.h.x,z:G.h.z,r0:1,r1:12,t:.5,m:.5,c:'#ffe9b8'});C.ui.nadpis(V.boss?'Defeated':'Wave survived');zenKonec();C.Q.konec(!G.boj.zas)}
// ---------- místa zájmu ----------
function osad(){const G=C.G,S=C.S,p=G.patro%3;G.body=[];G.volna=[...S.K.mista];const dej=(typ,o={})=>{const m=G.volna.pop();if(!m)return;const b={typ,x:m.x,z:m.z,p:0,...o};G.body.push(b);const r=typ=='oltar'?'oltar':typ=='hrobka'?'sarkofag':typ=='studna'?'fontana':null;if(r)S.rek({id:0},m.x,m.z,r);return b};dej('studna');dej('oltar');dej('oltar');dej('hrobka');dej('hrobka');dej('kruh');dej('kruh');for(let i=0;i<2+(p>0);i++){const m=G.volna.pop();if(m)C.nepr('lihen',m.x,m.z,0,{sn:0,a:0})}}
function truhly(n){const G=C.G,l=G.volna.filter(m=>hypot(m.x-G.h.x,m.z-G.h.z)>13&&!G.body.some(b=>b.typ=='truhla'&&b.x==m.x&&b.z==m.z));mich(l);for(let i=0;i<n&&l.length&&G.body.filter(b=>b.typ=='truhla').length<6;i++){const m=l.pop();G.body.push({typ:'truhla',x:m.x,z:m.z,p:0,f:R()*6})}}
function mista(dt){const G=C.G,h=G.h;for(const b of G.body){const M=MISTA[b.typ],u=D(b,h)<M[2]&&h.hp>0&&G.boj&&!G.boj.kon;if(u){const p=b.p;b.p+=dt/M[1];if(floor(p*5)<floor(b.p*5))ruch('mince');if(b.p>=1)hotovo(b)}else if(b.typ!='kruh')b.p=max(0,b.p-dt*.8);b.uv=u}G.body=G.body.filter(b=>!b.pryc)}
function hotovo(b){const G=C.G,h=G.h;b.pryc=1;C.jiskry(b.x,1.2,b.z,26,MISTA[b.typ][3],18);C.svetlo(b.x,1.5,b.z,9,MISTA[b.typ][3],.4);C.stopni(.04);C.otres(.5);
 if(b.typ=='truhla'){G.truhly.push(1);ruch('rakev');C.ui.vzal('Chest, opens after the wave')}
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
function korist(e,c){const G=C.G,V=G.V,pl=18+5.5*G.vi,k=V.boss?.35:V.ko<pl?1:pl/V.ko,x=c*.75*k,hod=(o)=>{const a=R()*6.283,v=1+R()*3;G.minc.push({x:e.x,z:e.z,y:1,vx:cos(a)*v,vz:sin(a)*v,vy:4+R()*3,t:0,n:0,x_:0,...o})};V.ko+=x;const n=floor(x)+(R()<x%1?1:0);if(n)hod({x_:n});const m=c*.2*k*(1+.3*(G.up.dan||0))*(G.up.kyvadlo?1.5:1);if(R()<m)hod({n:max(1,round(m))})}
function padne(e){const G=C.G;if(G.V?.boss&&e.mala&&R()<.5)return;const l=1+C.stat('stesti')/100;if(R()<(e.mala?.009:.035)*l*(1+1.2*(1-G.h.hp/G.h.mhp))*(G.up.pust?0:1))G.veci.push({typ:'moc',k:'srdce',x:e.x,z:e.z,y:.45,f:R()*6,t:16});else if(!(G.mocT>G.t)&&R()<.012*l){G.mocT=G.t+9;G.veci.push({typ:'moc',k:los(['zbesil','bomba','led','magnet','stit']),x:e.x,z:e.z,y:.45,f:R()*6,t:14})}}
// kdo stojí na místě, po tom ze země sáhnou ruce; čím déle stojí, tím častěji
function stani(dw){const G=C.G,h=G.h,m=G.stM||(G.stM={x:h.x,z:h.z,t:0,p:0});if(hypot(h.x-m.x,h.z-m.z)>1.6){m.x=h.x;m.z=h.z;m.t=0;m.n=0;return}m.t+=dw;if(m.t>2.6){m.n=(m.n||0)+1;m.t=min(2,.9+m.n*.25);G.lah.push({typ:'ruce',x:h.x,z:h.z,t:.85,m:.85,r:1.25});ruch('hrob')}}
function krok(dw){const G=C.G,h=G.h;if(G.kombT>0&&(G.kombT-=dw)<=0)zenKonec();if(!G.boj)return;
 if(G.boj.kon){G.konV-=dw;return}
 G.vlC-=dw;nasad(dw);mista(dw);stani(dw);for(const v of G.veci){v.t-=dw;if(D(v,h)<1.5){v.pr=1;moc(v.k)}else if(v.t<=0)v.pr=1}G.veci=G.veci.filter(v=>!v.pr);
 if(G.V.boss?G.boss?.dead||!G.boss:G.vlC<=0)konec()}
return{rozpis,popis,zacni,konec,osad,krok,korist,zenPlus,zenKonec,padne,moc,kraj}}
