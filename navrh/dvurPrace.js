// Dvůr při práci: kovář u brusu, slepá jeptiška se šitím, obchodník s mincemi a alchymista u kotle. Modely po dílech, pracovní smyčka a háček pro hotové modely s kostrou (modely/dvur_<kdo>.glb).
// Smyčka má vždy tři části: práce v rytmu, přerušení (podívá se, odfoukne prach, přepočítá to znovu) a návrat. Když je hrdina blízko nebo se mluví, práce se zastaví.
// Tváře se neukazují: jeptiška má pásku a hluboký závoj, obchodník šálu a krempu, alchymista masku.
import{T,Kus,kost}from'./jadro.js';import{latka,vl,rukav,bota,pest}from'./postavy.js';import{LIDE,LICE,POHYB,paze,hlavaK}from'./dvurLide.js';import{hlavaL}from'./vlasy.js';import{nacti}from'./bestiar.js';
const{sin,cos,PI,abs,min,max,exp,hypot,floor}=Math,T2=2*PI,SV=[-1,1],CE='#0a0807';let sm=41;const R=()=>(sm=(sm*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v,hl=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const OC='#5b5e64',MO='#a07a3e';
// ---------- kovář: čepel v rukou ----------
Object.assign(LIDE.kovar,{
// dlouhá čepel se stopkou po ose Y: rukojeť nahoře, ostří míří dopředu (+z)
cepel(k){k.mat('drevo');k.h('#5b4330',[[0,.42,0],[0,.3,0],[0,.2,0]],.02,.019,0,0,4,7);k.mat('kov');k.b(MO,[0,.43,0],.027,0,.9,0,3);k.q(MO,[0,.19,0],[.024,.012,.05],0,.9);k.e('#83868c',[[-.03,.18],[.035,.18],[.045,-.1],[.04,-.36],[-.01,-.5],[-.03,-.34]],.016,[.008,0,0],[0,-PI/2,0],1,.9);k.e('#c9ccd2',[[.03,.17],[.05,.16],[.06,-.1],[.054,-.36],[-.01,-.52],[.034,-.34],[.04,-.1]],.006,[.003,0,0],[0,-PI/2,0],1,1)}});

// ---------- jeptiška ----------
const HA='#1d1c22',HB='#2a2930',PL='#cfc8b8',LJ={plet:[.42,.35,.31],w:.92,nos:.9,stin:.8};
LIDE.jeptiska={
// sedí na stoličce, hábit až na zem
telo(k){k.mat('drevo');k.c('#5a4634',.19,.2,.045,[0,.44,-.04],0,0,0,16);for(let i=0;i<3;i++){const a=i*2.09+.5;k.h('#46362a',[[sin(a)*.1,.42,cos(a)*.1-.04],[sin(a)*.2,.0,cos(a)*.2-.04]],.022,.018,0,0,3,6)}
 k.mat('latka');latka(k,HA,{r:v=>.2+.14*v**1.3,h:.6,y:.62,z:.14,n:54,m:13,ra:.1,rn:10,trh:.03,sz:1.28,sx:1.05});k.b(HA,[0,.6,.13],[.215,.07,.275],0,0,0,7);for(const s of SV)k.h(HA,[[s*.08,.57,.0],[s*.1,.6,.22],[s*.1,.56,.38]],.1,.085,0,0,8,8);
 vl(k,HB,[[.17,-.54],[.165,-.68],[.17,-.84],[.165,-.95],[.115,-1.03],[.05,-1.07]],[1,1,.76],[0,0,.0],0,22);
 // škapulíř, opasek z provazu a růženec z kostí
 k.pl(HA,(u,v)=>{const x=(u-.5)*.19,y=1.0-.42*v;return[x,y,.118+.022*sin(v*PI)-x*x*1.6+.02*hl(.8,1,v)]},6,10);k.t('#8d7a56',.172,.014,[0,.63,.0],[PI/2,0,0],T2,0,0,24);k.mat('kost');for(let i=0;i<16;i++){const t=i/15;k.b(i%5?'#cfc2a0':'#8d8068',[-.15-.05*sin(t*PI),.63-.2*sin(t*PI)*1.2,.1+.07*sin(t*PI)+.02*t],.011,0,0,0,2)}k.q('#cfc2a0',[-.205,.36,.17],[.007,.035,.006]);k.q('#cfc2a0',[-.205,.37,.17],[.02,.007,.006]);
 k.mat('kuze');for(const s of SV)k.b('#1c1714',[s*.085,.035,.5],[.045,.032,.09],0,0,0,4);
 // jehelníček a cívka na pásku
 k.mat('latka').b('#6a3a38',[.17,.6,.09],[.03,.026,.03],0,0,0,4);k.mat('drevo').c('#8a6a48',.018,.018,.05,[.16,.52,.11],0,0,0,8)},
klob(k){k.mat('latka');
 // rouška kolem krku a čela, páska přes oči
 k.pl(PL,(v,u)=>{const a=u*T2;return[sin(a)*(.098+.055*v),.06-.14*v,cos(a)*(.1+.05*v)-.012]},5,26);for(let r=0;r<4;r++)k.pl(['#b8ae9a','#cabfa8','#aca28c','#c2b7a0'][r],(v,u)=>{const a=u*T2,y=.085+r*.02+v*.025,q=.0905+.0025*sin(a*14+r*2);return[sin(a)*q,y,cos(a)*(q+.012)]},2,40);k.pl(PL,(v,u)=>{const a=(u-.5)*2.9;return[sin(a)*(.098-.01*v),.17+.05*v,cos(a)*(.113-.03*v)]},3,20);
 // závoj: hluboký okraj vpředu vrhá stín až na bradu
 for(const o of[1,-1])k.pl(o>0?HA:'#0d0c10',(v,u)=>{const q=(o*(u-.5))*5.0,a=q+PI,t=hl(0,.4,v),r=.03+.095*t+.1*hl(.45,1,v)**1.5,k_=hl(1.5,2.5,abs(q));return[sin(a)*r*1.04,.275-.05*t-.38*hl(.25,1,v)+.008*sin(a*5)+.012*k_*(1-hl(.5,.9,v)),cos(a)*r*1.06-.018+.055*k_*hl(.08,.35,v)*(1-hl(.6,.95,v))]},18,44)},
ram(k){k.mat('latka');rukav(k,HB,.24,.062,.058)},pre(k){k.mat('latka');vl(k,HB,[[0,-.04],[.058,-.02],[.06,.08],[.078,.17],[.074,.185]],[1,1,1],0,0,14);vl(k,PL,[[.05,.16],[.048,.185]],[1,1,1],0,0,12);k.mat('kuze').c('#a58d7c',.02,.027,.1,[0,-.205,0],0,0,0,10)},
ruk(k){k.mat('kuze');pest(k,'#a58d7c',.86)},
jehla(k){k.mat('kost').c('#efe8d4',.0022,.006,.13,[0,0,0],0,0,.1,6)},
// rubáš přes kolena: čtyři stavy podle toho, kolik nocí na něm pracovala
...Object.fromEntries([0,1,2,3].map(s=>['rubas'+s,k=>{k.mat('latka');const L=[.12,.34,.62,1.0][s],f=(u,v)=>{const t=v*(.5+L),x=(u-.5)*(.5+.1*hl(.4,1,v)),a=abs(u-.5)*2,na=t<.34?[.685-.075*t,.16+t*.72]:t<.84?[.655-(t-.34)*1.24,.405+.1*hl(.34,.6,t)+.035*sin((t-.34)*6)]:[.034+.012*sin(t*26),.53+(t-.84)*1.05];return[x+.03*sin(t*7)+.05*L*t*t,na[0]-.1*a**3*(t<.5?1:.25)*(t>.84?0:1)+.012*sin(u*19+t*9)*(t>.3?1:.4),na[1]+.016*sin(u*23+2)*(t>.34?1:0)-.05*a**2*(t<.34?1:0)]};k.pl('#a9a294',f,22,max(8,26*(.5+L)|0));k.pl('#8d8678',(u,v)=>{const p=f(1-u,v);return[p[0],p[1]-.007,p[2]-.007]},14,max(6,16*(.5+L)|0));
 // šev podél kraje a kříž na hotovém
 for(let i=0;i<9+8*s;i++){const a=f(.07,i/(9+8*s)),b=f(.07,(i+.5)/(9+8*s));k.h('#5a4438',[[a[0],a[1]+.006,a[2]+.005],[b[0],b[1]+.007,b[2]+.006]],.004,.004,0,0,1,3)}if(s>2)for(const[A,B]of[[[.5,.34],[.5,.6]],[[.36,.43],[.64,.43]]])k.h('#3c3236',Array.from({length:6},(_,i)=>{const p=f(mix(A[0],B[0],i/5),mix(A[1],B[1],i/5));return[p[0],p[1]+.008,p[2]+.009]}),.011,.011,0,0,6,4)}]))};
LICE.jeptiska=hu=>({hlava:hlavaL(LJ,hu)});
// ---------- obchodník ----------
const LO={plet:[.3,.24,.2],stin:.85};
LIDE.obchodnik={
// shrbený, sedí na truhle, tři kabáty přes sebe
telo(k){k.mat('drevo');k.q('#4d3a2b',[0,.2,-.06],[.34,.19,.24]);k.pl('#5d4735',(u,v)=>{const a=(v-.5)*PI;return[(u-.5)*.7,.38+cos(a)*.1,-.06+sin(a)*.25]},4,12);k.mat('kov');for(const x of[-.27,0,.27]){k.q(OC,[x,.2,.185],[.02,.18,.008],0,.85);k.h(OC,Array.from({length:9},(_,i)=>{const a=(i/8-.5)*PI;return[x,.388+cos(a)*.1,-.06+sin(a)*.255]}),.012,.012,.85,0,10,4)}k.q(MO,[0,.33,.2],[.035,.045,.012],0,.9);
 k.mat('latka');latka(k,'#3a3a33',{r:v=>.2+.17*v,h:.52,y:.6,z:.1,n:46,m:11,ra:.1,rn:8,trh:.2,sz:1.22});latka(k,'#5a4636',{r:v=>.19+.13*v,h:.34,y:.68,z:.07,a0:.35,a1:5.93,n:42,m:9,ra:.1,rn:9,trh:.16,sz:1.1});for(const s of SV)k.h('#3a3a33',[[s*.09,.55,.0],[s*.15,.58,.24],[s*.16,.52,.36]],.105,.09,0,0,8,8);for(const s of SV){vl(k,'#33312c',[[.085,-.56],[.08,-.3],[.07,-.1]],[1,1,1],[s*.17,0,.36],0,12);k.b('#33312c',[s*.17,.56,.36],[.1,.095,.1],0,0,0,5);k.mat('kuze');k.b('#3a2a1e',[s*.18,.05,.42],[.055,.05,.11],0,0,0,4);k.mat('latka')}
 // trup nakloněný dopředu
 k.h('#4a4038',[[0,.56,-.02],[0,.76,-.03],[0,.93,.03],[0,1.02,.09]],.215,.14,0,0,12,12);latka(k,'#4f4a3c',{r:v=>.08+.19*v**.7,h:.36,y:1.06,z:.07,a0:.3,a1:5.98,n:40,m:9,ra:.07,rn:8,trh:.1,sx:1.18,sz:.95,dz:v=>-.07*v});
 // váčky, kůstky a klíče na provázcích
 for(const[x,y,z,r]of[[-.2,.62,.17,.05],[.19,.6,.19,.06],[.1,.57,.27,.04]]){k.mat('kuze');k.o('#6b4c30',[[.0,-r],[r*.95,-r*.5],[r,.1*r],[r*.5,r*.9],[r*.62,r*1.2]],[x,y-.06,z],0,1,0,0,10);k.h('#8d7a56',[[x,y,z],[x,y+.07,z-.03]],.006,.006,0,0,2,4)}k.mat('kost');for(let i=0;i<6;i++)k.h('#d6c9a8',[[-.12+i*.035,.8-.01*(i%2),.19],[-.118+i*.035,.72-.03*(i%3),.2]],.008,.006,0,0,2,4);k.mat('latka');k.h('#8d7a56',[[-.17,.84,.14],[0,.79,.2],[.13,.83,.16]],.005,.005,0,0,8,4)},
klob(k){k.mat('latka');
 // šála až pod oči
 for(let i=0;i<5;i++)k.t(['#6a3f3a','#5b3532','#734a42','#5f3834','#6a3f3a'][i],.104+.012*sin(i*2)+.02*(i<2?1-i*.5:0),.03,[.004*sin(i*3),-.05+i*.034,.0],[PI/2+.1*sin(i*2.4),0,.08*cos(i*2)],T2,0,0,22);k.pl('#6a3f3a',(u,v)=>[.1+(u-.5)*.1+.02*sin(v*5),.0-.4*v,.1+.05*sin(v*PI*.8)+.01*sin(u*9)],5,10);k.mat('srst');for(let i=0;i<8;i++)k.h('#5b3532',[[.055+i*.013,-.39,.13],[.055+i*.013+j(.01),-.45,.135]],.004,.002,0,0,2,3);
 // klobouk s nízkou krempou
 k.mat('latka');const kr=(u,v,o)=>{const a=u*T2;return[sin(a)*(.095+.15*v),.158-.045*v*v-.03*v*cos(a)+.01*sin(a*3)*v+o,cos(a)*(.1+.15*v)]};k.pl('#2b2724',(u,v)=>kr(u,v,.005),44,6);k.pl('#1a1715',(u,v)=>kr(1-u,v,-.005),44,5);k.o('#2b2724',[[.1,0],[.101,.05],[.095,.11],[.07,.15],[0,.14]],[0,.155,0],[-.08,0,.04],[1,1,1.05],0,0,22);k.t('#7d6a44',.102,.011,[0,.18,0],[PI/2-.05,0,0],T2,0,0,22);k.mat('kov').c('#c2a04e',.02,.02,.005,[.085,.185,.06],[PI/2,0,-.9],.95,0,10)},
ram(k){k.mat('latka');rukav(k,'#4f4a3c',.25,.076,.066)},pre(k){k.mat('latka');vl(k,'#4f4a3c',[[0,-.05],[.064,-.03],[.066,.06],[.078,.16],[.074,.18]],[1,1,1],0,0,14);k.mat('kuze');vl(k,'#3b2d22',[[.036,.16],[.034,.22],[.03,.26]],[1,1,1],0,0,10)},
ruk(k){k.mat('kuze');pest(k,'#6b5443',1.0);k.b('#3b2d22',[0,-.02,0],[.034,.03,.03],0,0,0,3)},
mince(k){k.mat('kov');k.c('#d8b45a',.034,.034,.008,[0,0,0],0,1,0,14);k.t('#8a6c34',.029,.003,[0,.004,0],[PI/2,0,0],T2,.9,0,14)},
hrst(k){k.mat('kov');for(let i=0;i<7;i++)k.c(i%2?'#c9a24c':'#b08c40',.034,.034,.008,[j(.05),.006+i*.007,j(.04)],[j(.5),0,j(.5)],1,0,12)}};
LICE.obchodnik=hu=>({hlava:hlavaL(LO,hu)});
// ---------- alchymista ----------
const KB='#4b4630',KC='#5e5638',LA={plet:[.14,.13,.12],stin:.9};
LIDE.alchymista={
telo(k){k.mat('kuze');for(const s of SV){vl(k,'#2a231d',[[.07,-.62],[.072,-.3],[.06,-.08]],[1,1,1],[s*.1,0,0],0,12);k.b('#221b16',[s*.11,.05,.04],[.06,.05,.12],0,0,0,4)}
 k.mat('latka');latka(k,KB,{r:v=>.155+.17*v**.9,h:.86,y:1.0,a0:.34,a1:5.94,n:48,m:13,ra:.1,rn:9,trh:.18,sz:.94});vl(k,KC,[[.155,-.96],[.145,-1.1],[.16,-1.28],[.165,-1.4],[.12,-1.5],[.06,-1.56]],[1,1,.78],[0,0,0],0,22);k.h(KC,[[0,1.22,-.07],[0,1.38,-.1],[0,1.5,-.045]],.12,.09,0,0,8,10);
 latka(k,KB,{r:v=>.07+.15*v**.7,h:.24,y:1.54,n:34,m:7,ra:.07,rn:8,trh:.1,sx:1.15,sz:.9,z:-.02});
 // kožená zástěra se skvrnami, opasek s ampulemi
 k.mat('kuze');k.pl('#4a3424',(u,v)=>{const a=(u-.5)*1.7,w=.19+.06*v,y=1.3-v*.88;return[sin(a)*w,y,cos(a)*(.15+.07*v)+.012*sin(u*17+v*6)*v]},16,14);for(let i=0;i<9;i++){const v=.25+R()*.7,a=j(1.1);k.b(['#58702f','#7a5a2a','#3a2a4a'][i%3],[sin(a)*(.195+.06*v),1.3-v*.88,cos(a)*(.153+.07*v)+.004],[.03*R()+.012,.03*R()+.01,.006],[0,a,0],0,0,2)}k.t('#2c2018',.172,.02,[0,1.0,0],[PI/2,0,0],T2,0,0,24);
 for(let i=0;i<6;i++){const a=-1.15+i*.46,x=sin(a)*.18,z=cos(a)*.165,c=['#8fc24a','#d8a040','#7a5ab0','#58b0a0','#c9c26a','#8fc24a'][i];k.mat('sklo');k.c(c,.019,.021,.075,[x,.975,z],0,0,.28,9);k.mat('kost').c('#b59a72',.012,.014,.02,[x,1.022,z],0,0,0,7)}},
klob(k){k.mat('kuze');
 // maska s dlouhým zobákem a kulatými skly, kapuce
 k.pl('#5a4230',(u,v)=>{const a=(u-.5)*2.5,y=.005+.2*v;return[sin(a)*.099,y,cos(a)*.108+.006]},18,8);k.h('#6b5038',[[0,.105,.08],[0,.085,.19],[0,.03,.31],[0,-.045,.4]],.058,.012,0,0,16,10);k.h('#3a2a1e',[[0,.15,.1],[0,.125,.2],[0,.06,.32],[0,-.03,.405]],.008,.005,0,0,12,4);for(let i=0;i<5;i++)for(const s of SV)k.b('#a8905a',[s*(.05-.008*i),.1-.022*i,.13+.05*i],.006,0,.9,0,1);
 for(const s of SV){k.mat('kov').t(MO,.036,.01,[s*.047,.135,.094],[0,s*.42,0],T2,.95,0,16);k.mat('sklo').b('#121a18',[s*.046,.135,.09],[.032,.032,.014],[0,s*.42,0],0,.02,5);k.b('#9fc0b0',[s*.046-.008,.147,.104],[.007,.007,.003],0,0,.25,2)}k.mat('kuze');k.h('#33251a',[[-.1,.14,.03],[-.108,.15,-.05],[0,.155,-.115],[.108,.15,-.05],[.1,.14,.03]],.01,.01,0,0,14,4);
 k.mat('latka');for(const o of[1,-1])k.pl(o>0?KC:'#1c1a12',(v,u)=>{const a=(o*(u-.5))*4.5+PI,r=.035+.09*hl(0,.45,v)+.03*hl(.5,1,v);return[sin(a)*r*1.05,.3-.06*hl(0,.5,v)-.34*hl(.25,1,v)+.008*sin(a*6),cos(a)*r*1.05-.022]},14,34);k.h(KC,[[0,.28,-.05],[0,.26,-.13],[.03,.16,-.18]],.035,.008,0,0,8,6)},
ram(k){k.mat('latka');rukav(k,KC,.3,.066,.058)},pre(k){k.mat('latka');rukav(k,KC,.14,.058,.052);k.mat('kuze');vl(k,'#33271d',[[.055,.1],[.06,.11],[.05,.2],[.035,.27]],[1,1,1],0,0,12)},
ruk(k){k.mat('kuze');pest(k,'#33271d',1.05)},
lzice(k){k.mat('drevo');k.h('#7a6248',[[0,.3,0],[.006,.06,0],[0,-.34,0]],.014,.017,0,0,8,6);k.b('#6b543c',[0,-.4,.012],[.05,.07,.022],0,0,0,4)},
ampule(k){k.mat('sklo');k.o('#9fd25a',[[.0,-.09],[.035,-.085],[.045,-.04],[.02,.02],[.018,.06]],0,0,1,.2,.35,10);k.mat('kost').c('#b59a72',.013,.016,.026,[0,.072,0],0,0,0,7)}};
LICE.alchymista=hu=>({hlava:hlavaL(LA,hu)});
// ---------- práce ----------
// společné: jak moc pracuje (ku), odpočet části a událost pro zvuk a částice (o.uda = jméno, čte a maže ji dvur.js)
const prace=(o,dt,stoji)=>{o.ku=(o.ku??1)+((stoji?0:1)-(o.ku??1))*min(1,dt*3);if(o.ku>.5)o.pt=(o.pt??abs(o.f||0)%3)+dt;return o.ku},zvuk1=(o,k,v)=>{if(v&&!o['_'+k])o.uda=k;o['_'+k]=v};
const blizko=(cil,ml,l=2.7)=>ml||cil&&cil[2]<l;
// bod nástroje v soustavě těla
const natoc=(x,y,z,rx,rz,t)=>{const c=cos(rz),s=sin(rz),X=-s*t,Y=c*t;return[x+X,y+Y*cos(rx),z+Y*sin(rx)]};
POHYB.kovar=(o,t,dt,cil,ml,put)=>{const s=1.36,d=sin(t*1.1),st=blizko(cil,ml),ku=prace(o,dt,st),c=(o.pt||0)%9.2;
 // tři přítlaky, potom zvedne čepel k uchu, přejede prstem a odfoukne prach
 const tl=ku*(c<1.7?hl(0,.25,c)*(1-hl(1.45,1.7,c)):c<3.7?hl(2,2.25,c)*(1-hl(3.45,3.7,c)):c<5.9?hl(4,4.25,c)*(1-hl(5.6,5.9,c)):0),zv=ku*hl(5.95,6.5,c)*(1-hl(8.6,9.1,c)),fo=ku*hl(7.9,8.0,c)*(1-hl(8.15,8.35,c)),pr=hl(6.6,7.8,c);zvuk1(o,'brus',tl>.55);zvuk1(o,'foukni',fo>.5);o.tlak=tl;o.klid=ku<.5||c>5.9;
 o.kv=(o.kv??5)+((ku>.3&&c<5.9?9-2.6*tl:2.5)*ku-(o.kv??5))*min(1,dt*.9);o.ko=(o.ko||0)+o.kv*dt;
 const sl=ku>.3?sin(c*3.1)*.09*tl:0,skl=.2*(1-zv)*ku+.05,r=kost(null,o.x,0,o.z,0,o.a,0,s),b=kost(r,0,0,0,skl+.05*tl-.05*zv+.008*d,.05*sl,0);put('telo',b);hlavaK(o,t,dt,cil&&st?cil:null,.9);
 const h=kost(b,0,1.53,.02,(.16+.12*tl)*ku*(1-zv)+o.hx*.4+.34*fo-.12*zv+(ml?.03*sin(t*4.7)*sin(t*1.7):0),o.hy*(1-ku*.8)+.42*zv,.1*(1-ku)*sin(t*.4)+.16*zv);for(const q of['hlava','vlasy','klob'])put(q,h);
 const hx=mix(.02+sl,.0,zv),hy=mix(1.01-.03*tl,1.33,zv)-.1*(1-ku),hz=mix(.46,.34,zv)-.08*(1-ku),rz=mix(PI/2+.06*sin(c*2),.5,zv),rx=mix(.55,.1,zv);put('cepel',kost(b,hx,hy,hz,rx,0,rz));
 const A=natoc(hx,hy,hz,rx,rz,.31),B=natoc(hx,hy,hz,rx,rz,mix(-.27,mix(.05,-.3,pr),zv));paze(put,b,[-.27,1.4,0],[A[0],A[1]+.02,A[2]-.03],.27,.3,[-1,-.5,-.6],'ruk',[-.9,.2,-.4]);paze(put,b,[.27,1.4,0],[B[0],B[1]+.03,B[2]-.02],.27,.3,[1,-.5,-.6],'ruk',[-1.0,-.2,.5]);return{h,b}};
POHYB.jeptiska=(o,t,dt,cil,ml,put)=>{const s=1.3,d=sin(t*1.15),st=blizko(cil,ml,2.5),ku=prace(o,dt,st),T=(o.pt||0),n=floor(T/2.6)%7,c=T%2.6;
 // steh: jehla dolů látkou, nit se protáhne vysoko do strany, po šesti stezích uhladí šev dlaní a naslouchá
 const sev=n<6?ku:0,hlad=n==6?ku:0,dolu=sev*hl(.15,.5,c)*(1-hl(.62,.85,c)),nahoru=sev*hl(.85,1.65,c)*(1-hl(2.05,2.5,c));zvuk1(o,'nit',nahoru>.25&&c<1.6);o.klid=n>5;zvuk1(o,'latka',hlad>.4&&c>.5&&c<1.6);
 const r=kost(null,o.x,0,o.z,0,o.a,0,s),b=kost(r,0,0,0,.05+.012*d+.03*ku,0,0);put('telo',r);hlavaK(o,t,dt,st?cil:null,1);const h=kost(b,0,1.03,.03,(.34*(1-hlad)+.02*hlad)*ku+.06*(1-ku)+o.hx*.4+.05*nahoru+(ml?.03*sin(t*4)*sin(t*1.6):0),o.hy*(1-ku*.85)+hlad*.5*sin(c*1.3),(st?.13:0)+hlad*.18+.03*sin(t*.5));put('hlava',h);put('klob',h);put('rubas'+(o.rub||0),r);
 const ix=-.07+.02*(n%3),iz=.27,P=[mix(ix,-.33,nahoru),.75-.09*dolu+.36*nahoru,mix(iz,.24,nahoru)+.02*dolu],hx=hlad*(.1*sin(c*3.4));const e=paze(put,b,[-.17,.93,.0],hlad>.3?[-.06+hx,.72,.3]:P,.24,.25,[-1,-.5,-.2],'ruk',hlad>.3?[-1.5,0,0]:[-1.0+.5*nahoru,.2,-.2]);
 paze(put,b,[.17,.93,.0],[.11+.01*d-.04*hlad,.71,.3],.24,.25,[1,-.5,-.2],'ruk',[-1.35,-.3,.2]);put('jehla',kost(e,.02,-.1,.045,1.9-.4*nahoru,0,.35));
 V.set(.02,-.1,.045).applyMatrix4(e);o.jeh=[V.x,V.y,V.z];V.set(ix+.05,.69,iz+.02).applyMatrix4(r);o.sev=[V.x,V.y,V.z];o.nit=sev>.3;return{h,b}};
POHYB.obchodnik=(o,t,dt,cil,ml,put)=>{const s=1.3,d=sin(t*.95),st=blizko(cil,ml,2.6),ku=prace(o,dt,st),T=o.pt||0,cy=T%19,i=floor(cy/1.55),c=cy-i*1.55,po=i<8;
 // z levé dlaně bere minci po minci a skládá na sloupec; po osmé se zarazí, zavrtí hlavou a začne znovu
 const vz=po?ku*hl(.1,.4,c)*(1-hl(1.3,1.55,c)):0,ne=po?0:ku*hl(12.4,13,cy)*(1-hl(17.6,18.6,cy)),u=hl(.4,.95,c);zvuk1(o,'mince1',po&&ku>.5&&c>.95&&c<1.3);o.klid=!po;zvuk1(o,'shrabne',ne>.5&&cy>15.4&&cy<16.4);
 const r=kost(null,o.x,0,o.z,0,o.a,0,s),b=kost(r,0,.0,0,.1+.01*d+.05*vz,.06*vz*(u-.5),0);put('telo',r);hlavaK(o,t,dt,st?cil:null,.9);const h=kost(r,0,1.05,.13,(po?.26-.06*u:.12)*ku+o.hx*.5+(ml?.03*sin(t*4.4)*sin(t*1.5):0),o.hy*(1-ku*.85)+(po?mix(.16,-.16,u)*ku:0)+ne*.2*sin(cy*5)*hl(13,13.3,cy)*(1-hl(14.6,15,cy)),.05*sin(t*.4)-.1*ne);put('hlava',h);put('klob',h);
 // mince: dlaň vlevo, sloupec vpravo (pro hrdinu naopak)
 const L=[.15,.72+.01*d,.33],S0=[-.2,.66+.012*i,.5],sh=ne*hl(15.2,15.8,cy)*(1-hl(16.3,16.9,cy)),P=po?[mix(L[0]-.02,S0[0],u*vz),mix(L[1]+.07,S0[1]+.07,u*vz)+.07*sin(u*PI)*vz,mix(L[2],S0[2],u*vz)]:[mix(-.1,-.25,sh)+.2*sh*hl(15.9,16.3,cy),.76-.06*sh,mix(.36,.5,sh)];
 const e=paze(put,r,[-.2,.95,.08],P,.25,.26,[-1,-.5,-.3],'ruk',[-1.2,.2,0]);paze(put,r,[.2,.95,.08],L,.25,.26,[1,-.6,-.3],'ruk',[-1.5,-.5,1.4]);put('hrst',kost(r,L[0]-.05,L[1]-.005,L[2]+.07,.1,.5,0));if(po&&ku>.3&&c<1.15){put('mince',kost(e,.02,-.1,.02,.9,0,0))}V.set(S0[0],S0[1],S0[2]).applyMatrix4(r);o.slo=[V.x,V.y,V.z];return{h,b}};
POHYB.alchymista=(o,t,dt,cil,ml,put)=>{const s=1.33,d=sin(t*1.0),st=blizko(cil,ml),ku=prace(o,dt,st),T=o.pt||0,cy=T%14,
 // míchá, potom přisype z ampule, uskočí před obláčkem a mávne si před zobákem
 ly=ku*hl(8.4,9,cy)*(1-hl(10.1,10.5,cy)),uh_=ku*hl(10.3,10.5,cy)*(1-hl(12.6,13.4,cy)),mi=ku*(1-hl(8,8.4,cy)+hl(13.2,13.8,cy)),a=T*2.1,na=ly*hl(9.1,9.5,cy);zvuk1(o,'puf',cy>10.25&&cy<11&&ku>.5);zvuk1(o,'bubla',mi>.5&&sin(a*.5)>.9);o.mi=mi;o.klid=mi<.5;
 const r=kost(null,o.x,0,o.z,0,o.a,0,s),b=kost(r,0,0,-.05*uh_,.2*(.3+.7*ku)*(1-uh_*1.4)+.012*d+.05*na,.06*mi*sin(a),.045*sin(t*.5)+.03*mi*cos(a));put('telo',b);hlavaK(o,t,dt,st?cil:null,.95);const h=kost(b,0,1.53,.03,.22*ku*(1-uh_)+o.hx*.5-.16*uh_+(ml?.035*sin(t*4.1)*sin(t*1.4):0),o.hy*(1-ku*.8)-.5*uh_+.1*ly,.07*sin(t*.37)+.12*uh_);put('hlava',h);put('klob',h);
 // lžíce krouží v kotli, pravá ruka ji drží nahoře
 const kx=.07*sin(a)*mi,kz=.07*cos(a)*mi,Lz=[-.08+kx*.5,1.16,.42+kz*.5];put('lzice',kost(r,-.02+kx,1.02,.56+kz,-.16-kz*.9,.3*sin(a)*mi,.12+kx*.9));paze(put,b,[-.19,1.4,0],[-.1+kx*.6,1.2,.36+kz*.5],.3,.28,[-1,-.5,-.3],'ruk',[-.7,0,-.2]);
 const M=uh_*sin(t*13)*.09,P=[mix(.24,.13,ly)+M-.1*uh_,mix(1.0,1.34,max(ly,uh_)),mix(.22,.42,max(ly,uh_*.75))],e=paze(put,b,[.19,1.4,0],P,.3,.28,[1,-.6,-.3],'ruk',[-.9-.5*uh_,0,.3]);if(uh_<.3)put('ampule',kost(e,-.02,-.12,.05,mix(0,2.2,na),0,mix(0,-.5,na)));V.set(-.02,-.14,.1).applyMatrix4(e);o.amp=[V.x,V.y,V.z];o.na=na;V.set(0,.9,.6).applyMatrix4(r);o.kot=[V.x,V.y,V.z];return{h,b}};
const V=new T.Vector3;
// ---------- hotové modely s kostrou ----------
// Soubor modely/dvur_<kdo>.glb s klipy Idle, Work a Talk se použije, jakmile je v modely/seznam.json. Do té doby kreslí díly výš.
export const VYSKA_G={kovar:2.5,jeptiska:2,obchodnik:2.3,alchymista:2.5,svickarka:2.4,prevoz:2.5,brus:1.35};
export function postavyGlb(sc,stiny,prog){const M={};let sez=null,ptal=0;const bez=new URLSearchParams(location.search).get('modely')=='classic',
 priprav=()=>{if(ptal||bez)return;ptal=1;fetch(new URL('./modely/seznam.json',import.meta.url)).then(r=>r.ok?r.json():null).then(q=>{sez=new Set((q?.soubory||[]).map(s=>s.split('/').pop().replace(/\.glb$/,'')));for(const k in VYSKA_G)if(sez.has('dvur_'+k))nacti('dvur_'+k).then(f=>{const v=f();v.root.visible=v.stin.visible=false;sc.add(v.root);stiny?.()?.add(v.stin);M[k]=v;prog?.(v)}).catch(e=>console.warn('Původní postava',k,e.message||e))}).catch(()=>{})};
 return{priprav,ma:k=>!!M[k],
 // vrátí pravdu, když postavu nakreslil model
 kresli(k,p,dt,stoji,ml){const v=M[k];if(!v)return false;const A=v.actions,a=(ml?A.Talk:stoji||p.klid?A.Idle:A.Work)||A.Idle||Object.values(A)[0];if(a!=v.akce){v.akce?.fadeOut(.3);a?.reset().fadeIn(v.akce?.3:.001).play();v.akce=a}v.mix.update(min(.06,dt));v.root.visible=v.stin.visible=true;v.vid=1;v.root.scale.setScalar(VYSKA_G[k]/v.h);v.root.position.set(p.x,p.y||0,p.z);v.root.rotation.y=p.a;v.root.updateMatrixWorld(true);return true},
 konec(){for(const k in M){const v=M[k];if(!v.vid)v.root.visible=v.stin.visible=false;v.vid=0}},schovej(){for(const k in M)M[k].root.visible=M[k].stin.visible=false}}}
