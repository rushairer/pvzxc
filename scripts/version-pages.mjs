import {readdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
// Only runs in the deployment checkout, after the source test suite.
// A single SHA is shared by every local ESM edge, including previously
// versioned imports, so identical modules have identical browser identities.
export function versionModuleImports(source,revision){
 const tag=encodeURIComponent(revision);
 return source.replace(/((?:\bfrom\s*|\bimport\s*(?:\(\s*)?))(['"])(\.{1,2}\/[^'"\r\n?#]+\.(?:m?js))(?:\?[^'"\r\n#]*)?(?:#[^'"\r\n]*)?\2/g,
 (_,prefix,quote,path)=>prefix+quote+path+'?rev='+tag+quote);
}
export function versionHtmlAssets(source,revision){
 const tag=encodeURIComponent(revision);
 return source.replace(/(\b(?:src|href)\s*=\s*)(['"])(\.{1,2}\/[^'"\r\n?#]+\.(?:m?js|css))(?:\?[^'"\r\n#]*)?(?:#[^'"\r\n]*)?\2/g,
 (_,prefix,quote,path)=>prefix+quote+path+'?rev='+tag+quote);
}
export async function versionSite(root,revision){
 if(!/^[a-f0-9]{7,64}$/i.test(revision))throw new Error('Expected commit SHA');
 let files=0;
 async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory()){await walk(path);continue;}if(!/\.m?js$/.test(entry.name))continue;const source=await readFile(path,'utf8'),next=versionModuleImports(source,revision);if(next!==source){await writeFile(path,next);files++;}}}
 await walk(join(root,'src'));
 for(const entry of await readdir(root,{withFileTypes:true})){if(!entry.isFile()||!/\.html$/.test(entry.name))continue;const path=join(root,entry.name),source=await readFile(path,'utf8'),next=versionHtmlAssets(source,revision);if(next!==source){await writeFile(path,next);files++;}}
 return files;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){
 const count=await versionSite(process.cwd(),process.argv[2]||'');console.log('Versioned '+count+' published files at '+process.argv[2]);
}
