// Chování obyvatel nových kusů farnosti a jejich bossů. Zlaté útoky (zl) jde odrazit, červené jen uskočit. Modely a pohyb jsou ve farnici.js.
import{mira,abs,sin,cos,atan2,hypot,PI,min,max,R,exp,floor,cl,uh,los,D}from'./pomoc.js';import{ruch}from'./zvuk.js';import{kultAI}from'./kultAI.js';import{tajniAI,ET}from'./tajniAI.js';
export const EF2={
 rybar:{hp:24,r:.5,v:3,c:5,s:1.2,u:3,n:'Angler'},plavec:{hp:20,r:.5,v:3.5,c:3.4,s:1.15,u:3,n:'Swimmer'},solna:{hp:40,r:.5,v:8,c:4.5,s:1.15,u:4,n:'Salt wife'},havir:{hp:26,r:.5,v:3.5,c:4.4,s:1.2,u:3,n:'Canary miner'},topic:{hp:40,r:.65,v:2.9,c:5.5,s:1.3,u:4,n:'Stoker'},odlitek:{hp:24,r:.55,v:5.5,c:4.6,s:1.2,u:4,n:'Casting'},
 predek:{hp:95,r:.5,v:6,c:0,s:1.18,u:4,n:'Previous gravedigger'},
 potap:{hp:960,r:1.2,v:2.7,s:1.9,boss:1,u:5,arm:.12,n:'Diver'},zenich:{hp:450,r:.7,v:4.6,s:1.5,boss:1,u:4,n:'Groom'},nevesta:{hp:450,r:.7,v:4.6,s:1.5,boss:1,u:4,n:'Bride'},mernik:{hp:520,r:.9,v:3.6,s:1.75,boss:1,u:4,n:'Surveyor'},loutk:{hp:1150,r:1.25,v:6,s:1.9,boss:1,u:5,n:'Puppeteer'},loutl:{hp:1150,r:1.25,v:6,s:1.9,boss:1,u:5,n:'Left hand'},marg:{hp:420,r:1.5,v:2.3,s:1.8,boss:1,u:5,arm:.2,n:'Bell'},sbor:{hp:1700,r:1.9,v:3.4,s:1.1,boss:1,u:4,n:'Congregation'},
 novic:{hp:18,r:.5,v:3.6,c:3.4,s:1.15,u:3,n:'Novice'},vazac:{hp:30,r:.5,v:3.7,c:5,s:1.2,u:3,n:'Binder'},svicnik:{hp:30,r:.55,v:2.4,c:5.4,s:1.2,u:3,n:'Candle bearer'},
 opat:{hp:400,r:1.1,v:3.2,s:1.75,boss:1,u:5,n:'Elder'},
 prvni:{hp:520,r:.6,v:6.4,s:1.25,boss:1,u:6,arm:.1,n:'Death'},...ET};
