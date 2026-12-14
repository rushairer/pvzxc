export const R104_EDITS={
  "src/render.js": [
    [
      "import {isR96Art,drawR96Plant} from './r96-plant-art.js';\nimport {drawR104Plant} from './r104-fivepeater-art.js';",
      "import {isR96Art,drawR96Plant} from './r96-plant-art.js';"
    ],
    [
      " const icon=p.icon||'pea';\n if(isR96Art(p.id)||p.id==='fivepeater'){c.save();c.translate(x,y);c.scale(scale,scale);const handled=drawR104Plant(c,p,time,prefersReducedMotion);c.restore();if(handled)return;}\n if(isR96Art(p.id))",
      " const icon=p.icon||'pea';\n if(isR96Art(p.id))"
    ]
  ]
};
