import{dole}from'./brasna.js';import{pozaUder,pozaSkok,pozaViri,pozaOci as pozaMel,hladce,kanaly,mistni}from'./nablizkoPohyb.js';import {nesZbran} from './dilna.js';import{klicZ}from'./podobaZbrane.js';
import{pozaKopani,pozaOci,naLzici}from'./kopani.js';import{vyska}from'./podzemi.js';import{FPOZY,FZVL,trojnozka}from'./farnici.js';import{NPOZY}from'./pozy.js';import{KPOZY}from'./kult.js';import{TPOZY}from'./tajniBossi.js';
import{zKlipu,klKoren,machni}from'./klipyKL.js';import{KL}from'./klipy.js';
// Pohyb: jak se která postava drží, chodí, napřahuje, bije, schytává rány, vylézá z hrobu a padá. Nic zde nemění pravidla.
// Každý druh má funkci v POZY, která podle stavu e.st vrátí cílovou pózu. K té se kostra dopruží (kostra.js).
import{UCHOPY}from'./uchopy.js';import{kost,matice,T}from'./jadro.js';import{P}from'./postavy.js';import{natoc,krokuj,noveKroky,dopady}from'./kroky.js';import{krokyPostavy,MIRY,NK,an,pruz,chuze,postava,ik,uchop,volna,trhni,padTelo,korenPadu,lezPoza,cl,hl,mix}from'./kostra.js';
const{sin,cos,abs,min,max,PI,hypot,atan2,exp,sqrt}=Math,R=Math.random,uh=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
export let ZV=1.3;export const mira=z=>ZV=z; // zvětšení postav proti měřítku mapy, shora větší než z první osoby
const E=x=>x<=0?0:x>=1?1:1-(1-x)**3,seed=e=>e.sd??(e.sd=R()*20);
// ---------- lidské postavy ----------
const POZY={
reznik(e,q,A){const t=A.t,dy=.05*sin(t*2),hod=e.ut=='sekac'||e.ak=='hod',b={bezZbrane:q.bz};if(e.st=='beh')return{...b,tv:200,po:{pan:[0,-.1,.1],n:[.38],t:[.4,0,0],p:[.75,0,-.5,-.35,-.3],l:[.75,0,.5,-.35],h:[-.45],c:0}};
 if(q.nap){
  // Po zásahu hákem AI rovnou navazuje úderem. Levá stahuje řetěz, pravá zvedá sekáč.
  const tah=A.pritah?1-E((q.nap-.18)/.5):0;
  const u=min(1,q.nap/max(.5,1-.2/(e.nt||.58))),n=u*u*(3-2*u);
  if(hod)return{...b,krok:.3,po:{pan:[0,-.02-.04*n,-.08*n],t:[.08-.18*n,-.75*n,0],p:[-.12-1.58*n,-.7*n,-.42-.18*n,-.55-.7*n,-.35-.35*n],l:[-.08-1.12*n,.1*n,.45-.15*n,-.6+.35*n],h:[0,.1*n,0],np:[0,0,-.22*n],nl:[0,0,.2*n]}};
  if(e.ut=='hak')return{...b,krok:.3,po:{pan:[0,-.02-.06*n,-.06*n],t:[.08-.13*n,.75*n,0],l:[-.08+.98*n,.3*n,.45+.15*n,-.6-.1*n],p:[-.12-.58*n,0,-.42,-.55-.15*n,-.35-.05*n],h:[0,-.1*n,0],nl:[0,0,-.24*n],np:[0,0,.18*n]}};
  const r=E((q.nap-.12)/.65);
  return{...b,krok:.25,tv:tah?540:240,tl:tah?32:22,po:{pan:[0,-.02-.09*n+.14*r,-.12*n+.1*tah],n:[-.14*r],t:[.08-.46*r+.2*tah,-.3*n-.65*tah,0],p:[-.12-2.78*r,-.1,-.25,-.75,-.75],l:[mix(-.08-1.42*r,-1.5,tah),-.5*tah,.35-.25*tah,-.5+.45*tah],h:[.15*n],np:[0,0,-.24*n],nl:[0,.1*n,.22*n],lat:[-.2,0]}}}
 if(q.ut||e.st=='odd'){const o=e.st=='odd';// Hody přecházejí rovnou do oddechu, proto na začátku potřebují rychlou odezvu.
 const dosvih=o?E((.65-e.t)/.55):0;
 if(A.zvl=='sekac')return{...b,tv:520-400*dosvih,tl:30-14*dosvih,po:{pan:[0,-.08,.12],n:[.2],t:[.3,.7-.65*dosvih,0],p:[-1.35+dosvih,.7*(1-dosvih),0,-.1-.4*dosvih],l:[.3,0,.5,-.6],np:[0,0,.2],nl:[0,0,-.2]}};if(A.zvl=='hak')return{...b,tv:520-400*dosvih,tl:30-14*dosvih,po:{pan:[0,-.08,.1],n:[.15],t:[.25,-.65+.65*dosvih,0],l:[-1.5+1.25*dosvih,-.5*(1-dosvih),.1+.3*dosvih,-.05-.7*dosvih],p:[.2,0,-.5,-.6],nl:[0,0,.24],np:[0,0,-.2]}};return{...b,krok:o?.5:0,tv:o?70:800,tl:o?9:38,po:{pan:[0,-.24,.26],n:[.4],t:[.68+(o?dy:0),.25,0],p:[-.75,.2,.05,-.08,-.1],l:[-.3,0,.45,-.7],h:[-.35],np:[0,0,.36],nl:[0,0,-.3]}}}
 return{...b,po:{pan:[0,-.02,0],n:[.03],t:[.08+dy*.5,0,0],p:[-.12,0,-.42,-.55,-.35],l:[-.08,0,.45,-.6],h:[.05,.12*sin(t*.7),0]}}},
kat(e,q,A){const t=A.t,qq=(e.i||0)%2?-1:1,b=e.bezZ?{}:{zb:1,uP:.16,uL:-.24,lok:.7};if(e.st=='vir')return{...b,oto:t*14,krok:.4,tv:400,tl:24,po:{pan:[0,-.14,0],t:[.15],z:[-.02,.26,.3,-1.55,-.5,0],h:[.1]}};
 if(e.st=='skok')return{...b,krok:0,tv:260,po:{pan:[0,0,0],n:[-.1],t:[-.35],z:[0,.74,.08,-3.9,0,0],h:[.4],np:[0,.3,.15],nl:[0,.18,-.25]}};
 if(e.bezZ)return{po:{pan:[0,-.05,0],t:[.12],p:[-.9,0,-.45,-1.1],l:[-.9,0,.45,-1.1],h:[.1]}};
 if(q.nap){const n=E(q.nap*1.15),ch=q.nap>.6?.02*sin(t*48):0;if(e.ak=='komb')return{...b,krok:.3,po:{pan:[0,-.12*n,-.06*n],n:[.05],t:[.05,-qq*.75*n+ch,0],z:[-qq*.12,.22,.2,-1.75,-qq*1.35*n,qq*.4*n],h:[.05,qq*.1,0],np:[0,0,qq*-.24*n],nl:[0,0,qq*.24*n]}};return{...b,krok:.25,po:{pan:[0,.04*n,-.12*n],n:[-.12*n],t:[-.4*n+ch,0,0],z:[-.02,.66*n+.2,mix(.26,.08,n),-3.9,0,0],h:[.25*n],np:[0,0,-.28*n],nl:[0,0,.2*n]}}}
 if(q.ut||e.st=='odd'){const o=e.st=='odd';if(e.ak=='komb')return{...b,krok:o?.5:0,tv:o?80:760,tl:o?10:36,po:{pan:[0,-.2,.18],n:[.2],t:[.3,qq*.95,0],z:[qq*.1,.16,.3,-1.45,qq*1.15,0],h:[-.05,-qq*.2,0],np:[0,0,qq*.32],nl:[0,0,-qq*.32]}};return{...b,krok:o?.4:0,tv:o?80:800,tl:o?10:38,po:{pan:[0,-.26,.22],n:[.4],t:[.6,0,0],z:[0,.06,.42,-1.0,0,0],h:[-.4],np:[0,0,.34],nl:[0,0,-.32]}}}
 return{...b,po:{pan:[0,-.02,0],n:[.03],t:[.05+.02*sin(t*1.6),0,0],z:[-.17,.24,.26,-3.95,.05,-.1],h:[.06,.1*sin(t*.6),0]}}},
rakvar(e,q,A){const t=A.t;if(e.st=='saje')return{krok:.2,tv:180,st:[.0,.08,.5,-.3],po:{pan:[0,-.1,.05],n:[.05],t:[-.1+.02*sin(t*44),0,0],l:[-1.35,-.35,.1,-.4],p:[-1.35,.35,-.1,-.4,-.4],h:[.05],np:[0,0,-.24],nl:[0,0,.24]}};
 if(q.nap){const n=E(q.nap*1.2);if(e.ut=='naraz')return{krok:.3,st:[.04,-.05,.42,-.12],po:{pan:[0,-.16*n,-.14*n],n:[.18*n],t:[.2*n,.3*n,0],l:[-1.25,-.2,.2,-.75],p:[.3*n,0,-.4,-1.0,-.6],h:[-.1],np:[0,0,-.3*n],nl:[0,0,.2*n]}};return{krok:.3,st:[.06,.05,.4,-.05],po:{pan:[0,-.04,-.08*n],n:[-.06*n],t:[-.2*n,-.3*n,0],l:[-1.2,-.2,.2,-.8],p:[-2.7*n-.3,0,-.3,-.8,-.7],h:[.1],np:[0,0,-.2*n]}}}
 if(q.ut)return{krok:0,tv:700,tl:34,st:[.0,.0,.62,.18],po:{pan:[0,-.14,.24],n:[.3],t:[.3,-.2,0],l:[-1.45,-.25,.1,-.35],p:[-.5,0,-.4,-.8,-.7],h:[-.35],nl:[0,0,.4],np:[0,0,-.36]}};
 if(q.odd||q.om)return{tv:55,tl:9,krok:.5,st:[.22,-.25,.42,.35],po:{pan:[0,-.12,0],n:[.22],t:[.38+.05*sin(t*5),.15,.05],l:[-.8,-.1,.3,-.5],p:[-.2,0,-.35,-.4],h:[.25]}};
 return{st:[.06,.0,.4,-.04],po:{pan:[0,-.06,0],n:[.1],t:[.12,.12,0],l:[-1.15,-.2,.2,-.85],p:[-.3,-.55,-.42,-1.0,-1.0],h:[-.05,.08*sin(t*.7),0]}}},
hrac(e,q,A){const t=A.t,r=q.nap?14:6;return{krok:0,po:{pan:[0,-.42,0],n:[.12],t:[.18+.08*sin(t*r*.5),.15*sin(t*r*.35),0],p:[-1.0+.2*sin(t*r),.15*sin(t*r*.6),-.1,-.55],l:[-1.0+.2*sin(t*r+2),.15*sin(t*r*.5+1),.1,-.55],h:[.1+.2*sin(t*r*.5),0,.1*sin(t*r*.3)],np:[0,.08,.2],nl:[0,.08,.2],c:q.nap?.6:.1}}}};
Object.assign(POZY,NPOZY,FPOZY,KPOZY,TPOZY);
const omracen=(A,o)=>{const t=A.t;return{...o,krok:.4,tv:45,tl:8,po:{...o.po,pan:[.03*sin(t*4),-.12,0],n:[.12,0,.06*sin(t*4)],t:[.3+.1*sin(t*3.1),.12*sin(t*2.3),.14*sin(t*4)],h:[.35,.35*sin(t*3.3),.35*sin(t*4)],p:[-.05+.1*sin(t*3),0,-.18,-.2],l:[-.05+.1*sin(t*3+1),0,.18,-.2],c:.35,...(o.zb?{z:[-.05,-.05,.22,-.35,.5,0]}:{})}}};
// Chůze, podle které se druh pozná i z výšky: přičítá se k postoji podle kroku f, w = jak moc jde. [pánev, naklonění, trup, hlava]
const CHU={
 // brodí se ve vysokých botách: houpe se v bocích, trup drží vzadu
 rybar:(s,c)=>[[.05*s,.02*c*c,0],[-.05,0,.1*s],[-.06,.1*s,-.12*s],[.05,0,.05*s]],
 // vlní se jako ve vodě, hlava zůstává nad hladinou
 plavec:(s,c,t)=>[[.06*s,-.05,0],[.1,0,.14*s],[.12,.22*c,.16*s],[-.28,-.2*c,-.18*s+.05*sin(t*2)]],
 // kulhá na levou nohu a opře se do ní celou vahou
 havir:(s,c)=>[[-.05*max(0,c),-.09*max(0,c)**2,0],[.05,0,-.1*max(0,c)],[.1*max(0,c),.06*s,.12*max(0,c)],[-.08*max(0,c),0,-.1*max(0,c)]],
 // kolébá se ze strany na stranu, břicho jde první
 topic:(s,c)=>[[.08*s,.02*abs(c),.03],[-.07,.05*c,.13*s],[-.05,.1*c,-.07*s],[.08,-.1*c,-.05*s]],
 // trhaně: kloub se vždycky zasekne a pak doskočí
 odlitek:(s,c)=>{const r=Math.sign(s)*abs(s)**.25,q=Math.sign(c)*abs(c)**.25;return[[.03*r,-.03,0],[.04,.07*q,.05*r],[.05,-.14*q,-.06*r],[.0,.2*q,.16*r]]},
 // kolo na zádech ho stahuje dozadu a do stran
 mnich:(s,c)=>[[.03*s,0,0],[.03,0,.07*s],[.1+.05*abs(c),.06*c,.1*s],[.16,0,-.16*s]],
 // zvon se houpe o půl doby později než nohy
 zvonik:(s,c)=>[[.07*s,0,.02*c],[.09*c,0,.16*s],[.04*c,0,-.05*s],[-.08*c,0,0]],
 // plíží se nízko, hlava hledá
 vazac:(s,c,t)=>[[0,-.13+.03*abs(s),0],[.12,.08*c,0],[.16,-.12*c,.05*s],[-.22,.4*sin(t*1.3),.1*sin(t*.9)]],
 // ptačí krok: hlava zůstane na místě a pak poskočí dopředu
 doktor:(s,c)=>[[0,.03*abs(c),0],[.04,0,.03*s],[.05*c*c,.05*c,0],[.2*s*c,0,.06*s]],
 // rozvrzaná kostra: všechno se trochu opozdí
 kostra:(s,c)=>[[.03*s,0,0],[.02,.06*c,.06*s],[.04,-.14*c,-.12*s],[-.05,.1*c,.2*s]],
 strel:(s,c)=>[[0,-.06,0],[.06,.08*c,0],[.05,-.06*c,.03*s],[-.08,0,0]],
 novic:(s,c)=>[[.02*s,.02*abs(s),0],[.06,0,.05*s],[.1,0,-.08*s],[-.05,0,.1*s]],
 svicnik:(s,c)=>[[0,0,0],[0,0,.03*s],[.04*abs(s),0,0],[.1*abs(c),0,0]],
 rakvar:(s,c)=>[[.03*s,-.06*max(0,-c),0],[.1*max(0,-c),0,.04*s],[.1*max(0,-c),0,0],[-.12*max(0,-c),0,0]],
 zenich:(s,c,t,f)=>[[.06*sin(f*2/3),.03*abs(c),0],[-.04,.1*sin(f*2/3),0],[-.06,.14*sin(f*2/3),.04*s],[.02,-.12*sin(f*2/3),.06]],
 nevesta:(s,c,t)=>[[.05*sin(t*1.7),0,0],[0,0,.05*sin(t*1.7)],[0,.08*sin(t*1.1),-.06*sin(t*1.7)],[.08,0,.12*sin(t*1.3)]],
 // olověné boty: dlouhé zvednutí, těžký dopad
 potap:(s,c)=>[[.07*s,.05*(1-abs(c)**.4),0],[.05*abs(c),0,.1*s],[.05,0,-.05*s],[.1*abs(c),0,0]],
 opat:(s,c)=>[[0,.01*abs(c),0],[0,0,.03*s],[.03,.05*c,0],[-.02,-.04*c,.03*s]]};
