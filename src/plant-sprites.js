/**
 * Alpha 0.8 — complete base-plant raster atlas.
 * All 49 base plants have a dedicated transparent 256×256 tile.
 * Fusion species resolve their materials recursively and show a branched,
 * smaller companion illustration in addition to their existing effects.
 * The original Canvas artwork remains an asset-loading fallback.
 */
import {getPlant} from './model.js';
import {basePlantPartsPose} from './animation.js';

const IDS=[
 'pea','sun','cherry','wall','potato','chomper','puff','fume','ice-shroom','squash','threepeater','jalapeno','spikeweed','torch','cabbage','melon',
 'hypno','scaredy','doom','cactus','blover','starfruit','pumpkin','magnet','kernel','garlic','marigold','tallnut','spikerock',
 'snowpea','repeater-base','sunshroom-base','gravebuster','lilypad','tangle','seashroom','plantern','splitpea-base','flowerpot','coffeebean',
 'umbrella','gatling-base','twin-base','gloom','cattail','wintermelon','goldmagnet','cobcannon','imitater'
];
export const PLANT_ATLAS_IDS=Object.freeze(IDS);
const indexById=new Map(IDS.map((id,i)=>[id,i]));
const lowPlants=new Set(['potato','puff','spikeweed','spikerock','lilypad','tangle','seashroom','flowerpot','coffeebean','pumpkin']);
const tallPlants=new Set(['tallnut','cactus','scaredy','cobcannon','torch']);
const widePlants=new Set(['spikeweed','spikerock','lilypad','tangle','cobcannon','twin-base','melon','wintermelon']);
const tile=256,columns=7;
// Measured from the existing local RGBA atlas, not hand-guessed. Each
// rectangle excludes transparent padding while retaining connected details.
const CONTENT_BOUNDS=Object.freeze([[44,59,192,186],[43,39,179,201],[19,46,218,192],[41,28,176,217],[31,79,190,150],[30,38,189,196],[75,87,127,125],[28,41,202,183],[20,34,207,194],[34,34,185,198],[33,34,192,190],[66,26,146,222],[23,110,215,104],[33,31,206,198],[17,37,222,185],[17,29,213,193],[30,26,196,222],[47,26,161,222],[17,27,222,221],[48,26,160,222],[50,26,156,222],[36,26,184,222],[19,26,218,222],[56,26,143,222],[63,26,129,222],[34,26,187,222],[42,26,172,222],[51,26,154,222],[17,133,222,115],[44,59,192,186],[27,71,187,167],[30,26,196,222],[22,26,211,222],[17,104,222,144],[24,26,207,222],[30,26,196,222],[65,26,125,222],[0,59,236,186],[21,26,214,222],[26,26,204,222],[18,26,220,222],[44,43,192,202],[21,74,213,156],[17,68,222,180],[61,26,133,222],[17,29,213,193],[27,26,201,222],[17,68,222,180],[29,26,198,222]]);
export function plantContentRect(id){const i=indexById.get(id);if(i===undefined)return null;const [x,y,w,h]=CONTENT_BOUNDS[i];return [(i%columns)*tile+x,Math.floor(i/columns)*tile+y,w,h];}
let loaded=false;
let failed=false;
const atlas=typeof Image==='undefined'?null:new Image();
if(atlas){
 atlas.decoding='async';
 atlas.onload=()=>{loaded=atlas.naturalWidth===1792&&atlas.naturalHeight===1792;failed=!loaded;};
 atlas.onerror=()=>{failed=true;loaded=false;};
 atlas.src=new URL('../assets/plants-49.webp',import.meta.url).href;
}
export const isPlantAtlasReady=()=>loaded&&!failed;
export const plantAtlasStatus=()=>({loaded:isPlantAtlasReady(),failed,tiles:IDS.length});
function rootsOf(id,depth=0){
 if(indexById.has(id))return [id];
 if(depth>=12)return [];
 const spec=getPlant(id);
 if(!spec||!Array.isArray(spec.inputs))return [];
 return spec.inputs.flatMap(input=>rootsOf(input,depth+1)).slice(0,24);
}
export function resolvePlantRoots(specOrId){
 const spec=typeof specOrId==='string'?getPlant(specOrId):specOrId;
 if(!spec)return [];
 const parts=Array.isArray(spec.parts)&&spec.parts.length?spec.parts:
  Array.isArray(spec.inputs)&&spec.inputs.length?spec.inputs:[spec.id];
 return parts.flatMap(x=>rootsOf(x)).slice(0,24);
}
export function resolvePlantSpriteId(specOrId){
 const roots=resolvePlantRoots(specOrId);
 return roots.length?roots[0]:null;
}
function rectOf(id){
 const i=indexById.get(id);
 return i===undefined?null:[(i%columns)*tile,Math.floor(i/columns)*tile,tile,tile];
}
export const plantTileRect=id=>rectOf(id);
function sizeFor(id){
 const low=lowPlants.has(id),tall=tallPlants.has(id),wide=widePlants.has(id);
 return {width:wide?136:low?105:tall?114:106,height:low?78:tall?143:119};
}
function fitTile(id,width,height){const rect=plantContentRect(id);if(!rect)return null;const scale=Math.min(width/rect[2],height/rect[3]);return {rect,w:rect[2]*scale,h:rect[3]*scale,scale};}
function drawTile(c,id,x,y,width,height){
 const f=fitTile(id,width,height);
 if(!isPlantAtlasReady()||!f||typeof c.drawImage!=='function')return false;
 c.drawImage(atlas,...f.rect,x+(width-f.w)/2,y+height-f.h,f.w,f.h);
 return true;
}
function drawStarterLayers(c,spec,id,width,height,time){
 if(spec?.id!==id||!['pea','sun'].includes(id)||!c.translate||!c.rotate||!c.scale)return false;
 const f=fitTile(id,width,height),[sx,sy,sw,sh]=f.rect,k=f.scale;
 // Seam is at the neck in the base atlas. Draw the anchored stem and
 // leaves first, then the separately posed head with a small overlap.
 const split=(id==='pea'?166:160)-CONTENT_BOUNDS[indexById.get(id)][1];
 const seam=Math.max(12,Math.min(sh-12,split)),bottomStart=seam-6;
 const left=-f.w/2,top=3-f.h,hinge=top+seam*k;
 c.drawImage(atlas,sx,sy+bottomStart,sw,sh-bottomStart,left,top+bottomStart*k,f.w,(sh-bottomStart)*k);
 const pose=basePlantPartsPose(spec,time,false);
 c.save();c.translate((id==='pea'?pose.headX:0)+pose.stemX*.35,hinge);c.rotate(pose.headAngle*.55);c.scale(pose.headScaleX,pose.headScaleY);
 c.drawImage(atlas,sx,sy,sw,seam+3,left,-seam*k,f.w,(seam+3)*k);c.restore();return true;
}
// R2-26: articulated motion for the complete Fusion-style legacy atlas.
// Each plant is still one shared WebP atlas; two clipped drawImage regions
// animate the upper organ against a planted lower stem without per-frame paths.
const MOTION_SPLIT=Object.freeze({
 'wall':.84,'puff':.66,'fume':.66,'ice-shroom':.66,'squash':.70,
 'threepeater':.63,'jalapeno':.72,'spikeweed':.78,'torch':.70,
 'cabbage':.67,'melon':.64,'hypno':.66,'scaredy':.66,'doom':.66,
 'cactus':.70,'blover':.72,'starfruit':.70,'pumpkin':.82,'magnet':.70,
 'kernel':.65,'garlic':.82,'marigold':.72,'tallnut':.84,'spikerock':.78,
 'snowpea':.65,'repeater-base':.64,'sunshroom-base':.66,'gravebuster':.66,
 'lilypad':.76,'tangle':.72,'seashroom':.66,'plantern':.72,
 'splitpea-base':.64,'flowerpot':.82,'coffeebean':.74,'umbrella':.68,
 'gatling-base':.63,'twin-base':.70,'gloom':.66,'cattail':.70,
 'wintermelon':.65,'goldmagnet':.72,'cobcannon':.63,'imitater':.66
});
function drawAnimatedTile(c,id,x,y,width,height,time,p,reducedMotion=false){
 const f=fitTile(id,width,height);
 if(!isPlantAtlasReady()||!f||typeof c.drawImage!=='function')return false;
 if(!['save','restore','translate','rotate','scale'].every(k=>typeof c[k]==='function'))return drawTile(c,id,-width/2,-height+3,width,height);
 const [sx,sy,sw,sh]=f.rect,k=f.scale,left=x-f.w/2,top=y-f.h+3;
 const t=Number.isFinite(p?.age)?p.age:time,phase=(indexById.get(id)||0)*.73;
 const idle=reducedMotion?0:Math.sin(t*2.25+phase);
 const attack=clamp01((p?.attackFx||0)/.24),hurt=clamp01((p?.hurtFx||0)/.26);
 const recoil=attack*((id.includes('gatling')||id.includes('repeater')||id.includes('cob'))?0.14:0.095);
 const stemX=idle*1.8-hurt*2.5;
 const headY=(reducedMotion?0:Math.sin(t*3.1+phase*.7)*1.8)-attack*3.2+hurt*1.4;
 const headAngle=(reducedMotion?0:idle*.052)-recoil+(hurt?Math.sin(t*48+phase)*.025*hurt:0);
 const breathX=1+(reducedMotion?0:idle*.012)+attack*.025;
 const breathY=1-(reducedMotion?0:idle*.009)-attack*.018;
 const ratio=MOTION_SPLIT[id]??null;
 if(ratio===null){
  c.save();c.translate(x+stemX,y+headY);c.rotate(headAngle*.65);c.scale(breathX,breathY);
  c.drawImage(atlas,...f.rect,-f.w/2,-f.h+3,f.w,f.h);c.restore();return true;
 }
 const cut=Math.max(8,Math.min(sh-8,Math.round(sh*ratio))),overlap=4;
 // Fixed lower organ / root. The overlapping source pixels hide seams at the joint.
 c.drawImage(atlas,sx,sy+cut-overlap,sw,sh-cut+overlap,
  left,top+(cut-overlap)*k,f.w,(sh-cut+overlap)*k);
 // Head, cap, flower, cannon or upper branch moves independently at its hinge.
 const pivotX=x+stemX,pivotY=top+cut*k;
 c.save();c.translate(pivotX,pivotY);c.rotate(headAngle);c.scale(breathX,breathY);c.translate(-pivotX,-pivotY);
 c.drawImage(atlas,sx,sy,sw,cut+overlap,left+stemX,top+headY*.55,f.w,(cut+overlap)*k);
 c.restore();return true;
}

