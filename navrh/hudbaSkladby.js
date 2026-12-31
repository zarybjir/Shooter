// Skladby: melodie a harmonie zapsané v notách a pravidla, jak se z nich za běhu skládá hudba. Žádné Web Audio, jen seznamy tónů po taktech; přehrává je zvuk.js.
// Společný motiv jsou tři klepnutí a krok vzhůru (d d d f). Zní v úvodu, v každé části farnosti, u bossů i na dvoře, pokaždé jinak.
const{min,max,abs,random:R,floor}=Math,TON={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
export const nota=s=>{const m=/^([a-g])(#|b)?(-?\d)$/.exec(s);return TON[m[1]]+(m[2]=='#'?1:m[2]=='b'?-1:0)+12*(+m[3]+1)};
// melodie po taktech: 'd4/.5 d4/.5 f4/3|…', pomlka -/1
const mel=s=>s.split('|').map(t=>{let b=0;return t.trim().split(/\s+/).map(q=>{const[n,d]=q.split('/'),o={t:b,d:+d,m:n=='-'?null:nota(n)};b+=+d;return o}).filter(o=>o.m!=null)});
const KV={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],dim:[0,3,6],h:[0,3,6,10],s:[0,5,7],M:[0,4,7,11],6:[0,4,7,9],m6:[0,3,7,9]};
const akord=s=>{const m=/^([A-G])(#|b)?(m7|m6|m|7|dim|h|s|M|6)?(?:\/([A-G])(#|b)?)?$/.exec(s),z=(a,b)=>(TON[a.toLowerCase()]+(b=='#'?1:b=='b'?11:0))%12,k=z(m[1],m[2]);return{n:s,k,t:KV[m[3]||''].map(q=>(k+q)%12),b:m[4]?z(m[4],m[5]):k}};
const cast=(ch,me)=>({ch:ch.trim().split(/\s+/).map(akord),me:mel(me)});
// ---------- témata ----------
const HROB_A=cast('Dm A/C# Bb F/A Gm Dm A Dm','d4/.5 d4/.5 d4/.5 f4/2.5|e4/2 d4/1 c#4/1|d4/.5 d4/.5 d4/.5 bb4/2.5|a4/3 -/1|g4/1.5 a4/.5 bb4/1 g4/1|f4/2 d4/2|e4/1.5 f4/.5 e4/1 c#4/1|d4/4');
const HROB_B=cast('F C Gm Dm Bb Gm A A','c5/1.5 bb4/.5 a4/1 f4/1|g4/3 e4/1|bb4/1.5 a4/.5 g4/1 d4/1|a4/3 -/1|d4/.5 d4/.5 d4/.5 d5/2.5|d5/1 c5/1 bb4/1 g4/1|a4/1.5 g4/.5 e4/1 c#4/1|e4/3 -/1');
export const TEMATA={
0:{A:HROB_A,B:HROB_B},
1:{A:cast('Cm Cm Bbm Cm Fm Db G Cm','g4/1.5 ab4/.5 g4/1 eb4/1|c4/.5 c4/.5 c4/.5 eb4/2.5|f4/1.5 eb4/.5 db4/2|eb4/3 -/1|c5/1.5 ab4/.5 f4/2|ab4/1 f4/1 db4/2|d4/1 f4/1 b3/2|c4/4'),
   B:cast('Ab Eb Fm Cm Db Fm G G','c5/2 eb5/2|bb4/3 g4/1|ab4/1 c5/1 f4/2|g4/4|ab4/.5 ab4/.5 ab4/.5 db5/2.5|c5/2 ab4/2|b4/2 d5/2|g4/4')},
2:{A:cast('E F E Dm Am F E E','b4/2 c5/1 b4/1|a4/2 c5/2|b4/1 a4/1 g#4/2|f4/1 a4/1 d4/2|e4/.5 e4/.5 e4/.5 c5/2.5|a4/2 f4/2|g#4/2 b4/2|e4/4'),
   B:cast('Am G F E Dm F E E','e5/2 d5/1 c5/1|b4/2 d5/2|c5/1 a4/1 f4/2|g#4/4|a4/1 f4/1 d4/2|a4/.5 a4/.5 a4/.5 c5/2.5|b4/2 g#4/2|e4/4')},
3:{A:cast('Gm C Gm Dm Eb Bb F D','d5/2 bb4/1|c5/2 g4/1|bb4/1 a4/1 g4/1|a4/2 f4/1|g4/1 bb4/1 eb5/1|d5/2 bb4/1|c5/1 a4/1 f4/1|f#4/3'),
   B:cast('Bb F Gm C Eb Cm D D','f5/2 d5/1|c5/1 a4/1 c5/1|bb4/2 g4/1|e5/2 c5/1|eb5/1 bb4/1 g4/1|c5/2 eb5/1|d5/1 a4/1 f#4/1|d4/.5 d4/.5 d4/.5 a4/1.5')},
4:{A:cast('Am Em F C Dm Am E E','e5/1 c5/1 a4/2|g4/1 b4/1 e5/2|a4/.5 a4/.5 a4/.5 c5/2.5|g4/2 e4/2|f4/1 a4/1 d5/2|c5/2 a4/2|b4/1 e5/1 g#4/2|e4/4'),
   B:cast('F G Am C F Dm E E','c5/1.5 a4/.5 f4/2|d5/1.5 b4/.5 g4/2|e5/4|c5/2 g4/2|a4/.5 a4/.5 a4/.5 f5/2.5|d5/2 a4/2|g#4/1 b4/1 e5/2|b4/4')},
5:{A:cast('Gm Gm Eb F Gm Cm D D','g4/.5 g4/.5 g4/.5 bb4/1 d5/1.5|c5/.5 bb4/.5 a4/.5 bb4/.5 g4/2|eb5/1.5 d5/.5 bb4/2|c5/1.5 a4/.5 f4/2|d5/1.5 bb4/.5 g4/2|eb5/1 c5/1 g4/2|f#4/1 a4/1 d5/2|a4/2 f#4/2'),
   B:cast('Bb F Cm Gm Ab Eb D D','d5/1.5 f5/1.5 d5/1|c5/1.5 a4/1.5 f4/1|eb5/1.5 c5/1.5 g4/1|d5/4|c5/1.5 ab4/1.5 eb4/1|g4/.5 g4/.5 g4/.5 eb5/2.5|d5/1.5 a4/1.5 f#4/1|a4/4')},
6:{A:cast('Bm G D A Em Bm G F#','d5/3 b4/1|b4/1 a4/1 g4/2|a4/2 f#4/2|e4/3 c#4/1|e4/.5 e4/.5 e4/.5 g4/2.5|f#4/2 d4/2|g4/1 b4/1 d5/2|c#5/2 a#4/2'),
   B:cast('D A Bm F#m G Em F# F#','d5/2 f#5/2|e5/2 c#5/2|d5/1.5 c#5/.5 b4/2|c#5/2 a4/2|b4/.5 b4/.5 b4/.5 d5/2.5|e5/2 b4/2|a#4/1 c#5/1 f#5/2|f#4/4')},
boss:{A:cast('Dm Bb Eb Dm Bb Gm Eb A','d4/.5 d4/.5 d4/.5 a4/2.5|bb4/.5 a4/.5 f4/1 d4/2|eb4/.5 eb4/.5 eb4/.5 bb4/2.5|a4/1 f4/1 d4/2|d5/1.5 c5/.5 bb4/1 f4/1|g4/1 bb4/1 d5/2|eb5/1 bb4/1 g4/2|e4/1 a4/1 c#5/2'),
   B:cast('Dm F Gm Eb Bb C A A','f5/2 d5/1 a4/1|c5/2 a4/2|bb4/1.5 g4/.5 d5/2|eb5/2 g4/2|d5/.5 d5/.5 d5/.5 f5/2.5|e5/2 c5/2|c#5/1 e5/1 a5/2|a4/4')},
// Smrt: Nellina ukolébavka v moll
smrt:{A:cast('Dm Bb Gm A Dm F Gm A','a4/2 d5/1|bb4/2 f4/1|g4/1 bb4/1 d5/1|c#5/2 a4/1|a4/2 d5/1|c5/2 a4/1|bb4/1.5 a4/.5 g4/1|a4/3'),
   B:cast('Bb C F Dm Gm Eb A A','d5/1 f5/1 d5/1|c5/2 e5/1|a4/1 c5/1 f5/1|d5/3|bb4/1 g4/1 d5/1|eb5/2 bb4/1|c#5/1 e5/1 a4/1|a4/.5 a4/.5 a4/.5 e5/1.5')},
nell:{A:cast('F Dm Bb C F Dm Gm C','a4/2 c5/1|a4/2 f4/1|d4/1 f4/1 bb4/1|g4/2 e4/1|a4/2 c5/1|d5/2 a4/1|bb4/1.5 a4/.5 g4/1|g4/3'),
   A2:cast('F Dm Gm Bbm F/C C7 F F','a4/2 c5/1|a4/2 f4/1|bb4/1 a4/1 g4/1|f4/2 db4/1|c4/1 f4/1 a4/1|g4/2 e4/1|f4/3|-/1 f4/.5 f4/.5 f4/1'),
   B:cast('Dm Am Bb F Gm Dm/F Gm C','f4/1 a4/1 d5/1|c5/2 a4/1|bb4/1 d5/1 f5/1|c5/3|bb4/1 g4/1 d5/1|a4/2 f4/1|g4/1 bb4/1 d5/1|c5/2 g4/1')}};
// ---------- místa ----------
// tk = dob v taktu, bpm v boji (klid hraje na polovinu), ton = posun ladících ruchů od d, pr = prostor, am = smyčky prostředí, na = občasné zvuky [ruch, rozestup v s, hlasitost]
// me = nástroje melodie v boji, kl = nástroje v klidu, pad, bic = mřížky bicích po šestnáctinách (X silně, x slabě), ost = kroky ostinata po osminách (index tónu akordu), ba = basa po osminách
export const MISTA={
0:{bpm:126,tk:4,ton:0,pr:'krypta',am:{vitr:.7,svice:.26},na:[['krok_kapka',9,.5],['zvonecek0',31,.7]],me:['cello','smycce','varhany'],kl:['cello','celesta','struna'],pad:'varhany',pad2:'sbor',
 ost:[0,1,2,1,3,1,2,1],ba:[1,0,0,5,1,0,8,5],bic:{buben:'X.....x.X...x...',tom:'....x..x....x.xx',rolna:'..x...x...x...x.',rytir:'........X.......'}},
1:{bpm:118,tk:4,ton:-2,pr:'krypta',am:{hloubka:1,sepot:.16},na:[['krok_kapka',5,.8],['kosti_',17,.4]],me:['smycce','sbor','cello'],kl:['struna','cello','sbor'],pad:'smycce',pad2:'sbor',
 ost:[0,0,2,0,0,3,2,1],ba:[1,0,1,0,0,1,0,5],bic:{buben:'X..x..x.X.......',kost:'x.xx..x.x.xx..xx',tom:'......x.....x...'}},
2:{bpm:110,tk:4,ton:2,pr:'kaple',am:{hloubka:.6,sepot:.4,svice:.3},na:[['zvon_',26,.35],['krok_kapka',14,.4]],me:['sbor','harmonium','smycce'],kl:['sbor','harmonium','celesta'],pad:'harmonium',pad2:'sbor',
 ost:[0,1,0,2,0,1,3,2],ba:[1,0,0,0,5,0,1,0],bic:{buben:'X.......X.x.....',tom:'....x.....x.x...',rytir:'....X.......X..x',rolna:'x...x...x...x...'}},
3:{bpm:148,tk:3,ton:5,pr:'ves',am:{voda:1,vitr:.4},na:[['voda_',22,.3],['zvon_',37,.3]],me:['ninera','celesta','smycce'],kl:['celesta','klavir','cello'],pad:'smycce',pad2:'sbor',
 ost:[0,2,3,2,1,2],ba:[1,0,0,0,5,0],bic:{buben:'X.......x...',tom:'....x...x.xx',kost:'....x...x...',rolna:'..x...x...x.'}},
4:{bpm:122,tk:4,ton:-5,pr:'dul',am:{hloubka:.9},na:[['krumpac_',11,.5],['krok_kapka',7,.7]],me:['sklo','smycce','celesta'],kl:['sklo','celesta','struna'],pad:'smycce',pad2:'sklo',
 ost:[0,1,2,3,2,1,2,1],ba:[1,0,0,1,0,0,5,0],bic:{buben:'X.....x...X.....',kovadlo:'....x.......x...',kost:'x..x..x.x..x..x.',tom:'..............xx'}},
5:{bpm:132,tk:4,ton:5,pr:'dul',am:{tavba:1},na:[['kovadlo_',9,.5],['zvon_',33,.4]],me:['ninera','roh','smycce'],kl:['ninera','roh','cello'],pad:'harmonium',pad2:'roh',
 ost:[0,2,1,0,2,1,3,2],ba:[1,0,0,1,0,0,5,8],bic:{buben:'X.....X.....X...',kovadlo:'X.....x.....x...',tom:'..x.x...x.x...xx',rytir:'........x.......'}},
6:{bpm:104,tk:4,ton:-3,pr:'pole',am:{snih:1},na:[['zvonecek3',19,.8]],me:['cello','sbor','smycce'],kl:['klavir','cello','skrinka'],pad:'smycce',pad2:'sbor',
 ost:[0,1,2,1,3,2,1,2],ba:[1,0,0,0,1,0,5,0],bic:{buben:'X.........x.....',srdce:'X.......X.......',tom:'............x.x.',rolna:'x.......x.......'}},
boss:{bpm:144,tk:4,ton:0,me:['roh','smycce','sbor'],pad:'varhany',pad2:'sbor',ost:[0,1,2,1,3,1,2,1],ba:[1,0,1,1,0,1,5,8],bic:{buben:'X..x..x.X.x.x...',tom:'....x..x....x.xx',rytir:'....X.......X...',rolna:'x.x.x.x.x.x.x.x.',kovadlo:'................'}},
smrt:{bpm:168,tk:3,ton:0,me:['skrinka','cello','sbor'],pad:'varhany',pad2:'sbor',ost:[0,2,1,3,1,2],ba:[1,0,5,0,8,0],bic:{buben:'X.......x...',srdce:'X...........',tom:'....x...x.xx',kost:'..x...x...x.'}},
// hlubina: nekonečný sestup, témata všech pater se v ní rozpadají (viz ridni)
hlubina:{bpm:112,tk:4,ton:0,pr:'krypta',am:{hloubka:1,sepot:.3,vitr:.3},na:[['krok_kapka',8,.7],['zvon_',29,.4],['zvonecek3',23,.5]],me:['cello','sbor','sklo'],kl:['cello','skrinka','sbor'],pad:'smycce',pad2:'sbor',
 ost:[0,0,1,0,2,0,1,0],ba:[1,0,0,0,1,0,0,5],bic:{buben:'X.......X.....x.',srdce:'X...........X...',kost:'..x.....x..x....',tom:'............x..x'}},
konec:{bpm:120,tk:3,ton:3,pr:'dvur',am:{vitr:.3},na:[],kl:['klavir','cello','skrinka'],pad:'smycce',pad2:'sbor'},
uvod:{bpm:66,tk:4,ton:0,pr:'pole',am:{vitr:.9,svice:.18},na:[]},
dvur:{bpm:84,tk:3,ton:3,pr:'dvur',am:{vitr:.35,svice:.2},na:[['krok_kapka',40,.2]]}};
export const KLICE={0:0,1:-2,2:2,3:5,4:-5,5:5,6:-3,hlubina:0,konec:3};
// ---------- hlasy akordů ----------
// najde nejbližší rozložení akordu k předchozímu, aby se hlasy hýbaly co nejméně
export function rozloz(a,n,lo,hi,pred){let nej=null,q=1e9;const kand=[];for(let m=lo;m<=hi;m++)if(a.t.includes(m%12))kand.push(m);const zk=(l,od)=>{if(l.length==n){const s=new Set(l.map(m=>m%12));let c=0;if(!s.has(a.t[1]))c+=9;if(!s.has(a.t[0]))c+=3;c+=(min(3,a.t.length)-min(3,s.size))*2;if(pred)for(let i=0;i<n;i++)c+=abs(l[i]-pred[i])+(abs(l[i]-pred[i])>5?3:0);else c+=abs(l[0]-lo-3);for(let i=1;i<n;i++){const d=l[i]-l[i-1];if(d<3)c+=3;if(d>9)c+=2}if(c<q){q=c;nej=l.slice()}return}for(let i=od;i<kand.length;i++){l.push(kand[i]);zk(l,i+1);l.pop()}};zk([],0);return nej||[a.k+48]}
const bas=(a,lo=28)=>{let m=a.b;while(m<lo)m+=12;return m};
// tóny akordu odspodu, index i i přes oktávu
const stup=(a,i,lo)=>{const l=[];let m=lo;while(l.length<8){if(a.t.includes(m%12))l.push(m);m++}return l[i%8]};
const los=l=>l[floor(R()*l.length)];
// pytel bez opakování
const pytel=l=>{let b=[];let p=null;return()=>{if(!b.length){b=l.slice();for(let i=b.length-1;i>0;i--){const j=floor(R()*(i+1));[b[i],b[j]]=[b[j],b[i]]}if(b.length>1&&b[b.length-1]===p)b.reverse()}return p=b.pop()}};
// ---------- obměny ----------
// Témata jsou pevná, ale hraje se z nich pokaždé něco jiného. Obměna drží délku taktu a na těžkých dobách tóny akordu; motiv tří klepnutí se vkládá, neztrácí.
const RYT={4:[[1.5,.5,2],[1,1,2],[2,1,1],[2,2],[3,1],[.5,.5,.5,2.5],[1.5,1.5,1],[1,.5,.5,2]],3:[[2,1],[1,1,1],[1.5,.5,1],[3],[.5,.5,.5,1.5],[1,2]]};
const stupnice=T=>{const s=new Set;for(const c of['A','B'])for(const a of T[c].ch)for(const t of a.t)s.add(t);for(const c of['A','B'])for(const t of T[c].me)for(const n of t)s.add(n.m%12);return s};
const nejbl=(set,m)=>{for(let d=0;d<7;d++){if(set.has((m-d+120)%12))return m-d;if(set.has((m+d)%12))return m+d}return m};
// nový takt: rytmus ze zásoby, těžké doby v akordu, mezi nimi kroky po stupnici směrem k dalšímu taktu
function novyTakt(a,tk,S,od,kam,mot){const r=mot?RYT[tk][tk==4?5:4]:los(RYT[tk]),A=new Set(a.t),o=[];let t=0,m=nejbl(A,od);r.forEach((d,i)=>{if(i){if(mot&&i<3);else if(mot)m=nejbl(A,m+(R()<.6?4:7));else if(d>=1.5||t%2==0)m=nejbl(A,m+(kam>m?1:-1)*(2+floor(R()*3)));else m=nejbl(S,m+(kam>m?2:-2))}if(m<57)m+=12;if(m>81)m-=12;o.push({t,d,m});t+=d});return o}
// jiný akord ze stejného tématu, ve kterém těžké tóny taktu znějí čistě
const nahrad=(a,me,Z)=>{const t=me.filter(n=>n.d>=1.5||!n.t).map(n=>n.m%12),l=Z.filter(b=>b.n!=a.n&&t.every(m=>b.t.includes(m)));return l.length?los(l):a};
export function obmen(T,cast,tk,mira){const C=T[cast],S=stupnice(T),Z=[...T.A.ch,...T.B.ch];const ch=C.ch.slice(),me=C.me.map((t,j)=>{const x=R();if(j&&j<6&&R()<mira*.45)ch[j]=nahrad(ch[j],t,Z);if(x>mira||!t.length)return t;const dal=C.me[(j+1)%8][0]?.m??t[0].m,q=R();
  if(q<.34)return novyTakt(ch[j],tk,S,t[0].m,dal,j%4==0&&R()<.5);
  // střídavý tón v dlouhé notě
  if(q<.72){const o=[];for(const n of t){if(n.d>=2){const v=nejbl(S,n.m+(R()<.5?2:-2));o.push({t:n.t,d:n.d-1,m:n.m},{t:n.t+n.d-1,d:.5,m:v},{t:n.t+n.d-.5,d:.5,m:n.m})}else o.push(n)}return o}
  return t.map((n,i)=>i==t.length-1&&n.m<74?{...n,m:n.m+12}:n)});return{ch,me}}
// zcela nová osmitaktová část z akordů tématu: začíná a končí jako předloha, v prvním a pátém taktu motiv
export function nova(T,tk){const S=stupnice(T),A=T.A.ch,B=T.B.ch,ch=[A[0]];while(ch.length<6){const v=los([...A.slice(1,6),...B.slice(0,6)]);if(v.n!=ch.at(-1).n)ch.push(v)}ch.push(B[6],B[7]);let m=T.A.me[0][0].m+(R()<.5?0:5);const me=ch.map((a,j)=>{const t=novyTakt(a,tk,S,m,j<4?m+4:m-4,j==0||j==4);m=t.at(-1).m;return t});return{ch,me}}
// část pro další blok: často předloha, jinak obměna nebo nová
const vyberC=(T,c,tk,N)=>{const x=R();return x<.42?T[c]:x<.84?obmen(T,c,tk,.35+.3*R()):nova(T,tk)};
const OST={4:[[0,1,2,1,3,1,2,1],[0,2,1,2,0,2,3,2],[0,0,2,0,0,3,2,1],[0,1,0,2,0,1,3,2],[0,3,2,1,2,1,0,1],[0,2,1,0,2,1,3,2],[0,4,2,3,1,2,0,1]],3:[[0,2,3,2,1,2],[0,1,2,3,2,1],[0,2,1,3,1,2],[0,0,2,1,2,3]]},BA={4:[[1,0,0,5,1,0,8,5],[1,0,1,0,0,1,0,5],[1,0,0,1,0,0,5,8],[1,1,0,1,0,1,5,0],[1,0,0,0,5,0,1,0]],3:[[1,0,0,0,5,0],[1,0,5,0,8,0],[1,0,1,0,5,0]]};
// barva jednoho běhu: tempo, nástroje a figury se vylosují na začátku a drží celý běh
export function naladBeh(M){const m={...M};if(!M.ost)return m;m.bpm=M.bpm*(.95+.1*R());m.posun=floor(R()*5)-2;m.ost=R()<.5?M.ost:los(OST[M.tk]);m.ba=R()<.5?M.ba:los(BA[M.tk]);const nas=['cello','smycce','sbor','celesta','roh','varhany','ninera'];m.me=R()<.55?[...M.me.slice(0,2),los(nas)]:M.me;m.kl=M.kl&&R()<.55?[...M.kl.slice(0,2),los(['klavir','struna','skrinka','celesta','cello'])]:M.kl;m.bic={};for(const d in M.bic){const g=[...M.bic[d]];if(d!='rolna'&&R()<.6)for(let n=0;n<2;n++){const i=1+floor(R()*(g.length-1));if(g[i]=='X')continue;g[i]=g[i]=='x'?'.':i%2&&d=='buben'?'.':'x'}m.bic[d]=g.join('')}return m}
// hlubina: s hloubkou tóny ubývají, ladění se rozchází a ticho se prodlužuje
export function ridni(skl,h){const p=min(.6,.06+.05*h),ce=min(70,5+6*h);let po=0;return I=>{po+=(R()-.5)*ce*.3;po=max(-ce,min(ce,po));const o=skl(I).filter(e=>e.k=='basa'||e.k=='bici'&&(e.t==0||R()>p*.7)||R()>(e.k=='zpev'?p*.55:p));for(const e of o){if(e.m!=null&&e.i!='klep')e.ce=po*(e.k=='basa'?.3:1)+(R()-.5)*ce*.9;if(e.k=='zpev'&&R()<h*.012)e.m-=1}return o}}
// téma hlubiny: cizí části farnosti posunuté do d
export const temaH=()=>{const k=floor(R()*7),T=TEMATA[k],d=-(KLICE[k]);if(MISTA[k].tk!=4)return temaH();const p=C=>({ch:C.ch.map(a=>({n:a.n,k:(a.k+d+12)%12,b:(a.b+d+12)%12,t:a.t.map(t=>(t+d+12)%12)})),me:C.me.map(t=>t.map(n=>({...n,m:n.m+d})))});return{A:p(T.A),B:p(T.B)}};
// ---------- skladatel ----------
// takt(I) vrací tóny jednoho taktu: {i nástroj, m výška, t začátek v dobách, d délka v dobách, v síla, k kanál}
// klid: poloviční tempo, fráze střídají sazbu a mezi nimi je ticho
export function klid(M,T){const sazba=pytel(['zpev','dvojzpev','rozklad','sbor','samota']),cas=pytel(['A','B','A']);let c=null,s='',b=0,tich=2,pred=null,p2=0,nas=null,druhy=null,kolik=0;
 return function(){const o=[],tk=M.tk;if(tich>0){tich--;if(tich==1&&R()<.5)o.push({i:'klep',m:0,t:tk-1.5,d:.5,v:.35,k:'klep'},{i:'klep',m:1,t:tk-1,d:.5,v:.38,k:'klep'},{i:'klep',m:2,t:tk-.5,d:.5,v:.42,k:'klep'});return o}
  if(!c){c=vyberC(T,cas(),tk);s=sazba();b=0;pred=null;nas=los(M.kl);druhy=los(M.kl.filter(q=>q!=nas));kolik=s=='samota'?8:R()<.35?8:16}
  // jeden takt melodie se roztáhne na dva
  const j=b>>1,h=b&1,a=c.ch[j%8],me=c.me[j%8],okt=['celesta','sklo','skrinka'].includes(nas)?12:nas=='cello'||nas=='roh'?-12:0,zpev=(n,ok,v,posun=0)=>{for(const q of me){const t=q.t*2+posun-h*tk;if(t>=0&&t<tk)o.push({i:n,m:q.m+ok,t,d:q.d*2*(['klavir','struna','celesta','sklo','skrinka'].includes(n)?1.4:.97),v,k:'zpev'})}};
  if(!h||!pred){const l=rozloz(a,3,50,67,pred);pred=l;if(s!='samota')for(const m of l)o.push({i:s=='sbor'?M.pad2:M.pad,m,t:0,d:tk*2*1.02,v:s=='zpev'?.42:.5,k:'pad'});o.push({i:'basa',m:bas(a),t:0,d:tk*2,v:.55,k:'basa'})}
  if(s=='zpev'||s=='samota')zpev(nas,okt,.72);
  else if(s=='dvojzpev'){j%4<2?zpev(nas,okt,.7):zpev(druhy,['celesta','sklo','skrinka'].includes(druhy)?12:druhy=='cello'||druhy=='roh'?-12:0,.66);if(j%4==3&&h&&me.length)o.push({i:'celesta',m:me[me.length-1].m+12,t:tk/2,d:2,v:.3,k:'zpev'})}
  else if(s=='rozklad'){const n=nas=='cello'||nas=='sbor'||nas=='roh'||nas=='ninera'||nas=='harmonium'?'struna':nas;for(let i=0;i<tk*2;i++)if((i+b)%5!=4&&!(h&&i>tk*2-3))o.push({i:n,m:stup(a,[0,2,1,3,2,4,3,1][(i+h*3)%8],55),t:i/2,d:1.6,v:.42+(i?0:.14),k:'zpev'})}
  if(b%8==7&&R()<.6)o.push({i:'zvonek',m:0,t:tk-1,d:3,v:.3,k:'zvon'});
  if(++b>=kolik){c=null;tich=floor(3+R()*4)}return o}}
// boj: osmitaktové bloky, v každém jiná sestava; vrstvy přidává síla I
export function boj(M,T,boss){const casti=boss?['A','A','B','A','B']:['A','A','B','A'],nas=pytel(M.me),bl=pytel(boss?['plny','plny','dech']:['plny','rytmus','plny','dech']);let b=0,k=0,c=T.A,s='plny',n=nas(),pred=null,pp=null,otoc=0;
 return function(I){const o=[],tk=M.tk,j=b%8,osm=tk*2;if(!j){c=k?vyberC(T,casti[k%casti.length],tk):T.A;s=k?bl():'plny';n=nas();otoc=floor(R()*4);k++}const a=c.ch[j],me=c.me[j],plna=s!='dech'||j>5||I>.8;
  // basa: 1 základ, 5 kvinta, 8 oktáva
  const z=bas(a);M.ba.forEach((q,i)=>{if(!q||s=='dech'&&i&&I<.8)return;const m=q==5?z+7:q==8?z+12:z;const mm=a.t.includes(m%12)?m:z;o.push({i:'pizz',m:mm+(mm<34?12:0),t:i/2,d:.9,v:i?.62:.85,k:'pizz'})});o.push({i:'basa',m:z,t:0,d:tk*.96,v:.5+.2*I,k:'basa'});
  // ostinato smyčců: osminy, při velké síle šestnáctiny
  if(I>.12){const kr=I>.72||boss?4:2;for(let i=0;i<tk*kr;i++){const q=M.ost[(kr==4?i:i)%M.ost.length],ak=i%(kr==4?4:2)==0;if(kr==2&&s=='dech'&&i%3==1)continue;o.push({i:'smyk',m:stup(a,(q+(i>=M.ost.length&&otoc&1?1:0)),z>=38?50:48),t:i/kr,d:.5,v:(ak?.72:.46)*(kr==4?.86:1)*(.7+.3*I),k:'smyk'})}}
  // držené akordy
  if(I>.34||boss){const l=rozloz(a,3,55,70,pred);pred=l;for(const m of l)o.push({i:M.pad,m,t:0,d:tk*1.02,v:.34+.16*I,k:'pad'})}
  if(I>.68){const l=rozloz(a,3,60,77,pp);pp=l;for(const m of l)o.push({i:M.pad2,m,t:0,d:tk*1.02,v:.4+.2*I,k:'sbor'})}
  // zpěv a druhý hlas pod ním
  if(I>.24&&s!='rytmus'||I>.6){const ok=['celesta','sklo','skrinka'].includes(n)?12:n=='cello'||n=='roh'?-12:0;for(const q of me){o.push({i:n,m:q.m+ok,t:q.t,d:q.d*.97,v:.74+.12*I,k:'zpev'});if(I>.55){let m=q.m-3;while(!a.t.includes(((m%12)+12)%12))m--;o.push({i:I>.8?'roh':'smycce',m:m+(I>.8?-12:0),t:q.t,d:q.d*.97,v:.46,k:'zpev2'})}if(I>.86&&q.d>=1)o.push({i:'smycce',m:q.m+12,t:q.t,d:q.d*.97,v:.4,k:'zpev2'})}}
  // bicí
  const pre=j==7;for(const d in M.bic){if(d=='rolna'&&I<.3||(d=='rytir'||d=='tom')&&I<.22&&!boss)continue;if(!plna&&d!='kost'&&d!='rolna'&&d!='buben')continue;const g=M.bic[d];for(let i=0;i<g.length;i++){const q=g[i];if(q=='.')continue;if(!plna&&d=='buben'&&i)continue;if(pre&&d!='rolna'&&i>=g.length-4)continue;o.push({i:d,m:null,t:i/4,d:1,v:(q=='X'?.92:.56)*(.72+.28*I)*(.9+.2*R()),k:d=='rolna'||d=='kost'?'drobne':'bici'})}}
  // přechod na konci bloku a činel na začátku dalšího
  if(pre&&plna)for(let i=0;i<4;i++)o.push({i:i<2?'tom':'buben',m:null,t:tk-1+i/4,d:.5,v:.5+.13*i,k:'bici'});if(!j&&k>1&&I>.4)o.push({i:'cinel',m:null,t:0,d:4,v:.4+.2*I,k:'drobne'});
  // zvon při velké síle
  if(boss&&!j)o.push({i:'zvon',m:a.k,t:0,d:8,v:.6,k:'zvon'});b++;return o}}
// závěr po souboji: tónika a poslední slovo motivu
export const zaver=(M,T)=>{const o=[],a=T.A.ch[0].t.length?T.A.ch[0]:null;for(const m of rozloz(a,3,50,67))o.push({i:M.pad||'smycce',m,t:0,d:M.tk*3,v:.5,k:'pad'});o.push({i:'basa',m:bas(a),t:0,d:M.tk*3,v:.6,k:'basa'},{i:'buben',m:null,t:0,d:1,v:.7,k:'bici'});const n=stup(a,1,60);[0,.5,1].forEach(t=>o.push({i:'celesta',m:n,t:2+t,d:1,v:.42,k:'zpev'}));o.push({i:'celesta',m:stup(a,2,60),t:3.5,d:4,v:.5,k:'zpev'});return o};
// ---------- písně s pevnou stavbou ----------
// úvod: motiv, klepnutí, violoncello, potom sbor; mezi opakováními jen vítr a zvonek
export function uvod(){const A=TEMATA[0].A,B=TEMATA[0].B;let b=0,kolo=0;const pr={};return function(){const o=[],i=b++%40,ch=i<4?null:i<12?A:i<20?B:i<28?A:null,j=(i-4)%8;if(i==0){b=1;kolo++;pr.x=null}
  if(i==0)o.push({i:'zvonek',m:0,t:1,d:4,v:.8,k:'zvon'});if(i==1||i==29)for(const q of[0,1,2])o.push({i:'klep',m:q,t:1+q*.5,d:1,v:.8,k:'klep'});if(i==2||i==3)o.push({i:'basa',m:38,t:0,d:4,v:.5,k:'basa'});if(i==3)o.push({i:'zvonek',m:1,t:2,d:4,v:.5,k:'zvon'});
  if(ch){const a=ch.ch[j],l=rozloz(a,3,i<12?50:53,i<12?65:72,pr.x);pr.x=l;for(const m of l)o.push({i:i<20?'smycce':'sbor',m,t:0,d:4.1,v:i<12?.34:.5,k:'pad'});o.push({i:'basa',m:bas(a),t:0,d:3.95,v:.6,k:'basa'});
   const n=i<12?(kolo%2?'cello':'klavir'):i<20?'smycce':'cello';for(const q of ch.me[j])o.push({i:n,m:q.m+(n=='cello'?-12:0),t:q.t,d:q.d*(n=='klavir'?1.5:.98),v:.78,k:'zpev'});
   if(i>=12)for(let k=0;k<8;k++)o.push({i:'struna',m:stup(a,[0,2,3,4,3,2,4,2][k],50),t:k/2,d:1.5,v:.36,k:'struna'});
   if(i>=20){for(const q of ch.me[j])o.push({i:'celesta',m:q.m+12,t:q.t,d:q.d,v:.26,k:'zpev2'});if(j%2==0)o.push({i:'buben',m:null,t:0,d:2,v:.5,k:'bici'})}if(i==20)o.push({i:'zvon',m:2,t:0,d:8,v:.5,k:'zvon'})}
  if(i==28){for(const m of[50,57,62,69])o.push({i:'smycce',m,t:0,d:8,v:.34,k:'pad'});o.push({i:'basa',m:38,t:0,d:8,v:.5,k:'basa'})}if(i==34)o.push({i:'zvonek',m:2,t:0,d:4,v:.45,k:'zvon'});return o}}
// dvůr: Nellina ukolébavka. Hrací skříňka, klavír, violoncello; po každé sloce chvíle ticha
export function dvur(){const T=TEMATA.nell,sl=pytel(['skrinka','klavir','cello','oba']);let b=0,s='skrinka',pred=null,ti=1;const st=['A','A2','B','A2'];let od=0,po=2;return function(){const o=[];if(ti>0){ti--;return o}const j=b%8,c=T[st[(od+(b>>3))%4]],a=c.ch[j];if(!b){s=od||b?sl():'skrinka';pred=null}
  const kl=s!='cello'||j%2==0;const z=bas(a,36);o.push({i:'klavir',m:z,t:0,d:3,v:.46,k:'klavir'});const l=rozloz(a,2,53,64,pred);pred=l;if(kl)for(const t of[1,2])for(const m of l)o.push({i:'klavir',m,t:t+.012*(m%3),d:1.1,v:t==1?.3:.24,k:'klavir'});
  if(b>=8||s=='cello')for(const m of rozloz(a,3,55,69))o.push({i:'smycce',m,t:0,d:3.1,v:.2,k:'pad'});
  for(const q of c.me[j]){const n=s=='oba'?(b>=8?'cello':'skrinka'):s;o.push({i:n,m:q.m+(n=='skrinka'?12:n=='cello'?-12:0),t:q.t,d:q.d*(n=='cello'?.98:1.5),v:n=='skrinka'?.5:.66,k:'zpev'});if(s=='oba'&&b>=8)o.push({i:'skrinka',m:q.m+12,t:q.t,d:q.d,v:.22,k:'zpev2'})}
  if(++b>=po*8){b=0;od+=po;ti=3+floor(R()*4)}return o}}
// výhra, prohra a tři konce: zazní jednou
export function jednou(k){const o=[],p=(i,m,t,d,v,kk)=>o.push({i,m,t,d,v,k:kk}),n=nota,pis=(L,i,v,ok=0,kk='zpev')=>{for(const[s,t,d]of L)p(i,n(s)+ok,t,d,v,kk)},ak=(l,i,t,d,v,kk='pad')=>{for(const s of l)p(i,n(s),t,d,v,kk)};
 if(k=='vyhra'){ak(['d3','a3','d4','f4'],'varhany',0,2,.5);ak(['bb2','bb3','d4','f4'],'varhany',2,2,.5);ak(['c3','g3','c4','e4'],'varhany',4,2,.52);ak(['d3','a3','d4','f#4','a4'],'varhany',6,6,.6);ak(['d4','f#4','a4'],'sbor',6,6.5,.6,'sbor');pis([['d4',0,.33],['d4',.33,.33],['d4',.67,.33],['f4',1,1],['f4',2,1],['a4',3,1],['g4',4,1],['c5',5,1],['d5',6,5]],'roh',.8);pis([['d2',0,2],['bb1',2,2],['c2',4,2],['d2',6,6]],'basa',.7,0,'basa');for(const t of[0,2,4,5.5,5.75,6])p('buben',null,t,1,.8,'bici');p('cinel',null,6,4,.7,'drobne');p('zvon',2,6,8,.7,'zvon');return{bpm:84,o,d:13}}
 if(k=='prohra'){for(const q of[0,1,2])p('klep',q,q*.5,1,.9,'klep');ak(['d3','a3','f4'],'smycce',2,4,.5);ak(['d3','bb3','g4'],'smycce',6,4,.46);ak(['c#3','a3','e4'],'smycce',10,3.5,.42);ak(['d3','a3','d4'],'smycce',14,7,.4);pis([['a4',2,2],['f4',4,2],['g4',6,1.5],['f4',7.5,.5],['e4',8,2],['e4',10,2.5],['c#4',12.5,1.5],['d4',14,6]],'cello',.78,-12);pis([['d2',2,8],['a1',10,4],['d2',14,7]],'basa',.6,0,'basa');p('srdce',null,2,2,.7,'bici');p('srdce',null,6,2,.55,'bici');p('srdce',null,10.5,2,.4,'bici');p('zvonek',0,19,4,.6,'zvon');return{bpm:62,o,d:24}}
 // konce: 0 Smrt odchází s Nell (ukolébavka v klidu), 1 provázek přestřižen (melodie se nedozpívá), 2 hrobník přebírá práci (oba motivy naráz)
 const T=TEMATA.nell,z=k=='konec0'?['A','A2']:k=='konec1'?['A','B']:['A','B','A2'];let t=0,pr=null,P2=null;for(const s of z)T[s].ch.forEach((a,j)=>{const posl=k=='konec1'&&s=='B'&&j>5;if(posl){if(j==6){p('klep',0,t,1,.8,'klep');ak(['g3','bb3','db4'],'smycce',t,7,.34)}t+=3;return}const l=rozloz(a,3,50,67,pr);pr=l;for(const m of l)p(k=='konec2'?'varhany':'smycce',m,t,3.1,.36,'pad');p('basa',bas(a),t,3,.5,'basa');for(const q of T[s].me[j]){p(k=='konec1'?'skrinka':s=='A'&&k!='konec2'?'klavir':'cello',q.m+(k=='konec1'?12:s=='A'&&k!='konec2'?0:-12),t+q.t,q.d*1.2,.7,'zpev');if(k!='konec1'&&s=='A2')p('sbor',q.m,t+q.t,q.d,.36,'sbor')}for(const m of rozloz(a,2,55,66,P2))for(const u of[1,2])p('klavir',m,t+u,1,.24,'klavir');t+=3});
 if(k!='konec1')for(const q of[0,1,2])p('klep',q,t+q*.5,1,.6,'klep');p('zvonek',0,t+3,4,.6,'zvon');return{bpm:k=='konec1'?72:76,o,d:t+9}}
