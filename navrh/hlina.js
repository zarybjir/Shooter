// Modely hrobů a jam. Tvar je síť s hrudami do velikosti 2 cm, zrnka jsou jen textura (malba.js), aby to utáhl i telefon.
// Označené místo (bílý kříž, kolíky s provazem, lucerna) se vykope, zůstane jáma a po zasypání hotový hrob s náhrobkem, který už nejde otevřít.
// Tvary hlíny: 0 hotový hrob, 1 a 2 rozkopané místo, 3 otevřená jáma, 4 rovná zem označeného místa. Obrys jámy musí sedět s vJame v jadro.js.
import{T,Kus,Dil,U}from'./jadro.js';import{hlinaTex}from'./malba.js';import{leb,svicka,trs,kostD}from'./stavby.js';
const{abs,sin,cos,min,max,PI,floor,hypot,exp,sqrt}=Math;
export const JA=.92,JB=1.4,HL=1.3;export const HLAVA=-1.74;
export const obrys=(x,z)=>((x/JA)**4+(z/JB)**4)**.25;
// ---------- šum ----------
const TB=new Float32Array(65536);{let s=48271;for(let i=0;i<65536;i++){s=s*16807%2147483647;TB[i]=s/2147483647}}
const hs=(x,y,z=0)=>TB[(x&255)+((y&255)<<8)^(z*7919&65535)],hl3=t=>t*t*(3-2*t);
const n2=(x,y,s=0)=>{const X=floor(x),Y=floor(y),u=hl3(x-X),v=hl3(y-Y);const a=hs(X,Y,s),b=hs(X+1,Y,s),c=hs(X,Y+1,s),d=hs(X+1,Y+1,s);return a+(b-a)*u+(c-a+(a-b-c+d)*u)*v};
const n3=(x,y,z)=>{const Z=floor(z),w=hl3(z-Z);return n2(x,y,Z*3+5)*(1-w)+n2(x,y,Z*3+8)*w};
const fb=(x,y)=>n2(x,y)*.55+n2(x*2.1+7,y*2.1)*.29+n2(x*4.3,y*4.3+3)*.16;
// kulovité hroudy: 0 mezera, 1 vrchol hroudy
const hrud=(x,y,s)=>{x+=.75*(n2(x*1.9,y*1.9,s)-.5);y+=.75*(n2(x*1.9+5,y*1.9,s+1)-.5);const X=floor(x),Y=floor(y);let m=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const i=X+a,j=Y+b,r=.42+.32*hs(i,j,s+1),d=((x-i-hs(i,j,s+2))**2+((y-j-hs(i,j,s+3))*(.8+.5*hs(i,j,s+4)))**2)/(r*r);if(d<1)m=max(m,min(sqrt(1-d),.8)*r*1.5)}return m};
const smin=(a,b,k)=>{const h=max(0,min(1,.5+.5*(b-a)/k));return b+(a-b)*h-k*h*(1-h)},mez=(a,b,x)=>hl3(max(0,min(1,(x-a)/(b-a))));
// ---------- výška hlíny nad podlahou ----------
function vyskaH(x,z,f,jem){
 let h;const ax=abs(x),vl=(fb(x*1.7+3,z*1.7)-.5);
 if(f<3){
  const q=((ax/.8)**2.6+(abs(z)/1.3)**2.6)**(1/2.6)*(1+.22*vl),t=max(0,1-q);h=q<1?.46*(1-(1-t)**2.3):-(q-1)*.3;
  if(f){
   // rýhy po rýči: ploché zářezy vedle sebe
   const e=f==1?hypot(x/.52,(z-.22)/.66):hypot(x/.64,(z-.03)/1.08),ryh=.035*abs(((x+.09*sin(z*3))*5.5%1+1)%1-.5);
   h=smin(h,(f==1?.12:.025)+.62*max(0,e-(f==1?.42:.62))+ryh,.05);
   h=max(h,(f==1?.17:.27)*(x>0?1:.6)*exp(-(((ax-1.1-.12*vl)/.2)**2))*exp(-((z/1.05)**4))*(.7+.7*n2(z*3,x>0?4:9))-.02);
  }
 }else if(f==3){
  const d=(obrys(x,z)-1)*(1+.25*vl)*1.05,am=(.15+.16*n2(x*1.4+9,z*1.4)+(x>0?.09:0));
  h=.035*exp(-max(0,d)*3)+am*exp(-(((d-.2)/.15)**2))-.11*max(0,d-.3)-.02;
 }else{
  const q=((ax/.97)**2.8+(abs(z)/1.45)**2.8)**(1/2.8)*(1+.16*vl),t=max(0,1-q);h=q<1?.21*(1-(1-t)**3):-(q-1)*.3;
  // otisky lopaty, jak hrobník hlínu udusal
  for(let i=0;i<9;i++){const px=(i%3-1)*.42+.1*sin(i*4),pz=(floor(i/3)-1)*.72+.12*cos(i*7),a=.5*sin(i*5),u=(x-px)*cos(a)+(z-pz)*sin(a),w=(z-pz)*cos(a)-(x-px)*sin(a),k=1-mez(.8,1,max(abs(u)/.17,abs(w)/.24));if(k>0)h+=(.15+.012*sin(i*3)+u*.05-h)*k*.85}
 }
 const k=max(0,min(1,(h+.05)*9))*(f==4?.5:1);
 h+=k*(.075*hrud(x*6.5,z*6.5,11)+.036*hrud(x*15+5,z*15,23)-.03+.05*(fb(x*5,z*5)-.5));
 if(jem)h+=k*(.016*hrud(x*34,z*34+9,37)+.006*n2(x*90,z*90,3));
 return h}
