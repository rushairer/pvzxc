import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,boardFor,spawn,tick,activatePlant,ZOMBIE_TYPES} from '../src/engine.js';
import {createPlant,getPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {WIND_EMPEROR,WIND_SUN,windDamage} from '../src/r2-6-wind-sun.js';
import {ICE_ELECTRIC,SHATTER,advanceR23,launchR23} from '../src/r2-3-combat.js';

const game=()=>{const s=newGame();s.spawnTimer=s.skyTimer=999;s.sun=1000;return s;};
test('R2-9: 400 conversation units are 8000 actual damage; migrate legacy giant attacks without resetting HP or saves',()=>{
 const s=game();spawn(s,2,'garg',1200);const z=s.zombies[0];
 assert.equal(ZOMBIE_TYPES.garg.attack,8000);assert.equal(z.attack,8000);assert.equal(z.period,1.6);
 z.hp=2345;
 for(const attack of [400,450,8000]){const snapshot=makeSnapshot(s);snapshot.state.zombies[0].attack=attack;
  const q=restoreSnapshot(snapshot).zombies[0];assert.equal(q.attack,8000);assert.equal(q.hp,2345);}
});
test('R2-9: real giant bite under complete Wind Emperor formation caps Sunwind at 100 and other plants at 800',()=>{
 const s=game(),B=boardFor(s);s.grid[2][3]=createPlant(WIND_EMPEROR);
 for(let r=1;r<=3;r++)for(let c=2;c<=4;c++)if(r!==2||c!==3)s.grid[r][c]=createPlant(WIND_SUN);
 const sunwind=s.grid[1][2],wall=s.grid[0][1]=createPlant('wall'),emperor=s.grid[2][3];
 assert.ok(activatePlant(s,2,3));
 assert.equal(windDamage(s,1,2,8000),100);
 assert.equal(windDamage(s,1,2,1000),20);
 assert.equal(windDamage(s,0,1,8000),800);
 assert.equal(windDamage(s,2,3,8000),0);
 for(const [r,c,p,damage] of [[1,2,sunwind,100],[0,1,wall,800],[2,3,emperor,0]]){
  const old=p.hp;spawn(s,r,'garg',B.x+(c+.5)*B.cw);s.zombies.at(-1).speed=0;
  tick(s,.05);assert.equal(p.hp,old-damage);
 }
});
test('R2-9: Shatter never grants cold slowdown, including all three split electric rounds; Ice Electric does',()=>{
 const B={x:0,y:0,w:1000,h:500,cw:100,ch:100,rows:5};
 const api={exact:(z,n)=>{z.hp-=Math.min(z.hp,n);},hit:(z,n)=>{z.hp-=n;},immune:()=>false,electric:()=>{},fx:()=>{}};
 const make=(id,x,extra={})=>({id,row:2,x,y:255,hp:10000,maxHp:10000,slow:0,frozen:0,r54Frost:0,...extra});
 const first=make(1,100),s={zombies:[first],bullets:[]};
 launchR23(s,{id:SHATTER},2,90,217);
 advanceR23(s,s.bullets[0],.05,B,api);
 assert.equal(first.hp,9900);assert.equal(first.slow,0);assert.equal(first.r54Frost,0);assert.equal(s.bullets.length,4);
 for(const [i,b] of s.bullets.slice(1).entries()){
  assert.equal(b.r23Kind,'electric');assert.equal(b.icon,'electric-pea');
  const next=make(i+2,b.x+b.speed*.05,{y:b.y+(b.vy||0)*.05+38});
  s.zombies=[first,next];advanceR23(s,b,.05,B,api);assert.equal(next.hp,9980);assert.equal(next.slow,0);assert.equal(next.r54Frost,0);
 }
 const cold=make(10,100),ice={zombies:[cold],bullets:[]};
 launchR23(ice,{id:ICE_ELECTRIC},2,90,217);advanceR23(ice,ice.bullets[0],.05,B,api);
 assert.equal(cold.hp,9980);assert.equal(cold.slow,10);assert.equal(cold.r54Frost,10);
 assert.ok(getPlant(SHATTER).desc.includes('不施加寒冰减速'));
});
