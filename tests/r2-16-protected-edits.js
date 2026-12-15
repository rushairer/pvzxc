export const R2_16_EDITS={
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['squash-kelp','spicy-kelp','doom-kelp','solar-blover','wind-emperor-sun',...R2_2_IDS,'ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike','fivepeater','cherry-emperor-squash','triple-sun','scaredy-king','scaredy-queen','xc-cherry-chomp-nut',...R84_IDS,...R82_PLANTS.map(p=>p.id),XC_NUT,'imitation-solar-emperor','solar-pea-trio','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','solar-cherry-nut','blastlight-nut-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','cherry-split',...REFERENCE_FUSION_IDS,...FUSION_SPRITE_IDS,...FUSION_V8_SPRITE_IDS,...FUSION_V9_SPRITE_IDS,...FUSION_V10_SPRITE_IDS]);\n",
      "const dedicated=new Set(['spicy-kelp','doom-kelp','solar-blover','wind-emperor-sun',...R2_2_IDS,'ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike','fivepeater','cherry-emperor-squash','triple-sun','scaredy-king','scaredy-queen','xc-cherry-chomp-nut',...R84_IDS,...R82_PLANTS.map(p=>p.id),XC_NUT,'imitation-solar-emperor','solar-pea-trio','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','solar-cherry-nut','blastlight-nut-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','cherry-split',...REFERENCE_FUSION_IDS,...FUSION_SPRITE_IDS,...FUSION_V8_SPRITE_IDS,...FUSION_V9_SPRITE_IDS,...FUSION_V10_SPRITE_IDS]);\n"
    ]
  ],
  "src/engine.js": [
    [
      "function poolTerrain(s,row,item,cur){if((item.doomKelp||item.spicyKelp||item.squashKelp)&&!waterRow(s,row))return false;if(boardFor(s).terrain==='roof')return roofTerrain(item,cur);if(boardFor(s)!==POOL_BOARD)return true;if(s.mode==='travel'&&['travel-ice-rock','travel-fire-rock','travel-steel-rock','travel-magic-cattail'].includes(item.id)&&waterRow(s,row))return false;const aquatic=item.platform==='water'||item.waterPreferred;if(!waterRow(s,row))return !aquatic;if(aquatic)return item.platform!=='water'||!cur;return item.platform!=='roof'&&!!cur&&(cur.platform==='water'||getPlant(cur.id)?.waterPreferred);}\n",
      "function poolTerrain(s,row,item,cur){if((item.doomKelp||item.spicyKelp)&&!waterRow(s,row))return false;if(boardFor(s).terrain==='roof')return roofTerrain(item,cur);if(boardFor(s)!==POOL_BOARD)return true;if(s.mode==='travel'&&['travel-ice-rock','travel-fire-rock','travel-steel-rock','travel-magic-cattail'].includes(item.id)&&waterRow(s,row))return false;const aquatic=item.platform==='water'||item.waterPreferred;if(!waterRow(s,row))return !aquatic;if(aquatic)return item.platform!=='water'||!cur;return item.platform!=='roof'&&!!cur&&(cur.platform==='water'||getPlant(cur.id)?.waterPreferred);}\n"
    ],
    [
      " if((fusion?.doomKelp||fusion?.spicyKelp||fusion?.squashKelp)&&!waterRow(s,row))return false;\n",
      " if((fusion?.doomKelp||fusion?.spicyKelp)&&!waterRow(s,row))return false;\n"
    ],
    [
      "  if((recipe?.doomKelp||recipe?.spicyKelp||recipe?.squashKelp)&&!waterRow(s,row))return false;\n",
      "  if((recipe?.doomKelp||recipe?.spicyKelp)&&!waterRow(s,row))return false;\n"
    ],
    [
      " if(spec.growAfter&&p.age>spec.growAfter)p.grown=true;\n if(spec.squashKelp){\n  if(p.hp<=0||p.kelpCharges<=0){removePlant(s,r,c,p);return;}\n  p.kelpCooldown=Math.max(0,p.kelpCooldown-dt);\n  if(!waterRow(s,r)||p.kelpCooldown>1e-8)return;\n  const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n  if(!victim)return;\n  const hitX=victim.x,before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);\n  // Wiki mechanism specifies 21px of the original 135px tile, centered on the drowned target.\n  for(const z of s.zombies)if(z!==victim&&!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-hitX)<=BOARD.cw*21/135)leaderAwareDamage(s,z,600);\n  p.kelpCharges--;p.kelpCooldown=1;p.attackFx=.24;particles(s,hitX,y,'#73d9ce',14);\n  if(!p.kelpCharges)removePlant(s,r,c,p);\n  return;\n }\n",
      " if(spec.growAfter&&p.age>spec.growAfter)p.grown=true;\n"
    ],
    [
      " if((p.id===BLAST_EMPEROR||getPlant(p.id)?.doomKelp||getPlant(p.id)?.spicyKelp||getPlant(p.id)?.squashKelp)&&(splash||!(p.cover>0)))return;\n",
      " if((p.id===BLAST_EMPEROR||getPlant(p.id)?.doomKelp||getPlant(p.id)?.spicyKelp)&&(splash||!(p.cover>0)))return;\n"
    ]
  ],
  "src/levels.js": [
    [
      "export function travelCardPool(level,progress={}){return [...new Set([...level.deckIds,...travelUnlocks(level,progress),...PVZ2_IDS,'ice-electric-pea','doom-thunder','cobcannon',...TRAVEL_SUBTYPE_IDS,...R82_TRAVEL_CARDS,XC_NUT,'solar-cherry-nut','blastlight-nut-shooter','v6-cherry-squash','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','cherry-chomper','nut-chomper','xc-cherry-chomp-nut','cherry-nut','solar-bomb','cherry-shooter','cherry-gatling','super-cherry','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','blover','spikerock','flowerpot','cabbage','kernel','magnet','umbrella','cactus','marigold','cattail','pumpkin','squash','plantern','sun','pea','wall','cherry','potato','puff','fume','torch','ice-shroom','doom','gatling-pea','ice-gatling','travel-gatling-puff','solar-nut','imitation-solar-emperor',BLAST_EMPEROR,'doom-wall','twin-sun','triple-sun','threepeater','fivepeater','ice-fivepeater','cherry-fivepeater','fivepeater-gatling','solar-spike','v6-cherry-spikeweed','spikeweed','scaredy','solar-scared','hypno-scared','v10-ice-scaredy','solar-pea','solar-pea-trio','solar-blover','gravebuster','hypno','charred-three','jalapeno','travel-ash-three','lilypad','doom-kelp','spicy-kelp','squash-kelp','tangle'])];}\n",
      "export function travelCardPool(level,progress={}){return [...new Set([...level.deckIds,...travelUnlocks(level,progress),...PVZ2_IDS,'ice-electric-pea','doom-thunder','cobcannon',...TRAVEL_SUBTYPE_IDS,...R82_TRAVEL_CARDS,XC_NUT,'solar-cherry-nut','blastlight-nut-shooter','v6-cherry-squash','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','cherry-chomper','nut-chomper','xc-cherry-chomp-nut','cherry-nut','solar-bomb','cherry-shooter','cherry-gatling','super-cherry','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','blover','spikerock','flowerpot','cabbage','kernel','magnet','umbrella','cactus','marigold','cattail','pumpkin','squash','plantern','sun','pea','wall','cherry','potato','puff','fume','torch','ice-shroom','doom','gatling-pea','ice-gatling','travel-gatling-puff','solar-nut','imitation-solar-emperor',BLAST_EMPEROR,'doom-wall','twin-sun','triple-sun','threepeater','fivepeater','ice-fivepeater','cherry-fivepeater','fivepeater-gatling','solar-spike','v6-cherry-spikeweed','spikeweed','scaredy','solar-scared','hypno-scared','v10-ice-scaredy','solar-pea','solar-pea-trio','solar-blover','gravebuster','hypno','charred-three','jalapeno','travel-ash-three','lilypad','doom-kelp','spicy-kelp','tangle'])];}\n"
    ]
  ],
  "src/model.js": [
    [
      "  f('spicy-kelp','火爆水草',['tangle','jalapeno'],{icon:'spicy-kelp',ordered:true,cost:125,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,spicyKelp:true,onDeathRowFire:1800},'有序融合：缠绕水草为底座。仅水路，拖走近处可溺死的僵尸，死亡释放本行1800伤害辣椒火焰。'),\n  f('squash-kelp','窝瓜水草',['tangle','squash'],{icon:'squash-kelp',ordered:true,cost:75,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,squashKelp:true},'有序融合：缠绕水草为底座。仅水路，最多溺死三只僵尸，每秒一次，每次对极近的同排敌人造成600伤害。')\n",
      "  f('spicy-kelp','火爆水草',['tangle','jalapeno'],{icon:'spicy-kelp',ordered:true,cost:125,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,spicyKelp:true,onDeathRowFire:1800},'有序融合：缠绕水草为底座。仅水路，拖走近处可溺死的僵尸，死亡释放本行1800伤害辣椒火焰。')\n"
    ],
    [
      "    hp:spec.id==='travel-fire-emperor'?spec.hp+3000:spec.hp,maxHp:spec.hp,age:0,attackFx:0,hurtFx:0,fireTimer:.65,sunTimer:spec.sun?6:Infinity,...windState(spec.id),...(spec.squashKelp?{kelpCharges:3,kelpCooldown:0}:{}),\n",
      "    hp:spec.id==='travel-fire-emperor'?spec.hp+3000:spec.hp,maxHp:spec.hp,age:0,attackFx:0,hurtFx:0,fireTimer:.65,sunTimer:spec.sun?6:Infinity,...windState(spec.id),\n"
    ]
  ],
  "src/render.js": [
    [
      "import {drawSpicyKelp,SPICY_KELP} from './r2-15-kelp-art.js';\nimport {drawSquashKelp,SQUASH_KELP} from './r2-16-kelp-art.js';\n",
      "import {drawSpicyKelp,SPICY_KELP} from './r2-15-kelp-art.js';\n"
    ],
    [
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(p.id===SQUASH_KELP){c.save();c.translate(x,y);c.scale(scale,scale);drawSquashKelp(c,p,time,prefersReducedMotion);c.restore();return;}\n",
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n"
    ]
  ],
  "src/save.js": [
    [
      " base.emperorTimer=base.emperorCharge?number(p.emperorTimer,0,0,1):0;\n if(base.id==='squash-kelp'){base.kelpCharges=integer(p.kelpCharges,3,0,3);base.kelpCooldown=number(p.kelpCooldown,0,0,1);}\n",
      " base.emperorTimer=base.emperorCharge?number(p.emperorTimer,0,0,1):0;\n"
    ]
  ],
  "src/visual-audit.js": [
    [
      "export function plantRoute(id){if(id==='squash-kelp')return 'R2-16 独立矢量';if(id==='spicy-kelp')return 'R2-15 独立矢量';if(id==='doom-kelp')return 'R2-14 独立矢量';if(isFullLineArt(id))return 'R2-11 独立矢量';const hit=routeChecks.find(([,fn])=>fn(id));if(hit)return `R${hit[0]}专项`;return {redrawn:'R15专项',dedicated:'早期专属',base:'基础图集',fallback:'旧通用/组合'}[artStatus(id)];}\n",
      "export function plantRoute(id){if(id==='spicy-kelp')return 'R2-15 独立矢量';if(id==='doom-kelp')return 'R2-14 独立矢量';if(isFullLineArt(id))return 'R2-11 独立矢量';const hit=routeChecks.find(([,fn])=>fn(id));if(hit)return `R${hit[0]}专项`;return {redrawn:'R15专项',dedicated:'早期专属',base:'基础图集',fallback:'旧通用/组合'}[artStatus(id)];}\n"
    ],
    [
      "const plants=[...new Map([...ART_ROSTER,...TRAVEL_VARIANTS].map(p=>[p.id,p])).values()].map(p=>{const ref=artReference(p.id),newData=R45_REFERENCE[p.id],data=R44_REFERENCE[p.id];if(p.id==='squash-kelp')return visual('plant',p.id,p.name,plantRoute(p.id),{url:'https://wiki.biligame.com/pvzrh/窝瓜水草',note:'Seed.1050 三次溺死与600伤害已核对'},'link-only','独立窝瓜脸与水草叶片；原版像素相似度未验收','待机摆动、攻击及受击');if(p.id==='spicy-kelp')return visual('plant',p.id,p.name,plantRoute(p.id),{url:'https://wiki.biligame.com/pvzrh/火爆水草',note:'Seed.1049 有序公式、亡语及属性文字已核对'},'link-only','新增独立红辣椒水草矢量；原版像素相似度未验收','待机摆动、受击色彩、辣椒整行火焰');if(p.id==='doom-kelp')return visual('plant',p.id,p.name,plantRoute(p.id),{url:'https://wiki.biligame.com/pvzrh/毁灭水草',note:'3.7 实装、4.0 不留毁灭睡莲；文字机制已核对'},'link-only','新增独立深灰水草与毁灭菇冠、红眼；原版逐帧及实机相似度未验收','待机摆动、受击色彩、触发水草与毁灭粒子');if(isFullLineArt(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),null,'none','单一豌豆射手主体、一个15孔多孔枪管；整列豌豆覆盖5行/6行，每轮每个僵尸只受一颗伤害','待机摆动/整列齐射与枪口闪光/受击/死亡：新刺版原创动画');if(['ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R96 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='fivepeater')return Object.freeze({...visual('plant',p.id,p.name,'R95 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='cherry-emperor-squash')return Object.freeze({...visual('plant',p.id,p.name,'R92 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['triple-sun','scaredy-king','scaredy-queen'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R88 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='xc-cherry-chomp-nut')return Object.freeze({...visual('plant',p.id,p.name,'R86 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(R84_IDS.includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R84 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(R82_PLANTS.some(q=>q.id===p.id))return visual('plant',p.id,p.name,'R82 巨型植物','https://wiki.biligame.com/pvzrh/融合洋芋/融合配方','link-only',p.desc,defaultMotion);if(['fourth-cherry','fifth-cherry'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R80 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='imitation-solar-emperor')return Object.freeze({...visual('plant',p.id,p.name,'R79 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['second-cherry','third-cherry','blastlight-chomper'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R73 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='solar-pea-trio')return Object.freeze({...visual('plant',p.id,p.name,'R72 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['solar-cherry-nut','blastlight-nut-shooter'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R71 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['xc-end-cherry','xc-end-cherry-gatling'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R62 新刺原创',null,'none',p.id==='xc-end-cherry'?'满头朝外红刺；2000伤害完整樱桃炸弹':'红色机枪帽、终极射手同分布朝外红刺；2000伤害四连发',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='xc-final-cherry-gatling')return Object.freeze({...visual('plant',p.id,p.name,'R57 新刺原创',null,'none','用户指定红色机枪帽、无帽顶叶片；真实四连发双果樱桃炸弹',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['xc-ultimate-cherry-gatling','xc-final-cherry'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R56 新刺原创',null,'none',p.id==='xc-final-cherry'?'用户指定朝外红刺，完整双果樱桃炸弹1800伤害/1.48格半径':'用户指定机枪帽顶红叶；沿用机枪逐发频率、究极樱桃750伤害',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='xc-ultimate-cherry')return Object.freeze({...visual('plant',p.id,p.name,'R56 新刺原创',null,'none','用户指定超级樱桃射手造型不变、后方叶片改红；单发与爆炸均750，范围不变',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(isR55Art(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),{url:p.source,note:'BWIKI 属性与配方；动作尚未对照'},'link-only','R55 原创独立美术和核心技能近似',defaultMotion);if(isPvz2(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),null,'none','R86 十种二代植物：参考可见原版造型的独立矢量重绘与战斗动画；未取得原版逐帧素材，不计相似度',defaultMotion);if(p.id===XC_NUT)return Object.freeze({...visual('plant',p.id,p.name,'R52 新刺原创',null,'none','用户已确认概念：光滑红色坚果，左偏三叶、无底叶；非原版复刻对象','真实攻击后坐与眨眼，独立弹丸三次命中；游戏内缩放待验收'),originalVersion:'新刺版原创（无需融合版对照）'});if(R51_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,'link-only',R51_REFERENCE[p.id].feature,defaultMotion);if(R48_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,R48_REFERENCE[p.id].experimental?'none':'link-only',R48_REFERENCE[p.id].feature,defaultMotion);if(R47_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,'link-only',R47_REFERENCE[p.id].feature,defaultMotion);if(R46_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,R46_REFERENCE[p.id].card?'card-reviewed':'link-only',R46_REFERENCE[p.id].feature,defaultMotion);if(newData)return visual('plant',p.id,p.name,plantRoute(p.id),ref,newData.card?'card-reviewed':'link-only',newData.feature,defaultMotion);return visual('plant',p.id,p.name,plantRoute(p.id),data?ref:oldVideos[p.id]?{url:oldVideos[p.id],note:'R43历史开发记录引用的旧版演示；本轮未重新核验'}:ref,data?'card-reviewed':oldVideos[p.id]?'historical-video':ref?'link-only':'none',data?data.feature+'；仅50px卡面可见，高清形状、颜色与器官待对照':defaultGap);});\n",
      "const plants=[...new Map([...ART_ROSTER,...TRAVEL_VARIANTS].map(p=>[p.id,p])).values()].map(p=>{const ref=artReference(p.id),newData=R45_REFERENCE[p.id],data=R44_REFERENCE[p.id];if(p.id==='spicy-kelp')return visual('plant',p.id,p.name,plantRoute(p.id),{url:'https://wiki.biligame.com/pvzrh/火爆水草',note:'Seed.1049 有序公式、亡语及属性文字已核对'},'link-only','新增独立红辣椒水草矢量；原版像素相似度未验收','待机摆动、受击色彩、辣椒整行火焰');if(p.id==='doom-kelp')return visual('plant',p.id,p.name,plantRoute(p.id),{url:'https://wiki.biligame.com/pvzrh/毁灭水草',note:'3.7 实装、4.0 不留毁灭睡莲；文字机制已核对'},'link-only','新增独立深灰水草与毁灭菇冠、红眼；原版逐帧及实机相似度未验收','待机摆动、受击色彩、触发水草与毁灭粒子');if(isFullLineArt(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),null,'none','单一豌豆射手主体、一个15孔多孔枪管；整列豌豆覆盖5行/6行，每轮每个僵尸只受一颗伤害','待机摆动/整列齐射与枪口闪光/受击/死亡：新刺版原创动画');if(['ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R96 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='fivepeater')return Object.freeze({...visual('plant',p.id,p.name,'R95 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='cherry-emperor-squash')return Object.freeze({...visual('plant',p.id,p.name,'R92 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['triple-sun','scaredy-king','scaredy-queen'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R88 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='xc-cherry-chomp-nut')return Object.freeze({...visual('plant',p.id,p.name,'R86 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(R84_IDS.includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R84 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(R82_PLANTS.some(q=>q.id===p.id))return visual('plant',p.id,p.name,'R82 巨型植物','https://wiki.biligame.com/pvzrh/融合洋芋/融合配方','link-only',p.desc,defaultMotion);if(['fourth-cherry','fifth-cherry'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R80 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='imitation-solar-emperor')return Object.freeze({...visual('plant',p.id,p.name,'R79 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['second-cherry','third-cherry','blastlight-chomper'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R73 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='solar-pea-trio')return Object.freeze({...visual('plant',p.id,p.name,'R72 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['solar-cherry-nut','blastlight-nut-shooter'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R71 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['xc-end-cherry','xc-end-cherry-gatling'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R62 新刺原创',null,'none',p.id==='xc-end-cherry'?'满头朝外红刺；2000伤害完整樱桃炸弹':'红色机枪帽、终极射手同分布朝外红刺；2000伤害四连发',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='xc-final-cherry-gatling')return Object.freeze({...visual('plant',p.id,p.name,'R57 新刺原创',null,'none','用户指定红色机枪帽、无帽顶叶片；真实四连发双果樱桃炸弹',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['xc-ultimate-cherry-gatling','xc-final-cherry'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R56 新刺原创',null,'none',p.id==='xc-final-cherry'?'用户指定朝外红刺，完整双果樱桃炸弹1800伤害/1.48格半径':'用户指定机枪帽顶红叶；沿用机枪逐发频率、究极樱桃750伤害',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='xc-ultimate-cherry')return Object.freeze({...visual('plant',p.id,p.name,'R56 新刺原创',null,'none','用户指定超级樱桃射手造型不变、后方叶片改红；单发与爆炸均750，范围不变',defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(isR55Art(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),{url:p.source,note:'BWIKI 属性与配方；动作尚未对照'},'link-only','R55 原创独立美术和核心技能近似',defaultMotion);if(isPvz2(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),null,'none','R86 十种二代植物：参考可见原版造型的独立矢量重绘与战斗动画；未取得原版逐帧素材，不计相似度',defaultMotion);if(p.id===XC_NUT)return Object.freeze({...visual('plant',p.id,p.name,'R52 新刺原创',null,'none','用户已确认概念：光滑红色坚果，左偏三叶、无底叶；非原版复刻对象','真实攻击后坐与眨眼，独立弹丸三次命中；游戏内缩放待验收'),originalVersion:'新刺版原创（无需融合版对照）'});if(R51_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,'link-only',R51_REFERENCE[p.id].feature,defaultMotion);if(R48_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,R48_REFERENCE[p.id].experimental?'none':'link-only',R48_REFERENCE[p.id].feature,defaultMotion);if(R47_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,'link-only',R47_REFERENCE[p.id].feature,defaultMotion);if(R46_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,R46_REFERENCE[p.id].card?'card-reviewed':'link-only',R46_REFERENCE[p.id].feature,defaultMotion);if(newData)return visual('plant',p.id,p.name,plantRoute(p.id),ref,newData.card?'card-reviewed':'link-only',newData.feature,defaultMotion);return visual('plant',p.id,p.name,plantRoute(p.id),data?ref:oldVideos[p.id]?{url:oldVideos[p.id],note:'R43历史开发记录引用的旧版演示；本轮未重新核验'}:ref,data?'card-reviewed':oldVideos[p.id]?'historical-video':ref?'link-only':'none',data?data.feature+'；仅50px卡面可见，高清形状、颜色与器官待对照':defaultGap);});\n"
    ]
  ],
  "tests/alpha13.test.js": [
    [
      " assert.equal(RECIPES.length,458);\n",
      " assert.equal(RECIPES.length,457);\n"
    ]
  ],
  "tests/fusion-high-tier.test.js": [
    [
      " assert.equal(RECIPES.length,458);\n",
      " assert.equal(RECIPES.length,457);\n"
    ]
  ],
  "tests/fusions10.test.js": [
    [
      " assert.equal(RECIPES.length,458);\n",
      " assert.equal(RECIPES.length,457);\n"
    ],
    [
      " assert.equal(new Set(keys).size,458);\n",
      " assert.equal(new Set(keys).size,457);\n"
    ],
    [
      " assert.equal(ids.size,458);\n",
      " assert.equal(ids.size,457);\n"
    ]
  ],
  "tests/fusions8.test.js": [
    [
      " assert.equal(RECIPES.length,458);\n",
      " assert.equal(RECIPES.length,457);\n"
    ]
  ],
  "tests/fusions9.test.js": [
    [
      " assert.equal(RECIPES.length,458);\n",
      " assert.equal(RECIPES.length,457);\n"
    ]
  ],
  "tests/model.test.js": [
    [
      " assert.equal(RECIPES.length,458);\n",
      " assert.equal(RECIPES.length,457);\n"
    ],
    [
      "  const allowed=canUsePlant('endless',recipe.id);const s=(recipe.doomKelp||recipe.spicyKelp||recipe.squashKelp)?newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail',recipe.id]):allowed?generous(recipe.id):newTravel('classic-survival',[recipe.id,'sun'],{completedLevels:['travel-16']});s.sun=100000;s.selected=recipe.id;\n",
      "  const allowed=canUsePlant('endless',recipe.id);const s=(recipe.doomKelp||recipe.spicyKelp)?newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail',recipe.id]):allowed?generous(recipe.id):newTravel('classic-survival',[recipe.id,'sun'],{completedLevels:['travel-16']});s.sun=100000;s.selected=recipe.id;\n"
    ]
  ],
  "tests/plant-art-r13.test.js": [
    [
      " assert.equal(ART_ROSTER.length,526+PVZ2_IDS.length);assert.equal(new Set(ART_ROSTER.map(p=>p.id)).size,526+PVZ2_IDS.length);\n const counts=artCounts();assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),526+PVZ2_IDS.length);\n",
      " assert.equal(ART_ROSTER.length,525+PVZ2_IDS.length);assert.equal(new Set(ART_ROSTER.map(p=>p.id)).size,525+PVZ2_IDS.length);\n const counts=artCounts();assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),525+PVZ2_IDS.length);\n"
    ]
  ],
  "tests/plant-art.test.js": [
    [
      " assert.equal(RECIPES.length,458);\n assert.equal(RECIPES.length-R2_3_RECIPE_IDS.size,455);\n",
      " assert.equal(RECIPES.length,457);\n assert.equal(RECIPES.length-R2_3_RECIPE_IDS.size,454);\n"
    ]
  ],
  "tests/r48-art.test.js": [
    [
      "test('R48 five distinct read-only silhouettes, real pose and truthful source statuses',()=>{const seen=new Set();for(const id of R48_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR48Plant(c,p,0,true)));seen.add(idle);assert.deepEqual(p,copy);p.r45MagnetFx=.45;p.r48VacuumFx=.32;p.hp=p.maxHp*.2;p.squashWindup=.4;p.attackFx=.3;p.cannonTimer=0;assert.notEqual(idle,capture(c=>drawR48Plant(c,p,0,true)),id);capture(c=>paintPlant(c,p,80,145,.9,0));assert.equal(plantRoute(id),R2_5_SQUASH_IDS.includes(id)?'R25专项':R2_3_IDS.includes(id)?'R23专项':'R48专项');const r=VISUAL_AUDIT.find(x=>x.kind==='plant'&&x.id===id);assert.equal(r.evidence,R48_REFERENCE[id].experimental?'none':'link-only');assert.equal(r.accepted,false);assert.equal(r.similarity,null);if(R48_REFERENCE[id].experimental)assert.equal(r.source,'');}assert.equal(seen.size,5);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1+1+1);});\n",
      "test('R48 five distinct read-only silhouettes, real pose and truthful source statuses',()=>{const seen=new Set();for(const id of R48_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR48Plant(c,p,0,true)));seen.add(idle);assert.deepEqual(p,copy);p.r45MagnetFx=.45;p.r48VacuumFx=.32;p.hp=p.maxHp*.2;p.squashWindup=.4;p.attackFx=.3;p.cannonTimer=0;assert.notEqual(idle,capture(c=>drawR48Plant(c,p,0,true)),id);capture(c=>paintPlant(c,p,80,145,.9,0));assert.equal(plantRoute(id),R2_5_SQUASH_IDS.includes(id)?'R25专项':R2_3_IDS.includes(id)?'R23专项':'R48专项');const r=VISUAL_AUDIT.find(x=>x.kind==='plant'&&x.id===id);assert.equal(r.evidence,R48_REFERENCE[id].experimental?'none':'link-only');assert.equal(r.accepted,false);assert.equal(r.similarity,null);if(R48_REFERENCE[id].experimental)assert.equal(r.source,'');}assert.equal(seen.size,5);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1+1);});\n"
    ]
  ],
  "tests/r51-art.test.js": [
    [
      "test('R51 three independent layered plants with separate weapon poses and honest audit',()=>{const seen=new Set();for(const id of R51_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR51Plant(c,p,0,true)));assert.deepEqual(p,copy);seen.add(idle);p.r35Shot=.12;p.attackFx=.24;p.hp=p.maxHp*.2;assert.notEqual(capture(c=>drawR51Plant(c,p,0,true)),idle);capture(c=>paintPlant(c,p,100,150,.8,0));const row=VISUAL_AUDIT.find(r=>r.id===id&&r.kind==='plant');assert.equal(row.route,'R51专项');assert.equal(row.evidence,'link-only');assert.equal(row.accepted,false);}assert.equal(seen.size,3);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1+1+1);const p=createPlant('travel-iron-team');p.r35Air=.24;assert.equal(r51Pose(p,0,true).shot,0);assert.equal(r51Pose(p,0,true).sniper,0);assert.equal(r51Pose(p,0,true).air,1);});\n",
      "test('R51 three independent layered plants with separate weapon poses and honest audit',()=>{const seen=new Set();for(const id of R51_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR51Plant(c,p,0,true)));assert.deepEqual(p,copy);seen.add(idle);p.r35Shot=.12;p.attackFx=.24;p.hp=p.maxHp*.2;assert.notEqual(capture(c=>drawR51Plant(c,p,0,true)),idle);capture(c=>paintPlant(c,p,100,150,.8,0));const row=VISUAL_AUDIT.find(r=>r.id===id&&r.kind==='plant');assert.equal(row.route,'R51专项');assert.equal(row.evidence,'link-only');assert.equal(row.accepted,false);}assert.equal(seen.size,3);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1+1);const p=createPlant('travel-iron-team');p.r35Air=.24;assert.equal(r51Pose(p,0,true).shot,0);assert.equal(r51Pose(p,0,true).sniper,0);assert.equal(r51Pose(p,0,true).air,1);});\n"
    ]
  ],
  "tests/ui.test.js": [
    [
      "  assert.equal(el('recipeGrid').children.length,458);assert.ok(el('shatterChallengeStart'));assert.ok(el('shatterChallengeResume'));assert.ok(el('mysteryShatter'));assert.ok(el('mysteryWindEmperor'));assert.ok(el('mysteryFullLine'));assert.ok(el('windChallengeStart'));assert.ok(el('windChallengeResume'));assert.ok(el('fullLineChallengeStart'));assert.ok(el('fullLineChallengeResume'));assert.equal(el('giantRecipeGrid').children.length,10);assert.ok(el('giantRecipeGrid').children.some(x=>x.children[1].textContent.includes('尚未开放')));\n",
      "  assert.equal(el('recipeGrid').children.length,457);assert.ok(el('shatterChallengeStart'));assert.ok(el('shatterChallengeResume'));assert.ok(el('mysteryShatter'));assert.ok(el('mysteryWindEmperor'));assert.ok(el('mysteryFullLine'));assert.ok(el('windChallengeStart'));assert.ok(el('windChallengeResume'));assert.ok(el('fullLineChallengeStart'));assert.ok(el('fullLineChallengeResume'));assert.equal(el('giantRecipeGrid').children.length,10);assert.ok(el('giantRecipeGrid').children.some(x=>x.children[1].textContent.includes('尚未开放')));\n"
    ]
  ]
};
