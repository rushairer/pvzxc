// Reversible source edits introduced by R2-30.
export const R2_30_EDITS={
 "src/render.js":[
  [
   "import {isR2_19PuffArt,drawR2_19Puff} from './r2-19-puff-art.js';\nimport {isR2_30SplitPea,drawR2_30SplitPea} from './r2-30-splitpea-art.js';",
   "import {isR2_19PuffArt,drawR2_19Puff} from './r2-19-puff-art.js';"
  ],
  [
   " if(p.id?.startsWith('temp-')){drawTemporary(c,p,x,y,scale,prefersReducedMotion?0:time);return;}\n if(isR2_30SplitPea(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_30SplitPea(c,p,time,prefersReducedMotion);c.restore();return;}",
   " if(p.id?.startsWith('temp-')){drawTemporary(c,p,x,y,scale,prefersReducedMotion?0:time);return;}"
  ],
  [
   "    const members=puffMembers(p),offsets=puffOffsets(members.length);\n    members.forEach((m,index)=>{const [dx,dy]=offsets[index],bx=x+dx*plantScale,by=y+dy*plantScale+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});",
   "    const members=puffMembers(p),order=members.length===3?[0,2,1]:[0,1];\n    order.forEach((index,i)=>{const m=members[index],bx=x+(i-(members.length-1)/2)*25,by=y+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});"
  ]
 ],
 "src/fusions10.js":[
  [
   "return {id,name,inputs:[a,b],icon:family==='ice'?'ice-shroom':family==='three'?'threepeater':family==='squash'?'squash':'fume',",
   "return {id,name,inputs:[a,b],...(id==='v10-ice-gatling'?{alternateInputs:[['ice-shroom','gatling-pea']]}:{}),icon:family==='ice'?'ice-shroom':family==='three'?'threepeater':family==='squash'?'squash':'fume',"
  ]
 ],
 "src/model.js":[
  [
   "'ultimate-cherry-shooter'])for(const pair",
   "'ultimate-cherry-shooter','v10-ice-gatling'])for(const pair"
  ]
 ],
 "src/fusions-ultimate.js":[
  [
   "f('frost-gatling-puff','寒冰机枪小喷菇',['puff','v10-ice-gatling'],{",
   "f('frost-gatling-puff','寒冰机枪小喷菇',['ice-shroom','gatling-pea'],{"
  ],
  [
   "},'小喷菇＋寒冰机枪射手。保留独立小喷菇本体，四连发寒冰弹；密植时每株分别发射完整四连发。'),",
   "},'寒冰小喷菇机枪，四连发减速弹。'),"
  ]
 ]
};
