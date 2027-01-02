// Výběr rozhovorů: co kdo řekne teď. Texty jsou v hlasy.js, tady je stav, ze kterého se rozhoduje, a paměť v uložení (ul.dv).
// Na jednu návštěvu řekne každý nejvýš jeden nový rozhovor (příběhové navíc), pak skládanou reakci na běh a potom už jen krátkou větu. Díky tomu texty vydrží přes sto běhů.
import{ul,uloz}from'./ulozeni.js';import{HLASY,SKLADANE,KLID,SESTUP,LISTEK}from'./hlasy.js';import*as B from'./hlasyBeh.js';import{popis}from'./dvurNastenka.js';import{KUSY,OSOBY}from'./farnost.js';import{E}from'./nepratele.js';import{ZB,EVO,SP,spoje}from'./zbrane.js';import{REM}from'./posily.js';import{poleOtevreno}from'./skutky.js';import{sij}from'./dary.js';
export const pam=()=>{const d=ul.dv||(ul.dv={});for(const[k,v]of[['r',{}],['vz',{}],['zabK',{}],['skl',{}],['ses',{}],['rad',{}],['byl',{}],['ted',{}]])d[k]??=v;d.nav??=0;d.prohry??=0;return d};
const BOS=['brez','bvdo','kat','potap','novo','mernik','loutk','marg','sbor','zvoboss','opat','prvni'],poh=k=>!!ul.vid.n[k=='novo'?'zenich':k];
const cl=n=>/^[aeiou]/i.test(n)?'an ':'a ',velke=s=>s[0].toUpperCase()+s.slice(1),RAD=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'];
// jméno toho, kdo zabil, do věty
export const jmZab=k=>OSOBY[k]?OSOBY[k][0].replace(/^The /,'the '):k=='zenich'||k=='nevesta'?'one of the newlyweds':k=='predek'?'your old self':E[k]?cl(E[k].n)+E[k].n.toLowerCase():null;
export const tretiJde=()=>!!ul.mat.konec0&&!!ul.mat.konec1&&BOS.every(poh);
// stav pro podmínky v hlasy.js
export function stavX(){const d=pam(),p=d.posl||{},str=[0,1,2,3,4,5,6].filter(i=>ul.mat['p'+i]).length,ma=id=>d.r[id]!=null,akt=ma('n_pravda')?3:str>=4?2:1,kon=i=>!!ul.mat['konec'+i];
 return{...p,behu:ul.st.behy||0,vyher:ul.st.vyh||0,str,ma,akt,kon,treti:tretiJde()&&!kon(2),pole:poleOtevreno(),pohB:BOS.filter(poh).length,pohK:poh,pohr:ul.st.pohr||0,evo:ul.st.evo||0,sv:Math.max(0,...Object.values(ul.sv||{}).map(v=>v||0)),kaple:Object.values(ul.pom||{}).reduce((a,b)=>a+b,0),prohry:d.prohry,vRade:d.vRade||0,hlub:d.hlub||0,odPravdy:ma('n_pravda')?d.nav-d.r.n_pravda:0,snih:kon(0)||kon(1),rem:p.rem||'hrobnik',min:p.min||0,pohrB:p.pohrB||0,zabito:p.zabito||0,mince:p.mince||0,kosti:p.kosti||0,evoB:p.evoB||0,spoju:p.spoju||0,zabN:p.zab?d.zabK[p.zab]||0:0,radova:RAD[p.zab?d.zabK[p.zab]||1:1]||'umpteenth',
  N:{zab:p.zab&&jmZab(p.zab),Zab:p.zab&&velke(jmZab(p.zab)||'Something'),zbr:p.zbr&&p.zbrN,rem:(REM[p.rem]||REM.hrobnik)[0],misto:p.kde!=null&&KUSY[p.kde]?KUSY[p.kde][0].replace(/^The /,'the '):null,boss:p.bosN&&OSOBY[p.bosN]?OSOBY[p.bosN][0].replace(/^The /,'the '):null,spoj:p.spoj,zak:p.zak}}}
