// Ovladače: který se používá, jeho rozložení písmen a paměť nastavení pro každý zvlášť. Jediné místo, které čte navigator.getGamepads, ostatní berou ovladac().
// Čte se logicky: tlačítko 0 je vždy to s písmenem A, 1 s B, 2 s X a 3 s Y, ať leží kdekoli. U Nintenda jsou A s B a X s Y proti Xboxu prohozené.
// Ovladač bez standardního rozložení (mapping není 'standard') se čte přes mapu: vlastní z průvodce (ovla[klíč].map), jinak odhad v ODHADY.
// Nastavení ovladače je v ul.vol.ovla[klíč] (roz rozložení, pa přiřazení, mrt mrtvá zóna, cit rychlost pohledu, vib vibrace, yin obrácená osa), ruční volba v ul.vol.ovl, naposledy použitý v ul.vol.ovN.
import{ul,uloz}from'./ulozeni.js';
const{hypot,min,max}=Math,NI=[1,0,3,2],ted=()=>performance.now();
export const ROZL={xb:'Xbox',ni:'Nintendo',ps:'PlayStation'};
export const OVYCH={roz:'',mrt:.2,cit:1,vib:1,yin:0};
// výrobce a typ z id: Chrome píše „Jméno (STANDARD GAMEPAD Vendor: 045e Product: 02ea)“, Firefox „045e-02ea-Jméno“
const cislo=id=>{const m=/vendor:?\s*([0-9a-f]{4}).*?product:?\s*([0-9a-f]{4})/i.exec(id)||/^([0-9a-f]{4})-([0-9a-f]{4})-/i.exec(id);return m?[m[1].toLowerCase(),m[2].toLowerCase()]:null};
const holy=id=>id.replace(/\(.*?(vendor|standard|xinput).*$/i,'').replace(/^[0-9a-f]{4}-[0-9a-f]{4}-/i,'').replace(/\s+\d+\s*$/,'').trim();
export const klic=g=>{const c=cislo(g.id);return c?c.join('-'):holy(g.id).toLowerCase().replace(/[^a-z0-9]+/g,'-')||'ovladac'};
const steam=g=>{const c=cislo(g.id);return c?c[0]=='28de'&&c[1]=='11ff':/steam virtual/i.test(g.id)};
export function jmeno(g){const c=cislo(g.id)||[],h=holy(g.id);if(steam(g))return'Controller (Steam Input)';
 if(c[0]=='054c'||/dualsense|dualshock|playstation/i.test(h))return/0ce6|0df2/.test(c[1])||/dualsense/i.test(h)?'DualSense':/05c4|09cc/.test(c[1])||/dualshock/i.test(h)?'DualShock 4':'PlayStation controller';
 if(c[0]=='057e'||/nintendo|joy-?con|switch/i.test(h))return/joy-?con/i.test(h)||/2006|2007|200e/.test(c[1])?'Joy-Con':/2009/.test(c[1])||/pro/i.test(h)?'Switch Pro Controller':'Nintendo controller';
 if(c[0]=='28de')return c[1]=='1205'?'Steam Deck':'Steam Controller';if(c[0]=='17ef'||/legion/i.test(h))return'Legion controller';if(c[0]=='2dc8'||/8bitdo/i.test(h))return'8BitDo controller';
 if(c[0]=='045e'||/x-?box|xinput|x360/i.test(h+g.id))return'Xbox controller';return h.length>2?h.slice(0,26).trim():'Controller'}
const odhad=k=>/^054c|dualsense|dualshock|playstation/.test(k)?'ps':/^057e|nintendo|pro-controller|joy-?con/.test(k)?'ni':'xb';
const zive=()=>{try{return[...navigator.getGamepads()].filter(g=>g&&g.connected!==false&&g.buttons.length)}catch{return[]}};
// druhý ovladač se stejným id (dva hráči Steam Inputu) má vlastní záznam s pořadím
const klicL=(g,l=zive())=>{const k=klic(g),n=l.filter(q=>klic(q)==k).findIndex(q=>q.index==g.index);return n>0?k+'#'+(n+1):k};
// Mapa: t[0..16] tlačítka ve standardním pořadí, o[0..3] páčky. Zápis b: číslo tlačítka; a: osa, pr práh a sm směr; h: osa s křížkem jako číslem, hodnota v.
const b=i=>({b:i}),sp=i=>({a:i,pr:.1,sm:1}),kr=(i,sm)=>({a:i,pr:.5*sm,sm}),OSY=[{a:0,sm:1},{a:1,sm:1}];
// ovladače linuxu: xpad a většina režimů X (spouště na osách 2 a 5), a obecné HID (spouště jako tlačítka, mezery na místě C a Z)
const ODHADY=[g=>g.axes.length>=8&&g.buttons.length<=13&&{t:[b(0),b(1),b(2),b(3),b(4),b(5),sp(2),sp(5),b(6),b(7),b(9),b(10),kr(7,-1),kr(7,1),kr(6,-1),kr(6,1),b(8)],o:[...OSY,{a:3,sm:1},{a:4,sm:1}]},
g=>g.buttons.length>=14&&g.axes.length>=6&&{t:[b(0),b(1),b(3),b(4),b(6),b(7),b(8),b(9),b(10),b(11),b(13),b(14),kr(g.axes.length-1,-1),kr(g.axes.length-1,1),kr(g.axes.length-2,-1),kr(g.axes.length-2,1),b(12)],o:[...OSY,{a:2,sm:1},{a:3,sm:1}]}];
const mapa=g=>{const m=ul.vol.ovla?.[klicL(g)]?.map;if(m)return m;if(g.mapping=='standard')return null;for(const f of ODHADY){const q=f(g);if(q)return q}return null};
const ctiT=(g,q)=>{if(!q)return false;if(q.b!=null)return!!g.buttons[q.b]?.pressed;const v=g.axes[q.a]??g.axes[q.h]??0;return q.h!=null?Math.abs(v-q.v)<.3:(v-q.pr)*q.sm>.02};
// stav podle standardních míst: z tlačítka, o páčky
function fyz(g){const m=mapa(g);return m?{z:m.t.map(q=>ctiT(g,q)),o:m.o.map(q=>q?(g.axes[q.a]||0)*q.sm:0),pis:m.pis}:{z:g.buttons.map(q=>q.pressed),o:[0,1,2,3].map(i=>g.axes[i]||0)}}

let vyb=null,blok=null,obr=false,pevny=null,jine={n:0,t:0},stav=new Map,znam=new Set,cekani=null,dvoj=new Map,prvni=true;
const ohlas=(druh,g,o={})=>dispatchEvent(new CustomEvent('ovladac',{detail:{druh,jm:jmeno(g),...o}}));
// nastavení: bez ovladače platí záznam '' (i z dřívější verze, kdy bylo jedno pro všechny), první použitý ovladač ho převezme
const ovla=()=>ul.vol.ovla||(ul.vol.ovla={});
if(!ul.vol.ovla&&(ul.vol.pa||ul.vol.vib!=null)){ovla()['']={...(ul.vol.pa?{pa:ul.vol.pa}:{}),...(ul.vol.vib!=null?{vib:ul.vol.vib}:{}),...(ul.vol.cit!=null?{cit:ul.vol.cit}:{})};delete ul.vol.pa;delete ul.vol.vib}
let kl=ul.vol.ovN||'';
export const prof=()=>ovla()[kl]||(ovla()[kl]={});
export const on=k=>ovla()[kl]?.[k]??OVYCH[k];
export const nastavO=(k,v)=>{prof()[k]=v;uloz();if(k=='roz'){zadrz();zmena()}};
export const rozlozeni=()=>on('roz')||odhad(kl);
// co je právě zmáčknuté, počká na puštění: po změně rozložení by totéž tlačítko znamenalo něco jiného
const zadrz=()=>{const g=vybrany();blok=g?new Set(fyz(g).z.flatMap((q,i)=>q?[i]:[])):null};
// Stisk nebo výchylka osy proti jejímu klidu. Klid není vždy nula, spouště bez rozložení leží na -1: za klid platí hodnota, která se 0,4 s nemění.
const stisky=(g,s,t)=>{const k=s.klid||(s.klid=g.axes.map(v=>({v,r:v,t})));g.axes.forEach((v,i)=>{const q=k[i]||(k[i]={v,r:v,t});if(Math.abs(v-q.v)>.04){q.v=v;q.t=t}else if(t-q.t>400)q.r=q.v});return[...g.buttons.map(q=>q.pressed),...g.axes.flatMap((v,i)=>[v-k[i].r>.5,v-k[i].r<-.5])]};
const zmena=()=>dispatchEvent(new Event('ovlzmena'));
const vybrany=()=>vyb==null?null:zive().find(g=>g.index===vyb)||null;
function vyber(g,{drz=obr}={}){const k=g?klicL(g):'',i=g?g.index:null;if(vyb===i&&kl==k)return;vyb=i;const o=ovla();if(g&&!o[k]&&o['']&&Object.keys(o['']).length){o[k]=o[''];delete o['']}if(g){kl=k;if(ul.vol.ovN!=k){ul.vol.ovN=k}uloz()}if(drz)zadrz();else blok=null;zmena()}
// Dvojník: Steam Input hlásí týž ovladač podruhé a oba mačkají totéž ve stejnou chvíli. Dva virtuální jsou vždy dva hráči. Jeden stisk jen na jednom z nich podezření ruší.
const par=(a,b)=>a<b?a+':'+b:b+':'+a,jeDvoj=(a,b)=>!(steam(a)&&steam(b))&&(dvoj.get(par(a.index,b.index))||0)>=3,lepsi=(a,b)=>(a.mapping=='standard')!=(b.mapping=='standard')?a.mapping=='standard'?a:b:steam(a)?b:a;
let fronta=[];
function porovnej(t,l){for(const q of fronta)if(!q.hot&&t-q.t>90){q.hot=1;for(const g of l)if(g.index!=q.i){const k=par(q.i,g.index),s=fronta.some(w=>w.i==g.index&&w.b==q.b&&Math.abs(w.t-q.t)<=60);dvoj.set(k,s?(dvoj.get(k)||0)+.5:0)}}fronta=fronta.filter(q=>t-q.t<400)}
// všechna hlášená zařízení, i dvojníci a ovladače bez rozložení
export function seznam(){const l=zive(),p={};return l.map(g=>{let n=jmeno(g);p[n]=(p[n]||0)+1;if(p[n]>1)n=steam(g)?`Controller ${p[n]} (Steam Input)`:n+' '+p[n];const k=klicL(g),a=l.find(q=>q.index===vyb);return{g,jm:n,volba:k,ted:g.index===vyb,pevny:!!ul.vol.ovl&&g.index===vyb,stand:g.mapping=='standard',mapa:!!ul.vol.ovla?.[k]?.map,dvoj:!!a&&a.index!=g.index&&jeDvoj(a,g),posl:stav.get(g.index)?.t??-9e3,klid:stav.get(g.index)?.klid||[],fyz:fyz(g)}})}
export const pripojen=()=>zive().length>0;
// ruční volba; platí, dokud je vybraný ovladač připojený
export function zvol(v){ul.vol.ovl=v||'';pevny=null;uloz();const l=zive(),g=v&&l.find(q=>klicL(q,l)==v);if(g){pevny=g.index;vyber(g,{drz:1})}else zmena()}
export const zvolZ=i=>{const g=zive().find(q=>q.index==i);if(g){if(ul.vol.ovl)zvol(klicL(g));else vyber(g,{drz:1})}};
// obrazovka výběru: kdo zmáčkne, ten se vybere, a jeho stisk nic jiného neudělá; 2 = průvodce, výběr se nemění
export const naObr=v=>{obr=v};
export const ulozMapu=(i,m)=>{const g=zive().find(q=>q.index==i);if(!g)return;const k=klicL(g),o=ovla();o[k]=o[k]||{};if(m)o[k].map=m;else delete o[k].map;uloz();zadrz();zmena()};
// jednou za čtení: kdo přibyl, kdo zmizel a na kterém hráč něco zmáčkl
function prohledni(){const t=ted(),l=zive(),vo=String(ul.vol.ovl||'').replace(/#1$/,''),rucne=vo?l.find(g=>g.index===pevny&&klic(g)==vo.split('#')[0])||l.find(g=>klicL(g,l)==vo):null,nove=l.filter(g=>!znam.has(g.index+'|'+g.id));if(rucne)pevny=rucne.index;
 for(const g of l){const p=stav.get(g.index),zn=p?.id==g.id,q=zn?p:{id:g.id,t:-9e3},z=stisky(g,q,t);let s=-1;if(zn)z.forEach((v,i)=>{if(v&&!p.z[i])s=i});q.z=z;q.drz=z.some(Boolean);q.s=s;if(s>=0){q.t=t;fronta.push({t,i:g.index,b:s})}stav.set(g.index,q)}
 porovnej(t,l);
 if(nove.length){for(const g of nove)znam.add(g.index+'|'+g.id);cekani=cekani||{t,l:[]};cekani.l.push(...nove.map(g=>g.index))}
 // víc ovladačů najednou (Steam Input, první zmáčknutí po načtení): chvilku počkat a vzít ten, na kterém hráč něco drží, jinak ten z minula
 if(cekani&&t-cekani.t>=(cekani.l.length>1?120:0)){const q=l.filter(g=>cekani.l.includes(g.index)),N=ul.vol.ovN;cekani=null;if(q.length){const akt=q.filter(g=>stav.get(g.index).drz),m=q.filter(g=>klicL(g,l)==N),g=[akt,m,q].find(a=>a.length).reduce(lepsi);vyber(rucne||g);/* ovladač z minula se po spuštění jen probudí, to není zpráva */ohlas('pripojen',g,{znamy:prvni&&klicL(g,l)==N,ne:rucne&&rucne.index!=g.index});prvni=false}}
 if(rucne&&obr!=2){vyber(rucne);/* kdo na jiném ovladači mačká a na vybraném nic, chce ten druhý: na obrazovce výběru hned, jinak po čtyřech stiscích */
  const g=l.find(q=>q.index!=rucne.index&&stav.get(q.index).s>=0&&!jeDvoj(rucne,q));if(g){if(t-stav.get(rucne.index).t<2500)jine.n=0;else{if(jine.i!=g.index||t-jine.t>6000)jine={n:0,i:g.index};jine.n++;jine.t=t;if(obr)zvol(klicL(g));else if(jine.n>=4){jine.n=0;ul.vol.ovl='';pevny=null;uloz();vyber(g);ohlas('prepnut',g)}}}return}
 if(obr==2)return;const a=l.find(g=>g.index===vyb);if(!a){if(l.length&&!cekani)vyber(l.find(g=>klicL(g,l)==ul.vol.ovN)||l.reduce(lepsi));return}
 // automaticky ten, na kterém hráč naposledy něco zmáčkl; dvojníci se nestřídají
 const sa=stav.get(a.index);for(const g of l){if(g.index==a.index)continue;const s=stav.get(g.index);if(jeDvoj(a,g)){if(lepsi(a,g)==g&&!s.drz&&!sa.drz){vyber(g);break}continue}if(s.s>=0&&!(sa.drz&&t-sa.t<1500)){vyber(g);break}}}
addEventListener('gamepaddisconnected',e=>{const g=e.gamepad;if(!g)return;znam.delete(g.index+'|'+g.id);stav.delete(g.index);for(const k of[...dvoj.keys()])if(k.split(':').includes(''+g.index))dvoj.delete(k);if(cekani)cekani.l=cekani.l.filter(i=>i!=g.index);if(g.index===pevny)pevny=null;if(g.index!==vyb){zmena();return}vyb=null;blok=null;const l=zive().filter(q=>q.index!=g.index);/* ul.vol.ovN zůstává, po návratu se vybere zase on */const min_=ul.vol.ovN;if(l.length){vyber(l.reduce(lepsi));if(!ul.vol.ovl)ul.vol.ovN=min_}else zmena();ohlas('odpojen',g)});
addEventListener('gamepadconnected',()=>prohledni());
// Klepnutí kratší než snímek: mezi čteními se tlačítka hlídají zvlášť a stisk vydrží, dokud ho nepřečte hra (h) i nabídky (m), rozhovory na dvoře mají vlastní čtení (o). Při třiceti snímcích za vteřinu se jinak krátký stisk ztratil.
const KL=17,lat=Array.from({length:KL},()=>({t:-1,h:1,m:1,o:1,d:0}));
const sbirej=()=>{const g=vybrany();if(!g)return;const q=mapa(g)?fyz(g).z:null,t=ted();for(let i=0;i<KL;i++){const d=q?q[i]:g.buttons[i]?.pressed,s=lat[i];if(d&&!s.d){s.t=t;s.h=s.m=s.o=0}s.d=d}};
if(typeof setInterval=='function')setInterval(()=>{if(vyb!=null)sbirej()},6);
const drzi=(i,kdo)=>{const s=lat[i];if(!s||s.t<0)return false;const q=!s[kdo];s[kdo]=1;if(s.h&&s.m||ted()-s.t>260)s.t=-1;return q};
// právě používaný ovladač: {id, tl (stisk podle písmen), syr (Gamepad), osy, pohyb (něco se děje)}, nebo null
export function ovladac(kdo='m'){prohledni();const g=vybrany();if(!g)return null;const{z,o,pis}=fyz(g);sbirej();for(let i=0;i<z.length;i++)if(drzi(i,kdo))z[i]=true;if(blok)for(const i of blok)if(!z[i])blok.delete(i);/* mapa z průvodce má písmena už správně */const ni=!pis&&rozlozeni()=='ni',tl=z.map((_,i)=>{const f=ni&&i<4?NI[i]:i;return!!z[f]&&!blok?.has(f)});
 return{id:g.id,tl,syr:g,osy:o,pohyb:tl.some(Boolean)||[0,2].some(i=>hypot(o[i],o[i+1])>=max(.2,on('mrt')))}}
// páčka s mrtvou zónou podle nastavení ovladače
export const packa=(o,a)=>{const x=o.osy[a],y=o.osy[a+1];return hypot(x,y)<on('mrt')?[0,0]:[x,y]};
export const zachvej=(s,w,ms)=>{if(!on('vib'))return;try{vybrany()?.vibrationActuator?.playEffect('dual-rumble',{duration:ms,strongMagnitude:min(1,s),weakMagnitude:min(1,w)})?.catch?.(()=>{})}catch{}};
