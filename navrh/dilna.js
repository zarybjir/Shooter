import {skus} from './tlama.js';import{klicZ,glbP}from'./podobaZbrane.js';
// Pohřební dílna. Souřadnice zbraní z postavy.js, osa hlavně -Y.
const {PI,sin,cos}=Math,mos='#bd8951',zl='#edc385',oc='#373338',rez='#75453a',kost='#d9c49e',krev='#751522';
const boky=[-1,1];
function prut(k,c,a,r=.004,h=r){k.h(c,a,r,h,.85,0,a.length+1,4)}
function prsten(k,y,r,z,c=mos){k.t(c,r,.004,[0,y,z],[PI/2,0,0],2*PI,.96,0,10)}
function oko(k,p,r,c){
 k.mat('kov').c(oc,r*1.17,r*1.28,r*.55,p,[PI/2,0,0],1,0,10);
 k.t(zl,r,.0035,[p[0],p[1],p[2]+r*.25],0,2*PI,1,0,12);
 k.mat('sklo').b(c,[p[0],p[1],p[2]+r*.3],[r*.86,r*.86,r*.63],0,.55,.57,4);
 k.mat('kov')
}
const upravy={
 // Sedm pečetí – sedm mosazných hřebů v páteři hlavní.
 brok(k){
  for(const s of boky){
   k.mat('kuze').q('#4a211e',[s*.021,.226,-.055],[.004,.042,.022],[.18,0,0]);
   k.mat('kov').q(mos,[s*.026,.226,-.055],[.002,.029,.005],[.18,0,0],1);
   k.q(mos,[s*.027,.215,-.053],[.002,.005,.015],[.18,0,0],1);
   prut(k,mos,[[s*.024,-.035,.04],[s*.045,-.076,.067],[s*.031,-.132,.047]],.005,.002)
  }
  oko(k,[0,-.092,.054],.023,krev)
 },
 // Mícha – jednotlivé obratle obepínají ledové jádro.
 puska(k){
  k.mat('kov');for(const y of [-.862,-.884,-.932])prsten(k,y,.034,.025);
  for(const s of boky)prut(k,oc,[[s*.018,-.22,.025],[s*.037,-.28,.074],[s*.026,-.355,.051]],.007,.004)
 },
 // Zádušní mše – gotické kružby a stékající rudý vosk.
 svice(k){
  k.mat('kov');
  for(const s of boky){
   prut(k,oc,[[0,-.105,0],[s*.068,-.16,0],[s*.144,-.205,0],[s*.167,-.286,0],[s*.178,-.373,0]],.013,.002);
   prut(k,mos,[[s*.157,-.255,0],[s*.117,-.223,0],[s*.067,-.265,0],[s*.053,-.352,0]],.006,.002);
   prut(k,zl,[[0,-.13,.019],[s*.055,-.184,.02],[s*.055,-.237,.019],[0,-.283,.017]],.004);
   k.t(mos,.022,.004,[s*.086,-.209,0],0,PI*2,1,0,9);
   k.c(zl,.001,.012,.081,[s*.17,-.349,0],[PI,0,0],1,0,5)
  }
  for(const x of [-.12,0,.12]){
   k.mat('kost').c('#481f21',.018,.019,.066,[x,-.367,0],0,0,0,9);
   for(let i=-1;i<=1;i++)k.b('#a63420',[x+.012*i,-.353,.016-.004*i*i],[.004,.017+.009*(i+1),.005],0,.1,0,2)
  }
 },
 // Oko bouře – nakloněné prstence a čtyři hroty hromosvodu.
 hromn(k){
  k.mat('kov');
  for(const s of boky){
   prut(k,oc,[[0,-.31,0],[s*.071,-.382,0],[s*.123,-.513,0],[s*.087,-.601,0],[s*.05,-.633,0]],.014,.003);
   k.b(zl,[s*.119,-.503,0],.014,0,1,0,3);
   for(const t of boky)prut(k,zl,[[s*.119,-.503,0],[s*.099,-.5,t*.029],[s*.054,-.52,t*.022]],.005,.0015)
  }
  for(const y of [-.29,-.32,-.35,-.38])prsten(k,y,.027,0);
  k.mat('sklo').b('#639dff',[0,-.523,0],[.039,.061,.039],0,.25,1,4)
 }
};
const pohyblive={
  zavora(k){
  k.mat('kov').q(oc,[0,-.569,.054],[.014,.133,.008],0,.9);
  for(let i=0;i<7;i++){
   const y=-.466-.034*i;
   k.c(mos,.009,.011,.009,[0,y,.065],[PI/2,0,0],1,0,5);
   for(const s of boky)prut(k,i%2?rez:mos,[[0,y,.061],[s*.022,y+.011,.053],[s*.042,y+.02,.038]],.0033,.0018)
  }
   for(const s of boky){
    k.q(mos,[s*.041,-.558,.026],[.006,.095,.013],0,.95);
    k.q(oc,[s*.043,-.489,.029],[.008,.022,.021],0,.9)
   }
  },
  ruzice(k){
   k.mat('kov');
  for(let i=0;i<8;i++){const a=i*PI/4;
   k.t(mos,.013,.0026,[.029*cos(a),-.208+.029*sin(a),.024],0,PI*2,1,0,8)}
  oko(k,[0,-.208,.028],.019,'#f64a12');
   for(const s of boky){
    prut(k,zl,[[s*.019,-.208,.035],[s*.049,-.229,.035],[s*.074,-.218,.035]],.009,.001);
    prut(k,zl,[[0,-.208+s*.018,.035],[s*.021,-.208+s*.05,.035],[0,-.208+s*.076,.035]],.009,.001)
   }
  }
};
for(let i=0;i<7;i++)pohyblive['obratel'+i]=k=>{
   const y=-.43-i*.064,r=.063-i*.0038;
   k.mat('kost');
   for(const s of boky){
    k.h(i%2?kost:'#b8a482',[[0,y,.047],[s*r*.77,y+.016,.06],[s*r,y+.035,.018],[s*.024,y+.027,-.004]],.011,.005,.2,0,6,4)
   }
   k.b(kost,[0,y,.051],[.018,.021,.015],0,0,0,3);
   k.mat('sklo').b('#79d2e0',[0,y,.066],[.007,.012,.005],0,.3,.8,2)
};
for(const s of boky)pohyblive[s<0?'orbitaA':'orbitaB']=k=>{
 k.mat('kov');
   k.t(s>0?mos:'#8a979e',.099,.005,[0,-.518,0],[s*.79,0,s*.49],2*PI,1,0,16);
 const a=s*.49,b=s*.79;
 k.mat('sklo').b('#bcecff',[.099*cos(a),-.518+.099*sin(a)*cos(b),.099*sin(a)*sin(b)],.011,0,.4,1,3)
};
export function dilna(modely){
 for(const [id,pridej] of Object.entries(upravy)){
  const zaklad=modely[id];
  modely[id]=function(k){zaklad.call(this,k);const m=k.mt,h=k.hu;k.hu=.65;pridej(k);k.hu=h;k.mt=m}
 }
 for(const [id,f] of Object.entries(pohyblive))modely[id]=k=>{k.hu=.65;f(k)}
}

