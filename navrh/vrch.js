// Horní patro zdí: nad nízkou zdí ze zdi.js a prostredi.js pokračuje do výšky VYV. Modely míří čelem k +Z jako S0 až S3.
// 0 = pilíř, 1 = výklenek, 2 = hladká, P = nad prasklou zdí, D = oblouk nad dveřmi (dvě dlaždice), R = nároží.
// Shora se kreslí jen zdi za hrdinou a po stranách; které a jak vysoko, určuje kresliVrch.
import{T}from'./jadro.js';import{lis,lom}from'./zdi.js';import{brectan,leb,hrotP}from'./stavby.js';
const PI=Math.PI,CE='#0b0a0c';let sem=11;const R=()=>(sem=(sem*16807)%2147483647)/2147483647,los=a=>a[R()*a.length|0],j=v=>(R()-.5)*v;
export const VYV=[6.2,6.6,7.4,5.9,6.2,7,3.5];
const tvar=(b,H=[])=>{const s=new T.Shape(b.map(p=>new T.Vector2(...p)));for(const h of H)s.holes.push(new T.Path(h.map(p=>new T.Vector2(...p))));return s},vyt=(k,c,b,H,z,d)=>k.add(new T.ExtrudeGeometry(tvar(b,H),{depth:d,bevelEnabled:false}),c,[0,0,z]);
const OD=1.55,ob=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
const te=(k,c,H,otv,od=OD)=>{k.mat('zdivo');if(!otv)return k.kv(c,[0,(od+H)/2,.7],[1,(H-od)/2,.22]);k.kv(c,[0,(od+H)/2,.58],[1,(H-od)/2,.1]);vyt(k,c,ob(-1,1,od,H),otv,.68,.24)};
const rim=(k,c,H,v=.2)=>{k.mat('kamen');lis(k,c,[[.92,H-.34],[.92+v*.45,H-.26],[.92+v*.5,H-.12],[.92+v,H-.02],[.92+v,H+.1],[.9,H+.2],[.46,H+.2]])};
const pas=(k,c,y,v=.09)=>{k.mat('kamen');lis(k,c,[[.92,y-.1],[.92+v,y-.05],[.92+v,y+.05],[.92,y+.12]])};
const pil=(k,c,c3,y0,H,w=.24,z=1.0)=>{k.mat('zdivo').kv(c,[0,(y0+H)/2,z],[w,(H-y0)/2,.18]);k.mat('kamen').q(c3,[0,y0+.12,z+.02],[w+.07,.12,.22]);k.q(c3,[0,H-.5,z+.03],[w+.08,.1,.24])};
const ramO=(k,c,w,y0,y1,t=.09)=>{k.mat('kamen');vyt(k,c,lom(w+t,y0-t*.6,y1),[lom(w,y0,y1)],.9,.09)};
// klenební žebro: vybíhá z pilíře dovnitř místnosti a končí ulomené
const zeb=(k,c,H,r=.13,dal=1.5)=>{k.mat('kamen');const p=[];for(let i=0;i<7;i++){const a=i/6*1.15;p.push([0,H-1.9+2.1*Math.sin(a),1.1+dal*1.7*(1-Math.cos(a))])}k.h(c,p,r*1.25,r,0,0,9,6)};
const trhl=(k,cs,H,n=5)=>{k.mat('kamen');for(let i=0;i<n;i++)k.q(los(cs),[-.8+i*1.6/(n-1)+j(.12),H+.16+R()*.14,.7],[.17+R()*.07,.13+R()*.14,.2],[j(.12),j(.3),j(.12)],0,0,.94)};
const A=['#85838a','#6c6a70','#9a979a'],B=['#7f8478','#656a60','#96988a'],C=['#8a8280','#6c6564','#a59c94'],V=['#8c9488','#5a5648','#a0a89c'],S=['#b8a4a8','#94828a','#d8c8c8'],H_=['#7a5648','#4a3a36','#8a6a58'];
const M=[
{ // hřbitov a kaple
 0(k,H){te(k,A[0],H);pas(k,A[2],2.75);rim(k,A[2],H);pil(k,A[0],A[2],2.4,H);k.mat('kamen').c(A[2],0,.3,.95,[0,H+.6,.95],[0,PI/4,0],0,0,4)},
 1(k,H){te(k,A[0],H,[lom(.36,3.15,4.6)]);k.mat('kamen').kv(CE,[0,4.1,.69],[.36,1,.01]);ramO(k,A[2],.36,3.15,4.6);k.c(A[2],.035,.035,1.9,[0,4.1,.8],0,0,0,6);k.q(A[2],[0,3.08,1.0],[.5,.06,.14]);pas(k,A[2],2.75);rim(k,A[2],H);for(const x of[-.7,-.25,.25,.7])hrotP(k,x,H+.18,.72,.5)},
 2(k,H){te(k,A[1],H);pas(k,A[2],2.75);rim(k,A[2],H);brectan(k,-.35,H-.1,1.02,20);brectan(k,.5,H-.8,.98,14);for(const x of[-.7,-.25,.25,.7])hrotP(k,x,H+.18,.72,.5)}
},{ // katakomby
 0(k,H){te(k,B[1],H);pil(k,B[0],B[2],2.4,H-.9,.27);zeb(k,B[2],H);trhl(k,B,H,4)},
 1(k,H){te(k,B[0],H,[lom(.55,2.95,4.3)]);k.mat('kamen').kv(CE,[0,4,.69],[.55,1.1,.01]);ramO(k,B[2],.55,2.95,4.3,.11);for(let r=0;r<3;r++)for(let i=0;i<3;i++)leb(k,-.33+i*.33+j(.05),3.12+r*.36,.8,1.15,j(.6));trhl(k,B,H,5)},
 2(k,H){te(k,B[0],H);for(let i=0;i<9;i++)k.mat('kamen').q(los(B),[j(1.6),3+R()*3,.92],[.16+R()*.14,.1+R()*.08,.05],[0,0,j(.1)],0,0,.93);k.mat('rostl');for(let i=0;i<5;i++){const x=j(1.7),l=.6+R()*1.4;k.h('#3f4a34',[[x,H-.1,.98],[x+j(.1),H-l*.6,1.04],[x+j(.2),H-l,1.0]],.03,.008,0,0,5,4)}trhl(k,B,H,5)}
},{ // kostnice
 0(k,H){te(k,C[0],H);pas(k,C[2],3.2);rim(k,C[2],H,.26);k.mat('kamen');for(const[x,z]of[[0,1.12],[-.13,1.02],[.13,1.02]])k.c(C[2],.09,.1,H-3.6,[x,(H+2.6)/2,z],0,0,0,8);k.q(C[2],[0,3.05,1.06],[.3,.14,.24]);k.o(C[2],[[.16,0],[.2,.1],[.34,.34]],[0,H-.95,1.04],0,1,0,0,10);zeb(k,C[2],H+.1,.12,1.7)},
 1(k,H){te(k,C[0],H,[lom(.4,3.55,5.5)]);ramO(k,C[2],.4,3.55,5.5,.12);k.mat('kamen').kv(CE,[0,4.9,.69],[.4,1.4,.01]);// socha v kápi
  k.o('#8a8480',[[.3,0],[.27,.5],[.19,1.05],[.2,1.2],[.08,1.36]],[0,3.62,.8],0,[1,1,.6],0,0,12);k.b('#8a8480',[0,5.05,.82],[.14,.2,.14],0,0,0,5);k.b(CE,[0,5.02,.92],[.08,.12,.06],0,0,0,4);k.q(C[2],[0,3.45,1.0],[.5,.08,.18]);pas(k,C[2],3.2);rim(k,C[2],H,.26)},
 2(k,H){te(k,C[0],H,[lom(.3,3.55,5.3,5,-.42),lom(.3,3.55,5.3,5,.42)]);k.mat('kamen').kv(CE,[0,4.7,.69],[.8,1.3,.01]);for(const x of[-.42,.42]){k.mat('kamen');vyt(k,C[2],lom(.39,3.5,5.3,5,x),[lom(.3,3.55,5.3,5,x)],.9,.08)}pas(k,C[2],3.2);rim(k,C[2],H,.26)}
},{ // zatopená ves: patro s hrázděním a zavřenými okenicemi
 0(k,H){te(k,V[0],H);tram(k,H);k.mat('drevo');k.q(V[1],[0,(2.6+H)/2,.97],[.1,(H-2.6)/2,.08]);strecha(k,H)},
 1(k,H){te(k,V[0],H);tram(k,H);k.mat('drevo').kv(CE,[0,4.1,.93],[.36,.6,.02]);for(const s of[-1,1]){k.q('#3c5a52',[s*.2,4.1,1.0],[.17,.58,.025],[0,s*.07,j(.02)]);for(let i=0;i<4;i++)k.q('#2a3a34',[s*.2,3.7+i*.27,1.03],[.14,.016,.012],[0,s*.07,0])}k.q(V[1],[0,3.45,1.02],[.48,.05,.1]);k.q(V[1],[0,4.76,1.0],[.46,.06,.06]);strecha(k,H)},
 2(k,H){te(k,V[0],H);tram(k,H);k.mat('drevo');for(const s of[-1,1])k.q(V[1],[s*.46,4.05,.95],[.07,1.42,.05],[0,0,s*.6]);strecha(k,H)}
},{ // solný důl: vrstvy soli a výdřeva se stropnicí
 0(k,H){vrstvy(k,H);k.mat('drevo');k.c('#6a4c36',.17,.19,H-1.2,[0,(H+1.4)/2,1.12],[0,0,.02],0,0,8);k.q('#7a5a3e',[0,H-.5,1.75],[.16,.16,1.0],[.05,0,0]);k.q('#6a4c36',[0,H-1.05,1.5],[.09,.09,.62],[-.8,0,0]);k.mat('kov').t('#4a4648',.2,.03,[0,H-1.5,1.12],[PI/2,0,0],6.283,.8,0,10)},
 1(k,H){vrstvy(k,H);k.mat('kamen');for(let i=0;i<6;i++)k.c('#e8d8dc',0,.09+R()*.08,.4+R()*.5,[j(1.6),3+R()*2.6,1.05],[1.1+j(.5),0,j(.8)],0,.06,5)},
 2(k,H){vrstvy(k,H)}
},{ // huť: cihla, ocelové sloupy, potrubí
 0(k,H){te(k,H_[0],H);k.mat('kov');for(const s of[-1,1])k.q('#3e3c42',[s*.17,(2.4+H)/2,1.06],[.03,(H-2.4)/2,.17],0,.75);k.q('#4a464c',[0,(2.4+H)/2,1.06],[.15,(H-2.4)/2,.03],0,.75);k.q('#4a464c',[0,H-.35,1.5],[.12,.14,.7],[-.12,0,0],.75);for(let i=0;i<6;i++)k.b('#6a6468',[.17,2.8+i*.65,1.24],.035,0,.8,0,3);rim(k,H_[1],H,.12)},
 1(k,H){te(k,H_[0],H,[lom(.55,3.3,4.7)]);k.mat('kamen').kv(CE,[0,4.4,.69],[.55,1.2,.01]);ramO(k,H_[2],.55,3.3,4.7,.12);k.mat('kov');for(const x of[-.27,0,.27])k.c('#2e2c30',.02,.02,2.3,[x,4.3,.8],0,.8,0,4);for(const y of[3.7,4.2,4.7])k.q('#2e2c30',[0,y,.8],[.54,.018,.018],0,.8);rim(k,H_[1],H,.12);tr(k,H)},
 2(k,H){te(k,H_[1],H);rim(k,H_[1],H,.12);tr(k,H);k.mat('kov').c('#5a4a40',.1,.1,H-2.6,[.4,(H+2.4)/2,1.06],0,.7,0,8);for(const y of[3.2,4.6])k.t('#6a6a70',.13,.03,[.4,y,1.06],[PI/2,0,0],6.283,.8,0,10)}
}];
function tram(k,H){k.mat('drevo');for(const y of[2.72,H-.25])k.q(V[1],[0,y,.98],[1,.1,.09]);}
function strecha(k,H){k.mat('strecha');for(let r=0;r<3;r++)for(let i=0;i<4;i++)k.q(los(['#3c4448','#465054','#343c40']),[-.75+i*.5+(r%2)*.12,H+.42-r*.24,.62+r*.3],[.25,.035,.2],[.66,j(.03),0]);k.mat('drevo').q(V[1],[0,H-.02,1.3],[.05,.05,.36],[.5,0,0])}
function vrstvy(k,H){te(k,S[1],H);k.mat('kamen');for(let y=2.7;y<H;y+=.52)k.q(los(S),[j(.1),y,.92+j(.06)],[1.0,.13+R()*.09,.05+R()*.07],[j(.05),0,j(.05)],0,0,.93);trhl(k,S,H,5)}
function tr(k,H){k.mat('kov');for(const[y,r]of[[H-.95,.13],[H-1.35,.07]])k.c('#5a4a40',r,r,2,[0,y,1.12],[0,0,PI/2],.7,0,8)}
const BA=[A,B,C,V,S,H_];
// modely jednoho kusu farnosti: jméno, stavba
 // pole pod sněhem: zídku převyšuje kovaný plot
