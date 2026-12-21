import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {artStatus} from '../src/art-audit.js';

globalThis.Image=class{
 constructor(){this.naturalWidth=0;this.naturalHeight=0;this.decoding='';this.onload=null;this.onerror=null;}
 set src(value){this.naturalWidth=1024;this.naturalHeight=7424;queueMicrotask(()=>this.onload?.());}
};
const portraits=await import('../src/bwiki-portraits.js');
await new Promise(resolve=>setTimeout(resolve,0));
const {BWIKI_PORTRAIT_IDS,BWIKI_ACTIVE_IDS,BWIKI_PORTRAIT_SOURCES,BWIKI_VISUAL_ROUTE,bwikiArtStatus,isBwikiPortrait,isBwikiPortraitReady,bwikiPortraitStatus,bwikiPortraitRect,drawBwikiPortrait}=portraits;

function record(){
 let depth=0;const calls=[];
 const c=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0)}},{
  get(o,k){if(k in o)return o[k];return(...a)=>{for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));calls.push([k,...a]);};},
  set(o,k,v){o[k]=v;return true;}
 });
 return {c,calls,depth:()=>depth};
}

// art-audit labels these four legacy base plants as dedicated/base, but their
// actual render hook is the low-detail R257Legacy fallback, so official portraits
// replace only that fallback (the hook-order test below guards dedicated HD art).
const STALE_AUDIT_LABELS=new Set(['seashroom','plantern','gloom','cattail']);
test('BWIKI atlas keeps one hundred thirteen traced tiles and eighty-six active fallback routes',()=>{
 assert.equal(BWIKI_PORTRAIT_IDS.length,113);
 assert.equal(new Set(BWIKI_PORTRAIT_IDS).size,113);
 assert.equal(BWIKI_ACTIVE_IDS.length,86);
 for(const id of BWIKI_PORTRAIT_IDS){
  const active=BWIKI_ACTIVE_IDS.includes(id);
  assert.equal(isBwikiPortrait(id),active,id);
  if(STALE_AUDIT_LABELS.has(id))assert.ok(['base','dedicated'].includes(artStatus(id)),id+' audit label stale');
  else assert.equal(artStatus(id),'fallback',id+' must not replace dedicated artwork');
  assert.equal(bwikiArtStatus(id),active?'原版立绘':'专属优先',id);
  const src=BWIKI_PORTRAIT_SOURCES[id];
  assert.ok(src?.name&&src.page.startsWith('https://wiki.biligame.com/pvzrh/'),id);
  assert.ok(src.asset.startsWith('https://patchwiki.biligame.com/images/pvzrh/')&&src.asset.endsWith('.png'),id);
  const rect=bwikiPortraitRect(id);
  assert.ok(Array.isArray(rect)&&rect.length===4&&rect.every(Number.isInteger),id);
  assert.ok(rect[2]>0&&rect[3]>0&&rect[0]>=0&&rect[0]+rect[2]<=1024&&rect[1]>=0&&rect[1]+rect[3]<=7424,id);
 }
 assert.equal(isBwikiPortrait('pea'),false);
 assert.equal(isBwikiPortrait('three-special'),false,'dedicated HD art must win');
 assert.equal(bwikiArtStatus('three-special'),'专属优先');
 assert.equal(bwikiArtStatus('pea'),'未登记');
 assert.equal(BWIKI_VISUAL_ROUTE,'R2-69 原版立绘');
 assert.equal(isBwikiPortraitReady(),true);
 assert.deepEqual(bwikiPortraitStatus(),{loaded:true,failed:false,tiles:113,active:86,width:1024,height:7424});
 assert.equal(bwikiPortraitRect('frozen-pear')[1],512,'second batch keeps the four-column grid');
});

test('BWIKI atlas is a separate lossless WebP resource',()=>{
 const bytes=readFileSync(new URL('../assets/fusion-portraits.webp',import.meta.url));
 assert.equal(bytes.toString('ascii',0,4),'RIFF');
 assert.equal(bytes.toString('ascii',8,12),'WEBP');
 assert.ok(bytes.length>100000);
 const protectedAtlas=readFileSync(new URL('../assets/plants-49.webp',import.meta.url));
 assert.ok(protectedAtlas.length>0);
});

test('BWIKI portraits draw distinct animated poses without mutating plant state',()=>{
 const signatures=new Set();
 for(const id of BWIKI_PORTRAIT_IDS){
  const p={id,age:0,attackFx:0,hurtFx:0,hp:300,maxHp:300};
  const before=structuredClone(p),a=record(),b=record();
  assert.equal(drawBwikiPortrait(a.c,{...p,age:.4},.4,false),true,id);
  assert.equal(drawBwikiPortrait(b.c,{...p,age:.95},.95,false),true,id);
  assert.equal(a.depth(),0,id);assert.equal(b.depth(),0,id);
  assert.ok(a.calls.some(call=>call[0]==='drawImage'),id);
  assert.deepEqual(p,before,id);
  assert.notDeepEqual(a.calls,b.calls,id+' should animate');
  signatures.add(JSON.stringify(a.calls));
 }
 assert.equal(signatures.size,BWIKI_PORTRAIT_IDS.length);
 assert.equal(drawBwikiPortrait(record().c,{id:'pea'}),false);
});

test('BWIKI hook replaces only the lowest generic fallback, after dedicated art',()=>{
 const render=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(render.includes("import {isBwikiPortrait,drawBwikiPortrait} from './bwiki-portraits.js';"));
 const atlas=render.indexOf('PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite');
 const bwiki=render.indexOf('isBwikiPortrait(p.id)&&(raster=drawBwikiPortrait');
 const legacy=render.indexOf('drawR257Legacy(c,p,time,prefersReducedMotion)');
 assert.ok(atlas>0&&bwiki>atlas&&legacy>bwiki,'hook order must preserve dedicated and base art');
});
