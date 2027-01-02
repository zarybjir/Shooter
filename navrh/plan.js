// Plán patra: kreslicí nástroje, kterými se staví souvislé mapy (planKrypty.js a další). Vše je ve světových jednotkách, dlaždice mají 2.
// Zóna je totéž co místnost kobky (m v G.mist): má id, druh, střed a dlaždice v S.rm, ale libovolný tvar, a na sousedy navazuje přímo.
// Dlaždice: 0 nic, 1 podlaha, 2 otevřená brána, 3 voda, 5 zavřená brána, 6 plná hráz, 8 propast, 9 nízká hráz (nejde přes ni, ale vidí se a střílí přes ni).
const TS=2;
const{PI,abs,min,max,hypot,floor,round,sin,cos,atan2,sqrt}=Math,MW=92,MH=66;
export const rn=()=>Math.random(),rs=(a,b)=>a+rn()*(b-a),ri=(a,b)=>a+(rn()*(b-a+1)|0),los=a=>a[rn()*a.length|0],mich=a=>{for(let i=a.length-1;i>0;i--){const j=rn()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// vzdálenost bodu od lomené čáry a směr nejbližšího úseku
export function odCary(x,z,b){let q=1e9,a=0,s=0,u=0;for(let i=0;i<b.length-1;i++){const[ax,az]=b[i],[bx,bz]=b[i+1],dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz||1e-9,t=max(0,min(1,((x-ax)*dx+(z-az)*dz)/l)),d=hypot(ax+dx*t-x,az+dz*t-z);if(d<q){q=d;a=atan2(dx,dz);u=s+t*sqrt(l)}s+=sqrt(l)}return[q,a,u]}
// rozdělí čáru na body po stejných krocích: [x, z, směr, délka od začátku]
export function kroky(b,k){const r=[];let zb=k/2,s=0;for(let i=0;i<b.length-1;i++){const[ax,az]=b[i],[bx,bz]=b[i+1],l=hypot(bx-ax,bz-az),a=atan2(bx-ax,bz-az);while(zb<=l){r.push([ax+(bx-ax)*zb/l,az+(bz-az)*zb/l,a,s+zb]);zb+=k}zb-=l;s+=l}return r}
// hladká čára přes body
export function hladce(b,n=6){const r=[],g=i=>b[max(0,min(b.length-1,i))];for(let i=0;i<b.length-1;i++){const[a,c,d,e]=[g(i-1),g(i),g(i+1),g(i+2)];for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*c[j]+(d[j]-a[j])*t+(2*a[j]-5*c[j]+4*d[j]-e[j])*t*t+(3*c[j]-a[j]-3*d[j]+e[j])*t*t*t);r.push([f(0),f(1)])}}r.push(b[b.length-1]);return r}
export class Plan{
constructor(S,kde){this.S=S;this.kde=kde;S.t.fill(0);S.tem.fill(0);S.rm.fill(-1);S.pilire=new Set;S.opory=new Set;S.schranky=new Set;S.ob_t=[];S.port=null;S.jamy0=[];S.brany=[];S.m=[{id:0,x0:0,y0:0,x1:MW-1,y1:MH-1,typ:'boj'}];
 this.M=[];this.H=[];this.stav=[];this.sv=[];this.bezZdi=new Set;this.bezVrchu=new Set;this.cary=[];this.skup=[];this.holo=new Set}
i(x,z){return floor(z/TS)*MW+floor(x/TS)}
uvnitr(x,z){return x>TS&&z>TS&&x<(MW-1)*TS&&z<(MH-1)*TS}
tile(x,z){return x<0||z<0||x>=MW*TS||z>=MH*TS?0:this.S.t[this.i(x,z)]}
// projde dlaždice v obdélníku, f dostane střed dlaždice a její číslo
*dlazd(x0=0,z0=0,x1=MW*TS,z1=MH*TS){for(let b=max(1,floor(z0/TS));b<min(MH-1,z1/TS);b++)for(let a=max(1,floor(x0/TS));a<min(MW-1,x1/TS);a++)yield[a*TS+1,b*TS+1,b*MW+a]}
// nová zóna; o: n jméno, x a z střed (místo odměny), další vlastnosti jako u místnosti
zona(typ,o={}){const m={id:this.M.length,typ,dv:[],sir:1,dal:0,plan:1,...o};this.M.push(m);return m}
// podlaha zóny: kde f(x,z) platí; tem číslo nebo funkce
pln(m,f,tem=0){const{S}=this;for(const[x,z,k]of this.dlazd())if(f(x,z)){S.t[k]=1;S.rm[k]=m.id;S.tem[k]=typeof tem=='function'?tem(x,z):tem}return m}
// jen přebarví podlahu
barva(f,tem){const{S}=this;for(const[x,z,k]of this.dlazd())if(S.t[k]&&f(x,z))S.tem[k]=tem}
// změní druh podlahy (voda 3, propast 8)
vloz(f,q){const{S}=this;for(const[x,z,k]of this.dlazd())if(S.t[k]==1&&!this.holo.has(k)&&f(x,z))S.t[k]=q}
// pruh, ve kterém nesmí nic překážet (cesty, průchody)
volno(b,r){for(const[,,k]of this.pruh(b,r))this.holo.add(k)}
// dlaždice do vzdálenosti r od čáry: [x, z, číslo, vzdálenost, délka od začátku]
pruh(b,r){const v=new Map;let s=0;for(let i=0;i<b.length-1;i++){const[ax,az]=b[i],[bx,bz]=b[i+1],l=hypot(bx-ax,bz-az)||1e-6;for(let p=0;p<=l;p+=.8){const x=ax+(bx-ax)*p/l,z=az+(bz-az)*p/l;for(let c=floor((z-r)/TS);c<=(z+r)/TS;c++)for(let a=floor((x-r)/TS);a<=(x+r)/TS;a++){if(a<1||c<1||a>=MW-1||c>=MH-1)continue;const d=hypot(a*TS+1-x,c*TS+1-z),k=c*MW+a,q=v.get(k);if(d<r&&(!q||d<q[3]))v.set(k,[a*TS+1,c*TS+1,k,d,s+p])}}s+=l}return v.values()}
// ulice: podlaha zóny v pruhu šířky 2r podél čáry
ulice(m,b,r,tem=0){const{S}=this;for(const[,,k]of this.pruh(b,r)){S.t[k]=1;S.rm[k]=m.id;S.tem[k]=tem}}
// domy: prázdné dlaždice kolem ulic pokryje střechami. jz = dům má průčelí do ulice na jihu (střecha stojí, dokud je hrdina před ním), jinak leží nízko.
domy(hl=3){const{S}=this,V=new Uint8Array(MW*MH),p=(x,y)=>x>0&&y>0&&x<MW-1&&y<MH-1&&S.t[y*MW+x]>0;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(S.t[y*MW+x]||this.bezZdi.has(y*MW+x))continue;let n=9;for(let b=-hl;b<=hl;b++)for(let a=-hl;a<=hl;a++)if(p(x+a,y+b))n=min(n,max(abs(a),abs(b)));if(n<=hl)V[y*MW+x]=1}
 const vel=[[4,3],[3,4],[3,3],[4,2],[2,4],[3,2],[2,3],[2,2],[2,1],[1,2],[1,1]];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!V[y*MW+x])continue;const l=rn()<.5?vel:[vel[2],vel[0],vel[1],...vel.slice(3)];for(const[w,h]of l){let ok=1;for(let b=0;b<h&&ok;b++)for(let a=0;a<w;a++)if(x+a>=MW||y+b>=MH||!V[(y+b)*MW+x+a]){ok=0;break}if(!ok)continue;let j=0,s=0;for(let b=0;b<h;b++)for(let a=0;a<w;a++)V[(y+b)*MW+x+a]=0;for(let a=0;a<w;a++){if(p(x+a,y+h))j++;if(p(x+a,y-1))s++}
  const q=w>=h,m=q?[w,h]:[h,w];this.stav.push({n:'strecha'+m.join(''),x:(x+w/2)*TS,z:(y+h/2)*TS,a:(q?0:PI/2)+(rn()<.5?PI:0),s:1,sy:rs(.85,1.15),dum:1,jz:j>0&&w>1,hl:h,c:los([[1,1,1],[.86,.94,.98],[1.1,.96,.88],[.9,1,.92]])});break}}}
