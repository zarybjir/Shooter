// Zvuk: hudba skládaná za běhu a ruchy. Všechno se vyrobí výpočtem po startu (hudbaNastroje.js, hudbaRuchy.js, ve vedlejším vlákně hudbaPece.js), tady se to jen přehrává.
// Hudba: skladatel (hudbaSkladby.js) dává tóny po taktech, vrstvy přidává zvuk.int. Cesta zvuku: nástroj, sběrnice hudby nebo ruchů, společný dozvuk místa, omezovač.
// Střelba, přebíjení a dopady jsou ze skutečných nahrávek (strelba.js) v obou sadách ruchů, tady mají přednost.
// ruch(jméno, {x,z}) zahraje ruch; místo je nepovinné, bez něj zní uprostřed.
import{hz,NASTROJE,BICI,ZVONY}from'./hudbaNastroje.js';import{RUCHY}from'./hudbaRuchy.js';import{maPuv,hrajPuv}from'./ruchyPuvodni.js';import*as STR from'./strelba.js';import{MISTA,TEMATA,KLICE,klid,boj,zaver,uvod,dvur,jednou,naladBeh,ridni,temaH}from'./hudbaSkladby.js';
const{min,max,abs,sin,cos,hypot,pow,random:R,floor}=Math,db=v=>pow(10,v/20);
// kanály hudby: [hlasitost dB, poloha -1 až 1, díl v dozvuku]
const KAN={zpev:[0,.12,.42],zpev2:[-6,-.32,.4],pad:[-9.5,-.2,.5],sbor:[-8,.3,.6],basa:[-6,0,.14],pizz:[-1.5,.06,.12],smyk:[-3.5,-.26,.22],struna:[-6,.34,.4],klavir:[-3,-.1,.36],bici:[1.5,0,.26],drobne:[-7,.4,.3],klep:[-1,-.05,.7],zvon:[-7,.2,.7]};
// nástroje, které hrají samy o sobě hlasitěji nebo tišeji
const HN={klavir:3,celesta:-1,skrinka:0,sklo:-2,struna:2,sbor:0,roh:0,ninera:-3,harmonium:-3,varhany:-2,rolna:-3,cinel:-4,kovadlo:-5,srdce:2,smyk:3,pizz:4,zvon:0};
const NAB={cello:.05,smycce:.09,sbor:.16,varhany:.012,harmonium:.05,ninera:.01,roh:.03,basa:.05},DOZ={cello:.22,smycce:.34,sbor:.5,varhany:.16,harmonium:.22,ninera:.1,roh:.2,basa:.24,klavir:.5,struna:.6,celesta:1,skrinka:1,sklo:1.4,pizz:.12,smyk:.08};
const hrub=typeof matchMedia!='undefined'&&matchMedia('(pointer:coarse)').matches&&!globalThis.window?.aplikace;
// ---------- nahrávky ----------
const banka=new Map,ceka=[];let pece=null,hotovo=0;
const klicB=u=>u[0]+':'+u[1]+':'+u[2],variant=k=>hrub?min(2,RUCHY[k].v):RUCHY[k].v,noty=k=>NASTROJE[k].n.map((m,i)=>[m,i]).filter(([,i])=>!hrub||i%2==0||NASTROJE[k].n.length<5);
const uloz=(u,r)=>{if(!r.x.length){console.warn('zvuk',u.join(),r.chyba);return}const b=new AudioBuffer({length:r.x[0].length,numberOfChannels:r.x.length,sampleRate:r.sr});r.x.forEach((x,c)=>b.copyToChannel(x,c));banka.set(klicB(u),{b,sm:r.sm});if(u[0]=='odz')for(const s of stroje)s.dosel(u[1])};
// pořadí: co hráč uslyší nejdřív
function seznam(sr){const l=[],q=new Set,p=(...u)=>{const k=klicB(u);if(!q.has(k)){q.add(k);l.push(u)}},nas=k=>{for(const[,i]of noty(k))p('nas',k,i)},r=k=>{for(let i=0;i<variant(k);i++)p('ruch',k,i)};
 for(const k of['vym','zvonecek1','prazdno','tajna','klep'])r(k);p('odz','pole',sr);for(let i=0;i<3;i++){p('zvo','zvonek',i);p('bic','klep',i)}p('pro','vitr',0);p('pro','svice',0);for(const k of['smycce','cello','basa','struna'])nas(k);
 for(const k in RUCHY)p('ruch',k,0);p('odz','krypta',sr);for(const k in BICI)for(let i=0;i<(k=='nadech'||k=='cinel'||k=='srdce'?1:3);i++)p('bic',k,i);for(const k of['pizz','smyk','varhany','sbor','celesta','klavir','skrinka'])nas(k);for(const k in RUCHY)r(k);p('zvo','zvon',0);
 for(const k in NASTROJE)nas(k);for(const k of['dvur','kaple','ves','dul'])p('odz',k,sr);for(const k of['hloubka','voda','tavba','snih','sepot'])p('pro',k,0);return l}
