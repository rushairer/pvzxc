import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeFor,SEEDS,costFor} from '../src/model.js';
import {newGame,plantHere,spawn,tick,BOARD,activatePlant,dropGlove,canPlantHere} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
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
 const p=s.grid[2][2]=createPlant(SUPER_GATLING_SCAREDY),x=BOARD.x+(2.5)*BOARD.cw,y=BOARD.y+(2.55)*BOARD.ch;
 return {s,p,x,y};
}
test('super-gatling scaredy close trigger launches the real five-second three-pea ultimate',()=>{
 const {s,p,x}=scaredyGame();p.hp=100;
 spawn(s,2,'normal',x+20);const z=s.zombies[0];z.speed=0;
 tick(s,.01);
 assert.ok(p.hp>100,'ultimate activation restores full plant HP before the nearby zombie bite is resolved');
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
 const p=s.grid[2][2]=createPlant(GARDENER_FLOWER);assert.equal(p.gardenMode,'internal');assert.equal(p.gardenPanelOpen,false);
 assert.equal(activatePlant(s,2,2),true);assert.equal(p.gardenPanelOpen,true);assert.equal(p.gardenMode,'internal');
 assert.equal(activatePlant(s,2,2),true);assert.equal(p.gardenPanelOpen,false);assert.equal(p.gardenMode,'internal');
});

test('glove extracts the selected gardener special-slot card and preserves its HP',()=>{
 const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(GARDENER_FLOWER)];s.gloveMode='plant';s.tool='glove';
 const p=s.grid[2][2]=createPlant(GARDENER_FLOWER);p.gardenStorage=[{id:'wall',hp:137,maxHp:400,generated:false},{id:'melon',hp:211,maxHp:300,generated:false}];
 const pickup={kind:'plant',row:2,col:2,entity:p,collective:false,gardenIndex:1};
 assert.equal(dropGlove(s,pickup,2,3),true);
 assert.equal(s.grid[2][3].id,'melon');assert.equal(s.grid[2][3].hp,211);assert.equal(s.grid[2][3].maxHp,300);
 assert.equal(p.gardenStorage.length,1);assert.equal(p.gardenStorage[0].id,'wall');
 assert.equal(s.grid[2][2],p,'the gardener remains on the board');
});