// skalní okraj jeskyní místo rovných zdí: kus skály na každé prázdné dlaždici u podlahy. Na jihu nízký, ať nezakrývá, na severu vysoký. n = předpona modelu, k = počet obměn, jen(x,z) = kde
okraj(n,k,jen){const{S}=this,p=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&S.t[y*MW+x]>0;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;if(S.t[i]||jen&&!jen(x*TS+1,y*TS+1))continue;let bl=9,jih=0,sev=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++)if(p(x+a,y+b)){bl=min(bl,max(abs(a),abs(b)));if(b>0)jih=1;if(b<0)sev=1}if(bl>2)continue;this.bezZdi.add(i);if(bl==2&&(x+y)%2)continue;const v=bl>1?1.25:1,h=jih&&!sev?rs(1,1.45)*v:sev&&!jih?rs(.34,.5):rs(.55,.85);this.stav.push({n:n+ri(0,k-1),x:x*TS+1+rs(-.3,.3),z:y*TS+1+rs(-.3,.3)-(jih?.25:0)+(sev&&!jih?.3:0),a:rn()*6.28,s:rs(.95,1.2),sy:h})}}
// cesta: přebarví pruh šířky 2r (tem null = jen ho nechá volný), po stranách položí obrubník a lampy
cesta(b,r,tem,o={}){const{S}=this;if(tem!=null)for(const[x,z,k,d]of this.pruh(b,r+1))if(S.t[k]&&d<r+.6*sin(x*.9)*cos(z*.7)&&(o.jen==null||S.tem[k]==o.jen))S.tem[k]=tem;this.volno(b,o.volno??r+.4)}
lemy(b,r,n,l=2.4,krom=()=>false){for(const s of[-1,1])for(const[x,z,a]of kroky(b.map((p,i)=>{const q=b[min(b.length-1,i+1)],w=b[max(0,i-1)],c=atan2(q[0]-w[0],q[1]-w[1]);return[p[0]+cos(c)*r*s,p[1]-sin(c)*r*s]}),l))if(this.tile(x,z)==1&&!krom(x,z)&&/* kde na cestu navazuje jiná, obrubník není */this.S.tem[this.i(x+cos(a)*1.5*s,z-sin(a)*1.5*s)]!=0)this.stav.push({n,x,z,a:a-PI/2,s:1,sy:1})}
// hráz podle čáry: n model (délka l podél osy X), t druh dlaždice, sir polovina šířky, kde se nepustí; otv = [[x,z,poloměr]] průchody, zdi = nábytek uprostřed místa, zeď za ním zůstane
hraz(b,{n,l=2.4,t=6,sir=1.3,otv=[],s=1,sy=1,zn=0,kon=null,c,zdi=0}){const{S}=this;this.cary.push({b,otv,t});let x0=1e9,z0=1e9,x1=0,z1=0;for(const[x,z]of b){x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}const o=(x,z,r=0)=>otv.some(q=>hypot(q[0]-x,q[1]-z)<q[2]+r);
 for(const[x,z,k,d]of this.pruh(b,sir+2.2)){if(d<sir&&!o(x,z)&&(S.t[k]==1||S.t[k]==9||S.t[k]==3)){S.t[k]=t;if(t==6)S.pilire.add(k);this.bezZdi.add(k)}else if(!zdi&&d<sir+2.2&&!S.t[k])this.bezZdi.add(k)}
 if(n)for(const[x,z,a]of kroky(b,l))if(!o(x,z,-.2))this.stav.push({hraz:1,n,x,z,a:a-PI/2+(zn?PI:0),s,sy,c});
 if(kon)for(const[x,z,r]of otv){const[,a]=odCary(x,z,b);for(const q of[-1,1])this.st(kon,x+sin(a)*r*q,z+cos(a)*r*q,{a:a-PI/2,r:.7})}}