// Při chůzi držet osu těla. Boční náklon po zásahu a míření zůstávají v základní póze.
const jdi=(k0,A,o)=>{
 const g=CHU[k0],w=min(1,A.w||0);
 if(w<.03||(!g&&!['kat','reznik','vdova'].includes(k0)))return o;
 const f=A.f*2*PI,p={...o.po},q=g?g(sin(f),cos(f),A.t,f):[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];
 // Omezit jen příspěvek chůze, nikoli bojovou animaci.
 q[0][0]=0;q[0][1]*=.56;
 for(let i=1;i<4;i++){q[i][2]=0;q[i][1]*=.19}
 const trh=max(0,cos(A.t*1.72+.65*sin(A.t*2.3)))**24;
 switch(k0){
  case 'reznik':q[2][0]=.08;q[3]=[-.045,.055*trh,-.12];break;
  case 'kat':q[2][0]=.045;q[3]=[-.08-.04*trh,0,0];break;
  case 'vdova':q[2][0]=.09;q[3]=[-.055,.13*trh,.19-.14*trh];break;
  case 'kostra':q[3][2]=.12-.14*trh;break;
  case 'doktor':q[3]=[.16*trh,-.04,.15];break;
  case 'mnich':q[3][0]=.18-.08*trh;break;
  case 'zvonik':q[1][0]=0;q[3][0]=-.05+.055*sin(2*f-.85);break;
 }
 ['pan','n','t','h'].forEach((k,i)=>{const a=p[k]||[0];p[k]=[0,1,2].map(j=>(a[j]||0)+q[i][j]*w)});
 return {...o,po:p}
};
// Poražený boss klečí a čeká na lopatu: koleno na zemi, zbraň zapíchnutá, těžký dech. Ke konci lhůty ho nit začne zvedat.
const klekPoza=(k0,e,A,o,s)=>{const t=A.t,R0=MIRY[k0],p=1-e.klek/e.klekM,ch=.035*sin(t*3.1),zv=hl(.72,1,p),tr=zv*.05*sin(t*46),pd=(R0.s1+R0.s2)*.46*(1-.45*zv),bez=!P[k0].ste;return{...o,oto:0,bezNoh:bez?1:o.bezNoh,krok:0,y:-(e.y||0)/s-(bez?.42*(1-.5*zv):0),tv:80,tl:13,zb:0,po:{pan:[tr,bez?0:-pd,.02],n:[.12-.3*zv],t:[.5+ch-.75*zv,.1+tr,.05],h:[.5-1.0*zv+ch,.08*sin(t*1.3),.06],p:[-.62-.5*zv,0,-.2-.5*zv,-.42+ch,-.2],l:[-.3-.7*zv,0,.28+.5*zv,-.75],np:[-.02,.0,-.42],nl:[.03,0,.3],c:.35+.1*sin(t*3.1),lat:[.1,0]}}};
// klopýtnutí po silné ráně: krok ve směru odhozu, trup se opozdí a paže vyletí
const zakopnuti=(A,o)=>{const w=sin(min(1,A.zak/.5)*PI)*A.zaS,S=sin(A.zaU),C=cos(A.zaU),p={...o.po},pl=(k,v)=>p[k]=v.map((x,i)=>(p[k]?.[i]||0)+x).concat((p[k]||[]).slice(v.length));pl('pan',[S*.06*w,-.13*w,C*.06*w]);pl('t',[C*.38*w,0,-S*.34*w]);pl('h',[-C*.3*w,0,S*.2*w]);pl('np',[S*.22*w,.05*w,C*.3*w]);pl('nl',[S*.1*w,0,-C*.1*w]);if(!o.zb){pl('p',[-.5*w,0,-.75*w,.25*w]);pl('l',[-.35*w,0,.8*w,.25*w])}return{...o,po:p,krok:.4}};
// mrtvý vstává podruhé: nit ho zvedne za hruď, končetiny visí, nakonec ho pustí na nohy
const vstPoza=(p,t)=>{const w=sin(t*21),L=(a,b,q)=>a+(b-a)*q,u=hl(0,.62,p),v=hl(.62,.84,p),d=hl(.84,1,p),k=(a,b,c,e)=>L(L(L(a,b,u),c,v),e,d);return{y:k(-.82,-.18,.2,0),po:{pan:[.03*w*(1-d),0,0],n:[k(-1.25,-.55,-.1,.2),0,.08*w*(1-d)],t:[k(-.1,-.45,-.15,.4)],h:[k(.2,.75,.55,-.2),.2*sin(t*5),.25*w*(1-d)],p:[k(.35,.75,.12,-.5),0,-.25,k(-.1,-.15,-.12,-.6)],l:[k(.35,.75,.12,-.5),0,.25,k(-.1,-.15,-.12,-.6)],np:[0,k(.8,.22,.1,.08),k(.8,.3,.04,.2)],nl:[0,k(.8,.2,.06,0),k(.72,.18,-.03,-.12)],c:.5,lat:[.5*(1-d),0]}}};
const LID=new Set(['kostra','strel','doktor','reznik','vdova','kat','mnich','zvonik','rakvar','rybar','plavec','solna','havir','topic','odlitek','potap','zenich','nevesta','mernik','novic','vazac','svicnik','opat','provaz','hrobar']),RK=k=>k=='brez'?'reznik':k=='zvoboss'?'zvonik':k=='bvdo'?'vdova':k=='loutk'||k=='loutl'?'ruka':k;
const q0={};
// ---------- zvířata a zvláštní tvary ----------
// čtyřnohý běh: R rozměry, fz fáze nohou [LP, PP, LZ, PZ]
// kroky čtyřnohých: nohy stojí ve světě (kroky.js); při skoku a v pádu je vede póza
const kroky4=(R,A,e,s,dt,let_)=>{const g=R.kr||(R.kr={m:[1,-1,1,-1].map((q,i)=>[q*(R.sx+(R.ro??.02)),i<2?(R.ph||0)+R.sz+.02:(R.pz||0)-R.sz2-.03]),f:[0,.5,.5,0],L:R.L*1.25,vb:R.vb||3,S:[.62,.32],zd:R.zd,dos:(R.s1+R.s2)*.52,prah:.1});if(!A.K){A.K=noveKroky(4);A.Kg={...g,f:[0,.5,.5,0]}}const cv=hl(g.vb*.5,g.vb*.95,A.K.v);A.Kg.f[1]=mix(.5,.13,cv);A.Kg.f[3]=mix(0,.62,cv)-(cv<.01?0:0);krokuj(A.K,A.Kg,e.x,e.z,A.sa,s,dt,let_&&LET4);if(dt>0)dopady(e,A.K);A.f=A.K.p;A.cv=cv;return A.K},LET4=[[0,.3,.2],[0,.3,.2],[0,.3,-.2],[0,.3,-.2]];
const ctyrnoh=(S,R,A,k,o,put,leg)=>{const x=A.x,v=hypot(A.vx,A.vz),w=A.w*(o.krok??1),f=A.f*2*PI,cv=hl(2.2,4.5,v),fl=sin(f)*.2*w*cv*(R.fl??1),y=R.v+x[1]+(cv>.5?sin(f+1)*.05:abs(sin(f*2))*.02)*w*R.v,b=kost(k,x[0],y,x[2],x[3]+fl*.35,x[4],x[5]),h=kost(b,0,0,R.ph||0,x[6]-fl*1.1,x[7],0),z=kost(b,0,0,R.pz||0,-x[6]*.6+fl*1.3,-x[7]*.6,0);put('hrud',h);put('zad',z);
 const Lb=new T.Matrix4().copy(k).invert();for(let i=0;i<4;i++){const pr=i<2,s=i%2?-1:1,par=pr?h:z,E2=kost(par,s*R.sx,R.sy,pr?R.sz:-R.sz2).elements;let fz=A.f+mix([0,.5,.5,0][i],[0,.13,.5,.62][i],cv);fz-=Math.floor(fz);const St=cl(.6-.05*v,.3,.6),L=A.L*St;let l,ly=0;if(fz<St)l=(.5-fz/St)*L;else{const t=(fz-St)/(1-St);l=(-.5+t*t*(3-2*t))*L;ly=sin(PI*t)*R.zd*(1+cv)}V0.set(E2[12],E2[13],E2[14]).applyMatrix4(Lb);const m=leg?.[i],Kn=!m&&o.K&&!o.K.let?o.K.n[i]:null;let fx,fy,fzz;if(Kn){V1.set(Kn.x,0,Kn.z).applyMatrix4(Lb);fx=V1.x;fzz=V1.z;fy=R.ko+Kn.y}else{fx=m?V0.x+m[0]:V0.x+s*(R.ro??.02);fy=m?m[1]:R.ko+ly*w;fzz=m?V0.z+m[2]:V0.z+(pr?.02:-.03)+l*w}const q=ik(k,V0.x,V0.y,V0.z,fx,fy,fzz,R.s1,R.s2,s*(R.px||0),R.py||0,pr?-1:1,pr?-1:1);put('ste',q[0]);put('hol',q[1])}return{b,h,z}},V0=new T.Vector3,V1=new T.Vector3,V2=new T.Matrix4;
MIRY.pes={v:.6,sx:.085,sy:-.06,sz:.24,sz2:.3,ph:0,pz:0,s1:.29,s2:.29,ko:.03,zd:.12,L:1.35};MIRY.kun={v:1.13,sx:.13,sy:-.12,sz:.3,sz2:.34,s1:.5,s2:.5,ko:.02,zd:.2,L:2.3,fl:.6};MIRY.krysa={v:.17,L:.46};MIRY.pavouk={L:1};
const kresPes=(e,q,A,k,dt,put,mrt)=>{const t=A.t,s=seed(e),S=P.pes,R0=MIRY.pes;let po,leg=null,tv=140,tl=14,kr=1;if(mrt){po={h:[.4,.3,.3],c:.5};leg=[[.05,-.32,.12],[-.02,-.3,.2],[.05,-.34,-.1],[0,-.3,-.22]].map(([a,b,c])=>[a,R0.v+b*.9,c]);kr=0}else if(q.nap){const n=E(q.nap*1.4),ch=.012*sin(t*55)*q.nap;kr=.3;if(e.ut=='vyti')po={pan:[0,-.06*n,0],n:[-.25*n],t:[-.2*n],h:[-1.15*n,0,0],c:.55*n};else{po={pan:[0,-.17*n+ch,-.12*n],n:[.16*n],t:[.12*n],h:[-.15*n,0,0],c:.45*n,lat:[-.6,0]}}}else if(q.ut){kr=0;tv=700;tl=34;po={pan:[0,.08,.05],n:[-.12],t:[-.15],h:[.05],c:.95,lat:[.4,0]};leg=[[.02,.52,.55],[-.02,.46,.5],[.02,.4,-.55],[-.02,.46,-.52]]}else if(q.odd||q.om){tv=60;tl=9;po={pan:[0,-.12,0],n:[.1],h:[.3+.06*sin(t*12),.0,q.om?.4*sin(t*4):0],c:.55+.15*sin(t*12)}}else po={h:[.1+.05*sin(t*2+s),.18*sin(t*1.1+s),0],c:.12+.1*A.w,lat:[.1,0]};
 pruz(A,po,dt,tv,tl);const x=A.x,j=ctyrnoh(S,R0,A,k,{krok:kr,K:A.K},put,leg),h=kost(j.h,0,.2,.5,x[9]-x[3]-x[6]*.5,x[10],x[11]);put('hlava',h);put('cel',kost(h,0,-.02,.05,x[34],0,0));let m=kost(j.z,0,.05,-.38,-.5+x[32]+.1*sin(t*3),sin(t*(4+6*A.w)+s)*.35,0);for(let i=0;i<2;i++){put('ocas',m);m=kost(m,0,.02,-.21,.35-x[32]*.4,sin(t*(4+6*A.w)+s-1)*.4,0)}};
