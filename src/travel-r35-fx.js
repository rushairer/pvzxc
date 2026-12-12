import {r51IronPort} from './r51-art.js';
import {R41_TURRET_PORTS} from './r41-art.js';
// Short-lived visual events only. No damage, targeting, RNG or save mutations.
export const R35_FX_LIMIT=96;
export function r35Anchor(p,B,r,k,kind='beam',barrel=0){
 const scale=B.rows===6?.80:.90,x=B.x+(k+.5)*B.cw,y=B.y+(r+.78)*B.ch-(p.platform?8:0);
 let local=[0,-76];
 if(p.id==='travel-light-cactus')local=[49,-61];
 else if(p.id==='travel-pharos')local=[0,-64];
 else if(p.id==='travel-iron-team'||p.id==='travel-iron-puff')local=r51IronPort(p,kind,barrel);
 else if(p.id==='travel-turret')local=[R41_TURRET_PORTS[barrel%6][0]-4,R41_TURRET_PORTS[barrel%6][1]];
 else if(p.id.includes('magnet'))local=[0,-88];
 return {x:x+local[0]*scale,y:y+local[1]*scale};
}
export function r35Event(s,kind,from,to=from,life=.3){
 const t=s.t||0;const list=s.r35Fx??=[];
 for(let i=list.length-1;i>=0;i--)if(list[i].end<=t)list.splice(i,1);
 if(list.length>=R35_FX_LIMIT)list.splice(0,list.length-R35_FX_LIMIT+1);
 list.push({kind,x:from.x,y:from.y,X:to.x,Y:to.y,start:t,end:t+life});
}
export function r35Prune(s){if(s.r35Fx?.length)s.r35Fx=s.r35Fx.filter(q=>q.end>s.t);}
export function r35RoundPosition(b){
 if(!Number.isFinite(b.r35X)||!Number.isFinite(b.r35Y))return {x:b.x,y:b.y};
 const travel=Math.min(1,Math.abs(b.x-(b.originX??b.x))/85),f=1-travel;
 return {x:b.x+(b.r35X-(b.originX??b.x))*f,y:b.y+(b.r35Y-b.y)*f};
}
