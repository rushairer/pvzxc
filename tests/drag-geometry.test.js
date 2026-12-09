import test from 'node:test';import assert from 'node:assert/strict';
import {snapBoardCell,visualPlantCell,seedDropCell} from '../src/drag-geometry.js';
import {BOARD,newGame,plantHere,setTool,canDropGlove,dropGlove} from '../src/engine.js';
test('edge tolerance is bounded and visual plant heads are usable targets',()=>{
 const s=newGame();assert.deepEqual(snapBoardCell(BOARD,BOARD.x-10,BOARD.y+10),{row:0,col:0});
 assert.equal(snapBoardCell(BOARD,BOARD.x-30,BOARD.y+10),null);
 assert.ok(plantHere(s,2,0,'sun'));const x=BOARD.x+58,y=BOARD.y+2*108-10;
 assert.deepEqual(visualPlantCell(s,BOARD,x,y),{row:2,col:0});
 assert.deepEqual(seedDropCell(s,BOARD,x,y,p=>p.id==='sun'),{row:2,col:0});
});
test('glove preview is read-only and an invalid drop never consumes cooldown',()=>{
 const s=newGame();assert.ok(plantHere(s,0,0,'sun'));setTool(s,'glove');
 const pickup={kind:'plant',row:0,col:0,entity:s.grid[0][0]},before=JSON.stringify(s);
 assert.ok(canDropGlove(s,pickup,1,1));assert.equal(JSON.stringify(s),before);
 assert.equal(dropGlove(s,pickup,-1,1),false);assert.equal(JSON.stringify(s),before);
 assert.ok(dropGlove(s,pickup,1,1));assert.equal(s.grid[0][0],null);assert.equal(s.grid[1][1].id,'sun');assert.equal(s.gloveCooldown.plant,10);
});
