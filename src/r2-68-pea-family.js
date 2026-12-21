// R2-68 豌豆家族新成员：火焰豌豆射手、豌豆迫击炮、狙击射手、超级机枪射手。
// 数值以二代/融合版可核对资料为准；不标注「融合版」，只写植物本名与机制。
const seed=(id,name,cost,data,desc)=>Object.freeze({id,name,icon:id,cost,cooldown:7.5,hp:300,ultimate:false,xcOriginal:false,...data,desc});
const recipe=(id,name,inputs,data,desc)=>Object.freeze({id,name,icon:id,inputs:Object.freeze(inputs.slice()),...data,desc});

export const PEA_FAMILY_SEEDS=Object.freeze([
 seed('fire-peashooter','火焰豌豆射手',175,{
  cooldown:5,damage:40,interval:1.5,icon:'fire-pea',firePea:true,burn:3
 },'二代植物：每1.5秒发射40伤害火焰豌豆，命中解除僵尸的冰冻与减速并持续灼烧；火焰豌豆经过火炬树桩不会再次点燃。'),
 seed('sling-pea','豌豆迫击炮',250,{
  cooldown:5,damage:20,interval:3,lob:true,shots:5,icon:'pea',splash:{damage:5,radius:.45}
 },'二代植物：每3秒向本行最前方僵尸抛射5枚豌豆，直击20、落点5伤害半径0.45格溅射；前方无僵尸时不发射。'),
 seed('sniper-pea','狙击射手',600,{
  damage:500,interval:3,sniper:true,antiAir:true
 },'锁定全场任意僵尸，每3秒发射一枚500伤害狙击弹，可攻击空中僵尸；前方全屏索敌。')
]);
export const PEA_FAMILY_RECIPES=Object.freeze([
 recipe('super-gatling','超级机枪射手',['sniper-pea','pea'],{
  cost:600,cooldown:50,hp:300,damage:20,roundIcon:'pea',interval:1.5,shots:6,burstShots:6,r96Gatling:true,
  ultimate:true,xcOriginal:false,brotherUltimate:true,brotherUltimateChance:.03,
  brotherUltimateDuration:5,brotherUltimateGap:.04,brotherUltimateShots:3,brotherUltimateSpread:5,
  brotherUltimateVariety:true
 },'究极植物：狙击射手＋豌豆射手。每轮6发20伤害豌豆；每轮3%概率开大，回满韧性并进入5秒大招，以0.04秒间隔倾泻3发带方向的豌豆，每发随机为普通、火焰、寒冰、蒜毒或魅惑弹，独立角度散乱无规律；魅惑弹击杀僵尸后将其恢复半血并魅惑。')
]);
export const PEA_FAMILY_IDS=Object.freeze([...PEA_FAMILY_SEEDS,...PEA_FAMILY_RECIPES].map(p=>p.id));
export const isPeaFamily=id=>PEA_FAMILY_IDS.includes(id);
