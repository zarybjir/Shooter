// Ovladače: který se používá, jeho rozložení písmen a paměť nastavení pro každý zvlášť. Jediné místo, které čte navigator.getGamepads, ostatní berou ovladac().
// Čte se logicky: tlačítko 0 je vždy to s písmenem A, 1 s B, 2 s X a 3 s Y, ať leží kdekoli. U Nintenda jsou A s B a X s Y proti Xboxu prohozené.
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
export function jmeno(g){const c=cislo(g.id)||[],h=holy(g.id);if(steam(g))return'Steam Input';
 if(c[0]=='054c'||/dualsense|dualshock|playstation/i.test(h))return/0ce6|0df2/.test(c[1])||/dualsense/i.test(h)?'DualSense':/05c4|09cc/.test(c[1])||/dualshock/i.test(h)?'DualShock 4':'PlayStation controller';
 if(c[0]=='057e'||/nintendo|joy-?con|switch/i.test(h))return/joy-?con/i.test(h)||/2006|2007|200e/.test(c[1])?'Joy-Con':/2009/.test(c[1])||/pro/i.test(h)?'Switch Pro Controller':'Nintendo controller';
 if(c[0]=='28de')return c[1]=='1205'?'Steam Deck':'Steam Controller';if(c[0]=='17ef'||/legion/i.test(h))return'Legion controller';if(c[0]=='2dc8'||/8bitdo/i.test(h))return'8BitDo controller';
 if(c[0]=='045e'||/x-?box|xinput|x360/i.test(h+g.id))return'Xbox controller';return h.length>2?h.slice(0,26).trim():'Controller'}
const odhad=k=>/^054c|dualsense|dualshock|playstation/.test(k)?'ps':/^057e|nintendo|pro-controller|joy-?con/.test(k)?'ni':'xb';
const zive=()=>{try{return[...navigator.getGamepads()].filter(g=>g&&g.connected!==false&&g.buttons.length)}catch{return[]}};
// dva stejné ovladače sdílejí nastavení, volba mezi nimi má pořadí
const volba=(g,l)=>{const k=klic(g),s=l.filter(q=>klic(q)==k);return s.length>1?k+'#'+(s.indexOf(g)+1):k};

