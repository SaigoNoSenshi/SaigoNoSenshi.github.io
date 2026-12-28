'use strict';
/* Everything a grown-up might want to edit: worlds, paths, shop, story and questions. */
const DIST=[
 {name:'Berry Patch',kind:'garden',ui:'#2b7a3f',sky:['#58bfe0','#fff2c2'],sun:'#fffbe0',far:'#a5d8a0',mid:'#4fa35a',midS:'#357f47',bloom:['#e5484d','#ffcf3f','#ffffff'],top:'#69b547',body:'#7a4a2c',dark:'#54301c',root:60,air:'butterfly'},
 {name:'Pond Lane',kind:'garden',ui:'#a8431f',sky:['#f28a5b','#ffe9b3'],sun:'#fff4cf',far:'#f3bd86',mid:'#2f8f86',midS:'#1f6f6b',bloom:['#ffffff','#ff9db0','#ffcf3f'],top:'#3fa58c',body:'#5d3a4a',dark:'#422636',root:57,air:'seed'},
 {name:'Firefly Field',kind:'garden',ui:'#25407f',sky:['#152a5c','#5f86c4'],sun:'#fdf6d0',far:'#3d5f9f',mid:'#1f5470',midS:'#174159',bloom:['#ffe36b','#7fe0d0','#ff8f8f'],top:'#4d9c86',body:'#2b2b52',dark:'#1d1d3c',root:55,air:'firefly',night:1},
 {name:'Snowdrop Hill',kind:'snow',ui:'#2a6f97',sky:['#79b7dc','#f3fbff'],sun:'#ffffff',far:'#cfe6f2',mid:'#3d8577',midS:'#2b6a60',bloom:['#ffffff','#ffcf3f','#e5484d'],top:'#ffffff',body:'#5f86a8',dark:'#476b8c',root:62,air:'snow'},
 {name:'Cloud Orchard',kind:'cloud',ui:'#b0405f',sky:['#4fb3e8','#ffe3dc'],sun:'#fff6cf',far:'#ffffff',mid:'#5dbb8d',midS:'#3f9a72',bloom:['#ff7f6e','#ffcf3f','#ffffff'],top:'#ffffff',body:'#d5ecfa',dark:'#a9d2ec',root:59,air:'balloon'}];
const LV=[['First Splash',270,11,0],['Strawberry Steps',276,13,1],['Beetle Bridge',282,14,2],['Big Red Flower',290,16,2],
 ['Lily Hop',296,15,3],['Frog Corner',304,17,3],['Bramble Bend',312,18,4],['Big White Flower',320,20,4],
 ['Moth Light',326,19,4],['Owl Wood',336,20,5],['Snail Hill',346,22,5],['The Moonflower',356,25,6],
 ['Mitten Lane',330,19,4],['Icicle Walk',338,21,5],['Penguin Slide',346,22,5],['The Snow Rose',354,24,6],
 ['Ladder of Leaves',340,20,5],['Kite Corner',350,22,6],['Thunder Pie',358,23,6],['The Sky Blossom',366,26,7]
].map((a,i)=>({name:a[0],v:a[1],n:a[2],d:a[3],dist:i>>2,seed:211+i*41}));
const NIGHT={name:'Long ramble',v:310,n:90,d:4,dist:1,endless:true};

