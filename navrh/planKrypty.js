// Krypty: hřbitov kolem mauzolea se zvonicí. Půdorys vymýšlí generator.js pokaždé znovu, tady je styl: která místa na hřbitově bývají, co v nich stojí a čím se oddělují.
// Úkol patra: rozeznít tři hrobní zvonky (úder lopatou), hrobka odpoví zvonem a otevře se.
import{rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';import{rozloz}from'./generator.js';import{PRAVIDLA,rozpis,over}from'./pravidlaPatra.js';import{dejTajemstvi}from'./tajnostiPlan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math,MW=92;
// témata podlahy: 0 štěrk cest, 1 tráva, 2 dlaždice u hrobky, 3 prkna
// druhy míst: název (losuje se), poloměry a postoj nepřátel
const DRUHY={
 chudi:{n:['The Paupers’ Field','The Nameless Rows','The Parish Plot'],r:[18,14],rezy:['spi','spi','stoji']},
 jamy:{n:['The Plague Pits','The Lime Pits'],r:[18,14],rezy:['stoji','hlidka']},
 voda:{n:['The Drowned Graves','The Sunken Lawn','The Reed Pool'],r:[19,14],rezy:['spi','stoji']},
 tisy:{n:['The Yew Maze','The Hedge Walk'],r:[18,14],rezy:['hlidka','stoji']},
 hrobky:{n:['The Family Vaults','The Row of Doors'],r:[21,12],rezy:['hlidka','stoji']},
 sochy:{n:['The Statue Walk','The Blind Angels'],r:[18,13],rezy:['hlidka','modli']},
 ruze:{n:['The Rose Beds','The Bishop’s Garden'],r:[17,13],rezy:['spi','stoji']},
 mohyly:{n:['The Old Mounds','The First Graves'],r:[17,13],rezy:['spi','stoji']},
 lipa:{n:['The Hanging Tree','The Gallows Oak'],r:[16,13],rezy:['modli','stoji']}};
const B={w:30,h:15,c:7,n:'The Mausoleum',tem:2};
export function krypty(S){const zle=t=>({plan:{chyba:[t]}}),G=S.C?.G,patro=G?.patro||0;
 const boj=mich(Object.keys(DRUHY)).slice(0,ri(6,8)),mi=[{role:'predpoli',typ:'boj',n:'The Forecourt',druh:'predpoli',rx:20,rz:11,tem:2}];
 for(const d of boj)mi.push({typ:'boj',n:los(DRUHY[d].n),druh:d,rx:DRUHY[d].r[0],rz:DRUHY[d].r[1]});
 mi.push({typ:'straz',n:los(['The Bone Court','The Sexton’s Yard','The Ossuary Yard']),druh:'kosti',odb:1,rx:15,rz:12},{typ:'kram',n:'The Diggers’ Yard',druh:'dvorek',odb:1,rx:12,rz:10},{typ:'udalost',n:'The Fallen Chapel',druh:'kaple',odb:1,rx:13,rz:10.5});
 if(rn()<.55)mi.push({typ:'boj',n:los(['The Quiet Corner','The Children’s Row','The Last Bench']),druh:'zakouti',odb:1,rx:11,rz:9,min:26});
 mi.push({role:'start',typ:'start',n:'The Gate',druh:'brana',rx:12,rz:10});
 const P=rozloz(S,{kde:0,boss:B,mista:mi,tem:1});if(!P)return zle('tvar');const{L}=P,st=L[L.length-1].m,pre=L[0].m,bo=P.boss_,mb=P.zmb;P.start_=st;P.jm='krypty';
 // ---- cesty: hlavní širší, po stranách obrubník ----
 for(const e of P.hrany_)P.cesta(e.cara,e.hl?2.9:2.2,0,{volno:(e.hl?2.9:2.2)+.5});for(const l of L)P.volno([[l.x,l.z],[l.x+.1,l.z]],3);P.volno([[bo.x,bo.z+15],[bo.x,bo.z+21]],4);
 const br=P.brana(mb,bo.x,bo.z+15,'z');P.brana_=br;P.brana=Object.assign(P.brana.bind(P),{x:br.x,z:br.z});
 // ---- vchod: brána ve zdi, nejraději dole, ať je na ni vidět ----
 const ven=(a)=>{let x=st.x,z=st.z,n=0;while(S.t[P.i(x,z)]&&n++<60){x+=sin(a);z+=cos(a)}return[x,z,n]},sm=[0,0,PI/2,-PI/2,PI/4,-PI/4,PI].map(a=>({a,v:ven(a)})).filter(q=>q.v[0]>5&&q.v[0]<179&&q.v[1]>5&&q.v[1]<127&&[3,6].every(d=>!S.t[P.i(q.v[0]+sin(q.a)*d,q.v[1]+cos(q.a)*d)])).sort((p,q)=>abs(p.a)*3+p.v[2]-abs(q.a)*3-q.v[2])[0];if(!sm)return zle('vchod');const vch=[sm.v[0]-sin(sm.a)*1.2,sm.v[1]-cos(sm.a)*1.2];P.cesta([vch,[st.x,st.z]],4,0);
 // ---- ploty mezi místy a zeď kolem hřbitova ----
 const sty={};for(const[i,j]of P.sousede()){const e=P.spojeno(i,j);if(e?.siroka)continue;const a=L[i],c=L[j],s=i==0||j==0?'teras':los(['tis','zidka','plot','tis']),n={tis:['zivyPlot',2,6,1.15],zidka:['hrbZidka',2.2,9,1.1],plot:['hrbTeras',2.4,9,1.2],teras:['hrbTeras',2.4,9,1.2]}[s];for(const b of P.hranice(i,j))if(b.length>4)P.hraz(b,{n:n[0],l:n[1],t:n[2],sir:n[3],otv:P.hrany_.filter(q=>P.hranice_pob?.(q,b)??hypot(q.x-b[b.length>>1][0],q.z-b[b.length>>1][1])<60).map(q=>[q.x,q.z,q.hl?4:3.3]),kon:null})}
 for(const b of P.obvod())P.hraz(b,{n:'hrbZed',l:2.5,t:6,sir:1.3,otv:[[...vch,4.4]]});
 P.D_=P.kraj();for(const m of P.M)delete m.dlz;
 P.dlazdice=m=>m.dlz||(m.dlz=[...Array(6072).keys()].filter(k=>S.rm[k]==m.id));P.nejCesta=(x,z)=>{let w=null,n=1e9;for(const c of P.cesty)for(const q of c){const d=hypot(q[0]-x,q[1]-z);if(d<n&&d>5){n=d;w=q}}return w};
 // ---- pokladna: ohrádka s mříží uvnitř některého většího místa ----
 const pk=P.zona('poklad',{n:'The Sealed Vault',x:0,z:0});{let w=null;for(const l of mich(L.slice(1,-1).filter(l=>l.m.typ=='boj'&&!l.odb))){for(const c of mich(P.dlazdice(l.m)).slice(0,60)){const x=c%MW*2,z=(c/MW|0)*2+1;let ok=1;for(let b=-6;b<=8&&ok;b+=2)for(let a=-7;a<=7;a+=2){const k=P.i(x+a,z+b);if(S.rm[k]!=l.m.id||S.t[k]!=1||b<6&&P.holo.has(k)){ok=0;break}}if(ok){w=[x,z];break}}if(w)break}if(!w)return zle('pokladna');pk.x=w[0];pk.z=w[1];P.pln(pk,(x,z)=>abs(x-w[0])<6&&abs(z-w[1])<4,2);P.hraz([[w[0]-6,w[1]-5],[w[0]-6,w[1]+4],[w[0]+6,w[1]+4],[w[0]+6,w[1]-5],[w[0]-6,w[1]-5]],{n:'hrbTeras',l:2.4,t:9,sir:1.1,otv:[[w[0],w[1]+4,2.2]],kon:'hrbSloup'});Plan_brana(P,pk,w[0],w[1]+3.5);P.D_=P.kraj();for(const m of P.M)delete m.dlz}
 // ---- obsah ----
 P.zona0=pre;for(const l of L)l.m.rezy=DRUHY[l.druh]?.rezy||(l.druh=='kosti'?['stoji']:['modli','stoji']);pre.kam=[bo.x,bo.z+12];
 OBSAH.brana(P,st,vch,sm.a);OBSAH.hrobka(P,mb,bo);OBSAH.predpoli(P,pre,bo);for(const l of L)if(l.druh!='brana'&&l.druh!='predpoli')OBSAH[l.druh](P,l.m,l);
 if(P.obejdi(st),!P.dojde(br.x,br.z+3,2))return zle('brána');P.hotovo(st);
 // ---- zvonky: ve třech různých místech, aspoň jeden stranou hlavní cesty ----
 const kv=mich(L.slice(1,-1).filter(l=>l.m.typ=='boj'&&!l.odb).map(l=>l.m)),zv=[];for(const m of[...kv.filter(m=>!m.cesta).slice(0,2),...kv]){if(zv.length>2||zv.includes(m))continue;const q=P.misto(m,2.2,{cesta:0,kraj:2,od:P.zvonky||[],l:22});if(!q)continue;zv.push(m);m.zvonek=m.hlavni=1;(P.zvonky||(P.zvonky=[])).push(S.zariz(S.m[0],'zvon',q[0],q[1],{pl:1,zona:m.id}))}if(zv.length<3)return zle('zvonky');pre.hlavni=1;P.obejdi(st);
 // ---- truhly, studna, oltář ----
 P.veci=[];const dej=(typ,l,o={})=>{for(const m of l){const q=P.misto(m,1.6,{cesta:0,kraj:1,od:[...P.veci,...P.zvonky],l:16,...o});if(q){P.veci.push({typ,x:q[0],z:q[1],m,mimo:!m.cesta});return 1}}return 0},vse=mich(P.M.filter(m=>['boj','straz'].includes(m.typ))),sta=vse.filter(m=>!m.cesta);for(let i=0;i<4;i++)dej('truhla',mich(i<2?sta:vse));for(const t of rn()<.6?['studna','oltar']:[los(['studna','oltar'])])dej(t,mich(vse),{l:12});
 // ---- obrubníky, lampy, tráva a náhrobky u zdí ----
 for(const e of P.hrany_)P.lemy(e.cara,e.hl?3.1:2.4,'hrbObruba',2.4,(x,z)=>P.cesty.some(c=>c!=e.cara&&odCary(x,z,c)[0]<3.2)||S.tem[P.i(x,z)]>1);
 {let i=0;for(const e of P.hrany_)for(const[x,z,a]of kroky(e.cara,e.hl?13:17)){const s=i++%2?1:-1,d=(e.hl?2.9:2.2)+1,X=x+cos(a)*d*s,Z=z-sin(a)*d*s;if(!P.volne(X,Z,.6)||P.cesty.some(c=>odCary(X,Z,c)[0]<2.6)||P.zvonky.some(v=>hypot(v.x-X,v.z-Z)<4)||P.stav.some(v=>v.n=='hrbLampa'&&hypot(v.x-X,v.z-Z)<8))continue;P.st('hrbLampa',X,Z,{r:.35,a:a+(s>0?PI:0)});P.svetlo(X,Z,8.5,'#ffa048',1.25,3)}}
 for(let g=0,n=0;g<1400&&n<240;g++){const x=rs(4,180),z=rs(4,128),k=P.i(x,z);if(S.t[k]!=1||S.tem[k]!=1||P.holo.has(k))continue;n++;P.stav.push({n:'hrbTrava'+(n%2),x,z,a:rn()*6.3,s:rs(.8,1.35),sy:rs(.8,1.3)})}
 for(const l of L){if(['hrobky','chudi','kaple','predpoli','dvorek','mohyly'].includes(l.druh))continue;for(let i=0;i<9;i++){const q=P.misto(l.m,1.1,{cesta:0,ukraje:2,od:[...P.zvonky,...P.veci,...(l.nah||(l.nah=[]))],l:2.7});if(!q)break;l.nah.push({x:q[0],z:q[1]});P.st('hrbNahrob'+ri(0,3),q[0],q[1],{r:.45,a:rs(-.25,.25),s:rs(.95,1.25)})}}
 // ---- tajemství, houfy, kontrola ----
 P.obejdi(st);const ta=dejTajemstvi(P,0,patro,S.nechciTaj?.()||[],S.pevnyTaj?.());P.zvonice={n:'mauzZvon',x:0,y:17.8,z:13};P.strZ=(x,z)=>abs(x-bo.x)<34&&z<bo.z-14&&z>bo.z-28;
 P.M=P.M.filter(Boolean);P.H=[];for(const m of P.M)m.dv=[];const K=P.hotovo(st,{boss:mb,brana:br,zkratka:null,tt:T=>[{...T[0],zem:'sterk'},{...T[1],zem:'louka',cast:'list'},T[2],T[3]]});if(ta?.zed){const h={id:P.H.length,a:ta.m,b:ta.T,L:ta.m,R:ta.T,osa:'x',c:0,od:0,po:0,k:ta.zed,zed:ta.zed,tajna:1,br:[],x:ta.x,z:ta.z,lane:()=>[]};P.H.push(h);ta.m.dv.push(h);ta.T.dv.push(h);ta.T.dal=9}
 P.obejdi(st);rozpis(P,0);P.chyba=P.souvisla(st,P.zvonky.map(v=>[v.x+1.9,v.z]));const v=over(P);if(v.length)P.chyba=[...(P.chyba||[]),...v];return K}
const Plan_brana=(P,m,x,z)=>Object.getPrototypeOf(P).brana.call(P,m,x,z,'z');
// ---------- obsah míst; l = {x,z střed, rx,rz poloměry} ----------
const OBSAH={
brana(P,m,[x,z],a){P.st('hrbBrana',x,z,{a,rr:[[-4.6,0,1.3],[4.6,0,1.3]]});for(const s of[-1,1]){P.svetlo(x+cos(a)*4.4*s-sin(a)*1.5,z-sin(a)*4.4*s-cos(a)*1.5,7.5,'#ffb060',1,3);const q=P.misto(m,1.2,{cesta:0,od:P.stav.filter(v=>v.n=='hrbTisN'),l:6});if(q)P.st('hrbTisN',q[0],q[1],{r:.8,s:rs(.95,1.15)})}},
predpoli(P,m,bo){for(const s of[-1,1]){P.st('hrbOhen',bo.x+s*9,bo.z+19.5,{r:.9});P.svetlo(bo.x+s*9,bo.z+19.5,8.5,'#ff9a48',1.5,2)}for(const s of[-1,1]){const q=P.misto(m,1.6,{cesta:0,od:[{x:bo.x-s*20,z:bo.z+26}],kraj:2});if(q)P.st('hrbAndel',q[0],q[1],{r:1.1,a:atan2(bo.x-q[0],-(bo.z+40-q[1]))*.5})}},
// pole chudých: řady nízkých mohyl, mezi nimi vysoký kříž
chudi(P,m,l){const q=P.misto(m,2,{cesta:0,kraj:2});if(q)P.st('hrbKriz',q[0],q[1],{r:1.2});for(let z=round((l.z-l.rz)/4.6)*4.6;z<l.z+l.rz*1.3;z+=4.6)for(let x=l.x-l.rx*1.3;x<l.x+l.rx*1.3;x+=3.1){if(rn()<.2)continue;const X=x+rs(-.3,.3),Z=z+rs(-.3,.3),k=P.i(X,Z);if(P.S.rm[k]==m.id&&P.S.t[k]==1&&!P.holo.has(k)&&!(q&&hypot(X-q[0],Z-q[1])<3.2)&&P.volne(X,Z,.9))P.st('mohyla'+ri(0,2),X,Z,{a:rs(-.15,.15),s:rs(.9,1.1)})}},
// morové jámy: otevřené hroby pro desítky lidí, káry s vápnem
jamy(P,m){for(let i=0,J=[];i<3;i++){const q=P.misto(m,3,{cesta:0,kraj:2,od:J,l:9});if(!q)break;J.push({x:q[0],z:q[1]});const a=rs(3.6,5.6),b=rs(2.6,3.4),n=rn()*9;P.vloz((X,Z)=>P.S.rm[P.i(X,Z)]==m.id&&hypot((X-q[0])/a,(Z-q[1])/b)<1+.14*sin(atan2(X-q[0],Z-q[1])*3+n),8)}const k=P.misto(m,1.8,{cesta:0});if(k)P.st('hrbKara',k[0],k[1],{a:rn()*6,r:1.3})},
// zatopené hroby: mělká voda, která obtéká cesty, a nakloněné kameny
voda(P,m,l){const n=rn()*9,u=rs(.09,.14);P.vloz((x,z)=>P.S.rm[P.i(x,z)]==m.id&&sin(x*u+n)+cos(z*u*1.4+n*2)+.5*sin((x+z)*.2)>.42,3);for(let i=0;i<5;i++){const a=rn()*6.28,x=l.x+sin(a)*l.rx*.7,z=l.z+cos(a)*l.rz*.7,k=P.i(x,z);if(P.S.rm[k]==m.id&&P.S.t[k]==3||P.volne(x,z,1)&&!P.holo.has(k))P.st('hrbNahnuty',x,z,{a:rs(-.6,.6),s:rs(.9,1.2)})}const w=P.misto(m,1.3,{cesta:0});if(w)P.st('hrbVrba',w[0],w[1],{r:.9})},
// tisové bludiště: krátké zahnuté ploty kolem anděla
tisy(P,m){const c=P.misto(m,1.8,{cesta:0,kraj:2});if(c)P.st('hrbAndel',c[0],c[1],{r:1.1});for(let i=0,J=c?[{x:c[0],z:c[1]}]:[];i<5;i++){const q=P.misto(m,2,{cesta:0,kraj:2,od:J,l:7});if(!q)break;J.push({x:q[0],z:q[1]});const a=rn()*3.14,r=rs(3,4.6),b=hladce([-1,0,1].map(t=>[q[0]+cos(a)*r*t+sin(a)*(t?0:1.3),q[1]-sin(a)*r*t+cos(a)*(t?0:1.3)]),4).filter(([x,z])=>P.S.rm[P.i(x,z)]==m.id&&!P.holo.has(P.i(x,z)));if(b.length>4)P.hraz(b,{n:'zivyPlot',l:2,t:6,sir:1.05})}},
// rodinné hrobky: průčelí podél severní hranice
hrobky(P,m){const{S}=P,d=P.dlazdice(m),J=[];for(const k of mich(d.filter(k=>S.t[k-MW]!=1&&S.t[k]==1&&S.t[k+MW]==1&&S.t[k+2*MW]==1))){const x=k%MW*2+1,z=(k/MW|0)*2+1;if(J.length>5)break;if(J.some(q=>hypot(q.x-x,q.z-z)<7.5)||!P.volne(x,z+2,2.2)||[0,2,4].some(u=>P.holo.has(P.i(x,z+u))||P.holo.has(P.i(x+2,z+u))||P.holo.has(P.i(x-2,z+u))))continue;J.push({x,z});P.st('hrobkaF'+(J.length==1?2:ri(0,1)),x,z+.4,{rr:[[-1.8,0,1.3],[0,0,1.3],[1.8,0,1.3]]})}},
// alej soch: stojí po dvou u cesty a hledí k ní
sochy(P,m){const J=[];for(let i=0;i<7;i++){const q=P.misto(m,1.4,{cesta:0,kraj:1,od:J,l:5.5});if(!q)break;J.push({x:q[0],z:q[1]});const c=P.nejCesta(q[0],q[1])||[q[0],q[1]+1];P.st('hrbSocha',q[0],q[1],{r:.9,a:atan2(c[0]-q[0],c[1]-q[1])})}},
ruze(P,m,l){const a=rn()<.5;for(let i=0,J=[];i<6;i++){const q=P.misto(m,2,{cesta:0,kraj:1,od:J,l:5});if(!q)break;J.push({x:q[0],z:q[1]});P.hraz(a?[[q[0]-2.4,q[1]],[q[0]+2.4,q[1]]]:[[q[0],q[1]-2.4],[q[0],q[1]+2.4]],{n:'hrbRuze',l:2.4,t:9,sir:1.05})}},
// staré mohyly: velké kopečky v kruhu
mohyly(P,m,l){const c=P.misto(m,2,{cesta:0,kraj:3});for(let i=0,J=[];i<11;i++){const q=P.misto(m,1.4,{cesta:0,od:J,l:3.6});if(!q)break;J.push({x:q[0],z:q[1]});P.st('mohyla'+ri(0,2),q[0],q[1],{a:rn()*6,s:rs(1.3,1.9),sy:rs(1.4,2.2)})}if(c)P.st('hrbKriz',c[0],c[1],{r:1.2,s:.8})},
// šibeniční strom: holá vrba, pod ní svíce
lipa(P,m,l){const c=P.misto(m,2.4,{cesta:0,kraj:3});if(c){P.st('hrbVrba',c[0],c[1],{r:1.1,s:1.35});P.svetlo(c[0],c[1]+2,8,'#9ab8e8',.8,3);m.kam=c}const k=P.misto(m,1.6,{cesta:0,od:c?[{x:c[0],z:c[1]}]:[],l:7});if(k)P.st('hrbRakve',k[0],k[1],{a:rn()*6,r:1.5})},
zakouti(P,m){const q=P.misto(m,1.6,{cesta:0});if(q){P.st('hrbAndel',q[0],q[1],{r:1.1});P.svetlo(q[0],q[1]+2,7,'#ffb060',.9,2)}},
kosti(P,m){for(let i=0,J=[];i<2;i++){const q=P.misto(m,1.8,{cesta:0,od:J,l:9});if(!q)break;J.push({x:q[0],z:q[1]});P.st('hrbKosti',q[0],q[1],{r:1.5})}P.svetlo(m.x,m.z,10,'#ffb868',.9,3)},
// dvorek hrobníků: kůlna, rakve, čerstvé hroby; stojí tu kramář
dvorek(P,m,l){P.barva((X,Z)=>P.S.rm[P.i(X,Z)]==m.id&&hypot((X-m.x)/8,(Z-m.z)/5.6)<1,3);P.volno([[m.x-.1,m.z],[m.x,m.z]],3);const J=[],d=(n,r,o)=>{const q=P.misto(m,r,{cesta:0,od:J,l:5,ukraje:3});if(!q)return;J.push({x:q[0],z:q[1]});P.st(n,q[0],q[1],{a:atan2(m.x-q[0],m.z-q[1]),...o})};d('hrbKulna',2.6,{rr:[[-2.6,0,2],[0,0,2.2],[2.6,0,2]]});d('hrbRakve',1.7,{r:1.5});d('hrbKara',1.5,{r:1.3});for(let i=0;i<2;i++){const q=P.misto(m,1.6,{cesta:0,od:J,l:5});if(q)P.rek('hrob',q[0],q[1],{},1.6)}P.svetlo(m.x,m.z+3,8,'#ffae58',1.2,2.2)},
// zřícená kaple: kus dlažby a zbytky zdí, uvnitř událost
kaple(P,m,l){const x=m.x,z=m.z,w=8,h=5.6;P.barva((X,Z)=>P.S.rm[P.i(X,Z)]==m.id&&abs(X-x)<w&&abs(Z-z)<h,2);const c=P.cesty.filter(c=>c.some(q=>hypot(q[0]-x,q[1]-z)<12)),r=(a,b)=>P.hraz([a,b],{n:'hrbRuina',l:2.4,t:6,sir:1.05,otv:[...c.flatMap(c=>kroky(c,1.5).filter(q=>abs(q[0]-x)<w+2&&abs(q[1]-z)<h+2).map(q=>[q[0],q[1],2.9])),...(rn()<.5?[[rs(a[0],b[0]),rs(a[1],b[1]),2]]:[])]});r([x-w,z-h],[x+w,z-h]);r([x-w,z-h],[x-w,z+h]);r([x+w,z-h],[x+w,z+h]);r([x-w,z+h],[x+w,z+h])},
hrobka(P,m,bo){const{S}=P;for(const[a,b]of[[-16,-6],[16,-6],[-16,4],[16,4]]){const k=P.i(bo.x+a,bo.z+b);S.t[k]=6;S.pilire.add(k)}P.st('hrbSarkofag',bo.x,bo.z-11,{r:1.6});P.st('mauzoleum',bo.x,bo.z,{strecha:m.id,dal:34})}};
