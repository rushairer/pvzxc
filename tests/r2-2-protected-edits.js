export const R2_2_EDITS={
  "src/render.js": [
    [
      "import {drawR2_1Zombie} from './r2-1-zombie-art.js';\nimport {drawR2_2Plant,isR2_2Art} from './r2-2-classic-art.js';",
      "import {drawR2_1Zombie} from './r2-1-zombie-art.js';"
    ],
    [
      " if(isR106Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR106Plant(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isR2_2Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_2Plant(c,p,time,prefersReducedMotion);c.restore();return;}",
      " if(isR106Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR106Plant(c,p,time,prefersReducedMotion);c.restore();return;}"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isR2_2Art(item.id)||isR106Art(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR106Art(item.id)"
    ]
  ],
  "src/art-audit.js": [
    [
      "import {R19_REFERENCE,R20_REFERENCE} from './plant-art-r19.js';\nimport {R2_2_IDS} from './r2-2-classic-art.js';",
      "import {R19_REFERENCE,R20_REFERENCE} from './plant-art-r19.js';"
    ],
    [
      "const dedicated=new Set([...R2_2_IDS,'ice-fivepeater'",
      "const dedicated=new Set(['ice-fivepeater'"
    ]
  ]
};
