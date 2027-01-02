// Styl boje povolání: každé povolání má jednu vlastní mechaniku. Tady jsou jen pravidla, kresbu dělá stylyObraz.js, duchy média sbor.js.
// Mechanika je sada háčků jako u relikvií (C.Q), volají se jen háčky povolání, za které se hraje (G.rem). Stav drží h.sy, mimo souboj sám vyprchá a do uložení nepatří.
// Nový háček připiš do HACKY, číselný i do CISLA (bez povolání vrací 1). Hra volá navíc C.sy.beh (rychlost), zarK (cena sekundárního útoku), cd (čekání kouzel), kouzlem (koho kouzlo zasáhlo) a povel (tlačítko havrana).
import{mira,sin,cos,atan2,hypot,min,max,abs,floor,round,R,D,los,RUKA}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ZB}from'./zbrane.js';import{sbor}from'./sbor.js';
// n název, vl vlastní zbraň (na začátku běhu je vždy v nabídce, i když ještě není odemčená) a vt pravidlo, které platí jen v rukou svého povolání (vlastni), vs násobek jejích ran tamtéž (srovnává zbraně, které jsou samy o sobě slabší), v jedna věta při výběru povolání, rada jedna věta v prvním boji, c barva, zb zbraně a st posily, které se nabízejí častěji
export const STYL={
hrobnik:{n:'Give and take',v:'The shovel loads blessed rounds into the gun, and close shots sharpen the shovel for the next swing.',rada:'Strike with {sek}: the next shots hit harder. Close shots sharpen the shovel',c:'#a9ecc2',vl:'brok',vt:'After a shovel strike the first shot fires both barrels.',zb:['brok','revo','puska','kuse','dvoj','sekr'],st:['lopata','sila','tempo','zivot']},
kopac:{n:'Crust',v:'Every close hit packs clay onto your coat. The third strike in a row spends it all in one crushing blow.',rada:'Strike three times in a row with {sek}. Clay on your coat makes the third blow heavier',c:'#d9a06c',vl:'palc',vt:'Every blow packs twice the clay.',zb:['brok','kosa','cep','zvek','bic','mec','palc','srpy'],st:['lopata','pancir','zivot','regen']},
posel:{n:'Gears',v:'A perfect reload shifts you up a gear: faster shots, faster feet. Getting hit shifts you down.',rada:'While reloading, press {strel} again when the light turns. Each one shifts you up a gear',c:'#6eeaff',vl:'revo',vs:1.2,vt:'A perfect reload shifts up two gears.',zb:['revo','dvoj','samo','brok','hreb','luk'],st:['tempo','pohyb','krit','dosah']},
zvonik:{n:'Echo',v:'A secondary attack keeps ringing. Release the next one on the beat and it costs almost nothing.',rada:'The bell above you swings. Press {spec} when it strikes to ring again',c:'#c2a8ff',vl:'zvek',vs:1.6,vt:'The last toll of a magazine starts the echo for free.',zb:['zvek','pist','ladi','cep','kadi','mozd'],st:['zar','vybuch','dosah','zivot']},
vdovec:{n:'Two griefs',v:'Shots mark the dead with one element. Dodge or reload to change it, and the second element sets the mark off.',rada:'{skok} changes the element in your weapon. Two different ones on the same enemy burst',c:'#8fe6ff',vl:'slzy',vs:1.4,vt:'Every burst freezes those around it.',zb:['hromn','slzy','svice','flas','lucr','roj'],st:['zivly','vybuch','tempo','krit']},
kramar:{n:'Stakes',v:'Put coins on the next few seconds: stronger shots, and every kill pays back. Get hit and the stake is gone.',rada:'{havran} puts coins on the next kills. Three steps up, and a hit loses it all',c:'#efdcae',vl:'dvoj',vt:'It never runs dry while a stake is running.',zb:['dvoj','samo','revo','flin','lebk','zalm'],st:['sklizen','sila','krit','tempo']},
medium:{n:'The gathering',v:'Those who fall near you rise as your spirits. Send them at one enemy, then let them burst.',rada:'{havran} sends the spirits at your target. Press it again and they burst',c:'#8ff0d0',vl:'lebk',vs:1.6,vt:'Twice as many of the small dead rise.',zb:['lebk','roj','harp','kuse','zalm','ladi'],st:['duch','sila','zivly','zivot']}};
// uzly stromu, které mechaniku rozvíjejí: [popis, ikona]; do stromů je zařazuje talenty.js
export const SYUM={
hr_dus:['A blessed round that kills loads two more.','k_nab'],hr_zne:['Burying someone fills the gun with blessed rounds.','l_lec'],hr_kri:['The last blessed round always crits.','kl_jed'],
hr_usk:['A dodge puts a full edge on the shovel.','d_sil'],hr_stit:['A strike with a full edge grants a shield against one hit, at most every 8 s.','s_stit'],hr_vze:['The surge after a burial lasts twice as long.','r_lec'],
hr_vyb:['A strike with a full edge ends in a blast.','k_vyb'],hr_mis:['Shots sharpen the shovel from any distance.','z_dal'],hr_vln:['A strike with a full edge sends a shockwave along the ground.','l_vlna'],
kp_dva:['The crushing blow already comes with every second strike.','l_rych'],kp_vln:['The crushing blow sends a shockwave along the ground.','l_vlna'],kp_dal:['You lunge at enemies from twice as far.','b_beh'],
kp_sed:['Clay stays on three times as long.','r_stit'],kp_odl:['A piece that breaks throws everyone nearby back.','r_vlna'],kp_zac:['Every fight starts with three pieces of clay.','r_zem'],
kp_jam:['A crushing blow with a full crust opens a pit under the target.','kl_zeme'],kp_dor:['Killing with the crushing blow returns half of the clay.','l_lec'],kp_str:['Shots at arm’s length pack clay twice as fast.','z_bli'],
ps_dva:['The first perfect reload of a fight shifts up two gears.','a_sta'],ps_zpo:['A perfect reload slows time for half a second.','kl_hod'],ps_drz:['Gears last twice as long.','s_rych'],
ps_pos:['In third gear and above the last round of a magazine always crits.','kl_jed'],ps_zab:['A kill with the last round reloads at once.','k_nab'],ps_min:['A missed reload costs no gear.','p_ryc'],
ps_usk:['A perfect dodge shifts you up a gear.','d_vlk'],ps_ran:['The first hit in a fight costs no gear.','d_lec'],ps_max:['In top gear every third shot is fired twice.','a_ryc'],
zv_dl:['The echo can be caught one more time.','s_dvoj'],zv_ble:['Every beat calls lightning on one ringing enemy.','kl_bou'],zv_kou:['A release on the beat cuts spell cooldowns by 3 s.','k_kou'],
zv_sir:['The beat is half again as long.','m_rych'],zv_nab:['A release on the beat reloads the weapon.','kl_sklad'],zv_str:['A release on the beat clears nearby shots.','a_stit'],
zv_omr:['A release on the beat stuns everyone close by.','s_omr'],zv_pul:['Ringing enemies share half of the damage instead of a third.','kl_zvon'],zv_lop:['Shovel strikes make enemies ring.','l_zar'],
vd_ret:['A burst marks everyone nearby with the newer element.','kl_poh'],vd_ctv:['Dodging marks everyone you pass with your element.','d_hor'],vd_kou:['A burst cuts spell cooldowns by twice as much.','m_rych'],
vd_obl:['Bursts reach a third farther.','kl_dul'],vd_dva:['Every fourth burst goes off twice.','kl_dvoj'],vd_dal:['Killing a marked enemy passes its mark to two others.','kl_nos'],
vd_lec:['A burst heals 1 health, at most every 4 s.','m_lec'],vd_tri:['Hits with the same element deepen the mark, up to three times. Each step makes the burst 30% stronger.','z_jed'],vd_stp:['A burst leaves you quick for 2 s.','d_sil'],
km_lev:['Stakes cost a third less.','e_sle'],km_pro:['Every kill during a stake adds 2 s instead of 1.','e_uro'],km_dva:['The hired hand stays twice as long.','kl_dvo'],
km_ztr:['A hit lowers the stake by one step instead of ending it.','h_kuze'],km_vys:['At the highest stake every fourth shot crits.','z_prvni'],km_dlu:['Without coins you can stake 2 health instead.','kl_dlu'],
km_cas:['A stake lasts 4 s longer.','e_odm'],km_nab:['A kill during a stake reloads half of the magazine.','a_sta'],km_zac:['Every fight starts with a stake on the house.','e_zak'],
md_vic:['One more spirit may follow you.','kl_sbo'],md_dlo:['Spirits stay half again as long.','a_hn'],md_hor:['Every second of the small dead rises, not every fourth.','k_leb'],
md_str:['Every spirit swallows one enemy shot.','a_stit'],md_omr:['Sent spirits stun whoever they reach.','d_omr'],md_tah:['The burst pulls enemies in first.','kl_zrc'],
md_obe:['Whoever dies in the burst rises as a spirit.','kl_vude'],md_dva:['One more spirit may follow you, and they arrive quicker.','kl_dvo'],md_nab:['Each spirit that bursts reloads a quarter of the magazine and gives 8% charge.','a_sta']};
const HACKY='uskok dokonaly dokonale lopata lopN hitLop poprava zabiti nasobek sila tempo beh prebiti prebito vystrel silaS special zraneni obrana pohrbeno kouzlo boj konec krok zasah vabi cenaV'.split(' '),CISLA=new Set('lopN nasobek sila tempo beh prebiti vystrel silaS obrana cenaV'.split(' '));
// živly vdovce: barva značky
export const PRVKY={ohen:['Fire','#ffb07c'],mraz:['Frost','#8fe6ff'],mor:['Plague','#b4f04e'],blesk:['Lightning','#b99cff']};
// dvojice živlů v abecedním pořadí klíčů: název výbuchu
export const DVOJE={'mraz+ohen':'Steam','mor+ohen':'Burning plague','blesk+ohen':'Thunderclap','mor+mraz':'Glass rot','blesk+mraz':'Ice chain','blesk+mor':'Convulsion'};
export const SAZ=[0,5,9,15],DOBA_Z=1.5;
export function styly(C){
const S=()=>C.G.h.sy||(C.G.h.sy={}),u=k=>C.G.um[k]||0,sl=()=>mira('rel',C.G.vi)*(1+C.stat('sila')/200),boj=()=>C.G.boj&&!C.G.boj.kon&&!C.G.dvur,
ziva=e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.klam&&!e.jam,kol=(o,r)=>C.G.foes.filter(e=>ziva(e)&&D(e,o)<r+e.r),mel=w=>!!ZB[w.id].mel,
// mechanika poprvé předvedla, co umí: rada zmizí
umi=()=>{C.G.syN=(C.G.syN||0)+1},
// dosažení stupně: zvuk, vibrace a záblesk u postavy
hot=(z,v=1,o)=>{const h=C.G.h;ruch(z,o);C.chvej?.(.25*v,.6*v,60+40*v);C.svetlo(h.x,1.3,h.z,3.4,STYL[C.G.rem].c,.16)};
const vlastni=w=>!!w&&w.id==STYL[C.G.rem]?.vl;
const jeho=(b,w)=>w&&w==C.zb()&&!b?.ne&&!b?.du;
const T={};
// ---------- Gravedigger: lopata nabíjí zbraň, zbraň brousí lopatu ----------
// s.n požehnané rány jako podíl zásobníku (1 = celý), s.o ostří lopaty 0 až 1, s.v vzepětí po pohřbu
T.hrobnik={
boj(){S().n=max(S().n||0,0)},
lopata(){const s=S();s.os=s.o||0;if(boj())C.G.h.scd*=.8},
lopN(){return 1+1.3*(S().os||0)},
hitLop(e){const h=C.G.h,s=S(),w=C.zb(),prv=s.sh!==h.sh;if(!prv){s.n=min(1,(s.n||0)+.1);return}s.sh=h.sh;const b=s.n||0;s.n=min(1,b+.45);if(!mel(w)){w.nab=min(max(w.nab,w.s.nab),w.nab+Math.ceil(w.s.nab*.34));w.pre=0}if(vlastni(w))s.hl=1;umi();hot('hr_nab',b<.9&&s.n>=.9?1.4:.7);
 if((s.os||0)>.95){const a=atan2(e.x-h.x,e.z-h.z);ruch('hr_rez');C.stopni(.045);C.otres(.5,a);if(u('hr_vyb'))C.G.casy.push({t:.05,f:()=>C.vybuch(e.x,e.z,2.1,4.5*sl(),{c:'#a9ecc2'})});if(u('hr_stit')&&!(s.stT>C.G.t)){s.stT=C.G.t+8;h.stit=max(h.stit||0,1);ruch('cink')}if(u('hr_vln'))vlna(h,4)}s.o=0},
poprava(e){this.hitLop(e)},
vystrel(w){const s=S();s.poz=0;if(!(s.n>0)||!boj())return 1;s.poz=1;s.n=max(0,s.n-1/max(1,w.s.nab));if(s.n<.02){s.n=0;if(u('hr_kri'))w.prv=1}s.zab=C.G.t+.5;jiskra();/* rychlá zbraň zní jen každou druhou až třetí ranou a tišeji */if(!(s.raZ>C.G.t)||s.hl){s.raZ=C.G.t+.14;ruch('hr_rana',{gain:s.hl?1.3:min(1,.55+w.s.kad*1.6)})}if(s.hl){/* obě hlavně */s.hl=0;if(vlastni(w)){const h=C.G.h;C.otres(.45,h.a);C.chvej?.(.7,.5,90);return 2.7}}return 1.55},
zasah(e,b,kr,w){const h=C.G.h,s=S();if(!jeho(b,w)||D(e,h)>5.6&&!u('hr_mis'))return;const q=min(.3,w.s.kad*.62/(w.s.ks>2?w.s.ks*.45:1)),b0=s.o||0;s.o=min(1,b0+q);h.scd-=q*.7;if(b0<1&&s.o>=1){ruch('hr_ostri');C.chvej?.(0,.5,50);s.leT=C.G.t}},
zabiti(e,a,o){const s=S();if(u('hr_dus')&&s.zab>C.G.t&&!o.lop)s.n=min(1,(s.n||0)+2/max(1,C.zb().s.nab))},
pohrbeno(n,c){const s=S();if(!c||!boj())return;s.v=s.vM=4*(u('hr_vze')?2:1);if(u('hr_zne'))s.n=1;hot('nabitoS',1.2)},
uskok(){if(u('hr_usk')&&boj())S().o=1},
tempo(){return S().v>0?1.25:1},beh(){return S().v>0?1.16:1},
krok(dt){const s=S();if(s.v>0)s.v-=dt;if(!boj()){s.o=max(0,(s.o||0)-dt*.2);s.n=max(0,(s.n||0)-dt*.06)}}};
// kus světla u ústí, když letí požehnaná rána
const jiskra=()=>{const h=C.G.h;if(!C.sim)C.jiskry(h.x+sin(h.a)*1.2,1.25,h.z+cos(h.a)*1.2,3,'#c8ffdc',13,h.a,.5)};
const vlna=(h,d)=>C.G.moje.push({typ:'vlna',x:h.x,z:h.z,y:.6,vx:sin(h.ska)*18,vz:cos(h.ska)*18,d:d*sl(),r:1,t:.5,m:.5,k:9,pr:99,od:0,nav:0,ret:0,hit:new Map});
// ---------- Digger: krunýř z hlíny a drtivá rána ----------
// Hlína je společná série úderů ze zbraní nablízko (C.nab.serie, h.ryt 0 až 10): kus hlíny jsou dva body. Jiný čítač kopáč nemá.
// s.r kolikátý úder řady, s.rt dokdy řada platí, s.tez kolik kusů tahle rána spotřebuje
const MA={max:10,get n(){return C.G.h.ryt||0},pridej(n){const h=C.G.h;h.ryt=max(0,min(10,(h.ryt||0)+n))},vybij(z=0){const h=C.G.h;h.ryt=min(h.ryt||0,z)}},ser=()=>C.nab?.serie||MA,kusu=()=>floor(ser().n/2+.001),MAXK=()=>5;
const drz=()=>{const h=C.G.h;h.rytT=max(h.rytT||0,C.G.t+(u('kp_sed')?14:4.5))},hlina=n=>{const s=S(),b=kusu();ser().pridej(2*n);drz();if(kusu()>b){/* plný krunýř ohlásí kp_plny v nablizko.js */if(kusu()<5)ruch('kp_hlina',{i:kusu()-1});C.chvej?.(.2,.25,45);s.kT=C.G.t;if(!C.nab&&kusu()>=5)hot('kp_plny')}};
T.kopac={
boj(){if(u('kp_zac')&&ser().n<6)hlina(3-ser().n/2)},
lopata(){const G=C.G,h=G.h,s=S();if(!boj())return;const n=u('kp_dva')?2:3;s.r=G.t<(s.rt||0)?(s.r||0)%n+1:1;s.tez=s.r==n?kusu():0;h.scd*=s.tez?1.05:.6;
 // výpad: lopata dotáhne hrdinu k cíli, na který by jinak nedosáhla
 const c=C.zm?.cil&&ziva(C.zm.cil)?C.zm.cil:C.cil(h.a,.75);if(c&&!c.mir){const d=D(c,h)-c.r;if(d>1.5&&d<5.2*(u('kp_dal')?1.9:1)&&C.S.suse(h.x,h.z,c.x,c.z)){s.la=h.a=h.ska=atan2(c.x-h.x,c.z-h.z);s.lt=.13;s.lv=(d-1)/.13/.74}}
 if(s.tez){ruch('uskok');C.chvej?.(.5,.2,80)}},
lopN(){const s=S();return s.tez?1+.31*s.tez:1},
hitLop(e){const h=C.G.h,s=S();if(s.sh===h.sh){if(!s.tez)hlina(.34);return}s.sh=h.sh;s.rt=C.G.t+2.1;if(s.tez)drt(e);else{hlina(1);C.chvej?.(.35,.2,50)}},
poprava(e){this.hitLop(e)},
zasah(e,b,kr,w){const h=C.G.h,s=S();if(!boj())return;/* zbraň nablízko sérii přidává sama */if(w&&mel(w)&&!b){if(vlastni(w)&&s.mn!==h.melN){s.mn=h.melN;hlina(1)}drz();s.rt=C.G.t+2.1;return}if(jeho(b,w)&&D(e,h)<3.8+e.r)hlina(min(.34,w.s.kad*.42/(w.s.ks>2?w.s.ks*.5:1))*(u('kp_str')?2:1))},
zabiti(e,a,o){const s=S();if(u('kp_dor')&&o.lop&&s.tz>C.G.t)hlina((s.tzN||0)/2),s.tz=0},
obrana(){return 1-.065*kusu()},
zraneni(){const h=C.G.h;if(kusu()<1)return;if(!C.nab)ser().pridej(-2);ruch('kp_ztr');if(!C.sim)C.kour(h.x,1.1,h.z,5,.5,['#6a4c34','#8a684a'],4);if(u('kp_odl')){C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:4,t:.25,m:.25,c:'#d9a06c'});for(const e of kol(h,3.6))if(!e.boss)C.fy.odhod(e,atan2(e.x-h.x,e.z-h.z),11)}},
krok(dt){const G=C.G,h=G.h,s=S();if(s.lt>0){s.lt-=dt;if(h.sk<=0){h.vx=sin(s.la)*s.lv;h.vz=cos(s.la)*s.lv}}
 // odražený zlatý útok řadu doplní: další rána je drtivá
 if((G.odr||0)>(s.od??G.odr??0)&&boj()){hlina(2);s.r=(u('kp_dva')?2:3)-1;s.rt=G.t+3;hot('parir')}s.od=G.odr||0;if(!C.nab&&h.ryt>0&&!(h.rytT>G.t))h.ryt=max(0,h.ryt-dt*4)}};
