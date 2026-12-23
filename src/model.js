import {COLONY,colonyState} from './r2-51-colony.js';
import {TEMP_PLANTS,TEMP_RECIPES,tempState,LOAN_DOOM,DOOM_LOAN} from './r2-20-temporary.js';
import {WIND_EMPEROR_SPEC,windState} from './r2-6-wind-sun.js';
import {R2_3_RECIPES} from './r2-3-combat.js';
import {BLAST_EMPEROR,NUCLEAR_NUT} from './r84-originals.js';
import {R82_PLANTS} from './r82-giants.js';
import {r55State} from './r55-subtypes.js';
import {PVZ2_SEEDS,isPvz2} from './r53-plants.js';
import {XC_NUT,XC_RECIPES} from './r52-data.js';
import { EXTRA_SEEDS, EXTRA_RECIPES } from './expansion.js';
import { THIRD_WAVE_SEEDS, THIRD_WAVE_RECIPES } from './expansion3.js';
import { CLASSIC_SEEDS, WATERMELON_RECIPES, CLASSIC_FUSION_RECIPES } from './classic.js';
import { FUSIONS_V5 } from './fusions5.js';
import { FUSIONS_V6 } from './fusions6.js';
import { FUSIONS_V7 } from './fusions7.js';
import { FUSIONS_ULTIMATE } from './fusions-ultimate.js';
import { FUSIONS_V8 } from './fusions8.js';
import { FUSIONS_V9 } from './fusions9.js';
import { FUSIONS_V10 } from './fusions10.js';
import {R2_19_RECIPES,R2_19_DERIVED_PLANTS} from './r2-19-fusion-completion.js';
import {TRAVEL_VARIANTS,travelRecipeId} from './travel-r21.js';
import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,FULL_LINE_SHOOTER} from './r88-mystery.js';
import {PREMIUM_RECIPES} from './r2-67-premium-fusion.js';
import {MAGNETIC_RECIPES,magneticPlantState} from './r2-114-magnetic-series.js';
import {RECENT_PREMIUM_RECIPES,POT_EMPEROR,DIAMOND_SHIELD,MAGNET_NUT} from './r2-113-recent-plants.js';
import {PEA_FAMILY_SEEDS,PEA_FAMILY_RECIPES} from './r2-68-pea-family.js';
import {DAGE_GATLING_RECIPES} from './r2-73-dage-gatling.js';
import {SNIPER_UPDATE_RECIPES} from './r2-110-sniper-update.js';
import {R2_116_RECIPES,GARDENER_SEED,GARDENER_FLOWER,BLOOD_NUT,MAGNET_CHARM_SHROOM,SUPER_GATLING_SCAREDY} from './r2-116-candidates.js';
import {R2_119_RECIPES,R2_119_PREMIUM_RECIPES,BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,SHADOW_SQUASH,NIGHTCAP} from './r2-119-shadow-family.js';
// Base/day plants and additional seasonal plants are separated for maintainability.
// Design references: docs/REFERENCE.md. Further exotic classes deliberately omitted.
export const SEEDS = Object.freeze([
  {id:'pea',name:'豌豆射手',icon:'pea',cost:100,cooldown:7.5,hp:300,damage:20,interval:1.5,shots:1,desc:'每1.5秒发射20伤害豌豆。'},
  {id:'sun',name:'向日葵',icon:'sun',cost:50,cooldown:7.5,hp:300,sun:25,sunInterval:25,desc:'首次5–8秒，之后每25秒产生25阳光。'},
  {id:'cherry',name:'樱桃炸弹',icon:'cherry',cost:150,cooldown:50,hp:300,explosion:{damage:1800,radius:1.48,trigger:'fuse'},desc:'短暂引爆，伤害1800、半径1.48格。'},
  {id:'wall',name:'坚果',icon:'wall',cost:50,cooldown:30,hp:4000,desc:'4000韧性的防御植物。'},
  {id:'potato',name:'土豆雷',icon:'potato',cost:25,cooldown:30,hp:300,mine:{arm:16,damage:1800,radius:.74},desc:'15–17秒武装，碰到僵尸后爆炸。'},
  {id:'chomper',name:'大嘴花',icon:'chomper',cost:150,cooldown:7.5,hp:300,chomp:{range:1.22,digest:30},desc:'吞噬前方僵尸，消化需约30秒。'},
  ...EXTRA_SEEDS,
  ...THIRD_WAVE_SEEDS,
  ...CLASSIC_SEEDS,
  GARDENER_SEED
]);

