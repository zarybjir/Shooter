// Obyvatelé dvora: Nell v křesle, slepý kovář, svíčkářka, převozník a Smrt ve studni. Modely po dílech a jejich klidový pohyb. Kde stojí a co říkají, je v dvur.js a hlasy.js.
// Tvář je jedna plocha posunutá podle rysů (jako u hrobníka v hrobnik.js), barvu dostane po bodech až hotová síť.
import{T,Kus,kost}from'./jadro.js';import{latka,vl,rukav,bota,pest,prsty}from'./postavy.js';import{ik}from'./kostra.js';import{hlavaL,vlasyNell,naTvari,vous,stazene,volne,prameny,salNell}from'./lice.js';
const{sin,cos,PI,abs,min,max,exp,hypot}=Math,T2=2*PI,SV=[-1,1],CE='#0a0807';let sm=23;const R=()=>(sm=(sm*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v,cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// ruka: dlaň a prsty sevřené kolem svislé tyče nebo šálku
const ruka=(k,c,v=.9)=>{k.mat('kuze');k.znak=0;pest(k,c,v)};
const svicka=(k,x,y,z,h=.06,r=.014,hori=1)=>{k.mat('kost');k.c('#e8dbb8',r,r*1.15,h,[x,y+h/2,z],0,0,.12,8);for(let i=0;i<3;i++){const a=i*2.1+x*30;k.h('#d8c89c',[[x+cos(a)*r,y+h*.75,z+sin(a)*r],[x+cos(a)*r*1.3,y+h*.2,z+sin(a)*r*1.3],[x+cos(a)*r*1.8,y-.02,z+sin(a)*r*1.8]],r*.3,r*.45,0,.08,3,3)}if(hori){k.b('#ffb04a',[x,y+h+.018,z],[r*.55,.022,r*.55],0,0,1,2);k.b('#fff0c4',[x,y+h+.011,z],[r*.32,.011,r*.32],0,0,1,1)}};
// pramen vlasů: plochý, zužuje se
const pramen=(k,c,P,r0,r1,n=8)=>k.h(c,P,r0,r1,0,0,n,4);
// ---------- Nell ----------
// tváře pro rozhovor (lice.js)
const LN={w:.985,nos:.9,nosS:.94,rty:1.06,brada:.92,usm:.28,unava:.75,licni:1.05,otv:.9,oko:1.02,pihy:.6,plet:[.765,.605,.515],lic:[.76,.455,.39],kru:[.50,.355,.36],rtyB:[.69,.40,.37],vic:[.70,.49,.43],duh:[.27,.30,.26],duh2:[.46,.44,.28],obB:[.38,.25,.165],obS:1.25,obl:.0062,vlB:[[.24,.145,.085],[.33,.205,.12],[.40,.26,.155],[.19,.115,.07],[.47,.32,.20]]};
const LK={muz:1,w:1.05,nos:1.22,nosS:1.28,hrb:1,rty:.72,brada:1.15,vek:.75,unava:.6,licni:1,usi:1,krk:1.18,plet:[.66,.475,.375],lic:[.68,.36,.29],kru:[.40,.28,.24],rtyB:[.52,.30,.26],vic:[.5,.34,.28],obB:[.42,.38,.33],obN:130,obS:1.5};
const LS={w:.95,nos:1.12,nosS:1.05,hrb:.5,rty:.6,brada:1.15,vek:1,unava:.8,usm:.35,otv:.82,licni:.9,plet:[.66,.53,.445],lic:[.65,.40,.34],kru:[.53,.40,.37],rtyB:[.60,.37,.34],vic:[.62,.46,.40],duh:[.36,.28,.13],duh2:[.58,.46,.22],obB:[.66,.63,.58],ras:[.30,.25,.22],rasy:.5,obN:60};
const LP={muz:1,w:1,nos:1.35,nosS:1.15,hrb:1.2,rty:.6,vek:1,unava:1,otv:.78,licni:.8,brada:1,plet:[.50,.415,.36],lic:[.48,.33,.28],kru:[.24,.19,.18],rtyB:[.38,.26,.24],vic:[.34,.27,.24],duh:[.34,.40,.44],duh2:[.58,.64,.66],obB:[.66,.64,.60],rasy:0,obN:150,obS:1.9};
const LM={muz:1,w:1.0,nos:1.12,nosS:1.1,hrb:.9,rty:.75,vek:.72,unava:1,otv:.92,licni:.9,brada:1,plet:[.56,.575,.61],lic:[.48,.49,.54],kru:[.34,.37,.46],rtyB:[.50,.50,.56],vic:[.46,.49,.57],duh:[.50,.56,.60],duh2:[.80,.85,.86],obB:[.30,.30,.33],obN:150,obS:1.6,ras:[.2,.2,.23]};
const SED=[[.50,.475,.43],[.62,.60,.56],[.38,.35,.315],[.27,.245,.22]],BIL=[[.80,.79,.76],[.66,.645,.61],[.90,.89,.87],[.52,.50,.475]],TMA=[[.25,.235,.24],[.17,.16,.17],[.40,.39,.40],[.58,.58,.60]];
export const LICE={nell:hu=>({hlava:hlavaL(LN,hu),vlasy:vlasyNell(LN,hu),sal:salNell(hu)}),kovar:hu=>({hlava:hlavaL(LK,hu*.85),vlasy:prameny(vous(LK,SED,{l:.17,hust:1100,hu,spic:.55,pred:.07}))}),svickarka:hu=>({hlava:hlavaL(LS,hu*.9),vlasy:prameny(stazene(BIL,{hu,hust:700}))}),prevoz:hu=>({hlava:hlavaL(LP,hu*.85),vlasy:prameny(vous(LP,BIL,{l:.36,hust:1000,hu,spic:.55,pred:.2}))}),smrt:hu=>({tvar:hlavaL(LM,hu*.9),vlasy:prameny([...vous(LM,TMA,{l:.12,hust:1200,hu,spic:.45}),...volne(TMA,{hu,hust:600,l:.19})])})};
const nell={
// tělo v křesle, počátek je pánev; nohy natažené dopředu pod dekou, chodidla na kameni
telo(k){k.mat('latka');
 // deka z čtverců: přes klín a natažené nohy
 const CD=['#5b6b7a','#8a7a55','#6f5a50','#55644f','#9a8f7a','#4d5566','#7b6a72'],D=(u,v)=>{const z=.0+u*.86,a=(v-.5)*PI*1.12,no=.105+.012*cos(a*4)*u,x=sin(a)*(.205-.045*u+.03*(abs(v-.5)*2)**6),y=.06+.055*u+cos(a)*no-.02*sin(u*PI)-.14*(abs(v-.5)*2)**5+.012*sin(u*23+v*17);return[x,y,z]};
 for(let i=0;i<7;i++)for(let q=0;q<7;q++)k.pl(CD[(i*3+q*5)%7],(u,v)=>D((i+u)/7,(q+v)/7),4,4);k.mat('latka');for(let i=1;i<7;i++)k.h('#c9bca0',Array.from({length:15},(_,m)=>{const p=D(i/7,m/14);return[p[0],p[1]+.004,p[2]]}),.0028,.0028,0,0,18,3);for(let q=1;q<7;q++)k.h('#c9bca0',Array.from({length:15},(_,m)=>{const p=D(m/14,q/7);return[p[0],p[1]+.004,p[2]]}),.0028,.0028,0,0,18,3);
},
// otcovy pracovní boty, o tři čísla větší
bota(k){bota(k,'#4a3222',1.28);k.mat('kuze');k.c('#3d2a1c',.062,.07,.2,[0,.11,-.02],[.06,0,0],0,0,12);k.mat('latka');for(let i=0;i<4;i++)k.h('#b9ab90',[[-.035,.02+i*.035,.05-i*.022],[.0,.03+i*.035,.066-i*.022],[.035,.02+i*.035,.05-i*.022]],.005,.005,0,0,5,4);k.h('#b9ab90',[[.03,.13,-.0],[.075,.09,.03],[.07,.03,.06]],.004,.003,0,0,5,3);k.t('#b9ab90',.058,.012,[0,.21,-.02],[PI/2,0,0],T2,0,0,14)},
// kabát pro cestu k brance: stojí, ruce v kapsách
kabat(k){k.mat('latka');latka(k,'#4a5561',{r:v=>.13+.125*v**.8,h:.86,y:.93,n:38,m:10,ra:.06,rn:7,trh:.02,sz:.82});vl(k,'#4a5561',[[.135,-.9],[.13,-1.02],[.15,-1.2],[.155,-1.3],[.1,-1.37],[.05,-1.41]],[1,1,.74],0,0,20);k.t('#5d6b78',.066,.026,[0,1.385,-.005],[PI/2-.15,0,0],T2,0,0,16);for(let i=0;i<4;i++)k.b('#b0a68e',[.02,1.2-i*.13,.118+.012*i],[.012,.012,.006],0,.3,0,3);for(const s of SV){k.h('#4a5561',[[s*.15,1.3,-.01],[s*.215,1.08,.0],[s*.2,.9,.06],[s*.135,.83,.135]],.052,.045,0,0,10,8);k.q('#414b56',[s*.14,.8,.15],[.055,.012,.012],[0,s*.3,s*.1])}k.mat('kuze');for(const s of SV)k.c('#3d2a1c',.05,.055,.14,[s*.075,.1,0],0,0,0,10)},
// paže s hrnkem v obou dlaních, počátek v lokti
paze(k){k.mat('latka');rukav(k,'#8b8172',.2,.043,.036);ruka2(k,'#caa793')},
nad(k){k.mat('latka');vl(k,'#7d7466',[[0,-.03],[.036,-.015],[.043,.03],[.043,.2],[.03,.215]],[1,1,1],0,0,12)},
hrnek(k){k.mat('kost');k.o('#c9c2b0',[[.0,-.045],[.034,-.044],[.04,-.02],[.042,.045]],0,0,1,.25,0,18);k.t('#c9c2b0',.024,.0062,[.052,0,0],0,T2,.25,0,12);k.t('#5b6b7a',.0418,.0025,[0,.03,0],[PI/2,0,0],T2,.2,0,20);k.c('#2c1c12',.038,.038,.004,[0,.034,0],0,0,0,14)}};
function ruka2(k,c){k.mat('kuze');k.b(c,[0,-.235,0],[.021,.034,.03],0,0,0,5);for(let i=0;i<4;i++)k.h(c,[[-.004,-.25-.002*i,.022-i*.0145],[.004,-.282,.026-i*.0145],[.022,-.294,.026-i*.0145],[.036,-.285,.024-i*.0145]],.0082,.0062,0,0,6,5);k.h(c,[[.006,-.225,.026],[.026,-.245,.036],[.034,-.27,.036]],.0085,.0068,0,0,5,5)}
// ---------- kovář ----------
const kovar={
telo(k){k.mat('latka');for(const s of SV){vl(k,'#3d3a38',[[.0,-1.0],[.1,-.98],[.125,-.8],[.105,-.45],[.082,-.12],[.09,-.06]],[1,1,1],[s*.13,0,0],0,16)}for(const s of SV){const q=new Kus({hu:1});}
 k.mat('kuze');for(const s of SV){k.b('#2a211b',[s*.14,.05,.03],[.075,.06,.13],0,0,0,5);k.c('#30261f',.078,.085,.2,[s*.135,.17,-.01],0,0,0,12)}
 k.mat('latka');vl(k,'#6f675a',[[.2,-.92],[.235,-1.02],[.245,-1.15],[.27,-1.32],[.265,-1.42],[.17,-1.5],[.09,-1.54]],[1,1,.72],[0,0,0],0,24);
 // kožená zástěra s popáleninami
 k.mat('kuze');k.pl('#5a3a24',(u,v)=>{const a=(u-.5)*1.9,w=v<.42?.25+.04*v:.25+.03*v,y=1.4-v*.98,b=v<.42?1:1;return[sin(a)*w*b*(1+.05*hl(.4,1,v)),y,cos(a)*(.185+.05*hl(.3,1,v))+.012*sin(u*31+v*5)*hl(.4,1,v)]},24,16);k.h('#3c2718',[[-.24,.98,.06],[0,.99,.235],[.24,.98,.06]],.014,.014,0,0,14,5);for(const s of SV)k.h('#3c2718',[[s*.17,1.38,.14],[s*.15,1.52,.02],[s*.06,1.52,-.12]],.015,.015,0,0,10,5);for(let i=0;i<9;i++)k.b('#1f140d',[j(.34),.5+R()*.7,.236+j(.01)],[.014+R()*.016,.012+R()*.014,.004],0,0,0,2);k.mat('kov');for(const s of SV)k.b('#a07a3e',[s*.17,1.375,.168],.014,0,.9,0,2);
 k.h('#7d8086',[[.2,.95,.16],[.215,.8,.18],[.21,.62,.19]],.012,.009,.9,0,5,5);k.q('#6b6e74',[.21,.6,.19],[.022,.035,.016],0,.9)},
klob(k){const f=naTvari(LK).bod;k.mat('kuze');
 // zavázané oči: dva pruhy plátna s uzlem vzadu
 k.mat('latka');for(let r=0;r<3;r++)k.pl(['#a3967c','#8d8068','#b0a48a'][r],(u,v)=>{const a=u*T2,y=.097+r*.013+v*.02+.004*sin(a*3+r)+.006*cos(a),p=f(sin(a)*.079,y),q=.0905+.003*sin(a*14+r*2);return cos(a)>.0?[sin(a)*q*1.0,y,max(p[2]+.007,cos(a)*.094)]:[sin(a)*q,y,cos(a)*.105]},44,3);k.b('#a3967c',[0,.118,-.112],[.022,.018,.016],0,0,0,4);for(const s of SV)k.h('#8d8068',[[s*.01,.112,-.115],[s*.035,.05,-.13],[s*.03,-.03,-.12]],.011,.006,0,0,7,5);
 k.mat('kuze').h('#9c6a5a',[[.03,.24,.05],[.045,.2,.075],[.05,.165,.08]],.003,.002,0,0,6,3)},
ram(k){k.mat('latka');rukav(k,'#6f675a',.24,.088,.072)},pre(k){k.mat('kuze');vl(k,'#8a6550',[[0,-.03],[.06,-.01],[.064,.08],[.045,.22],[.04,.29]],[1,1,.95],0,0,14);k.mat('latka');k.t('#6f675a',.063,.016,[0,-.01,0],[PI/2,0,0],T2,0,0,14);k.mat('kuze');k.c('#3c2718',.047,.05,.09,[0,-.22,0],0,0,0,12)},
ruk(k){k.mat('kuze');pest(k,'#7d5a46',1.25)},
kladivo(k){k.mat('drevo');k.h('#6b5138',[[0,.14,0],[0,-.05,0],[0,-.36,0]],.017,.02,0,0,6,7);k.mat('kov');k.q('#6b6e74',[0,-.4,0],[.045,.045,.1],0,.9);k.q('#8d9096',[0,-.4,.105],[.05,.05,.012],0,.95)},
kleste(k){k.mat('kov');for(const s of SV)k.h('#4d5056',[[s*.03,.18,0],[s*.012,-.05,0],[-s*.012,-.12,0],[-s*.018,-.3,0]],.0095,.008,.85,0,9,5);k.mat('kov').q('#ff7a2a',[0,-.38,0],[.016,.12,.03],0,.2,.9)}};
// ---------- svíčkářka ----------
const svickarka={
telo(k){k.mat('latka');latka(k,'#3f3640',{r:v=>.15+.24*v**.85,h:1.02,y:1.0,n:44,m:12,ra:.09,rn:9,trh:.03,sz:.9});latka(k,'#8d8270',{r:v=>.158+.19*v**.8,h:.8,y:.99,a0:-.75,a1:.75,n:16,m:9,ra:.03,trh:.05,sz:.96});k.mat('latka');vl(k,'#4c414c',[[.15,-.94],[.128,-1.06],[.15,-1.24],[.162,-1.33],[.115,-1.4],[.05,-1.45]],[1,1,.74],0,0,20);latka(k,'#5d4d56',{r:v=>.07+.16*v**.6,h:.24,y:1.43,n:34,m:6,ra:.06,rn:8,trh:.04,sx:1.15,sz:.9,z:-.015});k.mat('kost');for(let i=0;i<16;i++){const a=(R()-.5)*1.5,v=R(),r=.17+.17*v;k.h('#e2d6b4',[[sin(a)*r,.92-v*.6,cos(a)*r*.98],[sin(a)*(r+.012),.86-v*.62,cos(a)*(r+.012)]],.011,.006,0,.03,3,5)}k.mat('kov');k.h('#8a6c3c',[[-.1,.96,.13],[-.13,.82,.17],[-.12,.7,.19]],.005,.004,.9,0,6,4);k.t('#8a6c3c',.03,.006,[-.12,.66,.195],[0,.3,0],T2,.9,0,12)},
klob(k){k.mat('srst');k.pl('#a8a196',(u,v)=>{const a=(u-.5)*T2,g=v*PI*.55;return[sin(a)*sin(g)*.09,.14+cos(g)*.12+(cos(a)>0?hl(.5,1,cos(a))*hl(.6,1,v)*.05:0),cos(a)*sin(g)*.1-.014]},36,12);k.b('#a8a196',[0,.1,-.115],[.05,.045,.04],0,0,0,6);
 // klobouk se širokou krempou, na krempě svíce a stékající vosk
 k.mat('latka');const kr=(u,v,o)=>{const a=u*T2,r=.09+.235*v;return[sin(a)*r*1.05,.205+.02*sin(a*2+.6)*v-.035*v*v+.012*sin(a*5)*v*v+o,cos(a)*r-.012]};k.pl('#2f2830',(u,v)=>kr(u,v,.004),54,7);k.pl('#231d24',(u,v)=>kr(1-u,v,-.004),54,5);k.o('#2f2830',[[.098,.0],[.1,.05],[.088,.11],[.05,.128],[0,.13]],[0,.205,-.012],0,[1,1,1.08],0,0,26);k.t('#5d4d56',.1,.011,[0,.222,-.012],[PI/2,0,0],T2,0,0,24);
 for(const[a,q,h]of[[-2.5,.78,.09],[-1.75,.86,.06],[-1.05,.8,.11],[1.0,.84,.07],[1.6,.78,.12],[2.35,.86,.08],[3.1,.76,.1]]){const p=kr(((a/T2)+1)%1,q,.004);svicka(k,p[0],p[1],p[2],h,.0175);const e=kr(((a/T2)+1)%1,1,0);k.mat('kost').h('#e2d6b4',[[p[0]*1.05,p[1]+.004,p[2]*1.05],[e[0],e[1],e[2]],[e[0]*1.01,e[1]-.02-R()*.03,e[2]*1.01]],.0105,.0045,0,.04,7,5)}svicka(k,.02,.332,-.01,.13,.021)},
ram(k){k.mat('latka');rukav(k,'#4c414c',.27,.062,.052)},pre(k){k.mat('latka');vl(k,'#4c414c',[[0,-.04],[.054,-.02],[.055,.08],[.068,.17],[.064,.18]],[1,1,1],0,0,14);k.mat('kuze');k.c('#b0907c',.025,.031,.11,[0,-.215,0],0,0,0,10)},
ruk(k){k.mat('kuze');prsty(k,'#b0907c',{v:1.0,zat:1.4})},
knot(k){k.mat('kost');svicka(k,0,-.2,.0,.16,.018,0);k.mat('latka').h('#b3a27c',[[0,-.04,0],[0,.03,0]],.003,.003,0,0,2,3)}};
// ---------- převozník ----------
const prevoz={
telo(k){k.mat('latka');latka(k,'#39404a',{r:v=>.17+.24*v**.9,h:1.2,y:1.2,n:46,m:13,ra:.09,rn:8,trh:.14,sz:.92});latka(k,'#2c323b',{r:v=>.09+.26*v**.7,h:.62,y:1.55,n:44,m:9,ra:.07,rn:9,trh:.12,sx:1.12,sz:.95});vl(k,'#2c323b',[[.15,-1.12],[.19,-1.35],[.13,-1.5],[.08,-1.56]],[1,1,.8],0,0,18);k.mat('latka');for(let i=0;i<3;i++)k.t('#8d7a56',.2+.006*i,.017,[0,1.08-i*.03,.01],[PI/2+j(.1),0,0],T2,0,0,22);k.h('#8d7a56',[[.1,1.05,.19],[.13,.85,.24],[.11,.62,.28]],.014,.012,0,0,7,5);k.mat('kov');for(let i=0;i<7;i++)k.c('#a07a3e',.019,.019,.004,[.02+.045*(i%4),.99-.03*(i%3),.215],[PI/2,0,j(1)],.9,0,10)},
klob(k){k.mat('latka');latka(k,'#2c323b',{r:v=>.095+.05*v,h:.34,y:.25,a0:.72,a1:5.56,n:30,m:7,ra:.05,trh:.03,sz:1.15,z:-.02});k.h('#39404a',Array.from({length:11},(_,i)=>{const a=(i/10-.5)*2*2.45;return[sin(a)*.1,.115+cos(a)*.15,.07+.02*cos(a)]}),.017,.017,0,0,20,6);
 // slaměný klobouk do špičky
 k.mat('strecha');const sl=(v,a)=>.03+.245*v;for(let r=0;r<6;r++)k.pl(r%2?'#8d7a50':'#a38f60',(u,v)=>{const q=(r+v*1.2)/6,a=u*T2;return[sin(a)*sl(q)*(1+.012*sin(a*37+r)),.36-q*.17+.012*(1-v)+.004*sin(a*29+r*2),cos(a)*sl(q)-.012]},52,2);k.c('#8d7a50',.012,.03,.05,[0,.375,-.012],0,0,0,8)},
ram(k){k.mat('latka');rukav(k,'#39404a',.3,.075,.07)},pre(k){k.mat('latka');vl(k,'#39404a',[[0,-.05],[.066,-.03],[.07,.06],[.095,.2],[.1,.25],[.085,.24]],[1,1,1],0,0,16);k.mat('kuze').c('#a08a78',.024,.03,.1,[0,-.255,0],0,0,0,10)},
ruk(k){k.mat('kuze');pest(k,'#a08a78',1)},
tyc(k){k.mat('drevo');k.h('#6b553d',[[0,2.5,0],[.015,1.4,.01],[-.01,.4,0],[0,-.35,0]],.026,.03,0,0,16,7);k.mat('kov');k.h('#4d5056',[[0,2.42,0],[.0,2.5,.12],[.0,2.44,.24],[.0,2.36,.25]],.012,.01,.85,0,9,5)},
lucerna(k){k.mat('kov');k.t('#4d5056',.03,.005,[0,-.02,0],0,T2,.85,0,12);k.c('#4d5056',.03,.075,.05,[0,-.075,0],0,.85,0,10);k.mat('sklo').c('#ffcf86',.056,.056,.15,[0,-.175,0],0,0,.7,12);k.mat('kov');for(let i=0;i<5;i++){const a=i*1.257;k.h('#4d5056',[[sin(a)*.064,-.095,cos(a)*.064],[sin(a)*.064,-.255,cos(a)*.064]],.006,.006,.85,0,2,4)}k.c('#4d5056',.07,.075,.03,[0,-.265,0],0,.85,0,10);k.mat('kost').b('#fff2cc',[0,-.17,0],[.018,.042,.018],0,0,1,3)}};
// ---------- Smrt ----------
// dlouhé bílé ruce na okraji studny; tvář (je hrobníkova) se ukáže až ve třetím jednání a kreslí ji dvur.js z dílů hrdiny
const smrt={
ruka(k){k.mat('kost');const c='#cfc9c2';k.b(c,[0,.015,-.02],[.055,.022,.06],0,0,0,6);for(let i=0;i<4;i++){const x=-.042+i*.028,l=.13+(i==1||i==2?.022:0);k.h(c,[[x,.02,.03],[x*1.15,.05,.03+l*.45],[x*1.2,.018,.03+l*.85],[x*1.2,-.045,.03+l]],.0115,.007,0,0,10,6);k.b('#b8b0a8',[x*1.15,.05,.03+l*.45],.0135,0,0,0,3);k.b('#8d8780',[x*1.2,-.05,.034+l],[.0062,.014,.005],[.4,0,0],0,0,3)}k.h(c,[[.05,.01,-.01],[.085,.03,.03],[.09,.0,.075]],.012,.007,0,0,7,5);k.mat('latka');vl(k,'#23262c',[[.034,.0],[.05,.03],[.062,.18],[.075,.42]],[1,1,1],[0,.0,-.06],[.95,0,0],14);for(let i=0;i<8;i++){const a=i*.785;k.h('#23262c',[[cos(a)*.04,.02+sin(a)*.02,-.05],[cos(a)*.046,.01+sin(a)*.025,-.01-R()*.03]],.008,.002,0,0,2,3)}}};
export const LIDE={nell,kovar,svickarka,prevoz,smrt};
export function postavLidi(hu){const o={};for(const p in LIDE){o[p]={};for(const d in LIDE[p]){const k=new Kus({v:0,hu});LIDE[p][d](k);o[p][d]=k.hotovo()}Object.assign(o[p],LICE[p]?.(hu<.6?.5:1))}return o}
// ---------- pohyb ----------
const V=new T.Vector3,Mi=new T.Matrix4,uh=a=>((a+PI)%T2+T2)%T2-PI;
// dvě kosti od ramene k zápěstí, souřadnice v soustavě r
const paze=(put,r,a,b,l1,l2,p,ru='ruk',h=[0,0,0])=>{const[m,n]=ik(r,...a,...b,l1,l2,...p,1);put('ram',m);put('pre',n);const e=kost(n,0,-l2,0,...h);if(ru)put(ru,e);return e};
// stav hlavy: otáčí se za tím, kdo je blízko; mrk = zavřená víčka
const hlavaK=(o,t,dt,cil,mez=1)=>{o.hy??=0;o.hx??=0;o.mr??=2;const y=cil?cl(uh(cil[0]),-mez,mez):.22*sin(t*.31+o.f)*mez,x=cil?cl(cil[1],-.35,.35):.04*sin(t*.43+o.f);o.hy+=(y-o.hy)*min(1,dt*3.4);o.hx+=(x-o.hx)*min(1,dt*3.4);if((o.mr-=dt)<0)o.mr=2.2+3.4*Math.random();return o.mr<.13};
// mimika: řeč po slabikách, mrkání, pohled na toho, kdo je blízko, a drobné těkání. o.radek = {n pořadí řádku, d jak dlouho se říká}
export function mimika(o,t,dt,cil,ml,r,S={}){const k=(n,c,v)=>o[n]=(o[n]||0)+(c-(o[n]||0))*min(1,dt*v);if(r&&r.n!=o.rn){o.rn=r.n;o.rt=0}o.rt=(o.rt||0)+dt;const re=ml&&o.rt<(r?.d||2.5),sl=re&&sin(t*2.3+o.f)+sin(t*3.7)>-1.1?max(0,.34+.42*sin(t*12.7+1.6*sin(t*4.1))+.24*sin(t*19.3)):0;k('us',sl*(S.us??1),22);k('sm',(S.sm??0)+(re?.3+.3*sin(t*.9+o.f):ml?.45:.12*sin(t*.23+o.f)),4);k('ob',re?max(0,sin(t*1.7+o.f))*.7*(o.rt<.9?1.6:1):S.ob||0,7);
 if((o.tk=(o.tk??0)-dt)<0){o.tk=.5+2.2*Math.random();o.tx=(Math.random()-.5)*(cil?.22:1);o.ty=(Math.random()-.5)*(cil?.14:.5)}k('px',cl((cil?uh(cil[0])-o.hy:0)*2.2,-.9,.9)+o.tx,26);k('py',o.ty+(cil?0:-.25),26);const m=o.mr<.17?sin(PI*cl(o.mr/.17,0,1))**.55:0;return{us:o.us,sm:cl(o.sm,-.4,1),mr:max(m,S.mr||0),ob:cl(o.ob,0,1),px:o.px,py:o.py}}
// o: {x,z,a,f,...} místo; cil: [úhel, sklon] k hráči; ml = právě mluví. put(díl, matice)
export const POHYB={
nell(o,t,dt,cil,ml,put){const s=1.27,d=sin(t*1.25),r=kost(null,o.x,.58,o.z,0,o.a,0,s),b=kost(r,0,0,-.13,-.16+.012*d,0,0);put('telo',kost(r,0,0,-.05,0,0,0));put('sal',kost(b,0,0,.0,0,0,0,1+.004*d));const mr=hlavaK(o,t,dt,cil,1.15),h=kost(b,0,.452+.004*d,-.006,.11+o.hx+(ml?.03*sin(t*3.1)*sin(t*1.9):0)+.02*sin(t*.5),o.hy*.8,.07*sin(t*.37)+o.hy*.1);put('hlava',h);put('vlasy',h);put('klob',h);
 // hrnek v dlaních, občas se napije
 o.pit??=6;o.pit-=dt;const p=o.pit<2.6&&!ml?hl(2.6,1.9,o.pit)*hl(0,.6,o.pit):0;if(o.pit<0)o.pit=9+9*Math.random();const cx=0,cy=.2+.2*p,cz=.25-.05*p;for(const q of SV){const[m,n]=ik(b,q*.13,.335,.02,q*.052,cy-.02,cz-.03,.21,.235,q*.8,-.6,-.2,1);put('nad',m);put('paze',n)}put('hrnek',kost(b,cx,cy,cz,.1-.6*p,.8,0));for(const q of SV)put('bota',kost(r,q*.085,.135,.8,-1.42+.02*sin(t*.8+q),q*.16,0));return{h,hrnek:[cx,cy,cz],b}},
kovar(o,t,dt,cil,ml,put){const s=1.36,d=sin(t*1.1);o.ko??=0;const kl=ml||cil&&abs(cil[0])<2.6&&cil[2]<2.6;o.ku=(o.ku??1)+((kl?0:1)-(o.ku??1))*min(1,dt*3);o.ko+=dt*(.35+.65*o.ku)*(o.ku>.05?1:0);const c=o.ko%2.6,ra=o.ku>.4&&c<1.5?c%.75:9,z=ra<.42?hl(0,.42,ra):ra<.5?1-hl(.42,.5,ra):0;o.uder=ra>=.5&&(o.rp||0)<.5&&ra<.7;o.rp=ra;
 const r=kost(null,o.x,0,o.z,0,o.a,0,s),b=kost(r,0,.0,0,.04+.03*z*-1+.008*d,.12*z,0);put('telo',b);hlavaK(o,t,dt,cil&&kl?cil:null,.9);const h=kost(b,0,1.53,.02,(o.ku>.4?.28:.02)+o.hx*.4+(ml?.03*sin(t*4.7)*sin(t*1.7):0),o.hy*(1-o.ku*.8),.1*(1-o.ku)*sin(t*.4));put('hlava',h);put('vlasy',h);put('klob',h);
 const hx=-.17-.08*z,hy=.93+.6*z,hz=.27-.12*z,hu=-1.22-1.25*z;paze(put,b,[-.27,1.4,0],[hx,hy+.03,hz-.03],.27,.3,[-1,-.5,-.6],null);put('ruk',kost(b,hx,hy+.045,hz,hu,.28,0));put('kladivo',kost(b,hx,hy,hz,hu,.28,0));
 paze(put,b,[.27,1.4,0],[.16,.93,.29],.27,.3,[1,-.4,-.7],'ruk',[-.5,0,-.35]);put('kleste',kost(b,.15,.875,.32,-1.28,-.42,0));return{h,b}},
svickarka(o,t,dt,cil,ml,put){const s=1.3,d=sin(t*1.05),r=kost(null,o.x,0,o.z,0,o.a,0,s),b=kost(r,0,0,0,.05+.007*d,.03*sin(t*.6),0);put('telo',b);const mr=hlavaK(o,t,dt,cil,1),h=kost(b,0,1.43,.012,.1+o.hx+(ml?.03*sin(t*5)*sin(t*2.1):0),o.hy,.05*sin(t*.45));put('hlava',h);put('vlasy',h);put('klob',h);
 // namáčí knot do vosku
 const c=(t*.42)%1,z=cil&&cil[2]<2.4||ml?.75:hl(.0,.25,c)*(1-hl(.55,.85,c));o.ns=(o.ns??0)+(z-(o.ns??0))*min(1,dt*4);const e=paze(put,b,[-.16,1.31,0],[-.17,1.02+.16*o.ns,.4],.28,.26,[-1,-.7,-.3],'ruk',[-1.35,0,0]);put('knot',kost(e,0,-.1,.02,1.35,0,0));paze(put,b,[.16,1.31,0],[.12+.02*d,1.0,.33],.28,.26,[1,-.7,-.3],'ruk',[-1.1,0,.3]);return{h,b}},
prevoz(o,t,dt,cil,ml,put){const s=1.34,d=sin(t*.9),r=kost(null,o.x,o.y||0,o.z,0,o.a,0,s),b=kost(r,0,0,0,.03+.008*d,0,.015*sin(t*.5));put('telo',b);hlavaK(o,t,dt,cil,.9);const h=kost(b,0,1.55,.02,.08+o.hx*.6+(ml?.025*sin(t*4)*sin(t*1.5):0),o.hy*.8,.04*sin(t*.35));put('hlava',h);put('vlasy',h);put('klob',h);
 const ty=kost(r,-.36,0,.2,.0,0,.03+.01*d);put('tyc',ty);paze(put,b,[-.19,1.42,0],[-.35,1.25,.17],.3,.29,[-1,-.6,-.2],'ruk',[-.5,0,0]);paze(put,b,[.19,1.42,0],[-.31,1.0,.2],.3,.29,[1,-.8,.2],'ruk',[-.8,0,-.5]);const lu=kost(ty,0,2.34,.25,.08*sin(t*1.7),0,.1*sin(t*1.3));put('lucerna',lu);V.setFromMatrixPosition(lu);return{h,b,lu:[V.x,V.y-.24,V.z]}}};
