// Reversible source edits introduced by R2-32.
export const R2_32_EDITS={
 "src/render.js":[
  [
   "import {drawPvz2Plant,drawPvz2Round,drawPvz2Effects,drawPvz2Aura,drawPvz2ZombieStatus} from './r53-art.js?v=r54';\\nimport {drawFullLineCannon} from './r53-art.js';",
   "import {drawPvz2Plant,drawPvz2Round,drawPvz2Effects,drawPvz2Aura,drawPvz2ZombieStatus} from './r53-art.js?v=r54';"
  ],
  [
   " if(p.id==='full-line-cannon'){c.save();c.translate(x,y);c.scale(scale,scale);drawFullLineCannon(c,p,time,prefersReducedMotion);c.restore();return;}\\n",
   ""
  ]
 ]
};
