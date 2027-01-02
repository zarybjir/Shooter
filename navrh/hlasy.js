// Co kdo říká. Jen data: rozhovory na dvoře, skládané reakce na poslední běh a věty Smrti během sestupu. Pravidla výběru jsou v hlasyVyber.js.
//
// Rozhovor: r('jméno', podmínka, `text`, {v, akt, po}).
//   Každý řádek je jedna replika. Řádek začínající pomlčkou říká hrobník, ostatní říká ten, komu seznam patří.
//   Podmínka je funkce ze stavu x (viz stavX v hlasyVyber.js), 0 = vždy. v = důležitost: 60 příběh, 30 reakce na poslední běh, 10 běžný rozhovor.
//   akt = v kterém jednání nejdřív, po = který rozhovor musel zaznít předtím. Každý rozhovor zazní jen jednou.
// Skládané reakce (SKLADANE) jsou funkce, které do věty dosadí skutečný běh. Ty se vracejí, vždy ta nejdéle neřečená.
// Styl: krátké civilní věty, suchý vtip, žádná data a žádný patos. Každá věta má jít říct nahlas.
import{STYL}from'./styly.js';
const r=(id,kdy,t,o={})=>({id,kdy,t:t.trim().split('\n').map(s=>s.trim()).filter(Boolean),v:10,akt:1,...o});
export const JMENA={nell:'Nell',smrt:'The string',kovar:'The blind smith',svickarka:'The candle maker',prevoz:'The ferryman',nastenka:'Notice board',jeptiska:'The blind sister',obchodnik:'The merchant',alchymista:'The alchemist'};

