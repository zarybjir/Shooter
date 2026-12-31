// Hrobník: vlastní model hrdiny. Těžký kabát až pod kolena, plášť s hlínou v lemu, široký klobouk, který drží tvář ve stínu, rudý šátek přes bradu,
// lano se zvonkem přes rameno, lucerna u pasu. Díly přepisují D.hrob, zbraně zůstávají v zbrojnice.js. Počátky jsou v kloubech, končetiny míří po -Y, dopředu je +Z.
const{sin,cos,PI,abs,min,max,exp,floor}=Math;let sem=77;const R=()=>(sem=(sem*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v,cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const KAB='#4a4038',KAT='#352c27',KAL='#5d5044',PLA='#38322f',PLS='#4b443f',KUZ='#3d2a1e',KUT='#251a14',KUS='#6b4a33',RUD='#7d141c',RUT='#560c13',KOV='#5b5e64',MOS='#9a7440',PLE='#a08466',PLT='#7c6048',VOS='#4a423c',VOT='#2b2522',OBV='#b8ab92',KOS='#d9ccb0',HLI='#4d3b2c',LAN='#a89268';
// hodnota z tabulky [y, …] mezi řádky
const tab=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1],t=cl((y-a[0])/(b[0]-a[0]),0,1),q=t*t*(3-2*t);return a.map((x,k)=>x+(b[k]-x)*q)};
// ostré záhyby látky: hřebeny a měkká údolí, řasí se od stažených míst
const zah=(a,v,n,s=0)=>{const q=sin(a*n+s+1.7*sin(v*2.3+s))*.5+.5;return q**1.8-.35+.32*sin(a*(n*.53)+s*2.1+v*3.1)};
// ---------- trup ----------
const TR=[[-.16,.178,.15],[-.05,.158,.132],[.03,.152,.126],[.14,.174,.138],[.26,.2,.146],[.35,.212,.138],[.41,.176,.118],[.46,.108,.09],[.5,.082,.08]];
// bod na povrchu kabátu: a úhel (0 = dopředu), y výška, o odsazení
const tel=(a,y,o=0)=>{const[,w,d]=tab(TR,y),s=sin(a),c=cos(a),e=1.18,x=Math.sign(s)*abs(s)**(1/e)*(w+o),z=Math.sign(c)*abs(c)**(1/e)*(d+o)*(c<0?1.02:1);return[x,y,z-.004]};
const telZ=(a,y,o=0)=>{const sev=hl(.28,.02,y)*(1-hl(-.02,-.16,y)*.3);return tel(a,y,o+.0085*zah(a,y*7,9,1.3)*sev+.006*zah(a+y*2.2,y*3,5,.4)*(1-sev))};
// řemen nebo lano po povrchu mezi body [a,y]
const poTele=(k,c,b,r,o,m='kuze',ploch=0)=>{k.mat(m);const n=26,P=[];for(let i=0;i<=n;i++){const t=i/n*(b.length-1),q=min(b.length-2,t|0),u=t-q,A=b[q],B=b[q+1];P.push(tel(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,o))}if(!ploch){k.h(c,P,r,r,0,0,n,6);return P}
 k.pl(c,(u,v)=>{const t=u*n,q=min(n-1,t|0),f=t-q,p=P[q],w=P[q+1],y=(v-.5)*2*r,b=1-(2*v-1)**4;return[p[0]+(w[0]-p[0])*f+Math.sign(p[0])*.004*b,p[1]+(w[1]-p[1])*f+y,p[2]+(w[2]-p[2])*f+(p[2]>0?1:-1)*.007*b]},n,4);return P};
// tři prameny, na lehkém modelu stačí dva
const provaz=(k,c,P,r,z=9)=>{const l0=k.lt;k.lt='platno';k.mat('latka');const n=P.length-1,m=k.hu>.8?3:2;for(let q=0;q<m;q++)k.h(c,P.map((p,i)=>{const a=i/n*z*2*PI+q*2.094;return[p[0]+cos(a)*r*.55,p[1]+sin(a)*r*.55,p[2]+cos(a+1)*r*.3]}),r*.62,r*.62,0,0,Math.round(Math.max(14,n*(k.hu>.8?3:1.4))),4);k.lt=l0};
const zvonek=(k,x,y,z,s=1,rx=0)=>{k.mat('kov');k.o('#c09a58',[[.004,.0],[.012,-.002],[.017,-.014],[.019,-.032],[.026,-.046],[.029,-.05],[.026,-.052]].map(([a,b])=>[a*s,b*s]),[x,y,z],[rx,0,0],1,.95,0,18);k.t('#8a6c3c',.008*s,.0022*s,[x,y+.006*s,z],0,6.283,.9,0,10);k.b('#3a3026',[x,y-.05*s,z],[.007*s,.008*s,.007*s],0,.8,0,3)};
const knof=(k,p,r=.0095)=>{k.mat('kov');k.c(MOS,r,r*1.08,.005,p,[PI/2,0,0],.92,0,9);k.t('#c79a55',r*.72,.0011,[p[0],p[1],p[2]+.0028],0,6.283,.92,0,10)};
const steh=(k,a,b,n,c='#8d7d66')=>{k.mat('latka');for(let i=0;i<n;i++){const t=(i+.3)/n,u=(i+.75)/n,f=q=>a.map((x,m)=>x+(b[m]-x)*q);k.h(c,[f(t),f(u)],.0016,.0016,0,0,2,3)}};
const svicka=(k,x,y,z,h,s=1)=>{k.mat('kost');k.c('#d8caa8',.0125*s,.0135*s,h,[x,y,z],0,0,.03,10);for(let i=0;i<4;i++){const a=i*1.7+x*40;k.h('#e4d8ba',[[x+cos(a)*.0125*s,y+h*.45,z+sin(a)*.0125*s],[x+cos(a)*.0145*s,y+h*(.2-.1*(i%3)),z+sin(a)*.0145*s]],.0035*s,.005*s,0,.03,3,4)}k.c('#17110d',.0014,.0018,.012,[x,y+h*.5+.005,z],[.2,0,.15],0,0,4)};
// ---------- klobouk ----------
// Krempa je prosezená, vpředu stažená přes oči a vzadu zvednutá; na okraji má natržení.
const krem=(u,v,o=0)=>{const a=u*2*PI,r0=.104+.2*v*(1+.07*sin(a*2+.6)+.05*sin(a*3+2)),natr=v>.86?.02*max(0,sin(a*7+1.3))**9+.028*max(0,sin(a*3.5+.4))**24:0,r=r0-natr;return[sin(a)*r*1.05,-.006+(.046*sin(a)**2-.066*max(0,cos(a))**1.5+.022*max(0,-cos(a)))*v**1.7+.011*sin(a*5+.7)*v**2+.006*sin(a*11)*v**3+o,cos(a)*r*1.0+.006]};
function klob(k){k.lt='plst';k.mat('latka');const c='#2e2724',l='#4c423a';
 k.pl(c,(u,v)=>krem(u,v,.0045),64,9);k.pl('#1f1a18',(u,v)=>krem(1-u,v,-.0045),64,7);
 k.mat('latka').h(l,Array.from({length:65},(_,i)=>krem(i/64,1,0)),.0052,.0052,0,0,72,5);
 // hlava klobouku: promáčklá shora, pomačkaná po stranách
 k.pl(c,(u,v)=>{const a=u*2*PI,h=v*.2,q=tab([[0,.113],[.04,.115],[.09,.107],[.14,.1],[.175,.09],[.19,.066],[.196,.03],[.2,.002]],h),pr=hl(.13,.2,h),x=sin(a),z=cos(a),st=1-.13*hl(.05,.16,h)*max(0,sin(a*1+PI/2))**6;return[x*q[1]*(1-.1*pr)*1.0+.006*sin(h*40+a*2)*hl(.02,.08,h),h-.05*pr*exp(-((x*q[1]/.034)**2))+.008*sin(a*3+1)*pr,z*q[1]*1.1*st-.018*hl(.05,.2,h)+.004*sin(a*5+h*30)]},40,18);
 k.mat('latka');steh(k,[.07,.13,.087],[.104,.055,.055],5,'#a2917a');steh(k,[.074,.075,.098],[.104,.11,.046],4,'#a2917a');
 // stuha z provázku, hřebíky z rakví a vosk
 for(let q=0;q<3;q++)provaz(k,LAN,Array.from({length:25},(_,i)=>{const a=i/24*6.283;return[sin(a)*.119,.012+q*.0125+.004*sin(a*3+q),cos(a)*.127-.002]}),.0062,16);
 k.mat('kov');for(const[a,h,n]of[[.55,.07,.3],[.68,.074,.1],[.82,.07,-.12]]){const x=sin(a)*.126,z=cos(a)*.133;k.c('#7a6a58',.0022,.0014,.075,[x,.03,z],[-.1,a,n],.85,0,4);k.c('#8f8070',.0055,.005,.003,[x-sin(n)*.037,.03+.0375,z],[0,0,n],.85,0,7)}
 zvonek(k,-.112,.008,.072,.62,.1);k.mat('latka');k.h(LAN,[[-.108,.022,.066],[-.113,.016,.072],[-.112,.012,.072]],.0016,.0016,0,0,4,4)}
