import {ULTIMATE_MAGNETIC_MINE} from './r2-114-magnetic-series.js';
import {createPlant,getPlant} from './model.js';
import {paintPlant} from './render.js?v=r116';
import {travelTarget} from './r52-data.js';

// Draw the same production plant as the battlefield, then fit its opaque
// bounds into a square portrait. Separate canvases keep DOM ownership local.
const SIZE=112, PAD=384, LIMIT=160, cache=new Map();
let scratch=null, observer=null, installed=false;
export function representativePlants(level){
 const deck=level?.deckIds||[];
 const preferred=level?.classic?({
  'classic-survival':['sun','pea','wall','gatling-pea'],
  'classic-guard':['wall','cherry','gatling-pea','melon'],
  'classic-speed':['pea','cherry','gatling-pea','ice-shroom'],
  'classic-inferno':['gatling-pea','melon','wall','ice-shroom'],
  'classic-curse':['melon','ice-shroom','cherry','wall'],
  'classic-invest':['sun','melon','gatling-pea','pea']
 }[level.branch]||[]).filter(id=>deck.includes(id)):[];
 const terrain=(level?.map==='pool'||level?.map==='fog')?['lilypad']:level?.map==='roof'?['flowerpot']:level?.night?['puff']:[];
 return [...new Set([...(level?.required||[]),travelTarget(level?.id),...terrain.filter(id=>deck.includes(id)),...preferred,...deck,level?.reward].filter(id=>typeof id==='string'&&getPlant(id)))].slice(0,4);
}
function raster(id){
 if(cache.has(id)){const hit=cache.get(id);cache.delete(id);cache.set(id,hit);return hit;}
 if(!scratch){scratch=document.createElement('canvas');scratch.width=scratch.height=PAD;}
 const c=scratch.getContext('2d',{willReadFrequently:true});if(!c?.getImageData)return null;
 c.clearRect(0,0,PAD,PAD);const p=createPlant(id);p.age=22;if(id===ULTIMATE_MAGNETIC_MINE)p.xcMagSurfaced=true;
 paintPlant(c,p,PAD/2,PAD-85,1,0);
 const {data}=c.getImageData(0,0,PAD,PAD);let left=PAD,top=PAD,right=-1,bottom=-1;
 for(let y=0;y<PAD;y++)for(let x=0;x<PAD;x++)if(data[(y*PAD+x)*4+3]>8){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
 if(right<left)return null;
 const out=document.createElement('canvas');out.width=out.height=SIZE;const g=out.getContext('2d');
 const w=right-left+1,h=bottom-top+1,k=Math.min((SIZE-8)/w,(SIZE-8)/h);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(scratch,left,top,w,h,(SIZE-w*k)/2,(SIZE-h*k)/2,w*k,h*k);
 // The renderer's atlas images are asynchronous. Never permanently cache the
 // interim fallback before they have loaded.
 if(document.readyState==='complete'){cache.set(id,out);if(cache.size>LIMIT)cache.delete(cache.keys().next().value);}
 return out;
}
function draw(canvas){
 const c=canvas.getContext('2d');if(!c?.drawImage)return;
 const picture=raster(canvas.dataset.portraitId);if(!picture)return;
 c.clearRect(0,0,SIZE,SIZE);c.drawImage(picture,0,0);canvas.dataset.portraitReady='true';
}
function enqueue(canvas){
 if(!installed){installed=true;
  if(typeof IntersectionObserver==='function')observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){observer.unobserve(e.target);draw(e.target);}else if(!e.target.isConnected)observer.unobserve(e.target);}}, {rootMargin:'100px'});
  if(typeof window!=='undefined')window.addEventListener('load',()=>{cache.clear();for(const c of document.querySelectorAll?.('canvas[data-portrait-id]')||[])if(c.dataset.portraitReady)draw(c);},{once:true});
 }
 if(observer)observer.observe(canvas);else draw(canvas);
}
export function clearPortraits(root){for(const c of root.querySelectorAll?.('canvas[data-portrait-id]')||[])observer?.unobserve(c);}
export function plantPortrait(id){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=SIZE;canvas.className='menu-portrait';canvas.dataset.portraitId=id;
 canvas.setAttribute('aria-label',getPlant(id).name+'立绘');canvas.setAttribute('role','img');enqueue(canvas);return canvas;
}
export function setLevelPortraits(button,level){
 const ids=representativePlants(level);const row=document.createElement('span');row.className='level-portraits';
 for(const id of ids)row.append(plantPortrait(id));button.append(row);
}
