// Ukázka zvuků událostí za sebou pro nastroje/zvuk.cjs (scénáře nove a noveH): [název, [[čas, zvuk, volby], …], délka]. Časy proměn a rytmu jsou skutečné časy ze hry.
const po=(k,n,d,t0=0)=>Array.from({length:n},(_,i)=>[t0+i*d,k,{i}]),drz=(k,a,b,f=()=>({}))=>{const l=[];for(let t=a;t<b;t+=.04)l.push([t,k,f((t-a)/(b-a))]);return l};
const rytmus=i=>[...po('zv_klep',3,.45),[1.35,'zv_uder',{i}],[1.46,'zv_vlna']];
export const UKAZKA=[
['Řezník: proměna',[[.4,'pr_brez_ret'],[.62,'pr_brez_ret'],[.84,'pr_brez_ret'],[1.1,'pr_brez_uder'],[1.3,'pr_brez_rev']],3.2],
['Vdova: proměna',[...[.36,.58,.74,.86].map(t=>[t,'pr_bvdo_nit']),[1,'pr_bvdo_uder'],...[1.04,1.2,1.34,1.46].map((t,i)=>[t,'pr_bvdo_noha',{i}]),[1.8,'pr_bvdo_rev']],3.4],
['Kat: proměna',[...[.36,.58,.76,.9,1,1.08,1.14,1.2].map((t,i)=>[t,'pr_kat_plat',{i}]),[1.5,'pr_kat_uder']],3.6],
['Zvoník: proměna',[[.3,'pr_zvob_lano'],[.95,'pr_zvob_pad'],...[1.24,1.42,1.6].map((t,i)=>[t,'pr_zvob_klep',{i}]),[1.75,'pr_zvob_uder']],4.2],
['Zvoník v boji: tři klepnutí, úder, vlna dobíhá k hrdinovi',rytmus(0),3.4],
['Zvoník ve druhé fázi: totéž se zvonem v těle',rytmus(1),3.4],
['Zvoník: tři vrácené údery, zvon praská',po('zv_prask',3,1),3.4],
['Dlažba: dva pruhy',[[0,'dl_pruh'],[.9,'dl_pruh']],2],
['Dlažba: vlna přeběhne kolem hrdiny',drz('dl_vlna',0,2,u=>({x:-6+12*u,z:2,gain:1/(1+((u-.5)*5)**2)})),2.4],
['Kajícník: plyn, zážeh, proud, dohoření',[[0,'plameny_n'],...drz('plameny',.51,2.3,()=>({x:2,z:2}))],3.4],
['Gravedigger: požehnané náboje, tři rány, nabroušená lopata, ostrý úder',[[0,'hr_nab'],[.8,'hr_rana'],[1.1,'hr_rana'],[1.4,'hr_rana'],[2.1,'hr_ostri'],[2.9,'hr_rez']],4],
['Digger: pět kusů hlíny, kus se ulomí, drtivá rána, drtivá z plného krunýře',[...po('kp_hlina',4,.35),[1.4,'kp_plny'],[2.2,'kp_ztr'],[2.9,'kp_drt'],[3.9,'kp_drtP']],5.8],
['Messenger: pět převodů nahoru, dva dolů',[...po('ps_rad',5,.55),[3.1,'ps_ztr'],[3.7,'ps_ztr',{gain:.55}]],4.5],
['Bell ringer: tři doby, čtyři chycení',[...po('zr_doba',3,.8),...po('zr_chyt',4,1,2.6)],7.2],
['Widower: Steam, Burning plague, Thunderclap, Glass rot, Ice chain, Convulsion',['vd_para','vd_morohen','vd_hrom','vd_sklo','vd_led','vd_krec'].map((k,i)=>[i*1.5,k]),9.2],
['Peddler: tři sázky, výhra, prohra, vypršení',[...po('km_saz',3,.7),[2.2,'km_vyh'],[3.9,'km_proh'],[5,'km_kon']],6.2],
['Medium: dva duchové vstanou, povel, stažení a roztržení tří duchů',[[0,'md_vst'],[1,'md_vst'],[2.2,'md_pov'],[3.4,'md_sta'],[3.66,'md_roz'],[3.73,'md_roz'],[3.8,'md_roz']],5.2]];
