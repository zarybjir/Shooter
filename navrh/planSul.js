// Solný důl: jeskyně kolem velké komory se solným sloupem, vytěžené pole s pilíři, solanková jezírka, kaple horníků a koleje.
// Úkol patra: od střelmistra dotlačit vozík s prachem po kolejích k solné zátce a odstřelit ji. Vozík jede, jen když je hrdina u něj, a skřípe, takže budí okolí.
import{Plan,rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math;
// témata: 0 solná krusta, 1 skála (kaple a štoly), 2 prkna u kolejí, 3 solanka
export function sul(S){
 const P=new Plan(S,4),zr=rn()<.5,X=x=>zr?184-x:x,p=(x,z)=>[X(x),z],b=l=>hladce(l.map(q=>p(...q)),6),A=a=>zr?-a:a,z_=(t,n,x,z,o)=>P.zona(t,{n,x:X(x),z,...o});
 // nepravidelná jeskyně
 const je=(x,z,a,c,v=.13)=>{const f=rn()*6,g=rn()*6;return(u,w)=>{const q=atan2(u-X(x),w-z);return hypot((u-X(x))/a,(w-z)/c)<1+v*sin(q*3+f)+v*.7*sin(q*5+g)+v*.3*sin(q*11+f)}};
 const st=z_('start','The Lift',16,110),po=z_('boj','The Pillar Workings',54,98,{hlavni:1}),vo=z_('boj','The Great Chamber',100,76,{hlavni:1}),kr=z_('boj','The Crystal Gallery',40,38,{hlavni:1}),so=z_('boj','The Brine Pools',150,104),ka=z_('boj','The Miners’ Chapel',156,38,{hlavni:1}),st2=z_('boj','The Long Drift',20,72),sv_=z_('straz','The Old Seam',166,72),
  kn=z_(rn()<.5?'kram':'udalost','The Canteen',69,49),pr=z_(kn.typ=='kram'?'udalost':'kram','The Powder Store',102,116),pk=z_('poklad','The Paymaster’s Office',12,38),bo=z_('boss','The Blind Hall',100,24);
 // ---- prostory a štoly ----
 const kol=b([[46,100],[58,106],[74,104],[86,92],[84,74],[90,58],[100,54],[100,44]]);
 P.ulice(st2,b([[18,106],[14,90],[20,72],[26,56],[36,46]]),5,1);P.ulice(po,b([[18,108],[32,106],[46,98]]),5.5,1);P.pln(st,je(16,110,12,10),1);P.pln(po,je(54,98,22,15),0);P.ulice(vo,b([[72,100],[84,92],[90,84]]),6.5,0);P.ulice(vo,b([[38,44],[56,54],[74,64],[88,70]]),5.5,0);
 P.pln(so,je(150,104,24,15),3);P.ulice(so,b([[116,86],[128,92],[140,100]]),6,1);P.ulice(vo,b([[112,66],[128,52],[142,44]]),5.5,1);P.pln(ka,je(156,36,20,14,.06),1);P.ulice(sv_,b([[160,46],[168,60],[166,76],[160,92]]),5.5,0);P.pln(sv_,je(167,70,11,10),0);
 P.pln(vo,je(100,76,27,20,.09),0);P.pln(kr,je(42,36,19,15),0);P.pln(kn,je(68,48,8,6,.05),1);P.ulice(kn,b([[70,50],[72,58]]),3,1);P.ulice(kn,b([[56,42],[64,47]]),3,1);P.pln(pr,je(104,116,11,7,.06),2);P.ulice(pr,b([[74,106],[86,114],[100,116]]),3.2,1);P.ulice(pr,b([[110,114],[122,108],[134,106]]),3.2,1);
 P.pln(pk,(u,w)=>abs(u-X(10))<5&&abs(w-38)<5,2);P.ulice(pk,[p(14,38),p(30,38)],1.9,2);P.ulice(vo,[p(100,60),p(100,50)],5,0);P.ulice(vo,[p(100,50),p(100,38)],2,0);P.pln(bo,(u,w)=>abs(u-X(100))<29+1.5*sin(w*.5)&&abs(w-24)<12.4+1*sin(u*.35),0);P.ulice(bo,[p(100,37),p(100,34)],2,0);
 // ---- koleje a cesty ----
 P.cesta(kol,2.5,2,{volno:3});P.volno(b([[18,106],[14,90],[20,72],[26,56],[36,46]]),2.8);P.volno(b([[38,44],[56,54],[74,64],[88,70]]),2.8);P.volno(b([[112,66],[128,52],[142,44]]),2.8);P.volno(b([[116,86],[128,92],[140,100]]),2.8);P.volno(b([[160,46],[168,60],[166,76],[160,92]]),2.8);
 for(const[x,z,a]of kroky(kol,2.2))P.stav.push({n:'sulKolej',x,z,a:a,s:1,sy:1});
 // solanka: jezírka s hrázkami mezi nimi
 for(const[x,z,a,c]of[[140,110,6,4.2],[156,112,7,3.6],[164,100,5,4.6],[150,97,6,3.2]]){const f=rn()*6;P.vloz((u,w)=>hypot((u-X(x))/a,(w-z)/c)<1+.16*sin(atan2(u-X(x),w-z)*3+f),3)}
 // propast po staré těžbě v komoře a v dlouhé štole
 P.vloz(je(118,84,5,4,.2),8);
 const br=P.brana(bo,X(100),39,'z');P.brana(pk,X(17),38,'x');
 P.zatop(st);
 // ---- skalní okraj ----
 P.okraj('sulSkala',3);
 const s=(n,x,z,o={})=>P.st(n,X(x),z,{...o,a:A(o.a||0)}),sv=(x,z,r=8,c='#ffb060',i=1.2,y=2.2)=>P.svetlo(X(x),z,r,c,i,y),lam=(x,z)=>{s('sulLampa',x,z,{r:.3,a:rs(-3,3)});sv(x,z,8.5,'#ffb468',1.05)};
 s('sulKlec',13,104,{r:2});lam(22,113);
 // pilíře ponechané pod stropem
 for(const[x,z]of[[42,91],[54,89],[66,93],[46,107],[64,110],[36,98]])if(P.volne(X(x),z,1.9)&&odCary(X(x),z,kol)[0]>4.6)s('sulPilir'+ri(0,1),x,z,{r:1.7,a:rn()*6});for(const[x,z]of[[50,96],[30,109],[68,100]])lam(x,z);
 // velká komora: sloup pod klenbou
 s('sulSloup',104,74,{r:5,dal:16,sy:1});for(const[a,i]of[[.6,0],[2.4,1],[4.3,2]])sv(104+sin(a)*8,74+cos(a)*6.4,9,i==1?'#ffd0c0':'#ffb060',1.3,3);for(const[x,z]of[[82,66],[120,70],[92,92]])lam(x,z);
 for(const[x,z,k]of[[28,34,2],[38,27,2],[52,33,1],[46,47,1],[30,46,1]]){s('sulDruza'+(k-1),x,z,{r:k>1?1.7:1.1,a:rn()*6});sv(x,z+1.5,k>1?9:6,los(['#ffc8d0','#ffd8c0']),1.15,1.6)}lam(24,38);
 for(const[x,z]of[[146,28],[168,30],[146,46]])lam(x,z);s('sulOltar',157,27,{r:1.8});sv(157,30,10,'#ffd098',1.6,2.4);for(const[x,z]of[[149,36],[163,36],[149,42],[163,42]])s('sulLavice',x,z,{rr:[[-1.2,0,.6],[1.2,0,.6]]});
 for(const[x,z]of[[160,108],[142,98],[134,90]])lam(x,z);s('sulPumpa',168,110,{r:1.5});lam(162,66);lam(172,78);s('sulVydreva',20,80,{});s('sulVydreva',66,60,{a:PI*.3});s('sulVydreva',128,92,{a:PI*.35});s('sulVydreva',164,54,{});lam(17,86);lam(25,62);lam(66,54);lam(126,56);lam(66,45);
 for(const q of[[98,119],[109,118],[112,114]])P.rek('sud',X(q[0]),q[1],{i:1});lam(102,112);lam(10,40);for(const[x,z]of[[78,16],[122,16],[78,33],[122,33]]){s('sulDruza1',x,z,{r:1.7,a:rn()*6});sv(x,z+2,9,'#ffc8c8',1.1,1.8)}
 for(let g=0,n=0;g<700&&n<120;g++){const x=rs(6,178),z=rs(6,126);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z))||S.tem[P.i(x,z)]==2)continue;P.stav.push({n:'sulSut'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.4),sy:rs(.7,1.3)});n++}
 const g=(m,x,z,o={})=>P.skupina(m,X(x),z,{...o,cesta:o.cesta?.map(q=>p(...q))});
 g(st2,18,78,{rez:'spi',r:3.5,pod:.8});g(po,54,98,{r:4.5,pod:1.3});g(vo,92,84,{rez:'hlidka',cesta:[[84,78],[94,92],[112,90]],r:3,pod:.9});g(vo,112,64,{r:4.5,pod:.8});g(kr,38,38,{r:5,pod:1.2});g(so,150,105,{rez:'spi',r:3.6});g(ka,156,39,{rez:'modli',r:4,pod:1.3,k:p(156,24)});g(sv_,166,70,{r:4.5});
 P.kol=kol;P.zatka=[X(100),41.5];P.mody=['sulVozik','sulZatka'];P.vz={d:0,x:kol[0][0],z:kol[0][1],a:0};P.delka=kol.reduce((a,q,i)=>i?a+hypot(q[0]-kol[i-1][0],q[1]-kol[i-1][1]):0,0);
 // vozík a zátka se kreslí podle stavu úkolu
 P.kresli=(S,sv,spr,t,nb0,vi)=>{const v=P.vz,U=S.C.G.plU;if(!U)return;if(U.n<2&&nb0(v.x,v.z,3)&&vi(v.x,v.z)){S.d.sulVozik.dej(v.x,.0,v.z,1,0,v.a,v.jede?sin(t*31)*.012:0);sv.dej(v.x,v.z,6,'#ffb468',1,1.8)}if(U.n<2&&nb0(...P.zatka,5))S.d.sulZatka.dej(P.zatka[0],0,P.zatka[1],1)};
 const K=P.hotovo(st,{jm:'sul',boss:bo,brana:br,zkratka:null,zona0:vo,bezOkraje:1,/* chladné světlo proti teplým lampám, růžová zůstává jen v krystalech */tt:T=>[{...T[0]},{...T[1],zem:'jeskyne'},{...T[2],vz:null},{...T[3]}].map(q=>({...q,key:'#a4b4d2',amb:'#2b3044',rim:'#c4cce8',stin:'#0c0e1a'}))});P.chyba=P.souvisla(st,[[br.x,br.z+4],...kroky(kol,8).map(q=>[q[0],q[1]])]);return K}
