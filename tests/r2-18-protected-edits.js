export const R2_18_EDITS={
  "src/render.js": [
    [
      "import {isR2_17MelonArt,drawR2_17Melon} from './r2-17-melon-art.js';\nimport {isR2_18GarlicArt,drawR2_18Garlic} from './r2-18-garlic-art.js';\n",
      "import {isR2_17MelonArt,drawR2_17Melon} from './r2-17-melon-art.js';\n"
    ],
    [
      " if(isR2_18GarlicArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_18Garlic(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isR2_17MelonArt(p.id)){",
      " if(isR2_17MelonArt(p.id)){"
    ]
  ],
  "src/art-audit.js": [
    [
      "import {R2_17_MELON_IDS} from './r2-17-melon-art.js';\nimport {R2_18_GARLIC_IDS} from './r2-18-garlic-art.js';\nconst dedicated=new Set([...R2_18_GARLIC_IDS,...R2_17_MELON_IDS,",
      "import {R2_17_MELON_IDS} from './r2-17-melon-art.js';\nconst dedicated=new Set([...R2_17_MELON_IDS,"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {isR2_17MelonArt} from './r2-17-melon-art.js';\nimport {isR2_18GarlicArt} from './r2-18-garlic-art.js';\nexport function plantRoute(id){if(isR2_18GarlicArt(id))return 'R2-18 独立矢量';",
      "import {isR2_17MelonArt} from './r2-17-melon-art.js';\nexport function plantRoute(id){"
    ]
  ]
};
