// Zvuky střelby ze skutečných nahrávek: výstřely, přebíjení, sekundární útoky, dopady podle materiálu a doznění. Soubory v navrh/zvuk/ vyrábí nastroje/strelba/vyrob.py.
// Načítají se na pozadí po prvním dotyku, nejdřív společné a zbraně, které hrdina nese. Než zvuk dojde, hraje původní ruch (vrátí se false).
import{STR}from'./strelbaData.js';import{ZB}from'./zbrane.js';
const{min,max,sqrt,hypot,sin,cos,random:R,floor}=Math,db=v=>10**(v/20);
// z čeho je nepřítel: podle toho zní zásah, ostatní jsou maso
const KOST='strel kostra lebka duch jezdec prvni'.split(' '),KOV='zvonik odlitek marg potap zvoboss'.split(' '),DREVO='mimik loutk loutl rakvar varhanik'.split(' '),KAMEN=['solna'],VODA='plavec nafouk'.split(' ');
const LATKA={};for(const[l,n]of[[KOST,'kost'],[VODA,'voda'],[KAMEN,'kamen'],[DREVO,'drevo'],[KOV,'kov']])for(const k of l)LATKA[k]='d_'+n;
export const latka=e=>LATKA[e?.k]||'d_maso';
// čím se zbraň přebíjí
const PREB={};for(const[n,l]of Object.entries({n_hlaven:'brok puska samo dvoj mozd hreb',n_bubinek:'revo',n_tetiva:'kuse luk harp',n_kov:'pila sekr kosa cep zvek ladi kadi pist flin bic mec srpy palc',n_sklo:'flas slzy svice hromn lucr',n_papir:'zalm',n_kost:'zebro lebk roj cibu'}))for(const k of l.split(' '))PREB[k]=n;
// doznění: venku ozvěna krajiny, jinde klenba
const VENKU=new Set(['pole','dvur','ves']);
// společná hlasitost střelby proti hudbě: boj i s hudbou má vyjít kolem -13 LUFS, každý vlastní výstřel hudbu o 3 dB ztiší
const HL=.78;
const SPOL=['dopady','prebiti','velke','sek','ziv'],buf=new Map,slib=new Map;let typ='',fronta=[],bezi=0,zbr=null,tahl=0,nab_=1;
const pripona=()=>{if(typ)return typ;try{const a=document.createElement('audio');typ=a.canPlayType('audio/ogg; codecs="opus"')?'ogg':'mp3'}catch{typ='ogg'}return typ};
// dekodér některých prohlížečů přidá na začátek ticho: skutečný začátek se pozná podle náběhu prvního zvuku
function posun(b,f){const q=Object.values(STR).find(q=>q.f==f),d=b.getChannelData(0),sr=b.sampleRate,k0=floor(q.s[0][0]*sr),k1=min(d.length,floor((q.s[0][0]+min(.3,q.s[0][1]))*sr));if(q.sm)return 0;let m=0;for(let i=0;i<k1;i++)m=max(m,Math.abs(d[i]));let i=0;while(i<k1&&Math.abs(d[i])<m*.04)i++;const o=i-k0;return o>sr*.02?o/sr-.004:0}
async function dones(A,f,p=pripona()){const r=await fetch(new URL(`./zvuk/${f}.${p}`,import.meta.url));if(!r.ok)throw Error(r.status);const d=await r.arrayBuffer(),b=await new Promise((y,n)=>{const q=A.decodeAudioData(d,y,n);q?.catch?.(n)});return{b,po:posun(b,f)}}
export function nacti(A,f){let s=slib.get(f);if(!s){s=dones(A,f).catch(e=>{if(pripona()=='mp3')throw e;return dones(A,f,'mp3').then(r=>{typ='mp3';return r})}).then(r=>{buf.set(f,r);return r},e=>{console.warn('zvuk střelby',f,e?.message||e);setTimeout(()=>slib.delete(f),20000)});slib.set(f,s)}return s}
const pust=A=>{if(bezi||!fronta.length)return;const f=fronta.shift();if(slib.has(f))return pust(A);bezi=1;nacti(A,f).finally(()=>{bezi=0;setTimeout(()=>pust(A),60)})};
const dopredu=l=>{fronta=[...new Set([...l,...fronta])].filter(f=>!slib.has(f))};
// všechno: společné, nesené zbraně a (mimo telefon) postupně zbytek
export function predem(A,hrub){dopredu([...SPOL,...(hrub?[]:Object.keys(ZB))]);pust(A);return Promise.resolve()}
export const vseHotovo=async A=>{for(const f of new Set(Object.values(STR).map(q=>q.f)))await nacti(A,f)};
export const ma=k=>k in STR||k=='zasah';
// každý snímek z hry: co hrdina drží, se načte hned; druh zbraně rozhoduje o přebití. Natažení luku a cvaknutí prázdné komory se poznají ze stavu zbraně.
export function zbrane(A,G,S){const h=G.h,z=h?.zbr,w=z?.[0];if(!w)return;if(zbr!=w.id){zbr=w.id;tahl=0;nab_=1}
 const ta=w.id=='luk'&&h.tah>.1;if(ta&&!tahl)hraj(S,'luk_tah');tahl=ta;const nb=w.nab<=0&&w.pre>.2;if(nb&&!nab_&&(PREB[zbr]=='n_hlaven'||zbr=='revo'))hraj(S,'prazdno',{za:.12});nab_=nb;
 const k=z.map(w=>w.id).join();if(k!=zbrane.k){zbrane.k=k;dopredu(z.map(w=>w.id).filter(i=>ZB[i]));pust(A)}}
