import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,setTool,gloveAction} from '../src/engine.js';
import {createPlant,recipeFor,SEEDS} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const GARLIC='garlic-pumpkin',POT='v6-wall-flowerpot';
function fixture(body,material){
 const s=newGame();
 const p=createPlant(body);p.hp=123;p.fireTimer=1.2;
 p.pumpkinShell=true;p.cover=2345;p.platform='roof';p.platformHp=177;
 s.grid[2][2]=p;
 const m=createPlant(material);m.pumpkinShell=true;m.cover=1400;
 m.platform='roof';m.platformHp=199;s.grid[1][1]=m;
 setTool(s,'glove');assert.ok(gloveAction(s,1,1));
 return {s,p,m};
}
function verify(s,p){
 assert.equal(s.grid[2][2],p);
 assert.equal(p.hp,123);assert.equal(p.fireTimer,1.2);
 assert.equal(s.grid[1][1].id,'pumpkin');assert.equal(s.grid[1][1].hp,1400);
 assert.equal(s.grid[1][1].platformHp,199);
 assert.equal(s.sun,500);assert.deepEqual(s.cooldowns,{});
 assert.equal(s.gloveCooldown.plant,10);assert.equal(s.glovePickup,null);
}
test('glove defaults to body recipe even when a verified shell recipe exists',()=>{
 const {s}=fixture('pea','garlic');
 const body=recipeFor('pea','garlic');assert.ok(body);
 assert.ok(gloveAction(s,2,2));
 const result=s.grid[2][2];assert.equal(result.id,body.id);
 assert.equal(result.cover,2345);assert.equal(result.platformHp,177);
 assert.equal(result.shellPlantId,undefined);
});
test('Shift glove fuses garlic shell without consuming target body or its pot',()=>{
 const {s,p}=fixture('pea','garlic');
 assert.ok(gloveAction(s,2,2,{forceFusion:true}));verify(s,p);
 assert.equal(p.shellPlantId,GARLIC);assert.equal(p.cover,4000);
 assert.equal(p.platformHp,177);assert.ok(s.solved.has(GARLIC));
 const q=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s))));
 assert.equal(q.grid[2][2].shellPlantId,GARLIC);
 assert.equal(q.grid[2][2].platformHp,177);
});
test('glove falls back to verified shell when the body has no recipe',()=>{
 const body=SEEDS.find(x=>!x.platform&&!x.pumpkin&&!recipeFor(x.id,'garlic'));
 assert.ok(body);
 const {s,p}=fixture(body.id,'garlic');
 assert.ok(gloveAction(s,2,2));verify(s,p);
 assert.equal(p.shellPlantId,GARLIC);
});
test('Alt glove fuses nut pot and preserves the damaged pumpkin shell',()=>{
 const {s,p}=fixture('pea','wall');
 assert.ok(gloveAction(s,2,2,{forcePotFusion:true}));verify(s,p);
 assert.equal(p.platformPlantId,POT);assert.equal(p.platformHp,300);
 assert.equal(p.cover,2345);assert.ok(s.solved.has(POT));
});
test('empty pumpkin still accepts a moved body before a shell recipe',()=>{
 const s=newGame();s.grid[2][2]=createPlant('pumpkin');
 s.grid[2][2].hp=2300;s.grid[1][1]=createPlant('garlic');
 setTool(s,'glove');assert.ok(gloveAction(s,1,1));assert.ok(gloveAction(s,2,2));
 assert.equal(s.grid[2][2].id,'garlic');assert.equal(s.grid[2][2].cover,2300);
 assert.equal(s.grid[2][2].shellPlantId,undefined);
});
test('invalid glove drop leaves both layered plants, sun and cooldown unchanged',()=>{
 const material=SEEDS.find(x=>!x.platform&&!x.pumpkin&&x.id!=='garlic'&&x.id!=='wall'&&!recipeFor('pea',x.id));
 assert.ok(material);
 const {s,p,m}=fixture('pea',material.id);
 const a=JSON.stringify(p),b=JSON.stringify(m);
 assert.equal(gloveAction(s,2,2),false);
 assert.equal(JSON.stringify(p),a);assert.equal(JSON.stringify(m),b);
 assert.equal(s.grid[1][1],m);assert.equal(s.grid[2][2],p);
 assert.equal(s.sun,500);assert.equal(s.gloveCooldown.plant,0);
});
