// R2-3 ice/electric fusion mechanics; all timing uses simulation seconds.
export const ICE_ELECTRIC='ice-electric-pea',DOOM_THUNDER='doom-thunder',SHATTER='shatter-ice-pea';
export const THUNDER_MUSHROOM='thunder-mushroom',THUNDERSTORM_MUSHROOM='thunderstorm-mushroom',THUNDER_SHATTER='thunder-god-shatter';
export const BROTHER_ULTIMATE_CHANCE=.03;
export const BROTHER_ULTIMATE_SPREAD=5;
export function brotherUltimateRoll(spec,random=Math.random){return !!spec?.brotherUltimate&&random()<(spec.brotherUltimateChance??BROTHER_ULTIMATE_CHANCE);}
// 超级机枪射手倾泻：每发独立随机角度，不做规律扫描。返回本批要发射的角度数组（弧度）。
export function brotherUltimateAngles(spec,random=Math.random){
 const shots=spec?.brotherUltimateShots??3,spread=(spec?.brotherUltimateSpread??BROTHER_ULTIMATE_SPREAD)*Math.PI/180;
 const out=[];for(let i=0;i<shots;i++)out.push((random()*2-1)*spread);return out;
}
export const R2_3_RECIPES=Object.freeze([
 {id:ICE_ELECTRIC,name:'冰电射手',inputs:['electric-pea','ice-shroom'],icon:ICE_ELECTRIC,hp:300,cooldown:7.5,damage:20,interval:1.5,pierce:true,ultimate:false,xcOriginal:true,desc:'普通融合：冰电子弹贯穿敌人，继承电能连锁，附加10秒寒冰减速。'},
 {id:DOOM_THUNDER,name:'毁雷菇',inputs:['doom','electric-pea'],icon:DOOM_THUNDER,hp:300,cooldown:50,ultimate:false,xcOriginal:true,manualThunder:true,desc:'普通融合：点击引爆，毁灭菇范围内落雷，当前韧性低于5000秒杀，达到5000造成4000伤害。'},
 {id:SHATTER,name:'碎冰射手',inputs:[ICE_ELECTRIC,DOOM_THUNDER],icon:SHATTER,hp:300,cooldown:50,damage:100,interval:3,mystery:true,ultimate:false,xcOriginal:true,desc:'神秘植物：3秒1发，自身及分裂电能弹均不施加寒冰减速。冻结首敌延迟1秒秒杀；减速首敌延迟1秒扣100+满血25%，然后变为穿透电能弹；普通首敌扣100并向右、右上22.5°、右下22.5°分裂电能弹。'},
 {id:THUNDER_MUSHROOM,name:'天雷菇',inputs:[DOOM_THUNDER,'electric-pea'],icon:THUNDER_MUSHROOM,hp:300,cooldown:50,ultimate:true,xcOriginal:true,manualThunderRing:true,ringCount:20,ringRounds:3,desc:'究极植物：手动点击，爆炸机制与毁雷菇相同；爆炸后每18度发射一枚电能豌豆，共3轮。'},
 {id:THUNDERSTORM_MUSHROOM,name:'雷霆菇',inputs:[THUNDER_MUSHROOM,'lightning-reed'],icon:THUNDERSTORM_MUSHROOM,hp:300,cooldown:50,ultimate:true,xcOriginal:true,manualThunderRing:true,ringCount:40,ringRounds:5,desc:'究极植物：手动点击；每9度发射一枚电能豌豆，共5轮。'},
 {id:THUNDER_SHATTER,name:'雷神碎冰射手',inputs:[THUNDERSTORM_MUSHROOM,SHATTER],icon:THUNDER_SHATTER,hp:300,damage:100,interval:1.5,shots:6,burstShots:6,r96Gatling:true,thunderShatter:true,pierce:true,mystery:true,ultimate:true,xcOriginal:true,brotherUltimate:true,brotherUltimateChance:.03,brotherUltimateDuration:5,brotherUltimateGap:.04,brotherUltimateShots:3,brotherUltimateSpread:5,desc:'神秘究极射手：机枪豌豆射手攻速，每轮6发穿透导电冰弹。普通命中100伤害并附加10秒寒冰减速；命中减速目标额外造成最大生命值50%的伤害并解除减速；冻结目标直接秒杀。子弹继续穿透导电。超级机枪射手特性：每轮3%概率开大，回满韧性并进入5秒大招，以0.04秒间隔倾泻雷神碎冰弹。'},
]);
const live=z=>z.hp>0&&!z.dead&&!z.charmed&&!z.submerged&&!z.airborne&&!z.r31Soul&&!(z.type==='obsidian-imp'&&z.chargeLeft>0);
export const thunderDamage=hp=>hp<5000?hp:4000;
export function coldState(z){if(z.frozen>0&&(!(z.butter>0)||z.frostCycle||z.r54Frost>0))return 'frozen';if(z.slow>0&&(!(z.r54Shadow>0)||z.r54Frost>0||z.frost>0))return 'slow';return 'normal';}
export const shatterDamage=(state,hp,maxHp)=>state==='frozen'?hp:state==='slow'?100+maxHp*.25:100;
function shot(kind,x,y,row,owner,angle=0,hit=[]){const electric=kind!=='shatter';return {x,y,originX:x,originY:y,row,icon:kind==='ice-electric'?ICE_ELECTRIC:electric?'electric-pea':SHATTER,artPlantId:electric?'electric-pea':SHATTER,r23Kind:kind,damage:electric?20:100,life:6,speed:325*Math.cos(angle),vy:325*Math.sin(angle),hit:new Set(hit),torchCells:new Set(),through:electric,r96Owner:owner};}
export function launchR23(s,p,row,x,y){if(s.bullets.length>=600)return false;s.bullets.push(shot(p.id===ICE_ELECTRIC?'ice-electric':'shatter',x,y,row,p.r96Id));return true;}
function split(s,b,angles){for(const angle of angles){if(s.bullets.length>=600)break;s.bullets.push(shot('electric',b.x+2,b.y,b.row,b.r96Owner,angle,[...b.hit]));}b.life=-1;}
export function advanceR23(s,b,dt,B,api){
 if(!b.r23Kind)return false;
 if(b.r23Wait!==undefined){b.r23Wait=Math.max(0,b.r23Wait-dt);const z=s.zombies.find(z=>z.id===b.r23Target);
  if(z&&!z.dead){b.x=z.x;b.y=z.y-38;b.row=z.row;}
  if(b.r23Wait<=1e-8){if(z&&live(z))api.exact(z,shatterDamage(b.r23State,z.hp,z.maxHp));api.fx('electric',b.x,b.y,b.x+40,b.y);split(s,b,[0]);}return true;
 }
 const x=b.x,y=b.y;b.x+=b.speed*dt;b.y+=(b.vy||0)*dt;b.life-=dt;
 b.row=Math.max(0,Math.min(B.rows-1,Math.floor((b.y+38-B.y)/B.ch)));
 if(b.life<=0||b.y<B.y-60||b.y>B.y+B.h+30){b.life=-1;return true;}
 const dx=b.x-x,dy=b.y-y,d2=dx*dx+dy*dy||1;
 const hits=s.zombies.filter(z=>live(z)&&!b.hit.has(z.id)).map(z=>{const u=Math.max(0,Math.min(1,((z.x-x)*dx+(z.y-38-y)*dy)/d2));return {z,u,dist:Math.hypot(z.x-x-u*dx,z.y-38-y-u*dy)};}).filter(q=>q.dist<=23).sort((a,b)=>a.u-b.u||a.z.x-b.z.x||a.z.id-b.z.id);
 for(const {z} of hits){b.hit.add(z.id);z.hitFx=.26;
  if(b.r23Kind==='thunder-shatter'){
   const state=coldState(z);
   if(state==='frozen'){
    api.exact(z,z.hp);
   }else if(z.slow>0){
    // HP already includes armor. Consume the cold effect after the additional 50% max-HP hit.
    api.exact(z,100+(z.maxHp||z.hp)*.5);
    z.slow=0;z.r54Frost=0;z.r54Shadow=0;z.frost=0;
   }else{
    api.exact(z,100);
    if(z.hp>0&&!api.immune(z)){
     z.redHeat=false;
     z.slow=10;z.r54Frost=10;
    }
   }
   api.electric({...b,artPlantId:'electric-pea'},z);
   continue;
  }
  if(b.r23Kind==='shatter'){b.x=z.x;b.y=z.y-38;b.row=z.row;const state=coldState(z);if(state==='normal'){api.exact(z,100);split(s,b,[0,-Math.PI/8,Math.PI/8]);}else{b.r23Target=z.id;b.r23State=state;b.r23Wait=1;b.life=Math.max(b.life,2);}return true;}
  api.hit(z,b.damage);if(b.r23Kind==='ice-electric'&&!api.immune(z)){if(z.redHeat)z.redHeat=false;else{z.slow=Math.max(z.slow||0,10);z.r54Frost=Math.max(z.r54Frost||0,10);}}
  api.electric(b,z);
 }return true;
}