// ---------- síť ----------
class Sit{
 constructor(){this.P=[];this.C=[];this.A=[];this.I=[]}
 bod(x,y,z,c,vl=0,ka=0,ao=1){this.P.push(x,y,z);this.C.push(...c.map(q=>max(0,min(255,q*255|0))),255);this.A.push(vl*255|0,ka*255|0,max(0,min(255,ao*255|0)),0);return this.P.length/3-1}
 // hrudka nebo kamínek; menší mají méně stěn
 kus(x,y,z,r,c,vl,ka,ao=1,s=1){const g=new T.IcosahedronGeometry(1,r>.05?1:0),a=(r<.011?new T.OctahedronGeometry(1,0):g).attributes.position.array,mp=new Map,ry=s*9.1,q=.6+.35*hs(s,7),w=.8+.4*hs(s,9);
  for(let i=0;i<a.length;i+=3){const k=Math.round(a[i]*99)+','+Math.round(a[i+1]*99)+','+Math.round(a[i+2]*99);let id=mp.get(k);if(id==null){const f=(ka?.84:.55)+(ka?.32:.9)*n3(a[i]*1.6+s*3,a[i+1]*1.6+9,a[i+2]*1.6+s)+(r>.024&&!ka?.3*(n3(a[i]*4+s,a[i+1]*4,a[i+2]*4+3)-.5):0),X=a[i]*f*r*w,Z=a[i+2]*f*r;id=this.bod(x+X*cos(ry)+Z*sin(ry),y+a[i+1]*f*r*q,z+Z*cos(ry)-X*sin(ry),c,vl,ka,ao*(.72+.28*a[i+1]));mp.set(k,id)}this.I.push(id)}}
 hotovo(){const g=new T.BufferGeometry,P=this.P,n=P.length/3,N=new Float32Array(P.length),I=this.I;
  for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const q of[a,b,c]){N[q]+=x;N[q+1]+=y;N[q+2]+=z}}
  const O=new Int8Array(n*4);for(let i=0;i<n;i++){const l=hypot(N[i*3],N[i*3+1],N[i*3+2])||1;for(let j=0;j<3;j++)O[i*4+j]=Math.round(N[i*3+j]/l*127)}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new T.BufferAttribute(O,4,true));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(this.C),4,true));g.setAttribute('ae',new T.BufferAttribute(new Uint8Array(this.A),4,true));g.setIndex(new T.BufferAttribute(n<65536?new Uint16Array(I):new Uint32Array(I),1));return g}
}
const HUM=[.35,.33,.32],STR=[.43,.41,.39],JIL=[.53,.45,.37],SUCH=[.49,.46,.42],DNO=[.36,.35,.35],smes=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t),KAM=[[.46,.45,.45],[.54,.51,.47],[.4,.38,.37],[.58,.56,.55]];
const nah=s=>{let q=s*7919%2147483647;return()=>(q=q*16807%2147483647)/2147483647};
function sit(f,krok,drob){
 const m=new Sit,jem=false,X0=-1.75,Z0=-2,nx=Math.ceil(3.5/krok),nz=Math.ceil(4/krok),id=new Int32Array((nx+1)*(nz+1)).fill(-1),v=new Float32Array((nx+1)*(nz+1));
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)v[j*(nx+1)+i]=vyskaH(X0+i*krok,Z0+j*krok,f,jem);
 const uv=(i,j)=>{const k=j*(nx+1)+i;if(id[k]>=0)return id[k];const x=X0+i*krok,z=Z0+j*krok,h=v[k],o=max(1,Math.round(.06/krok)),s=(a,b)=>v[max(0,min(nz,j+b))*(nx+1)+max(0,min(nx,i+a))],du=(s(o,0)+s(-o,0)+s(0,o)+s(0,-o))/4-h;
  // vyvýšená místa oschnou, prohlubně zůstanou tmavé a vlhké
  const su=mez(-.01,.02,-du),c=smes(smes(f==4?HUM:STR,JIL,mez(.45,.75,fb(x*2.3+20,z*2.3))*.7),SUCH,su*(f==4?.3:.8));
  return id[k]=m.bod(x,h,z,c,(f==4?.45:f?.32:.12)+.35*mez(.0,.03,du),0,1-min(.6,max(0,du)*14))};
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;if(max(v[k],v[k+1],v[k+nx+1],v[k+nx+2])<-.015)continue;if(f==3){const x=X0+(i+.5)*krok,z=Z0+(j+.5)*krok;if(obrys(x,z)<1.03)continue}const a=uv(i,j),b=uv(i+1,j),c=uv(i,j+1),d=uv(i+1,j+1);m.I.push(a,c,b,b,c,d)}
 const R=nah(f*13+5);
 if(f==3){
  // stěna: od přepadlého okraje dolů, záběry rýče, vrstvy půdy, kamínky, na dně sesutá hlína
  const nu=jem?190:76,nv=jem?62:24,nd=jem?18:8,rad=[];
  const bod=(u,k)=>{const a=u/nu*2*PI,c=cos(a),s=sin(a),r0=1/((abs(c)/JA)**4+(abs(s)/JB)**4)**.25;
   if(k<3){const F=[1.1,1.05,1.0][k],x=c*r0*F,z=s*r0*F;return m.bod(x,max(-.03,vyskaH(x,z,3,jem))-(k?0:.02),z,STR,.3,0,.95)}
   const lx=c*r0,lz=s*r0,lip=max(-.03,vyskaH(lx,lz,3,jem));
   if(k<3+nv){const t=(k-2)/nv,y=lip*(1-min(1,t*7))-HL*t,per=a*1.2,zab=abs((per*5.2+.7*n2(per*2,floor(t*3.2)*4)+floor(t*3.2)*.37)%1-.5),
     nr=(fb(per*3,y*3+9)-.5)*.13+.05*hrud(per*7,y*7+30,51)+.022*hrud(per*17,y*17+30,63)+(jem?.009*hrud(per*40,y*40+60,71):0),
     d=-.03*sin(min(1,t*5)*PI)+.1*t*t+nr-.03*(1-zab*2)+.09*mez(.86,1,t),F=1-d,x=lx*F,z=lz*F;
    const vrs=y+.05*(fb(per*2,3)-.5)*2,st=mez(-.55,-.6,vrs)*mez(-.76,-.7,vrs)*mez(.32,.42,hrud(per*17,y*17+30,63));
    let co=vrs>-.24?HUM:smes(JIL,STR,mez(-.7,-1.1,vrs));if(vrs<=-.24&&vrs>-.29)co=SUCH;if(st>.4)co=KAM[floor(per*17)&3];
    return m.bod(x,y+.012*(n2(per*30,y*30)-.5),z,co,min(1,.12+.7*t),st>.4?.9:0,(1-.62*t)*(.8+min(.2,nr*2+.1)))}
   const t=(k-2-nv)/nd,F=.8*(1-t),x=lx*F,z=lz*F,y=-HL+.17*F**5+.09*hrud(x*5+3,z*5,81)+.04*hrud(x*13,z*13,83)+(jem?.016*hrud(x*31,z*31,85):0)-.03;return m.bod(x,y,z,DNO,.85,0,.4+.12*t)};
  for(let k=0;k<3+nv+nd;k++){const l=[];for(let u=0;u<nu;u++)l.push(bod(u,k));l.push(l[0]);rad.push(l)}
  // šev se nesmí rozejít: poslední sloupec sdílí body s prvním
  for(let k=0;k<rad.length-1;k++)for(let u=0;u<nu;u++){const a=rad[k][u],b=rad[k][u+1],c=rad[k+1][u],d=rad[k+1][u+1];m.I.push(a,b,c,b,d,c)}
  for(let i=0;i<(jem?46:16);i++){const a=R()*2*PI,y=-.1-R()*1.05,c=cos(a),s=sin(a),r0=1/((abs(c)/JA)**4+(abs(s)/JB)**4)**.25*(.97-.08*(-y/HL)**2);m.kus(c*r0,y,s*r0,.018+.06*R()**2.4,KAM[i&3],.3,1,.75+.4*y,i+1)}
  for(let i=0;i<drob*.3;i++){const a=R()*2*PI,q=sqrt(R())*.8;m.kus(cos(a)*JA*q,-HL+.06+.12*q**4,sin(a)*JB*q,.008+.05*R()**4,DNO,.7,0,.5,i+90)}
 }
 // volné drobky na hlíně a rozházené kolem po dlažbě
 for(let i=0,n=0;n<drob&&i<drob*6;i++){const x=X0*1.05+R()*3.7,z=Z0+R()*4,h=vyskaH(x,z,f,jem);if(f==3&&obrys(x,z)<1.04)continue;const ven=h<0;if(ven&&R()>.4*exp(-max(0,(f==4||f==3?obrys(x*.92,z*.96):hypot(x/.85,z/1.35))-1)*3.6))continue;n++;const ka=R()<.09,r=(ka?.012:.0055)+(ven?.034:.05)*R()**(ka?3:5.5);m.kus(x,max(0,h)+r*.3,z,r,ka?KAM[n&3]:smes(STR,SUCH,R()),.1+.3*R(),ka?1:0,1,n+400)}
 return m.hotovo()}