// ---------- hlava ----------
// Tvář starého muže: všechny vrásky, vaky a záhyby jsou posun povrchu, ne přidané tvary. Je nesouměrná, nos je zlomený.
const G2=(x,y,a,b)=>exp(-((x/a)**2+(y/b)**2)),sm3=(x,y,z)=>sin(x*61+y*17)*sin(y*53+z*23+1)*sin(z*67+x*29+2),nah=(x,y)=>sin(x*113+sin(y*91)*2)*sin(y*127+sin(x*83)*2);
// vzdálenost bodu od úsečky, pro rýhy
const rh=(x,y,ax,ay,bx,by,w)=>{const dx=bx-ax,dy=by-ay,t=cl(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1),d=Math.hypot(x-ax-dx*t,y-ay-dy*t);return exp(-((d/w)**2))*(1-.6*abs(2*t-1)**3)};
function tvar(u,v,out){const w0=2*u-1,a=Math.sign(w0)*abs(w0)**1.5*PI,y=-.014+.264*v,q=tab([[-.014,.024,.05,.03],[.004,.046,.076,.052],[.03,.0585,.0845,.07],[.06,.0655,.0835,.084],[.09,.0715,.0845,.093],[.12,.0755,.0855,.0985],[.15,.0775,.0875,.101],[.185,.0775,.086,.1],[.215,.067,.074,.089],[.238,.045,.05,.06],[.25,.004,.012,.012]],y),[,w,p,z]=q,s=sin(a),c=cos(a),x=s*w,ax=abs(x),sg=Math.sign(x)||1;
 let zz=c>0?c**.8*p:c*z,ry=0;if(c>-.05){const k=hl(-.05,.3,c),e=y-.0025*sg*hl(.01,.05,ax),nx=x-.0022*hl(.135,.1,y);let d=0;
  // kost: obočí sražené ke kořeni nosu, očnice, lícní kosti, propadlé tváře, čelist
  d+=.0155*G2(ax-.03,e-.1585+.12*(ax-.03),.024,.0085)+.006*G2(x,e-.158,.016,.012);d-=.0165*G2(ax-.0315,e-.1355,.0195,.0135)+.004*G2(ax-.017,e-.139,.008,.009);d+=.0115*G2(ax-.051,e-.109,.018,.0125);d-=.0165*G2(ax-.047,e-.066,.0155,.024);d+=.006*G2(ax-.043,e-.014,.02,.014);d-=.005*G2(ax-.066,e-.165,.016,.02);
  // nos: hřbet s hrbem, špička, křídla
  d+=.0165*G2(nx,y-.134,.0085,.018)+.0195*G2(nx-.001,y-.117,.0095,.0125)+.026*G2(nx,y-.0985,.0125,.0125)+.0085*G2(abs(nx)-.0135,y-.0935,.0062,.0065);d-=.006*G2(abs(nx)-.0215,y-.0935,.004,.008);d-=.0075*G2(nx,y-.0862,.013,.0032);
  // ústa a brada
  d+=.0085*G2(x,y-.0745,.024,.006)+.0075*G2(x,y-.0605,.02,.0052)-.0085*rh(x,y,-.022,.0665,.022,.0672,.0022)-.005*G2(ax-.0245,y-.066,.004,.005);d+=.013*G2(x,y-.031,.019,.0125)-.0055*G2(x,y-.049,.022,.0045);
  // rýhy: od nosu k ústům, vaky pod očima, vějířky, čelo, svislé vrásky mezi obočím, koutky
  const R1=(...q)=>{const h=rh(ax,e,...q);ry=Math.max(ry,h*(q[5]||1));return h};
  d-=.0062*R1(.0195,.0935,.0345,.054,.0028)-.0042*rh(ax,e,.0245,.097,.041,.058,.006);d+=.0052*G2(ax-.0315,e-.1215,.0145,.0052);d-=.0038*R1(.0165,.1245,.031,.1165,.0019)+.0038*R1(.031,.1165,.047,.122,.0019);d-=.0022*R1(.02,.1155,.034,.1085,.0016);d-=.002*R1(.036,.1085,.05,.104,.0015);
  for(const[b,f]of[[.143,.151],[.137,.136],[.131,.121]])d-=.0024*R1(.0475,b,.0655,f,.0015);for(let i=0;i<4;i++){const yy=.176+i*.0088+.0022*sin(x*70+i*2)+.0016*sin(x*150+i);d-=.0021*exp(-(((y-yy)/.0016)**2))*hl(.062,.03,ax);ry=Math.max(ry,.7*exp(-(((y-yy)/.0016)**2))*hl(.062,.03,ax))}
  d-=.0042*R1(.0062,.1475,.0075,.1705,.0019);d-=.003*R1(.0245,.0655,.0315,.0455,.002);d-=.0018*R1(.052,.098,.056,.062,.0022)+.0016*R1(.06,.1,.064,.066,.002);
  // jizva přes líc a drobná nerovnost pleti
  d-=.0026*rh(x,y,.0385,.171,.0445,.082,.0016)*(abs(y-.137)<.013?0:1);d+=.00085*nah(x*1.0,y)+.0011*sm3(x,y,zz);zz+=d*k}
 if(out){out[0]=ry;out[1]=c}return[x*(1+.02*sm3(x+.1,y,zz)),y,zz-.002]}
