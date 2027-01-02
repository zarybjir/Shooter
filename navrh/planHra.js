// Pravidla souvislých pater: skupiny nepřátel, které na místě žijí, jejich probuzení, pronásledování a návrat, otevřené souboje v zónách a úkol patra.
// Zóna je m v G.mist. Spící a hlídkující nepřátelé jsou v G.spi (ne v G.foes, pro zbytek hry zatím nejsou), probuzení přejdou do G.foes a nesou e.zon = číslo zóny.
// Všichni stojí na místě od začátku, nikdo nevstává za boje. Na patře jsou houfy, dva až tři s vůdcem (elit) a jeden vzácný nepřítel se jménem (straz), který má klíč od pokladny.
// Odměny leží na místě od začátku: hlavní u důležitých míst, truhly, studna a oltář v odbočkách. Vůdci a strážce upustí svou.
// Zavírá se jen síň bosse (sestup.js). Úkol jednotlivého patra je v UKOLY, podle S.plan.jm.
import{tlak_,TEMPO,mira,sin,cos,atan2,hypot,PI,min,max,R,round,los,D,mich,vaha,uh}from'./pomoc.js';import{ruch,zvuk}from'./zvuk.js';import{E}from'./nepratele.js';import{slozMn}from'./zmeny.js';import{odkryjPlan}from'./planObraz.js';import{ul}from'./ulozeni.js';import{VLASTNI}from'./stretyHra.js';
const TS=2,CISLA=['no','one','two','three','four','five'];
export function planHra(C){
const S=C.S,P=()=>S.plan,G_=()=>C.G,KB=()=>C.kob,jede=()=>!!S.plan&&!C.G.vedl;
// ---------- rozmístění ----------
// volné místo pro nepřítele poblíž bodu
function bod(x,z,r,m){for(let i=0;i<40;i++){const a=R()*6.283,l=Math.sqrt(R())*r*(1+i*.03),X=x+sin(a)*l,Z=z+cos(a)*l;if(S.dl(X/TS|0,Z/TS|0)==1&&S.mist(X,Z)==m.id&&!S.blizko(X,Z).some(o=>!o.plo&&hypot(o.x-X,o.z-Z)<o.r+.7)&&(i>28||!uZdi(X,Z,.9)))return[X,Z]}return null}
// studna, oltář a truhly přibudou až po nepřátelích: kdo stojí v předmětu, odstoupí a hlídá odtud
function vytlac(){const G=C.G;S.ob=[...S.ob];for(const e of G.spi){e.dbx=null;for(let i=0;i<4;i++)S.srazka(e,min(1,max(.5,e.r*1.3)),0,1);const g=G.skup[e.sk];e.hx=e.x;e.hz=e.z;if(g){e.dx=e.x-g.x;e.dz=e.z-g.z}}}
// je tělo moc blízko zdi?
const uZdi=(x,z,q)=>{const o=C.ce.odZdi(x,z,q);return!!(o[0]||o[1])};
// kolik nepřátel má zóna unést, aby se vešlo celé patro; první běh je mírný
const MIRA=.25,MIRA1=.2,HOUF=7;
function osad(){const G=C.G;C.dom.obnov();G.spi=[];G.skup=[];G.akt=[];G.plU=null;if(!jede())return;const p=P();if(p.houfy)return osadPlan(p);const pod=new Map;for(const g of p.skup)pod.set(g.m,(pod.get(g.m)||0)+g.pod);
 const L=[];for(const g of p.skup)L.push({...g,q:g.pod/(pod.get(g.m)||1)});
 // zóny s větším počtem se rozdělí na víc houfů na volných místech, aby se souboj přeléval prostorem
 // hluboko by jich bylo přes tři sta: počet na patře má strop, sílu dožene výdrž a rány
 const CELK=G.mist.reduce((a,m)=>{if(!['boj','straz'].includes(m.typ))return a;const vi=tlak_(G.patro*6+min(4,m.dal));return a+(27+11.5*vi)*MIRA*(m.typ=='straz'?1:min(1.5,pod.get(m)||0))},0),STR=min(1,165/(CELK||1));
 for(const m of G.mist){if(!['boj','straz'].includes(m.typ))continue;const vi=tlak_(G.patro*6+min(4,m.dal)),k=STR*(G.prvni==1?MIRA1:MIRA)*(m.typ=='straz'?1:min(1.5,pod.get(m)||0));m.zm=null;m.uk=null;m.vi0=vi;m.b={H:(27+11*vi+.1*vi*vi)*G.ob.n*G.mn.n*k,T:(5+3.7*vi)*G.ob.n*k*(m.dal<2?.65:1)};if(m.typ=='straz'&&!pod.get(m))L.push({m,x:m.x,z:m.z,rez:'stoji',r:5,pod:1,q:1});
  const Z=L.filter(g=>g.m==m);let n=round(m.b.H/HOUF)-Z.length;while(n-->0&&Z.length<4){const a=daleko(m,Z,11);if(!a)break;const g={m,x:a[0],z:a[1],rez:los(['stoji','spi','stoji']),r:3.6,pod:1,q:1};Z.push(g);L.push(g)}const s=Z.reduce((a,g)=>a+g.q,0);for(const g of Z)g.q/=s}
 // vůdci: dva houfy dál od vchodu, v prvním běhu jen jeden
 const V=mich(L.filter(g=>g.m.dal>1&&g.m.typ!='straz')).slice(0,G.prvni==1?1:G.patro%3?3:2);
 L.forEach((g,i)=>{const m=g.m,sk={id:i,m,x:g.x,z:g.z,rez:g.rez,cesta:g.cesta,l:[],st:'klid',ci:0,a:0,vud:V.includes(g)?1:0};let H=m.b.H*g.q,T=m.b.T*g.q;const prv=G.prvni==1&&m.dal<2,hor=prv?{drobek:1}:m.tm.h,tez=prv?{kostra:1}:m.tm.t;
  const dej=(k,o={})=>{const a=bod(g.x,g.z,g.r,m)||bod(g.x,g.z,g.r+5,m);if(!a)return;const vi_=G.vi;G.vi=m.vi0;const e=C.nepr(k,a[0],a[1],0,o);G.vi=vi_;G.foes.pop();Object.assign(e,{zon:m.id,sk:i,dx:a[0]-g.x,dz:a[1]-g.z,hx:a[0],hz:a[1],sn:0,sn0:1,st:'jde',t:9,vi0:m.vi0,kl:1});
   if(g.rez=='modli'&&g.k)e.a=atan2(g.k[0]-e.x,g.k[1]-e.z);else e.a=R()*6.283;if(g.rez=='spi'&&!o.elit&&(e.mala||['kostra','strel','novic','plavec'].includes(k))&&!['netopyr','lebka'].includes(k)){e.sn=.42+R()*.2;e.pul=0}sk.l.push(e);G.spi.push(e);return e};
  if(m.typ=='straz'&&!m.stz){m.stz=1;const e=dej(vaha(tez),{elit:1,straz:1});if(e)e.hp=e.max*=1.3;T-=3}else if(sk.vud){const k=vaha(tez);dej(k,{elit:1,vud:1});T-=E[k].c*1.5}
  while(H>=.8){const k=vaha(hor);H-=E[k].c;dej(k)}let n=0;while(T>1&&n<5){/* jeden zvoník na zónu, jejich vlny se překrývají */const tz=m.zvn&&Object.keys(tez).length>1?Object.fromEntries(Object.entries(tez).filter(([k])=>k!='zvonik')):tez,k=vaha(tz),c=E[k].c;if(k=='zvonik')m.zvn=1;if(c>T*1.7&&(n||sk.vud||m.stz))break;T-=c;n++;dej(k)}G.skup.push(sk)});
 odmeny();UKOLY[p.jm]?.osad?.(G);vytlac();
 for(const m of G.mist)if(m.typ=='boss'&&(p.zvonice||p.kostel||p.ostrov))odkryjPlan(S,dlazd(m),m.x,m.z)}
// houfy rozepsané generátorem (pravidlaPatra.js): kdo a kde je dané, tady vstoupí do hry
function osadPlan(p){const G=C.G;for(const m of G.mist)if(['boj','straz'].includes(m.typ)){m.zm=null;m.uk=null;m.vi0=tlak_(G.patro*6+min(4,m.dal));m.b={}}
 p.houfy.forEach((g,i)=>{const m=g.m,sk={id:i,m,x:g.x,z:g.z,rez:g.rez,cesta:g.cesta,l:[],st:'klid',ci:0,a:0,vud:g.vud?1:0},prv=G.prvni==1&&m.dal<3,dej=(k,o={},q)=>{/* střet má místa daná (g.mi), houf si je hledá */const a=q||bod(g.x,g.z,g.r,m)||bod(g.x,g.z,g.r+5,m);if(!a)return;const vi_=G.vi;G.vi=m.vi0;const e=C.nepr(k,a[0],a[1],0,o);G.vi=vi_;G.foes.pop();Object.assign(e,{zon:m.id,sk:i,dx:a[0]-g.x,dz:a[1]-g.z,hx:a[0],hz:a[1],sn:0,sn0:1,st:'jde',t:9,vi0:m.vi0,kl:1});
   if(g.rez=='modli'&&g.k)e.a=atan2(g.k[0]-e.x,g.k[1]-e.z);else e.a=g.a??R()*6.283;if(g.rez=='spi'&&!o.elit&&(e.mala||['kostra','strel','novic','plavec'].includes(k))&&!['netopyr','lebka'].includes(k)){e.sn=.42+R()*.2;e.pul=0}sk.l.push(e);G.spi.push(e);return e};if(g.str!=null)sk.str=g.str;
  // v prvním běhu jsou místa u vchodu jen z plazivců
  g.dr.forEach((k,j)=>{const el=k.endsWith('*');if(el)k=k.slice(0,-1);dej(prv&&!E[k].mala?'drobek':k,el&&G.prvni!=1?{elit:1,vud:1}:{},g.mi?.[j])});if(g.straz){const e=dej(vaha(g.tez),{elit:1,straz:1},g.miS);if(e)e.hp=e.max*=1.3}else if(g.vud&&!(G.prvni==1&&m.dal<3))dej(vaha(g.tez),{elit:1,vud:1});else if(g.vud)sk.vud=1;G.skup.push(sk)});
 odmeny();UKOLY[p.jm]?.osad?.(G);C.stt?.osad();vytlac();for(const m of G.mist)if(m.typ=='boss')odkryjPlan(S,dlazd(m),m.x,m.z)}
// volná dlaždice, kam se dojde od vchodu (mřížka po metru z plan.js)
const volna=(x,z,r=1.5)=>S.dl(x/TS|0,z/TS|0)==1&&P().V?.[(z|0)*184+(x|0)]&&!S.blizko(x,z).some(o=>!o.plo&&hypot(o.x-x,o.z-z)<o.r+r);
function daleko(m,Z,l){const k=dlazd(m);let b=null,q=l;for(let i=0;i<50;i++){const c=los(k),x=c%92*TS+1,z=(c/92|0)*TS+1;if(!volna(x,z,2.2))continue;const d=min(...Z.map(g=>hypot(g.x-x,g.z-z)),60);if(d>q){q=d;b=[x,z]}}return b}
// ---------- odměny rozložené po patře ----------
function odmeny(){const G=C.G,p=P(),b=(typ,m,x,z,o={})=>{const q={typ,x,z,p:0,m,...o};G.body.push(q);return q},s=G.patro+'.p',blizko=(m,x,z)=>{for(let i=0;i<60;i++){const a=i*2.4,l=i*.22,X=x+sin(a)*l,Z=z+cos(a)*l;if(volna(X,Z,1.3)&&S.mist(X,Z)==m.id&&!G.body.some(q=>hypot(q.x-X,q.z-Z)<3.5))return[X,Z]}return[x,z]};
 for(const m of G.mist)if(m.typ=='boj'&&m.hlavni){const[x,z]=m.odX!=null?[m.odX,m.odZ]:blizko(m,m.x,m.z);b('odmena',m,x,z,{odm:m.odm,s:s+m.id})}
 if(p.veci){for(const v of p.veci){if(v.typ=='studna')S.rek({id:0},v.x,v.z,'fontana');else if(v.typ=='oltar'&&!(v.obet&&p.stav.some(q=>q.n=='oltar_goticky'&&hypot(q.x-v.x,q.z-v.z)<4)))S.rek({id:0},v.x,v.z,'oltar');b(v.typ,v.m,v.x,v.z,{f:R()*6,...(v.obet?{u:'obet'}:{})})}S.ob=[...S.ob];return}
 // odbočky: nejdál od cest a od sebe
 const mi=[],C_=G.mist.filter(m=>['boj','straz'].includes(m.typ)&&m.dal>0),vyb=()=>{let w=null,q=-1;for(let i=0;i<70;i++){const m=los(C_),k=los(m.dk||(m.dk=dlazd(m))),x=k%92*TS+1,z=(k/92|0)*TS+1;if(!volna(x,z)||p.holo.has(k))continue;let d=min(9,S._vz?.(x,z)??9);for(const a of mi)d=min(d,hypot(a[0]-x,a[1]-z)/3.2);for(const a of G.body)d=min(d,hypot(a.x-x,a.z-z)/2);for(let u=1;u<5;u++)for(const[e,f]of[[u,0],[-u,0],[0,u],[0,-u]])if(p.holo.has(k+e+f*92))d=min(d,2+u);if(d>q){q=d;w=[x,z,m]}}if(w)mi.push(w);return w};
 for(const typ of['truhla','studna','truhla','oltar','truhla','truhla']){const w=vyb();if(!w)continue;const[x,z,m]=w;if(typ=='studna')S.rek({id:0},x,z,'fontana');else if(typ=='oltar')S.rek({id:0},x,z,'oltar');b(typ,m,x,z,{f:R()*6})}for(const m of C_)delete m.dk;S.ob=[...S.ob]}
// po načtení uložené hry: pobité houfy zůstanou pobité a úkol ve stejném stavu
function obnov(){const G=C.G;if(!jede())return;for(const g of G.skup)if(g.m.stav=='hotovo'||(g.m.pob||'').split(',').includes(''+g.id)){g.st='hotovo';g.l=[]}const z=new Set(G.skup.flatMap(g=>g.l));G.spi=G.spi.filter(e=>z.has(e));const u=UKOLY[P().jm];if(G.plU)u?.obnov?.(G);C.stt?.obnov();for(const m of G.mist)if(m.vid||m.svit){m.svit=0;rozsvit(m,m.x,m.z)}}
const dlazd=m=>{const k=[];for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++)if(S.rm[S.i(x,y)]==m.id)k.push(S.i(x,y));return k};
// ---------- odkrývání ----------
// zóna se rozsvítí, když je hrdina pěšky na dohled jejího okraje; přes nízký plot je vidět i vedlejší
let tS=0;function svit(dw){if((tS-=dw)>0)return;tS=.2;const G=C.G,h=G.h,Pp=S._p;if(!Pp)return;const bl=new Map;for(let y=-9;y<=9;y++)for(let x=-12;x<=12;x++){const X=(h.x/TS|0)+x,Y=(h.z/TS|0)+y;if(X<0||Y<0||X>91||Y>65)continue;const k=S.i(X,Y),i=S.rm[k];if(i<0)continue;const d=Pp[k],l=hypot(x,y*1.15);if(d>=0&&d<11||l<10)bl.set(i,min(bl.get(i)??99,d>=0?d:99,l<10?l+(d>=0?0:3):99))}
 for(const[i,d]of bl){const m=G.mist[i];if(!m||m.svit||d>11)continue;if(m.typ=='tajna'&&!m.zn)continue;if(m.typ=='boss'&&!P().ostrov&&S.brany.some(g=>g.m==m&&g.zam))continue;rozsvit(m,h.x,h.z)}}