// velký model; r = poloměr překážky, rr = [[dx,dz,r]] více překážek v natočení modelu
st(n,x,z,o={}){const{S}=this,a=o.a||0,v={n,x,z,a,s:o.s||1,sy:o.sy||o.s||1,y:o.y||0,c:o.c,rx:o.rx||0,dal:o.dal||0,strecha:o.strecha};this.stav.push(v);const po=[],p=(X,Z,r)=>{const ob={m:0,x:X,z:Z,typ:'_',r,hp:1e9,ry:0,s:1,st:v};po.push(ob);S.ob.push(ob)};(this.vob||(this.vob=new Map)).set(v,po);if(o.r)p(x,z,o.r);for(const[dx,dz,r]of o.rr||[])p(x+(dx*cos(a)+dz*sin(a))*v.s,z+(dz*cos(a)-dx*sin(a))*v.s,r*v.s);return v}
volne(x,z,r=.8){const{S}=this;if(this.tile(x,z)!=1)return false;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.tile(x+a*r,z+b*r)!=1)return false;return!S.ob.some(o=>hypot(o.x-x,o.z-z)<o.r+r)}
// rozbitný předmět, jen na volném místě a mimo cesty
rek(typ,x,z,o,r=.9){if(!this.volne(x,z,r)||!o?.i&&this.holo.has(this.i(x,z)))return false;this.S.rek(this.S.m[0],x,z,typ,o);return true}
// brána dvě dlaždice široká: střed na hraně dlaždic; osa 'x' = prochází se podél x. Patří zóně m, kterou zavírá.
brana(m,x,z,osa){const{S}=this,X=round(x/TS),Z=round(z/TS),k=osa=='x'?[S.i(floor(x/TS),Z-1),S.i(floor(x/TS),Z)]:[S.i(X-1,floor(z/TS)),S.i(X,floor(z/TS))],g={m,k,x:osa=='x'?floor(x/TS)*TS+1:X*TS,z:osa=='x'?Z*TS:floor(z/TS)*TS+1,ry:osa=='x'?PI/2:0,y:0,zav:0,zam:0,osa};for(const q of k){S.t[q]=2;S.pilire.delete(q);this.holo.add(q)}S.brany.push(g);return g}
// břehy, na které se nedá dojít suchou nohou, zaplaví voda
zatop(st){const{S}=this,V=new Uint8Array(MW*MH),f=[this.i(st.x,st.z)];V[f[0]]=1;while(f.length){const k=f.pop();for(const q of[k+1,k-1,k+MW,k-MW])if(!V[q]&&(S.t[q]==1||S.t[q]==2)){V[q]=1;f.push(q)}}for(let k=0;k<MW*MH;k++)if(S.t[k]==1&&!V[k])S.t[k]=3}
svetlo(x,z,r,c,i,y=1.6){this.sv.push({x,z,r,c,i,y})}
// skupina nepřátel: rez = stoji, spi, modli, hlidka; cesta = body hlídky
skupina(m,x,z,o={}){this.skup.push({m,x,z,rez:'stoji',r:3.4,pod:1,...o})}
// dopočítá hranice zón, sousedství a vrátí popis patra
hotovo(start,o={}){const{S,M,H}=this;
 for(const m of M){let x0=99,y0=99,x1=0,y1=0;for(let k=0;k<MW*MH;k++)if(S.rm[k]==m.id){const x=k%MW,y=k/MW|0;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}Object.assign(m,{x0,y0,x1,y1,w:x1-x0+1,h:y1-y0+1,tem:S.tem[this.i(m.x,m.z)]})}
 const S_=new Map,pr=q=>q==1||q==2||q==3;for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const k=y*MW+x,a=S.rm[k];if(a<0||!pr(S.t[k]))continue;for(const q of[k+1,k+MW]){const b=S.rm[q];if(b<0||b==a||!pr(S.t[q]))continue;const j=min(a,b)+','+max(a,b);if(!S_.has(j))S_.set(j,[]);S_.get(j).push(k,q)}}
 for(const[j,k]of S_){const[a,b]=j.split(',').map(i=>M[i]),K=new Set(k),x=[...K].reduce((s,q)=>s+q%MW,0)/K.size,y=[...K].reduce((s,q)=>s+(q/MW|0),0)/K.size,h={id:H.length,a,b,L:a,R:b,osa:abs(a.x-b.x)>abs(a.z-b.z)?'x':'z',c:0,od:0,po:0,k:[...K],br:[],x:(x+.5)*TS,z:(y+.5)*TS,lane:()=>[...K].map(q=>[q%MW,q/MW|0])};H.push(h);a.dv.push(h);b.dv.push(h)}
 for(const g of S.brany){const h=H.find(h=>(h.a==g.m||h.b==g.m)&&h.k.some(q=>g.k.includes(q)||g.k.includes(q-1)||g.k.includes(q+1)||g.k.includes(q-MW)||g.k.includes(q+MW)));g.h=h||H[0];g.h.br.push(g)}
 const d=new Map([[start,0]]),f=[start];for(const m of f)for(const h of m.dv){const q=h.a==m?h.b:h.a;if(!d.has(q)){d.set(q,d.get(m)+1);f.push(q)}}for(const m of M)m.dal=d.get(m)??9;this.brehy();
 return{cx:start.x,cz:start.z,mista:[],mist:M,hrany:H,kobka:1,plan:Object.assign(this,o)}}