// odstín pleti po bodech: zarudlý nos a líce, tmavé očnice, strniště, špína v rýhách, stařecké skvrny
const mix3=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),O2=[0,0],plet=(u,v,p)=>{tvar(u,v,O2);const[x,y]=p,ax=abs(x);let c=[.60,.475,.375];c=mix3(c,[.66,.40,.32],.6*G2(x,y-.1,.017,.02)+.42*G2(ax-.047,y-.103,.02,.017)+.35*G2(ax-.08,y-.12,.02,.03));c=mix3(c,[.36,.25,.225],.5*G2(ax-.031,y-.137,.0195,.0135)+.35*G2(ax-.031,y-.118,.016,.006));c=mix3(c,[.33,.285,.25],.55*hl(.1,.06,y)*hl(.0,.03,ax+hl(.08,.05,y)*.03));c=mix3(c,[.50,.30,.26],.7*G2(x,y-.0665,.02,.0085));const sk=hl(.35,.75,nah(x*.55+.3,y*.5)*.5+.5);c=mix3(c,[.42,.29,.2],sk*.3);c=mix3(c,[.24,.16,.125],O2[0]*.62);c=mix3(c,[.27,.21,.16],.35*hl(.55,.85,nah(x*.24+2,y*.22+1)*.5+.5));c=mix3(c,[.74,.58,.5],.55*rh(x,y,.0385,.171,.0445,.082,.0016)*(abs(y-.137)<.013?0:1));return c};plet.bod=1;
// bod tváře nad místem x, y (obrácené tvar)
const naTvari=(x,y)=>{const w=tab([[-.014,.024],[.004,.046],[.03,.0585],[.06,.0655],[.09,.0715],[.12,.0755],[.15,.0775],[.185,.0775],[.215,.067]],y)[1],a=Math.asin(cl(x/w,-.98,.98));return[.5+.5*Math.sign(a)*(abs(a)/PI)**(1/1.5),(y+.014)/.264]};
// Oko: koule zapuštěná v očnici, víčka jsou jedna plocha s tváří. u jde kolem štěrbiny, v od okraje víčka ven; horní víčko kryje vršek duhovky.
const OKO={R:.0118,sx:.8,Z:.0672,w:.0128,h:.0031,d:.0040};
function oci_(k){for(const s of[-1,1]){const{R:Rr,sx,w,h,d}=OKO,X=s*.0312,Y=.1352+(s>0?.0009:-.0005),Z=OKO.Z,ko=(x,y,q)=>Z+Math.sqrt(Math.max(0,q*q-(x*sx)**2-y*y));
 const kul=(u,v)=>{const x=(u-.5)*2*w*1.12,y=(v-.5)*.022;return[X+x,Y-y,ko(x,y,Rr)]},po=[s*.0004,-.0004];
 const bar=(u,v,p)=>{const x=p[0]-X-po[0],y=p[1]-Y-po[1],q=Math.hypot(x,y)/.0056,a=Math.atan2(y,x),st=.42+.58*hl(h+.0004,-.0015,p[1]-Y);if(q<.4)return[.018,.015,.013];if(q<1)return(q>.88?[.10,.09,.08]:mix3([.33,.35,.32],[.44,.37,.25],hl(.75,.45,q)).map(c=>c*(.78+.3*sin(a*17)*sin(a*7+1)))).map(c=>c*st);return mix3([.50,.445,.385],[.46,.25,.2],hl(.55,1,abs(p[0]-X)/w)*.65).map(c=>c*st)};bar.bod=1;k.znak=0;k.mat('kost');k.pl(bar,kul,30,22);
 k.b('#cfc8ba',[X-.0017,Y+.0012,ko(-.0017,.0012,Rr)+.0002],[.0007,.0006,.0003],0,0,.4,2);
 k.znak=9;k.mat('kuze');
 const vic=(u,v0)=>{const v=v0**1.5,a=u*2*PI,ca=cos(a),sa=sin(a),ya=sa>0?h*sa**.8*(1-.18*ca*s):-d*abs(sa)**1.1*(1+.15*ca*s),xi=w*ca,yi=ya-.0012*hl(.4,1,ca*s),xo=.0265*ca,yo=sa>0?.0135*sa:.0175*sa,x=xi+(xo-xi)*v,y=yi+(yo-yi)*v,t=.0001+.0016*hl(0,.05,v),zl=ko(x,y,Rr+t),[tu,tv]=naTvari(X+x,Y+y),zf=tvar(tu,tv)[2],e=.0016,m=(zl-zf)/e,z=zf+e*(m>12?m:Math.log(1+Math.exp(m)))*(1-hl(.72,1,v)),kr=sa>0?.0014*exp(-(((v-.36)/.075)**2))*sa:.0010*exp(-(((v-.42)/.09)**2))*-sa;return[X+x,Y+y,z-kr+.0007-.0014*hl(.8,1,v)]};
 const q=(u,v,p)=>{const[tu,tv]=naTvari(p[0],p[1]);return mix3(plet(tu,tv,p),[.40,.235,.20],.7*(1-hl(.05,.3,v**1.5)))};q.bod=1;k.pl(q,(u,v)=>vic(1-u,v),44,15);
 if(k.vl){k.znak=0;k.mat('srst');for(let i=0;i<20;i++){const u=.03+.44*i/19,p=vic(u,.12),ca=cos(u*2*PI);k.vl(VOT,[p,[p[0]+ca*.002,p[1]-.0009,p[2]+.0028],[p[0]+ca*.0036,p[1]-.0002,p[2]+.0046]],.0007,.0003,2)}k.mat('kuze');k.znak=9}}}
function vousy(k){
 // vous: tmavý základ a přes něj husté tenké prameny, u brady prošedivělé
 k.mat('srst');k.pl('#1d1815',(u,v)=>{const t=2*u-1,a=t*1.3,l=.05+.075*(1-t*t);return[sin(a)*(.07-.014*v)*(1-.35*v*v),.074+.02*abs(t)**1.6-l*v,.012+cos(a)*(.071+.006*sin(v*2))-.012*v*v]},20,8);
 for(const s of[-1,1])for(let i=0;i<9;i++){const t=i/8;k.h(i%5==2?'#6d6358':i%2?VOT:VOS,[[s*(.002+.009*t),.0865-.0035*t,.108-.002*t],[s*(.018+.016*t),.081-.004*t,.1045-.006*t],[s*(.034+.018*t),.06-.02*t+j(.008),.088-.012*t]],.0058,.0022,0,0,4,4)}
 for(let r=0;r<4;r++)for(let i=0;i<17;i++){const t=(i/16-.5)*2+j(.05),a=t*1.28,rr=.068+.004*r,y0=.07+.02*abs(t)**1.5-.013*r,d=.05+.062*(1-t*t)+j(.03),x=sin(a)*rr;k.h((i*3+r)%11==0?'#6d6358':(i+r)%3==0?VOS:VOT,[[x,y0,.014+cos(a)*(.07+.003*r)],[x*1.02+j(.01),y0-d*.5,.018+cos(a)*(.073+.003*r)+.004],[x*.62+j(.016),y0-d,.012+cos(a)*.07+j(.014)]],.0085,.0022,0,0,4,4)}
 // vlasy pod kloboukem do týla
 k.pl('#1d1815',(u,v)=>{const a=1.3+u*3.68,q=.084+.012*v;return[sin(a)*q,.2-.16*v,cos(a)*q*1.04-.002]},20,5);for(let r=0;r<2;r++)for(let i=0;i<20;i++){const a=1.3+i/19*3.68+j(.05),l=.16+.035*r+j(.06),q=.0885+.006*r;k.h(i%7==0?'#7d7266':i%3?VOT:VOS,[[sin(a)*q*.96,.205,cos(a)*q*1.02],[sin(a+j(.06))*q*1.07,.12,cos(a)*q*1.1],[sin(a+j(.12))*q*1.04,.2-l,cos(a)*q*1.02-.006+j(.01)]],.0125,.0028,0,0,4,4)}}
