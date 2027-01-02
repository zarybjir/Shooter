// Modely světa: složka, cílová velikost ve hře a půdorys. Jen data, běží i v node. Jména jsou podle dokumentace/MODELY_SEZNAM.md.
// sl složka v navrh/modely, v výška (w = místo výšky se měří šířka, d = délka), r poloměr překážky, px a pz polovina půdorysu (kolize, stín a kdy model zprůhlední),
// dl delší strana ('x' nebo 'z'), podle ní se soubor sám otočí; nat natočení souboru, který nekouká k +Z, a rov = podstavec srovnat s dlažbou; jas = jas textury, kam = jednobarevnému kameni přidá shader kresbu a špínu, vg = výška souboru, když se liší od tvaru z kódu, uz = zúžení půdorysu; casti jména částí, které se otáčejí zvlášť; mw = nejvyšší šířka i hloubka (trofej se musí vejít na podstavec), tvar = soubor se nebere, kreslí se náhradní tvar (je lepší, nebo ho kreslí někdo jiný), zare = jak moc svítí syté barvy (sklo, uhlíky); n = kolik kusů naráz
// kod = tvar jen z kódu (planModely.js), soubor se nehledá; je tu proto, aby se vysoká věc uměla shora zprůhlednit
const kod=(v_,px,n=12)=>({sl:'svet',v:0,v_,r:px,px,pz:px,n,kod:1}),s=(v,o={})=>({sl:'svet',v,r:1,px:1,pz:1,n:16,...o}),t=(v,o={})=>({sl:'trofeje',v,r:.45,px:.43,pz:.43,mw:1.3,n:2,bezStinu:1,jas:1.8,...o}),z=o=>({sl:'zbrane',r:0,px:.5,pz:.5,n:4,al:.35,...o});
export const MIRY_SV={
// 1. monumentální architektura
andel_placici:s(10.4,{jas:1.5,nat:-.785,rov:1,r:1.9,px:2,pz:2,n:20}),
andel_otoceny:s(10.4,{jas:1.5,nat:.5,rov:1,r:1.9,px:2.5,pz:2.5,n:12}),
obr_ukrizovany:s(12.4,{r:2.3,px:5.6,pz:1.6,dl:'x',n:2}),
oltar_goticky:s(5.4,{jas:.75,r:2.2,px:2.4,pz:1.2,dl:'x',n:4}),
// neber: soubor z Meshy nevyhovuje, kreslí se tvar z kódu. Stěna působí jako obraz v rámu a shora je hladká, oblouk je hluboký přístřešek s podlahou a úzkým průchodem.
kostnice_stena:s(4.3,{neber:1,r:1,px:2,pz:.5,dl:'x',n:70}),
kostnice_oblouk:s(5.6,{neber:1,r:0,px:2.9,pz:.6,dl:'x',n:10}),
varhany:s(8.6,{vg:12,r:3,px:5,pz:1.5,dl:'x',n:2}),
varhany_pistala:s(4,{uz:.42,r:0,px:.25,pz:.25,n:60}),
// z rozety ze souboru se bere jen kružba (orez = střed a poloměr v souřadnicích modelu), skla jsou rozeta_skla z kódu
rozeta_rozbita:s(8.4,{orez:[0,.3377,.352],r:0,px:4.2,pz:.4,dl:'x',zare:1.5,n:2}),
kadidelnice_obri:s(4.4,{jas:1.9,r:0,px:1.3,pz:1.3,zare:1.6,n:4}),
zvon_obri:s(11,{r:4.2,px:5,pz:4.6,zare:1.4,n:2}),
rozeta_skla:{sl:'svet',v:0,v_:8.4,r:0,px:4.2,pz:.2,n:2,kod:1,bezStinu:1},
sarkofag:s(0,{kam:1,jas:2.6,d:4,v_:1.9,r:1.3,px:1,pz:2,dl:'z',n:24}),
sarkofag_rozbity:s(0,{kam:1,jas:2.6,d:4.4,v_:1.7,r:0,px:1.4,pz:2.2,dl:'z',n:24}),
// 5. prostředí, které reaguje
chrlic:s(2.2,{r:.9,px:.9,pz:.9,casti:['head'],n:16}),
lavice:s(0,{w:3.9,v_:1.4,r:.8,px:1.95,pz:.5,dl:'x',n:30}),
zpovednice:s(3.8,{r:1.6,px:1.8,pz:.9,dl:'x',n:6}),
viselec:s(3.4,{r:0,px:.5,pz:.5,n:12}),
chrPilir:kod(8.6,1.5,24),chrPilirV:kod(10.4,2.1,6),sulPilir0:kod(5.2,1.9),sulPilir1:kod(4.6,2.1),sulSloup:kod(15,4,2),hutPec:kod(17,5.5,2),katSloup:kod(14.4,3,2),hrobSloup:s(6.3,{r:.95,px:1,pz:1,n:10}),hrobSloupP:s(6.3,{r:.95,px:1,pz:1,n:10}),hrbTisN:kod(6.4,.9),
// 6. síň trofejí
trofej_podstavec:t(.72,{r:.45,px:.43,pz:.43,mw:.9,n:16}),/* místo tajných bossů nemá štítek, soubor ho má namalovaný */trofej_podstavecX:t(.72,{mw:.9,tvar:1,n:1}),trofej_brez:t(1.14),trofej_bvdo:t(1.46),trofej_kat:t(1.33),trofej_potap:t(1.25),trofej_novo:t(1.33,{tvar:1}),trofej_mernik:t(1.4),trofej_loutk:t(1.53),trofej_zvoboss:t(1.1),trofej_marg:t(1.12),trofej_sbor:t(0.82),trofej_opat:t(1.53),trofej_prvni:t(1.86),trofej_provaz:t(0.67),trofej_hrobar:t(0.61),
// 4. dvůr: brus s kolem, které se točí, a stůl alchymisty (soubory leží přímo v modely/)
dvur_brus:{sl:'.',tvar:1,v:1.22,r:.6,px:.3,pz:.45,n:1,casti:['kolo','wheel']},dvur_stul:{sl:'.',v:1.42,mw:1.7,r:.8,px:.8,pz:.4,zare:1.2,n:1},
// 3. zbraně a výbava (hlaveň míří na -Y), velikost dorovná ten, kdo je kreslí
brok_posvecena:z({v:0}),brok_prokleta:z({v:0}),vybava_koruna:z({w:.3}),vybava_lampa:z({v:.36}),vybava_prsteny:z({w:.28,v_:.19}),vybava_zvon:z({v:.25}),
// relikvie na těle, které na model čekají (vybava.js, dokumentace/POZADAVKY_GRAFIKA.md)
vybava_opratka:z({w:.3}),vybava_pero:z({v:.34}),vybava_svice:z({v:.16}),vybava_kotva:z({v:.62}),vybava_nahrobek:z({v:.46}),vybava_hak:z({v:.34}),vybava_maska:z({v:.28}),vybava_mesec:z({v:.22}),vybava_hodiny:z({v:.24}),vybava_hodinky:z({v:.2}),vybava_kniha:z({v:.3}),vybava_stuha:z({v:.4})};