// Velká propast se na mapě nekreslí jako plocha, čáru dostane jen její břeh: obejde dlaždice země a body dá do půlek hran, rohy se tím zkosí.
brehy(){const{S}=this,V=this.velka=new Set,bl=new Uint8Array(MW*MH);for(let k=0;k<MW*MH;k++){if(S.t[k]!=8||bl[k])continue;const f=[k];bl[k]=1;for(const q of f)for(const d of[1,-1,MW,-MW])if(S.t[q+d]==8&&!bl[q+d]){bl[q+d]=1;f.push(q+d)}if(f.length>120)for(const q of f)V.add(q)}
 const pud=k=>S.t[k]==1||S.t[k]==2||S.t[k]==3||S.t[k]==5,dal=new Map,W=MW+1,hr=(a,b)=>{if(!dal.has(a))dal.set(a,[]);dal.get(a).push(b)};for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const k=y*MW+x;if(!pud(k))continue;const a=y*W+x;if(V.has(k-MW))hr(a,a+1);if(V.has(k+1))hr(a+1,a+1+W);if(V.has(k+MW))hr(a+1+W,a+W);if(V.has(k-1))hr(a+W,a)}
 const od=new Map;for(const l of dal.values())for(const b of l)od.set(b,(od.get(b)||0)+1);const jdi=z=>{const c=[z];let k=z;while(dal.get(k)?.length){k=dal.get(k).pop();c.push(k);if(k==z)break}const b=[];for(let i=1;i<c.length;i++)b.push([(c[i-1]%W+c[i]%W),((c[i-1]/W|0)+(c[i]/W|0))]);const uz=k==z,n=b.length;for(let w=0;w<2&&n>4;w++){const p=b.map(q=>[...q]);for(let i=0;i<n;i++){if(!uz&&(!i||i==n-1))continue;const u=p[(i+n-1)%n],v=p[(i+1)%n];b[i]=[(u[0]+2*p[i][0]+v[0])/4,(u[1]+2*p[i][1]+v[1])/4]}}if(uz)b.push(b[0]);if(n>1)this.cary.push({b,otv:[],t:8})};
 for(const k of[...dal.keys()])while((dal.get(k)?.length||0)>(od.get(k)||0))jdi(k);for(const k of[...dal.keys()])while(dal.get(k)?.length)jdi(k)}
