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
 if(!EMPEROR_FAMILY.includes(id))return;
 for(const p of neighbors(s,r,c))if(p.id===BLAST_EMPEROR)grantBlastEnergy(p,10);
}
export const nuclearNutCost=(s,r,c)=>hasAdjacent(s,r,c,'doom-wall')?500:1000;
export const nuclearNutDamage=(s,r,c,damage)=>hasAdjacent(s,r,c,'cherry-nut')?damage*.5:damage;
