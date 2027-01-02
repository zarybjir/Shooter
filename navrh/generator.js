// Generátor souvislého patra: z pravidel a stylu místa vymyslí pokaždé jiný půdorys. Styl (planKrypty.js) dodá seznam míst a jejich obsah.
// Postup: 1) rozmístí místa (body s poloměry) tak, aby se dotýkala, 2) rozdělí mezi ně dlaždice, 3) propojí sousedy cestami s okruhy a slepými rameny, 4) vytáhne hranice, podél kterých styl postaví hráze.
import{Plan,rn,rs,ri,los,mich,hladce,odCary}from'./plan.js';
const TS=2,MW=92,MH=66,{PI,abs,min,max,hypot,floor,round,sin,cos,atan2}=Math;
const sum=()=>{const f=[...Array(6)].map(()=>[rs(.03,.11),rs(.03,.11),rn()*6.3]);return(x,z)=>f.reduce((a,[p,q,r],i)=>a+sin(x*p*(1+i*.3)+z*q*(i%2?1:-1)+r),0)/6};
// o: kde, mezera (1 = místa se dotýkají, víc = mezi nimi zbude prostor pro domy, skálu nebo propast), okraj (kam až místo sahá), hran 1 = hranaté haly, sirUl polovina šířky uliček, odbK 1 = odbočky jen u průchozích míst, boss {w,h,c,pas} polovina síně bosse a šířka pásu kolem ní, mista [{role,typ,n,druh,rx,rz,odb}] v pořadí umisťování; první je předpolí bosse, 'start' poslední
export function rozloz(S,o){
 const P=new Plan(S,o.kde),W=184,H=132,B=o.boss,PA=B.pas||2,ME=o.mezera||1,bo={x:round(rs(B.w+8,W-B.w-8)/2)*2,z:round(rs(B.h+6+(PA>2?PA-2:0),H-B.h-32-PA)/2)*2},vB=(x,z,r=0)=>abs(x-bo.x)<B.w+r&&abs(z-bo.z)<B.h+r&&abs(x-bo.x)+abs(z-bo.z)<B.w+B.h-(B.c||0)+r*1.4,L=[];
 // ---- 1) body míst: každé další se přilepí k už stojícím, s náhodou, aby vznikaly výběžky a zálivy ----
 const dn=(a,b)=>hypot((a.x-b.x)/(a.rx+b.rx),(a.z-b.z)/(a.rz+b.rz));
 for(const q of o.mista){const m={...q,rx:q.rx*rs(.86,1.16),rz:q.rz*rs(.86,1.16)};let w=null,nej=1e9;if(q.role=='predpoli'){w=[bo.x+rs(-9,9),bo.z+B.h+PA-2+m.rz*.82]}else for(let i=0;i<160;i++){const x=rs(m.rx*.75+4,W-m.rx*.75-4),z=rs(m.rz*.75+4,H-m.rz*.75-4);if(vB(x,z,min(m.rx,m.rz)*.62+PA-2))continue;const t={x,z,rx:m.rx,rz:m.rz};let d=9,pr=0,nb=null;for(const l of L){const v=dn(t,l);if(v<d){d=v;nb=l}if(v<.92*ME)pr+=(.92*ME-v)*9}let s=abs(d-ME)*2.2+pr+rn()*.55;if(q.role=='start')s-=dn(t,L[0])*.7+(d<1.25*ME?0:-3);/* odbočka i vchod se lepí k místu, které samo není odbočka, jinak by do něj nevedla cesta */if(o.odbK&&(q.odb||q.role=='start')&&nb?.odb)s+=2.5;if(s<nej){nej=s;w=[x,z]}}if(!w)return null;m.x=w[0];m.z=w[1];L.push(m)}
 // ---- 2) dlaždice: nejbližší místo v jeho vlastní míře, okraj zvlněný ----
 const vl=sum(),vl2=sum(),R=new Int8Array(MW*MH).fill(-1);for(const[x,z,k]of P.dlazd(4,4,W-4,H-4)){if(vB(x,z,PA))continue;const X=x+vl(x,z)*(o.vlny??7),Z=z+vl2(x,z)*(o.vlny??6);let d=9,i=-1;L.forEach((l,j)=>{const a=abs(X-l.x)/l.rx,b=abs(Z-l.z)/l.rz,v=o.hran?max(a,b)*1.06:hypot(a,b);if(v<d){d=v;i=j}});if(d<(o.okraj||1.22))R[k]=i}
 // malé díry uvnitř doplní soused, odtržené kusy zmizí
 const sk=(t)=>{const V=new Int16Array(MW*MH).fill(-1),l=[];for(let k=0;k<MW*MH;k++){if(V[k]>=0||!t(k))continue;const f=[k],c=[];V[k]=l.length;while(f.length){const q=f.pop();c.push(q);for(const d of[1,-1,MW,-MW]){const u=q+d;if(u>=0&&u<MW*MH&&V[u]<0&&t(u)&&abs(u%MW-q%MW)<2){V[u]=l.length;f.push(u)}}}l.push(c)}return l};
 for(const c of sk(k=>R[k]<0))if(c.length<(ME>1?14:46)&&!c.some(k=>vB(k%MW*2+1,(k/MW|0)*2+1,PA+.5)))for(const k of c){let d=9,i=-1;L.forEach((l,j)=>{const v=hypot((k%MW*2+1-l.x)/l.rx,((k/MW|0)*2+1-l.z)/l.rz);if(v<d){d=v;i=j}});R[k]=i}
 L.forEach((l,i)=>{const c=sk(k=>R[k]==i).sort((a,b)=>b.length-a.length);l.dl=c[0]||[];for(const q of c.slice(1))for(const k of q){const s=[1,-1,MW,-MW].map(d=>R[k+d]).find(v=>v>=0&&v!=i);R[k]=-1;if(s!=null&&q.length<14)R[k]=s}});
 L.forEach((l,i)=>{l.dl=sk(k=>R[k]==i).sort((a,b)=>b.length-a.length)[0]||[]});if(L.some(l=>l.dl.length<(l.min||34)))return null;
 if(ME<=1){const ob=sk(k=>R[k]>=0);if(ob.length>1)return null}
 // ---- zóny ----
 L.forEach((l,i)=>{l.m=P.zona(l.typ,{n:l.n,druh:l.druh,role:l.role,odb:l.odb?1:0,x:l.x,z:l.z,ploch:l.dl.length});l.i=i;for(const k of l.dl){S.t[k]=1;S.rm[k]=l.m.id;S.tem[k]=l.tem??o.tem??1}});
 const mb=P.zona('boss',{n:B.n,x:bo.x,z:bo.z});P.pln(mb,(x,z)=>vB(x,z),B.tem??0);
 // vzdálenost od kraje místa: střed je nejvolnější dlaždice
 P.kraj=()=>{const D=new Uint8Array(MW*MH),f=[];for(let k=0;k<MW*MH;k++)if(S.t[k]==1&&[1,-1,MW,-MW].some(d=>S.t[k+d]!=1||S.rm[k+d]!=S.rm[k])){D[k]=1;f.push(k)}for(const k of f)for(const d of[1,-1,MW,-MW]){const u=k+d;if(S.t[u]==1&&!D[u]){D[u]=D[k]+1;f.push(u)}}return D};
 const D0=P.kraj();for(const l of L){const k=l.dl.slice().sort((a,b)=>D0[b]-D0[a]||abs(a%MW*2-l.x)+abs((a/MW|0)*2-l.z)-abs(b%MW*2-l.x)-abs((b/MW|0)*2-l.z))[0];l.x=l.m.x=k%MW*2+1;l.z=l.m.z=(k/MW|0)*2+1;l.vol=D0[k]}
 // ---- 3) sousedé a síť cest ----
 const SO=new Map;for(let k=MW;k<MW*(MH-1);k++)for(const d of[1,MW]){const a=R[k],b=R[k+d];if(a<0||b<0||a==b||S.rm[k]<0||S.rm[k+d]<0)continue;const j=min(a,b)+','+max(a,b);if(!SO.has(j))SO.set(j,[]);SO.get(j).push([(k%MW+(k+d)%MW)+1,((k/MW|0)+((k+d)/MW|0))+1])}
 const E=[];for(const[j,b]of SO){if(b.length<3)continue;const[a,c]=j.split(',').map(Number),cx=b.reduce((s,q)=>s+q[0],0)/b.length,cz=b.reduce((s,q)=>s+q[1],0)/b.length,st=b.slice().sort((p,q)=>hypot(p[0]-cx,p[1]-cz)-hypot(q[0]-cx,q[1]-cz))[0];E.push({a,b:c,hr:b,x:st[0],z:st[1],w:rn()+(b.length<7?.6:0)})}
 // kde se dvě blízká místa nedotýkají, může mezi nimi vést ulička
 for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){if(E.some(e=>e.a==a&&e.b==b)||dn(L[a],L[b])>1.9*ME)continue;let w=null,nj=1e9;const kr=l=>l.dl.filter(k=>D0[k]<2);for(const p of kr(L[a]))for(const q of kr(L[b])){const d=hypot(p%MW-q%MW,(p/MW|0)-(q/MW|0));if(d<nj){nj=d;w=[p,q]}}if(!w||nj>(o.dalUl||7)*1.7||nj<1.5)continue;const x=(w[0]%MW+w[1]%MW)+1,z=((w[0]/MW|0)+(w[1]/MW|0))+1;{let zl=0;for(let u=0;u<=1;u+=.07){const X=(w[0]%MW+(w[1]%MW-w[0]%MW)*u)*2+1,Z=((w[0]/MW|0)+((w[1]/MW|0)-(w[0]/MW|0))*u)*2+1,q=R[P.i(X,Z)];if(vB(X,Z,PA+3)||q>=0&&q!=a&&q!=b){zl=1;break}}if(zl)continue}E.push({a,b,hr:[],x,z,w:1+rn()+(nj>(o.dalUl||7)?3:0),ul:1,cesta:w.map(k=>[k%MW*2+1,(k/MW|0)*2+1])})}
 const n=L.length,sta=n-1,pa=[...Array(n).keys()],kor=i=>pa[i]==i?i:pa[i]=kor(pa[i]),odb=i=>L[i].odb,HR=[],pr=(i,j)=>i==0&&j==sta||j==0&&i==sta;
 for(const e of E.filter(e=>!odb(e.a)&&!odb(e.b)&&!pr(e.a,e.b)).sort((p,q)=>p.w-q.w))if(kor(e.a)!=kor(e.b)){pa[kor(e.a)]=kor(e.b);HR.push(e)}
 for(let i=0;i<n;i++)if(odb(i)){const e=E.filter(e=>(e.a==i||e.b==i)&&!odb(e.a==i?e.b:e.a)&&(e.a==i?e.b:e.a)!=sta).sort((p,q)=>p.w-q.w)[0];if(!e)return null;pa[kor(e.a)]=kor(e.b);HR.push(e)}
 if([...Array(n).keys()].some(i=>kor(i)!=kor(0)))return null;
 const daleko=()=>{const d=Array(n).fill(99),f=[sta];d[sta]=0;for(const i of f)for(const e of HR)if(e.a==i||e.b==i){const j=e.a==i?e.b:e.a;if(d[j]==99){d[j]=d[i]+1;f.push(j)}}return d};
 // okruhy: přidat spoje mezi většími místy, ale nezkrátit cestu k bossovi pod tři místa
 let ok=0;const cil=ri(2,4);for(const e of mich(E.filter(e=>!HR.includes(e)&&!odb(e.a)&&!odb(e.b)&&!pr(e.a,e.b)))){if(ok>=cil)break;if(e.w>3)continue;HR.push(e);if(daleko()[0]<3)HR.pop();else ok++}P.okruhy=ok;if(ok<2||daleko()[0]<3)return null;
 // hlavní cesta od vchodu k předpolí
 const d=daleko();{let i=0;while(i!=sta){const e=HR.find(e=>(e.a==i&&d[e.b]==d[i]-1)||(e.b==i&&d[e.a]==d[i]-1));e.hl=1;L[i].m.cesta=1;i=e.a==i?e.b:e.a}}
 // čáry cest: střed, průchod, střed, v polovině trochu uhnou
 for(const e of HR){const A=L[e.a],C=L[e.b],oh=(p,q)=>{const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,l=hypot(q[0]-p[0],q[1]-p[1]),u=rs(-.16,.16)*l,X=x-(q[1]-p[1])/(l||1)*u,Z=z+(q[0]-p[0])/(l||1)*u;return S.t[P.i(X,Z)]==1?[X,Z]:[x,z]};const p=[A.x,A.z],q=[e.x,e.z],r=[C.x,C.z];e.cara=hladce(e.ul?[p,e.cesta[0],q,e.cesta[1],r]:[p,oh(p,q),q,oh(q,r),r],5);e.siroka=rn()<.3&&!odb(e.a)&&!odb(e.b);{let dl=0;for(let i=1;i<e.cara.length;i++)dl+=hypot(e.cara[i][0]-e.cara[i-1][0],e.cara[i][1]-e.cara[i-1][1]);for(const[x,z,k,,s]of P.pruh(e.cara,e.ul?(o.sirUl||3.4)*(e.hl?1.2:1):2.6))if(!S.t[k]&&!vB(x,z,PA)){S.t[k]=1;S.rm[k]=s<dl/2?A.m.id:C.m.id;S.tem[k]=o.temUl??o.tem??1}}}
 // pás kolem síně bosse: hráz z předpolí k bráně, zbytek dostane druh podlahy B.druh (voda, propast)
 if(PA>2){if(B.druh)for(const[x,z,k]of P.dlazd())if(!S.t[k]&&vB(x,z,PA)&&!vB(x,z,2)){S.t[k]=B.druh;S.rm[k]=L[0].m.id;S.tem[k]=o.tem??1}if(!B.most)P.ulice(L[0].m,[[bo.x,bo.z+B.h+2.9],[bo.x,bo.z+B.h+PA+3]],B.hraz||4,L[0].tem??1)}
 // ---- pomůcky pro styl ----
 P.L=L;P.hrany_=HR;P.boss_=bo;P.zB=vB;P.zmb=mb;P.cesty=HR.map(e=>e.cara);P.spojeno=(a,b)=>HR.find(e=>e.a==a&&e.b==b||e.a==b&&e.b==a);
 // hranice dvou míst nebo obvod jako lomené čáry
 P.hranice=(i,j)=>retez((SO.get(min(i,j)+','+max(i,j))||[]));P.obvod=()=>{const b=[];for(let k=MW+1;k<MW*(MH-1)-1;k++)for(const q of[1,MW]){const a=S.t[k]>0,c=S.t[k+q]>0;if(a==c)continue;const X=k%MW+(k+q)%MW+1,Z=(k/MW|0)+((k+q)/MW|0)+1;if(vB(X,Z,PA+1.2))continue;b.push([X,Z])}return retez(b)};
 P.sousede=()=>[...SO.keys()].map(j=>j.split(',').map(Number));
 // volné místo v zóně: r volno kolem, od seznam věcí a l nejmenší odstup, cesta 1 na cestě, jinak mimo ni (cesta null je jedno), kraj nejmenší odstup od okraje v dlaždicích
 P.misto=(m,r=1.5,o={})=>{const k=m.dlz||(m.dlz=[...Array(MW*MH).keys()].filter(k=>S.rm[k]==m.id));let w=null,nj=-1;for(let i=0;i<(o.n||70);i++){const c=los(k),x=c%MW*2+1,z=(c/MW|0)*2+1;if(S.t[c]!=1||o.cesta===1&&!P.holo.has(c)||o.cesta===0&&P.holo.has(c)||!P.volne(x,z,r)||P.V&&!P.V[(z|0)*MW*2+(x|0)])continue;if(o.kraj&&P.D_[c]<o.kraj||o.ukraje&&P.D_[c]>o.ukraje)continue;let q=99;for(const a of o.od||[])q=min(q,hypot(a.x-x,a.z-z));if(q<(o.l||0))continue;const s=o.nej?-hypot(o.nej[0]-x,o.nej[1]-z):o.od?.length?min(q,40)+rn()*6:rn();if(w==null||s>nj){nj=s;w=[x,z]}}return w};
 P.D_=P.kraj();
 return P}
