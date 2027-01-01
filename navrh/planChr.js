// Katedrála: loď s pilíři, křížení, kaple, rajský dvůr a krypta v jedné budově. Na podlahu křížení dopadá světlo rozety. Půdorys vymýšlí generátor pokaždé znovu.
// Úkol patra: zhasnout čtyři zastavení křížové cesty. S každým potemní jeho místo, po posledním se otevře kněžiště.
import{rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';import{postavPatro}from'./kostraPatra.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math,MW=92;
// témata: 0 mramor, 1 parkety, 2 zahrada dvora, 3 krypta
const DRUHY={
 lod:{n:['The Nave','The Long Nave'],r:[19,18],tem:0,rezy:['modli']},
 dvur:{n:['The Cloister','The Green Court'],r:[19,15],tem:2,rezy:['stoji','hlidka']},
 krypta:{n:['The Undercroft','The Lower Church'],r:[19,13],tem:3,rezy:['spi','stoji']},
 rameno:{n:['The Silent Arm','The Pilgrims’ Arm'],r:[18,11],tem:0,rezy:['stoji','modli']},
 kaple:{n:['The Lady Chapel','The Chapel of Names'],r:[14,11],tem:0,rezy:['modli']},
 kapitula:{n:['The Chapter House','The Council Room'],r:[14,11],tem:1,rezy:['stoji']},
 hrobky:{n:['The Knights’ Aisle','The Tomb Hall'],r:[17,11],tem:3,rezy:['spi','stoji']},
 kur:{n:['The Singing School','The Lower Choir'],r:[15,11],tem:0,rezy:['modli','stoji']}};
const sve=(P,x,z,k)=>{P.st('chrSvicen',x,z,{r:.45});sv(P,x,z,8.5,'#ffae58',1.1,2.4,k)},sv=(P,x,z,r=8,c='#ffae58',i=1.05,y=2.4,k)=>{P.svetlo(x,z,r,c,i,y);if(k!=null)P.sv[P.sv.length-1].m=k};
const kus=(P,m,n,r,o={},J)=>{const q=P.misto(m,o.v||r,{cesta:0,od:J,l:o.l??5,kraj:o.kraj,ukraje:o.ukraje});if(!q)return null;J?.push({x:q[0],z:q[1]});if(n)P.st(n,q[0],q[1],{r,a:0,...o.st});return q};
// pravidelné řady: body mřížky, které padnou do místa a mimo cesty
const rady=(P,m,dx,dz,r,f,o={})=>{let n=0;const x0=m.x+(o.x||0),z0=m.z+(o.z||0);for(let b=-4;b<5;b++)for(let a=-4;a<5;a++){const x=x0+a*dx,z=z0+b*dz;if(P.S.rm[P.i(x,z)]!=m.id||!P.volne(x,z,r)||P.holo.has(P.i(x,z)))continue;f(x,z,n++)}return n};
const STYL={kde:2,jm:'chr',boss:{w:29,h:13,c:6,n:'The High Altar',tem:0,hraz:2},druhy:DRUHY,nutne:['lod','dvur','krypta'],nBoj:[6,8],
 predpoli:{n:['The Crossing','The Screen'],druh:'krizeni',rx:19,rz:11,tem:0},straz:{n:['The Chained Library','The Scriptorium'],druh:'knihovna',rx:16,rz:11,tem:1},kram:{n:'The Sacristy',druh:'sakristie',rx:10,rz:8,tem:1},udalost:{n:['The Bell Ringers’ Room','The Confessional'],druh:'zvonice',rx:10,rz:8,tem:0},zakouti:{n:['The Anchorhold','The Blind Chapel'],druh:'zakouti',rx:9,rz:7.5,tem:0},start:{n:'The West Door',druh:'dvere',rx:12,rz:8,tem:0},
 rozloz:{tem:0,temUl:0,mezera:1.1,okraj:1.0,hran:1,vlny:.6,dalUl:9,sirUl:4},cesty:[1.6,1.4,null],poklad:{n:'The Reliquary',ven:1,tem:0},
 tt:T=>[T[0],{...T[1],vz:null},{...T[2],n:'Cloister garden',zem:'louka',cast:'list',key:'#9fb0d0',amb:'#2c3648',ob:['mech','listi','listi']},{...T[3],zem:'desky',key:'#a8b0c0',amb:'#30343e'}],
 bossObsah(P,m,bo){P.st('chrOltar',bo.x,bo.z-9,{r:2.2});sv(P,bo.x,bo.z-6,13,'#ffc070',1.5,3);for(const q of[-1,1]){sve(P,bo.x+q*20,bo.z-5);sve(P,bo.x+q*12,bo.z+8);P.st('chrPilir',bo.x+q*18,bo.z+3,{r:1.5})}},
 ukol(P,L){const kv=mich(L.slice(1,-1).filter(l=>l.m.typ=='boj'&&!l.odb).map(l=>l.m)),z=[];P.zast=[];for(const m of[...kv.filter(m=>!m.cesta).slice(0,2),...kv]){if(z.length>3||z.includes(m))continue;const q=P.misto(m,1.9,{cesta:0,kraj:1,od:P.ukolMista,l:20});if(!q)continue;const i=z.length;z.push(m);m.hlavni=1;P.st('chrZastav',q[0],q[1]-1.5,{r:.9});sv(P,q[0],q[1],8,'#ffd080',1.4,2.6,m.id);P.zast.push([q[0],q[1]+.8]);P.ukolMista.push({x:q[0],z:q[1]+.8})}if(z.length<4)return'zastavení';P.zhas=[0,0,0,0];P.zhasM=z.map(m=>m.id)},
 ozdoby(P,L){const{S}=P;for(const l of L)for(let i=0;i<(l.odb?2:4);i++){const q=P.misto(l.m,.9,{cesta:0,kraj:1,od:[...P.ukolMista,...P.veci,...P.stav.filter(v=>v.n=='chrSvicen')],l:6.5});if(q)sve(P,q[0],q[1],l.m.id)}
  for(let g=0,n=0;g<800&&n<90;g++){const x=rs(4,180),z=rs(4,128);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z)))continue;const tr=S.tem[P.i(x,z)]==2;P.stav.push({n:tr?'hrbTrava'+(n%2):'chrSut'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.3),sy:rs(.7,1.2)});n++}},
 // světla míst se zastavením pohasnou s jeho svícemi
 hotovo(P){for(const l of P.sv)if(l.m!=null){const i0=l.i,j=P.zhasM.indexOf(l.m);if(j>=0)Object.defineProperty(l,'i',{get:()=>i0*(P.zhas[j]?.12:1)})}},
 obsah:{
 dvere(P,m){sv(P,m.x,m.z,10)},
 // světlo rozety na podlaze křížení: kruh barevných skvrn, okno samo by kamera neukázala
 krizeni(P,m){const B=['#e0402c','#3468e8','#e8a428','#8048e0','#2cb080','#e87428'],x=m.x,z=m.z;for(let i=0;i<12;i++){const a=(i+.5)*PI/6;P.svetlo(x+sin(a)*7.4,z+cos(a)*6.6,2.9,B[i%6],2.1,.6);if(i%2)P.svetlo(x+sin(a)*3.7,z+cos(a)*3.3,2.3,B[(i+3)%6],1.9,.6)}P.svetlo(x,z,2.4,'#ffe8c0',2.2,.6);const J=[];for(let i=0;i<2;i++)kus(P,m,'chrPilirV',2,{l:12,kraj:1,v:2.3},J)},
 lod(P,m){rady(P,m,13,9,1.8,(x,z)=>P.st('chrPilir',x,z,{r:1.5}),{x:6.5});rady(P,m,13,5,1.7,(x,z,i)=>{if(rn()<.75)P.st('chrLavice',x,z,{a:rs(-.06,.06),rr:[[-1.5,0,.55],[1.5,0,.55]]})});for(const q of[-1,1]){P.st('chrLustr',m.x+q*6,m.z-4);sv(P,m.x+q*6,m.z-4,8,'#ffb868',.85,4,m.id)}m.kam=[m.x,m.z-30]},
 // rajský dvůr: ambit dokola za nízkou zídkou s arkádou, uprostřed kašna
 dvur(P,m,l){const{S}=P,w=max(8,l.rx-7),h=max(6,l.rz-6.5),x=m.x,z=m.z;P.barva((u,v)=>S.rm[P.i(u,v)]==m.id&&!(abs(u-x)<w-1&&abs(v-z)<h-1),0);const o=P.cesty.flatMap(c=>kroky(c,1.5).filter(q=>abs(q[0]-x)<w+3&&abs(q[1]-z)<h+3).map(q=>[q[0],q[1],2.8]));P.hraz([[x-w,z-h],[x+w,z-h],[x+w,z+h],[x-w,z+h],[x-w,z-h]],{zdi:1,n:'chrArkada',l:2.6,t:9,sir:1.05,otv:[...o,[x,z+h,2.6],[x+los([-1,1])*w,z,2.6]]});const J=[];kus(P,m,'chrKasna',2,{kraj:2},J);kus(P,m,'chrStrom',.9,{l:6},J);kus(P,m,'chrStrom',.9,{l:6},J);sv(P,x,z,12,'#a8c0f0',.9,4,m.id)},
 krypta(P,m){rady(P,m,11,9,1.6,(x,z)=>P.st('chrPilirK',x,z,{r:1.3}));const J=[];for(let i=0;i<5;i++)kus(P,m,'chrSarkofag',1.5,{l:5.5,v:1.9,st:{a:rs(-.1,.1)}},J)},
 rameno(P,m){const J=[];for(let i=0;i<3;i++)kus(P,m,'chrTumba',1.9,{l:7,st:{r:0,rr:[[-1.2,0,1],[1.2,0,1]]}},J);kus(P,m,'chrZpoved',1.6,{l:6,ukraje:3},J)},
 kaple(P,m){const q=P.misto(m,2.2,{cesta:0,kraj:1,n:200,nej:[m.x,m.z-20]});if(q){P.st('chrOltar',q[0],q[1],{r:2.2,s:.8});m.kam=q;sv(P,q[0],q[1]+3,10,'#ffc070',1.2,2.6,m.id)}const J=q?[{x:q[0],z:q[1]}]:[];for(let i=0;i<4;i++)kus(P,m,'chrLavice',1.5,{l:4,st:{r:0,rr:[[-1.5,0,.55],[1.5,0,.55]]}},J)},
 kapitula(P,m){const J=[];for(let i=0;i<4;i++)kus(P,m,'chrLavice',1.5,{l:4,ukraje:3,st:{a:rn()<.5?0:PI/2,r:0,rr:[[0,0,.8]]}},J);kus(P,m,'chrPult',.9,{},J)},
 hrobky(P,m){const J=[];for(let i=0;i<6;i++)if(!kus(P,m,los(['chrTumba','chrSarkofag']),1.7,{l:6,v:2},J))break},
 kur(P,m){rady(P,m,7,4.4,1.6,(x,z)=>{if(rn()<.8)P.st('chrLavice',x,z,{rr:[[-1.5,0,.55],[1.5,0,.55]]})});kus(P,m,'chrPult',.9)},
 knihovna(P,m){const J=[];for(let i=0;i<6;i++){const q=P.misto(m,2,{cesta:0,kraj:1,od:J,l:5});if(!q)break;J.push({x:q[0],z:q[1]});P.hraz([[q[0]-3.6,q[1]],[q[0]+3.6,q[1]]],{zdi:1,n:'chrPolice',l:2.4,t:6,sir:1})}kus(P,m,'chrPult',.9,{l:4},J)},
 sakristie(P,m){kus(P,m,'chrZpoved',1.6,{ukraje:3},[{x:m.x,z:m.z}]);sv(P,m.x,m.z-1,8)},
 zvonice(P,m){kus(P,m,'chrZvonP',1.3,{},[{x:m.x,z:m.z}]);sv(P,m.x,m.z-1,8)},
 zakouti(P,m){kus(P,m,'chrTumba',1.9,{st:{r:0,rr:[[-1.2,0,1],[1.2,0,1]]}});sv(P,m.x,m.z,7)}}};
export const chr=S=>postavPatro(S,STYL);