// zápis právě skončeného běhu; volá ho konec běhu v rozhrani.js
export function zapisPosl(G,v,kosti=0){if(G.zkus||G.dvur)return;const d=pam(),h=G.h,w=h.zbr[0],jm=w=>w&&(w.evo?EVO[w.id].n:ZB[w.id].n.toLowerCase()),b=G.boss&&!G.boss.dead?G.boss:null,vzd=e=>Math.hypot(e.x-h.x,e.z-h.z)-(['utok','beh','nap'].includes(e.st)?3:0);
 let z=null;if(!v)z=b&&vzd(b)<16?b.k:G.foes.filter(e=>!e.dead&&!(e.sn>0)&&E[e.k]).sort((a,c)=>vzd(a)-vzd(c))[0]?.k||null;if(z=='loutl')z='loutk';
 const hl=+(G.hlub||0),dal=(G.patro||0)*20+(G.mistC||G.vlnC||0),sp=spoje(G.D);d.posl={v:v?1:0,zab:z,zabB:z&&E[z]?.boss?1:0,rem:G.rem,zbr:w.id,zbrN:jm(w),patro:G.patro,kde:G.rez=='kobka'?G.kde:null,min:G.cas/60,pohrB:G.pohr||0,zabito:G.zab,mince:G.mincC||0,kosti,evoB:G.evoN||0,spoju:sp.length,spoj:sp.length?SP[sp[Math.random()*sp.length|0]][1]:null,zak:G.zak?popis(G.zak):null,zakH:G.zakH?1:0,hl,bosN:(G.bossi||[]).filter((_,i)=>i<(G.bossu||0)).pop()||null,rekord:dal>(d.dal||0)&&d.dal>0?1:0};
 if(z)d.zabK[z]=(d.zabK[z]||0)+1;d.dal=Math.max(d.dal||0,dal);d.hlub=Math.max(d.hlub||0,hl);d.posl.poProhre=v?d.prohry:0;d.prohry=v?0:d.prohry+1;d.vRade=v?(d.vRade||0)+1:0;d.nav++;d.ted={};sij();uloz()}
// kdo na dvoře je: kovář a svíčkářka přijdou, až je hráč v podzemí potká, nebo po pár bězích
export const jeTu=k=>{const b=ul.st.behy||0,u=ul.vid.u||{};return k=='kovar'?!!u.kovar||b>=2:k=='svickarka'?!!u.svickar||b>=3:k=='nell'?!ul.mat.konec2:k=='nastenka'?b>=1:NOVI[k]?!!pam().byl[k]:true};
// obchodník, jeptiška a alchymista se stěhují po jednom: při každém návratu na dvůr nejvýš jeden, až na něj dojde v příběhu
const NOVI={obchodnik:x=>x.behu>=3,jeptiska:x=>x.behu>=4&&x.pohB>=1,alchymista:x=>x.behu>=5&&x.str>=3};
export function prichozi(){const d=pam(),x=stavX();for(const k in NOVI)if(!d.byl[k]&&NOVI[k](x)){d.byl[k]=1;d.priN=k;uloz();return k}return null}
const mozne=(k,x)=>(HLASY[k]||[]).filter(r=>!x.ma(r.id)&&x.akt>=r.akt&&(!r.po||x.ma(r.po))&&(!r.kdy||r.kdy(x))).sort((a,b)=>b.v-a.v);
export const noveho=(k,x=stavX())=>{const l=mozne(k,x),n=pam().ted[k]||0;return l.length&&(!n||l[0].v>=50&&n<3)?l[0].v>=50?2:1:0};
const radky=(k,t)=>(Array.isArray(t)?t:t.split('\n')).map(s=>s.startsWith('- ')?{kdo:'ja',t:velke(s.slice(2))}:{kdo:k,t:velke(s)});
// všechny reakce, které sedí na poslední běh: [klíč paměti, text, přednost]
function reakce(k,x){const o=[],p=(j,q,v=2)=>q&&[].concat(q).forEach((t,i)=>o.push([k+j+i,t,v]));
 if(!x.v&&x.zab)p('z_'+x.zab,{nell:B.ZAB_NELL,smrt:B.ZAB_SMRT}[k]?.[x.zab],3);if(k=='kovar')p('w_'+x.zbr,B.ZBR_KOVAR[x.zbr],2);if(x.kde!=null)p('k_'+x.kde,{prevoz:B.KDE_PREVOZ,svickarka:B.KDE_SVICKA}[k]?.[x.kde],2);p('r_'+x.rem,{nell:B.REM_NELL,smrt:B.REM_SMRT}[k]?.[x.rem],1);
 B.OKOLNOSTI.forEach((q,i)=>q[0]==k&&q[1](x)&&p('o_'+i,typeof q[2]=='function'?q[2](x):q[2],3));for(const s of SKLADANE)if(s.k==k&&s.kdy(x))p('s_'+s.id+(/^(zab|zbr|dve)/.test(s.id)?x.zab||x.zbr:/^misto/.test(s.id)?x.kde:''),s.t(x),1);return o}