function pec(sr){if(pece)return;pece=1;const l=seznam(sr),sam=async()=>{const{uloha}=await import('./hudbaPece.js');const krok=()=>{const t=performance.now();while(l.length&&performance.now()-t<7){const u=l.shift();if(!banka.has(klicB(u)))uloz(u,uloha(u))}if(l.length)setTimeout(krok,24);else hotovo=1};krok()};
 try{const w=new Worker(new URL('./hudbaPece.js',import.meta.url),{type:'module'});let zije=0;w.onmessage=e=>{zije=1;if(e.data===0){hotovo=1;w.terminate();return}uloz(e.data.u,e.data.r)};w.onerror=e=>{e.preventDefault?.();w.terminate();if(!zije||!hotovo)sam()};w.postMessage(l)}catch{sam()}}
// ---------- stroj: všechno, co visí na jednom zvukovém kontextu ----------
const stroje=new Set;
// podrží hodnotu, kterou má parametr právě teď, a zruší, co mělo přijít
const drz=(p,t,v)=>{if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else{p.cancelScheduledValues(t);p.setValueAtTime(p.value||v,t)}};
// zásahy a kosti jdou těsně po sobě; opakované jsou tišší, ať je slyšet první, těžká rána a předzvěst
const DROB=new Set(['zasah','kosti','krit','cink']);
class Stroj{constructor(A){this.A=A;const g=(v,kam)=>{const n=A.createGain();n.gain.value=v;if(kam)n.connect(kam);return n};
 // výstup: omezovač přidává podle normy vlastní zesílení, proto za ním útlum; poslední pojistka zaoblí špičky
 const tv=A.createWaveShaper(),k=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1,a=abs(x);k[i]=Math.sign(x)*(a<.7?a:.7+.24*Math.tanh((a-.7)/.24))}tv.curve=k;tv.connect(A.destination);const po=g(.9,tv),om=A.createDynamicsCompressor();om.threshold.value=-7;om.knee.value=4;om.ratio.value=14;om.attack.value=.002;om.release.value=.12;om.connect(po);
 this.hlavni=g(1,om);this.hHlas=g(1,this.hlavni);this.hTlum=g(1,this.hHlas);const lp=this.lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=16000;lp.Q.value=.5;lp.connect(this.hTlum);this.hud=g(.44,lp);this.rHlas=g(1,this.hlavni);this.ruchy=g(.84,this.rHlas);this.palba=g(1,this.ruchy);this.beh={};this.pros=g(1,this.rHlas);
 this.dozH=g(1);this.dozR=g(1);this.dozZ=g(1,this.hlavni);const hp=A.createBiquadFilter();hp.type='highpass';hp.frequency.value=150;this.dozV=hp;const dh=g(1,hp);this.dozH.connect(dh);this.dozR.connect(hp);this.dozHh=dh;this.kon=null;
 this.kan={};for(const q in KAN){const[d,p,s]=KAN[q],n=g(db(d)),pa=A.createStereoPanner();pa.pan.value=p;n.connect(pa).connect(this.hud);const sn=g(s*.62);n.connect(sn).connect(this.dozH);this.kan[q]=n}
 this.fronta=[];this.hlasy=[];this.hlasyR=[];this.takt=0;this.rezim='';this.skl=null;this.t0=0;this.cas=()=>A.currentTime;this.smy={};this.am={};this.posl={x:0,z:0,a:0,fp:false};this.naT=[];this.akord=[62,65,69];this.kli=0;this.hrub=hrub;this.poj={};stroje.add(this)}
 // ----- prostor -----
 prostor(k){if(this.pr==k&&this.kon)return;this.pr=k;const o=banka.get('odz:'+k+':'+this.A.sampleRate);if(!o)return;const A=this.A,t=this.cas(),c=A.createConvolver();c.normalize=false;c.buffer=o.b;const g=A.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.15,t+1.2);this.dozV.connect(c);c.connect(g).connect(this.dozZ);const s=this.kon;this.kon={c,g};if(s){drz(s.g.gain,t,1);s.g.gain.linearRampToValueAtTime(0,t+1.4);setTimeout(()=>{this.dozV.disconnect(s.c);s.c.disconnect();s.g.disconnect()},2400)}}
 dosel(k){if(this.pr==k&&!this.kon||this.pr==k&&this.chce!=k){this.pr=null;this.prostor(k)}}
 // ----- jeden tón -----
 ton(e,t,sp){const A=this.A,kan=this.kan[e.k]||this.kan.zpev;let q,rate=1,sm=null;if(BICI[e.i]){q=banka.get('bic:'+e.i+':'+(e.i=='klep'?e.m||0:floor(R()*3)))||banka.get('bic:'+e.i+':0');if(e.i!='klep')rate=.97+.06*R()}
  else if(ZVONY[e.i]){q=banka.get('zvo:'+e.i+':'+(e.i=='zvonek'?e.m%3:0));if(e.i=='zvon')rate=pow(2,((e.m%12-2+18)%12-6)/12);else rate=pow(2,this.kli/12)}
  else{const N=NASTROJE[e.i];if(!N)return;let b=99,bi=0;for(const[m,i]of noty(e.i))if(abs(m-e.m)<b&&banka.has('nas:'+e.i+':'+i)){b=abs(m-e.m);bi=i}if(b==99)return;q=banka.get('nas:'+e.i+':'+bi);rate=pow(2,(e.m-N.n[bi]+(e.ce||0)/100)/12);sm=q?.sm}
  if(!q)return;const s=A.createBufferSource(),g=A.createGain(),v=e.v*db(HN[e.i]||0),d=e.d*sp;s.buffer=q.b;s.playbackRate.value=rate;const drzi=NAB[e.i]!=null,na=(NAB[e.i]||0)*(d<.35?.4:1),dz=DOZ[e.i]||0,tt=t+(drzi||BICI[e.i]?0:R()*.006);
  if(sm&&d*rate>sm[1]-.1){s.loop=true;s.loopStart=sm[0];s.loopEnd=sm[1]}
  if(na>.004){g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(v,tt+na)}else g.gain.setValueAtTime(v,tt);
  let ko=tt+q.b.duration/rate;if(!BICI[e.i]&&!ZVONY[e.i]){ko=min(s.loop?1e9:ko,tt+max(d,na+.02)+dz);g.gain.setValueAtTime(v,max(tt+na,tt+d));g.gain.setTargetAtTime(0,max(tt+na,tt+d),dz/4.5)}
  s.connect(g).connect(kan);s.start(tt);s.stop(ko+.02);const h={s,g,t:tt,ko,v};this.hlasy.push(h);s.onended=()=>{g.disconnect();h.x=1}}
 // utiší, co právě hraje, a zahodí naplánované
 utni(d=.35){const t=this.cas();this.fronta=[];for(const h of this.hlasy)if(!h.x&&h.ko>t)try{if(h.t>t){h.g.gain.cancelScheduledValues(0);h.g.gain.setValueAtTime(0,0);h.s.stop(h.t+.001)}else{drz(h.g.gain,t,h.v);h.g.gain.setTargetAtTime(0,t,d/4);h.s.stop(t+d*1.6)}}catch{}this.hlasy=[]}
 // ----- plán -----
 pust(rez,skl,bpm,tk,kdy){this.rezim=rez;this.skl=skl;this.bpm=bpm;this.tk=tk;this.tTakt=kdy}
 // nejbližší doba, na kterou jde přejít
 doba(){const t=this.cas()+.06,sp=60/(this.bpm*zvuk.tempo||120);if(!this.tTakt)return t;const z=this.tTakt-ceil((this.tTakt-t)/sp)*sp;return z<t?z+sp:z}
 plan(){const A=this.A,t=this.cas(),st=stavH();const M=MISTA[st.misto],kde=st.boss?st.boss:st.misto;
  if(this.kde!=st.misto){this.kde=st.misto;this.prostor(M?.pr||'krypta');this.ambient(M);this.kli=(KLICE[st.misto]??M?.ton??0)+(this.nal(st.misto).posun||0)}
  if(st.misto&&M?.pr&&!this.kon)this.prostor(M.pr);
  const chci=!st.hraje?'':st.jednou?'1:'+st.jednou:st.misto=='uvod'||st.misto=='dvur'?st.misto:(st.klid?'klid:':'boj:')+kde;
  if(st.beh!=this.behC){this.behC=st.beh;this.beh={};this.kde=undefined}if(chci!=this.rezim&&this.pripraven(chci)){const pred=this.rezim;let kdy=t+.08;
   if(chci==''){this.utni(1.2);this.pust('',null,100,4,0)}
   else if(chci[0]=='1'){this.utni(.7);const q=jednou(chci.slice(2));let h=0;this.pust(chci,()=>h++?[]:q.o,q.bpm,q.d,t+.35)}
   else if(chci=='uvod'||chci=='dvur'){this.utni(1.4);this.pust(chci,chci=='uvod'?uvod():dvur(),M.bpm,M.tk,t+(pred?1.1:.4))}
   else{const k=chci.split(':')[1],B=this.nal(k),hl=st.misto=='hlubina'?st.hloubka||1:0,T=k=='hlubina'?temaH():k=='konec'?TEMATA.nell:TEMATA[k],ob=f=>hl?ridni(f,hl):f,po_=(f,po)=>po?I=>{const l=f(I);for(const e of l)if(e.m!=null&&!BICI[e.i]&&!ZVONY[e.i])e.m+=po;return l}:f,ps=B.posun||0;
    if(st.klid){if(pred.startsWith('boj')){kdy=this.doba();this.utni(.5);const z=zaver({...B,tk:B.tk},T);for(const e of z)if(e.m!=null&&!BICI[e.i])e.m+=ps;this.zaradZ(z,kdy,60/(B.bpm*.5));this.pust(chci,po_(ob(klid(B,T)),ps),B.bpm,B.tk,kdy+60/B.bpm*B.tk*5)}else{this.utni(1);this.pust(chci,po_(ob(klid(B,T)),ps),B.bpm,B.tk,kdy+.6)}}
    // nástup boje: nádech, úder a hned první takt
    else{const bo=!!st.boss,pr=B,po=ps+(bo&&st.boss!='smrt'?KLICE[st.misto]||0:0),sk=po_(ob(boj(pr,T,bo)),po);kdy=pred.startsWith('klid')?this.doba():t+.1;this.utni(.25);this.zaradZ([{i:'cinel',m:null,t:0,d:3,v:.5,k:'drobne'},{i:'buben',m:null,t:0,d:1,v:.95,k:'bici'}],kdy,.5);this.pust(chci,sk,pr.bpm,pr.tk,kdy)}}
   const v=bo_(chci)?.62:chci.startsWith('klid')?1.3:1;this.hud.gain.setTargetAtTime(.44*v,kdy,.1)}
  // další takty s předstihem
  let n=0;while(this.skl&&this.tTakt<t+.32&&n++<4){const sp=60/(this.bpm*(this.rezim.startsWith('boj')||this.rezim.startsWith('klid')?zvuk.tempo:1));if(this.tTakt<t-.4)this.tTakt=t+.05;let l=[];try{l=this.skl(zvuk.int)}catch(e){console.warn(e)}this.zaradZ(l,this.tTakt,sp);const p=l.filter(e=>e.k=='pad'||e.k=='basa').map(e=>e.m);if(p.length)this.akord=p;this.tTakt+=sp*this.tk}
  while(this.fronta.length&&this.fronta[0].T<t+.16){const e=this.fronta.shift();if(e.T>t-.12)this.ton(e,max(t+.004,e.T),e.sp)}
  if(this.hlasy.length>90)this.hlasy=this.hlasy.filter(h=>!h.x&&h.ko>t);
  // jas hudby roste se silou, v nabídce a pauze se ztlumí
  const f=st.ztlum?st.ztlum>1?300:620:st.klid||st.misto=='dvur'||st.misto=='uvod'?9000:6500+zvuk.int*9000,h=st.ztlum?st.ztlum>1?.1:.55:1;if(this.lpF!=f){this.lpF=f;this.lp.frequency.setTargetAtTime(f,t,.25)}if(this.hTl!=h){this.hTl=h;this.hHlas.gain.setTargetAtTime(h*zvuk.hudba,t,st.ztlum>1?.07:.25)}
  STR.krok(this,this.pr);
  // občasné zvuky místa
  if(!st.ztlum&&M)for(const n of this.naT)if(t>n.t){n.t=t+n.d*(.5+R());this.obcas(n)}
  for(const k in this.smy){const q=this.smy[k];if(!q.k&&t-q.t>RUCHY[k].trv){q.k=1;q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,.05);q.s.stop(t+.35);delete this.smy[k]}}}
 // barva místa pro tento běh
 nal(k){return this.beh[k]||(this.beh[k]=naladBeh(MISTA[k]||{}))}
 pripraven(c){return c==''||(c=='uvod'?['smycce','cello','basa','struna']:['smycce','cello','basa','pizz','smyk']).every(k=>banka.has('nas:'+k+':'+noty(k).at(-1)[1]))}
 zaradZ(l,t,sp){for(const e of l)this.fronta.push({...e,T:t+e.t*sp,sp});this.fronta.sort((a,b)=>a.T-b.T)}
 // ----- prostředí -----
 ambient(M){const A=this.A,t=this.cas(),ch=M?.am||{};for(const k in this.am)if(!(k in ch)){const q=this.am[k];q.g.gain.setTargetAtTime(0,t,.7);q.s.stop(t+4);delete this.am[k]}this.amCh=ch;this.naT=(M?.na||[]).map(([k,d,v])=>({k,d,v,t:t+d*(.3+R())}));this.doplnAm()}
 doplnAm(){const A=this.A,t=this.cas();for(const k in this.amCh||{}){const q=this.am[k],v=this.amCh[k];if(q)continue;const b=banka.get('pro:'+k+':0');if(!b)continue;const s=A.createBufferSource(),g=A.createGain();s.buffer=b.b;s.loop=true;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+2.5);s.connect(g).connect(this.pros);s.start(t,R()*8);this.am[k]={s,g}}}
 obcas({k,v}){const p=.3+R()*.6,o={gain:v,pan:(R()<.5?-1:1)*p,dal:1};({krok_kapka:()=>this.kapka(o),kosti_:()=>this.hraj('kosti',{...o,gain:v*.5}),zvon_:()=>this.hraj('zvon',{...o,gain:v*.4}),voda_:()=>this.hraj('voda',{...o,gain:v*.7}),krumpac_:()=>{for(const q of[0,.55,1.1])this.hraj('odskok',{...o,gain:v*2,za:q})},kovadlo_:()=>{for(const q of[0,.42,.56])this.hraj('cink',{...o,gain:v*.5,za:q,rate:.6})}}[k]||(()=>this.hraj(k,{...o})))()}
 kapka({gain,pan}){const A=this.A,t=this.cas()+.01,o=A.createOscillator(),g=A.createGain(),p=A.createStereoPanner(),f=500+R()*900;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.9,t+.05);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain*.05,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.09);p.pan.value=pan;o.connect(g).connect(p);p.connect(this.ruchy);const s=A.createGain();s.gain.value=1.6;p.connect(s).connect(this.dozR);o.start(t);o.stop(t+.1);o.onended=()=>{p.disconnect();s.disconnect();g.disconnect()}}
 // ----- ruch -----
 // velká rána ztiší hudbu o dk dB
 ztisHudbu(t,dk){const p=this.hTlum.gain,m=db(-dk);if(!(this.duT>t&&this.duM<=m)){this.duT=t+.16;this.duM=m;drz(p,t,1);p.setTargetAtTime(m,t,.012);p.setTargetAtTime(1,t+.16+dk*.02,.16)}}
 // původní ruch: stejné místo v prostoru, předzvěst ztiší palbu, velká rána hudbu
 puvodni(k,o){const A=this.A,Q=RUCHY[k]||{};const t0=this.cas();this.puN=(this.puN||0)*Math.exp(-(t0-(this.puT||0))*5);this.puT=t0;/* hustá palba se sama ztiší */let ga=(o.gain??1)*(Q.pred?.9:.42)/(Q.pred||k=='zvon'?1:Math.sqrt(1+max(0,this.puN-2)/1.3)*(DROB.has(k)&&t0-(this.drT||-9)<.1?1.8:1)),pa=o.pan||0,dl=o.dal||0;if(o.x!=null){const P=this.posl,dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz)||.01;pa=P.fp?(-cos(P.a)*dx+sin(P.a)*dz)/d*min(1,d/3)*.9:max(-.85,min(.85,dx/17));ga*=1/(1+(d/(Q.pred?22:13))**2);dl=min(1,max(0,(d-8)/20));if(ga<.05)return}
  if(DROB.has(k))this.drT=t0;this.puN++;hrajPuv(A,Q.pred?this.ruchy:this.palba,k,ga,pa,dl,o.za||0);const t=this.cas();if(Q.pred&&ga>.2){const p=this.palba.gain;drz(p,t,1);p.setTargetAtTime(.24,t,.012);p.setTargetAtTime(1,t+.26,.12);this.ztisHudbu(t,9)}
  if(!Q.pred&&(Q.d_||k=='zbor'||k=='zvon')&&ga>.3){const p=this.hTlum.gain;if(!(this.duT>t)){this.duT=t+.2;drz(p,t,1);p.setTargetAtTime(.6,t,.012);p.setTargetAtTime(1,t+.24,.16)}}}
 ztisPalbu(t){const p=this.palba.gain;drz(p,t,1);p.setTargetAtTime(.34,t,.012);p.setTargetAtTime(1,t+.24,.12)}
 hraj(k,o={}){if(STR.ma(k)&&STR.hraj(this,k,o))return;/* nahrávka události chybí: zahraje, co zaznělo dřív */const nh=STR.NAHR[k];if(nh){for(const q of nh)this.hraj(q,o);return}if(!zvuk.nove&&maPuv(k))return this.puvodni(k,o);const Q=RUCHY[k];if(!Q)return;const A=this.A,t=this.cas()+(o.za||0);
  if(Q.trv){const q=this.smy[k];if(q){q.t=t;return}const b=banka.get('ruch:'+k+':0');if(!b)return;const s=A.createBufferSource(),g=A.createGain();s.buffer=b.b;s.loop=true;s.loopStart=b.sm[0];s.loopEnd=b.sm[1];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.04);s.connect(g).connect(this.palba);s.start(t,b.sm[0]);s.onended=()=>g.disconnect();this.smy[k]={s,g,t};return}
  // omezení počtu: stejný ruch nejvýš čtyřikrát, celkem 26 (telefon 14); přebytek vytlačí nejstarší méně důležitý
  const Z=this.hlasyR=this.hlasyR.filter(h=>!h.x&&h.ko>t),st=Z.filter(h=>h.k==k),mx=hrub?14:26,konec=h=>{h.x=1;drz(h.g.gain,t,1);h.g.gain.setTargetAtTime(0,t,.012);h.s.stop(t+.07)};if(st.length>=(Q.p>2?3:4))konec(st[0]);if(Z.length>=mx){const h=Z.filter(h=>!h.x).sort((a,b)=>a.p-b.p||a.t-b.t)[0];if(!h||h.p>Q.p)return;konec(h)}
  let n=0,b=null;for(let i=0;i<4&&!b;i++){n=floor(R()*variant(k));if(n!=this.poj[k]||variant(k)<2)b=banka.get('ruch:'+k+':'+n)}b=b||banka.get('ruch:'+k+':0');if(!b)return;this.poj[k]=n;
  let ga=(o.gain??1)*db((R()-.5)*2.2),pa=o.pan||0,dl=o.dal||0;if(o.x!=null){const P=this.posl,dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz)||.01;pa=P.fp?(-cos(P.a)*dx+sin(P.a)*dz)/d*min(1,d/3)*.9:max(-.85,min(.85,dx/17));ga*=1/(1+(d/(Q.pred?22:13))**2);dl=min(1,max(0,(d-8)/20));if(ga<.05)return}
  // hustá palba se sama ztiší, předzvěst nepřítele ji na okamžik potlačí
  if(!Q.pred&&Q.p<4)ga/=Math.sqrt(1+max(0,Z.length-5)/7);let ra=o.rate||1;if(Q.nota){const l=this.akord,m=l[(this.fl=(this.fl||0)+1)%l.length];let u=m;while(u<57)u+=12;while(u>74)u-=12;ra=pow(2,(u-62)/12)}else ra*=Q.t?pow(2,this.kli/12):1+(R()-.5)*.07;
  const s=A.createBufferSource(),g=A.createGain();s.buffer=b.b;s.playbackRate.value=ra;g.gain.value=ga;let v=g;s.connect(g);if(dl>.05){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=9000*pow(.12,dl);v.connect(f);v=f}if(pa){const p=A.createStereoPanner();p.pan.value=pa;v.connect(p);v=p}v.connect(Q.pred||Q.p>3?this.ruchy:this.palba);const sn=A.createGain();sn.gain.value=Q.o*(Q.p<4&&Z.length>9?.5:1)*(.5+.7*dl);v.connect(sn).connect(this.dozR);s.start(t);const h={s,g,k,t,p:Q.p,ko:t+b.b.duration/ra};Z.push(h);s.onended=()=>{h.x=1;v.disconnect();sn.disconnect();g.disconnect()};
  if(Q.pred&&ga>.2){const p=this.palba.gain;drz(p,t,1);p.setTargetAtTime(.34,t,.012);p.setTargetAtTime(1,t+.24,.12)}
  // velká rána ztiší hudbu
  if((Q.d_||Q.pred)&&ga>.3)this.ztisHudbu(t,Q.d_||3)}}