const kresKun=(e,q,A,k,dt,put,mrt)=>{const t=A.t,beh=e.st=='beh';let po,leg=null,kr=1;if(mrt){po={h:[.5,0,.3],c:.4};kr=0;leg=[[.1,-.55,.25],[0,-.6,.4],[.1,-.6,-.2],[0,-.55,-.45]].map(([a,b,c])=>[a,MIRY.kun.v+b,c])}else if(q.nap){const n=E(q.nap),r=sin(q.nap*PI);kr=.2;po={pan:[0,.06*r,-.1*r],n:[-.42*r],h:[.35*r+.1,0,0],t:[0],c:.3};leg=[[.02,.62*r+.02,.35*r+.05],[-.02,.8*r+.02,.45*r+.05],null,null]}else po={h:beh?[-.35+.12*sin(A.f*6.28),0,0]:[.12+.08*sin(t*1.4),.1*sin(t*.6),0],n:[0],c:beh?.35:.05};
 pruz(A,po,dt,q.nap?90:130,13);const x=A.x,j=ctyrnoh(P.kun,MIRY.kun,A,k,{krok:kr,K:A.K},put,leg),n=kost(j.h,0,.12,.4,x[9]*.6+.08*sin(A.f*6.28)*A.w,x[10]*.5,0);put('krk',n);const h=kost(n,0,.5,.34,.25+x[9]*.6-x[3],x[10],x[11]);put('hlava',h);put('cel',kost(h,0,-.06,.05,x[34],0,0));let m=kost(j.z,0,.2,-.48,.55-.35*A.w+x[32],.2*sin(t*2),0);for(let i=0;i<3;i++){put('ocas',m);m=kost(m,0,-.3,-.09,.12*sin(t*4-i)-.1*A.w,.2*sin(t*3-i),0)}return j};
const kresKrysa=(e,q,A,k,dt,put,mrt)=>{const S=P.krysa,t=A.t,f=A.f*2*PI,w=mrt?0:A.w,fl=sin(f)*.32*w;let po=q.nap?{pan:[0,-.05,-.07*q.nap],n:[-.18*q.nap],h:[.1]}:q.ut?{pan:[0,.12,0],n:[-.12],t:[-.2],h:[-.1]}:{pan:[0,e.pli?-.03:0,0],h:[.05-(1-A.w)*.22,(.25+.2*(1-A.w))*sin(t*5+seed(e)),0]};pruz(A,mrt?{h:[.4,.3,0]}:po,dt,q.ut?600:180,q.ut?32:16);const x=A.x,b=kost(k,0,.17+x[1]+abs(sin(f))*.05*w,x[2],x[3]+(q.nap?.01*sin(t*60):0),0,0),h=kost(b,0,0,0,x[6]-fl,0,0),z=kost(b,0,0,0,fl*1.1-x[6],0,0);put('hrud',h);put('zad',z);put('hlava',kost(h,0,.03,.27,x[9]+fl*.6,x[10],0));const Ik=V2.copy(k).invert();for(let i=0;i<4;i++){const pr=i<2,s=i%2?-1:1,g=f+[0,.6,PI,PI+.6][i],n=!mrt&&A.K&&!A.K.let?A.K.n[i]:null;let rx=mrt?(pr?-.9:.8)+.3*sin(i*3):q.ut?(pr?-1.4:1.3):sin(g)*1.0*w,up=0;if(n){const zo=V1.set(n.x,0,n.z).applyMatrix4(Ik).z-(pr?.17:-.17);rx=-Math.asin(cl(zo/.16,-.95,.95))-(pr?x[6]-fl:fl*1.1-x[6])-x[3];up=n.y}put('pac',kost(pr?h:z,s*.075,-.045+up,pr?.17:-.17,rx,0,s*.12))}let m=kost(z,0,.02,-.27,-.15,sin(t*7)*.4,0);for(let i=0;i<2;i++){put('ocas',m);m=kost(m,0,0,-.22,.15,sin(t*7-1.2)*.6,0)}};
const kresNetopyr=(e,q,A,k,dt,put,mrt)=>{const t=A.t,s=seed(e);A.m=(A.m||s)+dt*(q.ut?5:q.nap?30:19);const u=sin(A.m),u2=sin(A.m-1.1),vy=dt>0?A.vy=(A.vy||0)+(((e.y-(A.y0??e.y))/dt)-(A.vy||0))*min(1,dt*12):A.vy||0,sb_=q.ut?hl(1.5,4,-vy):0,po=q.ut?{n:[cl(-vy*.16+.15,-.6,1.25)],h:[0]}:q.nap?{n:[-.5],t:[0,0,0]}:{n:[.25+.12*A.w],t:[0,0,cl(-(A.sw||0)*.16,-.6,.6)]};A.y0=e.y;pruz(A,mrt?{n:[.6]}:po,dt,200,16);const x=A.x,b=kost(k,0,-u*.07,0,x[3],0,x[8]);put('telo',b);for(const w of[1,-1]){const a=mrt?-1.1:mix(u*.85+.12,-.3,sb_),a2=mrt?.9:mix(-max(0,-u2)*.2-u2*.55-.1,.35,sb_),sw=1.05*sb_,m=kost(b,w*.05,.05,-.01,0,w>0?sw:PI-sw,a);put('kridlo',m);put('kridlo2',kost(m,.34,0,.02,0,q.ut?.7:.12,a2))}};
const kresLebka=(e,q,A,k,dt,put)=>{const t=A.t,s=seed(e),w=A.a0==null?0:uh(e.a-A.a0)/max(dt,.004);if(dt>0){A.a0=e.a;A.nk=(A.nk||0)+(cl(w*.18,-.6,.6)-(A.nk||0))*min(1,dt*8)}const m=kost(k,0,-.05,0,.15*sin(t*4+s)-.1,.12*sin(t*3+s),-(A.nk||0));put('telo',m);put('cel',kost(m,0,-.1,0,.32+.3*sin(t*15+s),0,0))};
const kresPlivac=(e,q,A,k,dt,put,mrt)=>{const t=A.t,s=seed(e),n=q.nap?E(q.nap*1.2):0,po=e.st=='pod'?{c:0}:q.nap?{n:[-.24*n],t:[-.3*n],h:[-.35*n],c:1.15*n}:A.vyst>0?{n:[.22],t:[.42],h:[.35],c:1.2}:{n:[.05*sin(t*1.1+s),0,.07*sin(t*1.3+s)],t:[.07*sin(t*1.4+s),0,.09*sin(t*1.7)],h:[.1*sin(t*1.9),0,0],c:.18+.1*sin(t*2.2)};pruz(A,mrt?{n:[.5],t:[.65],h:[.6],c:.5}:po,dt,A.vyst>0?500:90,A.vyst>0?26:11);const x=A.x,hl0=e.st=='pod'?1:0;A.hl=A.hl==null?hl0:A.hl+(hl0-A.hl)*(1-exp(-dt*7));put('zem',kost(k,0,0,0));let m=kost(k,0,-.12-A.hl*1.75-(mrt||0)*1.0,0,x[3],0,x[5]);for(let i=0;i<4;i++){put('clan',m);m=kost(m,0,.27,0,x[6]*.32+.05*sin(t*2.3-i*.8+s),0,x[8]*.4+.06*sin(t*1.9-i*.9),.965)}m=kost(m,0,0,0,x[9]*.6+.25,0,0);put('hlava',m);for(let i=0;i<5;i++){const a=i*1.2566;put('lal',kost(kost(m,0,.33,0,0,a,0),0,0,.17,-.75+x[34],0,0))}};
const kresMimik=(e,q,A,k,dt,put,mrt)=>{const t=A.t,f=A.f*2*PI,h=max(0,sin(f*1.5))*A.w,n=q.nap?E(q.nap*1.3):0,po=q.nap?{pan:[0,-.03,0],n:[-.32*n],c:1.15*n,z:[0,0,0,0,.05*sin(t*50)*q.nap]}:q.ut?{n:[.5],c:.25}:q.odd?{n:[.12],c:.9+.1*sin(t*9)}:{n:[.06*sin(f*1.5)],c:.35+.22*sin(t*6)};pruz(A,po,dt,q.ut?700:150,q.ut?26:11);const x=A.x,b=kost(k,0,h*.22,0,x[3],x[40]||0,sin(f*.75)*.12*A.w);put('telo',b);put('viko',kost(b,0,.03,.14,x[34],0,0));let m=kost(b,0,.8,-.02,.1+.3*x[34],.25*sin(t*4),0);for(let i=0;i<3;i++){put('jaz',m);m=kost(m,0,0,.235,.34-.12*i+.2*sin(t*5-i),.3*sin(t*4-i*.9),0,.86)}};
const kresDuch=(e,q,A,k,dt,put,mrt)=>{const t=A.t,s=seed(e),n=q.nap?E(q.nap*1.2):0,ut=q.ut,po=q.nap?{n:[-.2*n],h:[-.15*n],c:.8*n,p:[-.35-1.3*n,0,-1.2-.75*n,0],l:[-.35-1.3*n,0,1.2+.75*n,0]}:ut?{n:[.5],c:.9,p:[-1.25,.9,.1,0],l:[-1.25,-.9,-.1,0]}:q.odd?{n:[.35],h:[.3],c:.4,p:[-.4,0,-.35,0],l:[-.4,0,.35,0]}:{n:[.22+.12*A.w],h:[-.1,.2*sin(t+s),.1*sin(t*.8)],c:.15,p:[-.3+.12*sin(t*1.6+s),-.25,-1.12+.16*sin(t*1.9+s),0],l:[-.3+.12*sin(t*1.6+s+.6),.25,1.12-.16*sin(t*1.9+s),0]};pruz(A,po,dt,ut?800:110,ut?36:12);const x=A.x,b=kost(k,0,.62+.08*sin(t*1.8+s),0,x[3]-x[9]*.1,0,x[5]+.06*sin(t*1.2+s));put('telo',b);put('cel',kost(b,0,.65,.02,x[34],0,0));for(let i=0;i<5;i++){const a=(i-2)*1.05+PI;let r=kost(b,sin(a)*.17,-.0,cos(a)*.13,x[32]*1.2*cos(a)-.1+.12*sin(t*2.2+i*1.7),a,.12*sin(t*1.9+i*2.1)+x[33]);put('car',r)}for(const w of[-1,1]){const i=w<0?12:19;put('ruk',kost(b,w*.13,.47,.0,x[i],x[i+1],x[i+2]))}};
// pavouk: osm nohou, každá stojí na místě a přešlápne, až když se tělo dost vzdálí
const kresPavouk=(e,q,A,k,dt,put,mrt)=>{const t=A.t,s=(e.s||1)*ZV,n=q.nap?E(q.nap*1.2):0,sk=e.st=='let',po=mrt?{}:q.nap?{pan:[0,-.2*n+.01*sin(t*50)*q.nap,-.1*n],n:[-.22*n],c:.3}:sk?{n:[-.3]}:q.om?{pan:[0,-.2,0]}:{pan:[0,.02*sin(t*2),0],h:[.05*sin(t*1.5)]};pruz(A,po,dt,160,13);const x=A.x,b=kost(k,0,(mrt?.32:.5)+x[1],x[2],x[3],0,0);put('telo',b);put('zadek',kost(b,0,.02,-.12,x[32]*-.4-.05+.05*sin(t*2)-(q.nap&&e.ut!='skok'?.5*n:0),0,x[33]*.5));const N=A.noh||(A.noh=Array.from({length:8},()=>({x:null}))),I=new T.Matrix4().copy(k).invert();for(let i=0;i<8;i++){const w=i<4?1:-1,j=i%4,a=(.42+j*.66)*w,r=(.98+(j==0||j==3?.1:0)),o=N[i];let fx,fy,fz;if(mrt){const c=.36+.06*sin(i*5);fx=sin(a)*c;fz=.05+cos(a)*c;fy=.32+.42+.04*sin(i*3);}else if(sk){fx=sin(a)*r*.75;fz=.05+cos(a)*r*.75;fy=.05}else{const ix=sin(a)*r,iz=.05+cos(a)*r;V0.set(ix,0,iz).applyMatrix4(k);const wx=V0.x+A.wvx*.07,wz=V0.z+A.wvz*.07;if(o.x==null||hypot(o.x-wx,o.z-wz)>2.2*s){o.x=o.x1=wx;o.z=o.z1=wz;o.t=1}if(o.t>=1&&hypot(o.x1-V0.x,o.z1-V0.z)>.34*s&&!((N[(i+1)%8].t<1&&w==((i+1)%8<4?1:-1))||(N[(i+7)%8].t<1&&w==((i+7)%8<4?1:-1)))){o.x=o.x1;o.z=o.z1;o.x1=wx;o.z1=wz;o.t=0}if(o.t<1&&dt>0){o.t=min(1,o.t+dt*(8.5+1.6*hypot(A.wvx,A.wvz)))}const u=o.t*o.t*(3-2*o.t);V0.set(mix(o.x,o.x1,u),0,mix(o.z,o.z1,u)).applyMatrix4(I);fx=V0.x;fz=V0.z;fy=sin(PI*o.t)*.22;if(q.nap&&j==0){fy=mix(fy,.75,n);fz+=.1*n}}V0.set(sin(a)*.16,0,.12+cos(a)*.17).applyMatrix4(b).applyMatrix4(I);const h=ik(k,V0.x,V0.y,V0.z,fx,fy,fz,.55,.78,sin(a)*.4,mrt?-1:1,cos(a)*.4,1);put('ste',h[0]);put('hol',h[1])}};
const kresNafouk=(e,q,A,k,dt,put,mrt)=>{const t=A.t,f=A.f*2*PI,n=q.nap||0,w=A.w;pruz(A,q.nap?{pan:[0,0,0],p:[-.5,0,-1.0*n],l:[-.5,0,1.0*n]}:{p:[-.7+.35*sin(f)*w,0,-.35],l:[-.7-.35*sin(f)*w,0,.35]},dt,90,9);const x=A.x,z=1+.24*n*n+(n?.05*sin(t*(16+44*n))*n:.018*sin(t*3)),b=kost(k,0,.1+abs(sin(f))*.05*w,0,x[3]+.06,0,sin(f)*.2*w,z);put('telo',b);for(const s of[-1,1]){const i=s<0?12:19;put('ruka',kost(b,s*.29,.52,.04,x[i],0,x[i+2]));put('noha',kost(k,s*.15,.25,sin(f+(s>0?0:PI))*.1*w,-sin(f+(s>0?0:PI))*.7*w,0,0))}};
const kresLihen=(e,q,A,k,dt,put)=>{const t=A.t,u=e.kyv||0,z=1+.025*sin(t*2.1)+u*.12*sin(t*20);const m=kost(k,0,0,0,0,0,0,z);m.elements[5]*=1+.06*sin(t*2.1+1)+u*.25;put('telo',m)};
// plazivec: lidská kostra na čtyřech s lokty nad hřbetem; skočí a pověsí se na hrdinu
const kresPlaz=(e,q,A,k,dt,put,mrt)=>{const t=A.t,s=seed(e),R0=MIRY.drobek;let po,leg=null,kr=1,tv=170,tl=15;if(mrt){kr=0;po={h:[.4,.4,.3],c:.6};leg=[[.16,.5,.06],[.1,.42,.16],[.14,.45,-.1],[.1,.5,-.16]].map(([a,b,c],i)=>[(i%2?-1:1)*a,b,c])}
 else if(q.nap){const n=E(q.nap*1.5);kr=.2;po={pan:[0,-.15*n+.01*sin(t*60)*q.nap,-.17*n],n:[.14*n],t:[-.1*n],h:[-.62*n,0,0],c:.9*n}}else if(q.ut||e.st=='drz'){const u=e.st=='drz',w=u?.05*sin(t*26+s):0;kr=0;tv=650;tl=32;po={pan:[0,.1,0],n:[u?-1.0:cl(.9*(1-2*max(0,e.t)/.24),-.5,.5)],h:[u?.45+w*3:-.35,w*2,0],c:u?.5+w*8:1.05};leg=[[.05,.5,.42],[-.05,.45,.4],[.12,.12,-.3],[-.12,.1,-.32]]}
 else if(q.odd||q.om){tv=60;tl=9;po={pan:[0,-.14,0],h:[.45,.3*sin(t*6),0],c:.5}}else{const pl=A.pli=(A.pli||0)+((e.pli?1:0)-(A.pli||0))*min(1,dt*7),f=A.f*2*PI;po={pan:[0,-.1*pl,0],n:[.06*pl+.05*sin(f)*A.w,0,.1*sin(f)*A.w*(1+pl)],t:[0,.16*sin(f+.6)*A.w*(1+.6*pl),0],h:[-.22-.16*pl+.05*sin(t*5+s),.25*sin(t*2.1+s)*(1-.5*pl),.3*sin(t*1.7+s)*(1-pl)],c:(.2+.25*max(0,sin(t*8+s)))*(1-.7*pl)}}
 pruz(A,po,dt,tv,tl);const x=A.x,j=ctyrnoh(P.drobek,R0,A,k,{krok:kr,K:A.K},put,leg),h=kost(j.h,0,.07,.27,x[9]-x[3]-x[6]*.5,x[10],x[11]);put('hlava',h);put('cel',kost(h,0,-.015,.02,x[34],0,0))};