// ---------- výbava ----------
function kriz(k){
 const D=['#6b5138','#5c452f','#74583c'];k.mat('drevo');
 // dvě fošny s prasklinami, na spoji provaz a hřeby
 k.q(D[0],[-.012,.74,0],[.062,.82,.03],[0,0,.055],0,0,.94);k.q(D[1],[.055,.7,.004],[.016,.76,.027],[0,.04,.075]);
 k.q(D[2],[-.01,1.07,.048],[.43,.058,.024],[0,.03,-.05]);k.q(D[1],[.05,1.0,.05],[.36,.013,.02],[0,.03,-.062]);
 for(const[x,y,a]of[[-.43,1.1,.3],[.42,1.04,-.4],[-.07,1.58,1.4],[.03,1.56,1.7]])k.c('#3a2a1c',.001,.016,.12,[x,y,.03],[0,0,a],0,0,4);
 for(let i=0;i<5;i++)k.mat('latka').h('#8a7350',[[-.1+i*.018,1.16-i*.006,.03],[-.01+i*.01,1.08,.09],[.09-i*.012,.98+i*.012,.035],[0,1.05,-.05],[-.1+i*.018,1.16-i*.006,.03]],.0085,.0085,0,0,12,4);
 k.h('#8a7350',[[.06,1.0,.085],[.1,.9,.1],[.085,.78,.07]],.008,.004,0,0,6,4);
 k.mat('kov');for(const[x,y]of[[-.33,1.095],[-.29,1.06],[.31,1.055],[.35,1.02],[-.02,.52]]){k.c('#6a4634',.013,.011,.008,[x,y,.077],[PI/2,0,0],1,0,8)}
 k.mat('kov').h('#6e6258',[[.3,1.03,.08],[.31,.92,.1],[.28,.82,.09]],.004,.004,1,0,6,3);k.t('#7a6a4c',.03,.006,[.28,.79,.09],[0,.4,0],6.283,1,0,12);
 k.mat('kost');leb(k,-.33,.1,.24,.62,.5,'#b9a98c');zaklad(k)}
