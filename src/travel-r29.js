// Travel 11-13 migration; fixed wave schedule and advanced skill subsets are previews.
export const R29_VARIANTS=Object.freeze([
 {id:'travel-money-torch',name:'摇钱三线火炬',icon:'torch',inputs:['three-torch','goldmagnet'],hp:300,cost:400,cooldown:50,travelOnly:true,desc:'普通平射弹转化为1金币2银币；大富翁增伤、挥金如土溅射。'},
 {id:'travel-silver-pot',name:'银花盆',icon:'flowerpot',inputs:['flowerpot','marigold'],ordered:true,hp:300,cost:50,cooldown:15,platform:'roof',low:true,desc:'25秒产25钱币；点击消耗金钱升级金花盆。'},
 {id:'travel-gold-pot',name:'金花盆',icon:'flowerpot',hp:300,cost:0,cooldown:30,platform:'roof',low:true,desc:'银花盆点击升级所得；可与向日葵融合。'},
 {id:'travel-solar-pot',name:'太阳能花盆',icon:'flowerpot',inputs:['travel-gold-pot','sun'],ordered:true,hp:300,cost:500,cooldown:50,platform:'roof',low:true,travelOnly:true,desc:'每3–15秒产50阳光与100钱币；承载植物时仍产资源。'},
 {id:'travel-light-cactus',name:'流光仙人掌',icon:'cactus',inputs:['cactus','plantern'],hp:300,cost:150,cooldown:15,desc:'光照决定尖刺贯穿与激光伤害，优先对空。'},
 {id:'travel-light-umbrella',name:'光叶保护伞',icon:'umbrella',inputs:['umbrella','plantern'],hp:1000,cost:150,cooldown:15,umbrella:true,lantern:true,desc:'3×3照明，2000能量挡弹与吸收伤害。'},
 {id:'travel-pharos',name:'流光仙萤伞',icon:'umbrella',inputs:['travel-light-cactus','travel-light-umbrella'],hp:1000,cost:275,cooldown:50,umbrella:true,lantern:true,travelOnly:true,desc:'300伤害激光、对空3倍、附近治疗，纵向相邻双伞链接；两旗强化。'},
 {id:'travel-turret',name:'究极机枪炮台',icon:'gatling-pea',hp:8000,cost:1000,cooldown:90,travelOnly:true,desc:'第11关预置炮台；每0.5秒射击、消耗自身韧性，完整冷焰大招待迁移。'}
]);
export const R29_REWARDS=Object.freeze(['travel-money-torch','travel-solar-pot','travel-pharos']);
const byId=new Map(R29_VARIANTS.map(p=>[p.id,p]));
export const isR29Art=id=>byId.has(id);
export const specialPot=id=>['travel-silver-pot','travel-gold-pot','travel-solar-pot'].includes(id);
export const specialPotId=p=>specialPot(p?.id)?p.id:specialPot(p?.platformPlantId)?p.platformPlantId:null;
export function r29Recipe(a,b){for(const p of R29_VARIANTS){if(p.inputs&&(p.inputs[0]===a&&p.inputs[1]===b||!p.ordered&&p.inputs[1]===a&&p.inputs[0]===b))return p.id;}return null;}
const trait=(s,n,f)=>s.levelId==='travel-'+n&&s.flags>=f;
export function potUpgradeCost(s){const count=s.grid.flat().filter(p=>['travel-gold-pot','travel-solar-pot'].includes(specialPotId(p))).length;return Math.min(trait(s,12,1)?8000:Infinity,2000*2**count);}
export function upgradeSilver(s,p){if(s.mode!=='travel'||specialPotId(p)!=='travel-silver-pot')return false;const cost=potUpgradeCost(s);if(s.coins<cost)return false;s.coins-=cost;if(p.id==='travel-silver-pot'){p.id='travel-gold-pot';p.name='金花盆';p.parts=[p.id];}else p.platformPlantId='travel-gold-pot';p.r29PotTimer=0;return true;}
export function exchangeOverflow(s,cap){if(trait(s,12,2)&&s.coins>cap)s.sun+=Math.floor((s.coins-cap)/2);}
function updatePot(s,p,r,c,dt,B,addSun){const id=specialPotId(p);if(!id||id==='travel-gold-pot')return;const period=id==='travel-solar-pot'?Math.max(3,Math.min(15,s.sun/1000)):25;p.r29PotTimer=(p.r29PotTimer||0)+dt;if(p.r29PotTimer+1e-8<period)return;p.r29PotTimer=0;s.coins+=id==='travel-solar-pot'?100:25;if(id==='travel-solar-pot')addSun(s,B.x+(c+.5)*B.cw,B.y+(r+.55)*B.ch-40,50);}
export function moneyConvert(s,b,r,c,B,prevX){if(b.moneyCoin||b.hostile||b.lob||b.star||b.homing||b.projectileKind||b.visualKind||b.speed<=0||b.life<=0||b.hit.size||b.torchCells.has(c)||s.bullets.length>597)return false;const x=B.x+(c+.5)*B.cw;if(prevX>x+22||b.x<x-7)return false;const original=b.damage,bonus=trait(s,11,1)?s.coins*.00001:0,base={x:b.x,y:b.y,originX:b.x,row:r,icon:'pea',speed:b.speed,life:b.life,hit:new Set(),torchCells:new Set([c])};const coins=[{...base,moneyCoin:'gold',damage:original*(1+bonus)},{...base,moneyCoin:'silver',damage:original*(.5+bonus),moneySide:-1,moneyRow:r,moneyY:b.y,moneyAge:0},{...base,moneyCoin:'silver',damage:original*(.5+bonus),moneySide:1,moneyRow:r,moneyY:b.y,moneyAge:0}];for(const q of coins){q.hit=new Set();q.torchCells=new Set([c]);s.bullets.push(q);}b.life=-1;return true;}
export function moneyFlight(b,dt,B){if(!b.moneySide)return;b.moneyAge=Math.min(.5,(b.moneyAge||0)+dt);const lane=Math.max(0,Math.min(B.rows-1,b.moneyRow+b.moneySide));const shift=(lane-b.moneyRow)*B.ch*Math.sin(Math.PI*b.moneyAge/.5);b.y=b.moneyY+shift;b.row=Math.max(0,Math.min(B.rows-1,Math.round(b.moneyRow+shift/B.ch)));if(b.moneyAge>=.5){b.row=b.moneyRow;b.y=b.moneyY;b.moneySide=0;}}
export function moneyHit(s,b,z,B,hit){if(!b.moneyCoin)return;s.coins+=b.moneyCoin==='gold'?30:10;if(!trait(s,11,2))return;const near=s.zombies.filter(q=>q!==z&&q.hp>0&&!q.charmed&&!q.dead&&Math.hypot(q.x-z.x,(q.row-z.row)*B.ch)<.6*B.cw);for(const q of near)hit(q,b.damage/Math.max(3,near.length));}
const lightShield=p=>p?.id==='travel-light-umbrella'||p?.id==='travel-pharos';
export function lightLevel(s,r,c,getPlant){let n=0;for(let rr=Math.max(0,r-1);rr<=Math.min(s.grid.length-1,r+1);rr++)for(let cc=Math.max(0,c-1);cc<=Math.min(s.grid[rr].length-1,c+1);cc++)if(getPlant(s.grid[rr][cc]?.id)?.lantern)n++;return n;}
function energyCap(s,p){return p.id==='travel-pharos'&&trait(s,13,1)?20000:2000;}
function drain(p,n){const used=Math.min(p.r29Energy||0,n);p.r29Energy-=used;if(p.r29Energy<=0)p.r29Rest=5;return used;}
export function lightDamage(s,p,amount){if(!lightShield(p))return amount;if(p.r29Energy===undefined)p.r29Energy=energyCap(s,p);return Math.max(0,amount-drain(p,amount*5)/5);}
export function lightBlock(s,b,oldX,B){for(let r=Math.max(0,b.row-1);r<=Math.min(B.rows-1,b.row+1);r++)for(let c=B.cols-1;c>=0;c--){const p=s.grid[r][c];if(!lightShield(p))continue;const x=B.x+(c+.5)*B.cw;if(oldX<x||b.x>x+B.cw*1.2||Math.abs(r-b.row)>1)continue;if(p.r29Energy===undefined)p.r29Energy=energyCap(s,p);if(p.r29Energy>0){drain(p,b.damage);b.life=-1;p.hurtFx=.26;return true;}}return false;}
function pharosPartner(s,r,c){const id='travel-pharos';for(let i=0;i<s.grid.length-1;i++){if(s.grid[i][c]?.id===id&&s.grid[i+1][c]?.id===id){if(r===i)return 1;if(r===i+1)return -1;i++;}}return 0;}
export function updateR29Plant(s,p,r,c,dt,B,getPlant,addSun,hit){updatePot(s,p,r,c,dt,B,addSun);const id=p.id;if(!['travel-light-cactus','travel-light-umbrella','travel-pharos','travel-turret'].includes(id))return false;
 const x=B.x+(c+.5)*B.cw,y=B.y+(r+.55)*B.ch,light=lightLevel(s,r,c,getPlant),ph=id==='travel-pharos';
 if(lightShield(p)){const cap=energyCap(s,p);p.r29Energy=Math.min(cap,p.r29Energy??cap);p.r29Rest=Math.max(0,(p.r29Rest||0)-dt);if(!p.r29Rest)p.r29Energy=Math.min(cap,p.r29Energy+dt*(ph&&trait(s,13,1)?500:25)*light);if(ph){p.r29Heal=Math.max(0,(p.r29Heal||0)-dt);if(p.r29Heal<=0){let healed=0;for(let rr=Math.max(0,r-1);rr<=Math.min(B.rows-1,r+1);rr++)for(let cc=Math.max(0,c-1);cc<=Math.min(B.cols-1,c+1);cc++){const q=s.grid[rr][cc];if(q&&q.hp<q.maxHp&&q.hp>0&&healed<2&&p.r29Energy>=cap*.1){drain(p,cap*.1);q.hp=Math.min(q.maxHp,q.hp+Math.min(500,q.maxHp*.05)*Math.max(1,light));healed++;}}if(healed)p.r29Heal=trait(s,13,1)?1:2;}}}
 if(id==='travel-light-umbrella')return true;
 p.fireTimer=Math.max(0,p.fireTimer-dt);p.r29Blast=Math.max(0,(p.r29Blast||0)-dt);if(p.fireTimer>1e-8)return true;
 const pair=ph?pharosPartner(s,r,c):0;if(pair<0)return true;
 const targets=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.submerged&&(id==='travel-turret'?!z.airborne&&z.row===r&&z.x>=x:ph?(pair||Math.abs(z.row-r)<=light):z.row===r&&z.x>=x)).sort((a,b)=>Number(b.airborne)-Number(a.airborne)||a.x-b.x);
 if(!targets.length)return true;
 if(ph){const chosen=targets.slice(0,pair?6:4),damage=300*(pair?2:1)*(trait(s,13,2)?3:1);for(const z of chosen)hit(z,damage*(z.airborne?3:1));p.r29Beams=chosen.map(z=>z.id);p.fireTimer=1;p.attackFx=.24;if(pair&&chosen.length===6&&p.r29Blast<=0){const a=chosen[0];for(const z of targets)if(Math.hypot(z.x-a.x,(z.row-a.row)*B.ch)<=1.48*B.cw)hit(z,300*(trait(s,13,2)?10:3));p.r29Blast=trait(s,13,2)?2:6;}}
 else if(id==='travel-light-cactus'){const z=targets[0],laser=light>=2,damage=30*(light>=3?2:1);if(laser){const chosen=targets.filter(q=>q.airborne===z.airborne);for(const q of chosen)hit(q,damage*(q.airborne?3:1));p.r29Beams=chosen.map(q=>q.id);}else for(let i=0;i<(z.airborne?2:1);i++)if(s.bullets.length<600)s.bullets.push({x:x+30,y:y-24,originX:x+30,row:r,icon:'pea',damage,speed:325,life:4.6,antiAir:true,through:light>=1,r29HitLimit:light>=1?3:1,hit:new Set(),torchCells:new Set()});p.fireTimer=1.5;p.attackFx=.24;}
 else{p.hp=Math.max(Math.min(p.hp,500),p.hp*.9);for(let i=0;i<9&&s.bullets.length<600;i++)s.bullets.push({x:x+35-i*5,y:y-24,originX:x+35-i*5,row:r,icon:'pea',damage:80,speed:325,life:4.6,hit:new Set(),torchCells:new Set()});p.fireTimer=.5;p.attackFx=.24;}
 return true;
}