const ZVL={drobek:kresPlaz,pes:kresPes,krysa:kresKrysa,netopyr:kresNetopyr,lebka:kresLebka,plivac:kresPlivac,mimik:kresMimik,duch:kresDuch,pavouk:kresPavouk,nafouk:kresNafouk,lihen:kresLihen,...FZVL};
// ---------- kreslení živého nepřítele ----------
// otáčení těla za směrem z pravidel: nejvyšší rychlost (rad/s) a tuhost; velcí se točí ztěžka, při nápřahu míří všichni přesně
const OT_=[6,12],OT={drobek:[8,15],krysa:[11,20],netopyr:[7,11],pavouk:[6,13],nafouk:[4,8],reznik:[3.6,8],kat:[4,9],rakvar:[3.2,8],potap:[3,7],topic:[3.5,8],havir:[4.5,10],solna:[5,10],mimik:[6,12]};
const stavQ=e=>({nap:e.st=='nap'?max(.001,1-max(0,e.t)/e.nt):0,ut:e.st=='utok',odd:e.st=='odd',om:e.st=='omr'});
export function kresliNepr(e,dt,bl,sb,G,obr){const A=an(e),k0=RK(e.k),s=e.s*ZV;dt=min(.05,dt);if(e.zm>0)dt=0;else if(e.mr>0)dt*=1-min(.6,e.mr*.5);{const o=OT[k0]||OT_,b=e.st=='nap'||e.st=='utok'||e.st=='drz'||e.st=='beh'||e.st=='pres';natoc(A,e.a,dt,b?16:o[0],b?22:o[1])}
 // okamžik výstřelu nebo kouzla: stav nápřahu skončil a hned se jde dál
 if(k0=='reznik'&&(e.st!='nap'||A.ut!=e.ut))A.pritah=A.st=='nap'&&A.ut=='hak'&&e.st=='nap'&&e.ut=='uder';
 if(A.st!=e.st){if(A.st=='nap'&&e.st!='nap'){A.zvl=A.ut;if(e.st=='jde'||e.st=='sviti'){A.vyst=.28;if(k0=='strel'){A.v[38]-=2.2;A.v[39]-=5;A.v[6]-=5;A.v[2]-=.8}}}A.st=e.st}if(e.st=='nap'){if(A.nt0!=e.nt&&A.st2=='nap'&&k0=='strel'){A.v[38]-=2.2;A.v[39]-=5;A.v[6]-=5}A.nt0=e.nt;A.ut=e.ut}A.st2=e.st;A.vyst=(A.vyst||0)-dt;
 // rána: trhnutí ve směru odhozu
 if(A.hp==null)A.hp=e.hp;if(e.hp<A.hp-.01){A.rz=(A.rz||0)+(A.hp-e.hp);if(!(A.trT>0)){const u=uh(atan2(e.kx,e.kz)-e.a),vel=min(2.4,.6+A.rz/e.max*3.8)*(e.boss?.35:1);trhni(A,hypot(e.kx,e.kz)>.5?u:PI,vel);A.rz=0;A.trT=.07;if(vel>.75&&!e.boss){A.zak=.5;A.zaS=min(1,vel);A.zaU=hypot(e.kx,e.kz)>.5?u:PI}}}A.hp=e.hp;A.trT=(A.trT||0)-dt;/* odhozený letí zakloněný, obr nebo boss se po silné ráně zakymácí */if(e.le){A.zak=max(A.zak||0,.25);A.zaS=1;A.zaU=uh(atan2(e.kx,e.kz)-e.a)}if(e.kymN&&A.kymN!=e.kymN){A.kymN=e.kymN;A.zak=.5;A.zaS=.5;A.zaU=uh(e.kymA-e.a)}
 const q=stavQ(e),put=(S,x)=>(d,m)=>{if(obr&&obr(d,m))return;const D=e.f2&&S[d+'2']||S[d];if(!D)return;D.m4(m,bl[0],bl[1],bl[2],bl[3],e.z);sb&&sb.push([D,m,d])};q.bz=k0=='reznik'&&G?.kul.some(z=>z.typ=='sekac'&&z.od==e);
 const sn=e.sn>0?1-e.sn/e.sn0:1;
 if(LID.has(k0)){const S=P[k0],p0=put(S),pu=S.zbrN&&q.nap>.12?(d,m)=>p0(d=='zbr'?'zbrN':d,m):p0;let o=zKlipu(k0,e,q,A,POZY[k0](e,q,A),MIRY[k0],dt);
  // Nervózní pohyb krku se při nápřahu zastaví, aby zůstal vidět směr útoku.
  if(k0=='reznik'&&e.st=='jde'&&!q.nap&&!(e.zm>0)&&sn>=1){
   const t=A.t,u=seed(e),trh=max(0,sin(2.9*t+u))**14*sin(23*t+u),m=k0=='drobek',r=k0=='reznik',v=k0=='vdova';
   const p=o.po||(o.po={}),sklon=m?.67:r?.42:v?.11:.26;
   const uprav=(k,x,y,z)=>{const a=p[k]||[];p[k]=[(a[0]||0)+x,(a[1]||0)+y,(a[2]||0)+z,...a.slice(3)]};
   uprav('t',sklon,.04*sin(t*3+u),m?.19:r?.19:-.12);
   uprav('h',-.6*sklon+.11*trh,.19*trh,(v?.32:m?-.23:.067)*cos(t*.91+u)+.17*trh);
   if(m||0)p.c=(p.c||0)+(m?.41:.25)+.092*sin(t*4.4+u);
   if(r){p.p=[.15,.07,-.49,-.46,-.27,-1.03,-.19];p.l=[-.52,.11,.44,-.69];p.h=[-.08,.09,-.24]}
   if(m){p.p=[-1.6-.28*sin(t*6+u),0,-.52,-.43];p.l=[-.84,.18,.4,-.23]}
  }
  if(e.klek>0)o=klekPoza(k0,e,A,o,s);else if(q.om)o=omracen(A,o);else if(!q.nap&&!q.ut&&!q.odd&&sn>=1)o=jdi(k0,A,o);if(A.zak>0){A.zak-=dt;if(!q.nap&&!q.ut&&sn>=1)o=zakopnuti(A,o)}let y=(o.y||0)*s+(e.y||0)+(e.vzl||0);if(sn<1&&k0!='vdova'){const l=e.vst?vstPoza(sn,A.t+seed(e)):lezPoza(sn,A.t+seed(e));o={...o,po:{...o.po,...l.po},krok:.2,tv:220,tl:18,zb:0};if(o.zb===0)delete o.zb;y=l.y*s*(k0=='drobek'?.62:1)-(e.jam?.38:0)}else if(sn<1)y=-1.4*(1-E(sn));
  const kg=S.ste&&!o.bezNoh&&!o.oto&&sn>=1?krokyPostavy(A,MIRY[k0],e.x,e.z,A.sa,s,dt,q.ut||['uhyb','ustup','skok','pres','let'].includes(e.st)||e.le):null;if(kg&&dt>0)dopady(e,kg);if(e.kl&&!e.vzb&&sn>=1&&!q.nap&&o.po){/* hlídka se rozhlíží */const g=sin(A.t*.6+seed(e)),w=g*abs(g)*(1-.6*min(1,A.w)),h=o.po.h||[],u=o.po.t||[];o={...o,po:{...o.po,h:[h[0]||0,(h[1]||0)+.7*w,h[2]||0],t:[u[0]||0,(u[1]||0)+.22*w,u[2]||0]}}}
  const j=postava(S,MIRY[k0],A,{...o,x:e.x,y,z:e.z,a:A.sa+(o.oto||0),s,kroky:kg},dt,pu);if(k0=='mernik')trojnozka(e,A,j.k,j.pan,dt,pu,s);if(k0=='rakvar'){const c=o.st||[.06,0,.4,0],z=A.sti||(A.sti=[...c]);for(let i=0;i<4;i++)z[i]+=(c[i]-z[i])*(1-exp(-dt*(q.ut?30:10)));pu('stit',kost(j.tr,z[0],z[1],z[2],z[3]-A.x[6]*.7,.08,0))}return j}
 if(e.k=='jezdec'){const y=sn<1?-2.3*(1-E(sn)):0;chuze(A,e.x,e.z,A.sa,s,dt,MIRY.kun);if(sn>=1)kroky4(MIRY.kun,A,e,s,dt,0);const k=kost(null,e.x,y,e.z,0,A.sa,0,s),j=kresKun(e,q,A,k,dt,put(P.kun));const B=A.jz||(A.jz=an({}));B.t+=dt;B.vyst=A.vyst;const w=A.w*sin(A.f*6.28+1)*.05,r=kost(k,0,.47+w+A.x[1],-.06+A.x[2],A.x[3]*.7,0,0),o=POZY.jezd(e,q,B);const pj=put(P.jezd),jz=postava(P.jezd,MIRY.jezd,B,{...o,k:r,s:1},dt,pj);if(!(e.bezL>G?.t)){const m=kost(k,0,0,0,.15*sin(A.t*3),0,.1*sin(A.t*2.3)),H=jz.hL.elements;for(let i=12;i<15;i++)m.elements[i]=H[i];pj('lamp',m)}return j}
 if(e.k=='varhanik'){const y=sn<1?-3*(1-E(sn)):0;A.t+=dt;const k=kost(null,e.x,y,e.z,0,0,sin(A.t*34)*.008*q.nap,s);P.varhan.telo.m4(k,...bl);sb&&sb.push([P.varhan.telo,k,'telo']);const B=A.jz||(A.jz=an({}));B.t+=dt;postava(P.hrac,MIRY.hrac,B,{...POZY.hrac(e,q,B),k:kost(k,0,.0,1.0,0,PI,0),s:1},dt,put(P.hrac));return}
 const f=ZVL[e.k];if(!f)return;const R0=MIRY[e.k]||{L:.7};const px=A.px,pz=A.pz;chuze(A,e.x,e.z,A.sa,s,dt,{L:R0.L||.7});if(dt>0){const z=1-exp(-dt*14);A.wvx=(A.wvx||0)+((px==null?0:(e.x-px)/dt)-(A.wvx||0))*z;A.wvz=(A.wvz||0)+((pz==null?0:(e.z-pz)/dt)-(A.wvz||0))*z}A.wvx=A.wvx||0;A.wvz=A.wvz||0;let y=(e.y||0)+(e.vzl||0);if(sn<1)y=e.k=='netopyr'?y+3.4*(1-E(sn)):e.k=='lebka'?y-1.4*(1-E(sn)):-(e.k=='krysa'?.5:1.6)*(1-E(sn));if(e.k=='krysa'){if(!A.K){A.K=noveKroky(4);A.Kg={m:[[.075,.17],[-.075,.17],[.075,-.17],[-.075,-.17]],f:[0,.15,.5,.65],L:.5,vb:3,S:[.6,.42],zd:.05,dos:.14,prah:.06}}krokuj(A.K,A.Kg,e.x,e.z,A.sa,s,dt,(q.ut||e.st=='pres'||e.le)&&LET4);A.f=A.K.p}else if(R0.s1&&R0.sz)kroky4(R0,A,e,s,dt,q.ut||e.st=='drz'||e.st=='pres'||e.le);{const zd=e.zada>(G?.t??0)?1:0;A.zd=(A.zd||0)+(zd-(A.zd||0))*min(1,dt*(zd?16:9));if(A.zd>.02){/* leží na zádech a mává nohama */const u=E(A.zd),t=A.t;f(e,q,A,kost(null,e.x,y+.62*s*u*(e.k=='krysa'?.45:1)+.25*sin(u*PI),e.z,.1*sin(t*13)*u,A.sa,PI*u+.16*sin(t*17)*u,s),dt,put(P[k0]),zd&&e.k!='krysa'?1:0);return}}f(e,q,A,kost(null,e.x,y,e.z,sn<1&&e.k!='netopyr'?-.5*(1-sn):0,A.sa,0,s),dt,put(P[k0]))}
