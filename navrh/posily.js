import{zaloz}from'./talenty.js';import{UD,dalsiUd}from'./udalosti.js';import{maZb,maRe,kap}from'./skutky.js';import{videl,pric}from'./ulozeni.js';import{slozMn}from'./zmeny.js';import{svet,svetN,text}from'./seminko.js';
// Růst hrdiny: řemesla, vlastnosti a posily za úroveň, truhly a kram mezi vlnami. Obrazovky kreslí rozhrani.js, tady jsou jen pravidla.
import{ZVYK,volneZ}from'./zvyky.js';import{R,floor,round,min,max,los,mich,vaha}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ZB,EF,SP,EVO,MAXE,nova,duseZ,pridej,spoje,jdeEvo}from'./zbrane.js';import{RE,SI,TROFEJ}from'./relikvie.js';
// vlastnost: [název, jednotka, přírůstek podle vzácnosti I–IV, výklad, znak]
export const ST={
zivot:['Health','',[7,11,17,27],'Maximum health','srdce'],regen:['Regeneration','',[4,6,9,13],'Health per fifteen seconds','kapka'],kradez:['Life steal','%',[2,3,5,7],'Chance to heal on hit','zub'],pancir:['Armor','',[2,4,6,10],'Reduces damage taken','stit'],
sila:['Damage','%',[14,22,34,52],'All weapons and souls','mec'],tempo:['Fire rate','%',[14,22,34,52],'Faster shots and reloads','naboj'],krit:['Critical hit','%',[9,14,22,34],'Chance of 2.2× damage','oko'],dosah:['Range','%',[22,34,50,75],'Shots fly farther','sip'],
vybuch:['Explosions','%',[28,44,66,100],'Explosion damage and size','bomba'],zivly:['Elements','%',[28,44,66,100],'Fire, lightning, frost and plague','plamen'],lopata:['Shovel','%',[40,65,100,150],'Strikes and deflected shots','lopata'],zar:['Charge','%',[28,44,66,100],'Secondary attacks charge faster','hvezda'],duch:['Haunting','%',[28,44,66,100],'Damage of floating weapons','duch'],
pohyb:['Move speed','%',[6,9,14,20],'','bota'],stesti:['Luck','',[18,30,46,70],'Rarer upgrades, more health drops','jetel'],sklizen:['Income','',[8,14,22,34],'Coins after each hall or wave','mince'],magnet:['Pickup range','%',[50,80,120,180],'Coins fly in from farther away','magnet']};
export const VZ=['','I','II','III','IV'];
export const REM={hrobnik:['Gravedigger','Shovel and gun in equal measure','+5 health, +3 income',{zivot:5,sklizen:3}],kopac:['Digger','Shovel as the main weapon','+75% shovel, +1 armor, −15% fire rate',{lopata:75,pancir:1,tempo:-15}],posel:['Messenger','Fast on foot and on the trigger','+14% move speed, +15% fire rate, +3 health, +2% life steal',{pohyb:14,tempo:15,zivot:3,kradez:2}],zvonik:['Bell ringer','Relies on secondary attacks','+70% charge, +20% explosions, −10% damage',{zar:70,vybuch:20,sila:-10}],vdovec:['Widower','Two random souls at the start','Two souls, +15% elements, −5 health',{zivly:15,zivot:-5},2],kramar:['Peddler','Invests in the future','+12 income, −15% prices, +3 health, −15% shovel',{sklizen:12,zivot:3,lopata:-15},0,.85],medium:['Medium','Lets the weapons do the work','+45% haunting, fourth weapon slot, −15% damage',{duch:45,sila:-15}]};
export const OBT={klidna:['Calm',{hp:.85,dm:.9,n:.9}],bezna:['Normal',{hp:1.1,dm:1.35,n:1}],kruta:['Brutal',{hp:1.5,dm:1.85,n:1.2}]};
// odměny za místnost nebo vlnu: [název, výklad, znak, barva]
export const ODM={zbran:['Weapon','Choose a weapon','o_zbran','#c8bca0'],relikvie:['Relic','Choose a relic','o_relikvie','#cfa552'],duse:['Soul','Choose a soul','o_duse','#9fd8ff'],posila:['Blessing','Choose a habit or a stronger upgrade','o_posila','#a080bc'],bod:['Insight','3 talent points','o_bod','#a9ecc2'],mince:['Coins','A heap of coins','mince','#e0b050'],zivot:['Rest','Restores health, +3 maximum','srdce','#d8685c'],klic:['Key','Opens the treasure room','klic','#cfa552'],trofej:['Trophy','Something it was buried with','o_relikvie','#ffd28a'],dedictvi:['Inheritance','One thing from your own grave','o_relikvie','#cfe0ff']};
export const BRAS=6,potreba=l=>round(110*1.33**l);
export function posily(C){
const st=C.stat=k=>C.G.st[k]||0,zd=()=>C.G.vi,/* úrovně zbraní: v hlubinách asi jedna za patro, běžným tempem by hrdina mrtvým utekl */zdU=()=>zd()<=18?zd():18+(zd()-18)*.4;
// vzácnost posily: roste s vlnou a štěstím, každá pátá úroveň má jistotu
function vzac(jis=1){const m=1+st('stesti')/100,v=zd(),q=R()*100;return max(jis,q<min(9,max(0,v-6)*.9)*m?4:q<min(28,max(0,v-1)*2.4)*m?3:q<min(58,14+v*4)*m?2:1)}
// každá nabídka má nejvýš jeden zvyk (pravidlo), požehnání dva; dosah mincí a štěstí se do nabídky nedávají, v souboji je hráč nepozná
const NUDA=['magnet','stesti'],losZvyk=n=>mich(volneZ(C.G)).slice(0,n).map(k=>({k:'zv',z:k,v:3}));
function losPosil(bezZ){const G=C.G,l=G.lv-G.urov+1,j=l%10==0?3:l%5==0?2:1,k=mich(Object.keys(ST).filter(q=>!NUDA.includes(q))),bl=k.filter(q=>['zivot','regen','kradez','pancir'].includes(q)),o=[bl[0],...k.filter(q=>q!=bl[0]).slice(0,3)];const z=bezZ?null:losStupen();if(z)o.pop();const l2=mich(o).map(k=>{const v=vzac(j);return{k,v,n:ST[k][2][v-1]}});if(z)l2.unshift(z);const q=bezZ?[]:losZvyk(1);if(q.length)l2[l2.length-1]=q[0];return l2}
// úroveň zbraně mezi posilami: náhodně základní, nebo sekundární útok jedné z nesených zbraní
const losStupen=()=>{const h=C.G.h,l=[];h.zbr.forEach((w,i)=>{for(const d of['ur','u2'])if(w[d]<maxU())l.push({k:'zb',i,d,v:2})});return los(l)},zvedni=(w,d)=>{w[d]++;C.G.kov=(C.G.kov||0)+1;C.prepocti(true);w.zar=max(w.zar,60)};
const sleva=()=>C.G.mn.cena*(C.G.up.sleva?.6:1)*(REM[C.G.rem]?.[5]||1),/* v hlubinách ceny rostou, jinak se každé patro koupilo deset relikvií */drah=()=>1+.3*max(0,(C.G.hlub||1)-1),cenaR=k=>round([0,52,80,58][RE[k][2]]*(1+.13*zd())*sleva()*drah()),cenaZ=w=>round((19+13*(w.ur-1)+8*(Object.keys(w.ef).length)+8*(w.u2-1))*(1+.06*zd())*sleva()*drah());
const prodej=o=>max(1,round((o.typ=='zbran'?cenaZ(o.w):cenaR(o.k))*.4));
// zbraň: co třetí doplňuje rozdělané spojení duší
function zbran(plus=0){const G=C.G,m=1+st('stesti')/100;if(!G.pytel.length)G.pytel=mich(Object.keys(ZB).filter(maZb));let id;if(R()<.34){const c=Object.keys(ZB).filter(maZb).filter(z=>{const e=ZB[z].e;return!G.D[e]&&Object.values(SP).some(s=>s[0].includes(e)&&s[0].every(q=>q==e||G.D[q]>0))});if(c.length)id=los(c)}
 // rozdělaná proměna: občas přijde zbraň, která dá chybějící duši
 if(!id&&R()<.16){const w=los(G.h.zbr.filter(w=>!w.evo));const z=w&&Object.keys(ZB).find(q=>ZB[q].e==EVO[w.id].s);if(z&&maZb(z)&&(G.D[EVO[w.id].s]||0)<2)id=z}
 if(!id&&R()<.13)id=los(G.h.zbr).id;id=id||G.pytel.pop();const u=1+floor((zdU()+R()*2.4)/3.1)+plus+(R()<.1*m),w=nova(id,u,{},max(1,round(u-R()*1.3)));if(zd()>2&&R()<.07+.02*zd())w.ef[los(Object.keys(EF).filter(q=>q!=ZB[id].e))]=1;return w}
function relikvie(){const G=C.G;if(!G.pytR.length)G.pytR=mich(Object.keys(RE).filter(maRe).filter(k=>!RE[k][3]&&!G.up[k]&&!(RE[k][2]==3&&R()<.5)));const k=G.pytR.pop();return k&&G.up[k]?relikvie():k||'zivot'}
const zbozi=(z=R()<.5)=>{if(z){const w=zbran();return{typ:'zbran',w,cena:cenaZ(w)}}const k=relikvie();return{typ:'relikv',k,cena:cenaR(k)}};
// ---------- průchod obrazovkami ----------
// G.mz drží právě otevřenou obrazovku. Po vyřízení truhel a posil se otevře kram (ve vlnách), nebo se hra vrátí do kobky (M.zpet).
const mzn=o=>({krok:'',pre:0,truh:null,pos:null,zb:null,zdarma:volne(),...o});
const volne=()=>kap('prehod')+(C.G.um.e_sle||0);
function otevri(){const G=C.G;G.krizN=1;C.roz?.uloz();G.mz=mzn();G.stav='mezi';const s=round(st('sklizen')*(1+.03*zd()));if(s>0&&G.vlHot){G.mince+=s;G.sklM=s}else G.sklM=0;urok();dalsi()}
// kobka: vyřídí nastřádané truhly a posily a vrátí se do hry
function fronta(){const G=C.G;if(G.prvni==1&&G.mistC>1){G.prvni=2;G.bodN=(G.bodN||0)+3;C.ui.body_?.(G)}if(!G.truhly.length&&!(G.urov>0)&&!G.fronta?.length)return;G.mz=mzn({kob:1});G.stav='mezi';dalsi()}
function otevriKram(b){const G=C.G;if(G.zakV=='bezkramu'){C.ui.vzal('The peddler shakes his head');return}G.mz=mzn({kob:1,b,zb:b.zb||null,krok:'kram'});G.stav='mezi';nabidka();b.zb=G.mz.zb;C.ui.mezi(G)}
function otevriUd(b){const G=C.G;G.mz=mzn({kob:!!b,b,krok:'udalost',u:b?.u||dalsiUd(G)});G.stav='mezi';C.ui.mezi(G)}
function otevriKonec(){const G=C.G;G.mz=mzn({kob:1,krok:'udalost',u:'konec_'});G.stav='mezi';C.ui.mezi(G)}
// kobka: příjem a úroky po každé síni (ve vlnách je vyplácí otevri)
function vynos(){const G=C.G,m0=G.mince,s=round(st('sklizen')*(1+.03*zd()));if(s>0){G.mince+=s;G.mincC=(G.mincC||0)+s}urok();const n=G.mince-m0;if(n>0){ruch('mince');C.ui.vzal(`Income: ${n} ${n==1?'coin':'coins'}`);C.ui.mince(G)}}
const urok=()=>{const G=C.G;if(G.um.e_uro){const n=min(10,floor(G.mince*.08));if(n>0){G.mince+=n;G.mincC=(G.mincC||0)+n}}};
function zpet(){const G=C.G;G.mz=null;G.stav='hra';C.ui.zavri()}
const nabidka=()=>{const G=C.G,M=G.mz;if(!M.zb)M.zb=[...(G.drz||[]),...svet('kram'+G.patro+'.'+(M.b?.m?.id??G.vp)+'.'+G.vi,()=>ruzne([...(G.drz||[])],5))].slice(0,5)};
// kram nenabízí dvakrát totéž; l = co už v nabídce leží
const ruzne=(l,n)=>{const o=[],kl=x=>x.typ=='zbran'?x.w.id:x.k;for(let i=0;i<n;i++){let x;for(let g=0;g<14;g++){x=zbozi(i<4);if(![...l,...o].some(q=>q&&kl(q)==kl(x)))break}o.push(x)}return o};
function dalsi(){const G=C.G,M=G.mz;M.vysl=null;
 if(G.fronta?.length){const o=G.fronta.shift(),f=()=>vyber(o.typ,o.v,o);M.krok='odmena';M.odm=o.typ;M.co=o;M.l=o.s?svet('odm'+o.s,f):svetN('odm'+o.typ,f);ruch('rakev')}
 else if(G.truhly.length){G.truhly.pop();M.krok='truhla';M.truh=svetN('truhla',()=>R()<.5?{typ:'zbran',w:zbran()}:{typ:'relikv',k:relikvie()});ruch('rakev')}
 else if(G.urov>0){M.krok='posila';M.pos=svetN('posila',losPosil);M.zdarma=volne()}
 else if(M.kob){zpet();return}
 else{M.krok='kram';M.zdarma=volne();nabidka()}C.ui.mezi(G)}
// odměna: výběr jedné z několika věcí
function vyber(typ,vz=0,co){if(typ=='dedictvi')return C.hrob.vyber(co.d);if(typ=='trofej'){const l=[{typ:'relikv',k:TROFEJ[co.k]}].filter(o=>o.k&&!C.G.up[o.k]);for(let g=0;g<60&&l.length<max(2,3+C.G.mn.vyb);g++){const k=relikvie();if(RE[k][2]>=(g<40?2:1)&&!l.some(o=>o.k==k))l.push({typ:'relikv',k})}return l}
 const G=C.G,n=max(2,3+(G.um.e_odm||0)+G.mn.vyb),o=[],bez=(f,klic)=>{for(let g=0;g<40&&o.length<n;g++){const q=f();if(q!=null&&!o.some(p=>klic(p)==klic(q)))o.push(q)}};
 if(typ=='zbran')bez(()=>({typ,w:zbran(vz)}),q=>q.w.id);
 else if(typ=='relikvie')bez(()=>{const k=relikvie();return vz&&RE[k][2]<2&&R()<.7?null:{typ:'relikv',k}},q=>q.k);
 else if(typ=='duse')bez(()=>({typ,k:los(Object.keys(EF).filter(k=>(G.D[k]||0)<MAXE)),n:1+(R()<.12+.03*zd())}),q=>q.k);
 else if(typ=='posila'){const l=losPosil(1).map(p=>{const v=min(4,p.v+1);return{typ,k:p.k,v,n:ST[p.k][2][v-1]}}),q=losZvyk(2).map(p=>({typ,...p}));return[...q,...l.slice(q.length)]}
 return o}
function odmena(i){const G=C.G,o=G.mz.l[i];if(!o)return;if(o.typ=='duse'){dejDusi(o.k,o.n);ruch('tav')}else if(o.typ=='posila'){o.k=='zv'?dejZvyk(o.z):pridejS(o.k,o.n);ruch('vezmi')}else vezmi(o);dalsi()}
function odmenaTav(i){const o=C.G.mz.l[i];if(o?.typ=='zbran'){vezmi(o,'tav');dalsi()}}
const nahrada=()=>round(8+zd()*1.6);
function nechat(){const G=C.G,n=nahrada();if(G.mz.odm=='dedictvi'){G.andel=(G.andel||0)+1;G.tajV=(G.tajV||0)+1;if(!G.zkus)pric('tj_klid');C.ui.epitaf?.('It lies down again','It will watch over you on this floor.')}G.mince+=n;G.mincC=(G.mincC||0)+n;ruch('mince');dalsi()}
function dejDusi(k,n=1){const G=C.G;if(G.bezDusi)return;if(!G.duse[k]&&Object.keys(G.duse).length>=bras()){const v=Object.keys(G.duse).map(q=>[q,G.duse[q]*10+spoje(G.D).filter(s=>SP[s][0].includes(q)).length]).sort((a,b)=>a[1]-b[1])[0][0];delete G.duse[v]}const p=spoje(G.D);pridej(G.duse,{[k]:n});C.prepocti(true);if(G.mz)G.mz.nove=spoje(G.D).filter(q=>!p.includes(q))}
// truhla se otevře hned: mince a jedna duše, bez obrazovky
function truhlaHned(){const G=C.G,n=round(9+zd()*1.5),k=svetN('truhlaH',()=>los(Object.keys(EF).filter(k=>(G.D[k]||0)<MAXE)));H.mince(n);if(k)dejDusi(k,1);ruch('rakev');C.ui.vzal(`Chest: ${n} coins${k?`, soul of ${EF[k][0].replace('+','')}`:''}`,true);C.ui.mince(G)}
// události
const H={stat:(k,n)=>pridejS(k,n),zvyk:k=>dejZvyk(k),lec:n=>{const h=C.G.h;h.hp=min(h.mhp,h.hp+round(n*C.G.mn.lec))},zran:n=>{const h=C.G.h;h.hp=max(1,h.hp-n)},mince:n=>{C.G.mince+=n;C.G.mincC=(C.G.mincC||0)+n},prepocti:()=>C.prepocti(true),
 duse(){const G=C.G,k=los(Object.keys(EF).filter(k=>(G.D[k]||0)<MAXE));dejDusi(k,1);return EF[k][0].replace('+','')},
 relikvie(v){const G=C.G;let k=relikvie();if(v)k=los(Object.keys(RE).filter(q=>RE[q][2]==v&&!RE[q][3]&&(v==3||maRe(q))&&!G.up[q])) ||k;this.dejRel(k);return RE[k][0]},
 dejRel(k){vezmi({typ:'relikv',k})},
 ztratRel(v){const G=C.G,k=los(G.rel.filter(q=>!v||RE[q][2]==v));G.rel.splice(G.rel.indexOf(k),1);if((G.up[k]-=SI[k]||1)<=0)delete G.up[k];C.prepocti();return k},
 ztratZbr(){const G=C.G,h=G.h,w=slabaZ();h.zbr=h.zbr.filter(q=>q!=w);h.iz=min(h.iz,h.zbr.length-1);C.prepocti(true);return w},
 ztratDuse(){const G=C.G,k=Object.keys(G.duse).sort((a,b)=>G.duse[a]-G.duse[b])[0];delete G.duse[k];return k},
 promen(){const G=C.G,h=G.h,s=h.zbr[h.iz],w=nova(los(Object.keys(ZB).filter(q=>maZb(q)&&!h.zbr.some(z=>z.id==q))),s.ur+1,{},s.u2+1);h.zbr[h.iz]=w;videl('z',w.id);C.prepocti(true);return w},
 trofej(){const G=C.G,l=Object.values(TROFEJ).filter(k=>!G.up[k]);const k=los(l)||relikvie();this.dejRel(k);return RE[k][0]},pozdeji(n,f){const M=C.G.mz;(C.G.nasl||(C.G.nasl=[])).push({za:n,f,u:M?.krok=='udalost'?M.u:null,i:M?.ui})},
 nahS(){const p=los(losPosil(1));pridejS(p.k,p.n);return `${ST[p.k][0].toLowerCase()} +${p.n}${ST[p.k][1]}`},mapa(t){C.kob?.mapa(t)}};
const jde=(G,v)=>!v[2]||v[2](G);
function udalost(i){const G=C.G,M=G.mz,v=UD[M.u].vol[i];if(M.vysl||!jde(G,v))return;M.ui=i;ruch('tajna');M.vysl=svet('ud'+M.u+i,()=>v[3](H,G));if(M.u!='konec_'){G.udal=(G.udal||0)+1;videl('u',M.u)}if(M.b)M.b.pryc=1;C.prepocti();C.ui.mezi(G)}
function udHotovo(){const G=C.G;if(G.mz.kob)zpet();else{G.mz.krok='';dalsi()}}
const cenaP=()=>C.G.mz.zdarma>0?0:round((2+zd()*.55)*(1+C.G.mz.pre*.75)),cenaK=(w,d='ur')=>round((d=='ur'?16+13*w.ur:12+11*w.u2)*(1+.05*zd())*sleva()),maxU=()=>2+floor((zdU()+1)/2.6);
function prehod(){const G=C.G,M=G.mz,c=cenaP();if(G.mince<c){ruch('prazdno');return}G.mince-=c;if(c)M.pre++;else M.zdarma--;ruch('vym');svetN('prehod',()=>{if(M.krok=='posila')M.pos=losPosil();else if(M.krok=='odmena')M.l=vyber(M.odm,M.co?.v||0,M.co);else{{const d=M.zb.filter(o=>o&&o.drz),q=ruzne(d,M.zb.length);M.zb=M.zb.map((o,i)=>o&&o.drz?o:q[i])}if(M.b)M.b.zb=M.zb}});C.ui.mezi(G)}
function posila(i){const G=C.G,p=G.mz.pos[i];if(p.k=='zb')zvedni(G.h.zbr[p.i],p.d);else if(p.k=='zv')dejZvyk(p.z);else pridejS(p.k,p.n);G.urov--;ruch('vezmi');dalsi()}
const dejZvyk=k=>{const z=C.G.zvyk||(C.G.zvyk={});z[k]=min(2,(z[k]||0)+1)};
function pridejS(k,n){const G=C.G,h=G.h;G.st[k]=(G.st[k]||0)+n;C.prepocti();if(k=='zivot'){if(n>0)h.hp+=n;h.hp=min(h.hp,h.mhp)}}
// vzít zbraň: do volného místa, stejná se spojí (vyšší úroveň a duše), jinak se zbraň v ruce roztaví
const slabaZ=()=>{const h=C.G.h;return h.zbr.filter((_,i)=>i!=h.iz).sort((a,b)=>!!a.evo-!!b.evo||a.ur-b.ur)[0]||h.zbr[h.iz]};
const kam=w=>{const G=C.G,s=G.h.zbr.findIndex(q=>q.id==w.id);return s>=0?['spoj',s]:G.h.zbr.length<C.zmax()?['volno',-1]:['vymen',G.h.zbr.indexOf(slabaZ())]};
const bras=()=>min(BRAS,C.G.mn?.bras||9);
// brašna unese šest druhů duší; nový druh vytlačí nejslabší (nejnižší stupeň, nejmíň spojení)
const vytlaci=q=>{const G=C.G,D=G.duse,n=Object.keys(duseZ(q)).filter(k=>!D[k]),m=Object.keys(D).length+n.length-bras();if(m<=0)return[];return Object.keys(D).map(k=>[k,D[k]*10+spoje(G.D).filter(s=>SP[s][0].includes(k)).length]).sort((a,b)=>a[1]-b[1]).slice(0,m).map(a=>a[0])};
function pust(q){const G=C.G;if(G.bezDusi)return;for(const k of vytlaci(q))delete G.duse[k];pridej(G.duse,duseZ(q));if(G.up.zlab){const l=Object.keys(EF).filter(e=>G.D[e]>0&&(G.duse[e]||0)<MAXE);if(l.length)pridej(G.duse,{[los(l)]:G.up.zlab})}G.tav++}
function vezmi(o,jak){const G=C.G,h=G.h,pred=spoje(G.D);if(o.typ=='relikv'){videl('r',o.k);G.up[o.k]=(G.up[o.k]||0)+(SI[o.k]||1);G.rel.push(o.k);C.Q.vzato(o.k);C.prepocti();ruch('vezmi')}else if(jak=='tav'||G.jedna&&!h.zbr.some(w=>w.id==o.w.id)){pust(o.w);ruch('tav')}else{videl('z',o.w.id);const[k,i]=kam(o.w);if(k=='spoj'){const w=h.zbr[i];w.ur=max(w.ur,o.w.ur)+1;w.u2=max(w.u2,o.w.u2)+1;pust(o.w);ruch('tav')}else if(k=='volno'){h.zbr.push(o.w);ruch('vezmi')}else{pust(h.zbr[i]);h.zbr[i]=o.w;ruch('vezmi')}}C.prepocti(true);const n=spoje(G.D).filter(k=>!pred.includes(k));if(G.mz)G.mz.nove=n;return n}
function truhla(jak){const G=C.G,o=G.mz.truh;if(!o)return;if(jak=='prodat'){G.mince+=prodej(o);ruch('mince')}else vezmi(o,jak);G.mz.truh=null;dalsi()}
// klíčový uzel Blood money: chybějící mince jde doplatit zdravím
const dost=c=>C.G.mince>=c||!!C.G.um.kl_dlu&&C.G.h.hp>Math.ceil((c-C.G.mince)/4);
function plat(c){const G=C.G;if(!dost(c)){ruch('prazdno');C.ui.chybi(c-G.mince);return false}if(G.mince<c){G.h.hp-=Math.ceil((c-G.mince)/4);G.mince=0}else G.mince-=c;return true}
function koupit(i,jak){const G=C.G,o=G.mz.zb[i];if(!o)return;if(!plat(o.cena))return;G.mz.zb[i]=null;vezmi(o,jak);C.ui.mezi(G)}
function drz(i){const o=C.G.mz.zb[i];ruch('paka');if(o)o.drz=!o.drz;C.ui.mezi(C.G)}
function kovat(i,d='ur'){const G=C.G,w=G.h.zbr[i],c=cenaK(w,d);if(w[d]>=maxU()){ruch('prazdno');return}if(!plat(c))return;zvedni(w,d);ruch('tav');C.ui.mezi(G)}
// proměna zbraně: splněná úroveň i duše, platí se jako kování
function promena(i){const G=C.G,w=G.h.zbr[i];if(!jdeEvo(w,G.D)||!plat(cenaK(w)))return;w.evo=1;G.evoN=(G.evoN||0)+1;videl('e',w.id);C.prepocti(true);ruch('tajna');ruch('tav');G.mz.promena=i;C.ui.mezi(G)}
function prodat(i){const G=C.G,h=G.h;if(h.zbr.length<2)return;const w=h.zbr[i];G.mince+=prodej({typ:'zbran',w});h.zbr.splice(i,1);h.iz=min(h.iz>i?h.iz-1:h.iz,h.zbr.length-1);C.prepocti(true);ruch('mince');C.ui.mezi(G)}
function vyberZ(i){const h=C.G.h;C.arz.prepni(i);h.cer=0;C.ui.zbrane(C.G);C.ui.mezi(C.G)}
// ---------- začátek běhu ----------
// volba: {rez, rem, obt, znam, den} z úvodní obrazovky
function start(v){const G=C.G,v1=v.prvni||v.rez!='vlny',n=(v1?3:5)+kap('vyber')/* do podzemí se jde s jednou zbraní, druhou dá první síň; ve vlnách se začíná se dvěma */;G.stav='mezi';const zn=Object.keys(ZB).filter(maZb),pev=v.zbrZ||v.den&&v.zbr;svet('start',()=>{G.mz={krok:'start',...v,zbr:pev||mich(v.prvni?zn.filter(k=>['brok','revo','kuse','samo','kadi'].includes(k)):zn).slice(0,v.prvni?3:n),ma:pev?[...pev]:[],kol:v.prvni?1:pev?pev.length:v1?1:2,rel:kap('relikv')&&!v.den?mich(Object.keys(RE).filter(k=>maRe(k)&&RE[k][2]==1)).slice(0,2):null,relV:null}});C.ui.mezi(G)}
// výběr dvou zbraní: první jde do ruky, druhá létá
function vezmiZ(id){const M=C.G.mz,i=M.ma.indexOf(id);if(M.den)return;if(i>=0)M.ma.splice(i,1);else{if(M.ma.length>=(M.kol||2))M.ma.pop();M.ma.push(id)}ruch('vym');C.ui.mezi(C.G)}
function zacni(){const G=C.G,M=G.mz,r=REM[M.rem];if(M.ma.length<(M.kol||2))return false;G.prvni=M.prvni?1:0;G.rem=M.rem;G.rez=M.rez;G.obt=M.obt;G.den=M.den||0;G.svic=M.svic||0;G.znam=[...(M.znam||[])];G.ob=OBT[M.obt][1];G.zmena=null;slozMn(G);if(!G.tal)zaloz(G);svet('vyprava',()=>vyprav(M,r));G.h.hp=G.h.mhp;ruch('vezmi');G.mz=null;C.patro(0);return true}
function vyprav(M,r){const G=C.G;
 G.h.zbr=M.ma.map(id=>nova(id));G.h.iz=0;for(const id of M.ma)videl('z',id);for(const k in r[3])G.st[k]=(G.st[k]||0)+r[3][k];const pl=(k,n)=>{if(n)G.st[k]=(G.st[k]||0)+n};
 if(!G.den){pl('zivot',3*kap('zdravi'));pl('lopata',12*kap('lopata'));G.mince+=10*kap('mince');G.bodN=2+kap('bod')}else G.bodN=2;if(G.prvni)G.bodN=-1;
 const vl=M.ma.map(id=>ZB[id].e);for(const k of mich(Object.keys(EF).filter(q=>!vl.includes(q))).slice(0,(r[4]||0)+(G.den?0:kap('duse'))))G.duse[k]=1;
 C.prepocti(true);if(M.relV)vezmi({typ:'relikv',k:M.relV});slozMn(G);C.Q.zacatek();if(G.mz)G.mz.nove=null;slozMn(G);C.prepocti(true)}
function hotovo(){const G=C.G;if(G.mz.kob){G.mz.b.zb=G.mz.zb;zpet();return}G.drz=(G.mz.zb||[]).filter(o=>o&&o.drz);C.vln.krizovatka()}
return{start,vynos,truhlaHned,otevriKonec,vezmiZ,zacni,otevri,fronta,otevriKram,otevriUd,udalost,udHotovo,jdeUd:(G,v)=>jde(G,v),odmena,odmenaTav,nechat,nahrada,dalsi,prehod,posila,truhla,koupit,drz,kovat,promena,prodat,vyber:vyberZ,hotovo,cenaP,cenaK,maxU,prodej,kam,vytlaci,vezmi,zbran,relikvie,pridejS,dejZvyk,dost,bras,H,podil:()=>C.arz.sila(),volno:()=>Math.max(0,C.zmax()-C.G.h.zbr.length)}}