export const DAL2=['rybar'];
export function farniciAI(C,F){const{nepr,toc,jdi,post,cekej,vol,nap,odd,lah,pruh,pap,kul,zmiz,okraj,faze,misto,trhliny}=F,B_=()=>C.obdel(),sila=()=>mira('hp',C.G.vi);
// ---------- nebezpečné úsečky a kruhy: řetěz, stuha, tah ruky, zástup lidí. AI je obnovuje každý krok ----------
const cara=(e,id,o)=>{const G=C.G,l=G.cary||(G.cary=[]);let q=l.find(q=>q.od==e&&q.id==id);if(!q)l.push(q={od:e,id,t:0,s:0});Object.assign(q,o);q.t=.07;return q};
function krokCary(dt){const G=C.G,h=G.h;if(!G.cary?.length)return;for(const q of G.cary){q.t-=dt;q.s+=dt;if(q.nab>0||q.od.dead||h.sk>0)continue;if(vCare(q,h.x,h.z,.24))C.rana(q.r?q.x:(q.ax+q.bx)/2,q.r?q.z:(q.az+q.bz)/2,q.u||3)}G.cary=G.cary.filter(q=>q.t>0)}
// dvojice, která spolu padne jen naráz
const cil=(x,z,q=1.4)=>{const o=B_();return C.vArene(cl(x,o.x0+q,o.x1-q),cl(z,o.z0+q,o.z1-q))},
 volno=(x,z,q=.8)=>C.S.dl(x/2|0,z/2|0)==1&&!C.S.blizko(x,z).some(o=>hypot(o.x-x,o.z-z)<o.r+q),
 mist=()=>{const G=C.G,m=G.mb;return m&&G.rez=='kobka'?{x0:m.x0*2,x1:m.x1*2+2,z0:m.y0*2,z1:m.y1*2+2}:B_()};
// výstřel zbraní, kterou nosil hrdina; každá má svůj vzor
const pal=(e,id,a)=>{const h=C.G.h,k=(t,b,v,o)=>kul(t,e,a+b,v,o);
 if(['brok','dvoj'].includes(id))for(let i=-3;i<4;i++)k('kapka',i*.12,13-abs(i),{t:1.6,zl:i==0});
 else if(['puska','harp','kuse'].includes(id))k('sip',0,29,{vel:1,t:1.4,zl:1});
 else if(['revo','samo','pist'].includes(id)){e.dav=id=='samo'?9:4;e.davT=0}
 else if(['kadi','flas'].includes(id))for(let i=0;i<3;i++)lah('jed',h.x+(i?R()*5-2.5:0),h.z+(i?R()*5-2.5:0),.7+i*.12,{x0:e.x,z0:e.z,r:1.5});
 else if(id=='lebk')for(const b of[-.3,.3])k('lebka',b,16,{vr:.7,zl:1,t:3});
 else if(['pila','kosa'].includes(id))k('sekac',0,17,{t:1.9,vel:1,vr:.6,zl:1,r:.6});
 else if(['svice','hromn'].includes(id))for(let i=-2;i<3;i++)k('plamen',i*.17,11,{t:.75});
 else if(id=='roj')for(let i=-1;i<2;i++)for(const q of[0,PI])k('vlnovka',i*.4,8.5,{fz:q});
 else for(let i=-2;i<3;i++)k('kost',i*.2,12,{w:i*.35,zl:i==0});ruch(id);C.svetlo(e.x+sin(a),1.3,e.z+cos(a),5,'#ff9a50',.14)};
// uskočí před střelou, která na něj míří
const vyhni=(e,a,pauza)=>{const G=C.G;if((e.uk||0)>G.t)return 0;for(const b of G.moje){const x=e.x-b.x,z=e.z-b.z;if(abs(x)>5||abs(z)>5)continue;const v=hypot(b.vx,b.vz)||1,p=(x*b.vx+z*b.vz)/v,q=(x*b.vz-z*b.vx)/v;if(p>0&&p<5&&abs(q)<.9){e.uk=G.t+pauza+R();e.ua=atan2(b.vx,b.vz)+PI/2*(q>0?1:-1);e.st='uhyb';e.t=.2;ruch('uskok');C.kour(e.x,.2,e.z,3,.35,'#b8b0a4',3);return 1}}return 0};
// chování bývalého hrdiny; b = o kolik je útočnější
function hrdinsky(e,dt,d,a,c,b,dalsi){const G=C.G,h=G.h;
 if(e.dav>0&&(e.davT-=dt)<=0){e.davT=e.zbr=='samo'?.07:.16;e.dav--;kul('kapka',e,e.a+(R()-.5)*.24,14,{t:1.8,zl:e.dav%4==0});ruch(e.zbr)}
 if(e.st=='uhyb'){jdi(e,e.ua,17);if(e.t<=0)vol(e,.25);return}
 if(e.st=='jde'){toc(e,a,dt,12);if(vyhni(e,a,b?1.5:2.1))return;const w=(d>8.5?0:d<4.4&&e.chce!='lop'?PI:PI/2)*e.sm;jdi(e,!c.vi?c.sm:e.chce=='lop'?a:a+w);if(e.nz)e.sm*=-1;
  if(e.t<0&&(c.zb||e.boss)&&c.vi){if(dalsi?.())return;if(e.chce=='lop'){if(d<3.8){e.i=0;nap(e,.36,4,R()<.6,'lop')}else if(e.t<-2){e.chce='';vol(e,.2)}return}nap(e,['puska','harp','kuse'].includes(e.zbr)?.6:.42,0,['puska','harp','kuse','lebk','pila','kosa'].includes(e.zbr),'zbr')}return}
 if(e.st=='nap'&&(e.ut=='lop'||e.ut=='zbr')){toc(e,a,dt,e.t>.14?13:0);if(e.t>0)return;if(e.ut=='zbr'){pal(e,e.zbr,e.a);e.vystr=G.t;e.chce=R()<(b?.5:.38)?'lop':'';if(b&&e.i++<1)nap(e,.34,0,false,'zbr');else vol(e,b?.55:1.2)}else{e.st='utok';e.t=.17;ruch('sek')}return}
 if(e.st=='utok'){e.wx=sin(e.a)*16;e.wz=cos(e.a)*16;if(!e.zas&&d<1.9){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0){if(++e.i<(b?3:2))nap(e,.32,4,R()<.6,'lop');else{e.chce='';odd(e,.7)}}return}
 if(e.t<=0)vol(e,.4)}
// podpisové útoky bossů, které na poli opakují jejich stíny
const PODPIS={
 brez(){const h=C.G.h,o=mist();for(let j=0;j<2;j++)for(let i=-1;i<2;i++){const q=i*5+R()*2-1;j?pruh(h.x+q,o.z0,0,o.z1-o.z0,1.5,1.4,{nab:.5}):pruh(o.x0,h.z+q,PI/2,o.x1-o.x0,1.5,.85)}},
 bvdo(e){const h=C.G.h,g=R()*6;for(let i=0;i<10;i++){const b=g+i*.628,x=h.x+sin(b)*4.8,z=h.z+cos(b)*4.8;if(!C.S.pev(x,z))kul('jehla',{x,z,s:0},b+PI,.5,{cek:.8+i*.09,v2:21,t:4,od:e,zl:i%4==3})}},
 kat(){const o=mist(),W=o.x1-o.x0,n=W/2.8|0;for(let j=0;j<2;j++)for(let i=j;i<n;i+=2)pruh(o.x0+(i+.5)*W/n,o.z0,0,o.z1-o.z0,W/n*.9,.9+j*.8,{nab:j*.8})},
 potap(e){for(let i=0;i<6;i++)kul('bublina',e,i*1.047+R(),5+R()*3,{t:1.8+R()})},
 novo(){const h=C.G.h,g=R()*3;for(let i=0;i<3;i++){const b=g+i*1.047;pruh(h.x-sin(b)*7,h.z-cos(b)*7,b,14,1.2,.75+i*.4,{nab:i*.4})}},
 mernik(){sachovnice(R()<.5?1:0,.9,0)},
 loutk(){const h=C.G.h;for(let i=0;i<4;i++)lah('dlan',h.x+h.vx*.25*i+(i?R()*5-2.5:0),h.z+h.vz*.25*i+(i?R()*5-2.5:0),.75+i*.3,{r:2})},
 marg(e){const h=C.G.h,a=atan2(h.x-e.x,h.z-e.z);for(let i=0;i<3;i++)C.G.casy.push({t:.3+i*.7,f:()=>{C.G.vlny.push({x:e.x,z:e.z,r:.8,v:6.4,m:16,h:0,mez:a+(R()-.5)*1.8,ms:.5,zv:1});ruch('zvonek')}})},
 zvoboss(e){const G=C.G,h=G.h,a=atan2(h.x-e.x,h.z-e.z);for(let i=0;i<3;i++)pruh(e.x,e.z,a+[-.34,.34,0][i],13,1.5,.7+i*.3,{nab:i*.3});ruch('bic')},
 sbor(e){const h=C.G.h;e.prs={x:h.x,z:h.z,t:2.8,m:R()*6}}};
const sachovnice=(p,t,na)=>{const o=mist(),n=Math.max(4,Math.round((o.x1-o.x0)/6)),m=Math.max(3,Math.round((o.z1-o.z0)/6)),w=(o.x1-o.x0)/n,v=(o.z1-o.z0)/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)if((i+j)%2==p)pruh(o.x0+i*w+.12,o.z0+(j+.5)*v,PI/2,w-.24,v-.24,t,{nab:na})};
const kleci=e=>e.st=='kleci',par=(e,n)=>e.druh&&!e.druh.dead&&!kleci(e.druh);
const AI2={
// Rybář: vábnička dopadne k nohám, kdo na ní stojí, toho přitáhne. Vlasec se pak navine zpátky a sekne.
rybar(e,dt,d,a,c){const G=C.G,h=G.h;if(e.st=='jde'){toc(e,a,dt);post(e,d,a,c,5.5,10.5);e.nav=null;if(e.t<0&&c.da&&c.vi&&d<13){if(d<2.8)nap(e,.42,3,true,'bidlo');else{e.nav={x:h.x+h.vx*.32,z:h.z+h.vz*.32,p:0};lah('hacek',e.nav.x,e.nav.z,.66,{r:1.2,nic:1});nap(e,.66,0,false,'hod')}}}
 else if(e.st=='nap'){if(e.ut=='bidlo'){toc(e,a,dt,e.t>.13?12:0);if(e.t<=0){e.st='utok';e.t=.16;ruch('sek')}return}e.a+=uh(atan2(e.nav.x-e.x,e.nav.z-e.z)-e.a)*min(1,dt*9);e.nav.p=1-max(0,e.t)/e.nt;if(e.t<=0){const n=e.nav;ruch('cink');if(hypot(h.x-n.x,h.z-n.z)<1.2&&h.sk<=0&&C.rana(n.x,n.z,2)){const b=atan2(e.x-h.x,e.z-h.z);h.vx=sin(b)*36;h.vz=cos(b)*36;e.nav=null;nap(e,.4,3,true,'bidlo');return}const b=atan2(e.x-n.x,e.z-n.z);pruh(n.x,n.z,b,max(1,hypot(e.x-n.x,e.z-n.z)-.6),.8,.5,{od:e,zl:1});e.st='navij';e.t=.85}}
 else if(e.st=='navij'){if(e.nav&&e.t<.12)e.nav.p=max(0,e.nav.p-dt*8);if(e.t<=0){e.nav=null;if(e.elit&&e.i++<1){e.st='jde';e.t=-.1}else vol(e,1.5)}}
 else{e.wx=sin(e.a)*12;e.wz=cos(e.a)*12;if(!e.zas&&d<1.8){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0)odd(e,.7)}},
// Plavec: na suchu se vrhá kraulem po zemi, za přílivu je z něj jen vlna na hladině
plavec(e,dt,d,a,c){const G=C.G,h=G.h,vod=G.voda>.6;if(e.st=='jde'){if(vod){e.nehm=.12;e.pon=1;toc(e,c.sm,dt,7);jdi(e,d>1.2?c.sm:a,e.v*1.75);if(e.t<0&&d<1.8&&c.zb){lah('voda',h.x,h.z,.52,{r:1.65});nap(e,.52,0,false,'vynor')}return}e.pon=0;toc(e,c.vi?a:c.sm,dt,8);if(d>2.4)jdi(e,c.sm);else cekej(e,a,d,2.2);if(e.t<0&&c.zb&&c.vi&&d<5){e.i=0;nap(e,.42,4.4,e.n%2==1,'zaber')}}
 else if(e.st=='nap'){if(e.ut=='vynor'){e.nehm=.1;e.x+=(h.x-e.x)*0;if(e.t<=0){e.pon=0;e.nehm=0;ruch('voda');odd(e,.8)}return}toc(e,a,dt,e.t>.12?13:0);if(e.t<=0){e.st='utok';e.t=.21;ruch('sek')}}
 else{e.wx=sin(e.a)*14.5;e.wz=cos(e.a)*14.5;if(!e.zas&&d<1.45){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0){if(++e.i<(e.elit?5:3))nap(e,.26,4.4,R()<.4,'zaber');else odd(e,.9)}}},
// Solná žena: hýbe se jen tehdy, když se na ni hrdina nedívá
solna(e,dt,d,a,c){const G=C.G,h=G.h,u=abs(uh(atan2(e.x-h.x,e.z-h.z)-(C.fp?C.yaw:h.a))),vid=c.vi&&u<(C.fp?.78:.72)&&!(h.skryt>0);e.vid=vid;/* pod upřeným pohledem sůl puká a rány ji berou čím dál víc, jinak by stála a boj s ní neskončil */e.puk_=vid?min(3,(e.puk_||0)+dt*.25):max(0,(e.puk_||0)-dt*.5);if(!C.sim&&vid&&e.puk_>.6&&R()<dt*e.puk_*3)C.jiskry(e.x+(R()-.5)*.7,.6+R()*1.2,e.z+.3,2,'#f4e4e0',4);if(!vid&&e.pv&&!(G.solT>G.t)){G.solT=G.t+1.5;ruch('kamen')}e.pv=vid;
 if(e.st=='jde'){if(vid){e.wx=e.wz=0;e.vx*=.6;e.vz*=.6;e.t=max(e.t,.12);return}toc(e,c.sm,dt,18);jdi(e,c.sm,e.v*(1+(e.elit?.25:0)));if(e.t<0&&d<2.2&&c.zb)nap(e,.38,2.3,false,'objeti')}
 else if(e.st=='nap'){if(vid&&!((e.zdr||0)>1.6)){e.t+=dt;e.zdr=(e.zdr||0)+dt;return}toc(e,a,dt,10);if(e.t<=0){e.zdr=0;e.st='utok';e.t=.16;ruch('sek')}}
 else{e.wx=sin(e.a)*11;e.wz=cos(e.a)*11;if(!e.zas&&d<1.5){e.zas=1;C.uder(e)}if(e.t<=0)odd(e,1)}},
// Havíř: krumpáčem otevře puklinu, kanárek létá za hrdinou a jde odrazit
havir(e,dt,d,a,c){const G=C.G;if(e.st=='jde'){toc(e,a,dt,9);if(d>2.6)jdi(e,c.sm);else cekej(e,a,d,2.3);if(e.t<0&&c.zb&&c.vi){if(e.n%3!=1&&d>3.6&&d<13&&G.kul.filter(k=>k.typ=='ptak').length<(e.elit?6:3))nap(e,.5,0,true,'ptak');else if(d<7)nap(e,.56,3,false,'krump')}}
 else if(e.st=='nap'){toc(e,a,dt,e.t>.18?10:0);if(e.t<=0){if(e.ut=='ptak'){for(let i=0;i<(e.elit?3:1);i++)kul('ptak',e,e.a+(i?(i-1.5)*.9:0),7.4,{zl:1,t:5});e.bezP=G.t+3;ruch('duh');vol(e,1.4)}else{e.st='utok';e.t=.12;ruch('kamen');C.otres(.4);if(d<2.4&&abs(uh(a-e.a))<1.1)C.uder(e);const x=e.x+sin(e.a)*1.3,z=e.z+cos(e.a)*1.3;trhliny(e,x,z,e.a,e.elit?3:1,6)}}}
 else if(e.t<=0)odd(e,.8)},
// Topič: nabírá uhlí a hází ho obloukem, zblízka mete lopatou
topic(e,dt,d,a,c){const G=C.G,h=G.h;if(e.st=='jde'){toc(e,a,dt,8);if(d>3)jdi(e,c.sm);else cekej(e,a,d,2.7);if(e.t<0&&c.zb&&c.vi){if(d<3.4)nap(e,.5,3.2,true,'met');else if(d<13)nap(e,.62,0,false,'uhli')}}
 else if(e.st=='nap'){toc(e,a,dt,e.t>.2?9:0);if(e.t<=0){if(e.ut=='uhli'){const n=e.elit?7:4;for(let i=0;i<n;i++){const b=e.a+(i-(n-1)/2)*.27,l=d*(.8+R()*.4)+h.run*1.2;lah('uhli',e.x+sin(b)*l,e.z+cos(b)*l,.62+R()*.25,{x0:e.x+sin(e.a),z0:e.z+cos(e.a),r:1.05})}ruch('plamen');vol(e,1.5)}else{e.st='utok';e.t=.15;ruch('sek')}}}
 else{e.wx=sin(e.a)*8;e.wz=cos(e.a)*8;if(!e.zas&&d<2.5&&abs(uh(a-e.a))<1.4){e.zas=1;const v=C.uder(e);if(v=='par')return;if(v){h.vx+=sin(a)*16;h.vz+=cos(a)*16}}if(e.t<=0)odd(e,.8)}},
// Odlitek: roztavený je rychlý a pálí, po chvíli ztuhne; ztuhlý se dá rozbít jednou ranou lopatou
odlitek(e,dt,d,a,c){const G=C.G;e.tep=e.tep??4.5+R()*2;if(e.st!='tuhne')e.tep-=dt;if(e.st=='jde'){toc(e,c.vi?a:c.sm,dt,10);if(d>1.6)jdi(e,c.sm);else cekej(e,a,d,1.6);if((e.st2=(e.st2||0)-dt)<0){e.st2=.42;G.zle.push({x:e.x,z:e.z,t:1})}if(e.tep<=0){e.st='tuhne';e.t=3.6;e.arm0=e.arm;e.arm=.5;ruch('led');C.kour(e.x,1,e.z,8,.8,['#cfc8c0','#8a8078'],4);return}if(e.t<0&&d<3&&c.zb&&c.vi)nap(e,.38,3,e.n%3==0,'uder')}
 else if(e.st=='nap'){toc(e,a,dt,e.t>.12?14:0);if(e.t<=0){e.st='utok';e.t=.17}}
 else if(e.st=='tuhne'){e.wx=e.wz=0;e.vx=e.vz=0;if(e.t<=0){e.arm=e.arm0||0;e.tep=5+R()*2;for(let i=0;i<6;i++)G.zle.push({x:e.x+sin(i*1.047)*1.1,z:e.z+cos(i*1.047)*1.1,t:1.4});ruch('plamen');vol(e,.3)}}
 else{e.wx=sin(e.a)*15;e.wz=cos(e.a)*15;if(!e.zas&&d<1.45){e.zas=1;if(C.uder(e)=='par'){e.tep=0;return}}if(e.t<=0)odd(e,.4)}},
// Předchozí hrdina z vlastního hrobu: zbraň, úskok i lopata
predek(e,dt,d,a,c){hrdinsky(e,dt,d,a,{...c,zb:true},0)},
// ---------- bossové ----------
// Potápěč: kotva na řetězu, miny z bublin, sání. Vzduch má v hadici na zádech.
potap(e,dt,d,a,c){const G=C.G,h=G.h,f2=e.hp<e.max*(e.pf||.5),o=mist();if(f2&&!e.f2){faze(e);e.kot=null}
 if(e.st=='jde'){e.a+=cl(uh(a-e.a),-2*dt,2*dt);if(d>3.2)jdi(e,c.sm);if(e.t<0){const l=['toci','hod','miny','sani',...(f2?['ponor','toci']:[])].filter(q=>q!=e.ak&&q!=e.nez);e.ak=d<4.6&&e.ak!='toci'&&R()<.6?'toci':los(l);if(e.ak=='hod'){e.a=a;pruh(e.x+sin(a),e.z+cos(a),a,15,1.6,.72,{od:e})}nap(e,e.ak=='hod'?.8:.7,0,false,e.ak)}return}
 if(e.st=='nap'){if(e.ak!='hod')e.a+=cl(uh(a-e.a),-2.4*dt,2.4*dt);if(e.t>0)return;
  if(e.ak=='toci'){e.st='toci';e.t=f2?4.2:3.2;e.va=a-1.5*e.sm;e.vl=1.6;e.vk=0;ruch('retez')}
  else if(e.ak=='hod'){let l=2;while(l<14&&!C.S.pev(e.x+sin(e.a)*(l+.8),e.z+cos(e.a)*(l+.8)))l+=.5;e.kot={x:e.x+sin(e.a)*l,z:e.z+cos(e.a)*l};ruch('kamen');C.otres(.7);C.dopad(e.kot.x,e.kot.z,5);e.st='tahne';e.t=.55}
  else if(e.ak=='miny'){const n=f2?8:5;for(let i=0;i<n;i++)kul('bublina',e,e.a+(i-(n-1)/2)*.55,4+R()*5,{t:1.7+R()*1.5});ruch('voda');vol(e,1.3)}
  else if(e.ak=='sani'){e.st='sani';e.t=2.4;ruch('duh')}
  else{e.st='ponor';e.t=2.1;e.vk=0;if(C.S.P==3&&G.pril)G.pril.t=27-8.5;C.kour(e.x,.3,e.z,14,1.2,['#7fc8bc','#2a5a58'],7);ruch('voda')}return}
 if(e.st=='toci'){e.vk+=dt;e.vl=min(f2?7.2:6,e.vl+dt*2.6);e.va+=e.sm*(1.6+min(1.5,e.vk))*dt;jdi(e,a,1.5);const x=e.x+sin(e.va)*e.vl,z=e.z+cos(e.va)*e.vl,n=e.vk<.6?1:0;cara(e,1,{typ:'retez',ax:e.x,az:e.z,bx:x,bz:z,w:.22,u:3,nab:n});cara(e,2,{typ:'kotva',ax:x-.05,az:z,bx:x+.05,bz:z,w:.95,u:5,nab:n});if((e.vk*3|0)!=((e.vk-dt)*3|0))ruch('sek');if(e.t<=0){e.sm*=-1;C.dopad(x,z,f2?9:6);odd(e,.9)}return}
 if(e.st=='tahne'){cara(e,1,{typ:'retez',ax:e.x,az:e.z,bx:e.kot.x,bz:e.kot.z,w:.2,u:3,nab:1});if(e.t<=0){e.st='beh';e.t=1.1;ruch('vozik')}return}
 if(e.st=='beh'){const k=e.kot,b=atan2(k.x-e.x,k.z-e.z);e.a=b;e.wx=sin(b)*17;e.wz=cos(b)*17;cara(e,1,{typ:'retez',ax:e.x,az:e.z,bx:k.x,bz:k.z,w:.2,u:3,nab:1});if(!e.zas&&d<e.r+.6){e.zas=1;C.rana(e.x,e.z,e.u)}if(hypot(k.x-e.x,k.z-e.z)<1.7||e.t<=0){e.kot=null;C.otres(.8);for(let i=0;i<(f2?8:0);i++)kul('kapka',e,i*.785,8);odd(e,1)}return}
 if(e.st=='sani'){e.a+=cl(uh(a-e.a),-1.4*dt,1.4*dt);if(d<13&&h.sk<=0){const f=17*(1-d/18);h.vx-=sin(a)*f*dt*8;h.vz-=cos(a)*f*dt*8}if(R()<dt*40){const b=R()*6.283,l=3+R()*7;C.kour(e.x+sin(b)*l,.6,e.z+cos(b)*l,1,.35,'#8fe0d0',1)}if(d<e.r+.75)C.rana(e.x,e.z,4);if(e.t<=0){for(let i=0;i<(f2?3:2);i++)G.vlny.push({x:e.x,z:e.z,r:.8-i*2.6,v:7,m:16,h:0,mez:a+(R()-.5)*2.2,ms:.5});ruch('vybuch');C.otres(.8);odd(e,1.1)}return}
 if(e.st=='ponor'){e.nehm=.1;e.y=-3;if(e.t>.75){const p=cil(h.x,h.z,2),b=atan2(p[0]-e.x,p[1]-e.z);if(hypot(p[0]-e.x,p[1]-e.z)>.4)jdi(e,b,8.5)}else if(!e.vk){e.vk=1;lah('voda',e.x,e.z,.52,{r:2.7})}if(e.t<=0){e.y=0;e.nehm=0;ruch('vybuch');C.otres(1.2);G.vlny.push({x:e.x,z:e.z,r:1,v:7.5,m:14,h:0,mez:a+(R()-.5)*2,ms:.55});odd(e,1)}}},
// Novomanželé: stuha mezi nimi řeže, když tančí. Kdo padne, toho druhý po osmi vteřinách zvedne.
zenich(e,dt,d,a,c){const G=C.G,h=G.h,n=e.druh,o=mist();if(!n)return;const sam=!par(e),f2=e.hp+n.hp<(e.max+n.max)*(e.pf||.5);if(f2&&!e.f2){faze(e);n.f2=1}
 if(kleci(e)){e.nehm=.1;e.wx=e.wz=0;if(e.t<=0)vstan(e);return}
 if(e.st=='jde'){toc(e,a,dt,11);jdi(e,d>3?c.sm:a+PI/2*e.sm);if(e.t<0){const l=sam?['seky']:['valcik','slib','seky','ryze'].filter(q=>q!=e.ak&&q!=e.nez);e.ak=los(l);e.i=0;if(e.ak=='valcik'){e.cx=h.x;e.cz=h.z;e.va=atan2(e.x-h.x,e.z-h.z);e.st='valcik';e.t=f2?5:4;e.vk=0;e.sm=R()<.5?1:-1;n.st='tanci';n.t=99;ruch('valcik')}else if(e.ak=='slib'){e.va=R()*6.283;slib(e,n)}else if(e.ak=='seky')nap(e,.44,4.6,R()<.55,'seky');else{e.st='pokl';e.t=1.6;n.st='jde';n.t=-.1;n.ak='ryze0'}}return}
 if(e.st=='nap'){toc(e,a,dt,e.t>.12?14:0);if(e.t<=0){e.st='utok';e.t=.17;ruch('sek')}return}
 if(e.st=='utok'){e.wx=sin(e.a)*16;e.wz=cos(e.a)*16;if(!e.zas&&d<2){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0){if(++e.i<(f2?4:3))nap(e,[.34,.46,.3][e.i-1]||.34,4.6,R()<.5,'seky');else odd(e,.9)}return}
 if(e.st=='pokl'){toc(e,a,dt,6);if(e.t<=0)vol(e,.3);return}
 if(e.st=='valcik'){e.vk+=dt;const u=min(1,e.vk/.8),rr=3.9,b=atan2(h.x-e.cx,h.z-e.cz),l=hypot(h.x-e.cx,h.z-e.cz);if(l>.3){e.cx+=sin(b)*(f2?2.3:1.7)*dt;e.cz+=cos(b)*(f2?2.3:1.7)*dt}[e.cx,e.cz]=cil(e.cx,e.cz,3);e.va+=e.sm*(e.vk<.9?.8:f2?2.5:2.1)*dt;tan(e,e.cx+sin(e.va)*rr,e.cz+cos(e.va)*rr,dt,u);tan(n,e.cx-sin(e.va)*rr,e.cz-cos(e.va)*rr,dt,u);e.a=e.va+PI;n.a=e.va;cara(e,1,{typ:'stuha',ax:e.x,az:e.z,bx:n.x,bz:n.z,w:.2,u:4,nab:e.vk<1?1:0});if((e.vk/.63|0)!=((e.vk-dt)/.63|0))ruch('valcik');if(e.t<=0||sam){n.st='jde';n.t=1;odd(e,.7);odd(n,.7)}return}
 if(e.st=='slib'){if(e.t>0)return;const x=e.x,z=e.z;e.x=n.x;e.z=n.z;n.x=x;n.z=z;for(let i=0;i<9;i++)C.kour(x+(n.x-x)*0+(e.x-x)*i/8,.5,z+(e.z-z)*i/8,1,.5,'#e8e0f0',2);ruch('uskok');if(++e.i<(f2?4:3)&&!sam){e.va+=PI/2+(R()-.5)*.5;slib(e,n)}else{n.st='jde';odd(e,.9);odd(n,.9)}}},
nevesta(e,dt,d,a,c){const G=C.G,h=G.h,n=e.druh;if(!n)return;if(kleci(e)){e.nehm=.1;e.wx=e.wz=0;if(e.t<=0)vstan(e);return}if(['tanci','slib'].includes(e.st)){if(kleci(n)||n.dead||n.st!='valcik'&&n.st!='slib')vol(e,.5);return}
 if(e.st=='jde'){toc(e,a,dt,9);const z=atan2(h.x-n.x,h.z-n.z),q=cil(h.x+sin(z)*6,h.z+cos(z)*6),b=atan2(q[0]-e.x,q[1]-e.z);if(hypot(q[0]-e.x,q[1]-e.z)>1)jdi(e,b);if(e.t<0){e.ak=e.ak=='ryze0'?'ryze':los(['ryze','kytice']);nap(e,.6,0,false,e.ak);ruch('nit')}return}
 if(e.st=='nap'){toc(e,a,dt,e.t>.2?8:0);if(e.t>0)return;if(e.ak=='ryze')for(let i=0;i<11;i++)kul('kapka',e,e.a+(i-5)*.13,8+(i%3)*2.4,{zl:i==5,t:3});else{const g=R()*6;for(let i=0;i<6;i++)lah('kvet',h.x+sin(g+i*1.047)*2.6,h.z+cos(g+i*1.047)*2.6,.8+i*.06,{r:1.25,x0:e.x,z0:e.z})}ruch('vyst',e);vol(e,par(e)?2.6:1.5)}},
// Zeměměřič: rozdělí pole na čtverce, vytyčí trojúhelník z kolíků a opraví hrdinovu polohu
mernik(e,dt,d,a,c){const G=C.G,h=G.h,f2=e.hp<e.max*(e.pf||.5),o=mist();if(f2&&!e.f2){faze(e);e.pl=-1.5;C.ui.vzal('The plot is getting smaller',true)}
 if(f2){e.pl=min(e.pl+dt*.32,min(o.x1-o.x0,o.z1-o.z0)/2-8.5);const p=max(.5,e.pl),n=e.pl<.5?1:0,X0=o.x0+p,X1=o.x1-p,Z0=o.z0+p,Z1=o.z1-p;[[X0,Z0,X1,Z0],[X1,Z0,X1,Z1],[X1,Z1,X0,Z1],[X0,Z1,X0,Z0]].forEach((q,i)=>cara(e,30+i,{typ:'snura',ax:q[0],az:q[1],bx:q[2],bz:q[3],w:.26,u:3,nab:n}))}

 if(e.st=='jde'){toc(e,a,dt,6);okraj(e,d<6?a+PI:d>10?c.sm:a+PI/2*e.sm);if(e.t<0){e.ak=los(['sit','hledi','koliky','oprava'].filter(q=>q!=e.ak&&q!=e.nez));nap(e,.62,0,false,e.ak);if(e.ak=='sit')ruch('nit')}return}
 if(e.st=='nap'){toc(e,a,dt,e.t>.2?7:0);if(e.t>0)return;
  if(e.ak=='sit'){const p=R()*2|0,n=f2?3:2;for(let j=0;j<n;j++)sachovnice((p+j)%2,.95+j*.92,j*.92);ruch('retez');e.st='odd';e.t=1+n*.8}
  else if(e.ak=='hledi'){const s=R()<.5?1:-1;for(let i=0;i<(f2?3:2);i++)pap(e,a-s*.9+i*(f2?2.094:PI),s*.62,2.6,.7);e.st='sviti';e.t=3.5}
  else if(e.ak=='koliky'){e.st='koliky';e.t=f2?2.1:1.7;e.vk=0;e.kol=[]}
  else{let x=o.x0+o.x1-h.x,z=o.z0+o.z1-h.z;for(let i=0;i<20&&(!volno(x,z)||D({x,z},h)<5);i++){x=o.x0+3+R()*(o.x1-o.x0-6);z=o.z0+3+R()*(o.z1-o.z0-6)}if(!volno(x,z)){vol(e,.3);return}e.cl_=[x,z];lah('znacka',x,z,.9,{r:1.1,nic:1});e.st='oprava';e.t=1.3;ruch('tajna')}return}
 if(e.st=='sviti'){if(e.t<=0)vol(e,.9);return}
 if(e.st=='koliky'){e.vk-=dt;const n=f2?5:4;if(e.vk<=0&&e.kol.length<n){e.vk=.36;const p={x:h.x+h.vx*.2,z:h.z+h.vz*.2};e.kol.push(p);lah('kolik',p.x,p.z,.42,{r:.85})}if(e.t<=0){for(let i=0;i<e.kol.length;i++){const p=e.kol[i],q=e.kol[(i+1)%e.kol.length],l=hypot(q.x-p.x,q.z-p.z);if(l>1.2)pruh(p.x,p.z,atan2(q.x-p.x,q.z-p.z),l,.9,.48+i*.1,{od:e})}ruch('nit');e.kol=null;odd(e,1.1)}return}
 if(e.st=='oprava'){if(e.t<=0){const[x,z]=e.cl_;C.kour(h.x,1,h.z,7,.7,['#fff','#c8d8e8'],4);h.x=h.bx=x;h.z=h.bz2=z;h.vx=h.vz=0;h.nez=max(h.nez,.25);C.S.srazka(h,.38);ruch('portal');C.fx({k:'kruh',x,z,r0:.4,r1:3,t:.3,m:.3,c:'#e8f0ff'});C.ui.vzal('Position corrected');for(let i=0;i<(f2?5:3);i++)lah('kolik',x+(i?sin(i*2)*2.4:0),z+(i?cos(i*2)*2.4:0),.62+i*.1,{r:1.35});vol(e,1.4)}}},
// Loutkářka: z tmy nad sálem visí jen její ruce. Dopadnou, pometou podlahu, tahají za drátky.
loutk(e,dt,d,a,c){const G=C.G,h=G.h,l=e.leva,f2=e.hp<e.max*(e.pf||.5),o=mist();if(!l)return;if(f2&&!e.f2)faze(e);l.hp=e.hp;l.max=e.max;l.f2=e.f2;ruka(e,l,dt,o);ruka(l,e,dt,o);
 if(e.st!='jde'||l.st!='jde'||e.t>0)return;e.ak=los(['dlan','smet','struny','loutky'].filter(q=>q!=e.ak&&q!=e.nez&&!(q=='loutky'&&G.foes.filter(f=>f.lout).length>=(f2?3:2))));e.i=0;
 if(e.ak=='dlan'){const r=D(e,h)<D(l,h)?e:l;dlan(r)}
 else if(e.ak=='smet'){const r=R()<.5?e:l,vod=R()<.6,n=f2?2:1;for(let i=0;i<n;i++){const q=i?(i%2?-1:1)*4.8:0;if(vod){const z=cl(h.z+q,o.z0+2.2,o.z1-2.2);pruh(o.x0,z,PI/2,o.x1-o.x0,4.2,.95+i*.55,{od:e,nab:i*.55});if(!i)r.smet={ax:o.x0,az:z,bx:o.x1,bz:z}}else{const x=cl(h.x+q,o.x0+2.2,o.x1-2.2);pruh(x,o.z0,0,o.z1-o.z0,4.2,.95+i*.55,{od:e,nab:i*.55});if(!i)r.smet={ax:x,az:o.z0,bx:x,bz:o.z1}}}r.st='smet';r.t=r.nt=.95*1.45+.35;ruch('nap',e)}
 else if(e.ak=='struny'){for(const r of[e,l]){r.st='struny';r.t=1.7}const n=f2?3:2,sv=R()*2|0;for(let j=0;j<n;j++){const v=(sv+j)%2,L=v?o.x1-o.x0:o.z1-o.z0,g=R()*2;for(let q=1+g;q<L;q+=3.1)v?pruh(o.x0+q,o.z0,0,o.z1-o.z0,.7,.8+j*.75,{od:e,nab:j*.75}):pruh(o.x0,o.z0+q,PI/2,o.x1-o.x0,.7,.8+j*.75,{od:e,nab:j*.75})}ruch('nit')}
 else{for(const r of[e,l]){r.st='struny';r.t=1.2}for(let i=0;i<(f2?2:1);i++){const m=misto(4,8),k=los(['kostra','strel','vdova','kostra']),q=nepr(k,m[0],m[1],.8,{lout:1});q.hp=q.max*=.75;q.pan=i?l:e}ruch('kosti')}},
loutl(e){e.wx=e.wz=0},
// Stará Markéta: zvon na vlastní stolici. Lopatou se dá rozezvučet, po třech ranách pukne.
marg(e,dt,d,a,c){const G=C.G,h=G.h,f2=e.hp<e.max*(e.pf||.5),o=mist();if(f2&&!e.f2)faze(e);e.kyv=(e.kyv||0)*exp(-1.6*dt);
 if(e.st=='jde'){e.a+=cl(uh(a-e.a),-1.6*dt,1.6*dt);if(d>3.4)jdi(e,c.sm);if(f2&&(e.st2=(e.st2||0)-dt)<0&&e.run>.3){e.st2=.4;G.zle.push({x:e.x,z:e.z,t:2.2})}if(e.t<0){e.ak=los(['uder','skok','valeni','srdce'].filter(q=>q!=e.ak&&q!=e.nez));e.i=0;if(e.ak=='valeni'){e.a=a;pruh(e.x,e.z,a,17,2.9,.8,{od:e})}nap(e,e.ak=='valeni'?.86:e.ak=='skok'?.45:.65,0,e.ak=='srdce',e.ak)}return}
 if(e.st=='nap'){if(e.ak!='valeni')e.a+=cl(uh(a-e.a),-2*dt,2*dt);if(e.t>0)return;
  if(e.ak=='uder'){G.vlny.push({x:e.x,z:e.z,r:1,v:6.6,m:18,h:0,mez:a+(R()-.5)*2.4,ms:f2?.54:.62,zv:1});if(f2&&e.i%2)G.vlny.push({x:e.x,z:e.z,r:-2.4,v:6.6,m:18,h:0,mez:a+(R()-.5)*2.4,ms:.58,zv:1});e.kyv=1.3;ruch('umir');C.otres(.7);if(++e.i<(f2?4:3))nap(e,.7,0,false,'uder');else odd(e,1.2)}
  else if(e.ak=='skok'){e.st='skok';e.t=1.05;ruch('uskok')}
  else if(e.ak=='valeni'){e.st='beh';e.t=1.5;ruch('vozik')}
  else{for(let i=0;i<(f2?3:1);i++)kul('srdce',e,e.a+(i?(i==1?-.5:.5):0),14,{zl:1,od2:4,t:5,r:.75});e.bezS=G.t+4;e.kyv=1;ruch('zvon');vol(e,1.7)}return}
 if(e.st=='skok'){const p=1-e.t/1.05;if(p<.6){[e.tx,e.tz]=cil(h.x,h.z,2)}e.x+=((e.tx??h.x)-e.x)*min(1,dt*7);e.z+=((e.tz??h.z)-e.z)*min(1,dt*7);e.y=sin(p*PI)*5;e.nehm=.05;if(e.t<=0){e.y=0;e.nehm=0;C.otres(1.6);C.stopni(.05);ruch('umir');e.kyv=1.4;C.kour(e.x,.2,e.z,18,1.2,'#b8a890',11);if(D(e,h)<2.8)C.rana(e.x,e.z,e.u);C.dopad(e.x,e.z,11);G.vlny.push({x:e.x,z:e.z,r:1,v:7,m:15,h:0,mez:a+(R()-.5)*2,ms:.5,zv:1});if(f2&&C.S.dl(e.x/2|0,e.z/2|0)==1&&!G.jamy.some(j=>hypot(j.x-e.x,j.z-e.z)<4)&&G.jamy.length<5){const j=C.jam.otevri({x:e.x,z:e.z});j.um=1}if(f2&&e.i++<1)nap(e,.4,0,false,'skok');else odd(e,1.2)}return}
 if(e.st=='beh'){e.wx=sin(e.a)*15;e.wz=cos(e.a)*15;if((e.st2=(e.st2||0)-dt)<0){e.st2=.1;G.zle.push({x:e.x,z:e.z,t:f2?3:1.6})}if(!e.zas&&d<e.r+.6){e.zas=1;C.rana(e.x,e.z,e.u)}if(e.nz==1&&e.t<1.3){C.otres(1.2);ruch('umir');e.kyv=1.4;e.a+=PI+(R()-.5)*1.2;if(e.i++<(f2?2:1)){e.zas=0;e.a=a;e.t=1.2;e.x+=sin(a)*.5;e.z+=cos(a)*.5}else{e.st='omr';e.t=1.6}}else if(e.t<=0)odd(e,.9)}},
// Shromáždění: jeden boss z jedenačtyřiceti lidí. S ubývajícím zdravím jich ubývá.
sbor(e,dt,d,a,c){const G=C.G,h=G.h,f2=e.hp<e.max*(e.pf||.5),o=mist();if(f2&&!e.f2){faze(e);e.sbH=e.hp;C.ui.vzal('They fall out of the crowd. Bury them',true)}if(f2&&e.sbH-e.hp>e.max*.08){e.sbH=e.hp;const b=R()*6.283,p=cil(e.x+sin(b)*3.6,e.z+cos(b)*3.6);(G.mrt||(G.mrt=[])).push({k:'novic',x:p[0],z:p[1],s:1.1,el:0,sb:1,t:7,m:7});ruch('kosti');C.kour(p[0],.6,p[1],7,.7,['#3a3028','#c8b48a'],4)}else if(f2&&e.hp>e.sbH)e.sbH=e.hp;e.rt=1.2;e.r+=((e.st=='prsten'?max(1.6,e.pr):e.st=='kriz'?2.4:1.9)-e.r)*min(1,dt*8);
 if(e.st=='jde'){e.sk='dav';toc(e,a,dt,5);if(d>4)jdi(e,c.sm);if(e.t<0){e.ak=los(['beran','prsten','kriz','zpev'].filter(q=>q!=e.ak&&q!=e.nez));e.i=0;if(e.ak=='beran')beran(e,a);else{e.sk=e.ak;nap(e,.7,0,false,e.ak)}}return}
 if(e.st=='nap'){if(e.t>0)return;
  if(e.ak=='beran'){e.st='beh';e.t=.85;ruch('vozik')}
  else if(e.ak=='prsten'){e.st='prsten';e.t=f2?3.6:3.9;e.cx=h.x;e.cz=h.z;e.mz=R()*6.283;e.vk=0;e.pr=7.6;ruch('duh')}
  else if(e.ak=='kriz'){e.st='kriz';e.t=f2?5:4;e.vk=0;e.va=R()*3;ruch('duh')}
  else{e.st='zpev';e.t=f2?3.6:2.9;e.vk=.1;e.strana=los([0,1,2,3]);e.mz=R()}return}
 if(e.st=='beh'){e.wx=sin(e.a)*17;e.wz=cos(e.a)*17;if(!e.zas&&d<2.1){e.zas=1;C.rana(e.x,e.z,e.u)}if(e.t<=0||e.nz==1){C.otres(.7);if(++e.i<(f2?3:2))beran(e,a);else odd(e,1)}return}
 if(e.st=='prsten'){e.vk+=dt;const n=e.vk<.95;if(!n){e.pr=max(1.1,e.pr-(f2?2.9:2.4)*dt);e.mz+=e.sm*.32*dt}else{e.cx+=(h.x-e.cx)*min(1,dt*3);e.cz+=(h.z-e.cz)*min(1,dt*3)}e.x+=(e.cx-e.x)*min(1,dt*5);e.z+=(e.cz-e.z)*min(1,dt*5);cara(e,1,{typ:'kruh',x:e.cx,z:e.cz,r:e.pr,mez:e.mz,ms:min(1.2,2/e.pr),w:.5,u:4,nab:n?1:0});if(e.t<=0||e.pr<=1.15){if(f2&&e.i++<1){nap(e,.5,0,false,'prsten')}else{e.sm*=-1;odd(e,1)}}return}
 if(e.st=='kriz'){e.vk+=dt;e.va+=e.sm*(e.vk<1?.2:f2?1.05:.8)*dt;jdi(e,a,1.2);const l=8.5;for(let i=0;i<2;i++){const b=e.va+i*PI/2;cara(e,1+i,{typ:'lide',ax:e.x-sin(b)*l,az:e.z-cos(b)*l,bx:e.x+sin(b)*l,bz:e.z+cos(b)*l,w:.45,u:4,nab:e.vk<1?1:0})}if(e.t<=0){e.sm*=-1;odd(e,1)}return}
 if(e.st=='zpev'){if((e.vk-=dt)<=0){e.vk=f2?.95:1.1;const s=e.strana,vo=s<2,L=vo?o.z1-o.z0:o.x1-o.x0,g=(e.mz=cl(e.mz+(R()-.5)*.6,.14,.86))*L;for(let q=.8;q<L;q+=1.35){if(abs(q-g)<2.1)continue;const x=vo?(s?o.x1-.6:o.x0+.6):o.x0+q,z=vo?o.z0+q:s==2?o.z0+.6:o.z1-.6;if(!C.S.pev(x,z))kul('nota',{x,z,s:0},vo?(s?-PI/2:PI/2):s==2?0:PI,7,{t:5,od:e})}ruch('varhany')}if(e.t<=0)odd(e,.9)}},
// Smrt: má tvář i zbraň toho, kdo si pro ni přišel. Ve tmě mu pomáhají stíny ostatních. Dokončit to jde jen lopatou.
prvni(e,dt,d,a,c){const G=C.G,h=G.h,o=mist(),f2=e.hp<e.max*.62;if(f2&&!e.f2){faze(e);G.noc=1;ruch('umir');C.ui.vzal('Night falls',true)}
 if(e.st!='kleci'&&e.hp<e.max*.1){e.st='kleci';e.t=1e9;e.dav=0;e.kx=e.kz=0;G.stin=null;G.kul=[];G.pruhy=[];G.lah=[];G.vlny=[];G.cary=[];for(const f of G.foes)if(f!=e)f.dead=1;zmiz(e,[G.mb?.x??e.x,G.mb?.z??e.z],['#ffffff','#b8c4d4']);e.vk=0}
 if(e.st=='kleci'){e.nehm=.1;e.wx=e.wz=0;e.vk+=dt;if(G.konecV!=null)C.smrt(e,0,{pohreb:1});else if(e.vk>2.4)C.obch.otevriKonec();return}
 if(e.prs){const q=e.prs;q.t-=dt;const n=q.t>2.1;cara(e,9,{typ:'kruh',x:q.x,z:q.z,r:max(1,7-(2.1-min(2.1,q.t))*2.9),mez:q.m,ms:.6,w:.45,u:4,nab:n?1:0});if(q.t<=0)e.prs=null}
 if(f2&&(e.sT=(e.sT??2)-dt)<=0){e.sT=4.3;stin(e.sP=los(Object.keys(PODPIS).filter(k=>k!=e.sP)),e)}
 hrdinsky(e,dt,d,a,c,1,()=>{if(R()<.36){nap(e,.6,0,false,los(['hroby','vlna']));return 1}return 0});
 if(e.st=='nap'&&['hroby','vlna'].includes(e.ut)&&e.t<=0){if(e.ut=='hroby'){for(let i=0;i<6;i++)lah('ruce',h.x+(i?R()*7-3.5:h.vx*.2),h.z+(i?R()*7-3.5:h.vz*.2),.62+i*.12,{r:1.3});ruch('zabod')}else{trhliny(e,e.x+sin(a),e.z+cos(a),a,f2?5:3,8);ruch('kamen')}vol(e,.7)}}};