function rozsvit(m,x,z){m.svit=1;m.zn=1;const k=dlazd(m);S.odk=null;S.odkryj(k,0,0,0,0);odkryjPlan(S,k,x,z);C.ui.mapaK?.()}
// ---------- spící a hlídky ----------
const okno=()=>32;
function zij(dw){const G=C.G,h=G.h;for(const g of G.skup){if(g.st!='klid'||!g.l.length||VLASTNI.has(g.rez))continue;const d0=hypot(g.x-h.x,g.z-h.z);if(d0>okno()+10&&!g.cesta)continue;if(d0>70)continue;
  if(g.cesta&&!g.stoj){const c=g.cesta[g.ci%g.cesta.length],a=atan2(c[0]-g.x,c[1]-g.z),l=hypot(c[0]-g.x,c[1]-g.z);if(l<.5){g.ci++;g.stoj=1.5+R()*2.5}else{g.x+=sin(a)*1.35*dw;g.z+=cos(a)*1.35*dw;g.a+=uh(a-g.a)*min(1,dw*2)}}else if(g.stoj>0){if((g.stoj-=dw)<=0)g.stoj=0}
  for(const e of g.l){e.f+=dw*13*max(.15,e.run);e.bl-=dw;if(g.cesta){const X=g.x+e.dx,Z=g.z+e.dz,l=hypot(X-e.x,Z-e.z),b=atan2(X-e.x,Z-e.z),v=min(2.2,l*1.6);if(l>.25&&!g.stoj||l>1.2){e.x+=sin(b)*v*dw;e.z+=cos(b)*v*dw;e.vx=sin(b)*v;e.vz=cos(b)*v;e.a+=uh(b-e.a)*min(1,dw*5);e.run+=(min(.7,v/2)-e.run)*min(1,dw*6);S.srazka(e,min(.95,e.r*1.3),0,1)}else{e.vx=e.vz=0;e.run*=1-min(1,dw*6)}}else{e.run=0;e.vx=e.vz=0;if(!(e.sn>0)&&g.rez=='stoji'&&(e.ot=(e.ot??R()*5)-dw)<0){e.ot=2+R()*5;e.ca=e.a+(R()-.5)*1.8}if(e.ca!=null)e.a+=uh(e.ca-e.a)*min(1,dw*2)}}
  if(G.stav!='hra'||G.h.skryt>0)continue;
  // kdo si hrdiny všimne, vzbudí celou skupinu
  for(const e of g.l){const dx=e.x-h.x,dz=e.z-h.z,d=hypot(dx,dz),spi=e.sn>0;if(d>11)continue;const ce=!spi&&abs_(uh(atan2(-dx,-dz)-e.a))<1.2,dos=spi?3.6:g.rez=='modli'?4.6:ce?8.5:5.5;if(d<dos&&(d<3||S.vidi(e.x,e.z,h.x,h.z))){vzbud(g);break}}}}