// drtivá rána: kusy krunýře odletí do okolí
function drt(e){const G=C.G,h=G.h,s=S(),n=s.tez,a=h.ska,x=h.x+sin(a)*1.9,z=h.z+cos(a)*1.9,r=2.4+.22*n,pl=n>=MAXK();umi();s.tz=G.t+.25;s.tzN=n;ser().vybij(0);s.r=0;s.drT=G.t;ruch(pl?'kp_drtP':'kp_drt');C.stopni(.04+.012*n);C.otres(.5+.12*n,a);C.chvej?.(1,.6,130+20*n);C.vy.vrat(6+2*n);
 const d=2.1*mira('lop',G.vi)*(1+C.stat('lopata')/100)*(.6+.3*n);for(const f of kol({x,z},r))if(!h.sh.has(f)){h.sh.add(f);C.zran(f,d,atan2(f.x-x,f.z-z),13,{lop:1})}
 C.fy.vlna(x,z,r+1.5,min(1,.4+.1*n));C.tlak(x,.6,z,.3+.1*n);if(!C.sim){C.ef.kresba(1,x,z,1.3+.22*n,3.2,'#4a3322',.9);C.kour(x,.3,z,8+2*n,.9,['#6a4c34','#54463a','#8a684a'],6);C.trosky(x,z,8+4*n);C.syO?.drt(x,z,a,n)}
 if(u('kp_vln'))vlna(h,2+n);if(pl&&u('kp_jam')&&C.S.dl(x/2|0,z/2|0)==1&&!G.jamy.some(j=>hypot(j.x-x,j.z-z)<2.6)&&!C.S.blizko(x,z).some(o=>hypot(o.x-x,o.z-z)<o.r+1))C.jam.otevri({x,z})}
