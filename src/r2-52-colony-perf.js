// No projectile aggregation or damage multiplication. This is a broad phase
// for unmodified single-hit colony spores, preserving the original list order.
const BIN=64,EMPTY=Object.freeze([]);
export function plainColonyRound(b){
 return b.colonyRound===true&&b.artPlantId==='puff'&&b.icon==='puff'&&b.speed===325&&
 !b.hostile&&!b.delay&&!b.lob&&!b.homing&&!b.star&&!b.radialPea&&!b.radialCherry&&!b.iceSplit&&!b.foldback&&!b.boomerang&&!b.longBoomerang&&!b.reboundLeft&&!b.reflectedPea&&!b.through&&
 !b.windPetal&&!b.windDart&&!b.fullLineWave&&b.fullLineVolleyId===undefined&&!b.r23Kind&&!b.visualKind&&!b.projectileKind&&!b.splash&&!b.burn&&!b.freezeHit&&!b.butterChance&&!b.selectedButterStun&&!b.poison&&!b.charmChance&&
 !b.moneyCoin&&!b.ironRound&&!b.kelpHit&&!b.kelpSplash&&!b.garlicCactus&&!b.magicSource&&!b.hitSun&&!b.r55SunHit&&!b.antiAir&&b.bounceStartX===undefined&&!b.r31Soul&&!b.giantTarget&&!b.r29HitLimit&&!b.protectionRay&&!b.protectionBoomerang&&!b.tempThorn&&!Number.isInteger(b.umbrellaCol)&&b.hit?.size===0&&
 Number.isFinite(b.x)&&Number.isFinite(b.y)&&Number.isFinite(b.originX)&&Number.isFinite(b.life)&&Number.isFinite(b.range);
}
export function colonyRoundIndex(lanes,zombies){
 const buckets=lanes.map(lane=>{
  const bins=new Map();
  // Insert into all possible hit bins, not only the zombie's own bin.
  // Each lane is in original spawn order; queries need no sort/allocation.
  for(const z of lane){
   if(!Number.isFinite(z.x))continue;
   const first=Math.floor((z.x-22-1e-7)/BIN),last=Math.floor((z.x+22+1e-7)/BIN);
   for(let i=first;i<=last;i++){let bucket=bins.get(i);if(!bucket)bins.set(i,bucket=[]);bucket.push(z);}
  }
  return bins;
 });
 const leaders=zombies.filter(z=>z.type==='obsidian-garg'||z.type==='ultimate-mecha-nut');
 return {leaders,candidates(row,x){return buckets[row]?.get(Math.floor(x/BIN))||EMPTY;}};
}
// These are separate bullets, including independent mutable hit/torch ledgers.
export function cloneColonyRound(template){return {...template,hit:new Set(),torchCells:new Set()};}
