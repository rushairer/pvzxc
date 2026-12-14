export const R106_EDITS={
  "src/engine.js": [
    [
      "airborne:!!spec.airborne,charmed:false,armor:spec.armor||0,armorMax:spec.armor||0,",
      "airborne:!!spec.airborne,charmed:false,armor:spec.armor||0,"
    ],
    [
      "z.hp*=2;z.maxHp*=2;z.armor*=2;z.armorMax*=2;",
      "z.hp*=2;z.maxHp*=2;z.armor*=2;"
    ],
    [
      "z.hp*=scale;z.maxHp*=scale;z.armor*=scale;z.armorMax*=scale;survivalScore(s,z);",
      "z.hp*=scale;z.maxHp*=scale;z.armor*=scale;survivalScore(s,z);"
    ],
    [
      "function fumeTargets(s,row,x,range){\n return s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&!z.submerged&&!(z.type==='obsidian-imp'&&z.chargeLeft>0)&&z.row===row&&z.x>x+8&&z.x<=x+range);\n}\nfunction fireFume(s,p,spec,row,col){\n const B=boardFor(s),{x}=center(s,row,col),reach=spec.range*B.cw,targets=fumeTargets(s,row,x,reach);\n if(!targets.length)return;\n for(const z of targets)r29Hit(s,z,spec.damage*r55DamageScale(p)*(z.redHeat?(phoenixFlags(s)>=1?2.5:1.5):1));\n // Damage is instantaneous. These fixed-position spores are purely visual.\n const scale=B.rows===6?.8:.9;\n (s.r106Fumes??=[]).push({x:x+34*scale,x2:x+reach,y:B.y+(row+.78)*B.ch-34*scale-(p.platform?8:0),life:.32,seed:(row*31+col*17+Math.round(s.t*100))%97});\n if(s.r106Fumes.length>80)s.r106Fumes.shift();\n}\nfunction shoot(s,p,spec,row,col,burstIndex=null){\n if(spec.id==='fume'){fireFume(s,p,spec,row,col);return;}\n if(spec.id==='spore-shroom')",
      "function shoot(s,p,spec,row,col,burstIndex=null){\n if(spec.id==='spore-shroom')"
    ],
    [
      "const target=spec.id==='fume'?fumeTargets(s,r,x,spec.range*boardFor(s).cw).length>0:spec.star||spec.homing\n    ? s.zombies.some(z=>z.hp>0&&!z.charmed)",
      "const target=spec.star||spec.homing\n    ? s.zombies.some(z=>z.hp>0&&!z.charmed)"
    ],
    [
      "dt=Math.min(.05,Math.max(0,dt));s.t+=dt;if(s.r106Fumes){for(const f of s.r106Fumes)f.life-=dt;s.r106Fumes=s.r106Fumes.filter(f=>f.life>0);}r35Prune(s);",
      "dt=Math.min(.05,Math.max(0,dt));s.t+=dt;r35Prune(s);"
    ]
  ],
  "src/save.js": [
    [
      "import {armorMaxFor} from './r106-health.js';\nfunction worldZombie(z,index,board=BOARD,sourceCols=board.cols){",
      "function worldZombie(z,index,board=BOARD,sourceCols=board.cols){"
    ],
    [
      "armor:number(z.armor,0,0,Math.max(2e4,spec.armor||0,Number(z.maxHp)||0)),armorMax:armorMaxFor(z,spec),biting:",
      "armor:number(z.armor,0,0,Math.max(2e4,spec.armor||0,Number(z.maxHp)||0)),biting:"
    ]
  ],
  "src/expansion.js": [
    [
      "desc:'每1.5秒在前方4.5格范围内直接生成穿透孢子，同时对范围内所有可攻击僵尸造成20伤害，不发射移动子弹。'",
      "desc:'前方4.5格范围内喷射贯穿烟雾。'"
    ]
  ],
  "src/render.js": [
    [
      "import {drawR105Plant,drawR105Spore,isR105Art} from './r105-mystery-art.js';\nimport {drawR106Plant,isR106Art,drawR106Fumes} from './r106-art.js';\nimport {zombieHealthLayers,plantCoverMax} from './r106-health.js';",
      "import {drawR105Plant,drawR105Spore,isR105Art} from './r105-mystery-art.js';"
    ],
    [
      " if(p.id==='puff'&&puffCount(p)>1){const offsets=puffOffsets(puffCount(p));puffMembers(p).forEach((m,i)=>{const [dx,dy]=offsets[i];paintPlant(c,{...p,...m,stacks:1},x+dx*scale,y+dy*scale,scale*.76,time);});return;}\n if(isR106Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR106Plant(c,p,time,prefersReducedMotion);c.restore();return;}",
      " if(p.id==='puff'&&puffCount(p)>1){const offsets=puffOffsets(puffCount(p));puffMembers(p).forEach((m,i)=>{const [dx,dy]=offsets[i];paintPlant(c,{...p,...m,stacks:1},x+dx*scale,y+dy*scale,scale*.76,time);});return;}"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isR106Art(item.id)||isR105Art(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR105Art(item.id)"
    ],
    [
      " const health=zombieHealthLayers(z);\n if(z.hp>0&&(health.armorMax>0||z.hp<z.maxHp)){\n  if(health.armorMax>0){\n   box(c,-29,barY,58,7,3,'#233747');\n   if(health.armorRatio>0)box(c,-28,barY+1,56*health.armorRatio,5,2,'#6ed2ed');\n  }\n  const bodyY=barY+(health.armorMax>0?8:0);\n  box(c,-29,bodyY,58,7,3,'#3a2b2a');\n  if(health.bodyRatio>0)box(c,-28,bodyY+1,56*health.bodyRatio,5,2,'#9bce5b');\n }",
      " if(z.hp>0&&z.hp<z.maxHp){\n  box(c,-29,barY,58,7,3,'#3a2b2a');\n  box(c,-28,barY+1,56*Math.max(0,z.hp/z.maxHp),5,2,'#9bce5b');\n }"
    ],
    [
      "   if(p.cover>0){\n    const half=giant?70:31,coverMax=plantCoverMax(p,spec,options.getPlant);\n    box(c,x-half,y+2,half*2,6,3,'#233747');\n    box(c,x-half+1,y+3,(half*2-2)*Math.min(1,p.cover/coverMax),4,2,'#6ed2ed');\n   }\n   if(p.id==='puff'&&puffCount(p)>1){\n    // Each member keeps its own HP; a shared shell has its own blue bar.\n    puffMembers(p).forEach((m,i)=>{const bx=x+(i-(puffCount(p)-1)/2)*25,by=y+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});\n   }else if(p.cover>0||p.hp<p.maxHp){\n    const half=giant?70:31;box(c,x-half,y+10,half*2,6,3,'#30352a');\n    box(c,x-half+1,y+11,(half*2-2)*Math.max(0,Math.min(1,p.hp/p.maxHp)),4,2,'#b5db76');\n   }",
      "   if(p.id==='puff'&&puffCount(p)>1){\n    // Always display one real HP bar per living member, including full HP.\n    puffMembers(p).forEach((m,i)=>{const bx=x+(i-(puffCount(p)-1)/2)*25,by=y+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});\n   }else if(p.hp<p.maxHp){\n    const half=giant?70:31;box(c,x-half,y+10,half*2,6,3,'#30352a');\n    box(c,x-half+1,y+11,(half*2-2)*Math.max(0,p.hp/p.maxHp),4,2,'#b5db76');\n   }"
    ],
    [
      "  drawR35Effects(c,s,prefersReducedMotion);\n  drawR106Fumes(c,s.r106Fumes);",
      "  drawR35Effects(c,s,prefersReducedMotion);"
    ]
  ]
};
