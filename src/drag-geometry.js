export function snapBoardCell(B,x,y,tolerance=22){
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<B.x-tolerance||y<B.y-tolerance||x>B.x+B.w+tolerance||y>B.y+B.h+tolerance)return null;
 return {row:Math.max(0,Math.min(B.rows-1,Math.floor((y-B.y)/B.ch))),col:Math.max(0,Math.min(B.cols-1,Math.floor((x-B.x)/B.cw)))};
}
export function visualPlantCell(s,B,x,y,predicate=()=>true){
 if(y<B.y-30||x<B.x-16||x>B.x+B.w+16)return null;
 for(let row=B.rows-1;row>=0;row--)for(let col=0;col<B.cols;col++){
  const p=s.grid[row][col];if(!p||!predicate(p,row,col))continue;
  const cx=B.x+(col+.5)*B.cw,foot=B.y+(row+.78)*B.ch;
  if(Math.abs(x-cx)<=B.cw*.48&&y>=foot-(row===0?94:110)&&y<=foot+16)return {row,col};
 }
 return null;
}
export function seedDropCell(s,B,x,y,canFuse){
 const cell=snapBoardCell(B,x,y,0);if(!cell)return null;
 if(s.grid[cell.row]?.[cell.col])return cell;
 // Do not silently plant in an adjacent empty tile when aiming at an incompatible visible head.
 return visualPlantCell(s,B,x,y)||cell;
}
export function pickZombie(s,B,x,y){
 if(y<B.y-30||x<B.x-16||x>B.x+B.w+16)return null;
 return s.zombies.filter(z=>!z.dead&&z.hp>0&&!['zomboss','garg'].includes(z.type)&&Math.abs(x-z.x)<=55&&y<=z.y+22&&y>=z.y-160)
 .sort((a,b)=>b.row-a.row||Math.abs(a.x-x)-Math.abs(b.x-x))[0]||null;
}