// body hranice spojí do řetězů a uhladí
function retez(b){b=b.map(q=>[...q]);const V=b.map(()=>0),r=[],blz=(i,l=2.3)=>{let w=-1,d=l;for(let j=0;j<b.length;j++)if(!V[j]&&j!=i){const q=hypot(b[j][0]-b[i][0],b[j][1]-b[i][1]);if(q<d){d=q;w=j}}return w},st=()=>{let w=-1,n=9;for(let i=0;i<b.length;i++){if(V[i])continue;let c=0;for(let j=0;j<b.length;j++)if(!V[j]&&j!=i&&hypot(b[j][0]-b[i][0],b[j][1]-b[i][1])<2.3)c++;if(c<n){n=c;w=i}}return w};
 for(let i=st();i>=0;i=st()){const c=[b[i]];V[i]=1;for(let j=blz(i);j>=0;j=blz(j)){V[j]=1;c.push(b[j])}if(c.length>2){const uz=c.length>12&&hypot(c[0][0]-c[c.length-1][0],c[0][1]-c[c.length-1][1])<3;if(uz)c.push(c[0]);let q=c;for(let t=0;t<3;t++)q=q.map((p,i)=>{const a=q[i-1]||(uz?q[q.length-2]:null),e=q[i+1]||(uz?q[1]:null);return a&&e?[(a[0]+p[0]*2+e[0])/4,(a[1]+p[1]*2+e[1])/4]:p});r.push(q)}}return r}
