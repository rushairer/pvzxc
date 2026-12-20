import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPlant,getPlant} from '../src/model.js';
import {R2_67_ART_IDS,isR2_67Art,drawR2_67Plant,drawGoldShieldBody,premiumPose} from '../src/r2-67-premium-art.js';
import {drawTemporary,temporaryLabel} from '../src/r2-20-temporary-art.js';
import {paintPlant} from '../src/render.js';

function record(doRecord=true){
 let depth=0;const calls=[],gradient={addColorStop(...a){if(doRecord)calls.push(['stop',...a]);}};
 const c=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(){return gradient},createLinearGradient(){return gradient}},{
  get(o,k){if(k in o)return o[k];return (...a)=>{for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));if(doRecord)calls.push([k,...a]);};},
  set(o,k,v){o[k]=v;return true;}});
 return {c,calls,depth:()=>depth};
}
test('five premium plants have distinct dedicated drawing routes and never mutate state',()=>{
 const signatures=new Set();
 for(const id of R2_67_ART_IDS){
  assert.ok(getPlant(id),id);assert.ok(isR2_67Art(id),id);
  const p=createPlant(id),before=structuredClone(p),a=record(),b=record();
  assert.equal(drawR2_67Plant(a.c,p,.4,false),true,id);
  assert.equal(drawR2_67Plant(b.c,p,.95,false),true,id);
  assert.equal(a.depth(),0,id);assert.equal(b.depth(),0,id);
  assert.deepEqual(p,before,id);
  assert.ok(a.calls.length>50,id);assert.notDeepEqual(a.calls,b.calls,id+' 应有独立动画');
  signatures.add(JSON.stringify(a.calls));
 }
 assert.equal(signatures.size,R2_67_ART_IDS.length);
 assert.equal(drawR2_67Plant(record().c,{id:'no-such-id'}),false);
 assert.equal(isR2_67Art('pea'),false);
});
test('gold shield has a metal shield silhouette, not a shooter or mushroom fallback',()=>{
 const render=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(render.includes("if(isR2_67Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_67Plant(c,p,time,prefersReducedMotion);c.restore();return;}"));
 const temp=readFileSync(new URL('../src/r2-20-temporary-art.js',import.meta.url),'utf8');
 assert.ok(temp.includes('if(p.id===GOLD_SHIELD)goldShield(c,p,q);'));
 const p=createPlant('gold-shield'),r=record(),direct=record();
 paintPlant(r.c,p,120,180,1,.3);
 drawGoldShieldBody(direct.c,p,premiumPose(p,.3,false));
 assert.equal(r.depth(),0);
 // 正式分发只在外层加了根姿态与局部变换，之后的绘制指令与专属立绘完全一致。
 assert.equal(r.calls.length,direct.calls.length+4);
 assert.deepEqual(r.calls.slice(4),direct.calls);
 assert.equal(temporaryLabel(p),'');
 const t=record();drawTemporary(t.c,p,130,235,1.5,.25);assert.equal(t.depth(),0);assert.ok(t.calls.length>50);
});
function palette(id){
 const out=[],gradient={addColorStop(_,color){out.push(color);}};
 const c=new Proxy({save(){},restore(){},createRadialGradient(){return gradient},createLinearGradient(){return gradient}},{
  get(o,k){return k in o?o[k]:()=>{};},
  set(o,k,v){o[k]=v;if(typeof v==='string')out.push(v);return true;}});
 drawR2_67Plant(c,createPlant(id),.4,false);return out;
}
test('holy is black and red, hongbo adds deep red, dazzle adds golden light',()=>{
 const southwest=palette('southwest-shroom'),holy=palette('southwest-holy-shroom'),hongbo=palette('hongbo-shroom'),dazzle=palette('dazzle-shroom');
 assert.ok(southwest.includes('#090406')&&southwest.includes('#d8323c'),'西南菇应是黑红双色');
 assert.ok(!southwest.includes('#7b436e')&&!southwest.includes('#ff8544'),'西南菇不再用紫橙配色');
 for(const color of ['#080407','#3a121c','#d8323c','#7e1a24']){
  assert.ok(holy.includes(color),'西南神圣菇应为黑红双色：'+color);
  assert.ok(hongbo.includes(color),'宏波菇应保留神圣菇黑红底色：'+color);
  assert.ok(dazzle.includes(color),'炫炫菇应以神圣菇为本体：'+color);
 }
 assert.ok(!holy.includes('#ffe6a0')&&!holy.includes('#fffdf3'),'神圣菇不应有白金配色');
 assert.ok(hongbo.includes('#7d1421'),'宏波菇应再加一层深红');
 assert.ok(!dazzle.includes('#7d1421'),'深红是宏波菇专属');
 assert.ok(dazzle.includes('#ffe6a0')&&dazzle.includes('#ffd87322'),'炫炫菇应有金色光照');
 assert.ok(!holy.includes('#ffe6a0'),'金色光照只加在炫炫菇上');
});
test('only the three requested battle labels are removed; names and roles stay',()=>{
 for(const id of ['gold-shield','temp-shield','temp-control'])assert.equal(temporaryLabel(createPlant(id)),'',id);
 assert.equal(temporaryLabel(createPlant('temp-sun')),'+25 ×4');
 assert.equal(temporaryLabel(createPlant('temp-melon')),'能量 50');
 assert.equal(temporaryLabel(createPlant('temp-clip')),'点击启动');
 for(const [id,name] of [['gold-shield','金盾'],['temp-shield','临时护盾'],['temp-control','临时控场工具']])
  assert.equal(getPlant(id).name,name);
 assert.equal(getPlant('gold-shield').pureShield,true);
 assert.equal(getPlant('gold-shield').hp,10000);
 assert.equal(getPlant('temp-shield').hp,6000);
 assert.deepEqual(getPlant('temp-control').inputs,undefined);
 assert.ok(getPlant('temp-control').desc.includes('传送'));
 const render=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(render.includes('if(label){box('),'空标注不应再绘制标注框');
});
test('attack, damage and reduced motion change real geometry without gameplay state',()=>{
 const p=createPlant('gold-shield'),normal=record(),hurt=record(),broken=record(),frozen=record();
 drawR2_67Plant(normal.c,p,.4,false);
 drawR2_67Plant(hurt.c,{...p,hurtFx:.26},.4,false);
 drawR2_67Plant(broken.c,{...p,hp:2000},.4,false);
 drawR2_67Plant(frozen.c,p,.4,true);
 assert.notDeepEqual(normal.calls,hurt.calls);
 assert.ok(broken.calls.length>normal.calls.length,'残血盾牌出现裂纹');
 assert.notDeepEqual(normal.calls,frozen.calls);
 assert.equal(premiumPose(p,4,true).idle,0);
 for(const r of [normal,hurt,broken,frozen])assert.equal(r.depth(),0);
});
