/* Everything you can buy and everything that attacks. Tune the game here. */

/* Tools. c = coin price, gem = gem price, s = strength, w = half-width, dp = half-depth, dur = durability.
   back = how hard bounced attacks hit bosses (tools never hurt bosses themselves), coin = coin multiplier, cut = destroys attacks, slow = slows attacks nearby, metal = magnets pull it hard.
   fix = coins for a full repair (60% of the price unless given). Gem tools are never lost: at zero they just need repairing. */
const SHIELDS = [
 {id:'cushion',n:'Couch cushion',c:15,w:32,dp:20,s:1,dur:45,d:'Free if you have nothing else.'},
 {id:'box',n:'Cardboard box',c:40,w:38,dp:24,s:1,dur:85,d:'This way up.'},
 {id:'racket',n:'Tennis racket',c:80,w:36,dp:20,s:1,dur:150,back:1.6,d:'Great backhand.'},
 {id:'pan',n:'Frying pan',c:130,w:36,dp:29,metal:1,s:2,dur:230,back:2,d:'Bounces attacks back twice as hard.'},
 {id:'bat',n:'Baseball bat',c:190,w:42,dp:10,s:2,dur:270,back:2.5,d:'Swing for the fences.'},
 {id:'brolly',n:'Umbrella',c:260,w:54,dp:24,s:2,dur:320,d:'Nice and wide.'},
 {id:'board',n:'Skateboard',c:350,w:46,dp:17,s:3,dur:420,back:1.5,d:'Gnarly protection.'},
 {id:'lid',n:'Bin lid',c:460,w:46,dp:40,metal:1,s:4,dur:560,d:'Tough enough for anvils.'},
 {id:'door',n:'Car door',c:720,w:58,dp:28,metal:1,s:4,dur:760,d:'Window still works.'},
 {id:'stop',n:'Stop sign',c:900,w:48,dp:41,metal:1,s:4,dur:900,back:2.2,d:'Attacks have to obey it.'},
 {id:'riot',n:'Riot shield',c:1250,w:60,dp:21,s:5,dur:1200,d:'Handles lasers.'},
 {id:'heater',n:'Knight\'s shield',c:1700,w:56,dp:32,metal:1,s:5,dur:1600,back:1.5,d:'Forged for this.'},
 {id:'manhole',n:'Manhole cover',c:2300,w:52,dp:45,metal:1,s:6,dur:2200,back:2,d:'Stops meteors cold.'},
 {id:'blade',n:'Laser blade',c:2600,w:66,dp:11,s:6,dur:2700,coin:1.5,cut:1,d:'Slices attacks for 1.5x coins.'},
 {id:'vault',n:'Vault door',c:3800,w:62,dp:32,metal:1,s:8,dur:4300,d:'Shrugs off pianos.'},
 {id:'glove',n:'Gravity glove',c:5200,w:72,dp:32,s:8,dur:5200,slow:1,d:'Attacks near it slow to a crawl.'},
 {id:'field',n:'Force field',c:7500,w:84,dp:24,s:10,dur:7000,slow:1,d:'Huge hard-light wall.'},
 {id:'crystal',n:'Crystal shield',gem:6,fix:1800,w:64,dp:30,s:7,dur:2600,back:2,coin:1.5,d:'Boss gems, fused together.'},
 {id:'hammer',n:'Comet hammer',gem:12,fix:3200,w:60,dp:32,s:10,dur:4500,back:5,d:'Bounces attacks back five times harder.'},
 {id:'dragon',n:'Dragon shield',gem:20,fix:4500,w:86,dp:38,s:12,dur:8000,back:3,coin:2,d:'Stops anything. Double coins.'}];

const ARMOR = [
 {id:'sweater',n:'Wool sweater',c:150,r:.12,d:'Grandma made it. 12% less damage.'},
 {id:'pads',n:'Hockey pads',c:450,r:.25,d:'25% less damage.'},
 {id:'knight',n:'Knight plate',c:1900,r:.4,d:'40% less damage.'},
 {id:'mech',n:'Mech suit',c:7500,r:.55,d:'55% less damage, and it glows.'},
 {id:'star',n:'Starlight armor',gem:16,r:.68,d:'68% less damage. Made of actual star.'}];

