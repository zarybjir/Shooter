// Utopená ves: náměstí, dvory a mola propojené uličkami mezi domy, kostel v laguně a kanál napříč vsí. Půdorys vymýšlí generátor pokaždé znovu.
// Úkol patra: ve škole leží klika od stavidla, u mlýna se jí stavidlo zvedne, voda opadne a dveře kostela povolí.
import{rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';import{postavPatro}from'./kostraPatra.js';import{model,sarkofagy}from'./domPlan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math,MW=92;
// témata: 0 dlážděná ulice, 1 zarostlý dvůr, 2 dlaždice kostela, 3 prkna (domy a mola)
const DRUHY={
 skola:{n:['The Schoolyard','The Playground'],r:[17,13],tem:1,rezy:['stoji']},
 mlyn:{n:['The Mill Race','The Tide Mill'],r:[17,13],tem:1,rezy:['stoji']},
 trh:{n:['Market Square','The Fish Market'],r:[20,13],tem:0,rezy:['stoji','hlidka']},
 mola:{n:['Fishers’ Row','The Landing','The Net Wharf'],r:[21,13],tem:3,rezy:['stoji','spi']},
 dvur:{n:['Tanners’ Yard','Coopers’ Yard','The Wash House'],r:[14,11],tem:0,rezy:['stoji','spi']},
 zahrada:{n:['The Allotments','The Parson’s Garden'],r:[16,12],tem:1,rezy:['spi','stoji']},
 kameny:{n:['The Stepping Stones','The Ford'],r:[17,12],tem:1,rezy:['spi','stoji']},
 studna_:{n:['The Pump Green','The Crossroads'],r:[14,11],tem:0,rezy:['hlidka','stoji']}};
const sv=(P,x,z,r=8,c='#ffb060',i=1.15,y=2.6)=>P.svetlo(x,z,r,c,i,y),lam=(P,x,z)=>{P.st('vesLampa',x,z,{r:.35,a:rs(-.6,.6)});sv(P,x,z+.5)};
const kus=(P,m,n,r,o={},J)=>{const q=P.misto(m,r,{cesta:0,od:J,l:o.l??5,kraj:o.kraj,ukraje:o.ukraje});if(!q)return null;J?.push({x:q[0],z:q[1]});if(n)P.st(n,q[0],q[1],{r,...o.st,a:o.st?.a??rs(-.5,.5)});return q};
const STYL={kde:3,jm:'ves',boss:{w:28,h:14,pas:10,druh:3,brana:15,hraz:4,n:'The Drowned Church',tem:2},druhy:DRUHY,nutne:['skola','mlyn'],nBoj:[6,8],
 predpoli:{n:['The Church Steps','The Causeway Green'],druh:'predpoli',rx:18,rz:10,tem:0},straz:{n:['The Churchyard','The Drowned Plot'],druh:'hrbitov',rx:15,rz:11,tem:1},kram:{n:['The Lamplighter Inn','The Ferry Inn'],druh:'hostinec',rx:10,rz:8,tem:3},udalost:{n:['The Net Loft','The Rope Loft'],druh:'puda',rx:10,rz:8,tem:3},zakouti:{n:['The Back Step','The Blind Alley'],druh:'zakouti',rx:9,rz:7.5,tem:0},start:{n:'The Ferry Steps',druh:'prevoz',rx:11,rz:9,tem:0},
 rozloz:{tem:0,temUl:0,mezera:1.27,okraj:1.02,vlny:3.2,dalUl:13,sirUl:4.7},cesty:[2.6,2.2,0],poklad:{n:'The Bell Cellar',ven:1,tem:3},
 tt:T=>[T[0],{...T[1],zem:'louka'},T[2],{...T[3],zem:'prkna',vz:null}],
 // kanál od kraje ke kraji a voda u mol; cesty zůstanou suché a vznikne na nich most
 voda(P,L){const{S}=P,a=rn()<.5,A=a?[[rs(30,150),2],[rs(40,144),66],[rs(30,150),130]]:[[2,rs(30,100)],[92,rs(30,104)],[182,rs(30,100)]],c=hladce([A[0],[(A[0][0]+A[1][0])/2+rs(-16,16),(A[0][1]+A[1][1])/2+rs(-10,10)],A[1],[(A[1][0]+A[2][0])/2+rs(-16,16),(A[1][1]+A[2][1])/2+rs(-10,10)],A[2]],8);P.kanal=c;
  for(const[,,k]of P.pruh(c,3.5))if(S.t[k]==1&&!P.holo.has(k)&&S.rm[k]!=P.zmb.id)S.t[k]=3;
  for(const l of L)if(l.druh=='mola'){const d=P.dlazdice(l.m),z0=l.m.z+1,n=rs(0,7);for(const k of d){const x=k%MW*2+1,z=(k/MW|0)*2+1;if(z>z0+1&&((x+n)%15+15)%15>5.4&&!P.holo.has(k)&&S.t[k]==1)S.t[k]=3}}
  for(const l of L)if(l.druh=='kameny'){const u=rs(.16,.24),n=rn()*9;for(const k of P.dlazdice(l.m)){const x=k%MW*2+1,z=(k/MW|0)*2+1;if(S.t[k]==1&&!P.holo.has(k)&&sin(x*u+n)+cos(z*u*1.3+n)>.55)S.t[k]=3}}},
 deli(P,L){},
 bossObsah(P,m,bo){const{S}=P,x=bo.x,z=bo.z;P.hraz([[x-28,z-14],[x-28,z+14],[x+28,z+14],[x+28,z-14],[x-28,z-14]],{n:'vesKostelZ',l:2.5,t:6,sir:1.2,otv:[[x,z+14,2.4]]});for(const[a,b]of[[-18,5],[-18,-5],[18,5],[18,-5]])P.st('vesLavice',x+a,z+b,{a:(a<0?1:-1)*.12,rr:[[-1.3,0,.7],[1.3,0,.7]]});P.st('vesOltar',x,z-10,{r:1.6});sv(P,x,z-8,10,'#b8f0e0',1.2,2);sv(P,x-24,z+9,7,'#ffb060',.9,1.6);sv(P,x+24,z+9,7,'#ffb060',.9,1.6);P.st('vesKostel',x,z,{strecha:m.id,dal:34});
  /* andělé z potopeného hřbitova: z laguny kolem kostela trčí jen od pasu nahoru */for(const[a,b,n]of[[-13,18.6,0],[13,18.6,1],[-25,18.4,1],[25,18.4,0],[-33,6,0],[33,6,0],[-33.5,-7,1],[33.5,-7,0]])if(P.tile(x+a,z+b)==3){model(P,n?'andel_otoceny':'andel_placici',x+a,z+b,{y:-2.7,r:1,a:-Math.sign(a)*.3+rs(-.15,.15),c:[.72,.98,.92]});sv(P,x+a,z+b+2,5.5,'#8fe0d0',.6,3)}for(const q of[-1,1]){P.st('vesLampa',x+q*3.4,z+21.5,{r:.35});sv(P,x+q*3.4,z+20,9,'#ffb060',1.4,2.4)}},
 zaver(P,L){// most: zábradlí tam, kde cesta kříží kanál
  const{S}=P;for(const e of P.hrany_)for(const[x,z,a]of kroky(e.cara,2))for(const s of[-1,1]){const d=(e.hl?2.6:2.2)+1,X=x+cos(a)*d*s,Z=z-sin(a)*d*s;if(P.tile(X,Z)==3&&P.tile(x,z)==1&&odCary(x,z,P.kanal)[0]<5&&!P.stav.some(v=>v.n=='vesZabr'&&hypot(v.x-X,v.z-Z)<1.6)&&!P.cesty.some(c=>c!=e.cara&&odCary(X,Z,c)[0]<2.2))P.hraz([[X-sin(a)*1,Z-cos(a)*1],[X+sin(a)*1,Z+cos(a)*1]],{n:'vesZabr',l:2,t:9,sir:.8})}
  P.domy()},
 ukol(P,L){const f=d=>L.find(l=>l.druh==d).m,sk=f('skola'),ml=f('mlyn'),q=P.misto(sk,1.8,{cesta:0,kraj:2}),w=ml.stav||P.misto(ml,1.8,{cesta:0});if(!q||!w)return'úkol';sk.hlavni=ml.hlavni=1;P.skola=sk;P.klika=q;P.stav_=w;P.mody=['vesKlika'];P.ukolMista.push({x:q[0],z:q[1]},{x:w[0],z:w[1]})},
 ozdoby(P,L){const{S}=P;let i=0;for(const e of P.hrany_)for(const[x,z,a]of kroky(e.cara,e.hl?14:18)){const s=i++%2?1:-1,d=(e.hl?2.6:2.2)+1.2,X=x+cos(a)*d*s,Z=z-sin(a)*d*s;if(!P.volne(X,Z,.6)||P.cesty.some(c=>odCary(X,Z,c)[0]<2.4)||[...P.ukolMista,...P.veci].some(v=>hypot(v.x-X,v.z-Z)<3.5)||P.stav.some(v=>v.n=='vesLampa'&&hypot(v.x-X,v.z-Z)<9))continue;lam(P,X,Z)}
  for(let g=0,n=0;g<900&&n<70;g++){const x=rs(4,180),z=rs(4,128),k=P.i(x,z);if(S.t[k]!=3)continue;n++;P.stav.push({n:'vesRakos'+(n%2),x,z,a:rn()*6.3,s:rs(.8,1.3),sy:rs(.8,1.3)})}
  for(let g=0,n=0;g<500&&n<70;g++){const x=rs(4,180),z=rs(4,128),k=P.i(x,z);if(S.t[k]!=1||S.tem[k]!=1||P.holo.has(k))continue;n++;P.stav.push({n:'hrbTrava'+(n%2),x,z,a:rn()*6.3,s:rs(.8,1.3),sy:rs(.8,1.3)})}},
 K:(P,bo)=>({kostel:{x:bo.x,z:bo.z},strZ:(x,z)=>abs(x-bo.x)<31&&z<bo.z-11&&z>bo.z-25}),
 obsah:{
 prevoz(P,m){const q=kus(P,m,'vesLod',1.6,{ukraje:3,st:{a:rn()*6}});sv(P,m.x,m.z-2,8);},
 predpoli(P,m){const J=[];kus(P,m,'vesKriz',.8,{},J);kus(P,m,'vesStrom',.9,{kraj:2},J)},
 skola(P,m){const J=[];kus(P,m,'kolotocV',1.9,{kraj:2},J);kus(P,m,'vesHoup',.9,{kraj:1,st:{r:.9}},J);kus(P,m,'vesStrom',.9,{},J);sv(P,m.x,m.z,9)},
 // mlýn: kolo u kraje, stavidlo přes náhon; náhon je pruh vody za ním
 mlyn(P,m){const{S}=P,J=[],q=P.misto(m,2.6,{cesta:0,kraj:3,n:200})||P.misto(m,1.8,{cesta:0,kraj:2});if(!q)return;for(const[,,k]of P.pruh([[q[0]-16,q[1]-4],[q[0]+16,q[1]-4]],2.2))if(S.rm[k]==m.id&&S.t[k]==1&&!P.holo.has(k))S.t[k]=3;P.st('vesStavidlo',q[0],q[1]-3.4,{rr:[[-2,0,.8],[2,0,.8]]});m.stav=[q[0],q[1]-.2];J.push({x:q[0],z:q[1]});sv(P,q[0],q[1],9,'#ffb060',1.3);const w=P.misto(m,1.8,{cesta:0,od:J,l:7,ukraje:2});if(w)P.st('vesMlyn',w[0],w[1],{r:2.6,a:rn()<.5?PI/2:-PI/2})},
 trh(P,m){const J=[];kus(P,m,'pumpaV',1.1,{kraj:3},J);for(let i=0;i<3;i++)kus(P,m,'vesStan',1.6,{l:7},J);kus(P,m,'vesStrom',.9,{},J)},
 mola(P,m){const J=[];for(let i=0;i<2;i++)kus(P,m,'vesSite',.9,{l:7},J);const d=P.dlazdice(m).filter(k=>P.S.t[k]==3);for(let i=0;i<3&&d.length;i++){const k=los(d),x=k%MW*2+1,z=(k/MW|0)*2+1;if(J.some(q=>hypot(q.x-x,q.z-z)<6))continue;J.push({x,z});P.stav.push({n:'vesLodka',x,z,a:rn()*6,s:1,sy:1,dal:4})}for(let i=0;i<4;i++)kus(P,m,'vesKul',.3,{l:3,ukraje:1},J);sv(P,m.x,m.z+3,9)},
 dvur(P,m){const J=[];kus(P,m,'vesStan',1.6,{},J);kus(P,m,'vesStul',1,{},J);for(let i=0;i<2;i++){const q=P.misto(m,1,{cesta:0,od:J,l:4});if(q)P.rek(los(['bedna','lahve','sud0']),q[0],q[1])}sv(P,m.x,m.z-2,8)},
 zahrada(P,m){const J=[];kus(P,m,'vesStrom',.9,{kraj:2},J);kus(P,m,'vesStrom',.9,{l:7},J);for(let i=0;i<4;i++){const q=P.misto(m,2,{cesta:0,kraj:1,od:J,l:5});if(!q)break;J.push({x:q[0],z:q[1]});P.hraz(rn()<.5?[[q[0]-3,q[1]],[q[0]+3,q[1]]]:[[q[0],q[1]-3],[q[0],q[1]+3]],{n:'vesPlot',l:2,t:9,sir:.9})}},
 kameny(P,m){const J=[];kus(P,m,'vesKriz',.8,{},J);kus(P,m,'vesStrom',.9,{l:7},J)},
 studna_(P,m){const J=[];kus(P,m,'pumpaV',1.1,{kraj:2},J);kus(P,m,'vesStrom',.9,{l:6},J);kus(P,m,'vesKriz',.8,{l:5},J)},
 hrbitov(P,m){const J=[];kus(P,m,'vesKriz',.8,{kraj:1},J);for(let i=0;i<10;i++){const q=P.misto(m,1,{cesta:0,od:J,l:3});if(!q)break;J.push({x:q[0],z:q[1]});P.st('hrbNahrob'+ri(0,3),q[0],q[1],{r:.45,a:rs(-.3,.3)})}sarkofagy(P,m,2,J,4.5);sv(P,m.x,m.z-2,9,'#a8e0d0',.9)},
 hostinec(P,m){const J=[{x:m.x,z:m.z}];kus(P,m,'vesStul',1,{},J);kus(P,m,'vesStul',1,{},J);sv(P,m.x,m.z-1,8,'#ffb060',1.3,2)},
 puda(P,m){const J=[{x:m.x,z:m.z}];kus(P,m,'vesSite',.9,{},J);kus(P,m,'vesStul',1,{},J);sv(P,m.x,m.z-1,8,'#ffb060',1.3,2)},
 zakouti(P,m){kus(P,m,'vesKriz',.8);sv(P,m.x,m.z,7)}}};
export const ves=S=>postavPatro(S,STYL);
