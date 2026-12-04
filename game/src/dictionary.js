// The dictionary: common English words of three, four and five letters, held as packed
// space-separated strings and unfolded into lookup sets when the module loads. A string only
// enters the set for its own length, so a lookup is one Set test and stray entries of the
// wrong length can never match anything. Nothing here knows about ladders — this file is
// purely "is this a word, and which words exist at this length".

const LIST_3 = `act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe
bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bot bow box boy bud bug bun bus but buy
cab can cap car cat cod cog con cop cot cow coy cry cub cue cup cut dab dam day den dew did die dig
dim dip doc dog dot dry dub due dug dye ear eat eel egg ego elf elk elm end era ere err eve ewe
eye fan far fat fax fed fee few fig fin fir fit fix flu fly fog for fox fry fun fur gag gal gap
gas gem get gig gin got gum gun gut guy gym ham has hat hay hen her hew hex hey hid him hip his
hit hog hop hot how hub hue hug hum hut ice ill ink inn ion ire irk its jam jar jaw jet job jog
joy jug jut keg ken key kid kin kit lab lad lag lam lap law lay leg let lid lie lip lit log lot
low mad man map mar mat may men met mew mid mix mob mom mop mow mud mug nap net new nib nil nip
nod nor not now nub nut oak oar oat odd off oil old one opt orb ore our out owl own pad pal pan
pap par pat paw pay pea peg pen pep per pet pew pie pig pin pit ply pod pop pot pow pro pry pub
pud pug pun pup put rag ram ran rap rat raw ray red ref rib rid rig rim rip rob rod roe rot row
rub rue rug rum run rut rye sad sag sal sap sat saw say sea see set sew sex she shy sib sic sin
sip sir sis sit six ski sky sly sob sod son sop sow soy spa spy sty sub sue sum sun sup tab tad
tag tan tap tar tat tea ten the thy tie tin tip tit toe tog ton too top tot tow toy try tub tug
tun two use van vat vet via vie vow war was wax way web wed wee wet who why wig win wit wok won
yak yam yap yaw yea yep yes yet yew yin you zap zig zip zoo`;