const ceil=Math.ceil,bo_=c=>/^boj:(boss|smrt)/.test(c);
// ---------- rozhraní pro hru ----------
let A=null,S=null,ticho=false,skryto=false,stoji=false,misto_=null,jed=null,G_=null,ztlum=false,hloub=1,behC_=0;const po={};
const stavH=()=>{const nb=misto_=='boss',m=nb?G_?.kde??0:misto_??G_?.kde;return zvuk.zk||{beh:behC_,hloubka:hloub,misto:m==null?null:m,boss:nb&&!G_?.boss?'boss':G_?.boss&&!G_.boss.dead&&(misto_==null||nb||misto_=='hlubina'||typeof misto_=='number')&&!zvuk.klid?G_.boss.k=='prvni'?'smrt':'boss':'',hraje:['uvod','dvur','konec','boss'].includes(misto_)||!!jed||zvuk.hraje&&m!=null,klid:nb?false:misto_=='konec'||zvuk.klid,jednou:jed,ztlum}};
const spust=()=>{if(!A)return;if(skryto||stoji){if(A.state=='running')A.suspend()}else if(A.state!='running')A.resume()};
export const zvuk={nove:false,int:0,hraje:false,klid:false,tempo:1,hudba:1,ruchy:1,zk:null,
 // první dotyk hráče; prohlížeč dřív hrát nedovolí
 start(){stoji=false;if(A){spust();return}try{A=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});S=new Stroj(A);S.hlavni.gain.value=ticho?0:1;pec(A.sampleRate);STR.predem(A,hrub);setInterval(()=>{if(A.state!='running')return;S.plan();S.doplnAm()},45)}catch(e){console.warn('zvuk',e)}},
 nastav(t){ticho=!!t;if(S)S.hlavni.gain.setTargetAtTime(ticho?0:1,A.currentTime,.03)},ztlum(){this.nastav(!ticho);return ticho},
 // hlasitosti 0 až 1
 hlasitost(hudba=1,ruchy=1){this.hudba=hudba;this.ruchy=ruchy;if(S){S.hTl=null;S.rHlas.gain.setTargetAtTime(ruchy,A.currentTime,.05);S.dozHh.gain.value=hudba}},
 pauza(p){stoji=!!p;spust()},skryj(p){skryto=!!p;spust()},
 // 'uvod', 'dvur', 'p0' až 'p6' (část farnosti), 'boss', 'hlubina' (druhý údaj je hloubka od 1), 'konec', nebo null = řídí se hrou
 misto(k=null,h=1){misto_=/^p\d$/.test(k)?+k[1]:k;hloub=h;if(k!=null)jed=null},
 // skladba, která zazní jednou: vyhra, prohra, konec0, konec1, konec2; null ji ukončí
 zahraj(k){jed=k},
 // každý snímek: kde hráč stojí a co se děje
 stav(G,C,pz){if(G!=G_){G_=G;behC_++}if(!S||!G?.h)return;const P=S.posl;P.x=G.h.x;P.z=G.h.z;P.a=C.yaw||0;P.fp=!!C.fp;if(!pz&&!G.mz){STR.zbrane(A,G,S);STR.svet(S,G)}ztlum=pz||G.mz?1:/* ticho před úderem při proměně bosse */G.prom&&G.prom.pr&&G.prom.pr.t<G.prom.pr.uder+.1||G.boss?.ticho?2:0;const s=G.stav;if(misto_=='uvod'&&s!='uvod')misto_=null;if(s!=this.st_){if(s=='smrt')jed='prohra';else if(s=='vitez')jed=G.konecP?'konec'+(G.konecV||0):'vyhra';else if(jed)jed=null;this.st_=s}},
 // pro měření
 get stroj(){return S},get hotovo(){return!!hotovo}};
