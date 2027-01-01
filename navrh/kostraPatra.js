// Společná kostra generovaných pater: z popisu stylu postaví celé patro v pevném pořadí a nakonec ho zkontroluje podle pravidel. Styly jsou v planKrypty.js, planVes.js a dalších.
// Styl: kde, jm (úkol v planHra.js), boss {w,h,c,pas,druh,n,tem,brana = posun brány od středu na jih}, druhy {klic:{n:[jména],r:[rx,rz],rezy}}, nutne (druhy, které úkol potřebuje), nBoj,
// predpoli, straz, kram, udalost, zakouti, start (n, druh, rx, rz, tem), rozloz (volby generátoru), cesty [šířka hlavní, šířka vedlejší, téma], obsah {druh: f(P,m,l)}, ukol(P,L) vrací chybu nebo nic, deli, vchod, ozdoby, plot pokladny, K (další vlastnosti plánu).
import{rn,rs,ri,los,mich}from'./plan.js';import{rozloz}from'./generator.js';import{rozpis,over}from'./pravidlaPatra.js';import{dejTajemstvi}from'./tajnostiPlan.js';
const{PI,abs,min,max,hypot,sin,cos}=Math,MW=92;
export function postavPatro(S,Y){const zle=t=>({plan:{chyba:[t]}}),G=S.C?.G,patro=G?.patro||0,B=Y.boss,jm=q=>Array.isArray(q.n)?los(q.n):q.n;
 // ---- seznam míst ----
 const nut=Y.nutne||[],boj=[...nut,...mich(Object.keys(Y.druhy).filter(k=>!nut.includes(k)))].slice(0,ri(...Y.nBoj)),mi=[{role:'predpoli',typ:'boj',...Y.predpoli,n:jm(Y.predpoli)}];
 for(const d of mich(boj)){const q=Y.druhy[d];mi.push({typ:'boj',n:jm(q),druh:d,rx:q.r[0],rz:q.r[1],tem:q.tem})}
 for(const[t,q]of[['straz',Y.straz],['kram',Y.kram],['udalost',Y.udalost]])mi.push({typ:t,odb:1,...q,n:jm(q)});if(Y.zakouti&&rn()<.55)mi.push({typ:'boj',odb:1,min:26,...Y.zakouti,n:jm(Y.zakouti)});mi.push({role:'start',typ:'start',...Y.start,n:jm(Y.start)});
 const P=rozloz(S,{kde:Y.kde,boss:B,mista:mi,...Y.rozloz});if(!P)return zle('tvar');const{L}=P,st=L[L.length-1].m,pre=L[0].m,bo=P.boss_,mb=P.zmb,bz=bo.z+(B.brana||B.h);P.start_=st;P.jm=Y.jm;P.zona0=pre;
 const[w1,w2,tc]=Y.cesty;for(const e of P.hrany_)P.cesta(e.cara,e.hl?w1:w2,tc,{volno:(e.hl?w1:w2)+.5});for(const l of L)P.volno([[l.x,l.z],[l.x+.1,l.z]],3);P.volno([[bo.x,bz],[bo.x,bz+6+(B.pas||2)]],B.hraz?B.hraz-.5:4);
 const br=P.brana(mb,bo.x,bz,'z');P.brana=Object.assign((m,x,z,o='z')=>Object.getPrototypeOf(P).brana.call(P,m,x,z,o),{x:br.x,z:br.z});
 // ---- pomůcky, které potřebuje obsah i tajemství ----
 const znovu=()=>{P.D_=P.kraj();for(const m of P.M)delete m.dlz};
 P.dlazdice=m=>m.dlz||(m.dlz=[...Array(6072).keys()].filter(k=>S.rm[k]==m.id));P.nejCesta=(x,z)=>{let w=null,n=1e9;for(const c of P.cesty)for(const q of c){const d=hypot(q[0]-x,q[1]-z);if(d<n&&d>5){n=d;w=q}}return w};
 // směr od vchodu ven, nejraději dolů, ať je na něj vidět; vrací bod na okraji a úhel
 const ven=a=>{let x=st.x,z=st.z,n=0;while(S.t[P.i(x,z)]&&n++<60){x+=sin(a);z+=cos(a)}return[x,z,n]},sm=[0,0,PI/2,-PI/2,PI/4,-PI/4,PI].map(a=>({a,v:ven(a)})).filter(q=>q.v[0]>5&&q.v[0]<179&&q.v[1]>5&&q.v[1]<127&&[3,6].every(d=>!S.t[P.i(q.v[0]+sin(q.a)*d,q.v[1]+cos(q.a)*d)])).sort((p,q)=>abs(p.a)*3+p.v[2]-abs(q.a)*3-q.v[2])[0];if(!sm)return zle('vchod');P.vch=[sm.v[0]-sin(sm.a)*1.2,sm.v[1]-cos(sm.a)*1.2,sm.a];
 Y.vchod?.(P,st,P.vch);Y.deli?.(P,L,P.vch);if(Y.voda){Y.voda(P,L);P.zatop(st)}znovu();
 // ---- pokladna: ohrádka s mříží uvnitř některého většího místa ----
 // nebo komora za hranicí místa (poklad.ven), dveře má vždy na jih
 if(Y.poklad.ven){const pk=P.zona('poklad',{n:Y.poklad.n,x:0,z:0});let w=null;for(const l of mich(L.slice(1,-1).filter(l=>['boj','straz'].includes(l.m.typ))))if(!w)for(const k of mich(P.dlazdice(l.m))){if(S.t[k]!=1||S.t[k+1]!=1||S.rm[k+1]!=l.m.id||S.t[k+MW]!=1||S.t[k-MW]||S.t[k+1-MW])continue;const x0=k%MW-2,z1=(k/MW|0)-2;let ok=x0>3&&x0<MW-10&&z1>7;for(let b=-5;b<=1&&ok;b++)for(let a=-1;a<=6;a++){const q=(z1+b)*MW+x0+a;if(S.t[q]&&!(b==1)||b<1&&P.zB((x0+a)*2+1,(z1+b)*2+1,(B.pas||2)+1)){ok=0;break}}if(ok){w=[x0,z1,k];break}}if(!w)return zle('pokladna');const[x0,z1]=w;for(let b=-3;b<=0;b++)for(let a=0;a<6;a++){const q=(z1+b)*MW+x0+a;S.t[q]=1;S.rm[q]=pk.id;S.tem[q]=Y.poklad.tem??2}pk.x=(x0+3)*2;pk.z=(z1-1)*2;P.brana(pk,(x0+3)*2,(z1+1)*2+1);P.volno([[pk.x,pk.z+5],[pk.x,pk.z+8]],2);znovu()}
 else{const pk=P.zona('poklad',{n:Y.poklad.n,x:0,z:0}),q=Y.poklad;let w=null;for(const l of mich(L.slice(1,-1).filter(l=>l.m.typ=='boj'&&!l.odb&&!(Y.bezPokladu||[]).includes(l.druh)))){for(const c of mich(P.dlazdice(l.m)).slice(0,60)){const x=c%MW*2,z=(c/MW|0)*2+1;let ok=1;for(let b=-6;b<=8&&ok;b+=2)for(let a=-7;a<=7;a+=2){const k=P.i(x+a,z+b);if(S.rm[k]!=l.m.id||S.t[k]!=1||b<6&&P.holo.has(k)){ok=0;break}}if(ok){w=[x,z];break}}if(w)break}if(!w)return zle('pokladna');pk.x=w[0];pk.z=w[1];P.pln(pk,(x,z)=>abs(x-w[0])<6&&abs(z-w[1])<4,q.tem??2);P.hraz([[w[0]-6,w[1]-5],[w[0]-6,w[1]+4],[w[0]+6,w[1]+4],[w[0]+6,w[1]-5],[w[0]-6,w[1]-5]],{n:q.plot,l:q.l||2.4,t:9,sir:1.1,otv:[[w[0],w[1]+4,2.2]],kon:q.sloup||null});P.brana(pk,w[0],w[1]+3.5);znovu()}
 // ---- obsah míst ----
 for(const l of L)l.m.rezy=Y.druhy[l.druh]?.rezy||(l.druh==Y.straz.druh?['stoji']:['modli','stoji']);pre.kam=[bo.x,bz-3];Y.bossObsah(P,mb,bo);for(const l of L)Y.obsah[l.druh]?.(P,l.m,l,bo);if(Y.zaver)Y.zaver(P,L);
 if(P.obejdi(st),!P.dojde(br.x,br.z+3,2))return zle('brána');{const u=P.rozsir(st,B.most?[mb]:[]);if(u.length)return zle('úzká cesta: '+(u[0].n||u[0].typ));znovu()}P.hotovo(st);
 // ---- úkol, truhly, studna, oltář ----
 P.veci=[];P.zvonky=P.zvonky||[];P.ukolMista=[];const ch=Y.ukol(P,L);if(ch)return zle(ch);pre.hlavni=1;P.obejdi(st);const ru=()=>[...P.veci,...P.zvonky,...P.ukolMista];
 const dej=(typ,l,o={})=>{for(const m of l){const q=P.misto(m,1.6,{cesta:0,kraj:1,od:ru(),l:16,...o});if(q){P.veci.push({typ,x:q[0],z:q[1],m,mimo:!m.cesta});return 1}}return 0},vse=mich(P.M.filter(m=>['boj','straz'].includes(m.typ))),sta=vse.filter(m=>!m.cesta);for(let i=0;i<4;i++)dej('truhla',mich(i<2?sta:vse));if(P.obet)P.veci.push({typ:'oltar',obet:1,x:P.obet.x,z:P.obet.z,m:P.obet.m,mimo:!P.obet.m.cesta});for(const t of rn()<.6?['studna','oltar']:[los(['studna','oltar'])])if(t!='oltar'||!P.obet)dej(t,mich(vse),{l:12});
 Y.ozdoby?.(P,L);
 // ---- tajemství, houfy, kontrola ----
 P.obejdi(st);const ta=dejTajemstvi(P,Y.kde,patro,S.nechciTaj?.()||[],S.pevnyTaj?.());Object.assign(P,Y.K?.(P,bo)||{});
 P.H=[];for(const m of P.M)m.dv=[];const K=P.hotovo(st,{boss:mb,brana:br,zkratka:null,tt:Y.tt});if(ta?.zed){const h={id:P.H.length,a:ta.m,b:ta.T,L:ta.m,R:ta.T,osa:'x',c:0,od:0,po:0,k:ta.zed,zed:ta.zed,tajna:1,br:[],x:ta.x,z:ta.z,lane:()=>[]};P.H.push(h);ta.m.dv.push(h);ta.T.dv.push(h);ta.T.dal=9}
 P.obejdi(st);rozpis(P,Y.kde);P.chyba=P.souvisla(st,P.ukolMista.map(v=>[v.x,v.z]));const v=over(P);if(!v.length)for(const m of P.rozsir(st,B.most?[mb]:[],.95,1))v.push('úzká cesta na konci: '+(m.n||m.typ));if(v.length)P.chyba=[...(P.chyba||[]),...v];else Y.hotovo?.(P);return K}
