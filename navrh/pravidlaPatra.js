// Pravidla souvislých pater na jednom místě: kolik čeho na patře má být, z čeho se skládají houfy a kontrola hotového rozvržení (over). Čistá data a funkce, běží i v node.
// Rozvržení, které pravidla poruší, se zahodí a vymyslí znovu (kobka.js).
import{rn,rs,ri,los,mich}from'./plan.js';
const{min,max,hypot,round,abs}=Math;
export const PRAVIDLA={
 boss:[1,1],        // síň bosse
 bossDal:90,        // nejmíň tolik jednotek pěšky od vchodu k jeho bráně
 mist:[10,14],      // větší místa bez vchodu, pokladny a síně bosse
 odbocky:[3,4],     // z toho slepá ramena
 okruhy:2,          // nejmíň tolik okruhů v síti cest
 kram:[1,1],udalost:[1,1],poklad:[1,1],
 truhly:[2,3],truhlyMimo:1, // truhly celkem a kolik nejmíň mimo hlavní cestu
 leceni:[1,2],      // studna nebo oltář
 nepratel:[90,130], // běžní nepřátelé v houfech (u střetů i ti, kdo přijdou až v průběhu)
 vudci:[2,3],vzacny:[1,1],
 prvniHouf:6,       // nejvíc nepřátel v houfu nejblíž u vchodu
 tajemstvi:[1,1]};
