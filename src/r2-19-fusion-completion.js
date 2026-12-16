// R2-19 source-verified missing recipes from the Fusion BWIKI.
// Ordered inputs preserve the base-plant direction. Derived plants are not selectable.
const r=(id,name,inputs,data,desc)=>Object.freeze({
 id,name,icon:data.icon||id,inputs:Object.freeze(inputs.slice()),
 ...(data.waterPreferred?{ordered:true,waterOnly:true}:{}),...data,desc
});
export const R2_19_RECIPES=Object.freeze([
 r('water-seedling','水草苗',['tangle','puff'],{cost:25,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,waterSeedling:true,kelpSeedlingShots:30},'有序融合：缠绕水草为底座。水草值攻击击杀水中僵尸后也会在原地生成；靠近敌人时爆发30枚水草弹。'),
 r('water-big-mushroom','水草大蘑菇',['tangle','fume'],{cost:100,cooldown:30,hp:300,waterPreferred:true,crushImmune:true,jackImmune:true,explosionImmune:true,kelpBurst:true,kelpBurstDamage:30,kelpBurstRange:4.5},'有序融合：缠绕水草为底座。每秒进行一段三连攻击：首击额外叠水草值，次击追加当前水草值×5伤害，末击击退。'),
 r('three-kelp','三线水草射手',['tangle','threepeater'],{cost:300,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,damage:30,interval:1.5,shots:1,triple:true,laneReach:1,edgeCompensation:'extra-shot',kelpHit:true},'有序融合：缠绕水草为底座。每1.5秒向三行各发射30伤害水草弹，命中叠加水草值。'),
 r('super-kelp','超级水草',['three-kelp','squash'],{ordered:true,cost:350,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,superKelp:true,squashKelp:true,damage:40,interval:3,shots:1,triple:true,laneReach:1,edgeCompensation:'extra-shot',kelpHit:true,kelpBounce:true,kelpSplash:true,lob:true,splash:{damage:40,radius:.37}},'三材料分段公式：缠绕水草→三线水草射手→窝瓜。保留三次溺死能力，并向三行抛射40伤害弹，弹跳后造成范围伤害与水草值。'),
 r('spike-kelp','缠绕水刺',['tangle','spikeweed'],{ordered:true,cost:125,cooldown:7.5,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,spike:{damage:20,interval:1},kelpSpike:true},'有序融合：缠绕水草为底座。水路地刺每秒造成20伤害并叠加水草值；攻击载具时自身受损10。'),
 r('land-tangle-spike','缠绕地刺',['spikeweed','tangle'],{ordered:true,cost:125,cooldown:7.5,hp:300,low:true,crushImmune:true,spike:{damage:20,interval:1},landKelpSpike:true},'有序融合：地刺为底座。陆地地刺每秒造成20伤害并叠加陆地水草值，水草值额外伤害按水路的三分之一计算。'),
 r('cactus-kelp','仙人掌水草',['tangle','cactus'],{ordered:true,cost:150,cooldown:30,hp:300,waterPreferred:true,crushImmune:true,jackImmune:true,explosionImmune:true,cactusKelp:true,tangle:{range:1.05,damage:1800}},'有序融合：缠绕水草为底座。保留溺水能力；每10秒将同排空中僵尸拖入水中，并对其下方敌人造成等同于该飞行僵尸最大生命值的伤害。'),
 r('torch-kelp','火炬水草',['tangle','torch'],{ordered:true,cost:175,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,kelpTorch:true,torchBonus:20,tangle:{range:1.05,damage:1800}},'有序融合：缠绕水草为底座。点燃经过的豌豆/水草弹，水草弹溅射时叠加水草值；累计点燃100枚后在前方生成焰光缠绕水草。'),
 r('tangle-mine','缠绕水雷',['tangle','potato'],{ordered:true,cost:50,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,tangleWaterMine:true},'有序融合：缠绕水草为底座。水路即时触发，溺死首个非领袖目标并造成600范围伤害。'),
 r('flowing-squash','流光窝瓜',['squash','plantern'],{cost:75,cooldown:30,hp:300,lightSquash:true,squash:{damage:1800,range:.98,radius:.74}},'窝瓜+路灯花。伤害随光照等级提升，每级+600；光照扩大索敌范围并提升返卡概率。'),
 r('garlic-cactus','大蒜仙人掌',['garlic','cactus'],{cost:175,cooldown:7.5,hp:300,damage:20,interval:1.5,antiAir:true,garlicCactus:true},'大蒜+仙人掌。仙人掌弹对空；命中叠加大蒜值，后续命中伤害随大蒜值提升，飞行目标附加中毒。')
]);
export const R2_19_DERIVED_PLANTS=Object.freeze([
 Object.freeze({id:'glowing-kelp',name:'焰光缠绕水草',icon:'torch-kelp',cost:0,cooldown:0,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,derived:true,selectable:false,tangle:{range:1.05,damage:1800},desc:'火炬水草点燃100枚子弹后生成的衍生水草；不能直接选卡或融合。'})
]);