const abs_=Math.abs;
// hluk: výstřely, výbuchy a zvon budí i za rohem
function hluk(x,z,r){const G=C.G;if(!jede()||!G.skup)return;for(const g of G.skup)if(g.st=='klid'&&!C.stt?.hluchy(g)&&g.l.some(e=>hypot(e.x-x,e.z-z)<r*(e.sn>0?.75:1)))vzbud(g)}
let nab=0,wId=null;function usi(){const G=C.G,h=G.h,w=C.zb();if(w!==wId||w.nab>nab){wId=w;nab=w.nab}else if(w.nab<nab){nab=w.nab;hluk(h.x,h.z,7)}
 for(const b of G.moje)for(const e of G.spi)if(abs_(e.x-b.x)<1.4&&abs_(e.z-b.z)<1.4&&hypot(e.x-b.x,e.z-b.z)<e.r+.55){vzbud(G.skup[e.sk]);break}}
function vzbud(g){const G=C.G;if(!g||g.st!='klid'||!g.l.length||uzavreno())return;g.st='bdi';const m=g.m;if(!C.sim){ruch('nap',g.l[0]);C.fx({k:'lesk',e:g.l[0],t:.3,m:.3,c:'#ffe9b8'})}
 for(const e of g.l){const q=mira('hp',G.vi)/mira('hp',e.vi0);if(q>1.02){e.hp*=q;e.max*=q;e.vi0=G.vi}e.t=.35+R()*.7;e.st='jde';e.ca=null;e.vzb=1;if(e.straz&&!e.os)KB().zapisOs(e);if(e.sn>0){e.sn0=1;e.sn=.3+R()*.35}e.a=e.sn>0?e.a:atan2(G.h.x-e.x,G.h.z-e.z);e.wx=e.wz=0;G.foes.push(e)}
 const s=new Set(g.l);G.spi=G.spi.filter(e=>!s.has(e));if(!G.akt.includes(m))zacni(m);C.stt?.vzbuzen(g);if(!C.sim&&g.l.length)hluk(g.l[0].x,g.l[0].z,3.5)}
