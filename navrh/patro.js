// Zvláštnost patra: každé patro kobky má jednu, je vidět na mapě a mění cestu. Zavěšuje se do sestup.js (osad, začátek a konec souboje, krok) a do mapa.js.
// Kruhy na zemi jsou těla G.body s typ:'zvl': f = co udělají, n a t = jméno a věta při vstupu, c = barva, mod = model, ik = ikona na mapě, bot = jak rád tam jde zkušební hráč.
import{D,los,mich,R,hypot,min,max,round,sin,cos,PI}from'./pomoc.js';import{ruch}from'./zvuk.js';import{Kus,Dil}from'./jadro.js';import{OSOBY}from'./farnost.js';import{VOLNO}from'./sine2.js';
export const ZVL={
tunel:['The Old Tunnel','Two graves on this floor are the two ends of one passage.','schody','#8fd8c0'],
zvonice:['The Floor Bell','Ring it and the last room opens at once. What sleeps there wakes angry and guards more.','ep_zvonik','#e6c890'],
zaplava:['Rising Water','Every second hall you clear, the water takes one more. Marked halls go first.','m_studna','#7ac0e0'],
tma:['No Candles','The map does not say what a hall holds. Every hall holds one thing more.','oko_p','#b8b0d0'],
pruvod:['The Procession','Something walks from hall to hall with a relic. Meet it where the arrow points.','m_straz','#ffb070'],
peceti:['Two Seals','Two marked halls keep the last door shut. The others are up to you.','zamek','#e0b8ff'],
vyhled:['The Overlook','One hall looks down on the last room. Something heavy hangs over it.','r_dalek','#a8c8e8']};
const T2=2*PI;
export function zvlastnosti(C){
const S=C.S,dil=(n,f,p)=>{const k=new Kus;f(k);S.d[n]=new Dil(S.sc,k.hotovo(),p,{stavba:1})};
// hrob, ze kterého čouhá žebřík
dil('tunelO',k=>{k.mat('kamen');for(const[x,z,a,b]of[[0,-1.25,1.0,.14],[0,1.25,1.0,.14],[-.9,0,.14,1.2],[.9,0,.14,1.2]])k.q('#77736c',[x,.13,z],[a,.13,b]);k.kv('#060506',[0,.045,0],[.8,.012,1.14]);k.kv('#14100e',[0,.05,-.75],[.78,.012,.3]);k.mat('drevo');for(const s of[-1,1])k.q('#8a6a48',[s*.3,.75,-.55],[.05,1.05,.05],[-.28,0,0]);for(let i=0;i<5;i++)k.c('#7a5a3c',.032,.032,.6,[0,.2+i*.36,-.4-.103*i],[0,0,PI/2],0,0,6);k.mat('kamen');for(let i=0;i<7;i++)k.r('#4a3c2e',[sin(i*2.1)*1.25,.06,cos(i*2.1)*1.5],[.2,.12,.2],0,0,0,1,.3)},4);
// zvon na stojanu, patří k patru
dil('zvonPa',k=>{k.mat('drevo');for(const s of[-1,1]){k.q('#5e442e',[s*1.0,1.5,0],[.1,1.5,.1],[0,0,s*.09]);k.q('#4a3424',[s*1.1,.09,0],[.14,.09,.75])}k.q('#6a4c32',[0,2.95,0],[1.15,.13,.15]);k.mat('kov');k.o('#a8843c',[[0,1.15],[.16,1.12],[.3,.98],[.34,.62],[.42,.28],[.62,.04],[.6,0],[.5,.02],[.3,.3],[.24,.8],[0,1.0]],[0,1.6,0],0,1,.85,0,22);k.t('#c8a858',.45,.03,[0,1.88,0],[PI/2,0,0],T2,.9,0,24);k.c('#4a4038',.03,.03,.55,[0,1.75,0],0,.6,0,6);k.b('#4a4038',[0,1.5,0],.1,0,.6);k.mat('latka').h('#c8b890',[[0,1.45,0],[.05,1.0,.06],[0,.55,.0]],.022,.022,0,0,6,5)},2);
// naviják se závažím u zábradlí
dil('vyhledO',k=>{k.mat('kamen');k.q('#77736c',[0,.1,0],[1.3,.1,1.0]);for(let i=0;i<5;i++)k.o('#8c8880',[[.12,0],[.07,.15],[.11,.45],[.07,.75],[.12,.86]],[-1.1+i*.55,.2,-.8],0,1,0,0,8);k.q('#8c8880',[0,1.14,-.8],[1.28,.08,.14]);k.mat('drevo');for(const s of[-1,1])k.q('#5e442e',[s*.55,.85,.15],[.08,.68,.12]);k.mat('drevo').c('#7a5a3c',.24,.24,.9,[0,1.15,.15],[0,0,PI/2],0,0,12);k.mat('latka');for(let i=0;i<7;i++)k.t('#c8b890',.25,.04,[-.33+i*.11,1.15,.15],[0,PI/2,0],T2,0,0,14);k.h('#c8b890',[[0,1.38,.05],[0,1.9,-.9],[0,2.0,-1.5]],.035,.035,0,0,6,5);k.mat('kov');k.t('#8a5a34',.42,.045,[.72,1.15,.15],[0,PI/2,0],T2,.7,0,18);for(let i=0;i<4;i++)k.c('#8a5a34',.025,.025,.84,[.72,1.15,.15],[i*PI/4,0,0],.7,0,5)},2);
const G_=()=>C.G,K=()=>C.kob;
// kruh na volném místě místnosti, dál od jejího středu (tam leží odměny)
const kruh=(m,o,r=1.7)=>{let q=null;const jde=K().odDveri(m);for(let i=0;i<30;i++){const p=K().misto(m,5,{x:m.x,z:m.z},r);if(!p||!jde(...p)||S.zar.some(v=>S.mist(v.x??-9,v.z??-9)==m.id&&(VOLNO[v.typ]?.(v,p[0],p[1])||hypot(v.x-p[0],v.z-p[1])<3)))continue;if(G_().body.some(b=>hypot(b.x-p[0],b.z-p[1])<5)||G_().jamy.some(b=>hypot(b.x-p[0],b.z-p[1])<4))continue;q=p;break}if(!q)q=K().misto(m,3,{x:m.x,z:m.z},1.2)||[m.x+3.5,m.z];const b={typ:'zvl',x:q[0],z:q[1],p:0,m,...o};G_().body.push(b);return b};
const boje=()=>G_().mist.filter(m=>m.typ=='boj'),soused=m=>m.dv.filter(h=>!h.tajna).map(h=>h.a==m?h.b:h.a);
const vlajka=()=>G_().zv||{};
// ---------- rozmístění ----------
function osad(){const G=G_();G.zv=null;if(G.kde==6||G.vedl||S.plan)return;/* souvislé patro má vlastní koncept (planHra.js) */const B=boje(),bo=G.mist.find(m=>m.typ=='boss'),s=G.mist[0],moz=Object.keys(ZVL).filter(k=>!(G.zvB||(G.zvB=[])).includes(k)&&!(k=='zaplava'&&B.length<5)&&!(k=='zvonice'&&G.patro<1));let typ=window.ZVL_||los(moz.length?moz:Object.keys(ZVL));G.zvB.push(typ);if(G.zvB.length>5)G.zvB.shift();const z=G.zv={typ};
 if(typ=='tunel'){const l=B.slice().sort((a,b)=>a.dal-b.dal),a=l[0],b=l[l.length-1],jdi=(z,c)=>()=>prejdi(c);z.a=a;z.b=b;const o={n:'The Old Tunnel',t:'It comes out on the far side of the floor.',c:ZVL.tunel[3],mod:'tunelO',ik:'schody',vic:1,bot:.35};const q=kruh(a,{...o}),w=kruh(b,{...o});q.f=jdi(q,w);w.f=jdi(w,q);a.zn=b.zn=1;z.kon=[q,w]}
 else if(typ=='zvonice'){const m=soused(s).find(m=>m.typ=='boj')||B.slice().sort((a,b)=>a.dal-b.dal)[0];m.zn=1;z.b=kruh(m,{n:'The Floor Bell',t:'One pull opens the last room. It will not be asleep any more.',c:ZVL.zvonice[3],mod:'zvonPa',ik:'ep_zvonik',bot:.3,f:zvon})}
 else if(typ=='zaplava'){z.l=poradi();znac()}
 else if(typ=='pruvod'){const l=B.filter(m=>m.dal>1);z.m=los(l.length?l:B);z.m.zn=1;kam()}
 else if(typ=='peceti'){const l=B.slice().sort((a,b)=>b.dal-a.dal),a=l[0],b=l.slice(1).sort((p,q)=>hypot(q.x-a.x,q.z-a.z)-hypot(p.x-a.x,p.z-a.z))[0];z.l=[a,b];for(const m of z.l){m.pec=1;m.zn=1}}
 else if(typ=='vyhled'){const l=soused(bo).filter(m=>m.typ!='poklad'),m=l.find(m=>m.typ=='boj')||l[0]||B[0];m.zn=bo.zn=1;z.b=kruh(m,{n:'The Overlook',t:'A winch, a rope, and the last room underneath.',c:ZVL.vyhled[3],mod:'vyhledO',ik:'r_dalek',bot:1,f:shod})}
 C.ui.mapaK?.();if(!C.sim)G.casy.push({t:4.6,f:()=>C.ui.oznam?.(ZVL[typ][2],ZVL[typ][0],ZVL[typ][1])})}
// ---------- průchod jinam na patře ----------
function prejdi(b){const G=G_(),h=G.h;ruch('hrob');ruch('zlomek');C.kour(h.x,.5,h.z,14,1,['#4a3c2e','#3a3028'],6);h.x=b.x;h.z=b.z+1.9;if(S.pev(h.x,h.z)||S.srazka(h,.38,0,1)==1)S.srazka(h,.38);h.vx=h.vz=0;h.sk=0;h.kop=null;h.inv=max(h.inv,.8);b.uz=1;for(const q of G.zv?.kon||[])q.by=1;C.skok=1;h.bx=h.x;h.bz2=h.z;S.pole(h.x,h.z,1);C.kour(b.x,.5,b.z,14,1,['#4a3c2e','#3a3028'],6);C.ui.propad();K().vstup(b.m)}
function zvon(b){const G=G_();b.pryc=1;G.zv.zvon=1;G.body.push({...b,pryc:0,typ:'deko',f:0});ruch('zvon');ruch('boss');C.otres(1.2);C.tlak(b.x,1.6,b.z,1.4);C.fx({k:'kruh',x:b.x,z:b.z,r0:1,r1:16,t:.9,m:.9,c:'#e6c890'});const bo=G.mist.find(m=>m.typ=='boss');bo.zn=1;C.ui.vzal('The last room is open',true);C.ui.mapaK?.()}
function shod(b){const G=G_();b.pryc=1;G.zv.shoz=1;G.body.push({...b,pryc:0,typ:'deko',f:0});ruch('retez');ruch('pad');C.otres(1.4);G.casy.push({t:.7,f:()=>{ruch('vybuch');ruch('boss');C.otres(1.6);C.ui.vzal('The weight fell on it',true);const o=OSOBY[G.bossK];if(o)C.ui.epitaf?.(o[0],'It will start the fight hurt.')}})}
// ---------- zátopa ----------
// pořadí zátopy: nejjižnější síně první, vždy zbudou tři ke splnění dveří
const poradi=()=>boje().filter(m=>m.stav=='nova'&&!m.pec).sort((a,b)=>b.z-a.z);
function znac(){const G=G_(),z=G.zv;for(const m of G.mist)m.vodaN=0;const nove=boje().filter(m=>m.stav=='nova').length,mez=max(0,K().PECETI-G.vyc),m=z.l.find(m=>m.stav=='nova'&&m!=G.m);if(m&&nove-1>=mez+(G.mist.some(q=>q.stav=='nova'&&(q.typ=='straz'||q.typ=='ukol'))?-1:0)){m.vodaN=1;m.zn=1}}
function zatop(){const G=G_(),m=G.mist.find(m=>m.vodaN);if(!m||m==G.m){znac();return}m.stav='klid';m.utop=1;m.vodaN=0;m.n='Flooded hall';for(const o of G.body)if(o.m==m&&o.typ!='zvl')o.pryc=1;ruch('voda');C.ui.vzal('The water took a hall',true);znac();C.ui.mapaK?.()}
// ---------- průvod ----------
function kam(){const G=G_(),z=G.zv;const l=soused(z.m).filter(m=>BOJ_.has(m.typ)&&m!=z.od);z.dal=los(l.length?l:soused(z.m).filter(m=>BOJ_.has(m.typ)))||z.m}
const BOJ_=new Set(['boj','ukol','straz']);
function posun(){const G=G_(),z=G.zv;if(z.hot)return;let n=z.dal;if(n==G.m){z.od=null;const l=soused(z.m).filter(m=>BOJ_.has(m.typ)&&m!=G.m);if(!l.length)return;n=los(l)}z.od=z.m;z.m=n;n.zn=1;if(n.stav=='hotovo'||n.stav=='klid'&&!n.utop){n.stav='nova';n.pru=1;n.uk=null}kam();ruch('zvonecek2');C.ui.mapaK?.()}
// ---------- háčky ze sestupu ----------
// je poslední místnost otevřená?
const otevreno=()=>{if(C.pl?.jede())return C.pl.otevreno();const G=G_(),z=vlajka();return z.zvon||!G.mist.some(m=>m.stav=='nova'&&m.typ!='boss')||(z.typ=='peceti'?z.l.every(m=>m.stav!='nova'&&m.stav!='boj'):G.vyc>=K().PECETI)};
const proc=()=>{if(C.pl?.jede())return C.pl.proc();const G=G_(),z=vlajka();if(z.typ=='peceti'){const n=z.l.filter(m=>m.stav=='nova').length;return`Sealed. ${n} marked ${n==1?'hall keeps':'halls keep'} it shut`}const n=K().PECETI-G.vyc;return`Sealed. Clear ${n} more ${n==1?'hall':'halls'}`};
function zacatek(m){const G=G_(),z=vlajka();if(z.typ=='pruvod'&&!z.hot&&z.m==m){z.hot=m;const e=K().strazce(m);if(m.pru){m.b.H*=.35;m.b.T*=.4}if(!C.sim)G.casy.push({t:.5,f:()=>C.ui.vzal('The procession is here',true)});e.pru=1}
 if(m.typ=='boss'&&G.boss){const l=[G.boss,G.boss.druh].filter(Boolean);if(z.shoz)for(const e of l)e.hp=max(1,e.hp*.8);if(z.zvon)for(const e of l){e.hp=e.max*=1.22}}}
// další odměny po vyčištění: [druh, doplňky]
function konec(m,boss){const G=G_(),z=vlajka(),o=[];if(boss){if(z.zvon)o.push(['relikvie',{v:1}]);return o}
 if(z.typ=='tma')o.push([m.odm=='mince'||m.od2=='mince'?'bod':'mince',{}]);if(z.hot==m&&!z.vzato){z.vzato=1;o.push(['relikvie',{}])}
 if(m.pec&&z.typ=='peceti'){m.pec=2;const n=z.l.filter(q=>q.pec==1).length;G.casy.push({t:1.3,f:()=>{ruch('tajna');C.ui.vzal(n?'One seal is broken':'Both seals are broken',true)}})}
 if(z.typ=='pruvod'&&!z.hot)G.casy.push({t:1.6,f:posun});if(z.typ=='zaplava'&&(z.n=(z.n||0)+1)%2==0)G.casy.push({t:1.6,f:zatop});return o}
// ---------- kreslení ----------
function kresliB(b,sv,zare,X,c0){const c=b.c||'#a9ecc2';if(b.mod&&S.d[b.mod])S.d[b.mod].dej(b.x,0,b.z,b.v||1,0,b.ry||0,0);if(b.typ=='deko')return;for(let i=0;i<5;i++){const u=(i*.41+c0*.24)%1;zare.dej(b.x+sin(i*2.4)*1.0,.2+u*1.9,b.z+cos(i*2.4)*.8,.16*(1-u),i,14,c,.7*(1-u),1)}}
// pečeť na zemi síně, kterou musí hráč vyčistit
function kresli(X,sv,na,c0){const G=G_(),z=vlajka();if(z.typ=='peceti')for(const m of z.l)if(m.vid&&m.pec==1&&na(m.x,m.z,4)){for(const r of[2.4,1.75])X.kruh.dej(m.x,.04,m.z,r,1,r,0,0,0,'#e0b8ff',.4+.12*sin(c0*2));for(let i=0;i<4;i++){const a=i*PI/4+c0*.1;X.pip.dej(m.x,.035,m.z,.06,1,1.7,0,a,0,'#e0b8ff',.34)}sv.dej(m.x,m.z,5,'#c8a0f0',.5)}}
// mapa: po místnostech; x = plátno, X a Y převádějí dlaždice
function mapa(x,X,Y,s,ikona,velka){const G=G_(),z=vlajka(),I=(k,a,b,v,c)=>ikona(x,k,X(a),Y(b),s*v*(velka?1:1.2),c),st=m=>[m.x/2,m.z/2],cara=(a,b,c,d=[s*1.1,s*.9],w=.55)=>{x.save();x.strokeStyle='#0a0807';x.lineWidth=s*(w+.5);x.setLineDash(d);x.beginPath();x.moveTo(X(a[0]),Y(a[1]));x.lineTo(X(b[0]),Y(b[1]));x.stroke();x.strokeStyle=c;x.lineWidth=s*w;x.stroke();x.restore()};
 if(z.kon){const[a,b]=z.kon;cara([a.x/2,a.z/2],[b.x/2,b.z/2],ZVL.tunel[3])}
 for(const b of G.body)if(b.ik&&(b.m.zn||b.m.vid))I(b.ik,b.x/2,b.z/2,4.6,b.typ=='deko'?'#6a5d49':b.c);
 for(const m of G.mist||[]){if(m.utop||m.vodaN){x.save();x.globalAlpha=m.utop?.62:.34;x.fillStyle='#3a8ab0';const v=m.utop?1:.4;x.fillRect(X(m.x0),Y(m.y0+m.h*(1-v)),m.w*s,m.h*s*v);x.restore();I('m_studna',m.x1-1.4,m.y0+2.2,4.2,'#9fdcf4')}if(m.pec&&z.typ=='peceti')I(m.pec==2?'odemceno':'zamek',m.x1-1.4,m.y0+2.2,4.6,m.pec==2?'#7a6a88':'#e0b8ff')}
 if(z.typ=='pruvod'&&!z.hot&&z.m){const a=st(z.m),b=st(z.dal);if(z.dal!=z.m){const l=hypot(b[0]-a[0],b[1]-a[1])||1,u=[(b[0]-a[0])/l,(b[1]-a[1])/l],p=[a[0]+u[0]*4,a[1]+u[1]*4],q=[b[0]-u[0]*5,b[1]-u[1]*5];cara(p,q,'#ffb070',[],.5);x.fillStyle='#ffb070';x.beginPath();x.moveTo(X(q[0]+u[0]*2),Y(q[1]+u[1]*2));x.lineTo(X(q[0]-u[1]*1.5),Y(q[1]+u[0]*1.5));x.lineTo(X(q[0]+u[1]*1.5),Y(q[1]-u[0]*1.5));x.fill()}I('m_straz',a[0]+4.5,a[1]-3.5,5,'#ffb070')}}
// skryté odměny na mapě
const skryto=()=>vlajka().typ=='tma';
return{osad,otevreno,proc,zacatek,konec,kresliB,kresli,mapa,skryto,kruh,prejdi,ZVL}}