/* ---- dressing up. Order matters: saves store the index, so add new things at the end. price 0 = already yours ---- */
const ANIMALS=[['Fox',0],['Bunny',0],['Cat',0],['Bear',0],['Frog',0],['Dragon',0],['Penguin',60],['Owl',90],['Panda',120],['Hedgehog',150],['Axolotl',200]];
const FUR=['#f08a3c','#f7efe0','#5b5f73','#a8693c','#6cbf5a','#ef8fa6','#7fb8e6','#b79ae0','#f3c64a'],COAT=['#ffcf3f','#e5484d','#2f8fd0','#8a5cc2','#2fa57c','#ff8fb0','#ff8a3c','#fffbea'],BOOT=['#e5484d','#16324a','#2fa57c','#ffcf3f','#ff8fb0','#8a5cc2'];
const HATS=[['None',0],['Rain hat',0],['Daisy',0],['Party hat',0],['Crown',0],['Bobble hat',40],['Explorer hat',50],['Wizard hat',60],['Star band',60],['Space helmet',120]];
const COATP=[['Plain',0],['Spots',30],['Stripes',30],['Stars',50],['Hearts',50]];
const TRAILS=[['Splashes',0],['Petals',40],['Bubbles',40],['Stars',70],['Music',70]];
const PETS=[['No pet',0],['Ladybird',80],['Snail',90],['Duckling',100],['Firefly',120],['Little cloud',150]];
const WARD={a:ANIMALS,h:HATS,p:COATP,t:TRAILS,e:PETS};
const TOOLS=[
 {id:'magnet',name:'Berry magnet',txt:'Berries fly to you from further away.',cost:[40,90,160]},
 {id:'brolly',name:'Big umbrella',txt:'Hold jump to float for longer.',cost:[40,90,160]},
 {id:'hop',name:'Cloud hop',txt:'One more jump in the air each time.',cost:[80,180]},
 {id:'basket',name:'Picnic basket',txt:'Carry home extra berries.',cost:[60,140,240]}];

/* ---- story, told by Moss the snail. {n} is the hero's name ---- */
const STORY=[
 ['Hello, {n}! I am Moss. I am the slowest gardener in the world.','Our garden stayed up too late, and now every flower has overslept!','Your splashy boots can wake them. Will you help?'],
 ['Strawberries love morning puddles. Splash away!'],
 ['The beetles built a bridge. They are very proud of it.'],
 ['The Big Red Flower snores louder than anyone. Can you hear it?'],
 ['Welcome to Pond Lane, {n}. It is always nearly teatime here.','The frogs have been practising a song for you.'],
 ['Frogs drink through their skin. Imagine drinking with your tummy!'],
 ['Mind the prickly bramble. Slide under it, nice and low.'],
 ['I packed a sandwich for this path. I ate it at the gate.'],
 ['Shhh. It is night in Firefly Field.','The fireflies will light your way, {n}.'],
 ['Owls are wide awake now. They think WE are up late!'],
 ['This is my hill! I started climbing it on Tuesday.'],
 ['The Moonflower only opens for someone kind. That is you.'],
 ['Brrr! Snowdrop Hill, {n}. Button up your coat.','Every snowflake here has six sides. I checked. It took ages.'],
 ['Icicles grow downwards. Carrots do too!'],
 ['Penguins slide on their tummies to go faster. Clever!'],
 ['The Snow Rose is shy. Let us say hello gently.'],
 ['We made it to the Cloud Orchard! I held on to a balloon.','The last flowers sleep up here, {n}.'],
 ['Hold on to your hat. The wind likes hats.'],
 ['That rumble is not thunder. It is my tummy.'],
 ['The Sky Blossom is the very last sleeper. You can do it, {n}!']];
const FINALE=['The whole garden is awake, {n}!','The bees are back, the frogs are singing, and I only fell asleep twice.','Come and run with us any time. The garden is yours too.'];
const CHEERS={berries:['Yum!','Berry good!','What a basketful!','Munch munch!'],jump:['Up you go!','Boing!','So high!','Super jump!'],smash:['Crash!','Oops, sorry pot!','Bonk!'],bump:['Up you get!','You are okay!','Keep going!','Nearly!'],gear:['A golden ladybird!','You found one!'],key:['Giant strawberry!'],letter:['Got a letter!','Spell it!'],quiz:['Clever thinking!','Brain power!','You worked it out!'],start:['Here we go!','Ready, boots?','Splash time!']};

