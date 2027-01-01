// Živý svět: okolí, které si hráče všímá. Havrani, krysy, kyvadla (zavinutá těla, řetězy, lustry), chrliče, sochy, praskání nábytku a trosky.
// Je to jen obraz: čte stav hry, nic do pravidel nezapisuje a v C.sim se nepočítá. Rozmístění vzniká z mapy vlastní náhodou (stejná mapa = stejné rozmístění), chování má druhou.
// Kdo sem volá: fyzika.js ohlásí tlakovou vlnu (vlna), hra.js každou ránu do předmětu (rana) a rozpad (trosky), obraz.js kreslí (kresli). Výstřel se pozná z ubývajícího zásobníku.
// Stav patra visí na S.K, takže vedlejší patro má svůj a po návratu platí zase původní.
import{Kus,Dil,kost}from'./jadro.js';import{MODELY_Z}from'./zivysvetModely.js';import{D as C_}from'./castice.js';import{ruch}from'./zvuk.js';import{vyskaV,VYV}from'./vrch.js';
const{sin,cos,atan2,hypot,PI,min,max,abs,exp,floor,ceil,round}=Math,T=2*PI,uh=a=>a-T*round(a/T),MW=92;
let sem=7;const R=()=>(sem=(sem*16807)%2147483647)/2147483647;// náhoda chování
// ---------- kde co bývá ----------
// bidla pro havrany: [dx, dz] na modelu, výška se změří na jeho síti
const BID={hrbLampa:[[0,.3]],hrbAndel:[[0,0]],hrbSocha:[[0,0]],hrbNahrob0:[[0,0]],hrbNahrob1:[[0,0]],hrbNahrob2:[[0,0]],hrbNahrob3:[[-.15,0]],hrbNahnuty:[[-.3,-.5]],hrbKriz:[[-1.3,.05],[1.3,.05]],hrbZed:[[.35,0]],hrbSloup:[[0,0]],hrbRuina:[[-.3,0]],hrobkaF0:[[-1.4,.3],[1.5,.3]],hrobkaF1:[[1.5,.3]],hrobkaF2:[[0,.2]],hrbKara:[[.9,.75]],hrbKulna:[[-1.5,.2],[1.8,.2]],hrbRakve:[[.05,-.6]],hrbSarkofag:[[-1.2,0]],
 vesLampa:[[.1,.2]],vesKriz:[[0,0],[.6,0]],vesPlot:[[.3,0]],vesHoup:[[-.9,0],[.9,0]],vesStul:[[.4,0]],vesLavice:[[.9,.24]],pumpaV:[[0,0]],vesLodka:[[0,.4]],vesKul:[[0,0]],
 katLampa:[[0,0]],katHrobka:[[-1.1,0]],katZabr:[[0,0]],katHromada:[[0,0]],chrKasna:[[0,0]],chrArkada:[[.2,0]],chrTumba:[[-.6,0]],chrSarkofag:[[0,0]],chrPult:[[0,0]],hutJerab:[[1.8,0]],hutKoks:[[0,0]],hutZvon:[[0,0]],sulKlec:[[1,1.3]],
 nahrob:[[0,0]],krizek:[[0,0]],socha:[[0,0]],stromN:[[0,0]],plotek:[[0,0]],sarkofag:[[0,0]]};
