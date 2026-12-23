// R2-116: five XC candidate plants, with their combat rules kept explicit.
export const GOLD_BALL_PITCHER='gold-ball-pitcher';
export const MAGNET_CHARM_SHROOM='magnet-charm-shroom';
export const SUPER_GATLING_SCAREDY='super-gatling-scaredy';
export const BLOOD_NUT='blood-nut';
export const GARDENER_FLOWER='gardener-flower';
export const HYPNO_MAGNET='hypno-magnet';

const fusion=(id,name,inputs,data,desc)=>Object.freeze({id,name,inputs:Object.freeze(inputs.slice()),icon:id,cooldown:50,hp:300,xcOriginal:true,...data,desc});
export const R2_116_RECIPES=Object.freeze([
 fusion(GOLD_BALL_PITCHER,'金球投手',['gold-shield','melon'],{hp:5000,damage:10,interval:2.85,splash:{radius:1.1,damage:10},goldBall:true,ultimate:false},'金盾＋西瓜投手。5000韧性，攻速与西瓜投手相同。金球直击10；溅射范围内每有1只其他僵尸，溅射伤害翻倍，直接命中的僵尸不计数。'),
 fusion(HYPNO_MAGNET,'魅惑磁力菇',['magnet','hypno'],{hp:500,magnet:{interval:3,range:3},ultimate:false},'磁力菇＋魅惑菇。为磁魅菇提供的魅惑磁力前置植物。'),
 fusion(MAGNET_CHARM_SHROOM,'磁魅菇',[HYPNO_MAGNET,'hypno-emperor'],{hp:800,magneticCharm:true,magnet:{interval:3,range:Infinity},ultimate:true},'究极融合：魅惑磁力菇＋魅帝菇。每3秒扫描并魅惑金属僵尸，包括金属领袖。'),
 fusion(SUPER_GATLING_SCAREDY,'超级机枪胆小菇',['super-gatling','scaredy'],{hp:300,damage:20,interval:1.5,shots:2,burstShots:6,roundIcon:'pea',scaredyGatling:true,brotherUltimate:true,brotherUltimateDuration:5,brotherUltimateGap:.04,brotherUltimateShots:3,brotherUltimateSpread:5,brotherUltimateVariety:false,ultimate:false},'超级机枪射手＋胆小菇。半径3.7格外：每1.5秒2发；3.7格内且2格外：每秒6发；2格内：每0.15秒1发；贴脸或被后方啃食时持续发动超级机枪射手大招，只发普通豌豆。'),
 fusion(BLOOD_NUT,'收血坚果',['gold-shield','wall'],{hp:1000,bloodCollector:true,ultimate:false},'金盾＋坚果。其他植物每损失1点韧性，收血坚果恢复0.1点韧性；无回血上限。铲除造成的剩余韧性损失也计入。')
]);
export const GARDENER_SEED=Object.freeze({id:GARDENER_FLOWER,name:'园丁花',icon:GARDENER_FLOWER,cost:200,cooldown:50,hp:300,gardener:true,ultimate:false,xcOriginal:true,desc:'普通植物，无融合配方。每10秒消耗阳光生成满韧性植物：内部生成免费卡片，外部直接种植。点击显示/关闭体内特殊卡槽，双击切换模式；直接种入或手套存入，取出必须使用手套。库存不限量且不会被生成消耗。'});
export function goldBallSplashDamage(count){return 10*Math.pow(2,Math.max(0,Math.trunc(count)||0));}
export function scaredyGatlingMode(distance,cw){if(distance<=cw*.48)return 'ultimate';if(distance<=cw*2)return 'close';if(distance<=cw*3.7)return 'mid';return 'far';}
export function creditBloodLoss(s,source,amount){if(!(amount>0)||!s?.grid)return 0;let gained=0;for(const row of s.grid)for(const p of row){if(p&&p!==source&&p.id===BLOOD_NUT&&p.hp>0){const add=amount*.1;p.hp+=add;p.maxHp=Math.max(p.maxHp||0,p.hp);gained+=add;}}return gained;}
export function gardenPool(s,getPlant,canUse,available=[]){const ids=[...(s?.decks||[]).map(p=>p.id),...available.map(p=>typeof p==='string'?p:p.id),'pea','sun','wall','melon','scaredy','hypno','magnet','gold-shield'];return [...new Set(ids)].filter(id=>id!==GARDENER_FLOWER&&getPlant(id)&&(!canUse||canUse(s.mode,id)));}
export function gardenStore(p,entry){p.gardenStorage??=[];p.gardenStorage.push(entry);}