function deska(k){
 const c='#8b8985',t='#6d6a68';k.mat('kamen');
 const ob=[[-.44,0],[.44,0],[.45,.8],[.37,1.02],[.2,1.18],[0,1.24],[-.17,1.19],[-.3,1.1],[-.33,1.03],[-.41,.98],[-.45,.8]];
 k.e(c,ob,.17,[0,.05,-.085],[-.06,0,-.035]);k.e(t,ob.map(([x,y])=>[x*.82,.13+y*.8]),.022,[0,.05,.082],[-.06,0,-.035]);
 // reliéf: lebka s křídly, pod ní tři vytesané řádky
 leb(k,.0,.86,.125,.82,0,'#a8a59e');for(const s of[-1,1])for(let i=0;i<5;i++)k.h('#9b9892',[[s*.09,.9-i*.012,.1],[s*(.2+.02*i),.97-i*.034,.112],[s*(.31-.012*i),.93-i*.062,.1]],.017,.006,0,0,7,4);
 for(let i=0;i<3;i++)for(let j=0;j<9-i*2;j++){const x=(j-(8-i*2)/2)*.062;k.q('#4b4947',[x+.02,.6-i*.12,.108-.006*i],[.017+.006*((j*7+i)%3),.004,.004],[0,0,(j*5+i)%4*.7]);k.q('#4b4947',[x+.02,.6-i*.12,.108-.006*i],[.004,.026,.004],[0,0,((j*3+i)%3-1)*.3])}
 // prasklina, odražený roh u paty, mech ve spárách
 k.h('#2b2928',[[.45,.72,.1],[.31,.66,.112],[.25,.52,.112],[.12,.45,.112],[.07,.3,.11]],.007,.003,0,0,14,3);
 for(const[x,z,r]of[[.55,.3,.09],[.63,.16,.055],[-.5,.22,.045],[.4,.36,.04]])k.r(c,[x,r*.5,z],[r,r*.7,r*.9],[r*40,r*70,0],0,0,2,.3);
 k.mat('rostl');for(let i=0;i<34;i++){const x=-.45+.027*i;k.b(['#4c5a30','#5d6a38','#3c4a2a'][i%3],[x,.07+.02*sin(i*5),.09+.018*cos(i*3)],[.03,.022+.012*sin(i*9)**2,.028],0,0,0,2)}
 for(let i=0;i<16;i++)k.b(['#4c5a30','#5d6a38'][i%2],[-.43+.03*sin(i*4),.2+i*.045,.06+.03*cos(i*7)],[.016,.03,.022],0,0,0,2);zaklad(k)}