const LIST_4 = `able acid acre aged aids area army atom aunt auto away axis baby back bake bald ball band
bank bare bark barn base bash bath bats bear beat beef beer bell belt bend bent best bets bias
bike bill bind bird bite blew blow blue blur boat body boil bold bolt bomb bond bone book boot
bore born boss both bout bowl bulk bull bump burn bury bush busy butt buzz cafe cage cake calf
call calm came camp cane cape card care cart case cash cast cats cave cell cent chap char chat
chef chew chin chip chop cite city clad clam clan clap claw clay clip club clue coal coat code
coil coin cold colt come cone cook cool cope copy cord core corn cost cozy crab crew crib crop
crow cube cult curb cure curl cute cuts dare dark darn dart dash data date dawn daze dead deaf
deal dean dear debt deck deed deem deep deer desk dial dice died diet dime dine ding dirt dish
disk dive dock does dogs doll dome done doom door dose dots dove down doze drag draw drew drip
drop drum dual duck dude dues dull duly dump dune dusk dust duty each earn ears ease east easy
eats echo edge edit eggs else emit ends epic even ever evil exam exit eyes face fact fade fail
fair fake fall fame fans fare farm fast fate fear feat feed feel feet fell felt fern file fill
film find fine fire firm fish fist fits five flag flat flaw flea fled flee flex flip flow flu
foam foil fold folk fond food fool foot ford fork form fort foul four free frog from fuel full
fund funk fury fuse fuss gain gala game gap gasp gate gave gaze gear gems gene gift girl give
glad glam glow glue goal goat goes gold golf gone good gore grab gram gray grid grin grit grow
guard guess guest guide gulf gull guns gust guys gyms habit hack hail hair half hall halt hand
hang hard harm harp harsh haste hate hats haul have hawk haze head heal heap hear heat heel held
hell helm help herb herd here hero hers hide high hike hill hint hire hiss hits hold hole holy
home hone hood hook hope horn hose host hour howl huge hull hunt hurt hush hut icon idea idle
idol inch into iron item jazz jeans jerk jest jets join joke jolt jump junk jury just keen keep
kept keys kick kids kill kind king kiss kite knee knew knit knot know labs lace lack lady laid
lake lamb lamp land lane lang lap large lark laser last late laugh lava lawn laws lazy lead leaf
leak lean leap learn lease least leave left legal lend lens lent less liar lick lid life lift
like limb lime line link lion lips list live load loaf loan lock loft log lone long look loom
loop loot lord lose loss lost lots loud love low luck lump lung lure lush lust lute lying lynx
made mage magic maid mail main major make male mall mane many maps mare mark mars mash mask mass
mast mate math mats maze meal mean meat meek meet melt memo mend menu mere mesh mess metal meter
mice mild mile milk mill mind mine mint mist mite mitt mix moan mock mode mold mole monk mono
mood moon moor more morn moss most moth move much mule muse mush music must mute myth nail name
nape narrow navy near neat neck need negative nest nets never news next nice nick night nine
noble node noise none noon norm nose note noun nude numb nurse nuts oak obey object occur ocean
odd off offer often oil okay old omit once one onion only onto open opera oral orbit order ore
organ other otter ouch ought ounce our out oven over owl own pace pack pact page paid pain pair
pale palm pan pane panic pant paper parade park part pass past path patio patrol pause pave paw
peak peanut pear peas peek peel peer peg pen people per peri perk pest pet phase phone photo
piano pick picnic pie pig pike pile pill pilot pin pine pink pint pipe pit pitch pity place
plain plan plane plant plate play plea please plenty plot plow plug plum plus poem poet point
poke pole poll pond pony pool poor pope pore pork port pose post pot pour pout pray prey price
pride prime print prior prism private prize probe prone proof props prose proud prove prowl
prune public puck puff pull pulp pulse pump punch pupil pure purge purse push put puzzle quack
quad quail quake quality queen queer query quest quick quiet quilt quit quiz quota quote race
rack radar radio raid rail rain raise rake rally ram ramp ran ranch range rank rant rap rare
rash rate rats rave raw rays reach read ready real realm rear rebel recall recent reckon record
red reed reef reel refer regal region reign rein relax relay relic rely remain remark remedy
rent repair repay repel reply report rest resume retain retire return reveal revenue review
reward rice rich rid ride rifle right rigid rig rim rind ring rinse riot ripe rise risk rival
river road roam roar roast robe rock rocket rod role roll roof rook room root rope rose rosy
rot rough round route row royal rub rude rug ruin rule rumble rumor run rung rural rush rust
ruth rye sack sad safe saga sage said sail saint sake salad sale salt same sand sane sang sank
sap sash sat sauce save saw say scale scan scar scare scene scent scheme school science scoop
scope score scout scrap screen screw script scrub sea seal seam search season seat second secret
section seed seek seem seen seep segment select self sell send sense sent series serve set
seven sever several severe sew sex shade shaft shake shall shame shape share shark sharp shave
shear shed sheep sheet shelf shell shift shin shine ship shirt shock shoe shop shore short shot
should shout show shower shred shut shy sick side sigh sight sign silk silly silver similar
simple since sing single sink sip sir sister sit site six size skew ski skid skill skin skip
slab slam slant slap slash slate slave sled sleek sleep slice slick slide slight slim sling
slip slit slog slope slot slow slug slum slung small smart smash smell smile smoke smooth snack
snag snail snake snap snare snarl sneak sneer sneeze sniff snore snort snout snow snug soak soap
soar sob soccer sock soda sofa soft soil sold sole solid solve some son song soon soot sore sort
soul sound soup sour sow space spare spark speak spear special species speed spell spend sphere
spice spill spin spine spiral spirit split spoil spoke spoon sport spot spout spray spread spring
spruce spy squad squat squeeze squid stab stable stack staff stage stain stair stake stale stalk
stall stamp stand staple star stare start state stay steady steak steal steam steel steep steer
stem step stereo stew stick stiff still sting stink stir stock stone stood stool stoop stop store
storm story stove straight strain strand strap straw stray stream street stress stretch strict
stride strike string strip strive stroke strong struck structure struggle stub stuck student
studio study stuff stumble stump stun style suave sub such suck sudden suffer sugar suit sulk
sum sun sung sunk super supper supreme sure surf surge survey survive suspect sustain swap swarm
sway swear sweat sweep sweet swell swept swift swim swing swipe swirl switch swollen swoon swoop
sword sworn swung symbol system table tackle tactic tail take tale talk tall tame tank tap tape
target task taste tax taxi tea teach teal team tear tech teen tell temper temple ten tend tense
tent term test text than thank that thaw theater their theme theory there thick thief thigh thin
thing think third this thorn those though thought thousand thread threat three threw thrive
throat throne through throw thumb thump thus ticket tide tidy tie tier tiger tight tile till
tilt time timid tin tiny tip tire tissue title toast today toddler toe toil told toll tomb tone
tongue tonight too took tool tooth top torch tore torn toss total touch tough tour tow towel
tower town toxic toy trace track trade trail train trait tramp trap trash travel tray tread
treat tree trek trend trial tribe trick tried tries trim trio trip troop trot trouble trout troy
truce truck true truly trump trunk trust truth try tub tube tuck tuft tug tuille tulip tumble
tuna tune turf turk turn turtle tutor tweak tweed tweet twice twig twin twirl twist two type
typical ugly ultra unable uncle under undo unfair union unique unit unity unless unlike until
unusual upon upper upset urban urge usage use used useful user usual utmost utter vacant vague
vain valid valley value valve van various vary vast vault veal vector veil vein vent verb verdict
verse version very vessel vest vet via vial vice video view vigil villa vine vintage vinyl viola
violin virtual virus visa vision visit visual vital vivid vocal voice void volcano volume vote
voter vow vowel voyage wade wage wagon waist wait wake walk wall wand want war ward warm warn
warp wars wart wary was wash wasp waste watch water wave wavy wax way weak wealth weapon wear
weave web wed wedge weed week weep weigh weird welcome weld well went were west wet whale what
wheat wheel when where which while whip whirl whisk whisper white who whole whom whose why wicked
wide widow width wife wild will wilt win wind window wine wing wink winter wipe wire wisdom wise
wish wisp with within without witness wives wizard woke wolf woman wonder wood wool word wore
work world worm worn worry worse worship worst worth would wound woven wrap wrath wreck wrench
wrest wring wrist write wrong wrote yard yarn yawn year yeast yell yellow yes yet yield yoga
yoke yolk you young your youth zeal zero zest zinc zone zoom`;