export const HLASY={
// ==================== NELL ====================
nell:[
r('n_prvni',x=>!x.behu,`
Over here. By the hole.
You have the spade again.
- The bell is ringing.
I know. It woke the dog three villages over. We do not have a dog.
Go and see what it wants. The ferryman is by the water. He takes people down now.
Try to come back before the soup gets cold.
- There is no soup.
Then you have all night.`,{v:90}),
r('n_navrat',x=>x.behu==1&&!x.v,`
You died.
- A little.
You came up through the flower bed. Head first. I will need to replant that.
Nobody stays down any more. I suppose that includes you.
- It seems so.
Good. Then you can wash the dishes.`,{v:80}),
r('n_navratV',x=>x.behu==1&&x.v,`
You are back, and you walked through the gate like a person.
- It went well.
You have somebody's jaw in your collar.`,{v:80}),
r('n_kreslo',0,`
You have not said anything about the chair.
- It is raining on the good chair.
It is not raining. And this is the only good place left in the house, now that it is not in the house.
The view is better. I can see my grave from here.`),
r('n_hrob',0,`
I picked this spot myself. Evening sun, no roots, and nobody boring on either side.
- You do not need a grave, Nell.
Everybody keeps telling me that. As if it was good news.`),
r('n_sin',x=>x.behu>0&&x.pohB<1,`
Have you seen the old chapel behind the garden? There are twelve stands in it.
- What is on them?
Nothing. Somebody lights the lamp in there, and it is not me.
Bring something home, Dad. It looks like a party nobody came to.`,{v:28}),
r('n_sin1',x=>x.pohB==1,`
You have put something in the chapel.
- It seemed the right place.
One down. It looks lonelier than before, if you ask me. You will have to go on now.`,{v:32}),
r('n_sin6',x=>x.pohB>=6,`
I had my tea in the chapel. It is good company, now that none of them can talk.
- You should not sit in there alone.
I do not. I have half the parish on shelves.`,{v:26}),
r('n_sin11',x=>x.pohB>=11,`
There is no room left in the chapel. Well, one. The one without a plate.
- I have noticed.
I put a flower on it, so that it does not feel left out.`,{v:34}),
r('n_kasel',0,`
I coughed for an hour while you were gone.
Then I got bored of it and stopped.
That is how it goes now. It never gets worse. It never gets anything.`),
r('n_ruce',x=>x.behu>1,`
Show me your hands.
- They are just dirty.
That is grave dirt, and it is older than the garden. Where do you go, exactly?
- Down.
You are a wonderful talker, Dad.`),
r('n_vesnice',0,`
Old Mrs Finch came by. She was run over by a cart last week.
- How is she?
Flat. She asked for sugar.`),
r('n_kniha',0,`
I am on the last chapter again.
I keep stopping before the end. I like that somebody in there still has one.`),
r('n_ryby',0,`
The butcher closed the shop.
He could not get the meat to hold still.`),
r('n_polevka',x=>x.behu>2,`
I made soup. It has been soup since Tuesday.
- Is it any good?
It is not going to kill you. Nothing is.`),
r('n_zvonek',x=>x.behu>1,`
The bell rings more when you are down there. Did you know that?
Two short, one long. As if somebody was telling somebody that you are coming.`),
r('n_boty',0,`
These are your old boots.
- I was looking for those.
You have two pairs and I have two feet. It is only arithmetic.`),
r('n_doktor',x=>x.behu>2,`
The doctor used to come every day. Then every week. Then he stopped.
He said there was nothing to be afraid of any more.
He looked terrified.`),
r('n_mama',x=>x.behu>3,`
Do you ever go past Mum's?
- Every time.
And she stays down.
- She stays down.
She always was the sensible one.`),
r('n_spanek',x=>x.behu>3,`
I do not sleep much. I lie there and wait for it, and in the morning I get up again.
Do not look at me like that. I am only describing Tuesday.`),
r('n_lopata',x=>x.pohr>40,`
You bury them, then. You do not only knock them over.
- Somebody has to.
Is it like tucking them in?
- It is a lot like that.
You never did the corners properly.`),
r('n_kamen1',x=>x.pohB==1,`
There is a stone behind the well that was not there yesterday.
- He had it coming.
It is a nice stone. You always do nice work for people you do not like.`,{v:30}),
r('n_kameny',x=>x.pohB>3,`
Four stones now. It is starting to look like a neighbourhood.
I say good evening to them. The Butcher does not strike me as a good evening sort of man.`,{v:30}),
r('n_reznik',x=>x.pohK('brez'),`
So it was the butcher's father, down there. The big one.
- You knew him?
He used to give me the end of the sausage. I hope you were polite about it.`,{v:20}),
r('n_vdova',x=>x.pohK('bvdo'),`
You met the widow.
- She was praying.
For him to come back. Everyone in the village used to say how romantic that was.`,{v:20}),
r('n_novo',x=>x.pohK('novo'),`
I heard the newlyweds down the well last night. Then I did not hear them.
- They were still in their good clothes.
I was going to be asked to their wedding. I had a hat.`,{v:20}),
r('n_potap',x=>x.pohK('potap'),`
Your coat is wet and it smells like a harbour.
- There was a diver.
How long had he been under?
- Too long.
You say that about everybody.`,{v:20}),
r('n_marg',x=>x.pohK('marg'),`
The big bell stopped. The whole yard went quiet. Even the smith put his hammer down.
He stood there with his head tilted, like somebody listening to a child stop crying.`,{v:20}),
r('n_serie',x=>x.prohry>=4,`
That is four times in a row through the flower bed.
- I am learning.
The flowers are not.`,{v:30}),
r('n_serie8',x=>x.prohry>=8,`
I have moved the flowers.
I have put a cushion there instead.
- That is kind of you.
It is practical. You were denting the path.`,{v:30}),
r('n_vyhra',x=>x.v&&x.vyher==1,`
You got to the bottom.
- There is something under the bottom.
Of course there is.
You look like you have seen it. You look like it saw you first.`,{v:55}),
r('n_lucerna',x=>x.zbr=='lucr',`
That is the lantern from the shed.
- It works.
It works on the dead, Dad. I read by that.`,{v:30}),
r('n_kancional',x=>x.zbr=='zalm',`
You took the hymn book.
- It bites.
It always did. I sat behind it every Sunday.`,{v:30}),
r('n_noc',x=>x.behu>6,`
What is it like when they stop? When you bury one, I mean, and it stays.
- Quiet.
Just quiet?
- They look like they put something heavy down.
Huh.`),
r('n_zavist',x=>x.behu>8,`
I counted your stones today. I got to the end and I felt funny.
It took me a while to work out what it was.
- What was it?
Never mind. Pass me the blanket.`),
// druhé jednání: co věděla, co tuší, pravda
r('n_podezreni',0,`
I have been thinking about that winter. The one when I was going to die.
Everybody was very sad and very quiet, and then one night you went out with the spade.
And in the morning I was not going to die any more.
- You got better.
No. I did not get better. I just stopped getting worse.`,{v:60,akt:2}),
r('n_provaz',x=>x.str>=4,`
There are rope burns on the good spade. Old ones.
You never use rope for a grave. You told me that. Lower them with straps, you said, rope is for wells.
- It was a deep one.
How deep?
- Go inside, Nell. It is cold.
I am always cold. How deep?`,{v:62,akt:2,po:'n_podezreni'}),
r('n_pravda',x=>x.ma('s_pravda')&&x.str>=5,`
I asked it.
- Asked who?
I put the tin to my ear and I asked it who dug the hole. It said it could not lie, and then it was quiet for so long that I knew.
- Nell.
They wanted somebody who digs well. And you dig very well.
You buried Death. For me.
- You were coughing. I could hear it through the wall.
Go away, please. Go downstairs, or wherever it is.`,{v:70,akt:2,po:'n_provaz'}),
r('n_ticho',x=>x.odPravdy>=1,`
...
- I brought you the blue blanket.
...
Leave it on the arm.`,{v:70,akt:3,po:'n_pravda'}),
r('n_proc',x=>x.odPravdy>=2,`
I am ready to be angry now. I practised.
- Go on.
Everyone. You did it to everyone. Mrs Finch is flat. The baker's boy has been four years old for as long as I can remember.
- I did not think about everyone.
No. You thought about me.
That is the worst part. I cannot even do this properly.`,{v:70,akt:3,po:'n_ticho'}),
r('n_otazka',x=>x.odPravdy>=3,`
One question, and then I will let you go down.
If you were standing there again. Same night, same cough, same men with the rope.
- I would dig.
Even now?
- I would dig faster.
All right. Thank you for not lying.
It was a terrible answer.`,{v:68,akt:3,po:'n_proc'}),
r('n_prani',x=>x.odPravdy>=4,`
I know what I want. You should sit down.
- There is only one chair.
Then stand there and listen.
I am tired, Dad. I am not sad and I am not brave. I am tired, the way you are after a good long day, and nobody will let me go to bed.
I want it to be my turn.
- I cannot do that.
You are the only person who can. You know where it is. You made the hole.`,{v:75,akt:3,po:'n_otazka'}),
r('n_potom',x=>x.odPravdy>=5,`
You have not said no again.
- I have not said yes.
You sharpened the spade. I heard you.
That is how you say things.`,{v:60,akt:3,po:'n_prani'}),
r('n_strach',0,`
Are you scared of it? The thing on the string?
- No.
I am, a bit. Not of what it does. I am scared it will be boring.
- It is very polite.
Oh no.`,{akt:3,po:'n_prani'}),
r('n_seznam',0,`
I made a list. Things for you to do afterwards.
Fix the gate. Eat something green. Talk to the smith, he is lonely and he likes you.
- And what else?
That is all of it. I did not want to overwhelm you.`,{akt:3,po:'n_potom'}),
r('n_kabat',0,`
When it comes, I want my own coat. Not the blanket.
And I am keeping the boots.`,{akt:3,po:'n_potom'}),
r('n_brana',0,`
You will walk me to the gate, though.
- I will walk you to the gate.
Not any further. You always get lost on the other side of the gate.`,{akt:3,po:'n_seznam'}),
r('n_vtip',0,`
Knock knock.
- Nell.
You are supposed to say who is there. That is the entire joke, Dad. That is the entire situation.`,{akt:3,po:'n_potom'}),
r('n_smrtTvar',0,`
Have you looked at it lately? Over there on the well?
It has your hat.
- I noticed.
It sits like you as well. All the weight on one side, as if the world owed it a stool.`,{akt:3}),
r('n_usmireni',0,`
I am not angry any more, by the way. I forgot to tell you.
- When did you stop?
Some time around the soup.`,{akt:3,po:'n_prani'}),
// po koncích
r('n_konec0',x=>x.kon(0),`
I had the strangest night. I got up, I put on my coat, and somebody very polite held the gate.
- And then?
Then it was morning, and I was in the chair, and the string was tied again.
It was fine, you know. The going. It was a lot like leaving a party early.
So now we both know that. Good.`,{v:85}),
r('n_konec1',x=>x.kon(1),`
You cut it. I heard it go, like a fiddle.
I sat here for a very long time, Dad. The house fell down. You kept bringing me blankets.
And then I woke up, and it was tied again.
Do not do that one twice. I do not think I was being dramatic. I think I was being furniture.`,{v:85}),
r('n_oba',x=>x.kon(0)&&x.kon(1),`
I have had both of them now. The one where I go, and the one where I stay.
- And which one do you want?
The first one. But you were on your own in it, at the gate, and you did not know what to do with your hands.
Is there one where you know what to do with your hands?`,{v:80,po:'n_konec0'}),
r('n_treti',x=>x.treti,`
You are going to do the knocking yourself. Are you?
- Somebody has to. I know the houses.
You would be good at it. You are never late. You do nice work for people you do not like.
Then do ours first. I will have my coat on.`,{v:88}),
// další běžné, ať vydrží
r('n_pocasi',0,`
It has been evening all week.
I am not complaining. It suits everyone.`),
r('n_havran',0,`
Your bird stole my spoon.
- He brings them back.
He brings back spoons, Dad. They are not my spoons.`),
r('n_karty',x=>x.behu>4,`
I taught the ferryman to play cards.
He is very good. He has had the same face the entire time.`),
r('n_kocka',x=>x.behu>5,`
There is a cat on the roof. It has used up all nine and it is still going.
It looks how I feel.`),
r('n_dopis',x=>x.behu>7,`
A letter came from Aunt Prudence. It says she is well and that she has been dead since spring.
I have not decided how to answer that.`),
r('n_strom',x=>x.behu>5,`
That tree does not drop its leaves properly. It lets go of one and then it changes its mind.
Even the tree.`),
r('n_hudba',x=>x.behu>9,`
Somebody plays a hurdy-gurdy under the hill at night. It speeds up when it is nervous.
- That was me.
I know it was you. You cannot keep time.`),
r('n_svatba',x=>x.behu>10,`
I worked out how old I am.
Then I worked it out again the other way, and I got two completely different birthdays.
I would like presents for both.`),
r('n_ptacek',x=>x.behu>12,`
I found an egg. I kept it warm for a week.
Nothing. Things do not start either, have you noticed? Nobody goes, so there is no room.
- I had not noticed.
You should look up from the ground now and then.`),
r('n_dum',x=>x.behu>14,`
The roof is leaking over your bed.
- I do not use the bed.
That is what the roof said.`),
r('n_ucta',x=>x.behu>18,`
Do you know what you are like? You are like the tide. You go down, you come back up, you leave mud on everything.
- Is that good?
It is regular.`),
r('n_padesat',x=>x.behu>=50,`
Fifty. I have been keeping count on the arm of the chair.
- You carved my chair?
It is my chair. Look, that one is where you came back without a boot.`,{v:30}),
r('n_sto',x=>x.behu>=100,`
A hundred times down that hole.
There is no more room on the chair. I have started on the table.
- You could stop counting.
You could stop going.
...
- What is for supper?`,{v:30})
],

// ==================== SMRT ====================
smrt:[
r('s_prvni',x=>!x.behu||x.vz<1,`
Good evening. Is somebody there? The tin is a little rusty.
- Who is this?
I am at the other end of the string. I have been ringing for some time.
- What do you want?
To come up. There is no hurry. I have never been in a hurry.
I would not ask, but I have a great deal of work, and it is all standing around.`,{v:80}),
r('s_kdo',x=>x.behu>0,`
You came back up. Most people used to do that only once, and in the other direction.
- You still have not told me who you are.
You have not asked twice. People rarely do.`),
r('s_klepani',0,`
Do you mind if I knock while we talk? Three times. It helps me think.
It is an old habit. I used to do it on doors.`),
r('s_slusnost',0,`
I never came in without knocking. I want you to know that.
People tell it differently. But I always knocked.`),
r('s_strazci',x=>x.behu>1,`
The people around me sing at night. They tied very good knots.
They are not cruel. They were only frightened, and then they were frightened for a long time.`),
r('s_tma',x=>x.behu>1,`
You asked what it is like down here.
- I did not.
You were about to. It is dark, and the lid is oak. Whoever did this took pride in the corners.`),
r('s_lez',x=>x.behu>2,`
I cannot lie, by the way. It is not a virtue. I simply never learned how.
You are different. You have been quiet for several evenings now, and all of it was lies.`),
r('s_digger',x=>x.behu>2,`
How is the work, Digger?
- How do you know what I do?
I know everyone by their work. Names change at weddings. Hands do not.`),
r('s_stopy',x=>x.behu>3,`
You walk heavier on the left. I can hear it through the ceiling.
You did that the first time as well.
- What first time?
Never mind. I thought we were being honest with one another.`,{v:25}),
r('s_boss1',x=>x.pohB>=1,`
One of them has gone quiet. Thank you. I had him on my list for years.
They do not thank you, I know. They never thanked me either. You learn not to wait for it.`,{v:30}),
r('s_boss5',x=>x.pohB>=5,`
Five. You are doing my work, Digger. You do it slowly and with a great deal of noise, but you do it.
You even close their eyes. I always left that to the family.`,{v:30}),
r('s_reznik',x=>x.pohK('brez'),`
The butcher was afraid of being hungry. He was not even dead when he started worrying about supper.
He is not hungry now.`,{v:20}),
r('s_kat',x=>x.pohK('kat'),`
The hangman and I used to meet at work. He always took his hat off to me.
It is hard to see a colleague go to pieces.`,{v:20}),
r('s_loutk',x=>x.pohK('loutk'),`
She pulled the strings because she could not bear to see them lie still.
I understood that. I only thought it was rude.`,{v:20}),
r('s_mernik',x=>x.pohK('mernik'),`
The surveyor measured me once, through the lid. He said I was exactly as long as he had feared.`,{v:20}),
r('s_sbor',x=>x.pohK('sbor'),`
The congregation asked for eternal life. I did try to explain the word eternal.
They had stopped listening by then. People do, when they are singing.`,{v:20}),
r('s_smrtHrace',x=>!x.v&&x.behu>0,`
You were on my side of the door last night. Only for a moment.
You did not stay. You all do that now. It is a little like being waved at from a passing coach.`,{v:25}),
r('s_prohry',x=>x.prohry>=5,`
Five times in a row. Most people would have taken a hint.
I mean it kindly. I waited in a box for the same reason you keep coming down. We are neither of us any good at stopping.`,{v:30}),
// druhé jednání
r('s_pravda',x=>x.str>=4,`
I have been polite about it, but you must have worked it out by now.
- Say it.
It was a good grave. Straight walls. I have been in a great many, and I have never been in a better one.
You did not ask what was in the box. You were the only one who did not. That is how I knew that you knew.
- They said nobody would have to die.
And nobody did. I am sorry about that.`,{v:72,akt:2}),
r('s_dvere',x=>x.str>=5,`
May I tell you something? I was on my way to your house that night. Yours was the next door.
- I know.
You heard me coming, and you went out the back with a spade.
In all my years, Digger, nobody ever did that. I was almost impressed.`,{v:66,akt:2,po:'s_pravda'}),
r('s_nell',0,`
She talks to me when you are down there. She has a very good ear for silence.
- What did you tell her?
Nothing she did not ask.`,{v:58,akt:2,po:'s_dvere'}),
r('s_kult',0,`
They think that they are guarding me. They sit in a circle and watch the ground.
They stopped asking what they are guarding it from. I believe that it is Tuesday.`,{akt:2}),
r('s_prace',x=>x.behu>6,`
Do you know how many are waiting? I lost count at the bakers.
I do not mind the work. I mind that they are standing. They should have been sitting down long ago.`,{akt:2}),
r('s_ruce',0,`
I have got my hands over the edge. It took some time.
Please do not be alarmed. They are not good for much, except for knocking.`,{v:45,akt:2}),
r('s_kun',0,`
People always ask about the horse. There was no horse. I walked.
You see more when you walk.`,{akt:2}),
r('s_kosa',0,`
And there was no scythe. I had a coat and a list.
The scythe was somebody's idea of a joke, and it stuck.`,{akt:2}),
r('s_deti',x=>x.behu>8,`
- Did you ever feel sorry for anyone?
Everyone. It did not change the list.
I used to walk more slowly to some of the houses. It is not much. It is all I was allowed.`,{akt:2,v:25}),
// třetí jednání: má jeho tvář
r('s_tvar',0,`
Do sit down. The wall is dry on this side.
- That is my hat.
It is. I am told that I always look like somebody the visitor knows. I have had this one for a while.
- Since when?
Since the night you did not ask what was in the box.`,{v:72,akt:3}),
r('s_proc',x=>x.odPravdy>=2,`
- Why do you look like me?
I am not sure that I should say. It is a little like opening a letter for somebody.
I have never worn a face for this long. I think that it is waiting for you to notice something.`,{v:62,akt:3,po:'s_tvar'}),
r('s_nellChce',x=>x.ma('n_prani'),`
She told you, then.
- She told me.
She told me first. I said that it was not my place to pass it on. She said that I was a coward.
Nobody has ever called me that. I have been thinking about it all day.`,{v:66,akt:3}),
r('s_brana',0,`
When it is time, I will knock. Even if the door is open. Even if she is standing in it with her coat on.
I would like you to know that I will knock.`,{akt:3,po:'s_nellChce'}),
r('s_kopac',0,`
You could have filled in the hole at any time, you know. You could have come with a longer spade.
Instead you keep the edges tidy. I hear you doing it.
You have been visiting me, Digger.`,{akt:3,po:'s_tvar'}),
r('s_unava',0,`
I am a little tired. That is new.
I used to think that it was something that only happened to other people. Usually just before I met them.`,{akt:3}),
r('s_pole',x=>x.pole&&!x.kon(0)&&!x.kon(1),`
You have been to the bottom with three different coats on. The last stairs are open now.
There is a field down there, and it is snowing on it. You will find me under the snow.
They will not let you through politely. You have a spade, though.`,{v:78}),
r('s_konec0',x=>x.kon(0),`
You let me out. It was a good morning. I did the whole village before breakfast.
- You are still on the string.
Yes. That was how it goes, if you let me out. Now you have seen it. The night is long, and the string shows all of it, if you pull hard enough.
You have not chosen yet, Digger. You have only looked.`,{v:84}),
r('s_konec1',x=>x.kon(1),`
You cut me loose from everyone. That was very quiet.
I lay there and I knocked on the lid now and then. Three times. Nobody came.
I am not reproaching you. I only wanted to say that I counted.`,{v:84}),
r('s_treti',x=>x.treti,`
You have seen both. You have buried every one of them, and me as well, twice.
There is a third way. I did not mention it, because nobody asked.
- I am asking.
I am tired, and you are never late. You know every house. You already do the work, and you already have the face.
I would only have to give you the list.
Come down once more. And bring her coat. She will want her own.`,{v:89}),
r('s_hloubka',x=>x.hlub>0,`
You went past the bottom. I felt you go by, on the other side of the lid.
- What is down there?
Everything that nobody came back to tell. I would not call it a place. It is more of a habit.`,{v:30}),
r('s_hloubka5',x=>x.hlub>=5,`
You keep going deeper than I am. I am not used to being passed.
The ones down there are older than knocking. They will not answer the door, Digger. They are the door.`,{v:30}),
// běžné
r('s_po1',x=>x.kon(2),`
I am sitting down. I would recommend it to anybody.
- She knocked first. From the inside.
I heard. I nearly said come in.
You were on time, Digger. You held the gate, and you did not get lost.`,{v:88}),
r('s_po2',x=>x.kon(2),`
How is the list?
- Long.
Do the bakers in the morning. They like to be up for it.
And the ones under the hill will need fetching for a while yet. They have grown stubborn. Take the spade.`,{v:70,po:'s_po1'}),
r('s_po3',x=>x.kon(2),`
I tried being late today. On purpose. I sat here and I was late for nothing at all.
It was marvellous.`,{po:'s_po2'}),
r('s_hodiny',x=>x.behu>4,`
Is it evening up there?
- It is always evening.
That is my fault, I think. Something has to end before the next thing can begin. It turns out that includes Wednesday.`),
r('s_zvonek',x=>x.behu>5,`
They tied the bell on so that they would hear me if I moved.
It is a kind thing to do for somebody, really. You do it for cats.`),
r('s_sny',x=>x.behu>9,`
Do you dream when you are dead? You have had more practice than anyone.
- There is dirt, and then there is Nell telling me off.
Yes. That is more or less how I would have arranged it.`),
r('s_vtip',x=>x.behu>10,`
Your daughter has taught me a joke. It begins with knocking.
I have told it four times now. She says that my delivery is excellent.`),
r('s_otazka',x=>x.behu>12,`
May I ask you something? When you bury them, what do you say?
- Nothing. Sometimes I say good night.
Good night. I never thought of that. I always said come along.`),
r('s_deset',x=>x.behu>=10,`
That is ten times. You are the only person I have ever met more than once.
It is pleasant. I am beginning to see why you all do it.`,{v:25}),
r('s_padesat',x=>x.behu>=50,`
Fifty visits. I looked for the word for it, and I believe that the word is neighbour.`,{v:25})
],

// ==================== SLEPÝ KOVÁŘ ====================
kovar:[
r('k_prvni',0,`
Who is that? Heavy left foot, spade on the back. You are the one who was standing about down there.
- You were working in the dark.
It is all the same to me. But the roof leaks less up here, so I am staying.
There are three straw men behind me. Take anything off the rack and see what it does to them.
They do not get up again. I find it restful.`,{v:80}),
r('k_ruka',0,`
Give me the thing. Not to look at, to hold.
Hm. You grip it like a spade. Nothing wrong with that. Everything is a spade, if you are honest about it.`),
r('k_oci',x=>x.vz>1,`
You want to know about the eyes. Everybody waits a polite while, and then they want to know.
I looked at something I was pouring. I looked too long, because it was the best thing I ever made.
That is all. It was worth about one eye.`),
r('k_zvuk',x=>x.vz>1,`
Stand still a moment. Hear that bell on the post?
Somebody poured that properly. There is no lead in it. It is all bronze and bad conscience.`),
r('k_jehla',x=>x.vz>2,`
A sword is only a door handle. You put it into somebody and they go through.
At least that is how it used to be. Now they go through and then they come back for their hat.`),
r('k_huti',x=>x.pohK('marg')||x.kde==5,`
You have been in the foundry.
- You know it?
I can smell it on you. Hot sand and singing. I worked there for eleven years.
We made one bell. One. The rest of the time we made excuses.`,{v:35}),
r('k_zvon',x=>x.vz>3&&x.ma('k_huti'),`
I will tell you, and then we will not talk about it.
They wanted a bell for a grave. So that they would hear it if anybody moved. I thought that it was for somebody buried by mistake. I thought that it was a kindness.
I made it as loud as I could.
- I dug the hole.
Did you. Well.
Then we should not stand too close together. People will think it is a guild.`,{v:60,akt:2}),
r('k_vina',x=>x.vz>4,`
Do you sleep?
- No.
Me neither. I hammer. The girl says that it is a comfort. She is a bad liar, that one. I like her.`,{akt:2,po:'k_zvon'}),
r('k_prosba',x=>x.vz>6,`
When you get to the end of that string, do me a favour. Ring it once, properly, and then take it down.
I would like to hear it stop. I have never heard anything of mine stop.`,{v:50,akt:3,po:'k_zvon'}),
r('k_marg',x=>x.pohK('marg'),`
I heard the great one crack. From here.
Do not apologise. She was out of tune from the first day, and nobody would tell her.`,{v:30}),
r('k_zvonik',x=>x.pohK('zvoboss'),`
You met the man on the rope.
- He had the bell in him.
I told them that it was hung too low. I told them in writing.
He used to ring it with three knocks first, so that nobody would be frightened. I always thought that was decent of him.`,{v:30}),
r('k_evo',x=>x.evo>0,`
Somebody has been at this one. It went into the ground as one thing and it came out as another.
I did not teach you that. Who taught you that?
- The peddler.
I might have known. He never signs his work.`,{v:30}),
r('k_po',x=>x.kon(2),`
Heavy left foot. No spade on the back. And three knocks before you came round the corner.
So it is you now.
- It is me now.
Not yet for me, I hope. I have a gate hinge to finish. She left me instructions.`,{v:80}),
r('k_mortar',x=>x.zbr=='mozd',`
You took the mortar down there. Indoors.
- It clears a room.
It clears the room, yes. That is one way of describing a ceiling.`,{v:30}),
r('k_sekery',x=>x.zbr=='sekr',`
Hatchets. Good. You throw them and they come back. I wish I had known more people like that.`,{v:30}),
r('k_luk',x=>x.zbr=='luk',`
A bow. I can hear the string from here, it is dry. Rub some wax into it. Ask the candle lady, she has plenty.
And wait for the draw. Everyone lets go too soon. It is only a bow, but I am speaking generally.`,{v:30}),
r('k_lopata',x=>x.pohr>150,`
Your spade needs a new edge. How many have you put down with it?
- I stopped counting.
Then it is not a tool any more. It is a relative.`,{v:20}),
r('k_nell',x=>x.vz>2,`
The girl described the sunset to me. She said that it looks like the forge, only nobody is hitting it.
I have had worse sunsets described to me by professionals.`),
r('k_slama',x=>x.vz>3,`
I have named the straw men. The left one is Gideon.
I will not tell you why. He knows what he did.`),
r('k_hreb',x=>x.vz>4,`
I made nails this week. Coffin nails. Nobody ordered them. I only wanted to make something that is meant to be the last thing.`),
r('k_zena',x=>x.vz>5,`
I had a wife. She is still somewhere, I expect. That is the trouble with nobody dying. You cannot even be a widower. You are only a man whose wife went out.`,{akt:2}),
r('k_konec',x=>x.kon(0),`
I dreamt that it rang once and then it stopped. The bell. Properly stopped.
I sat up and cried like a child, and I do not even have the equipment.`,{v:40})
],

// ==================== SVÍČKÁŘKA ====================
svickarka:[
r('c_prvni',0,`
You may come closer, but do not breathe out.
- You had a table down there.
I had a table down there and nobody to buy anything. The dead do not need light. They only bump into it.
Bring me bones. I render them. What you get for them will hold, and I do not do refunds.`,{v:80}),
r('c_jmena',x=>x.vz>0,`
Every candle has a name on it. I did not put them there. They come up in the wax while it cools.
- Whose names?
Somebody who should have gone, and has not. I keep them burning until they can.`),
r('c_svice',x=>x.sv>0,`
One has gone out over there. It was not the wind.
- I got to the bottom.
Then somebody lay down when you did. Do not look so pleased. There are nineteen more on that stand, and that is only the front row.`,{v:35}),
r('c_svice5',x=>x.sv>=5,`
Five are dark. It is harder for you each time, is it?
- It is.
It would be. There is less light down there. You are putting it out, you know. That is what you are doing it for.`,{v:35}),
r('c_svice20',x=>x.sv>=20,`
All twenty. I have not seen that stand dark since I was a girl.
It is a good dark. I had forgotten that there was a good one.`,{v:45}),
r('c_klobouk',0,`
- Your hat is on fire.
Seven times over. It saves a hand.`),
r('c_kosti',x=>x.vz>1,`
People think that it is grim, making candles out of bone.
You make graves out of ground. We both work with what is lying about.`),
r('c_vosk',x=>x.vz>2,`
Wax remembers whoever held it last. That is why I wear gloves with some customers.
Give me your hand. No. The other one. Hm.
You should have worn gloves as well, that night.`,{akt:2,v:35}),
r('c_nell',x=>x.vz>3&&x.akt>1,`
There is a small one, at the back, behind the others. I do not sell it.
- What does it say?
You know what it says. It has your handwriting.
It has burned for all these years and it is still exactly the same height. Do you have any idea how unnatural that is, for a candle?`,{v:62,akt:2}),
r('c_nell2',x=>x.ma('n_prani')&&x.vz>4,`
She came over yesterday. In your boots. She asked if she could see it.
She held her hand next to it for a while. Then she said that it looked tired.
I have been doing this for a very long time, and I had to go and stir something.`,{v:62,akt:3,po:'c_nell'}),
r('c_foukni',x=>x.vz>6,`
Anybody could blow it out, you know. It is only a candle.
It would just light itself again. I have tried it with my own.`,{akt:3,po:'c_nell'}),
r('c_moje',x=>x.vz>5,`
Yes, there is one with my name. On the hat, at the very top. I like to know where it is.`),
r('c_po',x=>x.kon(2),`
The little one at the back has gone out.
- I know. I was there.
It went out the way they are supposed to. A bit of smoke, straight up, and then the smell of somebody's birthday.
I am going to keep the stub. You may have it when you want it.`,{v:80}),
r('c_vcely',x=>x.zbr=='roj',`
You went down with the bees. Did they mind?
- They seemed glad to get out.
I used to have hives. The bees left first. They always know when nobody is going to change anything.`,{v:30}),
r('c_kadidlo',x=>['cep','kadi'].includes(x.zbr),`
You swung church silver at people.
- It was already dented.
I am not scolding. It is the first time I have heard of it doing any good.`,{v:30}),
r('c_zapach',x=>x.vz>2,`
You smell of cellar, gunpowder and lilies. The lilies are new.
- I fell on somebody's wreath.
Keep it. It is an improvement.`),
r('c_stesti',x=>x.vz>4,`
Snuff a candle and somebody lies down. Win, and one goes dark. I did not make that rule. I only noticed it, like damp.`),
r('c_kostnice',x=>x.kaple>=6,`
You have paid for half my chapel by now. I had a brass plate made.
It says Anonymous. You did not strike me as a brass plate person.`,{v:25}),
r('c_konec',x=>x.kon(0),`
I dreamt that they all went out at once. The whole hill. I could hear people sitting down.
I sat down too. It was lovely. Then I had to get up and light the stove.`,{v:40})
],

// ==================== PŘEVOZNÍK ====================
prevoz:[
r('p_prvni',x=>!x.behu,`
You are going down.
- I am.
It used to be that people paid me to go across. Nobody goes across now. So I go down, and I wait, and I come back empty.
Step in the middle of the boat. It is shallow until it is not.`,{v:80}),
r('p_znovu',x=>x.behu>0,`
You again.
- Me again.
I did not bring you back up, you know. I only take people one way. You find your own way back, through the flowers.`),
r('p_cena',x=>x.vz>0,`
You do not have to pay. I only hold out the hand from habit.
Leave the coin on the plank, though. It helps me feel that something is happening.`),
r('p_reka',x=>x.vz>1,`
There was a river here once. You could not see the other side, and you were not meant to.
Then one night it simply stood still. Rivers are not good at standing still. That is what this is. This is a river that has given up.`),
r('p_ticho',x=>x.vz>1,`
The dead were good company. They never asked how long it would take.
You ask every time.
- How long will it take?
There. You see.`),
r('p_karty',x=>x.vz>2,`
The girl cheats at cards.
- She told me that you were winning.
I am winning. I only mentioned that she cheats.`),
r('p_potap',x=>x.pohK('potap'),`
You found the diver. He used to go down under my boat and tap on the bottom.
I miss the tapping. I do not miss the diver.`,{v:30}),
r('p_zena',x=>x.vz>3,`
I remember everybody I took across. It is not hard. They sit facing me.
I took your wife.
- I know.
She had a grey shawl. She did not look back, and then she did.`,{v:58,akt:2}),
r('p_slib',x=>x.vz>4,`
She asked me something, your wife. When we were nearly there.
She asked if I would wait for the girl. So that she would not have to cross with a stranger.
I said that I would.
- That was a long time ago.
Yes. It was. I am still waiting. I thought that you should know who for.`,{v:64,akt:2,po:'p_zena'}),
r('p_misto',x=>x.ma('n_prani'),`
I have washed the boat.
- What for?
You know what for. I put a cushion on the front seat. It is the better seat.`,{v:62,akt:3,po:'p_slib'}),
r('p_ty',x=>x.vz>7,`
There is no seat for you in it. I looked. I have a list from the old days, and you are not on it.
- What does that mean?
I drive the boat. I do not write the list. But I have seen that happen only once before, and he was not a passenger either.`,{v:50,akt:3,po:'p_slib'}),
r('p_boty',x=>x.vz>2,`
Wipe your feet.
- It is a boat.
It is my boat.`),
r('p_hloubka',x=>x.hlub>0,`
You went further down than I go.
- Is there anything to stand on?
I would not know. I have only ever heard it breathing.`,{v:35}),
r('p_po',x=>x.kon(2),`
I took her across.
- How was she?
She sat in front. She asked how deep it was, and I told her that it was exactly deep enough.
Your wife was standing on the other side in the grey shawl. She had been early, she said. She did not mind.`,{v:80}),
r('p_rychle',x=>x.v&&x.min<22,`
That was quick. I had not even sat down.`,{v:30}),
r('p_dlouho',x=>x.min>40,`
You were gone for a long time. I played both hands of cards. I lost.`,{v:30}),
r('p_sneh',x=>x.snih,`
It is snowing. It never snowed here before.
It is falling on the water and it is melting. Do you see? It is moving. Only a little, but it is moving.`,{v:45}),
r('p_vesla',x=>x.vz>5,`
Do you want to row?
- Would it help?
No. But people like to hold something.`),
r('p_konec',x=>x.kon(0),`
I dreamt that the river ran. I had a full boat, and they were all talking at once, and nobody was sad.
Your girl sat in front. She told everybody to keep their hands inside.`,{v:44})
],

// ==================== SLEPÁ JEPTIŠKA ====================
// šije rubáše; přijde, když je koho pohřbívat
jeptiska:[
r('j_prvni',0,`
Somebody has started burying people again. I came as soon as I heard.
- Who told you?
The ground. It sounds different with somebody in it.
I make shrouds. I have made two hundred since that winter, and nobody has needed a single one. Stand still. I will do yours.`,{v:80}),
r('j_mira',x=>x.vz>0,`
Arms out. Hm. You are wider than you sound.
- It is the coat.
Everybody says that it is the coat.`),
r('j_oci',x=>x.vz>0,`
You are wondering about my eyes.
- I did not want to ask.
I gave them a rest. When nothing ends, you have seen most of it by spring.`),
r('j_steh',x=>x.vz>1,`
The last stitch goes through the nose. It is an old custom. It is so that we are sure.
- Sure of what?
It used to be a very short conversation.`),
r('j_klaster',x=>x.vz>2,`
There were nineteen of us in the house. We prayed for the dying, in shifts, all night.
Then nobody was dying. We went on for a while. It is hard to stop a thing like that.
- And now?
Eighteen of them are still at it. I took the good needles.`),
r('j_nell',x=>x.vz>1,`
Your girl reads to me. She leaves out the last chapter.
- She does that.
I told her that I do not mind endings. She said that it was not me she was worried about.`),
r('j_svatba',x=>x.pohK('novo'),`
You brought the two newlyweds to bed. I heard the ring hit the floor.
I had sewn them one shroud for both. It was a joke, at the time. Now it was simply the right size.`,{v:30}),
r('j_vdova',x=>x.pohK('bvdo'),`
That was my lace, on the Widow. She asked for the strong thread.
I should have asked what she meant to hold on to.`,{v:30}),
r('j_maly',x=>x.vz>2,`
I have a small one in my basket. It is finished. It has been finished since that winter.
- Who is it for?
A man ordered it. He paid in advance, and then he did not come for it. I knew his cough. No. Not his. The cough behind him, in the doorway.
- I did not need it after all.
No. You did not. I have always wondered whether to be glad.`,{v:58,akt:2}),
r('j_maly2',x=>x.ma('n_prani'),`
I took the small one out last night. I have let down the hem.
- Why?
Because she has grown, Gravedigger. People do, even here. Somebody ought to have noticed.
It is the best work that I have. She will be warm in it. I thought that you should hear it from me.`,{v:62,akt:3,po:'j_maly'}),
r('j_trhlina',x=>x.prohry>2,`
You keep coming back with holes in you.
I can mend cloth. I am only telling you what I can mend.`,{v:28}),
r('j_konec',x=>x.kon(0),`
I dreamt that I ran out of thread. They came one after another, and every one of them lay still while I worked.
It was the best day I have ever had. I woke up with my thumb bleeding.`,{v:44})
],

// ==================== OBCHODNÍK ====================
// počítá peníze a nikdy mu nevyjdou dvakrát stejně
obchodnik:[
r('o_prvni',0,`
Two hundred and six. Two hundred and seven. Good evening. Two hundred and. Now look what you did.
- I can come back later.
Everybody can. That is what ruined me. Nobody settles up when there is always a tomorrow.
Sit down. Not on the trunk. I lend money. Bones will do for a deposit, they hold their price.`,{v:80}),
r('o_pocet',x=>x.vz>0,`
I counted it nine times today. I got nine different answers.
- Perhaps somebody is taking it.
Nobody has come near me. I would almost be pleased.`),
r('o_rubl',x=>x.vz>1,`
This one has a king on it that nobody remembers. This one has a hole. This one is a button.
- Why do you keep the button?
It is the only one that was ever worth the same twice.`),
r('o_dedic',x=>x.vz>1,`
I had three sons waiting to inherit. Nice boys. They have been waiting for a long time now.
They used to visit on Sundays. They looked at me the way you look at a kettle.`),
r('o_pojist',x=>x.vz>2,`
I used to sell burial insurance. It was the best business in the valley.
- And then?
Nobody died. I got rich in one winter, and I have not had a customer since. Think about that, on the way down.`),
r('o_pradlo',x=>x.vz>2,`
Your girl beat me at cards. I owe her eleven coins and a hat.
- She cheats.
I know. I let it stand. It is nice to lose something.`),
r('o_mince',x=>x.mince>600,`
I can hear you. You had a fortune on you, and you left it all down there again.
- It runs out at the gate.
Of course it does. That is toll. I would give a lot to know who is collecting.`,{v:30}),
r('o_kramar',x=>x.rem=='kramar',`
You went down in the peddler's coat. That was my cousin's.
- What happened to him?
He gave a discount.`,{v:30}),
r('o_lano',x=>x.vz>2,`
Forty yards of good rope. That is what they bought from me, that winter. And a lock. And nails, the long ones.
- You sold it to them.
They paid in full and they were very polite. I asked if it was for a boat. They said yes, and I wrote down boat.
I have it here in the book. I look at that word a lot.`,{v:58,akt:2}),
r('o_ucet',x=>x.akt>2,`
I finally got the same number twice.
- How much is it?
Not enough. But it was the same. Do you know what that means? Something has started to hold still.`,{v:45,akt:3,po:'o_lano'}),
r('o_konec',x=>x.kon(0),`
I dreamt that my sons came on a Sunday, and they had black gloves on, and they were all crying.
I have never slept so well.`,{v:44})
],

// ==================== ALCHYMISTA ====================
// dřív byl v tomhle kraji lékařem; přijde, když hráč zná začátek příběhu
alchymista:[
r('a_prvni',0,`
Do not breathe in. Now you may. No. Wait. Now.
- What is it?
I do not know yet. It was supposed to be soup.
I make bottles. Each of them does something good and something else. I write the good thing on the label. I am learning to write the other thing too.`,{v:80}),
r('a_maska',x=>x.vz>0,`
- Do you ever take that off?
There are herbs in the beak. They keep the bad air out.
- And what do they smell of?
The bad air, mostly. I have not changed them since that winter.`),
r('a_pokus',x=>x.vz>0,`
I tried the last one on myself. I could see through doors for an hour.
- That sounds useful.
I had no doors. I saw straight through the hill. I would rather not talk about it.`),
r('a_lek',x=>x.vz>1,`
People ask me for something to make it stop. They do not say what. They look at their hands.
I give them peppermint.`),
r('a_kohout',x=>x.vz>2,`
I cured a rooster of old age. It has been crowing for six days.
- Where is it now?
Inside the kettle, I think. It went very quiet when I opened the lid.`),
r('a_slabost',x=>x.vz>1,`
Everything I make takes something away. I used to think that it was a mistake in the recipe.
Then I noticed that it is the recipe.`),
r('a_potap',x=>x.pohK('potap'),`
The diver owed me for a bottle. It was for holding his breath.
- It worked.
Yes. I have had complaints about less.`,{v:30}),
r('a_doktor',x=>x.vz>1,`
I was not always an alchemist. There was a brass plate on my door once. It said Doctor.
- I remember the plate.
I thought that you might. I had a house on a hill, that winter. A girl with a cough. I went on Mondays and on Thursdays.
Then I had nothing left in the bag, so I stopped coming. It is a small thing to do. You simply do not go out on a Thursday.`,{v:58,akt:2}),
r('a_doktor2',x=>x.vz>3,`
Say it, if you want to. I have a mask on. It is easier to say things to a mask.
- If you had come, I would have been at home.
Yes.
- I would not have gone to them.
Yes. I have done that sum every night. It always comes out the same. I am the first line of it.`,{v:60,akt:2,po:'a_doktor'}),
r('a_utery',x=>x.ma('n_prani'),`
I went to see her. I took the plate off the shelf and I went. It was a Thursday.
- What did she say?
That I was late. Then she asked me if it would hurt.
I told her the truth. I said that I have asked everybody I know, and nobody has ever complained.`,{v:62,akt:3,po:'a_doktor2'}),
r('a_konec',x=>x.kon(0),`
I dreamt that somebody knocked, in the night, the way they used to. Come quickly, Doctor. And I came too late, and everybody was kind about it.
I had forgotten that they used to be kind about it.`,{v:44})
]};

