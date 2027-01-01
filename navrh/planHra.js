// Pravidla souvislých pater: skupiny nepřátel, které na místě žijí, jejich probuzení, pronásledování a návrat, otevřené souboje v zónách a úkol patra.
// Zóna je m v G.mist. Spící a hlídkující nepřátelé jsou v G.spi (ne v G.foes, pro zbytek hry zatím nejsou), probuzení přejdou do G.foes a nesou e.zon = číslo zóny.
// Uzavřené arény (m.arena, strážce a boss) jedou postaru přes sestup.js. Úkol jednotlivého patra je v UKOLY, podle S.plan.jm.
import{tlak_,TEMPO,mira,sin,cos,atan2,hypot,PI,min,max,R,round,los,D,mich,vaha,uh}from'./pomoc.js';import{ruch,zvuk}from'./zvuk.js';import{E}from'./nepratele.js';import{slozMn}from'./zmeny.js';import{odkryjPlan}from'./planObraz.js';import{ul}from'./ulozeni.js';
const TS=2,CISLA=['no','one','two','three','four','five'];
export function planHra(C){
const S=C.S,P=()=>S.plan,G_=()=>C.G,KB=()=>C.kob,jede=()=>!!S.plan&&!C.G.vedl;
// ---------- rozmístění ----------
// volné místo pro nepřítele poblíž bodu
function bod(x,z,r,m){for(let i=0;i<40;i++){const a=R()*6.283,l=Math.sqrt(R())*r*(1+i*.03),X=x+sin(a)*l,Z=z+cos(a)*l;if(S.dl(X/TS|0,Z/TS|0)==1&&S.mist(X,Z)==m.id&&!S.blizko(X,Z).some(o=>!o.plo&&hypot(o.x-X,o.z-Z)<o.r+.7))return[X,Z]}return null}
function osad(){const G=C.G;G.spi=[];G.skup=[];G.akt=[];G.plU=G.plU&&G.obn?G.plU:null;if(!jede())return;const p=P(),s=S.K.mist[0];
 // zóna má rozpočet jako bývalá síň, kratší o to, že jich je víc; část je vidět hned, zbytek vstane, až se bojuje
 const pod=new Map;for(const g of p.skup)pod.set(g.m,(pod.get(g.m)||0)+g.pod);
 for(const m of G.mist){if(m.stav!='nova'||m.arena||m.typ=='boss')continue;const vi=tlak_(G.patro*6+min(4,m.dal)),nov=G.prvni==1,k=(nov?.4:.44)*min(1.5,pod.get(m)||0);m.b={H:(27+11*vi+.1*vi*vi)*G.ob.n*G.mn.n*k,T:(5+3.7*vi)*G.ob.n*k,cap:min(34,round(TEMPO.strop*(18+2.4*vi)*G.ob.n)),t:.6,kolo:1,n0:0};m.zm=null;m.uk=null;m.vi0=vi}
 p.skup.forEach((g,i)=>{const m=g.m;if(!m.b)return;const q=g.pod/(pod.get(m)||1),b=m.b,sk={id:i,m,x:g.x,z:g.z,rez:g.rez,cesta:g.cesta,k:g.k,l:[],st:'klid',ci:0,t:R()*3,a:0,dos:g.dos};let H=b.H*.5*q,T=b.T*.55*q;const prv=G.prvni==1&&m.dal<2,hor=prv?{drobek:1}:m.tm.h,tez=prv?{kostra:1}:m.tm.t;b.H-=H;b.T-=T;
  const dej=k=>{const a=bod(g.x,g.z,g.r,m)||bod(g.x,g.z,g.r+5,m);if(!a)return;const vi_=G.vi;G.vi=m.vi0;const e=C.nepr(k,a[0],a[1],0);G.vi=vi_;G.foes.pop();Object.assign(e,{zon:m.id,sk:i,dx:a[0]-g.x,dz:a[1]-g.z,hx:a[0],hz:a[1],sn:0,sn0:1,st:'jde',t:9,vi0:m.vi0,kl:1});
   if(g.rez=='modli'&&g.k)e.a=atan2(g.k[0]-e.x,g.k[1]-e.z);else e.a=R()*6.283;if(g.rez=='spi'&&(e.mala||['kostra','strel','novic','plavec'].includes(k))&&!['netopyr','lebka'].includes(k)){e.sn=.42+R()*.2;e.pul=0}sk.l.push(e);G.spi.push(e)};
  while(H>=.8){const k=vaha(hor);H-=E[k].c;dej(k)}let n=0;while(T>1&&n<5){const k=vaha(tez),c=E[k].c;if(c>T*1.7&&n)break;T-=c;n++;dej(k)}G.skup.push(sk)});
 p.zona0=p.zona0||null;UKOLY[p.jm]?.osad?.(G);if(G.plU)UKOLY[p.jm]?.obnov?.(G);
 const V=[];for(const m of G.mist)if(m.typ=='boss')V.push(m);for(const m of V)if(p.zvonice||p.kostel)odkryjPlan(S,dlazd(m),m.x,m.z)}
const dlazd=m=>{const k=[];for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++)if(S.rm[S.i(x,y)]==m.id)k.push(S.i(x,y));return k};
// ---------- odkrývání ----------
// zóna se rozsvítí, když je hrdina pěšky na dohled jejího okraje; přes nízký plot je vidět i vedlejší
let tS=0;function svit(dw){if((tS-=dw)>0)return;tS=.2;const G=C.G,h=G.h,Pp=S._p;if(!Pp)return;const bl=new Map;for(let y=-9;y<=9;y++)for(let x=-12;x<=12;x++){const X=(h.x/TS|0)+x,Y=(h.z/TS|0)+y;if(X<0||Y<0||X>91||Y>65)continue;const k=S.i(X,Y),i=S.rm[k];if(i<0)continue;const d=Pp[k],l=hypot(x,y*1.15);if(d>=0&&d<11||l<10)bl.set(i,min(bl.get(i)??99,d>=0?d:99,l<10?l+(d>=0?0:3):99))}
 for(const[i,d]of bl){const m=G.mist[i];if(!m||m.svit||d>11)continue;if(m.typ=='boss'&&S.brany.some(g=>g.m==m&&g.zam))continue;rozsvit(m,h.x,h.z)}}