const LIST_5 = `about above abuse actor acute admit adopt adore adorn adult advance advice advise affair
affect afford afraid after again against age agency agent agree ahead aid aim air alarm album
alert alike alive all alley allow almost alone aloud alpha already also alter always amaze amber
amend amend ample amuse angel anger angle angry ankle announce annual another answer antique any
apart apology appeal appear apple apply appoint approach apt arcade arch area argue arise arm
army around arrange arrest arrive arrow art article artist ash ashamed aside ask asleep aspect
assess asset assign assist assume assure athlete atlas attach attack attempt attend attract
audience audit author auto autumn avail avenue average avoid awake award aware awful awkward axis
baby bachelor back bacon badge badly bag bail bait bake balance ball ballet ban banana band bank
bar bare barely bargain bark barn base basic basin basis basket bath battle bay beach beam bear
beard beast beat beauty become bed bee beef beer before beg behave behind belief bell belong
below belt bench bend benefit bent berry beside best bet better between beyond bias bible bid
big bike bill bind bird birth bit bite bitter black blade blame blank blast blaze bleed blend
bless blind blink block blood bloom blow blue blur blush board boast boat body boil bold bolt
bomb bond bone bonus book boost boot border bore born borrow boss both bother bottle bottom bound
bow bowl brain branch brand brass brave bread break breast breath breeze brick bride brief bright
bring brisk broad broke bronze brook broom brother brow brown brush bubble bucket budget build
built bulb bulk bull bullet bump bunch burden burn burst bury bus bush business busy but butter
button buy buyer by cable cage cake calculate calendar call calm camera camp can canal cancer
candidate candle cane canvas cap capable capital captain capture car carbon card care career
careful cargo carpet carry cart carve case cash cast castle casual cat catch cattle cause cease
cedar ceiling celebrate cell cent center century certain chain chair chalk chamber chance change
channel chaos chapter character charge charm chart chase cheap check cheek cheer cheese chef
cherry chest chicken chief child chill chin chip chocolate choice choose chop church cigarette
circle cite citizen city civil claim class classic clean clear clerk clever click client climate
climb clinic clock close cloth cloud club clue coach coal coast coat code coffee coil coin cold
collapse collar colleague collect college color column combat come comfort comic command comment
commerce common compact company compare compete complex comply compose compound concern concert
condemn condition conduct conference confidence confirm congress connect consent conserve consider
consist constant consult contact contain content contest context control convert convince cook
cool cope copy core corn corner correct cost cotton couch could council count county couple
course court cousin cover cow crack craft crash crave crawl crazy cream create credit creek creep
crew crime crisis critic crop cross crowd crown crucial cruel cruise crumble crunch crush cry
cultural culture cup curb cure curious current curtain curve cushion custom cut cute cycle dad
daily dairy damage dance danger dare dark data date daughter dawn day dead deaf deal dear death
debate debt decade decide declare decline decorate decrease deep deer defeat defect defend define
degree delay deliver demand demo dense deny depart depend deposit depth deputy derive describe
desert design desk despite detail detect develop device devil diagram dial diamond diary dice
die diet differ digest digit dilemma dinner direct dirt dirty disable discourse discover discuss
disease dish disk dismiss display distance distant ditch dive divide doctor dog doll domain donate
done donor door dose dot double doubt dough down dozen draft drag drain drama draw dream dress
drift drill drink drive drop drown drum dry duck due dull duly dump dune dust dutch duty dwarf
dwell each eager eagle ear early earn earth ease east easy eat echo ecology economic edge edit
editor educate effort egg either elbow elder elect elegant element elephant else email embark
emerge emit emotion empire employ empty enable enact end enemy energy engage engine english
enhance enjoy enormous enough ensure enter entire entry envelope episode equal equation equip
era error escape essay essential estate estimate ethics even evening event every exact exam
example exceed except exchange excite excuse exercise exhibit exist exit expand expect expense
expert explain explode export expose express extend extra eye fabric face fact factor factory
fade fail fair faith fall false fame family famous fan fancy far farm fashion fast fat fate
father fault favor fear feather feature february federal fee feed feel fellow female fence
festival fetch few fiber fiction field fierce fifth fight figure file fill film final finance
find fine finger finish fire firm first fiscal fish fit fitness five fix flag flame flash flat
flavor flee fleet flesh flight float flood floor flour flow fluent fluid flush fly foam focus
fog foil fold folk follow fond food fool foot for force forecast foreign forest forget fork form
formal format former forth fortune forward found frame framework free freeze frequent fresh
friend frog from front frost fruit fuel full fun function fund funny fur furniture further future
gain galaxy gallery game gap garage garden gas gate gather gay gear gender gene general genius
genre gentle genuine gesture get ghost giant gift girl give glad glance glare glass glimpse
globe glory glove glow glue goal goat god gold golf good gorgeous govern grab grace grade grain
grand grant grape graph grasp grass grateful grave gray great green greet grief grin grip grit
grocery ground group grow growth guarantee guard guess guest guide guilty guitar gun guy habit
hair half hall halt hammer hamster hand handle hang happen happy harbor hard hardly harm harsh
harvest hat hate have hazard he head health hear heart heat heaven heavy heel height helicopter
hell hello helmet help hence her herb here hero hers herself hey hidden hide high highway hill
him himself hint hip hire his history hit hobby hockey hold hole holiday holy home honest honor
hook hope horizon horn horrible horse hospital host hotel hour house how however huge human humor
hundred hungry hunt hurry hurt husband hut ice icon idea ideal identify idle ignore ill illegal
image imagine immediate impact impose improve impulse inch incident include income increase
indeed index indicate indoor industry infant infection inflation influence inform ingredient
initial initially injure inner innocent input insect inside insight insist inspire install
instance instead insult insurance intellectual intend intense interact interest internal
international internet interpret interrupt interval interview into introduce invent invest
investigate invite involve iron island issue item its itself jacket january jazz jeans jet jewel
job join joint joke journal journey joy judge juice jump jungle junior jury just justice keen
keep key kick kid kill kind king kingdom kiss kitchen knee knife knock know lab label labor lack
ladder lady lake lamp land landscape lane language lap large largely laser last late later laugh
launch law lawn lawsuit layer lazy lead leaf league lean learn least leather leave lecture left
leg legal legend legislation lemon lend length lens less lesson let letter level liability
liberal liberty library license lid life lifestyle lifetime lift light like likely limb limit
line link lion lip liquid list listen literally literature little live load loan local locate
lock logic lonely long look loose lose loss lot loud love lover low lower luck luggage lunch
lung luxury machine mad magazine magic mail main maintain major make male mall man manage manner
manufacturer many map march margin marine mark market marriage marry mask mass master match
material math matter may maybe me meal mean meanwhile measure meat mechanism media medical
medium meet member memory mental mention menu merchant mere merely mess metal meter method
middle might mild mile military milk mill mind mine minimum minor minute miracle mirror miss
mission mistake mix mode model moderate modern modest modify mom moment money monitor month mood
moon moral more moreover morning mortgage most mostly mother motion motor mount mouse mouth move
movie much multiple murder muscle museum music must mutual my myself mysterious myth naked name
narrow nasty nation native natural nature near nearby nearly neat neck need negative negotiate
neighbor neither nerve nervous nest net network neutral never new news next nice night nine no
noble nobody nod noise nomination none nonetheless nor normal north nose notable note nothing
notice notion novel now nuclear number numerous nurse nut object obligation observation observe
obtain obvious occasion occupy occur ocean odd of off offense offer officer often oil ok old
olympic on once one ongoing onion online only onto open opera operate opinion opponent
opportunity oppose option or orange order ordinary organ organic organization organize origin
other others otherwise ought our ourselves out outcome outer outlet outline output outside oven
over overall overcome owe own owner pace pack package page pain paint pair palace pale pan panel
panic pant paper parade parent park part participant participate particular partly partner party
pass passage passenger passion past patch path patience patient pattern pause pay payment peace
peak peanut peer penalty pencil people pepper per percent perfect perform perhaps period
permanent permit person personal perspective persuade pet phase phenomenon philosophy phone
photo photograph phrase physical piano pick picture pie piece pig pigeon pile pilot pin pink
pioneer pipe pitch place plain plan plane planet planning plant plastic plate platform play
player please pleasure plenty plot plus pocket poem poet point pole police policy political
politically poll pollution pool poor pop popular population porch pore pork port portrait pose
position positive possess possibility post pot potato potential pound pour poverty powder power
practical practice praise pray precisely predict prefer pregnancy premise premium preparation
prepare presence present president press pressure pretend prevent previous price pride priest
primarily prime principal print prior prison private prize probably problem procedure proceed
process produce product profession professor profile profit program progress project promise
promote prompt proof proper property proposal propose prospect protect proud prove provide
province psychology public publication publish pull pulse pump punishment pupil purchase pure
purple purpose pursue push put puzzle qualify quality quarter quickly quiet quit quite quota
quote race racial radio rail rain raise range rank rapid rare rate rather ratio raw reach react
read ready real realm rear reason rebel recall receive recent recently recession recipe
recognition recognize recommend record recover recruit reduce refer reflect reform refrigerator
refuse regard region register regret regular regulate reinforce reject relate relation
relationship relative relax release relevant relief religion rely remain remember remind remote
remove render rent repair repeat replace reply report represent republic request require rescue
research resemble reservation resident resist resolution resolve resort resource respect respond
response responsibility rest restaurant restore restrict result resume retain retire return
union reveal revenue reverse review revolution reward rice rich rid ride rifle right ring riot
rise risk rival river road robot rock rocket role roll romantic roof room root rope rose rough
roughly round route routine row rub rude rule rumor run rural rush russian sacred sad safe sail
saint sake salad salary sale salt same sample sanction sand satisfy sauce save saving say scale
scandal scared scenario scene schedule scheme scholar school science scope score scratch scream
screen script sea search season seat second secret section sector secure security see seed seek
seem segment seize select self sell senate send senior sense sensitive sentence separate sequence
series serious serve service session set setting settle settlement seven several severe sex
sexual shade shadow shake shall shame shape share sharp she sheep sheet shelf shell shelter shift
shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shower shut
sick side sigh sight sign signal significance significant silence silent silk silly silver
similar simple simply sin since sing single sink sir sister sit site situation six size ski
skill skin slave sleep slice slide slight slim slip slope slow small smart smell smile smoke
smooth snake snap snow so soccer social society sock sodium soft soil solar soldier solid
solution solve some somebody somehow someone something sometimes son song soon sophisticated
sorry sort soul sound soup source south southern space spare speak speaker special species
specific speech speed spend sphere spin spirit spiritual split spokesman sponsor spoon sport
spot spread spring square squeeze stability stable staff stage stair stake stand star stare
start state statement station status stay steady steal steam steel steep steer stem step stick
still stir stock stomach stone stop storage store storm story stove straight strain strange
strategic strategy stream street strength strengthen stress stretch strict strike string strip
stroke strong structure struggle student studio study stuff stupid style subject submit
subsequent substance succeed such sudden suffer sufficient sugar suggest suicide suit summer
super supermarket supply support suppose supreme sure surface surgery surprise surround survey
survive suspect sustain swear sweat sweep sweet swim swing switch symbol symptom system table
tackle tactic tail take tale talent talk tall tank tap tape target task taste tax taxpayer tea
teach team tear technical technology teen telephone telescope temperature temporary ten tend
tension tent term terrible territory terror test text than thank theater their theme themselves
theory therapy there therefore these they thick thief thin thing think third this those though
thought thousand threat three throat through throughout throw thumb thus ticket tide tie tight
tile till timber time tin tiny tip tire tired title tobacco today toe together tomato tomorrow
ton tongue tonight too tool tooth top topic toss total touch tough tour toward towel tower town
toy trace track trade tradition traffic trail train transfer transform transition translate
transportation travel treat treatment treaty tree trend trial tribe trick trigger trip troop
trouble truck true truly trunk trust truth try tube tumor tune tunnel turn twelve twenty twice
twin two type typical ugly ultimate ultimately unable uncertain uncle under undergo understand
unemployment unexpected unfortunately uniform union unique unit united universe university
unknown unless unlike unlikely until unusual up upon upper upset urban urge us use used useful
user usual utility vacant vacation valley valuable value van various vary vast vegetable vehicle
vendor venture verbal verdict version versus very vessel veteran via victim victory video view
village violate violence violent virtually virus visible vision visit visitor visual vital
vitamin vocal voice volume volunteer vote voter vs vulnerable wage wait wake walk wall wander
want war warm warn wash waste watch water wave way wealth wealthy weapon wear weather weave web
website wedding week weekend weigh welcome welfare well west western wet what whatever wheat
wheel when whenever where whereas whether which while whip whisper white who whole whom whose
why wide widely wife wild will willing win wind window wine wing winner winter wipe wire wisdom
wise wish with withdraw within without witness wolf woman wonder wonderful wood wooden word work
worker working works workshop world worried worry worse worship worth would wound wrap wrist
write writer wrong yard yeah year yell yellow yes yesterday yet yield you young your yours
yourself youth zone zoo
cheep creed shone phony bleep dread hears beads atone toner tones hoard hoist foist moist
joist cheat breed honey bears leads lands hands heard boars sheep sheer shear heath heals
heats hoary lends bands bends hones bones cones bonds stars start smart`;

const SET_BY_LENGTH = new Map();
for (const [length, packed] of [[3, LIST_3], [4, LIST_4], [5, LIST_5]]) {
  const set = new Set();
  for (const word of packed.split(/\s+/)) {
    if (word.length === length) set.add(word);
  }
  SET_BY_LENGTH.set(length, set);
}

/** True when `word` is in the dictionary for its length. */
export function isWord(word) {
  const set = SET_BY_LENGTH.get(word.length);
  return set !== undefined && set.has(word);
}

/** How many words the dictionary holds at `length` (0 for lengths the game never uses). */
export function dictionarySize(length) {
  const set = SET_BY_LENGTH.get(length);
  return set === undefined ? 0 : set.size;
}