// jednotlivé vlasy: vyrůstají z tváře, padají dolů a stáčejí se do pramenů
function chlupy(k){const hi=k.hu>.8,hu=hi?k.hu*1.75:k.hu,w=hi?.00125:.0031,n=hi?5:4,vl=(p,d,l,o={})=>{const s=o.s??.5,q=(o.pr||0),a=[p[0]+d[0]*.012,p[1]+d[1]*.012,p[2]+d[2]*.012],b=[a[0]+d[0]*l*.28+j(.008),a[1]-l*(.35+.1*R())+d[1]*l*.2,a[2]+d[2]*l*.26+j(.008)],c=[b[0]*(1-s*.3)+q*.6+j(.01),b[1]-l*.55,b[2]+d[2]*l*.02+j(.014)];k.vl(R()<(o.sed??.16)?'#8f857a':R()<.45?VOS:VOT,[p,a,b,c],w*(.8+R()*.6),w*.35,n)};
 k.pl('#1a1512',(u,v)=>{const t=2*u-1,a=t*1.3,l=.04+.05*(1-t*t);return[sin(a)*(.069-.014*v)*(1-.35*v*v),.074+.02*abs(t)**1.6-l*v,.01+cos(a)*(.069+.006*sin(v*2))-.012*v*v]},20,8);k.pl('#1a1512',(u,v)=>{const a=1.3+u*3.68,q=.0835+.008*v;return[sin(a)*q*1.02,.235-.2*v,cos(a)*q*1.2-.004]},20,6);
 const N=Math.round(1700*hu);for(let i=0;i<N;i++){const t=j(2),u=.5+t*.21*(1+.12*abs(t)),v=.13+.2*R()+.1*abs(t)**2;const p=tvar(u,v);if(p[1]>.069&&abs(p[0])<.026&&p[1]<.082&&R()<.8)continue;const a=(2*u-1);vl([p[0],p[1],p[2]-.001],[sin(a*2.2)*.8,-.25,cos(a*2.2)*.9],.04+.06*(1-t*t)*(.6+.6*R()),{s:.75,sed:.12+.25*(1-abs(t)),pr:.006*sin(floor(t*9)*2.3)})}
 for(let i=0;i<Math.round(420*hu);i++){const q=R()<.5?-1:1,t=R(),x=.002+.04*t,p=[q*x,.0868-.011*t*t+j(.007),.1085-.012*t-.012*t*t];k.vl(R()<.2?'#8f857a':R()<.5?VOS:VOT,[p,[p[0]+q*.008,p[1]-.006,p[2]+.006],[p[0]+q*.019,p[1]-.02-.008*R(),p[2]-.001],[p[0]+q*(.024+j(.006)),p[1]-.036-.014*R(),p[2]-.01]],w,w*.35,n)}
 for(const q of[-1,1])for(let i=0;i<Math.round(210*hu);i++){const t=R(),x=.0085+t*.044,p=[q*x,.1535+.0085*t**.7-.006*t*t+j(.0075),.1035-.018*t*t+j(.002)];k.vl(R()<.3?'#8f857a':R()<.5?VOS:VOT,[p,[p[0]+q*.004+j(.003),p[1]+.0045+j(.003),p[2]+.006],[p[0]+q*(.012+j(.006)),p[1]+.004-.009*t+j(.006),p[2]+.004]],w*.85,w*.35,3)}
 for(let i=0;i<Math.round(1100*hu);i++){const a=1.32+R()*3.64,y=.235-R()*.13,q=.0865+.009*R(),l=.09+.15*R()**1.5,vn=.012*sin(a*9+2)+j(.01);k.vl(R()<.13?'#8f857a':R()<.5?VOS:VOT,[[sin(a)*q,y,cos(a)*q*1.2],[sin(a+j(.05))*q*1.05,y-l*.35,cos(a)*q*1.22],[sin(a+j(.12)+vn*3)*q*1.12,y-l*.75,cos(a)*q*1.2+vn*.4],[sin(a+j(.2)-vn*4)*q*1.06+j(.02),y-l,cos(a)*q*1.1-.006+j(.02)]],w*1.25,w*.4,n)}}
function hlava(k){k.mat('kuze');k.znak=9;k.c(PLT,.046,.056,.13,[0,-.01,-.012],[.12,0,0],0,0,14);for(const s of[-1,1])k.h(PLT,[[s*.044,.05,-.03],[s*.03,.0,.012],[s*.012,-.045,.04]],.009,.007,0,0,6,6);
 k.pl(k.vl?plet:PLE,(u,v)=>tvar(u,v),k.vl?84:58,k.vl?84:44);oci_(k);k.znak=9;k.mat('kuze');
 for(const s of[-1,1]){k.pl(PLT,(u,v)=>{const a=-1.2+u*4.4,r=.6+.4*v;return[s*(.0765+.012*v+.004*sin(a)),.125+.03*sin(a)*r+.002,-.014+.018*cos(a)*r]},11,4);k.b(PLT,[s*.08,.122,-.012],[.006,.021,.012],0,0,0,4);k.b('#33211a',[s*.0068-.002,.0905,.1085],[.0036,.0021,.004],0,0,0,3)}
 k.znak=0;
 k.mat('srst');if(k.vl)chlupy(k);else vousy(k);
 k.lt='platno';
 // rudý šátek: tři ovinutí přes bradu a krk
 k.mat('latka');for(const[y,r,h,c,n]of[[-.032,.112,.05,RUT,1],[.0,.104,.044,RUD,2.2],[.022,.094,.034,RUT,4]])k.pl(c,(u,v)=>{const a=u*2*PI,b=(v-.5)*2,q=r*(1+.05*(1-b*b))+.0055*sin(a*5+n*3+b*2)+.004*sin(a*13+n)+(b<-.6?.004:0);return[sin(a)*q*1.02,y+b*h*.5+.012*cos(a+n*.4)*-1+.006*sin(a*3+n),cos(a)*q*.98-.004]},48,7)}
