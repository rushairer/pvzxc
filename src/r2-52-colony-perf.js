// No projectile aggregation or damage multiplication. This is a broad phase
// for unmodified single-hit colony spores, preserving the original list order.
const BIN=64,EMPTY=Object.freeze([]);
// The generic launch supplies the exact values. Store its immovable defaults
// once on the prototype instead of copying dozens of false/zero fields per shot.
const DEFAULTS=Object.freeze({projectileKind:undefined,selectedButterStun:0,visualKind:undefined,delay:0,through:false,freezeHit:0,burn:0,splash:undefined,lob:false,antiAir:false,bouncesLeft:0,lobElapsed:0,lobDuration:0,lobHeight:0,butterChance:0,butterDamage:0,butterStun:0,poison:0,charmChance:0,homing:false,kelpHit:false,kelpLandHit:false,kelpSplash:false,kelpBounce:false,garlicCactus:false,hitSun:null});
const OWN=new Set(['colonyRound','x','y','originX','originY','row','damage','life','range','speed','icon','artPlantId','spore','lobTargetX','r96Owner','hit','torchCells']);
export class CompactColonyRound{
 #hit;#torch;#firstHit;
 constructor(t){
  this.colonyRound=true;this.x=t.x;this.y=t.y;this.originX=t.originX;this.originY=t.originY;
  this.row=t.row;this.damage=t.damage;this.life=t.life;this.range=t.range;
  this.speed=t.speed;this.icon=t.icon;this.artPlantId=t.artPlantId;this.spore=t.spore;
  this.lobTargetX=t.lobTargetX;this.r96Owner=t.r96Owner;
 }
 // No set is allocated until an interaction really needs it. The getter
 // still exposes a unique, fully mutable Set for every independent pellet.
 get hit(){if(!this.#hit){this.#hit=new Set();if(this.#firstHit!==undefined)this.#hit.add(this.#firstHit);}return this.#hit;}
 set hit(v){this.#hit=v;this.#firstHit=undefined;}
 get torchCells(){return this.#torch??=new Set();}
 set torchCells(v){this.#torch=v;}
 hitEmpty(){return this.#hit?this.#hit.size===0:this.#firstHit===undefined;}
 torchEmpty(){return !this.#torch||this.#torch.size===0;}
 recordHit(id){if(this.#hit)this.#hit.add(id);else this.#firstHit=id;}
 hitValues(){return this.#hit??(this.#firstHit===undefined?EMPTY:[this.#firstHit]);}
 torchValues(){return this.#torch??EMPTY;}
}
Object.assign(CompactColonyRound.prototype,DEFAULTS);
export function compactColonyRound(b){
 if(!plainColonyRound(b)||!(b instanceof CompactColonyRound?b.torchEmpty():b.torchCells?.size===0))return null;
 // Fall back to the original rich shot if any launch extension is present.
 for(const k of Object.keys(b))if(!OWN.has(k)&&(!Object.hasOwn(DEFAULTS,k)||b[k]!==DEFAULTS[k]))return null;
 return new CompactColonyRound(b);
}
export function recordColonyHit(b,id){if(b instanceof CompactColonyRound)b.recordHit(id);else b.hit.add(id);}
function colonyEligible(z,row){return !z.dead&&z.hp>0&&!z.charmed&&!(z.type==='obsidian-imp'&&z.chargeLeft>0)&&z.row===row&&!z.submerged&&!z.airborne;}
export function colonyHitTarget(z,row,x,y){return Math.abs(z.x-x)<22&&Math.abs(z.y-y)<58&&colonyEligible(z,row);}
export function colonyTargetRows(zombies,rows){
 const lanes=Array.from({length:rows},()=>[]);
 for(const z of zombies)if(!z.dead&&z.hp>0&&!z.charmed&&!z.submerged&&!z.airborne&&Number.isInteger(z.row)&&Number.isFinite(z.x))lanes[z.row]?.push(z.x);
 for(const lane of lanes)lane.sort((a,b)=>a-b);
 return lanes;
}
export function colonyHasTarget(lanes,row,min,max){
 const lane=lanes[row]||EMPTY;let left=0,right=lane.length;
 while(left<right){const mid=(left+right)>>>1;if(lane[mid]<=min)left=mid+1;else right=mid;}
 return left<lane.length&&lane[left]<max;
}
export function plainColonyRound(b){
 return b.colonyRound===true&&b.artPlantId==='puff'&&b.icon==='puff'&&b.speed===325&&
 !b.hostile&&!b.delay&&!b.lob&&!b.homing&&!b.star&&!b.radialPea&&!b.radialCherry&&!b.iceSplit&&!b.foldback&&!b.boomerang&&!b.longBoomerang&&!b.reboundLeft&&!b.reflectedPea&&!b.through&&
 !b.windPetal&&!b.windDart&&!b.fullLineWave&&b.fullLineVolleyId===undefined&&!b.r23Kind&&!b.visualKind&&!b.projectileKind&&!b.splash&&!b.burn&&!b.freezeHit&&!b.butterChance&&!b.selectedButterStun&&!b.poison&&!b.charmChance&&
 !b.moneyCoin&&!b.ironRound&&!b.kelpHit&&!b.kelpSplash&&!b.garlicCactus&&!b.magicSource&&!b.hitSun&&!b.r55SunHit&&!b.antiAir&&b.bounceStartX===undefined&&!b.r31Soul&&!b.giantTarget&&!b.r29HitLimit&&!b.protectionRay&&!b.protectionBoomerang&&!b.tempThorn&&!Number.isInteger(b.umbrellaCol)&&(b instanceof CompactColonyRound?b.hitEmpty():b.hit?.size===0)&&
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
 const candidates=(row,x)=>buckets[row]?.get(Math.floor(x/BIN))||EMPTY;
 let lastRow=-1,lastX=NaN,lastY=NaN,lastTarget=null,lastIndex=-1;
 const deadPrefix=new WeakMap();
 // Within a plain run, no target can become eligible again. Remember only
 // permanently ineligible prefixes per bin and the already examined prefix
 // for exactly identical coordinates. Every new hit retains spawn order.
 return {leaders,candidates,first(row,x,y){
  const same=row===lastRow&&x===lastX&&y===lastY;
  if(same&&(!lastTarget||colonyHitTarget(lastTarget,row,x,y)))return lastTarget;
  const bucket=candidates(row,x);
  let prefix=deadPrefix.get(bucket)||0;
  while(prefix<bucket.length&&!colonyEligible(bucket[prefix],row))prefix++;
  if(prefix)deadPrefix.set(bucket,prefix);
  const start=same?Math.max(prefix,lastIndex+1):prefix;
  lastRow=row;lastX=x;lastY=y;lastTarget=null;lastIndex=-1;
  for(let i=start;i<bucket.length;i++){const z=bucket[i];if(colonyHitTarget(z,row,x,y)){lastTarget=z;lastIndex=i;break;}}
  return lastTarget;
 }};
}
// These are separate bullets, including independent mutable hit/torch ledgers.
export function cloneColonyRound(template){return template instanceof CompactColonyRound?new CompactColonyRound(template):{...template,hit:new Set(),torchCells:new Set()};}