// ==================== SKLÁDANÉ REAKCE ====================
// k = kdo, id, kdy(x), t(x) = text; x.N jsou jména do vět: zab (kdo zabil), zbr, rem, misto, boss, spoj
export const SKLADANE=[
{k:'nell',id:'zab1',kdy:x=>x.N.zab&&!x.v,t:x=>`${x.N.Zab}. That is what got you this time?\n- It was faster than it looked.\nThey always are, when you tell it.`},
{k:'nell',id:'zab2',kdy:x=>x.zabN>1&&!x.v,t:x=>`${x.N.Zab} again. That is ${x.zabN} times now.\nYou two should talk.`},
{k:'nell',id:'zab3',kdy:x=>x.N.zab&&!x.v,t:x=>`I drew ${x.N.zab} from the way you were limping. Is it any good?\n- It had more arms.\nI ran out of paper.`},
{k:'nell',id:'boss',kdy:x=>x.zabB&&!x.v,t:x=>`You got all the way to ${x.N.zab}, then.\n- Nearly had it.\nNearly is a small village just outside of dead, Dad.`},
{k:'nell',id:'brzo',kdy:x=>!x.v&&x.min<3&&x.behu>1,t:x=>`Back already? The chair is still warm. I mean mine. I am in it.`},
{k:'nell',id:'dlouho',kdy:x=>x.min>35,t:x=>`You were down there for ages. I read an entire book.\n- Was it good?\nEverybody lives. I threw it in the hole.`},
{k:'nell',id:'pohrb',kdy:x=>x.pohrB>=25,t:x=>`${x.pohrB} buried, in one night.\n- How do you know?\nThe ground settles. The cups walk across the table.`},
{k:'nell',id:'nepohrb',kdy:x=>x.zabito>150&&x.pohrB<6,t:x=>`You left a lot of them lying about. I can hear them getting up again from here.\nFinish your work, Dad. You are the one who taught me to put things back.`},
{k:'nell',id:'rem',kdy:x=>x.rem!='hrobnik',t:x=>`You went as the ${x.N.rem} this time.\n- It is only a different coat.\nIt is a completely different walk. I nearly did not wave.`},
{k:'nell',id:'vyhra',kdy:x=>x.v,t:x=>`You won. I can tell. You closed the gate behind you.`},
{k:'nell',id:'vyhra2',kdy:x=>x.v&&x.N.boss,t:x=>`So ${x.N.boss} is lying down now.\n- For tonight.\nYou should put that on the stone. For tonight. It would suit most of them.`},
{k:'nell',id:'misto',kdy:x=>x.N.misto&&!x.v,t:x=>`Where did you get to?\n- ${x.N.misto}.\nWhat is it like?\n- Damp.\nYou should write travel books.`},
{k:'nell',id:'spoj',kdy:x=>x.N.spoj&&x.spoju>=4,t:x=>`There were lights under the hill last night. All colours. What was that?\n- They call it ${x.N.spoj}.\nWho calls it that? Who else is down there giving things names?`},
{k:'nell',id:'rekord',kdy:x=>x.rekord,t:x=>`You have never been that far down before.\n- How can you tell?\nYou have a new kind of mud.`},
{k:'nell',id:'zlato',kdy:x=>x.mince>900,t:x=>`Your pockets are ringing.\n- It is only coins. I cannot spend them up here.\nThen why do you carry them all the way home?\n- I do not. They run out at the gate.\nThat is the saddest thing you have ever said, and you said it about money.`},
{k:'smrt',id:'zab1',kdy:x=>x.N.zab&&!x.v,t:x=>`${x.N.Zab} did that? I am sorry. That one was never good with people.`},
{k:'smrt',id:'zab2',kdy:x=>x.zabN>2&&!x.v,t:x=>`${x.N.Zab}, for the ${x.radova} time. In my day that would have been the end of the conversation.`},
{k:'smrt',id:'zbr',kdy:x=>x.N.zbr,t:x=>`I heard the ${x.N.zbr} last night. It is a loud way to say good evening.`},
{k:'smrt',id:'vyhra',kdy:x=>x.v,t:x=>`It is quieter tonight. I could nearly hear the snow.\nYou did that. It will not last, but neither did anything, once, and people were quite fond of it.`},
{k:'smrt',id:'pohrb',kdy:x=>x.pohrB>=20,t:x=>`${x.pohrB} of them are lying still because of you. I would have needed a whole morning.`},
{k:'smrt',id:'nula',kdy:x=>x.pohrB<1&&x.zabito>40,t:x=>`You did not bury a single one. You only knocked them down.\nIt is not the same thing, Digger. You of all people.`},
{k:'smrt',id:'misto',kdy:x=>x.N.misto,t:x=>`You were in ${x.N.misto} last. I could hear you overhead. You stopped for a while by the wall.\n- I was out of breath.\nI know. I was counting.`},
{k:'smrt',id:'rekord',kdy:x=>x.rekord,t:x=>`Further than before. The lid shook a little.\nPlease do not hurry on my account. But I did notice.`},
{k:'smrt',id:'brzo',kdy:x=>!x.v&&x.min<3&&x.behu>1,t:x=>`That was a short one. I had only just put the tin to my ear.`},
{k:'smrt',id:'boss',kdy:x=>x.zabB&&!x.v,t:x=>`${x.N.Zab} is not evil. Only late. Being that late does something to a person.`},
{k:'kovar',id:'zbr1',kdy:x=>x.N.zbr,t:x=>`Give me the ${x.N.zbr}. Hm. It is warm, and there is a hair in it.\nIt did what it was made for. I wish I could say that about more of us.`},
{k:'kovar',id:'zbr2',kdy:x=>x.N.zbr&&!x.v,t:x=>`The ${x.N.zbr} was not the trouble. I checked it. The trouble was behind it.\n- Me.\nI was going to say the handle.`},
{k:'kovar',id:'zbr3',kdy:x=>x.N.zbr&&x.v,t:x=>`You went all the way down with the ${x.N.zbr}. I will tell Gideon. He will not believe it.`},
{k:'kovar',id:'zab',kdy:x=>x.N.zab&&!x.v,t:x=>`I hear that it was ${x.N.zab}. What did it hit you with?\n- Everything.\nThat is hard to forge against.`},
{k:'kovar',id:'evo',kdy:x=>x.evoB>0,t:x=>`${x.evoB==1?'One of them':'More than one of them'} changed on you down there. I felt it in the anvil.\nMetal does that when it is frightened. People too, but they are slower about it.`},
{k:'svickarka',id:'kosti',kdy:x=>x.kosti>25,t:x=>`I hear you rattling. You have brought me something.\nPut it by the pot. And wipe the ones that still have a sock on.`},
{k:'svickarka',id:'zab',kdy:x=>x.N.zab&&!x.v,t:x=>`I had one candle flicker last night, all on its own. That will have been when ${x.N.zab} found you.\nIt did not go out. They never do.`},
{k:'svickarka',id:'vyhra',kdy:x=>x.v,t:x=>`I was asleep on my feet, and then there was one light less. I knew that it was you.`},
{k:'svickarka',id:'pohrb',kdy:x=>x.pohrB>=15,t:x=>`${x.pohrB} went into the ground and stayed there. Do you know what that does for the draught in here? Thank you.`},
{k:'svickarka',id:'ohen',kdy:x=>['svice','kadi','cep'].includes(x.zbr),t:x=>`You took fire down with you. You could have asked. I have opinions about fire.`},
{k:'jeptiska',id:'zab',kdy:x=>x.N.zab&&!x.v,t:x=>`${x.N.Zab} did this? Turn round. Yes. I can put my whole hand through.\nYou are lucky that it was mostly coat.`},
{k:'jeptiska',id:'pohrb',kdy:x=>x.pohrB>=12,t:x=>`${x.pohrB} in one night. I cannot sew that quickly.\nPut their collars straight, at least. It costs nothing.`},
{k:'jeptiska',id:'nula',kdy:x=>x.pohrB<1&&x.zabito>40,t:x=>`I hear that you left all of them lying on the floor.\nEven a sack would have been something.`},
{k:'obchodnik',id:'mince',kdy:x=>x.mince>200,t:x=>`${Math.round(x.mince)} coins went through your hands last night. I felt every one of them go by.`},
{k:'obchodnik',id:'zab',kdy:x=>x.N.zab&&!x.v,t:x=>`I had money on you against ${x.N.zab}.\n- On me to win?\nLet us say that I am not out of pocket.`},
{k:'obchodnik',id:'vyhra',kdy:x=>x.v,t:x=>`You won. Everybody else in the yard bet on the other side.\nI am buying soup. Somebody else is paying for it.`},
{k:'alchymista',id:'zab',kdy:x=>x.N.zab&&!x.v,t:x=>`${x.N.Zab}. What were the symptoms?\n- It hit me.\nYes. That is how it usually starts.`},
{k:'alchymista',id:'dlouho',kdy:x=>x.min>35,t:x=>`You were down there for hours. What did you drink?\n- Whatever was dripping.\nThat was me, I am afraid. I empty the kettle into the well.`},
{k:'alchymista',id:'vyhra',kdy:x=>x.v,t:x=>`It worked! You are alive, and you have the usual number of arms.\nI will write that on the label.`},
{k:'prevoz',id:'min',kdy:x=>x.min>0,t:x=>`${x.min<8?'You were hardly gone.':x.min<25?'You were gone for about as long as it takes to mend a net.':'I had given you up. Then I remembered that there is no such thing.'}`},
{k:'prevoz',id:'zab',kdy:x=>x.N.zab&&!x.v,t:x=>`${x.N.Zab}, was it. I had one of those in the boat once. It would not sit down.`},
{k:'prevoz',id:'misto',kdy:x=>x.N.misto,t:x=>`I dropped you off, and you walked to ${x.N.misto}. I would have taken you there. You only had to say.`},
{k:'prevoz',id:'vyhra',kdy:x=>x.v,t:x=>`The water moved last night. One ripple. I got up to look at it.`},
{k:'prevoz',id:'rem',kdy:x=>x.rem!='hrobnik',t:x=>`You weighed differently in that coat. The boat noticed before I did.`}
];

