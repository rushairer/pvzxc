import test from 'node:test';
import assert from 'node:assert/strict';
import {newAdventure,spawn,tick,BOARD,ZOMBIE_TYPES} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {zombiePose} from '../src/animation.js';
const field=()=>{const s=newAdventure('adventure-7');s.tutorialStep=3;s.spawnTimer=49;s.skyTimer=29;s.grid[2][1]=null;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
const hit=(s,r,c)=>{const x=BOARD.x+(c+.5)*BOARD.cw;s.bullets.push({x:x+25,y:BOARD.y+(r+.55)*BOARD.ch-49,row:r,hostile:true,cherry:true,damage:1000,life:5,speed:-325,icon:'cherry-pea',hit:new Set(),torchCells:new Set()});tick(s,.05);};
test('paper loss pauses for two seconds, resumes at 2.5x speed and fires every 0.75 seconds',()=>{
 let s=field();spawn(s,0,'cherry-newspaper',1250);const z=s.zombies[0];step(s,10);assert.equal(s.bullets.length,0);z.armor=0;const x=z.x;step(s,20);assert.equal(z.x,x);assert.ok(z.rageLeft>.9);assert.equal(zombiePose(z).walking,false);
 s=restoreSnapshot(makeSnapshot(s));const t=s.zombies[0];t.frozen=.5;step(s,10);assert.ok(t.rageLeft>.9);step(s,21);assert.equal(t.rageLeft,0);assert.equal(t.speed,ZOMBIE_TYPES['cherry-newspaper'].speed*2.5);assert.equal(t.period,.5/1.5);assert.equal(s.bullets.length,0);step(s,15);assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].damage,1000);step(s,15);assert.equal(s.bullets.length,2);
});
test('cherry nut heals 200 and blocks splash; ordinary nut blocks without healing',()=>{
 const s=field();const p=s.grid[1][4]=createPlant('cherry-nut');p.hp=2200;s.grid[0][4]=createPlant('pea');hit(s,1,4);assert.equal(p.hp,2400);assert.equal(s.grid[0][4].hp,300);
 s.grid[1][4]=createPlant('wall');hit(s,1,4);assert.equal(s.grid[1][4].hp,3000);assert.equal(s.grid[0][4].hp,300);
});
test('pre-hit pumpkin intercepts even when broken; existing splash bypasses ordinary cover and heals cherry nut',()=>{
 const s=field();let p=s.grid[1][4]=createPlant('pea');p.cover=500;p.pumpkinShell=true;s.grid[0][4]=createPlant('pea');hit(s,1,4);assert.equal(p.cover,0);assert.equal(p.hp,300);assert.equal(s.grid[0][4].hp,300);
 p=s.grid[1][4]=createPlant('pea');const n=s.grid[0][4]=createPlant('cherry-nut');n.hp=2000;n.cover=4000;n.pumpkinShell=true;const side=s.grid[2][4]=createPlant('pea');side.cover=4000;side.pumpkinShell=true;s.grid[0][3]=createPlant('sun');hit(s,1,4);assert.equal(s.grid[1][4],null);assert.equal(n.hp,2200);assert.equal(n.cover,4000);assert.equal(s.grid[2][4].id,'pumpkin');assert.equal(s.grid[2][4].hp,4000);assert.equal(s.grid[0][3].hp,300);
});
