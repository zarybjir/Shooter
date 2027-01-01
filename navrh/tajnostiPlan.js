// Tajemství patra: právě jedno, v každém běhu jiné a jinde. Tady je seznam druhů a jejich umístění do plánu (čistá funkce), pravidla a modely jsou v tajnosti.js.
// Nikde se neprozrazují, ani na mapě, ani v nápovědě. Každé má ve světě jednu poctivou stopu (pole stopa: čím se pozná).
import{rn,rs,ri,los,mich}from'./plan.js';
const{min,max,hypot,abs,round}=Math,MW=92;
const boj=P=>P.M.filter(m=>(m.typ=='boj'||m.typ=='straz')&&m.dal>0),kout=(P,r=1.9,o={})=>{for(const m of mich(boj(P).filter(m=>m.role!='predpoli'))){const q=P.misto(m,r,{cesta:0,od:[...(P.veci||[]),...(P.zvonky||[])],l:6,...o});if(q)return{m,x:q[0],z:q[1]}}return null};
// kde: kusy farnosti, kam druh sedí; od: nejmenší hloubka
export const TAJ={
// popraskaná zeď: za ní přístěnek, který není na půdorysu
zed:{kde:[0,1,2,3,4,5],stopa:'praskliny ve zdi',umisti(P){const{S}=P;for(const m of mich(boj(P)))for(const c of mich(P.dlazdice(m).filter(k=>P.D_[k]<4)).slice(0,90))for(const d of mich([1,-1,-MW,-MW,MW])){let n=1;while(n<4&&S.t[c+d*n]!=0&&(S.t[c+d*n]==6||S.t[c+d*n]==9))n++;if(S.t[c]!=1||n>3||S.t[c+d*n]!=0&&n==1)continue;const s=c+d*(n+2);let ok=1;for(let b=-2;b<=2&&ok;b++)for(let a=-2;a<=2;a++){const x=s%MW+a,y=(s/MW|0)+b,k=y*MW+x;if(x<2||y<2||x>MW-3||y>63||S.rm[k]>=0&&(abs(a)<2&&abs(b)<2)||S.t[k]==1&&abs(a)<2&&abs(b)<2||(abs(a)>1||abs(b)>1)&&S.t[k]!=0&&S.t[k]!=6||P.zB&&P.zB(x*2+1,y*2+1,3)){ok=0;break}}if(!ok)continue;
 return{m,x:c%MW*2+1,z:(c/MW|0)*2+1,c,d,n,s}}return null},
 postav(P,t){const{S}=P,T=P.zona('tajna',{n:'',x:t.s%MW*2+1,z:(t.s/MW|0)*2+1,tajne:1}),zed=[];for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const k=t.s+a+b*MW;S.t[k]=1;S.rm[k]=T.id;S.tem[k]=t.m.tem||1;P.bezZdi.delete(k);S.pilire.delete(k)}for(let i=1;i<=t.n;i++){const k=t.c+t.d*i;S.t[k]=7;S.rm[k]=T.id;S.tem[k]=t.m.tem||1;P.bezZdi.delete(k);S.pilire.delete(k);zed.push(k)}t.zed=zed;t.T=T;const px=(t.c+t.d)%MW*2+1,pz=((t.c+t.d)/MW|0)*2+1;P.stav=P.stav.filter(v=>!(v.hraz&&hypot(v.x-px,v.z-pz)<2.1))}},
// náhrobek s nápisem, který nesedí: pod ním nikdo neleží, ale vedou odtud schody
napis:{kde:[0,1,2,3],stopa:'nápis na náhrobku',umisti:P=>kout(P,1.8,{kraj:2}),vede:'cizi'},
// tři zvonky různé velikosti: bít od největšího
poradi:{kde:[0,2,3,5],stopa:'nápis u největšího zvonku',umisti:P=>kout(P,4,{kraj:3})},
// poklop pod listím: lopata po něm zní dutě
jama:{kde:[0,1,2,3,4,5],stopa:'jiná podlaha a dutý zvuk',umisti:P=>kout(P,2,{kraj:2}),vede:'hostinec'},
// tři svíce s chladným plamenem: lopatou je sfouknout
svice:{kde:[0,1,2,4],stopa:'plamen jiné barvy',umisti:P=>kout(P,3,{kraj:2})},
// studna bez vody: skočit do ní úskokem
studna:{kde:[0,3,1],stopa:'přeříznuté lano u rumpálu',umisti:P=>kout(P,2.4,{kraj:2}),vede:'studna'},
// druhý provázek, který se od hlavního odpojí a vede ke kolíku v koutě
provazek:{kde:[0,1,2,3,4,5],stopa:'odbočka provázku',umisti(P){const k=kout(P,1.8,{kraj:1,ukraje:3});if(!k)return null;const c=P.nejCesta?.(k.x,k.z);return c?{...k,z0:c}:null}},
// řada soch se dívá jedním směrem, jedna ne: třemi údery ji natočit
socha:{kde:[0,2],stopa:'jedna socha hledí jinam',umisti:P=>kout(P,4.2,{kraj:3})},
// lano, které visí odnikud a samo se hýbe: zatáhnout
lano:{kde:[0,2,3,5],stopa:'lano se houpe bez větru',umisti:P=>kout(P,1.8,{kraj:2}),vede:'vez'},
// starší tajemství z tajni.js: pořadí jmen na náhrobcích, klepání na dveře bosse, uzel u vchodu
rodina:{kde:[0,1,2,3,4,5],od:1,stopa:'věty na třech náhrobcích',umisti(P){const l=[];for(const m of mich(boj(P))){const q=P.misto(m,2.1,{cesta:0,od:[...(P.veci||[]),...l],l:10});if(q)l.push({m,x:q[0],z:q[1]});if(l.length>2)break}return l.length>2?{...l[0],tri:l}:null}},
cekarna:{kde:[0,1,2,3,4,5],stopa:'hlas za zapečetěnými dveřmi',umisti:P=>({m:P.M[0],x:P.brana.x,z:P.brana.z+2.5})},
uzel:{kde:[0,1,2,3,4,5],od:1,stopa:'uzel na kolíku u vchodu',umisti:P=>({m:P.start_,x:P.start_.x,z:P.start_.z})}};
// vybere druh, který k místu sedí a nebyl v minulém běhu ani na předchozím patře, a postaví ho
export function dejTajemstvi(P,kde,patro,nechci=[],pevny=null){const l=pevny?[pevny]:mich(Object.keys(TAJ).filter(k=>TAJ[k].kde.includes(kde)&&(TAJ[k].od||0)<=patro&&!nechci.includes(k)));for(const k of l){const t=TAJ[k].umisti(P);if(!t)continue;P.taj={druh:k,stopa:TAJ[k].stopa,vede:TAJ[k].vede,...t};TAJ[k].postav?.(P,P.taj);return P.taj}return null}
