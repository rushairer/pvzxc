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
  ...gatling,...brother,dageGatling:'nut',roundIcon:'pea-wall',cost:650,damage:30,hp:2000,pierce:true,dageBowling:true
 },'高韧性坚果炮台，每轮六发三十伤害可穿透滚地坚果；开大时回满韧性并发射六颗巨型坚果保龄球，沿本行碾压敌人。'),
 recipe('ice-super-gatling','寒冰超级机枪射手',['super-gatling','ice-shroom'],{
  ...gatling,...brother,dageGatling:'ice',cost:650,damage:20,icon:'ice-pea',freezeHit:10
 },'每轮六发寒冰豌豆，附加寒冷值；有概率开大并以散乱角度连续倾泻冰弹。'),
 recipe('cherry-super-gatling','樱桃超级机枪射手',['super-gatling','cherry'],{
  ...gatling,...brother,dageGatling:'cherry',roundIcon:'cherry-pea',cost:750,damage:30
 },'每轮六发普通樱桃弹；有概率开大连续倾泻。'),
 recipe('hypno-super-gatling','魅惑超级机枪射手',['super-gatling','hypno'],{
  ...gatling,...brother,dageGatling:'hypno',roundIcon:'hypno-pea',cost:650,damage:20,dageCharm:true
 },'每轮六发魅惑弹，击杀僵尸后将其恢复半血并魅惑；有概率开大连续倾泻。'),
 recipe('fume-super-gatling','超级机枪大喷菇',['super-gatling','fume'],{
  ...gatling,...brother,dageGatling:'fume',cost:600,damage:35,icon:'pea'
 },'每轮六发三十五伤害豌豆，攻击时喷出整行烟雾，为前方平射子弹增伤与加速；有概率开大连续倾泻。')
]);
export const DAGE_GATLING_IDS=Object.freeze(DAGE_GATLING_RECIPES.map(p=>p.id));
export const isDageGatling=id=>DAGE_GATLING_IDS.includes(id);

// A resumed R2-73/R2-74 battle may contain bullets emitted before the
// correction. Repair only authentic old family rounds, never torch-converted
// or reflected rounds. Existing hit sets, positions, damage and timers survive.
const dageById=new Map(DAGE_GATLING_RECIPES.map(spec=>[spec.id,spec]));
export function repairDageSavedRound(b){
 if(!b||b.hostile||b.reflectedPea||b.moneyCoin||b.torchLevel||b.firePeaShot||b.polarPea||b.garlicTorchShot||b.torchCells?.size)return b;
 if(b.artPlantId==='super-gatling'&&b.icon==='super-gatling'){b.icon='pea';return b;}
 const spec=dageById.get(b.artPlantId);
 if(!spec||b.visualKind==='dage-giant-nut')return b;
 const kind=spec.dageGatling,correctIcon=spec.roundIcon||spec.icon;
 const legacyIcon=b.icon===spec.id||b.icon===correctIcon||kind==='nut'&&b.icon==='rolling-nut';
 if(!legacyIcon)return b;
 b.icon=correctIcon;b.dageGatling=kind;
 if(kind==='nut'){b.visualKind='rolling-nut';b.through=true;}
 if(kind==='cherry'){b.burn=0;delete b.splash;}
 if(kind==='hypno'){b.charmOnKill=true;b.dageCharm=true;}
 return b;
}
