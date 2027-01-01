// Houf jako protivník: kdo tlačí zepředu, kdo obchází z boku, kdo zůstává vzadu, co dělá vůdce a co umí vzácný nepřítel se jménem.
// Jen pravidla a směr chůze (c.sm v nepratele.js), útoky a jejich střídání zůstávají tam.
import{sin,cos,atan2,hypot,abs,min,max,uh,D,PI}from'./pomoc.js';import{ruch}from'./zvuk.js';
const VZADU=new Set(['strel','doktor','mnich','zvonik','varhanik','vdova','svicnik','vazac','plivac','lebka','duch','mernik']),SAM=new Set(['lihen','plivac','varhanik','pes','netopyr','krysa','nafouk','jezdec','bezhl']);
// pravidla vzácných: jméno a věta, která se ukáže po jménu
export const PRAVIDLA={hltac:'Grows with every death around it',zrcadlo:'Shots slide off its front',rozpad:'Falls apart into more',ozvena:'Every strike lands twice'},KL=Object.keys(PRAVIDLA);
export function houf(C){let tR=0;
const zivy=e=>!e.dead&&!(e.sn>0)&&!e.klam&&!e.mir&&!e.jam,vudce=e=>e.elit&&!e.boss&&(e.vud||e.straz);
// rozdělení rolí: dva nejbližší jdou čelem, další dostanou místo po stranách a za zády
function role(){const G=C.G,h=G.h,l=[];for(const e of G.foes){if(!zivy(e)||e.boss)continue;e.posil=0;e.rl=0;if(e.mala||SAM.has(e.k)||VZADU.has(e.k))continue;l.push(e)}
 for(const v of G.foes)if(vudce(v)&&zivy(v))for(const e of G.foes)if(e!=v&&!e.boss&&D(e,v)<10)e.posil=1;
 if(l.length<3)return;/* čelo drží, kdo ho měl, jinak by si role měnili při každém kroku */l.sort((a,b)=>D(a,h)-(a.ce?2.5:0)-D(b,h)+(b.ce?2.5:0));for(const[i,e]of l.entries())e.ce=i<2;const a0=atan2(l[0].x+l[1].x-2*h.x,l[0].z+l[1].z-2*h.z);let L=0,P=0;for(const[i,e]of l.entries()){if(i<2)continue;const u=uh(atan2(e.x-h.x,e.z-h.z)-a0),s=e.rs||(u>.15?1:u<-.15?-1:L<=P?1:-1);/* strana se drží, ať nepobíhá před hrdinou */e.rs=abs(L-P)>1?(L>P?-1:1):s;e.rs>0?L++:P++;e.rl=1;e.ru=a0+e.rs*(1.15+.5*((e.rs>0?L:P)-1))}}
function krok(dt){const G=C.G;if((tR-=dt)<=0){tR=.35;role();for(const e of G.foes)if(e.straz&&!e.prav&&!e.dead)vzacny(e)}}
// směr chůze podle role; platí jen na volné ploše, jinak vede cesta
function smer(e,sm,d,vi){const G=C.G,h=G.h;if(e.boss)return sm;if(e.str>G.t)return atan2(e.x-h.x,e.z-h.z)+.5*e.sm;if(e.rl&&vi&&e.su&&e.st=='jde'&&d<15){{const o=uh(e.ru-atan2(e.x-h.x,e.z-h.z));if(abs(o)>.3)e.sm=o>0?-1:1}if(d<3.2)return sm;const R=min(4.2,d*.8),x=h.x+sin(e.ru)*R,z=h.z+cos(e.ru)*R,u=abs(uh(atan2(e.x-h.x,e.z-h.z)-e.ru));if(u>.35&&!C.S.pev(x,z)){/* oblouk kolem hrdiny, ne přes něj */const c=atan2(e.x-h.x,e.z-h.z),t=uh(e.ru-c)>0?1:-1,q=c+t*min(u,.7),r=max(R,d-1.2);return atan2(h.x+sin(q)*r-e.x,h.z+cos(q)*r-e.z)}}return sm}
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
