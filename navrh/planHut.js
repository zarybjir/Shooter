// Zvonařská huť: haly propojené průchody, vysoká pec, licí hala s kanály kovu, modelárna, ladírna a dvůr se zvony. Půdorys vymýšlí generátor pokaždé znovu.
// Úkol patra: v peci otevřít výpusť, počkat, až v licí hale vychladne srdce zvonu, a donést ho velkému zvonu na dvoře. Ten zazvoní a zvonová šachta se otevře.
import{rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';import{postavPatro}from'./kostraPatra.js';import{model,kadidelnice}from'./domPlan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math,MW=92;
// témata: 0 litinové pláty, 1 prkna modelárny, 2 škvára venku, 3 pláty ladírny
const DRUHY={
 pec:{n:['The Furnace Hall','The Cupola Hall'],r:[22,15],tem:0,rezy:['stoji','hlidka']},
 liti:{n:['The Casting Hall','The Pouring Floor'],r:[21,14],tem:0,rezy:['stoji']},
 dvur:{n:['The Bell Yard','The Hanging Yard'],r:[20,14],tem:2,rezy:['modli']},
 modely:{n:['The Pattern Shop','The Carving Loft'],r:[16,11],tem:1,rezy:['spi','stoji']},
 ladirna:{n:['The Tuning Room','The Ringing Chamber'],r:[16,12],tem:3,rezy:['modli','stoji']},
 zavazka:{n:['The Charging Floor','The Coke Store'],r:[15,11],tem:0,rezy:['stoji','spi']},
 sklad:{n:['The Ingot Store','The Scrap Yard'],r:[15,11],tem:2,rezy:['spi','stoji']},
 kovarna:{n:['The Smithy','The Chain Shop'],r:[14,10],tem:0,rezy:['stoji','hlidka']}};
const sv=(P,x,z,r=8,c='#ffa050',i=1.05,y=2.4)=>P.svetlo(x,z,r,c,i,y),lam=(P,x,z)=>{P.st('hutLampa',x,z,{r:.3});sv(P,x,z,8.5,'#ffb870',1)};
const kus=(P,m,n,r,o={},J)=>{const q=P.misto(m,o.v||r,{cesta:0,od:J,l:o.l??5,kraj:o.kraj,ukraje:o.ukraje});if(!q)return null;J?.push({x:q[0],z:q[1]});if(n)P.st(n,q[0],q[1],{r,a:rn()*6.3,...o.st});return q};
// žlab s kovem: úzký pruh, který nevede přes cesty
const zlab=(P,m,b)=>{for(const[x,z,k]of P.pruh(b,1.2))if(P.S.t[k]==1&&P.S.rm[k]==m.id&&!P.holo.has(k)&&!P.S.ob.some(o=>hypot(o.x-x,o.z-z)<o.r+.4))P.S.t[k]=3;for(const[x,z]of kroky(b,6))P.svetlo(x,z,5.5,'#ff7a20',.9,.6)};
const STYL={kde:5,jm:'hut',boss:{w:29,h:13,c:6,n:'The Bell Pit',tem:0,hraz:2},druhy:DRUHY,nutne:['pec','liti','dvur'],nBoj:[6,8],
 predpoli:{n:['The Pit Head','The Last Gate'],druh:'predpoli',rx:16,rz:10,tem:0},straz:{n:['The Boiler House','The Engine House'],druh:'kotelna',rx:15,rz:11,tem:0},kram:{n:'The Night Canteen',druh:'kantyna',rx:10,rz:8,tem:1},udalost:{n:['The Rope Loft','The Pay Window'],druh:'puda',rx:10,rz:8,tem:1},zakouti:{n:['The Cold Corner','The Slag Hole'],druh:'zakouti',rx:9,rz:7.5,tem:2},start:{n:'The Goods Yard',druh:'nakladka',rx:12,rz:9,tem:2},
 rozloz:{tem:0,temUl:0,mezera:1.16,okraj:1.0,hran:1,vlny:1.2,dalUl:11,sirUl:4.3},cesty:[1.6,1.4,null],poklad:{n:'The Strongroom',ven:1,tem:1},tt:T=>[{...T[0]},{...T[1],vz:null},{...T[2],vz:null},T[3]],
 bossObsah(P,m,bo){for(const[x,z]of[[-22,-7],[22,-7],[-22,8],[22,8]])lam(P,bo.x+x,bo.z+z);sv(P,bo.x,bo.z-6,12,'#ff8a38',1,3);/* zvon, který utrhl závěs a spadl do vlastní jámy: nakloněný, prasklý, uvnitř pořád žhne. Řetězy po něm visí přes celou síň. */
  const z=bo.z-6.2;model(P,'zvon_obri',bo.x,z,{rx:.3,y:-1.5,a:.12,r:4.2});for(const[a,b,r,i]of[[0,5.6,12,1.6],[-6,3,8,1.1],[6,3,8,1.1]])sv(P,bo.x+a,z+b,r,'#ff7a28',i,1);
  P.retezy=[[bo.x,8.4,z+2.6,bo.x-29,10.5,bo.z-12,3.4],[bo.x,8.4,z+2.6,bo.x+29,10.5,bo.z-12,3.4],[bo.x-29,9,bo.z+3,bo.x-3.6,5.6,z+1.4,2.6],[bo.x+29,9,bo.z+5,bo.x+3.8,5.4,z+1.6,2.8],[bo.x-29,10,bo.z-7,bo.x-8,.3,bo.z+4.5,1.2]];
  for(const q of[-1,1])kadidelnice(P,bo.x+q*17,bo.z+(q>0?2:-1),{vel:2.1,A:.3,hp:12})},
 ukol(P,L){const f=d=>L.find(l=>l.druh==d).m,a=f('pec'),b=f('liti'),c=f('dvur');if(!a.vypust||!b.forma||!c.zvon)return'úkol';a.hlavni=b.hlavni=c.hlavni=1;P.vypust=a.vypust;P.srdce=b.forma;P.zvon=c.zvon;P.mody=['hutSrdce'];for(const q of[P.vypust,[P.srdce[0],P.srdce[1]-2.4],P.zvon])P.ukolMista.push({x:q[0],z:q[1]});
  P.kresli=(S,sv,spr,t,nb0,vi)=>{const U=S.C.G.plU;if(!U)return;if(U.n==1||U.n==2){const q=P.srdce;sv.dej(q[0],q[1]-1,7,'#ff7020',U.n==1?1.8:.9,1)}if(U.n==3){const h=S.C.G.h;S.d.hutSrdce.dej(h.x-sin(h.a)*.55,1.15,h.z-cos(h.a)*.55,.62,.5,h.a,0)}}},
 ozdoby(P,L){const{S}=P;for(const l of L)for(let i=0;i<(l.odb?2:3);i++){const q=P.misto(l.m,.8,{cesta:0,kraj:1,od:[...P.ukolMista,...P.veci,...P.stav.filter(v=>v.n=='hutLampa')],l:6.5});if(q)lam(P,q[0],q[1])}
  for(let g=0,n=0;g<800&&n<90;g++){const x=rs(4,180),z=rs(4,128);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z)))continue;P.stav.push({n:'hutSkvara'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.3),sy:rs(.7,1.2)});n++}},
 zaver(P,L){const ve=new Set(L.filter(l=>l.tem==2).map(l=>l.m.id));P.okraj('hutHalda',2,(x,z)=>{for(const[a,b]of[[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,-2],[2,-2],[-2,2],[4,0],[-4,0],[0,4],[0,-4]]){const k=P.i(x+a,z+b);if(P.S.t[k]&&!ve.has(P.S.rm[k]))return false}return true})},
 obsah:{
 nakladka(P,m){const J=[];kus(P,m,'hutVoz',1.5,{},J);kus(P,m,'hutKoks',1.8,{l:6},J);sv(P,m.x,m.z,9)},
 predpoli(P,m){const J=[];kus(P,m,'hutKotlik',1.2,{},J);kus(P,m,'hutKotlik',1.2,{l:9},J)},
 // pec stojí co nejvíc na severu haly, výpusť má před sebou
 pec(P,m){const q=P.misto(m,5.8,{cesta:0,n:400,nej:[m.x,m.z-30]})||P.misto(m,5,{cesta:0,n:400});if(!q)return;const s=P.volne(q[0],q[1],6.2)?1:.86;P.st('hutPec',q[0],q[1],{r:5.6*s,s,dal:20});sv(P,q[0],q[1]+8,13,'#ff7a28',1.7,2.4);for(const d of[-1,1])sv(P,q[0]+d*8,q[1]+3,8,'#ff8a38',1,3);zlab(P,m,[[q[0],q[1]+7.4],[q[0]+rs(-2,2),q[1]+12],[q[0]+rs(-5,5),q[1]+20]]);const J=[{x:q[0],z:q[1]}];const v=P.misto(m,1.9,{cesta:null,n:200,nej:[q[0]+los([-1,1])*5.5,q[1]+9]});if(v)m.vypust=v,J.push({x:v[0],z:v[1]});kus(P,m,'hutJerab',1,{l:8},J);kus(P,m,'hutKotlik',1.2,{l:6},J)},
 // licí hala: formy a mezi nimi žlaby
 liti(P,m){const J=[];for(let i=0;i<4;i++){const q=P.misto(m,2.2,{cesta:0,kraj:1,od:J,l:8});if(!q)break;if(!m.forma){const d=P.volne(q[0],q[1]-2.6,1.4);if(!d)continue;m.forma=q}J.push({x:q[0],z:q[1]});P.st('hutForma',q[0],q[1],{r:1.5,a:0})}for(let i=1;i<J.length;i++)zlab(P,m,[[J[i-1].x,J[i-1].z+.1],[(J[i-1].x+J[i].x)/2+rs(-3,3),(J[i-1].z+J[i].z)/2+rs(-3,3)],[J[i].x,J[i].z]]);kus(P,m,'hutJerab',.9,{l:6},J);kadidelnice(P,m.x,m.z-3,{vel:1.7,A:.34,hp:11})},
 dvur(P,m){const q=P.misto(m,3.6,{cesta:0,kraj:2,n:300})||P.misto(m,2.8,{cesta:0,n:200});if(!q)return;P.st('hutVelky',q[0],q[1],{rr:[[-2.6,0,.7],[2.6,0,.7]],dal:10});m.zvon=[q[0],q[1]+3];m.kam=q;sv(P,q[0],q[1]+4,11,'#ffb060',1.4,3);const J=[{x:q[0],z:q[1]}];for(let i=0;i<4;i++)kus(P,m,'hutZvon',1.4,{l:7,v:1.7,st:{s:rs(.9,1.3)}},J);kus(P,m,'hutKoks',1.8,{l:7},J)},
 modely(P,m){const J=[];for(let i=0;i<4;i++){const q=P.misto(m,2,{cesta:0,kraj:1,od:J,l:5.5});if(!q)break;J.push({x:q[0],z:q[1]});P.hraz(rn()<.7?[[q[0]-3.6,q[1]],[q[0]+3.6,q[1]]]:[[q[0],q[1]-3.6],[q[0],q[1]+3.6]],{zdi:1,n:'hutRegal',l:2.4,t:6,sir:1})}for(let i=0;i<3;i++)kus(P,m,'hutModel',.9,{l:4.5},J)},
 ladirna(P,m){const J=[];for(let i=0;i<7;i++){const s=.7+i*.1;if(!kus(P,m,'hutZvon',1.1*(.75+i*.09),{l:5.4,v:1.5,st:{s}},J))break}sv(P,m.x,m.z-2,12,'#ffcc88',1.2,3.4);m.kam=[m.x,m.z-4]},
 zavazka(P,m){const J=[];kus(P,m,'hutVoz',1.5,{},J);kus(P,m,'hutKoks',1.8,{l:6},J);const q=P.misto(m,2,{cesta:0,od:J,l:6});if(q)P.hraz([[q[0]-4,q[1]],[q[0]+4,q[1]]],{zdi:1,n:'hutPas',l:2.5,t:9,sir:1.1})},
 sklad(P,m){const J=[];for(let i=0;i<3;i++)kus(P,m,'hutKoks',1.8,{l:7},J);for(let i=0;i<3;i++){const q=P.misto(m,1,{cesta:0,od:J,l:4});if(q)P.rek(los(['ingoty','sudU','bedna']),q[0],q[1])}},
 kovarna(P,m){const J=[];kus(P,m,'hutKotlik',1.2,{},J);kus(P,m,'hutKotlik',1.2,{l:7},J);kus(P,m,'hutJerab',.9,{l:6},J)},
 kotelna(P,m){const J=[];for(let i=0;i<3;i++){const q=kus(P,m,'hutKotel',2,{l:7,v:2.8,st:{a:0}},J);if(q)sv(P,q[0],q[1]+4,8,'#ff7a30',1.2,1.8)}},
 kantyna(P,m){kus(P,m,'hutKotlik',1.2,{},[{x:m.x,z:m.z}]);sv(P,m.x,m.z-1,8,'#ffb060',1.1,2)},
 puda(P,m){kus(P,m,'hutModel',.9,{},[{x:m.x,z:m.z}]);sv(P,m.x,m.z-1,8,'#ffb060',1.1,2)},
 zakouti(P,m){kus(P,m,'hutKoks',1.8);sv(P,m.x,m.z,7)}}};
export const hut=S=>postavPatro(S,STYL);
