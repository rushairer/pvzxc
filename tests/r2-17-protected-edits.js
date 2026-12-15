export const R2_17_EDITS={
  "src/render.js": [
    [
      "import {isR2_17MelonArt,drawR2_17Melon} from './r2-17-melon-art.js';\n",
      ""
    ],
    [
      " if(isR2_17MelonArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_17Melon(c,p,time,prefersReducedMotion);c.restore();return;}\n",
      ""
    ]
  ],
  "src/art-audit.js": [
    [
      "import {R2_17_MELON_IDS} from './r2-17-melon-art.js';\nconst dedicated=new Set([...R2_17_MELON_IDS,'squash-kelp','spicy-kelp','doom-kelp','solar-blover','wind-emperor-sun',...R2_2_IDS,'ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike','fivepeater','cherry-emperor-squash','triple-sun','scaredy-king','scaredy-queen','xc-cherry-chomp-nut',...R84_IDS,...R82_PLANTS.map(p=>p.id),XC_NUT,'imitation-solar-emperor','solar-pea-trio','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','solar-cherry-nut','blastlight-nut-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','cherry-split',...REFERENCE_FUSION_IDS,...FUSION_SPRITE_IDS,...FUSION_V8_SPRITE_IDS,...FUSION_V9_SPRITE_IDS,...FUSION_V10_SPRITE_IDS]);\n",
      "const dedicated=new Set(['squash-kelp','spicy-kelp','doom-kelp','solar-blover','wind-emperor-sun',...R2_2_IDS,'ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike','fivepeater','cherry-emperor-squash','triple-sun','scaredy-king','scaredy-queen','xc-cherry-chomp-nut',...R84_IDS,...R82_PLANTS.map(p=>p.id),XC_NUT,'imitation-solar-emperor','solar-pea-trio','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','solar-cherry-nut','blastlight-nut-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','cherry-split',...REFERENCE_FUSION_IDS,...FUSION_SPRITE_IDS,...FUSION_V8_SPRITE_IDS,...FUSION_V9_SPRITE_IDS,...FUSION_V10_SPRITE_IDS]);\n"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {isR2_17MelonArt} from './r2-17-melon-art.js';\nexport function plantRoute(id){if(isR2_17MelonArt(id))return 'R2-17 独立矢量';if(id==='squash-kelp')return 'R2-16 独立矢量';if(id==='spicy-kelp')return 'R2-15 独立矢量';if(id==='doom-kelp')return 'R2-14 独立矢量';if(isFullLineArt(id))return 'R2-11 独立矢量';const hit=routeChecks.find(([,fn])=>fn(id));if(hit)return `R${hit[0]}专项`;return {redrawn:'R15专项',dedicated:'早期专属',base:'基础图集',fallback:'旧通用/组合'}[artStatus(id)];}\n",
      "export function plantRoute(id){if(id==='squash-kelp')return 'R2-16 独立矢量';if(id==='spicy-kelp')return 'R2-15 独立矢量';if(id==='doom-kelp')return 'R2-14 独立矢量';if(isFullLineArt(id))return 'R2-11 独立矢量';const hit=routeChecks.find(([,fn])=>fn(id));if(hit)return `R${hit[0]}专项`;return {redrawn:'R15专项',dedicated:'早期专属',base:'基础图集',fallback:'旧通用/组合'}[artStatus(id)];}\n"
    ]
  ]
};