// dojde se od vchodu do středu každé zóny a ke každému místu v seznamu? (mřížka po metru, brány se počítají jako otevřené); zároveň spočítá vzdálenost pěšky
souvisla(start,mista=[]){const zle=(this.obejdi(start),this.M.filter(m=>m.typ!='tajna'&&!this.dojde(m.x,m.z,1)).map(m=>m.n||m.typ)).concat(mista.filter(([x,z])=>!this.dojde(x,z,2)).map(q=>'místo '+q.join()));return zle.length?zle:null}
obejdi(start){const{S}=this,W=MW*2,H=MH*2,B=new Uint8Array(W*H),V=new Uint8Array(W*H),D=this.DP=new Int16Array(W*H).fill(-1);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const q=S.t[y*MW+x];if(!(q==1||q==2||q==4))for(const k of[0,1,W,W+1])B[y*2*W+x*2+k]=1}
 for(const o of S.ob){if(o.plo||o.hp<1e6)continue;const r=o.r+.45;for(let z=floor(o.z-r);z<=o.z+r;z++)for(let x=floor(o.x-r);x<=o.x+r;x++)if(x>=0&&z>=0&&x<W&&z<H&&hypot(x+.5-o.x,z+.5-o.z)<r)B[z*W+x]=1}
 const f=[floor(start.z)*W+floor(start.x)];V[f[0]]=1;D[f[0]]=0;for(let i=0;i<f.length;i++){const k=f[i];for(const q of[k-1,k+1,k-W,k+W])if(!V[q]&&!B[q]){V[q]=1;D[q]=D[k]+1;f.push(q)}}this.V=V}