// ---------- Messenger: převody ----------
// s.g převod 0 až 5, s.gt za jak dlouho sám klesne. Dokonalé přebití hlásí Q.dokonale(w) z pocit.js, minutí w.pkZ
const radit=n=>{const G=C.G,s=S(),b=s.g||0;s.g=max(0,min(5,b+n));if(s.g>=b)s.gt=12*(u('ps_drz')?2:1);if(s.g==b)return;s.gT=G.t;s.gS=n>0?1:-1;if(n>0){umi();hot('ps_rad',.6+.2*s.g,{i:s.g-1})}else{ruch('ps_ztr');C.chvej?.(.5,0,70)}};
T.posel={
boj(){S().prv=1;S().prR=0},
dokonale(w){const s=S();if(!boj())return;radit((s.prv&&u('ps_dva')?2:1)+(vlastni(w)?1:0));s.prv=0;if(u('ps_zpo')){C.G.zl=max(C.G.zl,.5);C.G.zlC=max(C.G.zlC,.5)}},
dokonaly(){if(u('ps_usk')&&boj())radit(1)},
vystrel(w){const G=C.G,s=S(),g=s.g||0;let m=1;if(w.nab<=0){s.po=G.t+max(.35,w.s.t);m*=1+.08*g;if(u('ps_pos')&&g>=3)w.prv=1}if(u('ps_max')&&g>=5&&boj()&&(s.vN=(s.vN||0)+1)%3==0)G.casy.push({t:.05,f:()=>C.salva(w,G.h.a,.8)});return m},
zabiti(e,a,o){const s=S(),w=C.zb();if(s.po>C.G.t&&C.strz?.w==w&&boj()){s.po=0;radit(1);if(u('ps_zab')&&w.pre>0){w.pre=0;w.nab=w.s.nab;ruch('nabito')}}},
tempo(){return 1+.09*(S().g||0)},beh(){return 1+.035*(S().g||0)},prebiti(){return 1+.05*(S().g||0)},
zraneni(){const s=S();s.raT=C.G.t+.1;if(!boj())return;if(u('ps_ran')&&!s.prR){s.prR=1;return}radit(-1)},
krok(dt){const G=C.G,h=G.h,s=S(),w=C.zb();
 // zbraň nablízko se nepřebíjí: převod dá závěr při plné sérii (série se jím vybije) a odražený zlatý útok
 if(mel(w)&&boj()){if((s.ry||0)>9.9&&(h.ryt||0)<3.1&&!(s.raT>G.t))radit(1);if((G.odr||0)>(s.od??G.odr??0))radit(1)}s.ry=h.ryt||0;s.od=G.odr||0;
 if(w.pkZ!==s.pkZ){const prv=s.pkZ===undefined&&s.pkW!==w;s.pkZ=w.pkZ;if(!prv&&s.pkW===w&&!u('ps_min')&&boj())radit(-1);s.pkW=w}if(s.g>0&&(s.gt-=dt*(boj()?1:.5))<=0){s.g--;s.gt=3;s.gT=C.G.t;s.gS=-1;if(boj())ruch('ps_ztr',{gain:.55})}}};
