// Tvar stromu dovedností: kde který uzel visí a kudy k němu vede větev. Podle stejných čísel se maluje obraz stromu (nastroje/strom_malba.c)
// i svítící míza nad ním (strom.js), proto po každé změně obraz namaluj znovu.
// Plátno 2000 × 1250, strom zabírá levých 1400, vpravo leží popis uzlu. Zem je ve výšce ZEM, pod ní kořeny.
export const SIR=2000,VYS=1250,ZEM=965,NV=18,N_VET=54,HAV=65,POCET=73;
// uzly jedné větve v její vlastní soustavě: x do strany, y vzhůru od kouzla
// 0 kouzlo, 1 a 2 vlastnosti, 3|4 varianta, 5 a 6 schopnosti, 7 mistrovství, 8 klíč, 9 a 10 vlastnosti, 11|12 druhá varianta, 13|14 a 15|16 volby, 17 klíč
const L=[[0,0],[-118,62],[118,62],[-47,112],[47,112],[-176,165],[176,165],[0,214],[-138,488],[-138,268],[138,268],[-47,318],[47,318],[-186,376],[-96,376],[96,376],[186,376],[138,488]];
const STRED=[[290,640,-10],[720,562,0],[1150,640,10]];
export const POZ=[];
for(const[X,Y,u]of STRED){const s=Math.sin(u*Math.PI/180),c=Math.cos(u*Math.PI/180);for(const[x,y]of L)POZ.push([Math.round(X+x*c+y*s),Math.round(Y+x*s-y*c)])}
// rouby mezi větvemi (54, 55) a tři kořeny po třech (56 až 64): vždy vlastnost a pod ní volba jedné ze dvou
POZ.push([505,292],[935,292],[478,1050],[318,1102],[432,1168],[720,1092],[652,1190],[788,1190],[962,1050],[1008,1168],[1122,1102]);
// havran (65 až 72): suchá větev vpravo pod korunou, společná všem povoláním. 65 základ, 66|67 druh útoku, 68 bez oddechu, 69|70 co přinese, 71 druhý nálet, 72 klíč (hejno)
POZ.push([884,812],[982,752],[982,868],[1076,810],[1172,752],[1172,868],[1268,810],[1364,856]);
// z čeho uzel vyrůstá; stačí jeden z uvedených, roub potřebuje oba
const VZ={1:[0],2:[0],3:[0],4:[0],5:[1],6:[2],7:[3,4],8:[13,14],9:[5],10:[6],11:[7],12:[7],13:[9],14:[9],15:[10],16:[10],17:[15,16]};
export const RODIC=[];
for(let b=0;b<3;b++)for(let j=0;j<NV;j++)RODIC.push(j?VZ[j].map(q=>b*NV+q):[]);
RODIC.push([10,NV+9],[NV+10,2*NV+9],[],[56],[56],[],[59],[59],[],[62],[62],[],[65],[65],[66,67],[68],[68],[69,70],[71]);
// dvojice, ze kterých jde vybrat jen jednu
const DV=[[3,4],[11,12],[13,14],[15,16]];
export const DRUHA={};
for(let b=0;b<3;b++)for(const[p,q]of DV){DRUHA[b*NV+p]=b*NV+q;DRUHA[b*NV+q]=b*NV+p}
for(const[p,q]of[[57,58],[60,61],[63,64],[66,67],[69,70]]){DRUHA[p]=q;DRUHA[q]=p}
export const KLICE=[8,17,26,35,44,53,72];
// ---------- větve ----------
const PATA=[720,ZEM],KOR=[720,742];
// hladká křivka s mírným prohnutím, ať větve nerostou podle pravítka
const kriv=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),s=Math.sin(k*12.9898)*43758.5453,w=((s-Math.floor(s))-.5)*l*.36;return[a,[a[0]+dx*.3-dy/l*w,a[1]+dy*.3+dx/l*w],[a[0]+dx*.72-dy/l*w*.55,a[1]+dy*.72+dx/l*w*.55],b]};
// HRANY: {od, k (uzel, ke kterému vede; -1 kmen), p: kubická Bézierova křivka, r0, r1 poloměr na začátku a konci}
export const HRANY=[{od:-1,k:-1,p:[PATA,[708,890],[734,810],KOR],r0:66,r1:44}];
STRED.forEach(([X,Y],b)=>HRANY.push({od:-1,k:b*NV,p:b==1?[KOR,[716,690],[728,630],[X,Y]]:[[720+(b?6:-6),812],[720+(b?1:-1)*118,700],[X+(b?-1:1)*92,Y+128],[X,Y]],r0:b==1?34:42,r1:22}));
const TL={1:[15,11],2:[15,11],3:[9,7],4:[9,7],5:[11,8],6:[11,8],7:[7,8],8:[5,4],9:[8,7],10:[8,7],11:[7,4],12:[7,4],13:[6,5],14:[6,5],15:[6,5],16:[6,5],17:[5,4]};
RODIC.forEach((r,k)=>{for(const o of r){const[r0,r1]=k<N_VET?TL[k%NV]:k<56?[5,4]:k<HAV?[15,6]:[9,7];HRANY.push({od:o,k,p:kriv(POZ[o],POZ[k],k*3+o),r0,r1})}});
for(const[k,x,q]of[[56,672,[600,985]],[59,722,[714,1010]],[62,768,[842,985]]])HRANY.push({od:-1,k,p:[[x,ZEM-22],[(x+q[0])/2,ZEM+12],q,POZ[k]],r0:34,r1:15});
HRANY.push({od:-1,k:HAV,p:[[752,846],[800,838],[840,792],POZ[HAV]],r0:30,r1:15});
export const cestaH=h=>`M${h.p[0].map(v=>v.toFixed(1))}C${h.p.slice(1).map(q=>q.map(v=>v.toFixed(1)).join(' ')).join(' ')}`;