function f(id,name,inputs,data,desc){
  return {id,name,inputs,icon:data.icon||id,...data,desc};
}
const cherrySquashStats=FUSIONS_V6.find(p=>p.id==='v6-cherry-squash');
const threepeaterStats=SEEDS.find(p=>p.id==='threepeater');
export const RECIPES = Object.freeze([
  f(COLONY,'小蘑菇菌群',['puff','small-spore-shroom'],{icon:COLONY,hp:300,damage:20,interval:1.5,range:2.5,spore:true,cooldown:7.5,cost:225,ultimate:true,xcOriginal:true,ingredientCounts:[3,3]},'究极融合：三株密植小喷菇＋三株密植小孢子菇。初始100个独立菌体，每个菌体拥有小喷菇的血量和攻击属性，死亡减少一个，每5秒再生一个，最多250个。点击查看实时数量。'),
  f('long-boomerang-shooter','长回旋镖射手',['long-fume','boomerang-shooter'],{icon:'long-boomerang-shooter',hp:300,damage:20,interval:2.85,cooldown:7.5,longBoomerang:true,pierce:true,ultimate:false,xcOriginal:true},'普通融合：长喷菇＋回旋镖射手。回旋镖速度和发射频率不变，到本行草坪最右侧才折返；去程和回程均可无限穿透不同僵尸，每程对同一敌人命中一次。'),
  f('ultimate-melon-dart','究极镖瓜',['melon-dart','long-boomerang-shooter'],{icon:'ultimate-melon-dart',hp:300,damage:20,interval:2.85,cooldown:7.5,longBoomerang:true,ultimateMelonDart:true,pierce:true,ultimate:true,xcOriginal:true},'究极融合：镖瓜＋长回旋镖射手。保持整行往返无限穿透，回旋镖去程与回程每飞行0.2秒向每18度发射一枚继承西瓜投手直击与溅射伤害的西瓜弹，共20枚，不需要命中僵尸触发；西瓜直击40、半径1.1格溅射40，中心目标合计80。'),
  f('ultimate-dart-emperor','终极镖帝',['wind-dart-shooter','fivepeater'],{icon:'ultimate-dart-emperor',hp:300,damage:10,interval:3,cooldown:7.5,windDart:true,ultimateDartWave:true,laneReach:2,antiAir:true,pierce:true,ultimate:true,xcOriginal:true},'究极融合：风镖射手＋五线射手。每3秒发射一道覆盖本行和上下各两行的穿透风波，移动速度与风镖相同（豌豆的0.1倍），接触僵尸每帧10点伤害；继承驱雾和吹走气球效果。'),
  f('melon-dart','镖瓜',['boomerang-shooter','melon'],{icon:'boomerang-shooter',hp:300,damage:20,interval:2.85,cooldown:7.5,r53Mode:'boomerang',pierce:true,ultimate:false,xcOriginal:true},'普通融合：回旋镖射手＋西瓜投手。每次回旋镖命中向每18度发射一枚西瓜弹，继承西瓜投手的直击40、半径1.1格溅射40，中心目标合计80。'),
  f('long-fume','长喷菇',['fume','fume'],{...SEEDS.find(p=>p.id==='fume'),id:'long-fume',name:'长喷菇',icon:'fume',range:10,ultimate:false,xcOriginal:true},'普通融合：大喷菇＋大喷菇，整行穿透喷射。'),
  f('boomerang-umbrella','回旋镖伞',['boomerang-shooter','umbrella'],{icon:'boomerang-umbrella',hp:1000,damage:1,interval:2.85,cooldown:7.5,protectiveUmbrella:true,umbrella:true,ultimate:false,xcOriginal:true},'普通融合：回旋镖射手＋叶子保护伞。1000韧性，自身保护周围植物；自动投出保护回旋镖，飞行和折返途中持续保护其下方植物，离开后保护结束。每次成功保护时向周围每18度发射一枚保护回旋镖。'),
  f('wind-dart-shooter','风镖射手',['blover','boomerang-shooter'],{icon:'wind-dart-shooter',hp:300,damage:1,interval:20,cooldown:7.5,windDart:true,antiAir:true,pierce:true,xcOriginal:true,ultimate:false},'普通融合：三叶草＋回旋镖射手。每20秒发射一枚慢速风镖，速度为豌豆子弹的0.1倍；风镖只攻击本行、可穿透，接触僵尸期间每帧造成1点伤害，吹走气球僵尸并持续驱散迷雾。'),
  f('small-spore-shroom','小孢子菇',['spore-shroom','puff'],{icon:'small-spore-shroom',hp:300,damage:50,interval:1.45,cooldown:5,lob:true,r53Mode:'small-spore',ultimate:false,xcOriginal:true},'普通融合：孢子菇＋小喷菇。小型孢子菇外观；每1.45秒发射50伤害孢子，击杀僵尸后在可种植的死亡格生成小喷菇。支持最多3株密植，每株独立血量、独立攻击时钟和独立孢子弹。'),
  f('fivepeater','五线射手',['threepeater','threepeater'],{icon:'fivepeater',hp:threepeaterStats.hp,damage:threepeaterStats.damage,interval:threepeaterStats.interval,cooldown:threepeaterStats.cooldown,laneReach:2,xcOriginal:true,ultimate:false},'新刺版原创普通融合：三线射手＋三线射手，每1.5秒同时向本行及上下各两行发射20伤害豌豆，边界只射击草坪实际存在的行。'),
  f(FULL_LINE_SHOOTER,'全线射手',['fivepeater','threepeater'],{icon:FULL_LINE_SHOOTER,hp:threepeaterStats.hp,damage:20,interval:threepeaterStats.interval,cooldown:7.5,fullLine:true,mystery:true,xcOriginal:true,ultimate:false},'神秘植物：五线射手＋三线射手。每1.5秒齐射一整列豌豆，弹体边缘相接，自动覆盖当前5行或6行；每个僵尸每轮最多受到一颗豌豆伤害。'),
  f('foldback-shooter','折返射手',['split-pea','threepeater'],{icon:'foldback-shooter',hp:300,damage:20,interval:1.5,shots:1,foldbackBurst:3,xcOriginal:true,ultimate:false},'新刺版原创：裂荚射手＋三线射手。单头多叶造型；正向豌豆命中僵尸后，向左上、左下、正左三个方向各发射一颗豌豆。'),
  f('full-line-cannon','全线炮',[FULL_LINE_SHOOTER,'coconut-cannon'],{icon:'full-line-cannon',hp:500,fullLineWave:true,waveDamage:10,waveInterval:6,wavePulse:.5,mystery:true,xcOriginal:true,ultimate:false},'新刺版神秘植物：全线射手＋椰子加农炮。每6秒发射一道贯穿全场的波；波每0.5秒造成10伤害并穿透，同一僵尸在同一道波内可被多次伤害，但只在首次命中时瞬间向右击退0.5格；下一道波可再次击退。'),
  f('ice-fivepeater','寒冰五线射手',['fivepeater','ice-shroom'],{icon:'ice-pea',hp:300,damage:20,interval:1.5,cooldown:7.5,laneReach:2,freezeHit:10,xcOriginal:true,ultimate:false},'普通融合：五线发射20伤害寒冰豌豆，冻结值同寒冰三线射手。'),
  f('cherry-fivepeater','樱桃五线射手',['fivepeater','cherry'],{icon:'cherry-pea',hp:300,damage:80,interval:1.5,cooldown:7.5,laneReach:2,xcOriginal:true,ultimate:false},'普通融合：每1.5秒五线发射80伤害樱桃子弹，单发效果同樱桃三线射手。'),
  f('fivepeater-gatling','五线机枪射手',['fivepeater','gatling-pea'],{icon:'pea',hp:300,damage:20,interval:1.5,cooldown:7.5,laneReach:2,shots:4,r96Gatling:true,xcOriginal:true,ultimate:true},'究极融合：每1.5秒五线各连发4颗20伤害豌豆，中路共20发；边缘只射实际存在的线路。'),
  f(CHERRY_SPIKE_EMPEROR,'樱桃帝刺',['v6-cherry-spikeweed','cherry'],{icon:'cherry-emperor-spike',hp:380,spike:{damage:35,interval:1},low:true,cooldown:30,mystery:true,xcOriginal:true,ultimate:false,spikeCharge:1000,spikeBlast:{damage:1800,radius:1.48},onDeathExplosion:{damage:1100,radius:1.45}},'神秘植物：每秒刺伤35，累计实际刺伤1000触发1800伤害、1.48格范围樱桃爆炸，不自毁；余量继续累计。'),
  f('repeater','双发射手',['pea','pea'],{icon:'pea',hp:300,damage:20,interval:1.5,shots:2},'每轮发射2颗豌豆，20×2/1.5秒。'),
  f('solar-pea','豌豆向日葵',['pea','sun'],{icon:'pea-sun',hp:300,damage:30,interval:1.5,sun:25,sunInterval:25,hitSunEvery:3},'每1.5秒发射30伤害的阳光子弹；每第三次命中产生5阳光，同时自然产光。'),
  f('cherry-shooter','樱桃射手',['pea','cherry'],{icon:'cherry-pea',hp:300,damage:80,interval:1.5},'发射80伤害樱桃子弹。'),
  f('pea-nut','坚果射手',['pea','wall'],{icon:'pea-wall',hp:4000,damage:20,interval:1.5,pierce:true},'4000韧性，每1.5秒发射20伤害、可穿透的滚地坚果。'),
  f('pea-mine','豌豆土豆雷',['pea','potato'],{icon:'pea-potato',hp:300,damage:20,interval:1.5,onDeathExplosion:{damage:1800,radius:.74},accelerateNear:true},'能射击；僵尸越近，发射越快。死亡时爆炸。'),
  f('pea-chomper','豌豆大嘴花',['pea','chomper'],{icon:'pea-chomper',hp:300,damage:80,interval:3,pierce:true,digestRoll:true,chomp:{range:1.22,digest:30}},'吞噬后咀嚼30秒，每3秒吐出80伤害、无限穿透的滚地尸块。'),
  f('twin-sun','双子向日葵',['sun','sun'],{icon:'twin',hp:300,sun:50,sunInterval:20},'每20秒产生两份25阳光。'),
  f('triple-sun','三人向日葵',['twin-sun','sun'],{icon:'triple-sun',hp:300,sun:75,sunInterval:20,xcOriginal:true,ultimate:false},'每20秒产生三份25阳光，保持双子向日葵速度，非究极。'),
  f(MYSTERY_KING,'胆小菇王',['v10-ice-scaredy','solar-scared'],{icon:'ice-light-spore',hp:300,damage:29,interval:.75,scaredy:1,spore:true,mystery:true,xcOriginal:true,ultimate:false,cooldown:7.5,alternateInputs:[[MYSTERY_QUEEN,'sun']]},'神秘植物：每0.75秒发射冰光孢子，29伤害，命中减速5秒并产生5基础阳光；敌人靠近停止攻击，使用魅惑菇切换形态。'),
  f(MYSTERY_QUEEN,'胆小菇后',['v10-ice-scaredy','hypno-scared'],{icon:'ice-hypno-spore',hp:300,damage:29,interval:.75,scaredy:1,spore:true,mystery:true,xcOriginal:true,ultimate:false,cooldown:7.5,alternateInputs:[[MYSTERY_KING,'hypno']]},'神秘植物：每0.75秒发射冰幻孢子，29伤害，命中减速5秒，直接击杀可魅惑敌人并恢复50%最大生命值；敌人靠近停止攻击，使用向日葵切换形态。'),
  f(CHERRY_EMPEROR,'樱桃帝瓜',['v6-cherry-squash','cherry'],{icon:'cherry-emperor-squash',hp:cherrySquashStats.hp,damage:cherrySquashStats.damage,interval:cherrySquashStats.interval,miniSquash:cherrySquashStats.miniSquash,squash:cherrySquashStats.squash,onDeathExplosion:cherrySquashStats.onDeathExplosion,cooldown:30,mystery:true,xcOriginal:true,ultimate:false,alternateInputs:[['second-cherry','squash']]},'神秘植物：继承樱桃窝瓜的攻击；主砸击后在落点向360°每18°发射一颗超级樱桃射手同款子弹，共20颗；砸击后消失。'),
  f('solar-pea-trio','豌豆向日葵三人团',['twin-sun','pea'],{icon:'pea-sun',hp:300,damage:30,interval:1.5,hitSunEvery:3,sun:50,sunInterval:20,xcOriginal:true,ultimate:false,alternateInputs:[['solar-pea','sun']]},'新刺版原创：后方双子向日葵每20秒生产两份25阳光，前方阳光豌豆每1.5秒发射30伤害阳光子弹，每第三次命中产生5阳光。非究极。'),
  f('solar-bomb','阳光炸弹',['sun','cherry'],{icon:'sun-cherry',hp:300,explosion:{damage:1800,radius:1.48,trigger:'fuse',sunOnHit:25}},'爆炸每命中一名僵尸生成25阳光。'),
  f(BLAST_EMPEROR,'终极爆光帝果',['imitation-solar-emperor','solar-cherry-nut'],{icon:'sun-wall',hp:4000,sun:25,sunInterval:15,cooldown:50,ultimate:true,xcOriginal:true,explosionImmune:true},'新刺原创究极，免疫爆炸但不回血；1～5次点击选择技能，1秒后发射。1/2级免费阳光坚果/超级樱桃弹；3级75阳光发三级爆破弹；4级500韧性发爆光保龄球，每次首次命中爆炸并直接获得25阳光；5级25充能发巨型阳光坚果。释放后5秒冷却。实际受伤及定时产光各+1充能，周围阳光帝果、火焰帝果、仿制阳光帝果实际释放+10充能；终极爆光帝果之间不能互相提供充能。'),
  f(NUCLEAR_NUT,'核爆坚果',['cherry-nut','travel-nuclear-cherry'],{icon:'cherry-wall',hp:8000,cooldown:50,ultimate:true,xcOriginal:true,explosionImmune:false,nuclearAura:600},'新刺原创究极，8000韧性，不免疫爆炸。点击消耗1000韧性发射核爆樱桃同款36枚环形穿透核弹，不附带起始爆炸或辐射场。韧性小于或等于本次消耗时，仍可发射并消失。相邻八格有樱桃坚果减伤50%，有毁灭坚果改耗500韧性；两种效果可同时生效。以本体为中心3×3辐射区每秒600伤害；全场最多2株，禁止同一行、同一列及相邻八格。随核爆樱桃试炼解锁。'),
  f('imitation-solar-emperor','仿制阳光帝果',['solar-nut','sun'],{icon:'sun-wall',hp:4000,sun:25,sunInterval:15,sunOnDamage:5,cooldown:50,xcOriginal:true,ultimate:false},'新刺版原创非究极：每次点击扣100阳光蓄一级，1秒内连续点击可蓄至5级；发射阳光爆破弹，每次碰到不同僵尸触发超级樱桃子弹同威力爆炸并降一级，归零消失。每次本体实际受到伤害产5基础阳光，发射时回复500×等级韧性，上限4000；每15秒定时产25基础阳光；受击产光独立结算，不另外按破损产光。'),
  f('solar-nut','阳光坚果',['sun','wall'],{icon:'sun-wall',hp:4000,sun:25,sunInterval:15,sunOnCrack:25,sunOnDeath:50},'4000韧性；每15秒产25阳光，破损与死亡额外掉阳光。'),
  f('solar-mine','阳光土豆雷',['sun','potato'],{icon:'sun-potato',hp:300,sun:25,sunInterval:15,mine:{arm:16,damage:1800,radius:.74},sunOnExplode:75},'产阳光的土豆雷，武装后触发爆炸。'),
  f('solar-chomper','阳光大嘴花',['sun','chomper'],{icon:'sun-chomper',hp:300,chomp:{range:1.22,digest:30},sunOnChomp:50},'吞噬僵尸时额外获得阳光。'),
  f('cherry-nut','樱桃坚果',['cherry','wall'],{icon:'cherry-wall',hp:4000,explosionImmune:true,onDeathExplosion:{damage:1800,radius:1.48}},'4000韧性，死亡时爆炸；受到樱桃爆炸可回血。'),
  f('cherry-mine','樱桃土豆雷',['cherry','potato'],{icon:'cherry-potato',hp:300,mine:{arm:16,damage:1800,radius:1.48}},'樱桃强化的地雷，武装后造成范围爆炸。'),
  f('second-cherry','二级樱桃炸弹',['cherry','cherry'],{icon:'cherry',hp:300,cooldown:50,explosion:{damage:1800,radius:3.7,trigger:'fuse',delay:2.1},xcOriginal:true,ultimate:false},'新刺版原创：1800伤害、毁灭菇3.7格半径、不留坑；2.1秒引爆，普通樱桃的三倍等待时间。非究极。'),
  f('third-cherry','三级樱桃炸弹',['second-cherry','cherry'],{icon:'cherry',hp:300,cooldown:50,xcOriginal:true,ultimate:true,manualCherry:true},'新刺版原创究极：不自动爆炸；点击引爆1800伤害3.7格范围及额外1800伤害1.48格范围，不留坑。'),
  f('fourth-cherry','四级樱桃炸弹',['second-cherry','second-cherry'],{icon:'cherry',hp:300,cooldown:50,xcOriginal:true,ultimate:true,manualCherry:true,alternateInputs:[['cherry','third-cherry']]},'新刺版原创究极：三级红帽造型、红色叶柄；点击触发两个二级樱桃炸弹的同心爆炸，共3600伤害、3.7格半径，不留坑。'),
  f('fifth-cherry','五级樱桃炸弹',['fourth-cherry','cherry'],{icon:'cherry',hp:300,cooldown:50,xcOriginal:true,ultimate:true,manualCherry:true,alternateInputs:[['second-cherry','third-cherry']]},'新刺版原创究极：二级樱桃炸弹双果造型，全身朝外红刺；点击触发与四级相同的3600伤害、3.7格半径爆炸，不留坑。'),
  f('blastlight-chomper','爆光大嘴花',['solar-cherry-nut','cherry-chomper'],{icon:'cherry-chomper',hp:300,chomp:{range:1.22,digest:30},onChompExplosion:{damage:1800,radius:3.7},xcOriginal:true,ultimate:true},'新刺版原创究极：吞食触发二级樱桃范围爆炸，直接获得50阳光；消化期间点击可消耗50阳光立即吞咽完成。'),
  f('cherry-chomper','樱桃大嘴花',['cherry','chomper'],{icon:'cherry-chomper',hp:300,chomp:{range:1.22,digest:30},onChompExplosion:{damage:300,radius:1}},'吞食时同时造成樱桃范围伤害。'),
  f('giant-nut','巨型坚果',['wall','wall'],{icon:'giant-wall',hp:8000},'更强韧的大型坚果防线。'),
  f('potato-nut','土豆坚果',['potato','wall'],{icon:'potato-wall',hp:4000,onDeathExplosion:{damage:1800,radius:.74}},'高耐久的地雷防线；失去韧性时爆炸。'),
  f('xc-cherry-chomp-nut','樱桃大嘴坚果',['cherry-chomper','wall'],{icon:'wall-chomper',hp:4000,chomp:{range:1.22,digest:30},onChompExplosion:{damage:1800,radius:1.48},explosionImmune:true,ultimate:false,xcOriginal:true,cooldown:30,alternateInputs:[['cherry-nut','chomper'],['nut-chomper','cherry']]},'新刺版原创：樱桃大嘴花＋坚果、樱桃坚果＋大嘴花、大嘴坚果＋樱桃炸弹均可融合；继承4000韧性及30秒消化，吞食触发完整樱桃炸弹爆炸，免疫爆炸。'),
  f('nut-chomper','大嘴坚果',['wall','chomper'],{icon:'wall-chomper',hp:4000,chomp:{range:1.22,digest:30}},'结合坚果韧性与吞噬能力。'),
  f('potato-chomper','土豆大嘴花',['potato','chomper'],{icon:'potato-chomper',hp:300,chomp:{range:1.22,digest:30},onDeathExplosion:{damage:1800,radius:.74}},'吞噬与地雷爆炸结合。'),
  f('super-cherry','超级樱桃射手',['cherry-shooter','cherry'],{alternateInputs:[["pea","second-cherry"]],icon:'super-cherry',hp:300,damage:200,interval:3,splash:{radius:1,damage:200},cherryRecharge:.85},'每3秒发射超级樱桃子弹，直击200、半径1格爆炸200；命中目标合计400。'),
  f('xc-ultimate-cherry','究极樱桃射手',['super-cherry','cherry'],{alternateInputs:[["pea","third-cherry"],["cherry-shooter","second-cherry"]],icon:'super-cherry',hp:300,damage:500,interval:3,splash:{radius:1,damage:500},cherryRecharge:.85,xcOriginal:true,ultimate:true},'新刺版原创：超级樱桃射手与樱桃炸弹融合，直击与爆炸伤害均为原种的2.5倍（500），射速、范围与韧性不变；后方叶片为红色。'),
  f('xc-ultimate-cherry-gatling','究极樱桃机枪射手',['xc-ultimate-cherry','ultimate-cherry-shooter'],{icon:'super-cherry',hp:300,damage:500,shots:4,interval:1.5,splash:{radius:1,damage:500},cooldown:16,xcOriginal:true,ultimate:true},'新刺版原创：每1.5秒逐发四颗直击500、爆炸500伤害的樱桃；爆炸范围与究极樱桃射手一致，机枪帽顶长出红叶。'),
  f('xc-final-cherry','终极樱桃射手',['xc-ultimate-cherry','cherry'],{alternateInputs:[["cherry-shooter","third-cherry"],["super-cherry","second-cherry"],["pea","fourth-cherry"]],icon:'cherry',hp:300,damage:1800,interval:3,cherryRecharge:.85,xcOriginal:true,ultimate:true,cherryBombShot:true},'新刺版原创：每3秒发射完整双果樱桃炸弹，碰撞后直接调用樱桃炸弹的1800伤害、1.48格半径爆炸，不叠加直击伤害；后方红叶化为朝外红刺。'),
  f('xc-final-cherry-gatling','终极樱桃机枪射手',['xc-final-cherry','xc-ultimate-cherry-gatling'],{icon:'cherry',hp:300,damage:1800,shots:4,interval:1.5,cooldown:16,xcOriginal:true,ultimate:true,cherryBombShot:true},'新刺版原创：终极樱桃射手+究极樱桃机枪射手，每1.5秒逐发四枚完整双果樱桃炸弹，每枚沿用原樱桃炸弹爆炸函数（1800伤害、1.48格半径），无额外直击伤害；红色金属机枪帽，无帽顶红叶。'),
  f('xc-end-cherry','终焉级樱桃炸弹射手',['xc-final-cherry','cherry'],{alternateInputs:[["super-cherry","third-cherry"],["xc-ultimate-cherry","second-cherry"],["cherry-shooter","fourth-cherry"],["pea","fifth-cherry"]],icon:'cherry',hp:300,damage:2000,interval:3,cherryRecharge:.85,xcOriginal:true,ultimate:true,cherryBombShot:true},'新刺版原创：每3秒发射完整樱桃炸弹，2000伤害、爆炸半径1.48格，不附加直击；满头朝外红刺。'),
  f('xc-end-cherry-gatling','终焉级樱桃炸弹机枪射手',['xc-end-cherry','xc-final-cherry-gatling'],{icon:'cherry',hp:300,damage:2000,shots:4,interval:1.5,cooldown:16,xcOriginal:true,ultimate:true,cherryBombShot:true},'新刺版原创：每1.5秒四连发完整樱桃炸弹，每枚2000伤害、半径1.48格，红色机枪帽加终极樱桃射手同分布的朝外红刺。'),
  f('cherry-repeater','樱桃双发射手',['repeater','cherry'],{icon:'cherry-pea',hp:300,damage:80,interval:1.5,shots:2},'发射2颗樱桃子弹，每颗80伤害。'),
  f('cherry-split','樱桃裂荚射手',['split-pea','cherry'],{icon:'cherry-pea',hp:300,cost:450,cooldown:50,damage:80,interval:1.5,shots:1,backShot:true,reboundShots:2,source:'wiki-data',approximate:true},'前射一发粉樱桃，后射两发碰到左屏边缘反弹；15秒后点击升级为樱桃机枪。'),
  f('split-pea','裂荚射手',['repeater','pea'],{icon:'pea',hp:300,cost:300,cooldown:7.5,damage:20,interval:1.5,shots:1,backShot:true,reboundShots:2},'前射1颗，后射2颗触及左屏边缘反弹，20×3/1.5秒。'),
  f('gatling-pea','机枪射手',['repeater','repeater'],{icon:'pea',hp:300,cost:400,cooldown:7.5,damage:20,interval:1.5,shots:4},'每轮连发4颗豌豆；裂荚射手+豌豆也可融合。'),
  f(XC_NUT,'樱桃坚果射手',XC_RECIPES[0],{icon:'cherry-nut-shooter',hp:4000,cost:300,cooldown:30,damage:60,interval:1.5,pierce:true,explosionImmune:true,xcOriginal:true,ultimate:false,alternateInputs:XC_RECIPES.slice(1)},'新刺版原创：伤害为坚果射手3倍；同一弹丸最多命中3个不同目标，第3次命中触发超级樱桃射手同威力爆炸并消失；免疫爆炸，樱桃爆炸回血200。'),
  f('solar-cherry-nut','阳光樱桃坚果',['sun','cherry-nut'],{icon:'sun-wall',hp:4000,sun:25,sunInterval:15,sunOnCrack:25,sunOnDeath:50,explosionImmune:true,onDeathExplosion:{damage:1800,radius:1.48},xcOriginal:true,ultimate:false,alternateInputs:[['solar-nut','cherry'],['solar-bomb','wall']]},'新刺版原创：4000韧性，免疫爆炸，樱桃爆炸回血200；每15秒产25阳光，破损与死亡额外产光，死亡爆炸。'),
  f('blastlight-nut-shooter','爆光坚果射手',[XC_NUT,'solar-cherry-nut'],{icon:'blastlight',hp:4000,damage:60,interval:1.5,pierce:true,explosionImmune:true,xcOriginal:true,ultimate:true},'新刺版原创究极：免疫爆炸；无限穿透爆光弹，每次命中造成60直击并触发超级樱桃射手的200伤害爆炸、产生5阳光（模式加成照常）；点击按阳光帝果规则耗阳光蓄力召唤阳光坚果保龄球。'),
  ...EXTRA_RECIPES,
  ...THIRD_WAVE_RECIPES,
  f('corn-taco','玉米卷投手',['cabbage','kernel'],{hp:300,cost:200,cooldown:7.5,damage:40,interval:3,lob:true,butterChance:.25,butterDamage:60,butterStun:4,descSource:'Fusion BWIKI Seed.1113 / No.056-057'},'玉米卷40伤害，25%黄油卷60伤害并定身4秒；向右弹射两次，最多命中三只。'),
  ...WATERMELON_RECIPES,
  ...CLASSIC_FUSION_RECIPES,
  ...FUSIONS_V5,
  ...FUSIONS_V6,
  ...FUSIONS_V7,
  ...FUSIONS_ULTIMATE,
  ...FUSIONS_V8,
  ...FUSIONS_V9,
  ...FUSIONS_V10,
  ...R2_3_RECIPES,
  WIND_EMPEROR_SPEC,
  f('doom-kelp','毁灭水草',['tangle','doom'],{icon:'doom-kelp',ordered:true,cost:150,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,doomKelp:true,onDeathExplosion:{damage:1800,radius:3.7}},'有序融合：缠绕水草为底座。仅水路种植，拖走近处可溺死的僵尸后释放1800伤害毁灭爆炸，不留坑。'),
  f('spicy-kelp','火爆水草',['tangle','jalapeno'],{icon:'spicy-kelp',ordered:true,cost:125,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,spicyKelp:true,onDeathRowFire:1800},'有序融合：缠绕水草为底座。仅水路，拖走近处可溺死的僵尸，死亡释放本行1800伤害辣椒火焰。'),
  f('squash-kelp','窝瓜水草',['tangle','squash'],{icon:'squash-kelp',ordered:true,cost:75,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,squashKelp:true},'有序融合：缠绕水草为底座。仅水路，最多溺死三只僵尸，每秒一次，每次对极近的同排敌人造成600伤害。'),
  ...R2_19_RECIPES,
  ...PREMIUM_RECIPES,
  ...RECENT_PREMIUM_RECIPES,
  ...PEA_FAMILY_RECIPES,
  ...DAGE_GATLING_RECIPES,
  ...SNIPER_UPDATE_RECIPES,
  ...MAGNETIC_RECIPES,
  ...R2_116_RECIPES,
  ...R2_119_RECIPES
]);
export function fusionKey(a,b){return [a,b].sort().join('+');}
// 正常配方与高价融合配方分表：高价融合只在选项开启时参与解析，且顺序无关。
// 只有带 highCostFusion 的配方进入高价分表，其余配方仍走正常解析。
const recipes=new Map(RECIPES.filter(recipe=>!recipe.ordered&&!recipe.highCostFusion).map(recipe=>[fusionKey(...recipe.inputs),recipe]));
const orderedRecipes=new Map(RECIPES.filter(recipe=>recipe.ordered&&!recipe.highCostFusion).map(recipe=>[recipe.inputs.join('>'),recipe]));
const premiumRecipes=new Map([...PREMIUM_RECIPES,...RECENT_PREMIUM_RECIPES,...R2_119_PREMIUM_RECIPES].filter(recipe=>recipe.highCostFusion).map(recipe=>[fusionKey(...recipe.inputs),recipe]));
// Preserve the historical legacy catalog/deck while registering Fusion-specific seeds.
export const ADVENTURE_SEEDS=Object.freeze([
 {id:'gift-box',name:'惊喜礼盒',icon:'gift-box',cost:100,cooldown:15,hp:300,desc:'空格开出基础植物；在植物上随机进行合法的基础卡融合，失败返还卡。'},
 {id:'endoflame',name:'火红莲',icon:'endoflame',cost:125,cooldown:50,hp:1200,absorbsShots:true,desc:'吸收经过的双方子弹，每枚产生25阳光，六次吸收死亡；肥料暂未实现。'},
 {id:'lightning-onion',name:'闪电洋葱',icon:'cattail',cost:200,cooldown:50,hp:300,damage:60,interval:2.4,shots:2,homing:true,antiAir:true,approximate:true,desc:'第45关奖励。追踪双发闪电弹的可玩近似，原版连锁范围待核。'},
 {id:'clear-spring-chrysanthemum',name:'清蕊秋菊',icon:'marigold',cost:75,cooldown:50,hp:300,sun:25,sunInterval:20,coinProduction:{interval:20},approximate:true,desc:'第45关奖励。兼顾阳光与钱币生产，原版花型与产出数值待核。'},
 {id:'ice-blade-snow-lotus',name:'冰刃雪莲',icon:'ice-pea',cost:175,cooldown:50,hp:300,damage:40,interval:1.5,freezeHit:20,pierce:true,approximate:true,desc:'第45关奖励。冰刃贯穿攻击近似，原版攻击轨迹待核。'},
 {id:'frozen-pear',name:'冻梨',icon:'wintermelon',cost:200,cooldown:50,hp:300,damage:90,interval:3,lob:true,freezeHit:25,splash:{damage:30,radius:1.25},approximate:true,desc:'第45关奖励。投掷冰冻梨并溅射，原版伤害与冻结时长待核。'},
 {id:'passion-double-cannon',name:'百香双响炮',icon:'cobcannon',cost:500,cooldown:50,hp:500,damage:100,interval:3,shots:2,lob:true,splash:{damage:35,radius:1.1},approximate:true,desc:'第45关奖励。双发抛射炮弹的可玩近似，原版装填与弹道待核。'},
 {id:'small-pine-stove',name:'小松炉',icon:'torch',cost:175,cooldown:50,hp:500,torchBonus:40,burn:2,approximate:true,desc:'第45关奖励。强化经过的豌豆并附加灼烧，原版范围与热量机制待核。'}
]);
const plantMap=new Map([...SEEDS,...ADVENTURE_SEEDS,...PVZ2_SEEDS,...PEA_FAMILY_SEEDS,...RECIPES,...TRAVEL_VARIANTS,...R82_PLANTS,...R2_19_DERIVED_PLANTS,...TEMP_PLANTS].map(x=>[x.id,x]));
plantMap.set('lawnmower',Object.freeze({id:'lawnmower',name:'小推车',icon:'lawnmower',mowerIngredient:true,mowerOnly:true,desc:'行内一次性小推车；仅能由手套拾取并与超级机枪射手融合。'}));
// Conservative classification of known ultimate families and their descendants.
// Legacy experimental recipes remain available only in the old sandbox or travel.
const travelRoots=new Set([...FUSIONS_ULTIMATE,...FUSIONS_V8,...FUSIONS_V9].map(p=>p.id));
const travelCache=new Map();
function requiresTravel(id,seen=new Set()){
 const p=getPlant(id);if(!p||seen.has(id))return false;
 if(p.ultimate===true)return true;
 if(p.ultimate===false)return false;
 if(travelRoots.has(id)||id==='doom-gatling'||id.startsWith('ultimate-')||p.name.includes('究极'))return true;
 const next=new Set(seen);next.add(id);
 return !!p.inputs?.some(part=>requiresTravel(part,next));
}
export function canUsePlant(mode,id){
 const p=getPlant(id);if(!p)return false;
 if(p.mowerIngredient)return false;
 if(p.mowerOnly)return mode==='lab';
 if(mode==='adventure'&&p.mystery&&p.ultimate)return false;
 if(id===NUCLEAR_NUT||TRAVEL_VARIANTS.some(v=>v.id===id))return mode==='travel';
 if(isPvz2(id))return mode==='travel'||mode==='adventure';
 if(mode!=='adventure')return true;
 if(!travelCache.has(id))travelCache.set(id,requiresTravel(id));
 return !travelCache.get(id);
}
// 高价融合配方独立注册，顺序无关；只能由开启的选项解析。
export function premiumRecipeFor(a,b){return premiumRecipes.get(fusionKey(a,b))||null;}
// 正常配方解析：高价融合配方已单独注册，这里永远只返回普通植物。
function legacyRecipeFor(a,b){
 if(fusionKey(a,b)===fusionKey('split-pea','pea'))return plantMap.get('gatling-pea');
 return orderedRecipes.get(a+'>'+b)||recipes.get(fusionKey(a,b))||null;
}
// 高价融合是可选项：开启时只解析高价配方，两个方向都得到同一株高价植物，
// 绝不回落成普通植物，也不允许合成任何非高价植物（含旅行专项配方）。
// 关闭时全部走正常融合，例如 jalapeno + doom 是毁灭辣椒。
export function recipeForMode(mode,a,b,premiumFusion=false){
 let result=null;
 if(premiumFusion)result=premiumRecipeFor(a,b);
 else{
  const special=mode==='travel'&&travelRecipeId(a,b)?getPlant(travelRecipeId(a,b)):null;
  result=special||legacyRecipeFor(a,b);
 }
 return result&&canUsePlant(mode,a)&&canUsePlant(mode,b)&&canUsePlant(mode,result.id)?result:null;
}
export function giftCandidates(mode,current,premiumFusion=false){
 if(!current)return SEEDS.filter(p=>canUsePlant(mode,p.id));
 if(getPlant(current)?.absorbsShots)return [];
 const unique=new Map();
 for(const seed of SEEDS){const result=recipeForMode(mode,current,seed.id,premiumFusion);if(result&&!result.ingredientCounts)unique.set(result.id,result);}
 return [...unique.values()];
}
for(const pair of XC_RECIPES)recipes.set(fusionKey(...pair),plantMap.get(XC_NUT));
for(const id of [MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,'xc-cherry-chomp-nut','solar-cherry-nut','solar-pea-trio','fourth-cherry','fifth-cherry','super-cherry','xc-ultimate-cherry','xc-final-cherry','xc-end-cherry','ultimate-cherry-shooter','v10-ice-gatling'])for(const pair of plantMap.get(id).alternateInputs)recipes.set(fusionKey(...pair),plantMap.get(id));
// Seed.1032: a second verified formula, not a duplicate species.
recipes.set(fusionKey('split-pea','pea'),plantMap.get('gatling-pea'));
recipes.set(fusionKey('cherry-repeater','pea'),plantMap.get('cherry-split'));
recipes.set(fusionKey('repeater','cherry-shooter'),plantMap.get('cherry-split'));
recipes.set(fusionKey('cherry-split','pea'),plantMap.get('cherry-gatling'));
for(const p of TEMP_RECIPES)recipes.set(fusionKey(...p.inputs),p);
export function getPlant(id){return plantMap.get(id)||null;}
export function recipeFor(first,second){
  const a=Array.isArray(first)?(first.length===1?first[0]:null):first;
  if(!a||!second)return null;
  // The official Gatling Pea card explicitly lists Split Pea + Peashooter.
  if(fusionKey(a,second)===fusionKey('split-pea','pea'))return plantMap.get('gatling-pea');
  return orderedRecipes.get(a+'>'+second)||recipes.get(fusionKey(a,second))||null;
}
export function costFor(id,depth=0){
 const item=getPlant(id);
 if(!item||depth>12)return 0;
 if(typeof item.cost==='number')return item.cost;
 if(Array.isArray(item.inputs))return item.inputs.reduce((sum,part)=>sum+costFor(part,depth+1),0)+(item.highCostFusion?(item.fusionSunCost||0):0);
 return 0;
}