// ---------- Bell ringer: dozvuk ----------
// s.t0 kdy zvon udeřil, s.kon kdy dozní, s.ch kolikátý dozvuk v řadě, e.zniT dokdy nepřítel zní
const SIR=()=>.25*(u('zv_sir')?1.5:1),NEJ=()=>3+(u('zv_dl')?1:0),PODIL=()=>u('zv_pul')?.5:.33;
const doba=()=>{const G=C.G,s=S();if(!(s.kon>G.t))return 0;const q=(G.t-s.t0)/DOBA_Z,n=round(q);return n>=1&&abs(q-n)*DOBA_Z<SIR()?n:0},zni=()=>{const s=S();return doba()&&(s.ch||0)<NEJ()};
const rozezni=(e,t)=>{if(e.k=='lihen')return;if(!(e.zniT>C.G.t))e.rH=e.hp;e.zniT=max(e.zniT||0,C.G.t+t)};
T.zvonik={
boj(){const w=C.zb();w.zar=max(w.zar,min(70,C.zarM(w)));S().kon=0},
cenaV(k){return k=='spec'&&zni()?.3:1},
vystrel(w){const G=C.G,h=G.h,s=S();if(vlastni(w)&&w.nab<=0&&boj()&&!(s.kon>G.t)){s.ch=0;s.t0=G.t;s.nB=0;s.sum=0;s.kon=G.t+DOBA_Z*3.35;hot('zr_doba',1,{i:0});for(const e of kol(h,8.5))rozezni(e,DOBA_Z*3.4)}return 1},
silaS(){const s=S();s.vd=zni()?1:0;return s.vd?[.72,.86,1,1.15][min(3,s.ch||0)]:1},
special(){const G=C.G,h=G.h,s=S(),w=C.zb();if(!boj())return;if(s.vd){s.ch=(s.ch||0)+1;umi();hot('zr_chyt',1+.3*s.ch,{i:s.ch-1});C.otres(.3+.1*s.ch);if(u('zv_kou'))h.mg=h.mg.map(t=>max(0,t-3));if(u('zv_nab')&&!mel(w)){w.nab=w.s.nab;w.pre=0}if(u('zv_str'))G.kul=G.kul.filter(k=>D(k,h)>5.5);if(u('zv_omr'))for(const e of kol(h,4.6))omr(e,.9)}else s.ch=0;s.vd=0;s.t0=G.t;s.nB=0;s.sum=0;s.kon=G.t+DOBA_Z*3.35;
 if(s.ch<NEJ())w.zar=min(C.zarM(w),w.zar+.42*C.zarC());for(const e of kol(h,8.5))rozezni(e,DOBA_Z*3.4)},
hitLop(e){if(u('zv_lop'))rozezni(e,5)},
krok(){const G=C.G,h=G.h,s=S();if(!boj()){s.kon=0;return}const t=G.t;for(const e of G.foes){if(e.st=='omr'&&!e.dead&&!e.klam&&!(e.zniT>t+1)&&s.kon>t&&D(e,h)<11)rozezni(e,2.5);if(e.zniT>t&&ziva(e)){const q=(e.rH??e.hp)-e.hp;if(q>0)s.sum=(s.sum||0)+min(q,e.max*.4);e.rH=e.hp}}
 if(!(s.kon>t))return;const n=floor((t-s.t0)/DOBA_Z);if(n>(s.nB||0)){s.nB=n;uder()}}};
