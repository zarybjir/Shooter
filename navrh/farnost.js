// Příběh: prastarý kult zaživa pohřbil Smrt a hlídá ji. Od té doby nikdo nezůstane mrtvý. Dnes v noci zvoní zvonek na jejím hrobě. Kdo jde po provázku, rozhodne, jestli ji pustí ven.
// Kusy farnosti, bossové, jména strážců a stránky příběhu. Každá věta má jít převyprávět nahlas.
import{los}from'./pomoc.js';
// podoby pater: hloubka 0 až 2 má vždy dvě (n a n+3), 6 je pole na konci
export const KUSY=[
['The Crypts','The dead are getting up.'],['The Catacombs','The older dead are waking too.'],['The Ossuary','The cult begins here.'],
['The Drowned Parish','The drowned are still looking for the surface.'],['The Saltworks','Salt used to keep them down.'],['The Bell Foundry','The cult cast its bell here.'],['The Field','Death is buried here.']];
// co je slyšet při sestupu do další hloubky
export const ZVONI=[['The bell is ringing','Follow the string.'],['The bell is louder','Something below knows you are coming.'],['The bell has stopped','It can hear you now.'],['The grave of Death','They are still guarding it.']];
export const kusy=n=>[n%3,n%3+3];
export const PATRA=KUSY.map(k=>k[0]);
// bossové podle kusu farnosti; dvojice novo sdílí hloubku 0, loutk hloubku 1, sbor hloubku 2
export const BOSSI=[['brez','novo'],['bvdo','loutk'],['kat','sbor'],['potap','novo'],['mernik','loutk'],['marg','sbor'],['opat','prvni']];
// boss: [jméno, jedna věta]
export const OSOBY={
brez:['The Butcher','He rose hungry.'],
bvdo:['The Widow','She prayed for him to come back. He did.'],
kat:['The Hangman','Everyone he hanged is up again. He is starting over.'],
potap:['The Diver','He drowned a hundred years ago. He is still swimming.'],
novo:['The Newlyweds','Till death do us part. It never came.'],
mernik:['The Surveyor','He is measuring a grave for the living.'],
loutk:['The Puppeteer','She pulls, and the dead dance.'],
marg:['The Great Bell','It wakes whoever hears it.'],
sbor:['The Congregation','They prayed for eternal life. This is how they got it.'],
provaz:['The Ropemaker','The other end was always his.'],
hrobar:['The Undertaker','He measured you on the way in.'],
opat:['The Elder','He tied the first knot.'],
prvni:['Death','It wears the face of whoever comes for it.']};
// náhodná jména strážců a posílených nepřátel
const J=['Agnes','Walter','Edith','Samuel','Ruth','Amos','Hester','Josiah','Mabel','Enoch','Lottie','Silvan','Prudence','Gideon','Ada','Barnaby','Ivy','Jonas','Tabitha','Ezra','Winifred','Abel','Nora','Reuben','Martha','Obed','Cora','Luther','Dorcas','Hugh'],
P=['Toll','Marrow','Finch','Dray','Pike','Ashby','Croft','Quill','Sedge','Larkin','Bram','Hollis','Varley','Stoker','Thorne','Mudd','Penny','Garrow','Lamb','Oake','Fell','Tarn','Weir','Hobb','Shale','Pruitt','Coyle','Wick','Nettle','Brack'],
K=['Got up tonight.','Does not want to go back down.','Has forgotten its own name.','Dead for sixty years. Wide awake.','Heard the bell and got up.','Has come back twice already.','Never believed in any of this.','Went to bed alive.','Outlived its own grave.','Still thinks it is Sunday.','Buried with a knife, just in case.','Remembers dying. Did not like it.','Is looking for the living.','Came up for air.'];
export const osoba=()=>({n:`${los(J)} ${los(P)}`,k:los(K)});
// příběh: sedm stránek po řadě (p0 až p6), každý běh s poraženým bossem odkryje další, a dva konce. [název, text]
export const PRIBEH=[
['Death','Death used to be a person. It knocked once at every door, and it was never late.'],
['The trap','An old cult did not want to die. One winter they waited for it, with ropes.'],
['The grave','They buried it alive, deeper than anyone had ever dug. They tied a bell to it, and they stayed to keep watch.'],
['The gift','After that nobody died. People called it a miracle. The cult never told them.'],
['The price','Then the dead began to climb back up. There was nobody left to lead them away.'],
['Tonight','For every living person there are a hundred dead. Tonight all of them are awake.'],
['The digger','The cult needed someone to dig the grave. The spade fits your hands.']];
export const KONCE=[
['You let Death out','By morning the dead lay still. People will die again, one at a time, as they always did. It thanked you, and knocked at your door first.'],
['You cut the string','The bell went silent. Nobody will ever die again. The cult got what it wanted, and by morning there was no room left for the living.']];
export const strana=k=>/^konec/.test(k)?KONCE[+k.slice(-1)]:PRIBEH[+k.slice(1)];