function gardenGame(mode='internal'){
 const s=newGame();s.spawnTimer=s.skyTimer=1e9;s.sun=1000;
 const p=s.grid[2][2]=createPlant(GARDENER_FLOWER);p.gardenMode=mode;
 p.gardenStorage=[{id:'wall',hp:137,maxHp:4000,generated:false}];p.gardenTimer=.01;
 return {s,p};
}
test('internal mode spends sun, generates a prepaid card, uses the stored type, never mutates the stock',()=>{
 const {s,p}=gardenGame(),before=structuredClone(p.gardenStorage),sun=s.sun;
 tick(s,.05);
 assert.equal(s.sun,sun-costFor('wall'));assert.deepEqual(s.gardenCards,{wall:1});assert.deepEqual(p.gardenStorage,before);
 assert.equal(s.grid[2][3],null);
 const paid=s.sun;s.sun=0;
 assert.equal(canPlantHere(s,2,3,'wall',{gardenCard:true}),true);assert.deepEqual(s.gardenCards,{wall:1});
 assert.equal(plantHere(s,2,3,'wall',{gardenCard:true}),true);
 assert.equal(s.sun,0);assert.equal(s.grid[2][3].hp,getPlant('wall').hp);assert.equal(s.grid[2][3].maxHp,getPlant('wall').hp);
 assert.equal(plantHere(s,2,4,'wall',{gardenCard:true}),false);
 assert.deepEqual(p.gardenStorage,before);assert.ok(paid<sun);
});
test('external mode pays and creates a full-health new plant without using up or copying an injured inventory plant',()=>{
 const {s,p}=gardenGame('external'),before=structuredClone(p.gardenStorage);
 tick(s,.05);
 assert.equal(s.sun,1000-costFor('wall'));assert.equal(s.grid[2][3].hp,getPlant('wall').hp);
 assert.equal(s.grid[2][3].maxHp,getPlant('wall').hp);assert.deepEqual(p.gardenStorage,before);assert.deepEqual(s.gardenCards,{});
 p.gardenTimer=.01;tick(s,.05);assert.equal(s.grid[2][4].id,'wall');
 for(let c=3;c<9;c++)s.grid[2][c]=createPlant('wall');
 p.gardenTimer=.01;tick(s,.05);assert.equal(s.grid[2][1].id,'wall');
 s.grid[2][0]=createPlant('wall');p.gardenTimer=.01;tick(s,.05);
 assert.equal(p.gardenMode,'internal');assert.deepEqual(s.gardenCards,{wall:1});
});
test('both gardener modes refuse generation if sunlight is insufficient including negative sun',()=>{
 for(const mode of ['internal','external']){
  const {s,p}=gardenGame(mode);s.sun=costFor('wall')-1;tick(s,.05);
  assert.equal(s.sun,costFor('wall')-1);assert.deepEqual(s.gardenCards,{});assert.equal(s.grid[2][3],null);assert.equal(p.gardenStorage.length,1);
 }
});
test('direct planting and glove storage charge planting cost, exact glove extraction survives without generating or consuming cards',()=>{
 for(const mode of ['internal','external']){
  const {s,p}=gardenGame(mode);s.decks=[getPlant('pea')];const before=s.sun;
  assert.ok(plantHere(s,2,2,'pea'));assert.equal(s.sun,before-costFor('pea'));assert.equal(p.gardenStorage[1].hp,getPlant('pea').hp);
  const old=s.grid[2][0]=createPlant('wall');old.hp=213;old.maxHp=5000;s.tool='glove';
  assert.ok(dropGlove(s,{kind:'plant',row:2,col:0,entity:old},2,2));assert.equal(s.grid[2][0],null);
  assert.equal(s.sun,before-costFor('pea')-costFor('wall'));assert.deepEqual(p.gardenStorage[2],{id:'wall',hp:213,maxHp:5000,generated:false});
  s.gloveCooldown.plant=0;const sun=s.sun;assert.ok(dropGlove(s,{kind:'plant',row:2,col:2,entity:p,gardenIndex:2},2,0));
  assert.equal(s.grid[2][0].hp,213);assert.equal(s.grid[2][0].maxHp,5000);assert.equal(s.sun,sun);
  s.gloveCooldown.plant=0;assert.ok(dropGlove(s,{kind:'plant',row:2,col:2,entity:p},2,1));
  assert.equal(s.grid[2][1],p,'moving the gardener must not extract its contents');assert.equal(p.gardenStorage.length,2);
 }
});
test('double click switches modes without toggling the body special slot',()=>{
 const {s,p}=gardenGame();
 assert.ok(activatePlant(s,2,2,{doubleClick:true}));assert.equal(p.gardenMode,'external');assert.equal(p.gardenPanelOpen,false);
 activatePlant(s,2,2);activatePlant(s,2,2,{doubleClick:true});assert.equal(p.gardenPanelOpen,true);assert.equal(p.gardenMode,'internal');
});
test('garden cards, exact stock health, and mode persist in saves; legacy generated entries migrate to cards',()=>{
 const {s,p}=gardenGame('external');s.gardenCards={pea:2};p.gardenStorage.push({id:'melon',generated:true});
 const r=restoreSnapshot(makeSnapshot(s));assert.deepEqual(r.gardenCards,{pea:2,melon:1});assert.equal(r.grid[2][2].gardenStorage.length,1);
 assert.deepEqual(r.grid[2][2].gardenStorage[0],p.gardenStorage[0]);assert.equal(r.grid[2][2].gardenMode,'external');
});

test('internal gardener generated cards plant normally and fuse at the target cell immediately',()=>{
 const s=newGame();s.spawnTimer=s.skyTimer=1e9;s.sun=0;
 s.grid[2][2]=createPlant('pea');s.gardenCards={'split-pea':1};
 const before=s.grid[2][2];
 assert.equal(canPlantHere(s,2,2,'split-pea',{gardenCard:true}),true,'fusion target preview uses the normal recipe resolver');
 assert.equal(s.gardenCards['split-pea'],1,'preview must not consume the card');
 assert.equal(s.grid[2][2],before,'preview must not mutate the existing plant');
 assert.equal(plantHere(s,2,2,'split-pea',{gardenCard:true}),true);
 assert.equal(s.grid[2][2].id,'gatling-pea','fusion happens as part of planting, not after planting');
 assert.equal(s.gardenCards['split-pea'],undefined,'successful fusion consumes exactly one generated card');
 assert.equal(s.sun,0,'the generation cost is not charged a second time');
 assert.ok(s.solved.has('gatling-pea'));
});
test('internal gardener card can still plant on empty ground and remains available after an invalid fusion target',()=>{
 const s=newGame();s.spawnTimer=s.skyTimer=1e9;s.sun=0;
 s.grid[2][2]=createPlant('sunflower');s.gardenCards={'split-pea':1};
 assert.equal(plantHere(s,2,2,'split-pea',{gardenCard:true}),false,'invalid recipe must not replace the existing plant');
 assert.equal(s.gardenCards['split-pea'],1,'failed planting keeps the generated card');
 assert.equal(plantHere(s,2,3,'split-pea',{gardenCard:true}),true,'empty ground remains a valid planting target');
 assert.equal(s.grid[2][3].id,'split-pea');
 assert.equal(s.gardenCards['split-pea'],undefined);
 assert.equal(s.sun,0);
});
