// Katakomby: plošiny a ochozy nad bezednou propastí, spojené lávkami. Uprostřed prázdna visí ostrov s kostěným sloupem. Půdorys vymýšlí generátor pokaždé znovu.
// Úkol patra: ve třech místech povolit rumpál, každý spustí jeden díl mostu na ostrov.
import{rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';import{postavPatro}from'./kostraPatra.js';import{model,sarkofag,kostnice,oltar}from'./domPlan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math,MW=92;
// témata: 0 desky, 1 mokré cihly cisterny, 2 jeskynní skála, 3 pískovec kaple
const DRUHY={
 kostnice:{n:['The Skull House','The Stacks'],r:[17,12],tem:0,rezy:['stoji','spi']},
 kaple:{n:['The Charnel Chapel','The Bishop’s Chapel'],r:[17,12],tem:3,rezy:['modli']},
 cisterna:{n:['The Cistern','The Black Water'],r:[17,12],tem:1,rezy:['spi','stoji']},
 ochoz:{n:['The Long Shelf','The Far Gallery','The Lower Gallery'],r:[22,10],tem:2,rezy:['hlidka','stoji']},
 zlom:{n:['The Broken Gallery','The Split Floor'],r:[18,12],tem:0,rezy:['stoji','hlidka']},
 kralove:{n:['The Crypt of Kings','The Seven Lids'],r:[16,12],tem:3,rezy:['spi','stoji']},
 svice:{n:['The Candle Hall','The Wax Room'],r:[15,11],tem:0,rezy:['modli','stoji']},
 jeskyne:{n:['The Raw Cave','The Old Dig'],r:[16,12],tem:2,rezy:['spi','stoji']}};
const sv=(P,x,z,r=8,c='#ffb860',i=1,y=2.2)=>P.svetlo(x,z,r,c,i,y),lam=(P,x,z)=>{P.st('katLampa',x,z,{r:.3,a:rs(-3,3)});sv(P,x,z,8.5,'#ffb860',.95)};
const kus=(P,m,n,r,o={},J)=>{const q=P.misto(m,r,{cesta:0,od:J,l:o.l??5,kraj:o.kraj,ukraje:o.ukraje});if(!q)return null;J?.push({x:q[0],z:q[1]});if(n)P.st(n,q[0],q[1],{r,a:rn()*6.3,...o.st});return q};
const DIL=6.1;
const STYL={kde:1,jm:'kat',boss:{w:28,h:14,c:7,pas:20,druh:8,brana:33,most:1,n:'The Hanging Ossuary',tem:0,hraz:2},druhy:DRUHY,nBoj:[6,8],
 predpoli:{n:['The Bridge Head','The Winch Ledge'],druh:'predpoli',rx:19,rz:9,tem:0},straz:{n:['The Plague Ward','The Lazaret'],druh:'spital',rx:14,rz:11,tem:0},kram:{n:'The Candle Seller’s Cell',druh:'cela',rx:10,rz:8,tem:3},udalost:{n:['The Bricked Cell','The Anchorite’s Cell'],druh:'cela',rx:10,rz:8,tem:0},zakouti:{n:['The Empty Niche','The Last Step'],druh:'zakouti',rx:9,rz:7.5,tem:2},start:{n:'The Stair Foot',druh:'schody',rx:11,rz:9,tem:0},
 rozloz:{tem:2,temUl:2,mezera:1.2,okraj:1.02,vlny:4,dalUl:12,sirUl:2.5},cesty:[1.4,1.3,null],poklad:{n:'The Bishop’s Niche',ven:1,tem:3},tt:T=>[T[0],T[1],{...T[2],vz:null},T[3]],
 // most: od brány na předpolí k ostrovu; dlaždice se při stavbě počítají jako podlaha, pak jsou z nich propasti
 deli(P,L){const{S}=P,bo=P.boss_,pre=L[0].m,M=[];for(const[x,z,k]of P.dlazd(bo.x-2,bo.z+13,bo.x+2,bo.z+33)){if(S.t[k]==8||!S.t[k]){S.t[k]=1;S.tem[k]=0;S.rm[k]=P.zmb.id;M.push(k)}}P.most={k:M,x:bo.x,d:[0,0,0]};
  for(const[,,k]of P.dlazd(bo.x-2,bo.z+33,bo.x+2,bo.z+37))if(S.t[k]==8||!S.t[k]){S.t[k]=1;S.rm[k]=pre.id;S.tem[k]=0}},
 voda(P,L){const{S}=P;for(const l of L)if(l.druh=='cisterna')for(let i=0,J=[];i<4;i++){const q=P.misto(l.m,2.2,{cesta:0,kraj:1,od:J,l:7});if(!q)break;J.push({x:q[0],z:q[1]});const a=rs(4,6.5),c=rs(3,4.4),f=rn()*6;P.vloz((u,v)=>S.rm[P.i(u,v)]==l.m.id&&hypot((u-q[0])/a,(v-q[1])/c)<1+.12*sin(atan2(u-q[0],v-q[1])*3+f),3)}
  for(const l of L)if(l.druh=='zlom')for(let i=0;i<2;i++){const q=P.misto(l.m,2.2,{cesta:0,kraj:2});if(q){const a=rs(3.4,5),c=rs(2.6,3.6),f=rn()*6;P.vloz((u,v)=>S.rm[P.i(u,v)]==l.m.id&&hypot((u-q[0])/a,(v-q[1])/c)<1+.2*sin(atan2(u-q[0],v-q[1])*3+f),8)}}},
 bossObsah(P,m,bo){P.st('katSloup',bo.x,bo.z-9,{r:3.4,dal:20});sv(P,bo.x,bo.z-4,13,'#ffc070',1.5,3);for(const q of[-1,1]){sv(P,bo.x+q*16,bo.z+3,10,'#a8d8b0',1,2.4);P.st('katHromada',bo.x+q*21,bo.z-3,{r:1.6,a:q})}},
 // propast mezi plošinami: vše, co je od podlahy blízko a nikomu nepatří; kus okrajů zavře skála
 zaver(P,L){const{S}=P,D=new Uint8Array(6072),f=[];for(let k=0;k<6072;k++)if(S.t[k]){f.push(k);D[k]=1}for(const k of f){if(D[k]>8)continue;for(const d of[1,-1,MW,-MW]){const q=k+d,x=q%MW;if(q<MW||q>6072-MW||x<2||x>89||D[q])continue;D[q]=D[k]+1;S.t[q]=8;S.rm[q]=S.rm[k]==P.zmb.id?L[0].m.id:S.rm[k];S.tem[q]=0;f.push(q)}}
  P.okraj('katSkala',3);const ZDI=new Set(['kostnice','kaple','kralove','svice','predpoli','spital','cela','schody','zlom']);for(const l of L)if(ZDI.has(l.druh))l.zdi=1;
  // zábradlí po okrajích plošin, na lávkách prkna s provazy
  const vol=k=>S.t[k]==8;for(let k=MW;k<6072-MW;k++){if(S.t[k]!=1||S.rm[k]==P.zmb.id)continue;const x=k%MW*2+1,z=(k/MW|0)*2+1;for(const[d,dx,dz,a]of[[MW,0,1,0],[-MW,0,-1,0],[1,1,0,PI/2],[-1,-1,0,PI/2]])if(vol(k+d)&&!P.hrany_.some(e=>e.ul&&odCary(x,z,e.cara)[0]<3.6&&hypot(x-e.x,z-e.z)<12)&&rn()<.55&&!(abs(x-P.boss_.x)<4&&z>P.boss_.z))P.stav.push({n:'katZabr',x:x+dx*.9,z:z+dz*.9,a,s:.94,sy:rs(.9,1.1)})}
  for(const e of P.hrany_)if(e.ul)for(const[x,z,a]of kroky(e.cara,2.2))if([[2.9,0],[-2.9,0],[0,2.9],[0,-2.9],[4,0],[-4,0]].filter(([u,v])=>P.tile(x+u,z+v)==8).length>1)P.stav.push({n:'katLavka',x,z,a,s:1,sy:1})},
 ukol(P,L){/* stěny z lebek až po zábradlí, aby ho na severních okrajích nahradily */for(const l of L)if(l.zdi)kostnice(P,l.m,l.druh=='kostnice'?1:.8);kostnice(P,P.zmb,1);
  // oblouk z lebek na začátku lávky
  for(const e of P.hrany_)if(e.ul)for(const[i,j]of[[0,1],[1,0]]){const p=e.cesta[i],q=e.cesta[j],a=atan2(q[0]-p[0],q[1]-p[1]);if(abs(cos(a))<.8||P.stav.some(v=>v.n=='kostnice_oblouk'&&hypot(v.x-p[0],v.z-p[1])<9))continue;model(P,'kostnice_oblouk',p[0]+sin(a)*1.1,p[1]+cos(a)*1.1,{r:0,a:cos(a)>0?a:a+PI/* bez kolize: pilíře stojí u okraje lávky a nepřítel by se o ně zasekl */})}
  const kv=mich(L.slice(1,-1).filter(l=>l.m.typ=='boj'&&!l.odb).map(l=>l.m)),z=[];P.rumpaly=[];for(const m of[...kv.filter(m=>!m.cesta).slice(0,2),...kv]){if(z.length>2||z.includes(m))continue;const q=P.misto(m,2.1,{cesta:0,kraj:2,od:P.ukolMista,l:22});if(!q)continue;z.push(m);m.hlavni=1;P.st('katRumpal',q[0],q[1]-1.3,{r:1.1});sv(P,q[0],q[1],6.5,'#ffd090',.8,1.8);P.rumpaly.push([q[0],q[1]+.9]);P.ukolMista.push({x:q[0],z:q[1]+.9})}if(z.length<3)return'rumpály';P.mody=['katMost'];P.ostrov=1;const bo=P.boss_;
  // tři díly mostu visí na řetězech nad propastí, každý rumpál spustí jeden
  P.kresli=(S,sv,spr,t,nb0)=>{const U=S.C.G.plU,M=P.most;if(!U||!nb0(M.x,bo.z+23,14))return;const dt=max(0,min(.1,t-(M.t||t)));M.t=t;for(let i=0;i<3;i++){M.d[i]+=((U.n>i?1:0)-M.d[i])*min(1,dt*1.5);const v=1-M.d[i];S.d.katMost.dej(M.x+sin(t*.6+i*2)*.12*v,.04+v*(5+i*1.2),bo.z+28.9-i*DIL,1,0,sin(t*.43+i)*.05*v,sin(t*.5+i)*.03*v)}}},
 ozdoby(P,L){const{S}=P;for(const l of L)for(let i=0;i<(l.odb?2:3);i++){const q=P.misto(l.m,.8,{cesta:0,kraj:1,od:[...P.ukolMista,...P.veci,...P.stav.filter(v=>v.n=='katLampa')],l:7});if(q)lam(P,q[0],q[1])}
  for(let g=0,n=0;g<900&&n<100;g++){const x=rs(4,180),z=rs(4,128);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z)))continue;P.stav.push({n:'katSut'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.3),sy:rs(.7,1.2)});n++}},
 // hotové patro: most zmizí do propasti, dokud ho rumpály nespustí
 hotovo(P){for(const k of P.most.k)if(P.S.t[k]==1)P.S.t[k]=8},
 obsah:{
 schody(P,m){kus(P,m,'katRakve',1.4);sv(P,m.x,m.z,9)},
 predpoli(P,m){const J=[];kus(P,m,'katHromada',1.6,{},J);kus(P,m,'katRakve',1.4,{l:9},J)},
 kostnice(P,m){for(let i=0,J=[];i<5;i++){const q=P.misto(m,2,{cesta:0,kraj:1,od:J,l:5.5});if(!q)break;J.push({x:q[0],z:q[1]});P.hraz(rn()<.6?[[q[0]-4,q[1]],[q[0]+4,q[1]]]:[[q[0],q[1]-4],[q[0],q[1]+4]],{zdi:1,n:'kostnice_stena',l:4,t:6,sir:.95})}},
 kaple(P,m){const q=oltar(P,m);if(!q)return;m.kam=q;sv(P,q[0],q[1]+3,10,'#ffc878',1,2.4);const J=[{x:q[0],z:q[1]}];for(let i=0;i<3;i++)kus(P,m,'katHrobka',1.9,{l:6,st:{a:rs(-.1,.1),r:0,rr:[[-1,0,1],[1,0,1]]}},J)},
 cisterna(P,m){const J=[];kus(P,m,'katRoura',1.3,{st:{a:0}},J);sv(P,m.x,m.z,9,'#90d8c0',.8,1)},
 ochoz(P,m){const J=[];kus(P,m,'katRakve',1.4,{},J);kus(P,m,'katHromada',1.5,{l:9},J)},
 zlom(P,m){const J=[];kus(P,m,'katHromada',1.5,{},J)},
 kralove(P,m){for(let i=0,J=[];i<6;i++)if(i%2){const q=P.misto(m,2.2,{cesta:0,kraj:1,od:J,l:5.6});if(!q)break;J.push({x:q[0],z:q[1]});sarkofag(P,q[0],q[1])}else if(!kus(P,m,'katHrobka',1.9,{l:5.6,st:{a:rn()<.5?0:PI/2,r:0,rr:[[0,0,1.3]]}},J))break},
 svice(P,m){const J=[];for(let i=0;i<4;i++){const q=kus(P,m,'katHromada',1.5,{l:6.5},J);if(q)sv(P,q[0],q[1]+1,6.5,'#ffc060',1,1.6)}},
 jeskyne(P,m){const J=[];for(let i=0;i<3;i++)kus(P,m,'katHromada',1.5,{l:8},J)},
 spital(P,m){const J=[];for(let i=0;i<6;i++)if(!kus(P,m,'katLuzko',1.1,{l:3.9,st:{a:rn()<.5?0:PI}},J))break;const q=kus(P,m,'katKotel',1.1,{l:4},J);if(q)sv(P,q[0],q[1],7,'#b0e090',1,1.4)},
 cela(P,m){sv(P,m.x,m.z-1,8,'#ffc070',1.1,2)},
 zakouti(P,m){kus(P,m,'katHromada',1.5);sv(P,m.x,m.z,7)}}};
export const kat=S=>postavPatro(S,STYL);