/* ---- learning. First answer is the right one; the game shuffles. bands: 0 = 3-5, 1 = 6-8, 2 = 9 and up ---- */
const SUBJ={sci:['Science','#2b7a3f'],math:['Numbers','#1f6fae'],words:['Words','#b0405f'],world:['Our world','#a8431f']};
const BANDS=['3 to 5','6 to 8','9 and up'];
const Q=[
 ['sci',0,'Which animal says moo?','Cow','Duck','Cat','Cows spend about eight hours a day eating.'],
 ['sci',0,'What do plants drink?','Water','Paint','Sand','Plants drink water through their roots.'],
 ['sci',0,'Which one has wings?','Butterfly','Dog','Fish','A butterfly tastes with its feet!'],
 ['sci',0,'Mix red paint and yellow paint. What do you get?','Orange','Blue','Green','Red and yellow make orange.'],
 ['sci',0,'Mix blue paint and yellow paint. What do you get?','Green','Red','Pink','Blue and yellow make green, like leaves.'],
 ['sci',0,'Which one is very cold?','Ice','Soup','The sun','Ice is water that has frozen hard.'],
 ['sci',0,'What do you smell with?','Your nose','Your knee','Your ear','A dog can smell far better than a person can.'],
 ['sci',0,'Where does a fish live?','In water','In a tree','In the sky','Fish breathe under water with gills.'],
 ['sci',0,'What shines in the sky in the daytime?','The sun','A lamp','A candle','The sun is a star. It is the closest star to us.'],
 ['sci',0,'What is a baby cat called?','Kitten','Puppy','Chick','Newborn kittens keep their eyes closed at first.'],
 ['sci',1,'How many legs does a spider have?','Eight','Six','Four','Spiders have eight legs, so they are not insects.'],
 ['sci',1,'What do caterpillars turn into?','Butterflies or moths','Worms','Bees','A caterpillar changes inside a chrysalis or a cocoon.'],
 ['sci',1,'What pulls a dropped ball down to the ground?','Gravity','Wind','Magic','Gravity is what keeps us on the ground.'],
 ['sci',1,'Which planet do we live on?','Earth','Mars','Saturn','Most of Earth is covered by ocean.'],
 ['sci',1,'What do bees make?','Honey','Milk','Cheese','Bees make honey from flower nectar.'],
 ['sci',1,'Which part of a plant drinks up water?','The roots','The petals','The seeds','Roots also hold the plant in the soil.'],
 ['sci',1,'What is a baby frog called?','Tadpole','Kitten','Foal','A tadpole has a tail and lives in water.'],
 ['sci',1,'Which season comes after winter?','Spring','Autumn','Summer','Lots of flowers open in spring.'],
 ['sci',1,'How many legs does an insect have?','Six','Eight','Ten','Ants, bees and ladybirds all have six legs.'],
 ['sci',1,'Which one will stick to a magnet?','An iron nail','A wooden spoon','A paper cup','Magnets pull on iron and steel.'],
 ['sci',2,'What do we call plants making food from sunlight?','Photosynthesis','Evaporation','Hibernation','Leaves use light, water and air to make sugar.'],
 ['sci',2,'Which is the biggest planet in our solar system?','Jupiter','Mars','Venus','More than a thousand Earths could fit inside Jupiter.'],
 ['sci',2,'Which organ pumps blood around your body?','The heart','The lungs','The stomach','Your heart beats about 100,000 times a day.'],
 ['sci',2,'What is it called when water turns into vapour?','Evaporation','Freezing','Melting','Puddles vanish on sunny days because they evaporate.'],
 ['sci',2,'What kind of animal is a whale?','A mammal','A fish','A reptile','Whales breathe air and feed their babies milk.'],
 ['sci',2,'Which gas do plants take in to make food?','Carbon dioxide','Helium','Neon','Plants give out oxygen, which we breathe.'],
 ['sci',2,'About how many bones does an adult have?','206','52','1,000','Babies have more bones. Some join up as they grow.'],
 ['sci',2,'Which is the fastest land animal?','Cheetah','Horse','Elephant','A cheetah can only sprint for a short time.'],
 ['sci',2,'At sea level, what temperature does water boil at?','100 °C','50 °C','10 °C','High on a mountain, water boils at a lower temperature.'],
 ['words',0,'Which word starts with B?','Ball','Cat','Sun','B is for ball, bee and berry.'],
 ['words',0,'Which word rhymes with cat?','Hat','Dog','Cup','Cat, hat, mat and bat all rhyme.'],
 ['words',0,'What is the opposite of big?','Small','Red','Loud','Big and small are opposites.'],
 ['words',0,'Which word rhymes with bee?','Tree','Frog','Leaf','Bee, tree and knee all rhyme.'],
 ['words',0,'Which word starts with S?','Snail','Moon','Frog','S is for snail, sun and splash.'],
 ['words',0,'What is the opposite of up?','Down','In','Fast','What goes up must come down!'],
 ['words',0,'What is the last letter of D O G?','G','D','O','D, O, G spells dog.'],
 ['words',0,'How do you say hello in Spanish?','Hola','Merci','Ciao ciao','You say it like this: OH-la.'],
 ['words',1,'What is the opposite of noisy?','Quiet','Tall','Quick','Snails are very quiet animals.'],
 ['words',1,'One mouse, two...','Mice','Mouses','Mousies','Some words change shape: mouse, mice.'],
 ['words',1,'Today I run. Yesterday I...','Ran','Runned','Running','Run turns into ran when it already happened.'],
 ['words',1,'Which word is a naming word, or noun?','Garden','Jump','Quickly','Nouns name people, places and things.'],
 ['words',1,'Which word means the same as happy?','Glad','Sleepy','Cross','Words that mean the same are called synonyms.'],
 ['words',1,'Which one is spelled correctly?','Because','Becuase','Becos','Because has the word "cause" inside it.'],
 ['words',1,'Which word joins with sun to name a tall yellow flower?','Flower','Shoe','Cake','Sun and flower make sunflower, a compound word.'],
 ['words',1,'How do you say thank you in French?','Merci','Hola','Adios','You say it like this: mair-SEE.'],
 ['words',2,'Which word means the same as enormous?','Huge','Tiny','Narrow','Gigantic and massive mean enormous too.'],
 ['words',2,'Which word is an adverb?','Slowly','Snail','Green','Adverbs often tell you how something is done.'],
 ['words',2,'Pick the right word: The flowers are over ___.','there','their','they\'re','There is a place. Their means it belongs to them.'],
 ['words',2,'What does "un" mean in unhappy?','Not','Very','Again','Unkind means not kind, and unlock means open.'],
 ['words',2,'Which one is spelled correctly?','Necessary','Neccessary','Necesary','One c and two s: one collar, two socks.'],
 ['words',2,'What is more than one leaf?','Leaves','Leafs','Leafes','Leaf turns into leaves, like wolf and wolves.'],
 ['words',2,'Salamat means thank you in which language?','Filipino','French','German','You say it like this: sa-LA-mat.'],
 ['words',2,'What is the opposite of ancient?','Modern','Old','Dusty','Ancient means very, very old.'],
 ['world',0,'How many days are in a week?','Seven','Three','Ten','Monday to Sunday makes seven days.'],
 ['world',0,'Which day comes after Monday?','Tuesday','Friday','Sunday','Monday, then Tuesday, then Wednesday.'],
 ['world',0,'Where can you borrow a book?','A library','A swimming pool','A car park','Libraries lend books to everyone.'],
 ['world',0,'What do you say when someone helps you?','Thank you','Go away','Good night','Kind words make people feel good.'],
 ['world',0,'Where is there lots of sand and sea?','The beach','The kitchen','The library','Sand is made of tiny bits of rock and shell.'],
 ['world',0,'Who helps you when you are poorly?','A doctor','A pilot','A baker','Doctors and nurses help us get better.'],
 ['world',0,'When do most of us go to sleep?','At night','At lunch','At playtime','Sleep helps you grow and remember things.'],
 ['world',1,'How many months are in a year?','Twelve','Seven','Twenty','February is the shortest month.'],
 ['world',1,'Where do wild kangaroos live?','Australia','Canada','Egypt','A baby kangaroo is called a joey.'],
 ['world',1,'Which is the tallest animal in the world?','Giraffe','Elephant','Lion','A giraffe has seven neck bones, just like you.'],
 ['world',1,'Which is the biggest ocean?','Pacific','Atlantic','Arctic','The Pacific is bigger than all the land put together.'],
 ['world',1,'Where are the Pyramids of Giza?','Egypt','Brazil','Japan','They are about 4,500 years old.'],
 ['world',1,'Where does the sun come up?','In the east','In the west','In the north','It goes down in the west.'],
 ['world',1,'Where do polar bears live?','The Arctic','The jungle','The desert','Polar bears and penguins never meet in the wild.'],
 ['world',2,'Which is the highest mountain above sea level?','Mount Everest','Mount Fuji','Mount Kilimanjaro','Everest is about 8,849 metres high.'],
 ['world',2,'What is the capital of Japan?','Tokyo','Beijing','Seoul','Tokyo is one of the biggest cities in the world.'],
 ['world',2,'Which is the largest continent?','Asia','Africa','Europe','More than half of all people live in Asia.'],
 ['world',2,'Which country is made of more than 7,000 islands?','The Philippines','France','Kenya','Many of its islands have no people living on them.'],
 ['world',2,'What is the capital of Australia?','Canberra','Sydney','Melbourne','Canberra was planned and built to be the capital.'],
 ['world',2,'How many days are in a leap year?','366','365','360','The extra day is the 29th of February.'],
 ['world',2,'Which is the largest hot desert?','The Sahara','The Gobi','The Mojave','The Sahara is in Africa. It is about as big as China.'],
 ['world',2,'Which country is shaped like a boot?','Italy','India','Norway','Italy looks as if it is kicking the island of Sicily.']
].map((q,i)=>({id:'q'+i,s:q[0],b:q[1],q:q[2],a:q.slice(3,6),f:q[6]}));
const WORDS=[
 [['BEE','It makes honey.'],['SUN','It keeps us warm.'],['OWL','It wakes up at night.'],['ANT','It is tiny and very strong.'],['EGG','A chick hatches from it.'],['BUG','A little crawly friend.'],['MUD','Wet, squishy soil.']],
 [['FROG','It hops and says ribbit.'],['LEAF','It catches sunlight for a plant.'],['SEED','A plant starts from this.'],['SNAIL','It carries its home on its back.'],['CLOUD','It is made of tiny water drops.'],['MOTH','It flies at night, towards lights.'],['ROOTS','They drink water from the soil.']],
 [['FLOWER','It makes the seeds of a plant.'],['INSECT','It has six legs and three body parts.'],['POLLEN','The yellow dust bees carry between flowers.'],['NECTAR','The sweet drink inside a flower.'],['WEATHER','Sun, rain, wind or snow.'],['HABITAT','The place where an animal lives.'],['PETALS','The colourful parts of a flower.']]];
