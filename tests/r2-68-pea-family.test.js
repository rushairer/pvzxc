import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,plantHere,tick,spawn,BOARD} from '../src/engine.js';
import {SEEDS,RECIPES,getPlant,costFor,recipeFor,fusionKey} from '../src/model.js';
import {PEA_FAMILY_SEEDS,PEA_FAMILY_RECIPES,PEA_FAMILY_IDS,isPeaFamily} from '../src/r2-68-pea-family.js';
import {R2_68_ART_IDS,isR2_68Art,drawR2_68Plant,drawR2_68Round} from '../src/r2-68-pea-art.js';

const IDS=['fire-peashooter','sling-pea','sniper-pea','super-gatling'];
function deckGame(id){const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(id)];return s;}
function record(){let depth=0;const calls=[];const grad={addColorStop(...a){calls.push(['stop',...a]);}};
 const c=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(){return grad},createLinearGradient(){return grad}},{
  get(o,k){if(k in o)return o[k];return(...a)=>{for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));calls.push([k,...a]);};},set(o,k,v){o[k]=v;return true;}});
 return {c,calls,depth:()=>depth};}

test('R2-68 four pea plants are registered with official names and no fusion-version label',()=>{
 for(const id of IDS){assert.ok(getPlant(id),id);assert.ok(isPeaFamily(id),id);}
 assert.deepEqual(PEA_FAMILY_SEEDS.map(p=>p.id),['fire-peashooter','sling-pea','sniper-pea']);
 assert.deepEqual(PEA_FAMILY_RECIPES.map(p=>p.id),['super-gatling']);
 assert.equal(PEA_FAMILY_IDS.length,4);
 assert.equal(getPlant('fire-peashooter').name,'火焰豌豆射手');
 assert.equal(getPlant('sling-pea').name,'豌豆迫击炮');
 assert.equal(getPlant('sniper-pea').name,'狙击射手');
 assert.equal(getPlant('super-gatling').name,'超级机枪射手');
 // 狙击与大哥（超级机枪）不得标注「融合版」
 for(const id of ['sniper-pea','super-gatling']){
  const p=getPlant(id);assert.ok(!p.desc.includes('融合版'),id);assert.ok(!p.name.includes('融合版'),id);
 }
 // 超级机枪 = 狙击射手 + 豌豆射手，可解析
 assert.deepEqual(getPlant('super-gatling').inputs,['sniper-pea','pea']);
 assert.equal(recipeFor('sniper-pea','pea')?.id,'super-gatling');
 assert.equal(recipeFor('pea','sniper-pea')?.id,'super-gatling');
 assert.ok(costFor('super-gatling')>0);
 // 官方数值：火焰豌豆 40 伤害/1.5 秒；迫击炮 5 枚溅射；狙击 500 伤害/3 秒
 assert.equal(getPlant('fire-peashooter').damage,40);
 assert.equal(getPlant('fire-peashooter').interval,1.5);
 assert.equal(getPlant('sling-pea').shots,5);
 assert.equal(getPlant('sling-pea').splash.radius,.45);
 assert.equal(getPlant('sniper-pea').damage,500);
 assert.equal(getPlant('sniper-pea').interval,3);
});

test('R2-68 four plants have distinct dedicated vector art driven by real state',()=>{
 const render=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(render.includes("if(isR2_68Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_68Plant(c,p,time,prefersReducedMotion);c.restore();return;}"));
 assert.ok(render.includes('if(drawR2_68Round(c,p,s.t))continue;'));
 const signatures=new Set();
 for(const id of R2_68_ART_IDS){
  assert.ok(isR2_68Art(id),id);
  const p=create(id),before=structuredClone(p),a=record(),b=record();
  assert.equal(drawR2_68Plant(a.c,p,.4,false),true,id);
  assert.equal(drawR2_68Plant(b.c,p,.95,false),true,id);
  assert.equal(a.depth(),0,id);assert.equal(b.depth(),0,id);
  assert.deepEqual(p,before,id);
  assert.ok(a.calls.length>50,id);assert.notDeepEqual(a.calls,b.calls,id+' 应有独立动画');
  signatures.add(JSON.stringify(a.calls));
 }
 assert.equal(signatures.size,R2_68_ART_IDS.length);
 assert.equal(drawR2_68Plant(record().c,{id:'pea'}),false);
 assert.equal(isR2_68Art('pea'),false);
});
function create(id){const p={id,age:0,attackFx:0,hp:300,maxHp:300};return p;}

