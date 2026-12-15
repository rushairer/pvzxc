// Optional native Canvas verification (skia-canvas required only for this audit).
// Production paintPlant and loaded atlas files are used, without a browser or DOM.
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const {Canvas,Image}=createRequire(import.meta.url)('skia-canvas');
const images=[];globalThis.Image=class extends Image{set src(v){super.src=v.startsWith('file:')?fileURLToPath(v):v;images.push(this);}get src(){return super.src;}get naturalWidth(){return this.width;}get naturalHeight(){return this.height;}};
globalThis.document={createElement:n=>{assert.equal(n,'canvas');return new Canvas(300,150);}};
const prior=process.argv[2],output=process.argv[3]||'verification-r2-18';if(!prior)throw Error('Provide verified prior checkout path');mkdirSync(output,{recursive:true});
const load=async root=>{const mod=p=>import(pathToFileURL(resolve(root,p)).href);return {audit:await mod('src/visual-audit.js'),model:await mod('src/model.js'),render:await mod('src/render.js'),atlas:await mod('src/plant-sprites.js')};};
const before=await load(prior),after=await load(process.cwd()),{R2_18_GARLIC_IDS:ids}=await import('../src/r2-18-garlic-art.js');
await Promise.all(images.map(i=>i.decode()));await new Promise(r=>setTimeout(r,100));assert.ok(before.atlas.isPlantAtlasReady()&&after.atlas.isPlantAtlasReady(),'actual raster atlas ready');
const poses=[{age:.4},{age:1.2,attackFx:.24},{age:2,hurtFx:.26}];
const cv=new Canvas(300,300),c=cv.getContext('2d');
function frame(set,id,pose){c.clearRect(0,0,300,300);const p=Object.assign(set.model.createPlant(id),pose),copy=structuredClone(p);set.render.paintPlant(c,p,150,218,1.35,.4);assert.deepEqual(p,copy,id);return Buffer.from(c.getImageData(0,0,300,300).data);}
const random=Math.random;Math.random=()=>.42;let protectedPlants=0,matched=0,changed=0;const newPortraits=new Set();const sheet=new Canvas(ids.length*240,3*230+30),g=sheet.getContext('2d');g.fillStyle='#f3f3eb';g.fillRect(0,0,sheet.width,sheet.height);g.font='15px sans-serif';g.textAlign='center';
try{for(const row of before.audit.VISUAL_AUDIT.filter(r=>r.kind==='plant')){const id=row.id;assert.deepEqual(after.model.getPlant(id),before.model.getPlant(id),id);if(ids.includes(id)){changed++;const imagesForPoses=poses.map(p=>frame(after,id,p));newPortraits.add(imagesForPoses[0].toString('base64'));for(const data of imagesForPoses){let n=0;for(let i=3;i<data.length;i+=4)if(data[i]>8){const k=(i-3)/4,x=k%300,y=Math.floor(k/300);assert.ok(x>1&&y>1&&x<298&&y<298,id+' clipped');n++;}assert.ok(n>1000,id+' blank');}assert.ok(!imagesForPoses[0].equals(imagesForPoses[1]),id+' attack pose');assert.ok(!imagesForPoses[0].equals(imagesForPoses[2]),id+' hurt pose');const x=ids.indexOf(id)*240;for(const [j,[set,pose]] of [[before,poses[0]],[after,poses[0]],[after,poses[1]]].entries()){const raw=frame(set,id,pose);if(j===1)assert.ok(!raw.equals(frame(before,id,poses[0])),id+' new visual');frame(set,id,pose);g.fillStyle='#aaca76';g.fillRect(x+3,j*230+27,234,206);g.drawImage(cv,0,0,300,300,x+17,j*230+15,206,206);}g.fillStyle='#142a23';g.fillText(after.model.getPlant(id).name,x+120,20);continue;}protectedPlants++;for(const pose of poses){const a=frame(before,id,pose),b=frame(after,id,pose);assert.ok(a.equals(b),id+' non-target pixels changed');matched++;}}}finally{Math.random=random;}
assert.deepEqual(before.model.RECIPES,after.model.RECIPES.slice(0,before.model.RECIPES.length));assert.equal(changed,ids.length);assert.equal(newPortraits.size,ids.length);writeFileSync(resolve(output,'garlic-before-after.png'),sheet.toBufferSync('png'));console.log(JSON.stringify({protectedPlants,matchedPixelFrames:matched,redrawn:changed,unchangedRecipes:before.model.RECIPES.length,atlasLoaded:true}));