// ---------- smrt ----------
// kostlivci se rozsypou na kosti (G.kosti), ostatní tělo padá, leží a po chvíli se propadne do země
const TELO=new Set(['doktor','reznik','mnich','kat','zvonik','rakvar','strel','kostra','drobek','vdova','brez','bvdo','pes','krysa','netopyr','pavouk','plivac']);
// barva, kterou se tělo rozpadá: podle toho, co ho zabilo
const BZ=[.62,.86,1],ROZ={ohen:['#ff8a3a',[1,.52,.2]],led:['#9fe8ff',[.6,.9,1]],mor:['#a8ff5a',[.6,1,.3]]};
export function umri(C,e,a,o={}){const G=C.G,A=an(e),k0=RK(e.k),T0=G.tela||(G.tela=[]),kosti=['kostra','strel','drobek'].includes(k0);let telo=TELO.has(k0)||LID.has(k0);if(kosti)telo=!!e.lezM||R()<(e.mala?.35:.5);const led=e.zm>0&&!e.boss,ohen=e.oh>1&&!led;if(o.rozpad||led)telo=false;if(o.pohreb&&LID.has(k0))telo=true;
 if(telo){const v=min(9,hypot(e.kx,e.kz)*.55+2.2)*(e.boss?.3:k0=='reznik'?.4:1),n=e.mala?14:10;T0.push({e:{k:e.k,s:e.s,an:A,a:A.sa??e.a,sd:e.sd,st:'mrt',boss:e.boss,obr:e.obr,f2:e.f2,mdl:e.mdl,noz:e.noz,zhar:e.zhar,klek:1,klekM:7,t:1,nt:1,n:0,x:e.x,z:e.z},x:e.x,y:0,y0:(e.y||0)+(e.vzl||0),vys:e.vzl||0,vvy:e.vzl?max(0,e.vy):0,z:e.z,a:e.a,d:a,u:.02,w:0,t:0,sil:.45+R()*.4,vx:sin(a)*v,vz:cos(a)*v,m:(e.boss?5:e.mala?1.1:2.3)+R()*.7,bc:(ROZ[e.oh>0?'ohen':e.zm>0||e.mr>.25?'led':e.mo>1?'mor':'']||[])[0],bz:(ROZ[e.oh>0?'ohen':e.zm>0||e.mr>.25?'led':e.mo>1?'mor':'']||[])[1],r:R(),st:R()<.5?-1:1,mala:e.mala,ohen,klek:o.pohreb?1:0,f2:e.f2});if(!o.pohreb)trhni(A,uh(a-e.a),1.7);const k=T0.filter(q=>!!q.mala==!!e.mala&&!q.kon);if(k.length>n){const q=k[0];q.m=min(q.m,q.t+.8);q.kon=1}return}
 // rozpad na díly: kosti dopadnou, překlopí se naležato a leží
 const sb=e.sber;if(!sb)return;const v=e.boss,sk=min(1,220/(G.kosti.length+1));for(const[p,m,d]of sb){if(G.kosti.length>240)G.kosti.shift();if(e.mala&&R()>sk)continue;const q=m.elements,b=a+(R()-.5)*2.1,w=(1.2+R()*5)*(v?1.6:1)*(kosti?1:1.5);T3.setFromMatrixScale(m);G.kosti.push({p,x:q[12],y:max(.15,q[13]),z:q[14],vx:sin(b)*w+(e.kx||0)*.12,vz:cos(b)*w+(e.kz||0)*.12,vy:.8+R()*3.6*(led?.7:1),led,m:new T.Matrix4().extractRotation(m),ox:R()-.5,oy:R()-.5,oz:R()-.5,w:(R()-.5)*16,s:T3.x,t:(e.mala?1.4:2.4)+R()*1.1,dl:/^(ste|hol|ram|pre|zbr|car|ocas|noha|pac)$/.test(d)?1:0,lez:d=='hlava'||d=='telo'?.13:.045})}}
const T3=new T.Vector3,OS=new T.Vector3,QA=new T.Quaternion,MQ=new T.Matrix4,DOL=new T.Vector3(0,-1,0),VP=new T.Vector3;
// díl po rozpadu: volné otáčení ve vzduchu, na zemi se dlouhá kost sklopí naležato
export function kost3(k,dt,pev){if(k.kl)return;k.vy-=21*dt;const px=k.x,pz=k.z;k.x+=k.vx*dt;k.y+=k.vy*dt;k.z+=k.vz*dt;if(k.y<2&&pev(k.x,k.z)){k.x=px;k.z=pz;k.vx*=-.4;k.vz*=-.4}OS.set(k.ox,k.oy,k.oz).normalize();MQ.makeRotationAxis(OS,k.w*dt);k.m.premultiply(MQ);if(k.y<=k.lez){k.y=k.lez;if(k.vy<-2.4){k.vy*=-.3;k.w*=.55}else k.vy=0;const f=exp(-dt*9);k.vx*=f;k.vz*=f;k.w*=exp(-dt*7);if(k.dl){VP.copy(DOL).transformDirection(k.m);if(abs(VP.y)>.02){OS.set(VP.x,0,VP.z);if(OS.lengthSq()<1e-4)OS.set(1,0,0);OS.normalize();QA.setFromUnitVectors(VP,OS);QA.slerp(Q1,1-min(1,dt*14));MQ.makeRotationFromQuaternion(QA);k.m.premultiply(MQ)}}if(abs(k.w)<.4&&abs(k.vx)+abs(k.vz)<.15&&(!k.dl||abs(VP.y)<.04))k.kl=1}}
const Q1=new T.Quaternion,MS=new T.Matrix4;
export const kreslKost=(k,p0)=>{MS.copy(k.m).scale(T3.set(k.s,k.s,k.s)).setPosition(k.x,k.y,k.z);k.t<.9?k.p.m4(MS,.62,.86,1,-max(.001,1-k.t/.9)):k.led?k.p.m4(MS,.62,.86,1,.62):k.p.m4(MS,0,0,0,0)};
export function kresliTela(C,dt,na){const G=C.G,l=G.tela;if(!l||!l.length)return;dt=min(.05,dt);for(const q of l){const e=q.e,k0=RK(e.k),A=e.an,s=e.s*ZV,S=P[k0],px=q.x,pz=q.z;q.x+=q.vx*dt;q.z+=q.vz*dt;if(C.S.pev(q.x,q.z)||C.S.dl(q.x/2|0,q.z/2|0)==8){q.x=px;q.z=pz;q.vx=q.vz=0}q.pot=q.pohr>0?1.25*q.pohr*s*(q.klek?1.3:1):0;/* tlaková vlna tělo nadhodí */if(q.vvy||q.vys){q.vvy=(q.vvy||0)-20*dt;q.vys=max(0,(q.vys||0)+q.vvy*dt);if(!q.vys)q.vvy=0;q.pot-=q.vys}if(q.pohr>=1){q.t=1e9;continue}const rz=q.t>q.m?min(1,(q.t-q.m)/1.15):0,bz=q.bz||BZ,dil=d=>e.f2&&S[d+'2']||S[d],uhl=q.ohen?min(.82,q.t*1.6):0,pu=rz?(d,m)=>dil(d)?.m4(m,bz[0],bz[1],bz[2],-max(.001,rz)):(d,m)=>dil(d)?.m4(m,.05,.04,.035,uhl);if(q.ohen&&q.t<2.2&&na(q.x,q.z,1)&&R()<dt*34){const l=q.u*.6*s,x=q.x+sin(q.d||q.a)*l*R()*1.6+(R()-.5)*.4,z=q.z+cos(q.d||q.a)*l*R()*1.6+(R()-.5)*.4;C.ef?.p(1,x,.25+R()*.7*(1-q.u/1.6),z,0,1.6,0,.4,.22*s,.5*s,'#ff8a2a',.75,0,2,.1);if(R()<.4)C.ef?.p(0,x,.6,z,0,1.3,0,.9,.25*s,.8*s,'#2a2624',.35,-.3,1.6,.3)}if(rz>0&&rz<.85&&na(q.x,q.z,1))C.ef?.popel(q.x+sin(q.d||q.a)*q.u*.5*s,.15,q.z+cos(q.d||q.a)*q.u*.5*s,s,q.bc||'#9fdcff',dt*(e.mala?16:40)*(1+(e.boss?2:0)));A.t+=dt;const f=q.t,ml=E(f*2.2);
  if(!na(q.x,q.z,3)){q.t+=dt;q.u=PI/2;continue}
  if(k0=='pes'||k0=='krysa'||k0=='drobek'){q.t+=dt;const u=min(1,f*3.2),b=u<1?0:max(0,.12*sin((f-.31)*18)*exp(-(f-.31)*9)),r=q.st*(PI/2*E(u)*(k0=='krysa'?1.75:1)-b),v=k0=='krysa'?.12:.13;const k=kost(null,q.x,q.y+sin(min(1,f*3.5)*PI)*.35+v*s*E(u)-q.pot,q.z,0,q.a,r,s);kost(k,0,0,0);const c=k0=='krysa'?.17:k0=='drobek'?.33:.6,k2=kost(k,0,-c*E(u),0);ZVL[k0](e,q0,A,k2,dt,pu,1);q.vx*=exp(-dt*4);q.vz*=exp(-dt*4);continue}
  if(k0=='netopyr'){q.t+=dt;q.vl=(q.vl||0)+16*dt;q.y0=max(.06,q.y0-q.vl*dt);const z=q.y0<=.07;if(z){q.vx*=exp(-dt*9);q.vz*=exp(-dt*9)}q.rot=z?mix(q.rot||0,PI/2,min(1,dt*12)):(q.rot||0)+dt*7;kresNetopyr(e,q0,A,kost(null,q.x,q.y0-q.pot,q.z,q.rot,q.a,0,s),dt,pu,1);continue}
  if(k0=='pavouk'){q.t+=dt;const u=E(min(1,f*2.6)),k=kost(null,q.x,sin(min(1,f*2.6)*PI)*.7*s+.62*s*u-q.pot,q.z,0,q.a,PI*u*q.st,s);kresPavouk(e,q0,A,k,dt,pu,1);q.vx*=exp(-dt*5);q.vz*=exp(-dt*5);continue}
  if(k0=='plivac'){q.t+=dt;kresPlivac(e,q0,A,kost(null,q.x,-q.pot,q.z,0,q.a,0,s),dt,pu,min(1,f*.5));q.vx=q.vz=0;continue}
  // boss dorážený lopatou se propadá vkleče
  if(q.klek){q.t+=dt;/* druhá podoba se propadá ve vlastním modelu */if(e.mdl){e.x=q.x;e.z=q.z;if(C.best.draw(e,dt,ZV,C.vys_(q.z)-q.pot,[0,0,0,-Math.max(0,rz)],P[k0]))continue}const velk=e.obr&&C.velci?.poza({k:e.k,z:q.z},[0,0,0,0],rz);postava(S,MIRY[k0],A,{x:q.x,z:q.z,a:q.a,s,y:-q.pot,krok:0,tv:70,tl:11,bezNoh:!S.ste,po:{pan:[0,S.ste?-(MIRY[k0].s1+MIRY[k0].s2)*.46:-.42,0],n:[-.1],t:[-.25],h:[-.7,.1*sin(A.t*30)*exp(-q.t*2),0],p:[-2.3,0,-.4,-.3],l:[-2.1,0,.5,-.3],np:[-.02,0,-.42],nl:[.03,0,.3],c:.6}},dt,velk?(d,m)=>velk(d,m)||pu(d,m):pu);continue}
  // lidské tělo: podlomí se v kolenou, převrátí se a dopadne; vdova se rozplyne v prázdné šaty
  padTelo(q,dt);if(q.dop>(q.dp||0)){q.dp=q.dop;A.v[6]+=(R()-.5)*7;A.v[9]-=5;A.v[12]+=(R()-.5)*9;A.v[19]+=(R()-.5)*9;C.kour?.(q.x+sin(q.d)*1.1*s,.15,q.z+cos(q.d)*1.1*s,e.mala?1:4,.4,'#8a8078',2);if(!e.mala)C.otres?.(k0=='reznik'||e.boss?.5:.12)}
  const du=uh(q.d-q.a),vz=cos(du),l=q.u/(PI/2),k=korenPadu(q,s,(k0=='reznik'?.2:.1)),r=q.r-.5,vd=!S.ste,S1=vd?1-.0*f:1,kn=sin(min(1,f*3)*PI)*.22;
  const obr=e.obr&&C.velci?.poza({k:e.k,z:q.z},[0,0,0,0],rz);
  postava(S,MIRY[k0],A,{k,s,krok:0,tv:l<1?70:120,tl:l<1?7:12,bezZbrane:f>.18,kloub:0,bezNoh:vd,po:{pan:[0,-kn-(vd?.75*ml:0),0],n:[.1*r],t:[-.25*vz*(1-l)+.12*r,.5*r,.2*r],h:[-.55*vz*(1-l*.6),.9*r,.3*r],p:[-.6-1.4*(1-l)+r,0,-.9-r*.5,-.35],l:[-.4-1.4*(1-l)-r,0,.9-r*.5,-.45],np:[-.08-.1*q.r,.0,.12*vz*l+.12*r],nl:[.08,.0,-.05+.2*q.r],c:.5,lat:[0,0]}},dt,obr?(d,m)=>obr(d,m)||pu(d,m):pu);if(!q.zb&&f>.18&&S.zbr){q.zb=1;const E3=k.elements;G.kosti.push({p:S.zbr,x:q.x+sin(q.a)*.4,y:.9*s,z:q.z+cos(q.a)*.4,vx:q.vx*.6+(R()-.5)*2,vz:q.vz*.6+(R()-.5)*2,vy:2,m:new T.Matrix4().makeRotationFromEuler(new T.Euler(-1.2,q.a,.4)),ox:1,oy:R()-.5,oz:R()-.5,w:(R()-.5)*9,s,t:q.m,dl:1,lez:.05})}}
 G.tela=l.filter(q=>q.t<q.m+1.15)}
