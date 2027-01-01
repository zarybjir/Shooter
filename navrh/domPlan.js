// Velké dominanty pater (jen data a rozmístění, běží i v node): sochy, oltář, varhany, rozeta, kadidelnice, sarkofágy a stěny kostnice. Volají je plány pater, chování a kreslení je v dominanty.js.
// Věc s modelem z modelyMiry.js stačí postavit přes P.st(jméno, …), kreslí ji planObraz.js a sám ji zprůhlední, když za ní někdo stojí.
import{rn,rs,ri,los,mich}from'./plan.js';import{MIRY_SV}from'./modelyMiry.js';
const{PI,abs,min,max,hypot,sin,cos}=Math,MW=92;
// postaví model světa: poloměr a dosah kreslení podle tabulky
export const model=(P,n,x,z,o={})=>{const m=MIRY_SV[n],s=o.s||1;return P.st(n,x,z,{r:m.r*s,dal:max(4,(m.v||m.v_)*s*.8+2),...o})};
// plačící nebo otočený anděl i se světlem svící od paty, které ho nasvítí zespodu. Měří čtyři a půl výšky hrdiny.
export const andel=(P,x,z,o={},c='#ffae5c')=>{const a=o.a||0,s=o.s||1,v=model(P,o.ot?'andel_otoceny':'andel_placici',x,z,o);P.svetlo(x+sin(a)*2.7*s,z+cos(a)*2.7*s,7*s,c,1.05,1.1);return v};
// sarkofág: překážka, která se dá rozbít; co je uvnitř, se losuje hned, ať sedí semínko
export const sarkofag=(P,x,z,o={})=>{const u=rn();P.S.rek(P.S.m[0],x,z,'sarkofagV',{r:1.4,hp:9,s:1,ry:o.ry??los([0,PI/2]),vn:u<.27?'m':u<.6?'c':u<.72?'s':'n',...o})};
// kolik sarkofágů kam: volná místa v zóně
export const sarkofagy=(P,m,n,J=[],l=5.5)=>{for(let i=0;i<n;i++){const q=P.misto(m,2.2,{cesta:0,kraj:1,od:J,l});if(!q)break;J.push({x:q[0],z:q[1]});sarkofag(P,q[0],q[1])}return J};
// severní okraj místa: body, kde na šířku w a hloubku d rovně navazuje podlaha a za nimi na severu nic není. Vrací středy [x, z okraje]
export const severni=(P,m,w,d=3,cest=0)=>{const{S}=P,r=[],n=Math.round(w/2),f=(x,y)=>{const k=y*MW+x;return S.t[k]==1&&S.rm[k]==m.id};for(let y=3;y<64;y++)for(let x=2;x<90-n;x++){let ok=1;for(let a=0;a<n&&ok;a++){const q=S.t[(y-1)*MW+x+a];if(q==1||q==2||q==5)ok=0;for(let b=0;b<d&&ok;b++)if(!f(x+a,y+b)||!cest&&P.holo.has((y+b)*MW+x+a))ok=0}if(!ok)continue;const X=x*2+n,Z=y*2;if(S.ob.some(o=>abs(o.x-X)<w/2+o.r&&o.z>Z-2&&o.z<Z+d*2&&o.hp>1e6))continue;r.push([X,Z])}return r};
// varhany u severní zdi místa co nejblíž bodu (x,z). Před nimi jsou v podlaze tři mřížky, kterými při hraní uniká pára.
export function varhany(P,m,x,z,o={}){const q=severni(P,m,11,4).sort((a,b)=>hypot(a[0]-x,a[1]-z)-hypot(b[0]-x,b[1]-z))[0];if(!q)return null;const[X,Z]=[q[0],q[1]+1.6],v=model(P,'varhany',X,Z,{r:0,rr:[[-3.7,0,1.45],[-1.3,0,1.45],[1.3,0,1.45],[3.7,0,1.45]],...o});
 P.volno([[X-4,Z+4.5],[X+4,Z+4.5]],2.4);P.varh={x:X,z:Z,sta:v,dir:[[-3.6,4.2],[0,5.4],[3.6,4.2]].map(([a,b])=>[X+a,Z+b]).filter(([a,b])=>P.tile(a,b)==1)};P.S.zariz(P.S.m[0],'varh',X,Z,{dir:P.varh.dir,zona:m.id});return v}
// kadidelnice: houpe se na řetězu nad místem, střela ji strhne. osa 0 podél X, 1 podél Z
export const kadidelnice=(P,x,z,o={})=>P.S.zariz(P.S.m[0],'kadid',x,z,{osa:0,A:.4,L:12.5,f:rn()*6.3,hp:8,st:0,y:0,...o});
// stěny kostnice podél severního okraje místa: souvislé úseky po 4 jednotkách, pr = podíl zastavěných
export function kostnice(P,m,pr=.85){const{S}=P,f=(x,y)=>{const k=y*MW+x;return S.t[k]==1&&S.rm[k]==m.id},V=[];for(let y=3;y<64;y++){let od=-1;for(let x=2;x<=90;x++){const ok=x<90&&f(x,y)&&f(x,y+1)&&![1,2,5,9].includes(S.t[(y-1)*MW+x])&&!P.hrany_.some(e=>e.ul&&e.cara.some(q=>hypot(q[0]-x*2-1,q[1]-y*2+1)<3.4));if(ok){if(od<0)od=x}else if(od>=0){const n=(x-od)/2|0,u=(x-od)*1-n*2+od*2;for(let i=0;i<n;i++)if(rn()<pr)V.push([u+2+i*4,y*2-.45]);od=-1}}}
 for(const[x,z]of V){P.stav=P.stav.filter(v=>!(v.n=='katZabr'&&abs(v.x-x)<2.3&&abs(v.z-z)<1.2));model(P,'kostnice_stena',x,z,{r:0});/* svíce na římse nasvítí lebky, každá druhá stěna */if(!P.sv.some(l=>hypot(l.x-x,l.z-z-1.5)<7))P.svetlo(x+rs(-1,1),z+1.5,5.6,'#ffb860',1,2.2)}return V}
// gotický oltář se skutečnou volbou (událost obet v udalosti.js); stojí u severního okraje místa a zastoupí běžný krvavý oltář patra
export function oltar(P,m,o={}){const c=severni(P,m,6,4).sort((a,b)=>abs(a[0]-m.x)*.6+a[1]*.5-abs(b[0]-m.x)*.6-b[1]*.5)[0],q=c?[c[0],c[1]+1.6]:P.misto(m,3,{cesta:0,kraj:1,n:200,nej:[m.x,m.z-20]})||P.misto(m,2.3,{cesta:0,kraj:1,n:200,nej:[m.x,m.z-20]});if(!q)return null;model(P,'oltar_goticky',q[0],q[1],{r:1.3,rr:[[-1.5,0,1.1],[1.5,0,1.1]],...o});P.volno([[q[0]-.1,q[1]+3],[q[0],q[1]+3]],1.6);P.obet={x:q[0],z:q[1]+2.7,m};return q}