// doba: znějící nepřátelé si rozdělí zranění, které od minulé doby dostali
function uder(){const G=C.G,h=G.h,s=S(),l=G.foes.filter(e=>ziva(e)&&e.zniT>G.t),d=.9*sl()+(s.sum||0)*PODIL()/max(1,l.length**.5);s.sum=0;s.uT=G.t;ruch('zr_doba',{i:s.nB-1});C.chvej?.(.15,.3,40);if(!l.length)return;
 for(const e of l){C.zran(e,d,atan2(e.x-h.x,e.z-h.z),1.5,{rez:1});e.rH=e.hp;e.reT=G.t;C.fx({k:'kruh',x:e.x,z:e.z,r0:.3,r1:1.9,t:.3,m:.3,c:'#c2a8ff'})}
 for(let i=1;i<l.length&&i<7;i++)C.fx({k:'blesk',x:l[i-1].x,z:l[i-1].z,x2:l[i].x,z2:l[i].z,t:.16,m:.16,c:'#c2a8ff'});
 if(u('zv_ble')){const e=los(l);if(!e.dead){C.fx({k:'hrom',x:e.x,z:e.z,t:.22,m:.22,c:'#bb9dff'});ruch('blesk');C.zran(e,5*sl()*(1+C.stat('zivly')/100),R()*6,4,{rez:1})}}}
