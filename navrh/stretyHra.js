// Průběh střetů (strety.js říká, co kde stojí): čekání na hrdinu, vlny, zvraty a závěr. Každý druh má v DR funkce cekej (co dělá v klidu a co ho spustí), start a krok; krok vrací pravdu, když už nikdo další nepřijde.
// Střet je zároveň houf souvislého patra (G.skup, g.str = číslo střetu), takže probuzení, návrat domů a odměny řeší dál planHra.js. Dokud střet běží, místo se nezavře (drzi).
// Stav je v G.stt a neukládá se: uprostřed boje se hra neuloží, hotový střet se pozná podle místa (m.stav). Modely a kresby jsou v stretyObraz.js.
import{sin,cos,atan2,hypot,abs,min,max,round,PI,R,los,D,vaha,mira,uh,mich}from'./pomoc.js';import{ruch}from'./zvuk.js';import{E}from'./nepratele.js';import{ul,uloz}from'./ulozeni.js';import{stretyObraz}from'./stretyObraz.js';
const TS=2,HL=['#3a3028','#4a3c2e','#54463a'];
// Výdrž ve střetu proti obyčejnému houfu [těžší druhy, horda]: je jich míň než v houfech, ale stihnou zaútočit. Tady se ladí délka bojů.
const TUH=[1,1];
// postoje, o které se stará tento soubor, ne zij v planHra.js
export const VLASTNI=new Set(['rvou','pruvod','cestna']);
export function strety(C){const S=C.S,G_=()=>C.G,/* na vedlejším patře a na poli žádné střety nejsou */vsechny=()=>C.G.stt&&C.pl.jede()?C.G.stt.l:[],/* první patro prvního běhu je mírné celé, i když G.prvni po dvou místech přejde na 2 */prv=()=>!!C.G.prvni&&!C.G.patro,bezi=z=>z.st=='bezi',skup=z=>C.G.skup[z.i],klid=()=>{const G=C.G;return G.stav=='hra'&&!G.mz&&!G.boj&&!G.fronta?.length};
// kdo ze střetu žije a bojuje; kdo teprve čeká na svou chvíli (e.mir), se nepočítá
const ziv=z=>C.G.foes.filter(e=>!e.dead&&!e.klam&&!e.mir&&e.sk===z.i&&e.zon===z.m.id),zbyva=(z,n,t)=>ziv(z).length<=n||z.t>t,dal=(z,f)=>{z.f=f;z.t=0};
// počty: první běh nového hráče má necelou polovinu, znamení a obtížnost přidají
const poc=n=>max(1,round(n*(prv()?.5:1.8*min(1.6,C.G.ob.n*C.G.mn.n)))),/* dva z deseti nafouklí: donutí ustoupit i toho, kdo jen stojí a střílí */horda=z=>!prv()&&R()<.13?'nafouk':vaha(z.m.tm.h),/* těžší druh podle tématu patra; zvoníci by se překřikovali a řezník stačí jeden */tezky=z=>{const k=prv()?los(['kostra',horda(z)]):vaha(z.m.tm.t);return k=='zvonik'||k=='reznik'&&C.G.foes.some(e=>e.k==k&&!e.dead)?'kostra':k},strelec=z=>prv()?horda(z):z.m.tm.t.pavouk?'pavouk':'strel';
const volno=(x,z,r=.8)=>S.dl(x/TS|0,z/TS|0)==1&&!S.blizko(x,z).some(o=>!o.plo&&hypot(o.x-x,o.z-z)<o.r+r);
// nejbližší volné místo k bodu
const misto=(x,z,l=2.6)=>{if(volno(x,z))return[x,z];for(let i=0;i<26;i++){const a=i*2.4,q=.5+i/26*l,X=x+sin(a)*q,Z=z+cos(a)*q;if(volno(X,Z))return[X,Z]}return null};
// vůdce má výdrž násobenou už sám; kdo je těžký i bez toho (řezník), by se ve střetu umlátit nedal
const tuhy=e=>{if(prv()||e.klam)return;e.hp=e.max*=e.elit?min(1,38/E[e.k].hp):E[e.k].hp>50?1:TUH[e.mala?1:0]};
// nový nepřítel střetu. Hvězdička za jménem = vůdce (v prvním běhu obyčejný)
function novy(z,k,x,y,sn,o={}){const G=C.G,el=k.endsWith('*');if(el)k=k.slice(0,-1);if(prv()&&!E[k].mala&&z.m.dal<3&&!el)k='drobek';const q=misto(x,y);if(!q)return null;const e=C.nepr(k,q[0],q[1],sn,el&&!prv()?{elit:1,vud:1,...o}:o);Object.assign(e,{zon:z.m.id,sk:z.i,hx:e.x,hz:e.z,dx:0,dz:0,vi0:G.vi,kl:1,vzb:1,/* kdo vstal kvůli hrdinovi, ten se neplíží, rovnou vyrazí */pliT:0,roz:prv()?0:1.1});tuhy(e);skup(z).l.push(e);return e}
// vstane ze země
function vstan(z,k,x,y,sn=.75,o){const e=novy(z,k,x,y,sn,o);if(!e)return;ruch('hrob',e);C.kour(e.x,.3,e.z,5,.8,HL,4);return e}
// přijde ze strany a: část přiběhne zdálky, odkud na ni není vidět, část vyleze ze země šest kroků od hrdiny (jezdci a psi jen přibíhají); a = směr od hrdiny, bez něj odkudkoli
function prijd(z,k,a=null,o){const h=C.G.h;if(!prv()&&!/^(pes|jezdec|netopyr)/.test(k)&&R()<.5){const u=(a??R()*6.283)+(R()-.5)*.9,l=5.6+R()*2;return vstan(z,k,h.x+sin(u)*l,h.z+cos(u)*l,.55+R()*.3,o)}for(let i=0;i<70;i++){const u=a==null?R()*6.283:a+(R()-.5)*(.9+i*.04),l=15+R()*6,x=h.x+sin(u)*l,y=h.z+cos(u)*l,d=S._p?.[(y/2|0)*92+(x/2|0)];if(!(d>=0&&d<26)||!volno(x,y,1)||S.brany.some(g=>g.zam&&g.m.id==S.mist(x,y))||abs(x-h.x)<14.5&&abs(y-h.z)<11.5)continue;return novy(z,k,x,y,0,o)}const u=a??R()*6.283;return vstan(z,k,h.x+sin(u)*8,h.z+cos(u)*8,.8,o)}
// ruce ze země (stejné, jaké sahají po tom, kdo dlouho stojí) a úlomky kostí do všech stran
const ruce=(x,z)=>{if(S.dl(x/TS|0,z/TS|0)!=1)return;C.G.lah.push({typ:'ruce',x,z,t:.85,m:.85,r:1.25});ruch('hrob',{x,z})},ulomky=(x,z,n,a=R()*6.283,sir=6.283,v=8.5)=>{for(let i=0;i<n;i++)C.kul.nova('kost',{x,z,s:0},a+((i+.5)/n-.5)*sir,v,{zl:i%3==1})};
const zady=()=>C.G.h.a+PI,otres=(v=.5)=>C.otres(v);
// mohyly, ze kterých ještě někdo může vstát, seřazené podle f
const mohyly=(z,f)=>(z.moh||[]).filter(v=>!v.ud).map(v=>[f?f(v):R(),v]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);
function propad(v){v.ud=1;v.sy=(v.sy0??v.sy)*.35;v.s*=1.1}
const vMohyle=(z,v,k,sn)=>{propad(v);return vstan(z,k,v.x,v.z,sn)};
// náhlý konec těch, které držel zvon
const DR={
// ---- první boj: hostina u převržené rakve, její obyvatel vstane ----
hody:{krok(z){if(z.f==0&&zbyva(z,3,6)){dal(z,1);const o=S.blizko(z.x,z.z).find(o=>o.typ=='rakevO'&&hypot(o.x-z.x,o.z-z.z)<1);if(o)C.rozbij(o,1e3);ruch('rakev');otres(.5);vstan(z,prv()?'drobek':'kostra',z.x,z.z,.7);for(let i=0;i<poc(3);i++)vstan(z,horda(z),z.x+(i%2?2.6:-2.6),z.z+1.4-i,.9);if(!prv())vstan(z,strelec(z),z.x+los([-6,6]),z.z-3,.9)}return z.f>0}},
// ---- léčka: kdo sebere odměnu, má hroby za zády ----
hroby:{cekej(z,dw){z.nep=max(0,1-D(z,C.G.h)/8);if(z.navnada&&!C.G.body.some(b=>b.strI===z.i&&!b.pryc)&&klid()){if(!z.cas){ruch('kosti',z);otres(.3)}if((z.cas=(z.cas||0)+dw)>.9)spust(z)}},
 start(z){z.nep=0;z.zb=(z.moh.filter(v=>!v.ud).length)/z.moh.length;otres(.7);const b=zady(),h=C.G.h,l=mohyly(z,v=>abs(uh(atan2(v.x-h.x,v.z-h.z)-b)));l.slice(0,poc(5)).forEach((v,i)=>vMohyle(z,v,i?horda(z):tezky(z),.55+R()*.3))},
 krok(z,dw){const zb=mohyly(z);/* dokud pán hrobu nevstane, sahají po zloději ruce: kdo stojí, toho chytí */if(z.f<2&&!prv()&&(z.ru=(z.ru??.5)-dw)<=0){z.ru=1.5;const h=C.G.h;ruce(h.x+h.vx*.25,h.z+h.vz*.25)}if(z.f==0&&zbyva(z,3,5)){dal(z,1);let n=poc(7);zb.forEach((v,i)=>{vMohyle(z,v,i==0||i==2?strelec(z):i<2?tezky(z):horda(z),.6+R()*.4);if(n-->0)vstan(z,horda(z),v.x+1.2,v.z+.6,.9)})}
  // v hrobě uprostřed ležel ten, komu věc patřila
  else if(z.f==1&&zbyva(z,3,7)){dal(z,2);otres(.9);ruch('rakev');vstan(z,z.odm?'kostra*':'kostra',z.x,z.z,1);if(!prv())for(let i=0;i<4;i++)vstan(z,horda(z),z.x+sin(i*1.57)*2.4,z.z+cos(i*1.57)*2,1.1)}return z.f>1}},
// ---- střelci za zídkou ----
strelci:{start(z){for(const e of ziv(z))if(e.k=='strel')e.strR=2.1},
 krok(z){const G=C.G,h=G.h,l=ziv(z),s=l.filter(e=>e.strR),uv=hypot(h.x-z.x,h.z-z.z)<3.4;for(const e of s){if(uv){e.strR=0;continue}/* drží své místo a zídka je kryje, dokud na ně jde střela přes ni */const d=hypot(e.x-e.hx,e.z-e.hz);if(d>e.strR){e.x=e.hx+(e.x-e.hx)/d*e.strR;e.z=e.hz+(e.z-e.hz)/d*e.strR}for(let i=1;i<9;i++)if(S.dl((h.x+(e.x-h.x)*i/9)/2|0,(h.z+(e.z-h.z)*i/9)/2|0)==9){e.kryt=G.t+.12;break}}
  if(z.f==0&&(s.length<3&&z.t>1||z.t>6||uv)){dal(z,1);ruch('vyti',h);const a=atan2(h.x-z.x,h.z-z.z);for(let i=0;i<poc(7);i++)prijd(z,i<2&&!prv()?'pes':horda(z),a)}return z.f>0}},
// ---- zvoník budí hroby ----
zvonar:{start(z){z.zv_=ziv(z).find(e=>e.k=='zvonik');if(z.zv_)z.zv_.strR=1.6;z.zt=.9;z.vst=0},
 krok(z,dw){const G=C.G,h=G.h,e=z.zv_;if(e&&!e.dead){const d=hypot(e.x-e.hx,e.z-e.hz);if(d>1.6&&!e.le){e.x=e.hx+(e.x-e.hx)/d*1.6;e.z=e.hz+(e.z-e.hz)/d*1.6}
   const l=mohyly(z,v=>abs(D(v,h)-4.5));if(!l.length||z.vst>=18)return true;if(!['omr','odd'].includes(e.st)&&!(e.zm>0)&&!e.le&&(z.zt-=dw)<=0){z.zt=4;if(ziv(z).length<13){e.kyv=1.5;ruch('zvonek',e);otres(.4);for(const v of l.slice(0,poc(4))){v.zvan=(v.zvan||0)+1;z.vst++;C.fx({k:'blesk',x:e.x,z:e.z,x2:v.x,z2:v.z,t:.28,m:.28,c:'#ffd9a0'});if(v.zvan>2)propad(v);const f=vstan(z,z.vst%4==0?tezky(z):horda(z),v.x,v.z,.75);if(f)f.zvS=1}}}return false}
  /* zvon umlkl: kdo na něm visel, padá */if(z.f==0){dal(z,1);ruch('umir');otres(.8);z.pa=ziv(z).filter(f=>f.zvS&&!f.elit)}for(const f of z.pa)if(!f.dead&&!f.pdS&&z.t>.25+(f.f0||0)*.7){f.pdS=1;f.sn=0;C.smrt(f,R()*6.283,{past:1})}return true}},
// ---- obléhání zřícené kaple ----
oblehani:{cekej(z){const h=C.G.h;if(!C.G.boj&&klid()&&hypot(h.x-z.x,h.z-z.z)<3.3)spust(z)},start(z){z.sk_=0;z.pr=.7;otres(.5);ruch('rakev')},
 krok(z,dw){const n=prv()?3:4;if(z.sk_>=n)return true;if(z.pr>0){/* odkud přijdou, se pozná předem: z průchodu se valí prach a hlína */const v=z.vch[z.sk_%z.vch.length];if(!C.sim&&R()<dw*16)C.kour(v[0]+(v[2]-v[0])*R()*.6,.3,v[1]+(v[3]-v[1])*R()*.6,2,.8,HL,3);if((z.pr-=dw)>0)return false;const i=z.sk_++,l=i==n-1?[z.odm?'kostra*':'kostra',tezky(z),horda(z),horda(z)]:i%2?[tezky(z),horda(z),horda(z),horda(z)]:[horda(z),horda(z),horda(z),strelec(z)];for(const k of l.slice(0,max(2,poc(l.length))))vstan(z,k,v[0]+(R()-.5)*2.6,v[1]+(R()-.5)*2.6,.55+R()*.35);dal(z,i+1);return false}
  if(zbyva(z,1,6)){z.pr=1;ruch('hrob',{x:z.vch[z.sk_%z.vch.length][0],z:z.vch[z.sk_%z.vch.length][1]})}return false}},
// ---- dvě smečky v rvačce ----
smecky:{cekej(z,dw){const h=C.G.h,g=skup(z);if(!g.l.length)return;if(D(z,h)>25)return;const A=g.l.filter(e=>e.stA),B=g.l.filter(e=>!e.stA);for(const e of g.l){e.bl-=dw;e.f+=dw*13*max(.15,e.run);e.t-=dw;const c=(e.stA?B:A).slice().sort((p,q)=>D(p,e)-D(q,e))[0];if(!c){e.st='jde';e.run*=1-min(1,dw*6);e.vx=e.vz=0;continue}const a=atan2(c.x-e.x,c.z-e.z),d=D(c,e);e.a+=uh(a-e.a)*min(1,dw*9);let v=0,b=a;
   if(e.st=='nap'){if(e.t<=0){e.st='utok';e.t=.2;e.zas=0}}else if(e.st=='utok'){v=9;if(!e.zas&&d<1.5){e.zas=1;c.hp-=c.max*.11;c.bl=.07;if(!C.sim)C.jiskry(c.x,1,c.z,5,S.S.krev,9,a,.7);ruch('zasah',c);if(c.hp<=0)padl_(z,c,a)}if(e.t<=0){e.st='jde';e.t=.9+R()*1.3}}
   else if(d>1.9){v=e.v*.7}else{b=a+PI/2*e.sm;v=e.v*.3;if(e.t<=0){e.st='nap';e.ut={pes:'skok',kostra:'bod'}[e.k]||'kous';e.t=e.nt=.45;e.zl=0}}
   e.vx=sin(b)*v;e.vz=cos(b)*v;e.run+=(min(1,v/4)-e.run)*min(1,dw*8);e.x+=e.vx*dw;e.z+=e.vz*dw;for(const f of g.l)if(f!=e&&D(f,e)<e.r+f.r+.2){const q=atan2(e.x-f.x,e.z-f.z);e.x+=sin(q)*dw*2;e.z+=cos(q)*dw*2}S.srazka(e,min(.95,e.r*1.3),0,1)}
  if(C.G.stav=='hra'&&!(h.skryt>0)&&g.l.some(e=>D(e,h)<6.2&&S.vidi(e.x,e.z,h.x,h.z)))C.pl.vzbud(g)},
 start(z){const l=ziv(z);for(const e of l){e.st='jde';e.t=.3+R()*.6}z.vit=l.filter(e=>e.stA).length>=l.filter(e=>!e.stA).length},
 krok(z){if(z.f==0&&zbyva(z,4,6)){dal(z,1);const a=R()*6.283;ruch(z.vit?'vyti':'kosti',C.G.h);prijd(z,prv()?(z.vit?'pes':'kostra'):z.vit?'pes*':'kostra*',a);for(let i=0;i<poc(8);i++)prijd(z,z.vit?(i%2&&!prv()?'pes':'krysa'):prv()?'drobek':(i==1||i==4||i==7?'strel':i%2?'kostra':'drobek'),a+PI*(i%2))}return z.f>0}},
// ---- loutky: padlý zase vstane, dokud ho hrdina nepohřbí ----
loutky:{start(z){z.vst=z.poh=0;for(const e of ziv(z))if(!e.mala)e.nitS=1;for(let i=0;i<poc(5);i++)vstan(z,horda(z),z.x+sin(i*2.1)*4,z.z+cos(i*2.1)*4,.9)},
 krok(z){if(z.f==0&&z.poh>1){dal(z,1);ruch('nit');for(const e of ziv(z)){e.v*=1.15;if(!C.sim)C.kour(e.x,1.2,e.z,4,.5,HL,3)}for(let i=0;i<poc(6);i++)vstan(z,i==0||i==3?strelec(z):horda(z),z.x+sin(i*1.05+1)*4.4,z.z+cos(i*1.05+1)*4.4,.8)}return!C.G.mrt?.some(c=>!c.pryc&&c.strI===z.i)}},
// ---- lov: psi přibíhají z různých stran, nakonec jejich lovec ----
hon:{cekej(z){if(!C.G.boj&&klid()&&D(z,C.G.h)<7.5)spust(z)},start(z){z.ua=R()*6.283;ruch('vyti');for(let i=0;i<poc(3);i++)prijd(z,'pes',z.ua+i*PI*.6)},
 krok(z){if(z.f==0&&z.t>1.5&&zbyva(z,1,5.5)){dal(z,1);ruch('vyti');for(let i=0;i<poc(4);i++)prijd(z,i<3?'pes':'krysa',zady()+(i-1)*.7);if(!prv())prijd(z,'strel',z.ua)}else if(z.f==1&&z.t>1.5&&zbyva(z,1,7)){dal(z,2);ruch('vyti');otres(.3);prijd(z,z.odm?'strel*':'strel',zady());for(let i=0;i<poc(4);i++)prijd(z,i<2?'pes':'krysa',zady()+(i%2?1:-1)*1.3)}return z.f>1}},
// ---- otevřené hroby: zavře je jen lopata ----
jamy:{cekej(z){if(D(z,C.G.h)<5.5&&klid())C.pl.vzbud(skup(z))},start(z){z.tj=.3},
 krok(z,dw){const G=C.G;z.tj-=dw;let zive=0;z.jamy.forEach((q,i)=>{const j=G.jamy.find(j=>hypot(j.x-q[0],j.z-q[1])<.6);if(!j)return;j.cykS=j.cykS||0;if(j.p.length){zive++;j.poS=G.t;return}if(j.cykS>=(prv()?2:4))return;zive++;if(z.tj>0||G.t-(j.poS??-9)<3.2)return;z.tj=1.1;j.cykS++;if((z.cy=(z.cy||0)+1)%3==0)vstan(z,z.cy==3&&!prv()?strelec(z):prv()?horda(z):'nafouk',z.x,z.z,.9);const n=G.foes.length;C.jam.vylez(j,poc(3));for(const e of G.foes.slice(n)){Object.assign(e,{zon:z.m.id,sk:z.i,hx:j.x,hz:j.z+1.8,dx:0,dz:0,vi0:G.vi,kl:1,vzb:1});skup(z).l.push(e)}ruch('hrob',j)});
  if(zive)return false;if(z.f==0){if(z.t>1&&zbyva(z,2,40)){dal(z,1);otres(.8);ruch('rakev');const h=G.h,q=z.jamy.map(q=>[q[0]-1.9,q[1]+.6]).sort((a,b)=>hypot(a[0]-h.x,a[1]-h.z)-hypot(b[0]-h.x,b[1]-h.z));vstan(z,z.odm?'kostra*':tezky(z),...q[0],.9);vstan(z,tezky(z),...(q[1]||q[0]),1.1);for(let i=0;i<poc(4);i++)vstan(z,horda(z),z.x+sin(i*1.57)*3,z.z+cos(i*1.57)*3,.8)}return false}return true}},
// ---- kostnice: hromady se skládají v nepřátele ----
kostnice:{cekej(z,dw){const h=C.G.h;if(z.cas==null){if(!C.G.boj&&klid()&&abs(h.x-z.x)<9&&h.z<z.zk+10.5&&h.z>z.zk-1)z.cas=0;else return}if(!z.cas){ruch('kamen',z);otres(.5)}z.cas+=dw;z.nep=min(1,z.cas);if(!C.sim&&R()<dw*22)C.kour(z.x+(R()-.5)*11,2.5+R()*1.5,z.zk+.6,1,.6,['#b8b0a4','#8a8074'],2);if(z.cas>1.1)spust(z)},
 start(z){const G=C.G,h=G.h;zboril(z);ruch('zbor',z);ruch('kosti',z);ruch('vybuch',z);otres(1.3);C.stopni(.05);for(const v of z.stena){C.fy.zrit(v.x,v.z+.8);C.jiskry(v.x,2,v.z+1,18,'#efe6d0',13,0,1.1)}/* kosti strhnou, kdo stojí u stěny */if(h.z<z.zk+5.5&&abs(h.x-z.x)<7)h.vz+=17;
  const hp=17*mira('hp',G.vi);z.hr=mich([...z.hromady]).slice(0,poc(8)).map(([x,y],i)=>{const o={m:0,x,z:y,typ:'_',r:.8,hp,ry:R()*6,s:1,strH:1};S.ob.push(o);return{x,z:y,ob:o,t:2.2+i*1.25,m:2.2+i*1.25,st:0}});S.ob=[...S.ob];/* první se ze suti vyhrabou hned */for(let i=0;i<poc(6);i++)vstan(z,i<2?'kostra':i<4&&!prv()?'lebka':'drobek',z.x+(i-2.5)*2,z.zk+3+(i%2)*1.5,.5+i*.08);if(!prv())ulomky(z.x,z.zk+1.5,9,0,2.6,9.5);z.slo=0;z.ker=[z.x,z.z]},
 krok(z,dw){const G=C.G;for(const q of z.hr){if(q.st)continue;if(!S.ob.includes(q.ob)){q.st=2;ruch('kosti',q);continue}if((q.t-=dw)>0)continue;q.st=1;z.slo++;S.ob=S.ob.filter(o=>o!=q.ob);ruch('kosti',q);if(!prv())ulomky(q.x,q.z,5);const i=z.hr.indexOf(q);if(i%2)vstan(z,i==3&&!prv()?'strel':'kostra',q.x,q.z,.8);else for(const s of[-1,1])vstan(z,'drobek',q.x+s*.6,q.z,.7)}
  if(z.hr.some(q=>!q.st))return false;if(z.f==0){if(!zbyva(z,1,6))return false;dal(z,1);z.sb=1.5;ruch('kosti');otres(.5);return false}
  // zbytek kostí se sesype na jedno místo; čím víc hromad se stačilo složit, tím je větší
  if(z.f==1){z.sb-=dw;if(z.sb>0)return false;dal(z,2);const e=vstan(z,'kostra*',...z.ker,.9,{vud:1});if(e){e.hp=e.max*=(prv()?1.2:.85)+.1*z.slo;e.s*=1.22+.04*z.slo;e.r*=1.2;e.strV=1}otres(1);ruch('umir',e)}return true}},
// ---- pohřební průvod ----
pruvod:{cekej(z,dw){const G=C.G,h=G.h,g=skup(z);if(z.s==null){if(!(z.m.svit||z.m.vid)||hypot(h.x-z.x,h.z-z.z)>26)return;z.s=0;z.zt=0;z.zl=0}
  // kdo stojí v cestě, na toho chvíli čekají
  const p0=naCeste(z,z.s),pr=g.l[0]&&hypot(h.x-p0[0]-sin(p0[2])*1.4,h.z-p0[1]-cos(p0[2])*1.4)<1.5,sah=g.l.some(e=>e.pruA&&D(e,h)<1.15);z.zl=max(0,z.zl+(pr||sah?dw:-dw*.5));if(z.zl>1.3&&!C.pl.uzavreno()&&G.stav=='hra'){C.pl.vzbud(g);return}const v=pr?0:1.75;z.s+=v*dw;if((z.zt-=dw)<=0&&!pr){z.zt=3.4;if(hypot(h.x-p0[0],h.z-p0[1])<24)ruch('zvonecek2',{x:p0[0],z:p0[1]})}
  let zb=0;g.l.forEach((e,i)=>{const r=i?1+((i-1)>>1):0,s=z.s-r*1.55-(i>4?1.3:0);const byl=e.pruA;e.pruA=s>0&&s<z.dl;if(s<z.dl)zb++;if(byl!=e.pruA&&(byl||e.pruA)){/* na začátku cesty vstane, na konci ulehne */if(e.pruA)G.spi.push(e);else G.spi=G.spi.filter(q=>q!=e);if(!C.sim)C.kour(e.x,.3,e.z,5,.9,HL,3)}const q=naCeste(z,max(0,min(z.dl,s))),b=i?(i%2?.78:-.78):0;e.x=q[0]+cos(q[2])*b;e.z=q[1]-sin(q[2])*b;e.a=q[2];e.vx=sin(q[2])*v;e.vz=cos(q[2])*v;e.run+=((v?.42:0)-e.run)*min(1,dw*6);e.f+=dw*13*max(.15,e.run)*.8;e.bl-=dw});
  z.kon=naCeste(z,z.dl);if(!zb)prosel(z)},
 start(z){const g=skup(z),q=naCeste(z,z.s-3.2),pryc=new Set(g.l.filter(e=>!e.pruA));/* bojují jen ti, kdo jsou právě na cestě */g.l=g.l.filter(e=>!pryc.has(e));C.G.foes=C.G.foes.filter(e=>!pryc.has(e));for(const e of g.l){e.hx=e.x;e.hz=e.z}z.rk=q;ruch('rakev');otres(.8)},
 krok(z){if(z.f==0&&zbyva(z,4,8)){dal(z,1);ruch('rakev');ruch('umir');otres(1);z.otv=1;const e=vstan(z,'kostra*',z.rk[0],z.rk[1],.9,{vud:1});if(e)e.hp=e.max*=1.15;if(!prv())vstan(z,tezky(z),z.rk[0]+1.8,z.rk[1]+1,1.1)}return z.f>0}},
// ---- poslední jízda ----
jezdec:{cekej(z,dw){const G=C.G,h=G.h,d=D(z,h);if(d>24||!(z.m.svit||z.m.vid))return;/* dřív, než k němu hrdina dojde, ho uvidí přejet v dálce */if(z.jz)cval(z,dw,0);else if((z.pt=(z.pt??.4)-dw)<=0&&d>8){z.pt=6;const a=R()*6.283;draha(z,z.x,z.z,a,.3)}if(d<6&&klid()){if(z.jz)odjel(z);spust(z)}},
 start(z){z.n=0;z.pt=.9;otres(.5);for(let i=0;i<poc(6);i++)vstan(z,i<2?tezky(z):horda(z),z.x+sin(i*1.05)*5,z.z+cos(i*1.05)*5,.7+R()*.3)},
 krok(z,dw){const h=C.G.h;if(z.jz){cval(z,dw,1);if(!z.jz){z.n++;z.pt=2.2;if(z.n==2||z.n==4)for(let i=0;i<poc(5);i++)vstan(z,i<1?strelec(z):i<2?tezky(z):horda(z),z.x+sin(i*1.25+z.n)*5,z.z+cos(i*1.25+z.n)*5,.7+R()*.3)}return false}
  if(z.n>=5){if(z.f==0){dal(z,1);ruch('boss');otres(1);prijd(z,'jezdec',null)}return true}
  if((z.pt-=dw)>0)return false;/* nejdelší volný směr přes hrdinu: dráhu hlásí pruh na zemi */let b=0,q=-1;for(let i=0;i<8;i++){const a=i*PI/4+R()*.5,l=delka(h.x,h.z,a)+delka(h.x,h.z,a+PI);if(l+R()*5>q){q=l;b=a}}draha(z,h.x+h.vx*.3,h.z+h.vz*.3,b+(R()<.5?PI:0),1.35);const j=z.jz;C.G.pruhy.push({x:j.x,z:j.z,a:j.a,l:j.l,w:1.9,t:1.35,m:1.35,nab:0});return false}},
// ---- střety na cestách ----
prepad:{cekej(z){const d=D(z,C.G.h);z.nep=max(0,1-d/7)*.7;if(d<2.8&&klid())spust(z)},start(z){const h=C.G.h;otres(.5);z.nep=0;mohyly(z,v=>-D(v,h)).slice(0,poc(4)).forEach((v,i)=>vMohyle(z,v,i==1?tezky(z):horda(z),.45+R()*.25));for(let i=0;i<poc(4);i++)prijd(z,i<1?tezky(z):horda(z),zady()+(i-1.5)*.35)},
 krok(z){if(z.f==0&&zbyva(z,4,4)){dal(z,1);const a=C.G.h.a;ruch('hrob',C.G.h);for(const v of mohyly(z))vMohyle(z,v,horda(z),.5);for(let i=0;i<poc(6);i++)prijd(z,i<2?strelec(z):i<3?tezky(z):horda(z),a+(i%2?1.5:-1.5))}return z.f>0}},
hlidka:{start(z){const G=C.G,h=G.h,l=ziv(z);/* kdo na ně přijde zezadu, má chvíli, než se otočí */if(l.length&&l.every(e=>abs(uh(atan2(h.x-e.x,h.z-e.z)-(z.sm??e.a)))>1.1))for(const e of l){e.st='odd';e.t=1.1}z.tr_=l.find(e=>e.k=='kostra')||l[0]},
 cekej(z){const g=skup(z);z.sm=g.a},krok(z){if(z.f==0&&z.t>2.6){dal(z,1);const e=z.tr_;if(e&&!e.dead){ruch('vyti',e);otres(.3);const a=atan2(e.x-C.G.h.x,e.z-C.G.h.z);for(let i=0;i<poc(8);i++)prijd(z,i<2?strelec(z):i<4?tezky(z):horda(z),a+(i%2?1.3:-1.3)*(i>3?1:.6))}}return z.f>0}},
stihani:{cekej(z){const d=D(z,C.G.h);z.nep=max(0,1-d/8);if(d<3.4&&klid())spust(z)},start(z){z.nep=0;z.vl=0;z.pr=.2;ruch('kosti',z.moh[0]);otres(.4)},
 krok(z,dw){const v=z.moh[0],n=prv()?3:5;if(v.ud||z.vl>=n)return true;if((z.pr-=dw)>0||ziv(z).length>14)return false;z.pr=2.1;z.vl++;for(let i=0;i<poc(4);i++)vstan(z,'krysa',v.x+sin(i*1.6)*.9,v.z+cos(i*1.6)*.9,.3+i*.07);if(z.vl==2||z.vl==4)for(let i=0;i<poc(2);i++)prijd(z,i?strelec(z):prv()?'krysa':'pes',zady()+(i?.8:-.8));if(z.vl>=n)propad(v);return false}},
hejno:{krok(z){if(z.f==0&&zbyva(z,4,4)){dal(z,1);const a=R()*6.283;ruch('vyti',C.G.h);for(let i=0;i<poc(7);i++)prijd(z,i<2?'netopyr':i<4?tezky(z):i<5?strelec(z):horda(z),a+PI*(i%2))}return z.f>0}},
palba:{krok(z){if(z.f==0&&zbyva(z,4,5)){dal(z,1);ruch('vyti',C.G.h);for(let i=0;i<poc(6);i++)prijd(z,i<1?tezky(z):horda(z),zady()+(i-2)*.5);const h=C.G.h;[...z.lov].sort((a,b)=>hypot(b[0]-h.x,b[1]-h.z)-hypot(a[0]-h.x,a[1]-h.z)).forEach(q=>vstan(z,strelec(z),q[0],q[1],.7))}return z.f>0}},
kara:{cekej(z){if(D(z,C.G.h)<3.6&&klid())spust(z)},start(z){const k=z.ka;ruch('rakev',{x:k[0],z:k[1]});otres(.6);for(let i=0;i<poc(5);i++)vstan(z,i<2?'kostra':horda(z),k[0]+sin(i*1.26)*2.2,k[1]+cos(i*1.26)*2.2,.3+i*.16)},
 krok(z){if(z.f==0&&zbyva(z,3,5)){dal(z,1);const k=z.ka;otres(.5);ruch('kosti',{x:k[0],z:k[1]});vstan(z,strelec(z),k[0],k[1]-2,.5);for(let i=0;i<poc(6);i++)prijd(z,i<1?strelec(z):i<2?tezky(z):horda(z),zady()+(i%2?1.1:-1.1))}return z.f>0}},
vratni:{krok(z){if(z.f==0&&zbyva(z,4,5)){dal(z,1);otres(.3);for(let i=0;i<poc(7);i++)prijd(z,i<2?strelec(z):i<3?tezky(z):horda(z),zady()+(i%2?1:-1)*(.4+R()*.9))}return z.f>0}},
// ---- hlídaná otevřená rakev ----
rakev:{cekej(z){const g=skup(z);if(z.navnada&&!C.G.body.some(b=>b.strI===z.i&&!b.pryc)&&klid()&&g.l.length){z.vzal=1;C.pl.vzbud(g)}},
 start(z){z.hl=ziv(z).find(e=>e.straz);if(z.hl&&!z.vzal&&!z.rus)z.hl.mir=1},
 krok(z){const e=z.hl;if(z.f==0&&(z.vzal||z.t>1&&zbyva(z,4,6)||e&&!e.mir&&z.t>.1)){dal(z,1);if(e){e.mir=0;e.t=.6}ruch('boss');otres(.8);for(let i=0;i<poc(8);i++)vstan(z,i<2?tezky(z):i<5&&i>2?strelec(z):horda(z),z.x+sin(i*1.25)*4,z.z+cos(i*1.25)*4,.8+i*.08)}return z.f>0}},
// ---- čestná stráž před hrobkou ----
cestna:{cekej(z,dw){const h=C.G.h,g=skup(z);for(const e of g.l){e.bl-=dw;e.run=0;e.vx=e.vz=0;e.a=atan2(z.x-e.x,0)}if(C.pl.otevreno()&&!C.G.boj&&klid()&&abs(h.x-z.x)<3.2&&abs(h.z-z.z)<5.5)C.pl.vzbud(g)},
 start(z){const h=C.G.h;z.rad=ziv(z).sort((a,b)=>D(a,h)-D(b,h));const n=prv()?2:4;z.rad.forEach((e,i)=>{if(i>=n)e.mir=1});z.r=n},
 krok(z){if(z.r<z.rad.length){if(z.t>.8&&zbyva(z,2,3.2)){z.t=0;for(const e of z.rad.slice(z.r,z.r+2))if(!e.dead){e.mir=0;e.t=.35;ruch('kosti',e)}z.r+=2}return false}if(z.f==0){if(!zbyva(z,3,4))return false;dal(z,1);otres(.7);ruch('hrob');if(!prv())vstan(z,'kostra*',z.x,z.z-5,1);for(let i=0;i<poc(6);i++)vstan(z,i<2?strelec(z):i<3?tezky(z):horda(z),z.x+(i%2?1:-1)*(4+R()*2),z.z-4+i*2,.7+R()*.4)}return true}}};
// ---------- pomocné ----------
// jezdec projíždějící místem není v boji, dokud nezastaví: jede po přímce j, t = za jak dlouho vyrazí
const delka=(x,z,a)=>{let l=0;while(l<15&&!S.pev(x+sin(a)*(l+1),z+cos(a)*(l+1))&&S.dl((x+sin(a)*(l+1))/2|0,(z+cos(a)*(l+1))/2|0)!=8)l+=.6;return l};
function draha(z,x,y,a,t){const b=delka(x,y,a+PI),l=b+delka(x,y,a);z.jz={x:x-sin(a)*b,z:y-cos(a)*b,a,l,t,s:0,oh:0};ruch('vozik',z.jz)}
function odjel(z){const e=z.kun;if(e)C.G.spi=C.G.spi.filter(q=>q!=e);z.kun=null;z.jz=null}
function cval(z,dw,boj){const G=C.G,j=z.jz;if((j.t-=dw)>0)return;let e=z.kun;if(!e){e=z.kun=C.nepr('jezdec',j.x,j.z,0,{});G.foes=G.foes.filter(q=>q!=e);Object.assign(e,{sk:z.i,zon:z.m.id,a:j.a,st:'beh',t:9,hp:1e6,max:1e6});G.spi.push(e);ruch('boss',e)}
 j.s+=27*dw;e.x=j.x+sin(j.a)*j.s;e.z=j.z+cos(j.a)*j.s;e.a=j.a;e.vx=sin(j.a)*27;e.vz=cos(j.a)*27;e.run=1;e.f+=dw*14;e.st='beh';if(boj){if((j.oh-=dw)<=0){j.oh=.1;G.zle.push({x:e.x,z:e.z,t:1.7})}for(const f of G.foes)if(!f.dead&&!(f.sn>0)&&!f.jam&&D(f,e)<1.5+f.r&&f.koN!==z.n){f.koN=z.n;C.zran(f,11*mira('hp',G.vi),j.a,14,{past:1})}}if(j.s>=j.l){if(!C.sim)C.kour(e.x,1,e.z,12,.9,['#3a2a24','#1e1a18'],6);odjel(z)}}
function padl_(z,e,a){const G=C.G,g=skup(z);e.dead=1;e.hp=0;g.l=g.l.filter(q=>q!=e);G.spi=G.spi.filter(q=>q!=e);if(!C.sim)C.umri(e,a,{});ruch('kosti',e)}
// bod na cestě průvodu ve vzdálenosti s: [x, z, směr]
function naCeste(z,s){const c=z.cesta;let i=0;for(;i<c.length-2;i++){const l=hypot(c[i+1][0]-c[i][0],c[i+1][1]-c[i][1]);if(s<=l)break;s-=l}const[a,b]=c[i],[d,e]=c[i+1],l=hypot(d-a,e-b)||1,u=max(0,min(1,s/l));return[a+(d-a)*u,b+(e-b)*u,atan2(d-a,e-b)]}
// průvod došel a hrdina ho nechal být: na konci cesty po něm zůstane svíce a malá odměna
function prosel(z){const G=C.G,g=skup(z),s=new Set(g.l);G.spi=G.spi.filter(e=>!s.has(e));g.l=[];g.st='hotovo';z.st='hotovo';const b=C.kob.polozky(G.mist[max(0,S.mist(z.kon[0],z.kon[1]))]);b('odmena',{odm:'bod',x:z.kon[0],z:z.kon[1],s:G.patro+'.pr'});ruch('zvonek',{x:z.kon[0],z:z.kon[1]});C.pl.hotovoZ(z.m)}
function zboril(z){for(const v of z.stena){v.vrak=1;S.ob=S.ob.filter(o=>o.st!=v)}}
function spust(z){const G=C.G,g=skup(z);if(z.st!='ceka'||C.pl.uzavreno()||!g)return;if(g.l.length){C.pl.vzbud(g);return}g.st='bdi';if(!G.akt.includes(z.m))C.pl.zacniZ(z.m);vzbuzen(g)}
// ---------- rozhraní pro planHra.js ----------
const zSk=g=>g?.str!=null?vsechny()[g.str]:null;
function vzbuzen(g){const z=zSk(g);if(!z||z.st!='ceka')return;z.st='bezi';if(!z.zac){z.zac=1;dal(z,0);if(z.odm)g.vud=1;/* ve střetu jich padne víc než v houfu, zkušeností a mincí za patro má zůstat stejně: korist (vlny.js) začne ubírat dřív */if(!prv()&&C.G.V)C.G.V.ko=max(C.G.V.ko||0,.9*(18+5.5*C.G.vi));DR[z.d].start?.(z)}else z.t=0}
function osad(){const G=C.G,P=S.plan;G.stt=null;if(!P?.strety)return;G.stt={l:P.strety.map(s=>({...s,st:'ceka',f:0,t:0})),get ted(){return this.l.find(bezi)?.d}};(G.sttD||(G.sttD=[]))[G.patro%3]=P.strety.map(s=>s.d);if(!G.zkus&&!G.obn){ul.sttM=G.sttD.flat().filter(Boolean);uloz()}
 for(const z of G.stt.l){const g=skup(z);g.l.forEach(tuhy);if(z.d=='smecky')g.l.forEach((e,i)=>{e.stA=i<z.na?1:0;e.st='jde'});if(z.d=='pruvod'){/* kdo ještě nevyšel, na patře není */const s=new Set(g.l);G.spi=G.spi.filter(e=>!s.has(e))}if(z.d=='rakev')G.body.push({typ:'odmena',odm:'relikvie',x:z.x,z:z.z,p:0,m:z.m,s:G.patro+'.rk'});if(['hroby','oblehani'].includes(z.d)||z.d=='rakev'){const b=G.body.find(b=>hypot(b.x-z.x,b.z-z.z)<1.2);if(b){b.strI=z.i;z.navnada=1}}}}
// po načtení uložené hry: co je vyčištěné, zůstane vyčištěné
function obnov(){for(const z of vsechny())if(z.m.stav=='hotovo'||(z.m.pob||'').split(',').includes(''+z.i)){z.st='hotovo';if(z.stena)zboril(z);for(const v of z.moh||[])if(!v.ud)propad(v)}}
function krok(dw){const G=C.G;if(G.stav!='hra')return;for(const z of vsechny()){if(z.st=='ceka'){if(G.skup[z.i]?.st=='klid')DR[z.d].cekej?.(z,dw)}else if(bezi(z)){z.t+=dw;z.hot=DR[z.d].krok(z,dw)}}}
// domů: kdo zrovna leze z jámy, vyskočí z ní; kdo čekal na svou chvíli, se vrátí mezi ostatní
function predUspi(m){for(const z of vsechny())if(z.m==m&&bezi(z)){for(const j of C.G.jamy){j.p=j.p.filter(e=>{if(e.sk!==z.i)return true;e.jam=null;e.sn=0;return false})}for(const e of C.G.foes)if(e.sk===z.i)e.mir=0}}
function uspan(m){for(const z of vsechny())if(z.m==m&&bezi(z)){const g=skup(z);if(z.hot&&!g.l.length)continue;z.st='ceka';g.st='klid'}}
// lopata: čerstvou mohylu udusá dřív, než z ní někdo vyleze; hromadu kostí rozhází jednou ranou
function lopata(h,uv,ds,sh){for(const z of vsechny()){if(z.moh&&z.st!='hotovo'&&D(z,h)<12)for(const v of z.moh)if(!v.ud&&!sh.has(v)&&uv(v,D(v,h)-.7,ds)){sh.add(v);/* krysí díru zahrnou až tři údery, mohylu jeden */if(z.d!='stihani'||(v.zasN=(v.zasN||0)+1)>2)propad(v);ruch('udus',v);otres(.3);C.kour(v.x,.3,v.z,8,.8,HL,4);C.zar(5)}if(z.hr&&bezi(z))for(const q of z.hr)if(!q.st&&!sh.has(q)&&uv(q,D(q,h)-.8,ds)){sh.add(q);C.rozbij(q.ob,1e4,atan2(q.x-h.x,q.z-h.z));otres(.35)}}}
// ---------- zkušební hráč ----------
// cíl v boji: obejít zídku, dojít ke zvonu, rozbít hromadu
function rada(){const G=C.G,h=G.h;for(const z of vsechny()){if(!bezi(z))continue;if(z.d=='strelci'&&ziv(z).some(e=>e.strR)){const d=hypot(h.x-z.zad[0],h.z-z.zad[1]);z.bo=z.bo&&d<7||d<2.4;return z.bo?{x:z.x,z:z.z,v:1.5}:{x:z.zad[0],z:z.zad[1],v:1.5}}if(z.d=='zvonar'&&z.zv_&&!z.zv_.dead&&D(z.zv_,h)>5)return{x:z.zv_.x,z:z.zv_.z,v:1.1};if(z.d=='kostnice'&&z.hr){const q=z.hr.filter(q=>!q.st).sort((a,b)=>D(a,h)-D(b,h))[0];if(q&&D(q,h)<9)return{x:q.x,z:q.z,v:1.2,hr:q}}if(z.d=='oblehani'&&!z.hot&&D(z,h)>4)return{x:z.x,z:z.z,v:.8}}return null}
// cíle v klidu: [{x,z,z_}] situace, které na hrdinu čekají a nestojí v nich nikdo, za kým by šel
function cile(){const G=C.G,l=[];for(const z of vsechny()){if(z.st!='ceka')continue;if(['hon','oblehani','prepad','stihani','kara'].includes(z.d))l.push({x:z.x,z:z.z});else if(z.d=='kostnice')l.push({x:z.x,z:z.zk+5});else if(z.d=='pruvod'&&z.s>6&&(z.bu??(z.bu=R()<.55))&&G.h.hp>G.h.mhp*.6){const q=naCeste(z,min(z.dl,z.s+1.2));l.push({x:q[0],z:q[1]})}}return l}
const neciheho=g=>{const z=zSk(g);return!!z&&(z.d=='pruvod'||z.d=='cestna'&&!C.pl.otevreno())};
// ---------- kdo na patře ovlivní generátor ----------
S.nechciStr=()=>{const G=C.G;if(!G)return[];G.sttH??=G.den||G.semZ?[]:[...(ul.sttM||[])];return G.sttH};S.pevnyStr=()=>globalThis.STR_||null;
const OB=stretyObraz(C,{naCeste,bezi});
C.stt={osad,obnov,krok,vzbuzen,predUspi,uspan,lopata,rada,cile,nech:neciheho,kresli:OB.kresli,
 drzi:m=>vsechny().some(z=>z.m==m&&bezi(z)&&!z.hot),
 // jiný střet se hlukem nebudí, dokud jeden běží; průvod a stráž si hluku nevšímají
 hluchy:g=>{const z=zSk(g);return!!z&&(neciheho(g)||z.d=='cestna'||vsechny().some(q=>q!=z&&bezi(q)))},
 konec:g=>{const z=zSk(g);if(z){z.st='hotovo';g.l=[]}},bezi:()=>vsechny().find(bezi)||null};
// háčky: loutku na provázku jde jen pohřbít
return{zabiti(e){if(!e.nitS)return;const G=C.G,c=G.mrt?.at(-1),z=G.stt?.l[e.sk];if(z&&c&&c.x==e.x&&c.z==e.z&&c.k==e.k){c.strI=z.i;c.t=c.m=min(c.t,4.6)}},
 vstane(c){if(c.strI==null)return false;const z=C.G.stt?.l[c.strI];if(!z||!bezi(z)||z.vst>=12)return true;z.vst++;const e=vstan(z,c.k,c.x,c.z,.7);if(e){e.nitS=1;e.hp=e.max*=.7}return true},
 pohrbeno(n,c){if(c?.strI!=null){const z=C.G.stt?.l[c.strI];if(z)z.poh=(z.poh||0)+1}}}}
