// R2-110: 狙击射手更新活动与新焰/西南超级机枪射手分支。
// 仅收录本次讨论中已明确的配方与数值；未定机制的候选不在此注册。
const recipe=(id,name,inputs,data,desc)=>Object.freeze({
 id,name,icon:data.icon||id,inputs:Object.freeze(inputs.slice()),...data,desc
});
const brother={
 ultimate:true,xcOriginal:true,brotherUltimate:true,
 brotherUltimateChance:.03,brotherUltimateDuration:5,
 brotherUltimateGap:.04,brotherUltimateShots:3,brotherUltimateSpread:5
};
const gatling={hp:300,interval:1.5,cooldown:50,r96Gatling:true,shots:6,burstShots:6};
const sniper={hp:300,interval:3,cooldown:7.5,sniper:true,antiAir:true};
export const SNIPER_UPDATE_RECIPES=Object.freeze([
 recipe('ice-sniper','寒冰狙击射手',['sniper-pea','ice-shroom'],{
  ...sniper,icon:'ice-pea',damage:500,freezeHit:10,r110Kind:'ice',ultimate:false
 },'普通融合：每3秒发射一枚500伤害寒冰狙击弹，命中施加寒冰效果；可锁定并攻击空中目标。'),
 recipe('cherry-sniper','樱桃狙击射手',['sniper-pea','cherry'],{
  ...sniper,icon:'super-cherry',damage:500,splash:{damage:300,radius:1},r110Kind:'cherry',ultimate:false
 },'普通融合：每3秒发射一枚500伤害狙击弹；命中后追加超级樱桃射手同款300伤害、1格半径爆炸。'),
 recipe('hypno-sniper','魅惑狙击射手',['sniper-pea','hypno'],{
  ...sniper,icon:'hypno-pea',damage:500,charmOnKill:true,r110Kind:'hypno',ultimate:false
 },'普通融合：每3秒发射一枚500伤害魅惑狙击弹，击杀目标后恢复其半血并魅惑；可锁定空中目标。'),
 recipe('double-super-gatling','双发超级机枪射手',['super-gatling','repeater'],{
  ...gatling,...brother,name:'双发超级机枪射手',icon:'pea',
  shots:12,burstShots:12,brotherUltimateShots:6,dageGatling:'double',damage:20
 },'超级机枪射手分支：每轮12发普通豌豆；大招保持5秒与0.04秒间隔，每次倾泻6发普通豌豆，总弹丸数量为普通超级机枪射手大招的2倍。'),
 recipe('machine-super-gatling','机枪超级机枪射手',['double-super-gatling','gatling-pea'],{
  ...gatling,...brother,name:'机枪超级机枪射手',icon:'pea',
  shots:24,burstShots:24,brotherUltimateShots:12,dageGatling:'machine',damage:20
 },'超级机枪射手分支：每轮24发普通豌豆；大招每次倾泻12发普通豌豆，总弹丸数量为普通超级机枪射手大招的4倍。'),
 recipe('five-super-gatling','五线超级机枪射手',['three-super-gatling','fivepeater'],{
  ...gatling,...brother,name:'五线超级机枪射手',icon:'pea',
  laneReach:2,dageGatling:'five',damage:20
 },'超级机枪射手分支：同时攻击五行，每行每轮6发普通豌豆；大招沿用超级机枪射手倾泻方式并覆盖五行。'),
 recipe('sniper-super-gatling','超级狙击机枪射手',['super-gatling','sniper-pea'],{
  ...gatling,...brother,name:'超级狙击机枪射手',icon:'sniper-pea',roundIcon:'sniper-pea',
  damage:500,shots:2,burstShots:2,sniper:true,antiAir:true,r110Kind:'sniper'
 },'超级机枪射手分支：每轮发射2枚500伤害狙击弹；大招的发射数量、5秒持续时间和0.04秒间隔保持原超级机枪射手不变，弹丸全部替换为狙击弹。'),
 recipe('southwest-shooter','西南射手',['southwest-shroom','pea'],{
  hp:300,icon:'southwest-shooter',damage:0,interval:1.5,cooldown:7.5,
  splash:{damage:400,radius:3.7},r110Kind:'southwest',ultimate:false,xcOriginal:true
 },'普通融合：西南菇＋豌豆射手。发射西南子弹，命中后产生毁灭菇范围的400伤害爆炸，不留下坑洞。'),
 recipe('southwest-super-gatling','西南超级机枪射手',['southwest-shooter','super-gatling'],{
  ...gatling,...brother,icon:'southwest-shooter',damage:0,
  splash:{damage:400,radius:3.7},r110Kind:'southwest',dageGatling:'southwest'
 },'超级机枪射手分支：每轮6发西南子弹，每发命中产生毁灭菇范围的400伤害无坑爆炸；大招沿用超级机枪射手倾泻机制。'),
 recipe('newyan-super-gatling','新焰超级机枪射手',['southwest-super-gatling','newyan-shroom'],{
  ...gatling,...brother,icon:'newyan-super-gatling',damage:0,
  splash:{damage:750,radius:3.7},r110Kind:'newyan',dageGatling:'newyan'
 },'超级机枪射手分支：每轮6发新焰子弹，每发命中产生毁灭菇范围的750伤害无坑爆炸；大招持续5秒，以0.04秒间隔倾泻新焰子弹。'),
 recipe('newyan-sniper','新焰狙击射手',['sniper-pea','newyan-shroom'],{
  ...sniper,name:'新焰狙击射手',icon:'newyan-sniper-round',
  damage:0,interval:3,sniperGroundOnly:true,antiAir:false,
  splash:{damage:3000,radius:3.7},r110Kind:'newyan'
 },'普通融合：狙击射手＋新焰菇。每3秒发射一枚狙击弹，命中后产生毁灭菇范围的3000伤害爆炸，不留下坑洞。只锁定地面目标；爆炸仍可伤害空中单位，弹丸不会追踪空中单位。')
]);
export const SNIPER_UPDATE_IDS=Object.freeze(SNIPER_UPDATE_RECIPES.map(p=>p.id));