// Každý díl má vlastní instanci, společný úchop zůstává beze změny.
const sat=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=sat(x);return x*x*(3-2*x)};
const tep=(t,a,b,c)=>ease((t-a)/(b-a))*(1-ease((t-b)/(c-b)));
export function nesZbran(w,m,t,put,klid=false){
 const id=w.id;if(id==='lebk')skus(w,t,klid);
 put(klicZ(w),m);
 // hotový model proměněné zbraně nemá pohyblivé díly té původní
 if(w.evo&&glbP(id))return;
 if(!Object.hasOwn(upravy,id))return;
 const cas=Number.isFinite(w.tkS)&&w.tkS<=t?t-w.tkS:99;
 const p=w.pre>0&&w.s.pre>0?sat(1-w.pre/w.s.pre):0;
 const r=tep(p,0,.32,1),v=klid?.32:1;
 // Otočení kolem místního čepu, bez zásahu do matice střelby.
 function dil(name,y,z,axis,a,dy=0,dz=0){
  const n=m.clone(),q=m.clone().makeTranslation(0,y+dy,z+dz);
  n.multiply(q);
  if(axis==='x')q.makeRotationX(a);
  else if(axis==='y')q.makeRotationY(a);
  else q.makeRotationZ(a);
  n.multiply(q).multiply(q.makeTranslation(0,-y,-z));
  put(name,n)
 }
 if(id==='brok'){
  const posun=Math.max(tep(cas,0,.053,.29),tep(p,.06,.36,.91));
  dil('zavora',0,0,'x',0,.088*posun*v,.006*posun*v)
 }else if(id==='puska'){
  for(let i=0;i<7;i++){
   const k=tep(cas-i*.032,0,.065,.30),vrat=tep(p,.05+(6-i)*.067,.55+(6-i)*.035,1);
   dil('obratel'+i,-.43-i*.064,.046,'x',v*(.83*k-.55*vrat),0,.009*k*v)
  }
 }else if(id==='svice'){
  // Průběžný proud plamene roztáčí rozetu, po uvolnění dobíhá.
  const pohyb=1-ease(cas/.48),zbytek=w.nab/Math.max(1,w.s.nab);
  dil('ruzice',-.208,.03,'z',klid?0:t*1.1+2*PI*(1-zbytek+ease(p)),.075,.009+.012*pohyb*v)
 }else{
  const raz=tep(cas,0,.052,.23),u=klid?0:1.75*t+PI*(ease(p)+.31*raz);
  dil('orbitaA',-.518,0,'y',u);
  dil('orbitaB',-.518,0,'x',-u*.93-r*.63*v)
 }
}
