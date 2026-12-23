import {R2_19_RECIPES} from './r2-19-fusion-completion.js';
const r219Cards=R2_19_RECIPES.map(p=>p.id);
import {BLAST_EMPEROR,NUCLEAR_NUT} from './r84-originals.js';
import {R82_TRAVEL_CARDS} from './r82-giants.js';
import {PVZ2_IDS} from './r53-plants.js';
import {R2_119_RECIPE_IDS} from './r2-119-shadow-family.js';
import {PEA_FAMILY_IDS} from './r2-68-pea-family.js';
import {XC_NUT,TRAVEL_ORDER,travelTitle,travelTarget,TRAVEL_TARGETS,TRAVEL_SUBTYPE_IDS} from './r52-data.js';
import {SURVIVAL_ROUNDS,isSurvival,survivalLevel,survivalHas,classicSavePrefix} from './classic-travel.js';
// Classic adventure, not the independent 4.2 Parallel Time mode.
// BWIKI level 1 (2026-06-26) and level 2 (2026-03-29).
// Exact spawn timing/count/order and level 2 deck/tutorial completion trigger are provisional.
import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID,FULL_LINE_CHALLENGE_ID,FULL_LINE_SHOOTER,FULL_LINE_CANNON_CHALLENGE_ID,FULL_LINE_CANNON,THUNDER_SHATTER_CHALLENGE_ID} from './r88-mystery.js';
import {ICE_ELECTRIC,DOOM_THUNDER,SHATTER,THUNDER_SHATTER,THUNDER_MUSHROOM,THUNDERSTORM_MUSHROOM} from './r2-3-combat.js';
import {WIND_SUN,WIND_EMPEROR} from './r2-6-wind-sun.js';
const day={map:'day',sourceRows:5,sourceCols:10,initialSun:500,sunCap:50000,initialCoins:3000,coinCap:99999,flags:1};
export const ADVENTURE_ONE=Object.freeze({...day,
 id:'adventure-1',number:1,name:'冒险模式 第1关',reward:'cherry',
 deckIds:Object.freeze(['sun','pea']),enemy:'normal',enemies:Object.freeze(['normal']),
 spawnCount:10,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第1关'
});
export const ADVENTURE_TWO=Object.freeze({...day,
 id:'adventure-2',number:2,name:'冒险模式 第2关',reward:'wall',
 deckIds:Object.freeze(['sun','pea','cherry']),enemies:Object.freeze(['normal','cone']),
 spawnCount:12,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第2关'
});
// The level identities, flags, rewards and enemies come from BWIKI (2026-03-29 / 04).
// Exact wave timing, card restrictions and tutorial completion conditions remain provisional.
export const ADVENTURE_THREE=Object.freeze({...day,
 id:'adventure-3',number:3,name:'冒险模式 第3关',reward:'glove',flags:2,
 deckIds:Object.freeze(['sun','pea','cherry','wall']),enemies:Object.freeze(['normal','cone','bucket']),
 spawnCount:18,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第3关'
});
export const ADVENTURE_FOUR=Object.freeze({...day,
 id:'adventure-4',number:4,name:'冒险模式 第4关',reward:'potato',flags:2,
 deckIds:Object.freeze(['sun','pea','cherry','wall']),enemies:Object.freeze(['normal','cone','pole']),
 spawnCount:18,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第4关'
});
// Level 5 metadata verified against BWIKI; deck and spawn sequence are provisional.
export const ADVENTURE_FIVE=Object.freeze({...day,
 id:'adventure-5',number:5,name:'冒险模式 第5关',reward:'chomper',flags:2,tutorial:false,
 deckIds:Object.freeze(['sun','pea','cherry','wall','potato']),enemies:Object.freeze(['normal','cone','bucket','pea-zombie']),
 spawnCount:24,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第5关'
});
// BWIKI level 6 (2025-07-12): exact enemy pool and resources; wave schedule provisional.
export const ADVENTURE_SIX=Object.freeze({...day,
 id:'adventure-6',number:6,name:'冒险模式 第6关',reward:'gift-box',flags:2,tutorial:false,
 deckIds:Object.freeze(['sun','pea','cherry','wall','potato','chomper']),enemies:Object.freeze(['normal','cone','bucket','diamond-box']),
 spawnCount:18,spawnInterval:10,source:'https://wiki.biligame.com/pvzrh/冒险模式_第6关'
});
// Levels 7-10 are finite playable previews. Exact 4.2 wave tables remain to be verified.
const starter=['sun','pea','cherry','wall','potato','chomper'];
const withGift=[...starter,'gift-box'];
function levelDef(number,reward,flags,deckIds,enemies,spawnCount,spawnInterval=9,extra={}){
 return Object.freeze({...day,id:'adventure-'+number,number,name:'冒险模式 第'+number+'关',reward,flags,deckIds:Object.freeze(deckIds),enemies:Object.freeze(enemies),spawnCount,spawnInterval,tutorial:false,source:'https://wiki.biligame.com/pvzrh/冒险模式_第'+number+'关',...extra});
}
export const ADVENTURE_SEVEN=levelDef(7,null,3,withGift,['normal','cone','bucket','diamond-box','cherry-newspaper'],24,9,{tutorial:true});
export const ADVENTURE_EIGHT=levelDef(8,'tallnut',3,withGift,['normal','bucket','screen','iron-pea-zombie','iron-nut-zombie'],27);
export const ADVENTURE_NINE=levelDef(9,['endoflame','puff'],3,[...withGift,'tallnut'],['normal','cone','bucket','pole','diamond-box','iron-nut-zombie','cherry-nut-zombie','cherry-newspaper'],30,8,{tutorial:true});
export const ADVENTURE_TEN=levelDef(10,'fume',1,[...withGift,'tallnut','puff','endoflame'],['normal','cone'],12,9,{map:'night',initialSun:150,tutorial:true});
// BWIKI: map, initial resources, flags, enemy identities and rewards.
 // Exact enemy schedules and selectable card limits need runtime comparison.
