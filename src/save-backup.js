// R68: lossless, local-only backup of every PVZXC localStorage entry.
// Use ZIP STORE (method 0), not a renamed JSON file or third-party service.
// Strictly accept our own single-entry ZIP layout and verify CRC32.
import {ADVENTURE_LEVELS,ALL_TRAVEL_LEVELS,adventureSaveKey,travelSaveKey,ADVENTURE_PROGRESS_KEY,TRAVEL_PROGRESS_KEY} from './levels.js';
import {CLASSIC_BRANCHES,classicSavePrefix} from './classic-travel.js';
import {SAVE_PREFIX,SAVE_SLOTS,saveAdventure,saveTravel,saveGame,restoreSnapshot,listCampaignSaves,listSaves} from './save.js';
export const BACKUP_FORMAT='PVZXC-SAVE-BACKUP',BACKUP_VERSION=1,MAX_BACKUP_BYTES=32*1024*1024;
const filename='pvzxc-save.json',enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
const allowedKey=k=>typeof k==='string'&&/^pvzxc\.[A-Za-z0-9_.-]{1,155}$/.test(k);
const knownKeys=[...ADVENTURE_LEVELS.map(l=>adventureSaveKey(l.id)),...ALL_TRAVEL_LEVELS.map(l=>travelSaveKey(l.id)),...CLASSIC_BRANCHES.flatMap(b=>[travelSaveKey(b.id),classicSavePrefix(b.id)+'.progress.v1']),...SAVE_SLOTS.map(slot=>SAVE_PREFIX+slot),ADVENTURE_PROGRESS_KEY,TRAVEL_PROGRESS_KEY,'pvzxc.settings.autoSun.v1'];
export function collectBackupEntries(storage=globalThis.localStorage,current=null){
 const keys=new Set(knownKeys);
 for(let i=0;i<(storage.length||0);i++){const k=storage.key(i);if(allowedKey(k))keys.add(k);}
 const map=new Map();
 for(const k of keys){const v=storage.getItem(k);if(v!=null)map.set(k,v);}
 // Snapshot the current battle into a private in-memory copy. Export cannot
 // change or overwrite the player's actual storage, even if the disk is full.
 if(current){
  const staging={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)};
  if(current.mode==='adventure')saveAdventure(current,staging);
  else if(current.mode==='travel')saveTravel(current,staging);
  else if(current.mode==='endless')saveGame(current,'auto',staging);
 }
 return [...map].sort((a,b)=>a[0].localeCompare(b[0])).map(([key,value])=>({key,value}));
}
const table=Uint32Array.from({length:256},(_,i)=>{let n=i;for(let j=0;j<8;j++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
export function crc32(bytes){let c=0xffffffff;for(const b of bytes)c=table[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function validateEntries(entries){
 if(!Array.isArray(entries)||entries.length>512)throw Error('存档条目数量不合法');
 const seen=new Set();
 for(const e of entries){if(!e||!allowedKey(e.key)||typeof e.value!=='string'||seen.has(e.key))throw Error('存档包含无效或重复的游戏数据键');seen.add(e.key);}
 return entries;
}
export function makeBackupZip(entries,now=new Date()){
 validateEntries(entries);
 const name=enc.encode(filename),payload=enc.encode(JSON.stringify({format:BACKUP_FORMAT,version:BACKUP_VERSION,exportedAt:now.toISOString(),entries}));
 const L=30+name.length+payload.length,C=46+name.length,E=L+C;
 if(E+22>MAX_BACKUP_BYTES)throw Error('存档ZIP超过32MB限制');
 const bytes=new Uint8Array(E+22),v=new DataView(bytes.buffer),u16=(o,n)=>v.setUint16(o,n,true),u32=(o,n)=>v.setUint32(o,n,true),crc=crc32(payload);
 const time=((now.getHours()&31)<<11)|((now.getMinutes()&63)<<5)|((now.getSeconds()>>1)&31);
 const date=((Math.max(1980,Math.min(2107,now.getFullYear()))-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate();
 // Local file header.
 u32(0,0x04034b50);u16(4,20);u16(6,0x800);u16(8,0);u16(10,time);u16(12,date);u32(14,crc);u32(18,payload.length);u32(22,payload.length);u16(26,name.length);u16(28,0);bytes.set(name,30);bytes.set(payload,30+name.length);
 // Central directory, one file at offset zero.
 u32(L,0x02014b50);u16(L+4,20);u16(L+6,20);u16(L+8,0x800);u16(L+10,0);u16(L+12,time);u16(L+14,date);u32(L+16,crc);u32(L+20,payload.length);u32(L+24,payload.length);u16(L+28,name.length);u32(L+42,0);bytes.set(name,L+46);
 // End of central directory.
 u32(E,0x06054b50);u16(E+8,1);u16(E+10,1);u32(E+12,C);u32(E+16,L);
 return bytes;
}
export function readBackupZip(input){
 const b=input instanceof Uint8Array?input:new Uint8Array(input),v=new DataView(b.buffer,b.byteOffset,b.byteLength),u16=o=>v.getUint16(o,true),u32=o=>v.getUint32(o,true);
 const invalid=()=>{throw Error('ZIP格式无效或不是新刺版导出的完整存档包');};
 if(b.length<100||b.length>MAX_BACKUP_BYTES)invalid();
 const E=b.length-22;
 if(u32(E)!==0x06054b50||u16(E+4)||u16(E+6)||u16(E+8)!==1||u16(E+10)!==1||u16(E+20))invalid();
 const L=u32(E+16),C=u32(E+12),n=enc.encode(filename).length;
 if(L<30+n||C!==46+n||L+C!==E||u32(L)!==0x02014b50||u16(L+8)!==0x800||u16(L+10)!==0||u16(L+28)!==n||u16(L+30)||u16(L+32)||u16(L+34)||u32(L+42)!==0||dec.decode(b.subarray(L+46,E))!==filename)invalid();
 const size=u32(L+20),crc=u32(L+16);
 if(u32(L+24)!==size||L!==30+n+size||u32(0)!==0x04034b50||u16(6)!==0x800||u16(8)!==0||u32(14)!==crc||u32(18)!==size||u32(22)!==size||u16(26)!==n||u16(28)||dec.decode(b.subarray(30,30+n))!==filename)invalid();
 const payload=b.subarray(30+n,L);
 if(crc32(payload)!==crc)throw Error('存档ZIP校验失败，文件可能已损坏');
 let data;try{data=JSON.parse(dec.decode(payload));}catch{throw Error('存档JSON无法读取');}
 if(data?.format!==BACKUP_FORMAT||data.version!==BACKUP_VERSION||typeof data.exportedAt!=='string'||!Number.isFinite(Date.parse(data.exportedAt)))invalid();
 validateEntries(data.entries);
 return data;
}
export function backupConflicts(entries,storage=globalThis.localStorage){
 validateEntries(entries);return entries.filter(e=>{const old=storage.getItem(e.key);return old!==null&&old!==undefined&&old!==e.value;}).map(e=>e.key);
}
export function applyBackup(entries,storage=globalThis.localStorage,{overwrite=false}={}){
 validateEntries(entries);
 const changed=[],result={added:0,replaced:0,skipped:0,identical:0};
 const pending=[];
 // Prepare all writes before changing anything. Never clear localStorage.
 for(const e of entries){const old=storage.getItem(e.key);if(old===e.value){result.identical++;continue;}if(old!=null&&!overwrite){result.skipped++;continue;}pending.push({...e,old});}
 try{for(const e of pending){storage.setItem(e.key,e.value);changed.push(e);if(e.old==null)result.added++;else result.replaced++;}}
 catch(error){
  // Remove newly created keys first, then put previous values back. A quota
  // failure must not silently leave a partially imported set of battles.
  const failures=[];
  for(const e of changed)try{storage.removeItem(e.key);}catch{failures.push(e.key);}
  for(const e of changed)if(e.old!=null)try{storage.setItem(e.key,e.old);}catch{failures.push(e.key);}
  if(failures.length)throw Error('导入失败，浏览器阻止了部分回滚；请使用先前导出的ZIP备份恢复');
  throw Error('导入未完成，已回滚本次修改：'+(error?.message||error));
 }
 return result;
}


// R69: also accept the extracted manifest and the old per-battle JSON files.
// Inspect and validate using the real save loader without touching storage.
function manifest(data){
 if(data?.format!==BACKUP_FORMAT||data.version!==BACKUP_VERSION||typeof data.exportedAt!=='string'||!Number.isFinite(Date.parse(data.exportedAt)))throw Error('不是新刺版存档备份');
 return {...data,entries:validateEntries(data.entries)};
}
export async function readBackupFile(file){
 if(!file||file.size>MAX_BACKUP_BYTES)throw Error('存档文件超过32MB限制');
 let buffer;
 if(typeof file.arrayBuffer==='function')buffer=await file.arrayBuffer();
 else if(typeof FileReader==='function')buffer=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error||Error('无法读取文件'));r.readAsArrayBuffer(file);});
 else throw Error('浏览器不支持读取文件，请使用 Chrome 或 Safari');
 const bytes=new Uint8Array(buffer);
 if(bytes.length>MAX_BACKUP_BYTES)throw Error('存档文件超过32MB限制');
 if(bytes.length>=4&&new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0,true)===0x04034b50)return readBackupZip(bytes);
 let raw,data;try{raw=dec.decode(bytes);data=JSON.parse(raw);}catch{throw Error('文件无法读取，请选择导出的 ZIP 或 JSON 存档（不要选择文件夹）');}
 if(data?.format===BACKUP_FORMAT)return manifest(data);
 const state=restoreSnapshot(data);
 let key;
 if(state.mode==='adventure')key=adventureSaveKey(state.levelId);
 else if(state.mode==='travel')key=travelSaveKey(state.levelId);
 else {const slot=String(file.name||'').match(/pvzxc-legacy-(auto|slot[123])\.json$/i)?.[1]||'auto';key=SAVE_PREFIX+slot.toLowerCase();}
 return {format:BACKUP_FORMAT,version:BACKUP_VERSION,exportedAt:Number.isFinite(data.savedAt)&&Number.isFinite(new Date(data.savedAt).getTime())?new Date(data.savedAt).toISOString():new Date().toISOString(),entries:[{key,value:raw}]};
}
export function inspectBackup(entries,storage=globalThis.localStorage){
 validateEntries(entries);
 const map=new Map(entries.map(e=>[e.key,e.value])),staging={getItem:k=>map.get(k)??null};
 const battles=listCampaignSaves(staging),legacy=listSaves(staging).filter(s=>map.has(SAVE_PREFIX+s.slot));
 const conflicts=backupConflicts(entries,storage);
 const invalid=battles.filter(s=>s.invalid).map(s=>s.label+'：'+s.error),invalidKeys=new Set(battles.filter(s=>s.invalid).map(s=>s.key));
 for(const l of legacy){
  try{if(restoreSnapshot(JSON.parse(map.get(SAVE_PREFIX+l.slot))).mode!=='endless')throw Error('战场模式错误');}
  catch(e){invalidKeys.add(SAVE_PREFIX+l.slot);invalid.push('历史无尽 '+l.slot+'：'+e.message);}
 }
 for(const [key,value] of map){
  if(!knownKeys.includes(key))continue;
  if(key.endsWith('.progress.v1')){try{const p=JSON.parse(value);if(!p||typeof p!=='object'||Array.isArray(p))throw Error('进度格式错误');}catch{invalidKeys.add(key);invalid.push(key+'：进度数据损坏');}}
  if(key==='pvzxc.settings.autoSun.v1'&&!['on','off'].includes(value)){invalidKeys.add(key);invalid.push('自动收光设置不合法');}
 }
 return {battles,legacy,conflicts,invalid,invalidKeys:[...invalidKeys],entries:entries.length,progressCount:entries.filter(e=>e.key.endsWith('.progress.v1')).length};
}
// R70: a damaged historical slot must not prevent recovery of independent valid saves.
export function planBackupRecovery(entries,storage=globalThis.localStorage){
 const report=inspectBackup(entries,storage),excluded=new Set(report.invalidKeys);
 const recoverable=entries.filter(e=>!excluded.has(e.key));
 if(!recoverable.length)throw Error(report.invalid.length?'备份没有可恢复的有效数据：'+report.invalid.slice(0,3).join('；'):'这个备份没有游戏数据');
 return {entries:recoverable,report:inspectBackup(recoverable,storage),excluded:report.invalid};
}
export function verifyBackupRestored(entries,storage=globalThis.localStorage,{overwrite=false}={}){
 const mismatched=entries.filter(e=>storage.getItem(e.key)!==e.value);
 if(overwrite&&mismatched.length)throw Error('浏览器未完整写入存档：'+mismatched[0].key);
 return {matched:entries.length-mismatched.length,mismatched:mismatched.map(e=>e.key)};
}
