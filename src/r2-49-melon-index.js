// Collision broad phase for consecutive ordinary/ultimate melon-dart rounds.
// Coordinates, candidate order, exact intersection and damage are unchanged.
// No persistent data; rebuild after any other kind of projectile can move a zombie.
const CELL=117,EMPTY=Object.freeze([]);
export function plainMelonRound(b){
 return b.melonDartRound&&b.radialPea&&b.icon==='melon'&&
 (b.artPlantId==='melon-dart'||b.artPlantId==='ultimate-melon-dart')&&
 !b.hostile&&!b.boomerang&&!b.lob&&!b.star&&!b.homing&&!b.foldback&&!b.r23Kind&&!b.windPetal&&!b.windDart&&!b.fullLineWave&&!b.kelpHit&&!b.kelpSplash&&!b.projectileKind&&!b.visualKind&&!b.charmChance&&!b.ironRound&&!b.magicSource&&!b.moneyCoin&&!b.protectionRay&&!b.protectionBoomerang;
}

// R2-50 low-cost spatial queries for the normal shared projectile path.
// Keep all special movers, spawned-object effects, special row targeting,
// and sorted-order attacks on the preexisting path; those also invalidate
// an index built for preceding projectiles.
const COMMON_ICONS=new Set(['pea','ice-pea','fire-pea','cherry-pea','super-cherry','puff','fume','star','spike','electric-pea','sun-pea','blaze-pea','iron-pea']);
export function plainVolleyRound(b){
 if(plainMelonRound(b))return true;
 if(!COMMON_ICONS.has(b.icon)||b.artPlantId==='primal-pea'||b.artPlantId==='blastlight-nut-shooter'||b.artPlantId==='xc-cherry-chomp-nut'||b.artPlantId==='xc-nut'||b.artPlantId==='foldback-shooter'&&!b.foldback)return false;
 return !b.hostile&&!b.boomerang&&!b.longBoomerang&&!b.lob&&!b.homing&&!b.r23Kind&&!b.windPetal&&!b.windDart&&!b.fullLineWave&&!b.kelpHit&&!b.kelpSplash&&!b.projectileKind&&!b.visualKind&&!b.charmChance&&!b.ironRound&&!b.magicSource&&!b.moneyCoin&&!b.protectionRay&&!b.protectionBoomerang&&!b.garlicCactus&&!b.giantTarget&&!b.r31Soul&&!b.tempThorn;
}
export function melonTargetIndex(zombies){
 const buckets=new Map(),order=new Map(),queries=new Map(),leaders=[];
 let safe=true;
 for(let i=0;i<zombies.length;i++){const z=zombies[i];if(z.type==='obsidian-garg'||z.type==='ultimate-mecha-nut')leaders.push(z);
  if(!Number.isFinite(z.x)||!Number.isFinite(z.y)||order.has(z)){safe=false;continue;}
  order.set(z,i);const key=Math.floor(z.x/CELL)+':'+Math.floor(z.y/CELL);
  let bucket=buckets.get(key);if(!bucket)buckets.set(key,bucket=[]);bucket.push(z);
 }
 function candidates(x,y,rx,ry){
  if(!safe||!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(rx)||!Number.isFinite(ry)||rx<0||ry<0)return zombies;
  const pad=1e-7; // include floating-point boundary neighbors; exact hit test still decides.
  const l=Math.floor((x-rx-pad)/CELL),r=Math.floor((x+rx+pad)/CELL),t=Math.floor((y-ry-pad)/CELL),b=Math.floor((y+ry+pad)/CELL);
  if((r-l+1)*(b-t+1)>128)return zombies;
  const key=l+':'+r+':'+t+':'+b;let result=queries.get(key);
  if(result)return result;
  let merged=null,one=null;
  for(let row=t;row<=b;row++)for(let col=l;col<=r;col++){
   const bucket=buckets.get(col+':'+row);if(!bucket)continue;
   if(!one)one=bucket;else{if(!merged)merged=one.slice();for(const z of bucket)merged.push(z);}
  }
  if(merged){merged.sort((a,b)=>order.get(a)-order.get(b));result=merged;}else result=one||EMPTY;
  // Bound the short-lived cache while sharing the same candidate rectangle
  // among the many neighboring bullets in a single volley.
  if(queries.size<256)queries.set(key,result);
  return result;
 }
 return {candidates,leaders};
}