const uzavreno=()=>{const G=C.G;return!!G.boj&&!G.boj.kon&&!G.boj.pl};
// ---------- otevřený souboj ----------
function zacni(m){const G=C.G,h=G.h,prv=!G.boj||G.boj.kon;if(m.stav=='hotovo')m.znovu=1;/* něco vylezlo na už vyčištěném místě */m.stav='boj';G.akt.push(m);m.klT=0;
 if(prv){G.mb=m;G.zmena=G.pristi||null;G.pristi=null;slozMn(G);G.V={n:m.n,boss:false,h:m.tm.h,tt:m.tm.t,t:0,ko:0,d:30};G.boj={zas:0,pl:1};G.konV=0;zvuk.klid=false;zvuk.hraje=true;zvuk.tempo=1+min(.14,tlak_(G.vi)*.008);h.inv=max(h.inv,.25);G.ukol=null;C.Q.boj();C.ui.hud(G)}}
const zivi=m=>C.G.foes.filter(e=>!e.dead&&!e.klam&&e.k!='lihen'&&(e.zon??C.G.mb?.id)==m.id);
// houf, kterému hrdina utekl, se vrátí na své místo
function uspi(m){C.stt?.predUspi(m);const G=C.G,l=zivi(m),s=new Set(l);G.foes=G.foes.filter(e=>!s.has(e));const sk=G.skup.filter(g=>g.m==m);for(const e of l){const g=sk.find(g=>g.id==e.sk);if(!g)continue;e.vzb=0;Object.assign(e,{x:e.hx,z:e.hz,hp:e.max,st:'jde',t:9,sn:0,vx:0,vz:0,kx:0,kz:0,wx:0,wz:0,run:0,y:0,oh:0,mr:0,mo:0,zm:0,stit:0});if(!G.spi.includes(e))G.spi.push(e)}
 for(const g of sk){if(g.st!='bdi')continue;g.l=g.l.filter(e=>!e.dead&&s.has(e));g.st=g.l.length?'klid':'bdi';if(g.cesta){g.x=g.cesta[0][0];g.z=g.cesta[0][1];for(const e of g.l){e.x=g.x+e.dx;e.z=g.z+e.dz}}}
 G.kul=G.kul.filter(k=>!s.has(k.od));m.stav='nova';C.stt?.uspan(m);G.akt=G.akt.filter(q=>q!=m);if(G.mb==m)G.mb=G.akt[0]||m}