const HELP = [
 {id:'goose',n:'Guard goose',c:250,d:'Bites attacks near the floor. Upgrades let him bite heavier ones.'},
 {id:'drone',n:'Shield drone',c:500,d:'Circles Buddy and bumps attacks away.'},
 {id:'turret',n:'Ceiling turret',c:900,d:'Shoots attacks out of the air.'},
 {id:'coil',n:'Zap coil',c:1800,d:'Shocks several attacks at once, then recharges.'}];

const GADG = [
 {id:'soup',n:'Hot soup',s:'Soup',c:40,heal:30,d:'Heals 30 health.'},
 {id:'kit',n:'First aid',s:'Aid',c:110,heal:100,d:'Full health, all patched up.'},
 {id:'tape',n:'Duct tape',s:'Tape',c:90,d:'Mends 500 durability on the tool in use, mid-wave.'},
 {id:'bubble',n:'Bubble',c:70,d:'Nothing gets in for 5 seconds.'},
 {id:'clock',n:'Slow-mo',s:'Slow',c:60,d:'Slows time for 6 seconds.'},
 {id:'horn',n:'Air horn',s:'Horn',c:110,d:'Blasts everything off the screen.'},
 {id:'giant',n:'Giant potion',s:'Giant',gem:2,d:'Your tool grows huge for 12 seconds. It stops anything and doesn\'t wear out.'},
 {id:'gold',n:'Golden hour',s:'Gold',gem:2,d:'Triple coins for 30 seconds.'},
 {id:'decoy',n:'Cardboard Buddy',s:'Decoy',gem:3,d:'Attacks go for the cutout for 12 seconds. Bosses aren\'t fooled.'},
 {id:'hole',n:'Black hole',s:'Hole',gem:3,d:'Swallows attacks for 6 seconds, but not a boss\'s own.'},
 {id:'angel',n:'Second chance',s:'Saved',gem:5,auto:1,d:'Works by itself: if Buddy is flattened, he gets back up with 50 health. Once per wave or run.'}];

/* Cosmetics: [id, name, coins] or [id, name, 0, gems]. The art for each id lives in art.js. */
const STYLE = {
 hat:['Hats',[['party','Party hat',60],['beanie','Beanie',80],['cap','Baseball cap',90],['cone','Traffic cone',120],['propel','Propeller cap',160],['chef','Chef hat',200],['flower','Flower crown',240],['hard','Hard hat',280],['bucket','Bucket',300],['cowboy','Cowboy hat',450],['top','Top hat',520],['pirate','Pirate hat',600],['wizard','Wizard hat',750],['viking','Viking helmet',900],['duck','Head duck',1200],['crown','Crown',4000],['halo','Halo',0,5],['astro','Space helmet',0,8]]],
 eye:['Glasses',[['round','Round glasses',60],['nerd','Taped glasses',90],['shades','Sunglasses',140],['three','3D glasses',160],['heart','Heart glasses',220],['patch','Eye patch',240],['starry','Star glasses',320],['monocle','Monocle',480],['goggles','Goggles',560],['snorkel','Snorkel mask',650],['visor','Laser visor',0,5]]],
 shirt:['Shirts',[['stripe','Striped tee',60],['polka','Polka dots',90],['jersey','Team jersey',140],['tie','Tie-dye',180],['overall','Overalls',230],['rain','Raincoat',280],['aloha','Beach shirt',340],['flannel','Flannel',380],['lab','Lab coat',460],['bones','Skeleton tee',520],['leather','Leather jacket',800],['tux','Tuxedo',1300],['prison','Jailbird stripes',420],['goldj','Gold jacket',0,5],['galaxy','Galaxy hoodie',0,6]]],
 glove:['Gloves',[['mitten','Mittens',50],['rubber','Rubber gloves',80],['work','Work gloves',110],['oven','Oven mitts',150],['boxing','Boxing gloves',300],['bone','Skeleton gloves',340],['foam','Foam fingers',420],['claw','Lobster claws',700],['spike','Spiked cuffs',820],['goldg','Gold gloves',0,3]]],
 shoe:['Shoes',[['sneak','Sneakers',60],['sandal','Socks and sandals',80],['wader','Rain boots',110],['bunny','Bunny slippers',200],['clog','Wooden clogs',240],['west','Cowboy boots',360],['flip','Flippers',420],['skate','Roller skates',600],['moon','Moon boots',850],['spring','Spring shoes',1100],['jets','Rocket boots',0,5]]],
 back:['Back',[['cape','Red cape',200],['pack','School backpack',260],['shell','Turtle shell',480],['butter','Butterfly wings',700],['batw','Bat wings',900],['key','Wind-up key',1000],['angel','Angel wings',0,6],['jetp','Jetpack',0,7]]],
 fab:['Fabric',[['sky','Sky felt',0],['mint','Mint felt',120],['rose','Rose felt',120],['coal','Charcoal felt',180],['zebra','Zebra print',450],['leo','Leopard print',500],['denim','Denim',380],['melon','Watermelon',620],['cosmic','Cosmic cloth',0,6],['golden','Cloth of gold',0,10]]]};