const plot=(k,H,n=5)=>{k.mat('kov');for(let i=0;i<n;i++){const x=-1+(i+.5)*2/n,h=H-.15+(i%2)*.18;k.c('#2c323c',.028,.034,h-.6,[x,(h+.6)/2,.7],[0,0,j(.03)],.7,0,5);k.c('#2c323c',0,.06,.26,[x,h+.1,.7],0,.7,0,4)}for(const y of[1.25,H-.5]){k.q('#2c323c',[0,y,.7],[1,.03,.03],0,.7);k.mat('kamen').q('#dfe8f4',[0,y+.045,.7],[1,.02,.035],0,0,.04);k.mat('kov')}};
const pole=H=>[['h0',k=>{plot(k,H,2);k.mat('kamen').q('#6a707c',[0,H/2,.7],[.24,H/2,.24],0,0,0,.94);k.q('#dfe8f4',[0,H+.08,.7],[.3,.1,.3],0,0,.04,.8)}],['h1',k=>plot(k,H)],['h2',k=>plot(k,H)],['hP',k=>plot(k,H)],['hR',k=>{k.mat('kamen').q('#6a707c',[.89,H/2,.89],[.22,H/2,.22],0,0,0,.94);k.q('#dfe8f4',[.89,H+.08,.89],[.28,.1,.28],0,0,.04,.8)}],
 ['hD',k=>{k.mat('kamen');for(const s of[-1,1]){k.q('#6a707c',[s*1.85,2,.7],[.26,2,.26],0,0,0,.94);k.q('#dfe8f4',[s*1.85,4.08,.7],[.32,.1,.32],0,0,.04,.8)}k.mat('kov');const p=[];for(let i=0;i<9;i++){const a=i/8*PI;p.push([-1.7*Math.cos(a),3.5+1.1*Math.sin(a),.7])}k.h('#2c323c',p,.05,.05,.7,0,14,6);k.h('#2c323c',p.map(([x,y,z])=>[x*.86,y-.16,z]),.03,.03,.7,0,14,5)}]];
