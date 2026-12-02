import test from 'node:test';
import assert from 'node:assert/strict';
import {BOARD,newGame,spawn,tick,switchGloveMode,gloveAction} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {advanceZomboniMotion} from '../src/zomboni-motion.js';

function game(){const s=newGame();s.spawnTimer=1e6;s.skyTimer=1e6;return s;}
function step(s,n){for(let i=0;i<n;i++)tick(s,.05);}
function near(actual,expected){assert.ok(Math.abs(actual-expected)<1e-7,`${actual} != ${expected}`);}
test('Zomboni travels 0.52 cells/s for three simulation seconds then 0.15 cells/s',()=>{
 const s=game();spawn(s,2,'zomboni',1418);const z=s.zombies[0];
 near(z.speed,BOARD.cw*.52);assert.equal(z.zomboniEntryLeft,3);
 step(s,60);near(z.x,1418-BOARD.cw*.52*3);assert.equal(z.zomboniEntryLeft,0);
 near(z.speed,BOARD.cw*.15);step(s,20);near(z.x,1418-BOARD.cw*(.52*3+.15));
});
test('a step straddling the entry boundary integrates both rates',()=>{
 const z={x:1000,zomboniEntryLeft:.02};
 advanceZomboniMotion(z,.05,BOARD.cw);
 near(z.x,1000-BOARD.cw*(.52*.02+.15*.03));
 assert.equal(z.zomboniEntryLeft,0);near(z.speed,BOARD.cw*.15);
});
test('entry timer is individual, pauses with gameplay and survives a snapshot',()=>{
 const s=game();spawn(s,2,'zomboni',1418);step(s,20);
 spawn(s,3,'zomboni',1418);step(s,10);
 const [a,b]=s.zombies;near(a.zomboniEntryLeft,1.5);near(b.zomboniEntryLeft,2.5);
 s.paused=true;const before=a.x;step(s,40);near(a.x,before);near(a.zomboniEntryLeft,1.5);
 const r=restoreSnapshot(makeSnapshot(s));s.paused=false;
 step(s,40);step(r,40);
 for(let i=0;i<2;i++){near(r.zombies[i].x,s.zombies[i].x);near(r.zombies[i].zomboniEntryLeft,s.zombies[i].zomboniEntryLeft);}
});
test('legacy cars do not receive a fresh entry boost or lose their existing HP and position',()=>{
 const s=game();spawn(s,2,'zomboni',1200);const snap=makeSnapshot(s);
 const old=snap.state.zombies[0];delete old.zomboniEntryLeft;old.speed=29;old.hp=1100;old.maxHp=1500;
 const r=restoreSnapshot(snap),z=r.zombies[0];
 assert.equal(z.hp,1100);assert.equal(z.maxHp,1500);assert.equal(z.x,1200);
 assert.equal(z.zomboniEntryLeft,0);near(z.speed,BOARD.cw*.15);
 step(r,20);near(z.x,1200-BOARD.cw*.15);
});
test('movement uses board-relative speeds even with stale speed or control state',()=>{
 const s=game();spawn(s,2,'zomboni',1418);const z=s.zombies[0];
 Object.assign(z,{speed:100,slow:10,frozen:5,butter:4});
 step(s,20);near(z.x,1418-BOARD.cw*.52);near(z.zomboniEntryLeft,2);
 assert.equal(z.slow,0);assert.equal(z.frozen,0);assert.equal(z.butter,0);
});
test('moving a car with the zombie glove does not restart its entry boost',()=>{
 const s=game();const x=BOARD.x+6.5*BOARD.cw;
 spawn(s,2,'zomboni',x);step(s,20);
 const z=s.zombies[0],col=Math.floor((z.x-BOARD.x)/BOARD.cw);
 switchGloveMode(s);assert.ok(gloveAction(s,2,col));assert.ok(gloveAction(s,3,7));
 near(z.zomboniEntryLeft,2);const target=z.x;step(s,20);near(z.x,target-BOARD.cw*.52);near(z.zomboniEntryLeft,1);
});