export function drawPlantSprite(c,spec,time=0,reducedMotion=false){
 const id=resolvePlantSpriteId(spec);
 if(!id||!isPlantAtlasReady())return false;
 const {width,height}=sizeFor(id);
 c.save();
 const yBounce=Math.sin(time*2.4)*1.5;
 const drawn=drawStarterLayers(c,spec,id,width,height,time)||drawAnimatedTile(c,id,0,yBounce,width,height,time,spec,reducedMotion);
 c.restore();
 return drawn;
}
/**
 * Only extra materials become compact offshoots; the source material remains
 * the large main illustration. Deep fusions use the last two leaf materials.
 * No changes are made to planting, combat, or save-state objects.
 */
export function drawFusionSpriteParts(c,spec,time=0){
 if(!isPlantAtlasReady())return false;
 const roots=resolvePlantRoots(spec);
 if(roots.length<2)return false;
 const extras=roots.slice(1).slice(-2),count=extras.length;
 c.save();
 extras.forEach((id,i)=>{
  const x=count===1?38:(i===0?-39:39);
  const y=count===1?-83:(i===0?-87:-84);
  const wave=Math.sin(time*2.2+i*1.7)*2;
  c.beginPath();
  c.moveTo(-1,-31);
  c.bezierCurveTo(x*.28,-42,x*.9,-67,x,y+21);
  c.strokeStyle='#2e5b36';
  c.lineWidth=8;c.lineCap='round';c.stroke();
  c.beginPath();
  c.moveTo(-1,-31);
  c.bezierCurveTo(x*.28,-42,x*.9,-67,x,y+21);
  c.strokeStyle='#9ccc65';c.lineWidth=3;c.stroke();
  c.beginPath();
  c.ellipse(x*.63,-62,14,6,-.5,0,Math.PI*2);
  c.fillStyle='#76b052';c.fill();
  const w=count===1?56:49,h=count===1?64:58;
  drawTile(c,id,x-w/2,y-h/2+wave,w,h);
  c.beginPath();c.arc(x+9,y-28+wave,2.7,0,Math.PI*2);
  c.fillStyle='#fff2bd';c.fill();
 });
 c.restore();
 return true;
}