// témata nepřátel podle kusu farnosti: každé patro si vylosuje hlavní a vedlejší, h je horda a t těžší druhy
export const TEMATA_H=[
{hroby:[{drobek:1},{kostra:3,strel:1}],smecka:[{krysa:2,drobek:1},{pes:4,kostra:1}],strelci:[{drobek:3,netopyr:1},{strel:3,kostra:1}],zvonice:[{netopyr:3,drobek:1},{zvonik:1,strel:1,kostra:1}],hmyz:[{krysa:3,nafouk:1},{pavouk:3,kostra:1}],jatky:[{nafouk:1,drobek:3},{reznik:1,kostra:3}]},
{krysy:[{krysa:5,drobek:1},{plivac:1,pes:2}],mor:[{drobek:3,nafouk:2},{doktor:2,kostra:2}],prizraky:[{netopyr:3,drobek:2},{duch:3,kostra:1}],nosici:[{drobek:3,krysa:1},{rakvar:2,strel:2}],kult:[{drobek:3,nafouk:1},{mnich:2,kostra:2,novic:1}],ohen:[{lebka:1,netopyr:2,drobek:1},{plivac:1,strel:2,kostra:1}],hmyz:[{krysa:2,netopyr:2},{pavouk:3,kostra:1}]},
{novicove:[{drobek:3,netopyr:1},{novic:4}],jizda:[{krysa:4,drobek:1},{jezdec:1,pes:3}],provazy:[{krysa:3,drobek:1},{vazac:2,novic:2}],svice:[{drobek:3,lebka:1},{svicnik:1,novic:3}],slib:[{drobek:2,netopyr:2},{novic:3,vazac:2,svicnik:1}],karantena:[{nafouk:2,krysa:2},{doktor:3,plivac:2}]},
{ulice:[{drobek:3,krysa:1},{plavec:2,kostra:1}],rybari:[{drobek:3,netopyr:1},{rybar:2,plavec:1}],skola:[{drobek:4},{plavec:2,kostra:1}],odliv:[{krysa:3,drobek:1},{rybar:1,plavec:2}],prevoz:[{nafouk:2,drobek:2},{rybar:1,strel:2}],chaluhy:[{netopyr:2,drobek:2},{plavec:3,pavouk:1}]},
{smena:[{drobek:3,krysa:1},{havir:2,kostra:1}],zeny:[{drobek:3},{solna:2,strel:1}],plyn:[{nafouk:3,drobek:1},{havir:3}],sul:[{netopyr:2,drobek:2},{solna:3,havir:1}],vyplata:[{drobek:3,krysa:2},{havir:2,solna:1}],voziky:[{krysa:4,drobek:1},{havir:1,rakvar:2}]},
{nocni:[{drobek:3,lebka:1},{topic:1,novic:3}],odlitky:[{drobek:3,krysa:1},{odlitek:3}],straz:[{netopyr:3,drobek:1},{novic:3,svicnik:1}],koks:[{lebka:2,drobek:2},{topic:2,novic:1}],lana:[{nafouk:2,drobek:2},{vazac:3,novic:1}],pruvod:[{krysa:3,drobek:1},{svicnik:1,novic:3,vazac:1}]}];
const vaha=o=>{const s=Object.values(o).reduce((a,b)=>a+b,0);let u=rn()*s;for(const k in o)if((u-=o[k])<=0)return k;return Object.keys(o)[0]};
// Krypty: na každém patře zvoní aspoň ve dvou houfech někdo, kdo budí nepohřbené, jinak by na hřbitově nebyl důvod pohřbívat
function zvonici(H){const L=H.filter(g=>!g.prv&&g.m.dal>1&&g.dr.length>5&&!g.dr.includes('zvonik'));for(let n=2-H.filter(g=>g.dr.includes('zvonik')).length;n>0&&L.length;n--){const g=los(L);L.splice(L.indexOf(g),1);const i=g.dr.findIndex(k=>['kostra','strel','pes','pavouk'].includes(k));i>=0&&g.dr.filter(k=>k!='zvonik'&&['kostra','strel','pes','pavouk','reznik'].includes(k)).length>1?g.dr[i]='zvonik':g.dr.push('zvonik')}}
// rozepíše houfy: kde stojí, kolik jich je a z čeho. P.zony jsou místa pro boj, P.misto(m,r,o) najde volný bod.
export function rozpis(P,kde,pr=PRAVIDLA){const T=TEMATA_H[kde],[a,b]=mich(Object.keys(T));P.tema=[a,b];
 const Z=P.M.filter(m=>m.typ=='boj'||m.typ=='straz'),N=ri(pr.nepratel[0]+4,pr.nepratel[1]-4),pl=new Map(Z.map(m=>[m,(m.ploch||200)**.8*(m.dal<2?.55:m.typ=='straz'?1.15:1)])),H=[];
 // počet houfů: každé místo aspoň jeden, zbytek podle plochy
 const poc=new Map(Z.map(m=>[m,1]));for(let n=max(0,round(N/8)-Z.length);n>0;n--){const m=Z.slice().sort((p,q)=>pl.get(q)/poc.get(q)-pl.get(p)/poc.get(p))[0];poc.set(m,poc.get(m)+1)}
 for(const m of Z){const rezy=m.rezy||['stoji','stoji','spi','hlidka'];for(let i=0;i<poc.get(m);i++){const q=P.misto(m,2,{od:H,l:13})||P.misto(m,1.2,{od:H,l:8});if(!q)continue;const rez=i||m.typ=='straz'?los(['stoji','stoji','spi']):los(rezy);H.push({m,x:q[0],z:q[1],r:m.typ=='straz'?4.4:rs(3,4.2),rez,k:m.kam,v:pl.get(m)/poc.get(m),dr:[]})}}
 if(!H.length)return;const nej=H.slice().sort((p,q)=>p.m.dal-q.m.dal||P.pesky(p.x,p.z)-P.pesky(q.x,q.z))[0];nej.prv=1;nej.rez='stoji';
 // hlídka chodí tam a zpět po cestě svého místa, ne rovnou přes zdi a propasti
 for(const g of H)if(g.rez=='hlidka'){const c=los((P.cesty||[]).map(c=>c.filter(q=>P.S.rm[P.i(...q)]==g.m.id)).filter(c=>c.length>4));if(c){const t=c.filter((q,i)=>i%2==0);g.cesta=[...t,...t.slice(1,-1).reverse()].map(q=>[...q]);[g.x,g.z]=g.cesta[0]}else g.rez='stoji'}
 const s=H.reduce((p,g)=>p+(g.prv?0:g.v),0),n1=min(pr.prvniHouf,ri(4,6));let zb=N-n1,sv=s;for(const g of H){if(g.prv){g.n=n1;continue}g.n=max(4,min(15,round(zb*g.v/sv)));zb-=g.n;sv-=g.v}
 // dorovnání do mezí
 for(let i=0;i<400;i++){const c=H.reduce((p,g)=>p+g.n,0);if(c>=pr.nepratel[0]+2&&c<=pr.nepratel[1]-2)break;const g=los(H.filter(g=>!g.prv));if(!g)break;g.n=max(4,min(17,g.n+(c<pr.nepratel[0]+2?1:-1)))}
 const zv=new Set;for(const g of H){const[h,t]=T[g.prv?(T.hroby?'hroby':a):rn()<.62?a:b],nt=g.prv?0:max(1,round(g.n*rs(.13,.22)));for(let i=0;i<g.n-nt;i++)g.dr.push(vaha(h));for(let i=0;i<nt;i++){let k=vaha(t);if(k=='zvonik'&&zv.has(g.m))k=Object.keys(t).find(q=>q!='zvonik')||k;if(k=='zvonik')zv.add(g.m);g.dr.push(k)}g.tez=t}
 if(kde==0)zvonici(H);
 const v=mich(H.filter(g=>!g.prv&&g.m.dal>1&&g.m.typ!='straz')).slice(0,ri(...pr.vudci));for(const g of v)g.vud=1;const st=H.find(g=>g.m.typ=='straz');if(st)st.straz=1;P.houfy=H;/* téma místa pro posily bosse a hudbu */P.tmz=new Map(H.map(g=>[g.m,T[a]]))}