// volný konec šátku za krkem, pohání ho pružina látky
function vlas(k){k.mat('latka');for(const[x,l,w,c,f]of[[.03,.62,.085,RUD,0],[-.035,.47,.07,RUT,2]])k.pl(c,(u,v)=>{const s=(u-.5)*2,V=v*(1-.1*max(0,sin(u*9+f))**4);return[x+s*w*(.55+.5*v)*.5+.03*sin(v*5+f),-.15-l*V,-.085-.09*sin(v*1.7)-.012*sin(s*4+v*7+f)-.03*v]},9,16)}
// ---------- trup a kabát ----------
function trup(k){k.mat('latka');k.pl(KAB,(u,v)=>telZ((u-.5)*2*PI,-.16+.63*v),64,26);
 // přední klopa přes hrudník, dvě řady knoflíků, prošitý okraj
 const kl=(u,v)=>{const y=.33-v*.49,a0=-.42-.1*v,a1=.62-.28*(1-v)**2;return telZ(a0+(a1-a0)*u,y,.0135+.004*sin(u*PI))};k.pl(KAL,kl,16,18);k.h(KAT,Array.from({length:15},(_,i)=>kl(1,i/14)),.0055,.0055,0,0,22,5);k.h(KAT,Array.from({length:15},(_,i)=>kl(0,i/14)),.005,.005,0,0,22,5);k.h(KAT,Array.from({length:12},(_,i)=>kl(i/11,1)),.0055,.0055,0,0,14,5);
 for(let i=0;i<5;i++)for(const u of[.17,.8]){const p=kl(u,.14+i*.185);knof(k,[p[0],p[1],p[2]+.004],.0105)}
 // široké límce klop
 k.mat('latka');for(const s of[-1,1]){const f=(u,v)=>{const y=.445-v*.24,a=s*(.12+.1*v+u*(.62-.36*v)*(1-v*.15));const p=tel(a,y,.022+.013*sin(u*PI)*(1-v)+.004*u);return p};k.pl(KAT,(u,v)=>f(s>0?u:1-u,v),9,10);k.h('#5a4c40',Array.from({length:12},(_,i)=>f(1,i/11)),.0034,.0034,0,0,14,4)}
 // stojací límec, vzadu vyšší
 for(const[o,c,q]of[[0,KAB,0],[-.009,KAT,1]])k.pl(c,(u0,v)=>{const u=q?1-u0:u0,a=.62+u*5.04,b=cos(a),r=.098+.034*v+o+.006*sin(a*4)*v;return[sin(a)*r*1.12,.425+(.1-.045*max(0,b)+.02*max(0,-b))*v,cos(a)*r*.98-.012-.012*v]},30,6);
 // lano přes rameno se zvonkem: pět závitů napříč hrudí
 for(let q=0;q<4;q++){const o=.03+.006*(q%2),d=q*.021,P=[];for(let i=0;i<=30;i++){const t=i/30*2*PI,s=sin(t),c=cos(t),y=.17+.2*(-s*.78+.0)-d+.03,a=t;P.push(tel(a,cl(y+.03*c,-.06,.42),o+.004*sin(i*2.1+q)))}provaz(k,q%2?LAN:'#8f7b56',P,.0105,20)}
 zvonek(k,.146,-.035,.118,1.15,.12);k.mat('latka').h(LAN,[[.13,.03,.13],[.142,.0,.13],[.146,-.028,.12]],.004,.003,0,0,6,5);
 // řemen s náboji a svíčkami opačným směrem
 poTele(k,KUZ,[[-2.6,.3],[-1.2,.33],[-.55,.27],[.05,.17],[.6,.07],[1.3,.0],[2.2,-.02]],.021,.02,'kuze',1);for(let i=0;i<6;i++){const p=tel(-.62+i*.17,.285-i*.034,.033);k.mat('kuze').t(KUT,.0145,.0035,[p[0],p[1]-.004,p[2]],[PI/2,0,0],6.283,0,0,10);k.mat('kov').c('#a97c3e',.0108,.0108,.05,[p[0],p[1]+.004,p[2]],[-.08,0,.06],.92,0,10);k.c('#7d2a1c',.0104,.0098,.012,[p[0]-.002,p[1]+.034,p[2]-.003],[-.08,0,.06],.1,0,10)}
 // záplata, stehy a hlína
 k.mat('latka').pl('#66574a',(u,v)=>telZ(-1.05-u*.5,.1-v*.12,.0075),6,6);const p1=telZ(-1.05,.1,.011),p2=telZ(-1.55,.1,.011),p3=telZ(-1.55,-.02,.011),p4=telZ(-1.05,-.02,.011);steh(k,p1,p2,6);steh(k,p2,p3,6);steh(k,p3,p4,6);steh(k,p4,p1,6)}
// ---------- plášť přes ramena ----------
function cape(k){k.mat('latka');
 // dvě vrstvy s hlubokým řasením; přes pravou ruku je kratší, aby nepřekážel zbrani
 const v1=(dl,ro,o,s,tr)=>(u,v)=>{const a=.5+u*5.28,r=ro+.175*v**.5+.02*v,pr=sin(a)<0?.8:1,z=zah(a,v*1.6,11,s)*.026*v**.8,L=dl*pr*(1-tr*max(0,sin(a*6.3+s))**5-.07*max(0,sin(a*17+s))**3);return[sin(a)*(r+z)*1.17,.075-L*v**1.25+.022*(1-v)*abs(sin(a)),cos(a)*(r+z)*.83+.012+o*cos(a)]};
 const A=v1(.45,.1,0,.7,.14),B=v1(.27,.094,.006,2.3,.05);
 k.pl(PLA,A,84,13);k.pl('#1d1918',(u,v)=>{const p=A(1-u,v);return[p[0]*.965,p[1]-.002,p[2]*.965]},56,6);k.pl(PLS,B,84,9);k.h('#5e5348',Array.from({length:85},(_,i)=>B(i/84,1)),.0036,.0036,0,0,96,4);
 // spona: řetízek mezi dvěma kotouči s klíčem
 k.mat('kov');for(const s of[-1,1]){k.c(MOS,.021,.023,.007,[s*.066,.022,.106],[PI/2-.2,0,0],.92,0,16);k.t('#c79a55',.0145,.0018,[s*.066,.0215,.1105],[-.2,0,0],6.283,.92,0,14);k.b('#3a2f22',[s*.066,.0215,.111],[.006,.006,.003],0,.8,0,3)}
 for(let i=0;i<9;i++){const t=i/8,x=-.045+t*.09;k.t('#8a7a5c',.0062,.0018,[x,.014-.017*sin(t*PI),.114+.004*sin(t*PI)],[0,i%2?1.2:.1,.4],6.283,.9,0,7)}}
// ---------- ruce ----------
const rk=(k,c,l,r0,r1,s,n=5)=>k.pl(c,(u,v)=>{const a=u*2*PI,y=-.07+(l+.075)*v,q=cl(y/l,0,1),r=(r0+(r1-r0)*q)*(y<0?Math.sqrt(max(0,1-(y/.075)**2)):1)+.0075*zah(a+q*2.4,q*5,n,s)*hl(-.02,.05,y)+.005*sin(q*19+a+s)*q;return[sin(a)*r,-y,cos(a)*r*.96]},28,16);
function ram(k){k.mat('latka');rk(k,KAB,.3,.079,.064,.6,4);ramM(k)}
function ramM(k){k.mat('latka');k.pl(KAT,(u,v)=>{const a=-.9+u*1.8+PI,y=.2+v*.085,r=.071;return[sin(a)*r,-y,cos(a)*r]},8,4);steh(k,[-.055,-.2,-.047],[.055,-.2,-.047],6);
 // šátek uvázaný nad loktem
 k.lt='platno';
 k.t(RUT,.069,.0095,[0,-.13,0],[PI/2+.12,.1,0],6.283,0,0,18);k.t(RUD,.07,.008,[0,-.143,0],[PI/2-.08,.05,0],6.283,0,0,18)}
function pre(k){k.mat('latka');rk(k,KAB,.19,.066,.062,2.1,4);preM(k)}
function preM(k){k.mat('latka');
 // široká ohrnutá manžeta se dvěma knoflíky
 for(const[o,c,f]of[[0,KAL,0],[-.007,KAT,1]])k.pl(c,(u0,v)=>{const u=f?1-u0:u0,a=u*2*PI,y=.108+v*.098,r=.0735+.013*v+o+.003*sin(a*3+v*4);return[sin(a)*r,-y,cos(a)*r*.96]},30,5);k.t(KAT,.0865,.0046,[0,-.206,0],[PI/2,0,0],6.283,0,0,24);k.t(KAT,.0735,.004,[0,-.108,0],[PI/2,0,0],6.283,0,0,24);for(const y of[.135,.175]){const a=2.2;knof(k,[0,0,0],.0001);k.mat('kov').c(MOS,.0085,.009,.006,[sin(a)*.083,-y,cos(a)*.08],[PI/2,a,0],.92,0,9);k.mat('latka')}
 // zápěstí omotané plátnem
 k.lt='platno'; for(let i=0;i<5;i++)k.t(i%2?OBV:'#9d9079',.0405-.001*i,.0066,[0,-.215-i*.0115,0],[PI/2+.16*(i%2?1:-1),0,i],6.283,0,0,16)}