// Do každého místa má vést cesta široká aspoň 2r: najde nejméně těsnou cestu a v úzkém místě uklidí věc, otevře plůtek nebo odtesá zeď. Obvod z modelů (bezZdi u prázdna) nechá být. Vrátí místa, kam se dost široko nedojde (jen = nic neopravuje).
rozsir(start,krom=[],r=1.3,jen=0){const{S}=this,W=MW*2,H=MH*2,N=W*H,kr=[1,-1,W,-W],zav=new Set(this.M.filter(m=>m.typ=='poklad'||m.typ=='boss').map(m=>m.id));let zb=[];for(let kolo=0;kolo<14;kolo++){const B=new Uint8Array(N),B0=new Uint8Array(N),pr=q=>q>0&&q<6;
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const px=X+.5,pz=Y+.5,c=Y*W+X;if(!pr(S.t[(Y>>1)*MW+(X>>1)])){B0[c]=B[c]=1;continue}for(let b=-1;b<2&&!B[c];b++)for(let a=-1;a<2;a++){const x=(X>>1)+a,y=(Y>>1)+b;if(x>=0&&y>=0&&x<MW&&y<MH&&pr(S.t[y*MW+x]))continue;if(hypot(px-max(x*2,min(x*2+2,px)),pz-max(y*2,min(y*2+2,pz)))<r){B[c]=1;break}}}
  for(const o of S.ob)if(!o.plo&&o.hp>=1e6){const q=o.r+r;for(let z=max(0,floor(o.z-q));z<=min(H-1,o.z+q);z++)for(let x=max(0,floor(o.x-q));x<=min(W-1,o.x+q);x++){const d=hypot(x+.5-o.x,z+.5-o.z);if(d<q)B[z*W+x]=1;if(d<o.r+.45)B0[z*W+x]=1}}
  const D=new Int32Array(N).fill(1e9),od=new Int32Array(N),z0=floor(start.z)*W+floor(start.x);let vl=[z0],dal=[];D[z0]=0;for(let c=0;vl.length;c++){for(let i=0;i<vl.length;i++){const k0=vl[i];if(D[k0]<c)continue;for(const d of kr){const k=k0+d;if(k<0||k>=N||B0[k])continue;const q=c+B[k];if(q<D[k]){D[k]=q;od[k]=k0;(q>c?dal:vl).push(k)}}}vl=dal;dal=[]}
  const blizko=m=>{let k=-1,n=1e9;for(let b=-3;b<4;b++)for(let a=-3;a<4;a++){const q=(floor(m.z)+b)*W+floor(m.x)+a;if(D[q]<n){n=D[q];k=q}}return[k,n]};zb=this.M.filter(m=>m.typ!='tajna'&&!krom.includes(m)&&blizko(m)[1]>0);if(!zb.length||jen)break;
  // těsná místa na cestách k nim
  const T=new Set;for(const m of zb){let[k]=blizko(m);for(let i=0;k>=0&&k!=z0&&i<2e3;i++){if(B[k])T.add(k);k=od[k]}}let zm=0;
  for(const c of T){const x=c%W+.5,z=(c/W|0)+.5;
   for(const[v,l]of this.vob||[])if(l.length&&l.every(o=>o.r<2.5)&&l.some(o=>hypot(o.x-x,o.z-z)<o.r+r)){S.ob=S.ob.filter(o=>!l.includes(o));this.stav=this.stav.filter(q=>q!=v);this.vob.delete(v);zm=1}
   for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=(x/2|0)+a,Y=(z/2|0)+b,k=Y*MW+X;if(X<2||Y<2||X>MW-3||Y>MH-3||pr(S.t[k])||hypot(x-max(X*2,min(X*2+2,x)),z-max(Y*2,min(Y*2+2,z)))>=r)continue;/* zeď kolem pokladny a síně bosse musí zůstat celá */if([1,-1,MW,-MW,MW+1,MW-1,-MW-1,1-MW,0].some(d=>zav.has(S.rm[k+d])))continue;const t=S.t[k],prazd=[1,-1,MW,-MW,MW+1,MW-1,-MW-1,1-MW].some(d=>!S.t[k+d]);if(t==0&&(this.bezZdi.has(k)||this.zB?.(X*2+1,Y*2+1,1))||(t==6||t==9)&&prazd||t==7)continue;const q=[1,-1,MW,-MW,MW+1,MW-1,-MW-1,1-MW].map(d=>k+d).find(k=>S.t[k]==1&&S.rm[k]>=0);if(q==null)continue;
    S.t[k]=1;S.rm[k]=S.rm[q];S.tem[k]=S.tem[q];S.pilire.delete(k);this.bezZdi.delete(k);zm=1;if(t==6||t==9){const u=X*2+1,w=Y*2+1;this.stav=this.stav.filter(v=>!(v.hraz&&hypot(v.x-u,v.z-w)<1.9));for(const l of this.cary)l.otv=[...l.otv,[u,w,1.5]]}}}
  if(!zm)break}return zb}
dojde(x,z,r=1){for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(this.V[(floor(z)+b)*MW*2+floor(x)+a])return true;return false}
// kolik jednotek se jde od vchodu (po čtverečcích, šikmo o něco víc než doopravdy)
pesky(x,z){let n=1e9;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){const d=this.DP[(floor(z)+b)*MW*2+floor(x)+a];if(d>=0&&d<n)n=d}return n}
}
