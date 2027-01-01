// Houf jako protivník: kdo tlačí zepředu, kdo obchází z boku, kdo zůstává vzadu, co dělá vůdce a co umí vzácný nepřítel se jménem.
// Jen pravidla a směr chůze (c.sm v nepratele.js), útoky a jejich střídání zůstávají tam.
import{sin,cos,atan2,hypot,abs,min,max,uh,D,PI}from'./pomoc.js';import{ruch}from'./zvuk.js';
const VZADU=new Set(['strel','doktor','mnich','zvonik','varhanik','vdova','svicnik','vazac','plivac','lebka','duch','mernik']),SAM=new Set(['lihen','plivac','varhanik','pes','netopyr','krysa','nafouk','jezdec','bezhl']);
// pravidla vzácných: jméno a věta, která se ukáže po jménu
export const PRAVIDLA={hltac:'Grows with every death around it',zrcadlo:'Shots slide off its front',rozpad:'Falls apart into more',ozvena:'Every strike lands twice'},KL=Object.keys(PRAVIDLA);
export function houf(C){let tR=0;
const zivy=e=>!e.dead&&!(e.sn>0)&&!e.klam&&!e.mir&&!e.jam,vudce=e=>e.elit&&!e.boss&&(e.vud||e.straz);
// Rozdělení rolí: nejbližší (tři, ve velkém houfu čtyři) jdou čelem. Další si vybere jedno místo po straně, obejde tam nejdéle za OBCH vteřin a odtud jde rovnou do útoku.
// Obchází každý jen jednou za chvíli, takže nikdo nekrouží bez konce.
const OBCH=1.3;
function role(){const G=C.G,h=G.h,l=[];for(const e of G.foes){if(!zivy(e)||e.boss)continue;e.posil=0;if(e.mala||SAM.has(e.k)||VZADU.has(e.k)){e.rl=0;continue}l.push(e)}
 for(const v of G.foes)if(vudce(v)&&zivy(v))for(const e of G.foes)if(e!=v&&!e.boss&&D(e,v)<10)e.posil=1;
 const CELO=l.length>6?4:3;if(l.length<=CELO){for(const e of l){e.ce=1;e.rl=0}return}
 /* čelo drží, kdo ho měl, jinak by si role měnili při každém kroku */l.sort((a,b)=>D(a,h)-(a.ce?2.5:0)-D(b,h)+(b.ce?2.5:0));let P=0;for(const e of l)if(e.rl)P+=e.rs;
 l.forEach((e,i)=>{e.ce=i<CELO;if(e.ce){e.rl=0;return}const d=D(e,h);if(e.rl){if(G.t>e.rT)e.rl=0;return}if(G.t<(e.rN??0)||d>13||d<3.5||!e.vi)return;
  /* strana podle toho, kde už stojí a kde je míň ostatních; místo je pevné ve světě, ne proti právě prvnímu v řadě */const b=atan2(e.x-h.x,e.z-h.z),s=P>0?-1:P<0?1:e.sm;e.rs=s;P+=s;e.ru=b+s*(.75+.35*(i%3)/2);e.rl=1;e.rT=G.t+OBCH;e.rN=G.t+5.5})}
function krok(dt){const G=C.G;if((tR-=dt)<=0){tR=.35;role();for(const e of G.foes)if(e.straz&&!e.prav&&!e.dead)vzacny(e)}}
// směr chůze podle role; platí jen na volné ploše, jinak vede cesta
function smer(e,sm,d,vi){const G=C.G,h=G.h;if(e.boss)return sm;if(e.str>G.t)return atan2(e.x-h.x,e.z-h.z)+.5*e.sm;if(!(e.rl&&vi&&e.su&&e.st=='jde'))return sm;
 const c=atan2(e.x-h.x,e.z-h.z),o=uh(e.ru-c);if(d<3||abs(o)<.22){e.rl=0;return sm}
 /* oblouk kolem hrdiny, který se zároveň utahuje */const q=c+(o>0?1:-1)*min(abs(o),.6),r=max(3,d-1.6),x=h.x+sin(q)*r,z=h.z+cos(q)*r;if(!C.ce.volno(e.x,e.z,x,z,.6)){e.rl=0;return sm}return atan2(x-e.x,z-e.z)}
// násobek rychlosti
const beh=e=>e.posil?1.07:1;
// smrt: rozhodí houf bez vůdce, hltač vyroste
function padl(e){const G=C.G;if(G.dvur)return;for(const v of G.foes)if(v.prav=='hltac'&&!v.dead&&v!=e&&(v.hlt||0)<5&&D(v,e)<12){v.hlt=(v.hlt||0)+1;v.s*=1.08;v.r*=1.05;v.max*=1.1;v.hp=min(v.max,v.hp+v.max*.14);v.bl=.07;C.fx({k:'blesk',x:e.x,z:e.z,x2:v.x,z2:v.z,t:.25,m:.25,c:'#c8a8ff'});ruch('duh',v)}
 /* vrchol: smrt vůdce a posledního z houfu se na okamžik zpomalí */const posl=!e.mala&&!e.boss&&G.boj&&!G.boj.kon&&!G.foes.some(f=>f!=e&&zivy(f)&&D(f,G.h)<22);if(posl)G.zl=max(G.zl,.26);if(!vudce(e))return;let n=0;for(const f of G.foes){if(f==e||f.boss||!zivy(f)||vudce(f)||D(f,e)>13)continue;n++;f.posil=0;f.str=G.t+2.2+(f.id||0)%3*.2;f.rl=0;if(['jde','nap','odd'].includes(f.st)){f.st='odd';f.t=max(f.st=='odd'?f.t:0,.5)}}
 for(const p of G.pruhy||[])if(p.od?.str>G.t&&!p.ho){p.ho=1;p.t=-9}if(n){G.zl=max(G.zl,.32);ruch('umir',e);C.tlak(e.x,1,e.z,.7)}}
// vzácný nepřítel: pravidlo podle jména, takže stejný člověk umí vždy totéž
function vzacny(e){const G=C.G,n=e.os?.n||e.k;let s=0;for(const c of n)s=s*31+c.charCodeAt(0)>>>0;e.prav=KL[s%KL.length];if(!C.sim)G.casy.push({t:3.4,f:()=>{if(!e.dead)C.ui.vzal(PRAVIDLA[e.prav])}})}
// ozvěna: druhý úder dopadne na stejné místo o chvíli později (volá se při dokončení nápřahu)
function uderil(e){if(e.prav!='ozvena'||e.dead)return;const a=e.a,x=e.x,z=e.z;C.G.casy.push({t:.3,f:()=>{if(!e.dead)C.G.pruhy.push({x,z,a,l:5,w:1.5,t:.62,m:.62,nab:0,od:e})}})}
// rozpad: v polovině zdraví se oddělí dva menší
function zraneni(e){if(e.prav!='rozpad'||e.rzp||e.hp>e.max*.5||e.dead)return;e.rzp=1;ruch('kosti',e);for(const s of[-1,1]){const x=e.x+cos(e.a)*s*1.3,z=e.z-sin(e.a)*s*1.3;if(C.S.pev(x,z))continue;const f=C.nepr(e.k,x,z,.45,{vst:1,zon:e.zon,sk:e.sk});f.max=f.hp=e.max*.3;f.s*=.82;f.kx=cos(e.a)*s*6;f.kz=-sin(e.a)*s*6}if(!C.sim)C.kour(e.x,1,e.z,12,.8,['#c8a8ff','#4a3c5e'],5)}
return{krok,smer,beh,padl,uderil,zraneni}}
