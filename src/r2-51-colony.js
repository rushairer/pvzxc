// Each body has an independent HP and fire clock. The front body is stored
// on the plant itself, so existing armour, healing and damage use their
// normal paths without creating 250 grid entities or drawing 250 health bars.
export const COLONY='small-mushroom-colony';
export const COLONY_INITIAL=100,COLONY_MAX=250,COLONY_GROWTH=5;
export function colonyState(hp,interval=1.5){
 return {colonyMembers:Array.from({length:COLONY_INITIAL-1},(_,i)=>({hp,fireTimer:.65+(i+1)*interval/COLONY_INITIAL})),colonyGrowthTimer:COLONY_GROWTH};
}
export function colonyPopulation(p){return p?.id===COLONY&&p.hp>0?1+(p.colonyMembers?.length||0):0;}
export function loseColonyBody(p){
 if(!p.colonyMembers?.length)return false;
 const next=p.colonyMembers.shift();p.hp=next.hp;p.fireTimer=next.fireTimer;return true;
}
export function growColony(p,dt){
 p.colonyGrowthTimer-=dt;
 while(p.colonyGrowthTimer<=1e-8){
  p.colonyGrowthTimer+=COLONY_GROWTH;
  if(colonyPopulation(p)<COLONY_MAX)p.colonyMembers.push({hp:p.maxHp,fireTimer:.65});
 }
}
export function restoreColony(p,source){
 if(Array.isArray(source.colonyMembers))p.colonyMembers=source.colonyMembers.slice(0,COLONY_MAX-1).filter(m=>Number.isFinite(m?.hp)&&m.hp>0).map(m=>({hp:Math.min(p.maxHp,m.hp),fireTimer:Number.isFinite(m.fireTimer)?Math.max(0,Math.min(30,m.fireTimer)):.65}));
 p.colonyGrowthTimer=Number.isFinite(source.colonyGrowthTimer)?Math.max(0,Math.min(COLONY_GROWTH,source.colonyGrowthTimer)):COLONY_GROWTH;
}