// kolik čeho na patře podle části farnosti: [havrani, hejna krys, těla, řetězy, chrliče]
const KOLIK=[[16,24,5,0,6],[9,20,8,6,0],[8,22,6,5,11],[14,20,3,3,6],[4,14,3,7,0],[7,18,0,9,7],[8,0,0,0,0]];
// stromy, na které se věší [kolik, jak daleko od kmene], a stavby s místem pro chrliče [dx,dz]
const STROM={hrbVrba:[2,2.5],vesStrom:[1,1.5]},CHR={hrobkaF0:[[-2.15,1.2],[2.15,1.2]],hrobkaF1:[[-2.15,1.2],[2.15,1.2]],hrobkaF2:[[-2.15,1.2],[2.15,1.2]]};
// sochy s druhou pózou; null = jen se otočí
const SOCHY={hrbAndel:'zsAndel',hrbSocha:'zsSocha',andel_placici:'andel_otoceny',andel_otoceny:'andel_placici',socha:null};
// co se umí rozpadat: [polovina délky, výška, hloubka, trosky (null = má vlastní), 1 = kámen, 2 = sarkofág, zvětšení trosek]
const NABYTEK={lavice:[1,1.1,.7,'zsVrakD',0],chrLavice:[1.95,1.25,.8,'zsVrakD',0],vesLavice:[2.1,1.1,1,'zsVrakD',0],chrZpoved:[1.85,2.7,1.5,'zsVrakZ',0],hrbRakve:[1.1,1.2,1.5,'zsVrakR',0],katRakve:[.6,1.9,1.6,'zsVrakR',0],rakevO:[.6,.7,1.2,'zsVrakR',0],bedna:[.6,.8,1,'zsVrakD',0,.62],stolek:[.7,.8,.9,'zsVrakD',0,.6],clun:[1.1,.7,1,'zsVrakD',0],plotek:[.9,.9,.5,'zsVrakD',0,.7],sarkofagV:[1,1,1,null,2],nahrob:[.5,1.1,.5,'zsVrakK',1,.9],krizek:[.4,1.1,.4,'zsVrakK',1,.7]};
const POC={zsHavS:24,zsHavL:24,zsKri:48,zsKrysa:60,zsDira:16,zsLano:24,zsRetez:16,zsRam:24,zsKonz:16,zsAndel:3,zsSocha:3,zsTris1:24,zsTris2:24,zsPuk:24,zsVrakD:24,zsVrakR:12,zsVrakZ:6,zsVrakK:20};
const MNOZ=[1,1,.8,.6,.45,.3],HT=3.4/* výška modelu viselec i s provazem */,ST=.95,SC=.86;
export function zivysvet(C){const S=C.S,patra=new WeakMap;let F=null,nab=0,wId=null,t=0;
const dil=n=>S.d[n]||(S.d[n]=(()=>{const k=new Kus({v:0,hu:.8});MODELY_Z[n](k);return new Dil(S.sc,k.hotovo(),POC[n]||10,{stavba:!/Krysa|Hav|Kri/.test(n),bezStinu:/Dira|Krysa|Tris|Puk|Lano|Hav|Kri/.test(n)})})());
const mnoz=()=>MNOZ[C.stupenK?.()??0],vid=(x,z)=>{const k=floor(z/2)*MW+floor(x/2);return S.plan?S.vis?.[k]>.45:S.vid?S.vid[k]:1};
// nejvyšší bod modelu nad místem [dx,dz]: změří se na trojúhelnících, jen jednou
const VR=new Map;function vrchol(n,dx,dz){const kl=n+dx+','+dz;if(VR.has(kl))return VR.get(kl);const g=S.d[n]?.m?.[0].geometry;if(!g)return null;const P=g.attributes.position.array,I=g.index?.array,N=I?I.length:P.length/3;let y=null;for(let i=0;i<N;i+=3){const a=(I?I[i]:i)*3,b=(I?I[i+1]:i+1)*3,c=(I?I[i+2]:i+2)*3,ax=P[a]-dx,az=P[a+2]-dz,bx=P[b]-dx,bz=P[b+2]-dz,cx=P[c]-dx,cz=P[c+2]-dz,u=bx*cz-cx*bz,v=cx*az-ax*cz,w=ax*bz-bx*az,s=u+v+w;if(abs(s)<1e-7||!(u*s>=0&&v*s>=0&&w*s>=0))continue;const Y=(u*P[a+1]+v*P[b+1]+w*P[c+1])/s;if(y==null||Y>y)y=Y}VR.set(kl,y);return y}
// konce větví, na které jde věšet: vysoké body dál od kmene, přednost mají blíž ke kameře
const VE=new Map;function vetve(n,r0){if(VE.has(n))return VE.get(n);const g=S.d[n]?.m?.[0].geometry,l=[];if(g){const P=g.attributes.position.array;let H=0;for(let i=1;i<P.length;i+=3)H=max(H,P[i]);const B=[];for(let i=0;i<P.length;i+=3){const r=hypot(P[i],P[i+2]);if(r>r0*.72&&r<r0*1.25&&P[i+1]>H*.74)B.push([P[i],P[i+1],P[i+2]])}B.sort((a,b)=>b[2]-a[2]);for(const b of B)if(l.length<6&&l.every(q=>hypot(q[0]-b[0],q[2]-b[2])>1.3))l.push(b)}VE.set(n,l);return l}
// ---------- rozmístění ----------
function zaloz(){let s=7;for(let i=0;i<S.t.length;i+=3)s=(s*31+S.t[i]+S.tem[i])%2147483647;s=s||5;const r=()=>(s=(s*16807)%2147483647)/2147483647,mich=a=>{for(let i=a.length-1;i>0;i--){const q=r()*(i+1)|0;[a[i],a[q]]=[a[q],a[i]]}return a};
 const P=S.P,K=KOLIK[P]||KOLIK[0],f={bid:[],hav:[],dir:[],kyv:[],chr:[],soc:[],vraky:[],posk:[],pohnuto:0,alarm:-9,soT:25+R()*30,chT:3},st=S.plan?.stav||[],V=[...st.filter(v=>!v.dum),...S.ob.filter(o=>o.typ!='_').map(o=>({n:o.typ,x:o.x,z:o.z,a:o.ry,s:o.s,ob:o}))];
 const bod=(v,dx,dz)=>{const a=v.a||0,q=v.s||1;return[v.x+(dx*cos(a)+dz*sin(a))*q,v.z+(dz*cos(a)-dx*sin(a))*q]},pod=(x,z)=>S.dl(floor(x/2),floor(z/2));
 for(const v of V)for(const[dx,dz]of BID[v.n]||[]){const y=vrchol(v.n,dx,dz);if(y==null||y<.5)continue;const[x,z]=bod(v,dx,dz);f.bid.push({x,z,y:(v.y||0)+y*(v.sy||v.s||1),v})}
 // havrani po dvou až pěti na blízkých bidlech
 {const B=mich([...f.bid]),str=[];let n=K[0];for(const b of B){if(n<=0)break;if(str.some(q=>hypot(q.x-b.x,q.z-b.z)<17))continue;str.push(b);const l=f.bid.filter(q=>!q.h&&hypot(q.x-b.x,q.z-b.z)<7).sort((p,q)=>hypot(p.x-b.x,p.z-b.z)-hypot(q.x-b.x,q.z-b.z)),m=min(n,2+(r()*4|0),l.length);for(let i=0,c=0;i<l.length&&c<m;i++){if(l.slice(0,i).some(q=>q.h&&hypot(q.x-l[i].x,q.z-l[i].z)<.9))continue;c++;n--;const h={b:l[i],st:'sed',x:l[i].x,y:l[i].y,z:l[i].z,a:r()*T,a0:0,vx:0,vy:0,vz:0,sk:0,f:r()*9,nerv:.5+r()*.5,t:r()*6,kl:0};h.a0=h.a;l[i].h=h;f.hav.push(h)}}}
 // krysí díry: volná podlaha, na sever od ní zeď nebo hráz, a před ní hejno
 {const k=[];for(let y=2;y<S.data.length/4/MW-3;y++)for(let x=2;x<MW-2;x++){const q=S.dl(x,y),u=S.dl(x,y-1);if(q==1&&(u==0||u==6)&&S.dl(x,y+1)==1)k.push([x*2+1,y*2+1])}for(const[x,z]of mich(k)){if(f.dir.length>=K[1])break;if(f.dir.some(q=>hypot(q.x-x,q.z-z)<9.5)||S.blizko(x,z).some(o=>hypot(o.x-x,o.z-z)<o.r+.8)||hypot(x-S.K.cx,z-S.K.cz)<9)continue;const d={x,z:z-.86,l:[],st:'klid',kl:0},n=3+(r()*4|0);for(let i=0;i<n;i++)for(let g=0;g<6;g++){const X=x+(r()-.5)*6,Z=z+r()*2.6-.2;if(pod(X,Z)!=1||pod((X+x)/2,Z)!=1||S.blizko(X,Z).some(o=>hypot(o.x-X,o.z-Z)<o.r+.3))continue;d.l.push({x:X,z:Z,hx:X,hz:Z,a:r()*T,f:r()*9,v:0,t:r()*2});break}if(d.l.length>1)f.dir.push(d)}}
 // kyvadla: závěs v [x,y,z], lano délky L, na konci tělo nebo řetěz. a = natočení, ax a az = výchylky do stran světa
 const kyv=(typ,x,y,z,L,o={})=>f.kyv.push({typ,x,y,z,L,ax:0,az:0,vx:0,vz:0,bx:0,bz:0,wx:0,wz:0,a:r()*T,f:r()*9,s:ST*(.94+r()*.12),...o});
 let te=K[2],re=K[3],ch=K[4];for(const v of mich(V.filter(v=>STROM[v.n]))){const[n0,r0]=STROM[v.n],n=min(te,v.n=='hrbVrba'&&v.s>1.2?4:n0);let c=0;for(const b of vetve(v.n,r0)){if(c>=n)break;const q=v.s||1,a=v.a||0,x=v.x+(b[0]*cos(a)+b[2]*sin(a))*q,z=v.z+(b[2]*cos(a)-b[0]*sin(a))*q,y=b[1]*(v.sy||q)-.06;if(pod(x,z)!=1)continue;c++;te--;kyv('telo',x,y,z,max(0,y-1.9-HT*ST))}}
 // na severních zdech ramena, v síních chrliče
 {/* jen zeď v plné výšce: za ní musí být aspoň tři dlaždice bez podlahy */const H=VYV[P],pl=new Set((S.vrch||[]).filter(q=>!q.a&&q.v>=1).map(q=>q.x+','+q.z)),z=H>5&&P!=6?mich(S.zdi.filter(q=>/^S/.test(q.n)&&!q.b&&pod(q.x,q.z+2)==1&&pod(q.x,q.z+4)==1&&pl.has(q.x+','+q.z))):[],uz=[],volno=(q,d)=>uz.every(u=>hypot(u.x-q.x,u.z-q.z)>d),chrl=(x,y,z,a,s,zed)=>{ch--;f.chr.push({x,y,z,a,h:0,nh:0,t:0,ziv:r()<.65,s,zed})};
  for(const v of mich(V.filter(v=>CHR[v.n])))for(const[dx,dz]of CHR[v.n]){if(ch<=0)break;const y=vrchol(v.n,dx,dz);if(y==null)continue;const[x,Z]=bod(v,dx,dz);chrl(x,y*(v.sy||v.s||1),Z,v.a||0,SC,null)}
  for(const q of z){if(ch<=0)break;if(!volno(q,9))continue;uz.push(q);chrl(q.x,2.95,q.z+1.7,0,SC,q)}
  for(const q of z){if(te<=0&&re<=0)break;if(!volno(q,7))continue;uz.push(q);const tl=te>0&&(re<=0||r()<.5);if(tl)te--;else re--;kyv(tl?'telo':'retez',q.x,min(5.3,H-.9)+.03,q.z+2.17,tl?.3:.1,{ram:q})}
  // v podzemí bez zdí visí z klenby nad propastí u kraje
  if(te>0||re>0){const k=[];for(let y=4;y<60;y++)for(let x=3;x<MW-3;x++)if(S.dl(x,y)==8&&S.dl(x+1,y)==8&&S.dl(x-1,y)==8&&([1,2,3].some(b=>S.dl(x,y+b)==1)||S.dl(x+2,y)==1||S.dl(x-2,y)==1))k.push({x:x*2+1,z:y*2+1});for(const q of mich(k)){if(te<=0&&re<=0)break;if(!volno(q,8))continue;uz.push(q);const tl=te>0&&(re<=0||r()<.6);if(tl)te--;else re--;kyv(tl?'telo':'retez',q.x,11.5,q.z,tl?8:6.4,{dal:1})}}}
 // lustry se houpou taky
 for(const v of st)if(v.n=='chrLustr'){v.zs=1;kyv('lustr',v.x,11*(v.s||1),v.z,11,{v,a:v.a||0})}
 for(const v of V)if(v.n in SOCHY&&!v.rx&&!(v.y<0))f.soc.push({v,ob:v.ob||null,x:v.x,z:v.z,vid:0,mimo:0});
 if(f.hav.length)['zsHavS','zsHavL','zsKri'].forEach(dil);if(f.dir.length)['zsKrysa','zsDira'].forEach(dil);if(f.kyv.length)['zsLano','zsRetez','zsRam'].forEach(dil);if(f.chr.length)dil('zsKonz');C.ms.predem([...(f.chr.length?['chrlic']:[]),...(f.kyv.some(q=>q.typ=='telo')?['viselec']:[])]);
 return f}
const stav=()=>{const K=S.K;if(!K)return null;let f=patra.get(K);if(!f)patra.set(K,f=zaloz());return f},jde=()=>!C.sim&&C.G&&!C.G.dvur&&S.K;
// ---------- podněty ----------
// hluk v místě: havrani v doslechu vzlétnou jeden po druhém, krysy se rozutečou
function hluk(x,z,r){if(!F)return;let n=0;for(const h of F.hav)if(h.st=='sed'&&!(h.kl>0)){const d=hypot(h.x-x,h.z-z);if(d<r*h.nerv*1.15){h.st='lek';h.t=.03+d*.018+R()*.22;h.od=[x,z];n++}}if(n)krik(F.hav.find(h=>h.st=='lek'));for(const d of F.dir)if(d.st=='klid'&&hypot(d.x-x,d.z-z)<r*.62)utec(d)}
let krT=-9;const krik=h=>{if(!h||t-krT<1.6)return;krT=t;ruch('hejno',h)};
const utec=d=>{d.st='beh';d.kl=12+R()*10;for(const k of d.l)k.t=R()*.5;if(C.na?.(d.x,d.z,0)&&vid(d.x,d.z+1))ruch('krysy',d)};
// tlaková vlna: rozhoupe, co visí
function vlna(x,z,r,s=1){if(!jde())return;const f=F=stav();hluk(x,z,r*2+9);for(const q of f.kyv){const d=hypot(q.x-x,q.z-z),D=r*1.5+2;if(d>D)continue;const a=atan2(q.x-x,q.z-z),v=(1-d/D)*(q.typ=='lustr'||q.dal?.4:1.7)*s*(d<.5?.5:1);q.vx+=sin(a)*v;q.vz+=cos(a)*v;q.wx-=sin(a)*v*.5;q.wz-=cos(a)*v*.5;vrz(q,v)}}
let vrT=-9;const vrz=(q,v)=>{if(v>.7&&t-vrT>1.3&&C.na?.(q.x,q.z,2)){vrT=t;ruch('lano',q)}};
// rána do předmětu: podle zbývající výdrže praská a povoluje. u = kolik zbývá (1 až 0), a = směr rány
function rana(o,u,a){if(!jde())return;const v=o.st||o,N=NABYTEK[o.st?o.st.n:o.typ];if(!N)return;const f=F=stav(),q=u<.4?2:u<.78?1:0,kam=N[4],E=C.ef;if(q<=(v.po||0))return;v.po=q;if(!f.posk.includes(v))f.posk.push(v);v.nz=(R()<.5?-1:1)*(q>1?.085+R()*.05:.025+R()*.02)/max(.8,N[0]*.62);v.nx=(R()-.5)*(q>1?.12:.04);
 for(let i=E.N(q*4+2);i--;){const b=a+PI+(R()-.5)*2.4,w=1.5+R()*3;E.p(C_.ulomek,o.x+(R()-.5)*N[0],.5+R()*.6,o.z+(R()-.5)*.6,sin(b)*w,1.5+R()*3,cos(b)*w,.7+R()*.5,.07+R()*.08,.06,kam?'#a29e98':i%3?'#b08a5c':'#5a4430',1,9,.8,0,0,.05,(R()-.5)*14)}
 C.fy.prach(o.x,o.z,.4,a+PI);for(let i=0;i<q;i++){const b=a+(R()-.5)*1.6,w=1.5+R()*2;C.fy.kus(kam?'kuKamen':'kuPrkno',o.x+(R()-.5)*N[0],.7,o.z,sin(b)*w,2+R()*1.5,cos(b)*w,.12+R()*.06,30)}if(!kam)ruch('praskot',o)}
// předmět se rozpadl: trosky zůstanou ležet
function trosky(o){if(!jde())return;const v=o.st||o,N=NABYTEK[o.st?o.st.n:o.typ];if(!N)return;const f=F=stav();f.posk=f.posk.filter(q=>q!=v);if(N[3])f.vraky.push({x:v.x,z:v.z,a:(o.st?v.a:o.ry)||0,n:N[3],s:(N[5]||(N[3]=='zsVrakD'?N[0]/1.35:1))*(v.s||1)});if(f.vraky.length>60)f.vraky.shift();for(const p of f.bid)if(p.v==o.st||p.v.ob==o){p.pryc=1;if(p.h?.st=='sed'){p.h.st='lek';p.h.t=0;p.h.od=[v.x,v.z]}}}
// ---------- havrani ----------
function bidlo(h,hr,od){let b=null,q=-1e9;for(const p of F.bid){if(p.h||p.pryc)continue;const d=hypot(p.x-h.x,p.z-h.z),dh=hypot(p.x-hr.x,p.z-hr.z);if(d<7||d>42||dh<(C.G.boj?13:8)||od&&hypot(p.x-od[0],p.z-od[1])<12)continue;let v=-abs(d-17)*.25-max(0,dh-22)*.3+R()*7;for(const e of C.G.foes)if(!e.dead&&hypot(e.x-p.x,e.z-p.z)<7)v-=9;if(v>q){q=v;b=p}}return b}
function vzlet(h){const hr=C.G.h,od=h.od||[h.x,h.z],a=atan2(h.x-od[0],h.z-od[1])+(R()-.5)*1.2,s=h.hlas;if(h.b)h.b.h=null;h.b=null;h.hlas=null;h.st='let';h.spech=7.6;h.t=0;h.kr=2.2+R()*1.9;h.vx=sin(a)*3;h.vz=cos(a)*3;h.vy=4.6;h.sm=R()<.5?-1:1;
 // kdo varuje před houfem, proletí kolem hrdiny na druhou stranu: je vidět, odkud přiletěl, a nezůstane viset nad útočníky
 if(s){const b=atan2(s[0]-hr.x,s[1]-hr.z),o=h.sm*(4.5+R()*2.5),l=7+R()*3;h.cx=hr.x-sin(b)*l+cos(b)*o;h.cz=hr.z-cos(b)*l*.8-sin(b)*o*.8;h.r=2+R();h.kr=1.9+R()*.8;h.spech=9.6;const q=atan2(h.cx-h.x,h.cz-h.z);h.vx=sin(q)*5;h.vz=cos(q)*5;h.vyh=4.4+R()*1.2}else{h.cx=h.x+sin(a)*4;h.cz=h.z+cos(a)*4;h.r=5+R()*2.6;h.vyh=5.2+R()*2}if(C.na(h.x,h.z,1)&&vid(h.x,h.z))C.hao?.peri(h.x,h.y+.2,h.z,2,1.4)}
function krokH(h,dt){const hr=C.G.h;if(h.kl>0)h.kl-=dt;
 if(h.st=='sed'){h.t-=dt;if(h.t<0){h.t=1.2+R()*5;h.a0=h.a+(R()-.5)*(R()<.3?2.6:.7);h.hop=R()<.3?.18:0}h.a+=uh(h.a0-h.a)*min(1,dt*9);if(h.hop>0)h.hop-=dt;const d=hypot(h.x-hr.x,h.z-hr.z),v=hypot(hr.vx||0,hr.vz||0);if(d<(v>2?3.1:1.8)&&!(h.kl>0)){h.st='lek';h.t=R()*.12;h.od=[hr.x,hr.z]}return}
 if(h.st=='lek'){if((h.t-=dt)<0)vzlet(h);return}
 if(h.st=='pryc'){if((h.t-=dt)<0){const b=bidlo({x:hr.x+(R()-.5)*50,z:hr.z+(R()-.5)*40},hr);if(b&&!C.na(b.x,b.z,2)){h.b=b;b.h=h;h.x=b.x;h.y=b.y;h.z=b.z;h.st='sed';h.t=2}else h.t=4}return}
 h.t+=dt;let tx,ty,tz,vm=h.spech;const b=h.b;if(!b){const f=atan2(h.x-h.cx,h.z-h.cz)+h.sm*.75;tx=h.cx+sin(f)*h.r;tz=h.cz+cos(f)*h.r;ty=h.vyh;if(h.t>h.kr){const p=bidlo(h,hr,h.od);if(p){h.b=p;p.h=h}else if(h.t>h.kr+5){ty=14;tx=h.x+sin(h.a)*9;tz=h.z+cos(h.a)*9;if(h.y>12||!C.na(h.x,h.z,4)){h.st='pryc';h.t=12+R()*14;return}}}}
 else{if(b.pryc){h.b=null;b.h=null;h.t=h.kr;return}const d=hypot(b.x-h.x,b.z-h.z);tx=b.x;tz=b.z;ty=b.y+.12+min(5,d*.45);vm=min(h.spech,1.1+d*1.5);if(d<.34&&abs(h.y-b.y)<.5){h.st='sed';h.x=b.x;h.y=b.y;h.z=b.z;h.t=1+R()*2;h.a0=h.a;h.kl=1.5;h.sk=0;return}}
 const dx=tx-h.x,dz=tz-h.z,l=hypot(dx,dz)||.01,k=1-exp(-dt*(b?5:2.6));h.vx+=(dx/l*vm-h.vx)*k;h.vz+=(dz/l*vm-h.vz)*k;h.vy+=(max(-5,min(5,(ty-h.y)*2.2))-h.vy)*(1-exp(-dt*5));h.x+=h.vx*dt;h.y+=h.vy*dt;h.z+=h.vz*dt;const o=uh(atan2(h.vx,h.vz)-h.a);h.a+=o*min(1,dt*9);h.sk+=(max(-.9,min(.9,-o*1.6))-h.sk)*min(1,dt*6)}
function kresliH(h,X,c0){const s=1.18;if(h.st!='let'){const u=h.hop>0?sin(h.hop/.18*PI)*.12:0;S.d.zsHavS.dej(h.x,h.y+u,h.z,s*(h.st=='lek'?1.05:1),h.st=='lek'?-.25:.05*sin(c0*2+h.f),h.a,0);return}
 const maha=h.vy>.6||h.b&&hypot(h.b.x-h.x,h.b.z-h.z)<4||h.t<1.1,ph=c0*(maha?27:13)+h.f,w=maha?sin(ph)*.95:.16+.3*sin(ph)*max(0,sin(c0*1.3+h.f*3)),m=kost(null,h.x,h.y,h.z,-max(-.5,min(.5,h.vy*.09)),h.a,h.sk,s*1.12),z=h.z;S.d.zsHavL.m4(m,.6,.7,.95,.1,z);S.d.zsKri.m4(kost(m,.06,.05,.02,0,0,w),.6,.7,.95,.1,z);S.d.zsKri.m4(kost(m,-.06,.05,.02,0,PI,w),.6,.7,.95,.1,z);X.disk.dej(h.x,.03,h.z,.5+h.y*.04,1,.36+h.y*.03,0,h.a,0,'#05060a',.36/(1+h.y*.14))}
// hejn je málo, patro velké: kdo sedí daleko a mimo záběr, přesedne poblíž hrdiny, pořád mimo záběr. Hráč tak na havrany naráží celou cestu.
function presun(na){const G=C.G,hr=G.h;const d=h=>hypot(h.x-hr.x,h.z-hr.z);if(F.hav.filter(h=>h.st=='sed'&&d(h)<25).length>2)return;const l=F.hav.filter(h=>h.st=='sed'&&d(h)>31&&!na(h.x,h.z,4)).sort((a,b)=>d(b)-d(a)).slice(0,2+(R()*3|0)),v=F.bid.filter(p=>!p.h&&!p.pryc&&d(p)>13&&d(p)<25&&!na(p.x,p.z,2.5));if(l.length<2||!v.length)return;const q=v[R()*v.length|0];v.sort((a,b)=>hypot(a.x-q.x,a.z-q.z)-hypot(b.x-q.x,b.z-q.z));let z=null;for(const h of l){const p=v.find(p=>!p.h&&hypot(p.x-q.x,p.z-q.z)<7&&(!z||hypot(p.x-z.x,p.z-z.z)>.9));if(!p)break;h.b.h=null;h.b=z=p;p.h=h;h.x=p.x;h.y=p.y;h.z=p.z;h.a=h.a0=R()*T}}
// blížící se houf: havrani na jeho cestě vzlétnou s krákáním a proletí kolem hrdiny
const vzb=new WeakSet;function varuj(){const G=C.G,hr=G.h;if(t-F.alarm<7)return;const zle=(x,z,r)=>{let n=0;for(const h of F.hav)if(h.st=='sed'&&!(h.kl>0)&&hypot(h.x-x,h.z-z)<r){h.st='lek';h.t=R()*.5;h.od=[x,z];h.hlas=n<4?[x,z]:null;n++}if(n){F.alarm=t;F.alN=(F.alN||0)+1;krik(F.hav.find(h=>h.st=='lek'))}return n};
 for(const g of G.skup||[]){const d=hypot(g.x-hr.x,g.z-hr.z);if(d<9||d>34)continue;if(g.st=='bdi'&&!vzb.has(g)){vzb.add(g);const e=g.l.find(e=>!e.dead)||g;if(hypot(e.x-hr.x,e.z-hr.z)>9&&zle(e.x,e.z,11))return}else if(g.st=='klid'&&g.cesta&&!g.stoj&&g.l.length&&zle(g.x,g.z,7))return}
 for(const e of G.foes)if(!e.dead&&!(e.sn>0)&&!e.jam&&((e.run||0)>.2||hypot(e.vx||0,e.vz||0)>.8)&&hypot(e.x-hr.x,e.z-hr.z)>9&&zle(e.x,e.z,7.5))return}
// ---------- krysy ----------
function krokD(d,dt,na){const hr=C.G.h;if(d.st=='pryc'){if((d.kl-=dt)<0&&hypot(d.x-hr.x,d.z-hr.z)>15&&!na(d.x,d.z,1)){d.st='klid';for(const k of d.l){k.x=k.hx;k.z=k.hz;k.pryc=0}}return}
 let vse=1,sv=0;for(const k of d.l){if(k.pryc)continue;vse=0;k.t-=dt;if(d.st=='klid'){if(hypot(k.x-hr.x,k.z-hr.z)<6)sv=1;if(k.t<0){k.t=.4+R()*2.2;k.ca=k.a+(R()-.5)*2;k.v=R()<.45?1.1:0}k.a+=uh((k.ca??k.a)-k.a)*min(1,dt*8);if(k.v){const x=k.x+sin(k.a)*k.v*dt,z=k.z+cos(k.a)*k.v*dt;if(hypot(x-k.hx,z-k.hz)<.7){k.x=x;k.z=z}else{k.v=0;k.ca=atan2(k.hx-k.x,k.hz-k.z)}}continue}
  if(k.t>0){k.v=0;continue}const dx=d.x-k.x,dz=d.z-k.z,l=hypot(dx,dz);if(l<.14){k.pryc=1;continue}k.v=min(5.6,(k.v||1.5)+dt*18);const a=atan2(dx,abs(dx)>1.2?dz*1.6:dz)+sin(t*19+k.f)*.3*min(1,l);k.a+=uh(a-k.a)*min(1,dt*16);const q=min(l,k.v*dt);k.x+=dx/l*q*.7+sin(k.a)*q*.3;k.z+=dz/l*q*.7+cos(k.a)*q*.3}
 if(sv)utec(d);if(vse&&d.st=='beh')d.st='pryc'}
// ---------- kyvadla ----------
function krokK(q,dt){const hr=C.G.h,l=q.typ=='lustr'?7:q.L+(q.typ=='telo'?HT*q.s*.7:1.2),w=(q.typ=='lustr'?8:16)/max(1.1,l),tl=q.typ=='lustr'?.35:.5;
 if(q.typ!='lustr'){/* hrdina do něj strčí, střela škubne */const ex=q.x+sin(q.ax)*l,ez=q.z+sin(q.az)*l,d=hypot(ex-hr.x,ez-hr.z);if(d<.95&&!q.dal){const v=hypot(hr.vx||0,hr.vz||0);if(v>.8){q.vx+=(hr.vx||0)*dt*2.6;q.vz+=(hr.vz||0)*dt*2.6;vrz(q,1)}}if(!(q.rT>t))for(const b of C.G.moje)if(abs(b.x-ex)<.75&&abs(b.z-ez)<.75){q.rT=t+.07;const v=hypot(b.vx,b.vz)||1,k=q.dal?.15:.4;q.vx+=b.vx/v*k;q.vz+=b.vz/v*k;q.wx+=b.vx/v*k*1.5;q.wz+=b.vz/v*k*1.5;if(q.typ=='telo')C.ef.p(C_.ulomek,ex,max(1.2,q.y-q.L-2),ez,b.vx/v,1,b.vz/v,.7,.05,.05,'#a79e8a',.9,3,1.5,0,0,.05,5);vrz(q,.8);break}}
 const vit=.012*sin(t*.8+q.f);for(const[p,v,o]of[['ax','vx',0],['az','vz',1.7]]){q[v]+=(-w*(q[p]-vit*cos(o))-tl*q[v])*dt;q[p]=max(-.6,min(.6,q[p]+q[v]*dt))}
 // tělo na konci lana se zpožďuje
 if(q.typ=='telo')for(const[p,v,r]of[['bx','wx','ax'],['bz','wz','az']]){q[v]+=(-22*(q[p]-q[r])-1.5*q[v])*dt;q[p]=max(-.75,min(.75,q[p]+q[v]*dt))}}
// výchylka do stran světa převedená na [rx, rz] dílu natočeného o a
const nakl=(a,tx,tz)=>[-(tx*sin(a)+tz*cos(a)),tx*cos(a)-tz*sin(a)],visi=(n,x,y,z,a,tx,tz,s,sy=s)=>{const[rx,rz]=nakl(a,tx,tz);S.d[n].dej(x,y,z,s,rx,a,rz,sy)};
function kresliK(q){if(q.typ=='lustr'){const[rx,rz]=nakl(q.a,q.ax,q.az),H=q.y;S.d.chrLustr?.dej(q.x+sin(q.ax)*H,H-H*cos(q.ax)*cos(q.az),q.z+sin(q.az)*H,q.v.s||1,rx,q.a,rz);return}
 if(q.ram){if(!C.fp&&vyskaV({...q.ram,a:0,v:1},C.G.h)<.75)return;S.d.zsRam.dej(q.x,q.y,q.z-1.15,1)}const L=q.L,ex=q.x+sin(q.ax)*L,ez=q.z+sin(q.az)*L,ey=q.y-L*cos(q.ax)*cos(q.az);if(L>.05)visi('zsLano',q.x,q.y,q.z,0,q.ax,q.az,q.typ=='retez'?1.3:1,L);
 if(q.typ=='telo'){/* model stojí na počátku, otáčí se kolem horního konce provazu */const[rx,rz]=nakl(q.a,q.bx,q.bz),H=HT*q.s;C.ms.dej('viselec',ex+sin(q.bx)*H,ey-H*cos(q.bx)*cos(q.bz),ez+sin(q.bz)*H,{a:q.a,s:q.s,rx,rz,c:[2,1.95,1.85]})}else visi('zsRetez',ex,ey,ez,q.a,q.ax*1.15,q.az*1.15,1)}
// ---------- chrliče ----------
function krokC(f,dt,na){const hr=C.G.h;if((f.chT-=dt)<0){/* vybere se jeden, který má hrdinu před sebou */const l=f.chr.filter(c=>c.ziv&&!(c.t>0)&&hypot(c.x-hr.x,c.z-hr.z)<15&&na(c.x,c.z,0)&&abs(uh(atan2(hr.x-c.x,hr.z-c.z)-c.a))<1.5);if(l.length){l[R()*l.length|0].t=5+R()*4;f.chT=6+R()*9}else f.chT=2}
 for(const c of f.chr){let y=0,n=0;if(c.t>0){c.t-=dt;y=max(-1.25,min(1.25,uh(atan2(hr.x-c.x,hr.z-c.z)-c.a)));n=min(.5,atan2(c.y-1,hypot(hr.x-c.x,hr.z-c.z)))}const v=(c.t>0?.95:.5)*dt;c.h+=max(-v,min(v,y-c.h));c.nh+=max(-v*.5,min(v*.5,n-c.nh))}}
// ---------- sochy ----------
// Pohne se nejvýš jedna za patro a jen mimo záběr: hrdina ji nejdřív viděl zblízka, pak od ní na chvíli odešel. Kolize je kruh, takže se průchodnost nemění.
function krokS(f,dt,na){const hr=C.G.h;f.soT-=dt;for(const s of f.soc){const d=hypot(s.x-hr.x,s.z-hr.z);if(na(s.x,s.z,2.5)){s.mimo=0;if(d<12&&vid(s.x,s.z))s.vid+=dt}else if(s.vid>1.2)s.mimo+=dt;
  if(!f.pohnuto&&f.soT<0&&s.mimo>2.5&&d<38){f.pohnuto=1;const a=atan2(hr.x-s.x,hr.z-s.z),n=SOCHY[s.v.n];if(s.ob)s.ob.ry=a;else{/* velký anděl se na podstavci jen pootočí, ať nezajede do pilíře */s.v.a=/^andel/.test(n)?s.v.a+max(-.4,min(.4,uh(a-s.v.a))):a;if(n){if(MODELY_Z[n])dil(n);s.v.n=n}}s.zm=1}}}
// ---------- krok a kreslení ----------
function krok(dt){if(!jde())return;const G=C.G,hr=G.h,f=F=stav(),na=C.na,w=C.zb?.();dt=min(.05,dt)*(G.zl>0?.35:1);t+=dt;if(dt<=0||!na)return;
 if(w){if(w!==wId||w.nab>nab)wId=w;else if(w.nab<nab)hluk(hr.x,hr.z,15);nab=w.nab;if((f.vT=(f.vT||0)-dt)<0){f.vT=.22;varuj();if((f.prT=(f.prT||0)-.22)<0){f.prT=C.G.boj&&!C.G.boj.kon?8:3;presun(na)}}}
 for(const h of f.hav)krokH(h,dt);for(const d of f.dir)if(abs(d.x-hr.x)<26&&abs(d.z-hr.z)<22)krokD(d,dt,na);else if(d.st!='klid')d.kl-=dt;for(const q of f.kyv)if(abs(q.vx)+abs(q.vz)>.05||na(q.x,q.z,7))krokK(q,dt);if(f.chr.length)krokC(f,dt,na);if(f.soc.length)krokS(f,dt,na)}
function kresli(dt,c0,sv,X,na){if(!jde())return;krok(dt);const f=F,hr=C.G.h,m=mnoz();
 for(let i=ceil(f.hav.length*m);i--;){const h=f.hav[i];if(h.st!='pryc'&&na(h.x,h.z-h.y*.5,2+h.y*.4)&&(vid(h.x,h.z)||h.st=='let'&&!S.dl(h.x/2|0,h.z/2|0)))kresliH(h,X,c0)}
 for(const d of f.dir){if(!na(d.x,d.z,4)||!vid(d.x,d.z+1))continue;S.d.zsDira.dej(d.x,0,d.z,1);if(d.st=='pryc')continue;for(let i=ceil(d.l.length*max(.5,m));i--;){const k=d.l[i];if(k.pryc)continue;const b=k.v>2;S.d.zsKrysa.dej(k.x,b?abs(sin(c0*17+k.f))*.07:0,k.z,1.35,b?sin(c0*17+k.f)*.16:k.v?0:.03*sin(c0*11+k.f),k.a,0)}}
 for(const q of f.kyv)if(na(q.x,q.z,q.dal?7:4)&&(q.dal?!S.plan||S.vis[floor(q.z/2)*MW+floor(q.x/2)]>.2:vid(q.x,q.z)))kresliK(q);
 for(const c of f.chr){if(!na(c.x,c.z,4)||!vid(c.x,c.z+1))continue;if(c.zed){if(!C.fp&&vyskaV({...c.zed,a:0,v:1},hr)<.75)continue;S.d.zsKonz.dej(c.x,c.y,c.z-.68,1.3)}sv.dej(c.x+sin(c.a)*1.1,c.z+cos(c.a)*1.1,3.6,'#b4c6ea',.55,c.y+1.2);C.ms.dej('chrlic',c.x,c.y,c.z,{a:c.a,s:c.s,c:[2,2,2.1],cast:{head:[c.nh,c.h,c.h*.14]}})}
 for(const v of f.posk){const N=NABYTEK[v.n||v.typ],q=v.s||1;if(na(v.x,v.z,3))dil(N[4]>1?'zsPukS':N[4]?'zsPuk':v.po>1?'zsTris2':'zsTris1').dej(v.x,v.y||0,v.z,N[0]*q,v.nx||0,(v.typ?v.ry:v.a)||0,v.nz||0,N[1]*q,N[2]*q)}
 for(const v of f.vraky)if(na(v.x,v.z,3)&&vid(v.x,v.z))dil(v.n).dej(v.x,0,v.z,v.s,0,v.a,0)}
return C.zs={vlna,hluk,rana,trosky,krok,kresli,get f(){return stav()}}}