const tan=(e,x,z,dt,u)=>{[x,z]=C.vArene(x,z);const k=min(1,dt*(3+u*14));e.x+=(x-e.x)*k;e.z+=(z-e.z)*k;e.vx=e.vz=0},
 slib=(e,n)=>{const h=C.G.h,g=e.va,p=cil(h.x+sin(g)*6.4,h.z+cos(g)*6.4,1),q=cil(h.x-sin(g)*6.4,h.z-cos(g)*6.4,1);zmiz(e,p,['#e8e0f0','#8a86a8']);zmiz(n,q,['#e8e0f0','#8a86a8']);e.a=atan2(q[0]-p[0],q[1]-p[1]);n.a=e.a+PI;pruh(p[0],p[1],e.a,hypot(q[0]-p[0],q[1]-p[1]),1.5,.6);e.st=n.st='slib';e.t=.6*1.45;n.t=99;ruch('napz',e)},
 beran=(e,a)=>{e.a=a;e.sk='beran';pruh(e.x,e.z,a,15,3,.72,{od:e});nap(e,.8,0,false,'beran')},
 vstan=e=>{const n=e.druh;if(n.dead||kleci(n))return;if(n.klek>0){e.t=1;return}e.zved=(e.zved||0)+1;e.hp=e.max*.35*.6**(e.zved-1);e.nehm=0;e.pul=0;e.klec=0;ruch('leci');C.fx({k:'blesk',x:n.x,z:n.z,x2:e.x,z2:e.z,t:.3,m:.3,c:'#f0d8ff'});C.ui.vzal('Raised again');vol(e,.6)};