// Ruka kolem násady: prst je jedna plocha, u kloubů zesílí a zvrásní, dlaň má polštářky, šlachy a rukavici bez prstů.
const lom=(B,t)=>{const n=B.length-1,q=Math.min(n-1,t*n|0),f=t*n-q,g=k=>B[cl(k,0,n)],o=[0,0,0];for(let a=0;a<3;a++){const p0=g(q-1)[a],p1=g(q)[a],p2=g(q+1)[a],p3=g(q+2)[a];o[a]=p1+.5*f*(p2-p0+f*(2*p0-5*p1+4*p2-p3+f*(3*(p1-p2)+p3-p0)))}return o};
const pletR=(t0)=>{const f=(u,v,p)=>{const t=t0(u,v),kl=G2(t-.36,0,.05,1)+G2(t-.7,0,.045,1);let c=mix3([.585,.475,.385],[.60,.40,.32],.5*kl+.3*hl(.82,1,t));c=mix3(c,[.27,.2,.155],.62*kl*(.5+.5*sin(t*210))**2+.42*hl(.35,.8,nah(p[0]*1.7,p[1]*1.6+p[2])*.5+.5)+.25*hl(-.2,.2,sin(u*6.28)*sin(u*6.28)-.6));return c};f.bod=1;return f};
function prst(k,B,r0,r1,kon=1){const F=(u,v)=>{const t=v*.985,p=lom(B,t),e=lom(B,Math.min(1,t+.02)),z=lom(B,Math.max(0,t-.02)),T=[e[0]-z[0],e[1]-z[1],e[2]-z[2]],l=Math.hypot(...T)||1;T.forEach((x,i)=>T[i]=x/l);// druhá osa je podél násady, prsty se skládají nad sebe
  const Y=[0,1,0],d=T[1];for(let i=0;i<3;i++)Y[i]-=T[i]*d;const m=Math.hypot(...Y)||1;Y.forEach((x,i)=>Y[i]=x/m);const N=[Y[1]*T[2]-Y[2]*T[1],Y[2]*T[0]-Y[0]*T[2],Y[0]*T[1]-Y[1]*T[0]],a=u*2*PI,kl=G2(t-.36,0,.055,1)+.85*G2(t-.7,0,.05,1),R=(r0+(r1-r0)*t)*(1+.24*kl-.1*G2(t-.53,0,.075,1)-.08*G2(t-.19,0,.09,1))*Math.sqrt(Math.max(0,1-hl(.9,1,v)**2*.96))+.0009*kl*sin(t*210)*max(0,-cos(a)+.4)+.00035*sm3(p[0]*3,p[1]*3,p[2]*3),s=sin(a),c=cos(a);return[p[0]+(Y[0]*s*.96+N[0]*c)*R,p[1]+(Y[1]*s*.96+N[1]*c)*R,p[2]+(Y[2]*s*.96+N[2]*c)*R]};
 k.znak=9;k.mat('kuze');k.pl(k.vl?pletR((u,v)=>v):PLE,F,13,24);k.znak=0}
function ruk(k){const v=1.12,P=(x,y,z)=>[x*v,y*v,z*v];
 // dlaň od zápěstí ke kloubům: hřbet míří na -X, polštář palce je nahoře na vnitřní straně
 const ob=(a,z,o=0)=>{const t=(z+.108)/.128,s=sin(a),c=cos(a),hy=tab([[0,.0255],[.2,.0265],[.45,.037],[.8,.0425],[1,.0405]],t)[1]+o,hx=tab([[0,.0185],[.2,.0175],[.5,.0175],[.85,.0135],[1,.0125]],t)[1]+o,pal=.0095*max(0,c)*G2(s-.55,z+.045,.5,.03)+.005*max(0,c)*G2(s+.6,z+.04,.45,.03),sl=.0016*max(0,-c)*max(0,cos(s*7.2))**4*hl(.3,.7,t);return[-.0225+c*hx+pal-sl,-.0405-.002*(1-t)+s*hy,z]};
 k.mat('kuze');k.pl(KUZ,(u,v)=>{const q=Math.sqrt(max(0,1-hl(.9,1,v)**2)),p=ob(u*2*PI,-.108+.128*v);return P(-.0225+(p[0]+.0225)*q,-.0405+(p[1]+.0405)*(.3+.7*q),p[2])},26,20);
 for(let i=0;i<4;i++){const y=-.0095-i*.0212,q=[.97,1.04,1,.84][i],l=[.98,1.07,1.03,.86][i],r=.0083*v*(i==3?.88:1);prst(k,[P(-.031,y,-.006),P(-.042,y,.013),P(-.0425,y-.0005,.0285*l),P(-.0335,y-.001,.0445*l),P(-.0145,y-.0015,.0525*l),P(.0055,y-.002,.0505*l),P(.0215,y-.002,.0415*l),P(.0285*q,y-.0015,.03*l)],r,r*.74);
  // okraj rukavice a nehet
  k.mat('kuze');k.h(KUZ,[P(-.03,y,-.004),P(-.0405,y,.011),P(-.0428,y-.0005,.025*l)],r*1.2,r*1.15,0,0,6,7);k.t(KUT,r*1.16,r*.16,P(-.0428,y-.0005,.0252*l),[0,-.06,0],6.283,0,0,14);k.znak=9;k.b('#a88f74',P(.0318*q,y-.0015,.0335*l),[.0013*v,.0052*v*q,.0058*v],[0,.45,0],0,0,4);k.znak=0}
 prst(k,[P(-.012,.012,-.022),P(.012,.006,-.02),P(.03,-.004,-.006),P(.0385,-.0155,.014),P(.0375,-.0265,.034),P(.0285,-.0365,.0525),P(.0165,-.0425,.0655)],.0112*v,.0082*v);k.znak=9;k.b('#a88f74',P(.0205,-.0405,.0705),[.0052*v,.0058*v,.0014*v],[-.35,.45,.5],0,0,4);k.znak=0;
 // klouby rukavice, řemínek a obvaz přes dlaň
 k.mat('kuze');for(let i=0;i<4;i++)k.b(KUS,P(-.0425,-.0095-i*.0212,.0085),[.0048*v,.0072*v,.0082*v],[0,.1,0],0,0,5);
 // obvaz kolem dlaně mezi palcem a zápěstím, řemínek rukavice
 k.lt='platno';k.mat('latka');for(let i=0;i<3;i++)k.pl(i%2?'#9d9079':OBV,(u,w)=>{const a=-u*2*PI,z=-.066+i*.0125+(w-.5)*.017+.005*sin(a+i),p=ob(a,z,.0016+.0014*sin(w*PI));return P(...p)},26,3);
 k.lt='vlna';k.mat('kuze').pl(KUT,(u,w)=>P(...ob(-u*2*PI,-.084+(w-.5)*.011,.0012+.0016*sin(w*PI))),24,4);k.mat('kov').q(MOS,P(-.0425,-.041,-.084),[.0022,.0075,.0065],0,.92)}
