export const R2_12_EDITS={
  "src/r2-11-full-line-art.js": [
    [
      "export const FULL_LINE_BARREL_PORTS=Object.freeze(Array.from({length:15},(_,i)=>Object.freeze({x:41,y:-83+i*3.4})));\n",
      ""
    ],
    [
      " // One long cannon body ends in a tall muzzle plate. Its 15 ports share one vertical axis.\n shape(c,q=>{q.moveTo(1,-86);q.bezierCurveTo(11,-93,29,-92,38,-85);q.lineTo(46,-78);q.lineTo(46,-40);q.bezierCurveTo(32,-31,13,-35,1,-43);},linear(c,1,-91,46,-32,['#e0e9c1','#a4b989','#627e5a','#344f3c']),'#2b4934',2.5);\n for(const xx of [10,18,26,34])line(c,[[xx,-83],[xx+1,-40]],'rgba(35,66,43,.32)',1.35);\n oval(c,41,-59.2,11.5,29,linear(c,29,-89,53,-30,['#e5efcb','#a4bf8c','#526f50']),'#294a34',2.3);\n oval(c,41,-59.2,8.8,26.2,radial(c,40,-60,28,['#294633','#172f25','#0f211e']),'#b2ca8d',1.5);\n // Fifteen separate barrel mouths: one column, not a 3 x 5 matrix.\n for(const {x,y} of FULL_LINE_BARREL_PORTS){\n  oval(c,x,y,1.65,1.25,'#91ad79','#d0e1b1',.45);\n  oval(c,x,y,1.05,.78,a>.55?'#f5f5b1':'#172d22');\n  if(a>.75)oval(c,x-.28,y-.3,.42,.32,'#fff5b4');\n }\n",
      " // A single wide, ribbed multi-bore cannon is attached to the mouth.\n shape(c,q=>{q.moveTo(2,-77);q.bezierCurveTo(13,-84,30,-82,39,-75);q.lineTo(42,-42);q.bezierCurveTo(29,-35,12,-38,2,-45);},linear(c,2,-82,42,-38,['#d3dfad','#849e69','#4e6c49','#304b37']),'#2b4934',2.5);\n for(const yy of [-69,-61,-53,-45])line(c,[[8,yy],[34,yy+1]],'rgba(35,66,43,.38)',1.4);\n oval(c,39,-59,12,22,linear(c,28,-78,50,-39,['#d9e8bb','#8ba979','#455f46']),'#294a34',2.3);\n oval(c,39,-59,9.4,19,radial(c,38,-60,21,['#203c2d','#152d25','#0f211e']),'#b2ca8d',1.5);\n // Fifteen distinct bores in a tight 3 x 5 grid, all part of the same muzzle plate.\n for(let r=0;r<5;r++)for(let col=0;col<3;col++){\n  const x=34+col*5,y=-73+r*7;\n  oval(c,x,y,1.65,2.45,a>.55?'#f5f5b1':'#172d22','#91ad79',.55);\n  if(a>.75)oval(c,x-.35,y-.7,.55,.7,'#fff5b4');\n }\n"
    ],
    [
      "  for(let i=0;i<9;i++){const y=-81+i*5.5;line(c,[[51,y],[59+a*5,y+(i-4)*.35]],'#dfff9a',1.8);}\n  oval(c,55,-59.2,5+5*a,22+4*a,'rgba(194,255,128,.26)','#dfff9a',1);\n",
      "  for(let i=0;i<7;i++){const y=-75+i*5.3;line(c,[[49,y],[57+a*5,y+(i-3)*.45]],'#dfff9a',1.8);}\n  oval(c,54,-59,5+5*a,16+4*a,'rgba(194,255,128,.26)','#dfff9a',1);\n"
    ],
    [
      "\nexport function drawFullLineRound(c,b){\n if(b?.fullLineVolleyId===undefined)return false;\n const spacing=Number.isFinite(b.fullLineSpacing)?Math.max(1,b.fullLineSpacing):16;\n c.save();c.translate(b.x,b.y);if((b.speed||0)<0)c.scale(-1,1);\n oval(c,0,0,8.5,spacing/2,radial(c,-2.5,-3,10,['#e4ffae','#8fc64f','#3b7028']));\n oval(c,-2.7,-spacing*.22,2.6,Math.max(.8,spacing*.16),'#eaffb0');\n c.restore();return true;\n}\n",
      ""
    ]
  ],
  "src/engine.js": [
    [
      "  const bullet={x:origin,y,originX:origin,originY:y,row:targetRow,damage:spec.damage*r55DamageScale(p),artPlantId:FULL_LINE_SHOOTER,life:4.6,speed:325,icon:'pea',range:Infinity,fullLineVolleyId:volley,fullLineSpacing:spacing,hit:new Set(),torchCells:new Set()};",
      "  const bullet={x:origin,y,originX:origin,originY:y,row:targetRow,damage:spec.damage*r55DamageScale(p),artPlantId:FULL_LINE_SHOOTER,life:4.6,speed:325,icon:'pea',range:Infinity,fullLineVolleyId:volley,hit:new Set(),torchCells:new Set()};"
    ]
  ],
  "src/render.js": [
    [
      "import {isFullLineArt,drawFullLinePlant,drawFullLineRound} from './r2-11-full-line-art.js';",
      "import {isFullLineArt,drawFullLinePlant} from './r2-11-full-line-art.js';"
    ],
    [
      "if(p.delay>0)continue;\n    if(drawFullLineRound(c,p))continue;",
      "if(p.delay>0)continue;"
    ]
  ],
  "tests/r2-11-full-line.test.js": [
    [
      "import {R2_11_IDS,FULL_LINE_BARREL_PORTS,drawFullLinePlant,drawFullLineRound,fullLinePose} from '../src/r2-11-full-line-art.js';",
      "import {R2_11_IDS,drawFullLinePlant,fullLinePose} from '../src/r2-11-full-line-art.js';"
    ],
    [
      " assert.equal(FULL_LINE_BARREL_PORTS.length,15);\n assert.equal(new Set(FULL_LINE_BARREL_PORTS.map(q=>q.x)).size,1,'all 15 barrel mouths share one vertical axis');\n assert.equal(new Set(FULL_LINE_BARREL_PORTS.map(q=>q.y)).size,15,'all barrel mouths occupy distinct vertical positions');\n assert.deepEqual(FULL_LINE_BARREL_PORTS.map(q=>q.y),[...FULL_LINE_BARREL_PORTS.map(q=>q.y)].sort((x,y)=>x-y));\n const ports=a.calls.filter(q=>q[0]==='ellipse'&&Math.abs(q[1]-41)<1e-8&&Math.abs(q[3]-1.65)<1e-8&&Math.abs(q[4]-1.25)<1e-8);\n assert.equal(ports.length,15,'render exactly fifteen separate ports in one column');\n assert.equal(new Set(ports.map(q=>q[1])).size,1);\n assert.equal(new Set(ports.map(q=>q[2])).size,15);\n",
      " assert.ok(a.calls.filter(x=>x[0]==='ellipse').length>=23,'one pea head and fifteen visible muzzle bores');\n"
    ],
    [
      " assert.equal(volley.length,expected);assert.equal(new Set(volley.map(b=>b.fullLineVolleyId)).size,1);\n assert.ok(volley.every(b=>Math.abs(b.fullLineSpacing-B.ch*B.rows/expected)<1e-8),'each rendered pea stores the exact touching diameter');\n",
      " assert.equal(volley.length,expected);assert.equal(new Set(volley.map(b=>b.fullLineVolleyId)).size,1);\n"
    ],
    [
      "test('R2-12 renders full-line peas at the exact shared edge-to-edge spacing',()=>{\n const spacing=540/Math.ceil(540/16),a=trace();\n assert.ok(drawFullLineRound(a.c,{x:100,y:200,speed:325,fullLineVolleyId:7,fullLineSpacing:spacing}));\n const body=a.calls.find(q=>q[0]==='ellipse'&&Math.abs(q[3]-8.5)<1e-8&&Math.abs(q[4]-spacing/2)<1e-8);\n assert.ok(body,'the visible pea has exactly the vertical diameter of one volley interval');\n assert.equal(drawFullLineRound(trace().c,{x:0,y:0,icon:'pea'}),false);\n});\n",
      ""
    ]
  ],
  "docs/R2-11-full-line-shooter.md": [
    [
      "- 只有一个豌豆射手主体，嘴前装一支15孔（1×15）纵向单列多孔枪管；15个炮口共用一条垂直中轴，不绘制五个或六个独立头。",
      "- 只有一个豌豆射手主体，嘴前装一支15孔（3×5）多孔枪管，不绘制五个或六个独立头。"
    ],
    [
      "- Node 回归：融合配方、神秘卡槽注册、15孔单列矢量造型、5行/6行列弹数量、精确边缘相接的子弹渲染、每僵尸每轮只受一次伤害、挑战存档和跨模式解锁。",
      "- Node 回归：融合配方、神秘卡槽注册、15孔独立矢量造型、5行/6行列弹数量与间距、每僵尸每轮只受一次伤害、挑战存档和跨模式解锁。"
    ]
  ],
  "index.html": [
    [
      "WEB · 0.3 正式版 · R2-12",
      "WEB · 0.3 正式版 · R2-11"
    ],
    [
      "0.3 · R2-12　全线射手 · 15孔炮口纵向单列",
      "0.3 · R2-11　全线射手 · 六行泳池神秘挑战"
    ]
  ]
};