const dlan=r=>{const h=C.G.h,p=cil(h.x+h.vx*.3,h.z+h.vz*.3,1.6);r.cil_=p;lah('dlan',p[0],p[1],.72,{r:2.15});r.st='dlan';r.t=r.nt=.72*1.45;ruch('nap',r)};
// pohyb jedné ruky: visí po straně hrdiny, padá na podlahu, přejede sál
function ruka(r,j,dt,o){const G=C.G,h=G.h,H=r.k=='loutk'?r:j,s=r.k=='loutk'?1:-1,k=min(1,dt*3.4);r.vx=r.vz=r.wx=r.wz=0;r.a=0;r.f+=0;r.nehm=r.y>3.4?.05:0;if(r.k=='loutl')r.t-=0;
 const jdi_=(x,z,y,v=k)=>{r.x+=(x-r.x)*v;r.z+=(z-r.z)*v;r.y=(r.y||0)+(y-(r.y||0))*min(1,v*1.6)};
 if(r.st=='dlan'){const p=1-max(0,r.t)/r.nt;jdi_(r.cil_[0],r.cil_[1],p>.86?0:3.1,min(1,dt*(p>.86?26:9)));if(r.t<=0){r.y=0;C.otres(1.1);C.dopad(r.x,r.z,H.f2?9:6);ruch('vybuch');r.st='lezi';r.t=1.25}return}
 if(r.st=='lezi'){r.y=0;if(r.t<=0){if(H.f2&&H.i++<2&&j.st=='jde')dlan(j);r.st='jde';r.t=r==H?.8:0}return}
 if(r.st=='smet'){const q=r.smet,p=1-max(0,r.t)/r.nt,u=cl((p-.74)/.26,0,1);if(p<.7)jdi_(q.ax,q.az,1.2,min(1,dt*6));else{r.x=q.ax+(q.bx-q.ax)*u;r.z=q.az+(q.bz-q.az)*u;r.y=.1}if(r.t<=0){r.st='lezi';r.t=.7}return}
 if(r.st=='struny'){jdi_(cl(h.x+s*5,o.x0+1,o.x1-1),o.z0+2,2.6);if(r.t<=0){r.st='jde';r.t=r==H?1.2:0}return}
 if(r.st!='jde'){jdi_(r.x,r.z,.2);return}
 jdi_(cl(h.x+s*(4.4+.5*sin(G.t*1.3)),o.x0+1.2,o.x1-1.2),cl(h.z-2.6+.6*sin(G.t*1.7+s),o.z0+1.2,o.z1-1.2),1.5+.25*sin(G.t*2+s))}
