export const R2_15_EDITS={
  "src/model.js": [
    [
      "  f('doom-kelp','毁灭水草',['tangle','doom'],{icon:'doom-kelp',ordered:true,cost:150,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,doomKelp:true,onDeathExplosion:{damage:1800,radius:3.7}},'有序融合：缠绕水草为底座。仅水路种植，拖走近处可溺死的僵尸后释放1800伤害毁灭爆炸，不留坑。'),\n  f('spicy-kelp','火爆水草',['tangle','jalapeno'],{icon:'spicy-kelp',ordered:true,cost:125,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,spicyKelp:true,onDeathRowFire:1800},'有序融合：缠绕水草为底座。仅水路，拖走近处可溺死的僵尸，死亡释放本行1800伤害辣椒火焰。')\n]);",
      "  f('doom-kelp','毁灭水草',['tangle','doom'],{icon:'doom-kelp',ordered:true,cost:150,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,doomKelp:true,onDeathExplosion:{damage:1800,radius:3.7}},'有序融合：缠绕水草为底座。仅水路种植，拖走近处可溺死的僵尸后释放1800伤害毁灭爆炸，不留坑。')\n]);"
    ]
  ],
  "src/engine.js": [
    [
      "if((item.doomKelp||item.spicyKelp)&&!waterRow(s,row))",
      "if(item.doomKelp&&!waterRow(s,row))"
    ],
    [
      "if((fusion?.doomKelp||fusion?.spicyKelp)&&!waterRow(s,row))",
      "if(fusion?.doomKelp&&!waterRow(s,row))"
    ],
    [
      "if((recipe?.doomKelp||recipe?.spicyKelp)&&!waterRow(s,row))",
      "if(recipe?.doomKelp&&!waterRow(s,row))"
    ],
    [
      "if(spec.doomKelp||spec.spicyKelp){",
      "if(spec.doomKelp){"
    ],
    [
      "getPlant(p.id)?.doomKelp||getPlant(p.id)?.spicyKelp)&&(splash",
      "getPlant(p.id)?.doomKelp)&&(splash"
    ],
    [
      " if(spec.onDeathExplosion)boom(s,x,y,spec.onDeathExplosion.damage,spec.onDeathExplosion.radius);\n if(spec.spicyKelp){rowFire(s,r,spec.onDeathRowFire,true);s.iceTrails=(s.iceTrails||[]).filter(t=>t.row!==r);for(const z of s.zombies)if(z.row===r&&z.type==='zomboni'&&!z.charmed)z.hp=0;}",
      " if(spec.onDeathExplosion)boom(s,x,y,spec.onDeathExplosion.damage,spec.onDeathExplosion.radius);"
    ],
    [
      "function rowFire(s,row,damage,hostileOnly=false){",
      "function rowFire(s,row,damage){"
    ],
    [
      "for(const z of s.zombies)if(z.row===row&&z.hp>0&&(!hostileOnly||!z.charmed&&!z.dead))leaderAwareDamage(s,z,damage);",
      "for(const z of s.zombies)if(z.row===row&&z.hp>0)leaderAwareDamage(s,z,damage);"
    ]
  ],
  "src/render.js": [
    [
      "import {drawDoomKelp,DOOM_KELP} from './r2-14-kelp-art.js';\nimport {drawSpicyKelp,SPICY_KELP} from './r2-15-kelp-art.js';\nexport function paintPlant(c,p,x,y,scale=1,time=0){\n if(p.id===SPICY_KELP){c.save();c.translate(x,y);c.scale(scale,scale);drawSpicyKelp(c,p,time,prefersReducedMotion);c.restore();return;}",
      "import {drawDoomKelp,DOOM_KELP} from './r2-14-kelp-art.js';\nexport function paintPlant(c,p,x,y,scale=1,time=0){"
    ]
  ],
  "src/levels.js": [
    [
      "'lilypad','doom-kelp','spicy-kelp','tangle'])];}",
      "'lilypad','doom-kelp','tangle'])];}"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['spicy-kelp','doom-kelp'",
      "const dedicated=new Set(['doom-kelp'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "export function plantRoute(id){if(id==='spicy-kelp')return 'R2-15 独立矢量';if(id==='doom-kelp')",
      "export function plantRoute(id){if(id==='doom-kelp')"
    ],
    [
      "data=R44_REFERENCE[p.id];if(p.id==='spicy-kelp')return visual('plant',p.id,p.name,plantRoute(p.id),{url:'https://wiki.biligame.com/pvzrh/火爆水草',note:'Seed.1049 有序公式、亡语及属性文字已核对'},'link-only','新增独立红辣椒水草矢量；原版像素相似度未验收','待机摆动、受击色彩、辣椒整行火焰');if(p.id==='doom-kelp')",
      "data=R44_REFERENCE[p.id];if(p.id==='doom-kelp')"
    ]
  ],
  "tests/model.test.js": [
    [
      " assert.equal(RECIPES.length,457);\n",
      " assert.equal(RECIPES.length,456);\n"
    ],
    [
      "const s=(recipe.doomKelp||recipe.spicyKelp)?",
      "const s=recipe.doomKelp?"
    ]
  ],
  "tests/fusion-high-tier.test.js": [
    [
      " assert.equal(RECIPES.length,457);\n",
      " assert.equal(RECIPES.length,456);\n"
    ]
  ],
  "tests/ui.test.js": [
    [
      "  assert.equal(el('recipeGrid').children.length,457);assert.ok(el('shatterChallengeStart'));assert.ok(el('shatterChallengeResume'));assert.ok(el('mysteryShatter'));assert.ok(el('mysteryWindEmperor'));assert.ok(el('mysteryFullLine'));assert.ok(el('windChallengeStart'));assert.ok(el('windChallengeResume'));assert.ok(el('fullLineChallengeStart'));assert.ok(el('fullLineChallengeResume'));assert.equal(el('giantRecipeGrid').children.length,10);assert.ok(el('giantRecipeGrid').children.some(x=>x.children[1].textContent.includes('尚未开放')));\n",
      "  assert.equal(el('recipeGrid').children.length,456);assert.ok(el('shatterChallengeStart'));assert.ok(el('shatterChallengeResume'));assert.ok(el('mysteryShatter'));assert.ok(el('mysteryWindEmperor'));assert.ok(el('mysteryFullLine'));assert.ok(el('windChallengeStart'));assert.ok(el('windChallengeResume'));assert.ok(el('fullLineChallengeStart'));assert.ok(el('fullLineChallengeResume'));assert.equal(el('giantRecipeGrid').children.length,10);assert.ok(el('giantRecipeGrid').children.some(x=>x.children[1].textContent.includes('尚未开放')));\n"
    ]
  ],
  "tests/fusions10.test.js": [
    [
      " assert.equal(RECIPES.length,457);\n",
      " assert.equal(RECIPES.length,456);\n"
    ],
    [
      " assert.equal(new Set(keys).size,457);\n",
      " assert.equal(new Set(keys).size,456);\n"
    ],
    [
      " assert.equal(ids.size,457);\n",
      " assert.equal(ids.size,456);\n"
    ]
  ],
  "tests/plant-art-r13.test.js": [
    [
      " assert.equal(ART_ROSTER.length,525+PVZ2_IDS.length);assert.equal(new Set(ART_ROSTER.map(p=>p.id)).size,525+PVZ2_IDS.length);\n const counts=artCounts();assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),525+PVZ2_IDS.length);\n",
      " assert.equal(ART_ROSTER.length,524+PVZ2_IDS.length);assert.equal(new Set(ART_ROSTER.map(p=>p.id)).size,524+PVZ2_IDS.length);\n const counts=artCounts();assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),524+PVZ2_IDS.length);\n"
    ]
  ],
  "tests/fusions8.test.js": [
    [
      " assert.equal(RECIPES.length,457);\n",
      " assert.equal(RECIPES.length,456);\n"
    ]
  ],
  "tests/r51-art.test.js": [
    [
      "test('R51 three independent layered plants with separate weapon poses and honest audit',()=>{const seen=new Set();for(const id of R51_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR51Plant(c,p,0,true)));assert.deepEqual(p,copy);seen.add(idle);p.r35Shot=.12;p.attackFx=.24;p.hp=p.maxHp*.2;assert.notEqual(capture(c=>drawR51Plant(c,p,0,true)),idle);capture(c=>paintPlant(c,p,100,150,.8,0));const row=VISUAL_AUDIT.find(r=>r.id===id&&r.kind==='plant');assert.equal(row.route,'R51专项');assert.equal(row.evidence,'link-only');assert.equal(row.accepted,false);}assert.equal(seen.size,3);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1+1);const p=createPlant('travel-iron-team');p.r35Air=.24;assert.equal(r51Pose(p,0,true).shot,0);assert.equal(r51Pose(p,0,true).sniper,0);assert.equal(r51Pose(p,0,true).air,1);});\n",
      "test('R51 three independent layered plants with separate weapon poses and honest audit',()=>{const seen=new Set();for(const id of R51_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR51Plant(c,p,0,true)));assert.deepEqual(p,copy);seen.add(idle);p.r35Shot=.12;p.attackFx=.24;p.hp=p.maxHp*.2;assert.notEqual(capture(c=>drawR51Plant(c,p,0,true)),idle);capture(c=>paintPlant(c,p,100,150,.8,0));const row=VISUAL_AUDIT.find(r=>r.id===id&&r.kind==='plant');assert.equal(row.route,'R51专项');assert.equal(row.evidence,'link-only');assert.equal(row.accepted,false);}assert.equal(seen.size,3);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1);const p=createPlant('travel-iron-team');p.r35Air=.24;assert.equal(r51Pose(p,0,true).shot,0);assert.equal(r51Pose(p,0,true).sniper,0);assert.equal(r51Pose(p,0,true).air,1);});\n"
    ]
  ],
  "tests/alpha13.test.js": [
    [
      " assert.equal(RECIPES.length,457);\n",
      " assert.equal(RECIPES.length,456);\n"
    ]
  ],
  "tests/r48-art.test.js": [
    [
      "test('R48 five distinct read-only silhouettes, real pose and truthful source statuses',()=>{const seen=new Set();for(const id of R48_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR48Plant(c,p,0,true)));seen.add(idle);assert.deepEqual(p,copy);p.r45MagnetFx=.45;p.r48VacuumFx=.32;p.hp=p.maxHp*.2;p.squashWindup=.4;p.attackFx=.3;p.cannonTimer=0;assert.notEqual(idle,capture(c=>drawR48Plant(c,p,0,true)),id);capture(c=>paintPlant(c,p,80,145,.9,0));assert.equal(plantRoute(id),R2_5_SQUASH_IDS.includes(id)?'R25专项':R2_3_IDS.includes(id)?'R23专项':'R48专项');const r=VISUAL_AUDIT.find(x=>x.kind==='plant'&&x.id===id);assert.equal(r.evidence,R48_REFERENCE[id].experimental?'none':'link-only');assert.equal(r.accepted,false);assert.equal(r.similarity,null);if(R48_REFERENCE[id].experimental)assert.equal(r.source,'');}assert.equal(seen.size,5);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1+1);});\n",
      "test('R48 five distinct read-only silhouettes, real pose and truthful source statuses',()=>{const seen=new Set();for(const id of R48_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawR48Plant(c,p,0,true)));seen.add(idle);assert.deepEqual(p,copy);p.r45MagnetFx=.45;p.r48VacuumFx=.32;p.hp=p.maxHp*.2;p.squashWindup=.4;p.attackFx=.3;p.cannonTimer=0;assert.notEqual(idle,capture(c=>drawR48Plant(c,p,0,true)),id);capture(c=>paintPlant(c,p,80,145,.9,0));assert.equal(plantRoute(id),R2_5_SQUASH_IDS.includes(id)?'R25专项':R2_3_IDS.includes(id)?'R23专项':'R48专项');const r=VISUAL_AUDIT.find(x=>x.kind==='plant'&&x.id===id);assert.equal(r.evidence,R48_REFERENCE[id].experimental?'none':'link-only');assert.equal(r.accepted,false);assert.equal(r.similarity,null);if(R48_REFERENCE[id].experimental)assert.equal(r.source,'');}assert.equal(seen.size,5);assert.equal(auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1);});\n"
    ]
  ],
  "tests/fusions9.test.js": [
    [
      " assert.equal(RECIPES.length,457);\n",
      " assert.equal(RECIPES.length,456);\n"
    ]
  ],
  "tests/plant-art.test.js": [
    [
      " assert.equal(RECIPES.length,457);\n assert.equal(RECIPES.length-R2_3_RECIPE_IDS.size,454);\n",
      " assert.equal(RECIPES.length,456);\n assert.equal(RECIPES.length-R2_3_RECIPE_IDS.size,453);\n"
    ]
  ]
};
