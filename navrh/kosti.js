// Pohyb skenovaných nepřátel přímo na kostech: nohy stojí na zemi (kroky.js), pánev, trup a hlava dostanou náklon, skrčení, výpad a otočení nad přehrávaný klip.
// Volá ho bestiar.js po přehrání klipu. Čte stav nepřítele, nic do něj nezapisuje.
import*as T from'./lib/three.module.min.js';
import{krokuj,noveKroky,natoc,dopady,uh,cl,hl}from'./kroky.js';
const{sin,cos,abs,min,max,PI,hypot,exp,sqrt}=Math,E=x=>x<=0?0:x>=1?1:1-(1-x)**3,mix=(a,b,t)=>a+(b-a)*t;
// 0–2 posun pánve, 3–5 pánev (sklon, otočení, náklon), 6–8 trup, 9–11 hlava
const N=12;
const dve=(b,o={})=>({m:[[-b,0],[b,0]],f:[0,.5],L:1.9,vb:3,S:[.64,.4],zd:.13,dos:.42,prah:.13,...o});
// krok druhu, otáčení (ot rad/s, tu tuhost) a tuhost postoje (pr)
export const CHODY={
 kostra:dve(.15,{L:1.75,zd:.12,ot:8,tu:15}),
 strel:dve(.15,{L:1.8,zd:.1,S:[.66,.42],ot:6,tu:12}),
 doktor:dve(.13,{L:1.25,zd:.24,dos:.36,S:[.6,.46],ot:5,tu:10}),
 mnich:dve(.14,{L:1.35,zd:.045,dos:.3,S:[.72,.38],ot:5,tu:9}),
 zvonik:dve(.22,{L:1.3,zd:.17,dos:.34,S:[.7,.52],ot:3.6,tu:8}),
 // přední pravá, přední levá, zadní pravá, zadní levá; z kroku přejde do cvalu
 pes:{m:[[-.17,.42],[.17,.42],[-.16,-.44],[.16,-.44]],f:[0,.5,.55,.05],cv:[0,.14,.55,.66],L:2.5,vb:3.4,S:[.62,.3],zd:.16,dos:.4,prah:.14,ot:7,tu:12},
 duch:{m:[],f:[],L:2,vb:3,S:[.6,.4],zd:0,dos:1,prah:1,ot:5,tu:8},
 lebka:{m:[],f:[],L:2,vb:3,S:[.6,.4],zd:0,dos:1,prah:1,ot:9,tu:14}};
