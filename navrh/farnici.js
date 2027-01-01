// Obyvatelé nových kusů farnosti a jejich bossové: modely po dílech, míry, postoje a vlastní kreslení (ruce loutkářky, zvon, shromáždění). Pravidla jsou ve farniciAI.js.
import{T,kost}from'./jadro.js';import{MIRY,ik,pruz,cl,hl,mix}from'./kostra.js';
import{lebka,celist,latka,pruhL,kst,predl,prsty,pest,chod,kos,panev,vl,rukav,noha,bota}from'./postavy.js';
const{sin,cos,PI,abs,max,min,sqrt,hypot,atan2,exp}=Math,T2=2*PI,SV=[-1,1],KO='#e6dac0',KS='#c0ac86',CE='#0a090b',ZE='#4a4b52',BR='#9a7440',MO='#b0823c';
const kruh=(n,f)=>{for(let i=0;i<n;i++)f(i*T2/n,i)},M=(n,o)=>MIRY[n]={...MIRY.lid,...MIRY[n],...o},E=x=>x<=0?0:x>=1?1:1-(1-x)**3,seed=e=>e.sd??(e.sd=Math.random()*20);
let sm=17;const R=()=>(sm=(sm*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v;
const kabat=(k,c,p,z=.72,d=16)=>{k.mat('latka');vl(k,c,p,[1,1,z],0,0,d)};
export const miryF=()=>{
M('rybar',{s1:.5,s2:.49,a1:.31,a2:.29,ry:.38,rm:.19,kr:.47,L:1.4,ram:.3,sw:.015,hop:.4});
M('plavec',{s1:.44,s2:.43,a1:.37,a2:.36,ry:.35,rm:.19,kr:.45,kz:.06,L:1.5,ram:.8});
M('solna',{kr:.47,ry:.37,rm:.16,a1:.3,a2:.28,ram:0,sw:0,hop:0,sy:.02});
M('havir',{s1:.38,s2:.37,ky:.13,st:.17,a1:.32,a2:.3,ry:.38,rm:.25,kr:.44,kz:.1,L:1.15,sw:.05,hop:1.1});
M('topic',{s1:.4,s2:.39,ky:.15,st:.2,ko:.09,tr:.16,a1:.36,a2:.33,ry:.42,rm:.34,kr:.5,kz:.08,L:1.2,sw:.06,hop:1,ram:.3});
M('odlitek',{s1:.46,s2:.45,a1:.33,a2:.32,ry:.38,rm:.25,kr:.48,L:1.5,ram:.7});
M('potap',{s1:.38,s2:.37,ky:.16,st:.21,ko:.11,tr:.17,a1:.35,a2:.33,ry:.42,rm:.34,kr:.55,L:1.0,sw:.07,hop:1.2,ram:.35,kol:.5});
M('zenich',{s1:.52,s2:.51,a1:.33,a2:.31,ry:.39,rm:.18,kr:.49,L:1.55,ram:.35,sw:.01,hop:.4});
M('nevesta',{kr:.5,ry:.37,rm:.16,a1:.32,a2:.3,ram:.1,sw:0,hop:.2,sy:.02});
M('mernik',{ko:.42,s1:.6,s2:.6,a1:.38,a2:.36,ry:.42,rm:.2,kr:.5,tr:.12,L:1.6,ram:.25,sw:0,hop:0})};
export const POCF={rybar:12,plavec:16,solna:12,havir:14,topic:10,odlitek:14,potap:2,zenich:2,nevesta:2,mernik:2,ruka:2,marg:2,sbor:1,ptak:4},NASF={noh:4,prst:15,clen:16,cleb:16,cled:12,trnoz:3};
// ---------- modely ----------
const ruka1=(k,c,v=1)=>{k.mat('kuze');pest(k,c,v)};
export const FNV={
// Rybář: nepromokavý klobouk, plášť, koš na zádech a prut delší než dva muži
rybar:{cele:1,
 ram(k){k.mat('latka');rukav(k,'#466a5a',.31,.068,.055)},pre(k){k.mat('latka');rukav(k,'#3c5a4e',.25,.058,.064)},ste(k){k.mat('kuze');noha(k,'#33463c',.5,.08,.062)},hol(k){k.mat('kuze');noha(k,'#2c3c34',.49,.066,.07)},bot:k=>bota(k,'#22302a',1.05),
 // prut: míří dolů po -Y, špička se ohýbá
 zbr(k){k.mat('drevo');k.h('#7a5a38',[[0,.45,0],[0,-.6,0],[0,-1.4,-.02],[0,-2.1,-.12],[0,-2.55,-.3]],.02,.005,0,0,14,5);k.mat('latka').c('#2a2018',.024,.024,.3,[0,.08,0],0,0,0,8);k.mat('kov');k.c(BR,.045,.045,.05,[0,-.18,.05],[0,0,PI/2],.9,0,12);for(const y of[-.7,-1.3,-1.9])k.t(BR,.018,.004,[0,y,.02+(y<-1.5?-.1:0)],[PI/2,0,0],T2,.9,0,8)}},
// Plavec: vybledlý utopenec v pruhovaném trikotu, koupací čepice, paže až pod kolena
plavec:{cele:1,
 cel(){},
 },
// Solná žena: hlava otočená dozadu, chodí pozpátku. Šaty zarostlé krystaly.
solna:{cele:1,
 suk(k){k.mat('kost');const f=v=>.1+.34*sqrt(1-(1-min(1,v*1.05))**2)*(.75+.25*v);latka(k,'#f6eae6',{r:f,h:1.04,y:.08,n:24,m:7,ra:.05,rn:10,trh:.02,sz:1,dz:v=>.22*sin(min(1,v*1.6)*PI)*.6});k.mat('sklo');for(let i=0;i<17;i++){const a=R()*T2,v=.55+R()*.45,r=f(v)*1.0,h=.12+R()*.2;k.q(['#ffe6e0','#f4c8c8','#fff6f2'][i%3],[sin(a)*r,.08-1.04*v+h*.3,cos(a)*r+.08],[.035+R()*.03,h,.035+R()*.03],[cos(a)*.7,a,-sin(a)*.7],.1,.12,.25)}},
 },
// Havíř: ohnutý, přilba se svíčkou, plnovous, na zádech klec s kanárkem
havir:{cele:1,
 cel(){},
 ste(k){k.mat('latka');noha(k,'#4a4448',.38,.1,.08)},hol(k){k.mat('latka');noha(k,'#3c3639',.37,.078,.064)},bot:k=>bota(k,'#2a1c14',1.15),
 zbr(k){k.mat('drevo').h('#7a5a3c',[[0,.25,0],[0,-.3,.004],[0,-.86,0]],.022,.024,0,0,5,6);k.mat('kov');k.h('#8a8e94',[[0,-.72,.42],[0,-.84,.2],[0,-.87,0],[0,-.84,-.2],[0,-.72,-.42]],.036,.036,.85,.02,12,5);for(const s of SV)k.c('#aeb2b8',0,.036,.17,[0,-.66,s*.47],[s*.86,0,0],.9,.04,5);k.q('#5a5c62',[0,-.86,0],[.05,.05,.07],0,.8)}},
// Topič: v břiše má dvířka od pece
topic:{cele:1,
 pan(k){k.mat('kuze');vl(k,'#3a2a22',[[.18,-.14],[.24,-.03],[.23,.08],[.12,.16]],[1,1,.9],0,0,16)},
 cel(){},
 ruk(k){ruka1(k,'#3a2a22',1.45)},
 ste(k){k.mat('latka');noha(k,'#3a3236',.4,.125,.095)},hol(k){k.mat('latka');noha(k,'#332c30',.39,.095,.075)},bot:k=>bota(k,'#1e1612',1.35),
 // uhelná lopata
 zbr(k){k.mat('drevo').h('#7a5a3c',[[0,.4,0],[0,-.3,.004],[0,-.85,0]],.026,.026,0,0,5,6);k.mat('kov');k.t('#6a6c72',.06,.018,[0,.45,0],[0,PI/2,0],T2,.7,0,10);k.pl('#6a6c72',(u,v)=>{const x=(u-.5)*.42*(1-.12*v);return[x,-.85-.42*v,.05*(2*u-1)**2-.02+.05*v]},8,4,.8);k.h('#5a5c62',[[-.2,-.86,.03],[0,-.84,-.02],[.2,-.86,.03]],.016,.016,.8,0,5,4);k.mat('sklo');for(let i=0;i<7;i++)k.r(i%2?'#ff7a20':'#3a1c14',[j(.24),-1.02+j(.2),.05],.045,0,0,i%2?.9:0,0)}},
// Odlitek: nedokončená bronzová socha s licími kanály, bez tváře
odlitek:{cele:1,
 cel(){},
 },
// ---------- bossové ----------
// Potápěč: mosazná přilba s okénky, olověné závaží, hadice k hladině, kotva
potap:{cele:1,
 cel(){},
 bot(k){k.mat('kov');k.q('#5a5e64',[0,-.05,.05],[.1,.06,.2],0,.7,0,.85);k.b(MO,[0,-.02,.2],[.095,.06,.07],0,.9,0,5);k.mat('kuze').h('#33281c',[[-.1,.0,.03],[0,.05,.06],[.1,.0,.03]],.016,.016,0,0,6,3)},
 zbr(k){k.mat('kov');k.c('#5c6268',.03,.036,.95,[0,-.5,0],0,.75,0,9);k.t('#5c6268',.075,.022,[0,.04,0],0,T2,.75,0,14);k.c('#5c6268',.024,.024,.5,[0,-.1,0],[0,0,PI/2],.75,0,7);k.h('#5c6268',[[-.42,-.66,0],[-.32,-.88,0],[0,-1.02,0],[.32,-.88,0],[.42,-.66,0]],.042,.042,.75,0,14,7);for(const s of SV)k.e('#6c7278',[[0,.14],[.1,-.03],[-.1,-.03]],.05,[s*.43,-.66,-.025],[0,0,s*-.35],1,.75);k.mat('rostl');for(let i=0;i<4;i++)k.h('#3a5a40',[[j(.3),-.9,.03],[j(.4),-1.1,.05],[j(.4),-1.3,.02]],.018,.003,0,0,4,3)}},
// Ženich: cylindr, frak, tvář bílá jako talíř, hůl se šavlí
zenich:{cele:1,
 ram(k){k.mat('latka');rukav(k,'#1a1a20',.33,.056,.044)},ste(k){k.mat('latka');noha(k,'#1a1a20',.52,.066,.05)},hol(k){k.mat('latka');noha(k,'#1a1a20',.51,.05,.042)},bot:k=>bota(k,'#0e0e12',.95),
 zbr(k){k.mat('drevo').c('#1a1416',.014,.014,.2,[0,.05,0],0,0,0,7);k.mat('kov');k.b('#e0d0f0',[0,.17,0],.032,0,.9,.1,5);k.t('#c8ccd2',.03,.008,[0,-.06,0],[PI/2,0,0],T2,.9,0,10);k.h('#eef0f8',[[0,-.06,0],[0,-.5,.02],[0,-1.05,.09]],.015,.004,.95,.15,8,4)}},
// Nevěsta: šaty do zvonu, závoj až na zem, kytice
nevesta:{cele:1,
 zbr(k){k.mat('rostl');for(let i=0;i<7;i++)k.h('#4a6a4a',[[j(.02),.05,0],[j(.08),-.1,j(.08)],[j(.2),-.24,j(.16)]],.008,.004,0,0,3,3);k.mat('latka');for(let i=0;i<13;i++){const a=i*2.4,r=.03*Math.sqrt(i)*1.1;k.b(['#f8f2f4','#d8b8e0','#b890c8'][i%3],[sin(a)*r,-.27-.05*cos(r*9),cos(a)*r],[.038,.034,.038],0,0,.08,3)}for(const s of SV)k.pl('#e0d0e8',(u,v)=>[s*(.02+.05*u)+.02*sin(v*7),.02+.0-.0-.55*v,.02],2,6)}},
// Zeměměřič: trup na trojnožce, místo hlavy teodolit
mernik:{cele:1,
 pan(k){k.mat('kov');k.c(MO,.13,.15,.07,[0,-.02,0],0,.9,0,16);kruh(3,a=>k.b('#8a6428',[sin(a)*.12,-.04,cos(a)*.12],[.045,.05,.045],0,.9,0,5));k.c('#5a5c62',.05,.05,.14,[0,.06,0],0,.8,0,10)},
 suk(k){k.mat('latka');latka(k,'#4c4a58',{r:v=>.13+.19*v,h:.62,y:.1,a0:.5,a1:T2-.5,n:22,m:6,ra:.08,rn:7,trh:.06})},
 ram(k){k.mat('latka');rukav(k,'#565468',.38,.056,.044)},pre(k){k.mat('latka');rukav(k,'#565468',.32,.044,.04);k.t('#e8e4d8',.04,.012,[0,-.33,0],[PI/2,0,0],T2,0,0,10)},zbr(k){k.mat('kov');k.o(MO,[[0,-.0],[.035,.04],[.05,.12],[.03,.17],[.012,.18]],[0,-.86,0],0,1,.94,0,14);k.c('#d0a050',0,.035,.1,[0,-.91,0],[PI,0,0],.9,0,10);k.mat('latka').c('#e8e4d8',.005,.005,.7,[0,-.35,0],0,0,.1,4)}},
// Ruce loutkářky: dlaň s krajkou a tříčlánkové prsty
ruka:{cele:1,
 },
// Stará Markéta: puklý zvon v chodící dřevěné stolici
marg:{cele:1,
 srdce(k){k.mat('kov');k.h('#6c7076',[[0,0,0],[0,-.9,0]],.035,.045,.85,0,3,7);k.b('#7c8086',[0,-1.1,0],[.15,.2,.15],0,.85,0,7)},
 jho(k){k.mat('drevo');k.q('#4a3626',[0,.06,0],[1.12,.13,.14]);for(const s of SV){k.q('#5c442e',[s*1.02,-.02,0],[.12,.2,.52]);k.mat('kov');k.q(ZE,[s*.55,.06,0],[.04,.145,.155],0,.8);k.t(ZE,.13,.035,[s*1.0,.22,0],[0,PI/2,0],T2,.8,0,12);k.mat('drevo')}k.mat('kov');for(const s of SV)k.h(ZE,[[s*.13,.2,0],[s*.16,.02,.0],[s*.08,-.1,0]],.026,.026,.8,0,5,5);
  // dva listy matriky přibité na jhu
  k.mat('kost');for(const s of SV)k.pl('#e0d4b8',(u,v)=>[s*.34+(u-.5)*.2,.1-.26*v,.15+.03*v*v],3,4)},
 noh(k){k.mat('drevo');k.q('#5c442e',[0,-.5,0],[.085,.52,.085],0,0,0,1.15);k.mat('kov');k.q(ZE,[0,-.08,0],[.1,.05,.1],0,.8);k.q(ZE,[0,-.98,0],[.1,.07,.12],0,.8);for(const s of SV)k.b('#7a7c82',[s*.1,-.98,0],.022,0,.8,0,2)}},
// Shromáždění: malé postavy v nedělním, tři druhy
sbor:{cele:1,
 clen(k){k.mat('latka');latka(k,'#3a3844',{r:v=>.1+.13*v,h:.78,y:.8,n:12,m:4,ra:.07,rn:5,trh:.04,sz:.8});vl(k,'#33313c',[[.12,-.74],[.15,-.94],[.12,-1.04],[.04,-1.08]],[1,1,.75],0,0,9);k.mat('kuze').b('#cfc0ae',[0,1.17,.02],[.075,.095,.085],0,0,0,4);k.mat('latka');k.c('#22202a',.14,.14,.014,[0,1.24,.01],[.08,0,0],0,0,12);k.c('#22202a',.08,.085,.11,[0,1.3,.0],[.08,0,0],0,0,10);for(const s of SV)k.h('#33313c',[[s*.14,1.0,0],[s*.13,.82,.11],[s*.02,.84,.18]],.042,.03,0,0,4,4);k.mat('kost').c('#efe6d2',.013,.013,.12,[0,.9,.2],0,0,.1,4);k.mat('sklo').b('#ffd8a0',[0,.985,.2],[.014,.03,.014],0,0,1,2)},
 cleb(k){k.mat('latka');latka(k,'#4a4038',{r:v=>.09+.17*v,h:.8,y:.8,n:12,m:4,ra:.06,rn:6,trh:.04,sz:.85});vl(k,'#54483e',[[.1,-.74],[.13,-.92],[.1,-1.02],[.035,-1.06]],[1,1,.75],0,0,9);k.mat('kuze').b('#d4c6b4',[0,1.13,.02],[.07,.09,.08],0,0,0,4);k.mat('latka');k.o('#e4dcd0',[[.12,-.02],[.105,.04],[.09,.12],[0,.15]],[0,1.12,-.03],[-.35,0,0],[1,1,1.1],0,0,10);for(const s of SV)k.h('#54483e',[[s*.12,.97,0],[s*.12,.8,.11],[s*.02,.82,.17]],.038,.028,0,0,4,4);k.mat('kuze').q('#2a1c18',[0,.85,.19],[.05,.065,.018],[-.4,0,0])},
 cled(k){k.mat('latka');latka(k,'#5a5a6a',{r:v=>.08+.09*v,h:.5,y:.52,n:10,m:3,ra:.05,rn:4,trh:.03,sz:.85});vl(k,'#5a5a6a',[[.085,-.48],[.1,-.62],[.03,-.72]],[1,1,.8],0,0,8);k.mat('kuze').b('#dccebc',[0,.8,.01],[.075,.085,.08],0,0,0,4);k.mat('srst').b('#6a5038',[0,.84,-.015],[.08,.07,.08],0,0,0,3);k.mat('latka');for(const s of SV)k.h('#5a5a6a',[[s*.09,.65,0],[s*.13,.45,.03]],.028,.022,0,0,3,3)}}
};
// ---------- postoje ----------
const kolem=(t,s)=>.02*sin(t*2+s);
export const FPOZY={
rybar(e,q,A){const t=A.t,s=seed(e);if(q.nap){const n=E(q.nap*1.3);if(e.ut=='bidlo')return{krok:.3,po:{pan:[0,-.08*n,-.06*n],t:[-.1*n,-.8*n,0],p:[-1.2,.7*n,-.4,-1.2,-.5],l:[-.6,0,.5,-.8],np:[0,0,-.2*n]}};
  // nához: prut dozadu přes rameno, v poslední třetině švih
  const u=q.nap>.62?E((q.nap-.62)/.3):0;return{krok:.2,tv:u?420:140,tl:u?24:14,po:{pan:[0,-.02,-.1*n+.2*u],t:[-.28*n+.5*u,-.4*n+.5*u,0],p:[mix(-2.6*n,-1.25,u),.1,-.15,mix(-.9,-.15,u),mix(-.5,.1,u)],l:[-.5*n,0,.5,-.6],h:[-.1],np:[0,0,-.2*n],nl:[0,0,.2*n]}}}
 if(e.st=='navij')return{krok:.2,po:{pan:[0,-.1,-.12],n:[-.1],t:[-.22+.03*sin(t*20),.1,0],p:[-1.35,.1,-.1,-.5,.3],l:[-1.1+.25*sin(t*22),-.4,.1,-1.2],np:[0,0,.1],nl:[0,0,.25]}};
 if(q.ut)return{krok:0,tv:700,tl:34,po:{pan:[0,-.16,.2],n:[.2],t:[.3,.8,0],p:[-1.2,-.5,0,-.15,-.1],l:[.3,0,.6,-.6],np:[0,0,.35],nl:[0,0,-.3]}};
 if(q.odd||q.om)return{tv:60,tl:9,po:{t:[.3,.1,0],h:[.25],p:[-.5,0,-.3,-.5],l:[-.3,0,.3,-.5]}};
 return{po:{pan:[0,-.03+kolem(t,s),0],n:[.04],t:[.1,-.15,0],p:[-.75,.1,-.18,-1.15,-1.05+.05*sin(t*1.4+s)],l:[-.2,.1,.2,-.5],h:[.0,.15*sin(t*.6+s),0]}}},
plavec(e,q,A){const t=A.t,s=seed(e),f=A.f*T2;if(e.pon)return{y:-1.25,krok:0,bezNoh:0,po:{n:[.9],t:[.5],p:[-2.4+1.4*sin(t*7),0,-.3,-.3],l:[-2.4-1.4*sin(t*7),0,.3,-.3],h:[-.6]}};if(e.ut=='vynor'&&q.odd){const u=min(1,e.t/.9);return{y:-.2*u,krok:.2,tv:200,po:{pan:[0,.05,0],t:[-.2+.6*(1-u)],p:[-2.9*u-.4,0,-.3,-.2],l:[-2.9*u-.4,0,.3,-.2],h:[-.4*u]}}}
 // kraul po zemi: trup skoro vodorovně, ruce střídavě
 if(q.nap){const n=E(q.nap*1.3),l=e.i%2;return{krok:.2,po:{pan:[0,-.22*n,-.1*n],n:[.35*n],t:[.3*n,(l?.7:-.7)*n,0],p:l?[-.6,0,-.3,-.4]:[-3.4*n,0,-.2,-.3],l:l?[-3.4*n,0,.2,-.3]:[-.6,0,.3,-.4],h:[-.6*n],np:[0,0,-.2],nl:[0,0,.2]}}}
 if(q.ut){const l=e.i%2;return{krok:0,tv:900,tl:40,po:{pan:[0,-.45,.2],n:[.85],t:[.25,(l?-.6:.6),0],p:l?[.5,0,-.3,-.1]:[-1.5,0,0,-.05],l:l?[-1.5,0,0,-.05]:[.5,0,.3,-.1],h:[-.9],np:[0,.15,-.45],nl:[0,.05,-.3]}}}
 if(q.odd||q.om)return{tv:55,tl:9,krok:.4,po:{pan:[0,-.3,0],n:[.5],t:[.35+.06*sin(t*5),0,0],p:[-1.0,0,-.3,-.3],l:[-1.0,0,.3,-.3],h:[.1+.2*sin(t*3)],np:[0,0,-.2]}};
 return{po:{pan:[0,-.12,0],n:[.2],t:[.35,.12*sin(f),.05*sin(t*2+s)],p:[-.7-.5*sin(f)*A.w,0,-.16,-.35],l:[-.7+.5*sin(f)*A.w,0,.16,-.35],h:[-.3,.2*sin(t*1.1+s),.16*sin(t*.7+s)]}}},
solna(e,q,A){const t=A.t,z=e.vid?0:1;if(q.ut)return{bezNoh:1,krok:0,tv:900,tl:40,po:{t:[-.35],p:[1.7,0,-.3,-.2],l:[1.7,0,.3,-.2],h:[-.2]}};if(q.nap){const n=E(q.nap*1.4);return{bezNoh:1,krok:0,po:{t:[-.1*n],p:[1.1*n,0,-1.0*n,-.3],l:[1.1*n,0,1.0*n,-.3],h:[-.1]}}}
 return{bezNoh:1,krok:0,tv:e.vid?1200:200,tl:e.vid?70:16,po:e.vid?{t:[.04],p:[.35,.1,-.3,-.75],l:[.35,-.1,.3,-.75],h:[.05]}:{t:[-.12],p:[.8+.1*sin(t*9),0,-.35,-.4],l:[.8-.1*sin(t*9),0,.35,-.4],h:[-.1,0,.12*sin(t*6)]}}},
havir(e,q,A){const t=A.t,s=seed(e),b={zb:1,uP:.1,uL:-.18+.5,lok:.6};if(q.nap){const n=E(q.nap*1.2);if(e.ut=='ptak')return{...b,lFK:1,krok:.3,po:{pan:[0,-.03,0],t:[.05,.3*n,0],z:[-.15,.1,.24,-.7,.3,0],l:[-2.6*n,0,.3,-.4],h:[-.3*n]}};return{...b,krok:.2,po:{pan:[0,.05*n,-.12*n],n:[-.14*n],t:[-.4*n,0,0],z:[0,.55*n+.15,.05+.15*(1-n),-3.6*n-1.2*(1-n),0,0],h:[.25*n],np:[0,0,-.22*n],nl:[0,0,.2*n]}}}
 if(q.ut||q.odd)return{...b,krok:q.odd?.4:0,tv:q.odd?70:900,tl:q.odd?10:40,po:{pan:[0,-.22,.2],n:[.4],t:[.55,0,0],z:[0,.02,.42,-.75,0,0],h:[-.3],np:[0,0,.3],nl:[0,0,-.25]}};if(q.om)return{po:{t:[.3],h:[.3]}};
 return{...b,po:{pan:[0,-.06,0],n:[.16],t:[.3,.05,0],z:[-.12,.14,.24,-1.0,.75,-.2+.02*sin(t*2+s)],h:[-.3,.14*sin(t*.8+s),0]}}},
topic(e,q,A){const t=A.t,s=seed(e),b={zb:1,uP:-.12,uL:.34,lok:.7};if(q.nap){const n=E(q.nap*1.2),ch=q.nap>.6?.015*sin(t*48):0;if(e.ut=='met')return{...b,krok:.3,po:{pan:[0,-.1*n,-.05*n],t:[.05,-.9*n+ch,0],z:[-.2,.1,.25,-1.35,-1.1*n,.2*n],h:[0,.3*n,0],np:[0,0,-.24*n],nl:[0,0,.2*n]}};
  // nabere uhlí z vlastního břicha a rozpřáhne se
  const u=q.nap<.45?E(q.nap/.45):1,v=q.nap<.45?0:E((q.nap-.45)/.5);return{...b,krok:.2,po:{pan:[0,-.12*u+.1*v,-.05*v],n:[.12*u-.2*v],t:[.35*u-.65*v,-.2+.5*v,0],z:[-.05,mix(-.05,.1,v),mix(.4,.3,v),mix(-.5,-2.2,v),.1,0],h:[.1],np:[0,0,-.2*v],nl:[0,0,.22*v]}}}
 if(q.ut||A.vyst>0&&A.zvl=='uhli')return{...b,krok:0,tv:800,tl:38,po:e.ut=='uhli'?{pan:[0,-.12,.16],n:[.2],t:[.5,0,0],z:[0,.2,.5,-1.3,0,0],h:[-.2],np:[0,0,.25],nl:[0,0,-.25]}:{pan:[0,-.12,.12],n:[.12],t:[.2,1.0,0],z:[.15,.08,.36,-1.35,1.2,0],h:[0,-.3,0],np:[0,0,.3],nl:[0,0,-.3]}};
 if(q.odd||q.om)return{...b,tv:60,tl:9,krok:.4,po:{pan:[0,-.12,0],t:[.35+.04*sin(t*4),.2,0],z:[-.05,-.1,.4,-.4,.3,0],h:[.2]}};
 return{...b,po:{pan:[0,-.05,0],n:[.05],t:[.1+.015*sin(t*2+s),0,.03*sin(t*1.2)],z:[-.16,.02,.32,-.75,.7,0],h:[.0,.14*sin(t*.7+s),0]}}},
odlitek(e,q,A){const t=A.t,s=seed(e),f=A.f*T2;if(e.st=='tuhne'){const z=A.zt||(A.zt={p:[-1.2+Math.random(),0,-.4,-.7],l:[-.3-Math.random()*1.4,0,.5,-.6],t:[.15,(Math.random()-.5)*.8,.1]});return{krok:0,tv:900,tl:60,po:{pan:[0,-.08,0],...z,h:[.05]}}}A.zt=0;
 if(q.nap){const n=E(q.nap*1.3);return{krok:.2,po:{pan:[0,-.1*n,-.12*n],t:[-.2*n,-.6*n,0],p:[-2.4*n,-.3,-.3,-.9],l:[-.9*n,0,.4,-.7],h:[.1],np:[0,0,-.2*n],nl:[0,0,.2*n]}}}if(q.ut)return{krok:0,tv:900,tl:40,po:{pan:[0,-.2,.25],n:[.35],t:[.4,.6,0],p:[-1.2,.4,.1,-.1],l:[.4,0,.5,-.4],np:[0,0,.4],nl:[0,0,-.35]}};
 return{po:{pan:[0,-.05,0],n:[.14],t:[.2,.1*sin(f),.05*sin(t*7+s)],p:[-.6-.5*sin(f)*A.w,0,-.2,-.6+.1*sin(t*11)],l:[-.6+.5*sin(f)*A.w,0,.2,-.6-.1*sin(t*9)],h:[-.1,.1*sin(t*8+s),.1*sin(t*5)]}}},
potap(e,q,A){const t=A.t,b={bezZbrane:e.st=='toci'||e.st=='tahne'||e.st=='beh'};if(e.st=='toci')return{...b,krok:.4,oto:(e.va-e.a),tv:300,tl:20,po:{pan:[0,-.12,-.08],t:[-.25,0,0],p:[-1.45,0,.25,-.1],l:[-1.45,0,-.25,-.1],h:[.1],np:[0,0,-.12],nl:[0,0,.16]}};
 if(e.st=='sani')return{krok:.2,tv:160,po:{pan:[0,-.08,-.05],t:[-.3+.02*sin(t*50),0,0],p:[-.6,0,-1.2,-.4],l:[-.6,0,1.2,-.4],h:[-.35],np:[0,0,-.16],nl:[0,0,.16]}};if(e.st=='tahne'||e.st=='beh')return{...b,krok:e.st=='beh'?.3:0,tv:400,tl:24,po:{pan:[0,-.14,.1],n:[.25],t:[.3],p:[-1.5,.1,0,-.1],l:[-1.4,-.1,0,-.2],h:[-.3],np:[0,0,.2],nl:[0,0,-.3]}};
 if(q.nap){const n=E(q.nap*1.2);if(e.ak=='hod')return{krok:.2,po:{pan:[0,.02,-.12*n],n:[-.1*n],t:[-.3*n,-.6*n,0],p:[-2.9*n,-.1,-.3,-.7,-.4],l:[-1.2*n,0,.4,-.5],h:[.1],np:[0,0,-.2*n],nl:[0,0,.2*n]}};return{krok:.3,po:{pan:[0,-.06*n,0],t:[-.12*n,.4*n,0],p:[-.6,0,-1.0*n,-.6],l:[-1.0*n,0,.6,-.6],h:[-.1]}}}
 if(q.odd||q.om)return{tv:55,tl:9,krok:.4,po:{pan:[0,-.16,0],n:[.15],t:[.35+.05*sin(t*3),.1,.05],p:[-.4,0,-.3,-.4],l:[-.4,0,.3,-.4],h:[.3]}};
 return{po:{pan:[0,-.04,0],n:[.05],t:[.12,0,.03*sin(t*1.3)],p:[-.35,0,-.4,-.7,-.2],l:[-.25,0,.4,-.6],h:[.0,.12*sin(t*.6),0]}}},
zenich(e,q,A){const t=A.t;if(e.st=='kleci')return{krok:0,tv:90,tl:12,po:{pan:[0,-.5,0],n:[.15],t:[.35],p:[-.4,0,-.2,-.6],l:[-.9,0,.2,-1.2],h:[.45],np:[0,0,.1],nl:[0,.0,-.35]}};if(e.st=='valcik')return{krok:.7,tv:200,po:{pan:[0,.02,0],t:[-.1,0,.06*sin(t*5)],p:[-1.35,.3,-.2,-.35],l:[-1.0,-.2,.6,-.5],h:[-.05]}};if(e.st=='slib'||e.st=='pokl')return{krok:.2,po:{pan:[0,-.06,0],n:[.3],t:[.45],p:[-.3,0,-.8,-.3],l:[.2,0,.4,-1.2],h:[.1]}};
 if(q.nap){const n=E(q.nap*1.4),l=e.i%2?-1:1;return{krok:.2,po:{pan:[0,-.12*n,-.12*n],t:[-.12*n,-.8*n*l,0],p:[-1.6*n-.2,.7*n*l,-.3,-1.3+.3*n],l:[.5,0,.6,-1.0],h:[.05],np:[0,0,-.24*n],nl:[0,0,.22*n]}}}if(q.ut){const l=e.i%2?-1:1;return{krok:0,tv:950,tl:42,po:{pan:[0,-.2,.28],n:[.15],t:[.3,.95*l,0],p:[-1.4,-.8*l,0,-.05],l:[.8,0,.7,-.3],h:[-.1],np:[0,0,.45],nl:[0,0,-.45]}}}
 if(q.odd||q.om)return{tv:60,tl:9,po:{pan:[0,-.12,0],t:[.35,.2,0],p:[-.5,0,-.2,-.5],l:[-.3,0,.3,-.5],h:[.2]}};
 return{po:{pan:[0,-.01+kolem(t,0),0],t:[-.05,.25,0],p:[-.35,-.2,-.12,-.9,-.9],l:[.45,0,.25,-1.6],h:[.0,.1*sin(t*.7),.06]}}},
nevesta(e,q,A){const t=A.t;if(e.st=='kleci')return{bezNoh:1,krok:0,y:-.42,tv:90,tl:12,po:{t:[.4],p:[-1.3,.3,.3,-1.3],l:[-1.3,-.3,-.3,-1.3],h:[.5]}};if(e.st=='tanci')return{bezNoh:1,krok:.6,tv:200,po:{t:[-.12,0,-.08*sin(t*5)],p:[-1.2,.2,-.6,-.4],l:[-1.3,-.2,.3,-.4],h:[-.1],lat:[0,.4]}};if(q.nap){const n=E(q.nap*1.2);return{bezNoh:1,krok:.2,po:{t:[-.25*n,.5*n,0],p:[-2.7*n,0,-.2,-.7],l:[-.9,0,.4,-.6],h:[-.1]}}}if(A.vyst>0)return{bezNoh:1,krok:.3,tv:500,tl:26,po:{t:[.35,-.4,0],p:[-1.1,0,0,-.1],l:[.2,0,.5,-.4]}};if(q.odd||q.om)return{bezNoh:1,tv:60,tl:9,po:{t:[.3],h:[.3],p:[-.4,0,-.2,-.6],l:[-.4,0,.2,-.6]}};
 return{bezNoh:1,krok:.4,po:{t:[.02,0,.03*sin(t*1.5)],p:[-.75,.35,.1,-1.05,.6],l:[-.75,-.35,-.1,-1.05],h:[.1,.12*sin(t*.8),.08*sin(t*.5)]}}},
mernik(e,q,A){const t=A.t,b={bezNoh:1,krok:0,y:.0};if(e.st=='sviti')return{...b,oto:t*1.4%T2,tv:200,po:{t:[-.05],p:[-.4,0,-1.3,-.2],l:[-.4,0,1.3,-.2],h:[.05]}};if(e.st=='koliky')return{...b,po:{t:[.3,.3*sin(t*9),0],p:[-1.9+.9*sin(t*17),0,-.2,-.6],l:[-.6,0,.4,-.8],h:[.2]}};if(e.st=='oprava')return{...b,po:{t:[-.1],p:[-1.5,.1,0,-.05],l:[.3,0,.4,-1.3],h:[0]}};
 if(q.nap){const n=E(q.nap*1.2);return{...b,po:{t:[-.18*n,.2*n,0],p:[-2.8*n,0,-.3,-.2],l:[-.9*n,0,.7,-.6],h:[-.15*n]}}}if(q.odd||q.om)return{...b,tv:60,tl:9,po:{t:[.3,.1*sin(t*3),0],p:[-.3,0,-.3,-.4],l:[-.3,0,.3,-.4],h:[.35]}};
 return{...b,po:{pan:[0,.02*sin(t*1.8),0],t:[.06,0,0],p:[-.9,.1,-.1,-.8],l:[.1,0,.3,-.9],h:[.05,.35*sin(t*.5),0]}}}};
// ---------- vlastní kreslení ----------
const V=new T.Vector3,I=new T.Matrix4,uhl=a=>((a+PI)%T2+T2)%T2-PI;
// noha, která stojí na místě a přešlápne, když se tělo vzdálí; vrací polohu chodidla v soustavě k
const krokN=(A,k,n,ax,az,s,dt,zd)=>{const N=A.noh||(A.noh=[]),o=N[n]||(N[n]={x:null,t:1});V.set(ax,0,az).applyMatrix4(k);const wx=V.x+(A.wvx||0)*.12,wz=V.z+(A.wvz||0)*.12;if(o.x==null||hypot(o.x1-wx,o.z1-wz)>3*s){o.x=o.x1=wx;o.z=o.z1=wz;o.t=1}if(o.t>=1&&hypot(o.x1-V.x,o.z1-V.z)>.3*s&&!N.some((q,i)=>q&&i!=n&&q.t<1&&(N.length<4||(i+n)%2))){o.x=o.x1;o.z=o.z1;o.x1=wx;o.z1=wz;o.t=0}if(o.t<1&&dt>0)o.t=min(1,o.t+dt*(4.5+1.2*hypot(A.wvx||0,A.wvz||0)));const u=o.t*o.t*(3-2*o.t);I.copy(k).invert();V.set(mix(o.x,o.x1,u),0,mix(o.z,o.z1,u)).applyMatrix4(I);return[V.x,sin(PI*o.t)*zd,V.z]};
// zeměměřičova trojnožka
export function trojnozka(e,A,k,pan,dt,put,s){const P0=new T.Matrix4().copy(k).invert().multiply(pan);for(let i=0;i<3;i++){const a=i*T2/3+.5,f=krokN(A,k,i,sin(a)*.5,cos(a)*.5,s,dt,.22);V.set(sin(a)*.11,-.05,cos(a)*.11).applyMatrix4(P0);const dx=f[0]-V.x,dy=f[1]+.06-V.y,dz=f[2]-V.z,l=hypot(dx,dy,dz),m=kost(k,V.x,V.y,V.z,0,atan2(dx,dz),0);const r=kost(m,0,0,0,-PI/2+atan2(hypot(dx,dz),-dy)*1+PI/2-PI/2,0,0);r.scale(new T.Vector3(1,l/1.1,1));put('trnoz',r)}}
export const FZVL={
loutk(e,q,A,k,dt,put,mrt){ruce(e,A,k,dt,put,1,mrt)},loutl(e,q,A,k,dt,put,mrt){ruce(e,A,k,dt,put,-1,mrt)},
marg(e,q,A,k,dt,put,mrt){const t=A.t,s=e.s*1,sk=e.st=='skok'||mrt,po=q.nap?{n:[-.1*q.nap],pan:[0,-.12*q.nap,0]}:q.odd?{n:[.12]}:q.om?{n:[.1*sin(t*3),0,.12*sin(t*2.3)],pan:[0,-.1,0]}:{};pruz(A,po,dt,90,10);const x=A.x,b=kost(k,0,1.95+x[1]-(mrt?.6*mrt:0),0,x[3]+(e.st=='beh'?t*0:0),0,x[5]+.05*sin(A.f*T2)*A.w);put('jho',b);const kv=(e.kyv||0)*sin(t*8.5)*.55+(e.st=='beh'?.5*sin(t*11):0)-(A.az||0)*.004;put('zvon',kost(b,0,-.05,0,kv,0,x[5]*-.5));if(!(e.bezS>e.gt))put('srdce',kost(b,0,-.1,0,-kv*.7,0,0));
 for(let i=0;i<4;i++){const sx=i%2?-1:1,sz=i<2?1:-1,f=sk?[sx*1.15,.25,sz*.85]:krokN(A,k,i,sx*1.28,sz*.95,s,dt,.3);const h=[sx*1.02,1.85+x[1]-(mrt?.6*mrt:0),sz*.42],dx=f[0]-h[0],dy=f[1]+.05-h[1],dz=f[2]-h[2],l=hypot(dx,dy,dz);const m=kost(kost(k,h[0],h[1],h[2],0,atan2(dx,dz),0),0,0,0,-atan2(hypot(dx,dz),-dy),0,0);m.scale(V.set(1,l/1.04,1));put('noh',m)}},
sbor(e,q,A,k,dt,put,mrt){const t=A.t,N=41,L=A.cl||(A.cl=Array.from({length:N},(_,i)=>({x:e.x+(Math.random()-.5)*4,z:e.z+(Math.random()-.5)*4,a:e.a,f:Math.random()*6,d:i%5==4?2:i%2,s:.9+Math.random()*.25,ox:(Math.random()-.5),oz:(Math.random()-.5)}))),zivi=mrt?N:Math.max(3,Math.ceil(N*min(1,e.hp/e.max*1.02))),S=e.s*1.33,sa=sin(e.a),ca=cos(e.a);
 for(let i=0;i<N;i++){const c=L[i];let x,z,a=e.a,v=7;const u=i/Math.max(1,zivi);if(i>=zivi){c.m=(c.m||0)+dt*2.2;if(c.m>1)continue}else c.m=0;
  if(e.st=='prsten'&&e.pr){const m=e.mz+min(1.2,2/e.pr)+u*(T2-2*min(1.2,2/e.pr)),r=e.pr+(i%2?.28:-.28);x=e.cx+sin(m)*r;z=e.cz+cos(m)*r;a=m+PI;v=14}
  else if(e.st=='kriz'){const w=e.va+(i%2)*PI/2,l=((i>>1)/(zivi/2)-.5)*17+(i%2?.3:0);x=e.x+sin(w)*l;z=e.z+cos(w)*l;a=w+PI/2;v=13}
  else if(e.sk=='beran'||e.st=='beh'){const r=Math.floor((sqrt(8*i+1)-1)/2),p=i-r*(r+1)/2-r/2,l=1.7-r*.52,b=p*.56;x=e.x+sa*l+ca*b;z=e.z+ca*l-sa*b;v=22}
  else if(e.sk=='zpev'){const r=i/14|0,p=(i%14-6.5)*.62;x=e.x+ca*p-sa*r*.6;z=e.z-sa*p-ca*r*.6;v=6}
  else{const g=i*2.4,l=.42*sqrt(i);x=e.x+sin(g)*l+c.ox*.3;z=e.z+cos(g)*l+c.oz*.3}
  const px=c.x,pz=c.z,kk=1-exp(-dt*v);c.x+=(x-c.x)*kk;c.z+=(z-c.z)*kk;const w=dt>0?min(1,hypot(c.x-px,c.z-pz)/dt/3):0;c.w=(c.w||0)+(w-(c.w||0))*min(1,dt*10);c.a+=uhl(a-c.a)*min(1,dt*9);const nk=q.nap?.12*sin(t*26+i):0,m=kost(null,c.x,abs(sin(t*9+c.f))*.09*c.w-(c.m||0)*1.3-(e.sn>0?(e.sn/e.sn0)*1.4:0),c.z,.12*c.w+nk*q.nap+(c.m||0)*1.2,c.a,.07*sin(t*9+c.f)*c.w,S*c.s);put(['clen','cleb','cled'][c.d],m)}}
};
// jedna ruka loutkářky; w = pravá 1, levá -1
function ruce(e,A,k,dt,put,w,mrt){const t=A.t,s=seed(e),dl=e.st=='dlan',lz=e.st=='lezi',sm=e.st=='smet',H=k,st=e.st=='struny',c=lz||dl&&(e.y||0)<1?0:dl?-.25:sm?.35:st?.9:.55;A.kr=(A.kr??.5)+(c-(A.kr??.5))*min(1,dt*9);A.nk=(A.nk||0)+((lz?0:dl?.25:sm?-.5:-.5)-(A.nk||0))*min(1,dt*8);const b=kost(H,0,.18+(mrt?-.2*mrt:0),0,A.nk*-.8+.04*sin(t*1.3+s),PI*0,w*(sm?.9:.06)*1+.05*sin(t*1.1+s),1);put('dlan',b);
 for(let i=0;i<5;i++){const p=i==4,x=p?w*-.33:(-.24+i*.16)*1,z=p?.02:.4,q=A.kr+(st?.5*max(0,sin(t*6+i*1.3+w)):.14*sin(t*2.1+i*1.1+s))*(lz?.2:1)+(p?.1:0);let m=kost(b,x,p?-.02:.05,z,q*.5+.1,p?w*-.95:(i-1.5)*.14*(1-.5*A.kr),0,p?.92:[.9,1.02,1.06,.98][w>0?3-i:i]);put('prst',m);m=kost(m,0,0,.32,q*.95,0,0,.94);put('prst',m);m=kost(m,0,0,.32,q*.7,0,0,.94);put('konec',m)}}
