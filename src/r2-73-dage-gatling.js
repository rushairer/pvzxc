// R2-73: seven original Super Gatling ("大哥") fusion plants. Names and
// descriptions carry no series numbers and never claim the 融合版 label.
const recipe=(id,name,inputs,data,desc)=>Object.freeze({id,name,inputs:Object.freeze(inputs.slice()),icon:data.icon||id,...data,desc});
const brother={ultimate:true,xcOriginal:false,brotherUltimate:true,brotherUltimateChance:.03,brotherUltimateDuration:5,brotherUltimateGap:.04,brotherUltimateShots:3,brotherUltimateSpread:5};
const gatling={r96Gatling:true,hp:300,interval:1.5,shots:6,burstShots:6,cooldown:50};

export const DAGE_GATLING_RECIPES=Object.freeze([
 recipe('three-super-gatling','三线超级机枪射手',['threepeater','super-gatling'],{
  ...gatling,...brother,dageGatling:'three',roundIcon:'pea',cost:875,damage:20,triple:true
 },'向上中下三行倾泻豌豆弹幕，每轮六发；每轮有概率开大，回满韧性后以散乱角度连续倾泻。'),
 recipe('potato-super-gatling','土豆超级机枪射手',['super-gatling','potato'],{
  ...gatling,...brother,dageGatling:'potato',roundIcon:'potato-pea',cost:625,damage:30,lowProfile:true
 },'低矮的土豆弹幕射手，每轮六发三十伤害土豆弹；每轮有概率开大并连续倾泻。'),
 recipe('nut-super-gatling','坚果超级机枪射手',['super-gatling','wall'],{
  ...gatling,...brother,dageGatling:'nut',roundIcon:'rolling-nut',cost:650,damage:30,hp:2000
 },'高韧性坚果炮台，每轮六发三十伤害滚地坚果；开大时回满韧性并连续倾泻。'),
 recipe('ice-super-gatling','寒冰超级机枪射手',['super-gatling','ice-shroom'],{
  ...gatling,...brother,dageGatling:'ice',cost:650,damage:20,icon:'ice-pea',freezeHit:10
 },'每轮六发寒冰豌豆，附加寒冷值；有概率开大并以散乱角度连续倾泻冰弹。'),
 recipe('cherry-super-gatling','樱桃超级机枪射手',['super-gatling','cherry'],{
  ...gatling,...brother,dageGatling:'cherry',roundIcon:'cherry-pea',cost:750,damage:30,burn:3,splash:{damage:5,radius:.45}
 },'每轮六发半熟樱桃弹，命中灼烧并小范围溅射；有概率开大连续倾泻。'),
 recipe('hypno-super-gatling','魅惑超级机枪射手',['super-gatling','hypno'],{
  ...gatling,...brother,dageGatling:'hypno',roundIcon:'hypno-pea',cost:650,damage:20,dageCharm:true
 },'每轮六发魅惑弹，击杀僵尸后将其恢复半血并魅惑；有概率开大连续倾泻。'),
 recipe('fume-super-gatling','超级机枪大喷菇',['super-gatling','fume'],{
  ...gatling,...brother,dageGatling:'fume',cost:600,damage:35,icon:'pea'
 },'每轮六发三十五伤害豌豆，攻击时喷出整行烟雾，为前方平射子弹增伤与加速；有概率开大连续倾泻。')
]);
export const DAGE_GATLING_IDS=Object.freeze(DAGE_GATLING_RECIPES.map(p=>p.id));
export const isDageGatling=id=>DAGE_GATLING_IDS.includes(id);