const nightDeck=['sun','pea','wall','cherry','puff','fume','endoflame','chomper'];
export const ADVENTURE_ELEVEN=levelDef(11,['hypno','gravebuster'],1,nightDeck,['normal','cone','screen'],15,9,{map:'night',initialSun:150});
export const ADVENTURE_TWELVE=levelDef(12,'fertilizer',1,[...nightDeck,'hypno','gravebuster'],['normal','cone','newspaper','football'],16,9,{map:'night',initialSun:150});
// BWIKI levels 13/14: confirmed night, two flags, rewards and enemy identities.
// Deck and temporary spawn schedules remain previews.
export const ADVENTURE_THIRTEEN=levelDef(13,'scaredy',2,[...nightDeck,'hypno','gravebuster'],['normal','cone','pole','newspaper','football'],22,9,{map:'night',initialSun:150,tutorial:true});
export const ADVENTURE_FOURTEEN=levelDef(14,'ice-shroom',2,['sun','pea','wall','puff','fume','chomper','hypno','gravebuster','scaredy','endoflame'],['normal','cone','bucket','pole','newspaper','football'],24,9,{map:'night',initialSun:150});
export const ADVENTURE_FIFTEEN=levelDef(15,'doom',2,['sun','pea','wall','puff','fume','chomper','hypno','gravebuster','scaredy','ice-shroom'],['normal','cone','bucket','newspaper','football','dancer','pole'],28,9,{map:'night',initialSun:150,tutorial:true});
// BWIKI levels 16–18: night, 5x10, three flags and documented rewards.
// Missing special enemies, gift card and exact tutorial/wave order remain migration gaps.
const lateNight=['sun','wall','pea','puff','fume','hypno','gravebuster','scaredy','ice-shroom','doom'];
export const ADVENTURE_SIXTEEN=levelDef(16,'zombie-gift-box',3,lateNight,['normal','cone','bucket','newspaper','football','dancer'],33,9,{map:'night',initialSun:150});
export const ADVENTURE_SEVENTEEN=levelDef(17,'gloom',3,lateNight,['normal','cone','bucket','newspaper','dancer'],36,8,{map:'night',initialSun:150});
export const ADVENTURE_EIGHTEEN=levelDef(18,'lilypad',3,['sun','wall','puff','fume','gloom','hypno','gravebuster','scaredy','ice-shroom','doom'],['normal','cone','bucket','screen','newspaper','diamond-box','football'],39,8,{map:'night',initialSun:150});
export const ADVENTURE_19=levelDef(19,'squash',1,["sun","pea","lilypad","wall","cherry"],["normal","cone"],12,9,{map:'pool',sourceRows:6,initialSun:300});
export const ADVENTURE_20=levelDef(20,'threepeater',1,["sun","pea","lilypad","wall","cherry","squash"],["normal","cone","football"],15,9,{map:'pool',sourceRows:6,initialSun:300});
export const ADVENTURE_21=levelDef(21,'tangle',2,["sun","pea","lilypad","wall","cherry","squash","threepeater"],["normal","cone","bucket","snorkel"],22,9,{map:'pool',sourceRows:6,initialSun:300});
export const ADVENTURE_22=levelDef(22,'jalapeno',2,["sun","pea","lilypad","wall","cherry","squash","threepeater","tangle"],["normal","cone","pole","newspaper"],24,9,{map:'pool',sourceRows:6,initialSun:300});
export const ADVENTURE_23=levelDef(23,'spikeweed',3,["sun","pea","lilypad","wall","cherry","squash","threepeater","tangle","jalapeno"],["normal","cone","bucket","newspaper","bobsled"],30,9,{map:'pool',sourceRows:6,initialSun:300});
// BWIKI pool 24–27; enemy subsets and wave timings are migration previews.
const latePool=['sun','pea','lilypad','wall','squash','threepeater','tangle','jalapeno','spikeweed','torch'];
export const ADVENTURE_24=levelDef(24,'torch',3,latePool.filter(id=>id!=='torch'),['normal','cone','bucket','screen'],33,9,{map:'pool',sourceRows:6,initialSun:300});
export const ADVENTURE_25=levelDef(25,'spikerock',4,latePool,['normal','cone','bucket','screen'],40,8,{map:'pool',sourceRows:6,initialSun:300});
export const ADVENTURE_26=levelDef(26,null,4,['sun','pea','lilypad','wall','threepeater','tangle','jalapeno','spikeweed','torch','spikerock'],['normal','cone','bucket','zomboni','bobsled'],40,8,{map:'pool',sourceRows:6,initialSun:300});
export const ADVENTURE_27=levelDef(27,'seashroom',4,['lilypad','wall','threepeater','tangle','squash','jalapeno','spikeweed','torch'],['normal','cone','snorkel','dolphin','zomboni','bobsled'],44,8,{map:'pool',sourceRows:6,initialSun:0,conveyor:true});
// BWIKI 28–30: fog 6x10, 150 sun. Temporary wave schedules.
const fog={map:'fog',sourceRows:6,initialSun:150};
const fogDeck=['sun','pea','lilypad','wall','seashroom','puff','fume','torch','spikerock'];
export const ADVENTURE_28=levelDef(28,'plantern',1,fogDeck,['normal','cone'],14,9,fog);
export const ADVENTURE_29=levelDef(29,'cactus',1,[...fogDeck,'plantern'],['normal','cone','jack'],16,9,fog);
export const ADVENTURE_30=levelDef(30,'hammer',2,['sun','pea','lilypad','wall','seashroom','puff','plantern','cactus','torch','spikerock'],['normal','cone','newspaper','balloon'],24,9,fog);
// BWIKI 31-45: verified maps, flags, rewards; enemy subsets and timing are previews.
const roof={map:'roof',sourceRows:5,initialSun:300};
export const ADVENTURE_31=levelDef(31,'blover',2,['sun', 'pea', 'lilypad', 'wall', 'puff', 'plantern', 'cactus', 'seashroom', 'ice-shroom'],['normal', 'cone', 'screen', 'newspaper', 'balloon'],24,9,fog);
export const ADVENTURE_32=levelDef(32,'starfruit',3,['sun', 'pea', 'lilypad', 'wall', 'puff', 'plantern', 'cactus', 'blover', 'ice-shroom'],['normal', 'cone', 'bucket', 'jack'],30,9,fog);
export const ADVENTURE_33=levelDef(33,'pumpkin',3,['sun', 'pea', 'lilypad', 'wall', 'puff', 'plantern', 'cactus', 'blover', 'starfruit', 'ice-shroom'],['normal', 'cone', 'pole', 'jack', 'balloon', 'digger'],33,9,fog);
export const ADVENTURE_34=levelDef(34,'magnet',4,['sun', 'pea', 'lilypad', 'wall', 'pumpkin', 'plantern', 'cactus', 'blover', 'starfruit', 'ice-shroom'],['normal', 'cone', 'jack', 'digger', 'balloon'],40,8,fog);
export const ADVENTURE_35=levelDef(35,'cattail',4,['sun', 'pea', 'lilypad', 'wall', 'pumpkin', 'plantern', 'cactus', 'blover', 'starfruit', 'magnet'],['normal', 'cone', 'bucket', 'screen', 'iron-nut-zombie'],44,8,fog);
export const ADVENTURE_36=levelDef(36,'cabbage',4,['lilypad', 'ice-shroom', 'seashroom', 'plantern', 'cactus', 'starfruit', 'blover', 'pumpkin', 'magnet'],['normal', 'cone', 'bucket', 'jack', 'balloon', 'digger'],44,8,{...fog,initialSun:0,conveyor:true,conveyorInterval:4});
export const ADVENTURE_37=levelDef(37,'flowerpot',1,['sun', 'cabbage', 'wall', 'cherry', 'pea'],['normal', 'cone'],14,9,roof);
export const ADVENTURE_38=levelDef(38,'kernel',1,['sun', 'flowerpot', 'cabbage', 'wall', 'pea', 'cherry'],['normal', 'cone', 'pogo'],16,9,roof);
export const ADVENTURE_39=levelDef(39,'garlic',2,['sun', 'flowerpot', 'cabbage', 'kernel', 'wall', 'pea', 'cherry'],['normal', 'cone', 'bucket'],24,9,roof);
export const ADVENTURE_40=levelDef(40,'umbrella',2,['sun', 'flowerpot', 'cabbage', 'kernel', 'wall', 'pea', 'garlic', 'cherry'],['normal', 'cone', 'bucket', 'screen', 'iron-nut-zombie', 'ladder'],28,9,roof);
export const ADVENTURE_41=levelDef(41,'marigold',3,['sun','pea','flowerpot','cabbage','kernel','umbrella','wintermelon','marigold'],['normal','cone','bungee','catapult','garg'],36,8,{...roof,source:'https://wiki.biligame.com/pvzrh/冒险模式_第41关'});
export const ADVENTURE_42=levelDef(42,'melon',3,['sun','pea','flowerpot','cabbage','kernel','melon','umbrella','wintermelon','marigold'],['normal','cone','bucket','catapult','pogo'],36,8,{...roof,source:'https://wiki.biligame.com/pvzrh/冒险模式_第42关'});
export const ADVENTURE_43=levelDef(43,'cobcannon',4,['sun','pea','flowerpot','cabbage','kernel','melon','umbrella','wintermelon','cobcannon','marigold'],['normal','cone','bucket','iron-nut-zombie','garg'],42,8,{...roof,source:'https://wiki.biligame.com/pvzrh/冒险模式_第43关'});
export const ADVENTURE_44=levelDef(44,null,4,['sun','pea','flowerpot','cabbage','kernel','melon','umbrella','wintermelon','cobcannon','marigold'],['normal','cone','bucket','pogo','catapult','garg'],44,7.5,{...roof,source:'https://wiki.biligame.com/pvzrh/冒险模式_第44关'});
export const ADVENTURE_45=levelDef(45,['lightning-onion','clear-spring-chrysanthemum','ice-blade-snow-lotus','frozen-pear','passion-double-cannon','small-pine-stove'],4,['flowerpot','cabbage','kernel','melon','umbrella','ice-shroom','jalapeno'],['normal','cone','pogo','garg','catapult','bungee','ladder','bobsled'],48,7.5,{...roof,initialSun:0,conveyor:true,conveyorInterval:3,required:Object.freeze(['flowerpot','cabbage','kernel','melon','umbrella','ice-shroom','jalapeno']),source:'https://wiki.biligame.com/pvzrh/冒险模式_第45关'});
export const ICE_TUTORIAL_CELLS=Object.freeze([[1,2,'ice-pea'],[1,3,'ice-pea'],[2,5,'v10-ice-fume'],[2,6,'v10-ice-fume'],[3,2,'puff-ice'],[3,3,'puff-ice']].map(Object.freeze));
export const ADVENTURE_LEVELS=Object.freeze([ADVENTURE_ONE,ADVENTURE_TWO,ADVENTURE_THREE,ADVENTURE_FOUR,ADVENTURE_FIVE,ADVENTURE_SIX,ADVENTURE_SEVEN,ADVENTURE_EIGHT,ADVENTURE_NINE,ADVENTURE_TEN,ADVENTURE_ELEVEN,ADVENTURE_TWELVE,ADVENTURE_THIRTEEN,ADVENTURE_FOURTEEN,ADVENTURE_FIFTEEN,ADVENTURE_SIXTEEN,ADVENTURE_SEVENTEEN,ADVENTURE_EIGHTEEN,ADVENTURE_19,ADVENTURE_20,ADVENTURE_21,ADVENTURE_22,ADVENTURE_23,ADVENTURE_24,ADVENTURE_25,ADVENTURE_26,ADVENTURE_27,ADVENTURE_28,ADVENTURE_29,ADVENTURE_30,ADVENTURE_31,ADVENTURE_32,ADVENTURE_33,ADVENTURE_34,ADVENTURE_35,ADVENTURE_36,ADVENTURE_37,ADVENTURE_38,ADVENTURE_39,ADVENTURE_40,ADVENTURE_41,ADVENTURE_42,ADVENTURE_43,ADVENTURE_44,ADVENTURE_45]);
export function adventureFertilizerAvailable(s){return s?.mode==='adventure'&&getAdventureLevel(s.levelId)?.number>=13;}
export const CLASSIC_LEVEL_COUNT=45;
// Separate playable preview. Remaining original enemies/traits are not yet implemented.
export const TRAVEL_ONE=Object.freeze({...day,id:'travel-1',number:1,name:'旅行冒险 第1关（机制预览）',
 initialSun:1000,initialCoins:3000,flags:2,tutorial:false,
 deckIds:Object.freeze(['sun','wall','pea','gatling-pea','doom','doom-gatling']),
 enemies:Object.freeze(['bucket','bobsled','garg']),spawnCount:14,spawnInterval:10,
 source:'https://wiki.biligame.com/pvzrh/旅行冒险_第1关',reward:'travel-solar-emperor',required:Object.freeze(['gatling-pea','doom','doom-gatling']),flagTraits:Object.freeze(['枕戈待旦','核能威慑'])});
