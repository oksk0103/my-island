// Wordly Wise 3000 2~3권과 8~12권의 단어. 뜻과 예문은 새로 썼다. id를 쓰므로 묶음과 줄 순서를 바꾸지 않는다.
// 낱말|품사|영어 뜻|우리말 뜻|비슷한말/반대말(없을 수 있다)|예문. 둘째 문제는 영어 뜻풀이로 만든다.
(()=>{const N=[["2~3학년",`starve|v|to die or suffer from hunger|굶주리다|go hungry/|The birds will {} if no one feeds them.
share|v|to use or have together|나누다|use together/keep all|Let us {} this sandwich.
mystify|v|to puzzle completely|어리둥절하게 하다|puzzle/|The magic trick will {} the children.
grasp|v|to hold firmly|꽉 잡다|grip/let go|{} the rope with both hands.
contain|v|to have inside|담고 있다|hold/|These boxes {} old toys.
haste|n|hurry|서두름|hurry/slowness|In his {}, he forgot his lunch.
gulf|n|a part of the sea with land around it|만|large bay/|Ships carry oil across the {}.
club|n|a group of people who like the same thing|동호회|group/|I joined the chess {} at school.
instrument|n|a thing for making music|악기|music maker/|The violin is a hard {} to play.
feature|n|a part that you notice|특징|special part/|The best {} of our new house is the slide.
chimney|n|a pipe that lets smoke out|굴뚝|smoke pipe/|Smoke rose from the {} on the roof.
cliff|n|a high, steep wall of rock|절벽|steep rock/|Do not stand near the edge of the {}.
accident|n|something bad not done on purpose|사고|mishap/|I broke the cup by {}.
cube|n|a box shape with six square sides|정육면체|box shape/|An ice {} melted in my drink.
current|n|a moving stream of water|해류, 물살|flow/|The strong {} carried the swimmer away.
grain|n|the seed of wheat or rice|곡물, 낟알|seed/|Not one {} of rice was left in the bowl.
signal|n|a sign that gives a message|신호|sign/|A red light is the {} to stop.
court|n|a place where a judge works|법원|law house/|The thief stood before the judge in {}.
version|n|one form of a story or thing|판, 버전|form/|I like the old {} of the song better.`],
["2~3학년",`amaze|v|to surprise very much|놀라게 하다|surprise/bore|The magician will {} you with his tricks.
brush|v|to clean with a tool made of short hairs|빗질하다|clean with bristles/|{} your teeth before bed.
act|v|to do something, or play a part|행동하다, 연기하다|perform/|She will {} in the school play.
surrender|v|to give up in a fight|항복하다|give up/fight on|The soldiers put up a white flag to {}.
rely|v|to trust that someone will help you|의지하다|depend/|You can {} on me to keep your secret.
boar|n|a wild pig|멧돼지|wild pig/|The {} dug up the potatoes with its tusks.
tournament|n|a contest with many games|토너먼트, 대회|contest/|Our team won the chess {}.
spine|n|the line of bones down your back|등뼈|backbone/|Sit up and keep your {} straight.
lizard|n|a small animal with a long tail and dry skin|도마뱀|small reptile/|The {} lost its tail and ran under a rock.
habit|n|something you do often|습관|usual way/|Biting your nails is a bad {}.
gallon|n|a measure of liquid, about four liters|갤런|about four liters/|We drink a {} of milk a week.
schedule|n|a plan of times|일정표|timetable/|Look at the {} to see when the bus comes.
calf|n|a baby cow|송아지|baby cow/|The {} drank milk from its mother.
yard|n|the land around a house|마당|garden/|The children play in the {} behind the house.
faucet|n|a thing that turns water on and off|수도꼭지|water tap/|Turn off the {} when you brush your teeth.
credit|n|praise for something done|칭찬, 공|praise/blame|She did the work, but he got the {}.
net|n|string tied into a web to catch things|그물|web of string/|The fisherman pulled in a {} full of fish.
milestone|n|an important event in a life|중요한 단계|important point/|Learning to walk is a {} in a baby’s life.
award|n|a prize|상|prize/|He won an {} for the best picture.`],
["2~3학년",`bustle|v|to move in a busy way|부산하게 움직이다|hurry about/|Cooks {} around the kitchen before dinner.
gaze|v|to look for a long time|응시하다|stare/|We love to {} at the stars.
rotate|v|to turn around in a circle|회전하다|spin/stay still|The Earth takes one day to {}.
tackle|v|to try to deal with|(일에) 달려들다|deal with/avoid|I will {} the hardest problem first.
arrange|v|to put in order|정리하다|put in order/mess up|{} the books by color.
besides|a|also; in addition|게다가|also/|I am tired; {}, it is raining.
curious|a|wanting to know|호기심 많은|eager to know/uninterested|The {} cat looked inside the box.
additional|a|extra|추가의|extra/|You need {} paper if your story is long.
finicky|a|hard to please|까다로운|picky/easy to please|The {} cat eats only one kind of fish.
local|a|of the area nearby|지역의, 동네의|nearby/faraway|We buy bread from the {} baker.
hoof|n|the hard foot of a horse or cow|발굽|horse’s foot/|The horse had a stone in its {}.
recreation|n|things done for fun|오락|fun/work|We play tennis for {}.
league|n|a group of teams that play each other|(경기) 리그|group of teams/|There are ten teams in our baseball {}.
interval|n|the time between two things|간격|time between/|Buses leave at an {} of ten minutes.
joint|n|the place where bones meet|관절|bone meeting place/|Your knee is a {} that lets you bend your leg.
blast|n|a sudden loud burst|폭발|explosion/|The {} broke every window on the street.
cell|n|a small room in a prison|감방|prison room/|The prisoner sat alone in his {}.
excess|n|more than is needed|초과, 과잉|extra amount/lack|Cut off the {} of paper around the picture.
peak|n|the top of a mountain|산꼭대기|mountaintop/bottom|Snow covers the {} of the mountain.
sapling|n|a young tree|묘목|young tree/|The {} will grow into a tall oak.`],
["2~3학년",`launch|v|to send into the air or water|발사하다|send off/|They will {} the rocket at noon.
zigzag|v|to move in sharp turns|지그재그로 가다|turn left and right/go straight|Rabbits {} to get away from a fox.
graduate|v|to finish school|졸업하다|finish school/|My brother will {} from high school in June.
memorize|v|to learn by heart|암기하다|learn by heart/forget|I can {} a phone number in a minute.
salute|v|to touch your head to show respect|경례하다|greet with respect/|Soldiers {} their general.
aboard|a|on a ship, train, or plane|(배·기차에) 탄|on the ship/ashore|All {}! The train is leaving!
slight|a|small|약간의|small/big|I have a {} cold, but I can go to school.
positive|a|completely sure|확신하는|certain/unsure|Are you {} that you locked the door?
primary|a|first or most important|주된|main/|The {} reason we sleep is to rest.
average|a|usual; in the middle|평균의|normal/unusual|He is not tall or short; he is of {} height.
arctic|a|very cold; near the North Pole|북극의|icy/tropical|Polar bears hunt on the {} ice.
nation|n|a country and its people|국가|country/|The whole {} watched the game.
torch|n|a stick with fire on the end|횃불|burning stick/|He carried a {} to light up the cave.
machine|n|a thing with moving parts that does work|기계|engine/|A washing {} cleans our clothes.
rate|n|how fast something happens|속도, 비율|speed/|He reads at a {} of one page a minute.
strand|n|one thin piece of thread or hair|(실·머리카락) 가닥|single thread/|He found a {} of hair in his soup.
anchor|n|a heavy metal thing that holds a ship|닻|ship holder/|The sailors dropped the {} to stop the ship.
nectar|n|sweet liquid in flowers|꿀, 화밀|flower juice/|Bees drink {} to make honey.
planet|n|a large round body that goes around the sun|행성|world in space/|Mars is the red {}.
utensil|n|a tool used in the kitchen|(주방) 도구|kitchen tool/|A spoon is a {} for eating.`],
["2~3학년",`elect|v|to choose by voting|선출하다|vote for/|We will {} a class president today.
crumple|v|to crush into folds|구기다|crush/smooth out|He will {} the paper and throw it away.
demolish|v|to tear down|철거하다|tear down/build|They will {} the old school with a big machine.
reflect|v|to send back light or an image|반사하다|mirror/|Mirrors {} light.
injure|v|to hurt|다치게 하다|hurt/heal|You may {} your head without a helmet.
wealthy|a|rich|부유한|rich/poor|The {} man has five houses.
suitable|a|right for something|적합한|fitting/wrong|Boots are {} for a snowy day.
frail|a|weak and easily hurt|허약한|weak/strong|My {} great-grandmother walks with a stick.
marine|a|of the sea|바다의|of the sea/|Whales are {} animals.
intelligent|a|able to learn quickly|똑똑한|smart/stupid|Dolphins are {} animals that learn tricks fast.
aware|a|knowing about something|알고 있는|knowing/unaware|He was not {} that his shoe was untied.
motor|n|the part that makes a machine go|모터|engine/|The boat stopped because its {} broke.
cathedral|n|a large, important church|대성당|big church/|The {} has tall towers and colored windows.
core|n|the middle part of a fruit|(과일의) 속|middle part/skin|He ate the apple and threw away the {}.
plateau|n|a high, flat land|고원|high flat land/|The village stands on a wide {} high above the sea.
freight|n|goods carried by truck, ship, or train|화물|cargo/|The train carries {}, not people.
gap|n|an empty space between|틈|opening/|There is a {} between his front teeth.
fan|n|a thing that moves air|선풍기, 부채|air mover/|Turn on the {}; it is hot in here.
fang|n|a long, sharp tooth|송곳니|sharp tooth/|The snake bit him with one poison {}.
parade|n|a march down the street|행진|march/|The {} had bands and dancers.`],
["2~3학년",`fatal|a|causing death|치명적인|deadly/|The fall was {}, and the climber died.
cunning|a|good at tricking|교활한|sly/|The {} wolf dressed up as Grandma.
opposite|a|completely different|정반대의|completely different/same|Up and down are {} directions.
rare|a|not often seen|드문|uncommon/common|He has a {} stamp; there are only three in the world.
bold|a|brave; not shy|대담한|daring/shy|The {} mouse walked right up to the cat.
mental|a|of the mind|정신의|of the mind/physical|Chess is {} exercise.
scar|n|a mark left by a cut|흉터|mark on the skin/|He has a {} on his chin from an old cut.
degree|n|a unit for measuring heat|(온도의) 도|unit of heat/|It is only one {} above zero today.
rig|n|a large machine for drilling oil|(석유) 시추 장치|drilling machine/|Workers on the {} drill for oil under the sea.
factory|n|a building where things are made|공장|plant/|My father works in a car {}.
ape|n|an animal like a monkey with no tail|유인원|gorilla or chimp/|A gorilla is a large {}.
volunteer|n|a person who works without pay|자원봉사자|unpaid helper/|A {} reads to the sick children for free.
equator|n|the line around the middle of the Earth|적도|middle line of the Earth/|It is hot all year near the {}.
newcomer|n|a person who just arrived|새로 온 사람|new person/old-timer|Our class welcomed the {} from Canada.
clump|n|a group growing close together|(풀·나무) 덤불|thick bunch/|The rabbit hid in a {} of grass.
universe|n|everything in space|우주|all of space/|No one knows how big the {} is.
hint|n|a small clue|힌트|clue/|Give me a {}, because I cannot guess the answer.
stalk|n|the stem of a plant|(식물의) 줄기|stem/|The {} of the sunflower is two meters tall.
dome|n|a round roof|둥근 지붕|round roof/|The church has a golden {}.
jet|n|a very fast plane|제트기|fast plane/|The {} left a white line in the sky.`],
["2~3학년",`responsible|a|able to be trusted with a duty|책임감 있는|trustworthy/careless|She is {} and never forgets to feed the dog.
individual|a|single; for one person|각각의, 개인의|single/shared|Each child got an {} cup of ice cream.
jagged|a|with sharp, uneven edges|들쭉날쭉한|rough-edged/smooth|The {} glass cut my finger.
vigorous|a|strong and full of energy|활기찬|energetic/weak|After a {} swim, we were hungry.
foul|a|very bad and dirty|더러운, 역겨운|nasty/fresh|A {} smell came from the old shoes.
enormous|a|very big|거대한|huge/tiny|The {} whale was longer than a bus.
empire|n|many lands ruled by one person|제국|lands under one ruler/|The Roman {} ruled much of Europe.
coast|n|land by the sea|해안|seashore/|We drove along the {} and watched the waves.
story|n|a tale, or one floor of a building|이야기, 층|tale/|Read me a {} before bed.
present|n|a gift|선물|gift/|I opened my birthday {}.
telescope|n|a tool for seeing far things|망원경|star viewer/|We saw the rings of Saturn through a {}.
inventor|n|a person who makes new things|발명가|maker of new things/|Edison was the {} of many useful things.
cavern|n|a large cave|큰 동굴|big cave/|Bats slept on the roof of the dark {}.
miner|n|a person who digs for coal or gold|광부|coal digger/|The {} wore a hat with a lamp.
alarm|n|a loud warning sound|경보|warning sound/|The fire {} woke everyone up.
aquarium|n|a place to keep fish|수족관|fish tank/|We saw sharks at the {}.
fuel|n|something burned to make heat or power|연료|gas or coal/|The car stopped because it had no {}.
seam|n|a line where cloth is sewn together|솔기|sewn line/|My pants split along the {}.
acrobat|n|a person who does tricks high in the air|곡예사|circus tumbler/|The {} walked on a high wire.`],
["2~3학년",`discard|v|to throw away|버리다|throw away/keep|{} the broken eggs.
thrill|v|to make very excited|열광시키다|excite/bore|The fast ride will {} you.
flutter|v|to flap quickly|펄럭이다|flap/|Butterflies {} from flower to flower.
doze|v|to sleep lightly|꾸벅꾸벅 졸다|nap/|Grandpa likes to {} in his chair after lunch.
groom|v|to brush and clean an animal|(동물을) 손질하다|brush and clean/|I {} my horse every morning.
attract|v|to pull toward|끌어당기다|draw/push away|Bright flowers {} bees.
border|n|the line between two countries|국경|boundary/|We showed our passports at the {}.
moisture|n|a little wetness|수분, 습기|wetness/dryness|There was {} on the window from my breath.
herd|n|a group of large animals|(짐승) 떼|group of cows/|A {} of elephants came to the river.
misery|n|great unhappiness|비참함|great sadness/joy|The cold and the hunger caused great {}.
channel|n|a narrow water path, or a TV station|수로, 채널|waterway/|Change the {}; I want to watch cartoons.
structure|n|something that is built|구조물|building/|The bridge is the tallest {} in the city.
earth|n|soil, or the planet we live on|흙, 지구|soil/|He planted the seed in the {}.
cable|n|a strong, thick rope of wire|굵은 밧줄, 케이블|wire rope/|A steel {} holds up the bridge.
gift|n|something you give to someone|선물|present/|The book was a {} from my aunt.
atlas|n|a book of maps|지도책|map book/|Find France in the {}.
nursery|n|a room for babies, or a place to grow plants|아기방, 묘목장|baby room/|The baby sleeps in the {}.
pastime|n|something fun to do in free time|취미|hobby/|Her favorite {} is painting.
event|n|something important that happens|행사, 사건|happening/|The school fair is the biggest {} of the year.
resident|n|a person who lives in a place|주민|person who lives there/visitor|Every {} of the building has a key.`],
["2~3학년",`digest|v|to break down food in the body|소화하다|break down food/|It takes hours to {} a big meal.
promote|v|to give a higher job|승진시키다|move up/move down|The boss will {} him to manager.
design|v|to plan how something will look|디자인하다|plan/|She wants to {} dresses.
regret|v|to feel sorry about|후회하다|be sorry for/|I {} that I shouted at you.
scoop|v|to lift with a spoon or hands|떠내다|lift with a spoon/|{} some ice cream into my bowl.
crew|n|the people who work on a ship or plane|승무원|team/|The captain and his {} sailed the ship.
deed|n|something done|행동, 행위|act/|Helping the old man was a good {}.
rectangle|n|a shape with four sides and four square corners|직사각형|four-sided shape/|A door is shaped like a {}.
risk|n|a chance of danger|위험|danger/safety|You take a {} when you cross without looking.
tusk|n|a very long tooth of an elephant|(코끼리) 엄니|long elephant tooth/|The elephant has one broken {}.
talent|n|a natural skill|재능|gift/|She has a {} for singing.
advice|n|an idea about what to do|조언|helpful words/|Take my {} and wear a coat.
plain|n|a large, flat piece of land|평원|flat land/|Buffalo ran across the grassy {}.
flame|n|the bright part of a fire|불꽃|fire/|The {} of the candle went out.
influence|n|the power to change others|영향|power to change/|My teacher had a great {} on me.
shaft|n|a long, narrow hole going down|(광산의) 수직 통로|deep narrow hole/|The miners went down the {} in an elevator.
astronomy|n|the study of stars and planets|천문학|study of stars/|I want to study {}, because I love the stars.
icicle|n|a hanging stick of ice|고드름|hanging ice/|A long {} hung from the roof.
diagram|n|a drawing that explains|도표, 그림|explaining picture/|The {} shows the parts of a flower.`],
["2~3학년",`fold|v|to bend one part over another|접다|bend over/unfold|{} the paper in half.
drift|v|to be carried by wind or water|떠내려가다|float along/|With no wind, the boat began to {} with the waves.
steer|v|to guide a car or ship|조종하다|guide/|Use the wheel to {} the car.
pause|v|to stop for a short time|잠시 멈추다|stop briefly/go on|{} the movie while I get a drink.
frustrate|v|to make someone upset by blocking|좌절하게 하다|upset/please|Hard puzzles {} me when I cannot solve them.
settle|v|to go and live in a place|정착하다|make a home/|They decided to {} near the river and build a house.
novel|n|a long made-up story|소설|story book/|She is writing a {} about a girl detective.
claw|n|a sharp nail on an animal’s foot|(동물의) 발톱|sharp nail/|The cat scratched me with its {}.
cocoon|n|a case made by a caterpillar|고치|silk case/|A moth came out of its {}.
crater|n|a round hole made by a falling rock|분화구, 구덩이|round hole/|The falling rock left a {} on the moon.
stress|n|worry and pressure|스트레스|pressure/relaxation|Too many tests cause {}.
cushion|n|a soft pillow to sit on|방석, 쿠션|soft pillow/|Put a {} on the hard chair.
continent|n|one of the seven large lands|대륙|large land/|Africa is a {} with over fifty countries.
girder|n|a strong beam in a building|(건물의) 대들보|steel beam/|The crane lifted a steel {} to the top of the tower.
valley|n|low land between hills|계곡, 골짜기|low land/hilltop|A river runs through the {}.
mallet|n|a hammer with a wooden head|나무망치|wooden hammer/|He hit the drum with a {}.
skill|n|something you can do well because you practiced|기술, 솜씨|know-how/|Cooking is a {} that you can learn.
branch|n|an arm of a tree|나뭇가지|tree limb/|The bird sat on a {}.
cylinder|n|a shape like a can|원기둥|can shape/|A soup can is a {}.
spade|n|a tool for digging|삽|digging tool/|He dug a hole with a {}.`],
["2~3학년",`bounce|v|to spring back up|튀다|spring back/|This ball will {} very high.
reverse|v|to go or turn backward|거꾸로 하다|go backward/go forward|He had to {} the car out of the driveway.
mention|v|to say a little about|언급하다|speak of/|Did he {} my name?
weigh|v|to find how heavy something is|무게를 재다|measure how heavy/|{} the apples on this scale.
adopt|v|to take as your own child|입양하다|take as one’s own/give up|They want to {} a baby girl.
experience|n|something you have done|경험|something lived through/|Riding an elephant was a great {}.
fern|n|a green plant with no flowers|고사리|leafy plant/|A {} grows in the shade and never has flowers.
corner|n|the place where two sides meet|모퉁이|where sides meet/|The shop is on the {} of Main Street.
tentacle|n|a long, bending arm of an octopus|촉수|octopus arm/|The octopus opened the jar with one {}.
arch|n|a curved top of a door or bridge|아치|curved shape/|We walked under the stone {} into the garden.
series|n|things that come one after another|연속, 시리즈|set in order/|There are seven books in the {}.
calendar|n|a chart of days and months|달력|chart of days/|Mark your birthday on the {}.
carnival|n|a fair with rides and games|축제|fair/|We rode the big wheel at the {}.
spear|n|a long stick with a sharp point|창|pointed pole/|The hunter threw his {} at the boar.
cage|n|a box with bars for animals|우리, 새장|animal box/|The bird flew out of its {}.
landmark|n|a famous place that is easy to see|주요 지형지물|well-known sight/|The tower is a {} that you can see from anywhere.
career|n|the work a person does for years|직업, 경력|life’s work/|She had a long {} as a doctor.
bud|n|a flower before it opens|꽃봉오리|unopened flower/|The {} will open into a red rose.
pattern|n|a design that repeats|무늬, 패턴|repeated design/|The rug has a {} of red and blue squares.`],
["2~3학년",`support|v|to hold up|떠받치다|hold up/|Strong legs {} the heavy table.
smuggle|v|to take in secretly against the law|밀수하다|sneak in/|They tried to {} gold in their shoes.
govern|v|to rule a country|통치하다|rule/|Kings used to {} this land.
balance|v|to keep steady without falling|균형을 잡다|stay steady/fall over|Can you {} on one foot?
dangle|v|to hang loosely|대롱대롱 매달리다|hang/|Her feet {} because the chair is too high.
hive|n|a house for bees|벌집|bee house/|The bees flew back to their {}.
infection|n|a sickness caused by germs|감염|germ sickness/|Wash the cut, or you may get an {}.
slope|n|ground that goes up or down|비탈|hillside/|We slid down the snowy {}.
attitude|n|a way of thinking or acting|태도|way of thinking/|Her cheerful {} makes work fun.
sculpture|n|art made of stone, clay, or metal|조각품|statue/|The {} of a lion is made of stone.
zero|n|the number 0|영(0)|nothing/|Five minus five is {}.
timber|n|wood for building|목재|wood/|The cabin is made of {} from the forest.
badge|n|a small sign worn on clothes|배지|small sign/|The policeman showed us his {}.
diameter|n|the line across the middle of a circle|지름|width of a circle/|The {} of the pizza is thirty centimeters.
din|n|a loud, long noise|시끄러운 소리|loud noise/silence|I could not hear you over the {} of the drums.
antenna|n|a feeler on an insect’s head|더듬이|feeler/|The ant touched the leaf with its {}.
rod|n|a long, thin stick|막대|stick/|He hung the curtain on a metal {}.
division|n|a part or a separating|나누기, 분할|splitting/joining|The {} of the cake into eight pieces was fair.
flood|n|water covering dry land|홍수|too much water/|The {} filled our kitchen with water.`],
["2~3학년",`connect|v|to join together|연결하다|join/cut|{} the two pipes with this ring.
span|v|to reach across|(다리가) 걸쳐 있다|stretch across/|Two bridges {} the river.
flap|v|to move up and down like wings|(날개를) 퍼덕이다|beat/|Birds {} their wings to fly.
respect|v|to think highly of|존경하다|look up to/look down on|We {} our teacher because she is fair.
arouse|v|to wake up or excite|불러일으키다|stir up/calm|The noise will {} the sleeping dog.
banner|n|a long piece of cloth with words|현수막|long flag/|The {} over the street said “Welcome!”
marsh|n|soft, wet land|습지|swamp/|Frogs and ducks live in the {}.
gravity|n|the force that pulls things down|중력|pull of the Earth/|Things fall to the ground because of {}.
chasm|n|a deep crack in the ground|깊은 틈|deep crack/|The goat jumped over the {} between the cliffs.
hinge|n|the metal part that lets a door swing|경첩|door joint/|The door squeaks because its {} needs oil.
outline|n|a line around the edge of a shape|윤곽|edge line/|Draw the {} of a cat and then color it in.
adult|n|a grown person|어른|grown-up/child|An {} ticket costs more than a child’s.
base|n|the bottom part|밑부분|bottom/top|The {} of the lamp is heavy, so it does not fall.
limit|n|the most that is allowed|한계, 제한|the most allowed/|The speed {} here is fifty.
scholar|n|a person who has studied a lot|학자|learned person/|The {} can read six old languages.
boulder|n|a very large rock|큰 바위|large rock/pebble|A {} rolled down the hill and blocked the road.
gust|n|a sudden strong wind|돌풍|blast of wind/|A {} blew off my hat.
brain|n|the part of the body that thinks|뇌|thinking organ/|Your {} tells your body what to do.
vessel|n|a ship|선박|ship/|The fishing {} came back full of crabs.`],
["2~3학년",`tangle|v|to twist into knots|엉키게 하다|knot/untie|The kitten will {} the yarn.
urge|v|to ask someone strongly to do something|강력히 권하다|push/discourage|I {} you to see a doctor today.
display|v|to show|진열하다|show/hide|Shops {} toys in the window.
confess|v|to say that you did wrong|자백하다|admit/deny|I must {} that I ate your cookie.
tread|v|to walk on|밟다, 걷다|step/|Do not {} on the flowers.
imitate|v|to copy|흉내 내다|copy/|Parrots can {} people’s voices.
center|n|the middle|가운데|middle/edge|Put the vase in the {} of the table.
cone|n|a shape with a round bottom and a point|원뿔|pointed shape/|He ate his ice cream in a {}.
survey|n|a set of questions for many people|설문 조사|set of questions/|The {} asked a hundred children about their favorite food.
muscle|n|the part of the body that helps you move|근육|strong body part/|He showed me the big {} in his arm.
trunk|n|the thick stem of a tree, or an elephant’s nose|나무줄기, 코끼리 코|tree stem/|The elephant picked up a nut with its {}.
auction|n|a sale where the highest price wins|경매|bidding sale/|The painting was sold at an {} to the man who shouted the highest price.
pearl|n|a small white jewel from an oyster|진주|sea jewel/|The diver found a {} in the oyster.
prank|n|a playful trick|장난|trick/|He put salt in the sugar bowl as a {}.
couple|n|two of something|한 쌍, 두어 개|two/|I will be back in a {} of minutes.
attention|n|careful looking or listening|주의, 관심|careful listening/|Pay {} to the teacher.
dozen|n|twelve of something|12개, 한 다스|twelve/|I bought a {} eggs.
device|n|a small machine or tool|장치|tool/|A can opener is a useful {}.
process|n|a set of steps|과정|set of steps/|Making cheese is a long {}.
vehicle|n|a thing that carries people or goods|탈것|car or truck/|A bus is a {} that carries many people.`],
["8학년",`haunt|v|to visit as a ghost|(유령이) 나타나다|visit as a ghost/|They say that a headless knight will {} the castle.
electrify|v|to excite greatly|열광시키다, 전기를 통하게 하다|thrill/bore|Her singing will {} the audience.
apprehend|v|to arrest|체포하다|catch/set free|The police will {} the bank robber soon.
exemplify|v|to be a good example of|좋은 예가 되다|be a model of/|Firefighters {} courage.
contemplate|v|to think deeply about|심사숙고하다|think deeply/|Monks {} the meaning of life.
reproach|v|to blame in a sad or angry way|나무라다|blame/praise|Mother did not {} me; she only looked sad.
pivot|v|to turn on one point|(한 점을 중심으로) 돌다|turn/|The dancer can {} on one toe.
immaculate|a|perfectly clean|티 하나 없는|spotless/dirty|Her white gloves were {}, without one spot.
irrational|a|not based on reason|비이성적인|unreasonable/sensible|He has an {} fear of butterflies.
amiss|a|not right|잘못된|wrong/right|The door was open, and I knew that something was {}.
agile|a|able to move quickly and easily|민첩한|nimble/clumsy|The {} monkey swung from tree to tree.
requisite|a|needed|필요한|necessary/needless|He did not have the {} skills for the job.
excruciating|a|extremely painful|극심하게 아픈|agonizing/painless|The {} toothache made him scream.
pestilence|n|a deadly disease that spreads|역병|plague/|The {} killed half the town in one winter.
flair|n|a natural talent|타고난 재능|gift/|She has a {} for languages and speaks six.
pseudonym|n|a false name used by a writer|필명|pen name/real name|Mark Twain was the {} of Samuel Clemens.
rapport|n|a friendly understanding|친밀한 관계|closeness/|The new teacher has a good {} with her class.
bedlam|n|wild noise and confusion|난장판|madhouse/calm|There was {} when the monkeys got out of the cage.
philanthropy|n|giving to help others|자선|charity/selfishness|The rich woman’s {} paid for three hospitals.`],
["8학년",`dehydrate|v|to take water out of|수분을 빼다|dry out/add water to|You will {} if you do not drink on a hot day.
modify|v|to change a little|수정하다|adjust/keep as it is|We had to {} the car to fit a wheelchair.
encroach|v|to move slowly onto someone’s space|(서서히) 침범하다|intrude/|The sea continues to {} on the land each year.
perpetuate|v|to make last|영속시키다|keep alive/end|These lies {} the fear of strangers.
rue|v|to feel sorry about|후회하다|regret/|You will {} the day you lied to me!
pervade|v|to spread through every part|온통 퍼지다|fill/|The smell of onions began to {} the whole house.
fitful|a|starting and stopping often|(자다 깨다) 단속적인|restless/steady|After a {} sleep, he woke up tired.
indulgent|a|too kind and giving|제멋대로 하게 두는|too easy/strict|The {} grandmother gave him candy before every meal.
hallowed|a|holy and respected|신성한|holy/|Soldiers are buried in this {} ground.
strident|a|loud and harsh|귀에 거슬리는|harsh/soft|Her {} voice could be heard three rooms away.
capacious|a|able to hold a lot|용량이 큰, 널찍한|roomy/cramped|She pulled books, shoes, and a lamp from her {} bag.
feasible|a|possible to do|실현 가능한|doable/impossible|It is not {} to build a bridge in one day.
clad|a|dressed|(옷을) 입은|dressed/undressed|The knight came in, {} in shining armor.
anthology|n|a collection of writings|선집|collection of writings/|This {} has poems by forty writers.
tribulation|n|great trouble or suffering|시련|hardship/|The family faced every {} of war: hunger, fire, and loss.
fanfare|n|a loud, showy welcome|팡파르, 요란한 환영|showy welcome/|The queen entered with a {} of trumpets.
innovation|n|a new idea or way|혁신|new idea/tradition|The wheel was a great {} that changed travel.
patriarch|n|the male head of a family|가장, 족장|father figure/|The {} of the family sat at the head of the table.
stamina|n|the strength to keep going|체력, 지구력|staying power/weakness|You need {} to run forty kilometers.`],
["8학년",`deploy|v|to move troops or use|배치하다|position/|The general will {} his soldiers along the river.
embark|v|to go on board or to start|승선하다, 착수하다|set out/get off|Passengers may now {} on the ship.
alienate|v|to make someone unfriendly|멀어지게 하다|drive apart/win over|Her lies will {} all her friends.
inaugurate|v|to begin officially|취임시키다, 개시하다|open officially/close|They will {} the new president in January.
vilify|v|to say very bad things about|헐뜯다|speak evil of/praise|The papers used to {} the queen with cruel lies.
depict|v|to show in a picture or words|묘사하다|portray/|The paintings {} life in an old village.
condescend|v|to act as if you are better|(잘난 체하며) 해 주다|talk down/|The proud duke would not {} to speak to a farmer.
synonymous|a|having the same meaning|동의어의|same in meaning/opposite in meaning|“Big” and “large” are {} words.
humdrum|a|dull and ordinary|단조로운|dull/thrilling|She left her {} job to join the circus.
glib|a|speaking easily but not sincerely|입심 좋은|smooth-talking/|The {} salesman had an answer for everything.
overt|a|open and not hidden|공공연한|open/secret|There was {} anger on his red face.
pungent|a|having a strong, sharp smell|(냄새가) 톡 쏘는|strong-smelling/|The {} smell of garlic filled the kitchen.
voluminous|a|very large in size|방대한, 아주 큰|huge/small|He read all twelve books of her {} diary.
replica|n|an exact copy|복제품|exact copy/original|This is a {} of the ship; the real one sank.
abrasion|n|a scraped area of skin|찰과상|scrape/|He fell off his bike and got an {} on his knee.
disposition|n|a person’s usual mood|성격, 기질|temperament/|The sweet baby has a sunny {}.
coup|n|a sudden take-over of power|쿠데타|takeover/|The army took power from the president in a {}.
antidote|n|something that stops a poison|해독제|cure/poison|The doctor gave him an {} for the snake bite.
mire|n|deep mud|진창|mud/|The wagon wheels sank into the {}.`],
["8학년",`affirm|v|to say firmly that something is true|단언하다|declare/deny|I {} that everything I said is true.
augment|v|to make larger|늘리다|increase/reduce|She works nights to {} her small pay.
defer|v|to put off until later|미루다|postpone/do now|We can {} the meeting until next week.
loll|v|to sit or lie in a lazy way|축 늘어져 있다|lounge/|Dogs {} in the shade on hot days.
institute|v|to start or set up|도입하다|set up/do away with|The school will {} a new rule about hats.
arraign|v|to call to court to answer a charge|(법정에) 소환하다|call to court/|They will {} the suspect before a judge on Monday.
derive|v|to get from a source|얻다, 유래하다|obtain/|We {} sugar from cane and beets.
fastidious|a|hard to please; very neat|까다로운, 깔끔한|fussy/careless|The {} cat cleans her paws all day.
imminent|a|about to happen|임박한|about to happen/far off|Black clouds showed that a storm was {}.
mute|a|silent|말이 없는|silent/talkative|He stood {}, unable to answer.
sporadic|a|happening now and then|산발적인|occasional/constant|There was {} rain, with sunshine in between.
imperative|a|absolutely necessary|반드시 해야 하는|essential/optional|It is {} that you leave the burning house now.
ostentatious|a|showing off wealth|과시하는|showy/modest|He wore {} gold rings on every finger.
combustible|a|able to catch fire and burn|불이 잘 붙는|burnable/fireproof|Keep {} things such as paper away from the heater.
pittance|n|a very small amount of money|쥐꼬리만 한 돈|tiny sum/fortune|The maid worked all day for a {}.
tirade|n|a long, angry speech|장황한 비난|angry speech/|Dad went into a {} about the dirty dishes.
connoisseur|n|an expert judge of fine things|감정가, 전문가|expert/|A wine {} can tell where the grapes grew.
mettle|n|courage and strength of spirit|패기|courage/cowardice|The long race tested the runner’s {}.
legacy|n|something left by someone who died|유산|inheritance/|The library was the rich man’s {} to the town.`],
["8학년",`precede|v|to come before|앞서다|go before/follow|Lightning will {} the thunder.
allot|v|to give out as a share|할당하다|give out/|The teacher will {} ten minutes to each speaker.
assimilate|v|to take in and make part of|동화되다, 흡수하다|absorb/|It takes time for newcomers to {} into a new country.
lionize|v|to treat as very important|떠받들다|treat as a hero/ignore|Fans {} the boxer wherever he goes.
divert|v|to turn to another direction|방향을 바꾸다|redirect/|They will {} the river to save the town.
impel|v|to push to act|몰아대다|drive/hold back|Hunger may {} a man to steal bread.
desist|v|to stop doing|그만두다|stop/continue|The neighbor asked us to {} from playing drums at night.
inflammatory|a|causing anger|선동적인|stirring up anger/soothing|His {} speech led to fighting in the streets.
affluent|a|rich|부유한|wealthy/poor|They live in an {} part of town with big houses.
vehement|a|showing strong feeling|격렬한|forceful/mild|He was {} in saying no and hit the table.
lackadaisical|a|lazy and without interest|열의 없는|half-hearted/keen|The {} worker spent the day staring out the window.
slovenly|a|untidy and careless|지저분한, 단정치 못한|messy/neat|The {} man had egg on his shirt and no socks.
despondent|a|very sad and without hope|낙담한|hopeless/hopeful|He was {} after he lost his job and his home.
inkling|n|a slight idea|어렴풋한 느낌|hint/|I had no {} that they were planning a party for me.
colleague|n|a person you work with|동료|co-worker/|My mother had lunch with a {} from her office.
epoch|n|an important period of history|시대|age/|The moon landing began a new {} in space travel.
vignette|n|a short scene or description|짧은 글, 소품|short scene/|The book opens with a {} of life on a farm.
tumult|n|noise and confusion|소란|uproar/peace|Her voice was lost in the {} of the crowd.
dialect|n|a form of a language used in one area|방언|local speech/|People in Jeju speak a {} that is hard to understand.`],
["8학년",`decipher|v|to figure out something hard to read|해독하다|decode/|No one can {} the doctor’s terrible handwriting.
deter|v|to stop by making afraid|단념시키다|discourage/encourage|A loud alarm will {} thieves.
succumb|v|to give way to something stronger|굴복하다|yield/resist|I tried not to eat the cake, but I had to {}.
abhor|v|to hate deeply|혐오하다|detest/adore|I {} cruelty to animals.
entreat|v|to beg|간청하다|beg/|“I {} you, let my brother go!” she cried.
extricate|v|to free from a trap|구해 내다|set free/trap|It took an hour to {} the cow from the mud.
ascertain|v|to find out for sure|확인하다, 알아내다|find out/|The police want to {} the cause of the fire.
inclement|a|rainy, cold, or stormy|(날씨가) 궂은|stormy/fair|The game was put off because of {} weather.
impregnable|a|impossible to break into|난공불락의|unconquerable/|No army ever took the {} fort.
bizarre|a|very strange|기이한|weird/normal|He wore a {} hat with a live fish in it.
abject|a|hopeless and miserable|비참한|miserable/|The family lived in {} poverty, without food or heat.
restive|a|impatient and unable to stay still|들썩이는, 안달하는|fidgety/calm|The crowd grew {} when the show did not begin.
luminous|a|giving off light|빛나는|glowing/dark|The {} hands of the clock shine in the dark.
staple|n|a basic, important food|주식|basic food/|Rice is the {} of many Asian countries.
influx|n|a flowing in of many|쇄도, 유입|inflow/outflow|The {} of tourists filled every hotel.
deluge|n|a great flood or heavy rain|대홍수, 폭우|flood/drought|The {} turned our street into a river.
malady|n|an illness|병|illness/health|No doctor could name the king’s strange {}.
citadel|n|a fort that protects a city|성채|fort/|The people ran to the {} when the enemy came.
grimace|n|a twisted look on the face|찡그린 얼굴|twisted face/smile|He tasted the sour milk and made a {}.`],
["8학년",`stymie|v|to block completely|좌절시키다, 방해하다|block/assist|The last puzzle piece will {} us, because it is lost.
recant|v|to take back what you said|(말을) 철회하다|take back/|The witness had to {} her story when we found the film.
recur|v|to happen again|되풀이되다|happen again/happen once|If the headaches {}, see a doctor.
decelerate|v|to slow down|속도를 줄이다|slow down/speed up|The train must {} before the sharp curve.
swelter|v|to suffer from heat|더위에 시달리다|be very hot/freeze|We had to {} in a room with no fan in August.
impersonate|v|to pretend to be someone else|(남을) 사칭하다, 흉내 내다|pretend to be/|It is a crime to {} a police officer.
rebuff|v|to refuse in an unkind way|매정하게 거절하다|snub/welcome|She was hurt when he chose to {} her offer of help.
prevalent|a|common in many places|널리 퍼져 있는|common/rare|Colds are {} in winter.
ineffectual|a|not able to get results|효과 없는|useless/effective|The {} guard could not stop even one thief.
audible|a|loud enough to be heard|들리는|able to be heard/silent|Her whisper was barely {} across the room.
paramount|a|most important|가장 중요한|supreme/least important|In flying, safety is {}.
tremulous|a|shaking from fear or weakness|떨리는|shaky/steady|She asked for help in a {} voice.
humane|a|kind and caring|인도적인|merciful/cruel|We want {} treatment for farm animals.
azure|a|bright blue like the sky|하늘색의|sky blue/|We swam in the {} sea under a clear sky.
artisan|n|a skilled worker who makes things by hand|장인|craftsperson/|The {} made each bowl by hand.
enigma|n|a mystery|수수께끼|mystery/|How they built the giant stones is an {}.
fledgling|n|a young bird or a beginner|새끼 새, 초보자|young bird/|The {} fell from the nest before it could fly.
proprietor|n|an owner of a business|(가게) 주인|owner/|The {} of the bakery opens it himself at six.
inventory|n|a complete list of things|재고 목록|stock list/|The shop makes an {} of every toy on its shelves.`],
["8학년",`reverberate|v|to echo again and again|(소리가) 울려 퍼지다|echo/|Thunder began to {} through the valley.
emulate|v|to copy someone you admire|본받다|copy/|Young players try to {} their soccer hero.
rebuke|v|to scold sharply|꾸짖다|scold/praise|The judge had to {} the lawyer for shouting.
assail|v|to attack violently|공격하다|attack/defend|Angry bees began to {} the bear.
shackle|v|to chain|족쇄를 채우다|chain up/free|The guards will {} the prisoner’s feet.
cajole|v|to persuade by sweet talk|구슬리다|coax/|She tried to {} her father into buying a pony.
stagnate|v|to stop moving or growing|침체되다, 고이다|stand still/flow|Water will {} in a pond that has no stream.
picturesque|a|lovely to look at, like a painting|그림 같은|scenic/|We took photos of the {} village by the lake.
benign|a|gentle; not harmful|온화한, 해롭지 않은|harmless/harmful|The doctor said the lump was {}, so he was not in danger.
contagious|a|easily spread from person to person|전염성의|catching/|Stay home, because the flu is {}.
ardent|a|full of strong feeling|열렬한|passionate/indifferent|He is an {} fan who cries when his team loses.
servile|a|too eager to obey|굽실거리는|slavish/bossy|The {} butler bowed at every word.
serene|a|calm and peaceful|평온한|peaceful/troubled|The lake was {} at dawn, without a ripple.
dignitary|n|an important official|고위 인사|important official/|Each {} from abroad sat in the front row.
calamity|n|a terrible disaster|재앙|disaster/blessing|The earthquake was a {} for the poor country.
hindrance|n|something that gets in the way|방해물|obstacle/help|Long hair can be a {} when you swim.
guile|n|clever trickery|교활함|trickery/honesty|The fox used {}, not strength, to get the cheese.
prestige|n|respect because of success|명망|high standing/|Winning the prize brought the school great {}.
cache|n|a hidden store of things|은닉처, 숨겨 둔 물건|hidden store/|The squirrel has a {} of nuts under the tree.`],
["8학년",`daunt|v|to make afraid or less confident|기죽게 하다|discourage/encourage|High mountains do not {} the brave climber.
cull|v|to pick out from a group|골라내다|select/|The editor will {} the best stories from hundreds.
embellish|v|to add details to make prettier|꾸미다|decorate/keep plain|She used gold thread to {} the dress.
accede|v|to agree to a demand|(요구에) 응하다|agree/refuse|The king had to {} to the people’s demands.
barter|v|to trade without money|물물 교환하다|trade/|Farmers used to {} eggs for cloth.
evoke|v|to bring to mind|(기억·감정을) 불러일으키다|call up/|Old songs {} memories of my childhood.
culminate|v|to reach the highest point|절정에 달하다|end up/|The festival will {} in a huge show of fireworks.
susceptible|a|easily affected|영향받기 쉬운|easily affected/immune|Babies are {} to colds.
congenial|a|pleasant and friendly|마음이 맞는, 쾌적한|agreeable/disagreeable|We had a {} evening with kind, happy people.
prolific|a|producing a lot|다작의, 많이 낳는|productive/unproductive|The {} writer wrote two hundred books.
intricate|a|having many small, complex parts|복잡한|complex/simple|The {} lace took a year to make.
despicable|a|so bad that you hate it|비열한|hateful/admirable|Stealing from a blind man is a {} act.
indelible|a|impossible to remove|지울 수 없는|permanent/erasable|The ink is {}, so the spot will never come out.
tycoon|n|a rich and powerful business person|(재계의) 거물|business giant/|The oil {} owns six planes.
onslaught|n|a fierce attack|맹공격|fierce attack/retreat|The town could not stand the {} of the enemy army.
query|n|a question|질문|question/answer|Please send your {} to our help desk.
foreboding|n|a feeling that something bad will happen|불길한 예감|bad feeling/|She had a {} that the ship would sink.
banter|n|friendly teasing talk|정감 어린 농담|playful talk/|The friends laughed at each other’s {}.`],
["8학년",`interrogate|v|to question closely|심문하다|question/answer|The police will {} the suspect all night.
ordain|v|to make someone a priest or to order|성직을 주다, 명하다|make a priest/|The church will {} him as a priest on Sunday.
renounce|v|to give up formally|(공식적으로) 포기하다|give up/claim|The prince had to {} his title to marry her.
execute|v|to carry out|실행하다|carry out/|The pilot can {} a perfect loop in the air.
endeavor|v|to try very hard|노력하다|strive/give up|We will {} to finish the bridge by June.
facilitate|v|to make easier|쉽게 하다|make easier/hinder|Good maps {} travel in a strange city.
dismantle|v|to take apart|분해하다|take apart/put together|He had to {} the bed to get it through the door.
infallible|a|never wrong|절대 틀리지 않는|never wrong/often wrong|No doctor is {}; all people make mistakes.
avid|a|very eager|열렬한|eager/uninterested|She is an {} reader who finishes three books a week.
lurid|a|shocking in a violent way|충격적인, 선정적인|shocking/|The newspaper printed every {} detail of the crime.
brusque|a|short and rude in speech|퉁명스러운|curt/polite|His {} “No!” hurt her feelings.
balmy|a|warm and pleasant|(날씨가) 온화한|mild/harsh|We ate outside on the {} spring evening.
spontaneous|a|done without planning|자발적인, 즉흥적인|unplanned/planned|The crowd broke into {} applause.
accord|n|agreement|합의|agreement/conflict|The two countries reached an {} and ended the war.
mania|n|an extreme enthusiasm|열광|craze/|He has a {} for shoes and owns three hundred pairs.
memento|n|something kept to remember by|기념품|souvenir/|She kept a shell as a {} of her trip.
elite|n|the best or most powerful group|엘리트, 정예|the best/the masses|Only the {} of the army can join this team.
conjecture|n|a guess|추측|guess/fact|No one saw the thief, so his name is only {}.`],
["8학년",`surmise|v|to guess without much proof|추측하다|guess/know|From the wet umbrella, I {} that it is raining.
congregate|v|to gather in a group|모이다|gather/scatter|Pigeons {} in the town square.
grapple|v|to struggle hand to hand|맞붙어 싸우다|wrestle/|The two wrestlers {} on the mat.
dissect|v|to cut apart to study|해부하다|cut apart/|In science class we had to {} a frog.
pilfer|v|to steal small things|좀도둑질하다|steal/|Mice {} crumbs from our kitchen.
protract|v|to make last longer|오래 끌다|drag out/shorten|Do not {} the meeting; we all want to go home.
immerse|v|to put completely into liquid|(물에) 담그다|dip/|{} the vegetables in cold water to clean them.
negligible|a|too small to matter|하찮은|tiny/significant|The cost was {}, less than one cent.
sublime|a|so beautiful that you feel awe|숭고한|glorious/|The view from the mountain at sunrise was {}.
flagrant|a|bad in an open, shocking way|노골적인|shameless/secret|Driving through a red light is a {} crime.
squeamish|a|easily made sick by blood and such|비위가 약한|easily sickened/|I am too {} to watch the doctor cut.
simultaneous|a|happening at the same time|동시의|happening together/|There were two {} explosions at exactly noon.
dire|a|very serious and terrible|대단히 심각한|dreadful/|They are in {} need of food and water.
reprisal|n|an act of paying back harm|보복|revenge/|They bombed the village in {} for the attack.
dissension|n|angry disagreement in a group|불화|disagreement/harmony|{} split the club into two angry groups.
renown|n|fame|명성|fame/|The chef won {} all over the world for his soups.
asset|n|something valuable|자산|advantage/drawback|A good memory is an {} for an actor.
aperture|n|a small opening|구멍, 조리개|opening/|Light enters a camera through an {}.`],
["8학년",`wrest|v|to take away by force|(힘으로) 빼앗다|snatch/|He tried to {} the gun from the robber’s hand.
corroborate|v|to support with more proof|(증거로) 뒷받침하다|back up/disprove|Two witnesses can {} his story.
abet|v|to help someone do wrong|(범죄를) 부추기다|help in a crime/|It is a crime to {} a thief.
dub|v|to give a nickname to|별명을 붙이다|nickname/|His friends {} him “Speedy” because he runs so fast.
engulf|v|to swallow up completely|집어삼키다|swallow up/|Flames began to {} the house.
discredit|v|to damage someone’s good name|신용을 떨어뜨리다|bring shame on/|He told lies to {} the other candidate.
pastoral|a|of peaceful country life|전원의|of the countryside/|The {} scene showed sheep on a green hill.
anonymous|a|with the name not known|익명의|nameless/named|The gift was {}, so we could not thank anyone.
irksome|a|annoying|짜증 나는|annoying/pleasing|The dripping tap made an {} sound all night.
haggard|a|looking tired and sick|초췌한|worn-out/fresh|He looked {} after three nights without sleep.
affable|a|friendly and easy to talk to|붙임성 있는|friendly/unfriendly|Our {} neighbor chats with everybody.
grotesque|a|strangely ugly|기괴한|ugly and strange/beautiful|The {} statue had three noses and no eyes.
irrepressible|a|impossible to hold back|억누를 수 없는|unstoppable/|Her {} laugh rang out even in church.
bonanza|n|a sudden source of great riches|노다지, 대박|jackpot/|The discovery of gold was a {} for the town.
millennium|n|a thousand years|천 년|thousand years/|The year 2001 was the start of a new {}.
generation|n|people born around the same time|세대|age group/|My grandparents’ {} grew up without computers.
tract|n|a large area of land|넓은 땅|stretch of land/|He bought a {} of forest in the north.
bulwark|n|a wall or strong protection|방벽, 보루|strong defense/|The sea wall is a {} against the waves.
rejoinder|n|a quick reply|응수, 대꾸|reply/|“So are you!” was his angry {}.`],
["8학년",`encompass|v|to include or surround|포함하다, 에워싸다|include/leave out|The report will {} everything from food to music.
conspire|v|to plan secretly to do wrong|음모를 꾸미다|plot/|The two brothers began to {} against the king.
instill|v|to put an idea in slowly|(사상을) 심어 주다|plant in the mind/|Good parents {} honesty in their children.
vie|v|to compete|겨루다|compete/|Six cities {} to host the games.
rankle|v|to cause anger for a long time|(두고두고) 마음에 사무치다|annoy for a long time/|Years later, the unfair grade continued to {} him.
wrangle|v|to argue noisily|언쟁하다|quarrel/agree|The sisters {} over who gets the window seat.
confiscate|v|to take away by authority|압수하다|seize/return|The teacher will {} any phone used in class.
contingent|a|depending on something else|~에 달려 있는|dependent/|The picnic is {} on the weather.
inane|a|very silly|어리석은|silly/sensible|He asked the {} question, “Is water wet?”
turbulent|a|wild and not calm|격동의, 사나운|stormy/calm|The raft was thrown about in the {} river.
interminable|a|seeming never to end|끝없이 긴|endless/brief|The {} speech went on for four hours.
gruesome|a|causing horror|소름 끼치는|horrible/lovely|The {} monster mask scared the children.
reticent|a|not saying much|말수가 적은|quiet/open|He is {} about his past and never answers questions.
ovation|n|long, loud applause|열렬한 박수|applause/booing|The crowd gave the singer a standing {}.
sage|n|a very wise person|현자|wise person/fool|People climbed the mountain to ask the {} for advice.
memoir|n|a person’s story of his own life|회고록|life story/|The old general wrote a {} about his years at war.
claustrophobia|n|fear of small, closed places|폐소 공포증|fear of closed places/|Because of his {}, he never uses elevators.
panorama|n|a wide view|전경|wide view/|From the tower we saw a {} of the whole city.
glut|n|too much of something|과잉|oversupply/shortage|There was a {} of apples, so the price fell.`],
["8학년",`embroil|v|to draw into a fight|(싸움에) 휘말리게 하다|drag into/|Do not {} me in your quarrel.
stipulate|v|to demand as part of an agreement|(조건으로) 명시하다|set as a condition/|The rules {} that players must be under twelve.
raze|v|to tear down completely|완전히 허물다|flatten/build|They plan to {} the old stadium and build houses.
confer|v|to talk together to decide|상의하다|discuss/|The judges will {} before they name the winner.
languish|v|to grow weak and sad|시들다, 괴로워하다|weaken/thrive|Animals often {} in small cages.
bequeath|v|to leave to someone in a will|(유언으로) 물려주다|leave by will/|He decided to {} his house to his niece.
rectify|v|to make right|바로잡다|correct/|The bank will {} the mistake in your account.
ornate|a|highly decorated|화려하게 장식된|fancy/plain|The {} mirror had golden birds and flowers all around it.
gingerly|a|very carefully|아주 조심스럽게|carefully/roughly|She walked {} across the thin ice.
indefatigable|a|never getting tired|지칠 줄 모르는|tireless/|The {} nurse worked for thirty hours without a break.
adept|a|very skilled|능숙한|skillful/unskilled|A juggler must be {} with his hands.
cursory|a|quick and not careful|대충 하는|hasty/thorough|He gave my essay only a {} glance.
malevolent|a|wishing harm to others|악의 있는|spiteful/kindhearted|The {} witch put a curse on the baby.
recluse|n|a person who lives alone and avoids others|은둔자|hermit/|The {} had not left his hut in twenty years.
atrocity|n|a very cruel act|잔학 행위|cruel act/kind act|The killing of children was an {} that shocked the world.
anarchy|n|a state with no government or order|무정부 상태|lawlessness/order|When the police left, the city fell into {}.
phenomenon|n|a remarkable thing that can be seen|현상|remarkable event/|The northern lights are a beautiful natural {}.
profusion|n|a very large amount|풍부함|abundance/shortage|The garden had a {} of roses, hundreds of them.
mutiny|n|a revolt of sailors or soldiers|(선상) 반란|revolt/|The sailors rose in {} and locked up their captain.`],
["8학년",`wreak|v|to cause damage|(피해를) 입히다|cause/|Storms {} great damage on the coast.
dispel|v|to drive away|(의심을) 떨쳐 버리다|drive away/gather|The sun will {} the morning fog.
forfeit|v|to lose as a punishment|몰수당하다|lose/win|If you come late, your team will {} the game.
elapse|v|to pass, as time does|(시간이) 흐르다|pass/|Three years will {} before he comes home.
delegate|v|to give a job to someone else|(일을) 위임하다|hand over/|A good boss knows how to {} work to others.
demean|v|to make someone seem less worthy|품위를 떨어뜨리다|put down/honor|Do not {} people by calling them stupid.
chastise|v|to punish or scold|혼내다|punish/reward|The coach will {} players who cheat.
copious|a|large in amount|아주 많은|plentiful/scant|He drank {} amounts of water after the race.
unseemly|a|not proper|보기 흉한|improper/proper|It is {} to laugh at a funeral.
fervent|a|showing deep feeling|열렬한|heartfelt/cool|It is my {} hope that the war will end.
audacious|a|very bold|대담한|daring/timid|The {} thief robbed the police station.
precarious|a|not safe or steady|위태로운|unsteady/secure|The cup was in a {} place on the edge of the table.
prudent|a|wise and careful|신중한|sensible/unwise|It is {} to save some money for bad times.
irascible|a|easily made angry|화를 잘 내는|hot-tempered/easygoing|The {} old man shouts at every child who passes.
havoc|n|great destruction|대파괴, 큰 혼란|destruction/|The puppy caused {} in the living room.
surveillance|n|a close watch|감시|close watch/|Police kept the house under {} for a week.
pang|n|a sudden sharp pain or feeling|찌르는 듯한 아픔|sudden pain/|I felt a {} of hunger when I smelled the bread.
forbearance|n|patience and self-control|참을성|patience/impatience|The mother showed great {} with her screaming child.
rhetoric|n|the art of using words to persuade|수사, 미사여구|persuasive talk/|His speech was full of fine {} but no real plan.`],
["9학년",`plumb|v|to measure or explore the depth of|깊이를 재다|measure the depth of/|Divers tried to {} the bottom of the lake.
cite|v|to mention as proof|인용하다|quote/|You must {} the book where you found this fact.
wane|v|to become smaller or weaker|이지러지다, 약해지다|shrink/wax|After the full moon, the moon begins to {}.
exhort|v|to urge strongly|강력히 권고하다|urge/|Generals {} their troops to fight bravely.
incinerate|v|to burn to ashes|소각하다|burn up/|They {} the trash in a huge oven.
accentuate|v|to make stand out|두드러지게 하다|highlight/play down|The blue dress will {} your eyes.
bogus|a|fake|가짜의|fake/real|The police found a bag of {} money.
spry|a|lively and active, though old|(노인이) 정정한|lively/feeble|My {} grandfather still dances at ninety.
cardinal|a|most important|가장 중요한|main/minor|The {} rule of swimming is never to swim alone.
indubitable|a|impossible to doubt|의심할 여지 없는|certain/doubtful|It is an {} fact that the sun is hot.
sylvan|a|of the woods|숲의|of the forest/|Deer live in this quiet {} place.
querulous|a|always complaining|불평하는|whining/uncomplaining|The {} old man said that the soup was cold again.
eccentric|a|odd in behavior|별난|odd/normal|The {} woman walks her pet duck on a leash.
tome|n|a large, heavy book|두꺼운 책|big book/|He took down a dusty {} of a thousand pages.
truism|n|something everyone knows is true|뻔한 말|obvious truth/|It is a {} that money cannot buy love.
quirk|n|a strange habit|별난 버릇|odd habit/|He has the {} of eating pizza with a spoon.
travesty|n|a bad, false copy|(형편없는) 졸작, 왜곡|mockery/|The unfair trial was a {} of justice.
facet|n|one side of something|(보석·문제의) 면|side/|Each {} of the diamond shone in the light.
lapse|n|a small mistake or break|깜빡 실수|slip/|Forgetting her name was a {} of memory.
dogma|n|a belief you must accept|교리, 독단|set belief/|The church’s {} may not be questioned.`],
["9학년",`glean|v|to gather bit by bit|조금씩 모으다|gather/|I tried to {} facts from old newspapers.
wheedle|v|to get by flattery|(감언으로) 꾀어내다|sweet-talk/|The boy tried to {} candy out of his grandmother.
infer|v|to work out from clues|추론하다|conclude/|From his smile, I {} that he passed the test.
expire|v|to come to an end|만료되다|run out/|My library card will {} in May.
consecrate|v|to make holy|신성하게 하다|make holy/|The bishop will {} the new church.
adroit|a|skillful and quick|노련한|skillful/clumsy|The {} juggler kept six balls in the air.
articulate|a|able to speak clearly|또렷이 말하는|well-spoken/|The {} girl explained her idea perfectly.
pensive|a|thinking deeply and a bit sadly|생각에 잠긴|thoughtful/|She sat at the window with a {} look.
stilted|a|stiff and not natural|부자연스러운|stiff/natural|The actors’ {} talk sounded like robots.
centrifugal|a|moving away from the center|원심력의|moving outward/|{} force pushes water out of the spinning clothes.
rudimentary|a|basic and simple|기초적인|basic/advanced|I have only a {} knowledge of French.
sordid|a|dirty and dishonest|추악한, 지저분한|dirty/honorable|The papers printed the {} story of lies and greed.
extraneous|a|not needed; not part of the matter|관련 없는, 불필요한|unneeded/essential|Cut the {} details; tell only what matters.
facsimile|n|an exact copy|복사본|exact copy/original|This is a {} of the old letter; the real one is in a safe.
subordinate|n|a person of lower rank|부하|underling/boss|The general gave the order to a {}.
affront|n|an open insult|모욕|insult/compliment|He took her silence as an {}.
quandary|n|a state of not knowing what to do|진퇴양난|dilemma/|She was in a {} over which job to take.
beneficiary|n|a person who gets money or good|수혜자|receiver/giver|He named his son as the {} of his will.
demise|n|death or the end|사망, 종말|death/birth|The {} of the old king made his son the ruler.`],
["9학년",`devise|v|to think up|고안하다|invent/|We must {} a plan to get out of here.
dote|v|to love too much|애지중지하다|adore/|Grandparents often {} on a new baby.
emanate|v|to come out from|(빛·냄새가) 나오다|flow out/|A sweet smell began to {} from the oven.
remonstrate|v|to argue in protest|항의하다|protest/|Players often {} with the referee.
evince|v|to show clearly|(감정을) 드러내다|show/hide|He did not {} any surprise at the news.
odoriferous|a|having a strong smell|냄새나는|smelly/|The {} cheese made us hold our noses.
obsolescent|a|going out of use|쇠퇴해 가는|becoming outdated/up-to-date|Paper maps are {}, now that phones have maps.
definitive|a|final and best|결정적인|final/temporary|This is the {} book on whales; no other is better.
gratis|a|free of charge|무료의|free/|The coffee is {}; you do not have to pay.
trite|a|said too often; not fresh|진부한|overused/original|“Have a nice day” sounds {} to me.
nondescript|a|with no special features|특징 없는|ordinary/remarkable|The spy drove a {} gray car that no one noticed.
sedentary|a|sitting most of the time|주로 앉아 지내는|inactive/active|Office work is {}, so try to walk after lunch.
myriad|a|too many to count|무수한|countless/few|We looked up at the {} stars.
proponent|n|a person who supports an idea|지지자|supporter/opponent|She is a {} of longer recess.
caliber|n|the quality of someone|역량, 수준|quality/|We need players of high {} to win.
impetus|n|a force that makes something happen|자극, 추진력|push/|The prize gave him the {} to work harder.
memorabilia|n|things kept to remember the past|기념품, 수집품|keepsakes/|His room is full of baseball {}, such as old tickets.
doldrums|n|a time of low spirits|침체, 우울|low spirits/|He has been in the {} since his team lost.
visage|n|a face|얼굴|face/|The old sailor had a tired {}.`],
["9학년",`depreciate|v|to lose value|가치가 떨어지다|lose value/gain value|New cars {} as soon as you drive them home.
enshrine|v|to keep as holy or precious|(신성하게) 모시다, 간직하다|cherish as holy/|They will {} the saint’s bones in a gold box.
broach|v|to bring up a subject|(말을) 꺼내다|bring up/|I do not know how to {} the subject of money.
allude|v|to mention indirectly|넌지시 말하다|hint/|Did she {} to my mistake without naming me?
implicate|v|to show to be part of a crime|연루시키다|involve/clear|The letters {} the mayor in the crime.
traverse|v|to cross|가로지르다|cross/|It took camels ten days to {} the desert.
exorbitant|a|far too high in price|(값이) 터무니없는|overpriced/fair|Fifty dollars for a sandwich is {}.
haphazard|a|with no plan or order|되는대로의|random/organized|Books lay in {} piles all over the floor.
magnanimous|a|generous and forgiving|도량이 큰|big-hearted/mean|The {} winner praised the loser.
mundane|a|ordinary and not exciting|일상적인|everyday/extraordinary|She is tired of {} jobs like washing dishes.
credible|a|able to be believed|믿을 만한|believable/unbelievable|Her story is {}, because it fits the facts.
spartan|a|very simple, with no comforts|검소한, 엄격한|bare/luxurious|His {} room had only a bed and a chair.
indolent|a|lazy|게으른|lazy/hardworking|The {} boy stays in bed until noon.
furor|n|great public excitement or anger|격렬한 소동|uproar/|The new law caused a {} across the nation.
repose|n|rest or sleep|휴식|rest/activity|The baby’s face was sweet in {}.
treatise|n|a long, serious piece of writing|(학술) 논문|scholarly paper/|He wrote a {} on the diseases of plants.
garb|n|clothing of a certain kind|복장|clothes/|The monk wore the brown {} of his order.
multitude|n|a great number|다수, 군중|great crowd/|A {} of stars filled the sky.
aptitude|n|a natural ability to learn|적성|talent/|She has an {} for math.`],
["9학년",`subsidize|v|to help with money|보조금을 주다|give money to/|The government will {} bus fares for students.
empathize|v|to share another’s feelings|공감하다|feel with/|I can {} with you, since I lost my dog too.
amass|v|to gather a great amount|모으다, 축적하다|pile up/give away|He was able to {} a fortune in gold.
expostulate|v|to argue against something kindly|(잘못을) 충고하다|protest/|His mother would {} with him about his late nights.
induct|v|to bring in as a member|(회원으로) 맞아들이다|admit/|They will {} him into the Hall of Fame.
amputate|v|to cut off a limb in surgery|(수술로) 절단하다|cut off/|Doctors had to {} his frozen toe.
pugnacious|a|always ready to fight|싸우기 좋아하는|quarrelsome/peaceful|The {} boy starts a fight every day.
untoward|a|unexpected and unwelcome|뜻밖의, 불운한|unfortunate/|The trip went well, and nothing {} happened.
masochistic|a|enjoying one’s own pain|자학적인|self-hurting/|Swimming in ice water every morning seems {} to me.
nominal|a|very small; in name only|아주 적은, 명목상의|tiny/|He sold me the bike for a {} price of one dollar.
amorous|a|full of romantic love|사랑에 빠진|loving/|The {} young man wrote her a poem every day.
feckless|a|lazy and useless|무책임한|irresponsible/responsible|The {} boy never finished any job.
zany|a|funny in a crazy way|엉뚱한|crazy and funny/serious|The {} clown wore a cake as a hat.
verve|n|energy and enthusiasm|열정, 활기|liveliness/dullness|The band played with {}, and everyone danced.
oratory|n|the art of public speaking|웅변술|speech-making/|The president was famous for his {}.
despot|n|a cruel ruler with total power|폭군|tyrant/|The {} put anyone who disagreed in prison.
blight|n|a disease that kills plants|(식물의) 병충해|plant disease/|A {} killed all the potatoes.
devotee|n|a strong supporter|열성 팬, 추종자|follower/|She is a {} of old films and sees one every night.
demeanor|n|a way of behaving|태도, 몸가짐|manner/|The nurse’s calm {} made us feel safe.
sustenance|n|food that keeps you alive|생계, 음식물|nourishment/|The sailors had no {} but dry bread.`],
["9학년",`revere|v|to respect and honor|숭배하다|worship/despise|The people {} their wise old queen.
brandish|v|to wave in a threatening way|(무기를) 휘두르다|wave/|The pirate began to {} his sword.
remunerate|v|to pay for work|보수를 주다|pay/|The company will {} you for your time.
solicit|v|to ask for|간청하다, 요청하다|ask for/|They went from door to door to {} money for the poor.
deem|v|to think or judge|~로 여기다|consider/|We {} it an honor to meet you.
contend|v|to compete or argue|다투다, 주장하다|compete/|Four teams will {} for the title.
martial|a|of war or fighting|전쟁의|warlike/|Karate is a {} art.
eminent|a|famous and respected|저명한|distinguished/unknown|An {} doctor came to treat the queen.
apropos|a|fitting the situation|적절한|fitting/|His joke about rain was {}, since we were all wet.
disingenuous|a|not really honest|솔직하지 못한|insincere/sincere|It was {} to say that he forgot; he remembered well.
resplendent|a|shining brilliantly|눈부시게 빛나는|dazzling/dull|The peacock was {} in blue and green.
vociferous|a|loud and noisy|큰 소리로 외치는|loud/silent|The {} fans yelled for the whole game.
sagacious|a|wise and full of good judgment|현명한|wise/foolish|The {} chief gave good advice to all.
scion|n|a child of an important family|(명문가의) 자손|descendant/ancestor|The {} of a rich family, he owns three banks.
boon|n|a great help or blessing|큰 도움, 요긴한 것|blessing/curse|The rain was a {} to the dry farms.
virtuoso|n|a master musician|거장|master/beginner|The violin {} played without looking at the notes.
inception|n|the beginning|시작|start/end|She has run the club since its {} in 1990.
nuance|n|a very small difference in meaning|미묘한 차이|slight difference/|He did not catch the {} between “slim” and “skinny.”
injunction|n|a court order|(법원의) 명령|court order/|The judge gave an {} to stop the building work.
extravaganza|n|a big, showy event|화려한 쇼|spectacular show/|The parade was an {} with a thousand dancers.`],
["9학년",`belittle|v|to make seem small|얕보다|put down/praise|Do not {} his drawing; he worked hard.
aver|v|to say firmly|단언하다|declare/deny|I {} on my honor that I was at home.
surmount|v|to overcome|극복하다|overcome/|She had to {} many problems to win.
detract|v|to take away from the value of|(가치를) 떨어뜨리다|take away/add|The ugly sign will {} from the beauty of the park.
impair|v|to make weaker or worse|손상시키다|weaken/improve|Loud music can {} your hearing.
scintillate|v|to sparkle|반짝이다|sparkle/|Diamonds {} in the candlelight.
reprehensible|a|deserving blame|비난받을 만한|shameful/praiseworthy|Hitting a child is {}.
flamboyant|a|very bright and showy|화려한|showy/plain|The {} singer wore a pink feather coat.
solicitous|a|showing care and concern|염려하는|caring/uncaring|The {} waiter asked if we were comfortable.
ingenious|a|very clever and inventive|기발한|inventive/unoriginal|She made an {} machine that feeds the cat.
callow|a|young and without experience|풋내기의|immature/experienced|The {} youth had never left his village.
synthetic|a|made by people, not nature|합성의, 인조의|man-made/natural|Nylon is a {} cloth made in factories.
maternal|a|of or like a mother|어머니의|motherly/paternal|The hen showed {} care for her chicks.
pariah|n|a person no one wants to be with|따돌림받는 사람|outcast/|After he cheated, he became a {} in the school.
apex|n|the top point|꼭대기|top/base|A flag flew at the {} of the tower.
intuition|n|knowing without thinking it out|직감|gut feeling/|My {} told me not to trust him.
array|n|a large, neat display|죽 늘어놓은 것, 배열|display/|The shop has an {} of fifty cheeses.
aficionado|n|a big fan|애호가|devoted fan/|He is a jazz {} who owns a thousand records.
trepidation|n|fear about what will happen|두려움|nervous fear/confidence|She opened the dark door with {}.`],
["9학년",`venerate|v|to respect deeply|공경하다|honor/despise|Many people {} their ancestors on New Year’s Day.
emblazon|v|to mark with bright designs|(문장·이름을) 새겨 넣다|decorate boldly/|They will {} the team’s name on the bus.
concede|v|to admit unwillingly|(마지못해) 인정하다|admit/dispute|I must {} that you were right.
subjugate|v|to bring under control by force|정복하다|conquer/free|Rome wanted to {} its neighbors.
supersede|v|to take the place of|대체하다|replace/|Electric cars may {} gas cars.
lament|v|to express deep sorrow|애도하다|grieve/celebrate|The villagers {} the death of their king.
punctilious|a|very careful about small rules|꼼꼼한|exact/sloppy|The {} butler placed each fork exactly two centimeters apart.
inherent|a|being a natural part|내재하는|built-in/|There is {} danger in climbing mountains.
overbearing|a|bossy and proud|고압적인|bossy/meek|His {} aunt tells everyone what to do.
tangible|a|able to be touched; real|만질 수 있는|touchable/|A medal is a {} sign of success that you can hold.
incontrovertible|a|impossible to argue against|논란의 여지가 없는|undeniable/questionable|The film was {} proof that he stole the car.
impervious|a|not letting anything through|통과시키지 않는|resistant/|The coat is {} to rain, so you will stay dry.
ribald|a|funny in a rude way|상스러운|crude/decent|The sailors sang {} songs that made her blush.
aplomb|n|calm confidence|침착함|poise/|She answered every hard question with {}.
martyr|n|a person who dies for a belief|순교자|one who dies for a cause/|The {} chose to die and not give up her faith.
farce|n|a silly comedy or a joke|소극, 웃음거리|silly comedy/|The trial was a {}, because the judge was asleep.
parody|n|a funny copy of something serious|풍자적 모방|funny imitation/|The show was a {} of the evening news.
viscera|n|the organs inside the body|내장|inner organs/|The doctor studied the {} of the dead frog.
exponent|n|a person who explains or supports|옹호자, 대표적 인물|champion/opponent|She is an {} of healthy eating.`],
["9학년",`decompose|v|to rot|부패하다|rot/|Fallen leaves {} and feed the soil.
appraise|v|to decide the value of|감정하다|set a price on/|A jeweler will {} the old ring.
transmute|v|to change into another form|변화시키다|change/|Old wizards hoped to {} lead into gold.
deprecate|v|to speak against|비난하다, 반대하다|disapprove of/approve of|Peace lovers {} war in any form.
bewail|v|to cry out in sorrow about|비통해하다|mourn/rejoice over|The widow did nothing but {} her loss.
propagate|v|to increase by producing more|번식시키다, 전파하다|multiply/|You can {} this plant by cutting a stem.
wry|a|funny in a dry, twisted way|쓴웃음을 짓는|dryly funny/|She gave a {} smile at her own bad luck.
tractable|a|easy to control|다루기 쉬운|easily managed/stubborn|A {} horse is good for new riders.
militant|a|ready to fight for a cause|투쟁적인|fighting/peaceful|The {} workers blocked the gates of the factory.
succinct|a|short and clear|간결한|brief/long-winded|Give me a {} answer in one sentence.
plaintive|a|sounding sad|구슬픈|mournful/|We heard the {} cry of a lost lamb.
facetious|a|joking at the wrong time|경박하게 농담하는|joking/serious|Do not be {}; this is a serious matter.
deficient|a|not having enough|부족한|lacking/sufficient|His diet is {} in vitamins.
antecedent|n|something that comes before|선행 사건, 선조|forerunner/|The horse cart was an {} of the car.
idyll|n|a simple, happy scene|목가적 풍경|peaceful scene/|Our week on the farm was a summer {}.
foray|n|a quick raid or trip|급습, 잠깐의 시도|raid/|The mice made a {} into the kitchen for cheese.
camaraderie|n|good feeling among friends|동지애|friendship/hostility|There was warm {} among the team.
strife|n|bitter fighting|갈등, 투쟁|conflict/peace|Years of {} between the tribes ended at last.
crusade|n|a strong campaign for a cause|(사회) 운동|campaign/|She led a {} against smoking in schools.`],
["9학년",`defray|v|to pay the cost|(비용을) 부담하다|pay for/|The bake sale will {} the cost of our trip.
emancipate|v|to free from slavery|해방하다|set free/enslave|Lincoln wanted to {} the slaves.
commiserate|v|to share someone’s sorrow|위로하다|feel sorry/|We came to {} with him over his lost game.
decimate|v|to destroy a large part of|대량으로 죽이다|destroy/|A plague can {} a whole city.
impart|v|to give or tell|나누어 주다, 전하다|pass on/|Teachers {} knowledge to their students.
envisage|v|to picture in the mind|마음속에 그리다|imagine/|I {} a city with no cars.
cynical|a|believing people are selfish|냉소적인|distrustful/trusting|The {} man thinks nobody is kind without a reason.
erudite|a|having great learning|박식한|learned/ignorant|The {} professor can read nine languages.
raucous|a|loud and rough|소란스러운, 귀에 거슬리는|harsh and loud/soft|The {} cries of the crows woke me.
temporal|a|of time or of this world|시간의, 세속적인|worldly/spiritual|The monk cares little for {} things like money.
voracious|a|very hungry or eager|게걸스러운, 왕성한|ravenous/|The {} wolf ate the whole sheep.
intermittent|a|stopping and starting again|간헐적인|on-and-off/continuous|The {} rain stopped and started all day.
contemporary|a|of the present time|현대의, 동시대의|modern/ancient|The museum shows {} art by living painters.
rift|n|a crack or break|갈라진 틈, 불화|crack/|The quarrel caused a {} between the two friends.
motif|n|a repeated idea or design|(반복되는) 주제, 무늬|repeated design/|The rug has a flower {} along its edge.
hubbub|n|loud confused noise|왁자지껄함|racket/hush|I could not hear him over the {} of the market.
zenith|n|the highest point|정점|peak/lowest point|At the {} of his fame, everyone knew his name.
solace|n|comfort in sorrow|위안|comfort/|She found {} in music after her father died.
blandishment|n|sweet words used to persuade|감언|flattery/|She did not fall for the {} of the salesman.`],
["9학년",`censure|v|to criticize strongly|강하게 비난하다|condemn/approve|The senate voted to {} the dishonest member.
meander|v|to follow a winding path|구불구불 흐르다|wind/go straight|Small rivers {} through the flat land.
garner|v|to gather or earn|모으다, 얻다|collect/|The film should {} many prizes.
discomfit|v|to make uneasy|당황하게 하다|embarrass/put at ease|The rude question seemed to {} her.
embody|v|to be a perfect example of|구현하다|represent/|Nurses {} kindness.
manifest|a|clear and easy to see|명백한|obvious/hidden|His joy was {} in his big smile.
voluble|a|talking easily and a lot|말이 유창한, 수다스러운|talkative/quiet|The {} guide did not stop talking for three hours.
fateful|a|having important, often bad, results|운명적인|decisive/|On that {} night, the Titanic hit the iceberg.
wanton|a|cruel for no reason|이유 없는, 무자비한|senseless/|The boys broke every window in an act of {} harm.
jaded|a|tired of something from having too much|싫증 난|weary/fresh|The {} traveler was bored even by the pyramids.
averse|a|strongly disliking|싫어하는|opposed/willing|Cats are {} to getting wet.
belated|a|late|뒤늦은|late/early|He sent a {} birthday card a week after my party.
suffrage|n|the right to vote|투표권|voting right/|Women fought for {} and first voted in 1920.
sojourn|n|a short stay|(잠시) 체류|short stay/|After a {} in Paris, she flew home.
pomp|n|a grand, showy ceremony|화려한 의식|grand show/simplicity|The king was crowned with great {}.
alacrity|n|cheerful quickness|민첩함|eagerness/slowness|He accepted the free trip with {}.
recipient|n|a person who gets something|받는 사람|receiver/sender|Each {} of the prize gave a short speech.
clemency|n|mercy toward a wrongdoer|관용|mercy/harshness|The prisoner asked the king for {}.
allure|n|a strong attraction|매력|charm/|She felt the {} of the big city lights.`],
["9학년",`divulge|v|to tell a secret|(비밀을) 누설하다|reveal/keep secret|I will never {} where the treasure is.
assess|v|to judge the value of|평가하다|evaluate/|An expert will {} the damage to your car.
sanction|v|to give official approval|(공식적으로) 허가하다|permit/forbid|The school will not {} the dangerous race.
incapacitate|v|to make unable to act|무력하게 하다|disable/|A broken leg will {} the player for months.
default|v|to fail to pay or do|(빚·의무를) 이행하지 않다|fail to pay/|If you {} on the loan, the bank will take your house.
ostracize|v|to shut out of a group|배척하다|shut out/welcome|It is cruel to {} a new classmate.
secular|a|not religious|세속의, 비종교적인|nonreligious/religious|The choir sings both church songs and {} music.
convoluted|a|twisted and hard to follow|대단히 난해한|complicated/straightforward|The plot was so {} that I got lost.
fraught|a|filled with something bad|(위험이) 가득한|full/free|The trip through the jungle was {} with danger.
posthumous|a|happening after death|사후의|after death/|The dead soldier was given a {} medal.
porous|a|having tiny holes|구멍이 많은|full of holes/solid|A sponge is {}, so it soaks up water.
inexplicable|a|impossible to explain|설명할 수 없는|unexplainable/|The ship’s {} disappearance puzzled everyone.
harrowing|a|very frightening and painful|끔찍한, 괴로운|terrifying/soothing|He told a {} tale of ten days lost at sea.
potential|n|what someone may become|잠재력|possibility/|She has the {} to be a great singer.
paucity|n|a very small amount|부족|shortage/abundance|There is a {} of water in the desert.
plaudit|n|an expression of praise|찬사|praise/criticism|The chef’s soup won every {} from the critics.
laggard|n|a slow person who falls behind|느림보|slowpoke/leader|Hurry up, or you will be the {} of the group.
chagrin|n|shame and disappointment|원통함|embarrassment/|To his {}, he fell in front of everyone.
trauma|n|a deep shock or wound|정신적 외상|deep shock/|Years later, he still felt the {} of the war.`],
["9학년",`regale|v|to entertain with stories|(이야기로) 즐겁게 하다|entertain/|Uncle Joe likes to {} us with tales of the sea.
patronize|v|to be a customer of, or to talk down to|단골로 다니다, 깔보다|shop at/|We {} the small bakery on our street.
recuperate|v|to get well again|회복하다|recover/get worse|She needs a month to {} after her surgery.
rescind|v|to cancel officially|철회하다|cancel/|The mayor had to {} the unpopular law.
speculate|v|to guess without all the facts|추측하다|guess/|We can only {} about life on other planets.
disseminate|v|to spread widely|널리 퍼뜨리다|spread/|The internet helps to {} news in seconds.
obtrusive|a|too easy to notice|눈에 거슬리는|sticking out/|The huge red sign is {} in the quiet garden.
dexterous|a|skillful with the hands|손재주가 좋은|handy/clumsy|The {} tailor sewed a shirt in an hour.
torrid|a|very hot and dry|몹시 더운|scorching/icy|Few plants live in the {} desert.
tenuous|a|very weak or thin|미약한|weak/strong|The link between the two crimes is {}.
tenable|a|able to be defended|(주장이) 옹호될 수 있는|defensible/|Your idea is not {}, because the facts are against it.
moribund|a|close to death|죽어 가는|dying/thriving|The {} company closed its last shop.
insuperable|a|impossible to overcome|극복할 수 없는|unbeatable/|The mountain seemed an {} barrier to the army.
adage|n|an old saying|속담|proverb/|The {} says that time is money.
prodigy|n|a child with amazing talent|신동|wonder child/|Mozart was a {} who wrote music at five.
faculty|n|the teachers of a school|교수진|teaching staff/|The {} of our school has sixty teachers.
ascendancy|n|control over others|우세, 주도권|upper hand/|The new party gained {} over its rivals.
vagabond|n|a person who wanders with no home|방랑자|wanderer/homeowner|The {} slept under a different tree each night.
regalia|n|special clothes for a ceremony|(의식용) 예복|ceremonial dress/|The queen came in full {}, with crown and robe.`],
["9학년",`encumber|v|to weigh down|거추장스럽게 하다|burden/relieve|A heavy coat will {} a swimmer.
contravene|v|to go against a law|(법을) 위반하다|break/obey|Your plan would {} the rules of the school.
extol|v|to praise highly|극찬하다|praise/criticize|Poets {} the beauty of spring.
indict|v|to charge with a crime|기소하다|charge/|The court will {} him for stealing millions.
cleave|v|to split|쪼개다|split/join|One blow of the ax will {} the log.
suave|a|smooth and polite|세련된|smooth/awkward|The {} waiter kissed her hand.
monetary|a|about money|화폐의, 금전의|financial/|The ring has little {} value, but I love it.
practicable|a|able to be done|실행 가능한|workable/impossible|A bridge here is not {}, because the ground is too soft.
tacit|a|understood without words|암묵적인|unspoken/spoken|There was a {} agreement not to talk about the fire.
obligatory|a|required by rule|의무적인|required/optional|A helmet is {} for every rider.
sumptuous|a|very rich and costly|호화로운|luxurious/humble|We ate a {} dinner of lobster and steak.
precocious|a|smart for a young age|조숙한|advanced for one’s age/slow to develop|The {} child was reading at two.
irrevocable|a|impossible to change or undo|취소할 수 없는|final/changeable|Once you sign, the choice is {}.
impediment|n|something that blocks progress|장애|barrier/aid|The muddy road was an {} to the trucks.
antiquity|n|very ancient times|고대|ancient times/modern times|The Olympic Games began in {}.
paraphernalia|n|all the gear for an activity|(활동에 필요한) 용품|gear/|His tent, rods, and other fishing {} filled the car.
avocation|n|a hobby|취미|hobby/profession|He is a doctor, but painting is his {}.
vogue|n|a popular fashion|유행|fashion/|Short hair was in {} that year.
maxim|n|a short saying with wisdom|격언|wise saying/|“Look before you leap” is a {}.`],
["9학년",`proffer|v|to hold out and offer|내밀다, 제공하다|offer/|He stepped forward to {} his hand in friendship.
quash|v|to put an end to by force|진압하다, 파기하다|crush/|The army moved to {} the revolt.
decapitate|v|to cut off the head of|목을 베다|behead/|In the story, the hero must {} the snake-haired monster.
impoverish|v|to make poor|가난하게 하다|make poor/enrich|A long war will {} the country.
expend|v|to use up|쏟다, 소비하다|use up/save|Do not {} all your energy in the first lap.
enunciate|v|to say clearly|또렷이 발음하다|pronounce clearly/mumble|Actors must {} so that the back row can hear.
gregarious|a|liking to be with others|사교적인|sociable/shy|The {} man knows everyone in town.
destitute|a|without money, food, or home|극빈한|penniless/rich|The flood left many families {}.
diffident|a|shy and not confident|자신감 없는|shy/confident|The {} boy spoke so softly that no one heard.
judicial|a|of courts and judges|사법의|of the courts/|A judge has {} power.
pernicious|a|very harmful|치명적인, 유해한|destructive/harmless|The lie was {} and ruined many lives.
meteoric|a|very fast, like a shooting star|(성공이) 급속한|sudden and bright/gradual|The singer had a {} rise to fame in one month.
vitriolic|a|full of bitter hate|독설에 찬|bitterly hateful/kind|He wrote a {} letter full of cruel words.
adversity|n|hard times|역경|hardship/good fortune|True friends help you in {}.
fallacy|n|a false idea|잘못된 생각|false belief/truth|It is a {} that bats are blind.
volition|n|your own choice|자유 의지|free will/|No one forced her; she left of her own {}.
amenity|n|something that makes a place pleasant|편의 시설|comfort/|The hotel’s best {} is a warm pool.
collusion|n|a secret plan to cheat|공모|secret deal/|The two shops were in {} to keep prices high.
ingrate|n|a person who is not thankful|배은망덕한 사람|thankless person/|The {} never said thanks for all our help.`],
["10학년",`ameliorate|v|to make better|개선하다|improve/worsen|New houses will {} life in the slum.
induce|v|to cause or persuade|유발하다, 설득하다|bring about/|Warm milk can {} sleep.
concoct|v|to mix or make up|(섞어) 만들다, 지어내다|make up/|He had to {} a story to explain the mess.
belie|v|to give a false idea of|거짓임을 보여 주다|hide the truth of/|Her smiles {} her sadness.
malign|v|to say bad, untrue things about|헐뜯다|speak ill of/praise|Do not {} a person who is not here.
rambunctious|a|wild and noisy|제멋대로 날뛰는|rowdy/quiet|The {} puppies knocked over the lamp.
illusory|a|not real|환상에 불과한|unreal/real|The water that he saw in the desert was {}.
onerous|a|heavy and hard to bear|부담스러운|burdensome/light|Caring for forty cows is an {} task.
culpable|a|deserving blame|과실이 있는|guilty/innocent|The driver was {}, because he was on his phone.
infatuated|a|foolishly in love|홀딱 반한|lovesick/|He was so {} with her that he could not eat.
mellifluous|a|sweet and smooth in sound|(소리가) 감미로운|honey-sweet/harsh|The singer’s {} voice put the baby to sleep.
halcyon|a|calm and happy|평온하고 행복한|golden/stormy|She often thinks of the {} days of her childhood.
vanguard|n|the front or leading group|선봉, 선구|front line/rear|The {} of the army reached the river first.
euphoria|n|a feeling of great happiness|큰 행복감|great joy/misery|There was {} in the city when the war ended.
obituary|n|a notice of a death|부고|death notice/|I read the {} of the famous actor in the paper.
aphorism|n|a short, wise saying|경구|wise saying/|“Less is more” is a famous {}.
heresy|n|a belief against the church|이단|false belief/|Long ago, people were burned for {}.
manifesto|n|a public statement of beliefs|선언문|public statement/|The party printed its {} before the vote.
homily|n|a talk about how to live right|설교|sermon/|The priest gave a {} on kindness.`],
["10학년",`eradicate|v|to remove completely|근절하다|wipe out/|Doctors hope to {} the disease for good.
abridge|v|to make shorter|요약하다|shorten/lengthen|They had to {} the long novel for children.
procrastinate|v|to put off doing something|미루다|put things off/|Do not {}; do your homework now.
ascribe|v|to say what the cause is|~의 탓으로 돌리다|credit/|I {} my success to hard work.
inveigh|v|to speak angrily against|통렬히 비난하다|rail/|Every Sunday he would {} against drinking.
quixotic|a|full of noble but silly dreams|공상적인|impractical/practical|His {} plan was to end all war by singing.
mandatory|a|required by law|의무적인|required/voluntary|It is {} to wear a seat belt.
sadistic|a|enjoying others’ pain|가학적인|cruel/kind|The {} guard laughed when the prisoners cried.
somnolent|a|sleepy|졸린|sleepy/wide-awake|After lunch the whole class was {}.
indigenous|a|native to a place|토착의|native/foreign|Kangaroos are {} to Australia.
cognizant|a|aware of|알고 있는|aware/unaware|Are you {} of the dangers of diving alone?
derivative|a|copied from others|독창적이지 않은|unoriginal/original|The song is {}; it sounds just like ten others.
visionary|n|a person with great ideas for the future|선견지명이 있는 사람|dreamer/|The {} dreamed of planes long before they were built.
juncture|n|a point in time|(중요한) 시점|point in time/|At this {}, we must choose war or peace.
aggregate|n|a total|합계|sum/|The {} of all the scores was three hundred.
conundrum|n|a hard puzzle|수수께끼|riddle/|How to feed the world is a {}.
harbinger|n|a sign that something is coming|조짐, 선구자|forerunner/|The robin is a {} of spring.
cataclysm|n|a sudden, violent disaster|대재앙|great disaster/|The volcano was a {} that changed the whole island.
predilection|n|a special liking|편애|preference/dislike|The cat has a {} for sleeping in boxes.
magnitude|n|great size or importance|규모, 중요성|size/|No one understood the {} of the disaster.`],
["10학년",`flout|v|to break a rule openly|(규칙을) 어기다, 업신여기다|openly disobey/obey|People who {} the no-parking sign will be fined.
incarcerate|v|to put in prison|투옥하다|jail/free|The judge will {} him for ten years.
beset|v|to trouble from all sides|괴롭히다|trouble/|Money problems {} the young couple.
materialize|v|to appear or become real|나타나다, 실현되다|appear/vanish|The promised money did not {}.
burgeon|v|to grow quickly|급성장하다|grow fast/shrink|Flowers {} in the warm spring rain.
omnivorous|a|eating both plants and meat|잡식성의|eating everything/|Bears are {}; they eat berries and fish.
temperate|a|not too hot or cold; moderate|온화한, 절제하는|mild/extreme|Korea lies in the {} zone.
intransigent|a|refusing to compromise|비타협적인|uncompromising/flexible|Both sides were {}, so the talks failed.
insatiable|a|never satisfied|만족할 줄 모르는|never satisfied/content|The boy has an {} hunger for books.
inalienable|a|impossible to take away|빼앗을 수 없는|untouchable/|Freedom is an {} right of every person.
consummate|a|perfect; highly skilled|완벽한|masterful/|She is a {} actress who can play any role.
indiscriminate|a|done without careful choice|무차별적인|random/selective|{} use of poison killed good insects too.
adjunct|n|something added that is less important|부속물|add-on/|The small shed is an {} to the main house.
rudiment|n|a basic first skill|기초|basic/|Holding the racket is the first {} of tennis.
odyssey|n|a long trip with adventures|긴 모험 여행|long adventure/|His {} around the world lasted ten years.
misnomer|n|a wrong name|잘못된 이름|wrong name/|“Starfish” is a {}, because it is not a fish.
vestige|n|a small bit that is left|흔적|trace/|Not a {} of the old city remains.
panacea|n|a cure for everything|만병통치약|cure-all/|Money is not a {} for every problem.
repertoire|n|all the pieces a performer knows|연주 곡목, 레퍼토리|collection of pieces/|The pianist has two hundred songs in her {}.
flotilla|n|a small group of ships|소함대|small fleet/|A {} of ten boats crossed the bay.`],
["10학년",`demoralize|v|to take away hope and courage|사기를 꺾다|dishearten/encourage|Losing ten games will {} any team.
adjudicate|v|to act as a judge|판결하다|judge/|A wise woman will {} the contest.
lacerate|v|to tear roughly|찢다, 상처 내다|tear/|The sharp rocks {} his bare feet.
berate|v|to scold for a long time|호되게 꾸짖다|scold/praise|The coach would {} the team after every loss.
abominate|v|to hate very much|몹시 싫어하다|loathe/love|I {} the smell of rotten eggs.
muster|v|to gather together|(병력·용기를) 모으다|gather/|I tried to {} the courage to speak.
desultory|a|jumping around with no plan|산만한|aimless/focused|We had a {} talk about this and that.
grandiloquent|a|using big, showy words|과장된 말투의|pompous/simple|His {} speech used ten long words where one would do.
diverse|a|of many different kinds|다양한|varied/alike|Our class is {}, with children from ten countries.
volatile|a|likely to change or explode suddenly|불안정한, 휘발성의|explosive/stable|The crowd was {} and could turn angry at any time.
illicit|a|against the law|불법의|illegal/legal|The police found {} drugs in the truck.
celestial|a|of the sky or heaven|하늘의|heavenly/earthly|The sun and moon are {} bodies.
scourge|n|something that causes great suffering|재앙|plague/blessing|War is a {} that has killed millions.
extrovert|n|an outgoing person|외향적인 사람|outgoing person/introvert|The {} talked to every guest at the party.
patina|n|a green or shiny layer from age|녹청, 고색|aged surface/|The bronze statue has a green {}.
penchant|n|a strong liking|애호|fondness/dislike|She has a {} for hats and buys one a week.
insurrection|n|an armed rising against rulers|폭동, 반란|uprising/|The {} began when hungry people attacked the palace.
vagary|n|a sudden, odd change|변덕|whim/|We could not plan because of the {} of the weather.
prerogative|n|a special right|특권|special right/|It is the boss’s {} to come in late.`],
["10학년",`reminisce|v|to talk about the past|추억에 잠기다|remember fondly/|Old friends love to {} about school days.
expedite|v|to make go faster|신속히 처리하다|speed up/delay|Pay more to {} the delivery of your package.
inure|v|to make used to something hard|(힘든 것에) 익숙하게 하다|toughen/|Years at sea {} sailors to cold and wet.
imbue|v|to fill with a feeling|(감정·사상을) 불어넣다|fill/|Good coaches {} players with team spirit.
augur|v|to be a sign of the future|전조가 되다|foretell/|Dark skies do not {} well for our picnic.
denigrate|v|to say that something is not good|깎아내리다|run down/praise|People who {} others are often jealous.
infamous|a|famous for something bad|악명 높은|notorious/|Jack the Ripper was an {} killer.
iniquitous|a|very wicked and unfair|부정한|wicked/just|Slavery was an {} system.
fortuitous|a|happening by lucky chance|우연한, 행운의|lucky/planned|It was a {} meeting; I had been looking for you.
spurious|a|false|거짓된|false/genuine|He gave a {} excuse about a sick uncle.
decrepit|a|old and broken down|노후한|worn-out/brand-new|The {} bus could hardly climb the hill.
amenable|a|willing to agree|말을 잘 듣는|agreeable/resistant|She is {} to change if you explain why.
curator|n|a person in charge of a museum|(박물관) 큐레이터|museum keeper/|The {} showed us the oldest painting in the museum.
resurgence|n|a coming back to life|부활|comeback/|There is a {} of interest in old board games.
largesse|n|generous giving|후한 선물|generosity/stinginess|Thanks to his {}, every child got a bike.
infirmity|n|weakness from age or illness|병약함|weakness/health|In spite of his {}, the old man walked each day.
animosity|n|strong dislike|적대감|hatred/friendship|There is no {} between us; we are just rivals.
stipend|n|regular pay|급료, 장학금|regular pay/|The student gets a monthly {} for her research.
aberration|n|something not normal|일탈, 이상|oddity/|Snow in July is an {}.
acrimony|n|bitter anger in words|악감정|bitterness/|The talks ended in {}, with both sides shouting.`],
["10학년",`cede|v|to give up land or rights|양도하다|hand over/keep|Mexico had to {} land to the United States.
mitigate|v|to make less severe|완화하다|lessen/worsen|Trees {} the heat of the city.
constrain|v|to hold back|제약하다|limit/free|Tight clothes {} a dancer.
beleaguer|v|to surround or trouble|포위하다, 괴롭히다|trouble/|Reporters {} the star wherever she goes.
dissipate|v|to scatter and disappear|흩어지다|fade away/gather|The fog will {} by noon.
extant|a|still existing|현존하는|surviving/lost|Only three {} copies of the book are left.
antiquated|a|too old to be useful|구식의|outdated/modern|They still use an {} phone with a handle.
baleful|a|threatening evil|악의에 찬|menacing/friendly|The wolf fixed its {} eyes on us.
circuitous|a|not straight; the long way|빙 돌아가는|roundabout/direct|We took a {} route to avoid the traffic.
profane|a|not respecting holy things|불경스러운|disrespectful/holy|He was sent out of church for {} language.
august|a|grand and respected|위엄 있는|majestic/lowly|The boy felt small before the {} judges.
catharsis|n|a release of strong feeling|카타르시스, 감정의 정화|emotional release/|A good cry can be a {}.
gourmet|n|a person who knows good food|미식가|food expert/|The {} could name every spice in the soup.
epitaph|n|words on a grave|묘비명|grave writing/|The {} on his stone reads, “He loved dogs.”
posterity|n|all people of the future|후세|future people/ancestors|We must save the forests for {}.
dearth|n|a lack|부족|scarcity/plenty|There was a {} of food after the bad harvest.
pretext|n|a false reason|핑계|excuse/|He left the party on the {} of a headache.
factotum|n|a person who does all kinds of work|잡역부|handyman/|He is the hotel’s {}: cook, driver, and painter.
constituent|n|a part, or a voter|구성 요소, 유권자|part/whole|Flour is the main {} of bread.`],
["10학년",`attest|v|to show or say that it is true|증명하다|bear witness/deny|I can {} that he was at home all night.
condone|v|to accept something wrong|묵인하다|overlook/condemn|We do not {} cheating for any reason.
allocate|v|to set aside for a purpose|할당하다|assign/|We must {} money for food and rent.
disgruntle|v|to make displeased|불만을 품게 하다|displease/satisfy|Long hours and low pay {} the workers.
exacerbate|v|to make worse|악화시키다|worsen/ease|Scratching will {} the itch.
hypothetical|a|supposed, not real|가상의|imagined/actual|Here is a {} question: what if you could fly?
homogeneous|a|all of the same kind|동질의|uniform/mixed|The village was {}; everyone had the same name and job.
acoustic|a|of sound|음향의|of sound/|The hall has perfect {} design, so you hear every note.
cautionary|a|giving a warning|경고하는|warning/|He told us a {} tale about a boy who cried wolf.
expendable|a|able to be given up|없어도 되는|not essential/indispensable|The king treated his soldiers as {}.
incoherent|a|not clear or making no sense|횡설수설하는|making no sense/clear|He had a fever, and his words were {}.
adamant|a|refusing to change your mind|단호한|unbending/flexible|Dad was {} that we go to bed at nine.
servitude|n|the state of being a slave|노예 상태|slavery/freedom|He lived in {} until he bought his freedom.
assemblage|n|a group gathered together|모임, 집합|gathering/|A strange {} of old toys sat on the shelf.
annals|n|a record of events by year|연대기|yearly records/|It was the coldest winter in the {} of the town.
asperity|n|harshness in manner|(말투의) 신랄함|harshness/gentleness|She answered with {}, for she was very angry.
confidant|n|a friend you tell secrets to|막역한 친구|trusted friend/|She tells everything to her sister, her {}.
neophyte|n|a beginner|초보자|newcomer/expert|As a {} on skis, he fell every minute.
zephyr|n|a soft, gentle wind|산들바람|gentle breeze/gale|A {} moved the curtains.
rancor|n|bitter, lasting hate|원한|bitterness/goodwill|The brothers spoke with {} after the quarrel.`],
["10학년",`accost|v|to go up to and speak to boldly|(불쑥) 다가가 말을 걸다|approach boldly/|A stranger came to {} me in the street.
sabotage|v|to damage on purpose|고의로 파괴하다|wreck on purpose/|Spies tried to {} the enemy’s trains.
foment|v|to stir up trouble|(폭동을) 조장하다|stir up/calm|He was jailed for trying to {} a revolt.
cavil|v|to complain about tiny things|트집 잡다|nitpick/|Do not {} over one missing comma.
perpetrate|v|to do something bad|(범죄를) 저지르다|commit/|Who would {} such a terrible crime?
minuscule|a|extremely small|극히 작은|microscopic/gigantic|The print was so {} that I needed a glass.
palatable|a|pleasant to taste|맛있는|tasty/disgusting|A little honey made the medicine {}.
olfactory|a|of the sense of smell|후각의|of smell/|A dog’s {} sense is much better than ours.
gossamer|a|very light and thin|아주 얇은|light as air/thick|The fairy had {} wings.
rampant|a|spreading without control|걷잡을 수 없는|out of control/controlled|Weeds were {} in the empty garden.
stalwart|a|strong, loyal, and brave|충실한, 건장한|loyal/disloyal|He is a {} supporter of our team.
prohibitive|a|too high to be paid|(값이) 엄두도 못 낼|too costly/affordable|The price of the house was {}, so we rented.
gamut|n|the whole range|전 범위|full range/|Her feelings ran the {} from joy to rage.
promontory|n|high land sticking out into the sea|곶|headland/|A lighthouse stands on the {}.
carnage|n|the killing of many people|대학살|bloodshed/|The {} of the battle left thousands dead.
compunction|n|a feeling of guilt|죄책감|guilt/|The thief took the old man’s money without {}.
gibe|n|an insulting joke|조롱|mean joke/compliment|She laughed at the {} about her shoes, but it hurt.
disarray|n|a state of disorder|혼란|disorder/order|The thieves left the room in {}.
accolade|n|an award or praise|칭찬, 상|honor/|The Nobel Prize is the highest {} for a writer.
centennial|n|a hundredth birthday|100주년|hundredth anniversary/|The town, built in 1927, will mark its {} this year.`],
["10학년",`juxtapose|v|to put side by side|나란히 놓다|place side by side/|If you {} the two photos, you will see the change.
intercede|v|to ask for mercy for another|중재하다, 탄원하다|plead for another/|I will {} with the teacher for you.
winnow|v|to sort the good from the bad|가려내다|sift/|The judges must {} a hundred singers down to ten.
permeate|v|to spread through|스며들다|spread through/|Water will {} the sand.
inter|v|to bury|매장하다|bury/dig up|They will {} the queen next to her husband.
rapt|a|completely interested|넋을 잃은|spellbound/bored|The children listened in {} silence to the story.
ebullient|a|bubbling with joy|패기 넘치는|bubbly/gloomy|The {} bride could not stop laughing.
picayune|a|very small and not important|보잘것없는|petty/weighty|Why fight over such a {} sum as two cents?
innocuous|a|not harmful|무해한|harmless/harmful|The spider looks scary, but it is {}.
implacable|a|impossible to calm|달랠 수 없는|unforgiving/|The {} enemy would not accept peace.
auspicious|a|promising success|길조의|promising/|A sunny morning was an {} start to the trip.
diabolical|a|very evil, like a devil|악마 같은|devilish/angelic|The villain had a {} plan to poison the city.
pandemonium|n|wild noise and disorder|대혼란|chaos/calm|{} broke out when a snake got into the classroom.
euphemism|n|a nice word for something bad|완곡어|polite word/|“Passed away” is a {} for “died.”
hyperbole|n|a big exaggeration|과장법|overstatement/understatement|“I could eat a horse” is a {}.
recompense|n|payment for loss or work|보상|payment/|He got a new bike as {} for the one they broke.
indignity|n|an act that takes away pride|수모|humiliation/honor|He suffered the {} of being laughed at.
sibling|n|a brother or sister|형제자매|brother or sister/|I have one {}, a younger brother.
clique|n|a small group that shuts others out|패거리|closed group/|The {} at the lunch table would not let her sit.
tutelage|n|teaching by one person|지도|teaching/|Under the {} of a master, he learned to paint.`],
["10학년",`resuscitate|v|to bring back to life|소생시키다|revive/|The lifeguard tried to {} the drowned boy.
engender|v|to cause|(감정을) 낳다|cause/|Kind words {} good feelings.
galvanize|v|to shock into action|자극하여 행동하게 하다|spur/|The speech will {} people to help.
pillory|v|to attack in public|공개적으로 비난하다|shame in public/|The papers began to {} the minister for his lies.
refurbish|v|to make fresh and clean again|새로 꾸미다|redecorate/|They will {} the hotel with new paint and beds.
titanic|a|having great size and power|거대한|gigantic/tiny|The two giants had a {} battle.
conversant|a|knowing well|정통한|familiar/|He is {} with the laws of many countries.
optimum|a|best|최적의|best/worst|The {} time to plant roses is early spring.
premeditated|a|planned before|미리 계획된|planned/spontaneous|The crime was {}; he bought the rope a week before.
scurrilous|a|full of nasty lies|중상모략하는|slanderous/|The paper printed a {} story about the actress.
banal|a|boring and not new|진부한|commonplace/fresh|The love song had {} words about roses and moonlight.
subservient|a|too willing to obey|굴종하는|overly obedient/bossy|The {} clerk never said no to his boss.
matriarchy|n|a society ruled by women|모계 사회|rule by women/|Elephants live in a {} led by the oldest female.
pantheon|n|all the gods of a people|(모든) 신, 만신전|all the gods/|Zeus ruled the Greek {} of gods.
stigma|n|a mark of shame|오명, 낙인|mark of shame/mark of honor|There should be no {} in being poor.
galaxy|n|a huge group of stars|은하|star system/|Our {} is called the Milky Way.
smattering|n|a little knowledge|겉핥기 지식|little bit/|I know only a {} of Chinese, about ten words.
bastion|n|a strong defender or fort|보루|stronghold/|The castle was the last {} of the king’s army.
countenance|n|a person’s face|얼굴, 표정|face/|His sad {} told us the bad news.
exodus|n|a leaving by many people|대탈출|mass leaving/arrival|There is an {} from the city every summer.`],
["10학년",`discriminate|v|to treat unfairly because of a difference|차별하다|treat unfairly/|It is wrong to {} against people because of race.
liquidate|v|to sell off or pay off|청산하다|close and sell off/|The bank will {} the failed company.
ruminate|v|to think over and over|곰곰이 생각하다|ponder/|I need time to {} on your question.
secrete|v|to produce a liquid, or to hide|분비하다, 숨기다|give off/|Our mouths {} a liquid that helps us eat.
ingratiate|v|to try to win favor|환심을 사다|win favor/|He brought gifts to {} himself with the boss.
necessitate|v|to cause a need for|필요하게 하다|require/|The broken bridge will {} a longer trip.
inconsequential|a|not important|하찮은|unimportant/important|Do not worry about such an {} mistake.
agrarian|a|of farms and land|농업의|of farming/industrial|In an {} society, most people grow food.
partisan|a|strongly on one side|편파적인|one-sided/neutral|The {} crowd cheered only for the home team.
gratuitous|a|not needed|불필요한|uncalled-for/necessary|The film had too much {} fighting.
nonpareil|a|having no equal|비할 데 없는|unequaled/|He was a {} chess player whom no one could match.
ignominious|a|causing shame|수치스러운|disgraceful/glorious|The champion suffered an {} defeat in ten seconds.
luminary|n|a famous person in a field|(분야의) 권위자|star/|Every {} of science came to the meeting.
equilibrium|n|a state of balance|평형|balance/imbalance|The tightrope walker almost lost his {}.
buffoon|n|a person who acts silly|어릿광대|clown/|The {} put a pie on his own head.
precedent|n|an earlier example to follow|전례|earlier example/|If we let him leave early, it will set a {} for others.
charisma|n|a power to attract people|카리스마|magnetic charm/|The leader had such {} that crowds followed him.
maelstrom|n|a strong whirlpool|큰 소용돌이|whirlpool/|The little boat was pulled down by the {}.
auspices|n|support from a group|후원|sponsorship/|The concert was held under the {} of the city.
predecessor|n|one who came before|전임자|one before/successor|The new principal is kinder than her {}.`],
["10학년",`mesmerize|v|to hold as if by magic|넋을 빼놓다|hypnotize/bore|The dancing flames {} me.
castigate|v|to criticize severely|혹평하다|punish with words/praise|The papers {} the player for cheating.
instigate|v|to start trouble|선동하다|stir up/prevent|Who tried to {} the fight?
circumvent|v|to get around|우회하다|get around/|He tried to {} the rule with a clever trick.
proliferate|v|to grow quickly in number|급증하다|multiply/decrease|Rabbits {} when there is plenty of food.
fatuous|a|silly and stupid|얼빠진|foolish/wise|He made a {} remark about the moon being cheese.
credulous|a|too ready to believe|잘 속는|easily fooled/suspicious|The {} boy paid ten dollars for a magic bean.
churlish|a|rude and bad-tempered|무례한|rude/polite|It would be {} to refuse her kind gift.
evanescent|a|quickly fading away|덧없이 사라지는|vanishing/lasting|The rainbow was {} and gone in a minute.
emaciated|a|very thin from hunger|수척한|skin-and-bones/well-fed|The {} dog had not eaten for weeks.
inexorable|a|impossible to stop|멈출 수 없는|unstoppable/|No one can stop the {} march of time.
poignant|a|causing deep sadness|가슴 아픈|touching/|The {} story of the lost dog made us cry.
affinity|n|a natural liking or closeness|친밀감|natural liking/|She has an {} for animals, and they love her.
cohort|n|a group or a companion|집단, 동료|companion/|The thief and his {} were caught together.
certitude|n|complete sureness|확신|sureness/doubt|He spoke with {}, as if he could not be wrong.
axiom|n|a statement accepted as true|공리, 자명한 이치|accepted truth/|It is an {} that the whole is greater than a part.
enormity|n|great evil or size|극악함, 엄청남|hugeness/|He slowly understood the {} of his crime.
hybrid|n|a mix of two kinds|잡종, 혼성체|mixed breed/purebred|A mule is a {} of a horse and a donkey.
avarice|n|great greed for money|탐욕|greed/generosity|The miser’s {} made him hide his gold.
incumbent|n|a person now holding an office|현직자|current officeholder/|The {} won again and kept her seat.`],
["10학년",`undermine|v|to weaken slowly|약화시키다|weaken/support|Lies will {} our trust in you.
importune|v|to ask again and again|성가시게 조르다|beg repeatedly/|Beggars {} the tourists for coins.
bilk|v|to cheat out of money|사기 쳐 빼앗다|swindle/|The false banker was able to {} them of their savings.
gird|v|to put a belt around; to get ready|(띠로) 두르다, 대비하다|encircle/|The knight must {} himself with a sword.
proselytize|v|to try to change others’ religion|개종시키려 하다|convert/|They travel far to {} and build churches.
grandiose|a|too big and showy|(계획이) 거창한|overblown/modest|He had a {} plan to build a tower to the moon.
laudatory|a|full of praise|칭찬하는|praising/critical|The book got {} reviews from every paper.
plebeian|a|of the common people|평민의|common/noble|The duke would not eat {} food such as beans.
colloquial|a|used in everyday talk|구어체의|informal/formal|“Gonna” is a {} form of “going to.”
singular|a|very unusual; only one|독특한, 단 하나의|remarkable/ordinary|She had the {} honor of dancing with the king.
chary|a|careful and not trusting|조심스러운|cautious/trusting|I am {} of lending money to strangers.
intractable|a|hard to control or solve|다루기 힘든|unmanageable/easygoing|The {} mule would not move.
panache|n|stylish confidence|멋, 당당함|style/|The actor bowed with {} and threw his hat.
cessation|n|a stopping|중지|stopping/|Both armies agreed to a {} of fighting.
temerity|n|foolish boldness|만용|rashness/caution|He had the {} to call the king a fool.
decorum|n|proper behavior|예의 바름|good manners/rudeness|Guests must act with {} at the palace.
enclave|n|a small area inside another|소수 민족 거주지|area within an area/|Chinatown is an {} in the middle of the city.
stalemate|n|a position where no one can win|교착 상태|deadlock/|After ten hours the chess game ended in a {}.
magnate|n|a rich, powerful person in business|(업계의) 거물|business leader/|The steel {} built a castle for his wife.
stereotype|n|a fixed, unfair idea of a group|고정관념|fixed idea/|It is a {} that all tall people play basketball.`],
["10학년",`incur|v|to bring on yourself|(빚·화를) 초래하다|bring on/|If you are late, you will {} a fine.
differentiate|v|to tell one thing from another|구별하다|tell apart/|Can you {} between a crocodile and an alligator?
disparage|v|to speak of as worthless|폄하하다|belittle/praise|Do not {} his cooking; he tried hard.
disburse|v|to pay out money|지불하다|pay out/collect|The fund will {} money to flood victims.
implement|v|to put into action|시행하다|carry out/|The city will {} the new plan in May.
diminutive|a|very small|아주 작은|tiny/huge|The {} jockey weighs only forty kilos.
doleful|a|very sad|슬픈|sorrowful/cheerful|The dog looked up with {} eyes.
ineffable|a|too great for words|말로 표현할 수 없는|beyond words/|The view filled us with {} joy.
unremitting|a|never stopping|끊임없는|nonstop/|The {} rain fell for forty days.
esoteric|a|understood by only a few|소수만 이해하는|hard to understand/well-known|He studies the {} language of ancient priests.
scathing|a|very harsh in criticism|신랄한|bitterly harsh/gentle|The critic wrote a {} review of the boring play.
garish|a|too bright and ugly|(색이) 야한|gaudy/tasteful|His {} tie was orange, pink, and green.
bane|n|a cause of great trouble|골칫거리|curse/blessing|Mosquitoes are the {} of summer.
qualm|n|a feeling of doubt or worry|거리낌|doubt/|He had no {} about telling the truth.
aftermath|n|the results of something bad|여파|after-effects/|In the {} of the storm, no one had power.
repast|n|a meal|식사|meal/|We enjoyed a fine {} of fish and bread.
espionage|n|spying|간첩 행위|spying/|The man was jailed for {} after he sold army secrets.
altercation|n|a noisy argument|언쟁|loud quarrel/|The {} between the two drivers stopped traffic.
reparation|n|payment for harm done|배상|payback/|The losing country had to pay {} for the war.
jurisdiction|n|the area where power is held|관할권|legal power/|This town is outside the sheriff’s {}.`],
["10학년",`transpire|v|to happen or become known|일어나다|happen/|No one knows what will {} tomorrow.
adulate|v|to admire too much|지나치게 추켜세우다|idolize/scorn|Teenagers {} the pop star.
endow|v|to give money or talent to|기부하다, 부여하다|give to/|A rich man will {} the college with a new library.
curtail|v|to cut short|줄이다|cut short/lengthen|Rain forced us to {} our walk.
bemuse|v|to confuse or puzzle|멍하게 하다|puzzle/|His odd answer seemed to {} the teacher.
adjacent|a|next to|인접한|neighboring/distant|The bank is {} to the post office.
assiduous|a|working hard and steadily|근면한|hardworking/lazy|After {} practice, she could play the piece perfectly.
remiss|a|careless about duty|태만한|neglectful/careful|I would be {} if I did not thank you all.
culinary|a|of cooking|요리의|of cooking/|She went to France to learn {} skills.
perverse|a|stubbornly doing the wrong thing|삐딱한, 심술궂은|contrary/|He takes {} pleasure in making people wait.
manifold|a|many and of different kinds|다양한|many and varied/|Her {} duties include cooking, driving, and teaching.
defunct|a|no longer existing|사라진, 없어진|dead/alive|The {} airline stopped flying in 1990.
aura|n|a feeling around a person or place|기운, 분위기|air/|The old castle has an {} of mystery.
pleasantry|n|a polite, friendly remark|의례적인 인사말|polite remark/insult|We exchanged a {} about the weather.
entrepreneur|n|a person who starts a business|기업가|business starter/|The young {} opened five shops in a year.
rendition|n|a performance or version|연주, 해석|performance/|She sang a lovely {} of the old song.
hierarchy|n|a system of ranks|위계, 계급제|ranking system/|In the army {}, a general is above a captain.
mien|n|a person’s look and manner|풍채, 태도|bearing/|The general had a proud {}.
plethora|n|too much or too many|과다|overabundance/lack|There is a {} of TV channels, and I watch only two.`],
["11학년",`mortify|v|to embarrass very much|굴욕감을 주다|humiliate/|It would {} me to forget my lines on stage.
debase|v|to lower in value|가치를 떨어뜨리다|degrade/improve|Cheating will {} the honor of the prize.
enamor|v|to fill with love|매혹하다|charm/disgust|Her kindness began to {} the whole village.
exude|v|to give off|풍기다|radiate/|Winners {} confidence.
repulse|v|to drive back or disgust|격퇴하다, 역겹게 하다|drive back/attract|The soldiers were able to {} the attack.
ramshackle|a|about to fall down|금방 무너질 듯한|tumbledown/sturdy|They lived in a {} hut with holes in the roof.
inordinate|a|far too much|과도한|excessive/moderate|He spends an {} amount of time on his hair.
penitent|a|sorry for doing wrong|뉘우치는|sorry/unashamed|The {} boy brought flowers and said he was wrong.
unilateral|a|done by only one side|일방적인|one-sided/mutual|One country made a {} decision to leave the group.
seismic|a|of earthquakes|지진의|of earthquakes/|{} waves shook the city.
bellicose|a|eager to fight|호전적인|warlike/peaceful|The {} leader threatened to attack his neighbors.
phlegmatic|a|slow to get excited|냉정한, 침착한|unemotional/excitable|The {} man only yawned when he won the prize.
equestrian|a|of horse riding|승마의|of horse riding/|She won a medal in an {} event on her horse.
epigram|n|a short, clever saying|경구|witty saying/|His {} about love made everyone laugh.
altruism|n|caring for others before yourself|이타주의|unselfishness/selfishness|Giving her kidney to a stranger was pure {}.
composure|n|calmness of mind|평정|self-control/panic|She kept her {} when the lights went out.
soliloquy|n|a speech an actor makes alone|독백|speech to oneself/|Hamlet’s most famous {} begins when he is alone on stage.
gargoyle|n|an ugly stone figure on a roof|(지붕의) 괴물 석상|stone monster/|Rain poured out of the mouth of the stone {}.
idiosyncrasy|n|an odd personal habit|특이한 버릇|odd habit/|Counting stairs is an {} of mine.
etymology|n|the history of a word|어원|word history/|The {} of “robot” goes back to a Czech word for work.`],
["11학년",`maraud|v|to roam and steal|약탈하러 다니다|raid/|Pirates used to {} along this coast.
prevail|v|to win in the end|이기다, 우세하다|win out/lose|We believe that justice will {}.
redress|v|to set right a wrong|바로잡다, 시정하다|set right/|The court can {} the harm done to you.
entice|v|to tempt with something nice|유혹하다|tempt/repel|The smell of cookies will {} the children inside.
inculcate|v|to teach by repeating|(반복하여) 심어 주다|drill in/|Parents {} good habits in their children.
inestimable|a|too great to measure|헤아릴 수 없는|priceless/worthless|Her help has been of {} value.
graphic|a|described in clear detail|생생한|vivid/vague|He gave a {} account of the accident, with every wound.
incensed|a|extremely angry|격분한|furious/pleased|She was {} when he tore her painting.
succulent|a|full of juice|즙이 많은|juicy/dry|We ate {} peaches, and juice ran down our chins.
opulent|a|rich and luxurious|호화로운|luxurious/poor|The {} palace had floors of gold.
convivial|a|fond of good company; jolly|유쾌한, 명랑한|jolly/unsociable|It was a {} dinner with songs and laughter.
perfunctory|a|done without care, as a duty|형식적인|careless/careful|He gave a {} nod and went back to his phone.
privation|n|lack of basic needs|궁핍|hardship/comfort|The winter was one of {}, with no heat or food.
mausoleum|n|a large tomb|웅장한 무덤|grand tomb/|The Taj Mahal is a {} built for a queen.
domicile|n|a home|거주지|residence/|Write the address of your {} on this line.
propensity|n|a natural tendency|경향, 성향|tendency/|He has a {} to talk too much.
animadversion|n|harsh criticism|비난, 혹평|sharp criticism/praise|The play met with {} from every critic.
canon|n|a list of accepted great works|(인정받는) 정전, 규범|accepted list/|Shakespeare is at the heart of the English {}.
reverie|n|a daydream|몽상|daydream/|The bell woke her from her {}.
revelation|n|a surprising fact made known|폭로, 뜻밖의 사실|disclosure/secret|The {} that he was a prince shocked her.`],
["11학년",`consolidate|v|to join into one|통합하다|merge/divide|The two small schools will {} into one.
presage|v|to be a warning of|전조가 되다|foretell/|Red skies in the morning {} a storm.
putrefy|v|to rot and smell bad|부패하다|rot/stay fresh|Meat will {} in the hot sun.
proscribe|v|to forbid by law|금지하다|ban/allow|The laws of the town {} the sale of fireworks.
gesticulate|v|to make signs with the hands|손짓 몸짓을 하다|wave the hands/|Lost in Italy, he had to {} to ask the way.
histrionic|a|too dramatic|연극 같은, 과장된|overacted/natural|She gave a {} scream at the tiny mouse.
choleric|a|easily made angry|화를 잘 내는|bad-tempered/calm|The {} chef throws pans when he is angry.
multifarious|a|of many kinds|다방면의|varied/|His {} hobbies include chess, cooking, and sailing.
betrothed|a|promised in marriage|약혼한|engaged/|The prince was {} to a girl he had never met.
circumspect|a|careful to think of risks|신중한|cautious/reckless|Be {} about what you say to reporters.
bereft|a|having lost something dear|(소중한 것을) 잃은|robbed/|After her son left, she felt {} of all joy.
nascent|a|just being born|발생기의|newborn/mature|The {} company has only two workers.
behemoth|n|something huge|거대한 것|giant/dwarf|The truck was a {} with eighteen wheels.
abeyance|n|a state of being on hold|중지, 보류|temporary stop/|The plan is in {} until we find the money.
surfeit|n|too much|과다|excess/lack|A {} of cake gave him a stomachache.
vicissitude|n|a change in fortune|흥망성쇠|up or down/|Through every {} of life, they stayed together.
probity|n|complete honesty|정직성|honesty/dishonesty|A judge must be a person of {}.
emissary|n|a person sent with a message|사절, 특사|messenger/|The king sent an {} to ask for peace.
triumvirate|n|rule by three people|삼두 정치|rule by three/|Caesar and two others ruled Rome as a {}.
fauna|n|the animals of a place|(한 지역의) 동물군|animal life/|The {} of Australia includes kangaroos and koalas.`],
["11학년",`portend|v|to be a sign of something bad|(불길한) 전조가 되다|warn of/|Howling dogs are said to {} a death.
extrapolate|v|to guess from known facts|추정하다|project/|We can {} next year’s sales from this year’s.
buttress|v|to support or strengthen|지지하다, 떠받치다|prop up/weaken|He used facts to {} his argument.
comport|v|to behave in a certain way|처신하다|behave/|{} yourself like a lady at the ball.
defoliate|v|to strip the leaves from|잎을 떨어뜨리다|strip of leaves/|Caterpillars can {} a whole tree in a week.
zealous|a|very eager for a cause|열성적인|passionate/indifferent|The {} helper knocked on every door in town.
incognito|a|with identity hidden|신분을 숨기고|in disguise/|The princess went {} to the market in a maid’s dress.
frenetic|a|wildly busy and excited|광적인, 정신없는|frenzied/calm|The {} dance got faster and faster.
stoic|a|showing no pain or feeling|(고통을) 묵묵히 참는|uncomplaining/|He was {} and did not cry when the doctor set his leg.
inveterate|a|fixed in a habit|상습적인|habitual/|He is an {} liar who cannot tell the truth.
stellar|a|of stars; outstanding|별의, 뛰어난|outstanding/awful|She gave a {} performance and won the prize.
virulent|a|very poisonous or hateful|악성의, 맹독의|poisonous/harmless|The {} disease killed in two days.
hapless|a|unlucky|불운한|unlucky/lucky|The {} tourist lost his bag, his map, and his shoes.
stance|n|a way of standing or thinking|자세, 입장|position/|What is your {} on school uniforms?
repercussion|n|a later effect|(간접적) 영향|consequence/cause|Every {} of the war was felt for fifty years.
upheaval|n|a great, violent change|격변|great change/stability|The war brought {} to every family.
bauble|n|a cheap, shiny thing|싸구려 장신구|cheap trinket/treasure|He won a glass {} at the fair.
increment|n|a small added amount|(정기적) 증가|increase/decrease|His pay goes up by a small {} each year.
sobriquet|n|a nickname|별명|nickname/|Babe Ruth had the {} “The Sultan of Swat.”
facade|n|the front of a building|(건물의) 정면|front/back|The {} of the palace is covered in marble.`],
["11학년",`besmirch|v|to make dirty|(명예를) 더럽히다|stain/clean|Lies can {} a good man’s name.
impugn|v|to question the truth of|의문을 제기하다|call into question/|Do not {} my honesty without proof.
promulgate|v|to make known to all|공표하다|announce widely/|The king will {} the new law across the land.
usurp|v|to take power wrongly|(왕위를) 빼앗다|seize wrongly/|The evil uncle tried to {} the throne.
careen|v|to lurch while moving fast|위태롭게 질주하다|swerve/|We saw the truck {} down the icy hill.
pejorative|a|having a bad meaning|경멸적인|insulting/complimentary|“Skinny” is more {} than “slim.”
ambidextrous|a|able to use both hands well|양손잡이의|two-handed/|The {} boy writes with either hand.
commodious|a|having plenty of room|널찍한|roomy/cramped|The {} house has space for twelve guests.
vibrant|a|full of life and color|활기찬, 선명한|lively/dull|The market was {} with music and bright cloth.
patrician|a|of noble birth|귀족의|noble/common|Her {} manners showed that she came from an old family.
extemporaneous|a|done without preparation|즉석의|off-the-cuff/prepared|She gave an {} talk without any notes.
impecunious|a|having little or no money|무일푼의|penniless/wealthy|The {} student could not pay for his coffee.
antipathy|n|a strong dislike|반감|dislike/liking|I have an {} to loud people.
renegade|n|a person who leaves his side|변절자|traitor/loyalist|The {} left our army and joined the enemy.
oligarchy|n|rule by a few people|과두제|rule by a few/|The city was an {} ruled by five rich families.
philistine|n|a person who dislikes art|교양 없는 사람|uncultured person/|Only a {} would use a painting as a tablecloth.
icon|n|a picture or a famous symbol|우상, 아이콘|symbol/|The Statue of Liberty is an {} of America.
tundra|n|a cold, treeless plain|툰드라|frozen plain/|No trees grow on the frozen {}.
libation|n|a drink poured out for a god|(신에게 바치는) 술|drink offering/|The priest poured a {} of wine on the ground.
cuisine|n|a style of cooking|요리법|style of cooking/|Italian {} is known for pasta.`],
["11학년",`sully|v|to make dirty; to spoil|더럽히다|soil/purify|Do not {} your family’s good name.
inveigle|v|to win over by tricks|꾀다|trick into/|He tried to {} me into paying for his lunch.
espouse|v|to support an idea|(주의를) 지지하다|support/oppose|They {} the belief that all people are equal.
impute|v|to say someone is to blame for|(책임을) 돌리다|lay the blame/|Do not {} bad motives to someone you do not know.
oust|v|to force out|쫓아내다|throw out/|The people voted to {} the dishonest mayor.
craven|a|cowardly|비겁한|cowardly/brave|The {} soldier ran away and left his friends.
repugnant|a|causing disgust|혐오스러운|disgusting/attractive|The idea of eating worms is {} to me.
eclectic|a|taken from many sources|다방면에 걸친|varied/|Her {} music list goes from opera to rap.
pendulous|a|hanging down loosely|축 늘어진|drooping/|The old hound has {} ears that touch the ground.
moot|a|open to argument; not important now|논쟁의 여지가 있는|debatable/settled|Whether he could have won is a {} question now.
intrinsic|a|belonging naturally|본질적인|essential/external|Paper money has no {} value; it is only paper.
tantamount|a|equal in effect|~와 마찬가지인|equal/|His silence was {} to saying yes.
effrontery|n|shameless boldness|뻔뻔함|nerve/shyness|He had the {} to ask for money after he broke my car.
environs|n|the area around a place|주변 지역|surroundings/|We toured Rome and its {}.
retribution|n|deserved punishment|응징|punishment/forgiveness|The villain feared {} for his crimes.
conclave|n|a secret meeting|비밀회의|private meeting/|The leaders met in a {} behind closed doors.
oxymoron|n|two opposite words together|모순 어법|contradiction in terms/|“Jumbo shrimp” is an {}.
depredation|n|an act of robbing and destroying|약탈|plundering/|The farms suffered from each {} by the bandits.
blasphemy|n|disrespect for God|신성 모독|disrespect to God/reverence|In those days a man could die for {}.
regimen|n|a plan of diet and exercise|식이 요법, 섭생|health plan/|Her daily {} is a run, a salad, and early sleep.`],
["11학년",`demur|v|to object mildly|이의를 제기하다|object/agree|If you ask me to sing, I will {}, for I am shy.
negate|v|to make useless; to deny|무효화하다|cancel out/confirm|One lie can {} a hundred truths.
pillage|v|to rob in war|약탈하다|loot/|The Vikings came to {} the village.
deride|v|to laugh at cruelly|조롱하다|mock/praise|Critics used to {} his paintings, but now they love them.
aggrieve|v|to cause sorrow or unfairness|고통을 주다|wrong/|Your unkind words {} me deeply.
unsavory|a|unpleasant or not honest|불미스러운|nasty/respectable|He spends his time with {} people such as thieves.
deleterious|a|harmful|해로운|harmful/beneficial|Smoking has a {} effect on the lungs.
heinous|a|extremely wicked|극악무도한|monstrous/noble|Poisoning the well was a {} crime.
perspicacious|a|quick to see and understand|통찰력 있는|sharp/dull|The {} teacher knew at once who had done it.
genteel|a|polite and well-bred|고상한|refined/vulgar|The {} lady never raised her voice.
ludicrous|a|so silly that you laugh|우스꽝스러운|ridiculous/sensible|The elephant in a tutu was a {} sight.
commensurate|a|equal in size or amount|상응하는|matching/|Your pay will be {} with your experience.
regime|n|a system of rule|정권|government/|Under the old {}, no one could speak freely.
genesis|n|the beginning of something|기원|origin/end|The {} of the idea was a dream he had.
requiem|n|music for the dead|진혼곡|funeral music/|The choir sang a {} for the dead king.
opprobrium|n|public shame and blame|오명, 비난|public disgrace/honor|The traitor faced the {} of the whole nation.
attrition|n|a slow wearing down|마모, 소모|wearing down/|It was a war of {}, and each side lost men every day.
archipelago|n|a group of islands|군도|island group/|The Philippines is an {} of over seven thousand islands.
moratorium|n|an official stop for a time|(활동) 중단|temporary ban/|There is a {} on whale hunting for ten years.
mogul|n|a powerful person|거물|big shot/|The movie {} owns three studios.`],
["11학년",`indoctrinate|v|to teach to accept without question|(사상을) 주입하다|brainwash/|The dictator used schools to {} children.
sequester|v|to keep apart from others|격리하다|isolate/|The judge will {} the jury in a hotel.
impinge|v|to have a bad effect on|침해하다|intrude/|Your loud music must not {} on my sleep.
disconcert|v|to make uneasy or confused|당황하게 하다|unsettle/reassure|His long stare began to {} her.
upbraid|v|to scold|호되게 나무라다|scold/praise|Mother will {} us for tracking mud inside.
queasy|a|feeling sick to the stomach|메스꺼운|sick to the stomach/|The rocking boat made me {}.
expedient|a|useful right now, if not quite right|편의주의적인|convenient/|It was {} to lie, but it was not honest.
imperturbable|a|never upset|침착한|unshakable/excitable|The {} butler did not blink when the roof fell in.
stentorian|a|very loud|(목소리가) 우렁찬|booming/quiet|The general’s {} voice carried across the field.
sensuous|a|pleasing to the senses|감각적인|pleasing to the senses/|She loves the {} feel of silk on her skin.
duplicitous|a|two-faced|표리부동한|two-faced/honest|The {} spy worked for both sides.
itinerant|a|traveling from place to place|떠돌아다니는|traveling/settled|An {} worker follows the harvest from farm to farm.
impropriety|n|bad or wrong behavior|부적절한 행동|improper act/decency|Wearing pajamas to a wedding is an {}.
pedagogue|n|a teacher, often a strict one|(엄격한) 교사|schoolteacher/pupil|The old {} made us copy each rule a hundred times.
throes|n|a hard, painful struggle|극심한 고통, 진통|violent struggle/|The country was in the {} of war.
criterion|n|a standard for judging|기준|standard/|Taste is the only {} for the best cake.
epiphany|n|a sudden understanding|깨달음, 통찰|sudden insight/|In a sudden {}, she saw how to solve the puzzle.
thrall|n|the state of being held by a power|속박|bondage/freedom|The villagers were in {} to the evil wizard.
terminus|n|the end of a bus or train line|종점|last stop/starting point|Everyone must get off at the {}.`],
["11학년",`munificent|a|very generous|아낌없이 주는|generous/stingy|A {} gift of a million dollars built the hospital.
sacrosanct|a|too holy to be changed|신성불가침의|untouchable/|Sunday dinner is {} in our house; no one may miss it.
forthright|a|direct and honest|솔직한|frank/evasive|Be {} and tell me exactly what you think.
disparate|a|completely different|전혀 다른|unlike/similar|The band mixes {} styles such as rock and opera.
viable|a|able to live or work|실행 가능한, 생존 가능한|workable/hopeless|Solar power is a {} choice in sunny lands.
jaundiced|a|bitter and seeing only bad|편견을 가진, 비뚤어진|bitter/|After so many lies, he had a {} view of love.
propitious|a|favorable|(형편이) 좋은|favorable/unfavorable|The clear sky was {} for a sea trip.
lackluster|a|dull; without energy|활기 없는|dull/brilliant|The tired team gave a {} performance.
preponderance|n|a greater amount|우세|greater part/minority|The {} of the evidence shows that he is guilty.
edifice|n|a large building|(큰) 건물|large building/|The bank is a grand {} of white stone.
malaise|n|a vague feeling of sickness|막연한 불쾌감|uneasiness/well-being|He had no fever, only a general {}.
precept|n|a rule for living|교훈, 행동 규범|moral rule/|“Be kind” is the first {} that she taught us.
tenure|n|the time of holding a job|재임 기간|term of office/|During his {} as mayor, he built three parks.
advent|n|the arrival of something important|출현, 도래|arrival/departure|Life changed with the {} of the car.
vestment|n|a robe worn by a priest|(성직자의) 예복|priest’s robe/|The priest put on a white {} for the service.
stricture|n|a tight limit or harsh criticism|제한, 혹평|strict limit/freedom|The school has a {} on the length of hair.`],
["11학년",`propound|v|to put forward an idea|제기하다|propose/|He came to {} a new theory about the stars.
accrue|v|to grow by being added|(이자가) 쌓이다|build up/|Interest will {} on the money in your bank.
expunge|v|to erase completely|지우다|erase/insert|The judge agreed to {} his name from the record.
pulverize|v|to crush to powder|가루로 만들다|grind/|The machine can {} rocks into dust.
vacillate|v|to keep changing your mind|망설이다|waver/decide|Do not {} all day; choose one flavor.
utilitarian|a|useful, not pretty|실용적인|practical/decorative|The {} chair is ugly but strong.
autocratic|a|ruling with total power|독재적인|dictatorial/democratic|The {} boss makes every choice by himself.
therapeutic|a|helping to heal|치료의|healing/harmful|A warm bath has a {} effect on tired legs.
kinetic|a|of movement|운동의|moving/motionless|A rolling ball has {} energy.
crass|a|rude and without feeling|무신경한|insensitive/refined|It was {} to ask the widow about money.
contiguous|a|touching; sharing a border|인접한|touching/separate|France and Spain are {} countries.
complaisant|a|eager to please|고분고분한|obliging/stubborn|The {} husband agreed to every wish of his wife.
debacle|n|a complete failure|대실패|disaster/success|The party was a {}: no food, no music, and rain.
limbo|n|an uncertain state|불확실한 상태|uncertain state/|We are in {} until the judge decides.
lineage|n|the line of one’s ancestors|혈통|family line/|The prince can trace his {} back a thousand years.
pinnacle|n|the highest point|정점|highest point/lowest point|Winning gold was the {} of her career.
proclivity|n|a natural leaning|성향|leaning/|The child has a {} for taking things apart.
venue|n|the place for an event|(행사) 장소|event place/|The {} for the concert is the city park.
coterie|n|a small, close group|(배타적인) 소집단|inner circle/|The poet was always with a {} of admirers.
bravado|n|a false show of courage|허세|false courage/|He said with {} that he was not scared, but his knees shook.`],
["11학년",`expound|v|to explain in detail|상세히 설명하다|explain fully/|The scientist began to {} her theory for two hours.
convene|v|to come together for a meeting|(회의를) 소집하다|assemble/break up|The council will {} at ten o’clock.
debilitate|v|to make very weak|쇠약하게 하다|weaken/strengthen|A long fever can {} even a strong man.
assuage|v|to make less painful|누그러뜨리다|ease/worsen|Nothing could {} his guilt.
exalt|v|to raise up or praise|높이다, 찬양하다|glorify/put down|The hymn was written to {} God.
fabricate|v|to make up or build|꾸며 내다, 제작하다|make up/|Did he {} the story about the shark?
cavalier|a|careless about serious matters|무신경한|offhand/concerned|He has a {} attitude toward safety and never wears a belt.
concomitant|a|going along with|수반되는|accompanying/|Old age and its {} aches came to him early.
explicit|a|said clearly and fully|명백한|clear/vague|I gave you {} orders not to open the box.
recondite|a|known to very few|심오한, 난해한|obscure/familiar|He knows a lot about {} subjects such as old coins of Asia.
bucolic|a|of pleasant country life|전원적인|countrified/urban|The painting shows a {} scene of cows by a stream.
inimical|a|harmful or unfriendly|해로운, 적대적인|hostile/friendly|The cold is {} to tropical plants.
prodigious|a|amazingly large|엄청난|huge/tiny|The elephant ate a {} amount of hay.
conflagration|n|a huge fire|큰불|great fire/|The {} burned half the city.
proviso|n|a condition in an agreement|단서, 조건|condition/|You may go, with the {} that you are home by nine.
amity|n|friendship|우호|friendship/hostility|The two nations have lived in {} for a century.
anathema|n|something hated|몹시 싫은 것|hated thing/|Cats are {} to my uncle, who hates them.
mercenary|n|a soldier who fights for money|용병|hired soldier/|The {} will fight for any king who pays.
accoutrement|n|a piece of extra equipment|장비|accessory/|The camera bag had every {} a photographer needs.
edict|n|an official order|칙령|royal order/|The king’s {} said that no one could wear purple.`],
["11학년",`enjoin|v|to order firmly|(엄하게) 명하다|command/|The doctor had to {} him to stop smoking.
ensconce|v|to settle in comfortably|편히 자리 잡다|settle snugly/|I like to {} myself in the big armchair.
undulate|v|to move in waves|물결치다|wave/|The wheat fields {} in the wind.
purport|v|to claim to be|주장하다|claim/|The letter may {} to be from the king, but it is fake.
correlate|v|to show a connection between|상관관계를 보이다|connect/|Studies {} smoking with lung disease.
antithetical|a|directly opposite|정반대의|opposite/identical|War is {} to peace.
redoubtable|a|strong and worthy of respect|강력한, 경외할 만한|formidable/weak|The {} warrior had never lost a fight.
ecumenical|a|of all churches together|전 기독교의, 세계적인|of all churches/|Priests of ten churches joined in an {} service.
dilatory|a|slow and causing delay|꾸물거리는|tardy/prompt|He is {} in paying his bills and is always late.
unequivocal|a|perfectly clear|명백한|clear/doubtful|Her answer was an {} “no.”
subversive|a|trying to destroy a government|체제 전복적인|rebellious/loyal|The king’s men burned all {} books.
hackneyed|a|used too often|진부한|worn-out/original|“Busy as a bee” is a {} phrase.
raconteur|n|a good storyteller|이야기꾼|storyteller/|Grandpa is a {} whose tales last all night.
efficacy|n|the power to get results|효능|effectiveness/uselessness|Doctors tested the {} of the new drug.
martinet|n|a very strict person|엄격한 사람|strict boss/|The captain was a {} who punished every small mistake.
cadence|n|a rhythm in sound|운율, 억양|rhythm/|Soldiers march to the {} of the drum.
modicum|n|a small amount|약간|small amount/|With a {} of care, this plant will live for years.
metier|n|the work a person does best|전문 분야|specialty/|He tried law, but cooking is his true {}.
vertex|n|the highest point or corner|꼭짓점, 정점|corner point/|A triangle has three corners, and each is called a {}.
phobia|n|a strong, unreasonable fear|공포증|deep fear/|She has a {} of spiders.`],
["11학년",`relegate|v|to send to a lower place|좌천시키다, 밀쳐 두다|move down/promote|They decided to {} the old sofa to the basement.
substantiate|v|to prove with facts|입증하다|prove/disprove|Can you {} your claim with a photo?
appease|v|to calm by giving what is wanted|달래다|pacify/provoke|They gave the dragon ten sheep to {} it.
postulate|v|to suggest as true without proof|(사실로) 가정하다|assume/|Scientists {} that there was once water on Mars.
flaunt|v|to show off|과시하다|show off/hide|Rich people sometimes {} their jewels.
insensate|a|without feeling|감각이 없는, 비정한|unfeeling/sensitive|The {} king laughed at the starving crowd.
parsimonious|a|very stingy|인색한|stingy/generous|The {} man reused his tea bags for a week.
impending|a|about to happen|곧 닥칠|approaching/|The animals could feel the {} earthquake.
caustic|a|able to burn; very sarcastic|부식성의, 신랄한|biting/mild|Her {} remark stung like acid.
salubrious|a|good for the health|건강에 좋은|healthful/unhealthy|The {} mountain air made her feel better.
listless|a|without energy or interest|무기력한|spiritless/energetic|The sick child lay {} on the bed.
pristine|a|perfectly clean and new|완전 새것 같은|spotless/dirty|We walked on {} snow that no one had touched.
incipient|a|just beginning|막 시작된|beginning/final|He felt an {} cold and took a pill.
arbiter|n|a person who decides|결정권자|judge/|She is the {} of fashion, and we all follow her.
aegis|n|protection or support|보호, 후원|protection/|The food was sent under the {} of the United Nations.
archives|n|a place where records are kept|기록 보관소|record collection/|We found his birth record in the town {}.
context|n|the words or facts around something|문맥, 맥락|surrounding words/|You can guess a word’s meaning from its {}.
hypocrisy|n|saying one thing and doing another|위선|two-facedness/sincerity|It is {} to say “Do not smoke” with a pipe in your mouth.
subterfuge|n|a trick to hide the truth|속임수|trick/honesty|He used a {} to get past the guard.
vertigo|n|a dizzy feeling|현기증|dizziness/|Looking down from the tower gave him {}.`],
["11학년",`interpose|v|to put between|사이에 끼우다|place between/|She had to {} herself between the two fighters.
atrophy|v|to waste away from no use|(근육이) 위축되다|waste away/develop|Muscles {} if you do not use them.
disinter|v|to dig up from a grave|(무덤에서) 파내다|dig up/bury|Police had to {} the body to look for poison.
sunder|v|to break apart|떼어 놓다|split/unite|Nothing could {} the two old friends.
excoriate|v|to criticize very severely|맹비난하다|attack harshly/praise|The papers {} the actor for his racist joke.
verdant|a|green with plants|신록의|green/barren|Cows grazed on the {} hills after the rain.
grisly|a|causing horror|섬뜩한|ghastly/pleasant|The police found a {} scene with blood everywhere.
penurious|a|very poor or stingy|극빈한, 인색한|poor/rich|The {} artist lived on bread and water.
tactile|a|of the sense of touch|촉각의|of touch/|Blind people read with a {} system of raised dots.
felicitous|a|well chosen for the occasion|(표현이) 적절한|well-chosen/awkward|He found the {} words to cheer her up.
maladroit|a|clumsy|서투른|clumsy/skillful|The {} waiter spilled soup on three guests.
introspective|a|looking into one’s own mind|자기 성찰적인|self-examining/|The {} boy writes his thoughts in a diary.
plenitude|n|a great amount|충만, 풍요|abundance/shortage|The harvest gave us a {} of corn.
amnesia|n|loss of memory|기억 상실증|memory loss/|After the crash he had {} and forgot his own name.
denouement|n|the end of a story when all is explained|대단원|final outcome/opening|In the {} we learn that the butler did it.
emolument|n|pay for a job|보수|salary/|The mayor’s only {} was one dollar a year.
autonomy|n|self-rule|자치권|self-rule/dependence|The island wants {} from the mainland.
interim|n|the time between|중간 시기|meantime/|The new boss comes in May; in the {}, I am in charge.
projectile|n|something thrown or shot|발사체|thing shot through the air/|The cannon fired a {} over the wall.
chattel|n|a movable thing that is owned|동산, 소유물|piece of property/|Slaves were treated as {}, to be bought and sold.`],
["11학년",`transcend|v|to go beyond|초월하다|rise above/|Great music can {} language.
attenuate|v|to make thin or weak|약하게 하다|weaken/strengthen|Thick walls {} the noise from the street.
reciprocate|v|to give back in kind|보답하다|return/|She gave me a gift, and I want to {}.
acquiesce|v|to agree without protest|묵묵히 따르다|go along/object|I did not want to go, but I had to {}.
reiterate|v|to say again|되풀이하다|repeat/|Let me {}: do not touch the red button.
apocryphal|a|probably not true|출처가 의심스러운|doubtful/authentic|The story of Washington and the cherry tree is {}.
pertinent|a|connected with the matter|관련 있는|relevant/unrelated|Ask only {} questions about today’s lesson.
lilliputian|a|extremely small|아주 작은|tiny/gigantic|The dollhouse had {} cups no bigger than a pea.
abstruse|a|hard to understand|난해한|difficult/simple|The professor’s {} talk put us all to sleep.
avuncular|a|like a kind uncle|삼촌 같은|uncle-like/|The old doctor gave me an {} pat on the head.
concurrent|a|happening at the same time|동시에 일어나는|happening together/|There are two {} shows, so you can see only one.
arcane|a|known by only a few; secret|비밀스러운|mysterious/well-known|The wizard studied {} books of magic.
votary|n|a devoted follower|신봉자|devoted follower/|He is a {} of jazz and plays it all day.
travail|n|hard, painful work|고생, 진통|toil/rest|After years of {}, the railroad was done.
periphery|n|the outer edge|주변|outer edge/center|Shops stand on the {} of the square.
reprieve|n|a delay of punishment|집행 유예, 유예|delay/|The prisoner got a last-minute {} and did not die.
levity|n|lack of seriousness|경솔함, 가벼움|lightheartedness/seriousness|There is no place for {} at a funeral.
platitude|n|a dull, overused remark|상투적인 말|stale saying/|His speech was one {} after another, such as “Life is a journey.”
metropolis|n|a very large city|대도시|big city/village|Tokyo is a {} of many millions.
tenet|n|a belief held by a group|교리, 신조|principle/|A {} of his religion is never to kill.`],
["12학년",`abrogate|v|to end a law or agreement|폐지하다|repeal/establish|The new king chose to {} the old treaty.
immure|v|to shut up within walls|감금하다|lock up/release|The cruel king had to {} his rival in a tower.
deprave|v|to make evil|타락시키다|corrupt/reform|Bad friends may {} a good boy.
peruse|v|to read with care|정독하다|read carefully/skim|He likes to {} the paper over breakfast.
despoil|v|to rob or ruin|약탈하다, 망치다|plunder/|Invaders came to {} the temples of their gold.
archaic|a|very old and no longer used|고풍의, 폐물이 된|out-of-date/modern|“Thou” is an {} word for “you.”
prodigal|a|wasting money|낭비하는|wasteful/thrifty|The {} son spent all his father’s gold in a month.
serrated|a|having teeth like a saw|톱니 모양의|saw-toothed/smooth|Cut the bread with a {} knife.
staid|a|serious, dull, and proper|고루한, 침착한|sober/playful|The {} banker never laughs or wears colors.
palliative|a|easing pain without curing|(병을) 완화하는|soothing/|The drug is {}; it stops the pain but not the disease.
insipid|a|without taste or interest|맛없는, 재미없는|flavorless/tasty|The {} soup was little more than hot water.
parlous|a|full of danger|위태로운|dangerous/safe|The old bridge is in a {} state and may fall.
propinquity|n|nearness|가까움|closeness/distance|Their friendship grew from the {} of their houses.
perquisite|n|an extra benefit of a job|(직책상의) 특전|extra benefit/|A free car is a {} of the job.
quintessence|n|the perfect example|정수, 전형|perfect example/|She is the {} of good manners.
demagogue|n|a leader who stirs up people’s feelings|선동 정치가|rabble-rouser/|The {} won votes by making people afraid.
apiary|n|a place where bees are kept|양봉장|bee yard/|He gets honey from the {} behind his barn.
paroxysm|n|a sudden violent burst|발작, 폭발|fit/|He fell down in a {} of laughter.
apothecary|n|a person who sold medicine long ago|약제사|old-time druggist/|The {} mixed herbs to make a cure.
dichotomy|n|a division into two opposite parts|양분, 이분법|split in two/|There is a {} between what he says and what he does.`],
["12학년",`educe|v|to draw out|(잠재된 것을) 끌어내다|bring out/|A good question can {} a good idea.
carouse|v|to drink and make merry|흥청거리며 마시다|drink and party/|The sailors {} all night on shore.
infringe|v|to break a law or right|(권리를) 침해하다|violate/respect|Copying this song would {} the singer’s rights.
enervate|v|to make weak|기력을 떨어뜨리다|weaken/energize|The hot sun can {} the hikers.
efface|v|to rub out|지우다|wipe out/|Time and rain {} the names on old graves.
herculean|a|needing great strength|초인적인 힘이 필요한|mighty/easy|Moving the piano upstairs was a {} task.
recalcitrant|a|refusing to obey|반항하는|disobedient/obedient|The {} mule sat down in the road.
variegated|a|having many colors|얼룩덜룩한, 다채로운|multicolored/plain|The {} leaves are green, white, and pink.
nugatory|a|worthless|하찮은, 무가치한|worthless/valuable|The old ticket is {}; you cannot use it.
acerbic|a|sour or sharp|신랄한, 신맛의|sour/sweet|The critic’s {} words made the actor cry.
sedulous|a|working with steady care|근면한|diligent/lazy|The {} ant works from dawn to dusk.
sanguine|a|cheerful and hopeful|낙관적인|optimistic/gloomy|She is {} about her chances of winning.
badinage|n|playful teasing talk|농담, 놀림|joking talk/|The friends’ {} kept everyone laughing.
interloper|n|one who goes where not wanted|불청객, 침입자|intruder/invited guest|The dog barked at the {} in our yard.
exemplar|n|a perfect example|모범|model/|She is an {} of good sportsmanship.
portal|n|a grand door or gate|(크고 웅장한) 문|gateway/|We entered the temple through a tall {}.
nihilism|n|the belief that nothing matters|허무주의|belief in nothing/|His {} makes him say that life has no meaning.
foible|n|a small weakness|사소한 약점|small fault/strength|Forgetting names is a {} of his that we all forgive.
recourse|n|a person or thing to turn to|의지할 수단|last resort/|We had no {} but to call the police.
concatenation|n|a chain of linked events|연쇄|chain/|A strange {} of events led to his arrest.`],
["12학년",`adumbrate|v|to give a faint outline of|(어렴풋이) 나타내다|sketch/|The first chapter will {} the events to come.
misconstrue|v|to understand wrongly|오해하다|misread/|Do not {} my silence as anger.
repine|v|to feel sad and complain|불평하다, 한탄하다|fret/rejoice|Do not {} over what you cannot change.
apprise|v|to inform|알리다|inform/keep from|Please {} me of any change in the plan.
waive|v|to give up a right|(권리를) 포기하다|give up/claim|The school will {} the fee for poor students.
obdurate|a|hard-hearted and stubborn|고집 센, 냉혹한|unyielding/soft-hearted|He was {} and would not forgive his son.
beatific|a|showing great joy|기쁨에 넘치는|blissful/miserable|The angel in the painting has a {} smile.
rapacious|a|greedy, taking by force|탐욕스러운|grasping/giving|The {} landlord took the last coin from the poor.
insular|a|like an island; narrow-minded|섬의, 편협한|narrow-minded/open|The {} villagers did not trust anyone from outside.
ostensible|a|seeming but maybe not real|표면상의|apparent/actual|His {} reason was work, but he really came to see her.
equivocal|a|having two meanings; unclear|모호한|ambiguous/clear|His {} answer could mean yes or no.
cogent|a|strong and convincing|설득력 있는|convincing/weak|She gave three {} reasons, and we all agreed.
lassitude|n|tiredness of body or mind|노곤함|weariness/energy|After the flu he felt a great {} and only wanted to lie down.
coadjutor|n|a helper in work|보좌인|assistant/|The old bishop was given a {} to share his work.
carcinogen|n|something that causes cancer|발암 물질|cancer causer/|Tobacco smoke is a known {}.
cacophony|n|harsh, ugly noise|불협화음|harsh noise/harmony|A {} of car horns filled the street.
stratagem|n|a clever trick in war|책략|clever plan/|The wooden horse was a {} to get into Troy.
talisman|n|an object thought to bring luck|부적|lucky charm/|She wears a {} to keep away evil.
dilettante|n|a person who dabbles in art|(예술) 애호가, 아마추어|dabbler/professional|He is a {} who paints a little and sings a little.
effulgence|n|great brightness|광휘|radiance/darkness|We shaded our eyes from the {} of the sun.`],
["12학년",`parochial|a|narrow in interest|편협한|narrow/broad-minded|His {} mind never thinks beyond his own village.
endemic|a|always found in one area|(지역) 고유의, 풍토성의|native to a place/|Malaria is {} in parts of Africa.
bourgeois|a|of the middle class|중산층의, 속물적인|middle-class/|He hates {} life, with its big cars and lawns.
morbid|a|too interested in death|병적인|gloomy/healthy|He has a {} interest in graves and skulls.
staccato|a|made of short, sharp sounds|짧게 끊어지는|broken into short sounds/smooth|We heard the {} sound of her heels on the floor.
vacuous|a|empty of thought|멍청한, 공허한|empty-headed/thoughtful|She gave a {} smile and had no idea what we meant.
filial|a|of a son or daughter|자식의|of a son or daughter/|Caring for old parents is a {} duty.
congenital|a|existing from birth|선천적인|from birth/|The baby was born with a {} heart problem.
utopia|n|a perfect place|이상향|perfect world/|In his {}, no one is poor or sad.
indigence|n|great poverty|극빈|poverty/wealth|The family lived in {}, begging for bread.
exegesis|n|a close explanation of a text|(경전의) 해석|close explanation/|He wrote a long {} of one line of the Bible.
cynosure|n|the center of attention|이목의 대상|center of attention/|In her red gown, she was the {} of every eye.
nemesis|n|an enemy who cannot be beaten|강적, 천벌|archenemy/ally|The detective finally met his {} at the waterfall.
paean|n|a song of praise or joy|찬가|song of praise/|The poem is a {} to the beauty of the sea.
narcissism|n|too much love of oneself|자아도취|self-love/selflessness|His {} keeps him in front of the mirror all day.
obloquy|n|public blame and shame|악평, 불명예|disgrace/honor|The cheater had to live with {} for years.
appurtenance|n|an added part|부속물|attachment/|The saddle is an {} that a rider needs.
flora|n|the plants of a place|(한 지역의) 식물군|plant life/|The {} of the island includes rare orchids.
dictum|n|an official or wise statement|격언, 공식 견해|saying/|He follows the {} that the customer is always right.`],
["12학년",`inchoate|a|just begun; not fully formed|초기의, 불완전한|half-formed/complete|His plan is {}, only a few words on a napkin.
viviparous|a|giving birth to live young|태생의|live-bearing/egg-laying|Dogs are {}, but hens lay eggs.
internecine|a|deadly to both sides in a group|내분의, 서로 죽이는|mutually destructive/|The {} war between cousins destroyed the family.
dolorous|a|full of sorrow|비통한|mournful/joyful|The bells rang a {} tune for the dead.
fractious|a|easily upset; hard to control|짜증을 잘 내는, 다루기 힘든|cranky/good-tempered|The tired baby was {} and cried all night.
ineluctable|a|impossible to escape|피할 수 없는|inescapable/avoidable|Death is the {} end of every life.
conjugal|a|of marriage|부부의|of marriage/|The old pair still lived in {} happiness.
invidious|a|likely to cause envy or anger|불쾌한, 시샘을 사는|offensive/|It is {} to compare one child with another.
denizen|n|one who lives in a place|(특정 지역의) 거주자|inhabitant/|The shark is a {} of the deep.
schism|n|a split in a group|분열|split/union|A {} over one word divided the church.
demarcation|n|the marking of a border|경계, 구분|boundary line/|The river is the line of {} between the two lands.
polemic|n|a strong written or spoken attack|격렬한 비판, 논박|fierce argument/|She wrote a {} against the use of guns.
chicanery|n|clever tricks to cheat|교묘한 속임수|trickery/honesty|He won the election by {}, not by votes.
nuptials|n|a wedding|결혼식|wedding/|The {} of the prince and the actress were on TV.
aborigine|n|one of the first people of a land|원주민|original inhabitant/|The {} knew how to find water in the desert.
prospectus|n|a booklet telling about a school or business|안내서, 설명서|information booklet/|The college sent us a {} with photos and prices.
parity|n|equality|동등함|equality/inequality|Women want {} with men in pay.
presentiment|n|a feeling about the future|(불길한) 예감|premonition/|She had a {} that the letter held bad news.
calumny|n|a false statement to hurt someone|중상모략|slander/|The story that she stole is a cruel {}.`],
["12학년",`refractory|a|stubborn and hard to manage|말을 안 듣는, 난치의|ungovernable/manageable|The {} horse threw off every rider.
jocose|a|playful and joking|익살맞은|playful/serious|The {} old man teased every child he met.
empirical|a|based on experiment, not theory|실증적인|based on tests/theoretical|We have {} proof from a hundred tests.
preternatural|a|beyond what is natural|초자연적인|supernatural/natural|The cat seemed to have a {} sense of danger.
beneficent|a|doing good|선을 베푸는|charitable/harmful|The {} queen fed the poor every day.
sartorial|a|of clothes and tailoring|의류의, 재단의|of clothing/|He is known for {} elegance and wears fine suits.
primeval|a|of the earliest times|태고의|prehistoric/modern|Giant ferns grew in the {} forest.
discrete|a|separate|별개의|separate/joined|The body is made of millions of {} cells.
itinerary|n|a plan for a trip|여행 일정표|travel plan/|Our {} includes three days in Rome.
dotage|n|weak-minded old age|노망, 노쇠|old age/youth|In his {} the king thought that he was a boy again.
paragon|n|a perfect model|귀감|ideal/|She is a {} of honesty who never tells a lie.
genealogy|n|the study of family history|족보, 계보|family tree/|Grandma’s {} chart goes back ten generations.
approbation|n|warm praise or agreement|승인, 칭찬|approval/disapproval|The plan met with the {} of the whole town.
insouciance|n|a lack of worry|태평함|carefreeness/worry|With great {}, he sang on his way to the exam.
genre|n|a kind of book, film, or music|(예술) 장르|category/|Mystery is my favorite {} of book.
charlatan|n|a person who fakes knowledge|사기꾼, 돌팔이|fraud/expert|The {} sold colored water as medicine.
acumen|n|quick, sharp understanding|통찰력|shrewdness/stupidity|Her business {} made the small shop rich.
forte|n|a thing one does well|장점, 특기|strong point/weakness|Cooking is not my {}; I burn even toast.
amalgam|n|a mixture|혼합물|blend/|English is an {} of several languages.`],
["12학년",`exculpate|v|to prove not guilty|무죄를 증명하다|clear/accuse|The video will {} him of the crime.
imbibe|v|to drink or take in|마시다, 흡수하다|drink/|He likes to {} hot tea in the garden.
bedizen|v|to dress in a showy way|야하게 치장하다|dress up gaudily/|She would {} herself with ten gold chains.
foist|v|to force something unwanted on|(억지로) 떠맡기다|force/|Do not {} your old clothes on me.
invoke|v|to call on for help|(신에게) 빌다, 호소하다|call upon/|The sailors {} the gods for a safe voyage.
mawkish|a|sentimental in a silly way|역겹게 감상적인|too sweet/|The {} film was full of tears and kisses.
laudable|a|worthy of praise|칭찬할 만한|praiseworthy/shameful|Cleaning the beach is a {} thing to do.
apocalyptic|a|like the end of the world|종말론적인|world-ending/|The film shows an {} world of fire and ash.
mordant|a|bitterly sharp in wit|신랄한|bitingly sarcastic/|His {} jokes about the boss got him fired.
perennial|a|lasting year after year|다년생의, 계속되는|year-round/short-lived|Roses are {} plants that bloom every year.
didactic|a|meant to teach|교훈적인|instructive/|Old fables are {} and end with a lesson.
gustatory|a|of the sense of taste|미각의|of taste/|The tongue is the {} organ.
expatriate|n|a person living outside his country|국외 거주자|person living abroad/native|She is an American {} living in Seoul.
precursor|n|something that comes before|선구자, 전조|forerunner/successor|The typewriter was the {} of the computer.
onus|n|a duty or burden|책임, 부담|burden/|The {} is on you to prove that you are right.
apotheosis|n|the highest point; a perfect form|극치, 신격화|peak/|This cake is the {} of the baker’s art.
bivouac|n|a simple camp without tents|야영|rough camp/|The soldiers slept in a {} under the trees.
coma|n|a long, deep sleep from injury|혼수상태|deep unconsciousness/|He was in a {} for ten days after the crash.
microcosm|n|a small world that is like a larger one|축소판|world in miniature/|Our school is a {} of the whole city.
leviathan|n|something huge, such as a sea monster|거대한 것, 바다 괴물|sea giant/|The {} rose from the sea and swallowed the ship.`],
["12학년",`descry|v|to catch sight of something far away|(멀리서) 알아보다|spot/|From the mast he could {} a tiny sail.
declaim|v|to speak loudly as in a speech|열변을 토하다|speak grandly/whisper|Actors used to {} their lines with arms spread wide.
regurgitate|v|to bring food back up|(먹은 것을) 토해 내다|bring back up/swallow|Birds {} food to feed their babies.
vitiate|v|to spoil the quality of|손상시키다|spoil/improve|One bad fact can {} your whole argument.
sublimate|v|to turn a feeling into something better|(감정을) 승화시키다|channel/|He tried to {} his anger by running.
amorphous|a|without a clear shape|무정형의|shapeless/well-formed|A jellyfish looks like an {} blob.
sybaritic|a|loving luxury and pleasure|사치와 향락을 즐기는|pleasure-loving/strict|He lives a {} life of silk sheets and champagne.
germane|a|closely connected|밀접한 관련이 있는|relevant/unrelated|That is interesting but not {} to our topic.
jocular|a|joking|익살스러운|joking/solemn|Our {} uncle makes puns all through dinner.
sanguinary|a|bloody|피비린내 나는|bloody/peaceful|It was a {} battle in which thousands died.
omniscient|a|knowing everything|전지의|all-knowing/ignorant|Only God is {}.
salutary|a|having a good effect|유익한|beneficial/harmful|The fall was a {} lesson to look where he walks.
epicure|n|a person who loves fine food|미식가|lover of fine food/|The {} flew to Paris just for the cheese.
nadir|n|the lowest point|최저점|lowest point/highest point|Losing his house was the {} of his life.
cornucopia|n|a horn of plenty; a great supply|풍요의 뿔, 풍부|plentiful supply/|The market was a {} of fruits and flowers.
hiatus|n|a break or gap|공백, 중단|pause/|The show returns after a {} of two years.
nostrum|n|a fake or unproved cure|엉터리 약|quack cure/|The {} promised to cure baldness, but it did nothing.
torpor|n|a state of no energy|무기력|sluggishness/energy|The heat put the whole town into a {}.
infraction|n|the breaking of a rule|(규칙) 위반|rule-breaking/|Chewing gum is an {} of the school rules.
efflorescence|n|a time of flowering|개화, 전성기|blossoming/decline|The city saw an {} of art in those years.`],
["12학년",`extirpate|v|to pull out by the roots|뿌리째 없애다|root out/plant|It is hard to {} weeds from the lawn.
expatiate|v|to speak at length|장황하게 말하다|talk at length/|He can {} on fishing for hours.
eschew|v|to avoid on purpose|(의도적으로) 삼가다|shun/seek|Vegetarians {} meat.
purvey|v|to supply food or goods|공급하다|supply/|They {} fine cheese to the royal family.
obviate|v|to make unnecessary|(필요를) 없애다|do away with/|Good brakes {} the need for luck.
brackish|a|a little salty|소금기 있는|salty/fresh|The water where the river meets the sea is {}.
lachrymose|a|tearful|눈물을 잘 흘리는|tearful/cheerful|The {} bride cried through the whole wedding.
cognitive|a|of thinking|인지의|of the mind/|Puzzles are good for a child’s {} skills.
equable|a|calm and even|한결같은, 차분한|even-tempered/changeable|She has an {} nature and never gets angry.
infinitesimal|a|too small to measure|극미한|immeasurably small/immense|There is an {} chance that you will win.
dorsal|a|on the back|등의|of the back/|We saw the shark’s {} fin above the water.
putative|a|supposed|추정되는|assumed/proven|He is the {} owner of the land, but no one is sure.
thespian|n|an actor|배우|actor/|The famous {} has played Hamlet fifty times.
peccadillo|n|a small sin|가벼운 죄|small sin/great crime|Eating the last cookie is only a {}.
savant|n|a very learned person|석학|genius/|The music {} could play any song after hearing it once.
archetype|n|the original model|원형, 전형|original model/copy|Robin Hood is the {} of the good thief.
acolyte|n|a follower or helper|추종자, 조수|follower/leader|The wizard’s young {} carried his books.
tyro|n|a beginner|초심자|novice/veteran|Even a {} can learn this easy card trick.
dissertation|n|a long paper for a degree|학위 논문|long research paper/|She wrote her {} on the eating habits of bats.
mores|n|the customs of a group|(사회의) 관습|customs/|Visitors should learn the {} of the country.`],
["12학년",`fulminate|v|to shout angry protests|호통치다, 맹렬히 비난하다|rage/|He loves to {} against high taxes.
abnegate|v|to give up for oneself|(권리·욕망을) 버리다|deny oneself/|Monks {} all worldly pleasures.
adjure|v|to beg or command solemnly|엄명하다, 간청하다|beg solemnly/|I {} you to tell the whole truth before God.
convoke|v|to call together for a meeting|소집하다|call together/dismiss|The king will {} his lords to the palace.
preclude|v|to make impossible|불가능하게 하다|rule out/allow|A broken leg will {} him from playing.
askew|a|not straight|비뚤어진|crooked/straight|The picture on the wall hung {}.
checkered|a|having good and bad parts|우여곡절이 많은, 체크무늬의|full of ups and downs/|He had a {} past, with both prizes and prison.
obstreperous|a|noisy and hard to control|시끄럽고 제멋대로인|unruly/well-behaved|The {} boys were sent out of the library.
taciturn|a|saying little|말수가 적은|silent/talkative|The {} cowboy spoke two words all day.
ancillary|a|giving extra support|보조적인|supporting/main|Nurses and {} staff help the doctors.
fetid|a|having a very bad smell|악취가 나는|stinking/fragrant|No one would swim in the {} pond.
heterogeneous|a|made of different kinds|이질적인|mixed/uniform|New York has a {} population from every land.
ramification|n|a complicated result|(복잡한) 결과, 파문|consequence/cause|Think about each {} of your choice before you act.
canard|n|a false story|헛소문|false report/|The tale that he had died was a {}.
prototype|n|the first model|원형, 시제품|first model/copy|The engineers tested a {} of the flying car.
decree|n|an official order|법령, 칙령|ruling/|By royal {}, all shops must close at noon.
holocaust|n|great destruction by fire; mass killing|대참사, 대학살|mass destruction/|A nuclear war would be a {} for the whole world.
consanguinity|n|relationship by blood|혈족 관계|blood relationship/|Cousins are linked by {}.
aspersion|n|a hurtful, untrue remark|중상, 비방|slander/compliment|Do not cast an {} on his honesty.
minion|n|a servant who obeys without question|(맹종하는) 부하|lackey/master|The villain sent a {} to do his dirty work.`],
["12학년",`elucidate|v|to make clear|명료하게 설명하다|clarify/confuse|Please {} your answer with an example.
supplicate|v|to beg humbly|탄원하다|beg humbly/|They knelt to {} the king for bread.
convulse|v|to shake violently|경련을 일으키다|shake/|The joke made him {} with laughter.
exhume|v|to dig up a body|(시체를) 발굴하다|unearth/bury|The court ordered them to {} the body.
actuate|v|to move to action|작동시키다|set in motion/stop|This switch will {} the pump.
cerebral|a|of the brain; intellectual|뇌의, 지적인|intellectual/emotional|Chess is a {} game.
nefarious|a|very wicked|극악한|villainous/virtuous|The villain had a {} plan to rule the world.
overweening|a|too proud or sure|자만심이 강한|arrogant/humble|His {} pride led him to fight a bear.
abortive|a|failing to succeed|실패한|failed/successful|After an {} attempt to climb the wall, he gave up.
antediluvian|a|extremely old|아주 구식의|very old-fashioned/modern|His {} computer takes an hour to start.
risible|a|causing laughter|웃음을 자아내는|laughable/serious|His {} singing made even the cat run.
ascetic|a|living a strict, simple life|금욕적인|self-denying/pleasure-loving|The {} monk owned only a bowl and a robe.
anachronism|n|a thing in the wrong time|시대착오|thing out of its time/|A knight with a cell phone is an {}.
milieu|n|the surroundings one lives in|(사회적) 환경|surroundings/|She grew up in an artistic {} of painters and poets.
inferno|n|a huge, hot fire|지옥 같은 불|raging fire/|The burning factory was an {}.
iconoclast|n|one who attacks accepted beliefs|우상 파괴자|rebel against tradition/|The {} laughed at every rule of art.
exigency|n|an urgent need|긴급 사태|emergency/|Keep some money for any {}, such as a broken car.
quadrennium|n|a period of four years|4년간|four years/|The games are held once in a {}.
repartee|n|quick, clever talk|재치 있는 응답|witty talk/|The two comics are known for their fast {}.
minutia|n|a tiny detail|사소한 세부 사항|tiny detail/|The lawyer checked every {} of the contract.`],
["12학년",`ratify|v|to approve officially|비준하다|formally approve/reject|Both countries must {} the treaty.
subsume|v|to include in a larger group|포함하다|absorb/|The big company will {} the three small ones.
deign|v|to do something you think is beneath you|(마지못해) 해 주다|lower oneself/|The proud queen did not {} to answer.
coalesce|v|to grow together into one|합쳐지다|unite/separate|The small drops {} into one big drop.
nonplus|v|to surprise and confuse|당황하게 하다|bewilder/|The strange question seemed to {} the speaker.
stultify|v|to make dull or useless|무력하게 만들다|deaden/stimulate|Dull work can {} a bright mind.
lateral|a|of or to the side|옆의, 측면의|sideways/|Crabs make {} movements along the beach.
prolix|a|using too many words|장황한|wordy/brief|The {} speaker took an hour to say hello.
pellucid|a|clear and easy to see through|투명한, 명료한|transparent/muddy|We saw fish in the {} water of the spring.
covert|a|secret|비밀의|hidden/open|The spy was on a {} mission.
equitable|a|fair to everyone|공정한|fair/unfair|We want an {} way to share the candy.
inebriated|a|drunk|술 취한|drunk/sober|The {} man could not walk in a straight line.
apposite|a|very suitable|아주 적절한|fitting/unsuitable|He told an {} story that proved his point.
desuetude|n|the state of no longer being used|폐지 상태|disuse/use|The old custom fell into {} long ago.
progenitor|n|an ancestor or founder|조상, 창시자|forefather/descendant|The wolf is the {} of the dog.
prescience|n|knowing what will happen|선견지명, 예지|foresight/|With strange {}, she sold the house before the flood.
rectitude|n|moral correctness|정직, 청렴|uprightness/corruption|A man of {}, he returned the lost money.
domain|n|an area under one’s control|영역, 영토|realm/|The forest was the {} of the tiger.
appellation|n|a name or title|명칭|name/|Alexander earned the {} “the Great.”
credo|n|a statement of beliefs|신조|creed/|“Never give up” is her {}.`],
["12학년",`propitiate|v|to win back favor of|(신의 노여움을) 달래다|appease/offend|They killed a goat to {} the angry gods.
limn|v|to draw or describe|묘사하다, 그리다|portray/|The poet tries to {} the face of his love in words.
chasten|v|to correct by punishing|(벌을 주어) 바로잡다|discipline/spoil|A night in jail may {} the wild young man.
abjure|v|to swear to give up|(공식적으로) 포기를 맹세하다|renounce/embrace|The king made him {} his old faith.
desecrate|v|to treat a holy thing badly|(신성한 것을) 더럽히다|violate/honor|It is a crime to {} a grave.
fecund|a|producing much life|다산의, 비옥한|fruitful/barren|Rabbits are {} and have many babies.
valedictory|a|said as a goodbye|고별의|farewell/|The principal gave a {} speech on his last day.
contentious|a|liking to argue|논쟁하기 좋아하는|argumentative/agreeable|The {} neighbor fights over every fence.
svelte|a|slim and graceful|날씬한|slender/plump|The {} model walked down the stage.
peripatetic|a|walking or moving from place to place|돌아다니는|wandering/settled|A {} teacher visits five schools a week.
veritable|a|true; real|진정한|true/|After the rain the street was a {} river.
insolvent|a|unable to pay debts|파산한|broke/rich|The {} shop closed and left its bills unpaid.
mandate|n|an official order|명령, 위임|order/|The {} says that all children must go to school.
animus|n|strong dislike|적대감|ill will/goodwill|He bears no {} toward the man who beat him.
vendetta|n|a long fight for revenge|(집안 간의) 복수전|blood feud/|The {} between the two families killed twenty men.
verisimilitude|n|the look of being true|그럴듯함, 사실성|realism/|Real mud on the boots gave the play {}.
ghoul|n|an evil spirit that robs graves|(무덤을 파는) 악귀|grave robber/|In the tale a {} digs up graves at night.
confrere|n|a fellow worker|동료|fellow member/|The doctor asked a {} for advice.
cadaver|n|a dead body|시체|corpse/|Medical students study a {} to learn about the body.
apothegm|n|a short, wise saying|격언|wise saying/|“Haste makes waste” is an old {}.`],
["12학년",`arrogate|v|to take without right|(권리를) 가로채다|claim wrongly/|The general tried to {} all power to himself.
abut|v|to touch at the edge|(경계를) 접하다|border on/|Our garden and the park {} each other.
devolve|v|to pass down to another|(의무가) 넘어가다|be handed down/|If the king dies, his duties {} to the prince.
temporize|v|to delay to gain time|(시간을 벌려고) 미적거리다|stall for time/|Do not {}; give me an answer now.
dissemble|v|to hide one’s real feelings|(감정을) 숨기다|put on a false face/|He tried to {} his anger with a smile.
replete|a|completely filled|가득한|full/empty|The book is {} with beautiful pictures.
palpable|a|so clear that you can almost touch it|손에 잡힐 듯한|noticeable/|The fear in the room was {}.
terrestrial|a|of the land or Earth|육지의, 지구의|of the land/|Elephants are the largest {} animals.
lissome|a|slim and bending easily|나긋나긋한, 유연한|limber/stiff|The {} dancer bent back until her hair touched the floor.
vernal|a|of spring|봄의|of spring/|The {} breeze smelled of new flowers.
egregious|a|very bad in a way all can see|지독한|outrageous/|Spelling your own name wrong is an {} mistake.
debonair|a|charming and stylish|멋지고 당당한|stylish/|The {} actor tipped his hat and smiled.
fealty|n|loyalty to a lord|충성|loyalty/treachery|The knight knelt to swear {} to the king.
wraith|n|a ghost|유령|ghost/|A pale {} floated through the castle hall.
protagonist|n|the main character|주인공|main character/villain|The {} of the story is a girl named Alice.
miscreant|n|a person who does wrong|악한|wrongdoer/hero|Police caught the {} who broke the windows.
doyen|n|the senior member of a group|원로|senior member/newcomer|He is the {} of Korean poets at ninety.
cetacean|n|a whale or dolphin|고래류|whale or dolphin/|The dolphin is a {}, not a fish.
mayhem|n|violent disorder|아수라장|violent confusion/|There was {} when the bull got into the shop.
colloquy|n|a formal talk|대화, 회담|formal conversation/|The two leaders held a {} on peace.`],
["12학년",`decry|v|to speak strongly against|맹렬히 비난하다|denounce/praise|Many people {} the use of plastic bags.
absolve|v|to free from blame|(죄를) 용서하다|pardon/blame|The judge will {} her of any guilt.
misapprehend|v|to understand wrongly|오해하다|misunderstand/understand|Do not {} me; I did not mean to insult you.
execrate|v|to curse or hate|저주하다, 증오하다|curse/bless|The people {} the traitor’s name.
delineate|v|to draw or describe exactly|(윤곽을) 그리다, 설명하다|outline/|This map will {} the borders of each farm.
trenchant|a|sharp and clear|날카로운, 신랄한|cutting/vague|His {} comment went right to the heart of the problem.
motley|a|made of many different types|잡다한|mixed/uniform|A {} crew of cooks, thieves, and poets sailed the ship.
erstwhile|a|former|이전의|former/present|My {} enemy is now my best friend.
bibulous|a|fond of drinking alcohol|술을 좋아하는|heavy-drinking/|The {} sailor was never far from a bottle.
symbiotic|a|living together and helping each other|공생의|mutually helpful/|The bird and the crocodile have a {} friendship.
insidious|a|harmful in a slow, hidden way|서서히 퍼지는, 음흉한|sneakily harmful/|High blood pressure is an {} killer with no signs.
pecuniary|a|of money|금전상의|of money/|He had {} troubles and sold his car.
benighted|a|without knowledge or culture|무지몽매한|unenlightened/enlightened|The {} people thought that the moon was a god’s eye.
restitution|n|giving back what was taken|배상, 반환|repayment/|The thief had to make {} to the shop he robbed.
encomium|n|a speech of high praise|찬사|high praise/criticism|The {} at his party listed all his good deeds.
fatalism|n|the belief that fate decides all|운명론|belief in fate/|In his {}, he never wears a belt; “What will be will be.”
celerity|n|speed|신속함|swiftness/slowness|The fire crew acted with {} and saved the house.
sycophant|n|a person who flatters the powerful|아첨꾼|flatterer/|The {} told the king that his bad poem was great.
happenstance|n|chance|우연|luck/|We met by {} at the airport.
protocol|n|the rules for formal occasions|의례, 규약|official etiquette/|{} says that no one sits before the queen does.`]].map(([g,t],n)=>{const s={id:'s'+(n+68),g,dc:1};
  s.w=t.split('\n').map((l,k)=>{const[w,p,d,ko,sa,x]=l.split('|'),[y,a]=sa.split('/'),id='v'+(n+68)+String(k+1).padStart(2,'0');WORDS[id]={w,p:{v:'verb',a:'adjective',n:'noun'}[p],d,k:ko,y,o:a,x,xs:['“{}” means “'+d+'.”'],set:s};return id});return s});
SETS.push(...N);SETS.forEach((s,i)=>{s.n=i+1;[s.c,s.i]=[['#EB4D34','#17181C'],['#0F6B62','#FFFFFF'],['#F4C63D','#17181C'],['#2C50D8','#FFFFFF'],['#F2A9BC','#17181C']][(i%5+3*(i/5|0))%5]})})();
