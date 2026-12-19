import {zombieLimbPose} from './animation.js';
/**
 * Original hand-painted character illustrations, isolated from the concept art.
 * One transparent atlas avoids extra fetches during gameplay.
 * Existing Canvas drawing functions remain fallback for all other units.
 */
const spriteRects = Object.freeze({
  sun:       [6,37,130,176],
  pea:       [148,52,130,161],
  wall:      [290,62,130,151],
  torch:     [432,61,130,152],
  chomper:   [575,32,128,181],
  starfruit: [716,77,130,136],
  normal:    [2,229,138,202],
  cone:      [156,221,113,210],
  bucket:    [300,221,110,210],
  pole:      [428,249,138,182]
});
const plants = Object.freeze({
  sun: [82,112],
  pea: [94,116],
  wall: [105,112],
  torch: [103,121],
  chomper: [97,130],
  starfruit: [112,110]
});
const zombies = Object.freeze({
  normal: [106,169],
  cone: [91,184],
  bucket: [91,183],
  pole: [132,174]
});
const image = typeof Image === 'undefined' ? null : new Image();
let ready=false;
let failed=false;
if(image){
 image.decoding='async';
 image.onload=()=>{ready=image.naturalWidth>=850&&image.naturalHeight>=430;};
 image.onerror=()=>{failed=true;};
 image.src=new URL('../assets/character-atlas.webp',import.meta.url).href;
}
export function isSpriteAtlasReady(){return ready&&!failed;}
export function spriteAtlasStatus(){return {ready:isSpriteAtlasReady(),failed};}
function draw(c,key,w,h,t=0){
 if(!isSpriteAtlasReady()||typeof c.drawImage!=='function')return false;
 const coords=spriteRects[key];if(!coords)return false;
 c.save();
 const bob=Math.sin(t*2.5)*1.25;
 c.drawImage(image,coords[0],coords[1],coords[2],coords[3],-w/2,-h+bob,w,h);
 c.restore();
 return true;
}
export function drawPlantSprite(c,plant,t=0){
 const primary=plant?.parts?.[0]||plant?.id;
 const dimensions=plants[primary];
 if(!dimensions)return false;
 return draw(c,primary,dimensions[0],dimensions[1],t);
}
// Second wave: 16 transparent 4×4 zombie illustrations. The four original
// sprites remain available when the larger atlas has not loaded.
export const ZOMBIE_ATLAS_IDS=Object.freeze([
 'normal','flag','cone','bucket',
 'pole','screen','newspaper','football',
 'dancer','backup','ladder','jack',
 'digger','balloon','snorkel','dolphin'
]);
const ZOMBIE_TILE=256;
const zombieTileIndex=new Map(ZOMBIE_ATLAS_IDS.map((id,i)=>[id,i]));
const zombieSizes=Object.freeze({
 normal:[108,176],flag:[112,205],cone:[105,189],bucket:[107,191],
 pole:[148,174],screen:[116,185],newspaper:[118,179],football:[133,186],
 dancer:[118,177],backup:[111,174],ladder:[142,191],jack:[112,178],
 digger:[118,181],balloon:[110,219],snorkel:[118,182],dolphin:[163,174]
});
const zombieAtlasImage=typeof Image==='undefined'?null:new Image();
let zombieReady=false,zombieFailed=false;
if(zombieAtlasImage){
 zombieAtlasImage.decoding='async';
 zombieAtlasImage.onload=()=>{
  zombieReady=zombieAtlasImage.naturalWidth===1024&&zombieAtlasImage.naturalHeight===1024;
  zombieFailed=!zombieReady;
 };
 zombieAtlasImage.onerror=()=>{zombieReady=false;zombieFailed=true;};
 zombieAtlasImage.src=new URL('../assets/zombies-16.webp',import.meta.url).href;
}
export function zombieAtlasStatus(){return {ready:zombieReady,failed:zombieFailed,count:ZOMBIE_ATLAS_IDS.length};}
export function zombieTileRect(type){
 const i=zombieTileIndex.get(type);
 return i===undefined?null:[(i%4)*ZOMBIE_TILE,Math.floor(i/4)*ZOMBIE_TILE,ZOMBIE_TILE,ZOMBIE_TILE];
}

