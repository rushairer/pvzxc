import test from 'node:test';import assert from 'node:assert/strict';
import {newAdventure,newTravel} from '../src/engine.js';
import {makeSnapshot,loadTravel,loadAdventure} from '../src/save.js';
import {travelSaveKey,adventureSaveKey} from '../src/levels.js';
import {makeBackupZip,readBackupFile,inspectBackup,planBackupRecovery,applyBackup,verifyBackupRestored} from '../src/save-backup.js';
function store(items=[]){const m=new Map(items);return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),m};}
function file(bytes,name){return {name,size:bytes.byteLength,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)};}
const json=(v)=>new TextEncoder().encode(JSON.stringify(v));
test('R69 preview reports the actual round, sun and conflicts without writes; restore can replace a stale same-branch save',async()=>{
 const s=newTravel('classic-survival-12');s.sun=5678;s.classic.points=123;s.classic.traits=['临时补种'];s.specialSeed='umbrella';s.specialCooldown=3;
 const old=newTravel('classic-survival-3');old.sun=123;
 const key=travelSaveKey(s.levelId),raw=JSON.stringify(makeSnapshot(s,1000)),db=store([[key,JSON.stringify(makeSnapshot(old,2000))],['pvzxc.keep','keep']]);
 const data=await readBackupFile(file(makeBackupZip([{key,value:raw}]),'backup.zip'));
 const prior=[...db.m],report=inspectBackup(data.entries,db);
 assert.deepEqual([...db.m],prior);assert.deepEqual(report.conflicts,[key]);assert.deepEqual(report.invalid,[]);assert.equal(report.battles[0].round,12);assert.equal(report.battles[0].sun,5678);
 const r=applyBackup(data.entries,db,{overwrite:true});assert.equal(r.replaced,1);assert.equal(verifyBackupRestored(data.entries,db,{overwrite:true}).matched,1);
 const loaded=loadTravel(db,'classic-survival');assert.equal(loaded.levelId,'classic-survival-12');assert.equal(loaded.sun,5678);assert.equal(loaded.classic.points,123);assert.deepEqual(loaded.classic.traits,['临时补种']);assert.equal(loaded.specialCooldown,3);assert.equal(db.getItem('pvzxc.keep'),'keep');
});
test('R69 supports extracted backup manifest and old per-battle JSON without inventing progress',async()=>{
 const s=newAdventure('adventure-4');s.sun=875;const snap=makeSnapshot(s,2000),key=adventureSaveKey(s.levelId),raw=JSON.stringify(snap);
 const data=await readBackupFile(file(new TextEncoder().encode(raw),'pvzxc-adventure-4.json'));assert.deepEqual(data.entries,[{key,value:raw}]);
 const manifest=await readBackupFile(file(json(data),'pvzxc-save.json'));assert.deepEqual(manifest.entries,data.entries);
 const db=store();assert.equal(inspectBackup(manifest.entries,db).battles[0].sun,875);applyBackup(manifest.entries,db,{overwrite:true});assert.equal(loadAdventure(db,s.levelId).sun,875);assert.equal(db.getItem('pvzxc.adventure.progress.v1'),null);
});
test('R69 broken known battle, wrong slot and bad progress are detected before writes',()=>{const key=travelSaveKey('classic-survival'),s=newTravel('travel-1'),db=store();const r=inspectBackup([{key,value:JSON.stringify(makeSnapshot(s))},{key:'pvzxc.travel.progress.v1',value:'broken'}],db);assert.equal(r.invalid.length,2);assert.equal(db.m.size,0);assert.throws(()=>verifyBackupRestored([{key,value:'x'}],db,{overwrite:true}));});

test('R70 independent valid entries recover despite malformed legacy or progress records',()=>{
 const s=newAdventure('adventure-4');s.sun=4321;const key=adventureSaveKey(s.levelId),raw=JSON.stringify(makeSnapshot(s)),legacy='pvzxc.endless.v1.slot1',progress='pvzxc.travel.progress.v1';
 const db=store([[legacy,'existing'],[progress,'{}']]);const before=[...db.m];
 const plan=planBackupRecovery([{key,value:raw},{key:legacy,value:'broken'},{key:progress,value:'broken'}],db);
 assert.deepEqual([...db.m],before);assert.deepEqual(plan.entries,[{key,value:raw}]);assert.equal(plan.excluded.length,2);
 applyBackup(plan.entries,db,{overwrite:true});
 assert.equal(loadAdventure(db,s.levelId).sun,4321);assert.equal(db.getItem(legacy),'existing');assert.equal(db.getItem(progress),'{}');
 assert.throws(()=>planBackupRecovery([{key:legacy,value:'broken'}],db),/没有可恢复/);
});