// lístek na prázdném křesle po třetím konci
export const LISTEK=['Fix the gate.','Eat something green.','Talk to the smith. He is lonely and he likes you.','The boots are by the door. They were always too big.','Knock knock. (You are supposed to say who is there.)'];
// krátké věty, když už není co říct
export const KLID={
nell:['Go on. I am not going anywhere.','Mind the step.','You have mud on your face. No. That is just your face.','If you find my spoon down there, bring it.','I am at a good part.','Close the gate, please. The dead get in.','You are hovering, Dad.','Try not to land on the lavender.','You are standing in my sunset.','Have you eaten? That was not a trap. It was a question.','Yes, I am warm. Yes. All the way down.','I was asleep. I was not, but it would have been nice.','Do that thing with your face again. The worried one. There it is.','The flowers say hello. They do not, but one of us has to talk.'],
smrt:['I am still here.','Three knocks. That was me.','Take your time.','There is no hurry. There never was.','The string is holding.','It is dark. I do not mind it as much as I did.','I was counting. I will start again.','You have a kind way of saying nothing.','Something is digging on my left. I think that it is a mole.','I would offer you a seat.','Is it still evening? I thought so.','I am all ears. It is mostly the tin.'],
kovar:['The straw men are ready when you are.','Mind the iron. It is the one that glows.','Hit something. You will feel better.','I am listening. I am also working.','You are in my light. That was a joke.','Pass me the small one. No. The other small one.','It is hot. That is how you know that it is ready. It is the same with soup.','Gideon says good evening. He does not. He is straw.','You are breathing on the steel.','If it rattles, it is loose. If it does not rattle, it is lost.'],
svickarka:['Do not lean on that.','I have wax on. Speak quickly.','Everything is still burning.','Bones on the left, please.','Nobody is out tonight. I mean, nobody has gone out.','That one is not for sale. Neither is that one.','Stir this for a moment. Slower. You are good at slow.','I am not lonely. I have two hundred people here.','You are making a draught.'],
prevoz:['Whenever you like.','The boat is not going anywhere. It is waiting for you to.','Middle of the boat.','It is high water. It is always high water.','Good evening. That was all.','I had a thought earlier. It has gone across.','Watch the plank.','Nothing is biting. Something was, but I spoke to it.','I am listening to the water. It is not saying anything. I keep hoping.','You again. Good.']};