const omr=(e,t)=>{if(e.dead||e.boss||['lihen','varhanik'].includes(e.k))return;e.st='omr';e.t=t;if(!['lebka','netopyr'].includes(e.k))e.y=0};
// ---------- Widower: značky živlů ----------
// s.z živel ve zbrani; nepřítel e.zn živel, e.znT dokdy, e.znN hloubka značky, e.zik dokdy nejde znovu označit
const ziv=()=>{const D_=C.G.D,l=Object.keys(PRVKY).filter(k=>D_[k]>0);for(const k of['mraz','ohen'])if(l.length<2&&!l.includes(k))l.push(k);return l};
const dalsi=()=>{const s=S(),l=ziv();s.zi=((s.zi??-1)+1)%l.length;if(l[s.zi]==s.z)s.zi=(s.zi+1)%l.length;s.z=l[s.zi];s.dz=l[(s.zi+1)%l.length];s.zT=C.G.t};
// přidá nepříteli živel: nový značku udělá, stejný prodlouží, jiný ji zažehne
function prvek(e,z,q=1){const t=C.G.t;if(!ziva(e)||e.zik>t||e.k=='lihen'&&0)return;if(!e.zn||!(e.znT>t)){e.zn=z;e.znT=t+7;e.znN=1;e.znP=t;return}if(e.zn==z){e.znT=t+7;if(u('vd_tri')&&t-e.znP>.5&&e.znN<3){e.znN++;e.znP=t}return}const a=e.zn,n=e.znN;e.zn=null;e.zik=t+(e.boss?1.6:.7);zazeh(e,a,z,q*(1+.3*(n-1)))}
// zvuk výbuchu každé dvojice (nahrávky, recepty2.py)
const DVZ={'mraz+ohen':'vd_para','mor+ohen':'vd_morohen','blesk+ohen':'vd_hrom','mor+mraz':'vd_sklo','blesk+mraz':'vd_led','blesk+mor':'vd_krec'};
function zazeh(e,a,b,q,zn){const G=C.G,h=G.h,s=S(),{x,z}=e,k=[a,b].sort().join('+'),d=.95*q*sl()*(1+C.stat('zivly')/120),r=u('vd_obl')?1.34:1,A=atan2(x-h.x,z-h.z),sil=max(1,sl());if(zn!=2)umi();
 if(zn!=2&&!(G.vdP||(G.vdP={}))[k]){G.vdP[k]=1;C.ui.vzal?.(DVOJE[k])}if(!(s.ruT>G.t)){s.ruT=G.t+.05;C.chvej?.(.55,.5,80)}if(!C.sim)C.syO?.zazeh(e,a,b);
 if(k=='mraz+ohen'){C.vybuch(x,z,2.5*r,5.4*d,{c:'#cfeaf5',zv:DVZ[k]});if(!C.sim)C.kour(x,.8,z,12,1.1,['#e8f4f8','#b8d0da','#dfe9ee'],6)}
 else if(k=='mor+ohen'){C.vybuch(x,z,1.9*r,3.4*d,{c:'#d2ff6a',zv:DVZ[k]});for(const f of kol(e,3.1*r)){f.oh=max(f.oh||0,6);f.oht=2.8;f.ohS=max(f.ohS||1,sil)}for(let i=0;i<5;i++)G.ohne.push({x:x+cos(i*1.26)*1.3*r,z:z+sin(i*1.26)*1.3*r,t:1.8,d:5})}
 else if(k=='blesk+ohen'){C.fx({k:'hrom',x,z,t:.24,m:.24,c:'#d8b0ff'});ruch(DVZ[k],{x,z});C.otres(.5);C.fx({k:'kruh',x,z,r0:.4,r1:4*r,t:.28,m:.28,c:'#d8b0ff'});for(const f of kol(e,3.5*r))C.zran(f,(f==e?4.6:3)*d,f==e?A:atan2(f.x-x,f.z-z),14)}
 else if(k=='mor+mraz'){ruch(DVZ[k],{x,z});e.skl=G.t+5;C.zran(e,3.4*d,A,2);for(let i=0;i<8;i++)C.strep(e,i*.785+R()*.4,2.2*d,'led');for(const f of kol(e,2.8*r)){f.skl=max(f.skl||0,G.t+(f==e?5:2.5));C.stavy(f,{e_mraz:3},1)}}
 else if(k=='blesk+mraz'){const l=C.retez(e,1+round(4*r),3.1*d,{sp:{},bar:'#a8d8ff'});ruch(DVZ[k],{x,z});for(const f of l)if(!f.dead){C.stavy(f,{e_mraz:4},1);omr(f,.6)}}
 else{ruch(DVZ[k],{x,z});for(const f of kol(e,3.4*r)){C.zran(f,2.5*d,A,1);if(f.dead)continue;f.mo=max(f.mo||0,6);f.ohS=max(f.ohS||1,sil);omr(f,1.2);if(f!=e)C.fx({k:'blesk',x,z,x2:f.x,z2:f.z,t:.18,m:.18,c:'#c8f07a'})}}
 if(zn==2)return;if(vlastni(C.zb()))for(const f of kol({x,z},3*r))C.stavy(f,{e_mraz:3},1);
 h.mg=h.mg.map(t=>max(0,t-(u('vd_kou')?1:.5)));if(u('vd_lec')&&!(s.leT>G.t)){s.leT=G.t+4;C.lec(1,1)}if(u('vd_stp'))s.v=2;
 if(u('vd_ret')&&!zn)for(const f of kol({x,z},3.2).slice(0,6))if(f!=e&&!(f.zik>G.t)&&!(f.znT>G.t&&f.zn)){f.zn=b;f.znT=G.t+7;f.znN=1;f.znP=G.t}
 if(u('vd_dva')&&!zn&&(s.zaN=(s.zaN||0)+1)%4==0)G.casy.push({t:.28,f:()=>{if(boj())zazeh(e,a,b,q*.8,1)}})}