function rozsvit(m,x,z){m.svit=1;m.zn=1;const k=dlazd(m);S.odk=null;S.odkryj(k,0,0,0,0);odkryjPlan(S,k,x,z);C.ui.mapaK?.()}
// ---------- spící a hlídky ----------
const okno=()=>32;
function zij(dw){const G=C.G,h=G.h;for(const g of G.skup){if(g.st!='klid'||!g.l.length)continue;const d0=hypot(g.x-h.x,g.z-h.z);if(d0>okno()+10&&!g.cesta)continue;if(d0>70)continue;
  if(g.cesta&&!g.stoj){const c=g.cesta[g.ci%g.cesta.length],a=atan2(c[0]-g.x,c[1]-g.z),l=hypot(c[0]-g.x,c[1]-g.z);if(l<.5){g.ci++;g.stoj=1.5+R()*2.5}else{g.x+=sin(a)*1.35*dw;g.z+=cos(a)*1.35*dw;g.a+=uh(a-g.a)*min(1,dw*2)}}else if(g.stoj>0){if((g.stoj-=dw)<=0)g.stoj=0}
  for(const e of g.l){e.f+=dw*13*max(.15,e.run);e.bl-=dw;if(g.cesta){const X=g.x+e.dx,Z=g.z+e.dz,l=hypot(X-e.x,Z-e.z),b=atan2(X-e.x,Z-e.z),v=min(2.2,l*1.6);if(l>.25&&!g.stoj||l>1.2){e.x+=sin(b)*v*dw;e.z+=cos(b)*v*dw;e.vx=sin(b)*v;e.vz=cos(b)*v;e.a+=uh(b-e.a)*min(1,dw*5);e.run+=(min(.7,v/2)-e.run)*min(1,dw*6);S.srazka(e,min(.95,e.r),0,1)}else{e.vx=e.vz=0;e.run*=1-min(1,dw*6)}}else{e.run=0;e.vx=e.vz=0;if(!(e.sn>0)&&g.rez=='stoji'&&(e.ot=(e.ot??R()*5)-dw)<0){e.ot=2+R()*5;e.ca=e.a+(R()-.5)*1.8}if(e.ca!=null)e.a+=uh(e.ca-e.a)*min(1,dw*2)}}
  if(G.stav!='hra'||G.h.skryt>0)continue;
  // kdo si hrdiny všimne, vzbudí celou skupinu
  for(const e of g.l){const dx=e.x-h.x,dz=e.z-h.z,d=hypot(dx,dz),spi=e.sn>0;if(d>11)continue;const ce=!spi&&abs_(uh(atan2(-dx,-dz)-e.a))<1.2,dos=spi?3.6:g.rez=='modli'?4.6:ce?9.5:6;if(d<dos&&(d<3||S.vidi(e.x,e.z,h.x,h.z))){vzbud(g);break}}}}