Object.assign(AI2,kultAI(C,{...F,cara,mist,volno}),tajniAI(C,{...F,cara,mist,volno}));
// ---------- vyvolání bosse i s doprovodem ----------
// kdy souboj začal, pamatuje si boss sám (trofeje.js)
function vyvolej(k,x,z,sn){const e=vyvolej_(k,x,z,sn);e.tB=C.G.cas;return e}
function vyvolej_(k,x,z,sn){const G=C.G;if(k=='novo'){const q=cil(x+4,z),e=nepr('zenich',x,z,sn),n=nepr('nevesta',q[0],q[1],sn);e.druh=n;n.druh=e;povaha(e,k);return e}if(k=='loutk'){const e=nepr('loutk',x+3,z,sn,{y:2}),l=nepr('loutl',x-3,z,sn,{y:2});e.leva=l;l.tel=e;l.t=0;povaha(e,k);return e}const e=nepr(k,x,z,sn,k=='zvoboss'?{mdl:'zvonik_boss'}:{});if(k=='prvni'){e.zbr=G.nejZbr?.()||G.h.zbr[0].id;G.noc=0}povaha(e,k);return e}
// Povahy: od druhého setkání má boss při každém běhu jinou náladu a jeden ze svých útoků nepoužije. [věta pod jménem, co se děje]
const UTOKY={brez:['sek','hod','smyk','strhni'],bvdo:['kruh','spir','led','jehly','plac'],kat:['skok','hod','kruh'],potap:['hod','miny','sani'],novo:['valcik','slib','ryze'],mernik:['hledi','koliky','oprava','sit'],loutk:['dlan','smet','struny'],marg:['uder','skok','valeni','srdce'],sbor:['beran','prsten','kriz','zpev'],opat:['kosa','struny','ruce'],zvoboss:['slehy','stah','brich']},
 POVAHY={ozvena:'It remembers how the others fought.',doprovod:'It did not come alone tonight.',zvon:'The bell rings for it.',jamy:'It has dug a few graves already.',spech:'It is in a hurry tonight.',zavoj:'It waits until you strike first.'};
