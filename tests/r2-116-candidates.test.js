import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeFor,SEEDS} from '../src/model.js';
import {newGame,plantHere,spawn,tick,BOARD,activatePlant,dropGlove} from '../src/engine.js';
import {drawR2_116Plant} from '../src/r2-116-art.js';
import {GOLD_BALL_PITCHER,MAGNET_CHARM_SHROOM,SUPER_GATLING_SCAREDY,BLOOD_NUT,GARDENER_FLOWER,HYPNO_MAGNET,goldBallSplashDamage,scaredyGatlingMode,creditBloodLoss,gardenStore,gardenPool} from '../src/r2-116-candidates.js';

test('five R2-116 candidate plants and the magnetic charm precursor are registered',()=>{
 for(const id of [GOLD_BALL_PITCHER,MAGNET_CHARM_SHROOM,SUPER_GATLING_SCAREDY,BLOOD_NUT,GARDENER_FLOWER,HYPNO_MAGNET])assert.ok(getPlant(id),id);
 assert.ok(SEEDS.some(p=>p.id===GARDENER_FLOWER));
 assert.equal(recipeFor('gold-shield','melon')?.id,GOLD_BALL_PITCHER);
 assert.equal(recipeFor('hypno-magnet','hypno-emperor')?.id,MAGNET_CHARM_SHROOM);
 assert.equal(recipeFor('super-gatling','scaredy')?.id,SUPER_GATLING_SCAREDY);
 assert.equal(recipeFor('gold-shield','wall')?.id,BLOOD_NUT);
 assert.equal(getPlant(GOLD_BALL_PITCHER).hp,5000);
 assert.equal(getPlant(GOLD_BALL_PITCHER).damage,10);
 assert.equal(getPlant(MAGNET_CHARM_SHROOM).magnet.interval,3);
 assert.equal(getPlant(SUPER_GATLING_SCAREDY).scaredyGatling,true);
 assert.equal(getPlant(BLOOD_NUT).hp,1000);
 assert.equal(getPlant(GARDENER_FLOWER).cost,200);
});

test('gold ball splash counts only secondary zombies and doubles exponentially',()=>{
 assert.equal(goldBallSplashDamage(0),10);
 assert.equal(goldBallSplashDamage(1),20);
 assert.equal(goldBallSplashDamage(2),40);
 assert.equal(goldBallSplashDamage(10),10240);
 assert.equal(goldBallSplashDamage(100),10*Math.pow(2,100));
});

test('scaredy gatling distance bands match the four specified states',()=>{
 assert.equal(scaredyGatlingMode(400,100),'far');
 assert.equal(scaredyGatlingMode(300,100),'mid');
 assert.equal(scaredyGatlingMode(150,100),'close');
 assert.equal(scaredyGatlingMode(40,100),'ultimate');
});

test('blood nut converts all other-plant losses at ten percent without an HP cap',()=>{
 const nut=createPlant(BLOOD_NUT),wall=createPlant('wall'),s={grid:[[nut,wall]]};
 assert.equal(creditBloodLoss(s,wall,10000),1000);
 assert.equal(nut.hp,2000);
 assert.equal(nut.maxHp,2000);
 assert.equal(creditBloodLoss(s,nut,10000),0);
});

test('gardener storage is unlimited and preserves explicit plant HP metadata',()=>{
 const p=createPlant(GARDENER_FLOWER);
 for(let i=0;i<1200;i++)gardenStore(p,{id:'wall',hp:4000,maxHp:4000,generated:false});
 assert.equal(p.gardenStorage.length,1200);
 assert.deepEqual(p.gardenStorage[0],{id:'wall',hp:4000,maxHp:4000,generated:false});
 assert.equal(p.gardenMode,'internal');
 assert.equal(p.gardenTimer,10);
});

test('garden random pool can draw from the registered full seed and fusion catalog',()=>{
 const pool=gardenPool({mode:'endless',decks:[]},getPlant,()=>true,[...SEEDS,getPlant(GOLD_BALL_PITCHER),getPlant(MAGNET_CHARM_SHROOM)]);
 assert.ok(pool.includes(GOLD_BALL_PITCHER));
 assert.ok(pool.includes(MAGNET_CHARM_SHROOM));
 assert.ok(!pool.includes(GARDENER_FLOWER));
});