// R16C: use the project's existing original HD atlas, not external game sprites.
// Tile-space pivots are measured from the actual local illustration. Cropped
// organs overlap at their joints; idle and event motion are provisional.
export const STARTER_ART_IDS=Object.freeze(['pea','sun','cherry','wall','potato','chomper']);
const starterIds=new Set(STARTER_ART_IDS);
const clamp01=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export function starterPose(p={},time=0,reduced=false){
 const t=Number.isFinite(p.age)?p.age:time,a=clamp01((p.attackFx||0)/.24),bite=clamp01((p.attackFx||0)/.3);
 const idle=reduced?0:Math.sin(t*2.5),shoot=reduced?0:a,chew=!reduced&&p.digestTimer>0?Math.sin(t*9):0;
 const fuse=p.id==='cherry'&&Number.isFinite(p.fuseTimer)?clamp01(1-p.fuseTimer/.7):0;
 return {idle,shoot,bite:reduced?0:bite,chew,fuse:reduced?0:fuse,armed:p.age>=(p.armedAt??16),damage:p.maxHp>0?p.hp/p.maxHp:1,production:reduced?0:clamp01(((p.sunTimer||0)-24.4)/.6)};
}
function atlasPart(c,id,polygon,pivot=[0,0],dx=0,dy=0,angle=0,sx=1,sy=1){
 const r=rectOf(id);c.save();c.translate(pivot[0]+dx,pivot[1]+dy);c.rotate(angle);c.scale(sx,sy);c.translate(-pivot[0],-pivot[1]);
 c.beginPath();polygon.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();c.drawImage(atlas,...r,0,0,256,256);c.restore();
}
const area=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
function crack(c,points){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineCap='round';c.lineJoin='round';c.strokeStyle='#76501c';c.lineWidth=4;c.stroke();c.strokeStyle='#e8ba6a';c.lineWidth=1.2;c.stroke();}
export function drawStarterPlant(c,p,time=0,reduced=false){
 const id=p?.id;if(!starterIds.has(id)||!isPlantAtlasReady()||typeof c.clip!=='function'||typeof c.drawImage!=='function')return false;
 const q=starterPose(p,time,reduced),size=sizeFor(id),f=fitTile(id,size.width,size.height),bounds=CONTENT_BOUNDS[indexById.get(id)],k=f.scale;
 c.save();c.translate(-f.w/2-bounds[0]*k,3-f.h-bounds[1]*k);c.scale(k,k);
 const part=(poly,pivot,dx,dy,a,sx,sy)=>atlasPart(c,id,poly,pivot,dx,dy,a,sx,sy);
 if(id==='pea'||id==='sun'){
  const pea=id==='pea',seam=pea?154:177;
  part(area(0,seam-7,256,263-seam),[128,247],0,0,q.idle*.018,1,1);
  // Head remains connected to the fixed foot and the neck. Flatten the
  // sunflower disk toward the older gameplay silhouette, not a tall circle.
  part(area(0,0,256,seam+7),[128,seam],q.idle*3-(pea?q.shoot*9:0),0,q.idle*.045-(pea?q.shoot*.025:0),1+(pea?q.shoot*.065:q.production*.035),pea?1-q.shoot*.045:.87+q.production*.03);
 }else if(id==='cherry'){
  // Each fruit has a separate pivot at the stalk; the fork stays attached.
  const swell=1+q.fuse*.065,tilt=q.idle*.018;
  part(area(0,126,129,130),[85,137],0,0,-tilt,swell,swell);
  part(area(127,126,129,130),[169,138],0,0,tilt,swell,swell);
  part(area(0,0,256,145),[128,137],0,0,tilt*.35);
 }else if(id==='wall'){
  part(area(0,0,256,256),[128,128],0,q.idle*1.8,q.idle*.018,1+q.idle*.012,1-q.idle*.01);
  if(q.damage<2/3)crack(c,[[88,62],[82,78],[91,88],[80,111],[87,139],[80,157]]);
  if(q.damage<1/3){crack(c,[[196,127],[183,145],[194,161],[178,181],[184,205]]);crack(c,[[87,139],[109,153],[104,174]]);}
 }else if(id==='potato'){
  // The unarmed mine stays partly underground, with a dull metal switch.
  if(q.armed)part(area(0,0,256,256),[128,220],0,q.idle*1.5,q.idle*.02,1+q.idle*.01,1-q.idle*.01);
  else{
   part(area(0,139,256,117),[128,228],0,q.idle*1.2,q.idle*.018,1,.56);
   c.save();c.translate(128,189);c.fillStyle='#827f70';c.fillRect(-5,-22,10,24);const g=c.createRadialGradient(-3,-26,1,0,-23,13);g.addColorStop(0,'#f2f4ed');g.addColorStop(1,'#747c79');c.beginPath();c.arc(0,-24,12,0,Math.PI*2);c.fillStyle=g;c.fill();c.strokeStyle='#565c57';c.lineWidth=2;c.stroke();c.restore();
  }
 }else{
  // The rear purple head and plant foot stay anchored. Upper and lower
  // jaw masks meet at the rear hinge; digestion closes the mouth in pulses.
  part(area(0,172,256,84));part(area(0,0,102,182));
  const digest=p.digestTimer>0,idleJaw=reduced?0:Math.sin((p.age||time)*2.8)*.022,close=digest?.09+q.chew*.035:idleJaw,open=q.bite*.10;
  part([[92,0],[256,0],[256,113],[169,115],[151,128],[123,134],[101,125],[92,132]],[102,121],0,0,close-open);
  part([[92,123],[101,120],[123,128],[151,123],[169,110],[256,108],[256,186],[92,186]],[102,121],0,0,-close*.8+open*.7);
 }
 c.restore();return true;
}