// pobitý houf: vůdce nechá odměnu, kde padl; první houf prvního patra druhou zbraň
function pobit(g){const G=C.G,m=g.m,x=g.px??g.x,z=g.pz??g.z;g.st='hotovo';m.pob=(m.pob?m.pob+',':'')+g.id;const b=KB().polozky(G.mist[max(0,S.mist(x,z))]),s=G.patro+'.h'+g.id;/* odměna patří místu, kde vůdce padl, ne kde stál */if(!G.patro&&!G.zbrP){G.zbrP=1;b('odmena',{odm:'zbran',x,z,s})}C.stt?.konec(g);if(g.vud)b('odmena',{odm:g.odS||(G.patro?los(['posila','duse','bod']):los(['posila','bod'])),x,z,s:s+'v'});if(g.stz){/* u hlídané rakve leží relikvie na očích od začátku */if(g.str==null)b('odmena',{odm:'relikvie',x,z,s:s+'s'});if(G.mist.some(q=>q.typ=='poklad'))b('odmena',{odm:'klic',x:x-2.6,z})}
 C.lec(round(G.h.mhp*(g.str!=null?.07:.05)*G.mn.klid));UKOLY[P().jm]?.houf?.(G,g);C.ui.mapaK?.()}
function hotovoZ(m){const G=C.G;m.stav='hotovo';if(m.znovu)return;G.mistC=(G.mistC||0)+1;C.obch.vynos();
 G.vyc++;/* mrtví se budí až za úplným vyčištěním, zón je víc než bývalo síní; se střety je jich míň, ale delších */G.bud=max(0,min(2,G.vyc-(P().strety?5:7)));G.vi=min(G.vi+1,G.patro*6+5);C.lec(round(G.h.mhp*.12*G.mn.klid));UKOLY[P().jm]?.zona?.(G,m);C.ui.mapaK?.();C.ui.hud(G)}
function konec(){const G=C.G;G.boj.kon=1;G.konV=.25;G.ukol=null;for(const c of G.minc)c.sber=1;C.Q.konec(!G.boj.zas);for(const e of G.foes)e.dead=1;G.foes=[];G.kul=[];G.vlny=[];G.cary=[];G.lah=[];G.pap=[];G.pruhy=[];G.zle=[];G.site=[];zvuk.klid=true;zvuk.tempo=1;C.vln.zenKonec()}
// jeden krok otevřeného souboje; vrací pravdu, když se o něj postaral
function souboj(dw){const G=C.G,h=G.h;if(!jede()||!G.boj?.pl||G.boj.kon)return false;
 for(const m of[...G.akt]){const l=zivi(m);let d=99,pm=1e9;for(const e of l){d=min(d,hypot(e.x-h.x,e.z-h.z));const q=S._p?.[(e.z/2|0)*92+(e.x/2|0)];if(q>=0)pm=min(pm,q)}if(G.mist[S.mist(h.x,h.z)]==m&&d<32)d=0;/* kdo jde k hrdinovi oklikou (kolem propasti, za zeď), vzdušnou čarou se nejdřív vzdálí; dokud se mu cesta krátí, zpátky domů se nevrací */if(l.length&&d>25){if(pm<(m.klP??1e9)-.5){m.klP=pm;m.klT=0}else m.klT=(m.klT||0)+dw}else{m.klT=0;m.klP=pm}if(m.klT>2.5&&G.stav=='hra'){uspi(m);continue}
  for(const g of G.skup)if(g.m==m&&g.st=='bdi'){const q=l.find(e=>e.sk==g.id&&(e.elit||1));if(q){const v=l.find(e=>e.sk==g.id&&e.elit)||q;g.px=v.x;g.pz=v.z;g.stz=g.l.some(e=>e.straz)?1:0}else if(!C.stt?.drzi(m))pobit(g)}
  if(!l.length&&!C.stt?.drzi(m)){G.akt=G.akt.filter(q=>q!=m);if(G.skup.some(g=>g.m==m&&g.st!='hotovo'))m.stav='nova';else hotovoZ(m);if(G.mb==m&&G.akt.length)G.mb=G.akt[0]}}
 if(!G.akt.length)konec();return true}
