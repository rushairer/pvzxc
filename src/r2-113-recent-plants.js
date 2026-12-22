// XC original fusion plants. Damage redirects and healing are non-recursive.
export const HIGH_NUT_SHROOM='high-nut-shroom', POT_EMPEROR='pot-emperor',
 DIAMOND_SHIELD='diamond-shield', METAL_SHROOM='metal-shroom', MAGNET_NUT='v6-wall-magnet';
const high=(id,name,inputs,hp,cost,extra,desc)=>Object.freeze({
 id,name,icon:id,inputs:Object.freeze(inputs),hp,cooldown:50,ultimate:true,xcOriginal:true,
 highCostFusion:true,fusionSunCost:cost,...extra,desc
});
export const RECENT_PREMIUM_RECIPES=Object.freeze([
 high(HIGH_NUT_SHROOM,'高坚菇',['puff-nut','tallnut'],8000,400,{unique:true},'全场仅一株；替全场植物承伤，每次伤害最多10，分享全场植物回血。'),
 high(POT_EMPEROR,'花盆大帝',['travel-solar-pot','travel-solar-emperor'],4000,200,{sun:50,sunInterval:1},'每秒50阳光；点击立即获得500阳光，全场平均承担合计1000韧性的最高优先级代价。每次生产3%概率释放巨型阳光坚果并回满全场植物。'),
 high(DIAMOND_SHIELD,'钻石盾',['gold-shield','marigold'],25000,200,{temporaryPlant:true,pureShield:true,cooldown:5},'替同排后方植物承伤并共享回血；临时护盾不会替钻石盾承伤。亦可由临时卡槽购买。'),
 high(METAL_SHROOM,'金属菇',['marigold','ice-shroom'],300,100,{},'点击爆炸，使全场僵尸金属化10秒；磁铁优先吸走防具，无防具时吸走本体。自身不是磁铁。')
]);
export function livingPlants(s){
 const entries=[],seen=new Set();
 for(let row=0;row<s.grid.length;row++)for(let col=0;col<s.grid[row].length;col++){
  const p=s.grid[row][col];if(!p||p.hp<=0||seen.has(p))continue;
  seen.add(p);entries.push({p,row,col});
 }
 return entries;
}
export const hasHighNut=(s,except=null)=>s.grid.some(row=>row.some(p=>p?.id===HIGH_NUT_SHROOM&&p!==except&&p.hp>0));
export function guardianFor(s,p,row,col){
 let diamond=null;
 for(let rr=0;rr<s.grid.length;rr++)for(let cc=0;cc<s.grid[rr].length;cc++){
  const q=s.grid[rr][cc];if(!q||q.hp<=0)continue;
  if(q.id===HIGH_NUT_SHROOM)return {p:q,row:rr,col:cc};
  if(!diamond&&p.id!==DIAMOND_SHIELD&&q.id===DIAMOND_SHIELD&&rr===row&&cc>col)diamond={p:q,row:rr,col:cc};
 }
 return diamond;
}
export function shareHealing(s,p,amount){
 if(!(amount>0))return;
 const entries=livingPlants(s),origin=entries.find(e=>e.p===p);
 if(!origin)return;
 for(const e of entries){
  if(e.p===p)continue;
  if(e.p.id!==HIGH_NUT_SHROOM&&!(e.p.id===DIAMOND_SHIELD&&e.row===origin.row&&e.col>origin.col))continue;
  e.p.hp=Math.max(e.p.hp,Math.min(e.p.maxHp,e.p.hp+amount));
 }
}
export function healRecent(s,p,amount){
 if(!p||p.hp<=0||!(amount>0))return 0;
 const before=p.hp;p.hp=Math.max(before,Math.min(p.maxHp,before+amount));
 const actual=p.hp-before;shareHealing(s,p,actual);return actual;
}
export const metalized=z=>(z.xcMetalLeft||0)>1e-8;
export function pullMetalized(z){
 if(!metalized(z)||z.hp<=0)return false;
 if(z.armor>0){z.hp=Math.max(0,z.hp-z.armor);z.armor=0;z.armorMax=0;}
 else{z.hp=0;z.armor=0;}
 z.hitFx=.26;return true;
}
