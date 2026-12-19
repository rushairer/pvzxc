import {classicOutgoing,prepareClassicOutgoing} from './classic-travel.js';
// Original vector drawings and verified entity identities, provisional frame timings.
// HP includes destructible equipment, matching the existing engine convention.
export const LEADER_ZOMBIES=Object.freeze({
 'obsidian-garg':{name:'究极黑曜石巨人',hp:60000,armor:30000,speed:.08*117,attack:7200,period:1.6,leader:true,approximate:true},
 'obsidian-imp':{name:'黑曜石小鬼僵尸',hp:600,speed:.22*117,attack:200,period:.5,approximate:true},
 'mecha-nut':{name:'机械保龄球僵尸',hp:1500,speed:.56*117,attack:1000,period:1,approximate:true},
 'ultimate-mecha-nut':{name:'究极机械保龄球',hp:300000,speed:1.78*117,attack:1000,period:1,leader:true,approximate:true},
 'football-general':{name:'究极黑橄榄将军',hp:50000,bodyShellArt:24000,speed:.53*117,attack:200,period:.5,leader:true,approximate:true},
 'black-football-nut':{name:'黑橄榄高坚果僵尸',hp:5000,bodyShellArt:12000,speed:36,attack:100,period:.5,approximate:true}
});
export const LEADER_CATALOG=Object.freeze(['究极黑曜石巨人','究极渊海三叉戟','究极机械保龄球','究极黑橄榄将军','究极鱼型裂空机甲','究极舞台巡演车','究极Z教授','究极玩偶匣皇后','究极黑橄榄大帅','机枪黑橄榄大帅','究极小鬼国王','小鬼国王僵尸','究极阿尔法小队','究极万年不化骨','究极古鲸骑士','究极僵尸火红莲','究极超时空撑杆僵尸','究极傀儡师','究极魅惑辣椒矿工','究极雪原女皇','究极重火力D教授']);
const activeLeaderIn=(zombies,type)=>zombies.find(z=>z.type===type&&!z.charmed&&z.hp>0&&!z.dead);
export const leaderActive=(s,type)=>activeLeaderIn(s.zombies,type);
export const leaderImmune=z=>!!LEADER_ZOMBIES[z.type]?.leader;
// Exact armor conversion is not yet verified; expose the observed coefficient
// and use the standard diminishing-return approximation for this preview.
function resolvedLeaderDamage(z,outgoing,protection,ball,precise,critical){
 const immune=leaderImmune(z),armor=(immune?100:0)+(protection&&!z.charmed?500:0);
 let n=outgoing*100/(100+armor);if(precise)n*=1.2;
 if(ball&&ball!==z&&z.type!=='ultimate-mecha-nut'&&!z.charmed&&!z.type.endsWith('-box')){const amount=Math.min(300,n*100/200);ball.hp-=amount;ball.hitFx=.26;n=1;}
 if(critical&&n>1800)n+=1800;
 return z.type==='ultimate-mecha-nut'?Math.min(300,n):immune&&n>=z.hp?Math.min(5000,n):n;
}
export function leaderDamage(s,z,damage,leaderPool=null){
 if(!(damage>0)||(!s.classic&&!s.hasLeaders))return damage;if(z.type==='obsidian-imp'&&z.chargeLeft>0)return 0;
 const source=leaderPool??s.zombies;
 return resolvedLeaderDamage(z,classicOutgoing(s,damage),activeLeaderIn(source,'obsidian-garg'),activeLeaderIn(source,'ultimate-mecha-nut'),s.classic?.traits.includes('精准打击'),s.classic?.traits.includes('致命一击'));
}
// Used only between plain colony shots, which can damage but never revive,
// spawn, charm, or move enemies. Advancing cursors preserve the exact first
// living leader in original spawn order, including a death mid-volley.
export function prepareLeaderDamage(s){
 if(!s.classic&&!s.hasLeaders)return null;
 const protection=[],balls=[];
 for(const z of s.zombies){if(z.type==='obsidian-garg')protection.push(z);else if(z.type==='ultimate-mecha-nut')balls.push(z);}
 const outgoing=prepareClassicOutgoing(s),precise=s.classic?.traits.includes('精准打击'),critical=s.classic?.traits.includes('致命一击');
 const alive=z=>!!z&&!z.charmed&&z.hp>0&&!z.dead;
 let pi=0,bi=0;
 return (z,damage)=>{
  if(!(damage>0))return damage;if(z.type==='obsidian-imp'&&z.chargeLeft>0)return 0;
  while(pi<protection.length&&!alive(protection[pi]))pi++;
  while(bi<balls.length&&!alive(balls[bi]))bi++;
  return resolvedLeaderDamage(z,outgoing(damage),protection[pi],balls[bi],precise,critical);
 };
}
export function initLeader(z){if(z.type==='obsidian-imp')z.chargeLeft=2.7*117;if(z.type==='football-general'){z.leaderClock=0;z.leaderSpeed=1;}return z;}
export function advanceLeader(s,z,dt,{B,spawn,getPlant,damagePlant,particles}){
 if(!LEADER_ZOMBIES[z.type]||z.charmed||z.hp<=0)return false;
 for(const key of ['leaderThrowFx','leaderGrowthFx'])z[key]=Math.max(0,(z[key]||0)-dt);
 if(z.type==='obsidian-imp'&&z.chargeLeft>0){const d=Math.min(z.chargeLeft,1.48*B.cw*dt,Math.max(0,z.x-B.x+20));z.x-=d;z.chargeLeft=Math.max(0,z.chargeLeft-d);if(z.x<=B.x-20)z.chargeLeft=0;return true;}
 if(z.type==='football-general'&&!(z.frozen>0||z.butter>0)){z.leaderClock=(z.leaderClock||0)+dt;if(z.leaderClock>=3-1e-8){z.leaderClock-=3;z.leaderGrowthFx=.45;z.attack=Math.min(1000000,z.attack*2);const gain=z.armor>0?Math.min(6000,24000-z.armor):0;z.armor+=gain;z.hp=Math.min(z.maxHp,z.hp+gain);z.leaderSpeed=Math.min(3,(z.leaderSpeed||1)+.3);z.speed=LEADER_ZOMBIES[z.type].speed*z.leaderSpeed;}}
 if(z.type==='obsidian-garg'&&!z.thrown&&z.hp-z.armor<z.maxHp/4&&z.x>=B.x+6*B.cw){z.thrown=true;z.leaderThrowFx=.55;spawn(s,z.row,'mecha-nut',z.x-2.96*B.cw);}
 if(z.frozen>0||z.butter>0)return false;
 if(z.type==='obsidian-garg'){
  const candidates=s.grid[z.row].map((p,c)=>({p,c,x:B.x+(c+.5)*B.cw})).filter(q=>q.p&&(!getPlant(q.p.id)?.crushImmune||q.p.cover>0)&&q.x<=z.x+12&&z.x-q.x<=1.48*B.cw).sort((a,b)=>b.x-a.x);
  if(candidates.length){z.eating=true;z.biting-=dt;if(z.biting<=0){const target=candidates[0],hitPlants=new Set();for(const q of candidates)if(!hitPlants.has(q.p)&&Math.abs(q.x-target.x)<=1.25*B.cw){hitPlants.add(q.p);const rock=q.p.id.includes('rock')||q.p.id==='spikerock-upgrade';damagePlant(s,z.row,q.c,rock?50:Math.max(q.p.hp+q.p.cover,1800));}const count=1+Math.floor(Math.random()*3);for(let i=0;i<count;i++)spawn(s,z.row,'obsidian-imp',target.x+i*10);z.biteFx=.3;z.biting=z.period;particles(s,target.x,z.y-22,'#b38fe6',12);}return true;}
 }
 if(z.type==='mecha-nut'||z.type==='ultimate-mecha-nut'){
  const col=Math.floor((z.x-B.x)/B.cw),cell=z.row*B.cols+col;
  if(col>=0&&col<B.cols&&z.crushCell!==cell){z.crushCell=cell;const p=s.grid[z.row]?.[col];if(!getPlant(p?.id)?.crushImmune||p?.cover>0)damagePlant(s,z.row,col,1000);z.biteFx=.3;}
 }
 return false;
}
export function generalConversion(z,p,spec){return z.type==='football-general'&&!p.cover&&!spec?.garlic&&!spec?.hypno&&!spec?.pumpkin&&!spec?.wall&&!spec?.tall&&!p.id.includes('nut')&&!p.id.includes('wall')&&!spec?.low;}
export function drawLeader(c,z,reduced=false){
 if(!LEADER_ZOMBIES[z.type])return false;
 const stride=reduced?0:Math.sin(z.anim*5)*7,bite=z.biteFx>0?Math.sin(z.biteFx/.3*Math.PI):0;
 const path=(pts,fill,stroke='#282535',w=2)=>{c.beginPath();for(const [i,[x,y]] of pts.entries())i?c.lineTo(x,y):c.moveTo(x,y);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=w;c.stroke();};
 const ellipse=(x,y,rx,ry,fill)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();};
 const limb=(a,b,w,color)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineCap='round';c.lineWidth=w;c.stroke();};
 const metal=c.createLinearGradient(-60,-170,55,-30);metal.addColorStop(0,'#af9dc9');metal.addColorStop(.35,'#504763');metal.addColorStop(.7,'#242334');metal.addColorStop(1,'#665778');
 ellipse(0,4,53,11,'#1a2b2a88');
 if(z.type.includes('mecha-nut')){const big=z.type==='ultimate-mecha-nut',r=big?49:33;c.save();c.translate(0,-r);c.rotate(z.x/32);ellipse(0,0,r,r,'#272636');ellipse(0,0,r-5,r-5,metal);for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4);path([[-8,-r+2],[8,-r+2],[6,-r+12],[-6,-r+12]],'#8d91a4');c.restore();}ellipse(0,0,r*.55,r*.55,'#181b29');ellipse(-6,-4,r*.22,r*.22,big?'#f2ae53':'#afdc88');c.restore();return true;}
 const imp=z.type==='obsidian-imp',garg=z.type==='obsidian-garg';c.save();if(imp)c.scale(.59,.59);if(garg)c.scale(1.24,1.24);
 limb([-15,-49],[-23+stride,-4],22,'#343343');limb([17,-49],[18-stride,-4],22,'#403a50');ellipse(-24+stride,0,18,8,'#272530');ellipse(19-stride,0,18,8,'#272530');
 path([[-38,-115],[-23,-132],[22,-135],[41,-111],[31,-45],[-28,-45]],metal);
 path([[-30,-115],[-9,-102],[19,-111],[31,-92],[14,-62],[-15,-65]],'#40384f');path([[-16,-95],[1,-107],[17,-94],[1,-77]],'#c586ed');
 limb([-31,-104],[-48,-58-bite*35],18,'#756b86');limb([33,-105],[50,-61],20,'#51475e');
 if(garg){c.save();c.translate(-50,-66);c.rotate(-.2-bite*1.1);limb([0,35],[0,-100],13,'#8a747d');path([[-31,-131],[24,-143],[42,-113],[29,-82],[-31,-82],[-44,-109]],metal);path([[-22,-125],[2,-136],[18,-111],[-3,-95]],'#9a70cc');c.restore();}
 ellipse(0,-149,garg?31:27,34,'#839387');ellipse(-12,-150,8,12,'#e8e3cf');ellipse(8,-150,8,12,'#e8e3cf');ellipse(-14,-149,3,5,'#2a233a');ellipse(6,-149,3,5,'#2a233a');
 if(z.armor>0||imp||(z.bodyShellArt>0&&z.hp>0)){path([[-34,-151],[-33,-174],[-12,-187],[18,-182],[32,-165],[29,-142],[16,-149],[10,-164],[-18,-163],[-25,-144]],metal);path([[-23,-174],[-5,-189],[4,-177],[20,-185],[25,-167]],'#c19868');if(!garg&&!imp){path([[-33,-152],[30,-152],[27,-128],[-30,-128]],'#211f2d');limb([-34,-142],[29,-142],3,'#c2a18b');}}
 ellipse(-4,-133,14,6,'#514040');limb([-12,-132],[1,-132],3,'#ded5b5');
 if(!garg&&!imp){path([[33,-112],[48,-110],[55,-97],[43,-89],[31,-93]],'#947d5c');limb([48,-111],[52,-186],5,'#8d704e');path([[52,-185],[83,-178],[76,-150],[52,-158]],'#7b384d');}
 c.restore();return true;
}
