// Lustr: dvacet svic na povolání. Každá výhra na nejvyšším stupni jednu zhasne a zhasnutá svíce přidá jedno pravidlo. Pravidla platí najednou, od první po zvolenou.
// m = násobky a příznaky pro slozMn v zmeny.js
import{ul}from'./ulozeni.js';
export const SVICE=[
['The dead are 10% faster.',{v:1.1}],
['Rooms and waves heal half as much when cleared.',{klid:.5}],
['Guardians come in pairs.',{straz:1}],
['The dead have 15% more health.',{hp:1.15}],
['Everything costs a third more.',{cena:1.33}],
['The dead hit 15% harder.',{dm:1.15}],
['Every fight is dark.',{mlha:1}],
['Bosses start enraged.',{zur:1}],
['The fallen get up sooner.',{vstan:.125}],
['15% more of the dead.',{n:1.15}],
['The satchel holds four kinds of souls.',{bras:4}],
['Rewards offer one choice fewer.',{vyb:-1}],
['The dead have another 10% more health.',{hp:1.1}],
['The dead attack 10% faster.',{ry:1.1}],
['Spells take 40% longer to return.',{kouz:1.4}],
['Stamina for one dodge fewer.',{sn:-1}],
['Healing is reduced by a quarter.',{lec:.75}],
['Bosses have 15% more health.',{boss:1.15}],
['The dead hit another 5% harder.',{dm:1.05}],
['The shadow of another boss joins every boss fight.',{stin:1}]];
// nejvyšší stupeň, na kterém smí povolání hrát = počet zhasnutých svic
export const uroven=rem=>Math.min(SVICE.length,ul.sv?.[rem]||0);
export const nejvic=()=>Math.max(0,...Object.values(ul.sv||{}));
