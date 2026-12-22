import {healRecent} from './r2-113-recent-plants.js';
// BWIKI travel subtype references; playable approximations, not full original parity.
const sub=(id,name,base,material,back,cost,hp,props,desc)=>Object.freeze({id,name,icon:id,inputs:[base,material],reverseMaterial:back,ordered:true,cost,hp,cooldown:50,travelOnly:true,subtype:true,...props,desc,source:'https://wiki.biligame.com/pvzrh/'+name,approximate:true});
export const R55_SUBTYPES=Object.freeze([
 sub('travel-sun-gatling','阳光机枪小喷菇','travel-frost-gatling','sun','ice-shroom',125,300,{requiresTrait:'冻彻心扉',damage:20,shots:4,interval:1.5,pierce:true,low:true,spore:true,gloveClass:'dense',r55SunHit:true},'四连发光锥，穿透3只，前2次命中各掉5阳光；可密植三株。'),
 sub('travel-hypno-queen','魅后菇','hypno-emperor','cherry','hypno',150,300,{requiresTrait:'撒豆成兵',hypno:true,charmCharges:5,summonAlly:{type:'cherry-newspaper',interval:30}},'每30秒召唤无报纸樱桃读报僵尸，五次魅惑免伤；相邻魅帝菇死亡额外召唤。水路专属僵尸暂用近似。'),
 sub('travel-flying-phoenix','飞火三线射手','travel-phoenix','blover',null,650,300,{requiresTrait:'百步穿杨',cooldown:90,damage:160,interval:3,triple:true,pierce:true,burn:4,low:true,r55Flying:true},'浮空三路火弹160×3/3秒，穿透3只并红温；死亡三行火焰；铲除切回原种。暂占一个主格。'),
 sub('travel-steel-nut','玄钢地刺坚果','travel-steel-rock','wall','spikerock',450,16000,{requiresTrait:'尸愁之路',r55Steel:true},'16000韧性，限伤1000，每15秒回血1500，啃咬反伤100，雪橇车扎胎扣500韧性。'),
 sub('travel-ruby-umbrella','红宝石伞','travel-emerald-umbrella','melon','cabbage',475,4000,{requiresTrait:'人工智能',cooldown:90,umbrella:true,garlic:true,r55Ruby:true},'90%减伤，反弹僵尸平射弹；近身击退40伤害并产钱；保护投篮。原版完整投掷反弹与大招待核。'),
 sub('travel-magnet-queen','磁力菇后','travel-magnet-king','sun','cherry',375,300,{requiresTrait:'电磁涡轮',sun:25,sunInterval:25,r55Magnet:true},'每25秒产25阳光；周期治疗磁力植物500、叠加3%铁豆平射伤害增益，并给樱桃磁力菇补充铁器弹药。完整铁器掉落为近似。')
]);
export const R55_IDS=Object.freeze(R55_SUBTYPES.map(p=>p.id));
export const isR55Art=id=>R55_IDS.includes(id);
export function r55Recipe(a,b){const p=R55_SUBTYPES.find(p=>p.inputs[0]===a&&p.inputs[1]===b);if(p)return p.id;return R55_SUBTYPES.find(p=>p.id===a&&p.reverseMaterial===b)?.inputs[0]||null;}
export function r55State(id){return id==='travel-steel-nut'?{r55Heal:0}:id==='travel-ruby-umbrella'?{r55Push:0}:id==='travel-magnet-queen'?{r55IronTimer:0}:{};}
export const r55DamageScale=p=>p.r55MagnetLeft>0?1+.03*Math.min(10,p.r55MagnetStacks||0):1;
export function r55TickBuff(p,dt){if(p.r55MagnetLeft>0){p.r55MagnetLeft=Math.max(0,p.r55MagnetLeft-dt);if(!p.r55MagnetLeft)p.r55MagnetStacks=0;}}
const live=z=>!z.dead&&!z.charmed&&z.hp>0&&!z.r31Soul;
export function updateR55Plant(s,p,r,c,dt,B,api){
 const x=B.x+(c+.5)*B.cw,y=B.y+(r+.55)*B.ch;
 if(p.id==='travel-steel-nut'){p.r55Heal=(p.r55Heal||0)+dt;if(p.r55Heal>=15-1e-8){p.r55Heal=Math.max(0,p.r55Heal-15);p.hp=Math.min(p.maxHp,p.hp+api.heal(1500));p.attackFx=.3;api.fx('shield',x,y-40);}return true;}
 if(p.id==='travel-ruby-umbrella'){
  p.r55Push=Math.max(0,(p.r55Push||0)-dt);
  if(!p.r55Push&&s.zombies.some(z=>live(z)&&!z.airborne&&z.row===r&&Math.abs(z.x-x)<B.cw*.5)){
   for(const z of s.zombies){if(!live(z)||z.airborne||z.row!==r||Math.abs(z.x-x)>B.cw*1.5)continue;api.hit(z,40);if(z.hp>0&&!api.immune(z)){z.x+=1.5*B.cw;const rr=[r-1,r+1].find(i=>i>=0&&i<B.rows&&api.terrain(i,z.type));if(rr!==undefined){z.row=rr;z.y=B.y+(rr+.55)*B.ch;}}s.coins+=25;}p.r55Push=1;p.attackFx=.32;api.fx('shield',x,y-55);
  }return true;
 }
 if(p.id==='travel-magnet-queen'){
  p.sunTimer-=dt;if(p.sunTimer<=0){api.sun(x,y-40,25);p.sunTimer+=25;p.attackFx=.24;}
  p.r55IronTimer=(p.r55IronTimer||0)+dt;
  const targets=s.grid.flat().filter(q=>q&&q.hp>0&&(q.id.includes('magnet')||q.id.startsWith('travel-iron-')));
  const period=(api.trait('电磁涡轮')?15:30)/(1+.15*api.light(r,c)+.05*targets.length);
  if(p.r55IronTimer>=period){p.r55IronTimer=0;for(let rr=0;rr<B.rows;rr++)for(let cc=0;cc<B.cols;cc++){const q=s.grid[rr]?.[cc];if(!targets.includes(q))continue;const amount=api.heal(api.trait('万磁王')?1500:500);if(q===p)q.hp=Math.min(q.maxHp,q.hp+amount);else healRecent(s,q,amount);q.r55MagnetLeft=30;q.r55MagnetStacks=Math.min(10,(q.r55MagnetStacks||0)+1);if(q.id==='travel-cherry-magnet')q.magnetCount=Math.min(5,(q.magnetCount||0)+1);if(q.id==='travel-magnet-king'&&(q.magnetQueue?.length||0)<24){const v=s.zombies.find(z=>live(z)&&z.row===rr);if(v){q.magnetQueue??=[];q.magnetQueue.push({row:rr,x:v.x,left:3});}}if(q!==p)api.link(x,y-45,B.x+(cc+.5)*B.cw,B.y+(rr+.55)*B.ch-45);}p.attackFx=.32;api.fx('metal',x,y-65);}return true;
 }return false;
}

