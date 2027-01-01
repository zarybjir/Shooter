// Krajina patra: čtvrtě s vlastním tématem, celky (skupiny zdí, výzdoby a zařízení) a místa zájmu. Pravidla tu nejsou, jen rozmístění.
import{TS}from'./svet.js';import{OBST}from'./sine2.js';
const rn=()=>Math.random(),ri=(a,b)=>a+(rn()*(b-a+1)|0),los=a=>a[rn()*a.length|0],mich=a=>{for(let i=a.length-1;i>0;i--){const j=rn()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},PI=Math.PI;
// témata: cast = co poletuje vzduchem, pap = barva světelných paprsků, zem = kresba podlahy, key/amb/rim/stin = nálada světla, svit = barva světel, zdi = násobek barvy zdí, vz = vnitřní zdi, cel = celky s váhou
export const TEMATA=[[
 {n:'Old graves',cast:'list',pap:'',zem:'bridlice',key:'#aebbd0',amb:'#3a4358',rim:'#8fa3c4',stin:'#10141f',svit:'#ff9a3c',zdi:[.92,.95,1],roz:['nahrob','krizek','urna','nahrob'],ob:['mech','listi','hlina','prasklina','louze','listi'],cel:{uly:2,hroby:5,kobka:2,sloupy:2,zvonice:1,ohnisko:1,stromy:1,barikada:2,delo:1,propast:1}},
 {n:'Overgrown garden',cast:'svet',pap:'#9fb4c0',zem:'trava',key:'#b4c4bc',amb:'#34453f',rim:'#b8c49a',stin:'#0e1814',svit:'#ffb45a',zdi:[.8,.9,.78],vz:'plot',roz:['ker','ker','urna','krizek'],ob:['mech','listi','mech','hlina','listi','louze'],cel:{uly:4,ploty:5,fontana:3,stromy:4,jezero:2,zvonice:1,ritual:1,zrcadla:1,propast:1}},
 {n:'Ruined chapel',cast:'prach',pap:'#d8b48c',zem:'dlazba',key:'#c4bcb4',amb:'#463f45',rim:'#b0b8c8',stin:'#17131a',svit:'#ffa04a',zdi:[1.05,.98,.94],roz:['lavice','urna','svicen','lavice'],ob:['listy','vosk','prasklina','rozbite','vosk','listi'],cel:{lavice:5,sloupy:3,lustry:3,kolonada:2,zvonice:2,ritual:2,barikada:2}},
 {n:'Gravedigger’s workshop',cast:'prach',pap:'#d8a878',zem:'prkna',key:'#c8b8a0',amb:'#40393a',rim:'#c89a70',stin:'#18120f',svit:'#ffa446',zdi:[.98,.88,.78],vz:'bedny',roz:['bedna','bedna','sud0','urna'],ob:['rozbite','hlina','prasklina','listy','rozbite'],cel:{bedny:4,delo:4,trat:4,rakve:3,ohnisko:2,barikada:3,pily:1}}],[
 {n:'Hall of bones',cast:'vytrus',pap:'',zem:'desky',key:'#a8b8a4',amb:'#353f36',rim:'#a8b888',stin:'#0d140f',svit:'#ecc078',zdi:[.95,1,.92],roz:['hromada','urna','bedna','hromada'],ob:['kosti','louze','mech','prasklina','kosti','rozbite'],cel:{hromady:4,sloupy:3,kobka:3,ostny:2,propast:3,lustry:1,portaly:1,barikada:2}},
 {n:'Sewer',cast:'kapky',pap:'#8fb0b8',zem:'cihly',key:'#a0b4bc',amb:'#2e3e46',rim:'#88b0b0',stin:'#0a1418',svit:'#9fd0b8',zdi:[.78,.88,.95],roz:['sud','bedna','urna','sud'],ob:['louze','mriz','louze','mech','mriz','prasklina'],cel:{plyny:3,kanal:5,jezero:4,trat:2,barikada:2,portaly:2,ostny:2,sloupy:1}},
 {n:'Mushroom cave',cast:'vytrus',pap:'',zem:'jeskyne',key:'#b8acc4',amb:'#3c3648',rim:'#8cc8b4',stin:'#120f18',svit:'#c88ad0',zdi:[.95,.85,.98],vz:'skala',roz:['houba','houba','hromada','houba'],ob:['mech','kosti','prasklina','mech','louze'],cel:{houby:5,skaly:4,propast:3,jezero:2,ohnisko:1,portaly:1}},
 {n:'Crypt of kings',cast:'prach',pap:'#d8b070',zem:'piskovec',key:'#ccb890',amb:'#4a3e30',rim:'#d0b070',stin:'#181008',svit:'#ffae48',zdi:[1.2,1.02,.8],roz:['urna','urna','svicen','bedna'],ob:['prasklina','hlina','kosti','rozbite','pavucina'],cel:{sarkofagy:5,sloupy:3,kolonada:3,zrcadla:2,ostny:2,ritual:2,kobka:2}}],[
 {n:'Nave',cast:'zhav',pap:'#d8a878',zem:'mramor',key:'#c4b4b0',amb:'#40343e',rim:'#a8b4c8',stin:'#170f16',svit:'#ff9c40',zdi:[.95,.92,.95],roz:['lavice','urna','svicen','lavice'],ob:['listy','vosk','prasklina','rozbite','vosk'],cel:{lavice:4,sloupy:3,lustry:4,zvonice:2,kolonada:3,ritual:1,barikada:1}},
 {n:'Forbidden library',cast:'stranky',pap:'#d8b080',zem:'parkety',key:'#c8b494',amb:'#42362f',rim:'#b8b8b0',stin:'#180f0a',svit:'#ffae58',zdi:[1,.9,.78],vz:'police',roz:['knihy','bedna','knihy','svicen'],ob:['listy','listy','vosk','listy','rozbite'],cel:{regaly:6,lustry:3,ritual:2,ohnisko:1,portaly:2,barikada:2}},
 {n:'Hall of mirrors',cast:'prach',pap:'#a0b0cc',zem:'zrcadlo',key:'#b0bccc',amb:'#343c4c',rim:'#c0c8d0',stin:'#0c111c',svit:'#b8cce0',zdi:[.72,.8,1.02],roz:['urna','svicen','socha','urna'],ob:['prasklina','rozbite','rozbite'],cel:{zrcadla:5,portaly:3,sloupy:3,lustry:3,propast:2,fontana:1}},
 {n:'Execution ground',cast:'zhav',pap:'',zem:'krvava',key:'#c8a898',amb:'#40302f',rim:'#c88a60',stin:'#180a08',svit:'#ff8a3c',zdi:[1.02,.72,.68],roz:['klec','bedna','klec','sud0'],ob:['prasklina','rozbite','hlina','kosti'],cel:{pily:5,ostny:4,klece:4,propast:3,trat:2,delo:2,barikada:2}}]];
// celky: w,h rozsah v dlaždicích, f kreslí do výřezu m
export const CELKY={
 sloupy:{w:[6,11],h:[4,8],f(m){for(let y=0;y<m.h;y+=3)for(let x=0;x<m.w;x+=m.w>8?4:3)m.zed(x,y);if(m.w>5&&rn()<.6)m.zar('lustr',.5,.5)}},
 lustry:{w:[7,11],h:[3,5],f(m){m.zar('lustr',.2,.5);m.zar('lustr',.8,.5);if(m.w>8)m.zar('lustr',.5,.5);for(const x of[0,m.w-1])m.rek(x,0,m.S.S.vyb)}},
 propast:{w:[4,9],h:[2,4],f(m){const g=m.w>5?ri(2,m.w-4):-9;for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(x!=g&&x!=g+1&&!((x==0||x==m.w-1)&&(y==0||y==m.h-1)&&m.h>2))m.dl(x,y,8)}},
 jezero:{w:[4,8],h:[3,5],f(m){for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(!((x==0||x==m.w-1)&&(y==0||y==m.h-1)))m.dl(x,y,3)}},
 kanal:{w:[10,18],h:[2,2],f(m){const a=ri(2,4),b=m.w-ri(3,5);for(let x=0;x<m.w;x++)if(!(x>=a&&x<a+2||x>=b&&x<b+2))for(let y=0;y<2;y++)m.dl(x,y,3)}},
 ostny:{w:[4,8],h:[2,3],f(m){for(let x=0;x<m.w;x++)for(let y=0;y<m.h;y++)if((x>>1)%2==0||m.h>2&&y==1)m.dl(x,y,4);if(rn()<.7)m.zar('paka',.5,-.35)}},
 ohnisko:{w:[4,7],h:[4,6],f(m){m.zar('ohniste',.5,.5);for(let i=0;i<2;i++)m.zar('olej',.15+i*.7,rn()<.5?.2:.8,{r:1.8+rn()*.6});for(let i=0;i<3;i++)m.rek(ri(0,m.w-1),i%2?0:m.h-1,m.S.S.vyb)}},
 delo:{w:[5,7],h:[3,5],f(m){const l=rn()<.5;m.zar('delo',l?.12:.88,.5,{a:l?PI/2:-PI/2});for(let y=0;y<m.h;y++)if(y!=(m.h>>1))m.rek(l?0:m.w-1,y,'bedna');m.rek(l?1:m.w-2,0,m.S.S.vyb)}},
 trat:{w:[10,18],h:[2,2],f(m){m.zar('vozik',.5,.5,{osa:'x',a0:m.wx(.03),a1:m.wx(.97)})}},
 pily:{w:[9,15],h:[4,6],f(m){m.zar('pila',0,.12,{osa:'x',a0:m.wx(.02),a1:m.wx(.98),z:m.wz(.12)});m.zar('pila',0,.88,{osa:'x',a0:m.wx(.02),a1:m.wx(.98),z:m.wz(.88),p:1});m.zar('paka',.5,.5)}},
 zvonice:{w:[5,7],h:[5,5],f(m){m.zar('zvon',.5,.5);for(const x of[0,m.w-1])for(const y of[0,m.h-1])m.zed(x,y)}},
 zrcadla:{w:[5,9],h:[4,6],f(m){for(const[a,b,c]of[[.12,.15,.8],[.88,.15,-.8],[.12,.85,-.8],[.88,.85,.8]])m.zar('zrcadlo',a,b,{a:c});if(m.w>6)m.zar('zrcadlo',.5,.5,{a:0})}},
 ritual:{w:[5,6],h:[5,5],jen:1,f(m){const sk=rn();for(const a of[.1,.9])for(const b of[.1,.9])m.zar('rsvice',a,b,{sk});m.obt('kruh',.5,.5,3.6)}},
 kolonada:{w:[9,14],h:[1,5],f(m){for(let x=0;x<m.w;x+=3)for(const y of m.h>3?[0,m.h-1]:[0])m.zar('sloupP',(x+.5)/m.w,(y+.5)/m.h)}},
 barikada:{w:[3,6],h:[2,3],f(m){const k=ri(0,2);if(k==0)for(let x=0;x<m.w;x++)m.zed(x,1);else if(k==1){for(let x=0;x<m.w-1;x++)m.zed(x,0);for(let y=1;y<m.h;y++)m.zed(0,y)}else for(let x=0;x<m.w;x+=2)m.zed(x,x%4?0:m.h-1)}},
 kobka:{w:[7,9],h:[5,7],jen:2,f(m){const gx=m.w>>1,gy=m.h>>1;for(let x=0;x<m.w;x++)for(let y=0;y<m.h;y++)if(x==0||y==0||x==m.w-1||y==m.h-1){if((y==0||y==m.h-1)&&Math.abs(x-gx)<1.2||(x==0||x==m.w-1)&&Math.abs(y-gy)<1&&m.h>5)continue;m.zed(x,y)}m.rek(1,1,'urna');m.rek(m.w-2,1,'urna');m.rek(1,m.h-2,m.S.S.vyb);if(rn()<.5)m.rek(gx,gy,'hrob')}},
 hroby:{w:[6,13],h:[4,8],f(m){for(let y=0;y<m.h;y+=2)for(let x=y%4?1:0;x<m.w;x+=2)if(rn()<.82)m.rek(x,y,rn()<.13?'hrob':los(['nahrob','nahrob','krizek']))}},
 stromy:{w:[5,10],h:[4,7],f(m){for(let i=0,n=m.w*m.h/9;i<n;i++)m.rek(ri(0,m.w-1),ri(0,m.h-1),rn()<.6?'stromN':'ker')}},
 ploty:{w:[7,13],h:[5,8],f(m){const k=ri(0,2),a=m.w>>1;if(k==0){for(let x=0;x<m.w;x++)if(Math.abs(x-a)>1){m.zed(x,0);m.zed(x,m.h-1)}m.rek(a,m.h>>1,'socha')}else if(k==1){for(let y=0;y<m.h;y+=3)for(let x=0;x<m.w;x++)if((x+y)%6<4)m.zed(x,y)}else{for(let x=0;x<m.w;x++)if(x!=a&&x!=a+1)m.zed(x,m.h>>1);for(let y=0;y<m.h;y++)if(Math.abs(y-(m.h>>1))>1)m.zed(a,y)}}},
 fontana:{w:[5,6],h:[5,5],jen:1,f(m){m.rek((m.w-1)/2,(m.h-1)/2,'fontana');for(const x of[0,m.w-1])for(const y of[0,m.h-1])m.rek(x,y,'ker')}},
 lavice:{w:[7,10],h:[5,9],jen:2,f(m){for(let y=0;y<m.h;y+=2)for(const x of m.w>8?[.5,2.4,m.w-3.4,m.w-1.5]:[.5,m.w-1.5])m.rek(x,y,'lavice',{ry:0});m.obt('koberec',.5,.5,m.h*.9,PI/2)}},
 bedny:{w:[4,7],h:[3,5],f(m){for(let i=0,n=m.w*m.h/3;i<n;i++)m.rek(ri(0,m.w-1),ri(0,m.h-1),rn()<.18?m.S.S.vyb:'bedna')}},
 rakve:{w:[6,10],h:[3,5],f(m){for(let x=0;x<m.w;x+=2)for(let y=0;y<m.h;y+=2)if(rn()<.8)m.rek(x,y,'rakevO')}},
 hromady:{w:[5,9],h:[4,7],f(m){for(let i=0,n=m.w*m.h/7;i<n;i++)m.rek(ri(0,m.w-1),ri(0,m.h-1),rn()<.75?'hromada':m.S.S.vyb)}},
 houby:{w:[5,9],h:[4,7],f(m){for(let i=0,n=m.w*m.h/6;i<n;i++)m.rek(ri(0,m.w-1),ri(0,m.h-1),rn()<.7?'houba':'houbaV')}},
 skaly:{w:[4,8],h:[3,6],f(m){for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(((x-m.w/2+.5)/(m.w/2))**2+((y-m.h/2+.5)/(m.h/2))**2<.75&&rn()<.85)m.zed(x,y)}},
 sarkofagy:{w:[7,12],h:[3,7],f(m){for(let x=0;x<m.w;x+=3)for(let y=0;y<m.h;y+=3)m.rek(x+.5,y,'sarkofag',{ry:0})}},
 regaly:{w:[6,12],h:[5,9],f(m){if(rn()<.5)for(let x=0;x<m.w;x+=3)for(let y=0;y<m.h;y++)y!=(m.h>>1)&&m.zed(x,y);else for(let y=0;y<m.h;y+=3)for(let x=0;x<m.w;x++)x!=(m.w>>1)&&x!=(m.w>>1)+1&&m.zed(x,y)}},
 // úly a ventily důlního plynu: mechanismy ze síní (mechanismy2.js) i ve volné krajině
 uly:{w:[5,8],h:[3,5],jen:1,f(m){for(const[a,b]of[[.2,.3],[.8,.7]])m.zar('ul',a,b,{a:rn()*6,ob:1});m.rek(m.w-1,0,'ker')}},
 plyny:{w:[6,9],h:[3,5],jen:1,f(m){for(const[a,b]of[[.15,.5],[.5,.25],[.85,.6]])m.zar('plyn',a,b,{a:rn()*6,ob:1})}},
 klece:{w:[5,8],h:[3,5],f(m){for(let x=0;x<m.w;x+=2)for(let y=0;y<m.h;y+=2)rn()<.75&&m.rek(x,y,'klec')}},
 portaly:{w:[3,3],h:[3,3],jen:1,f(m){m.portal=1}}};
// plynulý šum pro okraje mapy a hranice čtvrtí
const sum=()=>{const p=Array.from({length:4},()=>[rn()*9,rn()*9,.1+rn()*.16,.1+rn()*.16]);return(x,y)=>p.reduce((a,[b,c,d,e])=>a+Math.sin(x*d+b+y*.05)*Math.cos(y*e+c-x*.04),0)/4};
// Vyplní S.t (dlaždice) a S.tem (téma dlaždice). Vrací střed (náměstí) a místa zájmu.
import {zaklady} from './ambit.js';
// výřez pro kreslení celku: souřadnice v dlaždicích od levého horního rohu, wx a wz podílem 0–1
export const vyrez=(S,m,a,b,T,pt,r)=>Object.assign(m,{w:a,h:b,S,T,wx:f=>(m.x+f*a)*TS,wz:f=>(m.y+f*b)*TS,dl(x,y,q){const j=S.i(m.x+Math.round(x),m.y+Math.round(y));if(S.t[j]!=1)return;pt.push(j);S.t[j]=q},zed(x,y){m.dl(x,y,6)},rek(x,y,typ,o){S.rek(r,(m.x+x+.5)*TS+(o?0:rn()*.6-.3),(m.y+y+.5)*TS+(o?0:rn()*.6-.3),typ,o)},zar(typ,x,z,o){const v=S.zariz(r,typ,m.wx(x),m.wz(z),o);if(o?.ob)for(const[X,Z,q]of OBST[typ](v))S.ob.push({m:r.id,x:X,z:Z,typ:'_',r:q,hp:1e9,ry:0,s:1,zar:v})},obt(n,x,z,s,ro=0){S.ob_t.push([n,m.wx(x),m.wz(z),s,ro])}});
export function krajina(S,MW,MH,patro,kde){
 const t=S.t.fill(0),tem=S.tem.fill(0),P=kde,TT=TEMATA[P],i=(x,y)=>y*MW+x,n1=sum(),n2=sum(),n3=sum(),X0=MW/2,Y0=MH/2,A=MW/2-4,B=MH/2-4;
 for(let y=3;y<MH-3;y++)for(let x=3;x<MW-3;x++){const d=Math.abs((x-X0)/A)**3.2+Math.abs((y-Y0)/B)**3.2;if(d<.94+n1(x,y)*.34)t[i(x,y)]=1}
 // čtvrtě: rozházená mřížka semínek, sousedé mají různá témata
 const se=[],gx=4,gy=3;for(let y=0;y<gy;y++)for(let x=0;x<gx;x++){const z=[0,1,2,3].filter(q=>!se.some(s=>Math.abs(s.g-x)+Math.abs(s.h-y)<2&&s.k==q)),c=z.length?z:[0,1,2,3],m=Math.min(...c.map(q=>se.filter(s=>s.k==q).length));se.push({g:x,h:y,x:(x+.5+(rn()-.5)*.6)*MW/gx,y:(y+.5+(rn()-.5)*.6)*MH/gy,k:los(c.filter(q=>se.filter(s=>s.k==q).length<=m+1))})}
 const ctv=(x,y)=>{const a=x+n2(x,y)*5,b=y+n3(x,y)*5;let q=1e9,r=se[0];for(const s of se){const d=(s.x-a)**2+(s.y-b)**2;if(d<q){q=d;r=s}}return r};const cv=new Int8Array(MW*MH);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const s=ctv(x,y);cv[i(x,y)]=se.indexOf(s);tem[i(x,y)]=s.k}
 const r={id:0,x0:0,y0:0,x1:MW-1,y1:MH-1,typ:'boj'};S.m=[r];
 // náměstí uprostřed zůstane volné: start a boss
 const vol=new Uint8Array(MW*MH),nam=(x,y)=>((x+.5-X0)/9.5)**2+((y+.5-Y0)/7)**2<1;
 S.pilire=zaklady(t,MW,X0*TS,Y0*TS);
 // rozbité zdi mezi čtvrtěmi
 for(let y=4;y<MH-4;y++)for(let x=4;x<MW-4;x++){const k=i(x,y);if(t[k]!=1||nam(x,y))continue;if((cv[k]!=cv[k+1]||cv[k]!=cv[k+MW])&&n1(x*2.3+40,y*2.3)>.04&&[k-1,k+1,k-MW,k+MW,k-MW-1,k+MW+1].every(q=>t[q]))t[k]=6}
 for(let y=4;y<MH-4;y++)for(let x=4;x<MW-4;x++){const k=i(x,y);if(t[k]==1&&!nam(x,y)&&[k-1,k+1,k-MW,k+MW,k-MW-1,k+MW+1,k-MW+1,k+MW-1].every(q=>t[q]==1))vol[k]=1}
 // Kamenné podpěry a volná osa krypty
 S.opory=new Set;
 for(let y=7;y<=23;y+=4)for(let x=7;x<MW-5;x+=6){
  const k=i(x,y);if(!t[k]||x==43||x==49)continue;
  S.opory.add(k);t[k]=6;vol[k]=0;
 }
 for(let y=10;y<Y0;y++)for(let x=X0-2;x<X0+2;x++){t[i(x,y)]=1;vol[i(x,y)]=0}
 // Volný prostor pro budoucí obry. Místa zájmu i náhodné překážky zůstávají venku.
 const lod=(x,y)=>x>=38&&x<=54&&y>=7&&y<=23;
 for(let y=7;y<=23;y++)for(let x=38;x<=54;x++){t[i(x,y)]=1;vol[i(x,y)]=0}
 S.schranky=new Set;
 for(const y of [13,20])for(const x of [38,54]){
  const k=i(x,y);t[k]=6;vol[k]=0;S.schranky.add(k);
 }
 // dosažitelnost ze středu; nedostupný kout se prorazí nebo zaplní
 const zapl=()=>{const V=new Uint8Array(MW*MH),s=i(X0|0,Y0|0),f=[s];V[s]=1;while(f.length){const k=f.pop();for(const q of[k-1,k+1,k-MW,k+MW])if(!V[q]&&t[q]&&t[q]!=6&&t[q]!=8){V[q]=1;f.push(q)}}return V};
 const doplnit=()=>{for(let p=0;p<60;p++){const V=zapl();let n=0,pr=0;for(let k=MW;k<MW*(MH-1);k++)if(t[k]&&t[k]!=6&&t[k]!=8&&!V[k])n++;if(!n)return;for(let k=MW;k<MW*(MH-1)&&!pr;k++)if(t[k]==6||t[k]==8)for(const[a,b]of[[1,-1],[MW,-MW]])if(V[k+a]&&t[k+b]&&t[k+b]!=6&&t[k+b]!=8&&!V[k+b]||V[k+b]&&t[k+a]&&t[k+a]!=6&&t[k+a]!=8&&!V[k+a]){t[k]=1;pr=1;break}if(!pr){for(let k=0;k<MW*MH;k++)if(t[k]&&t[k]!=6&&t[k]!=8&&!V[k])t[k]=0;return}}};
 doplnit();
 // místa zájmu: paloučky daleko od sebe
 const mista=[];for(let g=0;g<900&&mista.length<18;g++){const x=ri(7,MW-8),y=ri(7,MH-8);let ok=1;for(let b=-2;b<3&&ok;b++)for(let a=-2;a<3;a++)if(t[i(x+a,y+b)]!=1)ok=0;if(!ok||lod(x,y)||nam(x,y)||Math.hypot(x-X0,(y-Y0)*1.2)<13||mista.some(m=>Math.hypot(m.x-x,m.y-y)<11))continue;mista.push({x,y});for(let b=-2;b<3;b++)for(let a=-2;a<3;a++)vol[i(x+a,y+b)]=0}
 S.ob_t=[];const pocS=se.map(()=>({})),plS=se.map(()=>0),cil=se.map((_,k)=>{let n=0;for(let q=0;q<MW*MH;q++)if(vol[q]&&cv[q]==k)n++;return n*(.5+rn()*.12)});
 for(let kolo=0;kolo<60;kolo++)for(let k=0;k<se.length;k++){if(plS[k]>=cil[k])continue;const T=TT[se[k].k],poc=pocS[k],kl=Object.keys(T.cel),v=q=>T.cel[q]*(poc[q]?.5**poc[q]:1);let z=rn()*kl.reduce((a,q)=>a+v(q),0),n=kl[0];for(const q of kl)if((z-=v(q))<0){n=q;break}const C=CELKY[n];if(C.jen&&(poc[n]||0)>=C.jen)continue;
  const a=ri(...C.w),b=ri(...C.h);let m=null;for(let g=0;g<30&&!m;g++){const x=Math.round(se[k].x+(rn()-.5)*MW/gx*1.7),y=Math.round(se[k].y+(rn()-.5)*MH/gy*1.7);if(x<4||y<4||x+a>MW-4||y+b>MH-4)continue;let ok=1;for(let q=0;q<b&&ok;q++)for(let p=0;p<a;p++){const j=i(x+p,y+q);if(!vol[j]||cv[j]!=k){ok=0;break}}if(ok)m={x,y}}if(!m)continue;
  vyrez(S,m,a,b,T,[],r);C.f(m);
  if(m.portal)(S.port||(S.port=[])).push([m.wx(.5),m.wz(.5)]);poc[n]=(poc[n]||0)+1;plS[k]+=(a+1)*(b+1);for(let q=-1;q<=b;q++)for(let p=-1;p<=a;p++)vol[i(m.x+p,m.y+q)]=0}
 doplnit();const pq=mich(S.port||[]);S.port=null;while(pq.length>1){const a=pq.pop(),b=pq.pop();S.zariz(r,'portal',a[0],a[1],{b})}
 // drobnosti: okraje a volné plochy
 for(let y=3;y<MH-3;y++)for(let x=3;x<MW-3;x++){const k=i(x,y);if(t[k]!=1||nam(x,y)||lod(x,y)||Math.abs(x+.5-X0)<2&&y>=10&&y<Y0||mista.some(m=>Math.abs(m.x-x)<3&&Math.abs(m.y-y)<3))continue;const T=TT[tem[k]],ok=[k-1,k+1,k-MW].some(q=>!t[q]||t[q]==6),q=rn();if(ok?q<.17:vol[k]&&q<.03){const typ=rn()<.16?S.S.vyb:rn()<.25?'urna':los(T.roz);if(S.volno(r,x,y))S.rek(r,(x+.5)*TS,(y+.5)*TS,typ)}}
 // lampy na náměstí
 for(let a=0;a<6;a++)S.rek(r,(X0+Math.cos(a*1.047+.23)*7.6)*TS,(Y0+Math.sin(a*1.047+.5)*5.4)*TS,S.S.vyb);
 return{cx:X0*TS,cz:Y0*TS,mista:mich(mista).map(m=>({x:(m.x+.5)*TS,z:(m.y+.5)*TS}))}}
