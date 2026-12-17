import test from 'node:test';
import assert from 'node:assert/strict';
import {drawR2_30SplitPea,isR2_30SplitPea,R2_30_SPLIT_IDS} from '../src/r2-30-splitpea-art.js';
function context(){
 const calls=[];
 const c={calls,beginPath(){calls.push('begin');},closePath(){},moveTo(){},lineTo(){},quadraticCurveTo(){},bezierCurveTo(){},ellipse(...a){calls.push(['ellipse',...a]);},fill(){},stroke(){},save(){},restore(){},translate(...a){calls.push(['translate',...a]);},rotate(a){calls.push(['rotate',a]);},scale(...a){calls.push(['scale',...a]);},createLinearGradient(){return {addColorStop(){}};}};
 return c;
}
test('R2-30 Split Pea aliases share one Fusion-style two-head articulated portrait',()=>{
 assert.deepEqual(R2_30_SPLIT_IDS,['splitpea-base','split-pea']);
 for(const id of R2_30_SPLIT_IDS){
  assert.ok(isR2_30SplitPea(id));
  const p={id,age:.2,attackFx:0,hurtFx:0},idle=context(),attack=context();
  assert.equal(drawR2_30SplitPea(idle,p,.2,false),true);
  assert.equal(drawR2_30SplitPea(attack,{...p,attackFx:.24},.2,false),true);
  assert.ok(idle.calls.filter(x=>Array.isArray(x)&&x[0]==='ellipse').length>=8);
  assert.notDeepEqual(idle.calls,attack.calls,'head recoil must animate on attack');
 }
 assert.equal(isR2_30SplitPea('v10-ice-split'),false);
});