function povaha(e,k){const G=C.G;if(!UTOKY[k]||!G.zkus&&!G.bossV?.[k])return;e.nez=los(UTOKY[k]);let l=Object.keys(POVAHY).filter(q=>q!=G.posPov&&!(k=='loutk'&&q=='zavoj')&&!(G.mn.stin&&q=='ozvena')&&!(G.patro<1&&['ozvena','doprovod','zvon'].includes(q)));e.pov=G.posPov=los(l);
 // povaha ztěžuje rozhodováním, ne výdrží
 for(const q of[e,e.druh])if(q)q.hp=q.max*=e.pov=='zavoj'||e.pov=='jamy'?.95:.87;
 if(e.pov=='spech'){e.pf=.7;if(e.druh)e.druh.pf=.7}if(e.pov=='zavoj'){e.t=5}
 if(e.pov=='jamy')G.casy.push({t:.1,f:()=>{const o=mist();for(let i=0,g=0;i<3&&g<60;g++){const x=o.x0+3+R()*(o.x1-o.x0-6),z=o.z0+3+R()*(o.z1-o.z0-6);if(volno(x,z,1.6)&&D({x,z},G.h)>4&&!G.jamy.some(j=>hypot(j.x-x,j.z-z)<4)){C.jam.otevri({x,z}).um=1;i++}}}});
 if(e.pov=='doprovod')druzina(e)}