export function ruch(k,misto){if(!A||A.state!='running'||ticho||zvuk.ruchy<=0)return;const n=A.currentTime;if(n-(po[k]??-9)<.028)return;po[k]=n;S.hraj(k,misto)}
// Zkouška bez reproduktorů: přehraje scénář do pole. scenar(t, S) se volá po 45 ms a mění zvuk.zk, zvuk.int nebo hraje ruchy.
export async function zkouska(d,scenar,sr=44100){pec(sr);while(!hotovo)await new Promise(r=>setTimeout(r,50));const O=new OfflineAudioContext(2,d*sr,sr),s=new Stroj(O);await STR.vseHotovo(O);let uz=0;const krok=()=>{const t=O.currentTime;scenar(t,s);s.plan();s.doplnAm();uz=max(uz,s.hlasy.filter(h=>!h.x&&h.t<=t&&h.ko>t).length+s.hlasyR.filter(h=>!h.x&&h.t<=t&&h.ko>t).length+(s.str?.l.filter(h=>!h.x&&h.t<=t&&h.ko>t).length||0))};krok();const po=[];for(let i=1;i*.045<d;i++)po.push(O.suspend(i*.045).then(()=>{krok();O.resume()}));const b=await O.startRendering();stroje.delete(s);return{l:b.getChannelData(0),r:b.getChannelData(1),uz}}

export function tlukot(){
 if(!S||!A||A.state!='running'||ticho||zvuk.ruchy<=0)return;
 const t=A.currentTime;
 if(t-(po.tlukot??-1)<.82)return;
 po.tlukot=t;
 for(const [od,hl] of [[0,.16],[.155,.085]]){
  const n=t+od,o=A.createOscillator(),g=A.createGain();
  o.frequency.setValueAtTime(92,n);o.frequency.exponentialRampToValueAtTime(42,n+.12);
  g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(hl,n+.013);g.gain.exponentialRampToValueAtTime(.0001,n+.16);
  o.connect(g).connect(S.ruchy);o.start(n);o.stop(n+.17)
 }
}