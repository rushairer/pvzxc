import test from 'node:test';import assert from 'node:assert/strict';
import {newAdventure,newTravel,plantHere} from '../src/engine.js';
import {saveAdventure,saveTravel,loadAdventure,loadTravel,makeSnapshot} from '../src/save.js';
import {adventureSaveKey,travelSaveKey} from '../src/levels.js';
import {collectBackupEntries,makeBackupZip,readBackupZip,applyBackup,backupConflicts,crc32} from '../src/save-backup.js';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';import {join} from 'node:path';import {spawnSync} from 'node:child_process';
function store(items=[]){const m=new Map(items);return {m,get length(){return m.size;},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};}
test('R68 actual ZIP STORE, Unicode, exact raw values, CRC32 and independent unzip',()=>{
 const db=store([['pvzxc.future.data','中文\n😀'],['pvzxc.settings.autoSun.v1','off'],['pvzxc.adventure.progress.v1','{"completed":true}'],['unrelated.secret','NOT INCLUDED']]);
 const a=newAdventure('adventure-1');saveAdventure(a,db);a.sun=1234;a.specialSeed='umbrella';a.specialCooldown=3;
 const s=newTravel('classic-survival-12');s.sun=4321;s.classic.traits=['临时补种'];saveTravel(s,db);
 const before=[...db.m],entries=collectBackupEntries(db,a),z=makeBackupZip(entries,new Date('2026-12-12T12:00:00Z')),copy=readBackupZip(z);
 assert.equal(crc32(new TextEncoder().encode('123456789')),0xcbf43926);
 assert.equal(new DataView(z.buffer).getUint32(0,true),0x04034b50);assert.deepEqual(copy.entries,entries);assert.deepEqual([...db.m],before);assert.ok(!entries.some(e=>e.key==='unrelated.secret'));
 const dir=mkdtempSync(join(tmpdir(),'pvzxc-zip-'));try{const path=join(dir,'save.zip');writeFileSync(path,z);const p=spawnSync('unzip',['-p',path,'pvzxc-save.json'],{encoding:'utf8'});if(!p.error){assert.equal(p.status,0,p.stderr);assert.deepEqual(JSON.parse(p.stdout),copy);}}finally{rmSync(dir,{recursive:true,force:true});}
 const dest=store([['unrelated.secret','KEEP']]);const r=applyBackup(copy.entries,dest);assert.equal(r.added,entries.length);assert.equal(dest.getItem('unrelated.secret'),'KEEP');
 assert.equal(loadAdventure(dest).sun,1234);assert.equal(loadAdventure(dest).specialSeed,'umbrella');assert.equal(loadAdventure(dest).specialCooldown,3);const t=loadTravel(dest,'classic-survival');assert.equal(t.levelId,'classic-survival-12');assert.equal(t.sun,4321);assert.deepEqual(t.classic.traits,['临时补种']);assert.equal(dest.getItem('pvzxc.future.data'),'中文\n😀');assert.equal(dest.getItem('pvzxc.settings.autoSun.v1'),'off');
});
test('R68 conflict policy defaults to keep and explicit overwrite only changes same keys',()=>{const entries=[{key:'pvzxc.x',value:'new'},{key:'pvzxc.y',value:'added'},{key:'pvzxc.z',value:'same'}],db=store([['pvzxc.x','old'],['pvzxc.z','same'],['pvzxc.keep','keep']]);assert.deepEqual(backupConflicts(entries,db),['pvzxc.x']);assert.deepEqual(applyBackup(entries,db),{added:1,replaced:0,skipped:1,identical:1});assert.equal(db.getItem('pvzxc.x'),'old');assert.deepEqual(applyBackup(entries,db,{overwrite:true}),{added:0,replaced:1,skipped:0,identical:2});assert.equal(db.getItem('pvzxc.x'),'new');assert.equal(db.getItem('pvzxc.keep'),'keep');});
test('R68 broken archives and invalid keys are rejected before storage writes',()=>{const z=makeBackupZip([{key:'pvzxc.x',value:'a'}]);const broken=z.slice();broken[50]^=4;assert.throws(()=>readBackupZip(broken));assert.throws(()=>readBackupZip(z.slice(0,-3)));assert.throws(()=>readBackupZip(new TextEncoder().encode('{}')));assert.throws(()=>makeBackupZip([{key:'other.x',value:'bad'}]));assert.throws(()=>makeBackupZip([{key:'pvzxc.x',value:'1'},{key:'pvzxc.x',value:'2'}]));});
test('R68 quota failure restores all previously touched values',()=>{const db=store([['pvzxc.x','original'],['pvzxc.keep','unchanged']]),set=db.setItem;db.setItem=(k,v)=>{if(k==='pvzxc.stop')throw Error('quota exceeded');set(k,v);};assert.throws(()=>applyBackup([{key:'pvzxc.x',value:'replacement'},{key:'pvzxc.new',value:'added'},{key:'pvzxc.stop',value:'fail'}],db,{overwrite:true}),/回滚/);assert.equal(db.getItem('pvzxc.x'),'original');assert.equal(db.getItem('pvzxc.new'),null);assert.equal(db.getItem('pvzxc.keep'),'unchanged');});
