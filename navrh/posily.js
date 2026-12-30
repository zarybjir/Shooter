import{zaloz}from'./talenty.js';
// Růst hrdiny: řemesla, vlastnosti a posily za úroveň, truhly a kram mezi vlnami. Obrazovky kreslí rozhrani.js, tady jsou jen pravidla.
import{R,floor,round,min,max,los,mich,vaha}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ZB,EF,SP,MAXE,nova,duseZ,pridej,spoje}from'./zbrane.js';import{RE}from'./relikvie.js';
// vlastnost: [název, jednotka, přírůstek podle vzácnosti I–IV, výklad, znak]
export const ST={
zivot:['Health','',[3,5,8,13],'Maximum health','srdce'],regen:['Regeneration','',[2,3,4,6],'Health per fifteen seconds','kapka'],kradez:['Life steal','%',[1,2,3,4],'Chance to heal on hit','zub'],pancir:['Armor','',[1,2,3,5],'Reduces damage taken','stit'],
sila:['Damage','%',[6,10,15,24],'All weapons and souls','mec'],tempo:['Fire rate','%',[6,10,15,24],'Faster shots and reloads','naboj'],krit:['Critical hit','%',[4,6,10,16],'Chance of 2.2× damage','oko'],dosah:['Range','%',[10,16,24,36],'Shots fly farther','sip'],
vybuch:['Explosions','%',[12,20,30,48],'Explosion damage and size','bomba'],zivly:['Elements','%',[12,20,30,48],'Fire, lightning, frost and plague','plamen'],lopata:['Shovel','%',[18,30,45,70],'Strikes and deflected shots','lopata'],zar:['Heat','%',[12,20,30,48],'Special charges faster','hvezda'],
pohyb:['Move speed','%',[3,5,8,12],'','bota'],stesti:['Luck','',[8,14,22,34],'Rarer upgrades, more health drops','jetel'],sklizen:['Income','',[4,7,11,17],'Coins after each wave','mince'],magnet:['Pickup range','%',[25,40,60,90],'Coins fly in from farther away','magnet']};
export const VZ=['','I','II','III','IV'];
export const REM={hrobnik:['Gravedigger','Balanced start','+5 health, +3 income',{zivot:5,sklizen:3}],kopac:['Digger','Shovel as the main weapon','+90% shovel, +2 armor, −15% fire rate',{lopata:90,pancir:2,tempo:-15}],posel:['Messenger','Fast but fragile','+14% move speed, +10% fire rate, −6 health',{pohyb:14,tempo:10,zivot:-6}],zvonik:['Bell ringer','Relies on specials','+70% heat, +20% explosions, −10% damage',{zar:70,vybuch:20,sila:-10}],vdovec:['Widower','Two random souls at the start','Two souls, +15% elements, −5 health',{zivly:15,zivot:-5},2],kramar:['Peddler','Invests in the future','+12 income, −15% prices, −15% damage',{sklizen:12,sila:-15},0,.85]};
export const OBT={klidna:['Calm',{hp:.85,dm:.85,n:.95}],bezna:['Normal',{hp:1,dm:1,n:1}],kruta:['Brutal',{hp:1.3,dm:1.35,n:1.15}]};
export const BRAS=6,potreba=l=>round(9+6*l+.95*l*l);
export function posily(C){
const st=C.stat=k=>C.G.st[k]||0,zd=()=>C.G.vi;
// vzácnost posily: roste s vlnou a štěstím, každá pátá úroveň má jistotu
function vzac(jis=1){const m=1+st('stesti')/100,v=zd(),q=R()*100;return max(jis,q<min(9,max(0,v-6)*.9)*m?4:q<min(28,max(0,v-1)*2.4)*m?3:q<min(58,14+v*4)*m?2:1)}
function losPosil(){const G=C.G,l=G.lv-G.urov+1,j=l%10==0?3:l%5==0?2:1,k=mich(Object.keys(ST)),bl=k.filter(q=>['zivot','regen','kradez','pancir'].includes(q)),o=[bl[0],...k.filter(q=>q!=bl[0]).slice(0,3)];return mich(o).map(k=>{const v=vzac(j);return{k,v,n:ST[k][2][v-1]}})}
const sleva=()=>(C.G.up.sleva?.75:1)*(REM[C.G.rem]?.[5]||1),cenaR=k=>round([0,24,42,30][RE[k][2]]*(1+.13*zd())*sleva()),cenaZ=w=>round((19+13*(w.ur-1)+8*(Object.keys(w.ef).length))*(1+.06*zd())*sleva());
const prodej=o=>max(1,round((o.typ=='zbran'?cenaZ(o.w):cenaR(o.k))*.4));
// zbraň: co třetí doplňuje rozdělané spojení duší
function zbran(plus=0){const G=C.G,m=1+st('stesti')/100;if(!G.pytel.length)G.pytel=mich(Object.keys(ZB));let id;if(R()<.34){const c=Object.keys(ZB).filter(z=>{const e=ZB[z].e;return!G.D[e]&&Object.values(SP).some(s=>s[0].includes(e)&&s[0].every(q=>q==e||G.D[q]>0))});id=los(c)}id=id||G.pytel.pop();const u=1+floor((zd()+R()*2.4)/3.1)+plus+(R()<.1*m),w=nova(id,u);if(zd()>2&&R()<.07+.02*zd())w.ef[los(Object.keys(EF).filter(q=>q!=ZB[id].e))]=1;return w}
function relikvie(){const G=C.G;if(!G.pytR.length)G.pytR=mich(Object.keys(RE).filter(k=>!((RE[k][2]==3||['zlom','mapa','rubas','andel','pouzd','sleva'].includes(k))&&G.up[k])&&!(RE[k][2]==3&&R()<.5)));return G.pytR.pop()}
const zbozi=(z=R()<.5)=>{if(z){const w=zbran();return{typ:'zbran',w,cena:cenaZ(w)}}const k=relikvie();return{typ:'relikv',k,cena:cenaR(k)}};
// ---------- průchod obrazovkami: start, truhly, posily, kram ----------
function otevri(){const G=C.G,M=G.mz={krok:'',pre:0,truh:null,pos:null,zb:null};G.stav='mezi';const s=round(st('sklizen')*(1+.03*zd()));if(s>0&&G.vlHot){G.mince+=s;G.sklM=s}else G.sklM=0;dalsi()}
function dalsi(){const G=C.G,M=G.mz;if(G.truhly.length){G.truhly.pop();M.krok='truhla';M.truh=R()<.5?{typ:'zbran',w:zbran()}:{typ:'relikv',k:relikvie()};ruch('rakev')}else if(G.urov>0){M.krok='posila';M.pos=losPosil()}else{M.krok='kram';if(!M.zb)M.zb=[...(G.drz||[]),...Array.from({length:5},(_,i)=>zbozi(i<2?true:i<4?false:undefined))].slice(0,5)}C.ui.mezi(G)}
const cenaP=()=>round((2+zd()*.55)*(1+C.G.mz.pre*.75)),cenaK=w=>round((16+13*w.ur)*(1+.05*zd())*sleva()),maxU=()=>2+floor((zd()+1)/2.6);
function prehod(){const G=C.G,M=G.mz,c=cenaP();if(G.mince<c){ruch('prazdno');return}G.mince-=c;M.pre++;ruch('vym');if(M.krok=='posila')M.pos=losPosil();else M.zb=M.zb.map(o=>o&&o.drz?o:zbozi());C.ui.mezi(G)}
function posila(i){const G=C.G,p=G.mz.pos[i];pridejS(p.k,p.n);G.urov--;ruch('vezmi');dalsi()}
function pridejS(k,n){const G=C.G,h=G.h;G.st[k]=(G.st[k]||0)+n;C.prepocti();if(k=='zivot'){if(n>0)h.hp+=n;h.hp=min(h.hp,h.mhp)}}
// vzít zbraň: do volného místa, stejná se spojí (vyšší úroveň a duše), jinak se zbraň v ruce roztaví
const kam=w=>{const G=C.G,s=G.h.zbr.findIndex(q=>q.id==w.id);return s>=0?['spoj',s]:G.h.zbr.length<C.zmax()?['volno',-1]:['vymen',G.h.iz]};
// brašna unese šest druhů duší; nový druh vytlačí nejslabší (nejnižší stupeň, nejmíň spojení)
const vytlaci=q=>{const G=C.G,D=G.duse,n=Object.keys(duseZ(q)).filter(k=>!D[k]),m=Object.keys(D).length+n.length-BRAS;if(m<=0)return[];return Object.keys(D).map(k=>[k,D[k]*10+spoje(G.D).filter(s=>SP[s][0].includes(k)).length]).sort((a,b)=>a[1]-b[1]).slice(0,m).map(a=>a[0])};
function pust(q){const G=C.G;for(const k of vytlaci(q))delete G.duse[k];pridej(G.duse,duseZ(q));if(G.up.zlab){const l=Object.keys(EF).filter(e=>G.D[e]>0&&(G.duse[e]||0)<MAXE);if(l.length)pridej(G.duse,{[los(l)]:G.up.zlab})}G.tav++}
function vezmi(o,jak){const G=C.G,h=G.h,pred=spoje(G.D);if(o.typ=='relikv'){G.up[o.k]=(G.up[o.k]||0)+1;G.rel.push(o.k);C.Q.vzato(o.k);C.prepocti();ruch('vezmi')}else if(jak=='tav'){pust(o.w);ruch('tav')}else{const[k,i]=kam(o.w);if(k=='spoj'){const w=h.zbr[i];w.ur=max(w.ur,o.w.ur)+1;pust(o.w);ruch('tav')}else if(k=='volno'){h.zbr.push(o.w);h.iz=h.zbr.length-1;ruch('vezmi')}else{pust(h.zbr[i]);h.zbr[i]=o.w;ruch('vezmi')}}C.prepocti(true);const n=spoje(G.D).filter(k=>!pred.includes(k));G.mz.nove=n;return n}
function truhla(jak){const G=C.G,o=G.mz.truh;if(!o)return;if(jak=='prodat'){G.mince+=prodej(o);ruch('mince')}else vezmi(o,jak);G.mz.truh=null;dalsi()}
function koupit(i,jak){const G=C.G,o=G.mz.zb[i];if(!o)return;if(G.mince<o.cena){ruch('prazdno');C.ui.chybi(o.cena-G.mince);return}G.mince-=o.cena;G.mz.zb[i]=null;vezmi(o,jak);C.ui.mezi(G)}
function drz(i){const o=C.G.mz.zb[i];ruch('paka');if(o)o.drz=!o.drz;C.ui.mezi(C.G)}
function kovat(i){const G=C.G,w=G.h.zbr[i],c=cenaK(w);if(w.ur>=maxU()||G.mince<c){ruch('prazdno');if(w.ur<maxU())C.ui.chybi(c-G.mince);return}G.mince-=c;w.ur++;C.prepocti(true);ruch('tav');C.ui.mezi(G)}
function prodat(i){const G=C.G,h=G.h;if(h.zbr.length<2)return;const w=h.zbr[i];G.mince+=prodej({typ:'zbran',w});h.zbr.splice(i,1);h.iz=0;C.prepocti(true);ruch('mince');C.ui.mezi(G)}
function vyber(i){C.G.h.iz=i;C.ui.zbrane(C.G);C.ui.mezi(C.G)}
// začátek běhu: řemeslo, obtížnost a jedna ze tří zbraní
function start(rem='hrobnik',obt='bezna'){const G=C.G;G.stav='mezi';G.mz={krok:'start',rem,obt,zbr:['svice',...mich(Object.keys(ZB).filter(x=>x!='svice')).slice(0,3)]};C.ui.mezi(G)}
function zacni(id){const G=C.G,M=G.mz,r=REM[M.rem];G.rem=M.rem;if(!G.tal)zaloz(G);G.obt=M.obt;G.ob=OBT[M.obt][1];G.h.zbr=[nova(id)];G.h.iz=0;for(const k in r[3])G.st[k]=(G.st[k]||0)+r[3][k];if(r[4])for(const k of mich(Object.keys(EF).filter(q=>q!=ZB[id].e)).slice(0,r[4]))G.duse[k]=1;C.prepocti(true);G.h.hp=G.h.mhp;ruch('vezmi');G.mz=null;C.patro(0)}
function hotovo(){const G=C.G;G.drz=(G.mz.zb||[]).filter(o=>o&&o.drz);G.mz=null;C.dalsiVlna()}
return{start,zacni,otevri,dalsi,prehod,posila,truhla,koupit,drz,kovat,prodat,vyber,hotovo,cenaP,cenaK,maxU,prodej,kam,vytlaci,vezmi,zbran,relikvie,pridejS}}
