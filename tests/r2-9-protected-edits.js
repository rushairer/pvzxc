export const R2_9_EDITS={
  "src/classic.js": [
    [
      "hp:3000,speed:13,attack:8000,period:1.6,garg:true",
      "hp:3000,speed:13,attack:400,period:1.6,garg:true"
    ]
  ],
  "src/save.js": [
    [
      "attack:number(z.type==='garg'&&(z.attack===400||z.attack===450)?spec.attack:z.attack,spec.attack,0,spec.leader?1e6:1e4),",
      "attack:number(z.type==='garg'&&z.attack===450?400:z.attack,spec.attack,0,spec.leader?1e6:1e4),"
    ]
  ],
  "index.html": [
    [
      "WEB · 0.3 正式版 · R2-9",
      "WEB · 0.3 正式版 · R2-8"
    ],
    [
      "0.3 · R2-9　巨人伤害 · 风皇保护 · 冰电与碎冰",
      "0.3 · R2-8　风皇向日葵 · 神秘挑战"
    ]
  ]
};