test('R2-68 sniper targets any lane across the field with 500 homing anti-air damage',()=>{
 const s=deckGame('sniper-pea');
 assert.ok(plantHere(s,2,0,'sniper-pea'));
 spawn(s,0,'zomboni',1000);s.zombies[0].speed=0; // 不同行且高血量
 let seen=null;
 for(let i=0;i<70&&!seen;i++){tick(s,.05);seen=s.bullets[0]||null;}
 assert.ok(seen,'狙击弹应发射');
 assert.equal(seen.icon,'sniper-pea');
 assert.equal(seen.sniper,true);
 assert.equal(seen.homing,true);
 assert.equal(seen.antiAir,true);
 assert.equal(seen.damage,500);
});

test('R2-68 super gatling fires six 20-damage peas per volley',()=>{
 const s=deckGame('super-gatling');
 assert.ok(plantHere(s,2,0,'super-gatling'));
 spawn(s,2,'zomboni',1000);s.zombies[0].speed=0;
 let max=0;for(let i=0;i<40;i++){tick(s,.05);max=Math.max(max,s.bullets.length);}
 assert.equal(max,6);
 assert.equal(s.bullets[0].damage,20);
});

test('R2-68 brother ultimate refills toughness on the 3% roll',()=>{
 const s=deckGame('super-gatling');
 assert.ok(plantHere(s,2,0,'super-gatling'));
 spawn(s,2,'zomboni',1000);s.zombies[0].speed=0;
 const p=s.grid[2][0];p.hp=50;p.fireTimer=0;
 // 固定随机数使 3% 开大概率必中，走真实触发路径验证回满韧性。
 const origRandom=Math.random;Math.random=()=>0;
 try{tick(s,.05);}finally{Math.random=origRandom;}
 assert.equal(p.hp,p.maxHp,'大招回满韧性');
 assert.ok(p.brotherUltimateTimer>0);
});

test('R2-68 brother ultimate pours five pea variants, each actually flying at its own angle',()=>{
 const s=deckGame('super-gatling');
 assert.ok(plantHere(s,2,0,'super-gatling'));
 spawn(s,2,'zomboni',1000);s.zombies[0].speed=0;
 const p=s.grid[2][0];p.brotherUltimateTimer=1;p.brotherUltimateShotTimer=0;
 // 先倾泻一批，再追踪这批子弹的实际 y 位移，确认方向真正生效（不是只有 vy 字段）。
 tick(s,.05);
 const batch=s.bullets.slice(0,6).map(b=>({ref:b,y0:b.y,vy:b.vy}));
 const kinds=new Map();
 for(const x of batch){const b=x.ref;
  const kind=b.poison?'蒜毒':b.charmOnKill?'魅惑':b.charmChance?'魅惑':b.freezeHit?'冰':b.firePeaShot?'火':'普通';
  kinds.set(kind,(kinds.get(kind)||0)+1);
  assert.equal(b.r68Directed,true,'须标记斜飞');
 }
 for(let n=0;n<3;n++)tick(s,.02);
 for(const x of batch){
  const dy=x.ref.y-x.y0;
  if(Math.abs(x.vy)>2)assert.ok(Math.sign(dy)===Math.sign(x.vy),'子弹位移方向应与 vy 一致');
 }
 // 再持续倾泻覆盖全部 5 种属性
 for(let n=0;n<8;n++)tick(s,.05);
 const all=new Map();
 for(const b of s.bullets){const kind=b.poison?'蒜毒':b.charmOnKill?'魅惑':b.charmChance?'魅惑':b.freezeHit?'冰':b.firePeaShot?'火':'普通';all.set(kind,(all.get(kind)||0)+1);}
 for(const kind of ['普通','火','冰','蒜毒','魅惑'])assert.ok(all.get(kind)>0,'缺少子弹 '+kind);
 assert.ok(new Set(s.bullets.map(b=>b.vy.toFixed(3))).size>1,'每发方向应散乱不同');
});

