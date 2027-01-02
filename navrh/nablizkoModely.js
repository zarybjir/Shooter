// Modely zbraní nablízko: popravčí meč, náhrobní palice a srp (srpy jsou dva tytéž kusy). Náhrada, dokud nepřijdou modely z Meshy (zbraneGlb.js).
// Stejné míry jako zbrojnice.js: čepel po -Y, místo úchopu v počátku, ostří do ±Z, tloušťka po X. HROT = body čepele, ze kterých obraz kreslí stopu [x,y,z]: kořen a hrot.
const{sin,cos,PI,max,min}=Math,SV=[-1,1],OC='#6d747c',OS='#474b52',OB='#a9b1ba',ZL='#9c7a3a',DT='#3a2517',KU='#33201a',KA='#7f8279',KT='#5d625c',KL='#9da198';
export const HROT={mec:[[0,-.5,0],[0,-1.1,0]],palc:[[0,-.72,-.2],[0,-.86,-.2]],srpy:[[0,-.3,.12],[0,-.4,-.2]]};
// čepel: řezy [y, polovina šířky, polovina tloušťky, posun středu po Z], mezi nimi plochy; ostří je tenké, střed vypouklý, zl = šířka žlábku
const HR={on:1,P:[]},HRANA='#f4f8fc';
const cepel=(k,c,R,ost=.0016,zl=0)=>{HR.P=[];const P=[],b=([y,w,t,z=0])=>zl?[[ost,y,z+w],[t,y,z+w*.55],[t*.62,y,z+w*zl],[t*.62,y,z-w*zl],[t,y,z-w*.55],[ost,y,z-w]]:[[ost,y,z+w],[t,y,z+w*.3],[t,y,z-w*.3],[ost,y,z-w]],V=(a,q,d)=>P.push(...a,...q,...d);
 for(let i=0;i<R.length-1;i++){const A=b(R[i]),B=b(R[i+1]),n=A.length;for(let j=0;j<n-1;j++){const[a,q,d,e]=[A[j],A[j+1],B[j],B[j+1]];V(a,d,q);V(q,d,e);const m=v=>[-v[0],v[1],v[2]];V(m(a),m(q),m(d));V(m(q),m(e),m(d))}
  // ostří: úzká ploška, kterou chytí světlo
  if(HR.on){/* vybroušená hrana: světlý pruh podél obou ostří, aby se čepel shora neztratila */for(const s of[0,n-2]){const a=A[s],q=A[s+1],d=B[s],e=B[s+1],l=(x,y,t)=>x.map((v,i)=>v+(y[i]-v)*t),o=v=>[v[0]+.0009,v[1],v[2]],t=s?[.62,1]:[0,.38],a1=o(l(a,q,t[0])),q1=o(l(a,q,t[1])),d1=o(l(d,e,t[0])),e1=o(l(d,e,t[1])),m=v=>[-v[0],v[1],v[2]];HR.P.push(...a1,...d1,...q1,...q1,...d1,...e1,...m(a1),...m(q1),...m(d1),...m(q1),...m(e1),...m(d1))}}
  for(const s of[0,n-1]){const a=A[s],d=B[s],m=v=>[-v[0],v[1],v[2]];if(s){V(a,d,m(a));V(d,m(d),m(a))}else{V(a,m(a),d);V(d,m(a),m(d))}}}
 for(const[q,o]of[[R[0],1],[R.at(-1),-1]]){const A=b(q),L=[...A,...A.slice().reverse().map(v=>[-v[0],v[1],v[2]])],s=[0,q[0],q[3]||0];for(let i=0;i<L.length;i++){const a=L[i],d=L[(i+1)%L.length];o>0?V(s,a,d):V(s,d,a)}}
 k.add(new Float32Array(P),c,0,0,1,1);return k.add(new Float32Array(HR.P),HRANA,0,0,1,.55,.34)};