const druzina=e=>{const G=C.G;for(let i=0;i<2;i++){const q=misto(6,11),k=los(['kostra','pes','strel','zvonik','havir'].filter(k=>k!='zvonik'||G.vi>5)),m=nepr(k,q[0],q[1],1.2+i*.3);m.hp=m.max*=.8}};
// povahy, které běží celý souboj
function krokPovaha(dt){const G=C.G,e=G.boss;if(!e||e.dead||e.sn>0||e.klek>0||!e.pov||G.stav!='hra')return;
 if(e.pov=='ozvena'&&(e.pvT=(e.pvT??9)-dt)<=0){e.pvT=13;losStin(e,G.bossK)}
 else if(e.pov=='zvon'&&(e.pvT=(e.pvT??10)-dt)<=0){e.pvT=14;const o=mist(),x=(o.x0+o.x1)/2,z=(o.z0+o.z1)/2,a=atan2(G.h.x-x,G.h.z-z);G.vlny.push({x,z,r:.4,v:5.4,m:24,h:0,mez:a+(R()-.5)*2,ms:.55,zv:1});ruch('zvon');C.otres(.5);for(const m of G.mrt||[])m.t=max(.7,m.t-2)}
 else if(e.pov=='doprovod'&&e.f2&&!e.pvD){e.pvD=1;druzina(e)}}