// společná pata: placák se svíčkami, tráva
function zaklad(k){k.mat('kamen').r('#77736e',[.56,.035,.33],[.2,.045,.15],[0,.6,0],0,0,2,.2);svicka(k,.5,.075,.34,.2,.04);svicka(k,.6,.075,.28,.13,.036);svicka(k,.62,.075,.39,.09,.04);
 trs(k,-.6,.05,.12,.9);trs(k,.2,.04,.2,.7);trs(k,-.25,.04,.16,.6)}
// označené místo: kolíky s provazem, na jednom lucerna; ve předu je provaz otevřený
const KOL=[[-1.2,-1.62],[1.2,-1.62],[1.2,1.5],[-1.2,1.5]];
function koly(k){KOL.forEach(([x,z],i)=>{const n=[.05,-.07,.06,-.04][i],v=i==1?1.45:1;k.mat('drevo').c('#8a6a44',.045,.03,v,[x+n*.5,v/2-.06,z],[0,i,n],0,0,6);k.b('#c9b48c',[x+n,v-.07,z],[.05,.03,.05],0,0,0,3);k.mat('latka');for(let j=0;j<3;j++)k.t('#d8cdb0',.055,.013,[x+n*.8,.68+j*.03,z],[PI/2,0,0],6.283,0,0,8)});
 for(const[a,b]of[[0,1],[1,2],[3,0]]){const[x,z]=KOL[a],[u,w]=KOL[b];k.h('#e6dcc0',[[x,.7,z],[(x*2+u)/3,.6,(z*2+w)/3],[(x+u*2)/3,.59,(z+w*2)/3],[u,.7,w]],.02,.02,0,.12,9,4);for(const t of[.3,.62]){const X=x+(u-x)*t,Z=z+(w-z)*t;k.e('#c8bca0',[[-.05,0],[.05,0],[.03,-.24],[0,-.16],[-.04,-.26]],.008,[X,.61,Z],[0,abs(u-x)>.1?0:PI/2,0])}}
 // lucerna na vyšším kolíku
 const[x,z]=KOL[1];k.mat('kov').h('#3a3a40',[[x-.03,1.38,z],[x-.2,1.42,z+.05],[x-.27,1.3,z+.08]],.016,.012,.8,0,6,4);k.q('#3a3a40',[x-.27,1.24,z+.08],[.08,.02,.08],0,.8);k.q('#3a3a40',[x-.27,.98,z+.08],[.08,.02,.08],0,.8);for(const a of[-1,1])for(const b of[-1,1])k.c('#3a3a40',.008,.008,.25,[x-.27+a*.065,1.11,z+.08+b*.065],0,.8,0,3);k.b('#ffc46a',[x-.27,1.1,z+.08],[.045,.09,.045],0,0,1,4)}