Object.assign(KLID,{
jeptiska:['Stand still. I lost count.','That is not my knee. That is the pincushion.','I know that it is you. You drip.','Mind the hem.','Hold this thread. Thank you. Let go now.','It is only a shroud. It does not bite.','You have a button missing. I can hear it.','Quiet tonight. I do not trust it.','Black thread for the sides, white for the face.'],
obchodnik:['Sixty one. Sixty two. What?','Do not breathe on the piles.','I am open. I am always open. That is the trouble.','Is that yours or mine? Then it is mine.','Ask me again when I have finished. I will not finish.','Somebody has bitten this one.','Everything has a price. It used to have a date as well.','Shh. Ninety four.'],
alchymista:['Do not touch the blue one. Which one did you touch?','It is meant to do that.','If it starts to sing, stand back.','Smell this. No? Wise.','I am nearly sure about this one.','Hold the spoon. Do not stir. It can tell.','That was not an explosion. That was a result.','The label says what I hoped.']});
// ==================== SÍŇ TROFEJÍ ====================
// n = co leží na podstavci, uk = věta při prvním ukázání, nell a smrt = co k tomu řeknou (střídají se)
export const TROFEJE={
brez:{n:'The Butcher’s mask.',uk:'He will not need it where he is lying.',nell:'It has teeth marks in it. They are on the inside.',smrt:'He was a good butcher once. Then he was only hungry.'},
bvdo:{n:'The Widow’s veil.',uk:'Somebody ought to keep it dry.',nell:'There are four rings sewn into it. I have decided not to ask.',smrt:'He came when I called him. It was she who would not stop calling.'},
kat:{n:'The Hangman’s hood.',uk:'The rope came with it. It would not let go.',nell:'You are not to hang your coat on that rope. I thought about it too.',smrt:'He sent me a great many people. He was always on time. I liked that about him.'},
potap:{n:'The Diver’s helmet.',uk:'There was still some sea in it.',nell:'I poured the water out. There was a small fish. It is in the good bowl now.',smrt:'He went so deep that I never found him. I am sorry about that one.'},
novo:{n:'The wedding cake.',uk:'Nobody ever cut it.',nell:'I tried a bit. It was dry. What? It has been under glass.',smrt:'They kept a chair for me at the wedding. I was on my way.'},
mernik:{n:'The Surveyor’s glass.',uk:'It turned to look at the house.',nell:'It was pointing at my window this morning. I turned it round again.',smrt:'He measured me as well. He said that I was a difficult shape.'},
loutk:{n:'The Puppeteer’s cross.',uk:'The strings are cut. The hand has not heard yet.',nell:'It waved at me. I waved back. It seemed rude not to.',smrt:'She let them dance when they were tired. I only ever let them stop.'},
marg:{n:'A piece of the Great Bell.',uk:'It hums when nobody is near it.',nell:'It hums at night. I hum back. We nearly have a song.',smrt:'They rang it over me until I could not hear myself knock.'},
zvoboss:{n:'The Toller’s rope.',uk:'It still pulls back a little.',nell:'I rang it once, for supper. Nobody came. Then a great many people did.',smrt:'He rang for everyone that I came to fetch. I never thanked him for it.'},
sbor:{n:'The hymn book.',uk:'Thirteen candles, and every one is still warm.',nell:'All the songs are about living for ever. Not one of them has an ending.',smrt:'They sang while they nailed the lid down. They were quite good.'},
opat:{n:'The Elder’s crown.',uk:'He tied the first knot. This is what it was worth.',nell:'It is candle ends on a ring of bone. He must have looked very silly.',smrt:'He was so afraid of me. I had only come to ask the way.'},
prvni:{n:'A handle and a spade.',uk:'They are tied together with one white thread.',nell:'One of those is yours, Dad. I would like to know which.',smrt:'You may look after it for now. I know where you live.'},
provaz:{n:'The Ropemaker’s reel.',uk:'It is all one piece of string.',nell:'I looked for the other end. Do not look for the other end.',smrt:'So that is who was holding it.'},
hrobar:{n:'The Undertaker’s hat.',uk:'His tape is still warm.',nell:'Your name is written on the tape. It is only in pencil.',smrt:'He never once guessed my size.'}};
// prázdný podstavec a místo bez štítku
export const PRAZDNE=['The plate is blank. There is room here for something heavy.','Somebody has dusted it. Nobody has put anything on it.','A clean square in the dust. Something is supposed to stand here.','Nothing yet. The candle has never been lit.'],BEZ_JMENA='This one never had a plate. Somebody built it anyway.';

