import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {versionSite,versionModuleImports,versionHtmlAssets} from '../scripts/version-pages.mjs';
test('R58 consistent SHA replaces both old versioned and unversioned local module URLs',()=>{
 const code="import {getPlant} from './model.js'; import {draw} from './render.js?v=r57'; export {a} from '../model.js'; import './startup.js'; const x=import('./extra.js?v=r56'); import x2 from 'https://example.org/x.js';";
 const next=versionModuleImports(code,'abcdef0');
 for(const path of ['./model.js','./render.js','../model.js','./startup.js','./extra.js'])assert.ok(next.includes(path+'?rev=abcdef0'));
 assert.ok(next.includes('https://example.org/x.js'));assert.ok(!next.includes('?v='));
 assert.equal(versionModuleImports(next,'abcdef0'),next);
 assert.equal(versionHtmlAssets('<link href="./styles.css?v=r57"><script src="./src/main.js"></script>','abcdef0'),'<link href="./styles.css?rev=abcdef0"><script src="./src/main.js?rev=abcdef0"></script>');
});
test('R58 deployment walks the complete local module graph and both HTML pages',async()=>{
 const root=await mkdtemp(join(tmpdir(),'pvzxc-version-'));
 try{await mkdir(join(root,'src','nested'),{recursive:true});
 await writeFile(join(root,'index.html'),'<script src="./src/main.js?v=r57"></script>');
 await writeFile(join(root,'art.html'),'<script src="./src/art-gallery.js?v=r57"></script>');
 await writeFile(join(root,'src','main.js'),"import './model.js'; import './nested/helper.js?v=old';");
 await writeFile(join(root,'src','nested','helper.js'),"import '../model.js?v=r56';");
 assert.equal(await versionSite(root,'1234567'),4);
 for(const p of ['index.html','art.html','src/main.js','src/nested/helper.js'])assert.ok((await readFile(join(root,p),'utf8')).includes('?rev=1234567'));
 assert.equal(await versionSite(root,'1234567'),0);
 }finally{await rm(root,{recursive:true,force:true});}
});
