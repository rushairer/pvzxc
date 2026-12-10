// Verified cold projectile subset; other experimental freezeHit users retain their legacy rules.
const COLD_PEAS=new Set(['ice-pea','snowpea','ice-repeater','ice-split','ice-gatling','ice-three']);
const ICE_SPIKES=new Set(['puff-ice','travel-frost-gatling']);
const ICE_FUMES=new Set(['v10-ice-fume']);
function coldKind(b){return COLD_PEAS.has(b.artPlantId)?'pea':ICE_SPIKES.has(b.artPlantId)?'spike':ICE_FUMES.has(b.artPlantId)?'fume':null;}
export function coldImpactDamage(b,z){const k=coldKind(b);return b.damage*(b.artPlantId==='travel-frost-gatling'&&b.iceTrait>=2&&(z.frozen>0||z.type==='zomboni')?12:(k==='pea'||k==='spike')&&z.frozen>0?4:1);}
export function applyFrostHit(z,b){
 const kind=coldKind(b),amount=kind==='pea'?10:kind?5:b.freezeHit;
 z.slow=Math.max(z.slow||0,kind?10:3.5);
 if(z.frostCycle&&z.frozen>0)return;
 const cap=z.frostMax||100;z.frost=(z.frost||0)+amount;
 if(z.frost>=cap){z.frost=0;z.frozen=Math.max(z.frozen||0,2);if(kind||z.frostMax>100)z.frostCycle=true;}
}
export function finishFrostCycle(z){if(z.frostCycle&&!(z.frozen>1e-8)){z.frost=0;z.frostMax=Math.min(1000,(z.frostMax||100)+100);z.frostCycle=false;}}
