// 사건 책. 이야기를 먼저 정하고, 같은 학년 단어 전체에서 어울리는 것을 골라 한 권(묶음 하나)으로 만든다.
// 한 줄: 낱말|이야기 속 모양(같으면 비움)|문장({}가 빈칸)|다른 보기 셋. 빈 줄은 문단을 나눈다. 책 id와 묶음 id는 바꾸지 않는다(기록이 이 이름으로 남는다).
(()=>{const K='#17181C',R='#EB4D34',Y='#F4C63D',B='#2C50D8',G='#0F6B62',P='#F2A9BC';
const tx=(x,y,t,s=26)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="AN,Arial Narrow,sans-serif" font-weight="700" font-size="${s}" fill="${K}">${t}</text>`;
const house=(x,t,smoke)=>`<path d="M${x} 372V234H${x+140}V372Z" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M${x-8} 234L${x+70} 182L${x+148} 234Z" fill="${K}"/><path d="M${x+100} 212V152H${x+124}V224Z" fill="${K}"/>${smoke?`<path d="M${x+112} 138c-16-16 14-26 0-44s12-26 0-42" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:''}${tx(x+70,278,t)}<path d="M${x+53} 372V312H${x+87}V372Z" fill="${K}"/>`;
// 사람: x 가운데, t 이름, c 옷, h 머리, e 덧그림
const man=(x,t,c,h,e='')=>`<path d="M${x-52} 330C${x-52} 240 ${x-34} 214 ${x} 214S${x+52} 240 ${x+52} 330Z" fill="${c}" stroke="${K}" stroke-width="6"/><circle cx="${x}" cy="160" r="40" fill="#fff" stroke="${K}" stroke-width="6"/>${h}<circle cx="${x-14}" cy="162" r="4.5" fill="${K}"/><circle cx="${x+14}" cy="162" r="4.5" fill="${K}"/><path d="M${x-10} 178Q${x} 186 ${x+10} 178" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>${e}${tx(x,366,t)}`;
const cap=x=>`<path d="M${x-42} 150C${x-40} 104 ${x+40} 104 ${x+42} 150Z" fill="${K}"/>`,hat=x=>`<path d="M${x-58} 136H${x+58}V126H${x+32}V84H${x-32}V126H${x-58}Z" fill="${K}"/>`,bun=x=>`<circle cx="${x}" cy="104" r="20" fill="${K}"/><path d="M${x-42} 150C${x-44} 108 ${x+44} 108 ${x+42} 150C${x+16} 138 ${x-16} 138 ${x-42} 150Z" fill="${K}"/>`;
const hand=(x,y,b)=>`<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${K}" stroke-width="6"/>${b?`<path d="M${x-19} ${y-8}H${x+19}V${y+8}H${x-19}Z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M${x-5} ${y-5}H${x+5}V${y+5}H${x-5}Z" fill="${R}"/>`:''}`;
const L=[{id:'e1',set:'k1',g:'2~3학년',t:'The Dark Lighthouse',h:'The light is out. The ships cannot see.',
b:`coast||A lighthouse stands on the rocky {}.|flame hint gust
responsible||Ben, the keeper, is {} for the light.|aboard jagged rare
signal||Every night it sends a {} to the ships.|chimney coast gust
rely||The sailors {} on it to find their way home.|doze scoop confess

gust||One night a strong {} of wind shook the windows. Then the light went out!|hint chimney coast
alarm||“Ring the {}!” cried Ben. “The glass ball is gone from the lamp!”|coast gust flame
drift||In the dark, a ship began to {} toward the rocks.|confess scoop rely
flame||Nora held up a candle. The sailors saw its {} and turned away.|coast chimney alarm

hint||The ship was safe. Now Nora needed a {}. Who took the ball?|gust chimney coast
aboard||“I was {} my ship all night,” said Kim, the sailor.|responsible jagged rare
scoop||“I had to {} flour and bake by the fire all night,” said Max, the baker.|confess drift rely
doze||“I sat down and began to {}. I slept until morning,” said Ray, the painter.|rely scoop drift

confess||“Will the thief please {}?” asked Ben. Nobody said a word.|scoop drift doze
chimney||Then Nora looked at the roofs. When a fire burns, smoke comes out of the {}.|gust alarm hint`,
q:'Whose story is not true?',f:'The town on that night. Look at the roofs.',v:'0 40 548 348',
p:house(36,'Kim',1)+house(206,'Bakery',0)+house(376,'Ray',1)+`<path d="M14 372H534" stroke="${K}" stroke-width="6"/>`,
o:[{n:'Kim, the sailor',l:'I was on my ship all night. My family was home.',y:'킴의 집에는 가족이 있어서 연기가 나. 말과 증거가 맞아.'},{n:'Max, the baker',l:'I was baking by the fire all night.',ok:1},{n:'Ray, the painter',l:'I was asleep in my warm house.',y:'레이의 집 굴뚝에서는 연기가 나. 말과 증거가 맞아.'}],
e:'There was no fire in the bakery! Max had taken the ball to clean it for Ben’s birthday. “Next time, ask first!” said Ben.',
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

{id:'e5',set:'k5',g:'2~3학년',t:'The Golden Cup',h:'Someone climbed the mountain at night.',
b:`valley||A small village lies in a {} between two mountains.|misery risk torch
cavern||High above it there is a dark {} full of ice.|torch timber misery
miner||Old Sam was a {}. He dug for gold there when he was young.|slope boulder valley
boulder||He hid his golden cup behind a {} as big as a car.|misery risk miner

torch||One snowy morning Sam climbed up with a {} to light his way.|valley peak risk
misery||The cup was gone! Sam sat down on the ice in {}.|timber peak torch
slope||Nora went up the steep {} to help him.|torch misery timber
icicle||Over the door hung a long {}, as sharp as a knife.|valley risk miner
spade||Behind the rock she saw a hole. Someone had dug it with a {}.|peak valley misery
risk||“It is a big {} to come here at night,” said Nora. “One wrong step and you fall!”|timber torch spade

resident|residents|In winter the village has only three other {}.|icicles slopes risks
peak||Ada is a climber. She knows every {}. “But I was teaching all day,” she said.|misery risk spade
timber||“I was cutting {} to fix my roof,” said Jack.|valley misery risk
frail||“I am old and {}. I cannot climb a mountain,” said Mr. Bell.|vigorous enormous bold`,
q:'Whose story is not true?',f:'The three houses that morning. Look next to the doors.',v:'0 130 548 270',
p:house(36,'Ada',0)+house(206,'Jack',0)+house(376,'Mr. Bell',0)+`<path d="M14 372H534" stroke="${K}" stroke-width="6"/><path d="M186 372V344H202V372Z" fill="${K}"/><g><path d="M520 250V330" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M508 250H532" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M506 326H534V350C534 364 524 372 520 374C516 372 506 364 506 350Z" fill="${R}" stroke="${K}" stroke-width="5"/><g fill="none" stroke="${K}" stroke-width="6"><ellipse cx="490" cy="354" rx="18" ry="16"/><ellipse cx="490" cy="354" rx="9" ry="8"/></g></g>`,
o:[{n:'Ada, the climber',l:'I was teaching all day.',y:'문 옆에 아무것도 없어. 말과 증거가 맞아.'},{n:'Jack, the builder',l:'I was cutting wood to fix my roof.',y:'문 옆에 있는 건 나무토막이야. 말과 증거가 맞아.'},{n:'Mr. Bell',l:'I am too weak to climb a mountain.',ok:1}],
e:'Mr. Bell was a very good climber! The ice was starting to fall, so he moved the cup to his house. “I only wanted to keep it safe,” he said.',
a:{c:G,i:'#FFFFFF',a:G,d:R,art:`<path d="M-340 420V60L-170-190L-60-20L90-330L340 40V420Z" fill="#093F3A"/><path d="M90-330L176-204L130-170L96-206L56-160L16-180ZM-170-190L-112-100L-150-76L-180-106L-214-84L-232-100Z" fill="#fff"/><path d="M-110 420V220C-110 120-50 60 30 60S170 120 170 220V420Z" fill="${K}"/><path d="M-60 120L-46 200L-30 104ZM6 62L22 176L40 62ZM84 84L98 190L116 104Z" fill="#CFE9F2"/><g fill="${Y}"><path d="M-26 236H86C86 306 66 336 30 336S-26 306-26 236Z"/><path d="M20 330H40V372H20ZM-8 372H68V392H-8Z"/></g><path d="M-26 252C-66 250-60 304-16 302M86 252C126 250 120 304 76 302" fill="none" stroke="${Y}" stroke-width="12"/>`,s:`<path d="M30 20H90C90 62 80 78 60 78S30 62 30 20ZM54 76H66V100H54ZM38 100H82V114H38Z" fill="${Y}"/><path d="M30 30C8 28 10 60 36 58M90 30C112 28 110 60 84 58" fill="none" stroke="${Y}" stroke-width="7"/>`}}];
const by={};for(const[i,w]of Object.entries(WORDS))if(w.set)by[w.w]=i;
const N=L.map(c=>{const s={id:c.set,g:c.g,dc:1,t:c.t},n=[],pg=[];
  c.b.split('\n').forEach(l=>{if(!l){pg.push(n.length);return}const[w,a,x,z]=l.split('|'),i=by[w];if(!i||!W0(i))throw Error('낱말 '+w);const o=WORDS[i];o.set.w=o.set.w.filter(j=>j!==i);o.set=s;o.z=z;if(a)o.a=a;n.push([i,x])});
  s.w=n.map(([i])=>i);c.s=n.map(([i,x])=>x.replace('{}','{'+i+'}'));c.pg=pg;c.g=c.p;ART[c.id]=c.a;s.c=c.a.c;s.i=c.a.i;s.own=1;return s});
function W0(i){return!WORDS[i].set.own}
WORDS[by.machine].y='mechanical tool';
Object.assign(window.KO,{dozens:'12개 묶음들',yards:'마당들',newcomers:'새로 온 사람들',icicles:'고드름들',slopes:'비탈들',risks:'위험들'});
SETS.unshift(...N);CASES.unshift(...L);
for(let i=SETS.length-1;i>=0;i--)if(!SETS[i].w.length)SETS.splice(i,1)})();