const abs_=Math.abs;
// hluk: výstřely, výbuchy a zvon budí i za rohem
function hluk(x,z,r){const G=C.G;if(!jede()||!G.skup)return;for(const g of G.skup)if(g.st=='klid'&&g.l.some(e=>hypot(e.x-x,e.z-z)<r*(e.sn>0?.75:1)))vzbud(g)}
let nab=0,wId=null;function usi(){const G=C.G,h=G.h,w=C.zb();if(w!==wId||w.nab>nab){wId=w;nab=w.nab}else if(w.nab<nab){nab=w.nab;hluk(h.x,h.z,8.5)}
 for(const b of G.moje)for(const e of G.spi)if(abs_(e.x-b.x)<1.4&&abs_(e.z-b.z)<1.4&&hypot(e.x-b.x,e.z-b.z)<e.r+.55){vzbud(G.skup.find(g=>g.id==e.sk));break}}
function vzbud(g){const G=C.G;if(!g||g.st!='klid'||!g.l.length||uzavreno())return;g.st='bdi';const m=g.m;if(!C.sim){ruch('nap',g.l[0]);C.fx({k:'lesk',e:g.l[0],t:.3,m:.3,c:'#ffe9b8'})}
 for(const e of g.l){const q=mira('hp',G.vi)/mira('hp',e.vi0);if(q>1.02){e.hp*=q;e.max*=q;e.vi0=G.vi}e.t=.35+R()*.7;e.st='jde';e.ca=null;e.vzb=1;if(e.sn>0){e.sn0=1;e.sn=.3+R()*.35}e.a=e.sn>0?e.a:atan2(G.h.x-e.x,G.h.z-e.z);e.wx=e.wz=0;G.foes.push(e)}
 const s=new Set(g.l);G.spi=G.spi.filter(e=>!s.has(e));if(!G.akt.includes(m))zacni(m);if(!C.sim)hluk(g.l[0].x,g.l[0].z,5)}
const uzavreno=()=>{const G=C.G;return!!G.boj&&!G.boj.kon&&!G.boj.pl};
// ---------- otevřený souboj ----------
function zacni(m){const G=C.G,h=G.h,prv=!G.boj||G.boj.kon;m.stav='boj';G.akt.push(m);m.b.n0=zivi(m).length;m.b.t=1.6;m.klT=0;
 if(prv){G.mb=m;G.zmena=G.pristi||null;G.pristi=null;slozMn(G);G.V={n:m.n,boss:false,h:m.tm.h,tt:m.tm.t,t:0,ko:0,d:30};G.boj={zas:0,pl:1};G.konV=0;zvuk.klid=false;zvuk.hraje=true;zvuk.tempo=1+min(.14,tlak_(G.vi)*.008);h.inv=max(h.inv,.25);C.uk.zacni('vycisti',{misto:(od,o)=>KB().misto(m,od,o||h),t:m.tm.t});C.Q.boj();C.ui.hud(G)}}
