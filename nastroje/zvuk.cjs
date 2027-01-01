// Měření zvuku bez poslechu. Spusť server z kořene repozitáře a potom: node nastroje/zvuk.cjs <port> <složka pro WAV> [scénář,scénář]
// Ke každému scénáři vypíše hlasitost (LUFS podle BS.1770), špičku, dynamiku, podíl pásem, největší skok mezi vzorky, stereo a nejvyšší počet hlasů.
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
const[,,port,dir,ktere]=process.argv;
// zk = stav hudby, i = síla podle času, r = ruchy podle času [čas, jméno, místo]
const SC={
dvur:{d:58,zk:()=>({misto:'dvur',hraje:1,klid:1})},uvod:{d:58,zk:()=>({misto:'uvod',hraje:1,klid:1})},
krypta:{d:58,zk:t=>({misto:0,hraje:1,klid:t<26||t>51}),i:t=>t<26||t>51?0:Math.min(.95,.25+(t-26)*.04)},
...Object.fromEntries([0,1,2,3,4,5,6].flatMap(k=>[['klid'+k,{d:40,zk:()=>({misto:k,hraje:1,klid:1})}],['boj'+k,{d:36,zk:()=>({misto:k,hraje:1,klid:0}),i:t=>t<12?.35:t<24?.65:.95}]])),
hlubina1:{d:58,zk:t=>({misto:'hlubina',hloubka:1,hraje:1,klid:t<29}),i:t=>t<29?0:.8},hlubina9:{d:58,zk:t=>({misto:'hlubina',hloubka:9,hraje:1,klid:t<29}),i:t=>t<29?0:.8},konec:{d:45,zk:()=>({misto:'konec',hraje:1,klid:1})},
boss:{d:55,zk:()=>({misto:0,hraje:1,klid:0,boss:'boss'}),i:()=>.85},smrt:{d:40,zk:()=>({misto:6,hraje:1,klid:0,boss:'smrt'}),i:()=>.85},
...Object.fromEntries(['vyhra','prohra','konec0','konec1','konec2'].map(k=>[k,{d:k=='vyhra'?16:k=='prohra'?28:k=='konec2'?66:50,zk:()=>({misto:0,hraje:1,klid:1,jednou:k})}])),
zbrane:{d:59,zk:()=>({misto:0,hraje:0,klid:1}),zbr:1},
rada:{d:30,zk:()=>({misto:0,hraje:1,klid:0}),i:()=>.9,rada:1},predz:{d:30,zk:()=>({misto:0,hraje:1,klid:0}),i:()=>.9,rada:2},samnap:{d:30,zk:()=>({misto:0,hraje:0,klid:0}),rada:3},
// práce na dvoře: samotná a s hudbou (dvě postavy poblízku)
prace:{d:30,zk:()=>({misto:'dvur',hraje:0,klid:1}),rada:4},dvurP:{d:40,zk:()=>({misto:'dvur',hraje:1,klid:1}),rada:5}};
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),p=await b.newPage();p.on('console',m=>console.log('  ',m.text().slice(0,300)));p.on('pageerror',e=>console.log('CHYBA',e.message));await p.goto(`http://localhost:${port}/navrh/pisma.css`);
const t0=Date.now();for(const n of(ktere||Object.keys(SC).join()).split(',')){const s=SC[n];const o=await p.evaluate(async([n,d,zk,i,zbr,rada])=>{const Z=await import('/navrh/zvuk.js'),fz=eval('('+zk.replaceAll('misto:k,',`misto:${n.at(-1)},`).replaceAll('jednou:k',`jednou:'${n}'`)+')'),fi=i?eval('('+i+')'):()=>0;const ev=[];
 if(zbr){const l=['brok','revo','samo','kuse','kadi','puska','svice','hromn','zebro','roj','pila','pist','lebk','slzy','dvoj','harp','flas','kosa','hreb','cep','zvek','mozd','luk','lucr','flin','cibu','sekr','bic','zalm','ladi'],K={brok:.38,revo:.2,samo:.068,svice:.045,roj:.11,dvoj:.13,hreb:.15,lucr:.09,flin:.1,hromn:.24,ladi:.27};l.forEach((k,j)=>{const q=K[k]||.45;for(let t=0;t<1.25;t+=q)ev.push([.3+j*1.75+t,k]);ev.push([.3+j*1.75+.1,'zasah'])});['uskok','sek','cink','parir','zlomek','udus','rakev'].forEach((k,j)=>ev.push([53+j*.8,k]))}
 // nejhorší případ: pět zbraní naráz, zásahy, výbuchy
 if(rada)for(let t=.5;t<d-1;t+=.045){ev.push([t,'samo',{x:0,z:0}],[t,'svice']);if(Math.random()<.5)ev.push([t,'zasah',{x:Math.random()*20-10,z:4}]);if(Math.random()<.22)ev.push([t,'kosti',{x:Math.random()*20-10,z:4}]);if(Math.random()<.12)ev.push([t,'brok']);if(Math.random()<.07)ev.push([t,'vybuch',{x:6,z:2}]);if(Math.random()<.08)ev.push([t,'mince'])}
 if(rada==2)for(let t=1;t<d-1;t+=2)ev.push([t,'nap',{x:5,z:3}],[t+1,'napz',{x:-5,z:3}]);if(rada==3)ev.splice(0,1e9,...Array.from({length:14},(_,i)=>[[1+i*2,'nap',{x:5,z:3}],[2+i*2,'napz',{x:-5,z:3}]]).flat())
 if(rada>3){ev.length=0;const P=[['brus',0,2.1,6],['foukni',7.9,9.2,1],['nit',1.2,2.6,9],['latka',5,8,9],['mincka',1,1.55,9],['mince',15.4,19,9],['bubla',1,3,9],['puf',10.3,14,9]],x=rada==4?0:3;for(const[k,o,c]of P)for(let t=1+o;t<d-1;t+=c)ev.push([t,k,{x,z:0,gain:rada==4?1:.5}])}
 ev.sort((a,b)=>a[0]-b[0]);const T=performance.now(),r=await Z.zkouska(d,(t,S)=>{Z.zvuk.zk=fz(t);Z.zvuk.int=fi(t);Z.zvuk.klid=!!Z.zvuk.zk.klid;while(ev.length&&ev[0][0]<=t){const e=ev.shift();S.hraj(e[1],e[2])}});const ms=performance.now()-T,q=new Float32Array(r.l.length*2);for(let i=0;i<r.l.length;i++){q[2*i]=r.l[i];q[2*i+1]=r.r[i]}let s='';const u=new Uint8Array(q.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return{s:btoa(s),uz:r.uz,ms}},[n,s.d,String(s.zk),s.i?String(s.i):'',s.zbr,s.rada]);
 const f=new Float32Array(new Uint8Array(Buffer.from(o.s,'base64')).buffer),N=f.length/2,L=new Float32Array(N),R=new Float32Array(N);for(let i=0;i<N;i++){L[i]=f[2*i];R[i]=f[2*i+1]}
 const M=await import(path.resolve(__dirname,'../navrh/hudbaNastroje.js')),sr=44100,kl=M.kvaha(L,sr),kr=M.kvaha(R,sr),bl=[];for(let i=0;i+17640<=N;i+=4410){let e=0;for(let j=i;j<i+17640;j++)e+=kl[j]**2+kr[j]**2;bl.push(e/17640)}
 const lu=e=>-.691+10*Math.log10(e+1e-12),pr=l=>l.reduce((a,c)=>a+c,0)/(l.length||1),g1=bl.filter(e=>lu(e)>-70),g2=g1.filter(e=>lu(e)>lu(pr(g1))-10),so=bl.map(lu).sort((a,c)=>a-c);let m=0,sk=0,nan=0,sm=0,dv=0;for(let i=1;i<N;i++){m=Math.max(m,Math.abs(L[i]),Math.abs(R[i]));sk=Math.max(sk,Math.abs(L[i]-L[i-1]));if(L[i]!=L[i])nan++;sm+=(L[i]+R[i])**2;dv+=(L[i]-R[i])**2}
 // lupnutí: vzorek, kde zlom křivky mnohonásobně převýší své okolí
 let lup=[];{const h=441;for(let i=h;i+h<N;i+=h){let e=0,x=0,p=0;for(let j=i;j<i+h;j++){const d=Math.abs(L[j+1]-2*L[j]+L[j-1]);e+=d;if(d>x){x=d;p=j}}if(x>.02&&x>(e/h)*22)lup.push((p/sr).toFixed(2))}}
 const pas=[[20,120],[120,400],[400,1200],[1200,4000],[4000,12000]].map(([a,c])=>{const F=new M.Filtr,H=new M.Filtr;let e=0;for(let i=0;i<N;i++){const y=H.krok(F.krok(L[i],c,.7,sr).lp,a,.7,sr).hp;e+=y*y}return(10*Math.log10(e/N+1e-12)).toFixed(0)}).join(' ');
 // hlasitost po třetinách
 const tr=[0,1,2].map(k=>lu(pr(bl.slice(k*bl.length/3|0,(k+1)*bl.length/3|0))).toFixed(1)).join('/');
 console.log(n.padEnd(8),'LUFS',lu(pr(g2)).toFixed(1),'třetiny',tr,'špička',(20*Math.log10(m)).toFixed(1)+'dB','rozsah',so[so.length*.1|0].toFixed(0)+'..'+so[so.length*.95|0].toFixed(0),'pásma',pas,'skok',sk.toFixed(2),'strana/střed',(10*Math.log10(dv/sm)).toFixed(0)+'dB','hlasů',o.uz,'výpočet',(o.ms/1000).toFixed(1)+'s z',s.d+'s','lupnutí',lup.length+(lup.length?' ('+lup.slice(0,4).join()+')':''),nan?'NaN':'');
 const wb=Buffer.alloc(44+N*4);wb.write('RIFF',0);wb.writeUInt32LE(36+N*4,4);wb.write('WAVEfmt ',8);wb.writeUInt32LE(16,16);wb.writeUInt16LE(1,20);wb.writeUInt16LE(2,22);wb.writeUInt32LE(sr,24);wb.writeUInt32LE(sr*4,28);wb.writeUInt16LE(4,32);wb.writeUInt16LE(16,34);wb.write('data',36);wb.writeUInt32LE(N*4,40);for(let i=0;i<N;i++){wb.writeInt16LE(Math.max(-1,Math.min(1,L[i]))*32767|0,44+i*4);wb.writeInt16LE(Math.max(-1,Math.min(1,R[i]))*32767|0,46+i*4)}fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,n+'.wav'),wb)}
await b.close()})()
