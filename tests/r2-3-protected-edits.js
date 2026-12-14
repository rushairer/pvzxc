export const R2_3_EDITS={
  "src/model.js": [
    [
      "import {R2_3_RECIPES} from './r2-3-combat.js';\nimport {BLAST_EMPEROR,NUCLEAR_NUT}",
      "import {BLAST_EMPEROR,NUCLEAR_NUT}"
    ],
    [
      "  ...FUSIONS_V10,\n  ...R2_3_RECIPES\n",
      "  ...FUSIONS_V10\n"
    ]
  ],
  "src/classic.js": [
    [
      "desc:'手动发射：点击炮体后选择目标格；1800伤害范围炮弹，装填18秒。'",
      "desc:'自动瞄准密集尸群发射玉米炮弹。'"
    ]
  ],
  "src/engine.js": [
    [
      "import {ICE_ELECTRIC,DOOM_THUNDER,SHATTER,launchR23,advanceR23,thunderDamage} from './r2-3-combat.js';\nimport {pvz2Fx} from './r53-plants.js';\nimport {BLAST_EMPEROR,NUCLEAR_NUT,BLAST_SKILLS",
      "import {BLAST_EMPEROR,NUCLEAR_NUT,BLAST_SKILLS"
    ],
    [
      "// Fixed-value damage, recorded without ordinary damage modifiers.\nfunction r23Exact(s,z,amount){if(z.dead||z.charmed||z.hp<=0)return;const before=z.hp,n=Math.max(0,Math.min(before,amount));z.hp-=n;z.armor=Math.max(0,(z.armor||0)-n);z.hitFx=.26;markBodyNestOpened(z);recordPlantDamage(s,z,before);}\nfunction rowFire(s,row,damage){",
      "function rowFire(s,row,damage){"
    ],
    [
      " if(p.id==='cobcannon'){\n  if(p.cannonTimer>1e-8){message(s,'玉米加农炮装填 '+Math.ceil(p.cannonTimer)+' 秒');return false;}\n  s.giantAim={row:r,col:c,plant:p,kind:'cob'};message(s,'玉米加农炮：点击目标格发射');return true;\n }\n if(p.id===DOOM_THUNDER){\n  const {x,y}=center(s,r,c),radius=getPlant('doom').instant.radius;\n  for(const z of s.zombies)if(!z.dead&&!z.charmed&&z.hp>0&&Math.hypot(z.x-x,(z.y-y)*1.22)<radius*BOARD.cw){\n   pvz2Fx(s,'electric',z.x-18,BOARD.y-18,z.x,z.y-25);pvz2Fx(s,'thunder',z.x,z.y-35,z.x,z.y-35);r23Exact(s,z,thunderDamage(z.hp));\n  }\n  s.shake=10;particles(s,x,y,'#e7edff',24);leavePumpkinShell(s,r,c,p);message(s,'毁雷菇 · 落雷');return true;\n }\n if(getPlant(p.id)?.manualCherry){",
      " if(getPlant(p.id)?.manualCherry){"
    ],
    [
      " const aim=s.giantAim,p=aim?.plant,B=boardFor(s);\n if(aim?.kind==='cob'){\n  if(!p||p.hp<=0||s.grid[aim.row]?.[aim.col]!==p){s.giantAim=null;return false;}\n  if(s.phase!=='playing'||s.paused||p.sleeping||p.id!=='cobcannon'||p.cannonTimer>1e-8||!Number.isInteger(row)||!Number.isInteger(col)||row<0||row>=B.rows||col<0||col>=B.cols||s.bullets.length>=600)return false;\n  const from=center(s,aim.row,aim.col),to=center(s,row,col),spec=getPlant(p.id).cannon;\n  const sx=from.x+30,sy=from.y-42,duration=Math.max(.7,Math.min(2,Math.abs(to.x-sx)/320));\n  withPlantSource(s,p,()=>s.bullets.push({x:sx,y:sy,originX:sx,originY:sy,row,lob:true,lobElapsed:0,lobDuration:duration,lobHeight:120,lobTargetX:to.x,lobTargetY:to.y,damage:spec.damage,r23Radius:spec.radius,visualKind:'manual-cob',artPlantId:p.id,icon:'cobcannon',life:duration+1,speed:0,hit:new Set(),torchCells:new Set()}));\n  p.cannonTimer=spec.interval;p.attackFx=.3;s.giantAim=null;message(s,'玉米加农炮 · 发射！');return true;\n }\n if(!aim||s.phase",
      " const aim=s.giantAim,p=aim?.plant,B=boardFor(s);\n if(!aim||s.phase"
    ],
    [
      " if(spec.cannon){p.cannonTimer=Math.max(0,(p.cannonTimer||0)-dt);}\n",
      " if(spec.cannon){\n  p.cannonTimer-=dt;\n  if(p.cannonTimer<=0){\n   const targets=s.zombies.filter(z=>!z.charmed&&z.hp>0);\n   if(targets.length){\n    const victim=targets.reduce((best,z)=>s.zombies.filter(other=>other.hp>0&&Math.hypot(other.x-z.x,(other.row-z.row)*boardFor(s).ch)<spec.cannon.radius*BOARD.cw).length>\n    s.zombies.filter(other=>other.hp>0&&Math.hypot(other.x-best.x,(other.row-best.row)*boardFor(s).ch)<spec.cannon.radius*BOARD.cw).length?z:best,targets[0]);\n    boom(s,victim.x,victim.y,spec.cannon.damage,spec.cannon.radius);\n    p.cannonTimer=spec.cannon.interval;p.attackFx=.3;particles(s,victim.x,victim.y-40,'#ffd173',36);\n   }else p.cannonTimer=.3;\n  }\n }\n"
    ],
    [
      " if(spec.id===ICE_ELECTRIC||spec.id===SHATTER){const B=boardFor(s);launchR23(s,p,row,B.x+(col+.5)*B.cw+30,B.y+(row+.55)*B.ch-38);return;}\n if(spec.id==='fume'){fireFume(s,p,spec,row,col);return;}",
      " if(spec.id==='fume'){fireFume(s,p,spec,row,col);return;}"
    ],
    [
      "p.attackFx=.24;p.fireTimer=spec.id===SHATTER?3:(spec.interval||1.5)*(spec.accelerateNear?.7:1)*(p.boostLeft>0?.55:1);",
      "p.attackFx=.24;p.fireTimer=(spec.interval||1.5)*(spec.accelerateNear?.7:1)*(p.boostLeft>0?.55:1);"
    ],
    [
      "if(b.hostile){advanceHostilePea(s,b,dt);continue;}\n  if(advanceR23(s,b,dt,boardFor(s),{exact:(z,d)=>r23Exact(s,z,d),hit:(z,d)=>r29Hit(s,z,d),immune:controlImmune,electric:(b,z)=>pvz2Impact(s,b,z,boardFor(s),{hit:(target,d)=>r29Hit(s,target,d),immune:controlImmune,leader:leaderImmune}),fx:(kind,x,y,tx,ty)=>pvz2Fx(s,kind,x,y,tx,ty)}))continue;\n  const prevX=b.x;",
      "if(b.hostile){advanceHostilePea(s,b,dt);continue;}\n  const prevX=b.x;"
    ],
    [
      " \n  if(b.visualKind==='manual-cob'){\n   if(b.lobElapsed>=b.lobDuration-1e-8){boom(s,b.lobTargetX,b.lobTargetY,b.damage,b.r23Radius);b.life=-1;}continue;\n  }\n  if(b.visualKind==='spore-shroom-lob'){\n   if(b.lobElapsed",
      "\n  if(b.visualKind==='spore-shroom-lob'){\n   if(b.lobElapsed"
    ]
  ],
  "src/main.js": [
    [
      "'giant-melon-cannon','cobcannon','doom-thunder','imitation-solar-emperor'",
      "'giant-melon-cannon','imitation-solar-emperor'"
    ]
  ],
  "src/levels.js": [
    [
      "...PVZ2_IDS,'ice-electric-pea','doom-thunder','cobcannon',...TRAVEL_SUBTYPE_IDS,",
      "...PVZ2_IDS,...TRAVEL_SUBTYPE_IDS,"
    ]
  ],
  "src/render.js": [
    [
      "import {isR2_3Art,drawR2_3Plant,drawR2_3Round} from './r2-3-art.js';\nimport {isR94Art,drawR94Plant}",
      "import {isR94Art,drawR94Plant}"
    ],
    [
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(isR2_3Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_3Plant(c,p,time,prefersReducedMotion);c.restore();return;}\n const icon",
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n const icon"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isR2_3Art(item.id)||isR2_2Art(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR2_2Art(item.id)"
    ],
    [
      "if(p.id==='cobcannon')text(c,p.cannonTimer>1e-8?Math.ceil(p.cannonTimer)+'s':'可发射',x,y-107,12,'#fff4ba','900','center');\n   if(giant&&p.id==='giant-melon-cannon')text",
      "if(giant&&p.id==='giant-melon-cannon')text"
    ],
    [
      "B.cw*(q.kind==='cob'?1:2)-6,B.ch-6,7,'#ffef7330'",
      "B.cw*2-6,B.ch-6,7,'#ffef7330'"
    ],
    [
      "if(p.delay>0)continue;\n    if(drawR2_3Round(c,p))continue;\n    if(drawR105Spore",
      "if(p.delay>0)continue;\n   if(drawR105Spore"
    ]
  ],
  "src/art-audit.js": [
    [
      "import {R2_3_IDS} from './r2-3-art.js';\nconst current=new Set([...R2_3_IDS,...R15_IDS,...PVZ2_IDS]);",
      "const current=new Set([...R15_IDS,...PVZ2_IDS]);"
    ]
  ]
};
