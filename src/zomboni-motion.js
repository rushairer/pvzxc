// Fusion BWIKI: initial 3 seconds at 0.52 cells/s, then 0.15 cells/s.
// Use simulation seconds and board-relative distances, not source image pixels.
// The precise transition curve is not verified; this is a two-stage approximation.
export const ZOMBONI_ENTRY_SECONDS=3;
export const ZOMBONI_ENTRY_RATE=.52;
export const ZOMBONI_CRUISE_RATE=.15;
export function zomboniSpeed(cellWidth,entryLeft=0){
 return cellWidth*(entryLeft>0?ZOMBONI_ENTRY_RATE:ZOMBONI_CRUISE_RATE);
}
export function advanceZomboniMotion(z,dt,cellWidth){
 const left=Number.isFinite(z.zomboniEntryLeft)?Math.max(0,Math.min(ZOMBONI_ENTRY_SECONDS,z.zomboniEntryLeft)):0;
 const fast=Math.min(left,dt);
 // Integrate both phases when a simulation step crosses the three-second boundary.
 z.x-=cellWidth*(fast*ZOMBONI_ENTRY_RATE+(dt-fast)*ZOMBONI_CRUISE_RATE);
 z.zomboniEntryLeft=Math.max(0,left-fast);
 if(z.zomboniEntryLeft<1e-9)z.zomboniEntryLeft=0;
 z.speed=zomboniSpeed(cellWidth,z.zomboniEntryLeft);
}