T.vdovec={
boj(){if(!S().z)dalsi()},uskok(){const s=S(),h=C.G.h;if(!boj())return;if(u('vd_ctv')){s.ct=.22;s.cz=s.z}dalsi();ruch('vym')},prebito(w){if(boj()&&w==C.zb())dalsi()},
zasah(e,b,kr,w){if(!boj()||!w||b?.du&&!b?.w||w!=C.zb())return;const s=S();if(!s.z)dalsi();prvek(e,s.z)},
zabiti(e){if(!u('vd_dal')||!e.zn||!(e.znT>C.G.t))return;for(const f of kol(e,6).filter(f=>f!=e).sort((a,b)=>D(a,e)-D(b,e)).slice(0,2))prvek(f,e.zn)},
nasobek(e){return e.skl>C.G.t?1.4:1},beh(){return S().v>0?1.2:1},
krok(dt){const s=S();if(!s.z)dalsi();if(s.v>0)s.v-=dt;if(s.ct>0){s.ct-=dt;for(const e of kol(C.G.h,1.5))prvek(e,s.cz)}}};
// ---------- Peddler: sázka ----------
// s.st stupeň sázky 1 až 3, s.t zbývá, s.za vsazeno, s.zi vráceno, s.bo body ke zlomení banku
const cenaS=n=>round(SAZ[n]*(1+.07*C.G.vi)*(u('km_lev')?.67:1)),DOBAS=()=>7+(u('km_cas')?4:0);
function vsad(zd){const G=C.G,h=G.h,s=S(),n=(s.st||0)+1;if(n>3||!boj()){ruch('prazdno');return false}const c=cenaS(n);
 if(!zd){if(G.mince>=c){G.mince-=c;s.za=(s.za||0)+c}else if(u('km_dlu')&&h.hp>3){h.hp-=2;C.Q.ztrata(2);C.ui.zdravi(G)}else if(!G.boj.dluh&&n==1)G.boj.dluh=1/* jednou za boj dostane sázku na dluh */;else{ruch('prazdno');C.ui.vzal?.(`The next stake costs ${c} coins`);return false}C.ui.mince(G)}
 s.st=n;s.t=s.tM=DOBAS();if(n==1){s.zi=0;s.bo=0;if(zd)s.za=0}const w=C.zb();if(!mel(w)){w.nab=w.s.nab;w.pre=0}s.saT=G.t;umi();hot('km_saz',.6+.4*n,{i:n-1});return true}