// ==================== SMRT BĚHEM SESTUPU ====================
// [věta, podmínka]; vybírá se nejdéle neřečená
export const SESTUP={
// vstup na patro: 0 až 2 podle hloubky, 3 pole
patro0:[['Good evening, Digger.',0],['Mind the first step. They took it with them.',0],['You came. I told them that you would.',0],['It is only the top layer. They are still half asleep.',0],['Follow the string. I am holding the other end.',0],['You brought the spade. Good.',0],['I heard the boat.',0],['Bury them, please. Do not only knock them over.',x=>x.akt<2],['You know the way by now. You made it.',x=>x.akt>1],['She waved at you just now. You did not see it.',x=>x.akt>1],['The two of us are getting older. It is a pleasant feeling.',x=>x.akt>2],['Your left boot is loose.',x=>x.behu>4]],
patro1:[['You are closer. I can hear your knees.',0],['These have been lying here for longer. They are worse at it.',0],['It is colder here. That is not me.',0],['Somebody down here is singing. Please do not join in.',0],['Half way. I would clap, but there is no room.',0],['They wrote warnings on the walls. They meant me.',0],['You did not carry a lantern, that night. You said that you knew the way.',x=>x.akt>1],['I used to walk through here on my rounds. It had a door.',x=>x.behu>3]],
patro2:[['The people with the ropes are here. They mean well.',0],['Please be quiet now. No. It is too late for that.',0],['I can see your light through the boards.',0],['They sit in a circle and they watch the ground. You could simply walk around them.',0],['You are standing nearly on top of me.',0],['This is where they asked you if you wanted to know what was in the box.',x=>x.akt>1],['I am knocking. Can you hear it?',0]],
patro3:[['It is snowing on me. I like it.',0],['Straight ahead. You will recognise the corners.',0],['You do not have to decide tonight. Though it would be polite.',0]],
hlubina:[['You have gone past me, Digger.',0],['I do not know these ones. That has never happened before.',0],['There is no string down there. I cannot hold the other end.',0],['Come back when you can. That is all I ever asked of anyone.',0],['Whatever answers down there, it did not knock.',0]],
// před bossem
sal:[['The last room is open. Somebody in there has been waiting for company.',0],['That one was meant to be home by now. Please help it along.',0],['Wipe your feet. It is somebody\'s last room.',0],['It heard the bell too.',0],['It is not angry with you. It is only very late.',0]],
// po smrti hrdiny, na obrazovce konce
smrt:[['Not tonight, then.',0],['You nearly met me. In a manner of speaking.',0],['There. Lie still for a moment. It will pass, unfortunately.',0],['I would have knocked first.',0],['Nobody stays dead. Neither will you.',0],['Go home, Digger. Tell her that I asked after her.',x=>x.akt>1],['That looked painful. I am told that I am not.',0],['Up you get. The flowers are this way.',0],['I was looking forward to the rest of that.',0],['You did bury some of them. I noticed.',x=>x.pohrB>5],['You fell very politely.',0],['We will call that practice.',0],['The lid did not even shake.',x=>x.patro<1],['So close that I straightened my collar.',x=>x.zabB],['I felt that one through the oak.',x=>x.patro>1],['Rest. I would, if I were you. I am beginning to think that I am.',x=>x.akt>2]],
vyhra:[['The dead lie down, for now. The string goes deeper.',0],['Listen to that. Nothing. It is my favourite song.',0],['Well dug, Digger.',0],['They are lying still. I will remember this one.',0],['For one night, everybody has gone to bed.',0]]};