export const TRAVEL_TWO=Object.freeze({...day,id:'travel-2',number:2,name:'旅行冒险 第2关（迁移预览）',initialSun:1000,flags:2,tutorial:false,deckIds:Object.freeze(['sun','pea','wall','solar-nut','travel-solar-emperor','gatling-pea','cherry']),required:Object.freeze(['wall','solar-nut','travel-solar-emperor']),enemies:Object.freeze(['bucket','iron-nut-zombie']),spawnCount:18,spawnInterval:10,reward:'travel-frost-gatling',flagTraits:Object.freeze(['无关痛痒','妙手回春']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第2关'});
export const TRAVEL_THREE=Object.freeze({...day,id:'travel-3',number:3,name:'旅行冒险 第3关（迁移预览）',map:'night',initialSun:300,flags:2,tutorial:false,deckIds:Object.freeze(['sun','wall','puff','travel-gatling-puff','ice-shroom','travel-frost-gatling','gravebuster']),required:Object.freeze(['travel-gatling-puff','ice-shroom','travel-frost-gatling']),enemies:Object.freeze(['bucket','dancer']),spawnCount:20,spawnInterval:10,reward:'hypno-emperor',flagTraits:Object.freeze(['势如破竹','冻彻心扉']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第3关'});
export const TRAVEL_FOUR=Object.freeze({...day,id:'travel-4',number:4,name:'旅行冒险 第4关（迁移预览）',map:'night',initialSun:300,flags:2,tutorial:false,deckIds:Object.freeze(['sun','wall','puff','hypno','hypno-emperor','gravebuster','doom']),required:Object.freeze(['hypno','hypno-emperor']),enemies:Object.freeze(['bucket','garg']),spawnCount:24,spawnInterval:9,reward:'travel-calamity',flagTraits:Object.freeze(['撒豆成兵','精兵强将']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第4关'});
export const TRAVEL_FIVE=Object.freeze({...day,id:'travel-5',number:5,name:'旅行冒险 第5关（迁移预览）',map:'night',initialSun:300,flags:3,tutorial:false,deckIds:Object.freeze(['sun','wall','puff','doom-hypno','doom','travel-calamity','gravebuster']),required:Object.freeze(['doom-hypno','doom','travel-calamity']),enemies:Object.freeze(['bucket','dancer','diamond-box']),spawnCount:30,spawnInterval:9,reward:'travel-phoenix',flagTraits:Object.freeze(['可控核聚变','人多势众']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第5关'});
export const TRAVEL_SIX=Object.freeze({...day,id:'travel-6',number:6,name:'旅行冒险 第6关（迁移预览）',map:'pool',sourceRows:6,initialSun:600,flags:2,tutorial:false,deckIds:Object.freeze(['sun','pea','lilypad','wall','charred-three','jalapeno','travel-phoenix','travel-ash-three']),required:Object.freeze(['charred-three','jalapeno','travel-phoenix']),enemies:Object.freeze(['bucket','duck-bucket','snorkel','diamond-box','bobsled']),spawnCount:24,spawnInterval:9,reward:'travel-steel-rock',flagTraits:Object.freeze(['怒火攻心','百步穿杨']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第6关'});
// Level 7 metadata was recorded in R24; exact enemy/wave list and flag order remain provisional.
export const TRAVEL_SEVEN=Object.freeze({...day,id:'travel-7',number:7,name:'旅行冒险 第7关（迁移预览）',map:'pool',sourceRows:6,initialSun:600,flags:3,tutorial:false,deckIds:Object.freeze(['sun','lilypad','pea','spikeweed','spikerock','ice-shroom','jalapeno','travel-ice-rock','travel-fire-rock','travel-steel-rock']),required:Object.freeze(['travel-ice-rock','travel-fire-rock','travel-steel-rock']),enemies:Object.freeze(['bucket','duck-bucket','zomboni','bobsled']),spawnCount:30,spawnInterval:9,reward:'travel-magic-cattail',flagTraits:Object.freeze(['尸愁之路','百炼成钢']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第7关'});
export const TRAVEL_EIGHT=Object.freeze({...day,id:'travel-8',number:8,name:'旅行冒险 第8关（迁移预览）',map:'fog',sourceRows:6,initialSun:300,flags:2,tutorial:false,deckIds:Object.freeze(['sun','lilypad','pea','wall','cattail','travel-cat-squash','travel-magic-cattail','blover']),required:Object.freeze(['cattail','travel-cat-squash','travel-magic-cattail']),enemies:Object.freeze(['bucket','duck-bucket','iron-pea-zombie','football','dancer','digger']),spawnCount:24,spawnInterval:9,reward:'travel-omni-pumpkin',flagTraits:Object.freeze(['我是梦珞','我也是梦珞']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第8关'});
export const TRAVEL_NINE=Object.freeze({...day,id:'travel-9',number:9,name:'旅行冒险 第9关（迁移预览）',map:'fog',sourceRows:6,initialSun:300,flags:3,tutorial:false,deckIds:Object.freeze(['sun','lilypad','pea','pumpkin','magnet','travel-magnetic-pumpkin','travel-omni-pumpkin','blover','plantern']),required:Object.freeze(['magnet','travel-magnetic-pumpkin','travel-omni-pumpkin']),enemies:Object.freeze(['bucket','duck-bucket','digger']),spawnCount:30,spawnInterval:9,reward:'travel-emerald-umbrella',flagTraits:Object.freeze(['磁力护盾（顺序待核）','磁能科技（顺序待核）']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第9关'});
export const TRAVEL_TEN=Object.freeze({...day,id:'travel-10',number:10,name:'旅行冒险 第10关（迁移预览）',map:'roof',sourceRows:6,initialSun:600,flags:3,tutorial:false,deckIds:Object.freeze(['sun','flowerpot','cabbage','umbrella','wall','travel-cabbage-umbrella','travel-super-umbrella','travel-emerald-umbrella']),required:Object.freeze(['travel-cabbage-umbrella','travel-super-umbrella','travel-emerald-umbrella']),enemies:Object.freeze(['bucket','dancer','catapult','bungee']),spawnCount:33,spawnInterval:9,reward:'travel-money-torch',flagTraits:Object.freeze(['弹射起步','人工智能']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第10关'});
export const TRAVEL_ELEVEN=Object.freeze({...day,id:'travel-11',number:11,name:'旅行冒险 第11关（迁移预览）',map:'roof',sourceRows:6,initialSun:600,flags:2,tutorial:false,deckIds:Object.freeze(['sun','flowerpot','pea','three-torch','goldmagnet','travel-money-torch','gatling-pea','wall']),required:Object.freeze(['three-torch','goldmagnet','travel-money-torch']),enemies:Object.freeze(['bucket']),spawnCount:30,spawnInterval:8,reward:'travel-solar-pot',flagTraits:Object.freeze(['大富翁','挥金如土']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第11关'});
export const TRAVEL_TWELVE=Object.freeze({...day,id:'travel-12',number:12,name:'旅行冒险 第12关（迁移预览）',map:'roof',sourceRows:6,initialSun:600,flags:2,tutorial:false,deckIds:Object.freeze(['sun','flowerpot','pea','marigold','travel-silver-pot','travel-solar-pot','cabbage','cactus','wall']),required:Object.freeze(['travel-silver-pot','sun']),enemies:Object.freeze(['bucket','dancer','balloon','garg']),spawnCount:30,spawnInterval:8,reward:'travel-pharos',flagTraits:Object.freeze(['多多益善','等价交换']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第12关'});
export const TRAVEL_THIRTEEN=Object.freeze({...day,id:'travel-13',number:13,name:'旅行冒险 第13关（迁移预览）',map:'fog',sourceRows:6,initialSun:300,flags:3,tutorial:false,deckIds:Object.freeze(['sun','lilypad','pea','plantern','cactus','umbrella','travel-light-cactus','travel-light-umbrella','travel-pharos','wall']),required:Object.freeze(['travel-light-cactus','travel-light-umbrella','travel-pharos']),enemies:Object.freeze(['bucket','duck-bucket','cherry-newspaper']),spawnCount:36,spawnInterval:8,reward:'travel-iron-team',flagTraits:Object.freeze(['量子护盾','高能射线']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第13关'});
export const TRAVEL_FOURTEEN=Object.freeze({...day,id:'travel-14',number:14,name:'旅行冒险 第14关（迁移预览）',map:'night',initialSun:300,flags:2,tutorial:false,deckIds:Object.freeze(['sun','wall','puff','puff-pea','magnet','travel-iron-puff','travel-iron-team','gravebuster']),required:Object.freeze(['travel-iron-puff','magnet','travel-iron-team']),enemies:Object.freeze(['bucket','iron-nut-zombie','iron-pea-zombie']),spawnCount:32,spawnInterval:8,reward:'travel-magnet-king',flagTraits:Object.freeze(['枪枪爆头','开炮']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第14关'});
export const TRAVEL_FIFTEEN=Object.freeze({...day,id:'travel-15',number:15,name:'旅行冒险 第15关（迁移预览）',map:'night',initialSun:300,flags:3,tutorial:false,deckIds:Object.freeze(['sun','wall','magnet','plantern','cherry','travel-light-magnet','travel-cherry-magnet','travel-magnet-king','gravebuster']),required:Object.freeze(['travel-light-magnet','travel-cherry-magnet','travel-magnet-king']),enemies:Object.freeze(['bucket','iron-pea-zombie','digger']),spawnCount:42,spawnInterval:8,reward:null,flagTraits:Object.freeze(['电磁涡轮','万磁王']),source:'https://wiki.biligame.com/pvzrh/旅行冒险_第15关'});
// Preserve legacy numbering and save keys. These four new named trials complete the 19-name roster.
function namedTrial(number,trialName,deckIds,required,enemies,flagTraits,reward,extra={}){return Object.freeze({...day,id:'travel-'+number,number,trialName,name:'旅行试炼 · '+trialName+'（迁移预览）',initialSun:1000,flags:2,tutorial:false,deckIds:Object.freeze(deckIds),required:Object.freeze(required),enemies:Object.freeze(enemies),spawnCount:24,spawnInterval:8,flagTraits:Object.freeze(flagTraits),reward,source:'https://wiki.biligame.com/pvzrh/旅行关卡',...extra});}
export const TRAVEL_SIXTEEN=namedTrial(16,'核爆樱桃',['sun','pea','wall','cherry','doom-cherry','travel-nuclear-cherry'],['doom-cherry','cherry','travel-nuclear-cherry'],['bucket','garg','diamond-box'],['核能射线','链式反应'],'travel-nuclear-cherry');
export const TRAVEL_SEVENTEEN=namedTrial(17,'窝油帝刺',['sun','pea','wall','spikeweed','kernel','v10-squash-spike','travel-butter-spike','travel-cornveyor'],['v10-squash-spike','travel-butter-spike','travel-cornveyor'],['bucket','zomboni','garg'],['尸稠之路','滑滑梯'],'travel-cornveyor');
export const TRAVEL_EIGHTEEN=namedTrial(18,'死神大嘴花',['sun','pea','wall','doom-chomper','doom-jalapeno','travel-grim-chomper','gatling-pea','puff'],['doom-chomper','doom-jalapeno','travel-grim-chomper'],['bucket','garg','football'],['罪恶之力','深度定制'],'travel-grim-chomper',{map:'night',initialSun:1000});
export const TRAVEL_NINETEEN=namedTrial(19,'烈焰竹龙',['sun','pea','wall','flame-cherry','travel-bamboom','travel-dragon','gatling-pea','cherry'],['flame-cherry','travel-bamboom','travel-dragon'],['bucket','garg','balloon','football','zomboni'],['爆裂连珠','烈火锋芒'],'travel-dragon',{spawnCount:32});
export const TRAVEL_LEVELS=Object.freeze([TRAVEL_ONE,TRAVEL_TWO,TRAVEL_THREE,TRAVEL_FOUR,TRAVEL_FIVE,TRAVEL_SIX,TRAVEL_SEVEN,TRAVEL_EIGHT,TRAVEL_NINE,TRAVEL_TEN,TRAVEL_ELEVEN,TRAVEL_TWELVE,TRAVEL_THIRTEEN,TRAVEL_FOURTEEN,TRAVEL_FIFTEEN,TRAVEL_SIXTEEN,TRAVEL_SEVENTEEN,TRAVEL_EIGHTEEN,TRAVEL_NINETEEN]);
export const MYSTERY_CHALLENGE=Object.freeze({...day,id:MYSTERY_CHALLENGE_ID,number:1,name:'神秘挑战 · 胆小菇王',mystery:true,tutorial:false,map:'night',initialSun:2500,flags:4,spawnCount:96,spawnInterval:4,required:Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,'v10-ice-scaredy']),deckIds:Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,'v10-ice-scaredy','scaredy','sun','hypno','wall','triple-sun']),enemies:Object.freeze(['normal','cone','bucket','normal','football','bucket','dancer','cherry-newspaper','garg','cone','bucket']),flagTraits:Object.freeze([]),reward:'mystery-slot'});
export const CHERRY_MYSTERY_CHALLENGE=Object.freeze({...day,id:CHERRY_CHALLENGE_ID,number:2,name:'神秘挑战 · 樱桃帝瓜',mystery:true,tutorial:false,initialSun:4000,flags:3,spawnCount:72,spawnInterval:5,required:Object.freeze([CHERRY_EMPEROR,'v6-cherry-squash']),deckIds:Object.freeze([CHERRY_EMPEROR,'v6-cherry-squash','cherry','squash','second-cherry','sun','triple-sun','wall']),enemies:Object.freeze(['normal','cone','bucket','football','dancer','bucket','garg','cherry-newspaper','normal','bucket']),flagTraits:Object.freeze([]),reward:'mystery-cherry-emperor'});
export const SPIKE_MYSTERY_CHALLENGE=Object.freeze({...day,id:SPIKE_CHALLENGE_ID,number:3,name:'神秘挑战 · 樱桃帝刺',mystery:true,tutorial:false,initialSun:3500,flags:3,spawnCount:72,spawnInterval:5,required:Object.freeze([CHERRY_SPIKE_EMPEROR,'v6-cherry-spikeweed']),deckIds:Object.freeze([CHERRY_SPIKE_EMPEROR,'v6-cherry-spikeweed','spikeweed','cherry','solar-spike','sun','wall','fivepeater']),enemies:Object.freeze(['normal','cone','bucket','football','dancer','zomboni','garg','bucket']),flagTraits:Object.freeze([]),reward:'mystery-cherry-spike'});
export const SHATTER_MYSTERY_CHALLENGE=Object.freeze({...day,id:SHATTER_CHALLENGE_ID,number:4,name:'神秘挑战 · 碎冰射手',mystery:true,tutorial:false,map:'night',initialSun:4500,flags:3,spawnCount:72,spawnInterval:4.5,required:Object.freeze([SHATTER,ICE_ELECTRIC,DOOM_THUNDER]),deckIds:Object.freeze([SHATTER,ICE_ELECTRIC,DOOM_THUNDER,'electric-pea','ice-shroom','doom','sun','wall','snowpea','fivepeater']),enemies:Object.freeze(['normal','cone','bucket','football','dancer','zomboni','bobsled','garg','cherry-newspaper','iron-pea-zombie']),flagTraits:Object.freeze([]),reward:'mystery-shatter-ice-pea'});
export const WIND_MYSTERY_CHALLENGE=Object.freeze({...day,id:WIND_CHALLENGE_ID,number:5,name:'神秘挑战 · 风皇向日葵',mystery:true,tutorial:false,initialSun:4500,flags:3,spawnCount:72,spawnInterval:4.5,required:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover']),deckIds:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover','sun','triple-sun','wall','fivepeater','snowpea','cherry','spikerock']),enemies:Object.freeze(['normal','balloon','cone','bucket','football','balloon','zomboni','garg','dancer','bucket']),flagTraits:Object.freeze([]),reward:WIND_CHALLENGE_ID});
export const FULL_LINE_MYSTERY_CHALLENGE=Object.freeze({...day,id:FULL_LINE_CHALLENGE_ID,number:6,name:'神秘挑战 · 全线射手',mystery:true,tutorial:false,map:'pool',sourceRows:6,initialSun:6000,flags:4,spawnCount:96,spawnInterval:4.5,required:Object.freeze([FULL_LINE_SHOOTER,'fivepeater','threepeater']),deckIds:Object.freeze([FULL_LINE_SHOOTER,'fivepeater','threepeater','sun','lilypad','wall','pea','cherry','umbrella','ice-shroom']),enemies:Object.freeze(['normal','cone','bucket','duck-cone','duck-bucket','snorkel','bobsled','dolphin','football','zomboni','garg','balloon','cherry-newspaper','iron-pea-zombie','dancer']),flagTraits:Object.freeze([]),reward:FULL_LINE_CHALLENGE_ID});
export const FULL_LINE_CANNON_MYSTERY_CHALLENGE=Object.freeze({...day,id:FULL_LINE_CANNON_CHALLENGE_ID,number:7,name:'神秘挑战 · 全线炮',mystery:true,tutorial:false,map:'pool',sourceRows:6,initialSun:7000,flags:4,spawnCount:104,spawnInterval:4.2,required:Object.freeze([FULL_LINE_CANNON,FULL_LINE_SHOOTER,'coconut-cannon']),deckIds:Object.freeze([FULL_LINE_CANNON,FULL_LINE_SHOOTER,'coconut-cannon','fivepeater','threepeater','sun','lilypad','wall','umbrella','ice-shroom']),enemies:Object.freeze(['normal','cone','bucket','duck-cone','duck-bucket','snorkel','dolphin','bobsled','football','zomboni','garg','balloon','cherry-newspaper','iron-pea-zombie','dancer']),flagTraits:Object.freeze([]),reward:FULL_LINE_CANNON_CHALLENGE_ID});
export const THUNDER_SHATTER_MYSTERY_CHALLENGE=Object.freeze({...day,id:THUNDER_SHATTER_CHALLENGE_ID,number:8,name:'神秘挑战 · 雷神碎冰射手',mystery:true,tutorial:false,map:'night',initialSun:8000,flags:4,spawnCount:104,spawnInterval:4.2,required:Object.freeze([THUNDER_SHATTER,THUNDERSTORM_MUSHROOM,SHATTER]),deckIds:Object.freeze([THUNDER_SHATTER,THUNDERSTORM_MUSHROOM,SHATTER,THUNDER_MUSHROOM,ICE_ELECTRIC,DOOM_THUNDER,'ice-shroom','electric-pea','sun','wall']),enemies:Object.freeze(['bucket','iron-nut-zombie','garg','football','diamond-box','garg','cherry-newspaper','iron-pea-zombie','gold-box','zomboni','obsidian-garg','garg']),flagTraits:Object.freeze([]),reward:THUNDER_SHATTER_CHALLENGE_ID});
export const ALL_TRAVEL_LEVELS=Object.freeze([...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE,FULL_LINE_MYSTERY_CHALLENGE,FULL_LINE_CANNON_MYSTERY_CHALLENGE,THUNDER_SHATTER_MYSTERY_CHALLENGE]);
export const getTravelLevel=id=>ALL_TRAVEL_LEVELS.find(l=>l.id===id)||survivalLevel(id);
export const TRAVEL_MENU_LEVELS=Object.freeze(TRAVEL_ORDER.map(d=>TRAVEL_LEVELS.find(l=>l.id===d.id)));
export const canStartTravel=(id,p)=>ALL_TRAVEL_LEVELS.some(l=>l.id===id);
export function travelUnlocks(level,progress={}){const done=TRAVEL_LEVELS.filter(l=>progress.completedLevels?.includes(l.id));const unlocked=[...new Set([...done.map(l=>travelTarget(l.id)),...(done.map(l=>l.reward).filter(id=>typeof id==='string'&&!id.endsWith('-pending'))),...level.required.filter(id=>id.startsWith('travel-')||TRAVEL_TARGETS.includes(id)),...(level.number===12&&!level.classic?['travel-solar-pot']:[])])];if(unlocked.includes('travel-nuclear-cherry'))unlocked.push(NUCLEAR_NUT);return unlocked;}
export function travelCardPool(level,progress={}){return [...new Set([...level.deckIds,...travelUnlocks(level,progress),...PVZ2_IDS,...PEA_FAMILY_IDS,'ice-electric-pea','doom-thunder','cobcannon',...TRAVEL_SUBTYPE_IDS,...R82_TRAVEL_CARDS,XC_NUT,'solar-cherry-nut','blastlight-nut-shooter','v6-cherry-squash','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','cherry-chomper','nut-chomper','xc-cherry-chomp-nut','cherry-nut','solar-bomb','cherry-shooter','cherry-gatling','super-cherry','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','blover','spikerock','flowerpot','cabbage','kernel','magnet','umbrella','cactus','marigold','cattail','pumpkin','squash','plantern','sun','pea','wall','cherry','potato','puff','fume','long-fume','melon','melon-dart','long-boomerang-shooter','ultimate-melon-dart','torch','ice-shroom','doom','gatling-pea','ice-gatling','travel-gatling-puff','solar-nut','imitation-solar-emperor',BLAST_EMPEROR,'doom-wall','twin-sun','triple-sun','threepeater','fivepeater','wind-dart-shooter','ultimate-dart-emperor','ice-fivepeater','cherry-fivepeater','fivepeater-gatling','solar-spike','v6-cherry-spikeweed','spikeweed','scaredy','solar-scared','hypno-scared','v10-ice-scaredy','solar-pea','solar-pea-trio','solar-blover','gravebuster','hypno','charred-three','jalapeno','travel-ash-three','lilypad','doom-kelp','spicy-kelp','squash-kelp','tangle','garlic','v6-wall-tangle','v6-potato-tangle',...r219Cards,...R2_119_RECIPE_IDS])];}
export function travelDeckIds(level,ids,unlocks=[]){const allowed=new Set([...travelCardPool(level),...unlocks]);if(!Array.isArray(ids)||level.classic&&!ids.length||ids.length>10||new Set(ids).size!==ids.length||!level.required.every(id=>ids.includes(id))||!ids.every(id=>allowed.has(id)))throw new Error('旅行卡组无效：必带卡不能移除，当前界面最多10张');return ids.slice();}
export function battleLevel(s){if(s?.sandbox)return s.sandbox.level;return s?.mode==='adventure'?getAdventureLevel(s.levelId):s?.mode==='travel'?getTravelLevel(s.levelId):null;}
// Source: BWIKI travel traits, 2026-10-08. These modifiers are derived
// from mode and flag progress, so legacy saves require no new schema.
export const TRAVEL_TRAITS=Object.freeze(['熠熠生辉','至极手速','全息制冷','临时补种']);
export function travelTraits(s){if(s?.classic)return s.classic.traits.slice();return s?.mode!=='travel'?[]:[...TRAVEL_TRAITS,...(getTravelLevel(s.levelId)?.flagTraits||[]).slice(0,s.flags)];}
// A cooling paid card can be used early only with the travel trait. Existing free-card rules take priority.
export function temporaryReplant(s,id,special=false){return s?.mode==='travel'&&(special?(s.specialCooldown||0)>0:(s.cooldowns?.[id]||0)>0&&!s.finalRefunds?.[id]&&!s.temporaryCards?.[id]&&!battleLevel(s)?.conveyor)&&(!s.classic||survivalHas(s,'临时补种'));}
export function travelSunValue(s,amount){const value=s?.mode==='travel'&&(!s.classic||survivalHas(s,'熠熠生辉'))?({5:15,15:25,25:50,50:75,75:75}[amount]??amount):amount;return survivalLevel(s?.levelId)?.branch==='classic-curse'?value*4:value;}
export function travelCardCooldown(s,seconds){if(s?.sandbox?.kind==='lab')return 0;const base=s?.mode==='travel'&&(!s.classic||survivalHas(s,'全息制冷'))?seconds/2:seconds;return s?.mode==='travel'&&survivalHas(s,'冷却革命')?base/2:base;}
export function travelGloveCooldown(s,mode,seconds){if(s?.classic){if(survivalHas(s,'至极手速')&&mode==='plant')return 0;return (survivalHas(s,'至极手速')?Math.max(0,seconds-10):seconds)*(survivalHas(s,'极速战备')?.5:1);}return s?.mode==='travel'?(mode==='plant'?0:Math.max(0,seconds-10)):seconds;}
export const TRAVEL_PROGRESS_KEY='pvzxc.travel.progress.v1';
export function travelSaveKey(id=TRAVEL_ONE.id){if(!getTravelLevel(id))throw new Error('未知旅行关卡');if(isSurvival(id))return classicSavePrefix(id)+'.battle.v1';return 'pvzxc.travel.battle.v1'+(id===TRAVEL_ONE.id?'':'.'+id);}
export function readTravelProgress(storage=globalThis.localStorage){
 const read=k=>{try{return JSON.parse(storage.getItem(k)||'null');}catch{return null;}};
 const p=read(TRAVEL_PROGRESS_KEY),done=new Set(ALL_TRAVEL_LEVELS.filter(l=>Array.isArray(p?.completedLevels)&&p.completedLevels.includes(l.id)).map(l=>l.id));
 const best={};for(const l of ALL_TRAVEL_LEVELS){const old=read(travelSaveKey(l.id))?.state;best[l.id]=Math.max(0,Number(p?.bestByLevel?.[l.id])||0,l===TRAVEL_ONE?Number(p?.bestKills)||0:0,old?.mode==='travel'&&old.levelId===l.id&&old.phase==='won'?Number(old.kills)||0:0);if(old?.mode==='travel'&&old.levelId===l.id&&old.phase==='won')done.add(l.id);}
 if(p?.completed===true)done.add(TRAVEL_ONE.id);
 return {completed:done.has(TRAVEL_ONE.id),bestKills:best[TRAVEL_ONE.id],completedLevels:[...done],trophies:[...done],bestByLevel:best};
}
export function recordTravelVictory(s,storage=globalThis.localStorage){if(s?.mode!=='travel'||!getTravelLevel(s.levelId)||isSurvival(s.levelId)||s.phase!=='won')return false;const old=readTravelProgress(storage);const completedLevels=[...new Set([...old.completedLevels,s.levelId])],bestByLevel={...old.bestByLevel,[s.levelId]:Math.max(old.bestByLevel[s.levelId]||0,s.kills||0)};storage.setItem(TRAVEL_PROGRESS_KEY,JSON.stringify({completed:completedLevels.includes(TRAVEL_ONE.id),bestKills:bestByLevel[TRAVEL_ONE.id],completedLevels,trophies:completedLevels,bestByLevel}));return true;}
export const GATLING_SHOT_GAP=.09; // provisional intra-burst spacing; exact 4.2 frame timing not yet measured
export function travelDoomShot(shot,flags){const large=shot%(flags>=2?4:16)===0;return {large,damage:large?1800:300,splash:large?{damage:1800,radius:2.96}:null};}
export function travelDoomInterval(shot,flags){return flags<1&&shot%16===0?4.5:1.5;}
export function rewardLabel(level,getPlant){const reward=travelTarget(level.id)||level.reward;return !reward?'无新卡牌':[reward].flat().map(id=>id==='mystery-cherry-spike'?'神秘卡槽（樱桃帝刺）':id==='mystery-cherry-emperor'?'神秘卡槽（樱桃帝瓜）':id==='mystery-slot'?'神秘卡槽（胆小菇王、胆小菇后）':id==='mystery-shatter-ice-pea'?'神秘卡槽（碎冰射手）':id===WIND_CHALLENGE_ID?'神秘卡槽（风皇向日葵）':id===FULL_LINE_CHALLENGE_ID?'神秘卡槽（全线射手）':id===FULL_LINE_CANNON_CHALLENGE_ID?'神秘卡槽（全线炮）':id===THUNDER_SHATTER_CHALLENGE_ID?'神秘卡槽（雷神碎冰射手）':id==='glove'?'手套':id==='fertilizer'?'肥料':id==='hammer'?'锤子（工具待迁移）':id==='zombie-gift-box'?'僵尸盲盒（卡牌待迁移）':getPlant(id)?.name||id).join('、');}
export function adventureGloveAvailable(s){return s?.mode!=='adventure'||getAdventureLevel(s.levelId)?.number>=4;}
export function getAdventureLevel(id){return ADVENTURE_LEVELS.find(l=>l.id===id)||null;}
export function adventureEnemy(level,index){
 // Only documented enemy identities; this is a temporary playtest sequence.
 if(level===ADVENTURE_SIX)return level.enemies[[0,0,1,0,2,3][index%6]];
 if(level===ADVENTURE_SEVEN)return level.enemies[index%level.enemies.length];
 if(level.number>=8)return level.enemies[index%level.enemies.length];
 if(level===ADVENTURE_FIVE)return level.enemies[[0,0,1,0,2,3][index%6]];
 if(level===ADVENTURE_TWO)return index%3===2?'cone':'normal';
 if(level.number>=3)return index%6===5?level.enemies[2]:index%3===2?level.enemies[1]:'normal';
 return 'normal';
}
export const ADVENTURE_PROGRESS_KEY='pvzxc.adventure.progress.v1';
export const ADVENTURE_SAVE_KEY='pvzxc.adventure.battle.v1';
export function adventureSaveKey(id=ADVENTURE_ONE.id){
 if(!getAdventureLevel(id))throw new Error('未知冒险关卡');
 return id===ADVENTURE_ONE.id?ADVENTURE_SAVE_KEY:ADVENTURE_SAVE_KEY+'.'+id;
}
function normalizeProgress(x){
 // R1/R2 used just {completed:true}; preserve that meaning.
 const done=new Set(Array.isArray(x?.completedLevels)?x.completedLevels:[]);
 if(x?.completed===true)done.add(ADVENTURE_ONE.id);
 const completedLevels=[],unlocked=['sun','pea'],unlockedTools=[];
 for(const level of ADVENTURE_LEVELS){
  if(!done.has(level.id))break;
  completedLevels.push(level.id);
  for(const id of [level.reward].flat().filter(Boolean)){if(['glove','fertilizer','hammer'].includes(id))unlockedTools.push(id);else unlocked.push(id);}
 }
 return {completed:completedLevels.length>0,completedLevels,unlocked,unlockedTools};
}
export function readAdventureProgress(storage=globalThis.localStorage){
 try{return normalizeProgress(JSON.parse(storage.getItem(ADVENTURE_PROGRESS_KEY)||'null'));}
 catch{return normalizeProgress(null);}
}
export function canStartAdventure(id,progress){
 const index=ADVENTURE_LEVELS.findIndex(l=>l.id===id);
 return index===0||(index>0&&progress.completedLevels.includes(ADVENTURE_LEVELS[index-1].id));
}
export function recordAdventureVictory(s,storage=globalThis.localStorage){
 const level=getAdventureLevel(s?.levelId);
 if(s?.mode!=='adventure'||!level||s.phase!=='won')return false;
 const previous=JSON.parse(storage.getItem(ADVENTURE_PROGRESS_KEY)||'null');
 const progress=normalizeProgress(previous);
 if(!canStartAdventure(level.id,progress))return false;
 const completedLevels=[...new Set([...progress.completedLevels,level.id])];
 storage.setItem(ADVENTURE_PROGRESS_KEY,JSON.stringify({...previous,completed:true,completedLevels}));
 return true;
}
export function tutorialHint(step,levelId=ADVENTURE_ONE.id){
 if(getAdventureLevel(levelId)?.conveyor)return '传送带每3秒提供一张卡，拖拽有效落点消耗一张，无需阳光';
 if(getAdventureLevel(levelId)?.map==='pool')return '泳池六路 · 先放睡莲再种陆生植物；波次为迁移预览';
 if(levelId===ADVENTURE_SIX.id)return '打破套娃头套，消灭全部内层僵尸；也可用大嘴花吞噬';
 if(levelId===ADVENTURE_SEVEN.id)return step===0?'将惊喜礼盒拖到第三行第二列的双发射手上':step===1?'用赠送的樱桃坚果抵挡第一行樱桃读报僵尸':'消灭剩余僵尸';
 if(levelId===ADVENTURE_EIGHT.id)return '击败铁桶僵尸并收集装备（机制预览）';
 if(levelId===ADVENTURE_NINE.id)return step<3?'将高坚果拖到坚果上升级':'消灭剩余僵尸';
 if(levelId===ADVENTURE_TEN.id)return step<3?'将向日葵拖到第三行第三列小喷菇聚落上':'黑夜没有天降阳光，墓碑占用格子';
 if(levelId===ADVENTURE_ELEVEN.id)return '抵御普通、路障和铁门僵尸';
 if(levelId===ADVENTURE_THIRTEEN.id)return step===0?'点选肥料，再点第三行第三列坚果，使它升级为高坚果':step===1?'用第二袋肥料给第三行第四列残血大嘴坚果恢复满血':'抵御两旗僵尸，肥料每70秒出现';
 if(levelId===ADVENTURE_FIFTEEN.id)return step<3?'寒冰教学：冻结值满后冻结，寒冰弹对冻结目标造成4倍伤害':'冻结结束后上限增加，抵御剩余僵尸';
 if([ADVENTURE_SIXTEEN.id,ADVENTURE_SEVENTEEN.id,ADVENTURE_EIGHTEEN.id].includes(levelId))return '黑夜三旗 · 关卡波次迁移预览';
 if(levelId===ADVENTURE_FOURTEEN.id)return '黑夜双旗战斗 · 使用胆小菇与肥料';
 if(levelId===ADVENTURE_TWELVE.id)return '抵御普通、路障、读报和橄榄球僵尸';
 if(levelId===ADVENTURE_FIVE.id)return '抵御普通、路障、铁桶与豌豆射手僵尸';
 if(levelId===ADVENTURE_THREE.id)return step<3?'坚果融合可恢复满血：将豌豆或樱桃拖到坚果上':'抵御普通、路障和铁桶僵尸';
 if(levelId===ADVENTURE_FOUR.id)return step<3?'使用植物手套，将第3行双子向日葵移到第1–5列':'抵御普通、路障和撑杆僵尸';
 if(levelId===ADVENTURE_TWO.id)return step<3?'拖动卡牌：发光植物可融合，完成一次融合':'抵御普通与路障僵尸';
 return ['拖一张向日葵到草坪','将豌豆射手拖到向日葵上','连续融合四张豌豆，完成机枪射手','抵御僵尸，消灭最后一波'][step]||'';
}
export function advanceTutorial(s){
 if(s.mode!=='adventure'||s.tutorialStep>=3)return;
 const level=getAdventureLevel(s.levelId);
 if(level===ADVENTURE_SEVEN||level===ADVENTURE_THIRTEEN||level===ADVENTURE_FIFTEEN)return; // advanced by their own engine actions
 if(level===ADVENTURE_NINE){if(s.grid.flat().some(p=>p?.id==='tallnut')){s.tutorialStep=3;s.spawnTimer=level.spawnInterval;}return;}
 if(level===ADVENTURE_TEN){if(s.grid[2][2]?.id==='sun-shroom'){s.tutorialStep=3;s.spawnTimer=level.spawnInterval;}return;}
 if(level===ADVENTURE_THREE){
  if(s.solved.has('pea-nut')||s.solved.has('cherry-nut')){s.tutorialStep=3;s.spawnTimer=level.spawnInterval;}
  return;
 }
 if(level===ADVENTURE_FOUR){
  if(!s.grid[2][9]&&s.grid.some(row=>row.slice(0,5).some(p=>p?.id==='twin-sun'))){s.tutorialStep=3;s.spawnTimer=level.spawnInterval;}
  return;
 }
 if(level===ADVENTURE_TWO){
  // The guide documents highlighted fusion targets and suspended spawning,
  // but not the exact exit condition. Use one successful fusion in this preview.
  if(s.solved.size>0){s.tutorialStep=3;s.spawnTimer=level.spawnInterval;}
  return;
 }
 const plants=s.grid.flat();
 if(s.tutorialStep===0&&plants.some(p=>p?.id==='sun'))s.tutorialStep=1;
 if(s.tutorialStep===1&&plants.some(p=>p?.id==='solar-pea')){
  s.tutorialStep=2;s.bonusPeas=3;s.cooldowns.pea=0;
 }
 if(s.tutorialStep===2&&plants.some(p=>p?.id==='gatling-pea')){
  s.tutorialStep=3;s.spawnTimer=ADVENTURE_ONE.spawnInterval;
 }
}
