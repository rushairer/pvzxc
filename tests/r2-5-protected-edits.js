export const R2_5_EDITS={
  "src/render.js": [
    [
      "import {isR2_5SquashArt,drawR2_5SquashPlant} from './r2-5-squash-art.js';\nimport {isR2_3Art,drawR2_3Plant,drawR2_3Round} from './r2-3-art.js';",
      "import {isR2_3Art,drawR2_3Plant,drawR2_3Round} from './r2-3-art.js';"
    ],
    [
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(isR2_5SquashArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_5SquashPlant(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isR2_3Art(p.id)){",
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(isR2_3Art(p.id)){"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isR2_5SquashArt(item.id)||isR2_3Art(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR2_3Art(item.id)"
    ]
  ],
  "src/art-gallery.js": [
    [
      "import {paintPlant} from './render.js?v=r2-5-squash-art';",
      "import {paintPlant} from './render.js?v=r57';"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {isR2_5SquashArt} from './r2-5-squash-art.js';\nimport {R2_3_IDS} from './r2-3-art.js';",
      "import {R2_3_IDS} from './r2-3-art.js';"
    ],
    [
      "const routeChecks=[[25,isR2_5SquashArt],[23,id=>R2_3_IDS.includes(id)]",
      "const routeChecks=[[23,id=>R2_3_IDS.includes(id)]"
    ]
  ],
  "art.html": [
    [
      "<option value=\"all\">全部植物</option><option value=\"r2-5\">R2-5 窝瓜家族27种独立重绘</option>",
      "<option value=\"all\">全部植物</option>"
    ],
    [
      "src/art-gallery.js?v=r2-5-squash-art",
      "src/art-gallery.js?v=art-r64"
    ]
  ],
  "src/r2-5-squash-art.js": [
    [
      "k.bezierCurveTo(wide?55:46,-31,wide?42:35,-4,32,-2);",
      "k.bezierCurveTo(wide?55:46,-31,wide?42:35,-4);"
    ]
  ]
};