/* number questions are made fresh every time */
function mathQ(b,R=Math.random,like=null){
 const L=like||{thing:'snail',things:'snails',pic:'🐌'};
 const r=(a,z)=>a+Math.floor(R()*(z-a+1)),near=(n,k=3)=>{const o=new Set([n]);while(o.size<3){const v=n+r(-k,k);if(v>=0)o.add(v)}return[...o].map(String)},mk=(q,n,f,pic,k)=>({id:'math',s:'math',b,q,a:near(n,k),f,pic});
 const t=r(0,3),PIC=like?[L.pic,L.pic,'🍓','🌼']:['🍓','🐞','🌼','🐸'];
 if(b===0){
  if(t===0){const n=r(2,8);return mk('How many can you count?',n,`There are ${n}. Good counting!`,PIC[r(0,3)].repeat(n),2)}
  if(t===1){const a=r(1,3),c=r(1,3);return mk(`${a} and ${c} more makes...`,a+c,`${a} + ${c} = ${a+c}`,PIC[0].repeat(a)+' + '+PIC[0].repeat(c),2)}
  if(t===2){const n=r(1,8);return mk(`Which number comes after ${n}?`,n+1,`${n}, then ${n+1}.`,'',2)}
  const n=r(2,5);return mk(`There are ${n} ${L.things}. One goes away. How many are left?`,n-1,`${n} - 1 = ${n-1}`,L.pic.repeat(n),2)}
 if(b===1){
  if(t===0){const a=r(5,14),c=r(3,9);return like&&R()<.5?mk(`You have ${a} ${L.things} and find ${c} more. How many now?`,a+c,`${a} + ${c} = ${a+c}`):mk(`What is ${a} + ${c}?`,a+c,`${a} + ${c} = ${a+c}`)}
  if(t===1){const a=r(9,19),c=r(2,8);return mk(`What is ${a} - ${c}?`,a-c,`${a} - ${c} = ${a-c}`)}
  if(t===2){const m=[2,5,10][r(0,2)],n=r(2,9);return mk(`What is ${n} × ${m}?`,n*m,`${n} groups of ${m} make ${n*m}.`,'',m)}
  const s=[2,3,5][r(0,2)],a=r(1,6);return mk(`What comes next? ${a}, ${a+s}, ${a+2*s}, ...`,a+3*s,`It goes up by ${s} each time.`)}
 if(t===0){const a=r(3,12),c=r(3,12);return mk(`What is ${a} × ${c}?`,a*c,`${a} × ${c} = ${a*c}, and ${c} × ${a} is the same.`,'',6)}
 if(t===1){const a=r(3,9),c=r(3,9);return mk(`What is ${a*c} ÷ ${c}?`,a,`${a} × ${c} = ${a*c}, so ${a*c} ÷ ${c} = ${a}.`)}
 if(t===2){const d=[2,3,4,5][r(0,3)],n=d*r(3,9);return mk(`What is one ${{2:'half',3:'third',4:'quarter',5:'fifth'}[d]} of ${n}?`,n/d,`Share ${n} into ${d} equal parts: ${n/d} in each.`)}
 const a=r(4,9),c=r(2,5),e=r(2,7);return mk(`${c} boxes hold ${a} ${like?L.things:'berries'} each. You give away ${e}. How many are left?`,a*c-e,`${c} × ${a} = ${a*c}, then ${a*c} - ${e} = ${a*c-e}.`);
}
/* one grumpy sleeper per world. They are never hurt: bells wake them up and they become friends */
const BOSS=[
 {name:'Bramblebutt',sub:'the beetle who hates mornings',col:'#7a4fb0',throws:['tack','roll'],hi:['Who is splashing? I have five more minutes!','Fine! Catch my acorns!'],bye:['Oh! It is a lovely morning. Sorry I was grumpy.']},
 {name:'Lord Croakington',sub:'the frog with the loudest burp',col:'#4c9a3f',throws:['spout','drone','tack'],hi:['BUUURP! Pardon me. This pond is closed!','No wellies past this lily pad!'],bye:['Splendid boots, my dear. Welcome to my pond!']},
 {name:'Madame Moth',sub:'who keeps blowing out the lights',col:'#c9708f',throws:['drone','pipe','roll'],hi:['Shhh! The dark is MINE tonight.','Try to find your way through my dust!'],bye:['Your bells sound like starlight. Shall we dance?']},
 {name:'Big Brrr',sub:'the yeti with cold toes',col:'#7fb9d8',throws:['roll','tack','pipe'],hi:['BRRR! My toes are cold and I am cross!','Snowball time!'],bye:['You brought me warm bells? Best. Day. Ever.']},
 {name:'Thunderpuff',sub:'the cloud with a tummy rumble',col:'#5a6b94',throws:['tack','pipe','drone','roll'],hi:['RUMBLE! Nobody wakes the Sky Blossom!','You will have to ring every bell!'],bye:['I only rumbled because I was lonely. Can I stay?']}];
