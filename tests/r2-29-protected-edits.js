// Reversible source edits introduced by R2-29.
export const R2_29_EDITS={
 "src/engine.js":[
  [
   "function redirectTempShieldDamage(s,p,r,c,damage){\n if(!p||p.id===TEMP_SHIELD||!(damage>0))return false;\n const B=boardFor(s),target=center(s,r,c),range=3.7*B.cw;\n let shield=null,sr=-1,sc=-1,best=Infinity;\n for(let rr=0;rr<s.grid.length;rr++)for(let cc=0;cc<s.grid[rr].length;cc++){\n  const q=s.grid[rr][cc];if(q?.id!==TEMP_SHIELD||q.hp<=0)continue;\n  const pos=center(s,rr,cc),d=Math.hypot(pos.x-target.x,(pos.y-target.y)*1.22);\n  if(d<range&&d<best){shield=q;sr=rr;sc=cc;best=d;}\n }\n if(!shield)return false;\n shield.hurtFx=.28;shield.hp-=damage;\n if(shield.hp<=0)removePlant(s,sr,sc,shield);\n return true;\n}\n",
   ""
  ],
  [
   "function plantHit(s,p,r,c,damage){if(windInvincible(s,r,c))return 0;if(redirectTempShieldDamage(s,p,r,c,damage))return 0;return windDamage(s,r,c,plantHitCore(s,p,r,c,damage));}",
   "function plantHit(s,p,r,c,damage){if(windInvincible(s,r,c))return 0;return windDamage(s,r,c,plantHitCore(s,p,r,c,damage));}"
  ],
  [
   " const p=s.grid[r]?.[c];if(windInvincible(s,r,c))return;\n if(redirectTempShieldDamage(s,p,r,c,damage))return;",
   " const p=s.grid[r]?.[c];if(windInvincible(s,r,c))return;"
  ],
  [
   "    if(redirectTempShieldDamage(s,plant,z.row,c,hit)){\n     // The shield within 3.7 cells takes the entire bite; the protected plant is untouched.\n    }else if(plant.cover>0){",
   "    if(plant.cover>0){"
  ],
  [
   "function absorbShot(s,row,col,p){const {x,y}=center(s,row,col);p.absorbedShots=(p.absorbedShots||0)+1;if(!redirectTempShieldDamage(s,p,row,col,200))p.hp-=windDamage(s,row,col,200);addSun(s,x,y-35,25);p.hurtFx=.26;if(p.hp<=0||p.absorbedShots>=6)removePlant(s,row,col,p);}",
   "function absorbShot(s,row,col,p){const {x,y}=center(s,row,col);p.absorbedShots=(p.absorbedShots||0)+1;p.hp-=windDamage(s,row,col,200);addSun(s,x,y-35,25);p.hurtFx=.26;if(p.hp<=0||p.absorbedShots>=6)removePlant(s,row,col,p);}"
  ],
  [
   "function boom(s,x,y,damage,radius){\n for(const z of s.zombies)if(!z.dead&&Math.hypot(z.x-x,(z.y-y)*1.22)<radius*BOARD.cw){leaderAwareDamage(s,z,damage);}\n particles(s,x,y,'#fcb04e',28);s.shake=12;\n}",
   "function boom(s,x,y,damage,radius,shieldRadius=radius){\n let shield=null,shieldRow=-1,shieldCol=-1,protectedCount=0;\n const B=boardFor(s);\n for(let r=0;r<s.grid.length;r++)for(let c=0;c<s.grid[r].length;c++){\n  const p=s.grid[r][c];if(!p)continue;\n  const pos=center(s,r,c);\n  // The Doom-Shroom causing the blast is not a protected bystander.\n  if(Math.hypot(pos.x-x,(pos.y-y)*1.22)<1)continue;\n  if(Math.hypot(pos.x-x,(pos.y-y)*1.22)>=shieldRadius*B.cw)continue;\n  if(p.id===TEMP_SHIELD){shield=p;shieldRow=r;shieldCol=c;}else protectedCount++;\n }\n if(shield){\n  shield.hurtFx=.28;shield.hp-=damage*Math.max(1,protectedCount);\n  if(shield.hp<=0)removePlant(s,shieldRow,shieldCol,shield);\n }\n for(const z of s.zombies)if(!z.dead&&Math.hypot(z.x-x,(z.y-y)*1.22)<radius*BOARD.cw){leaderAwareDamage(s,z,damage);}\n particles(s,x,y,'#fcb04e',28);s.shake=12;\n}"
  ],
  [
   "for(let member=0;member<puffCount(p);member++)boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7);",
   "for(let member=0;member<puffCount(p);member++)boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7,3.7);"
  ],
  [
   "withPlantSource(s,createPlant(item),()=>boom(s,x,y,blast.damage,blast.radius));",
   "withPlantSource(s,createPlant(item),()=>boom(s,x,y,blast.damage,blast.radius,3.7));"
  ]
 ]
};
