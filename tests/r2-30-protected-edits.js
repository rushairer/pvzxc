// Reversible source edits introduced by R2-30.
export const R2_30_EDITS={
 "src/render.js":[
  [
   "import {isR2_19PuffArt,drawR2_19Puff} from './r2-19-puff-art.js';\\nimport {isR2_30SplitPea,drawR2_30SplitPea} from './r2-30-splitpea-art.js';",
   "import {isR2_19PuffArt,drawR2_19Puff} from './r2-19-puff-art.js';"
  ],
  [
   " if(p.id?.startsWith('temp-')){drawTemporary(c,p,x,y,scale,prefersReducedMotion?0:time);return;}\\n if(isR2_30SplitPea(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_30SplitPea(c,p,time,prefersReducedMotion);c.restore();return;}",
   " if(p.id?.startsWith('temp-')){drawTemporary(c,p,x,y,scale,prefersReducedMotion?0:time);return;}"
  ]
 ],
 "src/fusions-ultimate.js":[
  [
   "f('frost-gatling-puff','寒冰机枪小喷菇',['puff','v10-ice-gatling'],{",
   "f('frost-gatling-puff','寒冰机枪小喷菇',['ice-shroom','gatling-pea'],{"
  ],
  [
   "},'小喷菇＋寒冰机枪射手。保留独立小喷菇本体，四连发寒冰弹；密植时每株分别发射完整四连发。'),",
   "},'寒冰小喷菇机枪，四连发减速弹。'),"
  ]
 ]
};
