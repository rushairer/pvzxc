import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,plantHere,tick,spawn,BOARD} from '../src/engine.js';
import {SEEDS,RECIPES,getPlant,createPlant,costFor,recipeFor,fusionKey} from '../src/model.js';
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
 // 狙击与超级机枪射手不得标注「融合版」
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
 // Test the ordinary volley separately from the intentionally random 3% ultimate.
 let max=0;const original=Math.random;Math.random=()=>.9;
 try{for(let i=0;i<40;i++){tick(s,.05);max=Math.max(max,s.bullets.length);}}finally{Math.random=original;}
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

function torchField(id='torch'){const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;
 if(!plantHere(s,2,2,id))s.grid[2][2]=createPlant(id);assert.equal(s.grid[2][2].id,id);return s;}
function shot(s,props){s.bullets.push({x:BOARD.x+1.5*BOARD.cw,y:BOARD.y+2.5*BOARD.ch,row:2,
 originX:BOARD.x+1.5*BOARD.cw,life:6,speed:325,damage:20,icon:'pea',hit:new Set(),torchCells:new Set(),...props});
 return s.bullets.at(-1);}
function field(b,id='torch'){const s=torchField(id);const bullet=shot(s,{});Object.assign(bullet,b);
 for(let i=0;i<30;i++)tick(s,.02);return {s,bullet};}
function pass(b,id='torch'){return field(b,id).bullet;}
const signature=b=>[b.icon,b.damage,b.torchLevel||0,b.freezeHit||0,b.poison||0,b.charmOnKill?1:0,b.kelpHit?1:0,b.emberHit?1:0].join('/');

test('R2-70 official torch rules: ice melts, fire not re-lit, plain and poison ignite, electric stays unlit',()=>{
 const normal=pass({icon:'pea',damage:20});
 assert.equal(normal.icon,'fire-pea');assert.equal(normal.damage,40);assert.equal(normal.torchLevel,1);
 const ice=pass({icon:'ice-pea',damage:20,freezeHit:10});
 assert.equal(ice.icon,'pea');assert.equal(ice.freezeHit,0);
 const fire=pass({icon:'fire-pea',damage:40,firePeaShot:true,burn:3});
 assert.equal(fire.icon,'fire-pea');assert.equal(fire.damage,40);
 const poison=pass({icon:'pea',damage:20,poison:5,noIgnite:true,artPlantId:'goo-pea'});
 assert.equal(poison.icon,'fire-pea');assert.equal(poison.damage,40);assert.equal(poison.poison,5);
 const electric=pass({icon:'electric-pea',damage:20,pierce:true,artPlantId:'electric-pea'});
 assert.equal(electric.icon,'electric-pea');assert.equal(electric.damage,20);
});

test('R2-70 one pea through different stumps gains different conversions',()=>{
 const stumps=['torch','blaze-torch','super-torch','polar-torch','three-torch','ember-torch','garlic-torch','hypno-torch','cherry-torch','torch-kelp'];
 const results=new Map(stumps.map(id=>[id,field({icon:'pea',damage:20},id)]));
 const torch=results.get('torch').bullet,blaze=results.get('blaze-torch').bullet,superTorch=results.get('super-torch').bullet;
 assert.equal(torch.icon,'fire-pea');assert.equal(torch.damage,40);assert.equal(torch.torchLevel,1);
 assert.equal(blaze.icon,'orange-fire-pea');assert.equal(blaze.damage,50);assert.equal(blaze.torchLevel,2);
 assert.equal(superTorch.icon,'red-fire-pea');assert.equal(superTorch.damage,65);assert.equal(superTorch.torchLevel,3);
 const polar=results.get('polar-torch').bullet;
 assert.equal(polar.icon,'ice-pea');assert.equal(polar.damage,20);assert.equal(polar.freezeHit,10);
 const three=results.get('three-torch');
 assert.equal(three.bullet.icon,'fire-three-pea');assert.equal(three.bullet.damage,40);
 assert.deepEqual(three.s.bullets.filter(b=>b.icon==='fire-three-pea').map(b=>b.row).sort(),[1,2,3]);
 const ember=results.get('ember-torch').bullet;
 assert.equal(ember.icon,'purple-fire-pea');assert.equal(ember.damage,60);assert.equal(ember.emberHit,true);assert.equal(ember.splash.damage,20);
 const garlic=results.get('garlic-torch').bullet;
 assert.equal(garlic.icon,'poison-fire-pea');assert.equal(garlic.damage,40);assert.equal(garlic.poison,5);
 assert.equal(results.get('hypno-torch').bullet.charmOnKill,true);
 assert.equal(results.get('cherry-torch').bullet.damage,55);
 const kelp=results.get('torch-kelp').bullet;
 assert.equal(kelp.kelpHit,true);assert.equal(kelp.kelpSplash,true);
 assert.ok(new Set([...results.values()].map(({bullet})=>signature(bullet))).size>=8,'不同树桩应产生不同过火效果');
});

