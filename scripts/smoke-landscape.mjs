// Real headless Chromium, no npm dependencies. Exercise viewport geometry and
// actual CDP touch events through the production game and its original save path.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {readFile,mkdtemp,rm,readdir} from 'node:fs/promises';
import {readBackupZip} from '../src/save-backup.js';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join,resolve,extname,sep} from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';
const chrome=[process.env.CHROME_PATH,'/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/opt/google/chrome/chrome'].find(p=>p&&existsSync(p));
if(!chrome)throw Error('Chromium/Chrome is required for the browser smoke test');
const root=process.cwd(),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png'};
const server=createServer(async(req,res)=>{try{const p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+sep))throw Error('outside');res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(await readFile(p));}catch{if(!res.headersSent)res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let profile,browser,chromeLog='',chromeFailure='';
let ws,seq=0;const pending=new Map();
async function until(fn,label,ms=16000){const deadline=Date.now()+ms;let error;while(Date.now()<deadline){try{const value=await fn();if(value)return value;}catch(e){error=e;}await sleep(100);}throw Error(label+(error?': '+error.message:''));}
try{
 let port;
 for(let attempt=1;attempt<=3;attempt++){
  profile=await mkdtemp(join(tmpdir(),'pvzxc-r2-1-'));
  chromeLog='';chromeFailure='';
  browser=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
  browser.stderr.on('data',d=>{chromeLog=(chromeLog+d).slice(-6000);});
  browser.on('error',e=>{chromeFailure=e.message;});
  try{
   port=await until(async()=>Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]),'Chrome debug port',25000);
   break;
  }catch(e){
   console.error('Chrome startup attempt '+attempt+': '+e.message+' '+chromeFailure+' '+chromeLog);
   browser.kill('SIGTERM');await sleep(300);
   await rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100}).catch(()=>{});
   if(attempt===3)throw e;
  }
 }
 if(!port)throw Error('Chrome did not start');
 console.log('R2-1 actual Chromium CDP connected on port '+port);
 const target=await until(async()=>{const r=await fetch('http://127.0.0.1:'+port+'/json/list');return (await r.json()).find(t=>t.type==='page'&&t.webSocketDebuggerUrl);},'Chrome page target');
 ws=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true});});
 const browserErrors=[];ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data),p=pending.get(m.id);if(m.method==='Runtime.exceptionThrown')browserErrors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')browserErrors.push(m.params.entry.text);if(p){pending.delete(m.id);clearTimeout(p.timer);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}});
 function send(method,params={}){return new Promise((resolve,reject)=>{const id=++seq,timer=setTimeout(()=>{pending.delete(id);reject(Error(method+' timeout'));},10000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}));});}
 async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;}
 async function viewport(width,height){await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:2,mobile:true,screenOrientation:{type:width>height?'landscapePrimary':'portraitPrimary',angle:width>height?90:0}});await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});}
 const cls=name=>"document.getElementById('appShell').classList.contains("+JSON.stringify(name)+")";
 const click=id=>evaluate("document.getElementById("+JSON.stringify(id)+").click()");
 const bounds=()=>evaluate("(()=>{const c=document.getElementById('game').getBoundingClientRect(),s=document.getElementById('appShell').getBoundingClientRect(),b=document.getElementById('landscapeToggle').getBoundingClientRect();return {c:c.toJSON(),s:s.toJSON(),b:b.toJSON(),w:innerWidth,h:innerHeight,rotated:document.getElementById('appShell').classList.contains('landscape-rotated')};})()");
 function contained(r,w,h,label){assert.ok(r.left>=-2&&r.top>=-2&&r.right<=w+2&&r.bottom<=h+2,label+' '+JSON.stringify(r)+' viewport '+w+'x'+h);}
 function checkLayout(v){contained(v.c,v.w,v.h,'canvas');contained(v.b,v.w,v.h,'toggle');const ratio=v.rotated?v.c.height/v.c.width:v.c.width/v.c.height;assert.ok(Math.abs(ratio-1440/820)<.025,'canvas aspect '+ratio);assert.ok((v.rotated?v.c.width:v.c.height)>v.h*.40||v.rotated,'board usable height');}
 async function drag(x1,y1,x2,y2){const v=await bounds(),p=(x,y)=>v.rotated?{x:v.c.left+v.c.width*(1-y/820),y:v.c.top+v.c.height*x/1440}:{x:v.c.left+v.c.width*x/1440,y:v.c.top+v.c.height*y/820};await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p(x1,y1)]});await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[p(x2,y2)]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 await viewport(390,844);await send('Runtime.enable');await send('Log.enable');
 const navigation=await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'});
 if(navigation.errorText)throw Error('Game navigation failed: '+navigation.errorText);
 try{await until(()=>evaluate("document.getElementById('loadAction')?.textContent.includes('我的存档（')"),'game initializes');}catch(e){console.error('Browser document:',await evaluate("JSON.stringify({title:document.title,url:location.href,text:document.body?.innerText?.slice(0,350)})").catch(()=>'(unavailable)'));console.error('Browser errors:',browserErrors);throw e;}
 // R2-13: production canvases for all 33 travel/mystery entries and resume buttons.
 await click('campaignTravel');
 const entryCount=await evaluate("(()=>{document.querySelectorAll('#travelPanel details').forEach(d=>d.open=true);return document.querySelectorAll('#travelPanel .level-portraits').length})()");assert.equal(entryCount,66);
 for(let i=0;i<entryCount;i++){
  const selector="document.querySelectorAll('#travelPanel .level-portraits')["+i+"]";
  await evaluate(selector+".scrollIntoView({block:'center',inline:'nearest'})");
  await until(()=>evaluate("(()=>{const a=[..."+selector+".querySelectorAll('canvas')];return a.length>=2&&a.length<=4&&a.every(c=>c.dataset.portraitReady==='true'&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,j)=>j%4===3&&v>8))})()"),'actual nonempty portrait entry '+i);
 }
 console.log('R2-13 actual portrait pixels: 66 travel/mystery start and resume entries');
 await click('campaignAdventure');
 await click('landscapeToggle');await until(()=>evaluate(cls('landscape-rotated')),'forced landscape');
 await sleep(100);checkLayout(await bounds());
 const menu=await evaluate("document.getElementById('mainOverlay').getBoundingClientRect().toJSON()");contained(menu,390,844,'rotated menu');
 await click('primaryAction');assert.equal(await evaluate("document.getElementById('autoSunToggle').getAttribute('aria-pressed')"),'true');await click('autoSunToggle');assert.equal(await evaluate("localStorage.getItem('pvzxc.settings.autoSun.v1')"),'off');await click('autoSunToggle');assert.equal(await evaluate("localStorage.getItem('pvzxc.settings.autoSun.v1')"),'on');await drag(220,20,240,258);await click('quickSave');
 const saved=()=>evaluate("JSON.parse(localStorage.getItem('pvzxc.adventure.battle.v1')||'null')");
 assert.equal((await saved())?.state.grid[0][0]?.id,'sun','rotated touch plants in actual target cell');
 await viewport(844,390);await until(()=>evaluate(cls('landscape-layout')+'&&!'+cls('landscape-rotated')),'native landscape');await sleep(100);checkLayout(await bounds());
 await drag(345,20,240,258);await click('quickSave');assert.equal((await saved()).state.grid[0][0].id,'solar-pea','native landscape touch preserves and fuses original plant');
 // R66: one slot cycles without changing the ordinary card roster; touch drag
 // on the real canvas buys the selected plant at twice its catalog price.
 const pre=(await saved()).state;
 await drag(108,110,108,110);await click('quickSave');assert.equal((await saved()).state.specialSeed,'lilypad','tap changes the special slot');
 await drag(108,110,108,110);await click('quickSave');assert.equal((await saved()).state.specialSeed,'umbrella');
 // R67 actual visible DOM entry selects the same slot and accepts tap-to-plant.
 const aux=await evaluate("document.getElementById('specialSlotButton').getBoundingClientRect().toJSON()");contained(aux,844,390,'R67 auxiliary entry');assert.ok(aux.width>40&&aux.height>20);
 await click('specialSlotButton');assert.equal(await evaluate("document.getElementById('specialSlotPanel').hidden"),false);
 const panel=await evaluate("document.getElementById('specialSlotPanel').getBoundingClientRect().toJSON()");contained(panel,844,390,'R67 auxiliary picker');
 assert.ok(await evaluate("document.getElementById('auxFusionPotato').textContent.includes('100')"));assert.ok(await evaluate("document.getElementById('auxGravebuster').textContent.includes('150')"));await click('auxFusionPotato');assert.equal(await evaluate("document.getElementById('specialSlotButton').getAttribute('aria-pressed')"),'true');await click('specialSlotButton');
 await click('auxUmbrella');assert.equal(await evaluate("document.getElementById('specialSlotButton').getAttribute('aria-pressed')"),'true');
 await drag(360,258,360,258);await click('quickSave');const after=(await saved()).state;
 assert.equal(after.grid[0][1]?.id,'umbrella','special slot touch drag places the chosen seed');
 assert.equal(after.sun,pre.sun-200,'special slot charges twice the umbrella price');
 assert.ok(after.specialCooldown>0);assert.deepEqual(after.deckIds,pre.deckIds,'special slot does not occupy the normal deck');
 await drag(108,110,108,110);await click('quickSave');assert.equal((await saved()).state.specialSeed,'blover');assert.ok((await saved()).state.specialCooldown>0,'switching retains the cooldown');
 console.log('R67 real Chromium: visible auxiliary entry, seven-card selector, tap placement, independent deck and cooldown passed');

 // Verify the same auxiliary picker flow on the temporary slot in landscape.
 const tempEntry=await evaluate("document.getElementById('temporarySlotButton').getBoundingClientRect().toJSON()");
 contained(tempEntry,844,390,'temporary entry');assert.ok(tempEntry.width>40&&tempEntry.height>20);
 await click('temporarySlotButton');
 const tempPicker=await evaluate("document.getElementById('temporarySlotPanel').getBoundingClientRect().toJSON()");
 contained(tempPicker,844,390,'temporary picker');assert.ok(tempPicker.width>200);
 await until(()=>evaluate("document.querySelectorAll('#temporarySlotPanel canvas[data-portrait-ready=true]').length===10"),'temporary portraits');
 const choices=await evaluate("Array.from(document.querySelectorAll('#temporarySlotPanel .aux-options button'),b=>b.textContent)");
 assert.deepEqual(choices,['临时弹夹 ☀25','贷款毁灭菇 10秒后 ☀200/300','猫尾草临时弹夹 ☀250','临时机枪弹夹 ☀425','临时西瓜弹夹 ☀325','临时阳光补给 ☀75','临时护盾 ☀75','金盾 ☀100','钻石盾 ☀325','临时控场工具 ☀50']);
 assert.ok(await evaluate("document.getElementById('temporaryCostInfo').textContent.includes('实验室内种植不扣阳光')||document.getElementById('temp-gatling').textContent.includes('425')"));
 await click('temp-sun');await drag(480,258,480,258);
 assert.ok(await evaluate("document.getElementById('saveIndicator').textContent.includes('实扣 75 阳光')"));
 await click('quickSave');
 const direct=(await saved()).state;
 assert.equal(direct.tempSeed,'temp-sun');assert.equal(direct.grid[0][2]?.id,'temp-sun');
 assert.equal(direct.sun,after.sun-75);assert.equal(direct.grid[0][2].hp,1000);
 console.log('R2-23 Chromium: direct temporary planting and all temporary prices passed');
 await click('temporarySlotButton');await click('temporaryClip');
 assert.ok(await evaluate("document.getElementById('temporarySlotPanel').hidden"));
 await drag(595,258,595,258);await click('quickSave');
 const tempPlaced=(await saved()).state;
 assert.equal(tempPlaced.grid[0][3]?.id,'temp-clip');
 assert.deepEqual(tempPlaced.deckIds,pre.deckIds);
 await drag(1320,106,1320,106);await click('quickSave');
 assert.equal((await saved()).state.tempSeed,'temp-loan-doom');
 await click('temporarySlotButton');await click('temporaryLoan');
 await drag(710,258,710,258);await click('quickSave');
 assert.equal((await saved()).state.doomLoans.length,1);
 await click('temporarySlotButton');
 assert.ok(await evaluate("document.getElementById('temporaryLoan').disabled"));
 await click('temporarySlotClose');
 console.log('R2-21 Chromium: temporary slot portraits, touch, switching and cooldown passed');

 await click('toMenu');await click('campaignTravel');await click('travelAction');
 const deck=await evaluate("(()=>{const l=document.getElementById('deckLibrary'),r=l.getBoundingClientRect();return {rect:r.toJSON(),scroll:l.scrollHeight,client:l.clientHeight,visible:document.getElementById('deckOverlay').classList.contains('is-visible')};})()");
 assert.ok(deck.visible&&deck.client>30&&deck.scroll>deck.client,'scrollable landscape deck');contained(deck.rect,844,390,'deck list');
 await until(()=>evaluate("(()=>{const c=document.querySelector('#deckLibrary canvas[data-portrait-id]');return !!c&&c.dataset.portraitReady==='true'&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>8)})()"),'actual selectable plant portrait pixels');
 await click('closeDeck');await click('loadAction');const save=await evaluate("document.getElementById('saveCampaignSlots').children.length");assert.ok(save>0,'original save visible in landscape');
 // R68: download a real ZIP from the browser, then import the same file
 // through the actual file input. Restore a missing setting, keep a conflict,
 // then explicitly overwrite the conflict and verify exact raw battle bytes.
 await send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:profile});
 await click('exportAllZip');
 const zipName=await until(async()=>(await readdir(profile)).find(n=>n.endsWith('.zip')),'ZIP download');
 const zipPath=join(profile,zipName),zipData=readBackupZip(await readFile(zipPath));
 const key='pvzxc.adventure.battle.v1',original=zipData.entries.find(e=>e.key===key).value;
 assert.equal(original,await evaluate("localStorage.getItem('"+key+"')"));
 assert.equal(JSON.parse(original).state.grid[0][1].id,'umbrella');
 await evaluate("(()=>{const key='"+key+"',s=JSON.parse(localStorage.getItem(key));s.state.sun=987;localStorage.setItem(key,JSON.stringify(s));localStorage.removeItem('pvzxc.settings.autoSun.v1');window.confirm=()=>true;})()");
 const doc=await send('DOM.getDocument'),input=await send('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'#zipFile'});
 await send('DOM.setFileInputFiles',{nodeId:input.nodeId,files:[zipPath]});
 await until(()=>evaluate("!document.getElementById('zipPreview').hidden"),'preview ZIP');
 assert.equal((await saved()).state.sun,987,'file selection does not overwrite anything');
 assert.equal(await evaluate("document.getElementById('zipImportPolicy').value"),'replace');
 assert.ok(await evaluate("document.getElementById('zipPreviewRows').textContent.includes('阳光')"));
 await evaluate("document.getElementById('zipImportPolicy').value='keep'");
 await click('confirmZipRestore');
 await until(()=>evaluate("document.getElementById('zipStatus').textContent.startsWith('恢复完成')"),'import missing entries');
 assert.equal((await saved()).state.sun,987,'optional keep preserves existing conflicting battle');
 assert.equal(await evaluate("localStorage.getItem('pvzxc.settings.autoSun.v1')"),'on');
 await send('DOM.setFileInputFiles',{nodeId:input.nodeId,files:[zipPath]});
 await until(()=>evaluate("!document.getElementById('zipPreview').hidden"),'preview ZIP again');
 await click('confirmZipRestore');
 await until(()=>evaluate("document.getElementById('zipStatus').textContent.startsWith('恢复完成')"),'explicit restore with default replace');
 assert.equal(await evaluate("localStorage.getItem('"+key+"')"),original);
 assert.ok(await evaluate("!document.getElementById('undoZipReady').hidden"));
 assert.ok(await evaluate("document.getElementById('zipContinueRows').children.length>0"));
 await evaluate("document.getElementById('zipContinueRows').children[0].click()");
 assert.ok(await evaluate("!document.getElementById('mainOverlay').classList.contains('is-visible')"));
 await click('quickSave');assert.equal((await saved()).state.grid[0][1].id,'umbrella');
 console.log('R69 real Chromium: ZIP preview, explicit restore, optional keep, undo backup and direct resume passed');
 await click('toMenu');await click('loadAction');
 await click('closeSave');
 // R83: exercise the actual native-landscape touch interaction with a
 // synthetic, isolated classic-survival test save (not the user's saves).
 await evaluate(`(async()=>{const {newTravel}=await import('./src/engine.js'),{createPlant}=await import('./src/model.js'),{saveTravel}=await import('./src/save.js');const s=newTravel('classic-survival');s.sun=1000;s.graves=[];s.spawnTimer=999;s.skyTimer=999;s.specialSeed='fusion-potato';['wall','tallnut','wall'].forEach((id,i)=>s.grid[2][2+i]=createPlant(id));saveTravel(s);})()`);
 await send('Page.reload');await until(()=>evaluate("document.getElementById('loadAction')?.textContent.includes('我的存档（')"),'R83 reload');
 await click('campaignTravel');await until(()=>evaluate("!document.getElementById('classicResume').disabled"),'R83 classic save');await click('classicResume');
 await click('specialSlotButton');await click('auxFusionPotato');await drag(594,458,594,458);await click('quickSave');
 const giantSaved=()=>evaluate(`(async()=>{const {loadTravel}=await import('./src/save.js');const s=loadTravel(undefined,'classic-survival');return {sun:s.sun,cards:s.fusionCards,ids:s.grid[2].map(p=>p?.id||null),shared:s.grid[2][3]===s.grid[2][4]};})()`);
 assert.equal((await giantSaved()).cards['fortress-nut'],1);assert.equal((await giantSaved()).sun,900);
 await click('specialSlotButton');await until(()=>evaluate("!!document.querySelector('[data-fusion-product=fortress-nut]')"),'R83 earned card');await evaluate("document.querySelector('[data-fusion-product=fortress-nut]').click()");
 await drag(594,458,594,458);await click('quickSave');const gs=await giantSaved();assert.equal(gs.ids[3],'fortress-nut');assert.equal(gs.ids[4],'fortress-nut');assert.ok(gs.shared);assert.deepEqual(gs.cards,{});assert.equal(gs.sun,900);
 console.log('R83 real Chromium: native touch catalyst, earned card and two-cell save passed');
 await click('toMenu');await click('landscapeToggle');await viewport(390,844);await until(()=>evaluate('!'+cls('landscape-layout')),'return to portrait');
 console.log('R63 real Chromium: locked-portrait rotation, native landscape resize, correct touch planting/fusion, deck scrolling and save visibility passed');
 // R91: inspect the real production canvas. The lower stem must be single,
 // and green pixels of both upper branches must connect to that stem.
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/triple-sun.html'});
 await until(()=>evaluate("document.documentElement.dataset.rendered==='r91'"),'R91 actual plant preview initializes');
 const bands=await evaluate(`(()=>{const c=document.getElementById('triplePreview').getContext('2d'),d=c.getImageData(0,300,420,1).data;let runs=0,on=false;for(let x=0;x<420;x++){const i=x*4,green=d[i+3]>128&&d[i+1]>d[i]+10&&d[i+1]>d[i+2]+10;if(green&&!on)runs++;on=green;}return runs;})()`);
 assert.equal(bands,1,'R91 actual canvas has exactly one lower stalk');
 const linked=await evaluate(`(()=>{const c=document.getElementById('triplePreview').getContext('2d'),w=420,h=460,d=c.getImageData(0,0,w,h).data,seen=new Uint8Array(w*h),q=[300*w+210];const green=i=>d[4*i+3]>128&&d[4*i+1]>d[4*i]+10&&d[4*i+1]>d[4*i+2]+10;let left=false,right=false;seen[q[0]]=1;for(let k=0;k<q.length;k++){const i=q[k],x=i%w,y=Math.floor(i/w);if(!green(i))continue;if(y>=238&&y<=269){if(x>=139&&x<=166)left=true;if(x>=254&&x<=281)right=true;}for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<w*h&&!seen[j]&&green(j)){seen[j]=1;q.push(j);}}return {left,right};})()`);
 assert.deepEqual(linked,{left:true,right:true},'R91 both side branches are physically connected to the single lower stalk');
 console.log('R91 real Chromium: one lower stalk with two connected upper branches, actual production canvas');

 // R93: exercise the new painter through the real production drawScene, not a substitute.
 const shots=await evaluate(`(async()=>{
  const {drawScene}=await import('./src/render.js'),{newGame,boardFor,ENDLESS,ZOMBIE_IDS}=await import('./src/engine.js'),{SEEDS,RECIPES,getPlant,recipeFor}=await import('./src/model.js');
  const s=newGame();s.bullets=[{x:500,y:330,hostile:true,cherry:true,visualKind:'cherry',icon:'cherry-pea'},{x:650,y:330,hostile:true,visualKind:'iron-pea',icon:'pea'},{x:800,y:330,hostile:true,icon:'pea'}];
  const before=JSON.stringify(s.bullets),canvas=document.createElement('canvas');canvas.width=1440;canvas.height=820;const c=canvas.getContext('2d'),fills=new Set(),original=c.fill.bind(c);c.fill=(...a)=>{if(typeof c.fillStyle==='string')fills.add(c.fillStyle);return original(...a);};
  drawScene(c,s,{SEEDS,RECIPES,BOARD:boardFor(s),ENDLESS,ZOMBIE_IDS,getPlant,recipeFor});
  return {cherry:fills.has('#ee7966'),iron:fills.has('#b4c9ce'),pea:fills.has('#b3da72'),unchanged:before===JSON.stringify(s.bullets)};
 })()`);
 assert.deepEqual(shots,{cherry:true,iron:true,pea:true,unchanged:true});
 console.log('R93 real Chromium: all three legacy hostile shots rendered through production drawScene');
 // R94: production renderer on real canvas; unique visible pixels for all three rewards.
 const rewards=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js');const ids=['lightning-onion','clear-spring-chrysanthemum','ice-blade-snow-lotus'];return ids.map(id=>{const p=createPlant(id),before=JSON.stringify(p),canvas=document.createElement('canvas');canvas.width=260;canvas.height=260;const c=canvas.getContext('2d');paintPlant(c,p,130,210,1.45,0);const d=c.getImageData(0,0,260,260).data;let h=2166136261,n=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i])n++;}return {h:h>>>0,n,unchanged:before===JSON.stringify(p)};});})()`);
 assert.equal(new Set(rewards.map(p=>p.h)).size,3);assert.ok(rewards.every(p=>p.n>10000&&p.unchanged));
 console.log('R94 real Chromium: three independent reward portraits in production paintPlant');
 // R95: ordinary adventure must actually show the selector and resume its
 // chosen deck. Use only isolated headless-browser test progress.
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'});
 await until(()=>evaluate("document.getElementById('loadAction')?.textContent.includes('我的存档（')"),'R95 menu initialized');
 await evaluate(`localStorage.setItem('pvzxc.adventure.progress.v1',JSON.stringify({completedLevels:Array.from({length:20},(_,i)=>'adventure-'+(i+1))}));`);
 await send('Page.reload');await until(()=>evaluate("document.getElementById('loadAction')?.textContent.includes('我的存档（')"),'R95 progress loaded');
 const entry=await evaluate(`(()=>{const b=[...document.querySelectorAll('#adventurePanel button')].find(b=>!b.disabled&&b.textContent.includes('第21关')&&!b.textContent.includes('继续'));if(!b)return false;b.click();return true;})()`);
 assert.equal(entry,true,'ordinary adventure 21 available');
 await until(()=>evaluate("document.getElementById('deckTitle').textContent.includes('自选植物')&&document.getElementById('deckOverlay').classList.contains('is-visible')"),'R95 ordinary deck selector');
 await click('deckClear');assert.equal(await evaluate("document.getElementById('deckConfirm').disabled"),true);
 const picked=await evaluate(`(()=>{for(const id of ['sun','threepeater','fivepeater','lilypad']){const b=document.querySelector('[data-plant-id="'+id+'"]');if(!b||b.disabled)return false;b.click();}return true;})()`);
 assert.equal(picked,true,'R95 unlocked fivepeater selectable');await click('deckConfirm');await click('quickSave');
 const custom=()=>evaluate(`JSON.parse(localStorage.getItem('pvzxc.adventure.battle.v1.adventure-21')).state.deckIds`);
 assert.deepEqual(await custom(),['sun','threepeater','fivepeater','lilypad']);
 await send('Page.reload');await until(()=>evaluate("document.getElementById('loadAction')?.textContent.includes('我的存档（')"),'R95 save reload');
 const resumed=await evaluate(`(()=>{const b=[...document.querySelectorAll('#adventurePanel button')].find(b=>!b.disabled&&b.textContent.includes('21')&&b.textContent.includes('继续'));if(!b)return false;b.click();return true;})()`);
 assert.equal(resumed,true);await click('quickSave');assert.deepEqual(await custom(),['sun','threepeater','fivepeater','lilypad']);
 const five=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js');const c=document.createElement('canvas');c.width=260;c.height=260;const ctx=c.getContext('2d');paintPlant(ctx,createPlant('fivepeater'),130,210,1.45,0);return [...ctx.getImageData(0,0,260,260).data].filter((x,i)=>i%4===3&&x>128).length;})()`);
 assert.ok(five>7000,'R95 production five-headed portrait rendered');console.log('R95 real Chromium: ordinary custom deck selection, save and resume, fivepeater canvas art');
 // R96: actual menu controls and battle canvas, not mocked game state.
 await click('toMenu');const savedBeforeLab=await evaluate("JSON.stringify(Object.entries(localStorage).sort())");
 await click('labStart');await until(()=>evaluate("!document.getElementById('sandboxSetup').hidden"),'R96 lab setup');
 await click('sandboxBegin');await until(()=>evaluate("!document.getElementById('labToolsButton').hidden"),'R96 lab game started');
 await evaluate("document.getElementById('labPlant').value='fivepeater-gatling';document.getElementById('labCardSlot').value='0';");await click('labChangeCard');
 await evaluate("document.getElementById('labZombie').value='normal';document.getElementById('labRow').value='2';");await click('labSpawn');await click('labToolsClose');
 await click('temporarySlotButton');
 const labPrices=await evaluate("Array.from(document.querySelectorAll('#temporarySlotPanel .aux-options button'),b=>b.textContent)");
 assert.equal(labPrices.length,10);assert.ok(labPrices.every(t=>t.endsWith(' ☀0')));
 await click('temp-gatling');await drag(480,258,480,258);
 assert.ok(await evaluate("document.getElementById('saveIndicator').textContent.includes('实扣 0 阳光')"));
 await click('plantStatsButton');assert.equal(await evaluate("document.getElementById('plantStatsPanel').hidden"),false);await click('plantStatsClose');await click('quickSave');await click('toMenu');
 assert.equal(await evaluate("JSON.stringify(Object.entries(localStorage).sort())"),savedBeforeLab,'lab must not write formal saves');
 await click('customStart');await evaluate("document.getElementById('sandboxMap').value='pool';document.getElementById('customFlags').value='2';document.getElementById('customSun').value='1234';document.getElementById('customCount').value='12';");await click('sandboxBegin');await until(()=>evaluate("!document.getElementById('plantStatsButton').hidden"),'R96 custom game started');
 await click('toMenu');assert.equal(await evaluate("JSON.stringify(Object.entries(localStorage).sort())"),savedBeforeLab,'custom level must not write formal saves');
 await click('headerHelp');await click('fusionTreeOpen');await evaluate("document.getElementById('treePlant').value='fivepeater';document.getElementById('treePlant').dispatchEvent(new Event('change'));");assert.ok(await evaluate("document.getElementById('fusionTreeResults').textContent.includes('寒冰五线射手')"));await click('closeGuide');
 const variants=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js');return ['ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike'].map(id=>{const c=document.createElement('canvas');c.width=c.height=260;const g=c.getContext('2d');paintPlant(g,createPlant(id),130,210,1.45,0);let hash=2166136261,n=0;const d=g.getImageData(0,0,260,260).data;for(let i=0;i<d.length;i++){hash=Math.imul(hash^d[i],16777619);if(i%4===3&&d[i])n++;}return {hash,n};});})()`);
 assert.equal(new Set(variants.map(p=>p.hash)).size,4);assert.ok(variants.every(p=>p.n>3000));console.log('R96 real Chromium: sandbox controls, stats, fusion tree, isolated saves and four new independent plant renders');

 // R104: verify the actual production path differs from preserved older drawings,
 // contains unclipped pixels, shows a recoil/charge pose, and uses a bounded cache.
 const art104=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js'),{R104_IDS,drawR104Plant,r104CacheSize}=await import('./src/r104-fivepeater-art.js'),{drawR96Plant}=await import('./src/r96-plant-art.js'),{drawFivepeater}=await import('./src/r95-fivepeater-art.js');
 const stamp=(id,mode)=>{const p=createPlant(id);p.age=0;if(mode==='active'){p.attackFx=.24;p.spikeChargeTotal=800;}const before=JSON.stringify(p),c=document.createElement('canvas');c.width=c.height=280;const g=c.getContext('2d');
 if(mode==='old'){g.translate(140,230);g.scale(1.45,1.45);(id==='fivepeater'?drawFivepeater:drawR96Plant)(g,p,0,false);}else paintPlant(g,p,140,230,1.45,0);
 const d=g.getImageData(0,0,280,280).data;let hash=2166136261,n=0,x0=280,y0=280,x1=0,y1=0;for(let i=0;i<d.length;i++){hash=Math.imul(hash^d[i],16777619);if(i%4===3&&d[i]>32){n++;const k=(i-3)/4,x=k%280,y=Math.floor(k/280);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}return {hash:hash>>>0,n,bounds:[x0,y0,x1,y1],unchanged:JSON.stringify(p)===before};};
 const portraits=R104_IDS.map(id=>({id,idle:stamp(id,'idle'),active:stamp(id,'active'),old:stamp(id,'old')}));
 const c=document.createElement('canvas').getContext('2d');for(const id of R104_IDS)for(let i=0;i<100;i++)drawR104Plant(c,{id,age:i*.13,attackFx:(i%4)*.08,spikeChargeTotal:(i%5)*200});return {portraits,cache:r104CacheSize()};})()`);
 assert.equal(new Set(art104.portraits.map(x=>x.idle.hash)).size,5);
 assert.ok(art104.portraits.every(x=>x.idle.hash!==x.old.hash&&x.active.hash!==x.idle.hash&&x.idle.n>3500&&x.idle.unchanged&&x.active.unchanged&&x.idle.bounds[0]>1&&x.idle.bounds[1]>1&&x.idle.bounds[2]<278&&x.idle.bounds[3]<278),JSON.stringify(art104.portraits));
 assert.ok(art104.cache>0&&art104.cache<=40);console.log('R104 real Chromium: five new portraits, changed attack poses, preserved prior art, unclipped rendering and bounded 2x cache');

 // R105: actual canvas portraits, previous vector comparison, state and cache checks.
 const art105=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js'),{R105_IDS,drawR105Plant,drawR105Spore,r105CacheSize}=await import('./src/r105-mystery-art.js'),{drawMysteryPlant}=await import('./src/r88-art.js');
 const stamp=(id,mode)=>{const p=createPlant(id);p.age=0;if(mode==='active'){p.attackFx=.24;p.r43Crouch=1;p.squashWindup=.55;}const before=JSON.stringify(p),cv=document.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d');if(mode==='old'){c.translate(150,246);c.scale(1.45,1.45);drawMysteryPlant(c,p,0,false);}else paintPlant(c,p,150,246,1.45,0);
 const d=c.getImageData(0,0,300,300).data;let hash=2166136261,n=0,x0=300,y0=300,x1=0,y1=0;for(let i=0;i<d.length;i++){hash=Math.imul(hash^d[i],16777619);if(i%4===3&&d[i]>32){n++;const k=(i-3)/4,x=k%300,y=Math.floor(k/300);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}return {hash:hash>>>0,n,bounds:[x0,y0,x1,y1],unchanged:JSON.stringify(p)===before};};
 const portraits=R105_IDS.map(id=>({id,idle:stamp(id,'idle'),active:stamp(id,'active'),old:stamp(id,'old')}));
 const shots=['scaredy-king','scaredy-queen'].map(id=>{const cv=document.createElement('canvas');cv.width=cv.height=80;const c=cv.getContext('2d'),b={x:40,y:40,artPlantId:id,damage:29},before=JSON.stringify(b);drawR105Spore(c,b,1,false);const d=c.getImageData(0,0,80,80).data;let h=2166136261,n=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i])n++;}return {h,n,unchanged:before===JSON.stringify(b)};});
 const c=document.createElement('canvas').getContext('2d');for(const id of R105_IDS)for(let i=0;i<100;i++)drawR105Plant(c,{id,age:i*.15,attackFx:(i%4)*.08,r43Crouch:(i%5)/4,squashWindup:(i%5)*.1375});return {portraits,shots,cache:r105CacheSize()};})()`);
 assert.equal(new Set(art105.portraits.map(x=>x.idle.hash)).size,3);assert.ok(art105.portraits.every(x=>x.idle.hash!==x.old.hash&&x.active.hash!==x.idle.hash&&x.idle.n>3500&&x.idle.unchanged&&x.active.unchanged&&x.idle.bounds[0]>1&&x.idle.bounds[1]>1&&x.idle.bounds[2]<298&&x.idle.bounds[3]<298),JSON.stringify(art105.portraits));assert.equal(new Set(art105.shots.map(x=>x.h)).size,2);assert.ok(art105.shots.every(x=>x.n>200&&x.unchanged));assert.ok(art105.cache>0&&art105.cache<=48);
 console.log('R105 real Chromium: three independent royal bodies, crouch/windup states, two spore portraits and bounded cache');

 // R106: verify all seven revised drawings on the production renderer in Chromium.
 const art106=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js'),{R106_IDS,r106CacheSize,drawR106Fumes}=await import('./src/r106-art.js');
 const stamp=(id,active)=>{const p=createPlant(id);p.age=active?.6:0;if(active){p.attackFx=.24;p.r43Crouch=1;p.squashWindup=.55;}const before=JSON.stringify(p),cv=document.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d');paintPlant(c,p,150,236,1.45,0);const data=c.getImageData(0,0,300,300).data;let h=2166136261,n=0;for(let i=0;i<data.length;i++){h=Math.imul(h^data[i],16777619);if(i%4===3&&data[i])n++;}return {h,n,unchanged:before===JSON.stringify(p)};};
 const result=R106_IDS.map(id=>({id,idle:stamp(id,false),active:stamp(id,true)}));
 const cv=document.createElement('canvas');cv.width=400;cv.height=60;const c=cv.getContext('2d');drawR106Fumes(c,[{x:20,x2:380,y:30,life:.32,seed:7}]);const a=c.getImageData(0,0,400,60).data;const ends=[30,360].map(x=>{let n=0;for(let y=0;y<60;y++)for(let k=x-10;k<x+10;k++)if(a[(y*400+k)*4+3])n++;return n;});return {result,ends,cache:r106CacheSize()};})()`);
 assert.equal(new Set(art106.result.map(x=>x.idle.h)).size,7);assert.ok(art106.result.every(x=>x.idle.n>1200&&x.idle.h!==x.active.h&&x.idle.unchanged&&x.active.unchanged),JSON.stringify(art106));assert.ok(art106.ends.every(n=>n>10));assert.ok(art106.cache>0&&art106.cache<=48);console.log('R106 Chromium: seven original portraits, pose changes, fixed full-range smoke and bounded cache');

 // R107: production renderer, pixel comparison with preserved prior art and animation.
 const art107=await evaluate(`(async()=>{const {paintZombie}=await import('./src/render.js'),{newGame,spawn}=await import('./src/engine.js'),{R107_IDS,drawR107Machine,r107CacheSize}=await import('./src/r107-machine-art.js'),{drawR18Zombie}=await import('./src/zombie-art-r18.js'),{drawR38Zombie}=await import('./src/r38-art.js');
 const stamp=(type,mode)=>{const s=newGame();spawn(s,2,type,165);const z=s.zombies[0];z.y=295;z.anim=0;if(mode==='active'){z.x=149;z.anim=.3;z.hp=z.maxHp*.4;z.hitFx=.26;z.biteFx=.3;}const before=JSON.stringify(z),cv=document.createElement('canvas');cv.width=330;cv.height=330;const c=cv.getContext('2d');if(mode==='old'){c.translate(z.x,z.y);(type==='zomboss'?drawR18Zombie:drawR38Zombie)(c,z,false);}else paintZombie(c,z,0,0,108);
 const d=c.getImageData(0,0,330,330).data;let h=2166136261,n=0,x0=330,y0=330,x1=0,y1=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i]>32){n++;const k=(i-3)/4,x=k%330,y=Math.floor(k/330);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}return {h:h>>>0,n,bounds:[x0,y0,x1,y1],unchanged:before===JSON.stringify(z)};};
 const results=R107_IDS.map(id=>({id,idle:stamp(id,'idle'),active:stamp(id,'active'),old:stamp(id,'old')}));
 const c=document.createElement('canvas').getContext('2d');for(let i=0;i<100;i++)drawR107Machine(c,{type:'zomboss',x:1200,anim:i*.13,hp:(i%4+1)*250000,maxHp:1000000,biteFx:(i%4)*.1,hitFx:(i%4)*.08});
 return {results,cache:r107CacheSize()};})()`);
 assert.equal(new Set(art107.results.map(x=>x.idle.h)).size,3);
 assert.ok(art107.results.every(x=>x.idle.n>1600&&x.idle.h!==x.old.h&&x.active.h!==x.idle.h&&x.idle.unchanged&&x.active.unchanged&&x.idle.bounds[0]>1&&x.idle.bounds[1]>1&&x.idle.bounds[2]<328&&x.idle.bounds[3]<328),JSON.stringify(art107));assert.ok(art107.cache>0&&art107.cache<=18);
 console.log('R107 Chromium: three revised mechanical portraits, animation, unclipped idle drawing, unchanged state and bounded cache');

 // R108: verify four new sprites through the production canvas, while retaining
 // all previous art, real health layers, and bounded render-only pose caching.
 const art108=await evaluate(`(async()=>{const {paintZombie}=await import('./src/render.js'),{newGame,spawn}=await import('./src/engine.js'),{R108_IDS,drawR108Leader,r108CacheSize}=await import('./src/r108-leader-art.js'),{drawR38Zombie}=await import('./src/r38-art.js');
 const stamp=(type,mode)=>{const s=newGame();spawn(s,2,type,160);const z=s.zombies[0];z.y=250;z.anim=0;if(mode==='active'){z.anim=.25;z.hp=z.maxHp*.4;z.armor=0;z.biteFx=.3;z.hitFx=.26;z.leaderGrowthFx=.45;z.leaderThrowFx=.55;}const before=JSON.stringify(z),cv=document.createElement('canvas');cv.width=320;cv.height=300;const c=cv.getContext('2d');if(mode==='old'){c.translate(z.x,z.y);drawR38Zombie(c,z,false);}else paintZombie(c,z,0,0,108);const d=c.getImageData(0,0,320,300).data;let h=2166136261,n=0,x0=320,y0=300,x1=0,y1=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i]>32){n++;const k=(i-3)/4,x=k%320,y=Math.floor(k/320);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}return {h:h>>>0,n,bounds:[x0,y0,x1,y1],unchanged:before===JSON.stringify(z)};};
 const results=R108_IDS.map(id=>({id,idle:stamp(id,'idle'),active:stamp(id,'active'),old:stamp(id,'old')}));
 const c=document.createElement('canvas').getContext('2d');for(const id of R108_IDS)for(let i=0;i<40;i++)drawR108Leader(c,{type:id,anim:i*.2,hp:100-i,maxHp:100,armor:i%2?10:0,bodyShellArt:10,biteFx:(i%4)*.1,hitFx:(i%4)*.08,leaderGrowthFx:(i%4)*.15});
 return {results,cache:r108CacheSize()};})()`);
 assert.equal(new Set(art108.results.map(x=>x.idle.h)).size,4);assert.ok(art108.results.every(x=>x.idle.n>1000&&x.idle.h!==x.old.h&&x.active.h!==x.idle.h&&x.idle.unchanged&&x.active.unchanged&&x.idle.bounds[0]>1&&x.idle.bounds[1]>1&&x.idle.bounds[2]<318&&x.idle.bounds[3]<298),JSON.stringify(art108));assert.ok(art108.cache>0&&art108.cache<=32);console.log('R108 Chromium: four new leader portraits, armor and action poses, unchanged state, bounded cache');

 // Stage 2 revision 1: real Chromium verifies each enhanced character and the
 // preserved older renderer, pose changes, bounds and absence of state mutation.
 const art21=await evaluate(`(async()=>{const {paintZombie}=await import('./src/render.js'),{newGame,spawn}=await import('./src/engine.js'),{R2_1_IDS,drawR2_1Zombie,r2_1CacheSize}=await import('./src/r2-1-zombie-art.js'),{drawR18Zombie}=await import('./src/zombie-art-r18.js');
 const stamp=(type,mode)=>{const s=newGame();spawn(s,2,type,150);const z=s.zombies[0];z.y=245;z.anim=0;if(mode==='active'){z.anim=.3;z.hp=z.maxHp*.3;z.armor=0;z.hitFx=.26;z.biteFx=.24;}const before=JSON.stringify(z),cv=document.createElement('canvas');cv.width=300;cv.height=280;const c=cv.getContext('2d');if(mode==='old'){c.translate(z.x,z.y);drawR18Zombie(c,z,false);}else paintZombie(c,z,0,0,108);const d=c.getImageData(0,0,300,280).data;let h=2166136261,n=0,x0=300,y0=280,x1=0,y1=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i]>32){n++;const k=(i-3)/4,x=k%300,y=Math.floor(k/300);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}return {h:h>>>0,n,bounds:[x0,y0,x1,y1],unchanged:before===JSON.stringify(z)};};
 const results=R2_1_IDS.map(id=>({id,idle:stamp(id,'idle'),active:stamp(id,'active'),old:stamp(id,'old')}));
 const c=document.createElement('canvas').getContext('2d');for(const id of R2_1_IDS)for(let i=0;i<15;i++)drawR2_1Zombie(c,{type:id,anim:i*.2,hp:100-i,maxHp:100,armor:i%2?10:0,bodyShellArt:10,biteFx:(i%4)*.08,hitFx:(i%4)*.08});
 return {results,cache:r2_1CacheSize()};})()`);
 assert.equal(new Set(art21.results.map(x=>x.idle.h)).size,8);assert.ok(art21.results.every(x=>x.idle.n>1000&&x.idle.h!==x.old.h&&x.active.h!==x.idle.h&&x.idle.unchanged&&x.active.unchanged&&x.idle.bounds[0]>1&&x.idle.bounds[1]>1&&x.idle.bounds[2]<298&&x.idle.bounds[3]<278),JSON.stringify(art21));assert.ok(art21.cache>0&&art21.cache<=40);console.log('R2-1 Chromium: eight special zombie portraits, poses and bounded cache');

 // R2-2: six legacy atlas identities only, using the production painter.
 const art22=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js'),{drawPlantSprite,isPlantAtlasReady}=await import('./src/plant-sprites.js'),{R2_2_IDS,drawR2_2Plant,r2_2CacheSize}=await import('./src/r2-2-classic-art.js');
 if(!isPlantAtlasReady())throw Error('legacy atlas must load for comparison');
 const stamp=(id,mode)=>{const p=createPlant(id);p.age=0;if(mode==='active'){p.age=.6;p.attackFx=.3;p.hp=p.maxHp*.25;p.cannonTimer=.2;}const before=JSON.stringify(p),cv=document.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d');if(mode==='old'){c.translate(150,235);c.scale(1.35,1.35);if(!drawPlantSprite(c,p,0))throw Error(id+' legacy draw failed');}else paintPlant(c,p,150,235,1.35,0);
 const d=c.getImageData(0,0,300,300).data;let h=2166136261,n=0,x0=300,y0=300,x1=0,y1=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i]>32){n++;const k=(i-3)/4,x=k%300,y=Math.floor(k/300);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}return {h:h>>>0,n,bounds:[x0,y0,x1,y1],unchanged:before===JSON.stringify(p)};};
 const results=R2_2_IDS.map(id=>({id,idle:stamp(id,'idle'),active:stamp(id,'active'),old:stamp(id,'old')}));
 const c=document.createElement('canvas').getContext('2d');for(const id of R2_2_IDS)for(let i=0;i<18;i++)drawR2_2Plant(c,{id,age:i*.25,hp:100-i*4,maxHp:100,attackFx:(i%4)*.1,cannonTimer:i%2?.2:6});
 return {results,cache:r2_2CacheSize()};})()`);
 assert.equal(new Set(art22.results.map(x=>x.idle.h)).size,6);
 assert.ok(art22.results.every(x=>x.idle.n>1000&&x.idle.h!==x.old.h&&x.active.h!==x.idle.h&&x.idle.unchanged&&x.active.unchanged&&x.idle.bounds[0]>1&&x.idle.bounds[1]>1&&x.idle.bounds[2]<298&&x.idle.bounds[3]<298),JSON.stringify(art22));
 assert.ok(art22.cache>0&&art22.cache<=36);console.log('R2-2 Chromium: six original legacy-atlas replacements; previous atlas retained, animated poses and bounded 2x cache');

 // R2-26: all Fusion-style first-generation atlas plants render through the
 // production painter with independent idle, attack and hurt limb poses.
 const art226=await evaluate(`(async()=>{
  const {paintPlant}=await import('./src/render.js');
  const {createPlant}=await import('./src/model.js');
  const {PLANT_ATLAS_IDS,drawPlantSprite,isPlantAtlasReady}=await import('./src/plant-sprites.js');
  const {PVZ2_IDS}=await import('./src/r53-plants.js');
  if(!isPlantAtlasReady())throw Error('Fusion legacy atlas must be loaded');
  const stamp=(id,mode)=>{
   const p=createPlant(id);p.age=mode===0?0:.83;
   const poseSpecial=()=>{
    if(id==='cherry')p.fuseTimer=.1;
    else if(id==='wall')p.hp=p.maxHp*.55;
    else if(id==='potato')p.age=30;
    else if(id==='sun')p.sunTimer=25;
    else p.attackFx=.24;
   };
   if(mode===1)poseSpecial();
   if(mode===2){if(['cherry','wall','potato','sun','pea','chomper'].includes(id))poseSpecial();else p.hurtFx=.26;}
   const before=JSON.stringify(p),cv=document.createElement('canvas');cv.width=cv.height=300;
   const c=cv.getContext('2d');
   if(mode===3){c.translate(150,235);c.scale(1.25,1.25);if(!drawPlantSprite(c,p,p.age))throw Error(id+' atlas draw failed');}
   else paintPlant(c,p,150,235,1.25,p.age);
   const d=c.getImageData(0,0,300,300).data;let h=2166136261,n=0,x0=300,y0=300,x1=0,y1=0;
   for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i]>8){n++;const k=(i-3)/4,x=k%300,y=Math.floor(k/300);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}
   return {h:h>>>0,n,bounds:[x0,y0,x1,y1],unchanged:before===JSON.stringify(p)};
  };
  return {ids:PLANT_ATLAS_IDS,notPvz2:PLANT_ATLAS_IDS.every(id=>!PVZ2_IDS.includes(id)),
   rows:PLANT_ATLAS_IDS.map(id=>({id,idle:stamp(id,0),attack:stamp(id,1),hurt:stamp(id,2),direct:stamp(id,3)}))};
 })()`);
 assert.equal(art226.ids.length,49);assert.equal(new Set(art226.ids).size,49);assert.ok(art226.notPvz2);
 assert.ok(art226.rows.every(v=>v.idle.n>700&&(v.idle.h!==v.attack.h||v.idle.h!==v.hurt.h)&&v.direct.n>700&&v.idle.unchanged&&v.attack.unchanged&&v.hurt.unchanged&&v.idle.bounds[0]>1&&v.idle.bounds[1]>1&&v.idle.bounds[2]<298&&v.idle.bounds[3]<298),JSON.stringify(art226.rows.filter(v=>v.idle.h===v.attack.h||v.idle.h===v.hurt.h||v.direct.n<700)));
 assert.equal(new Set(art226.rows.map(v=>v.idle.h)).size,49);
 console.log('R2-26 Chromium: all 49 Fusion-style legacy plants, independent idle/attack/hurt motion and PvZ2 atlas separation passed');


 // R2-6: the actual renderer must show fewer visible petals after combat and
 // the same intact portrait after regrowth; check real left-origin round spacing.
 const wind26=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js'),{newGame,boardFor,spawn,tick,activatePlant}=await import('./src/engine.js'),{WIND_SUN,WIND_EMPEROR,WIND_PETALS}=await import('./src/r2-6-wind-sun.js');
 const stamp=p=>{const cv=document.createElement('canvas');cv.width=320;cv.height=320;const c=cv.getContext('2d'),before=JSON.stringify(p);paintPlant(c,p,160,245,1.5,0);const d=c.getImageData(0,0,320,320).data;let h=2166136261,n=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i]>32)n++;}return {h:h>>>0,n,unchanged:before===JSON.stringify(p)};};
 const s=newGame();s.spawnTimer=s.skyTimer=999;const B=boardFor(s),p=s.grid[2][1]=createPlant(WIND_SUN),idle=stamp(p);spawn(s,2,'normal',B.x+7*B.cw);const z=s.zombies[0];z.hp=z.maxHp=1e6;z.speed=z.baseSpeed=z.attack=0;tick(s,.05);const firing=stamp(p),remaining=p.windPetals;
 for(let i=0;i<180&&p.windPetals;i++)tick(s,.05);const empty=stamp(p),emptyCount=p.windPetals;s.zombies=[];for(let i=0;i<201;i++)tick(s,.05);const fullCount=p.windPetals;
 const w=newGame();w.spawnTimer=w.skyTimer=999;w.sun=1000;const ep=w.grid[2][3]=createPlant(WIND_EMPEROR);w.grid[1][3]=createPlant(WIND_SUN);const emIdle=stamp(ep);const activated=activatePlant(w,2,3);tick(w,.05);const emFire=stamp(ep);for(let i=0;i<3;i++)tick(w,.05);const rounds=w.bullets.filter(b=>b.windPetal),xs=[...new Set(rounds.map(b=>b.x))].sort((a,b)=>a-b);return {idle,firing,empty,remaining,emptyCount,fullCount,expected:WIND_PETALS,emIdle,emFire,activated,rounds:rounds.length,gap:xs[1]-xs[0],minX:Math.min(...xs),remainingWave:ep.windRemaining};})()`);
 assert.equal(wind26.remaining,wind26.expected-1);assert.equal(wind26.emptyCount,0);assert.equal(wind26.fullCount,wind26.expected);assert.ok(wind26.idle.n>wind26.empty.n);assert.notEqual(wind26.idle.h,wind26.firing.h);assert.notEqual(wind26.firing.h,wind26.empty.h);assert.ok(wind26.activated&&wind26.rounds===20&&wind26.remainingWave===380&&wind26.gap>=30&&wind26.minX<70);assert.notEqual(wind26.emIdle.h,wind26.emFire.h);assert.ok([wind26.idle,wind26.firing,wind26.empty,wind26.emIdle,wind26.emFire].every(x=>x.unchanged));console.log('R2-6 actual Chromium: independent petal loss, regrowth, active crown, 10-round waves and left-origin spacing');
 // R2-17: four individually drawn melon plants, pose changes and clipping.
 const art217=await evaluate(`(async()=>{const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js'),{R2_17_MELON_IDS}=await import('./src/r2-17-melon-art.js');
 const stamp=(id,mode)=>{const p=createPlant(id);p.age=.4;if(mode===1)p.attackFx=.24;if(mode===2)p.hurtFx=.26;const before=JSON.stringify(p),cv=document.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d');paintPlant(c,p,150,218,1.35,.4);const d=c.getImageData(0,0,300,300).data;let h=2166136261,n=0,x0=300,y0=300,x1=0,y1=0;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i]>8){n++;const k=(i-3)/4,x=k%300,y=Math.floor(k/300);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}return {h:h>>>0,n,bounds:[x0,y0,x1,y1],unchanged:before===JSON.stringify(p)};};return R2_17_MELON_IDS.map(id=>({id,frames:[0,1,2].map(m=>stamp(id,m))}));})()`);
 assert.equal(new Set(art217.map(x=>x.frames[0].h)).size,4);assert.ok(art217.every(x=>new Set(x.frames.map(f=>f.h)).size===3&&x.frames.every(f=>f.n>1000&&f.unchanged&&f.bounds[0]>1&&f.bounds[1]>1&&f.bounds[2]<298&&f.bounds[3]<298)),JSON.stringify(art217));console.log('R2-17 Chromium: four unique melon portraits, attack/hurt poses, no clipping or mutation');
 // R2-19: inspect the production canvas rather than trusting the routing table.
 const family219=await evaluate(`(async()=>{
  const {paintPlant}=await import('./src/render.js'),{createPlant}=await import('./src/model.js');
  const {R2_19_PUFF_IDS}=await import('./src/r2-19-puff-art.js');
  const {DENSE_PUFF_IDS,appendPuff}=await import('./src/r87-dense.js');
  const {drawR106Plant}=await import('./src/r106-art.js'),{drawR2_5SquashPlant}=await import('./src/r2-5-squash-art.js');
  const cv=document.createElement('canvas');cv.width=cv.height=300;
  const c=cv.getContext('2d',{willReadFrequently:true});
  function stamp(p,original){
   const before=JSON.stringify(p);
   c.clearRect(0,0,300,300);c.save();
   if(original){c.translate(150,215);c.scale(1.4,1.4);original(c,p,.4,matchMedia('(prefers-reduced-motion: reduce)').matches);}
   else paintPlant(c,p,150,215,1.4,.4);
   c.restore();
   const data=c.getImageData(0,0,300,300).data;
   let h=2166136261,n=0,clipped=false;
   for(let i=0;i<data.length;i++){
    h=Math.imul(h^data[i],16777619);
    if(i%4===3&&data[i]>8){const k=(i-3)/4;n++;if(k%300<2||k%300>297||k<600||k>=89400)clipped=true;}
   }
   return {h:h>>>0,n,clipped,intact:before===JSON.stringify(p)};
  }
  const rows=DENSE_PUFF_IDS.map(id=>{
   const p=createPlant(id);p.age=.4;
   const idle=stamp(p),direct=id==='puff'?stamp(p,drawR106Plant):id==='puff-squash'?stamp(p,drawR2_5SquashPlant):null;
   const attack=stamp({...p,attackFx:.24}),hurt=stamp({...p,hurtFx:.26});
   appendPuff(p,{hp:150,age:.1});appendPuff(p,{hp:75,age:.2});
   return {id,idle,direct,attack,hurt,trio:stamp(p),enhanced:R2_19_PUFF_IDS.includes(id)};
  });
  return rows;
 })()`);
 assert.equal(family219.length,16);
 const enhanced219=family219.filter(row=>row.enhanced);
 assert.equal(new Set(enhanced219.map(row=>row.idle.h)).size,8);
 for(const row of family219){
  for(const f of [row.idle,row.attack,row.hurt,row.trio])assert.ok(f.n>750&&f.intact&&!f.clipped,JSON.stringify(row));
  assert.notEqual(row.idle.h,row.trio.h,row.id);
  if(row.direct)assert.equal(row.idle.h,row.direct.h,row.id);
  if(row.enhanced)assert.equal(new Set([row.idle.h,row.attack.h,row.hurt.h]).size,3,row.id);
 }
 console.log('R2-19 Chromium: 15 single and dense families, 8 distinct action portraits, original HD puff and squash preserved');
 // Compare the production canvas text to the balance on both sides of a placement.
 const receipts=await evaluate(`(async()=>{
  const {TEMP_SLOT_IDS}=await import('./src/r2-20-temporary.js');
  const {SEEDS,RECIPES,getPlant,recipeFor}=await import('./src/model.js');
  const {newAdventure,newTravel,newSandbox,boardFor,ENDLESS,ZOMBIE_IDS,plantHere}=await import('./src/engine.js');
  const {drawScene}=await import('./src/render.js');
  const canvas=document.createElement('canvas');canvas.width=1440;canvas.height=820;
  const c=canvas.getContext('2d'),fill=c.fillText.bind(c),rows=[];
  let balance,label;
  c.fillText=(t,x,y,...args)=>{if(x===128&&y===37)balance=Number(t);if(x===1356&&y===103)label=t;fill(t,x,y,...args);};
  for(const create of [newAdventure,newTravel,()=>newSandbox('custom'),()=>newSandbox('lab')]){
   for(const id of TEMP_SLOT_IDS){
    const s=create();s.tempSeed=id;
    const draw=()=>{balance=label=null;drawScene(c,s,{SEEDS,RECIPES,BOARD:boardFor(s),ENDLESS,ZOMBIE_IDS,getPlant,recipeFor});};
    draw();const before=balance,price=label;
    if(!plantHere(s,1,3,id))throw Error(s.levelId+' '+id);
    draw();rows.push([price,before,balance,s.sun]);
   }
  }
  return rows;
 })()`);
 assert.equal(receipts.length,40);
 receipts.forEach(([label,before,after,actual],i)=>{
  const cost=i>=30?0:[25,0,250,425,325,75,75,100,50,325][i%10];
  assert.equal(label,i<30&&i%10===1?'10秒后 ☀200/300':'☀'+cost);
  assert.equal(after,actual);assert.equal(before-after,cost);
 });
 console.log('R2-24 Chromium: 40 temporary card HUD prices and balance changes verified');
 const temporary=await evaluate(`(async()=>{
  const {TEMP_PLANTS,TEMP_CLIP,LOAN_DOOM,GOLD_SHIELD}=await import('./src/r2-20-temporary.js');
  const {paintPlant,drawScene}=await import('./src/render.js');
  const {createPlant,SEEDS,RECIPES,getPlant,recipeFor}=await import('./src/model.js');
  const {newGame,boardFor,ENDLESS,ZOMBIE_IDS,plantHere,activatePlant,tick,spawn}=await import('./src/engine.js');
  const canvas=document.createElement('canvas');canvas.width=1440;canvas.height=820;
  const c=canvas.getContext('2d',{willReadFrequently:true}),s=newGame();s.sun=99999;
  const frames=TEMP_PLANTS.map((v,i)=>{
   // 金盾是独立卡槽产物（纯挡伤害），不走「底座＋弹夹」融合路径。
   const pure=v.id===GOLD_SHIELD;
   s.cooldowns={};s.tempSeed=pure?v.id:v.inputs?TEMP_CLIP:v.id;
   if(v.inputs&&!pure)s.grid[2][i]=createPlant(v.inputs[0]);
   if(!plantHere(s,2,i,s.tempSeed))throw Error(v.id);
   const p=v.id===LOAN_DOOM?createPlant(v.id):s.grid[2][i];p.age=1;
   if(p.id!==v.id)throw Error(v.id);
   c.clearRect(0,0,240,240);paintPlant(c,p,120,200,1.6,.2);
   const a=c.getImageData(0,0,240,240).data;let n=0,h=0;
   for(let j=3;j<a.length;j+=4)if(a[j]){n++;h=(Math.imul(h,31)+a[j-2]+j)|0;}
   return {n,h};
  });
  s.sun=350;s.cooldowns={};activatePlant(s,2,0);activatePlant(s,2,4);spawn(s,1,'normal',1090);
  for(let i=0;i<4;i++)tick(s,.05);
  drawScene(c,s,{SEEDS,RECIPES,BOARD:boardFor(s),ENDLESS,ZOMBIE_IDS,getPlant,recipeFor});
  return {frames,loans:s.doomLoans.length,spent:s.grid[2].slice(0,5).map(p=>p.shotsFired),hp:s.grid[2][4].hp,sun:s.sun};
 })()`);
 assert.equal(new Set(temporary.frames.map(f=>f.h)).size,9);
 assert.ok(temporary.frames.every(f=>f.n>1500));
 assert.deepEqual(temporary.spent,[20,2,2,1,0]);
 assert.equal(temporary.loans,1);assert.equal(temporary.hp,750);assert.equal(temporary.sun,350);
 console.log('R2-20 Chromium: nine temporary plants, loan, cost, fusion, actions and battle rendering passed');
 // R2-56 real-browser coverage: verify enhanced bodies remain visible,
 // independent, unclipped and animated while the simulation state stays intact.
 const details256=await evaluate(`(async()=>{
  const {TEMP_PLANTS}=await import('./src/r2-20-temporary.js');
  const {drawTemporary}=await import('./src/r2-20-temporary-art.js');
  const {drawR17Zombie,r17WalkerCacheSize}=await import('./src/zombie-art-r17.js');
  const canvas=document.createElement('canvas');canvas.width=260;canvas.height=400;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  function stamp(draw){c.clearRect(0,0,260,400);draw();const data=c.getImageData(0,0,260,400).data;let n=0,h=2166136261,clip=false;for(let i=0;i<data.length;i++){h=Math.imul(h^data[i],16777619);if(i%4===3&&data[i]>8){const k=(i-3)/4;n++;if(k%260<2||k%260>257||k<520||k>=103480)clip=true;}}return {n,h:h>>>0,clip};}
  const temp=TEMP_PLANTS.map(m=>{const p={...m,age:1,attackFx:.04,maxHp:m.hp},before=JSON.stringify(p);const a=stamp(()=>drawTemporary(c,p,130,235,1.5,.25)),b=stamp(()=>drawTemporary(c,p,130,235,1.5,.85));return {id:p.id,a,b,intact:JSON.stringify(p)===before};});
  const walkers=['pogo','yeti','ducky','duck-cone','duck-bucket','bungee'].map(type=>{const z={type,anim:.25,x:800,y:400,hp:900,maxHp:1000,armor:500,armorMax:500},before=JSON.stringify(z);function draw(model){c.save();c.translate(130,380);drawR17Zombie(c,model);c.restore();}const a=stamp(()=>draw(z)),b=stamp(()=>draw({...z,anim:.9}));return {type,a,b,intact:before===JSON.stringify(z)};});
  return {temp,walkers,cache:r17WalkerCacheSize()};
 })()`);
 assert.equal(new Set(details256.temp.map(v=>v.a.h)).size,9);
 assert.equal(new Set(details256.walkers.map(v=>v.a.h)).size,6);
 assert.ok([...details256.temp,...details256.walkers].every(v=>v.intact&&v.a.n>1000&&v.b.n>1000&&v.a.h!==v.b.h&&!v.a.clip&&!v.b.clip),JSON.stringify(details256));
 assert.ok(details256.cache>0&&details256.cache<=64);
 console.log('R2-56 Chromium: 9 improved temporary plants, 6 articulated special zombie bodies, state retained, bounded 3x cache');
 // R2-57: exercise the cached drawable in actual Chromium and confirm that
 // the production dispatcher reaches it only for genuine old fallbacks.
 const details257=await evaluate(`(async()=>{
  const {drawR257Legacy,legacyDetailKind,r257CacheSize,isR257LegacyLayer,r262LegacyIds,r262HeadCacheSize,r263LegacyIds,r263HeadCacheSize,r264LegacyIds,r264HeadCacheSize,r265LegacyIds,r265HeadCacheSize}=await import('./src/r2-57-legacy-art.js');
  const {ART_ROSTER}=await import('./src/art-audit.js');
  const {paintPlant}=await import('./src/render.js');
  const {createPlant}=await import('./src/model.js');
  const canvas=document.createElement('canvas');canvas.width=260;canvas.height=260;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  let hits=0;const original=c.drawImage.bind(c);c.drawImage=(source,...args)=>{if(isR257LegacyLayer(source))hits++;return original(source,...args);};
  const actual=[];
  for(const m of ART_ROSTER){if(!legacyDetailKind(m.id,m.icon))continue;const p=createPlant(m.id);if(!p)continue;p.age=.3;hits=0;c.clearRect(0,0,260,260);paintPlant(c,p,130,200,1,.3);if(hits)actual.push(m.id);}
  const protectedIds=['boomerang-umbrella','small-mushroom-colony','ultimate-melon-dart','temp-shield','puff','puff-squash','starfruit','cactus','melon','repeater','garlic','kernel','blover'];
  const protectedHits=protectedIds.map(id=>{const p=createPlant(id);hits=0;paintPlant(c,p,130,200,1,.3);return hits;});
  const samples=[{id:'umbrella-nut',icon:'umbrella-nut'},{id:'frost-cattail',icon:'cattail-ice'},{id:'doom-plantern',icon:'plantern'},{id:'sea-ice',icon:'seashroom'},{id:'gloom-fire',icon:'gloom'},{id:'goldmagnet-marigold',icon:'goldmagnet'},{id:'sun-lilypad',icon:'lilypad'}];
  function stamp(p){c.clearRect(0,0,260,260);c.save();c.translate(130,205);c.scale(1.4,1.4);drawR257Legacy(c,p,p.age);c.restore();const data=c.getImageData(0,0,260,260).data;let h=2166136261,n=0,clipped=false;for(let i=0;i<data.length;i++){h=Math.imul(h^data[i],16777619);if(i%4===3&&data[i]>8){const k=(i-3)/4;n++;if(k%260<2||k%260>257||k<520||k>=67080)clipped=true;}}return {h:h>>>0,n,clipped};}
  const frames=samples.map(m=>{const p={...m,age:.2,attackFx:0},before=JSON.stringify(p),a=stamp(p),b=stamp({...p,age:1.05,attackFx:.20});return {id:p.id,a,b,intact:before===JSON.stringify(p)};});
  const actual262=actual.filter(id=>r262LegacyIds.includes(id));
  const candidates=[...new Set(actual262)].map(id=>{const p=createPlant(id);return {...p,age:.25,attackFx:0};});
  const newFamilies=new Set(candidates.map(p=>legacyDetailKind(p.id,p.icon)));
  const garlicRoutes=[...new Set(actual262)].filter(id=>{const p=createPlant(id);return legacyDetailKind(p.id,p.icon)==='garlic';});
  const improved=candidates.map(p=>{const before=JSON.stringify(p),a=stamp(p),b=stamp({...p,age:1.1,attackFx:.20});return {id:p.id,a,b,intact:before===JSON.stringify(p)};});
  const headCache=r262HeadCacheSize();
  for(let frame=0;frame<20;frame++)for(const p of candidates){c.save();c.translate(130,205);drawR257Legacy(c,{...p,age:frame*.1,attackFx:frame%4*.05});c.restore();}
  const actual263=[...new Set(actual.filter(id=>r263LegacyIds.includes(id)))];
  const samples263=actual263.map(id=>({...createPlant(id),age:.22,attackFx:0}));
  const frames263=samples263.map(p=>{const before=JSON.stringify(p),a=stamp(p),b=stamp({...p,age:1.2,attackFx:.2});return {id:p.id,a,b,intact:before===JSON.stringify(p)};});
  const cache263=r263HeadCacheSize();
  for(let i=0;i<15;i++)for(const p of samples263){c.save();c.translate(130,205);drawR257Legacy(c,{...p,age:i*.08},i*.08);c.restore();}
  const actual264=[...new Set(actual.filter(id=>r264LegacyIds.includes(id)))];
  const samples264=actual264.map(id=>({...createPlant(id),age:.22,attackFx:0}));
  const frames264=samples264.map(p=>{const before=JSON.stringify(p),a=stamp(p),b=stamp({...p,age:1.2,attackFx:.2});return {id:p.id,a,b,intact:before===JSON.stringify(p)};});
  const cache264=r264HeadCacheSize();
  for(let i=0;i<15;i++)for(const p of samples264){c.save();c.translate(130,205);drawR257Legacy(c,{...p,age:i*.08},i*.08);c.restore();}
  const actual265=[...new Set(actual.filter(id=>r265LegacyIds.includes(id)))];
  const samples265=actual265.map(id=>({...createPlant(id),age:.22,attackFx:0}));
  const frames265=samples265.map(p=>{const before=JSON.stringify(p),a=stamp(p),b=stamp({...p,age:1.2,attackFx:.2});return {id:p.id,a,b,intact:before===JSON.stringify(p)};});
  return {actual,actual262,garlicRoutes,actual263,actual264,actual265,frames265,cache265:r265HeadCacheSize(),frames264,families264:new Set(samples264.map(p=>legacyDetailKind(p.id,p.icon))).size,cache264,cache264After:r264HeadCacheSize(),frames263,families263:new Set(samples263.map(p=>legacyDetailKind(p.id,p.icon))).size,cache263,cache263After:r263HeadCacheSize(),protectedHits,frames,improved,families:newFamilies.size,cache:r257CacheSize(),headCache,headCacheAfter:r262HeadCacheSize()};
 })()`);
 assert.ok(details257.actual.length>0,'No genuine low-detail production routes reached the upgrade');
 assert.ok(details257.protectedHits.every(n=>n===0),'Existing dedicated HD artwork was overridden');
 assert.equal(new Set(details257.frames.map(p=>p.a.h)).size,7);
 assert.ok(details257.frames.every(p=>p.a.h!==p.b.h&&p.a.n>900&&p.b.n>900&&p.intact&&!p.a.clipped&&!p.b.clipped),JSON.stringify(details257));
 assert.ok(details257.cache>0&&details257.cache<=36);
 assert.ok(new Set(details257.actual262).size>=20,'Not enough genuine R2-62 fallback routes: '+details257.actual262.join(', '));
 // R2-71: every garlic-family R2-62 fallback now uses an original portrait,
 // so only seven low-detail families remain in the production dispatcher.
 assert.equal(details257.families,7);
 assert.deepEqual(details257.garlicRoutes,[],'garlic family must no longer use the vector fallback');
 assert.ok(details257.improved.every(p=>p.a.h!==p.b.h&&p.a.n>900&&p.b.n>900&&p.intact&&!p.a.clipped&&!p.b.clipped),JSON.stringify(details257.improved.filter(p=>p.a.h===p.b.h||p.a.n<=900||p.b.n<=900||!p.intact||p.a.clipped||p.b.clipped)));
 assert.ok(details257.headCache>0&&details257.headCache<=64&&details257.headCacheAfter===details257.headCache);
 console.log('R2-62 Chromium: '+new Set(details257.actual262).size+' genuinely low-detail fusion plants, '+details257.families+' original families, fixed-size head cache '+details257.headCache);
 console.log('R2-62 new production routes: '+[...new Set(details257.actual262)].join(', '));
 assert.ok(details257.actual263.length>=20,'R2-63 production routes: '+details257.actual263.join(', '));
 assert.ok(details257.families263>=5,'R2-63 family coverage: '+details257.families263);
 assert.ok(details257.frames263.every(p=>p.a.h!==p.b.h&&p.a.n>900&&p.b.n>900&&p.intact&&!p.a.clipped&&!p.b.clipped),JSON.stringify(details257.frames263.filter(p=>p.a.h===p.b.h||p.a.n<=900||p.b.n<=900||!p.intact||p.a.clipped||p.b.clipped)));
 assert.ok(details257.cache263>0&&details257.cache263<=72&&details257.cache263===details257.cache263After);
 console.log('R2-63 Chromium: '+details257.actual263.length+' genuine low-detail fusion plants, '+details257.families263+' families; '+details257.actual263.join(', '));
 assert.ok(details257.actual264.length>=12,'R2-64 production routes: '+details257.actual264.join(', '));
 assert.ok(details257.families264>=4,'R2-64 family coverage: '+details257.families264);
 assert.ok(details257.frames264.every(p=>p.a.h!==p.b.h&&p.a.n>900&&p.b.n>900&&p.intact&&!p.a.clipped&&!p.b.clipped),JSON.stringify(details257.frames264.filter(p=>p.a.h===p.b.h||p.a.n<=900||p.b.n<=900||!p.intact||p.a.clipped||p.b.clipped)));
 assert.ok(details257.cache264>0&&details257.cache264<=64&&details257.cache264===details257.cache264After);
 console.log('R2-64 Chromium: '+details257.actual264.length+' genuine low-detail fusion plants, '+details257.families264+' families; '+details257.actual264.join(', '));
 assert.ok(details257.actual265.length>=2,'R2-65 production routes: '+details257.actual265.join(', '));
 assert.ok(details257.frames265.every(p=>p.a.h!==p.b.h&&p.a.n>900&&p.b.n>900&&p.intact&&!p.a.clipped&&!p.b.clipped),JSON.stringify(details257.frames265));
 assert.ok(details257.cache265>0&&details257.cache265<=16);
 console.log('R2-65 Chromium: '+details257.actual265.length+' genuine low-detail fusion plants; '+details257.actual265.join(', '));
 const perf265=await evaluate(`(async()=>{
  const {drawR265Star}=await import('./src/render.js');const {drawR107Machine,r265WheelCacheSize}=await import('./src/r107-machine-art.js');
  const cv=document.createElement('canvas');cv.width=cv.height=200;const c=cv.getContext('2d',{willReadFrequently:true});
  const signature=()=>Array.from(c.getImageData(0,0,200,200).data).join(',');
  const angles=[0,.123,1.2,4.3];let exact=true;
  for(const angle of angles){c.clearRect(0,0,200,200);drawR265Star(c,100.3,98.7,angle,'#f2c64b');const a=signature();c.clearRect(0,0,200,200);c.save();c.translate(100.3,98.7);c.rotate(angle);c.beginPath();for(let k=0;k<10;k++){const t=k*Math.PI/5-Math.PI/2,r=k%2?7:14;k?c.lineTo(Math.cos(t)*r,Math.sin(t)*r):c.moveTo(Math.cos(t)*r,Math.sin(t)*r);}c.closePath();c.fillStyle='#f2c64b';c.fill();c.restore();exact=exact&&a===signature();}
  const z={type:'ultimate-mecha-nut',x:100,hp:100,maxHp:100};function wheel(x,read=true){c.clearRect(0,0,200,200);c.save();c.translate(100,140);drawR107Machine(c,{...z,x});c.restore();return read?signature():null;}
  const first=wheel(100),warm=r265WheelCacheSize(),second=wheel(112.7);for(let i=0;i<100;i++)wheel(110+i*.21,false);return {exact,continuous:first!==second,cacheStable:warm===r265WheelCacheSize()};
 })()`);
 assert.ok(perf265.exact&&perf265.continuous&&perf265.cacheStable,JSON.stringify(perf265));
 console.log('R2-65 Chromium: star vector pixels identical; mechanical tread rotates continuously with stable cached layers');
 console.log('R2-57 Chromium: genuine old fallback plants upgraded:',details257.actual.filter(id=>!details257.actual262.includes(id)&&!details257.actual263.includes(id)&&!details257.actual264.includes(id)&&!details257.actual265.includes(id)).join(', '));
 // R2-67: high-cost fusion is opt-in and order-independent; with the option on
 // only high-cost plants can be fused, all normal recipes are blocked.
 const premium=await evaluate(`(async()=>{
  const {newSandbox,plantHere}=await import('./src/engine.js');
  const {createPlant,getPlant}=await import('./src/model.js');
  const run=(enabled,base,add,deck)=>{const s=newSandbox('lab',{map:'day',deckIds:deck||['doom','jalapeno']});s.premiumFusion=enabled;s.tempSeed='gold-shield';s.grid[2][1]=createPlant(base);const ok=plantHere(s,2,1,add);return {ok,id:s.grid[2][1]?.id};};
  return {offA:run(false,'jalapeno','doom'),offB:run(false,'doom','jalapeno'),
   onA:run(true,'jalapeno','doom'),onB:run(true,'doom','jalapeno'),
   plainOff:run(false,'sun','pea',['sun','pea']),plainOn:run(true,'sun','pea',['sun','pea']),
   hongboOff:run(false,'southwest-shroom','cherry',['cherry']),hongboOn:run(true,'southwest-shroom','cherry',['cherry']),
   dazzleOff:run(false,'southwest-shroom','gold-shield',['gold-shield']),dazzleOn:run(true,'southwest-shroom','gold-shield',['gold-shield']),
   holyOff:run(false,'hongbo-shroom','dazzle-shroom',['dazzle-shroom']),holyOn:run(true,'hongbo-shroom','dazzle-shroom',['dazzle-shroom']),
   rounds:['southwest-holy-shroom','hongbo-shroom','dazzle-shroom'].map(id=>getPlant(id).holyFieldFireRounds)};
 })()`);
 for(const key of ['offA','offB'])assert.deepEqual(premium[key],{ok:true,id:'doom-jalapeno'});
 for(const key of ['onA','onB'])assert.deepEqual(premium[key],{ok:true,id:'southwest-shroom'});
 assert.deepEqual(premium.plainOff,{ok:true,id:'solar-pea'});
 assert.deepEqual(premium.plainOn,{ok:false,id:'sun'},'开启高价融合时不能合普通植物');
 assert.deepEqual(premium.hongboOff,{ok:true,id:'hongbo-shroom'});
 assert.deepEqual(premium.dazzleOff,{ok:true,id:'dazzle-shroom'});
 assert.deepEqual(premium.holyOff,{ok:true,id:'southwest-holy-shroom'});
 for(const [key,base] of [['hongboOn','southwest-shroom'],['dazzleOn','southwest-shroom'],['holyOn','hongbo-shroom']])assert.deepEqual(premium[key],{ok:false,id:base},key+' 开启高价时不能合非高价植物');
 assert.deepEqual(premium.rounds,[3,1,1],'神圣 3 次全场，宏波/炫炫各 1 次');
 await click('labStart');await until(()=>evaluate("!document.getElementById('sandboxSetup').hidden"),'R2-67 lab setup');
 await click('sandboxBegin');await until(()=>evaluate("!document.getElementById('labToolsButton').hidden"),'R2-67 lab game');
 assert.equal(await evaluate("document.getElementById('premiumFusionToggle').getAttribute('aria-pressed')"),'false');
 await click('premiumFusionToggle');
 assert.equal(await evaluate("document.getElementById('premiumFusionToggle').getAttribute('aria-pressed')"),'true');
 assert.ok(await evaluate("document.getElementById('premiumFusionToggle').textContent.includes('开')"));
 console.log('R2-67 Chromium: opt-in premium fusion keeps doom-jalapeno, blocks every normal recipe, new chain and full-field rounds work');
 // R2-68: official pea family (fire/sling/sniper) plus super-gatling; brother ultimate
 // varies pea attributes and torch follows official melt/re-light rules.
 const pea=await evaluate(`(async()=>{
  const {newGame,plantHere,tick,spawn,BOARD}=await import('./src/engine.js');
  const {getPlant,createPlant,recipeFor}=await import('./src/model.js');
  const {PEA_FAMILY_IDS}=await import('./src/r2-68-pea-family.js');
  const {R2_68_ART_IDS,drawR2_68Plant}=await import('./src/r2-68-pea-art.js');
  const names=PEA_FAMILY_IDS.map(id=>getPlant(id)?.name);
  const labels=['sniper-pea','super-gatling'].every(id=>!getPlant(id).desc.includes('融合版'));
  const recipe=recipeFor('sniper-pea','pea')?.id;
  const deck=id=>{const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(id)];return s;};
  // 狙击跨行索敌
  const sn=deck('sniper-pea');plantHere(sn,2,0,'sniper-pea');
  spawn(sn,0,'zomboni',1000);sn.zombies[0].speed=0;
  let shot=null;for(let i=0;i<70&&!shot;i++){tick(sn,.05);shot=sn.bullets[0]||null;}
  const sniper=shot&&{icon:shot.icon,sniper:shot.sniper,homing:shot.homing,antiAir:shot.antiAir,damage:shot.damage};
  // 超级机枪射手大招：倾泻带方向的普通/火/冰/蒜毒/魅惑五种豌豆
  const gt=deck('super-gatling');plantHere(gt,2,0,'super-gatling');
  spawn(gt,2,'zomboni',1000);gt.zombies[0].speed=0;
  const gp=gt.grid[2][0];gp.brotherUltimateTimer=1;gp.brotherUltimateShotTimer=0;
  tick(gt,.05);
  const flight=gt.bullets.slice(0,6).map(b=>({ref:b,y0:b.y,vy:b.vy,directed:b.r68Directed}));
  for(let n=0;n<3;n++)tick(gt,.02);
  const moved=flight.filter(x=>Math.abs(x.vy)>2).every(x=>Math.sign(x.ref.y-x.y0)===Math.sign(x.vy));
  for(let n=0;n<8;n++)tick(gt,.05);
  const ult=gt.bullets.map(b=>({kind:b.poison?'蒜毒':b.charmOnKill?'魅惑':b.charmChance?'魅惑':b.freezeHit?'冰':b.firePeaShot?'火':'普通',vy:b.vy}));
  // 魅惑弹：致命命中后恢复半血并魅惑，非致命命中不直接魅惑
  const hypno=(hp,maxHp)=>{const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;
   spawn(s,2,'normal',1400);const z=s.zombies[0];z.speed=0;z.hp=hp;z.maxHp=maxHp;z.armor=0;
   s.bullets.push({x:z.x-1,y:z.y-24,row:2,damage:20,life:1,speed:0,icon:'hypno-pea',artPlantId:'hypno-pea',charmOnKill:true,hit:new Set(),torchCells:new Set()});
   tick(s,.01);return {hp:z.hp,charmed:z.charmed,dead:z.dead};};
  const lethal=hypno(20,200),nonLethal=hypno(1500,1500);
  // 雷神碎冰大招保持原样
  const ts=deck('thunder-god-shatter');plantHere(ts,2,0,'thunder-god-shatter');
  spawn(ts,2,'zomboni',1000);ts.zombies[0].speed=0;
  const tp=ts.grid[2][0];tp.brotherUltimateTimer=1;tp.brotherUltimateShotTimer=0;
  tick(ts,.05);
  const thunderIcons=[...new Set(ts.bullets.map(b=>b.icon))];
  // R2-70 过火矩阵：不同子弹与不同树桩各有不同转化，属性弹不再一律经过后不变
  const pass=(props,id='torch')=>{const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;
   if(!plantHere(s,2,2,id))s.grid[2][2]=createPlant(id);
   s.bullets.push({x:BOARD.x+1.5*BOARD.cw,y:BOARD.y+2.5*BOARD.ch,row:2,originX:BOARD.x+1.5*BOARD.cw,life:6,speed:325,damage:20,icon:'pea',hit:new Set(),torchCells:new Set(),...props});
   const b=s.bullets[0];for(let i=0;i<30;i++)tick(s,.02);
   return {icon:b.icon,damage:b.damage,freezeHit:b.freezeHit||0,torchLevel:b.torchLevel||0,poison:b.poison||0,
    charmOnKill:!!b.charmOnKill,emberHit:!!b.emberHit,splash:b.splash?.damage??0};};
 const matrix={torch:pass({icon:'pea',damage:20}),blaze:pass({icon:'pea',damage:20},'blaze-torch'),
  super:pass({icon:'pea',damage:20},'super-torch'),polar:pass({icon:'pea',damage:20},'polar-torch'),
  ember:pass({icon:'pea',damage:20},'ember-torch'),garlic:pass({icon:'pea',damage:20},'garlic-torch'),
  hypno:pass({icon:'pea',damage:20},'hypno-torch'),threeIce:pass({icon:'ice-pea',damage:20,freezeHit:10},'three-torch'),
  electricBlaze:pass({icon:'electric-pea',damage:20,pierce:true},'blaze-torch'),
  poisonPolar:pass({icon:'pea',damage:20,poison:5,noIgnite:true},'polar-torch'),
  threePea:pass({icon:'threepeater',damage:20}),fivePea:pass({icon:'fivepeater',damage:20}),
  threePeaPolar:pass({icon:'threepeater',damage:20},'polar-torch'),
  charredThree:pass({icon:'charred-three',damage:40})};
 return {names,labels,recipe,artIds:R2_68_ART_IDS.length,sniper,ult,lethal,nonLethal,thunderIcons,moved,matrix,
  normal:pass({icon:'pea',damage:20}),ice:pass({icon:'ice-pea',damage:20,freezeHit:10}),
  fire:pass({icon:'fire-pea',damage:40,firePeaShot:true}),poison:pass({icon:'pea',damage:20,poison:5,noIgnite:true,artPlantId:'goo-pea'}),
  electric:pass({icon:'electric-pea',damage:20,pierce:true,artPlantId:'electric-pea'})};
 })()`);
 assert.deepEqual(pea.names,['火焰豌豆射手','豌豆迫击炮','狙击射手','超级机枪射手']);
 assert.equal(pea.labels,true);assert.equal(pea.recipe,'super-gatling');assert.equal(pea.artIds,4);
 assert.deepEqual(pea.sniper,{icon:'sniper-pea',sniper:true,homing:true,antiAir:true,damage:500});
 assert.ok(pea.ult.length>=3,'大招应倾泻多发');
 for(const kind of ['普通','火','冰','蒜毒','魅惑'])assert.ok(pea.ult.some(b=>b.kind===kind),'大招缺少 '+kind);
 assert.ok(new Set(pea.ult.map(b=>b.vy.toFixed(3))).size>1,'每发方向应散乱不同');
 assert.equal(pea.moved,true,'子弹须真实按 vy 斜飞，而非只有方向字段');
 assert.deepEqual(pea.lethal,{hp:100,charmed:true,dead:false},'魅惑弹致命命中后应恢复半血并魅惑');
 assert.deepEqual(pea.nonLethal,{hp:1480,charmed:false,dead:false},'魅惑弹非致命命中不应直接魅惑');
 assert.deepEqual(pea.thunderIcons,['thunder-god-shatter'],'雷神碎冰大招应保持原样');
 assert.equal(pea.normal.icon,'fire-pea');assert.equal(pea.normal.damage,40);
 assert.equal(pea.ice.icon,'pea');assert.equal(pea.ice.freezeHit,0);
 assert.equal(pea.fire.icon,'fire-pea');assert.equal(pea.fire.damage,40);
 assert.equal(pea.poison.icon,'fire-pea');assert.equal(pea.poison.damage,40);assert.equal(pea.poison.poison,5);
 assert.equal(pea.electric.icon,'electric-pea');assert.equal(pea.electric.damage,20);
 assert.equal(pea.matrix.torch.icon,'fire-pea');assert.equal(pea.matrix.torch.damage,40);
 assert.equal(pea.matrix.blaze.icon,'orange-fire-pea');assert.equal(pea.matrix.blaze.damage,50);
 assert.equal(pea.matrix.super.icon,'red-fire-pea');assert.equal(pea.matrix.super.damage,65);
 assert.equal(pea.matrix.polar.icon,'ice-pea');assert.equal(pea.matrix.polar.freezeHit,10);
 assert.equal(pea.matrix.ember.icon,'purple-fire-pea');assert.equal(pea.matrix.ember.emberHit,true);assert.equal(pea.matrix.ember.splash,20);
 assert.equal(pea.matrix.garlic.icon,'poison-fire-pea');assert.equal(pea.matrix.garlic.poison,5);
 assert.equal(pea.matrix.hypno.charmOnKill,true);
 assert.equal(pea.matrix.threeIce.icon,'ice-pea');
 assert.equal(pea.matrix.electricBlaze.icon,'electric-fire-pea');
 assert.equal(pea.matrix.poisonPolar.icon,'ice-pea');
 assert.equal(pea.matrix.threePea.icon,'fire-pea');assert.equal(pea.matrix.threePea.damage,40);
 assert.equal(pea.matrix.fivePea.icon,'fire-pea');assert.equal(pea.matrix.fivePea.damage,40);
 assert.equal(pea.matrix.threePeaPolar.icon,'ice-pea');assert.equal(pea.matrix.threePeaPolar.freezeHit,10);
 assert.equal(pea.matrix.charredThree.damage,60);
 assert.ok(new Set(Object.values(pea.matrix).map(x=>[x.icon,x.damage,x.freezeHit,x.poison,x.charmOnKill,x.emberHit].join('/'))).size>=8,'过火矩阵各项应各不相同');
 console.log('R2-68 Chromium: four pea plants registered, sniper cross-lane homing, five-variant directional brother ultimate, lethal-hit charm, thunder-shatter unchanged, R2-70 per-bullet per-stump torch matrix including three/five-lane peas');
 // R2-69: original BWIKI portraits replace only genuine fallback plants.
 const bwiki=await until(async()=>{
  const value=await evaluate(`(async()=>{const {BWIKI_PORTRAIT_IDS,BWIKI_ACTIVE_IDS,isBwikiPortrait,bwikiPortraitStatus,bwikiPortraitRect}=await import('./src/bwiki-portraits.js');const {paintPlant}=await import('./src/render.js');const status=bwikiPortraitStatus();if(!status.loaded)return null;const pixels=id=>{const canvas=document.createElement('canvas');canvas.width=220;canvas.height=220;const c=canvas.getContext('2d');paintPlant(c,{id,age:.4,attackFx:0,hurtFx:0,hp:300,maxHp:300},110,160,1,.4);const data=c.getImageData(0,0,220,220).data;let opaque=0;for(let i=3;i<data.length;i+=4)if(data[i]>0)opaque++;return opaque;};return {ids:BWIKI_PORTRAIT_IDS.length,active:BWIKI_ACTIVE_IDS.length,status,dedicatedGuard:isBwikiPortrait('three-special'),activeGuard:isBwikiPortrait('polar-torch'),opaque:pixels('frozen-pear'),secondOpaque:pixels('brave-shroom'),thirdOpaque:pixels('polar-torch'),fourthOpaque:pixels('super-torch'),fifthOpaque:pixels('super-kelp'),sixthOpaque:pixels('three-super-gatling'),rect:bwikiPortraitRect('frozen-pear'),secondRect:bwikiPortraitRect('brave-shroom'),thirdRect:bwikiPortraitRect('polar-torch'),fourthRect:bwikiPortraitRect('super-torch'),fifthRect:bwikiPortraitRect('super-kelp'),sixthRect:bwikiPortraitRect('three-super-gatling')};})()`);
  return value?.status?.loaded?value:null;
 },'BWIKI portrait atlas loaded');
 assert.equal(bwiki.ids,120);
 assert.equal(bwiki.active,93);
 assert.equal(bwiki.status.failed,false);
 assert.equal(bwiki.status.tiles,120);
 assert.equal(bwiki.status.active,93);
 assert.equal(bwiki.status.height,7680);
 assert.equal(bwiki.dedicatedGuard,false,'dedicated HD art must not be overridden');
 assert.equal(bwiki.activeGuard,true,'new original portraits must replace the vector fallback');
 assert.deepEqual(bwiki.rect,[786,512,220,256]);
 assert.deepEqual(bwiki.secondRect,[534,1792,211,256]);
 assert.deepEqual(bwiki.thirdRect,[271,2816,226,256]);
 assert.deepEqual(bwiki.fourthRect,[512,5378,256,252]);
 assert.deepEqual(bwiki.fifthRect,[9,6912,237,256]);
 assert.deepEqual(bwiki.sixthRect,[256,7173,256,246]);
 assert.ok(bwiki.opaque>4000,'active BWIKI portrait should paint real pixels: '+bwiki.opaque);
 assert.ok(bwiki.secondOpaque>4000,'third-batch BWIKI portrait should paint real pixels: '+bwiki.secondOpaque);
 assert.ok(bwiki.thirdOpaque>4000,'new-batch BWIKI portrait should paint real pixels: '+bwiki.thirdOpaque);
 assert.ok(bwiki.fourthOpaque>4000,'last new BWIKI portrait should paint real pixels: '+bwiki.fourthOpaque);
 assert.ok(bwiki.fifthOpaque>4000,'fourth-batch BWIKI portrait should paint real pixels: '+bwiki.fifthOpaque);
 assert.ok(bwiki.sixthOpaque>4000,'Super Gatling BWIKI portrait should paint real pixels: '+bwiki.sixthOpaque);
 console.log('R2-73 Chromium: ninety-three active BWIKI portraits replace generic fallbacks while dedicated HD art stays untouched');
 // R2-75: compare actual game projectile pixels, using existing normal shot art.
 const dage=await evaluate(`(async()=>{
 const {getPlant,recipeFor,SEEDS,RECIPES}=await import('./src/model.js');
 const {newGame,boardFor,ENDLESS,ZOMBIE_IDS}=await import('./src/engine.js');
 const {DAGE_GATLING_IDS}=await import('./src/r2-73-dage-gatling.js');
 const {isBwikiPortrait,bwikiPortraitStatus}=await import('./src/bwiki-portraits.js');
 const {paintPlant,drawScene}=await import('./src/render.js');
 if(!bwikiPortraitStatus().loaded)return null;
 const state=newGame(),bc=document.createElement('canvas');bc.width=1440;bc.height=820;const ctx=bc.getContext('2d');
 const options={SEEDS,RECIPES,BOARD:boardFor(state),ENDLESS,ZOMBIE_IDS,getPlant,recipeFor};
 function pixels(b){state.bullets=b?[b]:[];drawScene(ctx,state,options);return ctx.getImageData(740,330,120,130).data;}
 const background=pixels(null);
 const shot=(id,extra={})=>({x:800,y:400,originX:700,originY:400,speed:325,row:2,life:4,artPlantId:id,icon:'pea',...extra});
 const hash=bd=>{let h=2166136261;for(const v of bd)h=Math.imul(h^v,16777619);return h>>>0;};
 const refs={three:shot('pea'),fume:shot('pea'),nut:shot('pea-nut',{icon:'pea-wall',visualKind:'rolling-nut'}),ice:shot('ice-pea',{icon:'ice-pea',freezeHit:10}),cherry:shot('cherry-shooter',{icon:'cherry-pea'}),hypno:shot('hypno-pea',{icon:'hypno-pea'})};
 const rows=[],unique=new Set();
 for(const id of DAGE_GATLING_IDS){
  const p=getPlant(id),cv=document.createElement('canvas');cv.width=200;cv.height=200;const c=cv.getContext('2d');
  paintPlant(c,{id,age:.4,attackFx:0,hurtFx:0,hp:p.hp,maxHp:p.hp},100,150,1,.4);
  const d=c.getImageData(0,0,200,200).data;let opaque=0;for(let i=3;i<d.length;i+=4)if(d[i]>8)opaque++;
  const kind=p.dageGatling,b=shot(id,{icon:p.roundIcon||p.icon,freezeHit:p.freezeHit||0,dageGatling:kind,...(kind==='nut'?{visualKind:'rolling-nut'}:{})});
  const bd=pixels(b);let changed=0;for(let i=0;i<bd.length;i+=4)if(bd[i]!==background[i]||bd[i+1]!==background[i+1]||bd[i+2]!==background[i+2])changed++;
  unique.add(hash(bd));
  rows.push([id,p.name,p.inputs.slice(),isBwikiPortrait(id),opaque,changed,!refs[kind]||hash(bd)===hash(pixels(refs[kind]))]);
 }
 const ordinary=pixels(refs.nut),giant=pixels(shot('nut-super-gatling',{icon:'pea-wall',visualKind:'dage-giant-nut'}));
 function area(d){let n=0;for(let i=0;i<d.length;i+=4)if(d[i]!==background[i]||d[i+1]!==background[i+1]||d[i+2]!==background[i+2])n++;return n;}
 return {rows,shots:unique.size,recipe:recipeFor('super-gatling','potato')?.id,giant:area(giant),ordinary:area(ordinary)};
 })()`);
 assert.equal(dage.rows.length,7);
 for(const [id,name,inputs,portrait,opaque,bullet,matched] of dage.rows){
  assert.ok(inputs.includes('super-gatling'),id+' must fuse from 超级机枪射手');
  assert.equal(portrait,true,id+' must retain its portrait');
  assert.ok(opaque>3000,id+' portrait should paint real pixels: '+opaque);
  assert.ok(bullet>100,id+' projectile should paint real pixels: '+bullet);
  assert.ok(matched,id+' must use the existing ordinary projectile art');
 }
 assert.equal(dage.shots,6,'three and fume use identical ordinary pea art');
 assert.ok(dage.giant>dage.ordinary*5,'giant walnut is visibly much larger');
 assert.equal(dage.recipe,'potato-super-gatling');
 console.log('R2-75 Chromium: shared standard pea, ice, cherry, hypno, walnut projectile pixels; giant walnut size verified');
 // Test production battle emission, then keep shooting after a real save/continue.
 const liveDage=await evaluate(`(async()=>{
 const {newGame,plantHere,spawn,tick}=await import('./src/engine.js');
 const {getPlant}=await import('./src/model.js');
 const {makeSnapshot,restoreSnapshot}=await import('./src/save.js');
 const cases=['super-gatling','three-super-gatling','nut-super-gatling','cherry-super-gatling','ice-super-gatling','hypno-super-gatling','fume-super-gatling'];
 const original=Math.random;Math.random=()=>.9;
 try {
  const actual=[];
  function battle(id){const s=newGame();s.sun=1e6;s.spawnTimer=s.skyTimer=1e9;s.decks=[getPlant(id)];if(!plantHere(s,2,0,id))throw Error(id);spawn(s,2,'normal',1300);s.zombies[0].speed=s.zombies[0].baseSpeed=0;return s;}
  for(const id of cases){
   let s=battle(id);
   for(let k=0;k<90&&!s.bullets.length;k++)tick(s,.01);
   const b=s.bullets[0];s.decks=newGame().decks;
   s=restoreSnapshot(makeSnapshot(s));const remaining=s.grid[2][0].burstRemaining;
   for(let k=0;k<50;k++)tick(s,.01);
   actual.push([id,b.icon,b.visualKind||'',remaining,s.bullets.length,!!b.burn,!!b.splash]);
  }
  const u=battle('nut-super-gatling');Math.random=()=>0;
  for(let k=0;k<90&&!u.bullets.length;k++)tick(u,.01);
  return {actual,ultimate:u.bullets.map(b=>[b.icon,b.visualKind,b.damage])};
 }finally{Math.random=original;}
 })()`);
 assert.deepEqual(liveDage.actual.map(b=>b[1]),['pea','pea','pea-wall','cherry-pea','ice-pea','hypno-pea','pea']);
 for(const [id,icon,kind,remaining,count,burn,splash] of liveDage.actual){
  assert.equal(remaining,5,id+' retains five pending rounds after save');
  assert.equal(count,id==='three-super-gatling'?18:6,id+' full real burst');
  if(id==='cherry-super-gatling')assert.ok(!burn&&!splash,'ordinary cherry has no forced flame/splash');
 }
 assert.deepEqual(liveDage.ultimate,Array.from({length:6},()=>['pea-wall','dage-giant-nut',600]));
 console.log('R2-76 Chromium: real battle fires normal ammunition, six-shot save resumes, six giant walnuts trigger naturally');
 // R2-114: real Canvas production art, distinct underground/raised pose,
 // end-to-end engine field and read-only renderer.
 const magnetic=await evaluate(`(async()=>{
  const {paintPlant,drawScene}=await import('./src/render.js'),{createPlant,getPlant,SEEDS,RECIPES,recipeFor}=await import('./src/model.js');
  const {newGame,spawn,tick,boardFor,BOARD,ENDLESS,ZOMBIE_IDS}=await import('./src/engine.js');
  const {NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE}=await import('./src/r2-114-magnetic-series.js');
  const ids=[NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE];
  const canvas=document.createElement('canvas');canvas.width=260;canvas.height=260;const ctx=canvas.getContext('2d');
  function portrait(p){ctx.clearRect(0,0,260,260);const before=JSON.stringify(p);paintPlant(ctx,p,130,210,1.35,.3);let h=2166136261,n=0;const d=ctx.getImageData(0,0,260,260).data;for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);if(i%4===3&&d[i])n++;}return {h:h>>>0,n,unchanged:before===JSON.stringify(p)};}
  const portraits=ids.map(id=>portrait(createPlant(id)));const p=createPlant(ULTIMATE_MAGNETIC_MINE);p.xcMagSurfaced=true;const surfaced=portrait(p);
  const s=newGame();s.spawnTimer=s.skyTimer=999;const mine=s.grid[2][2]=createPlant(MAGNETIC_MINE);mine.age=16;
  spawn(s,2,'normal',BOARD.x+2.5*BOARD.cw);s.zombies.at(-1).speed=0;
  spawn(s,4,'bucket',BOARD.x+8.5*BOARD.cw);const z=s.zombies.at(-1);Object.assign(z,{hp:10000,maxHp:10000,armor:1000,armorMax:1000,speed:0});
  tick(s,.05);const duration=s.xcMagneticFields[0].left;s.shake=0;
  const scene=document.createElement('canvas');scene.width=1440;scene.height=820;const g=scene.getContext('2d');const opts={SEEDS,RECIPES,BOARD:boardFor(s),ENDLESS,ZOMBIE_IDS,getPlant,recipeFor};
  drawScene(g,s,opts);const on=Array.from(g.getImageData(BOARD.x+20,BOARD.y+70,1,1).data);const f=s.xcMagneticFields;s.xcMagneticFields=[];drawScene(g,s,opts);const off=Array.from(g.getImageData(BOARD.x+20,BOARD.y+70,1,1).data);s.xcMagneticFields=f;
  for(let i=0;i<100;i++)tick(s,.05);
  return {portraits,surfaced,duration,on,off,hp:z.hp,armor:z.armor,remaining:s.xcMagneticFields.length};
 })()`);
 assert.equal(new Set(magnetic.portraits.map(p=>p.h)).size,3,'R2-114 distinct plant silhouettes');
 for(const p of [...magnetic.portraits,magnetic.surfaced])assert.ok(p.n>1200&&p.unchanged,'R2-114 real painted pixels without changing plant');
 assert.notEqual(magnetic.surfaced.h,magnetic.portraits[2].h,'R2-114 ultimate mine surfaces visibly');
 assert.equal(magnetic.duration,5);assert.notDeepEqual(magnetic.on,magnetic.off,'R2-114 actual field overlay');
 assert.equal(magnetic.hp,3700);assert.equal(magnetic.armor,0);assert.equal(magnetic.remaining,0);
 console.log('R2-114 Chromium: three new independent portraits, raised ultimate mine, timed field and exact final damage');


 // R2-117: actual canvas taps (including double tap) open the existing
 // special-slot panel, and generated cards and stored bodies remain independent.
 {
 const gardenKey='pvzxc.adventure.battle.v1.adventure-4';
 await evaluate(`(async()=>{
  const {newAdventure}=await import('./src/engine.js'),{createPlant}=await import('./src/model.js'),{makeSnapshot}=await import('./src/save.js');
  const s=newAdventure('adventure-4');s.sun=5000;s.spawnTimer=s.skyTimer=1e6;
  const p=s.grid[1][2]=createPlant('gardener-flower');p.gardenTimer=1e6;p.gardenStorage=[{id:'wall',hp:177,maxHp:4000,generated:false}];s.gardenCards={wall:1};
  localStorage.setItem('${gardenKey}',JSON.stringify(makeSnapshot(s)));
 })()`);
 await send('Page.reload');await until(()=>evaluate("document.getElementById('loadAction')?.textContent.includes('我的存档（')"),'gardener saved battle loads');
 await viewport(844,390);
 if(!(await evaluate(cls('landscape-layout'))))await click('landscapeToggle');
 await click('campaignAdventure');await click('resumeFour');await sleep(100);
 await drag(476,365,476,365);await until(()=>evaluate("!document.getElementById('gardenBodySection').hidden&&!document.getElementById('specialSlotPanel').hidden"),'gardener single tap opens body special slot');
 assert.ok(await evaluate("document.getElementById('gardenBodyList').textContent.includes('177/4000')"));
 assert.ok(await evaluate("document.getElementById('gardenGeneratedSection').hidden"));
 await drag(476,365,476,365);await drag(476,365,476,365);
 await until(()=>evaluate("document.getElementById('gardenBodyInfo').textContent.includes('外部种植')"),'gardener double tap switches mode');
 assert.ok(await evaluate("!document.getElementById('specialSlotPanel').hidden"));
 await drag(476,365,476,365);await until(()=>evaluate("document.getElementById('specialSlotPanel').hidden"),'gardener single tap closes body special slot');
 await click('specialSlotButton');assert.ok(await evaluate("document.getElementById('gardenBodySection').hidden&&!document.getElementById('gardenGeneratedSection').hidden"));
 await evaluate("document.querySelector('[data-garden-card=wall]').click()");await drag(594,365,594,365);await click('quickSave');
 const gardenSave=()=>evaluate("JSON.parse(localStorage.getItem('"+gardenKey+"')).state");
 let gs=await gardenSave();assert.equal(gs.grid[1][3].hp,4000);assert.equal(gs.gardenCards.wall,undefined);assert.equal(gs.grid[1][2].gardenStorage[0].hp,177);
 await drag(880,45,880,45);await drag(476,365,476,365);await until(()=>evaluate("!document.getElementById('gardenBodySection').hidden"),'plant glove opens body special slot');
 await evaluate("document.querySelector('[data-garden-index=\"0\"]').click()");await drag(710,365,710,365);await click('quickSave');
 gs=await gardenSave();assert.equal(gs.grid[1][4].hp,177);assert.equal(gs.grid[1][2].gardenStorage.length,0);
 console.log('R2-117 Chromium: actual touch single/double, existing special slot, prepaid full-health card, exact-health glove extraction');
 }

}finally{if(ws)ws.close();browser?.kill('SIGTERM');await sleep(250);server.close();if(profile)await rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100}).catch(()=>{});}