const jm=(k,o)=>k=='zasah'?latka(o):k=='nabito'&&PREB[zbr]?PREB[zbr]:k=='special'&&STR['s_'+zbr]?'s_'+zbr:k;
// ---------- hraní ----------
// S je stroj ze zvuk.js (sběrnice, čas, místo); vrací false, když nahrávka ještě není
export function hraj(S,k0,o={}){let k=jm(k0,o),q=STR[k];if(!q)return false;let B=buf.get(q.f);const A=S.A;if(!B){nacti(A,q.f);if(k!=k0&&STR[k0]&&(B=buf.get(STR[k0].f))){k=k0;q=STR[k]}else return false}
 const M=S.str||(S.str={p:{},l:[],oc:{},sm:{}}),t=S.cas()+(o.za||0);
 if(q.sm){drzeny(S,M,k,q,B,t);return true}
 let ga=(o.gain??1)*HL*db(q.g+(R()-.5)*1.6),pa=o.pan||0,dl=o.dal||0;
 if(o.x!=null){const P=S.posl,dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz)||.01;pa=P.fp?(-cos(P.a)*dx+sin(P.a)*dz)/d*min(1,d/3)*.9:max(-.85,min(.85,dx/17));ga*=1/(1+(d/14)**2);dl=min(1,max(0,(d-8)/20));if(ga<db(q.g)*.06)return true}
 // obměna: nikdy dvakrát stejná za sebou
 const n=q.s.length,pr=M.p[k]??-1,i=q.rad?(pr+1)%n:n<2?0:pr<0?floor(R()*n):(pr+1+floor(R()*(n-1)))%n;M.p[k]=i;
 // souběh: nejstarší hlas téhož zvuku ustoupí, celkem nejvýš 20 (telefon 12)
 const L=M.l=M.l.filter(h=>!h.x&&h.ko>t),st=L.filter(h=>h.k==k);if(st.length>=q.mx)konec(st[0],t,.02);if(L.length>=(S.hrub?12:20)){const h=L.filter(h=>!h.x).sort((a,b)=>a.p-b.p||a.t-b.t)[0];if(h&&h.p>q.p)return true;if(h)konec(h,t,.02)}
 // hustá palba se sama ztiší, dopady víc než výstřely
 if(q.p<4)ga/=sqrt(1+max(0,L.length-(q.p<2?2:4))/(q.p<2?3:5));
 const[od,de]=q.s[i],ra=(o.rate||1)*(q.t?2**(S.kli/12)*(1+(R()-.5)*.006):q.rad?1:1+(R()-.5)*.07);
 hlas(S,M,k,q,B,t,od,de,ga*db(q.h[i]),ra,pa,dl,q.o*(L.length>8&&q.p<4?.5:1)*(.6+.7*dl));
 if(q.oc&&o.x==null)M.oc[k]={t,g:q.oc};
 const dk=max(q.d_||0,q.oc||q.p>1&&ZB[k]?3:0);if(dk&&ga>db(q.g)*.25)S.ztisHudbu(t,dk);return true}