// kontrola: vrátí seznam porušených pravidel, prázdný znamená v pořádku
export function over(P,pr=PRAVIDLA){const z=[],mez=(n,[a,b],t)=>{if(n<a||n>b)z.push(`${t}: ${n}, má být ${a==b?a:a+' až '+b}`)},M=P.M,typ=t=>M.filter(m=>m.typ==t).length,ve=P.veci||[],H=P.houfy||[];
 mez(typ('boss'),pr.boss,'síně bosse');if(!(P.pesky(P.brana.x,P.brana.z+3)>=pr.bossDal))z.push(`boss je od vchodu ${round(P.pesky(P.brana.x,P.brana.z+3))}, má být aspoň ${pr.bossDal}`);
 mez(M.filter(m=>['boj','straz','kram','udalost'].includes(m.typ)).length,pr.mist,'místa');mez(M.filter(m=>m.odb).length,pr.odbocky,'odbočky');if(P.okruhy<pr.okruhy)z.push('okruhy: '+P.okruhy);
 for(const t of['kram','udalost','poklad'])mez(typ(t),pr[t],t);mez(ve.filter(v=>v.typ=='truhla').length,pr.truhly,'truhly');if(ve.filter(v=>v.typ=='truhla'&&v.mimo).length<pr.truhlyMimo)z.push('truhel mimo hlavní cestu je málo');mez(ve.filter(v=>v.typ=='studna'||v.typ=='oltar').length,pr.leceni,'léčení');
 mez(H.reduce((a,g)=>a+(g.celk??g.dr.length),0),pr.nepratel,'nepřátelé');if(!pr.strety)mez(H.filter(g=>g.vud).length,pr.vudci,'vůdci');mez(H.filter(g=>g.straz).length,pr.vzacny,'vzácný');const f=H.find(g=>g.prv);if(!f||f.dr.length>pr.prvniHouf)z.push('první houf je moc silný');
 mez(P.taj?1:0,pr.tajemstvi,'tajemství');if(pr.strety){const s=P.strety||[];mez(s.length,pr.strety,'střety');mez(s.filter(q=>q.odm).length,pr.vudci,'střety s odměnou');if(M.some(m=>m.typ=='ticho'&&H.some(g=>g.m==m)))z.push('tiché místo není tiché');for(const q of s)if(!P.dojde(q.x,q.z,2)||(q.vch||[]).some(v=>!P.dojde(v[0],v[1],2))||q.zad&&!P.dojde(...q.zad,2))z.push('střet '+q.d+' je nedosažitelný')}if(P.taj&&!P.taj.stopa)z.push('tajemství nemá stopu');if(P.taj&&!P.dojde(P.taj.x,P.taj.z,3))z.push('k tajemství se nedá dojít');
 // kolej dolu leží celá na dostupné podlaze, jinak by vozík zajel do zdi a hráč by k němu nemohl
 if(P.kol){const k=P.kol;let w=0;for(let i=1;i<k.length&&!w;i++){const[a,b]=k[i-1],[c,d]=k[i],l=Math.hypot(c-a,d-b);for(let u=0;u<l;u+=.5){const x=a+(c-a)*u/l,y=b+(d-b)*u/l;if(P.S.t[(y/2|0)*92+(x/2|0)]!=1||!P.dojde(x,y,1)){w=1;break}}}if(w)z.push('kolej vede mimo podlahu')}
 // do pokladny a k bossovi se vejde jen bránou
 for(const m of M)if(m.typ=='poklad'||m.typ=='boss'){const{S}=P,c=new Set(S.brany.filter(g=>g.m==m).flatMap(g=>g.k));for(let k=93;k<S.t.length-93;k++)if(S.rm[k]==m.id&&S.t[k]==1&&[1,-1,92,-92,93,-93,91,-91].some(d=>S.rm[k+d]!=m.id&&!c.has(k+d)&&[1,2,3,4].includes(S.t[k+d]))){z.push((m.typ=='boss'?'síň bosse':'pokladna')+' má otvor mimo bránu');break}}
 // přístěnek za popraskanou zdí nesmí mít otvor jinam
 if(P.taj?.T){const{S}=P,i=P.taj.T.id;for(let k=0;k<S.t.length;k++)if(S.rm[k]==i&&S.t[k]==1&&[1,-1,92,-92,93,-93,91,-91].some(d=>S.rm[k+d]!=i&&[1,2,3,9].includes(S.t[k+d]))){z.push('tajná místnost je otevřená');break}}
 for(const v of[...ve,...H])if(!P.dojde(v.x,v.z,2))z.push('nedosažitelné: '+(v.typ||'houf')+' '+round(v.x)+','+round(v.z));return z}
