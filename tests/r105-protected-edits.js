export const R105_EDITS={
  "src/render.js": [
    [
      "import {drawR104Plant} from './r104-fivepeater-art.js';\nimport {drawR105Plant,drawR105Spore,isR105Art} from './r105-mystery-art.js';",
      "import {drawR104Plant} from './r104-fivepeater-art.js';"
    ],
    [
      " if(isR105Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR105Plant(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isMysteryPlant(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawMysteryPlant(c,p,time,prefersReducedMotion);c.restore();return;}",
      " if(isMysteryPlant(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawMysteryPlant(c,p,time,prefersReducedMotion);c.restore();return;}"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isR105Art(item.id)||isR96Art(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR96Art(item.id)"
    ],
    [
      "if(drawR105Spore(c,p,s.t,prefersReducedMotion)||drawMysteryRound(c,p,s.t)||drawR84Round(c,p)||drawR79Round(c,p))continue;",
      "if(drawMysteryRound(c,p,s.t)||drawR84Round(c,p)||drawR79Round(c,p))continue;"
    ]
  ]
};