const omot=(k,c,y0,y1,r,n,q=.0036)=>{for(let i=0;i<n;i++)k.t(c,r,q,[0,y0+(y1-y0)*i/(n-1),0],[PI/2+.16,0,0],6.283,0,0,10)};
export const ZBR3={
// Popravčí meč: široká rovná čepel bez hrotu se dvěma žlábky a třemi otvory, dlouhý jílec pro obě ruce
mec(k){k.hu=.9;k.mat('drevo').h(DT,[[0,.2,0],[0,.06,0],[0,-.1,0]],.0155,.0185,0,0,8,8);k.mat('kuze');omot(k,KU,.19,-.095,.0178,19);
 k.mat('kov');k.o(OS,[[.004,0],[.03,.008],[.037,.026],[.03,.044],[.014,.052]],[0,.2,0],0,1,.85,0,12);for(const s of SV)k.c(ZL,.014,.014,.006,[s*.033,.226,0],[0,0,PI/2],1,0,10);
 // záštita: rovná, na koncích mírně rozšířená
 k.q(OC,[0,-.118,0],[.015,.016,.05],0,.9);for(const s of SV){k.h(OC,[[0,-.118,s*.04],[0,-.12,s*.1],[0,-.126,s*.152]],.0115,.0135,.9,0,6,6);k.b(OC,[0,-.127,s*.158],[.015,.015,.015],0,.9,0,4)}k.q(OS,[0,-.14,0],[.012,.014,.03],0,.85);
 cepel(k,OB,[[-.13,.046,.0085],[-.4,.047,.0078],[-.75,.049,.007],[-1.02,.051,.006],[-1.1,.047,.0052],[-1.135,.033,.0042],[-1.146,.012,.003]],.0013,.2);
 // otvory u konce čepele a vyražený kříž
 for(const[y,z]of[[-1.055,.018],[-1.055,-.018],[-1.09,0]])for(const s of SV)k.c('#0d0e11',.0075,.0075,.002,[s*.0056,y,z],[0,0,PI/2],0,0,8);
 for(const s of SV){k.q(ZL,[s*.0072,-.25,0],[.0012,.034,.0034],0,1);k.q(ZL,[s*.0072,-.238,0],[.0012,.0034,.015],0,1)}
 k.mat('latka').h('#2b2f38',[[0,.2,.02],[.02,.13,.045],[.03,.06,.05],[.022,-.01,.062]],.008,.0035,0,0,9,4)},
// Náhrobní palice: hlava je kus náhrobku s obloukem a křížem, sevřený železnými pásy na dlouhém topůrku
palc(k){k.hu=.9;k.mat('drevo').h(DT,[[0,.42,0],[.003,.15,0],[-.002,-.2,0],[0,-.62,0]],.0205,.0235,0,0,10,8);k.mat('kuze');omot(k,KU,.36,.06,.0235,13,.0042);omot(k,KU,-.1,-.26,.0245,7,.0042);
 k.mat('kov');k.c(OS,.0265,.0245,.04,[0,.42,0],0,.85,0,10);k.b(OC,[0,.443,0],[.02,.014,.02],0,.9,0,4);
 const y=-.79;
 // kámen: náhrobek naležato, oblouk dopředu (-Z), rovná pata dozadu
 k.mat('kamen');const T=[];for(let i=0;i<=10;i++){const a=i/10*PI;T.push([-.115-.105*sin(a),y-.135*cos(a)])}k.e(KA,[...T,[.2,y+.135],[.205,y+.05],[.196,y-.04],[.202,y-.135]].reverse(),.19,[.095,0,0],[0,-PI/2,0]);
 k.e(KL,[...T.map(([z,q])=>[z*.86-.006,y+(q-y)*.8]),[.15,y+.108],[.15,y-.108]].reverse(),.206,[.103,0,0],[0,-PI/2,0]);
 for(const s of SV){k.q(KT,[s*.1035,y,-.07],[.004,.013,.085]);k.q(KT,[s*.1035,y,-.1],[.004,.055,.013]);for(let i=0;i<3;i++)k.q(KT,[s*.1035,y+.07-.07*i,.085],[.0035,.022-.004*(i%2),.0055])}
 k.r(KT,[.06,y+.13,-.12],[.05,.03,.05],0,0,0,1,.3);k.r(KA,[-.05,y-.128,.13],[.055,.03,.06],0,0,0,1,.3);
 // železo: dva pásy přes hlavu, patka na topůrku, klíny
 k.mat('kov');for(const z of[-.02,.05]){for(const s of SV)k.q(OC,[s*.107,y,z],[.008,.147,.019],0,.85);for(const s of SV)k.q(OC,[0,y+s*.143,z],[.113,.009,.019],0,.85)}for(const s of SV)for(const t of SV)k.c(OB,.009,.009,.01,[s*.116,y+t*.09,.015],[0,0,PI/2],1,0,7);
 k.q(OS,[0,y+.19,.012],[.032,.05,.036],0,.85,0,.8);k.q(OS,[0,y-.16,.012],[.026,.02,.03],0,.85);k.mat('kuze').h('#3d2a22',[[0,.3,.02],[.03,.24,.05],[.036,.16,.05],[.02,.1,.03]],.005,.004,0,0,8,4);
 // mech v koutech
 k.mat('latka');for(let i=0;i<7;i++)k.b('#55603f',[(i%2?1:-1)*(.06+.015*(i%3)),y+.125-.25*(i%3==1),-.16+.055*i],[.022,.012,.026],0,0,0,2)},
// Srp: krátká rukojeť, úzká zahnutá čepel s ostřím na vnitřní straně
srpy(k){k.hu=.9;k.mat('drevo').h(DT,[[0,.11,-.004],[0,.04,.003],[0,-.05,0],[0,-.1,0]],.0185,.016,0,0,8,8);k.mat('kuze');omot(k,KU,.07,-.07,.0195,10);k.mat('kov');k.b(OC,[0,.118,-.004],[.021,.016,.021],0,.9,0,5);k.t(ZL,.0175,.004,[0,-.098,0],[PI/2,0,0],6.283,1,0,12);k.c(OS,.0125,.0155,.05,[0,-.125,0],0,.85,0,10);
 // oblouk čepele: ostří uvnitř, hřbet silnější, hrot se stáčí zpátky
 const N=16,P=[],bod=(u,w)=>{const a=-.55+u*3.35,r=.185+w*(.034*(1-u)**.7*min(1,.35+u*9)+.003);return[-.315+cos(a+PI/2)*r*1.0,-.0+.03-sin(a+PI/2)*r*-1+(-.03)]},V=(a,b,c)=>P.push(...a,...b,...c);
 for(let i=0;i<N;i++){const u=i/N,v=(i+1)/N,t=.0062*(1-u*.7),q=.0062*(1-v*.7),[y0,z0]=bod(u,0),[y1,z1]=bod(u,1),[y2,z2]=bod(v,0),[y3,z3]=bod(v,1);for(const s of SV){const a=[s*.0008,y0,z0],b=[s*t,y1,z1],c=[s*.0008,y2,z2],d=[s*q,y3,z3];if(s>0){V(a,c,b);V(b,c,d)}else{V(a,b,c);V(b,d,c)}}V([t,y1,z1],[q,y3,z3],[-t,y1,z1]);V([-t,y1,z1],[q,y3,z3],[-q,y3,z3])}
 // ostří srpu: světlý pruh na vnitřní straně oblouku
 const H=[];for(let i=1;i<N;i++){const u=i/N,v=(i+1)/N,t=.0068*(1-u*.7),q=.0068*(1-v*.7),b=(u,w)=>{const[y0,z0]=bod(u,0),[y1,z1]=bod(u,1);return[y0+(y1-y0)*w,z0+(z1-z0)*w]},A=b(u,-.05),B=b(u,.42),D=b(v,-.05),E=b(v,.42);for(const s of SV){const a=[s*.0016,...A],c=[s*(t*.42+.0012),...B],d=[s*.0016,...D],e=[s*(q*.42+.0012),...E];if(s>0){H.push(...a,...d,...c,...c,...d,...e)}else H.push(...a,...c,...d,...c,...e,...d)}}
 k.add(new Float32Array(P),OB,0,0,1,1);k.add(new Float32Array(H),HRANA,0,0,1,.55,.34);k.h(OS,[[0,-.14,0],[0,-.16,.03],bod(.02,.9).length?[0,...bod(.03,.8)]:[0,0,0],[0,...bod(.16,.95)]],.0085,.005,.85,0,8,6)}};
// palice má střed úchopu níž: pravá ruka drží konec topůrka, levá výš u hlavy
