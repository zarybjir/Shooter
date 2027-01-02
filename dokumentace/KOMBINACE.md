# Kombinace relikvií

Relikvie s pravidly (`navrh/relikvie2.js`) poslouchají společné události a samy další vyvolávají. U každé jsou aspoň tři konkrétní kombinace. Účinky, které by se mohly řetězit bez konce, hlídá `jde(k,n)`: nejvýš n za vteřinu. Síla strop nemá.

| Relikvie | Kombinace |
|---|---|
| Twin coffin | Open mouth (druhá jáma vybuchne taky); Restless headstones (dva náhrobky za jeden úder); Burial tax (osm mincí); břemeno Stone heart |
| Passing bell rope | Choirbook (pohřeb začne sérii kouzel); Twin coffin (dvě kouzla); Overflowing cup s Death knell |
| Grave wine | Last pellet; One bullet; Twin; Heavy purse (vydrží celý zásobník Hurdy-gurdy) |
| Open mouth | Hungry pit (jáma se naplní sama); Loose floor (výbuch otevře další jámu); Double grave; Mason’s hammer |
| Snowdrops | Nedbalé pohřby u dveří; Twin coffin; Plague mask s duší moru; Bulb planter |
| Restless headstones | Puppet wire; Last rites; Medium (nic jiného nemusí střílet); Death mask končí, jakmile něco zasáhne, rány náhrobků se ale nepočítají |
| Hungry pit | Restless ground; Tunneller; Open mouth; Coffin nails |
| Loose floor | Censer, Grave mortar, Double grave; Hungry pit |
| Unfinished business | Opak pohřbívání: Rolling heads, Hungry skulls, Short rest (kletba, která tu pomáhá) |
| Coin shot | Magnet; Gold button; Burial tax; Harvest (mince přiletí přes celou síň) |
| Bribe | Golden teeth; Heavy purse (ztráta mincí bolí dvakrát, proto napětí); Closing sale |
| Heavy purse | Golden bullets; Hurdy-gurdy; Collection box naopak mince bere, je to volba |
| Collection box | Empty chambers (kletba nic neznamená); Last pellet a Four wedding rings (poslední náboj pořád dokola); Casting mold (kruh ohně při každém přebití) |
| Fool’s gold | Poslat hordu přes rozsypané mince; Loose floor; Usurer’s scale; magnet nebrat |
| Usurer’s scale | klíčový uzel Overflow; Blessed candle; Perpetual mass |
| Red ink | Shared pain (kouzlo samo zraňuje); Choirbook (šestnáctkrát); Candle end s Funeral pyre (oheň vrací zdraví) |
| Choirbook | Red ink; Shared sap; Fourth bell; Sleepwalker’s candle |
| Sleepwalker’s candle | Choirbook; Ringing ears; Séance |
| Promissory note | Shared pain (platí se dvakrát, nepřítel taky); Twin coffin; Second burial; Wedding ribbon (dluh drží zdraví pod polovinou) |
| Shared pain | Red ink; Drowned lungs; Promissory note; oltář krve; Cracked bell |
| Overflowing cup | Holy water; léčení na plném zdraví (Close call, Tithe of life); Candle end |
| Candle end | Ashes; Burning house; Funeral pyre; Hot coals (ty pálí, vlastní oheň léčí) |
| Drowned lungs | Shared pain; Hungry tooth; Landslide (lopata bez omezení) |
| Black mirror | Echo; Echo chamber; Last pellet; Bribe zaplatí i druhou ránu |
| Stopped hands | Hourglass; Dead man’s watch; Borrowed time; Stolen time |
| Second shadow | Lead boots; Walking ghost; Twin; Undelivered letters |
| Muddy boots | Long handle; Blasting cap; Lodestone; Landslide |
| Return to sender | Mouse hide; Trident; Polished spade |
| Death mask | Quiet hour (stát se vyplatí dvakrát); Rooted; Longbow |
| Coffin nails | Bell rope; Harpoon; Against the wall; hřebíkovačka |
| Blasting cap | Struck by toll; Bell shard; Music box (omráčí všechny, pak řetěz poprav) |
| Lodestone | Butcher’s hook; střely s dlouhým letem a Spyglass; Miner’s lantern ne, záměrně |
| Whetstone | Polished spade; Held note; Conductor (Organ pipe) |
| Rolling heads | Four wedding rings; Unerring; Black ribbon s Deadeye |
| Music box | Submachine gun, Coffin nailer, Hive; Blasting cap |
| Puppet wire | Empty hands; Harness ne, vylučují se rytmem; Restless headstones nepočítá |
| Harness | Longbow (jedna silná salva všeho); Second shadow; Guided hand; Jealous hand (kletba nic neznamená) |
| Loose pockets | Two-hander; Relay trade; Third holster; Ammo belt (přeplněný zásobník jde ven celý) |
| Alembic | Three griefs; Plague mask; Elements; Restless skulls |
| Bell string | Butcher’s hook a Bell rope (přetáhnout je přes provázek); Leash (boj u provázku) |
| Empty reliquary | Inventory; Advance payment; Peddler |
| Rooster | Tombstone shield; White gloves; Express |
| Quiet hour | Death mask; Longbow; Bone rifle; střídání zbraní |
| Spyglass | Bone rifle; Rib a Hatchets (dráha se počítá); Lodestone |
| Gunpowder | Reaper; Blood scythe; Loose floor |
| Blessed candle | Second vessel; Held note; Hour bell |
| Burial tax | Twin coffin; Heavy purse; Digger |
| Plague mask | Alembic; Candelabra; Burning house |

