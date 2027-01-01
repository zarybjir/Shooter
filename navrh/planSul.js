// Solný důl: jeskyně propojené štolami, velká komora se solným sloupem, solanková jezírka, kaple horníků a koleje. Půdorys vymýšlí generátor pokaždé znovu.
// Úkol patra: od střelmistra doprovodit vozík s prachem po kolejích k solné zátce a odstřelit ji. Vozík jede, jen když je hrdina u něj, a skřípe, takže budí okolí.
import{rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';import{postavPatro}from'./kostraPatra.js';import{model,andel}from'./domPlan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math,MW=92;
// témata: 0 solná krusta, 1 skála (štoly a kaple), 2 prkna u kolejí, 3 solanka
const DRUHY={
 pilire:{n:['The Pillar Workings','The Powder Room'],r:[19,14],tem:0,rezy:['stoji','spi']},
 komora:{n:['The Great Chamber','The Salt Cathedral'],r:[25,18],tem:0,rezy:['stoji','hlidka']},
 krystaly:{n:['The Crystal Gallery','The Pink Seam'],r:[18,13],tem:0,rezy:['stoji','spi']},
 solanka:{n:['The Brine Pools','The Evaporation Floor'],r:[20,14],tem:3,rezy:['spi','stoji']},
 kaple:{n:['The Miners’ Chapel','The Chapel Below'],r:[16,12],tem:1,rezy:['modli']},
 stola:{n:['The Long Drift','The Timbered Way'],r:[15,11],tem:1,rezy:['spi','hlidka']},
 cerpadla:{n:['The Pump Station','The Drain'],r:[14,11],tem:1,rezy:['stoji']},
 zaval:{n:['The Fall','The Broken Roof'],r:[16,12],tem:1,rezy:['spi','stoji']}};
const sv=(P,x,z,r=8,c='#ffb468',i=1,y=2.2)=>P.svetlo(x,z,r,c,i,y),lam=(P,x,z)=>{P.st('sulLampa',x,z,{r:.3,a:rs(-3,3)});sv(P,x,z,8.5,'#ffb468',1.05)};
const kus=(P,m,n,r,o={},J)=>{const q=P.misto(m,r,{cesta:0,od:J,l:o.l??5,kraj:o.kraj,ukraje:o.ukraje});if(!q)return null;J?.push({x:q[0],z:q[1]});if(n)P.st(n,q[0],q[1],{r,a:rn()*6.3,...o.st});return q};
const STYL={kde:4,jm:'sul',boss:{w:29,h:13,c:5,n:'The Blind Hall',tem:0,hraz:2},druhy:DRUHY,nutne:['pilire','komora'],nBoj:[6,8],
 predpoli:{n:['The Plug','The Last Face'],druh:'predpoli',rx:16,rz:10,tem:0},straz:{n:['The Old Seam','The Foreman’s Cut'],druh:'sloj',rx:14,rz:11,tem:0},kram:{n:'The Canteen',druh:'kantyna',rx:10,rz:8,tem:1},udalost:{n:['The Lamp Room','The Tally Hut'],druh:'lampovna',rx:10,rz:8,tem:1},zakouti:{n:['The Dead End','The Quiet Face'],druh:'zakouti',rx:9,rz:7.5,tem:1},start:{n:'The Lift',druh:'klec',rx:11,rz:9,tem:1},
 rozloz:{tem:1,temUl:1,mezera:1.16,okraj:1.05,vlny:8,dalUl:11,sirUl:4.4},cesty:[1.6,1.4,null],poklad:{n:'The Paymaster’s Office',ven:1,tem:2},
 // chladné světlo proti teplým lampám, růžová zůstává jen v krystalech
 tt:T=>[{...T[0]},{...T[1],zem:'jeskyne'},{...T[2],vz:null},{...T[3]}].map(q=>({...q,key:'#a4b4d2',amb:'#2b3044',rim:'#c4cce8',stin:'#0c0e1a'})),
 voda(P,L){const{S}=P;
  // koleje: po cestách od prachárny k zátce
  const a=L.findIndex(l=>l.druh=='pilire'),V=new Map([[0,null]]),f=[0];for(const i of f)for(const e of P.hrany_)if(e.a==i||e.b==i){const j=e.a==i?e.b:e.a;if(!V.has(j)){V.set(j,e);f.push(j)}}
  const bo=P.boss_,b=[];let i=a;while(i!=0){const e=V.get(i),c=e.a==i?e.cara:[...e.cara].reverse();b.push(...(b.length?c.slice(1):c));i=e.a==i?e.b:e.a}const pr=L[0];b.push([(pr.x+bo.x)/2,(pr.z+bo.z+18)/2],[bo.x,bo.z+18.5]);
  // vyhladit a zředit, ať kolej neskáče
  let k=kroky(b,4).map(q=>[q[0],q[1]]);for(let t=0;t<3;t++)k=k.map((p,i)=>k[i-1]&&k[i+1]?[(k[i-1][0]+p[0]*2+k[i+1][0])/4,(k[i-1][1]+p[1]*2+k[i+1][1])/4]:p);P.kol=k;P.cesta(k,2.3,2,{volno:2.9});for(const[x,z,a]of kroky(k,2.2))P.stav.push({n:'sulKolej',x,z,a,s:1,sy:1});
  for(const l of L)if(l.druh=='solanka')for(let i=0,J=[];i<5;i++){const q=P.misto(l.m,2.4,{cesta:0,kraj:2,od:J,l:7});if(!q)break;J.push({x:q[0],z:q[1]});const a=rs(4,7),c=rs(3,4.6),f=rn()*6;P.vloz((u,w)=>S.rm[P.i(u,w)]==l.m.id&&hypot((u-q[0])/a,(w-q[1])/c)<1+.16*sin(atan2(u-q[0],w-q[1])*3+f),3)}
  for(const l of L)if(l.druh=='zaval'||l.druh=='komora'){const q=P.misto(l.m,2.4,{cesta:0,kraj:2});if(q){const a=rs(3.4,5.4),c=rs(2.8,4),f=rn()*6;P.vloz((u,w)=>S.rm[P.i(u,w)]==l.m.id&&hypot((u-q[0])/a,(w-q[1])/c)<1+.2*sin(atan2(u-q[0],w-q[1])*3+f),8)}}},
 bossObsah(P,m,bo){/* obr, kterého horníci našli v soli a nechali viset */model(P,'obr_ukrizovany',bo.x,bo.z-6.2,{rx:.32,y:-.55,c:[1.5,1.28,1.3]});sv(P,bo.x,bo.z-4,12,'#ffd0c8',1.3,3);for(const q of[-1,1]){P.st('sulDruza0',bo.x+q*6,bo.z-10.8,{r:1.1,a:q});P.st('sulDruza1',bo.x+q*9.5,bo.z-11,{r:1.7,a:q*2})}for(const[x,z]of[[-22,-8],[22,-8],[-21,8],[21,8]]){P.st('sulDruza1',bo.x+x,bo.z+z,{r:1.7,a:rn()*6});sv(P,bo.x+x,bo.z+z+2,9,'#ffc8c8',1.05,1.8)}},
 zaver(P){P.okraj('sulSkala',3)},
 ukol(P,L){const k=P.kol,bo=P.boss_,m=L.find(l=>l.druh=='pilire').m;m.hlavni=1;L.find(l=>l.druh=='komora').m.hlavni=1;P.zatka=[bo.x,bo.z+17.2];P.mody=['sulVozik','sulZatka'];P.vz={d:0,x:k[0][0],z:k[0][1],a:atan2(k[1][0]-k[0][0],k[1][1]-k[0][1])};P.delka=k.reduce((a,q,i)=>i?a+hypot(q[0]-k[i-1][0],q[1]-k[i-1][1]):0,0);if(P.delka<45)return'kolej';for(const q of kroky(k,8))P.ukolMista.push({x:q[0],z:q[1]});
  // vozík a zátka se kreslí podle stavu úkolu
  P.kresli=(S,sv,spr,t,nb0,vi)=>{const v=P.vz,U=S.C.G.plU;if(!U)return;if(U.n<2&&nb0(v.x,v.z,3)&&vi(v.x,v.z)){S.d.sulVozik.dej(v.x,0,v.z,1,0,v.a,v.jede?sin(t*31)*.012:0);sv.dej(v.x,v.z,6,'#ffb468',1,1.8)}if(U.n<2&&nb0(...P.zatka,5))S.d.sulZatka.dej(P.zatka[0],0,P.zatka[1],1)}},
 ozdoby(P,L){const{S}=P;let i=0;for(const e of P.hrany_)for(const[x,z,a]of kroky(e.cara,e.hl?13:16)){const s=i++%2?1:-1;for(const d of[3.4,4.4,2.6]){const X=x+cos(a)*d*s,Z=z-sin(a)*d*s;if(!P.volne(X,Z,.5)||P.holo.has(P.i(X,Z))||P.ukolMista.some(v=>hypot(v.x-X,v.z-Z)<2.4)||P.veci.some(v=>hypot(v.x-X,v.z-Z)<3)||P.stav.some(v=>v.n=='sulLampa'&&hypot(v.x-X,v.z-Z)<9))continue;lam(P,X,Z);break}}
  for(const e of P.hrany_)if(e.ul&&rn()<.6){const q=[e.x,e.z],[,a]=odCary(e.x,e.z,e.cara);if(!P.kol.some(k=>hypot(k[0]-q[0],k[1]-q[1])<5))P.st('sulVydreva',q[0],q[1],{a})}
  for(let g=0,n=0;g<800&&n<120;g++){const x=rs(4,180),z=rs(4,128);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z))||S.tem[P.i(x,z)]==2)continue;P.stav.push({n:'sulSut'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.4),sy:rs(.7,1.3)});n++}},
 obsah:{
 klec(P,m){const q=kus(P,m,'sulKlec',2,{st:{a:0}});sv(P,m.x,m.z,9)},
 predpoli(P,m){const J=[];kus(P,m,'sulDruza0',1.1,{},J);kus(P,m,'sulDruza0',1.1,{l:9},J);for(let i=0;i<3;i++){const q=P.misto(m,1,{cesta:0,od:J,l:3});if(q)P.rek('sud',q[0],q[1])}},
 pilire(P,m){const J=[];for(let i=0;i<7;i++)if(!kus(P,m,'sulPilir'+ri(0,1),1.7,{l:7.5,kraj:1},J))break;for(let i=0;i<3;i++){const q=P.misto(m,1,{cesta:0,od:J,l:3.5});if(q)P.rek('sud',q[0],q[1])}},
 // sloup pod klenbou drží strop největší komory
 komora(P,m){const J=[],q=P.misto(m,4.6,{cesta:0,kraj:3,n:300})||P.misto(m,3.6,{cesta:0,kraj:2,n:200});if(!q)return;const s=P.volne(q[0],q[1],5.4)?1:.76;P.st('sulSloup',q[0],q[1],{r:5*s,s,dal:16});J.push({x:q[0],z:q[1]});for(const[a,i]of[[.6,0],[2.4,1],[4.3,2]])sv(P,q[0]+sin(a)*7.4*s,q[1]+cos(a)*6.4*s,9,i==1?'#ffd0c0':'#ffb060',1.1,3);for(let i=0;i<2;i++)kus(P,m,'sulDruza0',1.1,{l:9},J)},
 krystaly(P,m){const J=[];for(let i=0;i<6;i++){const v=i<3,q=kus(P,m,'sulDruza'+(v?1:0),v?1.7:1.1,{l:6.5},J);if(!q)break;sv(P,q[0],q[1]+1.5,v?9:6,los(['#ffc8d0','#ffd8c0']),1.05,1.6)}},
 solanka(P,m){const J=[];kus(P,m,'sulPumpa',1.5,{},J);kus(P,m,'sulDruza0',1.1,{l:8},J)},
 kaple(P,m){const q=P.misto(m,2,{cesta:0,kraj:1,n:150,nej:[m.x,m.z-20]});if(!q)return;P.st('sulOltar',q[0],q[1],{r:1.8});m.kam=q;for(const s of[-1,1])if(P.volne(q[0]+s*5.6,q[1]+.5,2.2)&&!P.holo.has(P.i(q[0]+s*5.6,q[1]+.5)))andel(P,q[0]+s*5.6,q[1]+.5,{s:.9,a:-s*.35,c:[1.45,1.25,1.25]});sv(P,q[0],q[1]+3,10,'#ffd098',1.3,2.4);const J=[{x:q[0],z:q[1]}];for(let i=0;i<4;i++)kus(P,m,'sulLavice',1.5,{l:4.4,st:{a:rs(-.15,.15),r:0,rr:[[-1.2,0,.6],[1.2,0,.6]]}},J)},
 stola(P,m){const J=[];kus(P,m,'sulPilir0',1.7,{},J);kus(P,m,'sulDruza0',1.1,{},J)},
 cerpadla(P,m){const J=[];kus(P,m,'sulPumpa',1.5,{},J);kus(P,m,'sulPumpa',1.5,{l:8},J);sv(P,m.x,m.z,9)},
 zaval(P,m){const J=[];for(let i=0;i<3;i++)kus(P,m,'sulPilir'+ri(0,1),1.7,{l:7},J)},
 sloj(P,m){const J=[];kus(P,m,'sulDruza1',1.7,{},J);kus(P,m,'sulPilir1',1.7,{l:7},J);sv(P,m.x,m.z,10,'#ffb868',.9)},
 kantyna(P,m){const J=[{x:m.x,z:m.z}];kus(P,m,'sulLavice',1.4,{l:4,st:{r:0,rr:[[-1.2,0,.6],[1.2,0,.6]]}},J);sv(P,m.x,m.z-1,8,'#ffb060',1.1,2)},
 lampovna(P,m){sv(P,m.x,m.z-1,9,'#ffc070',1.3,2.2)},
 zakouti(P,m){kus(P,m,'sulDruza1',1.7);sv(P,m.x,m.z,7,'#ffc8d0',.9)}}};
export const sul=S=>postavPatro(S,STYL);
