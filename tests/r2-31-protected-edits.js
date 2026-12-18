// Reversible source edits introduced by R2-31.
export const R2_31_EDITS={
 "src/model.js":[[
  "  f('foldback-shooter','折返射手',['split-pea','threepeater'],{icon:'foldback-shooter',hp:300,damage:20,interval:1.5,shots:1,foldbackBurst:3,xcOriginal:true,ultimate:false},'新刺版原创：裂荚射手＋三线射手。单头多叶造型；正向豌豆命中僵尸后，向左上、左下、正左三个方向各发射一颗豌豆。'),\\n",
  ""
 ]],
 "src/engine.js":[
  [
   "   if(b.artPlantId==='foldback-shooter'&&!b.foldback&&s.bullets.length<597){\\n    // Three independent rearward peas: rear-left-up, rear-left-down and directly rear.\\n    for(const angle of [Math.PI*7/6,Math.PI,Math.PI*5/6]){\\n     const speed=325;s.bullets.push({x:b.x,y:b.y,originX:b.x,originY:b.y,row:z.row,damage:20,life:4.6,speed:speed*Math.cos(angle),vy:speed*Math.sin(angle),icon:'pea',artPlantId:'foldback-shooter',foldback:true,hit:new Set([z.id]),torchCells:new Set()});\\n    }\\n   }\\n",
   ""
  ],
  [
   "b.star||b.homing||radial||b.foldback?s.zombies:lanes[b.row]||[]",
   "b.star||b.homing||radial?s.zombies:lanes[b.row]||[]"
  ],
  [
   "(!b.star&&!b.homing&&!radial&&!b.foldback&&z.row!==b.row)",
   "(!b.star&&!b.homing&&!radial&&z.row!==b.row)"
  ],
  [
   "b.star||b.homing||radial||b.foldback?Math.hypot(z.x-b.x,(z.y-38)-b.y)<35",
   "b.star||b.homing||radial?Math.hypot(z.x-b.x,(z.y-38)-b.y)<35"
  ]
 ],
 "src/render.js":[
  [
   "import {drawFoldbackShooter} from './r2-31-foldback-art.js';\\n",
   ""
  ],
  [
   " if(p.id==='foldback-shooter'){c.save();c.translate(x,y);c.scale(scale,scale);drawFoldbackShooter(c,p,time,prefersReducedMotion);c.restore();return;}\\n",
   ""
  ]
 ]
};