// Strop podzemních pater, jen z první osoby. Kus klenby má 3×3 dlaždice, patky sedí na pilířích, vrchol je ve výšce zdí, takže zeď klenbu protne.
export const STROP=[0,2.2,2.7,0,1.3,.6,0];
const kryti=(k,c,f,n=14)=>{const v=[],b=(i,l)=>{const x=-3+i*6/n,z=-3+l*6/n;return[x,f(x/3,z/3),z]};for(let i=0;i<n;i++)for(let l=0;l<n;l++)v.push(...b(i,l),...b(i+1,l),...b(i,l+1),...b(i+1,l),...b(i+1,l+1),...b(i,l+1));k.add(new Float32Array(v),c,[0,0,0])};
const krizova=(H,D,m=1.7)=>(u,v)=>H-D*Math.min(Math.abs(u)**m,Math.abs(v)**m);
const zebra=(k,c,f,r,r2)=>{k.mat('kamen');const l=(g,w)=>{const p=[];for(let i=0;i<13;i++){const t=-1+i/6,[u,v]=g(t);p.push([u*3,f(u,v)-.03,v*3])}k.h(c,p,w,w,0,0,18,6)};l(t=>[t,t],r);l(t=>[t,-t],r);l(t=>[t,-1],r2);l(t=>[-1,t],r2)};
export function strop(p,k){const H=VYV[p]+.12,D=STROP[p],c=BA[p];
 if(p==1){const g=krizova(H,D),f=(u,v)=>g(u,v)-.16*Math.sin(u*9.42)*Math.sin(v*9.42+1)-.09*Math.sin(u*18.8+2)*Math.sin(v*12.6);k.mat('zdivo');kryti(k,c[1],f,18);zebra(k,c[2],g,.11,.17);k.mat('rostl');for(let i=0;i<9;i++){const x=j(5),z=j(5),l=.5+R()*1.3,y=f(x/3,z/3);k.h('#4a4034',[[x,y+.05,z],[x+j(.3),y-l*.5,z+j(.3)],[x+j(.4),y-l,z+j(.4)]],.035,.006,0,0,6,4)}}
 else if(p==2){const f=krizova(H,D,1.5);k.mat('zdivo');kryti(k,c[1],f,18);zebra(k,c[2],f,.1,.2);k.mat('kamen').c(c[2],.34,.2,.3,[0,H-.1,0],0,0,0,10);leb(k,0,H-.32,0,1.6)}
 else if(p==4){const f=(u,v)=>H-D*Math.min(u*u,v*v)-.22*Math.sin(u*6.283+1)*Math.sin(v*6.283)-.12*Math.sin(u*15.7)*Math.sin(v*12.57+2);k.mat('kamen');kryti(k,c[1],f,20);for(let i=0;i<14;i++){const x=j(5.4),z=j(5.4);k.c(los(['#e8d8dc','#d8c0c8']),.1+R()*.08,0,.4+R()*.9,[x,f(x/3,z/3)-.25,z],[j(.3),0,j(.3)],0,.05,5)}k.mat('drevo');for(const z of[-3,0])k.c('#6a4c36',.19,.19,6,[0,H-1,z],[0,0,PI/2],0,0,8);for(const x of[-2,0,2])k.q('#7a5a3e',[x,H-.76,-1.5],[.22,.05,1.5],[0,j(.05),0])}
 else{const f=(u,v)=>{const t=(((u+1)*1.5)%1)*2-1;return H-D*Math.abs(t)**2};k.mat('zdivo');kryti(k,c[1],f,18);k.mat('kov');for(const x of[-3,-1,1]){k.q('#3a383e',[x,H-D-.06,0],[.16,.03,3],0,.75);k.q('#3a383e',[x,H-D+.1,0],[.03,.16,3],0,.75)}k.q('#4a464c',[0,H-D-.3,-3],[3,.16,.05],0,.75);k.q('#4a464c',[0,H-D-1.2,-3],[3,.05,.05],0,.75);for(let i=0;i<6;i++)k.q('#4a464c',[-2.5+i,H-D-.75,-3],[.64,.035,.035],[0,0,i%2?.8:-.8],.75);k.c('#5a4a40',.17,.17,6,[1.9,H-D-.55,0],[PI/2,0,0],.7,0,10);for(const z of[-1.6,1.4])k.t('#6a6a70',.21,.04,[1.9,H-D-.55,z],0,6.283,.8,0,12)}}
