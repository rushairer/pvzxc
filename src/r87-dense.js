// The tile owns the platform, armour and buffs. The first body is the tile
// object itself. Each further body stores only its own health and action state.
export const DENSE_PUFF_IDS=Object.freeze([
 'puff','puff-pea','puff-nut','puff-ice','puff-fume','puff-squash','doom-puff',
 'frost-gatling-puff','v6-chomper-puff','v6-cherry-puff','v6-potato-puff',
 'travel-gatling-puff','travel-frost-gatling','travel-sun-gatling','travel-iron-puff','small-spore-shroom'
]);
const denseIds=new Set(DENSE_PUFF_IDS);
export const isDensePuff=id=>denseIds.has(id);
const bound=(n,f,max)=>Number.isFinite(n)?Math.max(0,Math.min(n,max)):f;
export function puffCount(p){
 if(!isDensePuff(p?.id))return 1;
 // R2-18 encoded density in stacks. Only consult it for legacy objects.
 return Math.max(1,Math.trunc(bound(p.denseCount??p.stacks,1,3)));
}
function memberState(p,q={}){
 const m={
  hp:Math.max(1,bound(q.hp,p.maxHp,p.maxHp)),
  fireTimer:bound(q.fireTimer,.65,30),age:bound(q.age,0,1e8),
  attackFx:bound(q.attackFx,0,1),hurtFx:bound(q.hurtFx,0,1)
 };
 if(p.id==='v6-chomper-puff')m.digestTimer=bound(q.digestTimer,0,19);
 if(p.id==='puff-squash')m.squashWindup=bound(q.squashWindup,0,.55);
 if(p.id==='travel-iron-puff')m.r35Shot=bound(q.r35Shot,0,.12);
 if(p.id.startsWith('travel-')&&p.id!=='travel-iron-puff'){
  m.burstRemaining=Math.trunc(bound(q.burstRemaining,0,3));
  m.burstTimer=m.burstRemaining?bound(q.burstTimer,0,.09):0;
  m.shotsFired=Math.trunc(bound(q.shotsFired,0,1e8));
 }
 return m;
}
function legacyMember(p,i){
 // Legacy travel units shared a single running volley. Finish that volley
 // once per body on load. The original puff used staggered initial clocks.
 return memberState(p,{...p,hp:p.maxHp,fireTimer:(p.fireTimer??.65)+(p.id==='puff'?.12*(i+1):0)});
}
export function puffMembers(p){
 const members=[p],n=puffCount(p);
 for(let i=0;i<n-1;i++)members.push(p.denseExtras?.[i]||legacyMember(p,i));
 return members;
}
export function normalizePuffs(p){
 if(!isDensePuff(p?.id))return p;
 p.denseCount=puffCount(p);
 p.stacks=1;
 p.denseExtras=Array.from({length:p.denseCount-1},(_,i)=>{
  const q=p.denseExtras?.[i];
  return q&&typeof q==='object'?memberState(p,q):legacyMember(p,i);
 });
 return p;
}
export function appendPuff(p,member){
 if(!isDensePuff(p?.id)||puffCount(p)>=3)return false;
 normalizePuffs(p);
 p.denseExtras.push(memberState(p,member));
 p.denseCount++;
 return true;
}
export function takePuff(p,index=0){
 if(!isDensePuff(p?.id)||puffCount(p)<=1)return false;
 normalizePuffs(p);
 index=Math.max(0,Math.min(p.denseCount-1,Math.trunc(index)||0));
 if(index===0)Object.assign(p,p.denseExtras.shift());
 else p.denseExtras.splice(index-1,1);
 p.denseCount--;
 return true;
}
export function singlePuff(p,index=0){
 const members=puffMembers(p),m=members[Math.max(0,Math.min(members.length-1,Math.trunc(index)||0))];
 return {...p,...memberState(p,m),stacks:1,denseCount:1,denseExtras:[],parts:[...p.parts]};
}
const offsets=[[],[[0,0]],[[-22,-13],[22,2]],[[-22,-19],[23,-18],[0,9]]];
export function puffOffsets(n){return offsets[n]||offsets[1];}
// Taller artwork needs extra room in a three-member tile. Use one scale
// for the renderer, the glove hit test and each projectile origin.
export function puffBodyScale(id){
 if(id==='puff-squash')return .55;
 if(id==='travel-sun-gatling')return .59;
 return .76;
}
export function puffGeometry(p,B,row,col,index){
 const n=puffCount(p),[dx,dy]=puffOffsets(n)[index]||[0,0],scale=B.rows===6?.8:.9,unitScale=n>1?puffBodyScale(p.id):1;
 return {x:B.x+(col+.5)*B.cw+dx*scale,y:B.y+(row+.78)*B.ch+dy*scale-(p.platform?8:0),scale:scale*unitScale};
}
export function pickPuffMember(p,B,row,col,x,y){
 let best=Infinity,index=0;
 for(let i=0;i<puffCount(p);i++){const g=puffGeometry(p,B,row,col,i),d=Math.hypot(x-g.x,y-(g.y-34*g.scale));if(d<=best){best=d;index=i;}}
 return index;
}
