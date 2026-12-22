// R82: ordered horizontal titan fusions. Source: Fusion BWIKI, 2026-09-30 recipe table.
// Titan products are earned one-use cards, not ordinary binary fusion recipes.
export const FUSION_POTATO='fusion-potato';
const giant=(id,name,materials,data,desc)=>Object.freeze({id,name,materials,giant:true,giantProduct:true,ultimate:false,hp:1000,cooldown:30,approximate:true,...data,desc});
export const GIANT_PRODUCTS=Object.freeze([
 giant('giant-melon-cannon','西瓜榴弹炮',['melon','kernel','melon'],{icon:'melon',cost:700,giantManual:true,giantReloadTime:36},'巨型：手动瞄准，44枚200伤害西瓜，3×3无衰减；36秒装填。'),
 giant('giant-pea-turret','机枪豌豆炮台',['repeater','threepeater','repeater'],{icon:'pea',cost:675,damage:20,interval:.5},'巨型：本行高速连射；连续100/300轮逐级增加发射量，停火复位。'),
 giant('armed-pumpkin','武装南瓜',['doll-pumpkin','magnet','v6-cherry-pumpkin'],{icon:'pumpkin',cost:450,hp:12000,cooldown:50,giant:false,giantShell:true},'巨型外壳：仅可装配双格植物，12000护甲；樱桃爆炸回血200、玩偶匣爆炸回满护甲。'),
 giant('giant-chomper','巨嘴花',['chomper','chomper','chomper'],{icon:'chomper',cost:450,cooldown:7.5},'巨型：吞噬前方成群可吞噬僵尸，消化时间随吞噬总韧性增长。'),
 giant('giant-sea-shroom','海妖菇',['tangle','seashroom','tangle'],{icon:'seashroom',cost:150,waterPreferred:true,damage:20,shots:2,interval:1.5,spore:true},'水生巨型：双发20伤害孢子；近处敌人受到100伤害并击退。水草值的完整原版机制待补。'),
 giant('fortress-nut','堡垒坚果',['wall','tallnut','wall'],{icon:'tallnut',cost:325,hp:32000,cooldown:50,tall:true},'巨型：限伤至最大韧性1/3，并按防御植物种类减伤；普通冰车碾压时击退。'),
 giant('newyan-shroom','新焰菇',['puff','hongbo-shroom','puff'],{icon:'newyan-shroom',cost:0,hp:300,cooldown:7.5,giant:false,ultimate:false},'三株融合：小喷菇＋宏波菇＋小喷菇，使用融合洋芋按左、中、右顺序合成。没有任何攻击能力；用于继续融合新焰大哥或新焰狙击射手。'),
 giant('giant-gloom','巨蘑菇',['puff','gloom','puff'],{icon:'gloom',cost:300,cooldown:7.5},'巨型：每1.9秒周围2.22格四次20伤害，八向各发射四枚20伤害孢子。'),
 giant('giant-cabbage-mortar','卷心菜迫击炮',['cabbage','cabbage','cabbage'],{icon:'cabbage',cost:400},'巨型：每0.75秒向本行及邻行前方每名僵尸各投一枚40伤害卷心菜。'),
 giant('giant-spikerock','巨刺王',['spikerock','spikeweed','spikerock'],{icon:'spikerock',cost:350,low:true,explosionImmune:true},'低矮巨型：每秒120伤害；额外三枚远程刺，扎胎后30秒再生。')
]);
export const R82_PLANTS=Object.freeze([
 Object.freeze({id:FUSION_POTATO,name:'融合洋芋',icon:'potato',cost:50,cooldown:30,hp:300,ultimate:false,desc:'功能卡：在横向三株相邻植物的中间使用，按左中右顺序生成巨型植物卡片；失败不收费。'}),
 Object.freeze({id:'doll-pumpkin',name:'玩偶南瓜',icon:'pumpkin',cost:275,cooldown:30,hp:4000,pumpkin:true,jackImmune:true,ultimate:false,approximate:true,desc:'旅行可携带的武装南瓜素材；免疫玩偶匣爆炸。原版磁力南瓜+玩偶匣的素材取得流程尚待迁移。'}),
 ...GIANT_PRODUCTS
]);
export const GIANT_RECIPES=Object.freeze([
 ...GIANT_PRODUCTS.map(p=>Object.freeze({id:p.id,name:p.name,materials:p.materials,implemented:true})),
 Object.freeze({id:'ultimate-obsidian-pepper',name:'究极黑曜石辣椒菇',materials:['ultimate-obsidian-small-pepper','ultimate-obsidian-small-pepper','ultimate-obsidian-small-pepper'],materialNames:['究极黑曜石小辣椒菇','究极黑曜石小辣椒菇','究极黑曜石小辣椒菇'],implemented:false,ultimate:true,desc:'原版配方；黑曜石系及其旅行购买解锁尚未迁移，本版不可融合。'})
]);
export const giantSpec=id=>GIANT_PRODUCTS.find(p=>p.id===id)||null;
export const isGiantBody=id=>!!giantSpec(id)?.giant;
export const giantRecipe=(left,middle,right)=>GIANT_RECIPES.find(r=>r.materials[0]===left&&r.materials[1]===middle&&r.materials[2]===right)||null;
export const fusionCardCount=s=>Object.values(s?.fusionCards||{}).reduce((a,b)=>a+(Number.isInteger(b)&&b>0?b:0),0);
export const R82_TRAVEL_CARDS=Object.freeze([FUSION_POTATO,'doll-pumpkin','v6-cherry-pumpkin','melon','repeater','threepeater','chomper','tangle','seashroom','tallnut','gloom','spikeweed','spikerock']);