const zivi=m=>C.G.foes.filter(e=>!e.dead&&!e.klam&&e.k!='lihen'&&(e.zon??C.G.mb?.id)==m.id);
// posily: vstanou ze země v zóně, až z první skupiny ubude
function posily(m,dw){const G=C.G,b=m.b,z=zivi(m).length;if((b.t-=dw)>0)return;b.t=.35;if(b.H<.8&&b.T<2){b.H=b.T=0;return}if(z>max(2,b.n0*.34)||z>=b.cap)return;const nov=G.prvni==1&&!G.mistC,hor=nov?{drobek:1}:m.tm.h,tez=nov?{kostra:1}:m.tm.t;let H=min(b.H,max(4,b.H*.55)),n=0;if(b.H-H<3)H=b.H;const st=(od)=>KB().misto(m,od),sk=st(6);
 while(H>=.8&&z+n<b.cap){const k=vaha(hor),c=E[k].c,u=R()*6.283,l=Math.sqrt(R())*3,x=sk[0]+sin(u)*l,z_=sk[1]+cos(u)*l,q=S.mist(x,z_)!=m.id||S.dl(x/2|0,z_/2|0)!=1?st(5):[x,z_];C.nepr(k,q[0],q[1],.7+R()*.5,{zon:m.id});H-=c;b.H-=c;n++}
 if(b.H<.8)b.H=0;for(let i=0;i<2&&b.T>=2;i++){const k=vaha(tez),c=E[k].c;if(c>b.T*1.6){b.T=0;break}const q=st(7);C.nepr(k,q[0],q[1],1,{zon:m.id});b.T-=c;n++}if(n)ruch('hrob');b.n0=max(b.n0,z+n);b.t=1.2}
// skupina, které hrdina utekl, se vrátí na své místo
function uspi(m){const G=C.G,l=zivi(m),s=new Set(l);G.foes=G.foes.filter(e=>!s.has(e));const sk=G.skup.filter(g=>g.m==m);for(const e of l){const g=sk.find(g=>g.id==e.sk)||sk[0];if(!g)continue;if(!g.l.includes(e))g.l.push(e);e.sk=g.id;e.vzb=0;if(e.hx==null){const q=bod(g.x,g.z,4,m)||[g.x,g.z];e.hx=q[0];e.hz=q[1]}Object.assign(e,{x:e.hx,z:e.hz,hp:e.max,st:'jde',t:9,sn:0,vx:0,vz:0,kx:0,kz:0,wx:0,wz:0,run:0,y:0,oh:0,mr:0,mo:0,zm:0,stit:0});e.dx??=e.x-g.x;e.dz??=e.z-g.z;if(!G.spi.includes(e))G.spi.push(e)}
 for(const g of sk){g.l=g.l.filter(e=>!e.dead&&s.has(e)||G.spi.includes(e));g.st=g.l.length?'klid':'bdi';if(g.cesta){g.x=g.cesta[0][0];g.z=g.cesta[0][1];for(const e of g.l){e.x=g.x+e.dx;e.z=g.z+e.dz}}}
 G.kul=G.kul.filter(k=>!s.has(k.od));m.stav='nova';G.akt=G.akt.filter(q=>q!=m);if(G.mb==m)G.mb=G.akt[0]||m}
function hotovoZ(m){const G=C.G;m.stav='hotovo';G.akt=G.akt.filter(q=>q!=m);for(const g of G.skup)if(g.m==m)g.st='hotovo';G.mistC=(G.mistC||0)+1;C.obch.vynos();
 const b=KB().polozky(m),s=G.patro+'.'+m.id;if(G.h.zbr.length<2&&!G.patro&&!m.bez)m.odm='zbran';if(!m.bez){if(m.odm)b('odmena',{odm:m.odm,s:s+'a'});if(m.od2)b('odmena',{odm:m.od2,x:m.x+2.6,s:s+'b'})}if(m.klic)b('odmena',{odm:'klic',x:m.x-2.6});
 G.vyc++;/* mrtví se budí až za úplným vyčištěním, zón je víc než bývalo síní */G.bud=max(0,min(2,G.vyc-6));G.vi=min(G.vi+1,G.patro*6+5);C.lec(round(G.h.mhp*.1*G.mn.klid));UKOLY[P().jm]?.zona?.(G,m);
 if(G.akt.length){if(G.mb==m)G.mb=G.akt[0];C.ui.vzal(m.mn||m.n,false)}else{konec();C.ui.nadpis('Cleared')}C.ui.mapaK?.();C.ui.hud(G)}