let vyb=null,blok=null,stav=new Map,znam=new Set,cekani=null,dvoj=new Map,posl={t:-9e3,i:-1,b:-1},prvni=true;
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
const zadrz=()=>{const g=vybrany();blok=g?new Set(g.buttons.flatMap((b,i)=>b.pressed?[i]:[])):null};
// tlačítka a výchylky páček jako řada ano a ne
const stisky=g=>[...g.buttons.map(b=>b.pressed),...[0,1,2,3].flatMap(i=>[(g.axes[i]||0)>.7,(g.axes[i]||0)<-.7])];
const zmena=()=>dispatchEvent(new Event('ovlzmena'));
const vybrany=()=>vyb==null?null:zive().find(g=>g.index===vyb)||null;
function vyber(g,{drz=0}={}){const k=g?klic(g):'',i=g?g.index:null;if(vyb===i&&kl==k)return;vyb=i;const o=ovla();if(g&&!o[k]&&o['']&&Object.keys(o['']).length){o[k]=o[''];delete o['']}if(g){kl=k;if(ul.vol.ovN!=k){ul.vol.ovN=k}uloz()}if(drz)zadrz();else blok=null;zmena()}
// dvojník: Steam Input hlásí týž ovladač podruhé, oba pak mačkají totéž ve stejnou chvíli
const par=(a,b)=>a<b?a+':'+b:b+':'+a,jeDvoj=(a,b)=>(dvoj.get(par(a,b))||0)>=2,lepsi=(a,b)=>(a.mapping=='standard')!=(b.mapping=='standard')?a.mapping=='standard'?a:b:steam(a)?b:a;
// seznam pro nastavení, bez dvojníků
export function seznam(){const l=zive(),p={};return l.filter(g=>!l.some(q=>q!=g&&jeDvoj(q.index,g.index)&&lepsi(q,g)==q)).map(g=>{let n=jmeno(g);p[n]=(p[n]||0)+1;if(p[n]>1)n+=' '+p[n];return{g,jm:n,volba:volba(g,l),ted:g.index==vyb}})}
export const pripojen=()=>zive().length>0;
export function zvol(v){ul.vol.ovl=v||'';uloz();const l=zive(),g=v&&l.find(q=>volba(q,l)==v);if(g)vyber(g,{drz:1});else zmena()}
// jednou za čtení: kdo přibyl, kdo zmizel a na kterém hráč něco zmáčkl
function prohledni(){const t=ted(),l=zive(),rucne=ul.vol.ovl?l.find(g=>volba(g,l)==ul.vol.ovl):null,nove=l.filter(g=>!znam.has(g.index+'|'+g.id));
 for(const g of l){const p=stav.get(g.index),z=stisky(g);let s=-1;if(p?.id==g.id)z.forEach((q,i)=>{if(q&&!p.z[i])s=i});
  stav.set(g.index,{id:g.id,z,t:s>=0?t:p?.t??-9e3,drz:z.some(Boolean),s});
  if(s>=0){if(posl.i>=0&&posl.i!=g.index&&posl.b==s&&t-posl.t<45){const k=par(posl.i,g.index);dvoj.set(k,(dvoj.get(k)||0)+1)}posl={t,i:g.index,b:s}}}
 if(nove.length){for(const g of nove)znam.add(g.index+'|'+g.id);cekani=cekani||{t,l:[]};cekani.l.push(...nove.map(g=>g.index))}
 // víc ovladačů najednou (Steam Input, první zmáčknutí po načtení): chvilku počkat a vzít ten, na kterém hráč něco drží, jinak ten z minula
 if(cekani&&t-cekani.t>=(cekani.l.length>1?120:0)){const q=l.filter(g=>cekani.l.includes(g.index)),N=ul.vol.ovN;cekani=null;if(q.length){const akt=q.filter(g=>stav.get(g.index).drz),m=q.filter(g=>klic(g)==N),g=[akt,m,q].find(a=>a.length).reduce(lepsi);vyber(rucne||g);/* ovladač z minula se po spuštění jen probudí, to není zpráva */ohlas('pripojen',g,{znamy:prvni&&klic(g)==N,ne:rucne&&rucne.index!=g.index});prvni=false}}
 if(rucne){vyber(rucne);return}
 const a=l.find(g=>g.index===vyb);if(!a){if(l.length&&!cekani)vyber(l.find(g=>klic(g)==ul.vol.ovN)||l.reduce(lepsi));return}
 // automaticky ten, na kterém hráč naposledy něco zmáčkl; dvojníci se nestřídají
 const sa=stav.get(a.index);for(const g of l){if(g.index==a.index)continue;const s=stav.get(g.index);if(jeDvoj(a.index,g.index)){if(lepsi(a,g)==g&&!s.drz&&!sa.drz){vyber(g);break}continue}if(s.s>=0&&!(sa.drz&&t-sa.t<1500)){vyber(g);break}}}
addEventListener('gamepaddisconnected',e=>{const g=e.gamepad;if(!g)return;znam.delete(g.index+'|'+g.id);stav.delete(g.index);for(const k of[...dvoj.keys()])if(k.split(':').includes(''+g.index))dvoj.delete(k);if(cekani)cekani.l=cekani.l.filter(i=>i!=g.index);if(g.index!==vyb)return;vyb=null;blok=null;const l=zive().filter(q=>q.index!=g.index);/* ul.vol.ovN zůstává, po návratu se vybere zase on */const min_=ul.vol.ovN;if(l.length){vyber(l.reduce(lepsi));if(!ul.vol.ovl)ul.vol.ovN=min_}else zmena();ohlas('odpojen',g)});
addEventListener('gamepadconnected',()=>prohledni());
// právě používaný ovladač: {id, tl (stisk podle písmen), syr (Gamepad), osy, pohyb (něco se děje)}, nebo null
export function ovladac(){prohledni();const g=vybrany();if(!g)return null;if(blok)for(const i of blok)if(!g.buttons[i]?.pressed)blok.delete(i);const ni=rozlozeni()=='ni',tl=g.buttons.map((_,i)=>{const f=ni&&i<4?NI[i]:i;return!!g.buttons[f]?.pressed&&!blok?.has(f)});
 return{id:g.id,tl,syr:g,osy:[0,1,2,3].map(i=>g.axes[i]||0),pohyb:tl.some(Boolean)||[0,2].some(i=>hypot(g.axes[i]||0,g.axes[i+1]||0)>=max(.2,on('mrt')))}}
// páčka s mrtvou zónou podle nastavení ovladače
export const packa=(o,a)=>{const x=o.osy[a],y=o.osy[a+1];return hypot(x,y)<on('mrt')?[0,0]:[x,y]};
export const zachvej=(s,w,ms)=>{if(!on('vib'))return;try{vybrany()?.vibrationActuator?.playEffect('dual-rumble',{duration:ms,strongMagnitude:min(1,s),weakMagnitude:min(1,w)})?.catch?.(()=>{})}catch{}};
