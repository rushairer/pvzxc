// R106 health presentation: hp includes armor for zombies, but not for plants.
const finite=(v,f=0)=>Number.isFinite(v)?v:f;
const ratio=(v,m)=>m>0?Math.max(0,Math.min(1,v/m)):0;
export function armorMaxFor(z,spec={}){
 const total=Math.max(1,finite(z.maxHp,finite(spec.hp,1)));
 const inferred=Math.max(0,finite(spec.armor)*total/Math.max(1,finite(spec.hp,total)));
 return Math.min(total-1,Math.max(0,finite(z.armor),finite(z.armorMax,inferred)));
}
export function zombieHealthLayers(z){
 const total=Math.max(1,finite(z.maxHp,1)),armorMax=armorMaxFor(z),armor=Math.min(armorMax,Math.max(0,finite(z.armor)),Math.max(0,finite(z.hp)));
 const bodyMax=Math.max(1,total-armorMax),body=Math.min(bodyMax,Math.max(0,finite(z.hp)-armor));
 return {body,bodyMax,armor,armorMax,bodyRatio:ratio(body,bodyMax),armorRatio:ratio(armor,armorMax)};
}
export function plantCoverMax(p,spec={},getPlant=()=>null){
 return Math.max(1,finite(p.cover),finite(spec?.coverOnPlant),p.giantArmor?12000:0,p.shellPlantId?finite(getPlant(p.shellPlantId)?.hp):p.pumpkinShell?4000:0);
}
