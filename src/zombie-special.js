import {CLASSIC_ZOMBIES} from './classic.js';
import {omni} from './r26-fields.js';
const rand=(arr)=>arr[Math.floor(Math.random()*arr.length)];
function plot(s,z,color,count=8){
 for(let i=0;i<count;i++){
  const a=Math.random()*6.283,speed=30+Math.random()*110;
  s.effects.push({x:z.x,y:z.y-60,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-30,life:.3+Math.random()*.45,size:2+Math.random()*4,color});
 }
}
function coveringUmbrella(s,row,col,getPlant){
 for(let r=Math.max(0,row-1);r<=Math.min(s.grid.length-1,row+1);r++)
  for(let c=Math.max(0,col-1);c<=Math.min(s.grid[row].length-1,col+1);c++){
   const p=s.grid[r][c];
   if(p&&getPlant(p.id)?.umbrella)return p;
  }
 return null;
}
const protectedByUmbrella=(s,row,col,getPlant)=>!!coveringUmbrella(s,row,col,getPlant);
function showCoveredDefense(s,cells,getPlant){for(const {r,c} of cells){const p=coveringUmbrella(s,r,c,getPlant);if(p){p.attackFx=Math.max(p.attackFx||0,.24);return;}}}
import {windProtection,windInvincible} from './r2-6-wind-sun.js';
export function applySpecialZombie(s,z,dt,{BOARD,spawn,getPlant,particles,damagePlantFromSpecial,removePlant,guardianDamage}){
 const spec=CLASSIC_ZOMBIES[z.type];
 if(!spec||z.charmed||z.hp<=0)return false;
 z.specialTimer=(z.specialTimer??3)-dt;
 z.jumpAnimation=Math.max(0,(z.jumpAnimation||0)-dt);
 if(spec.yeti&&z.specialTimer<=0){
  z.fleeing=true;z.speed=-Math.abs(z.baseSpeed||z.speed)*1.25;
 }
 if(spec.submerged){
  z.submerged=z.x>BOARD.x+90&&!z.frozen;
 }
 const col=Math.floor((z.x-BOARD.x)/BOARD.cw);
 const nearby=col>=0&&col<BOARD.cols?s.grid[z.row][col]:null;
 const center=BOARD.x+(col+.5)*BOARD.cw;
 // Pole-vaulters and pogo jumpers bypass their first obstacle.
 if((spec.jump||spec.pogo)&&nearby&&Math.abs(z.x-center)<68&&z.jumpAnimation<=0&&(!z.jumped||spec.pogo)){
  if(spec.pogo){
   if(getPlant(nearby.id)?.tall||nearby.id==='tallnut'){z.jumped=true;}
   else{z.x-=BOARD.cw*.86;z.jumpAnimation=.65;return true;}
  }else if(!z.jumped){z.jumped=true;z.x-=BOARD.cw*.84;z.speed*=.66;z.jumpAnimation=.65;return true;}
 }
 if(spec.ladder&&nearby&&Math.abs(z.x-center)<58&&!z.jumped){
  if((nearby.hp||0)>=1000){z.jumped=true;z.x-=BOARD.cw*.75;plot(s,z,'#d4b98b');return true;}
 }
 // Diggers travel beneath plants until near home, then turn around.
 if(spec.digger){
  if(!z.returning&&(z.x<BOARD.x+60||omni(nearby))){z.returning=true;z.x+=40;z.y-=8;z.airborne=false;plot(s,z,'#a9ad9d');}
  if(!z.returning){z.x-=z.speed*1.3*dt;return true;}
  z.speed=-Math.abs(z.speed);
 }
 if(spec.summon&&z.specialTimer<=0&&z.summoned<8){
  const neighbor=rand([-1,0,1]);const row=Math.max(0,Math.min(s.grid.length-1,z.row+neighbor));
  spawn(s,row,'backup',z.x+Math.random()*60);z.summoned++;z.specialTimer=spec.summon;
  plot(s,z,'#e1a5d1');
 }
 if(spec.garg&&!z.thrown&&z.hp<z.maxHp*(s.mode==='travel'?.5:.55)&&(s.mode!=='travel'||z.x>=BOARD.x+6*BOARD.cw)){
  z.thrown=true;
  if(s.mode==='travel'){const start=z.x-1.48*BOARD.cw;spawn(s,z.row,'imp',start);const imp=s.zombies.at(-1);imp.impFlight=.65;imp.impFlightStart=start;imp.airborne=true;}
  else spawn(s,z.row,'imp',Math.max(BOARD.x+90,z.x-220));
  plot(s,z,'#f2c1aa',20);
 }
 if(spec.jack&&z.specialTimer<=0){
  z.hp=0;const targets=s.grid[z.row],seen=new Set();
  for(let c=0;c<BOARD.cols;c++){
   const p=targets[c];if(p&&!seen.has(p)&&!omni(p)&&Math.abs(BOARD.x+(c+.5)*BOARD.cw-z.x)<BOARD.cw*1.5){seen.add(p);damagePlantFromSpecial(s,z.row,c,1800,true,true);}
  }
  for(const other of s.zombies)if(other.id!==z.id&&Math.hypot(other.x-z.x,(other.row-z.row)*110)<160)other.hp-=500;
  s.shake=11;plot(s,z,'#ff9d50',32);return true;
 }
 if(spec.catapult&&z.specialTimer<=0){
  const choices=[];for(let c=0;c<BOARD.cols;c++)if(s.grid[z.row][c]&&
    !protectedByUmbrella(s,z.row,c,getPlant))choices.push(c);
  if(choices.length){
   const targetCol=rand(choices);
   z.catapultFx=.55; // visual release pulse; existing instantaneous damage is unchanged
   z.catapultStartX=z.x;z.catapultTargetX=BOARD.x+(targetCol+.5)*BOARD.cw;
   damagePlantFromSpecial(s,z.row,targetCol,120);
   particles(s,BOARD.x+(targetCol+.5)*BOARD.cw,BOARD.y+(z.row+.55)*BOARD.ch-35,'#d6bda0',10);
  }else showCoveredDefense(s,s.grid[z.row].flatMap((p,c)=>p?[{r:z.row,c}]:[]),getPlant);
  z.specialTimer=4.5;
 }
 if(spec.bungee){
  if(z.specialTimer<=0){
   const candidates=[];for(let r=0;r<s.grid.length;r++)for(let c=0;c<BOARD.cols;c++)if(s.grid[r][c]&&!windInvincible(s,r,c)&&!protectedByUmbrella(s,r,c,getPlant))candidates.push({r,c});
   if(candidates.length){
    const cell=rand(candidates),p=s.grid[cell.r][cell.c];if(!guardianDamage?.(p,cell.r,cell.c,p.hp)){if(getPlant(p?.id)?.giant&&removePlant)removePlant(s,cell.r,cell.c,p);else s.grid[cell.r][cell.c]=null;}
    particles(s,BOARD.x+(cell.c+.5)*BOARD.cw,BOARD.y+(cell.r+.55)*BOARD.ch,'#f6d982',18);
   }else showCoveredDefense(s,s.grid.flatMap((row,r)=>row.flatMap((p,c)=>p?[{r,c}]:[])),getPlant);
   z.hp=0;return true;
  }
  return true;
 }
 if(spec.iceTrail&&z.type==='zomboni'){
  // One crush per cell traversed; a second vehicle can hit the occupant
  // later. Do not remove both the pumpkin shell and its occupant at once.
  if(col<0||col>=BOARD.cols)z.crushCell=-1;
  else{
   const cell=z.row*BOARD.cols+col;
   if(z.crushCell!==cell){
    z.crushCell=cell;
    if(nearby&&(!getPlant(nearby.id)?.crushImmune||nearby.cover>0)){
     if(guardianDamage?.(nearby,z.row,col,nearby.hp)){plot(s,z,'#b9d69e',8);return true;}
     if(windInvincible(s,z.row,col)){z.x+=BOARD.cw*.3;return true;}
     if(windProtection(s,z.row,col).scale<1){damagePlantFromSpecial(s,z.row,col,nearby.cover>0?nearby.cover:nearby.hp);plot(s,z,'#b9d69e',8);return true;}
     if(nearby.id==='fortress-nut'){z.x+=BOARD.cw*.75;plot(s,z,'#b9d69e',16);return true;
     }else if(nearby.id==='giant-spikerock'){damagePlantFromSpecial(s,z.row,col,50,true);z.hp=0;plot(s,z,'#b9d69e',16);return true;
     }else if(nearby.pumpkinShell&&nearby.cover>0){
      nearby.cover=0;nearby.pumpkinShell=false;nearby.hurtFx=.26;
      plot(s,z,'#ffac5d',12);
     }else if(nearby.id==='travel-flying-phoenix'){
     }else if(nearby.id==='travel-steel-nut'){damagePlantFromSpecial(s,z.row,col,500,true);z.hp=0;plot(s,z,'#b9d69e',16);return true;
     }else if(['travel-butter-spike','travel-cornveyor','travel-bamboom'].includes(nearby.id)){
      if(nearby.id==='travel-cornveyor')damagePlantFromSpecial(s,z.row,col,10,true);
     }else if(['spikeweed','spikerock','spikerock-upgrade','travel-ice-rock','travel-fire-rock','travel-steel-rock'].includes(nearby.id)){
      // Confirmed base spikeweed and spikerock tire-puncture rule.
      // Other spike fusions need individual verification.
      damagePlantFromSpecial(s,z.row,col,50,true);
      z.hp=0;plot(s,z,'#b9d69e',12);return true;
     }else{
      if(getPlant(nearby.id)?.giant&&removePlant)removePlant(s,z.row,col,nearby);else s.grid[z.row][col]=null;
      plot(s,z,'#b9d69e',8);
     }
    }
   }
   // Cell-sized ice terrain refreshes while the vehicle crosses the cell.
   // Keep the old row/x/life shape for rendering and existing saves.
   s.iceTrails??=[];
   const trail=s.iceTrails.find(t=>t.row===z.row&&Math.floor((t.x-BOARD.x)/BOARD.cw)===col);
   if(trail){trail.x=center;trail.life=30;}
   else s.iceTrails.push({row:z.row,x:center,life:30});
  }
 }
 if(spec.boss&&z.specialTimer<=0){
  const row=Math.floor(Math.random()*5);
  if(Math.random()<.65){
   spawn(s,row,rand(['cone','bucket','football','imp']),z.x+35);
  }else{
   for(let c=0;c<BOARD.cols;c++)if(s.grid[row][c]&&Math.random()<.32)damagePlantFromSpecial(s,row,c,220);
   s.screenFlash=.5;
  }
  z.specialTimer=4;
 }
 if(spec.newspaper&&z.armor<=0)z.speed=30;
 return false;
}
export function pickEndlessEnemy(wave){
 const pool=['normal','normal','normal','flag','cone','newspaper'];
 if(wave>=2)pool.push('pole','screen','ducky','backup','dancer');
 if(wave>=3)pool.push('bucket','balloon','pogo','football','snorkel','jack','dolphin');
 if(wave>=4)pool.push('digger','ladder','catapult','zomboni','bobsled','bungee');
 if(wave>=5)pool.push('garg','imp','yeti');
 if(wave>=7)pool.push('football','garg','jack','bungee');
 return rand(pool);
}

