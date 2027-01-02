// 이야기 책. kind:'story'는 내용 묻기, 없으면 탐정(범인 찾기). 이야기를 먼저 정하고, 같은 학년 단어 전체에서 어울리는 것을 골라 한 권(묶음 하나)으로 만든다.
// 한 줄: 낱말|이야기 속 모양(같으면 비움)|문장({}가 빈칸)|다른 보기 셋. 빈 줄은 문단을 나눈다. 책 id와 묶음 id는 바꾸지 않는다(기록이 이 이름으로 남는다).
(()=>{const K='#17181C',R='#EB4D34',Y='#F4C63D',B='#2C50D8',G='#0F6B62',P='#F2A9BC';
const tx=(x,y,t,s=26)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="AN,Arial Narrow,sans-serif" font-weight="700" font-size="${s}" fill="${K}">${t}</text>`;
const house=(x,t,smoke)=>`<path d="M${x} 372V234H${x+140}V372Z" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M${x-8} 234L${x+70} 182L${x+148} 234Z" fill="${K}"/><path d="M${x+100} 212V152H${x+124}V224Z" fill="${K}"/>${smoke?`<path d="M${x+112} 138c-16-16 14-26 0-44s12-26 0-42" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:''}${tx(x+70,278,t)}<path d="M${x+53} 372V312H${x+87}V372Z" fill="${K}"/>`;
// 사람: x 가운데, t 이름, c 옷, h 머리, e 덧그림
const man=(x,t,c,h,e='')=>`<path d="M${x-52} 330C${x-52} 240 ${x-34} 214 ${x} 214S${x+52} 240 ${x+52} 330Z" fill="${c}" stroke="${K}" stroke-width="6"/><circle cx="${x}" cy="160" r="40" fill="#fff" stroke="${K}" stroke-width="6"/>${h}<circle cx="${x-14}" cy="162" r="4.5" fill="${K}"/><circle cx="${x+14}" cy="162" r="4.5" fill="${K}"/><path d="M${x-10} 178Q${x} 186 ${x+10} 178" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>${e}${tx(x,366,t)}`;
const cap=x=>`<path d="M${x-42} 150C${x-40} 104 ${x+40} 104 ${x+42} 150Z" fill="${K}"/>`,hat=x=>`<path d="M${x-58} 136H${x+58}V126H${x+32}V84H${x-32}V126H${x-58}Z" fill="${K}"/>`,bun=x=>`<circle cx="${x}" cy="104" r="20" fill="${K}"/><path d="M${x-42} 150C${x-44} 108 ${x+44} 108 ${x+42} 150C${x+16} 138 ${x-16} 138 ${x-42} 150Z" fill="${K}"/>`;
const hand=(x,y,b)=>`<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${K}" stroke-width="6"/>${b?`<path d="M${x-19} ${y-8}H${x+19}V${y+8}H${x-19}Z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M${x-5} ${y-5}H${x+5}V${y+5}H${x-5}Z" fill="${R}"/>`:''}`;
const L=[{id:'r1',kind:'story',set:'k1',g:'2~3학년',t:'The Dark Lighthouse',h:'The light is out. The ships cannot see.',
b:`coast||A lighthouse stands on the rocky {}.|flame gust chimney
responsible||Ben, the keeper, is {} for the light.|aboard jagged rare
signal||Every night it sends a {} to the ships.|chimney coast gust
rely||The sailors {} on it to find their way home.|doze confess drift

chimney||It was a cold winter night. Smoke rose from the {} of Ben’s little house.|gust anchor signal
doze||The fire was warm. Ben sat down and began to {}.|rely confess scoop
gust||A strong {} of wind broke a window, and the big light went out!|anchor chimney coast
alarm||No {} rang, so Ben did not wake up.|coast chimney anchor

drift||Out at sea, a ship began to {} toward the rocks.|confess rely doze
aboard||“Where is the light?” cried the captain. There were fifty people {} his ship.|responsible jagged rare
flame||Nora lived next door. She ran up the stairs with an old lamp. Its {} was small but bright.|coast anchor gust
anchor||She swung it left and right. The captain saw it and dropped the {} just in time.|flame gust chimney

confess||In the morning Ben hung his head. “I must {},” he said. “I fell asleep.”|rely drift scoop`,
q:'How did Nora save the ship?',
o:[{n:'She waved a lamp.',ok:1},{n:'She rang a loud bell.',y:'종은 울리지 않았어. 노라가 들고 간 것을 떠올려 봐.'},{n:'She jumped into the sea.',y:'노라는 계단을 올라갔어.'}],
e:'The captain gave Nora his own hat. Now two people watch the light every night.',
a:{c:'#8CCFC4',i:K,a:'#0B5A52',d:R,art:`<path d="M-60-150H100L150 330H-110Z" fill="#fff"/><path d="M-73-30H113L124 74H-84ZM-95 178H135L146 282H-106Z" fill="${R}"/><path d="M-90-170H130V-142H-90Z" fill="${K}"/><path d="M-48-280H88V-170H-48Z" fill="${K}"/><path d="M-70-280L20-372L110-280Z" fill="${R}"/><path d="M-6 330V250a26 26 0 0 1 52 0V330Z" fill="${K}"/><path d="M-330 420C-300 340-200 318-110 322H150C250 318 320 360 360 420Z" fill="${K}"/>`,s:`<path d="M46 44H74L84 116H36Z" fill="${R}"/><path d="M44 24H76V44H44Z" fill="${K}"/><path d="M38 24L60 6L82 24Z" fill="${R}"/><path d="M10 112H110V122H10z" fill="${K}"/>`}},

{id:'e2',set:'k2',g:'2~3학년',t:'The Honey Thief',h:'Two jars of honey are gone.',
b:`hive||Grandpa keeps bees. Their {} hangs from an old oak tree.|hoof claw gap
nectar||All summer the bees fly from flower to flower to drink sweet {}.|earth gap pattern
yard||Grandpa keeps his honey jars on a table in the {}.|claw nectar dozen
dozen||Last night there were twelve jars, one full {}. Now there were only ten!|yard gap hoof

gap||Behind the table Nora found a {} in the fence. It was big enough for an animal.|newcomer nectar dozen
branch|branches|Small broken {} lay all over the grass.|dozens yards newcomers
trunk||The apple tree had long scratches on its {}.|gap nectar newcomer
earth||It had rained, and the {} was soft and wet.|dozen pattern claw
tread||There were tracks everywhere. “Do not {} on them!” said Nora.|digest adopt elect
pattern||“Look at this {},” she said. “The same mark comes again and again.”|nectar dozen hive

boar||Grandpa thought of three names. “A {} lives in the woods. It is a wild pig.”|branch hive gap
hoof||“It has a hard {} on each foot, like a cow.”|hive yard branch
newcomer||“Or maybe it was the {} next door. He moved in last week.”|nectar pattern hoof
claw||“Or maybe it was a bear. A bear has a sharp {} on every toe.”|yard dozen hive`,
q:'Who took the honey?',f:'The track by the fence. Look at the toes.',v:'0 20 548 370',
p:`<g fill="${K}"><path d="M274 210C340 210 376 262 366 312C356 356 312 352 274 340C236 352 192 356 182 312C172 262 208 210 274 210Z"/><ellipse cx="160" cy="214" rx="26" ry="34" transform="rotate(-28 160 214)"/><ellipse cx="212" cy="166" rx="26" ry="36" transform="rotate(-12 212 166)"/><ellipse cx="274" cy="150" rx="26" ry="38"/><ellipse cx="336" cy="166" rx="26" ry="36" transform="rotate(12 336 166)"/><ellipse cx="388" cy="214" rx="26" ry="34" transform="rotate(28 388 214)"/><path d="M128 166L122 122L146 156ZM192 118L196 72L214 116ZM264 98L274 50L284 98ZM334 116L352 72L356 118ZM402 156L426 122L420 166Z"/></g>`,
o:[{n:'The boar',l:'It has a hard hoof on each foot.',y:'발굽 자국은 두 쪽으로 갈라져. 이 자국에는 발가락이 있어.'},{n:'The new neighbor',l:'He wears big rubber boots.',y:'장화 자국에는 발가락이 없어.'},{n:'The bear',l:'It has five toes and long claws.',ok:1}],
e:'It was a young bear! Grandpa fixed the fence, and now he keeps his honey in the kitchen.',
a:{c:Y,i:K,a:'#8A5A00',d:R,art:`<path d="M-340-330C-180-300 60-318 340-350V-300C80-262-160-252-340-286Z" fill="${K}"/><path d="M-6-290H26V-200H-6Z" fill="${K}"/><g fill="#fff"><path d="M-80-210H100C130-210 130-150 100-150H-80C-110-150-110-210-80-210Z"/><path d="M-140-140H160C194-140 194-66 160-66H-140C-174-66-174-140-140-140Z"/><path d="M-172-56H192C228-56 228 22 192 22H-172C-208 22-208-56-172-56Z"/><path d="M-160 32H180C214 32 214 108 180 108H-160C-194 108-194 32-160 32Z"/><path d="M-116 118H136C168 118 168 184 136 184H-116C-148 184-148 118-116 118Z"/><path d="M-56 194H76C102 194 102 244 76 244H-56C-82 244-82 194-56 194Z"/></g><circle cx="10" cy="68" r="44" fill="${K}"/><g transform="translate(-196 280) rotate(-18)"><ellipse cx="-6" cy="-34" rx="20" ry="36" fill="#fff" transform="rotate(-24)"/><ellipse cx="26" cy="-34" rx="20" ry="36" fill="#fff" transform="rotate(16)"/><ellipse rx="56" ry="34" fill="${K}"/><path d="M-22-31V31M8-34V34" stroke="${Y}" stroke-width="14"/></g>`,s:`<path d="M34 20H86V36H34zM22 42H98V60H22zM18 66H102V84H18zM30 90H90V106H30z" fill="${K}"/><circle cx="60" cy="72" r="10" fill="${Y}"/>`}},

{id:'e3',set:'k3',g:'2~3학년',t:'The Missing Pearl',h:'The lights went out. Then it was gone.',
b:`wealthy||Mrs. Gold is very {}. She owns ten houses and a ship.|jagged aware positive
pearl||Tonight she will sell her pink {}. It came from a shell in the sea.|scholar corner acrobat
rare||Pink ones are very {}. There are only three in the world.|aware jagged positive
auction||Many people came to the {}. The one who pays the most will take it home.|cushion scholar pearl
cushion||It sat on a soft red {} in a glass box.|acrobat auction scholar
gaze||Everyone stopped to {} at it. No one could look away.|injure regret rely

jagged||Suddenly the lights went out. Crash! Now the glass box had {} edges, like teeth.|wealthy aware positive
injure||“Be careful! Broken glass can {} you,” said Nora.|gaze regret doze
positive||“The doors are locked, so the thief is still here. I am {} about that.”|jagged rare wealthy

scholar||Mr. Stone is a {}. He reads old books all day.|cushion pearl corner
aware||“I was not {} of anything. I was reading by the window,” he said.|jagged wealthy rare
acrobat||Miss Lark is an {} in the circus. She can walk on a rope.|auction pearl corner
corner||“I was eating cake in the {} of the room,” she said.|scholar acrobat pearl
regret||“I {} coming here tonight. I never went near that box!” said Mr. Fox.|injure gaze scoop`,
q:'Whose story is not true?',f:'Nora looked at everyone’s hands.',v:'0 60 548 330',
p:man(104,'Mr. Stone','#fff',cap(104),hand(54,300)+hand(154,300))+man(274,'Miss Lark',R,bun(274),hand(224,300)+hand(324,300))+man(444,'Mr. Fox',B,hat(444),hand(394,300)+hand(494,300,1)),
o:[{n:'Mr. Stone',l:'I was reading by the window.',y:'손에 다친 데가 없어. 말과 증거가 맞아.'},{n:'Miss Lark',l:'I was eating cake in the corner.',y:'손에 다친 데가 없어. 말과 증거가 맞아.'},{n:'Mr. Fox',l:'I never went near that box!',ok:1}],
e:'Mr. Fox had cut his hand on the glass. The pearl was in his pocket! Mrs. Gold took it back with a big smile.',
a:{c:P,i:K,a:'#8E1F45',d:R,art:`<path d="M-170 300V-120C-170-130-164-136-154-136H194C204-136 210-130 210-120V300Z" fill="#FCE9EE"/><path d="M-170 300V-120C-170-130-164-136-154-136H60L90-96L128-136L150-88L210-60V300" fill="none" stroke="${K}" stroke-width="20" stroke-linejoin="round"/><path d="M-120 210C-130 160-90 150 20 150S170 160 160 210C166 244 120 250 20 250S-126 244-120 210Z" fill="${R}"/><circle cx="20" cy="96" r="74" fill="none" stroke="${K}" stroke-width="8" stroke-dasharray="18 16"/><path d="M-210 300H250V344H-210Z" fill="${K}"/><path d="M-176 344H216V430H-176Z" fill="${K}"/><path d="M170-190L216-226L206-166ZM104-214L122-268L140-208Z" fill="${K}"/>`,s:`<circle cx="60" cy="50" r="28" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M14 98C14 82 30 80 60 80S106 82 106 98S90 116 60 116S14 114 14 98Z" fill="${R}"/>`}},

{id:'e4',set:'k4',g:'2~3학년',t:'The Empty Tank',h:'The flying bike will not fly.',
b:`inventor||Pip is an {}. She makes new things in her garage.|strand diagram din
motor||Her best work is a flying bike. Its {} is as strong as ten horses.|parade habit diagram
parade||On Saturday she will ride it in the town {}, behind the band.|strand fuel motor
rotate||On Friday night she turned it on. The big wheels began to {}, round and round.|mention adopt confess
launch||“It works! Tomorrow I will {} it into the sky!” said Pip.|memorize doze digest

device||But on Saturday the bike was quiet. A small {} on the handle showed a red light.|habit parade din
fuel||Pip opened the tank. It was empty. Someone had taken all the {}!|habit parade inventor
machine||“Without it, even the best {} will not move,” she said.|strand din parade
strand||Nora found a long {} of red wool on the seat.|fuel habit din
curious||Whose was it? Nora was {} about that.|jagged wealthy vigorous

habit||“My brother Tim has a bad {}. He takes my tools and never asks,” said Pip.|parade fuel strand
diagram||“Not this time! I was drawing a {} of my rocket,” said Tim.|din fuel habit
din||“I do not like your bike. It makes a terrible {},” said Aunt Rose.|strand diagram fuel
vehicle||“I have my own {}, a little truck. I never touch your things,” said Mr. Hill.|habit strand din`,
q:'Whose story is not true?',f:'They all came to the garage. Look at their clothes.',v:'0 60 548 330',
p:man(104,'Tim','#fff',cap(104))+man(274,'Aunt Rose',Y,bun(274))+man(444,'Mr. Hill','#fff',hat(444),`<path d="M408 200C424 218 464 218 480 200L486 222C462 240 426 240 402 222Z" fill="${R}" stroke="${K}" stroke-width="5"/><path d="M456 228L462 300H486L478 224Z" fill="${R}" stroke="${K}" stroke-width="5"/><path d="M466 300V312M474 300V312M482 300V312" stroke="${K}" stroke-width="4"/>`),
o:[{n:'Tim, the brother',l:'I was drawing my rocket.',y:'빨간 털실이 없어. 말과 증거가 맞아.'},{n:'Aunt Rose',l:'I do not like the bike. It is too loud.',y:'빨간 털실이 없어. 말과 증거가 맞아.'},{n:'Mr. Hill, the neighbor',l:'I never touch your things.',ok:1}],
e:'Mr. Hill had borrowed the fuel at night to drive his sick dog to the doctor. “Just wake me up next time!” said Pip.',
a:{c:B,i:'#FFFFFF',a:B,d:R,art:`<g fill="none" stroke="${K}" stroke-width="22"><circle cx="-130" cy="210" r="104"/><circle cx="190" cy="210" r="104"/></g><circle cx="-130" cy="210" r="18" fill="${K}"/><circle cx="190" cy="210" r="18" fill="${K}"/><path d="M-130 210L-50 50H130L190 210M-50 50L40 210L130 50M-130 210H40" fill="none" stroke="#fff" stroke-width="20" stroke-linejoin="round"/><path d="M-90 8H-10V32H-90Z" fill="${K}"/><path d="M130 50L112-16H170" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 60C-140-20-250-60-330-50C-290-130-120-150 10 40Z" fill="${Y}"/><path d="M50 60C70-80 150-190 300-220C310-120 210 0 90 60Z" fill="${Y}"/><path d="M0 84H84V150H0Z" fill="${R}"/>`,s:`<g fill="none" stroke="#fff" stroke-width="7"><circle cx="30" cy="86" r="20"/><circle cx="90" cy="86" r="20"/><path d="M30 86L46 54H78L90 86"/></g><path d="M50 50C34 30 18 26 4 30C14 10 46 14 58 46ZM64 48C68 26 84 12 108 8C108 28 92 44 74 50Z" fill="${Y}"/>`}},

{id:'r5',kind:'story',set:'k5',g:'2~3학년',t:'The Golden Cup',h:'Old Sam wants to see it one more time.',
b:`valley||A small village lies in a {} between two mountains.|risk torch timber
miner||Old Sam was once a {}. He dug for gold in the mountain.|slope boulder valley
cavern||Long ago he hid a golden cup in a dark {} near the top.|torch miner risk
frail||“I want to see it again,” said Sam. “But I am old and {}. I cannot climb.”|vigorous enormous bold

torch||“I will go!” said Nora. Sam gave her a rope and a {} to light her way.|peak valley risk
slope||The {} was steep and white with snow.|miner torch risk
risk||Every step was a {}. One slip, and she would fall.|torch timber spade
icicle||Over the door hung a long {}, as sharp as a knife.|valley risk miner

boulder||Inside, a {} as big as a car stood in her way.|risk torch miner
spade||The snow under it was soft. Nora dug a way through with her {}.|valley peak risk
timber||Crack! A piece of old {} fell from the roof, but it missed her.|valley risk miner
peak||She found the cup! When she came out, the sun was rising over the {}.|torch spade risk
resident|residents|All the {} of the village were waiting for her at the bottom.|icicles slopes risks`,
q:'Why did Sam not go himself?',
o:[{n:'He had lost his rope.',y:'밧줄은 샘이 노라에게 줬어.'},{n:'He was too weak to climb.',ok:1},{n:'He did not want the cup.',y:'샘은 그 잔을 다시 보고 싶어 했어.'}],
e:'Sam held the cup in both hands. Inside was a note he wrote when he was young: “Next time, bring a friend.”',
a:{c:G,i:'#FFFFFF',a:G,d:R,art:`<path d="M-620 440L-170-190L-60-20L90-330L400 130V440Z" fill="#093F3A"/><path d="M90-330L176-204L130-170L96-206L56-160L16-180ZM-170-190L-112-100L-150-76L-180-106L-214-84L-232-100Z" fill="#fff"/><path d="M-110 420V220C-110 120-50 60 30 60S170 120 170 220V420Z" fill="${K}"/><path d="M-60 120L-46 200L-30 104ZM6 62L22 176L40 62ZM84 84L98 190L116 104Z" fill="#CFE9F2"/><g fill="${Y}"><path d="M-26 236H86C86 306 66 336 30 336S-26 306-26 236Z"/><path d="M20 330H40V372H20ZM-8 372H68V392H-8Z"/></g><path d="M-26 252C-66 250-60 304-16 302M86 252C126 250 120 304 76 302" fill="none" stroke="${Y}" stroke-width="12"/>`,s:`<path d="M30 20H90C90 62 80 78 60 78S30 62 30 20ZM54 76H66V100H54ZM38 100H82V114H38Z" fill="${Y}"/><path d="M30 30C8 28 10 60 36 58M90 30C112 28 110 60 84 58" fill="none" stroke="${Y}" stroke-width="7"/>`}},
{id:'r6',kind:'story',set:'k6',g:'2~3학년',t:'Momo in the Mud',h:'A baby elephant needs help.',
b:`herd||A {} of elephants was looking for water.|gallon muscle tusk
calf||The smallest {} was named Momo. She was only two weeks old.|marsh muscle gallon
marsh||They came to a {}. The ground was soft and wet.|tusk muscle herd
foul||Momo ran ahead and got stuck in the {} black mud.|local average curious

enormous||Her mother was {}, but she could not pull Momo out.|local average slight
tusk||She pushed her baby with one long {}. Momo did not move.|marsh herd gallon
bold||A ranger named Joy saw them. She was {}, and she came close with a rope.|foul average slight
experience||Joy had worked with wild animals for ten years, so she had a lot of {}.|marsh tusk herd

muscle||She pulled and pulled. Every {} in her arms hurt.|marsh herd gallon
gallon||Pop! Momo came out. Joy gave her a {} of warm milk.|muscle tusk calf
bounce||Soon Momo began to {} around her mother.|digest salute elect
salute||Her mother raised her trunk high, as if to {} Joy.|digest bounce fold`,
q:'Why did the mother raise her trunk?',
o:[{n:'To drink some water.',y:'물을 마시는 장면이 아니야. 조이가 무엇을 해 줬는지 떠올려 봐.'},{n:'To scare Joy away.',y:'조이는 아기를 구해 준 사람이야.'},{n:'To thank Joy.',ok:1}],
e:'Every summer the elephants come back to see Joy. Momo is not so small anymore.',
a:{c:R,i:K,a:R,d:R,art:`<path d="M-250 250C-300 20-180-170 20-170C210-170 300-20 290 250Z" fill="#DADDE6"/><path d="M-120-60C-230-60-330 10-320 110C-312 190-240 210-170 190Z" fill="#DADDE6"/><path d="M-60-110C60-130 110-20 70 90C40 160-60 160-100 90C-130 30-130-90-60-110Z" fill="#AEB3C2"/><path d="M-300 90C-360 20-350-120-270-170C-240-190-214-160-234-136C-280-90-270 0-230 60Z" fill="#DADDE6"/><circle cx="-196" cy="44" r="16" fill="${K}"/><path d="M-420 430C-410 320-350 262-290 244C-240 232-200 240-150 236C-60 228-10 196 70 228C150 256 220 200 360 240V430Z" fill="${K}"/><circle cx="-60" cy="190" r="16" fill="${K}"/><circle cx="210" cy="164" r="22" fill="${K}"/><circle cx="150" cy="190" r="12" fill="${K}"/>`,s:`<path d="M24 96C18 54 40 30 66 30C96 30 108 56 106 96Z" fill="${K}"/><path d="M34 60C14 66 8 80 10 104H22C22 88 28 82 40 80Z" fill="${K}"/><path d="M50 42C72 40 78 60 70 74C60 84 46 76 44 62Z" fill="${R}"/>`}},

{id:'r7',kind:'story',set:'k7',g:'2~3학년',t:'Lunch in Space',h:'Never open noodles on a rocket.',
b:`astronomy||Captain Mina loves {}. She has studied the stars since she was six.|crater crew gravity
crew||Today she and her {} are flying around the moon.|universe crater gravity
telescope||At home her daughter is watching them through a {}.|crater planet gravity
universe||Leo looked out the window. “The {} is so big and dark!” he said.|telescope crew astronomy

gravity||In space there is almost no {}, so everything floats.|crew telescope crater
tangle||Leo opened his noodles. They flew out! “Help! They will {} my hair!” he cried.|steer digest elect
grasp||Mina tried to {} a flying tomato, but it was too fast.|digest zigzag elect
zigzag||Bang! The tomato hit a red button, and the ship began to {} left and right.|digest grasp memorize

crater||A deep {} in the moon came closer and closer.|telescope crew astronomy
steer||“Leo, {} the ship!” shouted Mina. “Turn it up! Now!”|digest tangle memorize
digest||The ship flew up just in time. “It is hard to {} lunch upside down,” said Mina.|steer zigzag launch
planet||“Next time, let’s eat on our own {},” said Leo.|telescope crew gravity`,
q:'What made the ship go left and right?',
o:[{n:'Leo fell asleep.',y:'리오는 국수 때문에 정신이 없었어.'},{n:'A tomato hit a button.',ok:1},{n:'A star hit the ship.',y:'별이 아니라 먹을 것이 부딪혔어.'}],
e:'At home Mina’s daughter laughed and laughed. “Mom,” she said, “there is a noodle in your hair!”',
a:{c:B,i:'#FFFFFF',a:B,d:R,art:`<circle cx="150" cy="330" r="250" fill="#DADDE6"/><circle cx="60" cy="220" r="46" fill="#AEB3C2"/><circle cx="210" cy="180" r="28" fill="#AEB3C2"/><circle cx="190" cy="330" r="60" fill="#AEB3C2"/><g transform="translate(20 -130) rotate(28)"><path d="M0-220C70-160 84-70 76 60H-76C-84-70-70-160 0-220Z" fill="#fff"/><path d="M0-220C34-190 54-156 66-118H-66C-54-156-34-190 0-220Z" fill="${R}"/><path d="M-76-10L-130 90L-70 60ZM76-10L130 90L70 60Z" fill="${R}"/><circle cy="-50" r="36" fill="${K}"/><circle cy="-50" r="24" fill="#8CCFC4"/><path d="M-44 60H44L24 130L0 92L-24 130Z" fill="${Y}"/></g><path d="M-190-40C-240-80-250 10-200 0S-170-90-230-110S-300-20-260 30S-150 60-160 0" fill="none" stroke="${Y}" stroke-width="13" stroke-linecap="round"/><circle cx="-150" cy="120" r="34" fill="${R}"/><path d="M-164 88L-150 100L-134 86L-142 102H-158Z" fill="${G}"/><g fill="#fff"><circle cx="-230" cy="-250" r="7"/><circle cx="240" cy="-300" r="8"/><circle cx="270" cy="-60" r="6"/><circle cx="-90" cy="-330" r="6"/></g>`,s:`<g transform="translate(60 62) rotate(28)"><path d="M0-50C18-34 22-12 20 20H-20C-22-12-18-34 0-50Z" fill="#fff"/><path d="M-20 0L-36 30L-18 22ZM20 0L36 30L18 22Z" fill="${Y}"/><path d="M-10 20H10L0 46Z" fill="${Y}"/><circle cy="-10" r="8" fill="${B}"/></g>`}},

{id:'r8',kind:'story',set:'k8',g:'2~3학년',t:'Toby Forgets',h:'Twenty jokes. One empty head.',
b:`event||The school show is the biggest {} of the year.|brain ape talent
talent||Everyone has a {}. Mia can sing, and Jun can dance.|schedule banner event
schedule||Toby looked at the {} on the wall. His name was the very last one.|brain ape talent
memorize||He wanted to tell jokes, so he tried to {} twenty of them.|imitate frustrate demolish

frustrate||But he always forgot the best ones. It began to {} him.|memorize imitate elect
advice||“Let me give you some {},” said Grandma. “Just be yourself.”|ape schedule brain
banner||On Friday a big {} hung over the stage. It said “Good Luck!”|brain talent advice
attention||Toby walked out. He had the {} of the whole school.|ape banner schedule

brain||He opened his mouth, but his {} was empty. Not one joke came out!|banner award event
imitate||Then his stomach made a loud sound. Grrr! So Toby began to {} a bear.|memorize frustrate elect
ape||Next he walked like an {} and ate a banana.|event award schedule
award||Everyone laughed until they cried. Toby won the {} for the funniest show!|brain ape schedule`,
q:'Why did Toby act like a bear?',
o:[{n:'He could not remember his jokes.',ok:1},{n:'He wanted to scare everyone.',y:'아무도 무서워하지 않고 웃었어.'},{n:'Grandma told him to.',y:'할머니는 너답게 하라고만 했어.'}],
e:'“How did you think of that?” asked Mia. Toby smiled. “I didn’t think,” he said. “I was just hungry!”',
a:{c:'#8CCFC4',i:K,a:'#0B5A52',d:R,art:`<path d="M-360 430C-350 360-310 330-250 330H380V430Z" fill="${K}"/><circle cx="-70" cy="-100" r="44" fill="${K}"/><circle cx="110" cy="-100" r="44" fill="${K}"/><path d="M-120 330C-130 180-80 90 20 90S170 180 160 330Z" fill="${Y}"/><circle cx="20" cy="-20" r="128" fill="${K}"/><path d="M-62 10C-62-60 102-60 102 10C102 66 66 88 20 88S-62 66-62 10Z" fill="#fff"/><circle cx="-14" cy="0" r="9" fill="${K}"/><circle cx="54" cy="0" r="9" fill="${K}"/><path d="M-16 34Q20 76 56 34Z" fill="${R}"/><path d="M-112 200C-190 170-210 100-190 60M152 200C230 170 250 100 230 60" fill="none" stroke="${Y}" stroke-width="40" stroke-linecap="round"/>`,s:`<circle cx="30" cy="34" r="15" fill="${K}"/><circle cx="90" cy="34" r="15" fill="${K}"/><circle cx="60" cy="68" r="42" fill="${K}"/><path d="M32 76C32 52 88 52 88 76C88 96 76 102 60 102S32 96 32 76Z" fill="#fff"/><path d="M46 82Q60 98 74 82Z" fill="${R}"/>`}},

{id:'r9',kind:'story',set:'k9',g:'2~3학년',t:'The Hungry Guest',h:'Something is eating the leaves.',
b:`nursery||In spring Lily and her dad went to a plant {}.|bud cocoon calendar
sapling||They bought a {}. It was only as tall as her knee.|calendar cocoon moisture
moisture||“It needs sun and {} to grow,” said Dad, so Lily gave it water every day.|calendar antenna fern
discard||One day a green caterpillar was eating its leaves! Lily wanted to {} it.|flutter salute graduate

fern||But it looked so small. She put it on a big {} in the yard. “Eat this,” she said.|calendar moisture antenna
cocoon||The guest ate and ate. Then it made a {} and went to sleep inside.|calendar nursery sapling
calendar||How long would it take? Lily marked every day on her {}.|bud moisture fern
bud||Two weeks went by. The little tree had its first {}, pink and round.|calendar nursery cocoon

antenna|antennas|That morning a butterfly came out! It had two thin black {} on its head.|calendars nurseries saplings
flutter||Its wings were wet. Slowly it began to {} them in the sun.|discard graduate memorize
attract||Then the flower opened, and its sweet smell began to {} more butterflies.|discard memorize graduate`,
q:'Why did Lily not throw the caterpillar away?',
o:[{n:'Her dad stopped her.',y:'아빠는 나무에 물이 필요하다고만 했어.'},{n:'It looked so small.',ok:1},{n:'It could sing.',y:'애벌레는 먹기만 했어.'}],
e:'“You ate my leaves,” said Lily, “but you brought all your friends!”',
a:{c:Y,i:K,a:'#8A5A00',d:R,art:`<path d="M20 40C-60-200-250-260-290-170C-320-80-180 40 0 70C-170 70-250 160-200 240C-140 310-10 200 20 90C50 200 180 310 240 240C290 160 210 70 40 70C220 40 360-80 330-170C290-260 100-200 20 40Z" fill="${R}"/><path d="M20 40C-60-200-250-260-290-170C-320-80-180 40 0 70C-170 70-250 160-200 240C-140 310-10 200 20 90C50 200 180 310 240 240C290 160 210 70 40 70C220 40 360-80 330-170C290-260 100-200 20 40Z" fill="none" stroke="${K}" stroke-width="20" stroke-linejoin="round"/><g fill="#fff"><circle cx="-210" cy="-140" r="26"/><circle cx="-130" cy="-80" r="16"/><circle cx="250" cy="-140" r="26"/><circle cx="170" cy="-80" r="16"/><circle cx="-130" cy="190" r="18"/><circle cx="170" cy="190" r="18"/></g><path d="M20-70C44-70 48-20 48 50S40 220 20 220S-8 120-8 50S-4-70 20-70Z" fill="${K}"/><path d="M10-66C0-150-40-200-80-210M30-66C40-150 80-200 120-210" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M-60 420C-40 340 60 300 220 320C180 400 60 430-60 420Z" fill="${G}"/>`,s:`<path d="M60 64C46 20 16 14 10 30C6 48 34 62 56 68C32 70 18 84 26 98C38 108 56 90 60 74C64 90 82 108 94 98C102 84 88 70 64 68C86 62 114 48 110 30C104 14 74 20 60 64Z" fill="${R}"/><path d="M56 44H64V96H56Z" fill="${K}"/>`}},

{id:'r10',kind:'story',set:'k10',g:'2~3학년',t:'Too Small',h:'Hana wants to play.',
b:`league||Hana is the smallest player in the soccer {}.|net credit zero
share||At first no one wanted to {} the ball with her.|respect urge elect
balance||Hana did not give up. Every day she learned to {} the ball on one foot.|urge elect mention
tournament||One year later her team played in the last game of a big {}.|net credit zero

vigorous||The other team was {}. They never stopped running.|frail local marine
zero||One minute was left. The score was still zero to {}.|net credit center
urge||The coach called Hana. “I {} you to try your best,” he said.|share balance fold
center||Three tall players stopped her at the {} of the field. So she ran between their legs!|credit zero milestone

net||She kicked. The ball flew into the {}. Goal!|league credit zero
milestone||“Our first cup!” cried the coach. “This is a big {} for our team!”|net zero center
credit||“Give the {} to Hana!” shouted all her friends.|center league zero
respect||Now all the players {} her. Nobody calls her small.|balance share fold`,
q:'How did Hana get past the tall players?',
o:[{n:'She jumped over them.',y:'하나는 키가 작아. 작아서 할 수 있는 일을 떠올려 봐.'},{n:'She asked them to move.',y:'부탁한 게 아니라 달렸어.'},{n:'She ran between their legs.',ok:1}],
e:'The next day a new girl came to practice. She was even smaller than Hana. Hana passed her the ball first.',
a:{c:R,i:K,a:R,d:R,art:`<g stroke="#fff" stroke-width="9" opacity=".9"><path d="M-40-330V330M70-330V330M180-330V330M290-330V330M-170-250H360M-170-140H360M-170-30H360M-170 80H360M-170 190H360"/></g><path d="M-200-340H380V-304H-164V320H-200Z" fill="${K}"/><path d="M-430 430C-410 340-350 300-280 300H380V430Z" fill="${G}"/><circle cx="60" cy="110" r="176" fill="#fff" stroke="${K}" stroke-width="18"/><path d="M60 42L126 90L100 168H20L-6 90Z" fill="${K}"/><path d="M60 42V-58M126 90L222 58M100 168L160 250M20 168L-40 250M-6 90L-102 58" stroke="${K}" stroke-width="16"/><path d="M4-56C30-70 90-70 116-56L60-30ZM214 20C232 50 238 90 230 130L196 84ZM190 232C170 256 150 268 130 276L142 222ZM-70 232C-50 256-30 268-10 276L-22 222ZM-94 20C-112 50-118 90-110 130L-76 84Z" fill="${K}"/>`,s:`<circle cx="60" cy="62" r="42" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M60 44L77 56L71 77H49L43 56Z" fill="${K}"/><path d="M60 44V22M77 56L98 48M71 77L84 94M49 77L36 94M43 56L22 48" stroke="${K}" stroke-width="6"/>`}}];
const ORDER='r1 e2 r6 r7 e3 r8 e4 r9 r5 r10'.split(' ');L.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
const by={};for(const[i,w]of Object.entries(WORDS))if(w.set)by[w.w]=i;
const N=L.map(c=>{const s={id:c.set,g:c.g,dc:1,t:c.t},n=[],pg=[];
  c.b.split('\n').forEach(l=>{if(!l){pg.push(n.length);return}const[w,a,x,z]=l.split('|'),i=by[w];if(!i||!W0(i))throw Error('낱말 '+w);const o=WORDS[i];o.set.w=o.set.w.filter(j=>j!==i);o.set=s;o.z=z;if(a)o.a=a;n.push([i,x])});
  s.w=n.map(([i])=>i);c.s=n.map(([i,x])=>x.replace('{}','{'+i+'}'));c.pg=pg;c.g=c.p;ART[c.id]=c.a;s.c=c.a.c;s.i=c.a.i;s.own=1;return s});
function W0(i){return!WORDS[i].set.own}
WORDS[by.machine].y='mechanical tool';WORDS[by.herd].y='animal group';WORDS[by.calf].k='(소·코끼리의) 새끼, 송아지';
Object.assign(window.KO,{dozens:'12개 묶음들',yards:'마당들',newcomers:'새로 온 사람들',calendars:'달력들',nurseries:'묘목장들',saplings:'묘목들',icicles:'고드름들',slopes:'비탈들',risks:'위험들'});
SETS.unshift(...N);CASES.unshift(...L);
for(let i=SETS.length-1;i>=0;i--)if(!SETS[i].w.length)SETS.splice(i,1)})();