const Nn={dve:[['ThighR','KneeR','FootR'],['ThighL','KneeL','FootL']],pes:[['FrontR','FrontRShin','FrontRPaw'],['FrontL','FrontLShin','FrontLPaw'],['BackR','BackRShin','BackRPaw'],['BackL','BackLShin','BackLPaw']]};
const q1=new T.Quaternion,q2=new T.Quaternion,q3=new T.Quaternion,qi=new T.Quaternion,eu=new T.Euler(0,0,0,'YXZ'),A=new T.Vector3,B=new T.Vector3,D=new T.Vector3,Pn=new T.Vector3,X=new T.Vector3,Y=new T.Vector3,Z=new T.Vector3,M=new T.Matrix4;
const qe=(x,y,z,q)=>q.setFromEuler(eu.set(x,y,z));
// otočení, které převede klidový směr kosti (a předek pf) do směru d s kolenem k pólu
const smer=(kost,d,pol,out)=>{Y.copy(d).normalize();Z.copy(pol).addScaledVector(Y,-pol.dot(Y)).normalize();X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);return out.setFromRotationMatrix(M).multiply(kost.ri)};
// příprava kostí jedné postavy
function priprav(v,k){const b=v.mesh.skeleton.bones,g=CHODY[k],byl=n=>b.find(x=>x.name===n),K=v.K={g,...noveKroky(g.m.length),x:new Float32Array(N),vp:new Float32Array(N),c:new Float32Array(N),m:g.m.map(m=>[...m])};K.g={...g,m:K.m};v.hips=byl('Hips');v.sp=byl('Spine');v.hd=byl('Head');v.krk=byl('Neck');
 // klidové polohy jsou v uzlech; klipy hýbou jen pánví, proto si ji zapamatuj z klidu
 v.zem=-v.mesh.geometry.boundingBox.min.y;const pa=n=>{let y=0,z=0,x=0;for(let o=n;o&&o.isBone;o=o.parent){y+=o.position.y;z+=o.position.z;x+=o.position.x}return[x,y+v.zem,z]};
 v.hp0=(v.hips||v.hd).position.clone();
 K.noh=(k==='pes'?Nn.pes:g.m.length?Nn.dve:[]).map(([a,c,d],i)=>{const s=byl(a),h=byl(c),f=byl(d),o={s,h,f,l1:h.position.length(),l2:f.position.length(),pol:k==='pes'&&i<2?-1:1,kot:pa(f)[1]};/* inverze klidové báze: kost podél svého směru, předek +Z */for(const[bo,d2]of[[s,h.position],[h,f.position]]){Y.copy(d2).normalize();Z.set(0,0,1).addScaledVector(Y,-Y.z).normalize();X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);bo.ri=new T.Quaternion().setFromRotationMatrix(M).invert()}return o});
 // ve kterém okamžiku klipu je pravá noha nejvíc vpředu, podle toho se srovná švih paží s kroky
 const o=K.noh[0];if(o)for(const n of['Walk','Run']){const a=v.actions[n],c=a.getClip(),tr=c.tracks.find(t=>t.name===o.s.name+'.quaternion');let m=9,w=0;if(tr)for(let i=0;i<tr.times.length;i++){const x=tr.values[i*4];if(x<m){m=x;w=tr.times[i]}}a.faz=w/c.duration}
 // klip útoku: kdy je nápřah nejvýš a kdy rána dopadne (podle sklonu trupu)
 {const a=v.actions.Attack,c=a.getClip(),tr=c.tracks.find(t=>t.name==='Spine.quaternion');a.vrch=c.duration*.3;a.rana=c.duration*.56;if(tr){const H=tr.times,V=tr.values;let m=9,i0=0;for(let i=0;i<H.length&&H[i]<c.duration*.6;i++)if(V[i*4]<m){m=V[i*4];i0=i}let n=-9,i1=i0+1;for(let i=i0+1;i<H.length;i++)if(V[i*4]>n+.004){n=V[i*4];i1=i}a.vrch=H[i0];a.rana=max(H[i1]||0,H[i0]+.08)}}
 return K}
