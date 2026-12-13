// R87: individual state for a dense puff-shroom tile. The first member is the existing plant object.
export const puffCount=p=>p?.id==='puff'?Math.max(1,Math.min(3,Math.trunc(p.stacks)||1)):1;
const finite=(v,f)=>Number.isFinite(v)?v:f;
const memberState=(p,q={})=>({hp:Math.max(1,Math.min(p.maxHp,finite(q.hp,p.maxHp))),fireTimer:Math.max(0,finite(q.fireTimer,.65)),age:Math.max(0,finite(q.age,p.age||0)),attackFx:Math.max(0,finite(q.attackFx,0)),hurtFx:Math.max(0,finite(q.hurtFx,0))});
export function puffMembers(p){
 return [p,...Array.from({length:puffCount(p)-1},(_,i)=>p.denseExtras?.[i]||memberState(p,{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}))];
}
export function normalizePuffs(p){
 if(p?.id!=='puff')return p;
 p.stacks=puffCount(p);
 p.denseExtras=Array.from({length:p.stacks-1},(_,i)=>memberState(p,p.denseExtras?.[i]||{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}));
 return p;
}
export function appendPuff(p,member){
 normalizePuffs(p);if(p.stacks>=3)return false;
 p.denseExtras.push(memberState(p,member||{age:0,fireTimer:.65}));p.stacks++;return true;
}
export function takePuff(p,index=0){
 normalizePuffs(p);if(p.stacks<=1)return false;
 index=Math.max(0,Math.min(p.stacks-1,Math.trunc(index)||0));
 if(index===0)Object.assign(p,p.denseExtras.shift());else p.denseExtras.splice(index-1,1);
 p.stacks--;return true;
}
export function singlePuff(p,index=0){
 const members=puffMembers(p),m=members[Math.max(0,Math.min(members.length-1,Math.trunc(index)||0))];
 return {...p,...memberState(p,m),stacks:1,denseExtras:[],parts:[...p.parts]};
}
export function puffOffsets(n){return n===3?[[-22,-19],[23,-18],[0,9]]:n===2?[[-22,-13],[22,2]]:[[0,0]];}
export function puffGeometry(p,B,row,col,index){
 const n=puffCount(p),[dx,dy]=puffOffsets(n)[index]||[0,0],scale=B.rows===6?.8:.9,unitScale=n>1?.76:1;
 return {x:B.x+(col+.5)*B.cw+dx*scale,y:B.y+(row+.78)*B.ch+dy*scale-(p.platform?8:0),scale:scale*unitScale};
}
export function pickPuffMember(p,B,row,col,x,y){
 let best=Infinity,index=0;
 for(let i=0;i<puffCount(p);i++){const g=puffGeometry(p,B,row,col,i),d=Math.hypot(x-g.x,y-(g.y-34*g.scale));if(d<=best){best=d;index=i;}}
 return index;
}