// bílý kříž z vápna, vystupuje jen tolik, aby neležel v hlíně
function vapno(k){k.mat('kamen');for(const s of[-1,1])for(let i=0;i<13;i++){const t=(i-6)/6,w=.12+.05*hs(i,s+4);k.r(i%3?'#e9e4d6':'#d6cfbd',[t*.62+.05*(hs(i,s+9)-.5),.17+.02*hs(i,3),s*t*.98+.05*(hs(i,s+2)-.5)],[w,.035,.13],[0,i*1.7,0],0,.22,2,.25)}}
// v jámě: kořeny ze stěn, prolomená rakev, kosti
function vnitrek(k){
 for(let i=0;i<17;i++){const a=i*2.399+.3,c=cos(a),s=sin(a),r=1/((abs(c)/JA)**4+(abs(s)/JB)**4)**.25,y=-.07-.3*((i*37%17)/17),l=.12+.26*((i*11%17)/17),w=.006+.011*((i*5%7)/7);
  k.mat('drevo').h(i%3?'#6a5038':'#8a6c4c',[[c*r*1.02,y,s*r*1.02],[c*(r-.09),y-.02,s*(r-.09)],[c*(r-.13)+.05*sin(i*3),y-l*.55,s*(r-.13)+.05*cos(i*5)],[c*(r-.1)+.09*sin(i*7),y-l,s*(r-.1)+.05*sin(i*4)]],w,.0015,0,0,11,4);
  if(i%2)k.h('#7d6144',[[c*(r-.1),y-.05,s*(r-.1)],[c*(r-.17),y-.1-l*.2,s*(r-.17)+.06],[c*(r-.18)+.05,y-.1-l*.5,s*(r-.18)+.09]],w*.5,.001,0,0,7,3)}
 k.mat('drevo');const y=-HL+.1;
 for(const s of[-1,1])k.q('#5a4028',[s*.42,y+.09,0],[.022,.15,.98],[.02*s,s*.02,s*.12]);
 for(const[x,z,a,b,l]of[[-.24,.5,.1,.12,.42],[-.05,.62,-.16,-.1,.3],[.2,.48,.05,.25,.47],[.16,-.55,-.12,-.3,.4],[-.2,-.6,.22,.08,.33]])k.q(['#684a2f','#553b25','#745437'][(l*50|0)%3],[x,y+.16+a*.2,z],[.088,.013,l],[a,b,.12*sin(l*40)]);
 for(let i=0;i<7;i++)k.c('#8b6a45',.001,.018,.16,[-.25+i*.08,y+.17,.06+.05*sin(i*4)],[PI/2-.2,.5*sin(i*3),0],0,0,4);
 k.mat('kov');for(const z of[-.7,.72])for(const s of[-1,1])k.t('#6b5a44',.05,.009,[s*.47,y+.12,z],[0,PI/2,0],PI,1,0,9);
 k.mat('kost');leb(k,.08,y+.13,-.12,1.05,.5,'#c4b698');for(const[a,b]of[[[-.2,y+.1,-.3],[.14,y+.14,-.42]],[[.22,y+.11,.08],[.3,y+.12,.42]],[[-.28,y+.12,.05],[-.1,y+.17,.3]]])kostD(k,a,b,.028);
 for(let i=0;i<5;i++)for(const s of[-1,1])k.h('#b8a98a',[[0,y+.09,.02+i*.055],[s*.09,y+.17,.02+i*.055],[s*.13,y+.09,.03+i*.055]],.011,.006,0,0,7,4)}