// ---------- pánev a opasek ----------
function pan(k){k.mat('latka');k.pl(KAT,(u,v)=>{const a=u*2*PI,y=.12-v*.3,r=tab([[-.18,.1],[-.1,.15],[-.02,.166],[.06,.158],[.12,.15]],y)[1]+.005*zah(a,y*6,8,2);return[sin(a)*r,y,cos(a)*r*.83]},40,10);
 const ob=(a,y,o=0)=>[sin(a)*(.17+o),y,cos(a)*(.143+o)];k.mat('kuze');k.pl(KUZ,(u,v)=>{const a=u*2*PI,b=(v-.5)*2;return ob(a,.045+b*.03+.004*sin(a*3),.006+.006*(1-b*b))},48,5);for(const y of[.071,.019])k.h(KUT,Array.from({length:41},(_,i)=>ob(i/40*6.283,y+.004*sin(i/40*18.85),.0095)),.0026,.0026,0,0,60,4);
 // přezka ve tvaru klíčové dírky
 k.mat('kov');k.q('#6d6a62',[0,.046,.158],[.045,.036,.0055],0,.92,0,.94);k.t(MOS,.03,.0055,[0,.046,.1645],0,6.283,.95,0,26);k.b('#120e0c',[0,.054,.165],[.0085,.0085,.003],0,.3,0,4);k.q('#120e0c',[0,.037,.165],[.0042,.013,.003],0,.3,0,.7);for(const x of[-1,1])for(const y of[-1,1])k.b('#c79a55',[x*.036,.046+y*.028,.164],[.0042,.0042,.003],0,.95,0,3);
 // brašny s chlopní, řemínkem a hlínou
 const bras=(a,y,w,h,t)=>{const p=ob(a,y,.034),r=[0,a,0],f=(x,Y,z)=>{const s=sin(a),c=cos(a);return[p[0]+x*c+z*s,p[1]+Y,p[2]-x*s+z*c]};k.mat('kuze');k.pl(KUS,(u,v)=>{const b=u*2*PI,q=1-.1*(2*v-1)**2;return f(cos(b)*w*(abs(cos(b))**-.35<9?abs(cos(b))**-.35:1)*q*.94,h*(1-2*v),sin(b)*t*q+.004*sin(v*9+b*3))},20,7);k.pl(KUT,(u,v)=>f((u-.5)*2*w*1.04*(1-.12*v*v),h*1.02-v*h*1.15*(1-.25*(2*u-1)**2),t*(.2+.98*sin(min(1,v*3)*PI/2))+.004),10,8);k.q(KUZ,f(0,-.004,t+.008),[w*.17,h*.62,.0035],r);k.mat('kov').q(MOS,f(0,-h*.12,t+.013),[w*.26,.0105,.003],r,.92);k.t('#c79a55',w*.2,.0022,f(0,-h*.12,t+.0165),r,6.283,.92,0,10)};
 bras(1.02,-.025,.04,.05,.026);bras(-1.1,-.02,.046,.055,.03);bras(2.25,-.01,.036,.042,.022);
 // hřebíky z rakví, kladívko, svazek klíčů a svíčky
 k.mat('kuze');for(let i=0;i<4;i++){const a=-.62+i*.075,p=ob(a,.03,.022);k.mat('kuze').t(KUT,.008,.0026,p,[PI/2,0,0],6.283,0,0,8);k.mat('kov').c('#8a7c6c',.0026,.0012,.085,[p[0],p[1]-.012,p[2]],[0,0,j(.12)],.85,0,5);k.c('#a29482',.0066,.006,.0036,[p[0],p[1]+.031,p[2]],0,.85,0,8)}
 {const p=ob(-1.75,-.02,.03);k.mat('drevo').h('#7a5a3c',[[p[0],p[1]+.07,p[2]],[p[0]-.006,p[1]-.05,p[2]],[p[0]-.01,p[1]-.17,p[2]-.004]],.0105,.012,0,0,8,8);k.mat('kov').q('#6c6f75',[p[0],p[1]+.078,p[2]+.004],[.016,.0165,.04],[0,.1,0],.9,0,.92);k.b('#83868c',[p[0],p[1]+.078,p[2]+.046],[.0165,.017,.006],0,.9,0,5)}
 {const p=ob(.62,-.005,.024);k.mat('kov').t('#8a8276',.021,.0026,[p[0],p[1]-.02,p[2]+.004],[0,.6,0],6.283,.9,0,18);for(let i=0;i<4;i++){const q=(i-1.5)*.2,x=p[0]+sin(q)*.02,y=p[1]-.041;k.h('#7d7468',[[x,y,p[2]+.006],[x+sin(q)*.05,y-.055,p[2]+.01]],.0025,.0025,.9,0,3,5);k.t('#7d7468',.0072,.0021,[x+.0,y+.004,p[2]+.006],[0,.4,0],6.283,.9,0,9);k.q('#7d7468',[x+sin(q)*.047+.005,y-.049,p[2]+.01],[.006,.006,.0018],0,.9)}}
 {const p=ob(1.62,.0,.03);svicka(k,p[0],p[1]-.03,p[2],.09);svicka(k,p[0]+.004,p[1]-.035,p[2]-.028,.07);k.mat('kuze').t(KUT,.026,.004,[p[0],p[1]-.022,p[2]-.013],[PI/2,0,0],6.283,0,0,14)}}
// ---------- nohy ----------
const nh=(k,c,l,T,s,n=5)=>k.pl(c,(u,v)=>{const a=u*2*PI,y=-.055+(l+.085)*v,r=tab(T,y)[1]+.009*zah(a+y*4,y*9,n,s)*hl(0,.08,y);return[sin(a)*r,-y,cos(a)*r*1.03]},28,20);
function ste(k){k.mat('latka');nh(k,'#3a332e',.46,[[-.055,.02],[-.02,.085],[.05,.099],[.18,.094],[.32,.08],[.43,.075],[.49,.068]],.4);steM(k)}
function steM(k){k.mat('kuze');k.pl(KUS,(u,v)=>{const a=-1+u*2,y=.36+v*.13,r=.084+.006*sin(v*PI);return[sin(a)*r,-y,cos(a)*r*1.06]},9,7);k.mat('kuze').t(KUT,.084,.0055,[0,-.372,0],[PI/2+.05,0,0],6.283,0,0,20);steh(k,[-.06,-.38,.068],[-.058,-.47,.066],6);steh(k,[.06,-.38,.068],[.058,-.47,.066],6)}
function hol(k){k.mat('latka');nh(k,'#3a332e',.17,[[-.055,.02],[-.02,.068],[.04,.074],[.11,.08],[.17,.079],[.23,.07]],1.7);holM(k)}
function holM(k){k.mat('kuze');
 // vysoká bota: shrnutá holeň, tkanička a řemeny
 k.pl(KUT,(u,v)=>{const a=u*2*PI,y=.125+v*.335,r=tab([[.12,.086],[.15,.08],[.22,.075],[.3,.065],[.38,.057],[.46,.055]],y)[1]+.005*sin(y*62+a*1.3)*hl(.44,.3,y)*hl(.13,.2,y)+.003*sin(a*3+y*20);return[sin(a)*r,-y,cos(a)*r*1.05]},30,20);k.pl(KUZ,(u,v)=>{const a=u*2*PI,y=.112+v*.05,r=.087+.007*sin(v*PI)-.004*v;return[sin(a)*r,-y-.007*sin(a*2+1),cos(a)*r*1.05]},28,5);
 for(let i=0;i<6;i++){const y=.2+i*.036,r=.0735-i*.0032;for(const s of[-1,1]){k.mat('kuze').h('#77604a',[[s*.017,-y,r*1.05],[0,-y-.015,r*1.05+.007],[-s*.017,-y-.03,r*1.03]],.0024,.0024,0,0,5,4);k.mat('kov').b(MOS,[s*.0185,-y,r*1.045],[.0034,.0034,.0025],0,.9,0,3)}}
 for(const[y,r]of[[.185,.0815],[.33,.0655]]){k.mat('kuze').t(KUZ,r,.0072,[0,-y,0],[PI/2+.04,0,0],6.283,0,0,22);k.mat('kov').q(MOS,[r*.72,-y,r*.76],[.0115,.0115,.003],[0,.78,0],.92);k.q(KUT,[r*.73,-y,r*.775],[.006,.006,.003],[0,.78,0],.2)}}
