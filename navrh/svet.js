import{stupne,vybava,podzemi,srovnej}from'./podzemi.js';import{kobka}from'./kobka.js';
// Patro: dlaždice, zdi, výzdoba, kolize a hledání cesty. Rozvržení dělá krajina.js.
import{ambit,nadvori,okoli}from'./ambit.js';import{modelyHrobu,kresliHrob,HLAVA}from'./hlina.js';import{modelyFyziky}from'./fyzika.js';import{arenaModely}from'./arenaObraz.js';
import{T,Kus,Dil,Kresby,U,mZeme}from'./jadro.js';import{Venku}from'./venku.js';import{stavbyPlanu,kresliPlan,MODELY_P}from'./planObraz.js';import{REK}from'./stavby.js';import{ZDI,VAR,VYS}from'./zdi.js';import{vrchy,VYV,STROP,strop,druh,vyskaV,vnitr}from'./vrch.js';import{REK2}from'./stavby2.js';import{PRED}from'./predmety.js';import{podlahy,struktura,obtisky,OB}from'./malba.js';import{MISTO,MOKRO,KOUTY,osadMisto}from'./mista.js';import{krajina,TEMATA,CELKY}from'./krajina.js';import{REKV,SV2,TEMATA2,ZDI2,VYS2,REK3,REKP,REKHP,CELKY2}from'./prostredi.js';
const PI=Math.PI,rn=()=>Math.random(),ri=(a,b)=>a+(rn()*(b-a+1)|0),los=a=>a[rn()*a.length|0],mich=a=>{for(let i=a.length-1;i>0;i--){const j=rn()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const TS=2,MW=92,MH=66;const VB=1.75;const BA=new T.Color,SVIT={houba:[3.6,'#c88ad0',.6],houbaV:[5,'#7ac8b0',.8],knihy:[2,'#ffbc5a',.2],fontana:[6,'#8ab0c0',.5],krystalV:[3.6,'#ffc0b8',.42],krystal:[2,'#ffc8c0',.2],forma:[2.4,'#ff9a50',.25]};
// druhy dlaždic: 0 nic, 1 podlaha, 2 chodba, 3 jezírko, 4 ostny, 5 dveře, 6 vnitřní zeď, 7 prasklá zeď, 8 propast
export const SV=[
{n:'Cemetery',ink4:['#0b0a18','#2a2a52','#8a7f9c','#f6e6c4'],key:'#d0d0cc',amb:'#30357c',ink:'#06080c',rim:'#ff4f6a',dal:'#10151f',dal2:'#39445a',krev:'#7a0c10',svit:'#ff9a3c',tox:['#6a8a9a','#2a4450'],stin:'#1a1650',svt:'#fff3e2',roz:['nahrob','krizek','urna','nahrob'],vyb:'lampa',deko:['strom','nahrob','krizek','strom','nahrob'],ob:['mech','listi','hlina','prasklina','louze','listi','rozbite']},
{n:'Catacombs',ink4:['#050f0c','#1c4030','#8a9a4c','#f4ecc0'],key:'#bfeed6',amb:'#114438',ink:'#040604',rim:'#b6ff2e',dal:'#0a1012',dal2:'#2e3b40',krev:'#7a0c10',svit:'#e8bf74',tox:['#a8b45a','#4a5c22'],stin:'#04251d',svt:'#f6f5de',roz:['hromada','urna','bedna','hromada'],vyb:'sud',deko:['stalag','zebraV','stalag','hromada'],ob:['kosti','louze','mech','prasklina','mriz','kosti','rozbite']},
{n:'Ossuary',ink4:['#120610','#4a1f3c','#b8687a','#ffe8c8'],key:'#ffe2cc',amb:'#3a1c5c',ink:'#070406',rim:'#3fd8ff',dal:'#0e0a0f',dal2:'#3a2c36',krev:'#7a0c10',svit:'#ff9c40',tox:['#ff8a2a','#8a2408'],stin:'#1e0a3c',svt:'#fff0e0',roz:['lavice','urna','bedna','lavice'],vyb:'svicen',deko:['vez','vez','stalag'],ob:['listy','vosk','prasklina','koberec','rozbite','vosk','listy']}];

SV.push(...SV2);TEMATA.push(...TEMATA2);ZDI.push(...ZDI2);VYS.push(...VYS2);Object.assign(CELKY,CELKY2);
export class Svet{
 // lev = levnější telefon: méně zátiší a bez září kolem svíček
 constructor(sc,C,lev=false){this.sc=sc;this.C=C;this.lev=lev;this.d={};U.uDet.value=struktura();const velke=/^(lustr|zvon|delo|vozik|kolej|portal|zrcadlo|sloup|podst|kovadl|oltar|strom|stalag|zebraV|vez|hrob|jama|patnik|nahrob|krizek|vyzva|rsvice|plot|police|bedny|skala|fontana|sarkofag|socha|rakevO|klec|knihy|stromN|ker|houba|hostina|telefon|divadlo|pesak|k[A-Z])/;
  const RK={...REK,...REK2,...PRED,...REKV,...KOUTY};for(const n in RK){const k=new Kus({v:0});RK[n](k);this.d[n]=new Dil(sc,k.hotovo(),{mince:160,zk:260,hrot:90,kolej:70,patnik:4,retez:70,mriz:26,mrizK:8,trhl:6,kramar:2,schody:2,lucerna:2,plot:160,police:160,bedny:160,skala:160,nahrob:110,bedna:90,zem:90,pracka:90,hostina:2,telefon:2,pesak:2,divadlo:2,kopecS_:2}[n]||44,{bezStinu:/mince|^zk$|retez|kolej|pilaK|^k[A-Z]/.test(n),stavba:velke.test(n)})}
  modelyFyziky(sc,this.d);arenaModely(sc,this.d);modelyHrobu(sc,this.d,matchMedia('(pointer:coarse)').matches&&!window.aplikace);ambit(sc,this.d);vybava(this.d,(n,f,p)=>{const k=new Kus;f(k);this.d[n]=new Dil(sc,k.hotovo(),p,{bezStinu:1})});this.ob_=new Kresby(sc,obtisky(),420,{zem:1,barva:1,ro:1});this.obS=new Kresby(sc,this.ob_.m.material.uniforms.tA.value,40,{zem:1,barva:1,svit:1,ro:3});
  this.venku=new Venku(sc);
  this.data=new Uint8Array(MW*MH*4);this.mapT=new T.DataTexture(this.data,MW,MH);this.mapT.magFilter=this.mapT.minFilter=T.NearestFilter;mZeme.uniforms.uMapa.value=this.mapT;mZeme.uniforms.uMS.value.set(MW,MH);
  this.zem=new T.Mesh(stupne(T),mZeme);this.zem.frustumCulled=false;this.zem.renderOrder=1.2;sc.add(this.zem);this.t=new Uint8Array(MW*MH);this.tem=new Uint8Array(MW*MH);this.rm=new Int16Array(MW*MH)}
 // modely zdí se staví až s prvním vstupem do patra
 postav(p){if(this.d['z'+p+'S0'])return;if(p>2)for(const n in REK3[p-3]){const k=new Kus({v:0});REK3[p-3][n](k);this.d[n]=new Dil(this.sc,k.hotovo(),{plotek:120,krystal:90,krystalZ:120,bedna:90}[n]||44,{stavba:!/^(lucV|kahan|koks|lucP|lahve|bedna)$/.test(n)})}for(const n in ZDI[p]){if(n=='pil')continue;const k=new Kus({v:0,hu:.75});ZDI[p][n](k);const v=n.replace(/\d/,''),g=k.hotovo();this.d['z'+p+n]=new Dil(this.sc,g,{S:190,B:110,N:60,T:90,sl:60,roh:4,brana:2}[v],{stavba:1,bezStinu:/^[BNT]/.test(n)});if(/^[SBN]$/.test(v))this.tenka(p,n,v,g)}if(p==0){const k=new Kus({v:0,hu:.75});ZDI[2].S0(k);this.tenka(0,'V0','S',k.hotovo())}for(const[n,f]of vrchy(p)){const k=new Kus({v:0,hu:.75});f(k);this.d['z'+p+n]=new Dil(this.sc,k.hotovo(),{h0:120,h1:200,h2:120,hP:12,hD:26,hR:60,hT:120}[n],{vrch:1,bezStinu:1})}if(STROP[p]){const k=new Kus({v:0,hu:.75});strop(p,k);this.d['strop'+p]=new Dil(this.sc,k.hotovo(),170,{strop:1,bezStinu:1})}}
 // Tenké okrajové zdi kobky: z modelu zůstane jen vrstva u podlahy. S = čelo, N = nízká jižní, B = pravý bok (levý je otočený), R = roh.
 tenka(p,n,v,g){const uz=(f,j,poc)=>{const q=g.clone(),a=q.attributes.position;for(let i=0;i<a.count;i++){const[x,y,z]=f(a.getX(i),a.getY(i),a.getZ(i));a.setXYZ(i,x,y,z)}a.needsUpdate=true;this.d['z'+p+j]=new Dil(this.sc,q,poc,{stavba:1,bezStinu:v!='S'})};if(v=='S')uz((x,y,z)=>[x,y,Math.max(z,.46)],n+'t',150);else if(v=='N')uz((x,y,z)=>[x,y,Math.min(z,-.5)],n+'t',90);else{uz((x,y,z)=>[.74+x*.3,y,z],n+'t',130);if(n=='B0')uz((x,y,z)=>[.74+x*.3,y,.74+z*.27],'R0t',60)}}
 i(x,y){return y*MW+x}
 dl(x,y){return x<0||y<0||x>=MW||y>=MH?0:this.t[y*MW+x]}
 // je bod ve zdi nebo v zavřených dveřích?
 pev(wx,wz){const x=Math.floor(wx/TS),y=Math.floor(wz/TS);if(x<0||y<0||x>=MW||y>=MH)return true;const q=this.t[y*MW+x];return q==0||q==5||q==6||q==7}
 mist(wx,wz){const x=Math.floor(wx/TS),y=Math.floor(wz/TS);return x<0||y<0||x>=MW||y>=MH?-1:this.rm[y*MW+x]}
 generuj(patro,rez='vlny',kde=patro%3,osn=null){const kb=this.kb=rez=='kobka';srovnej(kb);this.zem.scale.y=kb?0:1;this.zem.updateMatrixWorld();this.vid=kb?new Uint8Array(MW*MH):null;this.brany=[];this.trh=[];const S=this.S=SV[kde],P=this.P=kde;this.osn=osn;this.pt=patro;this.skody=new Map;this.bourano=new Set;this.dv=[];this.ob=[];this.sloupyB=[];this.otvoryB=new Set;this.rozb=[];this.hroty=[];this.zar=[];this.tajne=[];this.rm.fill(-1);this.K=(kb?kobka:krajina)(this,MW,MH,patro,kde,osn);this.plan=this.K.plan||null;const t=this.t;if(!kb)for(let k=0;k<MW*MH;k++)if(t[k]&&t[k]!=6)this.rm[k]=0;Object.assign(this.m[0],{cx:this.K.cx,cz:this.K.cz});
  // venku roste tráva a mezi budovami vedou cesty s lampami
  this.venku.postav(this,P,MW,MH);if(this.plan)this.venku.je=false;mZeme.uniforms.uVen.value=this.venku.je?1:0;if(this.venku.je)for(let k=0;k<MW*MH;k++)if(!t[k])this.tem[k]=P==0?1:0;
  // rekvizity nesmí stát ve zdi, v jezírku ani na zařízení
  this.ob=this.ob.filter(o=>/* drz = zábrana stojící schválně mimo podlahu */o.drz||!(!o.zar&&this.pevT(o.x,o.z))&&!this.ob.some(p=>p!=o&&p.zar&&!o.zar&&Math.hypot(p.x-o.x,p.z-o.z)<p.r+o.r+.7)&&!this.zar.some(p=>(p.typ=='vozik'||p.typ=='pila')&&!o.zar&&Math.abs((p.z??0)-o.z)<1.5&&o.x>p.a0-1.5&&o.x<p.a1+1.5));
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(t[this.i(x,y)]==4)this.hroty.push({x:(x+.5)*TS,z:(y+.5)*TS,m:0,f:((x*.31+y*.17)%1)*2.9,v:0});
  this.postav(P);this.vrch=[];const ma=VYV[P]>0,VV=(x,y,X,Z,c)=>{if(!ma)return;for(const[a,b,ry]of[[0,1,0],[1,0,PI/2],[0,-1,PI],[-1,0,-PI/2]])if(f(x+a,y+b)){let v=1;if(!ry){let n=0;while(n<3&&!f(x,y-1-n))n++;v=n/3}this.vrch.push({x:X,z:Z,a:ry,n:'h'+druh(a?y:x,a?x:y),c,v})}};this.zdi=[];this.okna=[];this.zdiF=[];this.deko=[];this.obt=[];this.sv=[];this.TT=osn?.tt||this.plan?.tt?.(TEMATA[P])||TEMATA[P];const f=(x,y)=>{const v=this.dl(x,y);return v&&v!=6&&v!=7};
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const k=this.i(x,y),q=t[k],X=(x+.5)*TS,Z=(y+.5)*TS;if(this.plan?.bezZdi.has(k))continue;if(q==7)for(const[a,b,ry]of[[0,1,0],[1,0,PI/2],[0,-1,PI],[-1,0,-PI/2]])if(f(x+a,y+b)){this.trh.push({x:X,z:Z,a:ry,i:k});if(ma)this.vrch.push({x:X,z:Z,a:ry,n:'hP',c:this.TT[this.tem[k]].zdi,v:1})}if(q&&q!=6&&q!=7||this.pilire.has(k)||this.opory.has(k)||this.schranky.has(k))continue;const j=f(x,y+1),s=f(x,y-1),tn=kb&&q!=6?'t':'',fa=(v,sy)=>{for(const[a,b,ry]of[[0,1,0],[1,0,PI/2],[0,-1,PI],[-1,0,-PI/2]])if(f(x+a,y+b))this.zdiF.push({x:X,z:Z,n:'S'+(P==2?1+(v+(a?1:0))%3:(v+(a?1:b<0?2:0))%4)+tn,b:0,a:ry,c:this.TT[this.tem[k]].zdi,sy,F:1})},bo=f(x+1,y)||f(x-1,y),ro=f(x+1,y+1)||f(x-1,y+1)||f(x+1,y-1)||f(x-1,y-1),h=(x*7+y*13+patro*5)%97,tk=q==6?k:this.i(...([[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]].map(([a,b])=>[x+a,y+b]).find(([a,b])=>f(a,b))||[x,y])),Te=this.TT[this.tem[tk]],c=Te.zdi;
   if(q==6){if(Te.vz){this.zdi.push({x:X,z:Z,n:Te.vz,b:1,a:(h%4)*PI/2,c:[1,1,1],i:k});if(Te.vz=='skala'&&h%5==0)this.sv.push({x:X,z:Z+1.4,r:4.4,c:Te.svit,i:.55});if(Te.vz=='police'&&h%4==0)this.sv.push({x:X,z:Z+1.5,r:3.4,c:Te.svit,i:.45});continue}
    const so=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>this.dl(x+a,y+b)==6).length;if(!so){let v=(h*3+x)%3;if(P==2&&v==2)v=0;this.zdi.push({x:X,z:Z,n:'sl'+v,i:k,c});if(v==1||P==1&&v==2)this.sv.push({x:X,z:Z+1.2,r:3.8,c:Te.svit,i:.55});continue}
    fa((x*3+y)%4,ma?1.32:.86);let v=j?[0,1,0,2,3,0,2,1][(x*3+y*5+patro)%8]:h%5==0?1:0;if(j&&P==2&&!v)v=1+h%3;this.zdi.push({x:X,z:Z,n:(j?'S':'B')+v,i:k,c,ni:1});if(j)this.svS(P,v,X,Z,Te,.8);continue}
   if(!(j||s||bo||ro)){if(kb)continue;let na=0;for(let b=2;b<5&&!na;b++)for(let a=-1;a<2;a++)if(f(x+a,y+b))na=1;let st=0;for(let b=1;b<4;b++)if(f(x,y-b)||f(x-1,y-b)||f(x+1,y-b))st=1;if(na&&!st){this.zdi.push({x:X,z:Z,n:'T'+(h%5==0?1:h%7==0?2:0),i:-1,c});if(h%4==0)this.deko.push({x:X,z:Z,y:VYS[P]-.3,n:S.deko[h%S.deko.length],s:1.0+(h%9)*.06,a:(h%11)*.08-.4})}continue}
   VV(x,y,X,Z,c);
   if(tn){// každá strana s podlahou dostane svou tenkou zeď, roh jen sloupek
    const v0=[0,1,0,2,3,0,2,1][(x*3+y*5+patro)%8];fa(v0,1.16);
    if(j){let v='S'+(P==2&&!v0?1+h%3:v0);if(P==0&&this.tem[tk]==2&&v0<1){// vitráže má jen kaple, a jen když je za zdí volno a svítí tam lampa
     let vol=1;for(let b=1;b<5&&vol;b++)for(let a=-2;a<3;a++)if(this.dl(x+a,y-b)){vol=0;break}const l=vol&&this.venku.lampa(X,Z);if(l){v='V0';this.okna.push({x:X,z:Z,l})}else v='S1'}this.zdi.push({x:X,z:Z,n:v+'t',i:k,c});if(v!='V0')this.svS(P,+v[1],X,Z,Te,1)}
    if(s)this.zdi.push({x:X,z:Z,n:'N'+(h%5==0?1:0)+'t',i:k,c});for(const u of[1,-1])if(f(x+u,y))this.zdi.push({x:X,z:Z,n:'B'+(h%5==0?1:0)+'t',i:k,c,a:u>0?0:PI});
    for(const[a,b,ry]of[[1,1,0],[1,-1,PI/2],[-1,-1,PI],[-1,1,-PI/2]])if(f(x+a,y+b)&&!f(x+a,y)&&!f(x,y+b)){this.zdi.push({x:X,z:Z,n:'R0t',i:k,c,a:ry});if(ma)this.vrch.push({x:X,z:Z,a:ry,n:'hR',c,v:1})}continue}
   fa([0,1,0,2,3,0,2,1][(x*3+y*5+patro)%8],1.16);const tp=j?'S':s&&!bo?'N':bo||ro&&!f(x-1,y-1)&&!f(x+1,y-1)?'B':'N',v=tp=='S'?[0,1,0,2,3,0,2,1][(x*3+y*5+patro)%8]:h%5==0?1:0;this.zdi.push({x:X,z:Z,n:tp+v,i:k,c});if(tp=='S'){this.svS(P,v,X,Z,Te,1);if(P==2&&v==0)this.obt.push({x:X+.5,z:Z+3.4,s:1.7,r:-.12,b:OB.okno,c:'#ffffff',a:.34,sv:1,p:.75})}}
  if(ma)for(const g of this.plan?[]:this.brany){const vo=g.h.osa=='x',L=g.m==g.h.L;this.vrch.push({x:g.x,z:g.z,a:vo?(L?-PI/2:PI/2):L?PI:0,n:'hD',c:this.TT[this.tem[g.k[0]]].zdi,v:1})}
  // klenba nad podzemní kobkou, kus na 3×3 dlaždice s patkami na pilířích
  this.str=[];this.mb=kb&&P!=6?this.K.mist?.find(m=>m.typ=='boss')?.id:null;if(kb&&STROP[P])for(let y=-1;y<MH/3;y++)for(let x=-1;x<MW/3;x++){const k=[];for(let b=0;b<4;b++)for(let a=0;a<4;a++){const X=x*3+a,Y=y*3+b;if(this.dl(X,Y))k.push(this.i(X,Y))}if(k.length)this.str.push({x:x*6+4,z:y*6+4,k,c:this.TT[this.tem[k[0]]].zdi})}
  this.vyzdob(P);{const o=osn?{kz:[],moz:[]}:osadMisto(this,P,MW,MH);if(this.plan)o.kz=[];this.kouty=o.kz;this.moz=o.moz}this.povrch();
  if(this.plan)stavbyPlanu(this);this.visZ(this.plan);
  for(let k=0;k<MW*MH;k++){this.data[k*4]=this.plan&&(t[k]==9||this.plan.bezZdi.has(k))?1:t[k];this.data[k*4+1]=kb?0:255;this.data[k*4+2]=this.tem[k]*60;this.data[k*4+3]=255}this.mapT.needsUpdate=true;this.radky()}
 // podlahy a barvy patra pro grafickou kartu; volá se i při návratu z vedlejšího patra
 povrch(){const u=mZeme.uniforms,S=this.S;u.uVen.value=this.venku.je?1:0;u.uStred.value.set(this.K.cx,this.P==6||this.osn||this.plan?-99:this.K.cz);const pl=podlahy(this.TT.map(T=>T.zem));u.uMok.value.fromArray(this.TT.map(T=>MOKRO[T.zem]??.3));{const M=MISTO[this.P];u.uKap.value=M.kap;U.uKeyT.value.set(...M.klic);u.uDno.value.set(M.dno);u.uMedT.value=M.moz?.[0]??0;if(M.moz)u.uMedC.value.set(M.moz[1])}u.uPa.value=pl.a;u.uPn.value=pl.n;u.uDal.value.set(S.dal);u.uDal2.value.set(S.dal2);u.uTox.value.set(S.tox[0]);u.uTox2.value.set(S.tox[1]);U.uInk.value.set(S.ink);this.nal=null;this.nalada(this.K.cx,this.K.cz,1)}
 // uloží celé patro stranou a vrátí funkci, která ho obnoví
 odloz(){const ven=new Set(['visT','visD','vis','visA','visH','sc','C','d','ob_','obS','venku','data','mapT','zem','t','tem','rm','_p','obG','obP','obZ','obN']),q={};for(const k of Object.keys(this))if(!ven.has(k))q[k]=this[k];const vis=this.vis?.slice(),p={data:this.data.slice(),t:this.t.slice(),tem:this.tem.slice(),rm:this.rm.slice()},v={je:this.venku.je,lampy:this.venku.lampy,veci:this.venku.veci};return()=>{Object.assign(this,q);for(const k in p)this[k].set(p[k]);Object.assign(this.venku,v);this.obZ=1;this.visZ(this.plan);if(vis){this.vis.set(vis);if(this.plan)this.plan.px_=null/* odkryté patro se po návratu nerozsvěcuje znovu */}this.mapT.needsUpdate=true;this.povrch()}}
 // stěny s vlastním světlem
 svS(P,v,X,Z,Te,k){const L=[[[1,'#ffb04a',.75,3.8],[2,'#ff9a2a',.85,4.8]],[[1,'#ffc04a',.7,3.8],[3,'#a8b47a',.55,4]],[[0,'#90a0c8',.45,4],[2,'#ffb04a',.85,4.4]],[[0,'#7fd0c0',.5,3.6],[2,'#9ac8a0',.5,4]],[[1,'#ffd0a0',.8,4]],[[1,'#ff7a28',1.05,4.8]],[]][P].find(l=>l[0]==v);if(L)this.sv.push({x:X,z:Z+1.9,r:L[3],c:v==3||P==2&&v==0?L[1]:Te.svit,i:L[2]*k})}
 // síň bosse je z první osoby vyšší, aby se pod strop vešli obři
 vysoka(q){return this.mb!=null&&(q.mb??(q.mb=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]].some(([a,b])=>this.mist(q.x+a*TS,q.z+b*TS)==this.mb)?1:0))}
 // rozdělení do pásů, ať se při kreslení neprochází celá mapa
 radky(){const po=a=>{const r=Array.from({length:Math.ceil(MH*TS/8)+1},()=>[]);for(const o of a)r[Math.max(0,o.z/8|0)].push(o);return r};this.pas={zdi:po(this.zdi),vrch:po(this.vrch),zdiF:po([...this.zdiF,...this.zdi.filter(z=>z.b||z.n[0]=='s')]),deko:po(this.deko),sv:po(this.sv),obt:po(this.obt),kouty:po(this.kouty||[])};this.obZ=1}
 *vPasu(a,cz,d,n){for(let y=Math.max(0,(cz-n)/8|0);y<=Math.min(a.length-1,(cz+d)/8|0);y++)yield*a[y]}
 // překážky po dlaždicích pro rychlé hledání
 get ob(){return this._ob}set ob(v){this._ob=v;this.obZ=1}
 mrizka(){const g=this.obG||(this.obG=Array.from({length:MW*MH},()=>[]));if(this.obP)for(const k of this.obP)g[k].length=0;this.obP=new Set;for(const o of this._ob){const x=o.x/TS|0,y=o.z/TS|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=MW||Y>=MH)continue;const nx=Math.max(X*TS,Math.min(X*TS+TS,o.x)),nz=Math.max(Y*TS,Math.min(Y*TS+TS,o.z));if(Math.hypot(nx-o.x,nz-o.z)<o.r+.95){const k=Y*MW+X;g[k].push(o);this.obP.add(k)}}}this.obZ=0;this.obN=this._ob.length}
 blizko(x,z){if(this.obZ||this.obN!=this._ob.length)this.mrizka();const X=x/TS|0,Y=z/TS|0;return X<0||Y<0||X>=MW||Y>=MH?[]:this.obG[Y*MW+X]}
 // nálada čtvrti: světlo a barvy se plynule mění podle toho, kde hrdina stojí
 nalada(x,z,k){const T1=this.TT[this.tem[this.i(Math.max(0,Math.min(MW-1,x/TS|0)),Math.max(0,Math.min(MH-1,z/TS|0)))]];this.T=T1;for(const[u,c]of[[U.uKeyC,'key'],[U.uAmb,'amb'],[U.uRimC,'rim']]){BA.set(T1[c]);u.value.lerp(BA,k)}const n=this.nal||(this.nal={stin:new T.Color(T1.stin)});BA.set(T1.stin);n.stin.lerp(BA,k)}
 // obtisky na podlaze podle čtvrti
 vyzdob(P){this.papr=[];for(let g=0;g<500&&this.papr.length<34;g++){const x=ri(5,MW-6),y=ri(6,MH-6),k=this.i(x,y),c=this.TT[this.tem[k]].pap;if(!c||this.t[k]!=1||this.dl(x,y-1)!=1||this.dl(x,y-2)!=1)continue;const X=(x+.5)*TS,Z=(y+.5)*TS;if(!this.papr.some(o=>Math.hypot(o.x-X,o.z-Z)<13))this.papr.push({x:X,z:Z,c,w:3+rn()*2.4,f:rn()*9})}
  const p=(b,x,z,s,k={})=>this.obt.push({x,z,s,r:0,b:OB[b],c:'#ffffff',a:1,p:1,...k});mZeme.uniforms.uStred.value.set(this.K.cx,P==6||this.plan?-99:this.K.cz);for(const[n,x,z,s,r]of this.ob_t)p(n,x,z,s,{r,c:n=='kruh'?'#a878c8':'#ffffff',a:.9});
  for(let y=2;y<MH-2;y++)for(let x=2;x<MW-2;x++){const k=this.i(x,y);if(this.t[k]!=1)continue;const h=rn();if(h<.075){const b=los(this.TT[this.tem[k]].ob);if(OB[b]!=null)p(b,(x+rn())*TS,(y+rn())*TS,b=='prasklina'?1.6+rn():1.1+rn()*1.1,{r:rn()*6.28})}if(!this.t[k-MW]&&h>.93)p('stin',(x+.5)*TS,y*TS+.5,2.2,{a:.5})}}
 volno(r,x,y){const q=this.t[this.i(x,y)];if(q!=1)return false;const X=(x+.5)*TS,Z=(y+.5)*TS;return!this._ob.some(o=>Math.abs(o.x-X)<4&&Math.hypot(o.x-X,o.z-Z)<o.r+1.1)&&!this.zar.some(o=>o.x!=null&&Math.hypot(o.x-X,o.z-Z)<2)}
 rek(r,x,z,typ,o={}){const S=this.S,vyb=typ==S.vyb||typ=='houbaV'||typ=='sud0';if(typ=='sud0')typ=S.vyb;this.ob.push({m:r.id,x,z,typ,r:{nahrob:.55,krizek:.45,hromada:.62,lavice:.8,urna:.36,fontana:2.1,sarkofag:1.15,socha:.6,rakevO:.75,klec:.6,stromN:.45,ker:.6,houba:.5,houbaV:.5,hrob:.9,podst:.75,kovadl:.95,oltar:1.1}[typ]||REKP[typ]||.42,hp:vyb?.5:typ=='urna'?.5:{hrob:1e9,podst:1e9,kovadl:1e9,oltar:1e9,fontana:1e9,sarkofag:1e9,socha:1e9,stromN:30,klec:9}[typ]||REKHP[typ]||4,kop:0,ry:['hrob','podst','kovadl','oltar','fontana','sarkofag'].includes(typ)?0:['stromN','houba','houbaV','ker','knihy','klec','chaluha','krystal','krystalV','stromZ','kul_'].includes(typ)?rn()*6.28:rn()*.5-.25,s:1.1,vyb,plo:typ=='hrob'&&!o.prazdny&&!o.vlastni?1:0,...o})}
 // Ucpala by překážka s poloměrem r průchod? Ano, když je plno na dvou protilehlých stranách a hrdina by se kolem neprotáhl ani po jedné z nich. Náhrobky vzniklé za boje jsou tam průchozí, jinak by hráče uvěznily.
 uzko(x,z,r){const d=r+.95,pl=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(this.plna(Math.floor(X/TS),Math.floor(Z/TS),1)||this.blizko(X,Z).some(o=>!o.plo&&Math.hypot(o.x-X,o.z-Z)<o.r&&Math.hypot(o.x-x,o.z-z)>.2))pl.push(i)}return pl.some(i=>pl.some(j=>{const u=Math.abs(i-j);return Math.min(u,16-u)>=6}))}
 // zařízení místnosti: pevná mají i překážku v this.ob
 zariz(r,typ,x,z,o={}){const v={typ,m:r.id,x,z,t:0,cd:0,p:0,...o},pev={zvon:.95,ohniste:.5,delo:.62,zrcadlo:.5,sloupP:.62,paka:.42,rsvice:.4,vyzva:.66}[typ];if(pev){v.ob={m:r.id,x,z,typ:'_',r:pev,hp:1e9,ry:0,s:1,zar:v};this.ob.push(v.ob)}if(typ=='portal'){const b={typ,m:r.id,x:o.b[0],z:o.b[1],t:0,cd:0};b.par=v;v.par=b;this.zar.push(b)}if(typ=='lustr'){v.y=6.6;v.st=0}if(typ=='sloupP')v.hp=2;if(typ=='delo')v.nab=3;if(typ=='vozik'){v.v=0;v.x=v.a0+(v.a1-v.a0)*v.p}if(typ=='pila'){v.sm=v.p?-1:1;v.x=v.a0+(v.a1-v.a0)*v.p}this.zar.push(v);return v}
 pevT(x,z){const q=this.t[this.i(Math.floor(x/TS),Math.floor(z/TS))];return q!=1}
 plna(x,y,j){if(x<0||y<0||x>=MW||y>=MH)return true;const q=this.t[y*MW+x];return q==0||q==5||q==6||q==7||q==9||!!j&&q==8}
 // kruh proti zdem a překážkám: vrací 1 u zdi, překážku, nebo 0
 srazka(o,q,bezOb,jam){const n=this.vytlac(o,q,bezOb,jam);/* předmět u zdi nesmí tělo zatlačit do ní */if(o.k&&n&&n!==1)this.vytlac(o,q,1,jam);
  // Kdo skončil uvnitř zdi (úskok do kouta, náraz od předmětu), vrátí se, kde naposledy stál volně, jinak na nejbližší volnou dlaždici. Bez toho tam uvízne nebo zdí projde.
  const X=Math.floor(o.x/TS),Y=Math.floor(o.z/TS);if(!this.plna(X,Y)){/* skrz roh, kde se dvě zdi dotýkají jen hranou, se neprojde */if(o.dbx!=null){const A=Math.floor(o.dbx/TS),B=Math.floor(o.dbz/TS);if(Math.abs(X-A)==1&&Math.abs(Y-B)==1&&this.plna(X,B)&&this.plna(A,Y)){o.x=o.dbx;o.z=o.dbz;return n||1}}if(!jam||!this.plna(X,Y,jam)){o.dbx=o.x;o.dbz=o.z}return n}
  if(o.dbx!=null&&Math.hypot(o.x-o.dbx,o.z-o.dbz)<4&&!this.plna(Math.floor(o.dbx/TS),Math.floor(o.dbz/TS))){o.x=o.dbx;o.z=o.dbz;return n||1}
  for(let r=1;r<9;r++){let w=null,d0=1e9;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(Math.max(Math.abs(a),Math.abs(b))==r&&!this.plna(X+a,Y+b)&&this.dl(X+a,Y+b)!=8){const d=Math.hypot(a,b);if(d<d0){d0=d;w=[X+a,Y+b]}}if(w){o.x=w[0]*TS+1;o.z=w[1]*TS+1;return 1}}return n}
 vytlac(o,q,bezOb,jam){let n=0;const x0=Math.floor((o.x-q)/TS),x1=Math.floor((o.x+q)/TS),y0=Math.floor((o.z-q)/TS),y1=Math.floor((o.z+q)/TS);for(let f=0;f<2;f++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!this.plna(x,y,jam))continue;const a=x*TS,b=y*TS,ix=o.x>a&&o.x<a+TS,iz=o.z>b&&o.z<b+TS;if(f==0&&!ix&&!iz)continue;if(ix&&iz){const v=[[o.x-a,-1,0],[a+TS-o.x,1,0],[o.z-b,0,-1],[b+TS-o.z,0,1]].filter(c=>/* ven jen kratší stranou, jinak by roh zdi postavu protlačil skrz */c[0]<1.01&&!this.plna(x+c[1],y+c[2],jam)).sort((c,d)=>c[0]-d[0])[0]||[0,0,0];if(v[1])o.x=v[1]<0?a-q:a+TS+q;if(v[2])o.z=v[2]<0?b-q:b+TS+q;n=1;continue}const nx=Math.max(a,Math.min(a+TS,o.x)),nz=Math.max(b,Math.min(b+TS,o.z)),dx=o.x-nx,dz=o.z-nz,d=Math.hypot(dx,dz);if(d<q&&d>1e-5){o.x=nx+dx/d*q;o.z=nz+dz/d*q;n=1}}
  // bezOb 1 = předměty neplatí, 2 = letící: přes nízké přeletí, do velkých naráží
  if(!bezOb||bezOb===2)for(const p of this.blizko(o.x,o.z)){if(p.plo||bezOb===2&&p.r<.7&&p.hp<1e6)continue;const dx=o.x-p.x,dz=o.z-p.z,l=p.r+q;if(dx>l||dx<-l||dz>l||dz<-l)continue;const d=Math.hypot(dx,dz);if(d<l&&d>.001){o.x=p.x+dx/d*l;o.z=p.z+dz/d*l;n=p}}return n}
 vidi(ax,az,bx,bz){const l=Math.hypot(bx-ax,bz-az),n=Math.ceil(l/.55);for(let i=1;i<n;i++)if(this.pev(ax+(bx-ax)*i/n,az+(bz-az)*i/n))return false;return true}
 // vede přímá cesta mimo propast?
 suse(ax,az,bx,bz){const l=Math.hypot(bx-ax,bz-az),n=Math.ceil(l/.7);for(let i=1;i<n;i++){const q=this.dl((ax+(bx-ax)*i/n)/TS|0,(az+(bz-az)*i/n)/TS|0);if(q==8||q==9)return false};return true}
 // vzdálenosti po dlaždicích od bodu; vsude = přes celé odkryté patro, jinak jen v místnosti
 pole(wx,wz,vsude,cil,dal=34){/* na souvislém patře přes celé patro: houf probuzený přes zeď může mít k hrdinovi cestu dlouhou i přes sto dlaždic a bez ní by se jen tlačil na zeď */if(this.plan){vsude=1;dal=Math.max(dal,400)}const P=cil||(this._p||(this._p=new Int16Array(MW*MH)));P.fill(-1);const x=Math.floor(wx/TS),y=Math.floor(wz/TS);if(this.plna(x,y))return P;const f=[this.i(x,y)],rm=this.rm[f[0]];P[f[0]]=0;const B=this.zakryto(),od=[];let lim=dal;for(let a=0;;a++){
   // dlaždice zakrytá velkou pevnou věcí a voda přijdou na řadu, až když to suchou nohou jinudy nejde (jinak by nepřátelé k hrdinovi za vodou nenašli cestu a stáli), a dostane vyšší číslo než všechny ostatní, aby do ní nikdo nezamířil
   if(a>=f.length){const v=P[f[f.length-1]]+1;lim=Math.max(dal,v+16);for(const q of od)if(P[q]<0){P[q]=v;f.push(q)}od.length=0;if(a>=f.length)break}
   const k=f[a];if(P[k]>=lim)continue;const X=k%MW,Y=k/MW|0;for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){if(this.plna(X+c,Y+d))continue;const q=this.i(X+c,Y+d);if(P[q]>=0||!vsude&&this.rm[q]!=rm||this.t[q]==8||this.t[q]==3&&!this.plan)continue;if(B[q]&&!B[k]||this.t[q]==3&&this.t[k]!=3){od.push(q);continue}P[q]=P[k]+1;f.push(q)}}return P}
 // dlaždice, na jejichž střed se kvůli velké nerozbitné věci nedá stoupnout; cesty je obcházejí
 zakryto(){if(this.zakO===this._ob&&this.zakN==this._ob.length)return this.zak;this.zakO=this._ob;this.zakN=this._ob.length;const B=this.zak=new Uint8Array(MW*MH);for(const o of this._ob){if(o.plo||!(o.hp>1e6)||o.r<.7)continue;const r=o.r+.38;for(let y=Math.max(0,Math.floor((o.z-r)/TS));y<=Math.min(MH-1,(o.z+r)/TS);y++)for(let x=Math.max(0,Math.floor((o.x-r)/TS));x<=Math.min(MW-1,(o.x+r)/TS);x++)if(Math.hypot(x*TS+1-o.x,y*TS+1-o.z)<r)B[y*MW+x]=1}return B}
 // dojde sem hrdina po souši? (podle posledního pole vzdáleností)
 dosah(x,z){return!this._p||this._p[this.i(x/TS|0,z/TS|0)]>=0}
 spad(P,wx,wz){const x=Math.floor(wx/TS),y=Math.floor(wz/TS);let b=null,q=P[this.i(x,y)];if(q<0)q=1e4;for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){if(x+c<0||y+d<0||x+c>=MW||y+d>=MH)continue;const v=P[this.i(x+c,y+d)];if(v<0||v>=q)continue;if(c&&d&&(P[this.i(x+c,y)]<0||P[this.i(x,y+d)]<0))continue;q=v;b=[(x+c+.5)*TS,(y+d+.5)*TS]}return b}
 // mapa viditelnosti souvislého patra: vis je cíl (0 až 1), obraz k němu dojíždí od hrdiny ven, viz kresliPlan
 visZ(z){U.uVidZ.value=z?1:0;if(!this.visT){this.visD=new Uint8Array(MW*MH);this.visT=new T.DataTexture(this.visD,MW,MH,T.RedFormat);this.visT.magFilter=this.visT.minFilter=T.LinearFilter;this.visT.needsUpdate=true;U.uVid.value=this.visT}this.vis=new Float32Array(MW*MH);this.visA=new Float32Array(MW*MH);this.visH=1}
 cas(){return U.uCas.value}
 krok(dt){U.uCas.value+=dt}
 // sv = světelná mapa, F = spraje pro plameny
 kresli(cx,cz,hw,hh,sv,spr,naF){const FY=this.C.fy;this.zem.position.set(cx,0,0);const t=U.uCas.value,p=this.P,nb0=naF||((x,z,o=3)=>Math.abs(x-cx)<hw+o&&z>cz-hh-7-o&&z<cz+hh+o+1),vi=this.vid,nb=vi?(x,z,o)=>nb0(x,z,o)&&vi[(z/TS|0)*MW+(x/TS|0)]:nb0,bl=(x,z=0)=>this.C.klidE||this.C.klid ? .86 : .86+.08*Math.sin(t*4.3+x+z*.71)+.07*Math.sin(t*11+x*3-z)*Math.sin(t*7.3+x+z),V=(a,o=3)=>this.vPasu(a,cz,hh+o+1,hh+7+o);
  if(this.kb)this.kobkaK(nb,sv,t,naF);else{podzemi(this,naF,nb,sv,cx);nadvori(this,naF,nb,sv,t,spr)}okoli(this,naF,nb,cx,cz);
  for(const k of this.schranky)if(this.t[k]==6){
   const x=k%MW*2+1,z=(k/MW|0)*2+1;
   if(nb(x,z)){this.d.trezor.dej(x,0,z,1);sv.dej(x,z,3.8,'#ffb54f',.68)}
  }
  for(const [k,hp] of this.skody){
   const x=k%MW*2+1,z=(k/MW|0)*2+1;
   if(nb(x,z))sv.dej(x,z,3,'#ff6321',.98-hp*.055);
  }
  // z první osoby nejdřív blízké zdi, zakryté části vzdálených se pak nepočítají
  const bliz=a=>{if(!naF)return a;const h=this.C.G.h,l=[];for(const q of a)if(nb(q.x,q.z)){q.bl=(q.x-h.x)**2+(q.z-h.z)**2;l.push(q)}return l.sort((a,b)=>a.bl-b.bl)};
  for(const z of bliz(V(naF?this.pas.zdiF:this.pas.zdi)))if(nb(z.x,z.z)&&!this.bourano.has(this.i(z.x/2|0,z.z/2|0))){if(z.F&&(z.x+z.z)%4==0)this.d.sut.dej(z.x+Math.sin(z.a)*1.03,0,z.z+Math.cos(z.a)*1.03,1,0,z.a);if(z.F)this.d['z'+p+z.n].dejB(z.x,0,z.z,1,z.a,z.sy,z.c);else if(z.b)this.d[z.n].dejB(z.x,0,z.z,1,z.a,1,z.c);else{let s=1;if(z.ni){const[q,H]=vnitr(p,z.n,z.x,z.z,this.C.G.h);s=q;this.d['z'+p+'hT']?.dejB(z.x,H,z.z,1,((z.x*7+z.z*3)%4)*PI/2,1,z.c)}this.d['z'+p+z.n].dejB(z.x,0,z.z,1,z.a||0,s,z.c)}}
  {const h=this.C.G.h;for(const q of bliz(V(this.pas.vrch)))if(nb(q.x,q.z)&&!this.otvoryB.has(this.i(q.x/2|0,q.z/2|0))){const v=naF?this.vysoka(q)?VB:1:q.n=='hR'?vyskaV({...q,a:Math.cos(q.a+PI/4)>0?0:PI},h):vyskaV(q,h);if(v>.02)this.d['z'+p+q.n].dejB(q.x,0,q.z,1,q.a,v,q.c)}}
  if(naF)for(const q of this.str)if(nb0(q.x,q.z,5)&&q.k.some(k=>vi[k]))this.d['strop'+p].dejB(q.x,q.k.some(k=>this.rm[k]==this.mb)?VYV[p]*(VB-1):0,q.z,1,0,1,q.c);
  this.zab=[cx,cz,hw,hh];if(this.plan)kresliPlan(this,naF,nb0,sv,spr,t,V,bl);
  this.venku.kresli(this,naF,nb0,sv,spr,t,p);
  for(const o of V(this.pas.deko))if(nb(o.x,o.z))this.d[o.n].dej(o.x,o.y,o.z,o.s,0,o.a);
  // zátiší u zdí a nejbližší mozaiky
  for(const o of V(this.pas.kouty,4))if(nb(o.x,o.z,4)){this.d[o.m].dej(o.x,0,o.z,o.s,0,o.a);if(o.r){const b=bl(o.f,o.z)*this.rozsvit(o.x,o.z)*FY.jas(o.x,o.z);sv.dej(o.x+Math.sin(o.a)*.5,o.z+Math.cos(o.a)*.5,o.r,o.c,o.i*b,o.y);if(!this.lev)spr.dej(o.x,o.y+.1,o.z+.05,1.5,0,14,o.c,.2*b,1)}}
  {const u=mZeme.uniforms.uMed.value;for(let i=0;i<4;i++)u[i].z=0;let i=0;for(const q of this.moz||[])if(i<4&&nb0(q[0],q[1],q[2]))u[i++].set(...q)}
  for(const l of V(this.pas.sv,5))if(nb(l.x,l.z,5))sv.dej(l.x,l.z,l.r,l.c,l.i*bl(l.x,l.z)*this.rozsvit(l.x,l.z)*FY.jas(l.x,l.z)*(this.C.ar?.svit(l.x,l.z)??1));
  for(const o of V(this.pas.obt,5))if(nb(o.x,o.z,5)&&(!this.plan||this.vis[this.i(o.x/TS|0,o.z/TS|0)]>.9))(o.sv?this.obS:this.ob_).dej(o.x,.012,o.z,o.s,o.r,o.b,o.c,o.a*(o.b==OB.stin?1:.62),o.sv?1:0,o.p||1);
  // Stín u paty kamene zůstává i při vypnutých stínových mapách.
  let bludne=0,stinyHrobu=0;
  const hrbitov=(this.P===0&&!this.plan)||this.T?.cast=='list'||this.T?.cast=='svet';
  for(const q of this.ob)if(q.typ!='_'&&nb(q.x,q.z)){
   if((q.typ=='nahrob'||q.typ=='krizek'||q.typ=='hrob'&&(q.prazdny||q.vlastni))&&
      (!this.plan||this.vis[this.i(q.x/TS|0,q.z/TS|0)]>.9)){
    const x=q.x,z=q.z+(q.typ=='hrob'?HLAVA:0),s=q.typ=='hrob'?1:(q.s||1);
    const kriz=q.typ=='krizek',f=x*2.71+z*4.13;
    if(stinyHrobu<24&&this.ob_.i<this.ob_.n-72){
     this.ob_.dej(x,.016,z,.48*s,q.ry||0,OB.stin,'#ffffff',kriz?.49:.65,0,kriz?1.12:1.55);
     stinyHrobu++;
    }
    // Vlastní hrob ani místa k vykopání nezaměňovat za bludičku.
    if(hrbitov&&!q.vyb&&q.typ!='hrob'&&bludne<(this.lev?1:3)&&Math.sin(f)>.52){
     const u=t*.68+f,xx=x+.46*Math.cos(u),zz=z+.38*Math.sin(u);
     const y=.53+.13*Math.sin(u*1.72),jas=(.54+.34*Math.sin(t*1.3+f))*
      (this.C.klidE?.54:1)*this.rozsvit(x,z);
     spr.dej(xx,y,zz,.49,.18*Math.sin(u),14,'#659da8',.22*jas,1,.74);
     spr.dej(xx,y,zz,.115,0,14,'#b4e3db',.56*jas,1,.66);
     sv.dej(xx,zz,2.25,'#79b9bd',.25*jas,y);
     bludne++;
    }
   }
   const h=q.tres>0?Math.sin(q.tres*90)*.06:0;{if(q.typ=='hrob')kresliHrob(this.C,this,q,sv,bl(q.x,q.z));else this.d[q.typ].dej(q.x+h,0,q.z,q.s,q.nx||0,q.ry,h+FY.kyv(q.x,q.z)+(q.nz||0))}if(q.vyb){
    const l=q.typ=='lampa',y=(l?2.16:q.typ=='svicen'?1.56:1)*q.s,b=bl(q.x,q.z)*FY.jas(q.x,q.z)*(this.C.ar?.svit(q.x,q.z)??1);
    sv.dej(q.x,q.z,6.8,l?'#ff8b38':this.S.svit,1.32*b,y);
    if(l)spr.dej(q.x,y,q.z,1.66*q.s,0,14,'#ff832a',.19*b,1);
   }else if(SVIT[q.typ])sv.dej(q.x,q.z+.3,SVIT[q.typ][0],SVIT[q.typ][1],SVIT[q.typ][2]*bl(q.x,q.z))}
  for(const h of this.hroty)if(h.v>.02&&nb(h.x,h.z))this.d.hrot.dej(h.x,(h.v-1)*1.0,h.z,1)}
 // světla v čerstvě odkryté místnosti se rozhoří postupně od vchodu
 rozsvit(x,z){const o=this.odk;if(!o)return 1;const k=(U.uCas.value-o.t)*13-Math.hypot(x-o.x,z-o.z);return this.mist(x,z)!=o.m&&this.mist(x,z-2)!=o.m?1:Math.max(0,Math.min(1,k*.3+.2))}
 // odkrytí místnosti nebo chodby: podlaha jen její, zdi i s okolím
 odkryj(kl,x0,y0,x1,y1){for(const k of kl){this.vid[k]=1;this.data[k*4+1]=255}if(this.plan){for(const k of kl)for(let b=-3;b<4;b++)for(let a=-3;a<4;a++){const q=k+b*MW+a;if(q<0||q>=MW*MH)continue;const t=this.t[q];if(!this.vid[q]&&(this.rm[q]<0||t==6||t==9||t==2||t==5)&&(Math.abs(a)<2&&Math.abs(b)<2||this.plan.bezZdi.has(q)||!t)){this.vid[q]=1;this.data[q*4+1]=255}}this.mapT.needsUpdate=true;return}for(let y=Math.max(0,y0-4);y<=Math.min(MH-1,y1+2);y++)for(let x=Math.max(0,x0-2);x<=Math.min(MW-1,x1+2);x++){const k=this.i(x,y),q=this.t[k];if(!q||q==6||q==7)this.vid[k]=1}this.venku.odkryj(this,x0,y0,x1,y1,MW,MH);this.mapT.needsUpdate=true}
 // mříže a prasklé zdi
 kobkaK(nb,sv,t){for(const g of this.brany){
  // Dvojice odrazů po stranách vstupu. U zavřených vrat zůstane jen studená záře.
  if(nb(g.x,g.z,6)){
   const a=Math.cos(g.ry)*1.55,b=Math.sin(g.ry)*1.55;
   const chlad=['#83adf2','#69c7b5','#b3acdd','#61bace','#b2badf','#eca46c','#aacbff'][this.P]||'#98bbcf';
   sv.dej(g.x-a,g.z+b,5.1,chlad,.59,2.1);
   if(!g.zam&&!g.zav)sv.dej(g.x+a,g.z-b,3.8,'#ffc079',.55+.035*Math.sin(t*4+g.x),1.18)
  }
 const c=g.zav||g.zam?1:0;g.y+=(c-g.y)*.16;if(g.y>.02&&nb(g.x,g.z,4)){const v=this.C.fp&&g.m.typ=='boss'?VB:1;(g.zam?this.d.mrizK:this.d.mriz).dej(g.x,(g.y-1)*2.5*v,g.z,1,0,g.ry,0,v,1)}}for(const q of this.trh)if(!this.bourano.has(q.i)&&nb(q.x,q.z)){this.d.trhl.dej(q.x,0,q.z,1,0,q.a);sv.dej(q.x+Math.sin(q.a)*1.6,q.z+Math.cos(q.a)*1.6,2.6,'#ffb060',.3+.1*Math.sin(t*3))}}
 plam(spr,x,y,z,v,f,c='#ff8a2a'){const t=U.uCas.value;for(let i=0;i<2;i++){const u=(t*1.9+f*.37+i*.5)%1;spr.dej(x+Math.sin(f+t*5+i)*.04,y+u*v*.55,z+.02*i,v*(1.15-u*.7),Math.sin(t*9+f+i*2)*.12,2+((t*9+f+i|0)&1),u<.35?'#ffc060':c,.75*(1-u*u),1,.8)}spr.dej(x,y-v*.12,z+.03,v*.5,Math.sin(t*13+f)*.15,3-((t*11+f|0)&1),'#ffe0a8',.6,1,.7)}
 konec(){for(const n in this.d)this.d[n].konec();this.ob_.konec();this.obS.konec()}
}