function prohra(hit){const s=S();if(!s.st)return;s.st=0;s.za=s.zi=s.bo=0;s.prT=C.G.t;if(hit){ruch('km_proh');C.chvej?.(.8,0,140)}else ruch('km_kon')}
T.kramar={
boj(){if(u('km_zac'))vsad(1)},konec(){S().st=0},
vystrel(w){const s=S();if(!s.st)return 1;if(s.st>2&&u('km_vys')&&(s.vN=(s.vN||0)+1)%4==0)w.prv=1;jiskraM();return 1+[0,.42,.72,1.1][s.st]},
zabiti(e,a,o){const G=C.G,s=S();if(!s.st||!boj()||e.k=='lihen')return;const p=e.boss?9:e.elit?5:e.mala?1:2.6;s.bo+=p;s.t=min(s.tM,s.t+(u('km_pro')?2:1));const n=max(1,round(s.za*.13*p));s.zi+=n;C.hodM(e.x,e.z,n/max(.3,G.mn.mince));if(u('km_nab')&&!mel(C.zb())){const w=C.zb();w.nab=min(max(w.nab,w.s.nab),w.nab+Math.ceil(w.s.nab/2));w.pre=0}
 if(s.bo>=4+2*s.st){/* bank: sázka končí výhrou a přijde najatá pomoc */const st=s.st;s.st=0;s.vyT=G.t;s.za=s.zi=0;hot('km_vyh',1.5);C.ui.vzal?.('The house pays');C.hodM(G.h.x+R()-.5,G.h.z-1,2+2*st);if(!G.klon?.st)G.klon={t:(4+1.5*st)*(u('km_dva')?2:1),k:.5+.1*st,w:C.zb(),x:G.h.x,z:G.h.z,kad:0,a:G.h.a,ba:[.94,.86,.68,.45]}}},
zraneni(){const s=S();if(!s.st)return;if(u('km_ztr')&&s.st>1){s.st--;ruch('km_proh',{gain:.6})}else prohra(1)},
krok(dt){const s=S(),w=C.zb();if(s.st&&vlastni(w)){w.nab=max(w.nab,w.s.nab);w.pre=0}if(s.st>0&&(s.t-=dt)<=0)prohra()}};
const jiskraM=()=>{const h=C.G.h;if(!C.sim&&R()<.6)C.jiskry(h.x+sin(h.a)*1.2,1.25,h.z+cos(h.a)*1.2,2,'#f6ead0',11,h.a,.6)};
// ---------- Medium: shromáždění duchů ----------
const SB=C.sb=sbor(C,{u,vlastni,sl,boj,ziva,kol,umi,hot,omr});T.medium=SB.haky;
// ---------- společné ----------
const haky={};for(const k of HACKY)haky[k]=(...x)=>{const t=T[C.G.rem],f=t?.[k];return f&&(!C.G.dvur||CISLA.has(k))?f.apply(t,x):CISLA.has(k)?1:undefined};
{const v=haky.vystrel;haky.vystrel=w=>v(w)*(vlastni(w)?STYL[C.G.rem].vs||1:1)}
// proměna bosse (G.prom): svět stojí, proto se zastaví i odpočty mechanik; duchové jen stojí u hrdiny
{const kr=haky.krok;haky.krok=(dt,dw)=>{const G=C.G;if(G.prom&&!G.dvur){const s=S();for(const k of['t0','kon','rt','zaT'])if(s[k]>0)s[k]+=dw;if(G.h.rytT>0)G.h.rytT+=dw;s.ry=G.h.ryt||0;if(G.rem!='medium')return}return kr(dt,dw)}}
// výbuch zbraně platí jako její zásah (koule, lebky a hmoždíř nezasahují střelou, ale až výbuchem)
haky.vybuch=(x,z,r,d,o)=>{const t=T[C.G.rem],w=C.zb();if(!t?.zasah||o.zly||!o.s||o.s!==w?.s||C.G.dvur)return;const q={bum:1};for(const e of kol({x,z},r))t.zasah(e,q,0,w)};
// kouzla, která sama nesou živel
const KZ={led:'mraz',ohen:'ohen',mor:'mor'};
return{haky,T,S,kusu,styl:()=>STYL[C.G.rem],prvek,zazeh,vsad,cenaS,doba,zni,nej:NEJ,maxK:MAXK,
 zarK:()=>C.G.rem=='zvonik'&&C.G.h&&!C.G.dvur&&zni()?.4:1,cd:()=>C.G.rem=='vdovec'?.8:1,
 kouzlem(id,tref){if(C.G.rem!='vdovec'||!KZ[id])return;for(const e of tref)if(!e.dead)prvek(e,KZ[id],1.25)},
 // rada v prvním boji: kdy ji ukázat a kdy už ji hráč umí
 rad(){const G=C.G,h=G.h,s=S(),r=G.rem,bl=d=>G.foes.some(e=>ziva(e)&&D(e,h)<d);return r=='posel'?!mel(C.zb())&&C.zb().pre>0&&C.zb().s.pre>=.3:r=='zvonik'?s.kon>G.t:r=='vdovec'?G.foes.some(e=>e.zn):r=='kramar'?G.mince>=cenaS(1)&&bl(9):r=='medium'?!!G.sbor?.length:bl(4)},umi(){return C.G.rem=='medium'?S().posN>0:(C.G.syN||0)>0},
 // tlačítko havrana: sázka nebo duchové; havran letí jako posel povelu zároveň
 ma:()=>C.G.rem=='medium'||C.G.rem=='kramar',povel(){const r=C.G.rem;if(C.G.prom)return false;return r=='medium'?SB.povel():r=='kramar'?vsad():false},
 // ukazatel tlačítka: [podíl, číslo, jde použít]
 tlac(){const G=C.G,s=S();if(G.rem=='medium')return[0,G.sbor?.length>=SB.nej()||G.t-(s.poT??-9)<1.6?String(G.sbor?.length||''):'',!!G.sbor?.length,s.roz>0?'hvezda':'kl_sbo'];const n=min(3,(s.st||0)+1),c=cenaS(n);return[s.st?1-s.t/s.tM:0,s.st>2?'':String(c),s.st<3&&G.mince>=c,'mince']}}}
// váha nabídky: zbraně a posily, které k povolání sednou
// vlastní zbraň povolání a její pravidlo, když ji drží to správné povolání
export const vlastniZ=rem=>STYL[rem].vl,pravidloZ=(rem,id)=>STYL[rem]?.vl==id?STYL[rem].vt:'';
export const sedi=(rem,druh)=>STYL[rem]?.[druh]||[];
