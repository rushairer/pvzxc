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
export function drawPlantSprite(c,spec,time=0){
 const id=resolvePlantSpriteId(spec);
 if(!id||!isPlantAtlasReady())return false;
 const {width,height}=sizeFor(id);
 c.save();
 const yBounce=Math.sin(time*2.4)*1.5;
 const drawn=drawStarterLayers(c,spec,id,width,height,time)||drawTile(c,id,-width/2,-height+yBounce+3,width,height);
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
