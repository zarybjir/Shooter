// Krypty: hřbitov kolem mauzolea se zvonicí. Půdorys vymýšlí generator.js a kostraPatra.js pokaždé znovu, tady je styl: která místa na hřbitově bývají, co v nich stojí a čím se oddělují.
// Úkol patra: rozeznít tři hrobní zvonky (úder lopatou), hrobka odpoví zvonem a otevře se.
import{rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';import{postavPatro}from'./kostraPatra.js';import{RADY_S}from'./bossFaze.js';import{andel,sarkofag,sarkofagy}from'./domPlan.js';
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
const naCeste=(P,x,z,c0,r)=>P.cesty.some(c=>c!=c0&&odCary(x,z,c)[0]<r);
const STYL={kde:0,jm:'krypty',boss:{w:30,h:15,c:7,n:'The Mausoleum',tem:2},druhy:DRUHY,nBoj:[5,5],strety:1,pravidla:{mist:[9,9],odbocky:[4,4],nepratel:[140,190],strety:[9,13],vudci:[2,2]},
 predpoli:{n:'The Forecourt',druh:'predpoli',rx:20,rz:11,tem:2},straz:{n:['The Bone Court','The Sexton’s Yard','The Ossuary Yard'],druh:'kosti',rx:15,rz:12},kram:{n:'The Diggers’ Yard',druh:'dvorek',rx:12,rz:10},udalost:{n:'The Fallen Chapel',druh:'kaple',rx:13,rz:10.5},zakouti:{n:['The Quiet Corner','The Children’s Row','The Last Bench'],druh:'zakouti',typ:'ticho',sance:1,rx:10,rz:8},start:{n:'The Gate',druh:'brana',rx:12,rz:10},
 rozloz:{tem:1,odbK:1},cesty:[2.9,2.2,0],poklad:{n:'The Sealed Vault',plot:'hrbTeras',sloup:'hrbSloup'},tt:T=>[{...T[0],zem:'sterk'},{...T[1],zem:'louka',cast:'list'},T[2],T[3]],
 vchod(P,st,[x,z]){P.cesta([[x,z],[st.x,st.z]],4,0)},
 // ploty mezi místy a zeď kolem hřbitova
 deli(P,L,vch){for(const[i,j]of P.sousede()){const e=P.spojeno(i,j);if(e?.siroka)continue;const s=i==0||j==0?'teras':los(['tis','zidka','plot','tis']),n={tis:['zivyPlot',2,6,1.15],zidka:['hrbZidka',2.2,9,1.1],plot:['hrbTeras',2.4,9,1.2],teras:['hrbTeras',2.4,9,1.2]}[s];for(const b of P.hranice(i,j))if(b.length>4)P.hraz(b,{n:n[0],l:n[1],t:n[2],sir:n[3],otv:P.hrany_.map(q=>[q.x,q.z,q.hl?4:3.3])})}
  for(const b of P.obvod())P.hraz(b,{n:'hrbZed',l:2.5,t:6,sir:1.3,otv:[[vch[0],vch[1],4.4]]})},
 bossObsah:(P,m,bo)=>OBSAH.hrobka(P,m,bo),get obsah(){return OBSAH},
 // zvonky ve třech různých místech, aspoň jeden stranou hlavní cesty
 ukol(P,L){const{S}=P,kv=mich(L.slice(1,-1).filter(l=>l.m.typ=='boj'&&!l.odb).map(l=>l.m)),zv=[];for(const m of[...kv.filter(m=>!m.cesta).slice(0,2),...kv]){if(zv.length>2||zv.includes(m))continue;const q=P.misto(m,2.2,{cesta:0,kraj:2,od:P.zvonky,l:22});if(!q)continue;zv.push(m);m.zvonek=m.hlavni=1;P.zvonky.push(S.zariz(S.m[0],'zvon',q[0],q[1],{pl:1,zona:m.id}));P.ukolMista.push({x:q[0]+1.9,z:q[1]})}if(zv.length<3)return'zvonky'},
 // obrubníky, lampy, tráva a náhrobky u zdí
 ozdoby(P,L){const{S}=P;for(const e of P.hrany_)P.lemy(e.cara,e.hl?3.1:2.4,'hrbObruba',2.4,(x,z)=>naCeste(P,x,z,e.cara,3.2)||S.tem[P.i(x,z)]>1);
  let i=0;for(const e of P.hrany_)for(const[x,z,a]of kroky(e.cara,e.hl?13:17)){const s=i++%2?1:-1,d=(e.hl?2.9:2.2)+1,X=x+cos(a)*d*s,Z=z-sin(a)*d*s;if(!P.volne(X,Z,.6)||naCeste(P,X,Z,0,2.6)||[...P.zvonky,...P.veci].some(v=>hypot(v.x-X,v.z-Z)<4)||P.stav.some(v=>v.n=='hrbLampa'&&hypot(v.x-X,v.z-Z)<8))continue;P.st('hrbLampa',X,Z,{r:.35,a:a+(s>0?PI:0)});P.svetlo(X,Z,8.5,'#ffa048',1.25,3)}
  for(let g=0,n=0;g<1400&&n<240;g++){const x=rs(4,180),z=rs(4,128),k=P.i(x,z);if(S.t[k]!=1||S.tem[k]!=1||P.holo.has(k))continue;n++;P.stav.push({n:'hrbTrava'+(n%2),x,z,a:rn()*6.3,s:rs(.8,1.35),sy:rs(.8,1.3)})}
  for(const l of L){if(['hrobky','chudi','kaple','predpoli','dvorek','mohyly'].includes(l.druh))continue;const J=[];for(let i=0;i<9;i++){const q=P.misto(l.m,1.1,{cesta:0,ukraje:2,od:[...P.zvonky,...P.veci,...J],l:2.7});if(!q)break;J.push({x:q[0],z:q[1]});P.st('hrbNahrob'+ri(0,3),q[0],q[1],{r:.45,a:rs(-.25,.25),s:rs(.95,1.25)})}}},
 K:(P,bo)=>({zvonice:{n:'mauzZvon',x:0,y:17.8,z:13},strZ:(x,z)=>abs(x-bo.x)<34&&z<bo.z-14&&z>bo.z-28})};
export const krypty=S=>postavPatro(S,STYL);
// ---------- obsah míst; l = {x,z střed, rx,rz poloměry} ----------
const OBSAH={
brana(P,m){const[x,z,a]=P.vch;P.st('hrbBrana',x,z,{a,rr:[[-4.6,0,1.3],[4.6,0,1.3]]});for(const s of[-1,1]){P.svetlo(x+cos(a)*4.4*s-sin(a)*1.5,z-sin(a)*4.4*s-cos(a)*1.5,7.5,'#ffb060',1,3);const q=P.misto(m,1.2,{cesta:0,od:P.stav.filter(v=>v.n=='hrbTisN'),l:6});if(q)P.st('hrbTisN',q[0],q[1],{r:.8,s:rs(.95,1.15)})}},
predpoli(P,m,l,bo){for(const s of[-1,1]){P.st('hrbOhen',bo.x+s*9,bo.z+19.5,{r:.9});P.svetlo(bo.x+s*9,bo.z+19.5,8.5,'#ff9a48',1.5,2)}/* dva plačící andělé po stranách vchodu do hrobky */for(const s of[-1,1]){const q=P.misto(m,2.6,{cesta:0,n:260,nej:[bo.x+s*16,bo.z+21]})||P.misto(m,2,{cesta:0,n:260,nej:[bo.x+s*16,bo.z+21]});if(q)andel(P,q[0],q[1],{a:-s*.35,ot:s>0&&rn()<.5?1:0})}},
// pole chudých: řady nízkých mohyl, mezi nimi vysoký kříž
chudi(P,m,l){const q=P.misto(m,2,{cesta:0,kraj:2});if(q)P.st('hrbKriz',q[0],q[1],{r:1.2});for(let z=round((l.z-l.rz)/4.6)*4.6;z<l.z+l.rz*1.3;z+=4.6)for(let x=l.x-l.rx*1.3;x<l.x+l.rx*1.3;x+=3.1){if(rn()<.2)continue;const X=x+rs(-.3,.3),Z=z+rs(-.3,.3),k=P.i(X,Z);if(P.S.rm[k]==m.id&&P.S.t[k]==1&&!P.holo.has(k)&&!(q&&hypot(X-q[0],Z-q[1])<3.2)&&P.volne(X,Z,.9))P.st('mohyla'+ri(0,2),X,Z,{a:rs(-.15,.15),s:rs(.9,1.1)})}},
// morové jámy: otevřené hroby pro desítky lidí, káry s vápnem
jamy(P,m){for(let i=0,J=[];i<3;i++){const q=P.misto(m,3,{cesta:0,kraj:2,od:J,l:9});if(!q)break;J.push({x:q[0],z:q[1]});const a=rs(3.6,5.6),b=rs(2.6,3.4),n=rn()*9;P.vloz((X,Z)=>P.S.rm[P.i(X,Z)]==m.id&&hypot((X-q[0])/a,(Z-q[1])/b)<1+.14*sin(atan2(X-q[0],Z-q[1])*3+n),8)}const k=P.misto(m,1.8,{cesta:0});if(k)P.st('hrbKara',k[0],k[1],{a:rn()*6,r:1.3})},
// zatopené hroby: mělká voda, která obtéká cesty, a nakloněné kameny
voda(P,m,l){const n=rn()*9,u=rs(.09,.14);P.vloz((x,z)=>P.S.rm[P.i(x,z)]==m.id&&sin(x*u+n)+cos(z*u*1.4+n*2)+.5*sin((x+z)*.2)>.42,3);for(let i=0;i<5;i++){const a=rn()*6.28,x=l.x+sin(a)*l.rx*.7,z=l.z+cos(a)*l.rz*.7,k=P.i(x,z);if(P.S.rm[k]==m.id&&P.S.t[k]==3||P.volne(x,z,1)&&!P.holo.has(k))P.st('hrbNahnuty',x,z,{a:rs(-.6,.6),s:rs(.9,1.2)})}const w=P.misto(m,1.3,{cesta:0});if(w)P.st('hrbVrba',w[0],w[1],{r:.9})},
// tisové bludiště: krátké zahnuté ploty kolem anděla
tisy(P,m){const c=P.misto(m,1.8,{cesta:0,kraj:2});if(c)P.st('hrbAndel',c[0],c[1],{r:1.1});for(let i=0,J=c?[{x:c[0],z:c[1]}]:[];i<5;i++){const q=P.misto(m,2,{cesta:0,kraj:2,od:J,l:7});if(!q)break;J.push({x:q[0],z:q[1]});const a=rn()*3.14,r=rs(3,4.6),b=hladce([-1,0,1].map(t=>[q[0]+cos(a)*r*t+sin(a)*(t?0:1.3),q[1]-sin(a)*r*t+cos(a)*(t?0:1.3)]),4).filter(([x,z])=>P.S.rm[P.i(x,z)]==m.id&&!P.holo.has(P.i(x,z)));if(b.length>4)P.hraz(b,{n:'zivyPlot',l:2,t:6,sir:1.05})}},
// rodinné hrobky: průčelí podél severní hranice
hrobky(P,m){const{S}=P,d=P.dlazdice(m),J=[];for(const k of mich(d.filter(k=>S.t[k-MW]!=1&&S.t[k]==1&&S.t[k+MW]==1&&S.t[k+2*MW]==1))){const x=k%MW*2+1,z=(k/MW|0)*2+1;if(J.length>5)break;if(J.some(q=>hypot(q.x-x,q.z-z)<7.5)||!P.volne(x,z+2,2.2)||[0,2,4].some(u=>P.holo.has(P.i(x,z+u))||P.holo.has(P.i(x+2,z+u))||P.holo.has(P.i(x-2,z+u))))continue;J.push({x,z});P.st('hrobkaF'+(J.length==1?2:ri(0,1)),x,z+.4,{rr:[[-1.8,0,1.3],[0,0,1.3],[1.8,0,1.3]]})}sarkofagy(P,m,4,[],6)},
// alej soch: stojí po dvou u cesty a hledí k ní
sochy(P,m){const J=[];for(let i=0;i<3;i++){const q=P.misto(m,2.6,{cesta:0,kraj:1,od:J,l:11});if(!q)break;J.push({x:q[0],z:q[1]});const c=P.nejCesta(q[0],q[1])||[q[0],q[1]+9];andel(P,q[0],q[1],{ot:i%2,a:max(-.9,min(.9,atan2(c[0]-q[0],abs(c[1]-q[1])+2)))})}for(let i=0;i<4;i++){const q=P.misto(m,1.4,{cesta:0,kraj:1,od:J,l:5.5});if(!q)break;J.push({x:q[0],z:q[1]});const c=P.nejCesta(q[0],q[1])||[q[0],q[1]+1];P.st('hrbSocha',q[0],q[1],{r:.9,a:atan2(c[0]-q[0],c[1]-q[1])})}},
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
hrobka(P,m,bo){const{S}=P;/* dvě řady sloupů, které boss během souboje boří (arena.js); stejné rozestupy dostane síň v hlubinách */S.sloupyB=[];for(const[a,b]of RADY_S){const k=P.i(bo.x+a,bo.z+b);S.t[k]=6;S.pilire.add(k);P.bezZdi.add(k);S.sloupyB.push({x:bo.x+a+1,z:bo.z+b+1,k,m:m.id,st:0,a:0,t:0,tr:0})}P.st('hrbSarkofag',bo.x,bo.z-11,{r:1.6});for(const a of[-21,-9,9,21])sarkofag(P,bo.x+a,bo.z-11,{ry:0});P.st('mauzoleum',bo.x,bo.z,{strecha:m.id,dal:34})}};