function hypnoHit(hp,maxHp){
 const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;
 spawn(s,2,'normal',1400);const z=s.zombies[0];
 z.speed=0;z.hp=hp;z.maxHp=maxHp;z.armor=0;
 s.bullets.push({x:z.x-1,y:z.y-24,row:2,damage:20,life:1,speed:0,icon:'hypno-pea',artPlantId:'hypno-pea',charmOnKill:true,hit:new Set(),torchCells:new Set()});
 tick(s,.01);
 return z;
}

test('R2-68 hypno pea charms only after a lethal hit and revives at half health',()=>{
 const lethal=hypnoHit(20,200);
 assert.equal(lethal.hp,100);
 assert.equal(lethal.charmed,true);
 assert.equal(lethal.dead,false);
 const nonLethal=hypnoHit(1500,1500);
 assert.equal(nonLethal.hp,1480);
 assert.equal(nonLethal.charmed,false);
 assert.equal(nonLethal.dead,false);
});

test('R2-68 thunder shatter brother ultimate stays unchanged: thunder-shatter bullets only',()=>{
 const s=deckGame('thunder-god-shatter');
 assert.ok(plantHere(s,2,0,'thunder-god-shatter'));
 spawn(s,2,'zomboni',1000);s.zombies[0].speed=0;
 const p=s.grid[2][0];p.brotherUltimateTimer=1;p.brotherUltimateShotTimer=0;
 tick(s,.05);
 assert.ok(s.bullets.length>=3);
 for(const b of s.bullets){
  assert.equal(b.icon,'thunder-god-shatter');
  assert.equal(b.r23Kind,'thunder-shatter');
 }
});

function torchField(){const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;assert.ok(plantHere(s,2,2,'torch'));return s;}
function shot(s,props){s.bullets.push({x:BOARD.x+1.5*BOARD.cw,y:BOARD.y+2.5*BOARD.ch,row:2,
 originX:BOARD.x+1.5*BOARD.cw,life:6,speed:325,damage:20,icon:'pea',hit:new Set(),torchCells:new Set(),...props});
 return s.bullets.at(-1);}
function pass(b){const s=torchField();const bullet=shot(s,{});Object.assign(bullet,b);for(let i=0;i<30;i++)tick(s,.02);return bullet;}

test('R2-68 torch follows official rules: ice melts, fire not re-lit, plain ignites, poison/electric ignore',()=>{
 const normal=pass({icon:'pea',damage:20});
 assert.equal(normal.icon,'fire-pea');assert.equal(normal.damage,40);
 const ice=pass({icon:'ice-pea',damage:20,freezeHit:10});
 assert.equal(ice.icon,'pea');assert.equal(ice.freezeHit,0);
 const fire=pass({icon:'fire-pea',damage:40,firePeaShot:true,burn:3});
 assert.equal(fire.icon,'fire-pea');assert.equal(fire.damage,40);
 const poison=pass({icon:'pea',damage:20,poison:5,noIgnite:true,artPlantId:'goo-pea'});
 assert.equal(poison.icon,'pea');assert.equal(poison.damage,20);
 const electric=pass({icon:'electric-pea',damage:20,pierce:true,artPlantId:'electric-pea'});
 assert.equal(electric.icon,'electric-pea');assert.equal(electric.damage,20);
});

test('R2-68 fire pea clears freeze and slow on impact',()=>{
 const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;
 spawn(s,2,'normal',1400);const z=s.zombies[0];z.speed=0;
 z.slow=10;z.frost=10;z.frozen=5;z.r54Frost=5;
 s.bullets.push({x:z.x-1,y:z.y-24,row:2,damage:40,life:1,speed:0,icon:'fire-pea',firePeaShot:true,burn:3,hit:new Set(),torchCells:new Set()});
 tick(s,.01);
 assert.equal(z.slow,0);assert.equal(z.frost,0);assert.equal(z.frozen,0);assert.equal(z.r54Frost,0);
});
