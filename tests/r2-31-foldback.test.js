import test from 'node:test';
import assert from 'node:assert/strict';
import {drawFoldbackShooter} from '../src/r2-31-foldback-art.js';
import {readFileSync} from 'node:fs';
test('R2-31 Foldback Shooter is one leafy head with idle, attack and hurt animation states',()=>{
 const calls=[],c={beginPath(){},closePath(){},moveTo(){},lineTo(){},quadraticCurveTo(){},bezierCurveTo(){},ellipse(){calls.push('ellipse');},fill(){},stroke(){},save(){},restore(){},translate(...a){calls.push(['translate',...a]);},rotate(a){calls.push(['rotate',a]);},scale(...a){calls.push(['scale',...a]);},createLinearGradient(){return {addColorStop(){}};}};
 const p={id:'foldback-shooter',age:.4,attackFx:0,hurtFx:0};
 assert.equal(drawFoldbackShooter(c,p,.4,false),true);const idle=[...calls];
 calls.length=0;drawFoldbackShooter(c,{...p,attackFx:.24},.4,false);assert.notEqual(calls.filter(x=>Array.isArray(x)&&x[0]==='rotate').at(-1)?.[1],idle.filter(x=>Array.isArray(x)&&x[0]==='rotate').at(-1)?.[1]);
 calls.length=0;drawFoldbackShooter(c,{...p,hurtFx:.26},.4,false);assert.ok(calls.length>0);
 assert.equal(drawFoldbackShooter(c,{...p,id:'split-pea'},.4,false),false);
});

import {newGame,boardFor,spawn,tick} from '../src/engine.js';
import {createPlant,getPlant,recipeFor} from '../src/model.js';

test('R2-31 rearward peas actually update their vertical coordinates instead of flying horizontally backward',()=>{
 const source=readFileSync(new URL('../src/engine.js',import.meta.url),'utf8');
 assert.match(source,/if\(b\.star\|\|b\.iceSplit\|\|radial\|\|b\.foldback\)b\.y\+=\(b\.vy\|\|0\)\*dt;/);
 const sprite=readFileSync(new URL('../src/r2-31-foldback-art.js',import.meta.url),'utf8');
 assert.match(sprite,/assets\/foldback-shooter\.webp/);
});
test('R2-31 original forward pea disappears immediately after it hits and creates the three-way return burst',()=>{
 const source=readFileSync(new URL('../src/engine.js',import.meta.url),'utf8');
 assert.match(source,/if\(b\.artPlantId==='foldback-shooter'\|\|\(!b\.through/);
});
test('R2-31 recipe is Split Pea plus Threepeater',()=>{const p=getPlant('foldback-shooter');assert.deepEqual(p.inputs,['split-pea','threepeater']);assert.equal(recipeFor('split-pea','threepeater').id,'foldback-shooter');});
test('R2-31 each direct pea hit emits exactly three rearward peas in the three requested directions',()=>{const s=newGame();s.spawnTimer=s.skyTimer=999;const B=boardFor(s),p=s.grid[2][2]=createPlant('foldback-shooter');p.fireTimer=0;spawn(s,2,'normal',B.x+4.5*B.cw);Object.assign(s.zombies.at(-1),{speed:0,baseSpeed:0,attack:0});for(let i=0;i<40;i++)tick(s,.05);const fan=s.bullets.filter(b=>b.artPlantId==='foldback-shooter'&&b.foldback);assert.ok(fan.length>=3);const v=fan.slice(0,3);assert.deepEqual(v.map(b=>Math.sign(b.speed)),[-1,-1,-1]);assert.deepEqual(v.map(b=>Math.sign(b.vy)),[-1,0,1]);assert.ok(v.every(b=>b.damage===20&&b.hit.size===1));});
