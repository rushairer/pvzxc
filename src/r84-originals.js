// R84: user-defined original plants. No modification to prior plant stats.
export const BLAST_EMPEROR='xc-blastlight-emperor',NUCLEAR_NUT='xc-nuclear-nut';
export const R84_IDS=Object.freeze([BLAST_EMPEROR,NUCLEAR_NUT]);
export const EMPEROR_FAMILY=Object.freeze(['travel-solar-emperor','travel-fire-emperor','imitation-solar-emperor',BLAST_EMPEROR]);
export const BLAST_COOLDOWN=5,BLAST_SELECTION_TIME=1;
export const BLAST_SKILLS=Object.freeze([
 Object.freeze({level:1,sun:0,hp:0,energy:0,name:'阳光坚果保龄球'}),
 Object.freeze({level:2,sun:0,hp:0,energy:0,name:'超级樱桃子弹'}),
 Object.freeze({level:3,sun:75,hp:0,energy:0,name:'三级阳光爆破弹'}),
 Object.freeze({level:4,sun:0,hp:500,energy:0,name:'阳光樱桃坚果保龄球'}),
 Object.freeze({level:5,sun:0,hp:0,energy:25,name:'巨型阳光坚果'})
]);
export function neighbors(s,r,c){
 const result=new Set();
 for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
  if(!dr&&!dc)continue;
  const p=s.grid[r+dr]?.[c+dc];if(p&&p.hp>0&&p!==s.grid[r]?.[c])result.add(p);
 }
 return [...result];
}
export function hasAdjacent(s,r,c,id){return neighbors(s,r,c).some(p=>p.id===id);}
export function grantBlastEnergy(p,n){if(p?.id===BLAST_EMPEROR&&p.hp>0)p.blastEnergy=Math.min(Number.MAX_SAFE_INTEGER,(p.blastEnergy||0)+n);}
export function notifyEmperorRelease(s,r,c,id){
 // R85: same-species release must never feed another blast emperor.
 if(id===BLAST_EMPEROR||!EMPEROR_FAMILY.includes(id))return;
 for(const p of neighbors(s,r,c))if(p.id===BLAST_EMPEROR)grantBlastEnergy(p,10);
}
export const nuclearNutCost=(s,r,c)=>hasAdjacent(s,r,c,'doom-wall')?500:1000;
export const nuclearNutDamage=(s,r,c,damage)=>hasAdjacent(s,r,c,'cherry-nut')?damage*.5:damage;

export const NUCLEAR_NUT_LIMIT=2, NUCLEAR_NUT_DPS=600;
// For moves, exclude only the exact lifted plant, not another plant at the destination.
export function canPlaceNuclearNut(s,r,c,ignore=null){
 let count=0;
 for(let y=0;y<s.grid.length;y++)for(let x=0;x<s.grid[y].length;x++){
  const p=s.grid[y][x];if(p?.id!==NUCLEAR_NUT||p===ignore||p.hp<=0)continue;
  if(++count>=NUCLEAR_NUT_LIMIT||r===y||c===x||Math.max(Math.abs(y-r),Math.abs(x-c))<=1)return false;
 }
 return true;
}
export function validateNuclearNutLayout(s){
 for(let r=0;r<s.grid.length;r++)for(let c=0;c<s.grid[r].length;c++){
  const p=s.grid[r][c];if(p?.id===NUCLEAR_NUT&&!canPlaceNuclearNut(s,r,c,p))return false;
 }
 return true;
}