const VOL=['kus0','kus1','kus2','kamen'];
export function modelyHrobu(sc,d,hrub){
 U.uHl.value=hlinaTex(512);
 for(const f of[0,1,2,3,4])d['hl'+f]=new Dil(sc,sit(f,hrub?.08:.056,hrub?70:150),10,{hlina:1});
 for(const[n,f]of[['hrKriz',kriz],['hrDeska',deska],['hrVnitr',vnitrek],['hrKoly',koly],['hrX',vapno]]){const k=new Kus({v:0});f(k);d[n]=new Dil(sc,k.hotovo(),10)}
 VOL.forEach((n,i)=>{const m=new Sit;m.kus(0,0,0,1,i==3?KAM[1]:[STR,HUM,SUCH][i],.25,i==3?1:0,1,i*7+3);d[n]=new Dil(sc,m.hotovo(),i==3?30:60,{hlina:1})});
}
// ---------- kreslení ----------
// náhrobek podle místa, ať je na stejném hrobě pořád stejný
function nahrobek(S,x,z,sv,b){const v=abs(Math.round(x*3+z*7))%3;if(v==0){S.d.nahrob.dej(x,0,z+HLAVA,1,0,0,0)}else S.d[v==1?'hrKriz':'hrDeska'].dej(x,0,z+HLAVA+.06,v==1?1.06:1.1,0,v==1?.06:-.04,0);if(b>0){
 // Lucerna má teplé jádro a tlumený odraz na kameni.
 const jas=b*(.93+.07*Math.sin(U.uCas.value*3.1+x+z));
 sv.dej(x+(v?.58:0),z+HLAVA+.5,3.3,'#ffac55',.85*jas,.48)
}}
// označené místo svítí lucernou, hotový a vlastní hrob mají náhrobek
const misto=(S,x,z,sv,b)=>{S.d.hrKoly.dej(x,0,z);sv.dej(x+.93,z-1.5,4.6,'#ffb45a',1.05*b,1.1);sv.dej(x,z,2.6,'#fff0d0',.5*b,.4)};
export function kresliHrob(C,S,q,sv,b){const h=q.prazdny||q.vlastni;S.d['hl'+(q.kop>0?min(2,q.kop):h?0:4)].dej(q.x,0,q.z);if(h)nahrobek(S,q.x,q.z,sv,q.prazdny?.45*b:b);else{misto(S,q.x,q.z,sv,b);if(!q.kop)S.d.hrX.dej(q.x,0,q.z)}}
export function kresliJamu(C,S,j,sv){S.d.hl3.dej(j.x,0,j.z);S.d.hrVnitr.dej(j.x,0,j.z);if(j.hrob)nahrobek(S,j.x,j.z,sv,.7);else misto(S,j.x,j.z,sv,.8)}
// ---------- odhozená hlína ----------
export function hazej(G,x,z,n,o={}){for(let i=0;i<n;i++){const a=o.a==null?Math.random()*2*PI:o.a+(Math.random()-.5)*(o.ro??1.6),v=(o.v||3)*(.35+Math.random()),r=.012+.06*Math.random()**2.6;G.hrudy.push({x:x+(Math.random()-.5)*(o.s||.5),y:o.y??.25,z:z+(Math.random()-.5)*(o.s||.5),vx:sin(a)*v,vz:cos(a)*v,vy:(o.vy||4)*(.45+Math.random()*.8),r,u:Math.random()*6,w:(Math.random()-.5)*16,m:Math.random()<.1?3:Math.random()*3|0,t:9+Math.random()*5})}if(G.hrudy.length>130)G.hrudy.splice(0,G.hrudy.length-130)}
export function krokHlina(G,dt){for(const b of G.hrudy){b.t-=dt;if(b.lezi)continue;b.vy-=17*dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;b.u+=b.w*dt;const dno=G.jamy.some(j=>obrys(b.x-j.x,b.z-j.z)<.93)?-HL+.12:b.r*.4;if(b.y<dno){b.y=dno;if(b.vy>-1.1){b.lezi=1;continue}b.vy*=-.24;b.vx*=.5;b.vz*=.5;b.w*=.5}}G.hrudy=G.hrudy.filter(b=>b.t>0)}
export function kresliHlinu(C,S,na){for(const b of C.G.hrudy)if(na(b.x,b.z,1))S.d[VOL[b.m]].dej(b.x,b.y,b.z,b.r*min(1,b.t),b.u,b.u*1.7,b.u*.6)}
