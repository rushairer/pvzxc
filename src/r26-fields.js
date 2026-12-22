import {metalized,pullMetalized} from './r2-113-recent-plants.js';
// Verified level metadata; provisional simulation of magnetic links and umbrella bounces.
export const magneticShell=id=>['travel-magnetic-pumpkin','travel-omni-pumpkin'].includes(id);
export const shellType=id=>id==='garlic-pumpkin'||magneticShell(id);
export const omni=p=>p?.id==='travel-omni-pumpkin'||(p?.cover>0&&p.shellPlantId==='travel-omni-pumpkin');
export const travelUmbrella=id=>['travel-cabbage-umbrella','travel-super-umbrella','travel-emerald-umbrella'].includes(id);
export function fogVisible(s,row,col,getPlant){
 if(col<5||s.fogClear>0)return true;
 for(let r=Math.max(0,row-1);r<=Math.min(s.grid.length-1,row+1);r++)for(let c=Math.max(0,col-1);c<=Math.min(s.grid[r].length-1,col+1);c++){
  const spec=getPlant(s.grid[r][c]?.id);if(spec?.lantern||spec?.torchBonus)return true;
 }
 return false;
}
export function roofTerrain(item,cur){return item.platform==='roof'?!cur:!item.platform&&!item.waterPreferred&&!item.spike&&!!cur&&(cur.platform==='roof');}
const metal=z=>metalized(z)||z.armor>0&&['bucket','duck-bucket','iron-nut-zombie','football','screen'].includes(z.type)||['iron-pea-zombie','jack','zomboni','catapult','bobsled','digger'].includes(z.type);
function magnetic(p,getPlant){return !!p&&(magneticShell(p.id)||p.cover>0&&magneticShell(p.shellPlantId)||!!getPlant(p.id)?.magnet);}
// Adjacent connected magnetic cells, rather than counting unrelated plants globally.
export function magneticGroup(s,row,col,getPlant){const out=[],todo=[[row,col]],seen=new Set();while(todo.length){const [r,c]=todo.pop(),k=r+','+c;if(seen.has(k))continue;seen.add(k);const p=s.grid[r]?.[c];if(!magnetic(p,getPlant))continue;out.push(p);for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]])todo.push([r+dr,c+dc]);}return out;}
export function updateMagneticShell(s,p,row,col,dt,B,getPlant){
 if(!magneticShell(p.id)&&!(p.cover>0&&magneticShell(p.shellPlantId)))return;
 p.magneticTimer=Math.max(0,(p.magneticTimer??6)-dt);if(p.magneticTimer>1e-8)return;p.magneticTimer=6;
 const group=magneticGroup(s,row,col,getPlant),count=group.reduce((n,v)=>n+(s.levelId==='travel-9'&&s.flags>=2&&omni(v)?2:1),0),x=B.x+(col+.5)*B.cw;
 for(const z of s.zombies)if(z.hp>0&&!z.charmed&&!z.airborne&&(z.type!=='digger'||z.returning)&&metal(z)&&Math.hypot(z.x-x,(z.row-row)*B.ch)<1.48*B.cw){if(pullMetalized(z)){p.attackFx=.24;continue;}const speed=Math.abs(z.speed||0)/B.cw;z.hp-=20*count*speed*(B.rows!==6||B.terrain==='roof'||![2,3].includes(z.row)?1:2);z.hitFx=.26;p.attackFx=.24;}
}
export function applyMagneticShield(s,row,col,getPlant){if(s.levelId!=='travel-9'||s.flags<1||!omni(s.grid[row]?.[col]))return;const group=magneticGroup(s,row,col,getPlant);const n=group.reduce((n,p)=>n+(s.flags>=2&&omni(p)?2:1),0);for(const p of group)p.magneticShield=(p.magneticShield||0)+30*n;}
export function umbrellaUltimate(s,p,row,col,B,free=false){
 if(!['travel-super-umbrella','travel-emerald-umbrella'].includes(p.id)||p.ultimateTimer>0)return false;
 const emerald=p.id==='travel-emerald-umbrella',cost=emerald?1000:3000;if(!free&&s.coins<cost)return false;
 if(!free)s.coins-=cost;p.hp=p.maxHp;p.ultimateTimer=7.5;p.attackFx=.24;
 const x=B.x+(col+.5)*B.cw;for(const z of s.zombies){if(z.hp<=0||z.charmed||Math.abs(z.row-row)>1||Math.abs(z.x-x)>2.25*B.cw)continue;const ratio=z.hp/z.maxHp;if(ratio<(emerald?.5:.25)){z.hp=0;s.coins+=ratio<(emerald?.2:.1)?3000:1000;}else{z.hp-=40;z.x+=1.5*B.cw;s.coins+=25;}}
 return true;
}
export function updateTravelUmbrella(s,p,row,col,dt,B){
 if(!travelUmbrella(p.id))return;p.ultimateTimer=Math.max(0,(p.ultimateTimer||0)-dt);p.umbrellaTimer=Math.max(0,(p.umbrellaTimer||0)-dt);
 const x=B.x+(col+.5)*B.cw,near=s.zombies.some(z=>z.hp>0&&!z.charmed&&!z.airborne&&z.row===row&&Math.abs(z.x-x)<B.cw*.5);
 if(!near)return;if(p.id==='travel-emerald-umbrella'&&s.levelId==='travel-10'&&s.flags>=2&&umbrellaUltimate(s,p,row,col,B,true))return;
 if(p.umbrellaTimer>0)return;const victims=s.zombies.filter(z=>z.hp>0&&!z.charmed&&!z.airborne&&z.row===row&&Math.abs(z.x-x)<=1.5*B.cw);for(const z of victims){z.x+=1.5*B.cw;if(p.id!=='travel-cabbage-umbrella'){z.hp-=40;s.coins+=25;}}p.hp-=victims.length===1?100:victims.length<5?150:250;p.umbrellaTimer=1;p.attackFx=.24;
}
export function umbrellaTarget(s,row,col,B){
 const c=s.grid[row].findIndex((p,i)=>i>col&&['travel-cabbage-umbrella','travel-emerald-umbrella'].includes(p?.id));if(c<0)return false;const p=s.grid[row][c],x=B.x+(c+.5)*B.cw;return s.zombies.some(z=>z.hp>0&&!z.charmed&&!z.airborne&&Math.abs(z.row-row)<=(p.id==='travel-emerald-umbrella'?1:0)&&z.x>x);
}
export function launchUmbrella(s,b,row,col,B){
 if(!b.lob||b.projectileKind)return;const c=s.grid[row].findIndex((p,i)=>i>col&&['travel-cabbage-umbrella','travel-emerald-umbrella'].includes(p?.id));if(c<0)return;
 b.umbrellaCol=c;b.lobTargetX=B.x+(c+.5)*B.cw;b.lobDuration=Math.max(.25,Math.min(2.4,Math.abs(b.lobTargetX-b.originX)/290));b.life=Math.max(b.life,b.lobDuration+3);
}
export function bounceUmbrella(s,b,B){
 if(!Number.isInteger(b.umbrellaCol)||b.lobElapsed<b.lobDuration-1e-8)return false;const c=b.umbrellaCol,p=s.grid[b.row]?.[c];delete b.umbrellaCol;
 if(!p||!['travel-cabbage-umbrella','travel-emerald-umbrella'].includes(p.id)){b.life=-1;return true;}
 const emerald=p.id==='travel-emerald-umbrella',x=B.x+(c+.5)*B.cw,y=B.y+(b.row+.55)*B.ch-24;
 const target=s.zombies.filter(z=>z.hp>0&&!z.charmed&&!z.airborne&&Math.abs(z.row-b.row)<=(emerald?1:0)&&z.x>x).sort((a,z)=>a.x-z.x)[0];if(!target){b.life=-1;return true;}
 b.damage*=emerald?(s.levelId==='travel-10'&&s.flags>=1?4:2):1.75;if(emerald)s.coins+=100;p.attackFx=.24;
 b.originX=b.x=x;b.originY=b.y=y;b.row=target.row;b.lobTargetY=B.y+(target.row+.55)*B.ch-24;b.lobTargetX=target.x;b.lobElapsed=0;b.lobDuration=Math.max(.25,Math.min(2.4,(target.x-x)/390));b.lobHeight=35;b.speed=(target.x-x)/b.lobDuration;b.life=b.lobDuration+.15;return true;
}