// Retain the original bitmap pixels. Three joined body bands bend from
// the knees and waist instead of translating the whole character. The
// shared boundary positions keep the silhouette connected across a stride.
const FLOATING=new Set(['balloon','snorkel','dolphin']);
const WALK_PROFILES=Object.freeze({
 normal:[1,1,1],cone:[.88,.75,.9],bucket:[.78,.63,.85],
 flag:[.90,.70,1.02],pole:[1.12,1.12,1.12],screen:[.66,.38,.9],
 newspaper:[1.13,.78,1.1],football:[.74,.65,1.14],dancer:[1.45,1.3,1.25],
 backup:[1.34,1.12,1.2],ladder:[.68,.40,.92],jack:[1.2,1.03,1.2],digger:[.87,.75,.88]
});
export function atlasBodyPose(z,q,width,height){
 const [waist,head,knee]=WALK_PROFILES[z.type]||WALK_PROFILES.normal;
 const stride=q.step,up=Math.max(q.liftLeft,q.liftRight);
 const hit=q.stopped?0:Math.max(0,Math.min(1,(z.hitFx||0)/.26));
 const weightShift=(q.liftLeft-q.liftRight)*width*.009*knee;
 // Armor and carried objects remain attached to the shoulders; dancers
 // transfer more weight through the hips, and heavy walkers compress knees.
 const hip=stride*width*.027*waist+weightShift;
 const nod=(q.head*.025-stride*.008)*width*head;
 const crouch=up*height*.014*knee;
 const chew=q.bite*height*.008;
 return {x0:-nod-q.bite*width*.04+hit*width*.026,x1:hip-q.bite*width*.02+hit*width*.012,x2:-hip*.60*knee,
  y0:crouch*.45+q.bite*2+chew-hit*height*.009,y1:-crouch*.45+chew*.35,y2:-crouch*.80};
}
// Source and destination band geometry are invariant for all animation frames.
// Compute once for each atlas tile; no per-walker cut arrays or rounding.
const atlasGeometry=new Map(ZOMBIE_ATLAS_IDS.map(type=>{
 const tile=zombieTileRect(type),[sx,sy,sw,sh]=tile,[width,height]=zombieSizes[type];
 const cuts=[0,Math.round(sh*.43),Math.round(sh*.72),sh],unit=height/sh;
 const bands=cuts.slice(0,-1).map((start,i)=>{
  const end=cuts[i+1],a=Math.max(0,start-1),b=Math.min(sh,end+1);
  return {sx,sy:sy+a,sw,sh:b-a,left:-width/2,y:-height+a*unit,width,h:(b-a)*unit,top:-height+start*unit,invSpan:1/((end-start)*unit)};
 });
 return [type,{tile,width,height,bands}];
}));
function drawBand(c,b,x0,y0,x1,y1){
 const shear=(x1-x0)*b.invSpan,stretch=1+(y1-y0)*b.invSpan;
 c.save();c.transform(1,0,shear,stretch,x0-shear*b.top,y0-(stretch-1)*b.top);
 c.drawImage(zombieAtlasImage,b.sx,b.sy,b.sw,b.sh,b.left,b.y,b.width,b.h);
 c.restore();
}
function drawWalkerBands(c,g,z,q){
 const m=atlasBodyPose(z,q,g.width,g.height),b=g.bands;
 // Neighbouring bands share a boundary throughout the whole gait cycle.
 drawBand(c,b[0],m.x0,m.y0,m.x1,m.y1);
 drawBand(c,b[1],m.x1,m.y1,m.x2,m.y2);
 drawBand(c,b[2],m.x2,m.y2,0,0);
}
export function atlasFloatPose(z,q){
 if(q.stopped)return {bob:0,shear:0};
 const t=Number.isFinite(z.anim)?z.anim:0;
 const balloon=z.type==='balloon',dolphin=z.type==='dolphin',slow=z.slow>0?.58:1;
 const hit=Math.max(0,Math.min(1,(z.hitFx||0)/.26));
 return {bob:Math.sin(t*(balloon?2.1:dolphin?4.1:3.2))*(balloon?3.4:dolphin?2.9:1.65)*slow-q.bite*1.8+hit*.8,
  shear:Math.sin(t*(balloon?1.85:dolphin?4.1:3.2))*(balloon?.026:dolphin?.023:.016)*slow+q.bite*.025-hit*.012};
}
export function drawZombieSprite(c,z,t=0,reduced=false){
 const type=z?.type;
 const g=atlasGeometry.get(type);
 if(zombieReady&&g&&typeof c.drawImage==='function'){
  const {tile,width,height}=g;
  c.save();
  const q=zombieLimbPose(z,reduced);
  // Diggers reverse direction after surfacing on the defender's side.
  if(z.returning&&typeof c.scale==='function')c.scale(-1,1);
  if(!FLOATING.has(type)&&typeof c.transform==='function'&&(q.walking||q.bite>0||(!q.stopped&&z.hitFx>0))){
   drawWalkerBands(c,g,z,q);
  }else{
   const f=FLOATING.has(type)?atlasFloatPose(z,q):{bob:0,shear:0};
   if(f.shear&&typeof c.transform==='function')c.transform(1,0,f.shear,1,0,0);
   c.drawImage(zombieAtlasImage,...tile,-width/2,-height+f.bob,width,height);
  }
  c.restore();
  return true;
 }
 // Offline or image decode failure: keep existing four hand-painted sprites.
 const dimensions=zombies[type];if(!dimensions)return false;
 c.save();
 c.translate(reduced||z.frozen>0||z.butter>0?0:Math.sin((z.anim||0)*5)*1.6,0);
 const painted=draw(c,type,dimensions[0],dimensions[1],reduced||z.frozen>0||z.butter>0?0:(z.anim||0));
 c.restore();
 return painted;
}
export const SPRITE_ATLAS_IDS=Object.freeze({
 plants:Object.keys(plants),zombies:Object.keys(zombies)
});
