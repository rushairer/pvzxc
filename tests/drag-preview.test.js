import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,plantHere,canPlantHere} from '../src/engine.js';
import {makeSnapshot} from '../src/save.js';
import {lobberArmPose,plantPose} from '../src/animation.js';
function game(){const s=newGame(['sun','pea','wall','pumpkin','flowerpot','garlic','kernel','cabbage','cherry','corn-taco']);s.sun=10000;return s;}
test('preview uses the actual planting rule without changing battle or consuming resources',()=>{
 const s=game();const before=JSON.stringify(makeSnapshot(s).state);
 assert.equal(canPlantHere(s,0,0,'pea'),true);
 assert.equal(canPlantHere(s,-1,0,'pea'),false);
 assert.equal(canPlantHere(s,0,9,'pea'),false);
 assert.equal(JSON.stringify(makeSnapshot(s).state),before);
 assert.ok(plantHere(s,0,0,'pea'));s.cooldowns.pea=0;
 const planted=JSON.stringify(makeSnapshot(s).state);
 assert.ok(canPlantHere(s,0,0,'pea'));assert.ok(canPlantHere(s,0,0,'pumpkin'));
 assert.equal(JSON.stringify(makeSnapshot(s).state),planted);
 assert.ok(plantHere(s,0,0,'pea'));assert.equal(s.grid[0][0].id,'repeater');
});
test('preview rejects cooldown, low sunshine, craters and invalid fusion',()=>{
 const s=game();s.cooldowns.pea=1;assert.equal(canPlantHere(s,0,0,'pea'),false);
 s.cooldowns.pea=0;s.sun=0;assert.equal(canPlantHere(s,0,0,'pea'),false);
 s.sun=10000;s.craters.push({row:0,col:0,life:3});assert.equal(canPlantHere(s,0,0,'pea'),false);
 assert.ok(plantHere(s,0,1,'wall'));const before=JSON.stringify(makeSnapshot(s).state);
 assert.equal(canPlantHere(s,0,1,'corn-taco'),false);
 assert.equal(JSON.stringify(makeSnapshot(s).state),before);
});
test('independent shell and pot previews leave attached layer and occupant untouched',()=>{
 const s=game();assert.ok(plantHere(s,0,0,'flowerpot'));assert.ok(plantHere(s,0,0,'sun'));assert.ok(plantHere(s,0,0,'pumpkin'));
 const before=JSON.stringify(makeSnapshot(s).state);assert.ok(canPlantHere(s,0,0,'garlic',{forceFusion:true}));
 assert.ok(canPlantHere(s,0,0,'wall',{forcePotFusion:true}));assert.equal(JSON.stringify(makeSnapshot(s).state),before);
});
test('articulated thrower arm changes at launch without generic gun recoil',()=>{
 const idle=lobberArmPose({attackFx:0}),launch=lobberArmPose({attackFx:.24}),middle=lobberArmPose({attackFx:.12});
 assert.equal(idle.loaded,true);assert.equal(launch.loaded,false);assert.notEqual(idle.angle,launch.angle);assert.notEqual(launch.angle,middle.angle);
 const a=plantPose({id:'corn-taco',age:1},1),b=plantPose({id:'corn-taco',age:1,attackFx:.24},1);
 assert.equal(a.x,b.x);assert.equal(a.scaleX,b.scaleX);assert.ok(b.attack>0);
});
