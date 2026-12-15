// Wind sunflower family: simulation state and the visible petal count are shared.
export const WIND_SUN='solar-blover',WIND_EMPEROR='wind-emperor-sun';
// Counted 21 visible petals on a classic HD sunflower reference illustration.
export const WIND_PETALS=21,PETAL_DAMAGE=10,PETAL_SUN=5,PETAL_SPEED=325,PETAL_REGROW=10,PETAL_INTERVAL=.25,WAVE_INTERVAL=.12;
export const isWindSun=id=>id===WIND_SUN||id===WIND_EMPEROR;
export const WIND_SUN_SPEC=Object.freeze({id:WIND_SUN,name:'阳风葵',inputs:['sun','blover'],icon:WIND_SUN,hp:300,cost:150,cooldown:7.5,ultimate:false,xcOriginal:true,damage:PETAL_DAMAGE,desc:'由向日葵＋三叶草融合。前方本行有僵尸时持续吹风并逐片发射花瓣；每片造成10伤害、命中获得5阳光。花瓣用尽后停止攻击，10秒后重新长满。'});
export const WIND_EMPEROR_SPEC=Object.freeze({id:WIND_EMPEROR,name:'风皇向日葵',inputs:[WIND_SUN,'blover'],icon:WIND_EMPEROR,hp:300,cooldown:7.5,ultimate:false,mystery:true,xcOriginal:true,desc:'点击消耗150阳光持续刮风，从屏幕左侧逐波发射250枚花瓣，每波5枚；有相邻阳风葵时改为400枚，每波10枚。八格全是阳风葵时，发射期间全场植物减伤90%，自身无敌，周围阳风葵减伤98%且单次伤害最多5。花瓣10伤害，命中产生5阳光。'});
export const windState=id=>id===WIND_SUN?{windPetals:WIND_PETALS,windRegrow:0,windShootClock:0,windBlowing:false}:id===WIND_EMPEROR?{windRemaining:0,windWave:0,windClock:0,windGuardLeft:0,windBlowing:false}:{};
const alive=p=>p&&p.hp>0;
const live=z=>z.hp>0&&!z.dead&&!z.charmed&&!z.r31Soul;
export function windNeighbors(s,r,c){let count=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(dr||dc){const p=s.grid[r+dr]?.[c+dc];if(alive(p)&&p.id===WIND_SUN)count++;}return count;}
export const windActive=p=>alive(p)&&!p.sleeping&&p.id===WIND_EMPEROR&&((p.windRemaining||0)>0||(p.windGuardLeft||0)>1e-8);
export function windProtection(s,r,c){let scale=1,cap=Infinity;for(let rr=0;rr<s.grid.length;rr++)for(let cc=0;cc<s.grid[rr].length;cc++){const q=s.grid[rr][cc];if(!windActive(q)||windNeighbors(s,rr,cc)!==8)continue;if(rr===r&&cc===c)return {scale:0,cap:0};if(Math.abs(rr-r)<=1&&Math.abs(cc-c)<=1&&s.grid[r]?.[c]?.id===WIND_SUN){scale=Math.min(scale,.02);cap=5;}else scale=Math.min(scale,.1);}return {scale,cap};}
export function windDamage(s,r,c,amount){const {scale,cap}=windProtection(s,r,c);return Math.min(cap,Math.max(0,amount)*scale);}
export const windInvincible=(s,r,c)=>windProtection(s,r,c).scale===0;
export function startWindEmperor(s,p,r,c){if(!alive(p)||p.id!==WIND_EMPEROR||p.sleeping||windActive(p)||s.sun<150)return false;const n=windNeighbors(s,r,c);s.sun-=150;p.windRemaining=n?400:250;p.windWave=n?10:5;p.windClock=0;p.windGuardLeft=0;p.windBlowing=true;p.attackFx=.24;return true;}
function launch(s,p,x,y,row){s.bullets.push({x,y,originX:x,originY:y,row,icon:'wind-petal',visualKind:'wind-petal',windPetal:true,artPlantId:p.id,damage:PETAL_DAMAGE,speed:PETAL_SPEED,life:5.2,hit:new Set(),torchCells:new Set()});}
function waveSlots(B,n){const slots=[];for(let row=0;row<B.rows;row++)for(const f of [.29,.65])slots.push({row,y:B.y+(row+f)*B.ch+(Math.random()-.5)*5});for(let i=slots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]];}return slots.slice(0,n);}
export function updateWindSun(s,p,r,c,dt,B,blow){
 if(!isWindSun(p.id))return false;p.windBlowing=false;if(!alive(p)||p.sleeping)return true;
 if(p.id===WIND_SUN){
  if(p.windPetals<=0){p.windRegrow=Math.max(0,(p.windRegrow||0)-dt);if(p.windRegrow>1e-8)return true;p.windPetals=WIND_PETALS;p.windRegrow=0;p.windShootClock=0;return true;}
  p.windShootClock=Math.max(0,(p.windShootClock||0)-dt);const x=B.x+(c+.5)*B.cw,y=B.y+(r+.55)*B.ch;
  if(!s.zombies.some(z=>live(z)&&z.row===r&&z.x>x))return true;
  p.windBlowing=true;blow();
  if(p.windShootClock<=1e-8&&s.bullets.length<600){launch(s,p,x+29,y-35,r);p.windPetals--;p.attackFx=.24;p.windShootClock=PETAL_INTERVAL;if(!p.windPetals){p.windRegrow=PETAL_REGROW;p.windBlowing=false;}}
  return true;
 }
 p.windGuardLeft=Math.max(0,(p.windGuardLeft||0)-dt);if(!p.windRemaining)return true;
 p.windBlowing=true;blow();p.windClock=Math.max(0,(p.windClock||0)-dt);
 const n=Math.min(p.windWave,p.windRemaining);
 if(p.windClock<=1e-8&&s.bullets.length+n<=600){for(const q of waveSlots(B,n))launch(s,p,12,q.y,q.row);p.windRemaining-=n;p.windClock=WAVE_INTERVAL;p.attackFx=.24;if(!p.windRemaining)p.windGuardLeft=WAVE_INTERVAL;}return true;
}
export function advanceWindPetal(s,b,dt,lanes,hit,sun){if(!b.windPetal)return false;const old=b.x;b.x+=b.speed*dt;b.life-=dt;const z=(lanes[b.row]||[]).filter(z=>live(z)&&!z.submerged&&!z.airborne&&z.x+15>=old&&z.x-15<=b.x&&Math.abs(z.y-b.y)<=60).sort((a,b)=>a.x-b.x||a.id-b.id)[0];if(z){hit(z,PETAL_DAMAGE);sun(z.x,z.y-38,PETAL_SUN);b.life=-1;}return true;}