// ---------- hrdina ----------
// držení zbraně: z poloha a sklon v soustavě trupu, uP a uL místa rukou na zbrani, gL bod levé ruky, j = jednou rukou
// drz: poloha úchopu v soustavě míření (x vlevo, y nad pasem, z dopředu) a natočení trupu ty; převede se do soustavy trupu
// natočení dlaní na dlouhé zbrani: sk sklon prstů pravé ke krku pažby, bo natočení zápěstí, palec a dlan levá pod předpažbím; stejné v klidu, v boji i z první osoby
const DLAN={sk:1.4,bo:.58,palec:.5,dlan:.07};
const drz=(x,y,z,ty,o={})=>({z:[x*cos(ty)-z*sin(ty),y,x*sin(ty)+z*cos(ty),o.rx??-1.57,(o.ry||0)-ty,o.rz||0],ty,uP:.02,uL:.29,hl:o.hl??1,uch:{sp:1,...DLAN,g:[[-.004,-.03],[0,-.022]]},...o});
// dlouhá zbraň: pažba v pravém rameni, levý bok vpřed, tvář u pažby
const RUK1={sk:1.4,bo:.42,pev:1,g:[[0,-.055]]},NASA={j:1,uP:0,uch:{typ:1}};
const DLO=drz(-.125,.425,.3,-.62),DRZ={brok:drz(-.121,.443,.285,-.56,{uP:-.035,uL:.285,hl:.78,uch:{sp:1,...DLAN,g:[[0,-.044],[0,-.017]]}}),samo:drz(-.12,.42,.27,-.6,{uL:.27}),kuse:drz(-.12,.42,.29,-.62,{uL:.27}),puska:drz(-.125,.43,.3,-.66,{uL:.28}),kadi:drz(-.13,.4,.28,-.5,{uL:.17}),lebk:drz(-.13,.36,.24,-.5,{uL:.2,hl:.5}),harp:drz(-.125,.42,.29,-.62,{uL:.28}),pila:drz(-.14,.16,.24,-.45,{uL:.2,hl:0}),pist:drz(-.02,.24,.27,-.2,{hl:0,uP:.08,uL:.08,uch:{oba:1,sk:1.57,bo:-.3,g:[[-.11,-.04],[.11,-.04]]}}),hromn:drz(-.13,.24,.26,-.45,{uL:.17,hl:.2,rx:-2.1,uch:{typ:1}}),
 // jednou rukou: pravé rameno vpřed, paže skoro natažená ve výšce očí, levá ruka vzadu u pasu
 revo:drz(-.1,.45,.54,.5,{j:1,uch:{sp:1,sk:1.5,bo:.25,g:[[0,-.05]]}}),svice:drz(-.14,.32,.44,.35,{j:1,uch:{typ:1},rx:-2.15}),zebro:drz(-.17,.3,.4,.35,{...NASA,rx:-2.3,fz:[-.22,-.2,.5,-2.15,.1,0]}),roj:drz(-.14,.32,.44,.35,{j:1,uch:{typ:1},rx:-2.15}),slzy:drz(-.13,.36,.46,.4,{j:1,uch:{typ:1},rx:-2.15}),flas:drz(-.12,.32,.42,.35,{j:1,uP:.03,uch:{pest:1,sk:1.5,bo:.3,g:[[0,-.08]]}}),dvoj:{z:[0,.38,.46,-1.57,0,0],ty:0,hl:.4,uP:.02,uL:.02,uch:{oba:1,sk:1.2,bo:.3,g:[[-.2,-.09],[.2,-.09]]}},kosa:{z:[-.06,.12,.26,-1.6,.75,0],ty:-.2,hl:0,uP:-.22,uL:.2,uch:{typ:1}},
 // druhá zbrojnice: dlouhé zbraně s pistolovou rukojetí
 hreb:drz(-.121,.43,.285,-.58,{uL:.27}),mozd:drz(-.135,.35,.26,-.5,{uL:.17,hl:.5,uch:{sp:1,...DLAN,g:[[-.004,-.03],[0,-.05]]}}),flin:drz(-.13,.36,.26,-.52,{uL:.3,hl:.6}),
 // luk: obě pěsti kolem svislé osy, levá na středu luku, pravá u tětivy
 luk:drz(-.13,.4,.2,-.72,{uP:0,uL:.42,hl:.9,rz:.32,uch:{oba:1,sk:1.57,bo:.75,lokP:1.2,lokPy:.1,lokPz:-1.2,lokL:1.1,lokLz:-.2,g:[[0,-.0],[0,0]]}}),
 // jednou rukou za svislou rukojeť
 lucr:drz(-.12,.36,.48,.4,{j:1,uP:0,uch:RUK1}),cibu:drz(-.12,.34,.46,.4,{j:1,uP:0,uch:RUK1}),
 // jednou rukou za násadu, zbraň míří šikmo vzhůru; fz = poloha z první osoby
 cep:drz(-.17,.3,.4,.35,{...NASA,rx:-2.45,fz:[-.22,-.24,.5,-2.35,.1,0]}),zvek:drz(-.17,.28,.4,.35,{...NASA,rx:-2.3,fz:[-.25,-.36,.52,-1.85,.12,0]}),sekr:drz(-.17,.32,.4,.35,{...NASA,rx:-2.5,uP:-.16,fz:[-.24,-.1,.52,-2.3,.15,0]}),bic:drz(-.17,.28,.4,.35,{...NASA,rx:-2.2,fz:[-.23,-.27,.5,-2.0,.1,0]}),ladi:drz(-.17,.28,.4,.35,{...NASA,rx:-2.3,fz:[-.24,-.32,.5,-1.95,.1,0]}),
 // nablízko: meč v pravé, palice v obou rukou šikmo přes tělo, srp v každé ruce (dva)
 mec:drz(-.19,.16,.34,.3,{...NASA,rx:-2.2,ry:.25,fz:[-.24,-.3,.5,-2.0,.15,0]}),palc:{z:[-.1,.14,.28,-2.25,.55,.15],ty:-.15,hl:0,uP:-.3,uL:.12,uch:{typ:1},fz:[-.16,-.34,.48,-2.15,.25,.1]},srpy:drz(-.24,.12,.34,.12,{...NASA,rx:-2.05,ry:.2,dva:1,fz:[-.27,-.26,.58,-1.72,.2,0]}),
 zalm:{...drz(0,.3,.36,-.1,{hl:.25,rx:-2.0}),uL:.12,gL:[.2,.07,-.03],gP:[-.2,.07,-.03],fz:[0,-.33,.56,-2.0,0,0]}};
// Předloktí má na dlaň rovně navázat jako na předloze. Hodnoty jsou spočítané na nejmenší ohyb zápěstí: směr loktů (lokP, lokPy, lokPz pravý, lokL, lokLz levý). KLID_UHEL = jak napříč tělem drží zbraň mimo boj. Pohled z první osoby má vlastní ruce.
const KLID_UHEL=.76,RUCE_VYCH={lokP:1.1,lokPy:-1,lokPz:-.5,lokL:.5,lokLz:-.25},RUCE_BOJ={lokP:1,lokPy:-.5,lokPz:-.3,lokL:.5,lokLz:-.3},RUCE_KLID={lokP:1.96,lokPy:-.64,lokPz:.73,lokL:.66,lokLz:-1.19};
// dno = spodek zbraně v místě rukojeti (osa Z zbraně), střed dlaně je tak hluboko pod ním, aby ukazovák prošel lučíkem
const DNO={brok:-0.028,samo:-0.03,kuse:-0.03,puska:-0.028,kadi:-0.03,lebk:-0.036,harp:-0.032,pila:-0.05,hreb:-0.03,mozd:-0.034,flin:-0.028};for(const id in DNO)DRZ[id].uch={...DRZ[id].uch,g:[[0,DNO[id]-.052],DRZ[id].uch.g[1]]};
// puška s rovnou pažbou: pravá dlaň zprava, tři prsty zespodu kolem krku, palec přes něj, ukazovák na spoušti
const sevreni={sk:1.25,bo:.6,palec:.5,dlan:.07},noveUchopy={
brok:{uP:-.06,uL:.285,uch:{sp:1,...sevreni,g:[[-.02,-.05],[0,-.002]]}},
puska:{uP:-.06,uL:.28,uch:{sp:1,...sevreni,g:[[-.02,-.05],[0,-.005]]}},
hromn:{uP:.02,uL:.2,uch:{typ:1}},
svice:{j:1,uP:.02,uch:{typ:1}}};
for(const [id,n] of Object.entries(noveUchopy)){Object.assign(DRZ[id],n);delete DRZ[id].uf}

// čelist je široká a skousává, obě ruce proto drží krk za ní: pravá vzadu u pažby, levá těsně za obručí
Object.assign(DRZ.lebk,{uP:-.045,uL:.1,uch:{sp:1,...sevreni,g:[[-.05,-.05],[0,-.08]]}});
// každá zbraň zná svůj úchop (uchopy_data.js), lopata se drží za násadu
const LOPATA={typ:1,k:'lopata'};for(const id in DRZ)for(const u of['uch','uf'])if(DRZ[id][u]&&!DRZ[id].gL)DRZ[id][u]={...DRZ[id][u],k:id+(u=='uf'?'F':'')};// kopie: NASA a RUK1 má víc zbraní společných
for(const id in DRZ){const D=DRZ[id],U=UCHOPY[id];D.uL0=D.uL;D.uP0=D.uP;if(U?.L?.d!=null)D.uL=U.L.d;if(U?.P?.d!=null)D.uP=U.P.d;if(U?.P?.dz)D.uch={...D.uch,g0:D.uch.g,g:[[D.uch.g[0][0],D.uch.g[0][1]+U.P.dz],D.uch.g[1]]}}
export const UCHY={...DRZ,lopata:{uch:LOPATA,uP:.34,uL:-.37}};
const VEL=1.0,ZN=new T.Matrix4,LO=new T.Matrix4;
// Havran na levém rameni: rozhlíží se po krocích, při běhu balancuje křídly, při úskoku vzlétne nad hrdinu a zase dosedne.
function havran(A,j,h,a,s,t,run,fl,y,dt,put){const H=A.hav||(A.hav={v:0,k:0,c:0,n:0});H.v+=((fl?1:0)-H.v)*min(1,dt*(fl?13:4.5));H.n-=dt;if(H.n<0){H.n=.7+R()*2.2;H.c=(R()-.35)*1.7}H.k+=(H.c-H.k)*min(1,dt*13);
 const e=j.tr.elements,px=.253,py=.428,pz=-.086,v=H.v,X=e[12]+e[0]*px+e[4]*py+e[8]*pz,Y=e[13]+e[1]*px+e[5]*py+e[9]*pz,Z=e[14]+e[2]*px+e[6]*py+e[10]*pz,b=.5+.5*sin(A.f*4*PI),m=kost(null,mix(X,h.x-sin(a)*.2,v),mix(Y,(h.y||0)+2.35*s+.1*sin(t*13),v),mix(Z,h.z-cos(a)*.2,v),.12*run+.25*v,a+.42,-.05-.06*run*b,s*.84);
 put('hav',m);put('havH',kost(m,0,.178,.052,.05-.12*run*b,(A.pohled??H.k)*(1-v),0));const kr=v*(1.25+.75*sin(t*30))+run*(.16+.2*b)*(1-v);for(const q of[-1,1])put(q<0?'havP':'havL',kost(m,q*.036,.15,.03,-.1*kr,-q*.75*min(1,kr),q*kr))}
