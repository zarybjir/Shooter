// Deset druhů prvního patra: co po hráči chtějí a na co doplatí. Jen pravidla a chování, kreslení čte stejný stav jako dřív.
// Každý druh má jeden úkol, který jiný nedává, a jednu slabinu, kterou prozradí tělo:
// plazivec drží za nohy a těžší toho využijí / mine-li skok, leží na zádech      krysy běží v řadě za první / bez první se celá řada převalí
// netopýr nalétává na toho, kdo stojí / výbuch nebo máchnutí lopatou ho srazí    nafouklý nesmí blízko / lopata ho odpálí mezi ostatní
// šermíř trestá přebíjení / po minutém výpadu mu čepel uvázne                    lovec hlídá dálku / šíp trefí i jeho vlastní, přerušený vystřelí naslepo
// pes obchází za záda / trefený ve skoku se svalí                                zvoník budí nepohřbené / rána ho přeruší, jeho smrt je uloží zpátky
// pavouk zavírá cestu sítí a skáče do ní / napřažený ukáže břicho a převrátí se  řezník přitahuje hákem a seká / hák i sekáček berou jeho vlastní, po úderu vězí
// e.odkr = do kdy je otevřený (rány bolí víc a lopata ho omráčí), e.zada = do kdy leží na zádech, e.povl = nápřah, který není útok, e.rozk = do kdy plní povel vůdce.
import{mira,sin,cos,atan2,abs,min,max,hypot,PI,R,uh,cl,D}from'./pomoc.js';import{ruch}from'./zvuk.js';
const POHREBNI=12,NARAMNE=new Set(['lihen','plivac','varhanik','mimik']);
export function druhy(C,{toc,jdi,vol,nap,odd,post,cekej,lah,kul}){
const zivy=e=>!e.dead&&!(e.sn>0)&&!e.klam&&!e.mir&&!e.jam,omr=(e,t)=>{e.st='omr';e.t=max(e.st=='omr'?e.t:0,t);e.povl=0;e.y=0},
 // převrátí na záda: leží, mává nohama a každá rána do něj bolí víc
 naZada=(e,t)=>{e.zada=e.odkr=C.G.t+t;odd(e,t/1.3);e.y=0;if(!C.sim)C.kour(e.x,.15,e.z,4,.45,['#8a8074','#5d564d'],3)},
 otevri=(e,t)=>{e.odkr=C.G.t+t};
// kam hrdina doběhne, než skok dopadne: kdo jen obíhá dokola, toho chytí, kdo změní směr nebo uskočí, toho mine
const pred=e=>{const h=C.G.h;return atan2(h.x+(h.vx||0)*.24-e.x,h.z+(h.vz||0)*.24-e.z)};
let stoji=0,sit=0,nite=[];/* přetržené nitě: [od, kam, zbývá] */
const AI={
// Plazivec: chytí se hrdiny a drží ho. Kdo mu uskočí, tomu se převrátí u nohou.
drobek(e,dt,d,a,c){const G=C.G,h=G.h;
 if(e.st=='drz'){if(C.fp)e.ua=C.yaw+.55*e.sm;const o=C.fp?1.15:.55,x=h.x+sin(e.ua)*o,z=h.z+cos(e.ua)*o;e.vx=e.vz=e.kx=e.kz=0;e.x=x;e.z=z;e.a=e.ua+PI;e.y=.62;e.ua+=dt*.8*e.sm;if(h.sk>0){e.y=0;e.kx=sin(e.ua)*15;e.kz=cos(e.ua)*15;naZada(e,1.1);return}if(!e.zas&&e.t<.55){e.zas=1;C.uder(e)}if(e.t<=0){e.y=0;e.kx=sin(e.ua)*9;e.kz=cos(e.ua)*9;odd(e,.7)}return}
 if(e.st=='jde'){toc(e,c.vi?a:c.sm,dt,9);if(d>1.7){const u=kleste(e,d,c);jdi(e,c.sm+(u||(d>3&&c.vol?.5*sin(e.f*.13+e.n*2):0)),e.v*(u?1.25:1))}else cekej(e,a,d,1.5);if(e.t<0&&d<2.9&&c.hz)nap(e,.55,2.6,false,'kous')}
 else if(e.st=='nap'){toc(e,pred(e),dt,e.t>.16?9:0);if(e.t<=0){e.st='utok';e.t=.24}}
 else{e.wx=sin(e.a)*12;e.wz=cos(e.a)*12;e.y=sin((1-e.t/.24)*PI)*.7;if(d<1.05&&h.sk<=0){if((G.drz||0)<2+(G.vi>7)&&!(e.drT>G.t)){e.drT=G.t+5;G.drz=(G.drz||0)+1;e.st='drz';e.t=1.3;e.zas=0;e.ua=a+PI;ruch('kosti');return}if(!e.zas){e.zas=1;C.uder(e)}}if(e.t<=0){e.y=0;e.zas?odd(e,.45):naZada(e,1.1)}}},
// Krysy: běží v řadě za první. Řada se dá uhnout i prostřelit, bez první se převalí.
krysa(e,dt,d,a,c){const p=e.predK;e.ut2=(e.ut2||0)-dt;
 if(e.st=='jde'){let b=e.ut2>0?a+PI*.75*e.sm:d<6&&c.vol?a+.8*e.sm*min(1,d/5)*max(0,1-e.cek):c.sm+(p?0:kleste(e,d,c)),v=e.v;if(p&&d>2.6&&!(e.ut2>0)){const x=p.x-sin(p.a)*.5-e.x,z=p.z-cos(p.a)*.5-e.z,l=hypot(x,z);if(l<7&&prujezd(e,p.x,p.z)){b=atan2(x,z);v*=l>1.2?1.3:l>.7?1:.6}}e.a+=uh(b-e.a)*min(1,dt*9);jdi(e,e.a,v);if(e.t<0&&d<2.8&&c.hz&&c.vi&&!(e.ut2>0))nap(e,.5,2.6,false,'kous')}
 else if(e.st=='nap'){toc(e,pred(e),dt,e.t>.14?16:0);if(e.t<=0){e.st='utok';e.t=.2}}else{e.wx=sin(e.a)*13.5;e.wz=cos(e.a)*13.5;if(!e.zas&&d<.95){e.zas=1;C.uder(e)}if(e.t<=0){e.sm=p?p.sm:-e.sm;e.ut2=.9;vol(e,.9)}}},
// Netopýr: nutí k pohybu, na stojícího nalétají jeden za druhým z různých stran.
netopyr(e,dt,d,a,c){e.y=1.5+sin(e.f*.35)*.18;if(e.st=='jde'){if(stoji>.7&&d<8)e.t-=dt*1.6;const b=!c.vol?c.sm:d>6?a+.35*e.sm:d<3.2?a+PI*.7*e.sm:a+max(.35,1.5-e.cek*1.1)*e.sm;e.a+=uh(b-e.a)*min(1,dt*5);jdi(e,e.a);if(e.t<0&&d<7&&c.hz)nap(e,.6,6,false,'nalet')}
 else if(e.st=='nap'){toc(e,a,dt,e.t>.2?14:0);if(e.t<=0){e.st='utok';e.t=.5}}else{const h=C.G.h;if(d<3&&h.sek<.16&&h.sek>=0){srazit(e);return}e.wx=sin(e.a)*14.5;e.wz=cos(e.a)*14.5;e.y=1.1;if(!e.zas&&d<.95){e.zas=1;C.uder(e)}if(e.t<=0){e.sm*=-1;vol(e,.95)}}},
nafouk(e,dt,d,a,c){if(e.st=='jde'){toc(e,c.vi?a:c.sm,dt,5);jdi(e,c.sm);if(e.t<0&&d<2.1)nap(e,.95,2.4,false,'puk')}else if(e.st=='nap'){if(e.t<=0){e.sam=1;C.smrt(e,a)}}},
// Šermíř: uskočí první ráně, kryje podporu, na přebíjejícího vyrazí hned. Po minutém výpadu zůstane ohnutý s čepelí v zemi.
kostra(e,dt,d,a,c){const G=C.G;
 if(e.st=='uhyb'){jdi(e,e.ua,14);toc(e,a,dt,16);if(e.t<=0){if(e.rip&&c.zb&&d<6.4&&c.vi){e.rip=0;e.i=1;nap(e,.34,5,R()<.5,'bod')}else vol(e,.35)}return}
 if(e.st=='ustup'){jdi(e,a+PI+.4*e.sm,8.5);toc(e,a,dt,14);if(e.t<=0)vol(e,.9);return}
 if(e.st=='jde'){toc(e,a,dt,14);
  if(d>2.4&&d<13&&!((e.uk||0)>G.t)){let u=0;for(const b of G.moje){const x=e.x-b.x,z=e.z-b.z;if(x>5||x<-5||z>5||z<-5)continue;const v=hypot(b.vx,b.vz)||1,p=(x*b.vx+z*b.vz)/v,q=(x*b.vz-z*b.vx)/v;if(p>0&&p<5&&abs(q)<.8){u=q>0?1:-1;const k=atan2(b.vx,b.vz);e.ua=k+PI/2*u;break}}if(u){e.uk=G.t+2.8+R()*1.2;e.rip=1;e.st='uhyb';e.t=.17;ruch('uskok');C.kour(e.x,.2,e.z,3,.35,'#b8b0a4',3);return}}
  // stojí mezi hrdinou a tím, kdo zdálky kouzlí, léčí nebo zvoní; vyrazí, až na něj přijde řada
  if((e.chT=(e.chT||0)-dt)<=0){e.chT=.5;let q=10;e.chr=null;for(const f of G.foes)if(CHRAN.has(f.k)&&!f.dead&&!(f.sn>0)&&!f.klam){const l=D(f,e);if(l<q){q=l;e.chr=f}}}
  const o=e.rl||e.chT_>1.6?null:e.chr;if(o&&!o.dead&&d>3&&!(c.zb&&e.t<0&&d<7)){e.chT_=(e.chT_||0)+dt;const b=atan2(C.G.h.x-o.x,C.G.h.z-o.z),x=o.x+sin(b)*2-e.x,z=o.z+cos(b)*2-e.z;if(hypot(x,z)>.6)jdi(e,atan2(x,z),e.v*1.1)}
  else{if(!o&&e.chT_>0)e.chT_=max(0,e.chT_-dt*.3);if(d>4)jdi(e,c.sm);else cekej(e,a,d,3.2)}if(G.tahT>G.t-.3)e.t-=dt*2;
  // hrdina přebíjí: okamžik, na který čekal
  const pr=C.zb().pre>.25&&d<7;if(pr){e.t-=dt*2;if(d>4.6)jdi(e,c.sm,e.v*.5)}
  if(e.t<0&&c.zb&&c.vi&&d<5.4){e.i=0;e.n%3==2&&!pr?nap(e,.36,5,false,'klam'):nap(e,.46,5,R()<.45,'bod')}}
 else if(e.st=='nap'){toc(e,a,dt,e.t>.14?12:0);if(e.t<=0){if(e.ut=='klam'){e.sm*=-1;e.ua=a+PI/2*e.sm;e.rip=1;e.st='uhyb';e.t=.18;ruch('uskok')}else{e.st='utok';e.t=.21;ruch('sek')}}}
 else{e.wx=sin(e.a)*19;e.wz=cos(e.a)*19;if(!e.zas&&d<1.45){e.zas=1;if(C.uder(e)=='par')return;e.t=min(e.t,.05)}if(e.t<=0){if(e.zas){e.st='ustup';e.t=.3}else if(G.vi>4&&e.i++<1&&d<5)nap(e,.36,5,R()<.45,'bod');else{odd(e,.85);otevri(e,1.1);ruch('zabod')}}}},
// Lovec: drží odstup, střídá mířený šíp a déšť šípů, který odřízne směr útěku. Šíp letí i přes jeho vlastní, a ty trefí.
strel(e,dt,d,a,c){const h=C.G.h;if(e.st=='jde'){toc(e,a,dt);if(d<4.4&&e.n2!=e.n){e.n2=e.n;e.uh=.24;e.ua=a+PI+(R()-.5)}if(e.uh>0){e.uh-=dt;jdi(e,e.ua,15)}else post(e,d,a,c,6.5,11);if(e.t<0&&d<15&&c.da){if(e.n%3==2||C.G.site.some(q=>D(q,h)<q.r))nap(e,.62,0,false,'dest');else if(c.vi&&d<13.5)nap(e,.58,0,true,'sip')}}
 else if(e.st=='nap'){if(e.t>.16||e.ut=='dest')toc(e,a,dt,16);if(e.t<=0){ruch('vyst',e);if(e.ut=='dest'){const v=hypot(h.vx,h.vz),b=v>1.5?atan2(h.vx,h.vz):R()*6.283,n=e.elit?8:5;for(let i=0;i<n;i++)lah('sipy',h.x+sin(b)*(i*1.75)+(R()-.5)*1.2,h.z+cos(b)*(i*1.75)+(R()-.5)*1.2,.62+i*.1,{r:1.05});vol(e,1.5);return}kul('sip',e,e.a,25,{vel:1,t:1.4,zl:1,od2:0});e.kx-=sin(e.a)*5;e.kz-=cos(e.a)*5;if(C.G.vi>4&&!e.dv){e.dv=1;nap(e,.32,0,true,'sip')}else{e.dv=0;e.uh=.2;e.ua=a+PI/2*(e.sm*=-1);vol(e,1.4)}}}},
// Pes: obíhá na stranu, kam se hrdina nedívá, a skáče z boku nebo zezadu. Nejdéle dvě vteřiny, pak skočí odkudkoli.
pes(e,dt,d,a,c){const G=C.G,h=G.h;if(e.st=='jde'){const bok=uh(a+PI-h.a);/* kde proti pohledu hrdiny stojí */if(d<7.5&&abs(bok)>.25&&!(e.smT>G.t)){e.sm=bok>0?-1:1;e.smT=G.t+.8}const b=d<7.5&&c.vol?a+e.sm*(1.57-cl((d-4.6)*.42,-.7,1))*max(0,1-e.cek*(abs(bok)<1.1?.3:.9)):c.sm;e.a+=uh(b-e.a)*min(1,dt*7);if(d<2.2&&e.cek>.8)cekej(e,a,d,2.4);else jdi(e,e.a,e.v*(e.vyt>G.t?1.35:1));if(e.t<0&&c.zb&&c.vi&&(abs(bok)>1||e.cek>2.1||e.vyt>G.t)){if(e.n%4==3&&d>5){nap(e,.6,0,false,'vyti');ruch('vyti')}else if(d<5.4){e.kom=e.vyt>G.t?3:1+(R()*2|0);e.i=0;nap(e,.38,4.5,R()<.25,'skok')}}}
 else if(e.st=='nap'){if(e.ut=='vyti'){if(e.t<=0){C.fx({k:'kruh',x:e.x,z:e.z,r0:.4,r1:7,t:.4,m:.4,c:'#ff5a3a'});for(const f of G.foes)if(f.k=='pes'){f.vyt=G.t+4;f.t=min(f.t,R()*.4)}vol(e,.3)}return}toc(e,a,dt,e.t>.1?20:0);if(e.t<=0){e.st='utok';e.t=.25;ruch('uskok')}}
 else{e.wx=sin(e.a)*17;e.wz=cos(e.a)*17;if(!e.zas&&d<1.15){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0){e.sm*=-1;if(++e.i<e.kom)nap(e,.24,4.5,R()<.3,'skok');else odd(e,.45)}}},
// Řezník: hák přitáhne prvního, kdo stojí v cestě, i jeho vlastního. Úder do země smete všechny pod ním a sekáček v ní chvíli vězí.
reznik(e,dt,d,a,c){const G=C.G,h=G.h;if(e.st=='jde'){toc(e,a,dt,8);if(d>2.9)jdi(e,c.sm);else cekej(e,a,d,2.8);if(e.t<0&&c.zb&&c.vi){if(d<4.2)nap(e,.58,3.2,false,'uder');else if(d<11)nap(e,e.n%2?.5:.7,0,!!(e.n%2),e.n%2?'sekac':'hak')}}
 else if(e.st=='nap'){toc(e,a,dt,e.t>.2?9:0);if(e.t<=0){if(e.ut=='sekac'){for(let i=0;i<(e.elit?3:1);i++)kul('sekac',e,e.a+(i?(i==1?-.35:.35):0),17,{t:1.7,vel:1,vr:.55,zl:1});ruch('sek');odd(e,.8)}
   else if(e.ut=='hak'){const S_=sin(e.a),C_=cos(e.a),kde=f=>{const x=f.x-e.x,z=f.z-e.z;return[x*S_+z*C_,abs(x*C_-z*S_)]},[p,q]=kde(h),tref=p>0&&p<10.5&&q<.85&&h.sk<=0;let f0=null,m=tref?p:10.5;for(const f of G.foes){if(f==e||!zivy(f)||f.boss||f.elit||f.y>1||NARAMNE.has(f.k))continue;const[u,w]=kde(f);if(u>1.2&&u<m&&w<f.r+.35){m=u;f0=f}}
    C.fx({k:'retez',x:e.x,z:e.z,a:e.a,l:f0?m:10.5,t:.3,m:.3});ruch('retez');
    if(f0){C.zran(f0,7*mira('hp',G.vi),e.a+PI,0,{past:1});if(!f0.dead){f0.kx=-S_*22;f0.kz=-C_*22;odd(f0,.7);f0.povl=0}odd(e,1);otevri(e,1.2)}
    else if(tref){C.rana(e.x,e.z,e.u);h.vx=-S_*34;h.vz=-C_*34;nap(e,.5,3.2,false,'uder')}else odd(e,.9)}
   else{e.st='utok';e.t=.1;const zas=d<2.9&&abs(uh(a-e.a))<1.2&&C.uder(e),x=e.x+sin(e.a)*1.6,z=e.z+cos(e.a)*1.6;if(zas!='zas')e.odkr=G.t+1.3;C.dopad(x,z,5);trhl(e,x,z);for(const f of[...G.foes])if(f!=e&&zivy(f)&&!f.boss&&!f.elit&&!(f.y>1)&&hypot(f.x-x,f.z-z)<1.9+f.r)C.zran(f,14*mira('hp',G.vi),atan2(f.x-x,f.z-z),9,{past:1})}}}
 else if(e.t<=0)odd(e,.95)},
// Zvoník: nad nepohřbenými třikrát udeří do zvonu a oni vstanou. Jinak kruhové vlny s mezerou a noty.
zvonik(e,dt,d,a,c){const G=C.G;if(e.st=='jde'){toc(e,a,dt,7);post(e,d,a,c,5,9);if(!(e.budT>G.t)&&d<15&&lezi(e).length){e.budT=G.t+(e.elit?6:8);e.zvN=0;povel(e,'budi',e.elit?1.9:2.3);return}if(e.t<0&&c.da){e.i=0;nap(e,.62,0,false,e.n%3==2?'noty':'vlna')}}
 else if(e.st=='nap'){if(e.t<=0){if(e.ut=='noty'){for(let i=-2;i<3;i++)kul('nota',e,a+i*.36,9.5,{od2:2,t:4,zl:i==0});ruch('zvonek');vol(e,1.2)}else{G.vlny.push({x:e.x,z:e.z,r:.8,v:6,m:9.5,h:0,u:2,mez:a+(R()-.5)*1.1,ms:.66,zv:1});ruch('zvonek');C.otres(.3);e.kyv=1;if(++e.i<(e.elit?2:1))nap(e,.55,0,false,'vlna');else vol(e,2.8)}}}e.kyv=(e.kyv||0)*Math.exp(-3*dt)},
// Pavouk: síť hází tam, kam hrdina běží, a kdo v ní stojí, na toho skočí hned. Napřažený se vzepne a ukáže břicho.
pavouk(e,dt,d,a,c){const G=C.G,h=G.h;if(e.st=='jde'){toc(e,c.vi&&d<7?a:c.sm,dt,7);if(d<4)cekej(e,a,d,4.4);else jdi(e,c.sm+(c.vol?.5*sin(e.f*.2)*e.sm:0));const v=sit>0&&d<9;if(v)e.t-=dt*2;if(e.t<0&&(c.zb||c.da))v?nap(e,.45,0,false,'skok'):e.n%2?nap(e,.5,0,false,'sit'):d<9?nap(e,.45,0,false,'skok'):vol(e,.3)}
 else if(e.st=='nap'){toc(e,a,dt,9);if(e.t<=0){if(e.ut=='sit'){for(let i=0;i<(e.elit?4:2);i++)lah('sit',h.x+h.vx*.35+(i?R()*7-3.5:0),h.z+h.vz*.35+(i?R()*7-3.5:0),.65+i*.1,{x0:e.x,z0:e.z,r:1.9,od:e});for(let i=-1;i<2;i++)kul('kost',e,a+i*.3,10,{w:-i*.9,zl:i==0});ruch('vyst',e);vol(e,1.1)}else{e.st='let';e.t=e.nt=.9;e.x0=e.x;e.z0=e.z;e.tx=h.x+h.vx*.2;e.tz=h.z+h.vz*.2;const o=C.obdel();e.tx=cl(e.tx,o.x0+1,o.x1-1);e.tz=cl(e.tz,o.z0+1,o.z1-1);lah('skok',e.tx,e.tz,.62,{r:1.6,nic:1});ruch('uskok')}}}
 else if(e.st=='let'){const p=1-max(0,e.t)/e.nt;e.x=e.x0+(e.tx-e.x0)*p;e.z=e.z0+(e.tz-e.z0)*p;e.y=sin(p*PI)*4.2;e.nehm=.06;if(e.t<=0){e.y=0;e.nehm=0;const zas=d<1.75&&C.rana(e.x,e.z,e.u);ruch('vybuch');C.otres(.6);C.kour(e.x,.2,e.z,8,.8,'#b8b0a4',7);for(let i=0;i<6;i++)kul('kost',e,i/6*6.283+.4,7.5,{w:.8*e.sm});odd(e,.8);if(!zas)otevri(e,1)}}}};
const CHRAN=new Set(['doktor','mnich','zvonik','vdova','varhanik','svicnik']);
const trhl=(e,x,z)=>{const n=e.elit?5:3;for(let j=0;j<n;j++){const b=e.a+(j-(n-1)/2)*.55;for(let i=1;i<6;i++)lah('trh',x+sin(b)*i*1.35,z+cos(b)*i*1.35,.16+i*.085,{r:.85})}ruch('kamen')};
// ---------- společné děje ----------
// Kleště: horda neběží v jednom chumlu. Třetina jde rovnou, ostatní obejdou hrdinu z obou stran rychleji, takže dorazí naráz a jedním směrem je nevystřílí.
// je tudy volno? ptá se osmkrát za vteřinu, ne v každém kroku
const prujezd=(e,x,z)=>{if(!(e.prjT>C.G.t)){e.prjT=C.G.t+.12;e.prjV=C.ce.volno(e.x,e.z,x,z,.42)}return e.prjV};
const kleste=(e,d,c)=>{e.krid??=[0,1,-1][(e.sk!=null?C.G.krdN=(C.G.krdN||0)+1:R()*3|0)%3];if(!e.krid||!c.vol||d<3.6||d>15)return 0;e.pliT=0;const u=e.krid*min(1.15,(d-2.6)*.3),b=c.sm+u;return prujezd(e,e.x+sin(b)*2.2,e.z+cos(b)*2.2)?u:u*.3};
// koho zvoník může vzbudit
const lezi=e=>(C.G.mrt||[]).filter(m=>!m.pryc&&!m.od&&!m.sb&&!m.lout&&m.t>.1&&D(m,e)<POHREBNI),
// zvoní někdo poblíž? Pak zůstávají ležet i malí a dají se vzbudit, každý jednou
zvoni=e=>C.G.foes.find(f=>f.k=='zvonik'&&!f.dead&&!(f.sn>0)&&!f.jam&&D(f,e)<POHREBNI+2);
// nápřah, který není útok: postava se nezbarví a nikdo ho nemusí uskočit
const povel=(e,ut,t)=>{e.st='nap';e.ut=ut;e.t=e.nt=t;e.zl=false;e.dos=0;e.zas=0;e.povl=1;e.i=0};
const srazit=e=>{omr(e,1.5);e.odkr=C.G.t+1.5;if(!e.le){e.kx*=.3;e.kz*=.3}ruch('pad');if(!C.sim)C.kour(e.x,.2,e.z,3,.4,['#8a8074','#5d564d'],3)};
function vybuch(x,z,r){for(const e of C.G.foes)if(e.k=='netopyr'&&zivy(e)&&hypot(e.x-x,e.z-z)<r*2+1.5)srazit(e)}
// běží místo AI druhu, dokud trvá povel
function zvlast(e,dt,d,a){if(!e.povl)return false;if(e.st!='nap'){e.povl=0;return false}const G=C.G;toc(e,a,dt,5);e.wx=e.wz=0;e.kyv=(e.kyv||0)*Math.exp(-3*dt);
 if(e.ut=='budi'){const l=lezi(e);if(!l.length&&e.zvN<3){e.povl=0;vol(e,.5);return true}const q=1-max(0,e.t)/e.nt;if(q>.3*(e.zvN+1)-.05&&e.zvN<3){e.zvN++;e.kyv=1.2;ruch('zvonek',e);C.otres(.15)}
  if(e.t<=0){e.povl=0;ruch('zvon',e);ruch('nit');for(const m of l){m.t=.01+R()*.25;m.sil=max(m.sil||0,.7);m.mistr=e}vol(e,1.2)}return true}
 // povel vůdce: houf na chvíli ztichne a pak vyrazí naráz
 if(e.t<=0){e.povl=0;ruch(e.k=='pes'?'vyti':'boss',e);for(const f of houf(e)){f.rozk=G.t+2.8;f.ztich=0;f.pliT=0;f.roz=.5;f.cek=max(f.cek||0,1.2);f.t=min(f.t,.1+R()*.5)}vol(e,.5)}return true}
const houf=v=>C.G.foes.filter(f=>f!=v&&zivy(f)&&!f.boss&&!f.elit&&!NARAMNE.has(f.k)&&D(f,v)<11);
function povely(){const G=C.G,h=G.h;for(const v of G.foes){if(!v.elit||v.boss||!(v.vud||v.straz)||!zivy(v)||v.st!='jde'||!v.vi||D(v,h)>11.5)continue;v.povT??=G.t+.3;/* první povel padne dřív než první útok */if(v.povT>G.t||v.k=='zvonik'&&lezi(v).length)continue;const l=houf(v);if(l.length<3){v.povT=G.t+2;continue}v.povT=G.t+8.5+R()*2;povel(v,v.k=='pes'?'vyti':'povel',.95);ruch('vrceni',v);for(const f of l)f.ztich=G.t+.95}}
// řada krys: každá běží za předchozí, nejvýš šest v řadě
let ridN=0;function rady(){const l=C.G.foes.filter(e=>e.k=='krysa'&&zivy(e));if(!l.length)return;if(l.length<3){for(const e of l)e.predK=null;return}for(const e of l)e.rid??=++ridN;l.sort((a,b)=>a.rid-b.rid);l.forEach((e,i)=>e.predK=i%6?l[i-1]:null)}
let tR=0;
function krok(dt){const G=C.G,h=G.h;stoji=hypot(h.vx||0,h.vz||0)<1.2?stoji+dt:0;sit=G.site.some(q=>q.od&&D(q,h)<q.r)?sit+dt:0;if(G.drz>0||sit>0)G.vyuz=G.t+.15;if((tR-=dt)<=0){tR=.25;rady();povely()}
 for(const e of G.foes){if(e.dead)continue;
  if(e.k=='netopyr'&&e.st=='omr'&&!e.le)e.y=.22;
  // odpálený nafouklý vybuchne, kde dopadne, nebo o prvního, do koho narazí
  if(e.bomb){e.bomb+=dt;if(!e.le&&e.bomb>1.06||e.dom>0||e.bomb>1.12&&G.foes.some(f=>f!=e&&zivy(f)&&D(f,e)<f.r+e.r+.25)){e.vybu=1;C.vybuch(e.x,e.z,2.6,15*mira('hp',G.vi),{zly:1,puk:1});C.smrt(e,atan2(e.kx,e.kz),{past:1})}}}
 // šípy lovců trefí i jejich vlastní
 for(const k of G.kul)if(k.typ=='sip'&&k.t>0&&k.st>.06)for(const f of G.foes){const x=f.x-k.x,z=f.z-k.z;if(x>1.2||x<-1.2||z>1.2||z<-1.2||f==k.od||!zivy(f)||f.boss||f.y>1.3||hypot(x,z)>f.r+.3)continue;k.t=0;C.zran(f,6*mira('hp',G.vi),atan2(k.vx,k.vz),8,{past:1});ruch('zabod');break}}
// ---------- rány ----------
// před započtením rány: vrátí upravené poškození
function zasah(e,d,a,k,o){const G=C.G;if(o.tik||e.boss)return d;if(e.odkr>G.t){d*=1.3;if(o.lop){e.odC=G.t+.05;e.lopO=1}}
 if(e.k=='nafouk'){if(o.lop&&!e.bomb&&!e.le){/* lopata ho nepropíchne, ale odpálí */e.bomb=1;e.odC=0;ruch('duh');return .01}if(d>0&&!(e.nafS>1.24)){e.nafS=(e.nafS||1)+.06;e.s*=1.05}}
 else if(e.k=='pes'&&e.st=='utok'&&d>e.max*.07)e.sval=1;
 else if(e.k=='zvonik'&&e.zvP)d/=.55;
 return d}
// po ráně, kterou přežil
function rana(e,d,a,k,o){const G=C.G;if(o.tik||e.boss)return;
 if(e.lopO){e.lopO=0;e.zada=0;omr(e,e.elit?.9:1.5);ruch('zlomek');return}
 if(e.sval){e.sval=0;e.kx+=sin(a)*7;e.kz+=cos(a)*7;omr(e,1.15);e.odkr=G.t+1.15;ruch('sykot',e);return}
 if(e.k=='netopyr'&&o.lop){srazit(e);return}
 if(e.k=='pavouk'&&(o.lop||o.krit)&&(e.st=='nap'||e.st=='odd'))prevrat(e);
 // kritický zásah: každého vyvede z míry jinak, a je to na něm vidět
 if(o.krit)KRIT[e.k]?.(e)}
const kulha=e=>{if((e.kulN||0)<3){e.kulN=(e.kulN||0)+1;e.v*=.86}},zad=e=>{if(!e.le&&e.st!='drz')naZada(e,1)},
KRIT={drobek:zad,krysa:zad,nafouk:zad,netopyr:e=>srazit(e),pes:kulha,pavouk:kulha,kostra:e=>{otevri(e,.7);e.uk=C.G.t+2},strel:e=>{e.t=max(e.t,1)},/* puklý zvon už nekryje */zvonik:e=>{if(!e.zvP){e.zvP=1;ruch('lustr',e)}},reznik:e=>{e.arm*=.5}};
const prevrat=e=>{if(e.zada>C.G.t)return;omr(e,1.9);e.zada=e.odkr=C.G.t+1.9;ruch('kosti',e)};
// zakolísání: co udělá ten, koho těžká rána vyvedla z rytmu (volá odezva.js)
function zakolis(e,a,nap,ut){const G=C.G,pv=e.povl;e.povl=0;
 if(pv){if(ut=='budi'){e.kyv=1.4;ruch('zvonek',e);e.budT=G.t+5;for(const m of lezi(e))m.t=max(m.t,3)}else for(const f of houf(e)){f.ztich=0;f.str=G.t+1.1}}
 else if(e.k=='strel'&&nap&&ut=='sip'){/* tětiva mu vyklouzne: šíp letí k nejbližšímu ze svých, jinak naslepo */let c=null,q=9;for(const f of G.foes)if(f!=e&&zivy(f)&&!f.boss&&!(f.y>1.3)){const l=D(f,e);if(l<q&&l>1.2){q=l;c=f}}kul('sip',e,c?atan2(c.x-e.x,c.z-e.z):e.a+(R()<.5?-1:1)*(.7+R()),25,{vel:1,t:1.2,zl:1,od2:0});ruch('vyst',e);e.t=.8;otevri(e,.8)}
 else if(e.k=='pavouk'&&nap)prevrat(e);
 else if(e.k=='kostra')e.uk=G.t+2.6;
 else if(e.k=='reznik'&&nap){e.t=.7;otevri(e,.9)}
 else if(e.k=='zvonik'){e.kyv=1;ruch('zvonek',e)}}
// ---------- smrt ----------
function padl(e,a,o){const G=C.G;
 if(e.k=='krysa'){if(!e.predK)for(const f of G.foes)if(f.k=='krysa'&&zivy(f)&&f.predK&&D(f,e)<6&&f.st!='drz'){f.kx+=(R()-.5)*9;f.kz+=(R()-.5)*9;naZada(f,.8+R()*.3)}}
 else if(e.k=='zvonik'){/* kdo vstal na jeho zvonění, toho pustí */let n=0;for(const f of G.foes)if(f.mistr==e&&!f.dead){n++;if(!C.sim)nite.push([e,f,.35]);G.casy.push({t:.15+n*.12,f:()=>{if(!f.dead)C.smrt(f,f.a+PI,{past:1,nit:1})}})}ruch(n?'zvon':'zvonek',e)}
 else if(e.k=='pes'){/* smečka na okamžik couvne */for(const f of G.foes)if(f.k=='pes'&&zivy(f)&&D(f,e)<10&&f.st=='jde')f.str=max(f.str||0,G.t+.7)}
 else if(e.k=='pavouk'){for(const s of G.site)if(s.od==e)s.t=min(s.t,.5)}
 else if(e.k=='reznik'){/* padá celou vahou */const x=e.x+sin(a)*1.5,z=e.z+cos(a)*1.5;for(const f of[...G.foes])if(f!=e&&f.mala&&zivy(f)&&!(f.y>1)&&hypot(f.x-x,f.z-z)<1.7)C.zran(f,6*mira('hp',G.vi),atan2(f.x-x,f.z-z),8,{past:1})}
 else if(e.k=='strel'&&e.st=='nap'&&e.ut=='sip'&&!o.pad)kul('sip',e,e.a+(R()-.5)*1.6,25,{vel:1,t:1.1,zl:1,od2:0});
 // bez vůdce se horda převalí, ostatní rozhodí houf.js
 if(e.elit&&!e.boss&&(e.vud||e.straz))for(const f of houf(e))if(f.mala&&f.st!='drz')f.k=='netopyr'?srazit(f):f.k!='nafouk'&&naZada(f,.9+R()*.5)}
// násobek rychlosti: na povel vůdce houf ztichne a pak vyrazí
const beh=e=>e.ztich>C.G.t?.12:e.rozk>C.G.t?1.28:1;
// ---------- obraz ----------
// nit od zvonu k ležícímu: tenká, prověšená, s každým úderem se napne a zachvěje. Volá ji mrtvi.js.
function niti(X,na,t,dt){const nit=(a,b,k,nap,y0)=>{let x=a.x,y=y0,z=a.z;for(let i=1;i<9;i++){const u=i/8,s=sin(u*PI),w=.1*s*(1-nap)*sin(t*31+u*9),x2=a.x+(b.x-a.x)*u+w,z2=a.z+(b.z-a.z)*u+w,y2=y0+(.3-y0)*u-.7*s*(1-nap);X.jisk.usek(x,y,z,x2,max(.06,y2),z2,.026,'#e8dfc4',k);x=x2;y=max(.06,y2);z=z2}};
 for(const e of C.G.foes)if(e.povl&&e.ut=='budi'&&e.st=='nap'&&na(e.x,e.z,6))for(const m of lezi(e))nit(e,m,.95,1-min(1,e.kyv||0),1.5*e.s);
 if(nite.length){for(const q of nite){q[2]-=dt;nit(q[0],q[1],max(0,q[2]*2.6),0,1.2*q[2]*3)}nite=nite.filter(q=>q[2]>0)}}
return{AI,krok,zvlast,zasah,rana,zakolis,padl,vybuch,beh,zvoni,niti}}
