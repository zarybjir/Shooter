// Příběh. Za dvě libry navíc vedl z rakve provázek ke zvonku na hrobě, kdyby se pohřbený probudil. Hrobník jich prodal 412 a na žádný zvonek nic nepřivázal. Dnes v noci jeden zvoní.
// Kusy farnosti, osoby (bossové), jména strážců a stránky příběhu.
import{los,R}from'./pomoc.js';
// podoby pater: hloubka 0 až 2 má vždy dvě (n a n+3), 6 je pole na konci
export const KUSY=[
['The Crypts','The string goes under the door.'],['The Catacombs','It runs between the bones. Somebody stepped over it carefully.'],['The Ossuary','It has been tied to things along the way.'],
['The Drowned Parish','It goes straight through the water.'],['The Saltworks','White string on white salt.'],['The Bell Foundry','They cast the bells here. All 412.'],['The Field','It ends in the snow.']];
// co je slyšet při sestupu do další hloubky
export const ZVONI=[['A bell is ringing','It should not be able to.'],['It is still ringing','Faster than before.'],['It has stopped','The string is still moving.'],['Plot 1','Somebody is on the other end.']];
export const kusy=n=>[n%3,n%3+3];
export const PATRA=KUSY.map(k=>k[0]);
// bossové podle kusu farnosti; dvojice novo sdílí hloubku 0, loutk hloubku 1, sbor hloubku 2
export const BOSSI=[['brez','novo'],['bvdo','loutk'],['kat','sbor'],['potap','novo'],['mernik','loutk'],['marg','sbor'],['prvni']];
// osoba: [jméno, zápis v matrice]
export const OSOBY={
brez:['Tobias Wren, butcher','Pulled until the string took the finger off.'],
bvdo:['Constance Vail, widow','Bought four strings for four husbands. Never heard a bell.'],
kat:['John Harrow, hangman','Tied better knots than the one on his finger.'],
potap:['Elias Moor, diver','Had twelve minutes of air. Counted them.'],
novo:['Edwin and Clara Pell','One coffin, two strings. They pulled each other’s.'],
mernik:['Silas Crane, surveyor','Measured the lid from the inside. Then again.'],
loutk:['Nan Threadgold, puppeteer','Never trusted the string. Left her hands out.'],
marg:['Old Margaret, bell','Should have answered. They took her clapper out.'],
sbor:['The Congregation','Forty-one strings pulled at once. It sounded like rain.'],
prvni:['Plot 1','The only string that was ever connected.']};
// náhodná jména strážců a posílených nepřátel
const J=['Agnes','Walter','Edith','Samuel','Ruth','Amos','Hester','Josiah','Mabel','Enoch','Lottie','Silvan','Prudence','Gideon','Ada','Barnaby','Ivy','Jonas','Tabitha','Ezra','Winifred','Abel','Nora','Reuben','Martha','Obed','Cora','Luther','Dorcas','Hugh'],
P=['Toll','Marrow','Finch','Dray','Pike','Ashby','Croft','Quill','Sedge','Larkin','Bram','Hollis','Varley','Stoker','Thorne','Mudd','Penny','Garrow','Lamb','Oake','Fell','Tarn','Weir','Hobb','Shale','Pruitt','Coyle','Wick','Nettle','Brack'],
Z=['candle maker','postmistress','ferryman','baker','choirmaster','hatter','midwife','schoolmaster','pig farmer','glazier','clockmaker','laundress','rat catcher','beekeeper','tax collector','piano teacher','chimney sweep','dentist','innkeeper','cartwright','fishwife','poacher','lamplighter','seamstress'],
K=['Pulled for three days.','Thought it was a draught.','Woke up hungry.','Paid for the string twice.','Counted to nine thousand.','Knew all along.','Called out a name. Not yours.','Pulled politely.','Had been promised a quick answer.','Used the string to keep time.','Saved it for an emergency.','Was told to give it a minute.','Asked for a longer string.','Left-handed. They tied the wrong one.','Woke up during the sermon.','Was a light sleeper.','Pulled once and apologised.','Still has the receipt.','Kept the finger very still at first.','Did not want to be a bother.','Heard footsteps. They went past.','Buried in borrowed shoes. Wants to give them back.'];
export function osoba(){const r=1788+(R()*70|0);return{n:`${los(J)} ${los(P)}`,z:los(Z),r,u:Math.min(1911,r+19+(R()*62|0)),k:los(K)}}
// stránky příběhu: tři na povolání (první boss, výhra, tři zhasnuté svíce) a dva konce. [název, text]
export const MATRIKA={
hrobnik:[['Two pounds','For two pounds extra the coffin came with a string, tied to a finger, and a bell on the grave. If you woke up, you pulled. I sold 412 of them.'],['Four shillings','A bell costs four shillings. A string costs a penny, and an hour to thread. The bells are all up there, polished. Nobody ever asked what was tied to them.'],['Tonight','One of them is ringing. They cannot ring. I made sure of that.']],
kopac:[['The ring','I opened one once, for a family that wanted a ring back. There was writing on the inside of the lid. No pencil.'],['A week’s pay','He gave me a week’s pay and said wood does that when it dries.'],['Deep','I always dug faster than I was asked to. Tonight nobody is asking.']],
posel:[['Undelivered','A woman gave me a letter for her husband two days after the funeral. She said he was only cold.'],['Delivered','I pushed it down the hole where the string goes. Something took it.'],['Reply','There was a reply in the morning. I told her there was not.']],
zvonik:[['Complaints','They told me to take the clapper out of Margaret, because people could not sleep. I had not been ringing her at night.'],['The floor','Put your ear to the church floor and you can hear them all. It sounds like knitting.'],['The clapper','I kept it under the bed. It moves when they pull.']],
vdovec:[['Twice round','I tied the string on her finger myself. Twice round, not tight. He said he would see to the other end.'],['The tenth night','I sat by her bell for nine nights. On the tenth it rained and I went home.'],['The other end','In spring I pulled on the bell to see. The string came out of the ground. It was two feet long.']],
kramar:[['An order','Bells, brass, 412 pieces, delivered to the gravedigger. String, 412 lengths, returned. He only kept one.'],['One','I asked him what the one was for. He said some things you do not leave to chance.'],['Forty yards','One string, waxed, forty yards. Best I had. For personal use, he said, and paid in full.']],
medium:[['First question','I asked them what they wanted. They all wanted the same thing: somebody to come.'],['Second question','I asked how long they had pulled. None of them had stopped.'],['Third question','I asked who is ringing now. They laughed. I did not know they could.']],
konec:[['You helped him out','He climbed past you and did not look back. You turned round to follow. The grave was open, the snow was falling into it, and the string was on your finger. Twice round, not tight.'],['You cut the string','It made no sound. The ringing stopped, and for a while the whole parish was quiet. Then, a long way up, another bell.']]};