const FAV=[['tack','crate'],['spout','floats','pad'],['drone','pend','high'],['roll','pipe','stairs'],['pad','floats','drone','roll']];
/* ---- getting to know you. What the child loves changes Moss's chat, the cheers, the sums and the welcome gift ---- */
const LIKES=[
 {name:'Space',thing:'rocket',things:'rockets',pic:'🚀',cheer:['Blast off!','Zoom!'],moss:'I looked for the moon in a puddle. I found it!',gift:['t',3]},
 {name:'Dinosaurs',thing:'dinosaur',things:'dinosaurs',pic:'🦕',cheer:['Roar!','Stomp stomp!'],moss:'I am slow, but my great-great-grandsnail raced a dinosaur. He lost.',gift:['p',1]},
 {name:'Music',thing:'drum',things:'drums',pic:'🥁',cheer:['Boom tap!','What a tune!'],moss:'I play the drums on my shell. Tap, tap, tap!',gift:['t',4]},
 {name:'Cakes',thing:'cupcake',things:'cupcakes',pic:'🧁',cheer:['Sweet!','Icing on top!'],moss:'I baked a mud cake. You may have the first slice!',gift:['p',4]},
 {name:'Bugs',thing:'ladybird',things:'ladybirds',pic:'🐞',cheer:['Bug power!','Buzz buzz!'],moss:'My best friend is a ladybird. She is terrible at hide and seek.',gift:['e',1]},
 {name:'Art',thing:'paintbrush',things:'paintbrushes',pic:'🖌️',cheer:['A masterpiece!','So colourful!'],moss:'I painted my whole shell once. It rained.',gift:['p',2]}];