export function hrdina(C,h,A,o,dt,put){const s=1.18*ZV,G=C.G,w=o.w||C.zb(),id=w.id,D0=DRZ[id]||DLO,t=A.t,run=A.w,S=P.hrob,R0=MIRY.hrob,v=hypot(A.vx,A.vz);dt=min(.05,dt);
 // výstřel: zpětný ráz do paží, ramen i boků
 const zp=h.zp||0;if(zp>(A.zp0||0)+.3){/* každá zbraň kope jinak (KOP v rukopis.js): ráz dozadu, zdvih hlavně, střídavé škubnutí do stran a zapření trupu */const q=C.ruk?.KOP[id]||{z:.5,n:.5,b:.5,t:.5},m=zp>1.5?1.5:1,s=A.kst=-(A.kst||1);A.v[38]-=4.3*q.z*m;A.v[39]-=6.6*q.n*m;A.v[7]-=1.9*q.t*m;A.v[6]-=2.1*q.t*m;A.v[2]-=.6*q.t*m;A.v[9]-=1.2*q.t*m;A.v[41]+=s*2.4*q.b*m;A.v[40]+=s*1.3*q.b*m}A.zp0=zp;
 if(A.hp==null)A.hp=h.hp;if(h.hp<A.hp&&G.hitT>.5)trhni(A,uh((G.hitA??0)-h.a+PI),1.25);A.hp=h.hp;
 const sk=o.sk??(h.sk>0&&!h.skM),ml=o.ml||0,se=o.se??(h.sek<.42?h.sek:9),zr=cl(1-h.hp/max(1,h.mhp*.45),0,1)*.5;A.unav=(A.unav||0)+(zr-(A.unav||0))*min(1,dt*3);const un=A.unav,dech=sin(t*(1.9+un*3));
 A.pk=sk?.16:(A.pk||0)-dt;let po={pan:[0,-.05-.03*un,0],n:[.03],t:[.13+.1*un+.012*dech*(1+un*2),D0.ty,0],h:[.03+.13*D0.hl,.05*sin(t*.5)*(1-D0.hl)-D0.ty*.25,.17*D0.hl*(D0.j?0:1)],z:[...D0.z],l:[-.55,0,.32,-.85],np:[-.03,0,-.13*(1-run)],nl:[.02,0,.15*(1-run)]},O={zb:1,uP:D0.uP,uL:D0.uL,uch:D0.j||D0.gL||D0.uch.typ||D0.uch.oba||id=='pila'?D0.uch:{...D0.uch,...RUCE_BOJ},zakl:null,tv:A.pk>0&&!sk?620:210,tl:A.pk>0&&!sk?36:19},a=o.a??h.a;const z=po.z;z[1]+=.006*dech+.012*sin(A.f*4*PI)*run;z[0]+=.01*sin(A.f*2*PI)*run;
 // pánev se natočí do směru běhu, trup míří dál
 const bok=v>.4?cl(atan2(A.vx,abs(A.vz)+.001)*(A.vz<-.3?-1:1),-1,1)*.6*run:0;A.bok=(A.bok||0)+(bok-(A.bok||0))*min(1,dt*10);po.n=[.03+.02*run,A.bok+D0.ty*.4*(1-run*.6),-A.ax*.004];po.t[1]-=D0.ty*.4*(1-run*.6);po.t[1]-=A.bok;po.t[2]+=cl(-A.vx*.012,-.1,.1);po.t[0]+=cl(A.az*.006,-.12,.14);po.h[1]+=0;
 if(id=='brok'&&!sk&&!ml){
  po.h[0]=.115+.04*un;po.h[1]=.205;po.h[2]=.23;
  po.t[0]+=.032;po.t[2]-=.025;
  po.np=[-.042,0,-.155*(1-run)];po.nl=[.046,0,.175*(1-run)]
 }
 if(D0.j){O.lFK=1;po.l=[.25-.35*run,0,.34,-1.15]}
 // přebíjení: zbraň dolů a na bok, levá ruka k opasku pro náboje a zpátky, přiražení
 {const d=o.klon?0:dole(h);if(d>0){/* výměna zbraně: ruka sjede k boku */z[1]-=.34*d;z[2]-=.16*d;z[3]+=.75*d;po.t[0]+=.1*d;po.h[0]+=.14*d}}
 const pr=w.pre>0?1-w.pre/w.s.pre:-1;if(pr>=0&&!o.klon){const n=hl(0,.16,pr)*(1-hl(.86,1,pr)),u=hl(.12,.34,pr),r=hl(.42,.62,pr),pu=hl(.57,.64,pr)*(1-hl(.66,.77,pr));z[1]-=.1*n;z[2]-=.03*n-.03*pu;z[3]+=.42*n-.1*pu;z[4]+=.42*n;z[5]+=.55*n;po.h[0]+=.3*n;po.h[1]+=.18*n;po.t[0]+=.06*n;if(!D0.gL){O.lFK=0;const vz=[mix(.13,.05,r),mix(-.08,.16,r),mix(.12,.3,r)],q=u*(1-hl(.72,.86,pr));O.pust=q;O.nabiti=id=='brok'?r:0;O.vL=q>0?vz:null}if(pr>.62&&!(A.prd>.62)){A.v[39]-=3;A.v[6]+=1.2}}A.prd=pr;
 if(id!='kosa')z[3]-=A.x[3]+A.x[6];
 // lopata: krátký nápřah, švih celým trupem a dojezd; mimo ránu visí na zádech
 let lop=0,mel=null;const kp=h.kop&&!sk&&!ml&&!o.klon?h.kop:null;if(kp){const q=pozaKopani(kp);po=q.po;O=q.O;lop=2}else if(KL&&!o.klon&&!ml&&!sk&&!o.poza&&(h.skM&&h.sk>0||h.vir_||h.mel)){/* zbraň nablízko: tělo, paže i zbraň z klipu */mel=h.skM&&h.sk>0?pozaSkok(1-h.sk/(h.skT||.2),R0,D0):h.vir_?pozaViri(t,R0,D0):pozaUder(h.mel,R0,D0,t);po=mel.po;O=mel.O;if(mel.W)po.z=kanaly(A,mel.W);else po.z=Array.from(A.x.slice(36,42));lop=4;if(h.vir_)a+=t*21;const kV=h.mel?.f=='nap'?26:62;O.zbU=(Z,tr)=>hladce(A,'nQ',mel.W||mistni(kost(null,h.x,h.y||0,h.z,0,a,0,s).multiply(mel.Wh),tr),tr,dt,mel.W?kV:85,Z);if(mel.W2)O.zb2=(Z,tr)=>hladce(A,'nL',mel.W2,tr,dt,kV,matice());A.nT=.34}else if(se<.42&&KL&&!sk&&!ml&&!(se>.2&&zp>.3)){/* máchnutí: obě ruce na násadě, zbraň je na zádech */const q=machni(se,h.ss||1,R0);lop=3;po=q.po;O={zb:1,uP:.34,uL:-.37,zakl:null,krok:.3,tv:se<.16?1400:420,tl:se<.16?66:36}}else if(se<.42&&!KL){const q=h.ss||1,u=se/.13,c=se<.13?-1.35+2.9*(1-(1-u)**2.6):1.55-.35*hl(.16,.42,se);lop=1;po.pan=[0,-.13,.1];po.n=[.16,0,0];po.t=[.22,q*c*.62,0];po.h=[0,-q*c*.1,0];po.np=[0,0,q>0?-.2:.3];po.nl=[0,0,q>0?.3:-.2];O.krok=.35;O.tv=520;O.tl=30;const wz=[-.16,.02,.1,-.6,-.35,0];po.z=wz;O.lFK=0;O.vL=[.06,.12,.34];A.lo=q*c}
 if(A.lopB==null)A.lopB=0;A.lopB+=((lop?0:1)-A.lopB)*min(1,dt*(lop?60:9));
 if(ml>0){// smrt: klesne na kolena, pustí zbraň a složí se dopředu
  const u=E(ml*1.5),p2=hl(.55,1.0,ml);po={pan:[0,-.52*u-.22*p2,.05],n:[.15*u+1.05*p2,0,.1*p2],t:[.35*u+.15*p2,.1,0],h:[.4*u-.3*p2,.35*p2,.2],p:[-.25*u-1.2*p2,0,-.3-.5*p2,-.5],l:[-.35*u-1.5*p2,0,.3+.4*p2,-.6],np:[-.03,.0,-.32*u],nl:[.03,.0,-.28*u]};O={krok:0,tv:80,tl:11,spic:1.1*u,bezKlob:ml>.7}}
 const vyp=sk&&h.zen>0&&id=='kosa'&&!o.klon&&!ml;
 let y=(h.y||0)+(h.skM&&h.sk>0?.95*sin(PI*(1-h.sk/(h.skT||.2)))*s*.8:0),k=null;if(vyp){
  const {tah,sek}=svihKosy(h,C);
  a=h.sa;A.kon=null;lop=0;
  po.pan=[0,-.05-.23*tah,.09*tah];po.n=[.04+.32*tah,.19*sek,0];
  po.t=[.12+.19*tah,-.2+.49*sek,-.12*tah];po.h=[-.18*tah,-.28*sek,0];
  po.np=[-.08,.09*tah,.43*tah];po.nl=[.08,.04*tah,-.39*tah];
  po.z=[-.06+.19*sek,.12-.11*tah,.26+.15*tah,-1.6+.23*tah,.75+.86*sek,-.21*tah];
  O={zb:1,uch:D0.uch,uP:D0.uP,uL:D0.uL,krok:0,tv:1150,tl:58};
 }else if(sk&&KL){/* skok po hlavě, převal a dřep: celé tělo z klipu */const u=fazeKotoulu(h,o.su),q=klKoren('kotoul',.1+.87*u,R0,hl(0,.18,u));a=h.sa;po=q.po;O={krok:0,tv:1500,tl:70,spic:.3};k=kost(null,h.x,y,h.z,0,a,0,s).multiply(q.m);A.kon=q.kon}else if(sk){// kotoul přes rameno ve směru úskoku
  const u=fazeKotoulu(h,o.su);a=h.sa;const sb=s*.52,th=u*2*PI;po={pan:[0,-.42,0],n:[.9],t:[1.15],h:[.75],p:[-1.5,.3,-.1,-1.7],l:[-1.5,-.3,.1,-1.7],np:[-.0,.34,.34],nl:[.0,.34,.34]};O={krok:0,tv:900,tl:46,spic:.6};const r=kost(null,h.x,y+sb*(.74+.12*sin(u*PI)),h.z,0,a,0,s),r2=kost(r,0,0,0,th,0,0);k=kost(r2,0,-.56,-.12)}
 if(o.pad){po={pan:[0,0,0],n:[-.3],t:[-.3],h:[-.3],p:[-2.6+.4*sin(t*16),0,-.5,-.3],l:[-2.6+.4*sin(t*14),0,.5,-.3],np:[0,.25,.2],nl:[0,.15,-.2]};O={krok:0,tv:200,tl:16};a+=t*3}
 // mimo boj drží dlouhou zbraň napříč tělem, hlavní šikmo dolů; výstřel nebo souboj ji hned zvedne
 {const G=C.G||{},v=o.klid?1:D0.j||D0.gL||id=='kosa'||sk||kp||lop||ml||o.pad||o.klon||pr>=0||G.boj||zp>.02?0:1;A.kt=v?(A.kt||0)+dt:0;const c=o.klid?1:v&&A.kt>1.1?1:0;A.kl=(A.kl||0)+(c-(A.kl||0))*min(1,dt*(c?5:22));if(o.klid&&!A.kl0){A.kl=1;A.kl0=1}const u=A.kl;if(u>.01&&!lop&&!kp&&!sk){const L=[.0,.135,.235,-1.06,KLID_UHEL,.0];// místa úchopu zůstávají stejná jako v boji: krk pažby u spouště a předpažbí
   if(O.uch&&!O.uch.typ&&!D0.gL){const c={...O.uch};for(const k in RUCE_KLID)c[k]=mix(c[k]??RUCE_VYCH[k],RUCE_KLID[k],u);O.uch=c}po.z=po.z.map((q,i)=>mix(q,L[i],u));po.t[1]=mix(po.t[1],-.12,u);po.t[0]=mix(po.t[0],.05,u);po.h=po.h.map((q,i)=>mix(q,(o.klid?.h||[.04,.16+.12*sin(t*.4),0])[i],u));if(o.klid){po.np=[-.075,0,-.1];po.nl=[.085,0,.12]}}}
 if(!sk&&A.kon){
  // Poslední vykreslený snímek může při nízkém FPS ještě patřit rotaci.
  if(KL)A.kon=klKoren('kotoul',.97,R0,1).kon;
  /* z kotoulu se zvedá: pánev navazuje tam, kde převal skončil */for(let i=0;i<3;i++){A.x[i]=A.kon.pan[i];A.x[3+i]=A.kon.n[i];A.v[i]=A.v[3+i]=0}for(const i of[26,29]){A.x[i]=i>28?.05:-.05;A.x[i+1]=0;A.x[i+2]=i>28?.16:-.16}A.kon=null}
 // odpočinek na dvoře: sedí na zemi, zbraň přes klín, levá ruka jezdí hadrem po hlavni; občas se podívá do hlavně nebo zvedne hlavu
 {const se_=h.sedi&&!o.poza&&!o.klon&&!sk&&!ml&&!kp&&!lop&&pr<0&&!D0.j&&!D0.gL?1:0;A.sed=(A.sed||0)+(se_-(A.sed||0))*min(1,dt*(se_?2.6:13));if(A.sed<.004)A.sed=0;const u=A.sed;if(u){A.sedT=(A.sedT||0)+dt;const c=A.sedT%13,ko=hl(8.2,8.9,c)*(1-hl(10.6,11.2,c)),ro=hl(11.3,11.8,c)*(1-hl(12.5,12.9,c)),tr=sin(A.sedT*5.2)*(1-ko)*(1-ro),m=(a,b)=>(a||[]).length?b.map((q,i)=>mix(a[i]||0,q,u)):b.map(q=>q*u);
  po.pan=m(po.pan,[0,-.9,-.16]);po.n=m(po.n,[-.16,0,0]);po.t=m(po.t,[.42-.16*ko-.1*ro,-.06+.02*tr,.02*tr]);po.h=m(po.h,[.34-.3*ro-.06*ko,.1+.38*ro*sin(A.sedT*.9),.06+.16*ko]);po.z=m(po.z,[.03,.1+.13*ko,.34-.02*ko,-1.36-.42*ko,KLID_UHEL,0]);po.np=m(po.np,[-.07,.0,.56]);po.nl=m(po.nl,[.13,.0,.42]);O.krok=1-u;O.tv=mix(O.tv,120,u);O.tl=mix(O.tl,17,u);if(!D0.uch.typ)O.uL=D0.uL+u*(.1+.13*tr)}else A.sedT=0}
 if(o.poza){po=o.poza.po;O=o.poza.O;lop=2} // úvod: hotová póza, v rukou je lopata a zbraň na zádech
 chuze(A,h.x,h.z,a,s,dt,R0);
 // zbraň zůstává přesně ve směru míření, i když se trup kroutí
 // Po přebití nech dokončit návrat, i když doběhl časovač zbraně.
 const prechod=pr<0?0:hl(0,.15,pr)*(1-hl(.82,1,pr));
 if(!kp&&!lop&&!sk)O.zbU=(Z,tr)=>{const e=Z.elements;Z.copy(kost(null,e[12],e[13],e[14],A.x[39]+A.x[3]+A.x[6],a+.5*(A.sed||0)+(mix(KLID_UHEL*(A.kl||0),A.x[40]+A.x[7]+A.x[4],prechod))+(id=='kosa'?.75:0),A.x[41],s*VEL));
  if(A.nT>0&&!sk){A.nT-=dt;hladce(A,'nQ',mistni(Z,tr),tr,dt,17+(.34-A.nT)*60,Z)}else A.nQ=null;
  // Botka pažby se opírá o pravé rameno i při natočení trupu a zpětném rázu.
  if(id=='brok'&&!ml&&!o.pad){
   const u=(1-hl(0,.92,A.kl||0))*(1-prechod);
   const ram=tr.elements;
   for(let i=0;i<3;i++){
    const bod=ram[12+i]-.14*ram[i]+.414*ram[4+i]+.054*ram[8+i];
    e[12+i]=mix(e[12+i],bod-.348*e[4+i]+.059*e[8+i],u)
   }
  }
 };if(kp||lop&&lop<4)O.uch=LOPATA;
 // druhý srp: zrcadlově k prvnímu, v soustavě míření
 if(D0.dva&&!kp&&!lop&&!sk)O.zb2=(Z,tr)=>{const c=cos(a),s_=sin(a),e=Z.elements,X=e[12]-h.x,Y=e[14]-h.z,bx=X*c-Y*s_,bz=X*s_+Y*c,m=kost(null,h.x-bx*c+bz*s_,e[13],h.z+bx*s_+bz*c,A.x[39]+A.x[3]+A.x[6],a-(A.x[40]+A.x[7]+A.x[4]),-A.x[41],s*VEL);if(A.nT>0)hladce(A,'nL',mistni(m,tr),tr,dt,20,m);else A.nL=null;return m};
 const j=postava(S,R0,A,{...O,krokHotov:true,po,x:h.x,y,z:h.z,a,s,k,vP:D0.gP&&!lop?gl(A,D0.gP):null,vL:O.vL||(D0.gL&&!lop?gl(A,D0.gL):null)},dt,put);
 if((kp||o.poza||lop==3)&&j.zb){put('lopata',j.zb);if(kp)naLzici(C,j.zb,kp);nesZbran(w,kost(j.tr,-.03,.36,-.23,.1,PI,.75),G.t,put,C.klid)}else if(j.zb&&(!sk||vyp))nesZbran(w,j.zb,G.t,put,C.klid);if(j.zb2&&!sk)put(klicZ(w),j.zb2);if(mel&&!o.klon)C.nabO?.stopa(h,j.zb,j.zb2,dt);
 // lopata v ruce nebo na zádech
 if(kp||o.poza||lop==3);else if(lop&&lop<4){const q=A.lo,m=kost(null,h.x+sin(a+q)*.1,y+1.0*s,h.z+cos(a+q)*.1,-1.32,a+q,0,s*1.08);put('lopata',m)}else if(A.sed>.3){/* vsedě leží lopata na zemi vedle něj */put('lopata',kost(null,h.x-cos(a)*.95*s*.6+sin(a)*.25,y+.07,h.z+sin(a)*.95*s*.6+cos(a)*.25,-PI/2,a+.25,0,s*1.02))}else if(!ml||ml<.5){const m=kost(j.tr,.13,-.24,-.163,.044,0,PI+.56,.9);put('lopata',m)}
 if(!o.klon&&!ml){if(C.havM||G.vr?.l.length||G.hav&&G.up?.havran){const r=kost(j.tr,.253,.428,-.086).elements;C.havR=[r[12],r[13],r[14],a+.42];const n=kost(null,h.x,-9,h.z,0,0,0,.001);for(const q of['hav','havH','havP','havL'])put(q,n)}else havran(A,j,h,a,s,t,run,sk||o.pad?1:0,y,dt,put)}
 if(!o.klon&&!o.poza&&!o.klid)C.vybava?.(A,j,dt,put);
 // šosy kabátu: devět dvoudílných pruhů kolem pasu, vpředu zůstává rozparek, každý dohání pohyb těla
 const X=A.sos||(A.sos=Array.from({length:18},()=>[0,0,0,0]));for(let i=0;i<9;i++){const u=(i-4)*.62+PI,sx=sin(u),cz=cos(u),q1=X[i],q2=X[i+9],vz=A.vz,vx=A.vx,kl=(cos(A.f*2*PI+(sx>0?0:PI))*.3*run)*(abs(sx)+.25);const c1=cl(.1+vz*.075*(cz<0?1:.45)-(cz>0?.06:0)+kl*.5,-.35,1.0),c2=cl(.05+vz*.05+kl*.4+.05*sin(t*7+i),-.4,.9),r1=cl(-vx*.06-sx*.08,-.7,.7),r2=cl(-vx*.045,-.6,.6);if(dt>0){const n=Math.ceil(dt*120),d=dt/n;for(let g=0;g<n;g++){q1[2]+=((c1-q1[0])*95-q1[2]*9)*d;q1[0]+=q1[2]*d;q1[3]+=((r1-q1[1])*95-q1[3]*9)*d;q1[1]+=q1[3]*d;q2[2]+=((c2-q2[0]-q1[2]*.05)*60-q2[2]*6)*d;q2[0]+=q2[2]*d;q2[3]+=((r2-q2[1]-q1[3]*.05)*60-q2[3]*6)*d;q2[1]+=q2[3]*d}}const nk=A.x[3];let m=kost(j.pan,sx*.15,.04,cz*.125,0,0,0);m=kost(m,0,0,0,q1[0]-nk*.8,0,q1[1]);m=kost(m,0,0,0,0,u,0);LO.copy(m);if(ml<.6&&!sk||1){put('cip',LO);put('cip2',kost(LO,0,-.36,0,-(cz<0?1:-1)*q2[0]*(abs(cz)>.3?1:.3),0,q2[1]*(cz<0?-1:1)*.8))}}
 return j}