// ---------- krok patra ----------
function krok(dw){const G=C.G,h=G.h;if(!jede())return;svit(dw);zij(dw);usi();C.stt?.krok(dw);
 // Splněný úkol otevírá bránu se zpožděním. Kdo mezitím odejde na vedlejší patro nebo uloží běh, o něj přijde, proto se brána otevře i tady.
 if(G.plU&&G.plU.n>=G.plU.c&&S.brany.some(g=>g.m.typ=='boss'&&g.zam)){if((G.plO=(G.plO||0)+dw)>4){G.plO=0;UKOLY[P().jm]?.obnov?.(G);otevri()}}else G.plO=0;
 const m=G.mist[S.mist(h.x,h.z)];
 if(m&&m!=G.m&&!uzavreno()){for(const b of G.body)if(b.uz&&b.m==m)b.uz=1;G.m=m;if(!m.vid){m.vid=m.zn=1;if(!m.svit)rozsvit(m,h.x,h.z);if(m.mn&&m!=G.mist[0]&&!(G.boj&&!G.boj.kon))C.ui.nadpis(m.mn)}for(const q of m.dv)if(!q.tajna)(q.a==m?q.b:q.a).zn=1;C.ui.mapaK?.()}
 // síň bosse se zavře, až je hrdina dál od brány
 if(m&&m.stav=='nova'&&m.typ=='boss'&&!uzavreno()&&S.brany.every(g=>g.m!=m||hypot(g.x-h.x,g.z-h.z)>(C.rz.odBrany(G.bossK)||4.2))){for(const q of[...G.akt])uspi(q);if(G.boj)konec();G.boj=null;KB().zacniBoj(m)}
 // kdo porazil bosse, nesmí zůstat zavřený, i kdyby se k němu dostal jinudy
 for(const g of S.brany)if(g.zam&&g.m.typ=='boss'&&g.m.stav=='hotovo'){g.zam=0;KB().zav(g,0);if(P().ostrov)most();ruch('mriz');C.ui.mapaK?.()}
 for(const g of S.brany)if(g.zkratka&&g.zam){const d=hypot(g.x-h.x,g.z-h.z);if(d<3){if(m==g.zkratka){g.zam=0;KB().zav(g,0);ruch('mriz');C.ui.vzal('Shortcut open')}else if(!(G.plT>G.t)){G.plT=G.t+4;C.ui.vzal('Barred from the other side')}}}
 UKOLY[P().jm]?.krok?.(G,dw)}