function scaredyGame(){
 const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(SUPER_GATLING_SCAREDY)];
 assert.equal(plantHere(s,2,2,SUPER_GATLING_SCAREDY),true);
 const p=s.grid[2][2],x=BOARD.x+(2.5)*BOARD.cw,y=BOARD.y+(2.55)*BOARD.ch;
 return {s,p,x,y};
}
test('super-gatling scaredy close trigger launches the real five-second three-pea ultimate',()=>{
 const {s,p,x}=scaredyGame();p.hp=100;
 spawn(s,2,'normal',x+20);const z=s.zombies[0];z.speed=0;
 tick(s,.01);
 assert.equal(p.hp,p.maxHp,'ultimate activation restores full plant HP');
 assert.ok(p.brotherUltimateTimer>4.9&&p.brotherUltimateTimer<=5);
 assert.equal(s.bullets.length,3,'three shots in the first volley');
 assert.ok(s.bullets.every(b=>b.icon==='pea'&&b.damage===20&&b.artPlantId===SUPER_GATLING_SCAREDY),'ultimate ammunition must be ordinary peas only');
 tick(s,.05);
 assert.equal(s.bullets.length,6,'a second three-pea volley follows after 0.04 seconds');
 assert.ok(p.brotherUltimateTimer<5&&p.brotherUltimateTimer>4.8,'ultimate timer counts down instead of being reset every frame');
});
test('super-gatling scaredy ultimate continues its full duration after the close trigger moves away',()=>{
 const {s,p,x}=scaredyGame();spawn(s,2,'normal',x+20);const z=s.zombies[0];z.speed=0;
 tick(s,.01);assert.ok(p.brotherUltimateTimer>4.9);
 z.x=x+BOARD.cw*8;
 tick(s,.1);
 assert.ok(p.brotherUltimateTimer>4.7,'five-second ultimate does not cancel when the trigger target moves away');
 assert.ok(s.bullets.every(b=>b.icon==='pea'&&b.damage===20));
});

test('gardener click opens and closes its special slot without changing internal/external mode',()=>{
 const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(GARDENER_FLOWER)];
 assert.equal(plantHere(s,2,2,GARDENER_FLOWER),true);
 const p=s.grid[2][2];assert.equal(p.gardenMode,'internal');assert.equal(p.gardenPanelOpen,false);
 assert.equal(activatePlant(s,2,2),true);assert.equal(p.gardenPanelOpen,true);assert.equal(p.gardenMode,'internal');
 assert.equal(activatePlant(s,2,2),true);assert.equal(p.gardenPanelOpen,false);assert.equal(p.gardenMode,'internal');
});

test('glove extracts the selected gardener special-slot card and preserves its HP',()=>{
 const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(GARDENER_FLOWER)];s.gloveMode='plant';
 assert.equal(plantHere(s,2,2,GARDENER_FLOWER),true);
 const p=s.grid[2][2];p.gardenStorage=[{id:'wall',hp:137,maxHp:400,generated:false},{id:'melon',hp:211,maxHp:300,generated:true}];
 const pickup={kind:'plant',row:2,col:2,entity:p,collective:false,gardenIndex:1};
 assert.equal(dropGlove(s,pickup,2,3),true);
 assert.equal(s.grid[2][3].id,'melon');assert.equal(s.grid[2][3].hp,211);assert.equal(s.grid[2][3].maxHp,300);
 assert.equal(p.gardenStorage.length,1);assert.equal(p.gardenStorage[0].id,'wall');
 assert.equal(s.grid[2][2],p,'the gardener remains on the board');
});

test('gardener body displays the special slot, card names and mode controls when opened',()=>{
 const calls=[],ctx=new Proxy({save(){},restore(){},translate(){},ellipse(){},beginPath(){},fill(){},stroke(){},arc(){},moveTo(){},lineTo(){},fillRect(){},strokeRect(){},fillText(v){calls.push(String(v));}},{
  get(o,k){return k in o?o[k]:(...args)=>{};},set(o,k,v){o[k]=v;return true;}
 });
 const p=createPlant(GARDENER_FLOWER);p.gardenPanelOpen=true;p.gardenStorage=[{id:'wall',hp:200,maxHp:400,generated:false}];
 drawR2_116Plant(ctx,p,0,true);
 assert.ok(calls.some(x=>x.includes('体内特殊卡槽')));
 assert.ok(calls.some(x=>x.includes('模式：内部')));
 assert.ok(calls.some(x=>x.includes('坚果')));
});
