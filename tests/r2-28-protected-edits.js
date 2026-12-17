// Reversible source edits introduced by R2-28.
export const R2_28_EDITS={
 "src/engine.js":[
  [
   "  // The Doom-Shroom causing the blast is not a protected bystander.\\n  if(Math.hypot(pos.x-x,(pos.y-y)*1.22)<1)continue;\\n  if(Math.hypot(pos.x-x,(pos.y-y)*1.22)>=shieldRadius*B.cw)continue;",
   "  if(Math.hypot(pos.x-x,(pos.y-y)*1.22)>=shieldRadius*B.cw)continue;"
  ],
  [
   "for(let member=0;member<puffCount(p);member++)boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7,3.7);",
   "for(let member=0;member<puffCount(p);member++)boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7);"
  ]
 ]
};