// ---------- úkoly pater ----------
const ctyri=n=>CISLA[n]||n;
const UKOLY={
// Krypty: tři hrobní zvonky, hrobka odpoví a otevře se
krypty:{osad(G){G.plU={n:0,c:3,z:P().zvonky.map(()=>0)}},obnov(G){const z=P().zvonky;G.plU.z.forEach((v,i)=>z[i].hot=v)},
 krok(G){const p=P(),U=G.plU;p.zvonky.forEach((v,i)=>{if(v.cd>13.5&&!v.hot){v.hot=1;U.z[i]=1;U.n++;hluk(v.x,v.z,20);const n=U.n;G.casy.push({t:1.1,f:()=>{p.zvonice.t=C.cas0;ruch('zvon');G.casy.push({t:.5,f:()=>ruch('zvon')});C.otres(n==3?1.3:.7);C.ui.vzal(n==3?'The mausoleum is open':`The tomb answers. ${n==1?'Two bells':'One bell'} left`,true);if(n==3)otevri()}});C.ui.hud(G)}})},
 text:G=>`${G.plU.n} of 3 grave bells rung`,ik:'ep_zvonik',proc:G=>`Sealed. ${3-G.plU.n==1?'One grave bell is':ctyri(3-G.plU.n)[0].toUpperCase()+ctyri(3-G.plU.n).slice(1)+' grave bells are'} still silent`,
 cile:G=>P().zvonky.filter(v=>!v.hot).map(v=>({x:v.x,z:v.z,ik:'ep_zvonik',sek:1,m:G.mist[v.zona]}))},
// Utopená ves: kliku od stavidla mají ve škole, u mlýna se jí zvedne stavidlo a voda opadne
ves:{osad(G){G.plU={n:0,c:2};const p=P(),s=p.stav_;G.body.push({typ:'zvl',n:'The Sluice',t:'The wheel is here. Its handle is not.',c:'#8fd8c0',x:s[0],z:s[1]+1.4,m:misto_(s[0],s[1]+1.4),p:0,ukol:1,f:b=>{const U=G.plU;if(U.n>1)return;if(!U.n){ruch('prazdno');C.ui.vzal('The handle is missing');return}U.n=2;b.pryc=1;p.sucho=1;ruch('voda');ruch('kamen');C.otres(1);C.ui.vzal('The water is falling',true);G.casy.push({t:1.6,f:()=>{otevri();C.ui.vzal('The church doors give way')}});C.ui.hud(G)}});klika(G)},
 obnov(G){if(G.plU.n)G.body=G.body.filter(b=>!b.klika);if(G.plU.n>1){P().sucho=1;G.body=G.body.filter(b=>!b.ukol)}},krok(G){for(const b of G.body)if(b.ukol&&b.uz&&hypot(b.x-G.h.x,b.z-G.h.z)>4){b.uz=0;b.p=0}},
 text:G=>G.plU.n?'Raise the sluice at the mill':'Find the sluice handle',ik:'m_studna',proc:()=>'The water holds the doors shut',cile:G=>{const p=P(),U=G.plU,q=G.body.find(b=>b.klika);return U.n?[{x:p.stav_[0],z:p.stav_[1]+1.4,ik:'m_studna',m:misto_(...p.stav_)}]:q?[{x:q.x,z:q.z,ik:'klic',m:q.m}]:[{x:p.skola.x,z:p.skola.z,ik:'hvezda',m:p.skola}]}},
// Solný důl: vozík s prachem jede po kolejích, jen když je hrdina u něj; u zátky vybuchne
sul:{osad(G){G.plU={n:0,c:2,d:0}},obnov(G){const v=P().vz;v.d=G.plU.d;poloha(v)},
 krok(G,dw){const p=P(),v=p.vz,U=G.plU,h=G.h;v.jede=0;if(U.n>1)return;if(U.n==1){if((v.t-=dw)<=0){U.n=2;C.vybuch(v.x,v.z,6.5,60,{});C.vybuch(...p.zatka,5,60,{});C.otres(1.6);hluk(v.x,v.z,26);C.ui.vzal('The Blind Hall is open',true);otevri();C.ui.hud(G)}else if(!C.sim&&((v.js=(v.js||0)-dw)<=0)){v.js=.06;C.jiskry(v.x,1.7,v.z,3,'#ffe0b0',6)}return}
  const d=hypot(v.x-h.x,v.z-h.z);if(d<4.2&&!(G.boj&&!G.boj.kon&&G.foes.some(e=>hypot(e.x-v.x,e.z-v.z)<4))){v.jede=1;v.d=U.d=min(p.delka,v.d+3.1*dw);poloha(v);if((v.z_=(v.z_||0)-dw)<=0){v.z_=1.1;ruch('kamen',v);hluk(v.x,v.z,7)}if(d<1.3){const a=atan2(h.x-v.x,h.z-v.z);h.x+=sin(a)*(1.3-d);h.z+=cos(a)*(1.3-d)}if(v.d>=p.delka-.1){U.n=1;v.t=3.2;ruch('zapal');C.ui.vzal('The fuse is lit. Stand back',true);C.ui.hud(G)}}},
 text:G=>G.plU.n?'Stand back from the cart':G.plU.d?'Stay by the powder cart':'Bring the powder cart to the salt plug',ik:'m_ukol',proc:()=>'A plug of salt. It needs powder',cile:G=>G.plU.n?[]:[{x:P().vz.x,z:P().vz.z,ik:'m_ukol',m:misto_(P().vz.x,P().vz.z),vzdy:G.plU.d>0}]},
// Huť: pustit kov z pece, počkat na srdce zvonu a donést ho na dvůr
hut:{osad(G){G.plU={n:0,c:4};const p=P(),q=p.vypust,z=p.zvon;G.body.push({typ:'zvl',ukol:1,n:'The Tap',t:'One pull and the furnace empties itself.',c:'#ffb070',x:q[0],z:q[1],m:misto_(...q),p:0,bot:1,f:b=>{const U=G.plU;if(U.n)return;U.n=1;b.pryc=1;p.tuh=5;ruch('kamen');C.otres(1);for(const e of G.foes)if(!e.boss&&S.dl(e.x/2|0,e.z/2|0)==3)C.zran(e,30,0,0,{past:1});C.ui.vzal('The metal is running to the moulds',true);C.ui.hud(G)}},
   {typ:'zvl',ukol:1,zv:1,n:'The Great Bell',t:'It has no clapper. Nobody in the parish has heard it.',c:'#ffd08a',x:z[0],z:z[1],m:misto_(...z),p:0,f:b=>{const U=G.plU;if(U.n>3)return;if(U.n<3){ruch('prazdno');C.ui.vzal('The bell has no clapper');return}U.n=4;b.pryc=1;G.nese=0;ruch('zvon');G.casy.push({t:.7,f:()=>ruch('zvon')},{t:1.4,f:()=>ruch('zvon')});C.otres(1.6);hluk(z[0],z[1],30);C.fx({k:'kruh',x:z[0],z:z[1],r0:2,r1:22,t:1.1,m:1.1,c:'#ffe9b8'});C.ui.vzal('The pit has heard the bell',true);otevri();C.ui.hud(G)}})},
 obnov(G){const U=G.plU;G.body=G.body.filter(b=>!b.ukol||(b.zv?U.n<4:!U.n));if(U.n==1)P().tuh=1;if(U.n==2)srdce(G)},
 krok(G,dw){const p=P(),U=G.plU;if(U.n==1&&(p.tuh-=dw)<=0){U.n=2;ruch('cink');srdce(G);C.ui.vzal('The clapper has set',true);C.ui.hud(G);C.ui.mapaK?.()}for(const b of G.body)if(b.ukol&&b.uz&&hypot(b.x-G.h.x,b.z-G.h.z)>4){b.uz=0;b.p=0}},
 text:G=>['Open the furnace tap','The metal is setting','Take the clapper from the mould','Carry the clapper to the great bell'][G.plU.n],ik:'ep_zvonik',proc:()=>'The pit opens to one bell only',cile:G=>{const p=P(),n=G.plU.n,q=n==0?p.vypust:n<3?[p.srdce[0],p.srdce[1]-2.4]:p.zvon;return[{x:q[0],z:q[1],ik:n==3?'ep_zvonik':'m_ukol',m:misto_(...q)}]}},
// Katakomby: tři rumpály spustí most na ostrov uprostřed šachty
kat:{osad(G){G.plU={n:0,c:3,z:[0,0,0]};P().rumpaly.forEach((q,i)=>G.body.push({typ:'zvl',ukol:1,i,n:'The Winch',t:'The chain goes out over the shaft.',c:'#ffd08a',x:q[0],z:q[1],m:misto_(...q),p:0,bot:1,f:b=>{const U=G.plU;if(U.z[i])return;U.z[i]=1;U.n++;b.pryc=1;ruch('mriz');G.casy.push({t:.6,f:()=>ruch('mriz')});C.otres(.8);hluk(q[0],q[1],16);if(U.n<3)C.ui.vzal(U.n==1?'Part of the bridge is down. Two winches left':'One winch left',true);else{C.ui.vzal('The bridge is down',true);G.casy.push({t:1.8,f:()=>{most();otevri();ruch('kamen');C.otres(1.2)}})}C.ui.hud(G);C.ui.mapaK?.()}}))},
 obnov(G){const U=G.plU;G.body=G.body.filter(b=>!b.ukol||!U.z[b.i]);if(U.n>2)most()},text:G=>`${G.plU.n} of 3 winches released`,ik:'m_ukol',proc:()=>'The bridge is still hanging',cile:G=>P().rumpaly.map((q,i)=>({x:q[0],z:q[1],ik:'m_ukol',m:misto_(...q),i})).filter(q=>!G.plU.z[q.i])},
// Katedrála: zhasnout čtyři zastavení, s každým potemní jeho křídlo
chr:{osad(G){G.plU={n:0,c:4,z:[0,0,0,0]};P().zast.forEach((q,i)=>G.body.push({typ:'zvl',ukol:1,i,n:'A Station of the Cross',t:'These candles have never been allowed to go out.',c:'#ffe0a0',x:q[0],z:q[1],m:misto_(...q),p:0,bot:1,f:b=>{const U=G.plU,p=P();if(U.z[i])return;U.z[i]=1;U.n++;p.zhas[i]=1;b.pryc=1;ruch('duh');C.kour?.(q[0],1.2,q[1]-1.2,10,.6,['#8a8890','#5a5860'],2);hluk(q[0],q[1],12);if(U.n<4)C.ui.vzal(`The candles go out. ${['','Three stations','Two stations','One station'][U.n]} left`,true);else{C.ui.vzal('The high altar is open',true);ruch('zvon');otevri()}C.ui.hud(G);C.ui.mapaK?.()}}))},
 obnov(G){const U=G.plU;U.z.forEach((v,i)=>P().zhas[i]=v);G.body=G.body.filter(b=>!b.ukol||!U.z[b.i])},text:G=>`${G.plU.n} of 4 stations put out`,ik:'svice',proc:()=>'The screen stays shut while the stations burn',cile:G=>P().zast.map((q,i)=>({x:q[0],z:q[1],ik:'svice',m:misto_(...q),i})).filter(q=>!G.plU.z[q.i])}};