// ==================== RADY V PRVNÍM BĚHU ====================
// krátké popisky, zmizí, jakmile to hráč udělá; {klávesy} doplní dvurUI.js
export const RADY={...Object.fromEntries(Object.entries(STYL).map(([k,s])=>['sy_'+k,[s.rada,1]])),
brasna:['{vym} swaps to the weapon in the bag',1],
dvur:['{pohyb} to walk',1],brana:['The ferryman at the stairs takes you down. {mag} to talk to him',1],jdi:['Follow the string to the open door',1],preb:['Press {strel} again inside the marked part of a reload to finish it at once',1],strel:['{strel} to shoot',1],m_mec:['Every third blow is heavy. It finishes the stunned and the wounded',1],m_palc:['Hold {strel} to raise the maul, let go to bring it down',1],m_srpy:['Strike right after a dodge to hit from behind',1],uskok:['Red cannot be blocked. {skok} to dodge through it',1],odraz:['Gold can be sent back. {sek} to swing the shovel',1],pohrbi:['It will get up again. {sek} over the body to bury it',1],spec:['The weapon is charged. {spec} for its second attack',1],kouzlo:['{mag} to cast your spell',1],strom:['You have skill points. {strom} to spend them',1],kryt:['Plain shots glance off a guard. Dodge late, swing {sek} or use {spec} to open it',1],strela:['Arrows, bones and blades can be sent back. {sek} just before they land',1],epitaf:['An epitaph. A small skill from the one you buried, until the end of the floor',1],vydrz:['Out of breath. Stop dodging for a moment and the blue orb refills',1],kop:['The white cross marks a place to dig. {sek} on it',1],
u_lov:['Only the marked ones count. Kill them and the rest lie down',1],u_obrad:['Stay inside the moving light. It fills while you stand in it',1],u_exhum:['Dig up every white cross with {sek}. The dead keep coming until you do',1],u_preziti:['Stay alive until the clock runs out. You do not have to kill anyone',1]};
