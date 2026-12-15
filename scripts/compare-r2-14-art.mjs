// Verify all preexisting plant drawing instructions and model data against a local checkout of the exact baseline.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {VISUAL_AUDIT} from '../src/visual-audit.js';
import {createPlant,getPlant,RECIPES} from '../src/model.js';
import {paintPlant} from '../src/render.js';
const root=process.argv[2];if(!root)throw Error('Provide the verified baseline checkout path');
const mod=path=>import(pathToFileURL(resolve(root,path)).href);
const oldAudit=await mod('src/visual-audit.js'),oldModel=await mod('src/model.js'),oldRender=await mod('src/render.js');
function draw(renderer,plant,pose){let depth=0;const calls=[];const gradient=(...a)=>{calls.push(['gradient',...a]);return {addColorStop(...b){calls.push(['stop',...b]);}}};const c=new Proxy({globalAlpha:1,save(){depth++;calls.push(['save']);},restore(){depth--;calls.push(['restore']);},createLinearGradient:gradient,createRadialGradient:gradient},{get(o,k){if(k in o)return o[k];return (...a)=>calls.push([String(k),...a.map(x=>typeof x==='object'?String(x):x)]);},set(o,k,v){o[k]=v;if(typeof v==='string'||typeof v==='number')calls.push(['set',String(k),v]);return true;}});Object.assign(plant,pose);const copy=structuredClone(plant);renderer(c,plant,130,200,1,.4);assert.equal(depth,0,plant.id);assert.deepEqual(plant,copy,plant.id);return calls;}
const oldIds=oldAudit.VISUAL_AUDIT.filter(x=>x.kind==='plant').map(x=>x.id);const ids=new Set(VISUAL_AUDIT.filter(x=>x.kind==='plant').map(x=>x.id));
const poses=[{age:.4},{age:1.2,attackFx:.24,squashWindup:.45},{age:2,hurtFx:.26}];
const random=Math.random;Math.random=()=>.42;
try{for(const id of oldIds){assert.ok(ids.has(id),id);assert.deepEqual(getPlant(id),oldModel.getPlant(id),id);for(const pose of poses)assert.deepEqual(draw(paintPlant,createPlant(id),pose),draw(oldRender.paintPlant,oldModel.createPlant(id),pose),id);}}finally{Math.random=random;}
assert.deepEqual(RECIPES.slice(0,oldModel.RECIPES.length),oldModel.RECIPES);console.log(JSON.stringify({protectedPlants:oldIds.length,matchedDrawTraces:oldIds.length*poses.length,unchangedRecipes:oldModel.RECIPES.length,newPlants:ids.size-oldIds.length}));