## Zbraně: základ a řada k proměně
Základ platí od první rány, stupně II až V přicházejí s úrovní základního útoku (posila, kovadlina, nalezená zbraň), proměna od IV s druhým stupněm určené duše. Pravidla jsou v `navrh/rady.js`, data v `PR` a `SPOL` (`navrh/zbrane.js`).

| Zbraň | Základ | II | III | IV | V |
|---|---|---|---|---|---|
| Shotgun | zblízka rozbitý nepřítel zasype ostatní kostmi, pět broků v těle ho hodí na druhé | broky projdou | po průrazu se rozpadnou na střepiny | střepiny se vracejí | zabitý vypálí poslední salvu |
| Revolver | po půl vteřině bez výstřelu jistý kritický zásah, zabití ruku znovu uklidní | klidná rána se odrazí | po zabití pokračuje do dvou dalších | odrazy sílí | odráží se každá |
| Blood scythe | první řez označí celou řadu, žeň přijde naráz a s délkou řady roste | řez krvácí, krvácejícími letí dál | oblouk se vrací | padlý pořeže sousedy | širší oblouk |
| Miner’s lantern | cíl se rozžhaví, až povolí (puká pancíř, omráčení); pohlcené duše paprsek rozpalují | žár přeskočí | povolený vzplane | paprsek se za prvním rozdělí | dvakrát rychleji |
| Tombstone maul | držení zvětší otřes | otřes vymrští kameny | rychlejší nápřah | vyhozený dopadne s vlastním otřesem | širší otřes |
| Bell rope | špička chytí a přitáhne, první jiná rána do chyceného platí dvaapůlkrát (lopata, zbraň z brašny) | společné | | společné | |
| Submachine gun | dávka do jednoho cíle ho rozkolísá, poslední třetina zapaluje | společné | | společné | |
| Bone rifle | posledního v řadě odnese a přišpendlí | společné | | společné | |
| Lopata | dorážka nebo zabití navazuje: další švih je dřív, dál a dorazí silnějšího (nejvýš třikrát) | | | | |

Ostatní zbraně mají na II a IV společný stupeň podle vlastní duše: co udělá zabití (kosti, blesk, ledová vlna, roj, výbuch, lebka, oblak…), na III a V zůstaly původní.

## Živly: jedno pravidlo
Dva různé živly na jednom těle hned reagují a zmizí, ať je dala zbraň, kouzlo, podlaha nebo relikvie.

| Dvojice | Co se stane | Zesílí |
|---|---|---|
| mráz + oheň | výbuch páry | Steam |
| mor + oheň | hořící nákaza, zapálí okolí; hořící nakažený vybuchne i po smrti | Burning plague |
| blesk + mráz | řetěz, který mrazí a omráčí | Ice storm |
| blesk + mor | křeč kolem | |
| blesk + oheň | hrom odhodí okolí | |
| mor + mráz | skleněná hniloba, zranitelnost | |
| mráz + těžká rána | roztříštění: část zdraví navíc a led do ostatních | Brittle (i kritický zásah) |
| blesk + voda | z těla ve vodě jde dál a na větší vzdálenost | |
| krvácení + kosa | oblouk letí dál za každého krvácejícího | |
| lucerna + duchové | duch v paprsku se rozžhaví dvakrát rychleji, Haunting pohltí dvě duše místo jedné | |

Vdovec má tytéž reakce hned při druhém živlu, bez hromadění.

## Vyzkoušené meze
- Hrdina, který jen stojí a střílí, má s libovolnou desítkou relikvií do půl minuty prohrát. Hlídá to zkouška `h_nuda` (viz níže). Promissory note tuhle mez porušila a splácí se proto rychleji, čím je dluh větší. Choirbook končí na šestnáctinásobku.
- Zkouška: 60 vteřin vlny síly 8, zbraně stupně IV, 25 zdraví navíc, deset náhodných relikvií. Bez relikvií hrdina vydrží kolem 7 vteřin.