const FEEL=[['Happy','Hooray! Happy boots make the biggest splashes.'],['Sleepy','Me too. Let us take it nice and slow.'],['Silly','Wibble wobble! Silly is my favourite.'],['A bit grumpy','That is okay. Everyone has grumpy days. Shall we stomp in a puddle?']];
/* ---- recorded voice. Text is turned into clip keys the same way here and in tools/lines.js ---- */
/* spoken lines leave the child's name out, so one recording fits every player */
const spoken=s=>{s=s.replace(/^\{n\}, /,'').replace(/,? ?\{n\}/g,'').trim();return s[0].toUpperCase()+s.slice(1)};
const mathBits=s=>s.replace(' and find','|and find').split(/\||(?<=[.?!]) (?=[A-Z0-9])/).filter(Boolean);
const clipKey=(who,s)=>{let h=5381;for(const c of who+'|'+s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const FEELQ='Welcome back, {n}! How do you feel today?',SAY={again:'Good try! Have another look.',yes:['Yes!','You got it!','That is right!','Clever you!'],or:'or',age:'Hello! How old are you?',bells:'Catch the golden bells, {n}! Five rings will wake up the good mood.',open:i=>'The way to '+DIST[i].name+' is open!',keep:'I will remember that.',never:'Snails never forget. We are too slow.',gift:'I have a present for you!'};
const CHATQ={name:'Hello! I am Moss the snail. What shall I call you?',age:'Lovely to meet you, {n}! How old are you?',animal:'Which animal would you like to be?',colour:'What is your favourite colour?',love:'What do you love most?',learn:'What would you like to get really good at?',play:'How shall we play?'};