function konec(ticho){const G=C.G;G.boj.kon=1;G.konV=ticho?.1:.9;G.ukol=null;if(!ticho){C.stopni(.11);C.otres(.3);C.fx({k:'kruh',x:G.h.x,z:G.h.z,r0:1,r1:12,t:.5,m:.5,c:'#ffe9b8'});for(const c of G.minc)c.sber=1;C.Q.konec(!G.boj.zas)}for(const e of G.foes)e.dead=1;G.foes=[];G.kul=[];G.vlny=[];G.cary=[];G.lah=[];G.pap=[];G.pruhy=[];G.zle=[];G.site=[];zvuk.klid=true;zvuk.tempo=1;C.vln.zenKonec()}
// jeden krok otevřeného souboje; vrací pravdu, když se o něj postaral
function souboj(dw){const G=C.G,h=G.h;if(!jede()||!G.boj?.pl||G.boj.kon)return false;let H=0,zb=0;
 for(const m of[...G.akt]){posily(m,dw);const l=zivi(m);zb+=l.length;H+=m.b.H+m.b.T;let d=99;for(const e of l)d=min(d,hypot(e.x-h.x,e.z-h.z));if(G.mist[S.mist(h.x,h.z)]==m||!l.length)d=0;m.klT=d>25?(m.klT||0)+dw:0;if(m.klT>2.5&&G.stav=='hra'){uspi(m);if(!G.akt.length)konec(1);continue}
  if(!l.length&&m.b.H<.8&&m.b.T<2)hotovoZ(m)}
 if(G.ukol){const c=max(8,G.akt.reduce((a,m)=>a+m.b.n0*1.4,8));G.ukol.p=max(G.ukol.p||0,min(1,1-(zb+H*.5)/c));G.ukol.zb=zb}return true}
// ---------- krok patra ----------
function krok(dw){const G=C.G,h=G.h;if(!jede())return;svit(dw);zij(dw);usi();
 const m=G.mist[S.mist(h.x,h.z)];
 if(m&&m!=G.m&&!uzavreno()){for(const b of G.body)if(b.uz&&b.m==m)b.uz=1;G.m=m;if(!m.vid){m.vid=m.zn=1;if(!m.svit)rozsvit(m,h.x,h.z);if(m.mn&&m!=G.mist[0]&&!(G.boj&&!G.boj.kon))C.ui.nadpis(m.mn)}for(const q of m.dv)(q.a==m?q.b:q.a).zn=1;C.ui.mapaK?.()}
 // aréna a síň bosse se zavřou, až je hrdina dál od brány
 if(m&&m.stav=='nova'&&(m.arena||m.typ=='boss')&&!uzavreno()&&S.brany.every(g=>g.m!=m||hypot(g.x-h.x,g.z-h.z)>4.2)){for(const q of[...G.akt])uspi(q);if(G.boj)konec(1);G.boj=null;KB().zacniBoj(m)}
 for(const g of S.brany)if(g.zkratka&&g.zam){const d=hypot(g.x-h.x,g.z-h.z);if(d<3){if(m==g.zkratka){g.zam=0;KB().zav(g,0);ruch('mriz');C.ui.vzal('Shortcut open')}else if(!(G.plT>G.t)){G.plT=G.t+4;C.ui.vzal('Barred from the other side')}}}
 UKOLY[P().jm]?.krok?.(G,dw)}
