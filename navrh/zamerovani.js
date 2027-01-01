// Zaměřování: směr páčky, pohybu nebo kurzor myši vybere konkrétního nepřítele a rány letí na něj.
// Cíl se drží, dokud hráč páčku znatelně neodkloní nebo cíl nezemře či nezmizí. Krátké cvrnknutí stranou přeskočí na souseda tím směrem.
// Volba v nastavení (ul.vol.mir): 0 přesně kam míří hráč, 1 zaměřování, 2 širší výsek. Zkušební robot jde mimo (C.zm.cil je prázdné).
import{sin,cos,atan2,hypot,abs,min,max,uh,D,PI}from'./pomoc.js';import{ul}from'./ulozeni.js';
// výsek, ve kterém směr cíl vybere, a odklon, při kterém ho pustí: pravá páčka, jen levá páčka
const PRAVA=[.61,.68],LEVA=[1.05,1.2];
export function zamerovani(C){
const Z=C.zm={cil:null,n:{povel:0,smrt:0,ztrata:0}};let a0=null,src='',videlT=0,cvrk=0,odkl=0,pustT=-9,vrT=0,miri=0,autoT=-9,as=0;
const mir=()=>ul.vol.mir??1,k=()=>mir()>1?1.4:1,dos=()=>min(17,max(7,(C.zb()?.s.dos||0)+2));
const jde=e=>!!e&&!e.dead&&!(e.sn>0)&&!(e.nehm>0),u=e=>atan2(e.x-C.G.h.x,e.z-C.G.h.z),vidi=e=>C.S.vidi(C.G.h.x,C.G.h.z,e.x,e.z);
// nejlepší nepřítel ve výseku: rozhoduje úhel (velkému stačí okraj těla), vzdálenost jen dorovnává; stav má malou výhodu dosavadní cíl
function vyber(a,w,krom,stav,mirne){const h=C.G.h,L=dos();let b=null,q=1e9;for(const e of C.G.foes){if(e==krom||!jde(e)||e.mir&&!mirne)continue;const d=D(e,h);if(d-e.r>L)continue;const o=max(0,abs(uh(u(e)-a))-min(.16,e.r*.6/(d||1)));if(o>w)continue;const s=o*14+d*.32-(e==stav?1.4:0);if(s<q&&vidi(e)){q=s;b=e}}return b}
const nejbl=()=>{const h=C.G.h,L=dos();let b=null,q=L;for(const e of C.G.foes)if(jde(e)&&!e.mir){const d=D(e,h)-e.r;if(d<q&&vidi(e)){q=d;b=e}}return b};
// soused dosavadního cíle na dané straně (pro cvrnknutí)
function soused(e,str,roz){const h=C.G.h,L=dos(),a=u(e);let b=null,q=roz;for(const f of C.G.foes){if(f==e||!jde(f)||f.mir||D(f,h)-f.r>L)continue;const o=uh(u(f)-a)*str;if(o>.03&&o<q&&vidi(f)){q=o;b=f}}return b}
const nastav=(e,proc)=>{if(e==Z.cil)return;if(Z.cil)Z.n[proc]++;Z.cil=e;Z.T=C.G.t};
// krok zaměření. s: 'P' pravá páčka, 'L' jen levá, 'N' nic; a směr. Vrátí úhel, kam se postava natočí, nebo null.
function krok(s,a,str,dt){const G=C.G,h=G.h,t=G.t;if(!mir()||G.dvur&&!G.boj){Z.cil=null;a0=null;src='';return s=='N'?null:a}
 if(t<vrT-1)videlT=cvrk=0,pustT=autoT=-9;vrT=t;let e=Z.cil,proc='povel';
 if(e){if(!jde(e)||!G.foes.includes(e)){proc=e.dead?'smrt':'ztrata';e=null}else{if(vidi(e)&&D(e,h)-e.r<dos()+1.5)videlT=t;else if(t-videlT>.35||t<videlT){proc='ztrata';e=null}}}
 if(s=='P'){const[w,p]=PRAVA;as=src=='P'?as+uh(a-as)*(1-Math.exp(-dt/.12)):a;if(src!='P'){e=vyber(a,w*k(),null,e,1)||(e&&abs(uh(u(e)-a))<p?e:null);cvrk=0}
  else if(e){const o=uh(a-u(e));if(abs(o)>p*k()){const n=vyber(a,min(w*k(),.61),e,null,1);if(n){e=n;cvrk=0}else if(!cvrk){cvrk=t+.3;e=soused(e,o>0?1:-1,abs(o)+.5)||e}else if(t>cvrk)e=null}else{cvrk=0;
   // páčka chvíli ukazuje zřetelně na jiného (průměr, ne chvění ruky), nebo se po smrti cíle teprve rovná na dalšího
   const q=t<autoT,n=q||abs(o)>.5?vyber(as,q?.3:.14,null,e,1):null;if(n&&n!=e&&abs(uh(as-u(e)))-abs(uh(as-u(n)))>.1){if((miri+=dt)>(q?.08:.16)){e=n;miri=0}}else miri=0}}
  if(!e&&!(cvrk>t))e=vyber(a,w*k(),null,null,1);pustT=t}
 else if(s=='L'){const[w,p]=LEVA,drz=t-pustT<.5;if(e){const o=abs(uh(a-u(e)));if(str){/* kdo střílí a couvá, cíl si nechá; vymění ho, až když chvíli jde k jinému */odkl=o>1.3?odkl+dt:0;if(odkl>.25){const n=vyber(a,.6,e);if(n&&D(n,h)<D(e,h)+2){e=n;odkl=0}}}else if(o>p*k()&&!drz)e=vyber(a,w*k(),e)}
  if(!e)e=vyber(a,w*k())||(str?vyber(h.a,w*k())||nejbl():null)}
 else if(!e&&str)e=vyber(h.a,LEVA[0]*k())||nejbl();
 src=s;nastav(e,proc);if(proc=='smrt'&&e)autoT=t+.6;if(!e){a0=null;return s=='N'?null:a}
 return otoc(uhel(h.x,h.z),dt)}
// natočení k cíli: rychlé, ale bez skoku při výměně
function otoc(c,dt){const h=C.G.h;if(a0==null)a0=h.a;const o=uh(c-a0),m=26*dt;a0=abs(o)<=m?c:a0+(o>0?m:-m);return a0}
// úhel z místa na cíl i s předsazením podle jeho pohybu a rychlosti střely
function uhel(x,z){const e=Z.cil,v=C.zb()?.s.v||0;let X=e.x,Y=e.z;if(v>4&&v<85){for(let i=0;i<2;i++){const T=min(.7,hypot(X-x,Y-z)/v);X=e.x+(e.vx||0)*T;Y=e.z+(e.vz||0)*T}const c=atan2(e.x-x,e.z-z),o=uh(atan2(X-x,Y-z)-c);return c+max(-.45,min(.45,o))}return atan2(X-x,Y-z)}
return Object.assign(Z,{krok,
// oprava úhlu výstřelu z ústí zbraně (je stranou od osy těla); jen když už je postava k cíli natočená
usti(a,x,z){const e=Z.cil;if(!jde(e)||abs(uh(u(e)-a))>.5)return a;const c=uhel(x,z);return abs(uh(c-a))<.42?c:a},
// komu patří rána: cíl v dosahu a ve směru, jinak nic
dej(a,w=.5){const e=Z.cil;return jde(e)&&abs(uh(u(e)-a))<w?e:null},
// myš: kurzor se přichytí k nepříteli na dosah 1,2, jinak míří přesně
mys(x,z){const G=C.G;if(!mir()||G.dvur){Z.cil=null;return false}let b=null,q=1.2*k();for(const e of G.foes)if(jde(e)&&!e.mir){const d=hypot(e.x-x,e.z-z)-(e==Z.cil?.4:0);if(d<q){q=d;b=e}}nastav(b,'povel');a0=null;return!!b},
// první osoba: výsek kolem osy pohledu, kamera se nehýbe
oci(a,w){let e=Z.cil;if(e&&(!jde(e)||abs(uh(u(e)-a))>w*1.5||D(e,C.G.h)>dos()+2||!vidi(e)))e=null;if(!e&&w)e=vyber(a,w);nastav(e,'povel');a0=null;return!!e},
auto(e){nastav(e,'povel');a0=null},smer:()=>uhel(C.G.h.x,C.G.h.z),
// lopata se natočí k tomu, co je před hrdinou na dosah: nejdřív zlatý útok a omráčený, pak nejbližší
lopata(a){const G=C.G,h=G.h;if(!mir())return null;let b=null,q=1e9;const zk=(o,s)=>{const c=cos(atan2(o.x-h.x,o.z-h.z)-a);if(c>.1&&s-c<q){q=s-c;b=o}};
 for(const o of G.kul)if(o.zl&&D(o,h)<4.4&&(h.x-o.x)*o.vx+(h.z-o.z)*o.vz>0)zk(o,D(o,h)-3);
 for(const e of G.foes)if(!e.dead&&!(e.sn>0)&&!e.mir&&D(e,h)<3.6+e.r)zk(e,D(e,h)-e.r-(e.st=='omr'||e.zl&&(e.st=='nap'||e.st=='utok')?3:0));return b?atan2(b.x-h.x,b.z-h.z):null}})}