const konec=(h,t,d)=>{h.x=1;try{const p=h.g.gain;p.cancelAndHoldAtTime?p.cancelAndHoldAtTime(t):(p.cancelScheduledValues(t),p.setValueAtTime(p.value,t));p.setTargetAtTime(0,t,d/2);h.s.stop(t+d*4)}catch{}};
function hlas(S,M,k,q,B,t,od,de,ga,ra,pa,dl,oz){const A=S.A,s=A.createBufferSource(),g=A.createGain();s.buffer=B.b;s.playbackRate.value=ra;g.gain.value=ga;s.connect(g);let v=g;if(dl>.05){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=9000*.14**dl;v.connect(f);v=f}if(pa){const p=A.createStereoPanner();p.pan.value=pa;v.connect(p);v=p}v.connect(S.palba);const sn=A.createGain();sn.gain.value=oz;v.connect(sn).connect(S.dozR);
 s.start(t,max(0,od+B.po),de+.02);const h={s,g,k,t,p:q.p,ko:t+de/ra};M.l.push(h);s.onended=()=>{h.x=1;v.disconnect();sn.disconnect();g.disconnect()};return h}
// držený zvuk (proud ohně, paprsek): zážeh, smyčka, po puštění dohoření
function drzeny(S,M,k,q,B,t){const h=M.sm[k];if(h){h.t=t;return}S.ztisHudbu(t,2);const A=S.A,s=A.createBufferSource(),g=A.createGain(),[od,de]=q.s[0];s.buffer=B.b;s.loop=true;s.loopStart=od+B.po;s.loopEnd=od+B.po+de;const v=HL*db(q.g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.05);s.connect(g).connect(S.palba);const sn=A.createGain();sn.gain.value=q.o;g.connect(sn).connect(S.dozR);s.start(t,od+B.po+R()*de*.9);s.onended=()=>{g.disconnect();sn.disconnect()};M.sm[k]={s,g,t,v};if(STR[k+'_z'])hraj(S,k+'_z')}
// volá stroj každých 45 ms: konec drženého zvuku, společné doznění po poslední ráně, natahování luku
export function krok(S,pr){const M=S.str;if(!M)return;const t=S.cas();
 for(const k in M.sm){const h=M.sm[k];if(t-h.t>.16){h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(h.v,t);h.g.gain.setTargetAtTime(0,t,.05);h.s.stop(t+.35);delete M.sm[k];if(STR[k+'_k'])hraj(S,k+'_k')}}
 for(const k in M.oc){const q=M.oc[k],ce=(ZB[k]?.kad||.1)*1.25;if(t-q.t<max(.05,min(.14,ce)))continue;delete M.oc[k];const jo=VENKU.has(pr)?'ocasV':'ocasK',O=STR[jo],B=buf.get(O.f);if(!B)continue;for(const h of M.l)if(!h.x&&h.oc)konec(h,t,.06);const i=((M.p[jo]??0)+1+floor(R()*(O.s.length-1)))%O.s.length;M.p[jo]=i;const h=hlas(S,M,jo,O,B,t+.005,...O.s[i],HL*db(O.g+O.h[i]+q.g+8),.94+R()*.12,0,0,O.o);h.oc=1}}