function bot(k){k.mat('kuze');const v=1.08,P=([x,y,z])=>[x*v,y*v,z*v];
 // nárt a špička jako jedna plocha, silná podrážka s podpatkem a cvočky, zaschlá hlína
 k.pl(KUT,(u,w)=>{const a=u*2*PI,z=-.075+w*.255,q=tab([[-.075,.012,.03],[-.055,.042,.075],[-.01,.05,.084],[.05,.05,.064],[.1,.054,.05],[.145,.047,.044],[.175,.026,.03],[.182,.002,.012]],z),y=sin(a)*.5+.5;return P([cos(a)*q[1]+.002*sin(z*70+a),-.066+q[2]*y+.0035*sin(z*85)*hl(.02,.08,z)*hl(.13,.09,z)*y,z])},24,24);
 const pod=(o,h,c)=>k.e(c,[[-.036,-.078],[.036,-.078],[.043,-.03],[.037,.03],[.052,.09],[.044,.15],[.0,.184],[-.044,.15],[-.052,.09],[-.037,.03],[-.043,-.03]].map(([x,z])=>[(x*(1+o))*v,z*(1+o*.4)*v]),h*v,[0,-.064*v,0],[PI/2,0,0]);pod(.06,.012,'#17110d');k.q('#17110d',P([0,-.083,-.05]),[.036*v,.011*v,.03*v]);k.h(KUS,Array.from({length:25},(_,i)=>{const a=i/24*6.283;return P([sin(a)*(.05-.004*cos(a)),-.0625,.05+cos(a)*.128])}),.0026,.0026,0,0,34,4);
 k.mat('kuze').t(KUZ,.052*v,.007*v,P([0,-.005,.008]),[PI/2-.75,0,0],6.283,0,0,18);k.mat('kov').q(MOS,P([.04,-.02,.047]),[.0035,.0105,.0105],[0,.3,0],.92);k.b('#6a6d73',P([0,-.052,.16]),[.043*v,.017*v,.022*v],0,.9,0,5);
 k.mat('hlina');for(let i=0;i<22;i++){const a=i*2.4,q=.005+R()*.009;k.r(HLI,P([sin(a)*.05,-.058+j(.022),.05+cos(a)*.12]),[q*1.5,q,q*1.3],[i,0,i],0,0,0,.45)}}
// ---------- šosy kabátu: pruhy s lemem, spodní díl je roztřepený a zablácený ----------
function cip(k){k.mat('latka');const f=(u,v,o=0)=>{const s=(u-.5)*2;return[s*(.138+.035*v),-.37*v,.026*(1-s*s)+.016*sin(s*5+1)*v+.01*sin(s*9+v*3)*v+o]};k.pl(KAB,f,12,9);k.pl(KAT,(u,v)=>f(1-u,v,-.007),6,5)}
function cip2(k){k.mat('latka');const f=(u,v,o=0)=>{const s=(u-.5)*2,t=1-.1*max(0,sin(u*13+1))**3-.13*max(0,sin(u*7+4))**8;return[s*(.173+.032*v),-.4*v*t,.026*(1-s*s)+.016*sin(s*5+1+v)+.018*sin(s*9+3+v*2)*(.6+.6*v)+o]};k.pl(KAB,f,16,11);k.pl(KAT,(u,v)=>f(1-u,v,-.007),8,6);k.h('#2c2420',Array.from({length:17},(_,i)=>f(i/16,1)),.0036,.0036,0,0,22,4);}
// ---------- lucerna: skutečné sklo v kleci, plamen dokreslí obraz.js ----------
function lamp(k){k.mat('kov');const c='#54504a';k.t(c,.04,.0034,[0,-.022,0],0,6.283,.85,0,22);k.o(c,[[.006,0],[.012,-.004],[.018,-.012],[.036,-.022],[.05,-.034],[.052,-.038],[.03,-.04]],[0,-.056,0],0,1,.85,0,16);for(let i=0;i<6;i++){const a=i*PI/3;k.q('#1b1613',[sin(a)*.021,-.07,cos(a)*.021],[.0028,.005,.002],[0,a,0],.3)}
 k.o(c,[[.05,0],[.054,-.004],[.054,-.012],[.044,-.018],[.04,-.032],[.03,-.036],[0,-.036]],[0,-.2,0],0,1,.85,0,16);for(let i=0;i<6;i++){const a=i*PI/3+.52;k.h('#6d665c',[[sin(a)*.047,-.094,cos(a)*.047],[sin(a)*.051,-.147,cos(a)*.051],[sin(a)*.05,-.2,cos(a)*.05]],.0033,.0033,.88,0,5,5)}for(const y of[-.122,-.172])k.t('#6d665c',.0505,.0024,[0,y,0],[PI/2,0,0],6.283,.88,0,20);
 k.mat('kost').c('#e6d8b4',.014,.0155,.045,[0,-.18,0],0,0,.25,10);k.b('#ffb14e',[0,-.143,0],[.0095,.024,.0095],0,0,1,5);k.b('#fff2cc',[0,-.15,0],[.0052,.0125,.0052],0,0,1,3)}
export const HROBNIK={pan,trup,cape,hlava,vlas,klob,ram,pre,ruk,ste,hol,bot,cip,cip2,lamp};
// Souvislé rukávy a nohavice pro telo.js: jedna plocha přes kloub, u lokte a kolene nakupené záhyby
export const RUKAVY={
 ruka(k,a1,a2,s){k.mat('latka');const L=a1+a2-.075;k.pl(KAB,(u,v)=>{const a=u*2*PI,y=.07-(L+.07)*v,lo=exp(-(((y+a1)/.075)**2)),r=tab([[-L,.058],[-a1-.12,.063],[-a1,.07],[-.16,.073],[-.05,.083],[.02,.082],[.05,.06],[.07,.022]],y)[1];return[sin(a)*(r+.008*zah(a+y*5,y*9,4,s)*hl(.04,-.03,y)+lo*.0095*sin(y*95+sin(a+s)*2.2)*(.6-.4*cos(a))),y,cos(a)*(r*.97+.008*zah(a+y*5,y*9,4,s)*hl(.04,-.03,y)+lo*.0095*sin(y*95+sin(a+s)*2.2)*(.6-.4*cos(a)))]},30,34)},
 noha(k,s1,s2,s){k.mat('latka');const L=s1+.215;k.pl('#3a332e',(u,v)=>{const a=u*2*PI,y=.07-(L+.07)*v,lo=exp(-(((y+s1)/.08)**2)),r=tab([[-L,.071],[-s1-.13,.083],[-s1-.03,.08],[-s1+.05,.079],[-.28,.09],[-.12,.1],[.0,.1],[.05,.08],[.07,.03]],y)[1],z=.0095*zah(a+y*3.5,y*7,4,s*2)+lo*.0085*sin(y*80+sin(a*1+s)*2.4)+.007*hl(-s1-.06,-s1-.18,y)*sin(y*105+a);return[sin(a)*(r+z),y,cos(a)*(r*1.03+z)]},30,38)}};
export const TELO_D={...HROBNIK,preM,ramM,steM,holM};