// Keep the price charged at placement separate from a balance-dependent future loan.
export function temporaryQuote(s,id){
 const lab=s?.sandbox?.kind==='lab';
 const now=lab?0:costFor(id);
 const loan=!lab&&id===LOAN_DOOM?DOOM_LOAN:null;
 const label=loan?loan.seconds+'秒后 ☀'+loan.normal+'/'+loan.shortfall:'☀'+now;
 return {now,loan,label};
}

export function createPlant(source,parts){
  const spec=typeof source==='string'?getPlant(source):source;
  if(!spec)throw new TypeError('Unknown plant');
  return {id:spec.id,name:spec.name,icon:spec.icon,parts:parts||[spec.id],
    hp:spec.id==='travel-fire-emperor'?spec.hp+3000:spec.hp,maxHp:spec.hp,age:0,attackFx:0,hurtFx:0,fireTimer:spec.windDart?spec.interval:.65,sunTimer:spec.id===POT_EMPEROR?1:spec.sun?6:Infinity,...windState(spec.id),...magneticPlantState(spec.id),...(spec.id===COLONY?colonyState(spec.hp,spec.interval):{}),...(spec.temporaryPlant?tempState(spec.id):{}),...(spec.squashKelp?{kelpCharges:3,kelpCooldown:0}:{}),...(spec.kelpBurst?{kelpBurstTimer:1,kelpBurstPhase:0}:{}),...(spec.cactusKelp?{cactusKelpTimer:10}:{}),...(spec.kelpTorch?{kelpTorchCount:0}:{}),...(spec.spike?{spikeTimer:0}:{}),...(spec.kelpSpike||spec.landKelpSpike?{kelpSpikeTimer:0}:{}),
    ...(spec.id===BLAST_EMPEROR?{blastEnergy:0,blastCooldown:0,blastClicks:0,blastSelectTimer:0}:{}),...(spec.id===NUCLEAR_NUT?{nuclearAuraTimer:1}:{}),...(spec.id==='spore-shroom'?{sporeSpawned:false}:{}),...(spec.giant?{giantCol:0,giantBases:[null,null],giantArmor:false,giantReload:0,giantVolley:0,giantSpikeTimers:[0,0,0]}:{}),sleeping:false,fuseTimer:spec.explosion?.trigger==='fuse' ? (spec.explosion.delay??0.7) : Infinity,
    instantTimer:spec.instant?.delay??Infinity,stacks:1,squashWindup:0,...(spec.id===MAGNET_NUT?{xcOrbitId:0}:{}),...(spec.id===GARDENER_FLOWER?{gardenMode:'internal',gardenTimer:10,gardenStorage:[],gardenPanelOpen:false}:{}),...(spec.id===MAGNET_CHARM_SHROOM?{magnetTimer:3}:{}),
    ...(spec.id===BEAM_MOONFLOWER?{beamCooldown:0}:{}),...(spec.id===SUPER_MOONFLOWER?{waveCooldown:0}:{}),
    ...(spec.id===SUMMONER_MOONFLOWER?{summonerClicks:0,summonerWait:0,skill1Cd:0,skill2Cd:0,skill3Cd:0}:{}),
    ...(spec.id===NIGHTCAP?{nightForm:0,nightCooldown:0}:{}),
    cover:0,pumpkinShell:false,magnetTimer:spec.magneticCharm?3:2,coinTimer:spec.coinProduction?6:Infinity,miniTimer:2,
    cannonTimer:spec.cannon?(spec.id==='cobcannon'?0:4):Infinity,gloomTimer:0,boostLeft:0,platform:spec.platform||null,
    summonTimer:spec.summonAlly?spec.summonAlly.interval:Infinity,
    armedAt:spec.mine?.arm||0,digestTimer:0,shotsHit:0,shotsFired:0,burstRemaining:0,burstTimer:0,crackPhase:0,absorbedShots:0,emperorCharge:0,emperorTimer:0,charmCharges:spec.charmCharges||0,r55MagnetLeft:0,r55MagnetStacks:0,...(spec.brotherUltimate?{brotherUltimateTimer:0,brotherUltimateShotTimer:0}:{}),...r55State(spec.id),...(spec.id==='travel-steel-rock'?{steelHeal:0}:{}),...(spec.spike&&spec.id.startsWith('travel-')?{spikeTimer:0}:{}),...(spec.spikeCharge?{spikeChargeTotal:0}:{})};
}
export function unlockedSeeds(){return SEEDS;}

