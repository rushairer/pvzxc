// Travel adventure migration. Community metadata, not a verified 4.2 wave table.
export const TRAVEL_VARIANTS=Object.freeze([
 {id:'travel-solar-emperor',name:'阳光帝果',icon:'sun-wall',inputs:['solar-nut','wall'],hp:4000,cost:150,cooldown:50,travelOnly:true,desc:'受击固定50韧性并产15阳光；点击消耗500阳光回血并召唤巨型阳光坚果。'},
 {id:'travel-gatling-puff',name:'机枪小喷菇',icon:'puff-pea',inputs:['puff','gatling-pea'],ordered:true,hp:300,cost:100,cooldown:50,damage:20,shots:4,interval:2.25,low:true,spore:true,gloveClass:'dense',desc:'每2.25秒每株四连发；可密植。直卡费用暂用100。'},
 {id:'travel-frost-gatling',name:'寒冰机枪小喷菇',icon:'puff-ice',inputs:['travel-gatling-puff','ice-shroom'],ordered:true,hp:300,cost:125,cooldown:50,damage:20,shots:4,interval:1.5,pierce:true,freezeHit:5,low:true,spore:true,gloveClass:'dense',travelOnly:true,desc:'四连发冰锥，最多命中3名敌人，叠加5冻结值；冻结目标4倍伤害。直卡费用125暂定。'}
]);
export const TRAVEL_RECIPE_IDS=Object.freeze(['travel-solar-emperor','travel-frost-gatling','hypno-emperor']);
const aliases={'sun-emperor-nut':'travel-solar-emperor','frost-gatling-puff':'travel-frost-gatling'};
export function travelRecipeId(a,b){
 if((a==='solar-nut'&&b==='wall')||(b==='solar-nut'&&a==='wall'))return 'travel-solar-emperor';
 if(a==='puff'&&b==='gatling-pea')return 'travel-gatling-puff';
 if((a==='travel-gatling-puff'&&b==='ice-shroom')||(a==='puff'&&['ice-gatling','v10-ice-gatling'].includes(b)))return 'travel-frost-gatling';
 return null;
}
export function travelAllows(s,id){if(s.mode!=='travel')return !TRAVEL_VARIANTS.some(p=>p.id===id);if(aliases[id])return false;return !TRAVEL_RECIPE_IDS.includes(id)||s.travelUnlocks?.includes(id);}
export const denseTravel=id=>id==='travel-gatling-puff'||id==='travel-frost-gatling';
export function emperorCost(s){return s.levelId==='travel-2'&&s.flags>=1?200:500;}
export function emperorDamage(s){return s.levelId==='travel-2'&&s.flags>=2?10:50;}
export function frostTravelFlags(s){return s.levelId==='travel-3'?s.flags:0;}