export function vrchy(p){const H=VYV[p];if(!H)return[];if(p==6)return pole(H);const c=BA[p],o=[0,1,2].map(n=>['h'+n,k=>M[p][n](k,H)]);
 o.push(['hP',k=>{te(k,c[0],H,null,2.7);rim(k,c[2],H,.18)}]);
 o.push(['hR',k=>{k.mat('zdivo').kv(c[0],[.89,(OD+H)/2,.89],[.17,(H-OD)/2,.17]);k.mat('kamen').q(c[2],[.89,H+.05,.89],[.25,.14,.25])}]);
 // rozbitý vršek vnitřní zdi, y = 0 je její horní hrana
 o.push(['hT',k=>{k.mat('kamen');for(let i=0;i<9;i++){const x=-.72+(i%3)*.72+j(.2),z=-.66+(i/3|0)*.66+j(.18),h=.1+R()*.34;k.q(los(c),[x,h*.5-.05,z],[.3+R()*.08,h,.29+R()*.08],[j(.1),j(.25),j(.1)],0,0,.94)}}]);
 // dveře: lomený oblouk přes dvě dlaždice, nad ním zeď a klenák
 o.push(['hD',k=>{const Y=2.15,W=1.72,ot=[[-W,0]];for(const[x,y]of lom(W,0,Y,8).slice(2).reverse())ot.push([x,y]);ot.push([W,0]);const vr=Math.min(H-.5,4.15);const q=ot.map(([x,y])=>[x,y>Y?Y+(y-Y)*(vr-Y)/(W*1.77):y]);
  k.mat('zdivo');vyt(k,c[0],[[-2,0],...q,[2,0],[2,H],[-2,H]],[],.44,.5);k.mat('kamen');const r=q.slice(1,-1);for(let i=0;i<r.length-1;i++){const[x,y]=r[i],[u,v]=r[i+1],l=Math.hypot(u-x,v-y);k.q(c[2],[(x+u)/2,(y+v)/2,.74],[l/2+.03,.12,.36],[0,0,Math.atan2(v-y,u-x)],0,0,.95)}for(const s of[-1,1])k.q(c[2],[s*(W+.06),Y/2,.76],[.16,Y/2,.36],0,0,0,.95);k.q(c[2],[0,vr+.1,.8],[.2,.3,.4],0,0,0,.92);if(p<3)leb(k,0,vr+.1,1.2,1.7);lis(k,c[2],[[.94,H-.3],[1.1,H-.1],[1.1,H+.08],[.44,H+.2]],{a:-2,b:2})}]);
 return o}
// které kusy patří ke které zdi: pilíř každou třetí dlaždici, mezi pilíři stejný druh
export const druh=(u,v)=>{const a=((u%3)+3)%3;return a==0?0:(Math.floor(u/3)*7+v*3)%4==0?2:1};
const hl=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
// Výška horního patra při pohledu shora. Zeď mezi kamerou a hrdinou se zasune, jinak by ho zakryla; při průchodu dveřmi plynule.
// vnitřní zeď: násobek výšky modelu a skutečná výška horní hrany
const HS=[2.35,2.5,2.9,2.6,2.5,2.7,1],HB=[1.72,1.72,1.9,1.7,1.7,1.8,1];
export const vnitr=(p,n,x,z,h)=>{const s=n[0]=='S',q=p>5?0:h?vyskaV({a:s?0:PI/2,x,z,v:1},h):1,H=(s?HS:HB)[p],sy=.72+((s?1.32:1.72)-.72)*q;return[sy,H*sy]};
export const vyskaV=(q,h)=>{if(q.a==PI)return 0;const s=hl((h.z-q.z+.9)/2.2);return(q.a==0?s:Math.max(s,hl((Math.abs(h.x-q.x)-.1)/1.2)))*q.v};