// Čas klipu útoku: nápřah se zvedne v první polovině předzvěsti a čeká nahoře, rána sjede až při útoku, po něm doběhne do konce.
export function casUtoku(v,a,e,d){const D=a.getClip().duration,V=a.vrch??D*.3,Rn=a.rana??D*.56,K=v.K;a.timeScale=0;if(e.st==='nap')a.time=V*min(1,E(1.25*(1-max(0,e.t)/e.nt)));else if(e.st==='utok')a.time=V+(Rn-V)*min(1,1.35*(K?.ul||0));else a.time=min(D,max(a.time,V)+d*.85)}
// ---------- postoje ----------
// c cíl (12 čísel), m domovy nohou; vrací {v: nohy ve vzduchu, tv, tl}
const st=(c,o)=>{for(const k in o)c[+k]+=o[k]};
const nohy=(K,...p)=>p.forEach((q,i)=>{K.m[i][0]=CH.m[i][0]+q[0];K.m[i][1]=CH.m[i][1]+q[1]});let CH=null;
const nic=[[0,0],[0,0],[0,0],[0,0]];
const STYL={
// šermíř: stojí bokem na špičkách, přešlapuje, před výpadem si sedne na zadní nohu a pak celé tělo natáhne
kostra(e,q,K,c,t){const s=K.sd;
 if(q.nap){const n=E(q.nap*1.35),kl=e.ut==='klam';nohy(K,[-.03,-.3*n],[.02,.2*n]);st(c,{1:-.1-.16*n,2:-.16*n,3:-.06*n,4:-.55*n,6:.02-.1*n,7:.3*n,8:kl?.1*sin(t*22)*n:0,9:.08*n,10:.25*n});return{tv:190,tl:20}}
 if(q.ut){st(c,{1:-.32,2:.2,3:.2,4:.5,6:.06,7:-.1,9:-.25,10:-.4});return{tv:900,tl:52,v:[[-.03,.06,-.62,.9],[.02,.02,.72,-.1]]}}
 if(e.st==='uhyb'||e.st==='ustup'){const b=e.st==='uhyb'?Math.sign(sin((e.ua||0)-e.a)||1):0;st(c,{1:-.12,3:b?.05:-.16,5:-.28*b,6:b?0:-.1,8:.2*b,9:.1});return{tv:420,tl:30,v:b?[[-.14,.16,-.05],[.14,.16,-.05]]:[[-.04,.18,.22,-.4],[.04,.12,-.14,.3]]}}
 if(q.odd){nohy(K,[-.05,-.3],[.03,.3]);st(c,{1:-.24,2:.06,3:.2,4:.15,6:.3+.03*sin(t*7),9:.15});return{tv:70,tl:12}}
 nohy(K,[-.02,-.14],[.02,.14]);const w=K.jde,pl=K.pl,h=abs(sin(t*3.1+s))*.022*(1-w);st(c,{1:-.085+h-.15*pl,3:.04+.12*pl,4:-.42,6:.05,7:.12,10:.26,8:.02*sin(t*1.7+s)})},
// lovec: plíží se nízko, před šípem poklekne na jedno koleno, po výstřelu sebou trhne
strel(e,q,K,c,t){const s=K.sd;
 if(q.nap&&e.ut!=='dest'){const n=E(q.nap*1.9);nohy(K,[-.02,-.34*n],[.05,.26*n]);st(c,{1:-.08-.3*n,2:-.05*n,4:-.35*n,6:.05,7:.1*n,10:.2*n});return{tv:150,tl:19}}
 if(q.nap){const n=E(q.nap*1.5);nohy(K,[-.06,-.2*n],[.06,.18*n]);st(c,{1:-.1*n,2:-.06*n,3:-.06*n,6:-.34*n,9:-.25*n});return{tv:150,tl:18}}
 if(e.uh>0){st(c,{1:-.1,3:.1*K.lz-.05,6:.1});return{tv:400,tl:28,v:[[-.06,.16,-.1,.3],[.06,.2,.14,-.2]]}}
 if(q.odd){st(c,{1:-.1,6:.2});return{tv:70,tl:12}}
 nohy(K,[-.03,-.08],[.03,.08]);st(c,{1:-.13-.05*K.jde-.07*K.pl,3:.1+.08*K.pl,4:-.15,6:.16,9:-.18,7:.06*sin(t*.8+s),10:.3*sin(t*.55+s)*(1-.6*K.jde)})},
// doktor: ptačí krok, vysoko zvedá nohy, hlava zůstává a pak poskočí dopředu
doktor(e,q,K,c,t){const s=K.sd,f=K.p*4*PI;
 if(q.nap){const n=E(q.nap*1.3);nohy(K,[-.04,-.16*n],[.04,.12*n]);st(c,{1:-.05*n,2:-.05*n,3:-.08*n,6:-.16*n,9:-.1*n,8:.03*sin(t*30)*q.nap});return{tv:150,tl:17}}
 if(q.odd){st(c,{1:-.09,6:.25,8:.1*sin(t*4)});return{tv:60,tl:10}}
 st(c,{1:-.05,3:.07,6:.2,9:-.14+.16*sin(f)*K.jde,10:.35*sin(t*.55+s)*(1-.7*K.jde),11:.22*sin(t*.8+s)})},
// kajícník: šourá se pod tíhou, trup visí dopředu; když se rozběhne, vrhne se za hlavou
mnich(e,q,K,c,t){const s=K.sd,b=K.beh;
 if(e.st==='sviti'){st(c,{1:.04,3:-.05,6:-.12+.02*sin(t*38),9:-.2});return{tv:150,tl:17}}
 if(q.nap){const n=E(q.nap*1.1);nohy(K,[-.07*n,-.06*n],[.07*n,.06*n]);st(c,{1:-.13*(1-n)+.02*n,3:-.06*n,6:.22*(1-n)-.25*n+.012*sin(t*44)*q.nap,9:-.35*n});return{tv:130,tl:17}}
 if(q.odd){st(c,{1:-.14,6:.35,9:.2});return{tv:50,tl:9}}
 st(c,{1:-.09-.06*b,2:.05*b,3:.07+.2*b,6:.16+.16*b,5:.05*sin(K.p*2*PI)*K.jde*(1-b),9:.18-.5*b,10:.1*sin(t*.5+s),11:.12*sin(t*.4+s)})},
// zvoník: valí se ze strany na stranu, do každého kroku dopadne celou vahou
zvonik(e,q,K,c,t){const f=K.p*2*PI,w=K.jde,r=sin(t*19)*(e.kyv||0);
 if(q.nap){const n=E(q.nap*1.2);nohy(K,[-.1*n,-.16*n],[.08*n,.12*n]);st(c,{1:-.05-.1*n,2:-.06*n,3:-.1*n,4:-.3*n,6:-.14*n,7:-.25*n,8:.08*n});return{tv:110,tl:15}}
 if((e.kyv||0)>.3){st(c,{0:.04*r,1:-.12,5:.07*r,8:.12*r,6:.12});return{tv:320,tl:20}}
 if(q.odd||q.om){st(c,{1:-.14,6:.2,8:.12*sin(t*4)});return{tv:60,tl:10}}
 st(c,{0:.1*sin(f-.5)*w,1:-.07-.07*w*max(0,cos(2*f-.5))**3,3:.06,5:-.15*sin(f-.5)*w,8:.1*sin(f-.5)*w,6:.14,9:-.05,11:.06*sin(f-.5)*w})},
// pes: vlčí se na kruhu, před skokem si lehne na přední, skočí natažený, po dopadu klouže na tlapách
pes(e,q,K,c,t){const s=K.sd,b=K.beh,f=K.p*2*PI;
 if(q.nap&&e.ut==='vyti'){const n=E(q.nap*1.4);st(c,{1:-.06*n,3:-.28*n,6:-.2*n,9:-.9*n});return{tv:110,tl:15}}
 if(q.nap){const n=E(q.nap*1.5),ch=.01*sin(t*55)*q.nap;nohy(K,[-.03*n,.14*n],[.03*n,.14*n],[-.03*n,.12*n],[.03*n,.12*n]);st(c,{1:-.27*n+ch,2:-.2*n,3:.1*n,6:.16*n,9:-.42*n});return{tv:210,tl:22}}
 if(q.ut){const p=cl(K.ul*1.15,0,1);st(c,{1:.06,3:mix(-.34,.26,p),6:-.12,9:.2});return{tv:700,tl:40,v:[[-.02,.34,.42,-.5],[.02,.28,.36,-.5],[-.02,.26,-.46,1],[.02,.32,-.42,1]]}}
 if(q.odd||q.om){nohy(K,[-.06,.12],[.06,.12],[-.04,.06],[.04,.06]);st(c,{1:-.13,3:.1,9:.22+.05*sin(t*12),11:q.om?.4*sin(t*4):0});return{tv:90,tl:12}}
 // pomalu: hlava u země, lopatky nahoře; cval: hřbet se ohýbá a natahuje
 const pl=(1-b),n=K.pl;st(c,{1:-.07*pl-.19*n+.05*sin(f+.8)*b,3:.16*sin(f)*b,6:-.3*sin(f+.35)*b+.05*pl,9:.24*pl-.28*n-.1*b+.12*sin(f)*b+.05*sin(t*2+s)*pl,10:.25*sin(t*1.1+s)*(1-K.jde)})},
// přízrak pluje: tělo se sklání do směru, vlaje za ním
duch(e,q,K,c,t){const s=K.sd;if(q.nap){const n=E(q.nap*1.2);/* vynoří se zdola */st(c,{1:.12*n-.9*(1-min(1,q.nap*4)),3:-.22*n,6:-.15*n,9:-.1*n});return{tv:120,tl:16}}if(q.ut){st(c,{1:-.12,2:.3,3:.5,6:.25});return{tv:700,tl:40}}if(q.odd){st(c,{1:-.1,3:.25,6:.2,9:.2});return{tv:50,tl:9}}
 st(c,{0:.07*sin(t*1.1+s),1:.08*sin(t*1.8+s),3:.1+.28*K.jde*K.lz,5:-.25*K.lx*K.jde+.05*sin(t*1.2+s),6:-.06,10:.15*sin(t*.7+s)})},
// lebka se kymácí, zakusuje se do směru letu
lebka(e,q,K,c,t){const s=K.sd;st(c,{3:.1+.16*sin(t*4+s),4:.16*sin(t*3+s),5:.3*sin(t*2.3+s)+cl(-K.w*.14,-.7,.7)})}};
// 0 schoulený na zemi, 1 stojí: nejdřív se zvedne hlava, pak se vzepře a narovná
const vstava=(K,c,p,t,k)=>{const d=.012*sin(t*1.6),u=1-hl(.25,1,p),h=1-hl(0,.4,p);if(k==='pes'){nohy(K,[-.05*u,.2*u],[.05*u,.2*u],[-.06*u,.16*u],[.06*u,.16*u]);st(c,{1:-.42*u+d,3:.04,6:.1*u,9:.55*h-.2*(1-h)*u,10:.5*h});return{tv:120,tl:17}}
 nohy(K,[-.04,-.34*u],[.05,.2*u]);st(c,{1:-.46*u+d,2:-.06*u,3:.35*u,6:.62*u+d,9:.55*h-.3*(1-h)*u,8:.1*u+.05*sin(t*19)*(1-h)*u});return{tv:110,tl:16}};