const vetaP=e=>e?.pov?POVAHY[e.pov]:'';
// stín bosse: předvede jeden jeho útok a zmizí. Na poli je volá první hrobník, na poslední svíci každý boss.
function stin(k,e){const G=C.G,h=G.h,q=misto(5,9);G.stin={k,x:q[0],z:q[1],t:2.2,a:atan2(h.x-q[0],h.z-q[1])};C.kour(q[0],1,q[1],10,1,['#1a2030','#3a4660'],5);ruch('duh');PODPIS[k](k=='sbor'?e:{x:q[0],z:q[1],s:1,k:'prvni',hp:9})}
const losStin=(e,krom)=>stin(e.sP=los(Object.keys(PODPIS).filter(k=>k!=e.sP&&k!=krom&&k!='sbor')),e);
function krokStin(dt){krokPovaha(dt);const G=C.G,e=G.boss;if(G.stin&&(G.stin.t-=dt)<=0)G.stin=null;if(!e||e.dead||e.sn>0||!G.mn.stin||e.k=='prvni'||G.stav!='hra'||e.st=='kleci')return;if((G.stT=(G.stT??7)-dt)<=0){G.stT=9;losStin(e,G.bossK)}}
return{AI2,cara,vetaP,krokCary,krokStin,vyvolej,kleci}}
export const vCare=(q,x,z,o)=>{if(q.r){const l=hypot(x-q.x,z-q.z);if(abs(l-q.r)>q.w+o)return false;return!(q.mez!=null&&abs(uh(atan2(x-q.x,z-q.z)-q.mez))<q.ms)}const dx=q.bx-q.ax,dz=q.bz-q.az,l=dx*dx+dz*dz||1e-6,t=cl(((x-q.ax)*dx+(z-q.az)*dz)/l,0,1);return hypot(q.ax+dx*t-x,q.az+dz*t-z)<q.w+o};