// co postava řekne teď: {typ, radky}
export function rekni(k){const d=pam(),x=stavX(),n=d.ted[k]||0,l=mozne(k,x);
 if(k=='nell'&&ul.mat.konec2)return{typ:'listek',radky:[{kdo:'nell',t:LISTEK[(d.li=(d.li??-1)+1)%LISTEK.length]}]};
 // reakce na běh: z připravených vět vezme tu nejdéle neřečenou, stejnou nejdřív po patnácti návštěvách
 const skl=()=>{if(d.ted['s_'+k]||!x.zbr)return null;const s=reakce(k,x).filter(q=>!d.skl[q[0]]||d.nav-d.skl[q[0]]>=15).sort((a,b)=>(d.skl[a[0]]||0)-(d.skl[b[0]]||0)||b[2]-a[2]||Math.random()-.5)[0];if(!s)return null;d.ted['s_'+k]=1;d.skl[s[0]]=d.nav;uloz();return{typ:'skl',radky:radky(k,s[1])}};
 const r=l[0];if(r&&(!n||r.v>=50&&n<3)){ // běžný rozhovor občas ustoupí reakci na běh, ať oba druhy vydrží dlouho
  if(r.v<25&&d.nav>4&&!n&&Math.random()<.45){const s=skl();if(s){d.ted[k]=1;uloz();return s}}
  d.r[r.id]=d.nav;d.ted[k]=n+1;d.vz[k]=(d.vz[k]||0)+1;uloz();return{typ:'nove',id:r.id,radky:radky(k,r.t)}}
 const s=skl();if(s)return s;const q=KLID[k]||['…'];d.kli??={};d.kli[k]=(d.kli[k]??-1)+1;return{typ:'klid',radky:radky(k,q[d.kli[k]%q.length])}}
// podmínka vz platí pro postavu, která právě mluví
export const seVztahem=()=>{const d=pam();for(const k in HLASY)for(const r of HLASY[k])if(r.kdy&&!r.obal){const f=r.kdy;r.obal=1;r.kdy=x=>f({...x,vz:d_vz(k)})}};const d_vz=k=>pam().vz[k]||0;seVztahem();
// věta Smrti během sestupu nebo na konci běhu
export function hlasSmrti(k,G){const l=SESTUP[k];if(!l)return null;const d=pam(),x={...stavX(),pohrB:G?.pohr||0,patro:G?.patro||0,zabB:!!G?.boss},m=l.map((q,i)=>[q,k+i]).filter(([q])=>!q[1]||q[1](x)).sort((a,b)=>(d.ses[a[1]]||0)-(d.ses[b[1]]||0)||Math.random()-.5)[0];if(!m)return null;if(!G?.zkus){d.ses[m[1]]=(d.sesN=(d.sesN||0)+1);uloz()}return m[0][0]}