// díly mostu dosedly: z propasti je podlaha
function most(){for(const k of P().most.k){S.t[k]=1;S.data[k*4]=1}S.mapT.needsUpdate=true}
function srdce(G){const q=P().srdce;G.body.push({typ:'zvl',ukol:1,n:'The Clapper',t:'Still warm. It is heavier than it looks.',c:'#ffb070',mod:'hutSrdce',x:q[0],z:q[1]-2.4,m:misto_(q[0],q[1]-2.4),p:0,bot:1,f:b=>{b.pryc=1;G.plU.n=3;ruch('klic');C.ui.vzal('The clapper',true);C.ui.hud(G)}})}
function poloha(v){let s=v.d;const k=P().kol;for(let i=0;i<k.length-1;i++){const[a,b]=k[i],[c,d]=k[i+1],l=hypot(c-a,d-b);if(s<=l||i==k.length-2){const u=min(1,s/(l||1));v.x=a+(c-a)*u;v.z=b+(d-b)*u;v.a=atan2(c-a,d-b);return}s-=l}}
const misto_=(x,z)=>C.G.mist[max(0,S.mist(x,z))];
function klika(G){const p=P(),k=p.klika;G.body.push({typ:'zvl',klika:1,n:'Sluice handle',t:'The children were using it as a bat.',c:'#ffd08a',mod:'vesKlika',x:k[0],z:k[1],m:p.skola,p:0,bot:1,f:b=>{b.pryc=1;G.plU.n=1;ruch('klic');C.ui.vzal('Sluice handle',true);C.ui.hud(G);C.ui.mapaK?.()}})}
// brána k bossovi se otevře sama, jakmile je úkol hotový
function otevri(){const G=C.G;for(const g of S.brany)if(g.m.typ=='boss'&&g.zam){g.zam=0;KB().zav(g,0);ruch('mriz')}C.ui.mapaK?.();G.casy.push({t:3.2,f:()=>C.ui.hlas?.('sal')})}
const U_=()=>jede()?UKOLY[P().jm]:null;
return{osad,obnov,krok,souboj,hotovoZ,zacniZ:m=>{/* sarkofág v síni bosse jde rozbít zvenku: kdo z něj vyleze, patří předpolí, jinak by se síň počítala za vyčištěnou a boss by nikdy nepřišel */if(m.typ=='boss'&&m.stav=='nova'){const q=P().zona0;for(const e of C.G.foes)if(e.zon===m.id)e.zon=q.id;m=q}if(!uzavreno()&&!C.G.akt.includes(m))zacni(m)},jede,hluk,vzbud,uspi,rozsvit,uzavreno,otevri,otevreno:()=>{const G=C.G;return!!G.plU&&G.plU.n>=G.plU.c},text:()=>{const u=U_(),G=C.G;return u&&G.plU&&G.plU.n<G.plU.c?{t:u.text(G),ik:u.ik}:null},proc:()=>U_()?.proc(C.G)||'Sealed',cile:()=>{const u=U_();return u&&C.G.plU&&C.G.plU.n<C.G.plU.c?u.cile(C.G):[]}}}