const gB=[0,0,0],gl=(A,g)=>{const x=A.x,m=kost(null,x[36],x[37],x[38],x[39],x[40],x[41]).elements;return[m[12]+m[0]*g[0]+m[4]*g[1]+m[8]*g[2],m[13]+m[1]*g[0]+m[5]*g[1]+m[9]*g[2],m[14]+m[2]*g[0]+m[6]*g[1]+m[10]*g[2]]};
// ruce v pohledu z první osoby; k = matice kamery (x vlevo, y nahoru, z dopředu), oto = rychlost otáčení
export function rukyFP(C,h,A,k,dt,oto,put){const w=C.zb(),id=w.id,D0=DRZ[id]||DLO,t=A.t,G=C.G,v=hypot(h.vx,h.vz);dt=min(.05,dt);A.t+=dt;A.f=(A.f+dt*v*.27)%1;A.w+=((v>.6?1:0)-A.w)*min(1,dt*9);A.oto=(A.oto||0)+(cl(oto*.05,-.16,.16)-(A.oto||0))*min(1,dt*9);const f=A.f*2*PI,W=A.w,zp=h.zp||0;
 if(zp>(A.zp0||0)+.3){const q=C.ruk?.KOP[id]||{z:.5,n:.5,b:.5},m=zp>1.5?1.4:1,s=A.kst=-(A.kst||1);A.v[38]-=2.3*q.z*m;A.v[39]-=3.9*q.n*m;A.v[37]+=.3*(q.n+q.z)*m;A.v[41]+=s*2.1*q.b*m;A.v[40]+=s*.9*q.b*m}A.zp0=zp;if(A.id!=id){A.id=id;A.x[37]=-.75;A.x[39]=-.6}
 const j=D0.j,z=D0.fz?[...D0.fz]:j?[-.2,-.235,.58,-1.52,.04,0]:id=='dvoj'?[0,-.24,.6,-1.55,0,0]:id=='kosa'?[-.1,-.3,.5,-1.1,.6,.2]:[-.185,-.245,.47,-1.55,.045,0],pr=w.pre>0?1-w.pre/w.s.pre:-1;let vL=null,lFK=j,pust=0;
 z[0]+=.011*sin(f)*W+A.oto*.35;z[1]+=.004*sin(t*1.8)-.013*abs(cos(f))*W;z[4]+=A.oto*1.1+.012*sin(f)*W;z[5]+=-A.oto*.8;z[3]+=cl(h.vz*0,-.1,.1);const vyp=h.zen>0&&id=='kosa';
 if(vyp){
  const {tah,sek}=svihKosy(h,C);
  z[0]+=.16*sek;z[1]-=.06*tah;z[2]+=.085*tah;
  z[3]+=.14*tah;z[4]+=.61*sek;z[5]-=.19*tah;
 }else if(h.sk>0){
  const u=fazeKotoulu(h),schovat=hl(0,.24,u)*(1-hl(.62,1,u));
  const bok=sin(h.sa-h.a),mira=(C.klid||C.klidE) ? .35 : 1;
  z[0]-=.052*bok*schovat*mira;
  z[1]-=.18*schovat+.035*sin(PI*u);
  z[2]-=.09*schovat;z[3]+=.65*schovat;
  z[5]+=(.28-.22*bok)*schovat*mira;
 }{const d=dole(h);z[1]-=.42*d;z[3]+=.9*d}
 if(pr>=0){const n=hl(0,.16,pr)*(1-hl(.86,1,pr)),u=hl(.12,.34,pr),q2=hl(.42,.62,pr);z[1]-=.05*n;z[3]+=.34*n-.12*hl(.57,.64,pr)*(1-hl(.66,.77,pr));z[4]+=.38*n;z[5]+=.6*n;if(!D0.gL){lFK=0;const q=u*(1-hl(.72,.86,pr));pust=q;if(q>0)vL=[mix(.12,.03,q2),mix(-.55,-.2,q2),mix(.2,.36,q2)]}if(pr>.62&&!(A.prd>.62))A.v[39]-=3}A.prd=pr;
 const kp=h.sk>0?null:h.kop,se=h.sek<.42&&!kp?h.sek:9,lop=se<.42;if(kp){z[1]-=.75;z[3]+=.9}if(lop){z[1]-=.3;z[3]+=.7}const me=!lop&&!kp&&h.mel?pozaMel(h.mel):null,vi=h.vir_;let z2=null;if(me){z.splice(0,6,...me[0]);z2=me[1]}else if(vi){const q=t*19;z.splice(0,6,-.3*cos(q),-.26,.45+.12*sin(q),-1.6,-1.2*sin(q),-.5)}if(D0.dva&&!z2)z2=[-z[0],z[1],z[2],z[3],-z[4],-z[5]];
 pruz(A,{z,...(z2&&{p:z2})},dt,me?me&&h.mel.f=='nap'?300:1500:vyp?980:lop?420:240,me?h.mel.f=='nap'?28:70:vyp?54:lop?30:20);const x=A.x,s=1.12,zb=kost(k,x[36],x[37],x[38],x[39],x[40],x[41],s);if(!kp)nesZbran(w,zb,G.t,put,C.klid);const zbB=z2&&!kp?kost(k,x[12],x[13],x[14],x[15],x[16],x[17],s):null;if(zbB)put(klicZ(w),zbB);if(me)C.nabO?.stopa(h,zb,zbB,dt);
 const E=zb.elements,I=LO.copy(k).invert(),bod=(a,b,c)=>new T.Vector3(E[12]+E[0]*a+E[4]*b+E[8]*c,E[13]+E[1]*a+E[5]*b+E[9]*c,E[14]+E[2]*a+E[6]*b+E[10]*c).applyMatrix4(I),ruka=(q,p,m,d=0,c=D0.uf||D0.uch)=>{if(m&&c&&d!=null){const U=uchop(m,d,q,c,c.typ?new T.Vector3(q*.3,-.55,.05).applyMatrix4(k):null),w=U.w.clone().applyMatrix4(I);
  if(q>0&&vL&&m===zb){
   const cil=new T.Vector3(...vL);
   if(id=='brok')cil.lerp(bod(.065,-.035,-.085),hl(.42,.62,pr));
   w.lerp(cil,pust);
   const delta=w.clone().applyMatrix4(k).sub(U.w);
   U.m.elements[12]+=delta.x;U.m.elements[13]+=delta.y;U.m.elements[14]+=delta.z
  }
  /* předloktí navazuje na dlaň: od přirozeného směru k lokti se odchýlí jen tak, aby zápěstí mělo nejvýš 24 stupňů; rameno není vidět, přisune se */
  const mE=U.m.elements,Ya=new T.Vector3(-mE[8],-mE[9],-mE[10]).transformDirection(I)/* dlaň míří po +Z, k lokti tedy po -Z */,n=new T.Vector3(q*.36,-.66,-.1).sub(w).normalize(),uh_=Ya.angleTo(n),MX=.42;
  if(uh_>MX){const s=sin(uh_)||1;n.multiplyScalar(sin(MX)/s).addScaledVector(Ya,sin(uh_-MX)/s).normalize()}const el=w.clone().addScaledVector(n,.302),ra=new T.Vector3(q*.24,-.5,-.55).sub(el).setLength(.33).add(el);if(C.mer_)C.mer_[q]=uh_*57.3;
  const pl=el.clone().sub(ra.clone().add(w).multiplyScalar(.5)),H=ik(k,ra.x,ra.y,ra.z,w.x,w.y,w.z,.336,.302,pl.x,pl.y,pl.z,-1),z1=new T.Vector3(1.34,1.12,1.34);put('ram',H[0].scale(z1));put('pre',H[1].scale(z1));put('ruk',U.m);return}
  const H=ik(k,q*.23,-.4,-.12,p.x,p.y,p.z,.33,.31,q*.8,-1,-.2,-1);put('ram',H[0]);put('pre',H[1]);if(m){const n=matice().copy(m),g=p.clone().applyMatrix4(k),e=n.elements;e[12]=g.x;e[13]=g.y;e[14]=g.z;n.pest=1;put('ruk',n)}else put('ruk',volna(H[1],.27,q,-.25))};
 if(kp){// rýč v obou rukou: pravá dole na násadě, levá na rukojeti
  const v=pozaOci(kp),m=kost(k,v[0],v[1]+.004*sin(t*30),v[2],v[3],v[4],v[5],1.05),e=m.elements,na=d=>new T.Vector3(e[12]-e[4]*d,e[13]-e[5]*d,e[14]-e[6]*d).applyMatrix4(I);put('lopata',m);naLzici(C,m,kp,1);ruka(-1,na(.34),m,.34,{typ:1});ruka(1,na(-.37),m,-.37,{typ:1});return}
 const uP=(D0.uf?UCHOPY[id+'F']?.P?.d:null)??D0.uP??0,gP=D0.gP||[0,-uP,0];ruka(-1,bod(...gP),zb,uP);
 if(lop){const q=h.ss||1,u=min(1,se/.13),c=(se<.13?-1.25+2.6*(1-(1-u)**2.6):1.35-.5*hl(.16,.42,se))*q,zv=se>.2?hl(.2,.42,se):0,m=kost(k,sin(c)*.16+.05,-.2-.4*zv,.24+cos(c)*.1,-1.42+.5*zv,c,-.35*q,1.05);put('lopata',m);const e2=m.elements,p=new T.Vector3(e2[12],e2[13],e2[14]).applyMatrix4(I);ruka(1,p,m,0,{typ:1})}
 else if(zbB){const E2=zbB.elements;ruka(1,new T.Vector3(E2[12]-E2[4]*uP,E2[13]-E2[5]*uP,E2[14]-E2[6]*uP).applyMatrix4(I),zbB,uP)}
 else if(!lFK)ruka(1,D0.gL?bod(...D0.gL):bod(0,-(D0.uL||.27),-.012),zb,D0.uL||.27)}
export{an};

// Výpad kosy trvá 170 ms. Náklon předchází ostří, poslední třetina brzdí švih.
function svihKosy(h,C){
 const u=cl(1-h.zen/.17,0,1),k=(C.klid||C.klidE) ? .45 : 1;
 const tah=sin(PI*u)*k,sek=(hl(.13,.68,u)*1.62-.62)*hl(0,.18,u)*(1-hl(.72,1,u))*k;
 return {tah,sek};
}

// Čas úskoku z hra.js. Rychlý převal uprostřed, prostor pro odraz a došlap na krajích.
function fazeKotoulu(h,su){
 const u=cl(1-(su??h.sk/.21),0,1);
 return .48*u+.52*u*u*(3-2*u);
}