// Klip zapíše kost jen tehdy, když se její hodnota změní. Náklon přidaný nad klip se proto před dalším klipem musí vrátit, jinak se při stojícím nápřahu sčítá.
const uchovej=v=>{for(const[b,q]of v.cis||(v.cis=[v.sp,v.hd].filter(Boolean).map(b=>[b,new T.Quaternion])))q.copy(b.quaternion)};
export const vrat=v=>{if(v.cis)for(const[b,q]of v.cis)b.quaternion.copy(q)};
// ---------- celé tělo ----------
const q_={nap:0,ut:0,odd:0,om:0};
export function telo(v,e,k,s,d,ground,zmena){const K=v.K||priprav(v,k),g=K.g,c=K.c;CH=CHODY[k];
 if(zmena){K.nov=1;K.px=null;K.sd=e.sd??(e.x*7.3+e.z*3.1)%20;K.x.fill(0);K.vp.fill(0);K.cas=K.sd;K.ul=0;K.st0='';for(let i=0;i<K.m.length;i++)K.m[i]=[...CH.m[i]]}
 K.cas+=d;K.pl=(K.pl||0)+((e.pli?1:0)-(K.pl||0))*min(1,d*7);q_.nap=e.st==='nap'?max(.001,1-max(0,e.t)/e.nt):0;q_.ut=e.st==='utok'||e.st==='beh'&&0;q_.odd=e.st==='odd';q_.om=e.st==='omr';
 if(K.st0!==e.st){K.st0=e.st;K.ut0=max(.05,e.t);K.ul=0}if(q_.ut)K.ul=1-max(0,e.t)/K.ut0;
 const a=natoc(K,e.a||0,d,q_.nap||q_.ut?14:CH.ot,q_.nap||q_.ut?20:CH.tu);K.lx=K.v>.05?(K.vx*cos(a)-K.vz*sin(a))/s/K.v:0;K.lz=K.v>.05?(K.vx*sin(a)+K.vz*cos(a))/s/K.v:1;
 c.fill(0);for(let i=0;i<K.m.length;i++){K.m[i][0]=CH.m[i][0];K.m[i][1]=CH.m[i][1]}if(CH.cv)for(let i=0;i<4;i++)K.g.f[i]=0;
 if(CH.cv){const b=hl(.45,.85,K.v/CH.vb);K.g.f=CH.f.map((x,i)=>{let y=CH.cv[i];if(abs(y-x)>.5)y+=y<x?1:-1;return mix(x,y,b)})}
 // spící leží schoulený na kolenou, probuzený se zvedne; kdo vylézá ze země, zvedá se z hloubky
 if(!(e.sn>0))K.sn0=0;const spi=e.sn>0?(e.kl&&!e.vzb?0:min(1,1.15-e.sn/max(.05,e.sn0>=1&&e.vzb?K.sn0||(K.sn0=e.sn):e.sn0||1))):1;K.hl=e.sn>0&&!e.kl?E(max(0,1-e.sn/(e.sn0||1))):1;
 const o=e.sn>0&&K.m.length?vstava(K,c,spi,K.cas,k):STYL[k](e,q_,K,c,K.cas)||{},vz=o.v||e.st==='pres'&&(K.m.length===4?STYL.pes(e,{ut:1},K,K.c2||(K.c2=new Float32Array(N)),0).v:[[-.03,.3,-.3,.8],[.03,.42,.34,-.3]])||e.le&&K.m.map((_,i)=>[(i%2?1:-1)*.06,.14+.05*sin(K.cas*19+i*2),.12*sin(K.cas*15+i*3),.4]);
if(e.kl&&!e.vzb&&!(e.sn>0)){const w=1-.6*K.jde,g1=sin(K.cas*.6+K.sd),g2=sin(K.cas*.37+K.sd*2);c[10]+=.75*w*g1*abs(g1);c[7]+=.28*w*g1*abs(g1);c[9]+=.1*g2*w;c[0]+=.03*w*g2;c[5]+=.03*w*g2}
 // setrvačnost: do rozběhu se nakloní, při brzdění se zapře, v zatáčce leží na vnitřní stranu
 if(!q_.nap&&!q_.ut){const Ca=cos(a),Sa=sin(a),az=(K.ax*Sa+K.az*Ca)/s,ax=(K.ax*Ca-K.az*Sa)/s,bok=K.v*K.w*.035;c[3]+=cl(az*.014,-.2,.24)+min(K.v,5)*.018*K.lz;c[5]-=cl(ax*.012+(CH.m.length?0:0),-.2,.2)+cl(bok,-.22,.22);c[1]-=min(.06,hypot(ax,az)*.003)}
 // trup a hlava míří tam, kam chce pravidlo, i když nohy ještě přešlapují
 const zb=cl(uh((e.a||0)-a),-1,1);c[7]+=zb*.5;c[10]+=zb*.5;
 if(d>0){const tv=o.tv||130,tl=o.tl||18,n=Math.ceil(d*130),h=d/n;for(let j=0;j<n;j++)for(let i=0;i<N;i++){K.vp[i]+=((c[i]-K.x[i])*tv-K.vp[i]*tl)*h;K.x[i]+=K.vp[i]*h}}
 const x=K.x;if(g.m.length)krokuj(K,g,e.x,e.z,a,s,d,vz);else krokuj(K,g,e.x,e.z,a,s,d);if(d>0)dopady(e,K);
 v.root.rotation.y=a;
 const hp=v.hips||v.hd,z0=v.zem;qe(x[3],x[4],x[5],q1);if(v.hips){hp.quaternion.copy(q1)}
 const nz=K.noh.length,be=K.jde;
 // pohup: nejvýš je tělo nad stojící nohou; klip chůze pánví nehýbe, jinak by se pohup sečetl
 hp.position.copy(v.hp0);hp.position.x+=x[0];hp.position.z+=x[2];hp.position.y+=x[1]+(nz===2?be*(-.03-.02*K.beh+(.016+.022*K.beh)*-cos(K.p*4*PI-K.S*2*PI)*(1-2*K.beh)):0);
 uchovej(v);if(v.sp)v.sp.quaternion.multiply(qe(x[6],x[7],x[8],q2));if(v.hips)v.hd.quaternion.multiply(qe(x[9]-(x[3]+x[6])*.45,x[10]-x[4]*.6,x[11]-(x[5]+x[8])*.4,q2));else v.hd.quaternion.multiply(q1);
 if(!nz)return;
 const Ca=cos(a),Sa=sin(a),S=v.root.scale.x;
 // kotník v soustavě modelu
 for(let i=0;i<nz;i++){const n=K.n[i],o=K.noh[i],dx=(n.x-e.x)/S,dz=(n.z-e.z)/S;o.cx=dx*Ca-dz*Sa;o.cz=dx*Sa+dz*Ca;o.cy=o.kot-z0+n.y+(n.k>0?.1*sin(n.k):0);o.ca=uh(n.a-a)}
 // pánev klesne, aby stojící nohy na zem dosáhly
 let kl=0;for(let j=0;j<2;j++){for(let i=0;i<nz;i++){const o=K.noh[i],n=K.n[i],zad=o.s.parent===v.hips;if(nz===4&&!zad&&j)continue;kloub(v,o,zad,q3);const h=hypot(o.cx-A.x,o.cz-A.z),L=(o.l1+o.l2)*.992,m=A.y-o.cy-sqrt(max(.02,L*L-min(h*h,L*L*.9)));if(m>0&&(n.t>=1||n.t>.8))kl=max(kl,m)}if(!j){K.kl=(K.kl||0)+(min(kl,.3)-(K.kl||0))*(d>0?1-exp(-d*26):0);hp.position.y-=K.kl;break}}
 for(let i=0;i<nz;i++){const o=K.noh[i],n=K.n[i],zad=o.s.parent===v.hips;kloub(v,o,zad,q3);D.set(o.cx-A.x,o.cy-A.y,o.cz-A.z);let l=D.length();const L=(o.l1+o.l2)*.995;D.divideScalar(l||1);l=min(L,max(abs(o.l1-o.l2)+.03,l));
  const u=(o.l1*o.l1-o.l2*o.l2+l*l)/(2*l),h=sqrt(max(0,o.l1*o.l1-u*u));
  // koleno jde vpřed a trochu ven, natočené mezi pánví a špičkou
  const ka=o.ca*.55+x[4]*.45*(zad?1:0);Pn.set(sin(ka)+(nz===2?(i?.16:-.16):0),0,cos(ka)).multiplyScalar(o.pol);if(o.pol<0)Pn.x=-Pn.x;
  B.copy(Pn).addScaledVector(D,-Pn.dot(D)).normalize();const kx=D.x*u+B.x*h,ky=D.y*u+B.y*h,kz=D.z*u+B.z*h,ex=D.x*l-kx,ey=D.y*l-ky,ez=D.z*l-kz;
  // předek kostí je vždycky vpřed, u předních psích běhů koleno míří dozadu
  Pn.multiplyScalar(o.pol);smer(o.s,B.set(kx,ky,kz),Pn,q1);o.s.quaternion.copy(q3).invert().multiply(q1);smer(o.h,B.set(ex,ey,ez),Pn,q2);o.h.quaternion.copy(q1).invert().multiply(q2);o.f.quaternion.copy(q2).invert().multiply(qe(n.k*(nz===4?.6:1),o.ca,0,q1))}}
// poloha kloubu nohy (do A) a otočení rodiče (do q) v soustavě modelu
function kloub(v,o,zad,q){q.copy(v.hips.quaternion);A.copy(v.hips.position);if(!zad){A.add(B.copy(v.sp.position).applyQuaternion(q));q.multiply(v.sp.quaternion)}A.add(B.copy(o.s.position).applyQuaternion(q))}
// čas klipu chůze podle fáze kroku
export const casKlipu=(v,a)=>{const K=v.K,t=K.p+(a.faz||0);return(t-Math.floor(t))*a.getClip().duration};
// Smrt přebírá klip od posledního postoje, ne od klidu: první pětinu vteřiny se prolne.
export function zapamatuj(v){v.pq=v.mesh.skeleton.bones.map(b=>[b.quaternion.clone(),b.position.clone()])}
export function prolni(v,t){if(!v.pq||t>.2)return;const k=1-hl(0,.2,t);v.mesh.skeleton.bones.forEach((b,i)=>{b.quaternion.slerp(v.pq[i][0],k);b.position.lerp(v.pq[i][1],k)})}
