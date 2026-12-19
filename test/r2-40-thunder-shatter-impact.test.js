import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceR23} from '../src/r2-3-combat.js';
const B={x:184,y:188,h:540,rows:5,ch:108};
const target=(extra={})=>({id:1,row:0,x:220,y:250,hp:10000,maxHp:10000,slow:0,...extra});
function impact(z,immune=false){
 const b={x:200,y:z.y-38,row:z.row,speed:325,life:6,r23Kind:'thunder-shatter',hit:new Set(),through:true};
 const s={zombies:[z],bullets:[b]};
 const api={exact:(z,d)=>{z.hp=Math.max(0,z.hp-d);},immune:()=>immune,electric:()=>{},fx:()=>{}};
 assert.equal(advanceR23(s,b,.05,B,api),true);
 assert.equal(b.through,true);assert.ok(b.life>0);
}
test('ordinary and slowed hits alternate: 100 then 100 + half max HP, and clear slow',()=>{
 const z=target({armor:5000,armorMax:5000});
 impact(z);assert.equal(z.hp,9900);assert.equal(z.slow,10);assert.equal(z.r54Frost,10);
 impact(z);assert.equal(z.hp,4800);assert.equal(z.slow,0);assert.equal(z.r54Frost,0);
 impact(z);assert.equal(z.hp,4700);assert.equal(z.slow,10);
 impact(z);assert.equal(z.hp,0);assert.equal(z.slow,0);
});
test('fourth bullet is not a forced kill if the slow has expired between impacts',()=>{
 const z=target();
 for(let i=0;i<4;i++){z.slow=0;z.r54Frost=0;impact(z);}
 assert.equal(z.hp,9600);
});
test('already frozen target retains instant defeat; cold-immune targets retain immunity',()=>{
 const frozen=target({frozen:2});impact(frozen);assert.equal(frozen.hp,0);
 const immune=target();for(let i=0;i<4;i++)impact(immune,true);
 assert.equal(immune.hp,9600);assert.equal(immune.slow,0);
});