// ---------- úkoly pater ----------
const ctyri=n=>CISLA[n]||n;
const UKOLY={
// Krypty: tři hrobní zvonky, hrobka odpoví a otevře se
krypty:{osad(G){G.plU??={n:0,z:P().zvonky.map(()=>0)};G.plU.c=3},obnov(G){const z=P().zvonky;G.plU.z.forEach((v,i)=>z[i].hot=v)},
 krok(G){const p=P(),U=G.plU;p.zvonky.forEach((v,i)=>{if(v.cd>13.5&&!v.hot){v.hot=1;U.z[i]=1;U.n++;hluk(v.x,v.z,20);const n=U.n;G.casy.push({t:1.1,f:()=>{p.zvonice.t=C.cas0;ruch('zvon');G.casy.push({t:.5,f:()=>ruch('zvon')});C.otres(n==3?1.3:.7);C.ui.vzal(n==3?'The mausoleum is open':`The tomb answers. ${n==1?'Two bells':'One bell'} left`,true);if(n==3)otevri()}});C.ui.hud(G)}})},
 text:G=>`${G.plU.n} of 3 grave bells rung`,ik:'ep_zvonik',proc:G=>`Sealed. ${3-G.plU.n==1?'One grave bell is':ctyri(3-G.plU.n)[0].toUpperCase()+ctyri(3-G.plU.n).slice(1)+' grave bells are'} still silent`,
 cile:G=>P().zvonky.filter(v=>!v.hot).map(v=>({x:v.x,z:v.z,ik:'ep_zvonik',sek:1,m:G.mist[v.zona]}))},
// Utopená ves: kliku od stavidla mají ve škole, u mlýna se jí zvedne stavidlo a voda opadne
ves:{osad(G){G.plU??={n:0};G.plU.c=2;const p=P(),s=p.stav_;G.body.push({typ:'zvl',n:'The Sluice',t:'The wheel is here. Its handle is not.',c:'#8fd8c0',x:s[0],z:s[1]+1.4,m:misto_(s[0],s[1]+1.4),p:0,ukol:1,f:b=>{const U=G.plU;if(U.n>1)return;if(!U.n){ruch('prazdno');C.ui.vzal('The handle is missing');return}U.n=2;b.pryc=1;p.sucho=1;ruch('voda');ruch('kamen');C.otres(1);C.ui.vzal('The water is falling',true);G.casy.push({t:1.6,f:()=>{otevri();C.ui.vzal('The church doors give way')}});C.ui.hud(G)}});if(G.plU.n==1)G.plU.n=1;if(p.skola.stav=='hotovo'&&!G.plU.n)klika(G)},
 obnov(G){if(G.plU.n>1){P().sucho=1;G.body=G.body.filter(b=>!b.ukol)}},zona(G,m){if(m==P().skola&&!G.plU.n)klika(G)},krok(G){for(const b of G.body)if(b.ukol&&b.uz&&hypot(b.x-G.h.x,b.z-G.h.z)>4){b.uz=0;b.p=0}},
 text:G=>G.plU.n?'Raise the sluice at the mill':'Find the sluice handle',ik:'m_studna',proc:()=>'The water holds the doors shut',cile:G=>{const p=P(),U=G.plU,q=G.body.find(b=>b.klika);return U.n?[{x:p.stav_[0],z:p.stav_[1]+1.4,ik:'m_studna',m:misto_(...p.stav_)}]:q?[{x:q.x,z:q.z,ik:'klic',m:q.m}]:[{x:p.skola.x,z:p.skola.z,ik:'hvezda',m:p.skola}]}}};
const misto_=(x,z)=>C.G.mist[max(0,S.mist(x,z))];
function klika(G){const p=P(),k=p.klika;G.body.push({typ:'zvl',klika:1,n:'Sluice handle',t:'The children were using it as a bat.',c:'#ffd08a',mod:'vesKlika',x:k[0],z:k[1],m:p.skola,p:0,bot:1,f:b=>{b.pryc=1;G.plU.n=1;ruch('klic');C.ui.vzal('Sluice handle',true);C.ui.hud(G);C.ui.mapaK?.()}})}
// brána k bossovi se otevře sama, jakmile je úkol hotový
function otevri(){const G=C.G;for(const g of S.brany)if(g.m.typ=='boss'&&g.zam){g.zam=0;KB().zav(g,0);ruch('mriz')}C.ui.mapaK?.();G.casy.push({t:3.2,f:()=>C.ui.hlas?.('sal')})}
const U_=()=>jede()?UKOLY[P().jm]:null;
return{osad,krok,souboj,jede,hluk,vzbud,uspi,rozsvit,uzavreno,otevri,otevreno:()=>{const G=C.G;return!!G.plU&&G.plU.n>=G.plU.c},text:()=>{const u=U_(),G=C.G;return u&&G.plU&&G.plU.n<G.plU.c?{t:u.text(G),ik:u.ik}:null},proc:()=>U_()?.proc(C.G)||'Sealed',cile:()=>{const u=U_();return u&&C.G.plU&&C.G.plU.n<C.G.plU.c?u.cile(C.G):[]}}}