for (const k in STYLE) STYLE[k][1] = STYLE[k][1].map(([id,n,c,gem]) => ({id,n,c,gem,slot:k}));

/* Attacks. from = first wave, h = strength needed to stop it, mark = the damage it leaves on Buddy. */
const ATK = {
 tomato:{n:'Tomatoes',from:1,dmg:6,h:1,r:14,v:185,c:3,arc:1,mark:['splat']},
 punch:{n:'Boxing gloves',from:2,dmg:8,h:1,r:19,v:225,c:4,mark:['bruise']},
 arrow:{n:'Arrows',from:3,dmg:8,h:1,r:9,v:370,c:5,warn:.7,mark:['arrow']},
 brick:{n:'Bricks',from:4,dmg:12,h:2,r:16,v:205,c:6,arc:1,mark:['tear']},
 bomb:{n:'Bombs',from:6,dmg:22,h:1,r:16,v:200,c:9,arc:1,mark:['soot','tear','soot']},
 wasp:{n:'Wasps',from:7,dmg:7,h:1,r:13,v:120,c:7,mark:['bump']},
 anvil:{n:'Anvils',from:8,dmg:23,h:4,r:23,v:0,c:12,warn:.9,drop:1,mark:['bump','bruise','tear']},
 saw:{n:'Saw blades',from:9,dmg:15,h:3,r:22,v:215,c:11,floor:1,mark:['gash']},
 rocket:{n:'Rockets',from:11,dmg:20,h:3,r:14,v:175,c:14,mark:['soot','soot','tear']},
 magnet:{n:'Magnets',from:12,dmg:0,h:1,r:24,v:0,c:14,warn:.8,mark:[]}, /* never hits Buddy: it drags your tool out of place */
 laser:{n:'Lasers',from:13,dmg:26,h:5,r:0,v:0,c:16,mark:['scorch']},
 meteor:{n:'Meteors',from:16,dmg:29,h:6,r:28,v:235,c:22,mark:['soot','gash','soot']},
 piano:{n:'Pianos',from:21,dmg:36,h:8,r:36,v:0,c:34,warn:1.1,drop:1,mark:['key','tear','bump']}};
const BOSS = [{n:'The Big Boot',use:['tomato','brick'],lunge:1},{n:'Captain Cannon',use:['bomb','arrow','punch']},{n:'Sir Chopsticks',use:['wasp','arrow','brick'],lunge:1},{n:'The Mothership',use:['laser','rocket','meteor']}];
const ROOMS = [['#d63a34','#b92a2c','#f7a94b','#fff0b8','#8b4a2b','#743a22'],['#1f7f86','#176870','#f58b73','#ffe2a8','#a8653a','#8d512d'],['#e88a1f','#cf7414','#8fd3d6','#fffbe0','#6f3b2c','#5b2e23'],['#8a2d5c','#74234c','#2b2f6b','#ffe9a6','#b1643c','#95502f']];

/* Voice lines. Put sound files in voice/ and list them under the event that should play them,
   for example hurt:['voice/ow-1.mp3','voice/ow-2.mp3']. One is picked at random. Empty = silent. */
const VOICE = {hurt:[],panic:[],cheer:[],buy:[],heal:[],broke:[],ko:[],poke:[]};
const LINES = {
 hurt:['Ow!','My stitches!','Not the face!','Hey!','I felt that!','That was my good side!'],
 panic:['Aaaah!','Why me?!','Help! Help! Help!','Run run run!','Not today!','I\'m too soft for this!'],
 cheer:['My hero!','You\'re good at this','Again! Again!','Untouchable!'],
 buy:['Ooh, for me?','I look incredible','Now we\'re talking','Good thinking'],
 heal:['Much better','Good as new. Ish.','Ahh, that\'s nice'],
 broke:['It broke! IT BROKE!','Grab something else!','We need a new one!'],
 ko:['Tell my stuffing… I love it'],
 poke:['Hehe!','That tickles','Ready when you are','Please don\'t drop me']};