test('R2-70 one stump converts different bullets into different results',()=>{
 const bullets={
  pea:{icon:'pea',damage:20},ice:{icon:'ice-pea',damage:20,freezeHit:10},
  fire:{icon:'fire-pea',damage:40,firePeaShot:true},
  poison:{icon:'pea',damage:20,poison:5,noIgnite:true,artPlantId:'goo-pea'},
  electric:{icon:'electric-pea',damage:20,pierce:true,artPlantId:'electric-pea'},
  charm:{icon:'hypno-pea',damage:20,charmOnKill:true},
  cherry:{icon:'cherry-pea',damage:20}
 };
 const out=Object.fromEntries(Object.entries(bullets).map(([k,v])=>[k,pass(v,'blaze-torch')]));
 assert.equal(out.pea.icon,'orange-fire-pea');assert.equal(out.pea.damage,50);
 assert.equal(out.ice.icon,'pea');assert.equal(out.ice.freezeHit,0);
 assert.equal(out.fire.icon,'orange-fire-pea');assert.equal(out.fire.damage,70);
 assert.equal(out.poison.poison,5);assert.equal(out.poison.damage,50);
 assert.equal(out.electric.icon,'electric-fire-pea');assert.equal(out.electric.damage,50);
 assert.equal(out.charm.charmOnKill,true);assert.equal(out.charm.damage,50);
 assert.equal(out.cherry.icon,'fire-cherry-pea');assert.equal(out.cherry.damage,120);
 assert.equal(new Set(Object.values(out).map(signature)).size,7,'同一树桩对不同子弹效果应各不相同');
 // 同一颗电能豌豆换树桩也会变：普通火炬不可点燃，火爆树桩点燃，极寒树桩冻结。
 assert.equal(pass(bullets.electric,'torch').icon,'electric-pea');
 assert.equal(pass(bullets.electric,'polar-torch').icon,'ice-pea');
 assert.equal(pass(bullets.electric,'garlic-torch').poison,5);
 // 同一颗蒜毒豌豆换树桩结果也不同。
 assert.equal(pass(bullets.poison,'polar-torch').icon,'ice-pea');
 assert.equal(pass(bullets.poison,'garlic-torch').icon,'poison-fire-pea');
 assert.equal(pass(bullets.poison,'super-torch').torchLevel,3);
});

test('R2-70 polar stump extinguishes ignited shots and deep-freezes ice peas',()=>{
 const lit=pass({icon:'fire-pea',damage:40,torchLevel:1,torchDamage:20,firePeaShot:true,
  splash:{damage:10,radius:.6},torchSplash:true},'polar-torch');
 assert.equal(lit.icon,'pea');assert.equal(lit.damage,20);assert.equal(lit.torchLevel,0);assert.equal(lit.splash,undefined);
 const ice=pass({icon:'ice-pea',damage:20,freezeHit:10},'polar-torch');
 assert.equal(ice.icon,'deep-ice-pea');assert.equal(ice.damage,40);assert.equal(ice.freezeHit,20);assert.equal(ice.polarPea,true);
});

test('R2-70 three torch cannot melt ice peas and charm peas still charm only after a lethal hit',()=>{
 const ice=pass({icon:'ice-pea',damage:20,freezeHit:10},'three-torch');
 assert.equal(ice.icon,'ice-pea');assert.equal(ice.freezeHit,10);
 const charm=pass({icon:'hypno-pea',damage:20,charmOnKill:true},'torch');
 assert.equal(charm.charmOnKill,true);
});

test('R2-70 three and five lane shooters fire pea bullets with the full torch matrix',()=>{
 const three={icon:'threepeater',damage:20,artPlantId:'threepeater'};
 const five={icon:'fivepeater',damage:20,artPlantId:'fivepeater'};
 // 官方「豌豆子弹」：三线/五线只是多行弹道，仍按普通豌豆点燃。
 for(const props of [three,five]){
  const b=pass(props);assert.equal(b.icon,'fire-pea');assert.equal(b.damage,40);assert.equal(b.torchLevel,1);
 }
 // 焦黑三线射手自带「伤害×2」层，40 伤害豌豆过普通火炬为 60。
 assert.equal(pass({icon:'charred-three',damage:40,artPlantId:'charred-three'}).damage,60);
 assert.equal(pass(three,'blaze-torch').icon,'orange-fire-pea');
 assert.equal(pass(three,'super-torch').icon,'red-fire-pea');
 const polar=pass(three,'polar-torch');assert.equal(polar.icon,'ice-pea');assert.equal(polar.freezeHit,10);
 const split=field(three,'three-torch');
 assert.equal(split.bullet.icon,'fire-three-pea');assert.equal(split.bullet.damage,40);
 assert.deepEqual(split.s.bullets.filter(b=>b.icon==='fire-three-pea').map(b=>b.row).sort(),[1,2,3]);
 // 属性变体仍按各自弹种：寒冰三线、樱桃三线、三线水草弹。
 assert.equal(pass({icon:'ice-three',damage:20,freezeHit:10,artPlantId:'ice-three'},'torch').icon,'pea');
 assert.equal(pass({icon:'ice-three',damage:20,freezeHit:10,artPlantId:'ice-three'},'polar-torch').icon,'deep-ice-pea');
 assert.equal(pass({icon:'cherry-three',damage:80,artPlantId:'cherry-three'},'blaze-torch').icon,'fire-cherry-pea');
 const kelp=pass({icon:'three-kelp',damage:30,kelpHit:true,artPlantId:'three-kelp'},'torch-kelp');
 assert.equal(kelp.icon,'fire-pea');assert.equal(kelp.kelpHit,true);assert.equal(kelp.kelpSplash,true);
});

test('R2-68 fire pea clears freeze and slow on impact',()=>{
 const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;
 spawn(s,2,'normal',1400);const z=s.zombies[0];z.speed=0;
 z.slow=10;z.frost=10;z.frozen=5;z.r54Frost=5;
 s.bullets.push({x:z.x-1,y:z.y-24,row:2,damage:40,life:1,speed:0,icon:'fire-pea',firePeaShot:true,burn:3,hit:new Set(),torchCells:new Set()});
 tick(s,.01);
 assert.equal(z.slow,0);assert.equal(z.frost,0);assert.equal(z.frozen,0);assert.equal(z.r54Frost,0);
});
