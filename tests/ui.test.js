import test from 'node:test';
import assert from 'node:assert/strict';

test('browser entrypoint wiring supports adventure drag, isolated saves, travel start, archive and catalog search',async()=>{
 const listeners=new Map(),elements=new Map(),store=new Map();
 const makeNode=(name='div')=>{
  const classes=new Set(),events=new Map();
  const node={
   name,children:[],dataset:{},hidden:false,disabled:false,textContent:'',
   value:'',style:{},attributes:{},scrollTop:0,
   classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k)},
   addEventListener:(type,cb)=>events.set(type,cb),
   fire:(type,arg={})=>{const fn=events.get(type);assert.ok(fn,'missing handler '+name+'.'+type);return fn({target:node,preventDefault(){},...arg});},
   append(...items){node.children.push(...items);},
   appendChild(item){node.children.push(item);},
   replaceChildren(){node.children.length=0;},
   setAttribute(k,v){node.attributes[k]=v;},
   focus(){},
   getContext(){return {setTransform(){}};},
   getBoundingClientRect(){return {left:0,top:0,width:1440,height:820};}
  };return node;
 };
 globalThis.document={
  getElementById(id){if(!elements.has(id))elements.set(id,makeNode(id));return elements.get(id);},
  createElement(tag){return makeNode(tag);},
  addEventListener(type,fn){listeners.set(type,fn);},
  visibilityState:'visible'
 };
 globalThis.window={devicePixelRatio:1,addEventListener(){},confirm(){return true;}};
 globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 globalThis.requestAnimationFrame=()=>1;
 try{
  await import('../src/main.js?test=ui-endless-1');
  const el=id=>elements.get(id);
  assert.equal(el('collectiveGloveToggle').attributes['aria-pressed'],'false');
  assert.equal(el('autoSunToggle').attributes['aria-pressed'],'true');
  el('autoSunToggle').fire('click');assert.equal(store.get('pvzxc.settings.autoSun.v1'),'off');assert.equal(el('autoSunToggle').attributes['aria-pressed'],'false');
  el('autoSunToggle').fire('click');assert.equal(store.get('pvzxc.settings.autoSun.v1'),'on');assert.equal(el('autoSunToggle').attributes['aria-pressed'],'true');
  assert.equal(el('speedToggle').textContent,'速度 1×');
  el('speedToggle').fire('click');assert.equal(el('speedToggle').textContent,'速度 2×');assert.equal(store.get('pvzxc.speed.v1'),'2');assert.equal(el('speedToggle').attributes['aria-pressed'],'true');
  el('speedToggle').fire('click');assert.equal(el('speedToggle').textContent,'速度 3×');assert.equal(store.get('pvzxc.speed.v1'),'3');
  el('speedToggle').fire('click');assert.equal(el('speedToggle').textContent,'速度 1×');assert.equal(store.get('pvzxc.speed.v1'),'1');assert.equal(el('speedToggle').attributes['aria-pressed'],'false');
  assert.equal(el('primaryAction').textContent,'▶ 冒险模式 第1关');
  assert.equal(el('travelPanel').hidden,true);assert.equal(el('adventurePanel').hidden,false);
  el('campaignTravel').fire('click');assert.equal(el('travelPanel').hidden,false);assert.equal(el('adventurePanel').hidden,true);assert.equal(el('travelAction').disabled,false);assert.equal(el('campaignTravel').attributes['aria-pressed'],'true');
  assert.equal(elements.has('xcOriginalCard'),false);
  for(const [id,node] of elements){if(/^(travel(Action|Resume|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|Fourteen|Fifteen|1[6-9])|(?:mystery|cherry|spike|shatter|wind|fullLine)Challenge(Start|Resume)|classic(Start|Resume)|classic-.+-(start|resume))$/.test(id)){const row=node.children.find(x=>x.className==='level-portraits');assert.ok(row&&row.children.length>=2,id);assert.ok(row.children.every(x=>x.dataset.portraitId),id);}}
  el('campaignAdventure').fire('click');assert.equal(el('adventurePanel').hidden,false);assert.equal(el('travelPanel').hidden,true);
  assert.equal(el('levelTwo').disabled,true);assert.equal(el('levelThree').disabled,true);assert.equal(el('levelFour').disabled,true);
  el('primaryAction').fire('click');
  assert.equal(el('premiumFusionToggle').attributes['aria-pressed'],'false');
  el('premiumFusionToggle').fire('click');assert.equal(el('premiumFusionToggle').attributes['aria-pressed'],'true');
  el('quickSave').fire('click');assert.equal(JSON.parse(store.get('pvzxc.adventure.battle.v1')).state.premiumFusion,true);
  el('premiumFusionToggle').fire('click');assert.equal(el('premiumFusionToggle').attributes['aria-pressed'],'false');
  const advCanvas=el('game');
  const mouse=(type,x,y)=>advCanvas.fire(type,{clientX:x,clientY:y,pointerId:1,pointerType:'mouse'});
  mouse('pointerdown',220,20);mouse('pointermove',240,258);mouse('pointercancel',240,258);
  el('quickSave').fire('click');assert.equal(JSON.parse(store.get('pvzxc.adventure.battle.v1')).state.sun,500);
  mouse('pointerdown',220,20);mouse('pointermove',240,258);mouse('pointerup',240,258);
  el('quickSave').fire('click');assert.equal(JSON.parse(store.get('pvzxc.adventure.battle.v1')).state.grid[0][0].id,'sun');
  const f=(x,y)=>({identifier:17,clientX:x,clientY:y});
  advCanvas.fire('touchstart',{touches:[f(345,20)],changedTouches:[f(345,20)],cancelable:true});
  advCanvas.fire('touchmove',{touches:[f(240,258)],changedTouches:[f(240,258)],cancelable:true});
  advCanvas.fire('touchend',{touches:[],changedTouches:[f(240,258)],cancelable:true});
  el('quickSave').fire('click');assert.equal(JSON.parse(store.get('pvzxc.adventure.battle.v1')).state.grid[0][0].id,'solar-pea');
  assert.ok(store.has('pvzxc.adventure.battle.v1'));assert.equal(store.has('pvzxc.endless.v1.slot1'),false);
  el('specialSlotButton').fire('click');assert.equal(el('specialSlotPanel').hidden,false);
  el('auxUmbrella').fire('click');assert.equal(el('specialSlotPanel').hidden,true);assert.equal(el('specialSlotButton').attributes['aria-pressed'],'true');
  const beforeAux=JSON.parse(store.get('pvzxc.adventure.battle.v1')).state;
  mouse('pointerdown',360,258);mouse('pointerup',360,258);el('quickSave').fire('click');const afterAux=JSON.parse(store.get('pvzxc.adventure.battle.v1')).state;
  assert.equal(afterAux.grid[0][1].id,'umbrella');assert.equal(afterAux.sun,beforeAux.sun-200);assert.deepEqual(afterAux.deckIds,beforeAux.deckIds);assert.ok(afterAux.specialCooldown>0);
  assert.equal(el('specialSlotButton').attributes['aria-pressed'],'false');

  el('toMenu').fire('click');assert.equal(el('adventureResume').disabled,false);
  assert.equal(el('freeAction').disabled,true);
  store.set('pvzxc.adventure.progress.v1',JSON.stringify({completed:true}));
  el('toMenu').fire('click');assert.equal(el('levelTwo').disabled,false);
  const first=store.get('pvzxc.adventure.battle.v1');el('levelTwo').fire('click');el('quickSave').fire('click');
  assert.equal(JSON.parse(store.get('pvzxc.adventure.battle.v1.adventure-2')).state.levelId,'adventure-2');
  assert.equal(store.get('pvzxc.adventure.battle.v1'),first);
  el('toMenu').fire('click');assert.equal(el('resumeTwo').disabled,false);
  store.set('pvzxc.adventure.progress.v1',JSON.stringify({completed:true,completedLevels:['adventure-1','adventure-2','adventure-3']}));
  el('toMenu').fire('click');assert.equal(el('levelThree').disabled,false);assert.equal(el('levelFour').disabled,false);
  el('levelFour').fire('click');el('quickSave').fire('click');
  const fourth=JSON.parse(store.get('pvzxc.adventure.battle.v1.adventure-4')).state;assert.equal(fourth.grid[2][9].id,'twin-sun');assert.equal(fourth.grid[2][5].id,'cherry-nut');
  el('toMenu').fire('click');assert.equal(el('resumeFour').disabled,false);assert.equal(store.get('pvzxc.adventure.battle.v1'),first);
  assert.equal(el('recipeGrid').children.length,529);assert.ok(el('shatterChallengeStart'));assert.ok(el('shatterChallengeResume'));assert.ok(el('mysteryShatter'));assert.ok(el('mysteryWindEmperor'));assert.ok(el('mysteryFullLine'));assert.ok(el('windChallengeStart'));assert.ok(el('windChallengeResume'));assert.ok(el('fullLineChallengeStart'));assert.ok(el('fullLineChallengeResume'));assert.equal(el('giantRecipeGrid').children.length,11);assert.ok(el('giantRecipeGrid').children.some(x=>x.children[1].textContent.includes('尚未开放')));
  assert.equal(el('legacyAction').hidden,true);assert.equal(el('freeAction').hidden,true);
  const raw='{"version":1,"state":{"mode":"endless","wave":3}}';store.set('pvzxc.endless.v1.slot1',raw);
  el('quickLoad').fire('click');assert.equal(el('saveSlots').children.length,4);assert.equal(el('saveCampaignSlots').children.length,3);assert.ok(el('saveCampaignSlots').children.some(x=>x.dataset.saveId==='adventure-1'));assert.ok(el('saveCampaignSlots').children.every(x=>x.children[0].children[1].textContent.includes('阳光')));
  assert.equal(el('saveSlots').children[1].children[1].children.length,1);
  assert.equal(el('saveSlots').children[1].children[1].children[0].textContent,'导出原始存档');
  el('closeSave').fire('click');
  el('campaignTravel').fire('click');el('travelAction').fire('click');
  assert.equal(el('deckOverlay').classList.contains('is-visible'),true);
  assert.equal(el('deckSelected').children.length,10);
  assert.equal(el('deckConfirm').disabled,false);
  const library=el('deckLibrary');library.scrollTop=1180;
  assert.ok(library.children.every(c=>c.children.some(x=>x.dataset.portraitId===c.dataset.plantId)), 'every selectable library card has matching art');
  assert.ok(el('deckSelected').children.filter(c=>!c.children[0].textContent.includes('空槽位')).every(c=>c.children.some(x=>x.dataset.portraitId)));
  const card=library.children.find(x=>x.dataset.plantId==='cherry');assert.ok(card);
  card.fire('click');assert.equal(library.scrollTop,1180);assert.equal(card.attributes['aria-pressed'],'true');
  card.fire('click');assert.equal(card.attributes['aria-pressed'],'false');
  el('deckDefault').fire('click');el('deckConfirm').fire('click');
  assert.equal(el('mainOverlay').classList.contains('is-visible'),false);
  assert.equal(el('deckOverlay').classList.contains('is-visible'),false);
  el('quickSave').fire('click');assert.ok(store.has('pvzxc.travel.battle.v1'));
  assert.equal(store.get('pvzxc.endless.v1.slot1'),raw);
  el('secondaryAction').fire('click');
  assert.equal(el('guideOverlay').classList.contains('is-visible'),true);
  el('recipeSearch').value='西瓜';
  el('recipeSearch').fire('input');
  assert.ok(el('recipeGrid').children.filter(c=>!c.hidden).length>0);
  el('recipeSearch').value='';el('recipeSearch').fire('input');
  el('closeGuide').fire('click');
  assert.equal(el('guideOverlay').classList.contains('is-visible'),false);
  // Plant in slot 1 and move it using a real glove drag.
  const canvas=el('game');
  const pointer=(type,x,y,id=1,extra={})=>canvas.fire(type,{clientX:x,clientY:y,pointerId:id,...extra});
  const snapshot=()=>{el('quickSave').fire('click');return JSON.parse(store.get('pvzxc.travel.battle.v1')).state;};
  const initial=snapshot().sun;
  pointer('pointerdown',220,20);pointer('pointerup',220,20);
  pointer('pointerdown',240,258);assert.equal(snapshot().grid[0][0],null);
  // The native touch pipeline must claim gestures immediately and ignore duplicate pointer events.
  const finger=(id,x,y)=>({identifier:id,clientX:x,clientY:y});
  const touch=(type,touches,changedTouches=touches)=>{
   let prevented=0;
   canvas.fire(type,{touches,changedTouches,cancelable:true,preventDefault(){prevented++;}});
   assert.equal(prevented,1,'native gesture must be claimed: '+type);
  };
  pointer('pointerdown',220,20,2,{pointerType:'touch'});
  touch('touchstart',[finger(2,220,20)]);touch('touchmove',[finger(2,240,258)]);
  touch('touchcancel',[],[finger(2,240,258)]);
  pointer('pointerup',240,258,2,{pointerType:'touch'});
  assert.equal(snapshot().sun,initial);
  touch('touchstart',[finger(8,240,258)]);touch('touchmove',[finger(8,240,300)]);
  touch('touchend',[],[finger(8,240,300)]);
  assert.equal(snapshot().grid[0][0],null);
  touch('touchstart',[finger(9,220,20)]);
  touch('touchstart',[finger(9,220,20),finger(10,230,30)],[finger(10,230,30)]);
  touch('touchend',[],[finger(9,240,258),finger(10,240,260)]);
  assert.equal(snapshot().sun,initial);
  pointer('pointerdown',220,20);pointer('pointermove',-30,258);pointer('pointerup',-30,258);
  assert.equal(snapshot().sun,initial);
  // Real CSS-to-logical scaling: a 720x410 mobile canvas with page offsets.
  canvas.getBoundingClientRect=()=>({left:10,top:20,width:720,height:410});
  touch('touchstart',[finger(4,120,30)]);
  touch('touchmove',[finger(4,130,149)]);
  assert.equal(snapshot().grid[0][0],null);
  touch('touchend',[],[finger(4,130,149)]);
  pointer('pointerup',130,149,4,{pointerType:'touch'});
  assert.equal(snapshot().grid[0][0].id,'sun');assert.equal(snapshot().sun,initial-50);
  canvas.getBoundingClientRect=()=>({left:0,top:0,width:1440,height:820});
  el('game').fire('pointerdown',{clientX:860,clientY:55});
  pointer('pointerdown',240,258);pointer('pointermove',365,366);
  assert.equal(snapshot().grid[0][0].id,'sun');assert.equal(snapshot().gloveCooldown.plant,0);
  pointer('pointercancel',365,366);assert.equal(snapshot().grid[0][0].id,'sun');
  pointer('pointerdown',240,258);pointer('pointerup',240,258);
  assert.equal(snapshot().grid[0][0].id,'sun');assert.equal(snapshot().gloveCooldown.plant,0);
  pointer('pointerdown',240,258);pointer('pointermove',365,366);pointer('pointerup',365,366);
  el('quickSave').fire('click');
  const state=JSON.parse(store.get('pvzxc.travel.battle.v1')).state;
  assert.equal(state.deckIds.length,6);
  assert.equal(state.grid[1][1].id,'sun');
  assert.equal(state.gloveCooldown.plant,0);
  el('temporarySlotButton').fire('click');
  for(const [id,price] of [['temp-sun',75],['temp-cattail',250],['temp-gatling',425],['temp-melon',325]]){
   assert.equal(el(id).children[0].dataset.portraitId,id);
   assert.ok(el(id).textContent.endsWith(' ☀'+price));
  }
  el('temp-sun').fire('click');
  pointer('pointerdown',480,258);
  assert.equal(el('saveIndicator').textContent,'临时阳光补给 · 实扣 75 阳光（'+(initial-50)+' → '+(initial-125)+'）');
  assert.equal(snapshot().grid[0][2].id,'temp-sun');
  assert.equal(snapshot().sun,initial-125);
  assert.equal(snapshot().tempSeed,'temp-sun');
  // The permanent temporary slot supports both touch drag and tap-to-place.
  touch('touchstart',[finger(12,1320,106)]);
  touch('touchmove',[finger(12,825,258)]);touch('touchend',[],[finger(12,825,258)]);
  assert.ok(el('saveIndicator').textContent.includes('实扣 75 阳光'));
  assert.equal(snapshot().grid[0][5].id,'temp-sun');
  assert.equal(snapshot().sun,initial-200);
  el('temporarySlotButton').fire('click');el('temporaryClip').fire('click');
  touch('touchstart',[finger(11,1320,106)]);
  touch('touchmove',[finger(11,365,366)]);touch('touchend',[],[finger(11,365,366)]);
  assert.equal(snapshot().grid[1][1].id,'temp-sun');
  pointer('pointerdown',365,366);assert.equal(snapshot().grid[1][1].hp,750);
  const tempMenu=el('temporarySlotButton'),tempPanel=el('temporarySlotPanel');
  el('specialSlotButton').fire('click');tempMenu.fire('click');
  assert.equal(el('specialSlotPanel').hidden,true);assert.equal(tempPanel.hidden,false);
  assert.equal(tempMenu.attributes['aria-expanded'],'true');
  assert.equal(el('temporaryClip').children[0].dataset.portraitId,'temp-clip');
  assert.equal(el('temporaryLoan').children[0].dataset.portraitId,'temp-loan-doom');
  el('temporarySlotClose').fire('click');assert.ok(tempPanel.hidden);
  tempMenu.fire('click');el('temporaryClip').fire('click');
  assert.ok(tempPanel.hidden);assert.equal(tempMenu.attributes['aria-pressed'],'true');
  pointer('pointerdown',240,258);assert.equal(snapshot().grid[0][0].id,'temp-clip');
  pointer('pointerdown',240,258);assert.ok(snapshot().grid[0][0].tempActive);
  assert.equal(snapshot().sun,initial-250);
  assert.equal(tempMenu.attributes['aria-pressed'],'false');
  pointer('pointerdown',1370,98);pointer('pointerup',1370,98);
  assert.equal(snapshot().tempSeed,'temp-loan-doom');
  tempMenu.fire('click');assert.equal(el('temporaryLoan').attributes['aria-pressed'],'true');
  el('temporaryLoan').fire('click');
  pointer('pointerdown',595,258);
  assert.ok(el('saveIndicator').textContent.includes('本次扣 0，10 秒后扣 200 或 300'));
  assert.deepEqual(snapshot().doomLoans,[10]);assert.equal(snapshot().grid[0][3],null);
  assert.equal(snapshot().cooldowns['temp-loan-doom'],5);
  tempMenu.fire('click');assert.equal(snapshot().cooldowns['temp-loan-doom'],5);assert.equal(snapshot().cooldowns['temp-clip'],5);
  el('specialSlotButton').fire('click');assert.ok(tempPanel.hidden);
  el('specialSlotClose').fire('click');assert.deepEqual(snapshot().deckIds,state.deckIds);
  // R61: show actual campaign saves and continue without writing or starting a new field.
  el('toMenu').fire('click');const previous=store.get('pvzxc.travel.battle.v1'),before=Array.from(store.entries());
  assert.equal(elements.has('featuredCherry'),false);
  assert.ok(el('loadAction').textContent.includes('我的存档'));
  el('loadAction').fire('click');
  const saved=el('saveCampaignSlots').children.find(x=>x.dataset.saveId==='travel-1');assert.ok(saved);
  assert.ok(saved.children[0].children[1].textContent.includes('阳光'));
  assert.ok(saved.children[0].children[2].textContent.startsWith('卡组：'));
  assert.deepEqual(Array.from(store.entries()),before);
  saved.children[1].children[0].fire('click');
  assert.equal(el('mainOverlay').classList.contains('is-visible'),false);
  assert.equal(store.get('pvzxc.travel.battle.v1'),previous);
  el('toMenu').fire('click');const savedBeforeNew=store.get('pvzxc.travel.battle.v1');
  // The original standard card selection remains available; declining restart protects the save.
  window.confirm=()=>false;el('travelAction').fire('click');assert.equal(el('deckOverlay').classList.contains('is-visible'),false);assert.equal(store.get('pvzxc.travel.battle.v1'),savedBeforeNew);
  window.confirm=()=>true;el('travelAction').fire('click');assert.equal(el('deckSearch').value,'');
  el('deckSearch').value='终极樱桃机枪射手';el('deckSearch').fire('input');const normalCard=el('deckLibrary').children.find(x=>x.dataset.plantId==='xc-final-cherry-gatling');assert.ok(normalCard);normalCard.fire('click');assert.equal(normalCard.attributes['aria-pressed'],'true');
  assert.equal(store.get('pvzxc.travel.battle.v1'),savedBeforeNew);
  el('closeDeck').fire('click');assert.equal(store.get('pvzxc.travel.battle.v1'),savedBeforeNew);

  // R70: import a ZIP with a valid high-level battle and corrupt archived slot.
  const {newAdventure}=await import('../src/engine.js');
  const {makeSnapshot}=await import('../src/save.js');
  const {makeBackupZip}=await import('../src/save-backup.js');
  const {adventureSaveKey}=await import('../src/levels.js');
  const imported=newAdventure('adventure-4');imported.sun=4321;
  const importedKey=adventureSaveKey(imported.levelId),importedRaw=JSON.stringify(makeSnapshot(imported,1234567));
  const archiveKey='pvzxc.endless.v1.slot1',priorArchive=store.get(archiveKey);
  store.delete('pvzxc.adventure.progress.v1');
  el('toMenu').fire('click');el('loadAction').fire('click');
  const zip=makeBackupZip([{key:importedKey,value:importedRaw},{key:archiveKey,value:'broken'}]);
  el('zipFile').files=[{name:'mixed.zip',size:zip.byteLength,arrayBuffer:async()=>zip.buffer.slice(zip.byteOffset,zip.byteOffset+zip.byteLength)}];
  const beforeImport=store.get(importedKey);
  await el('zipFile').fire('change');
  assert.equal(el('zipPreview').hidden,false);
  assert.ok(el('confirmZipRestore').textContent.includes('跳过损坏项'));
  assert.equal(store.get(importedKey),beforeImport);
  el('confirmZipRestore').fire('click');
  assert.equal(store.get(importedKey),importedRaw);
  assert.equal(store.get(archiveKey),priorArchive);
  assert.ok(el('zipStatus').textContent.includes('已跳过 1 项损坏数据'));
  assert.equal(el('levelFour').disabled,true);
  assert.equal(el('resumeFour').disabled,false);
  assert.equal(store.has('pvzxc.adventure.progress.v1'),false);
  el('closeSave').fire('click');el('campaignAdventure').fire('click');el('resumeFour').fire('click');
  assert.equal(el('mainOverlay').classList.contains('is-visible'),false);
  el('quickSave').fire('click');assert.equal(JSON.parse(store.get(importedKey)).state.sun,4321);
  // Real menu start/resume handlers for the fifth mystery trial.
  el('toMenu').fire('click');el('campaignTravel').fire('click');el('windChallengeStart').fire('click');
  assert.equal(el('deckOverlay').classList.contains('is-visible'),true);assert.equal(el('deckConfirm').disabled,false);
  el('deckConfirm').fire('click');el('quickSave').fire('click');
  const windKey='pvzxc.travel.battle.v1.mystery-wind-emperor-sun';
  assert.equal(JSON.parse(store.get(windKey)).state.levelId,'mystery-wind-emperor-sun');
  el('toMenu').fire('click');assert.equal(el('windChallengeResume').disabled,false);
  el('windChallengeResume').fire('click');el('quickSave').fire('click');assert.equal(JSON.parse(store.get(windKey)).state.levelId,'mystery-wind-emperor-sun');

  // R2-117: use the real special-slot panel for storage, independently from generated cards.
  const {createPlant}=await import('../src/model.js');
  el('toMenu').fire('click');
  const garden=newAdventure('adventure-4');garden.sun=5000;
  const gardener=garden.grid[1][2]=createPlant('gardener-flower');gardener.gardenStorage=[{id:'wall',hp:177,maxHp:4000,generated:false}];garden.gardenCards={wall:1};
  store.set(importedKey,JSON.stringify(makeSnapshot(garden)));el('campaignAdventure').fire('click');el('resumeFour').fire('click');
  const tap=(x,y)=>{mouse('pointerdown',x,y);mouse('pointerup',x,y);};
  tap(476,365);await new Promise(r=>setTimeout(r,320));
  assert.equal(el('specialSlotPanel').hidden,false);assert.equal(el('gardenBodySection').hidden,false);assert.equal(el('gardenGeneratedSection').hidden,true);
  assert.equal(el('gardenBodyList').children.length,1);assert.ok(el('gardenBodyList').children[0].textContent.includes('177/4000'));
  tap(476,365);tap(476,365);await new Promise(r=>setTimeout(r,320));
  assert.equal(el('specialSlotPanel').hidden,false);assert.ok(el('gardenBodyInfo').textContent.includes('外部种植'));
  tap(476,365);await new Promise(r=>setTimeout(r,320));assert.equal(el('specialSlotPanel').hidden,true);
  el('specialSlotButton').fire('click');assert.equal(el('gardenBodySection').hidden,true);assert.equal(el('gardenGeneratedSection').hidden,false);
  el('gardenGeneratedList').children[0].fire('click');tap(594,365);el('quickSave').fire('click');
  let gs=JSON.parse(store.get(importedKey)).state;assert.equal(gs.grid[1][3].id,'wall');assert.equal(gs.grid[1][3].hp,4000);assert.equal(gs.sun,5000);assert.deepEqual(gs.gardenCards,{});
  // Enable the plant glove, tap the gardener, then select an exact stored plant.
  tap(880,45);tap(476,365);await new Promise(r=>setTimeout(r,320));assert.equal(el('gardenBodySection').hidden,false);
  el('gardenBodyList').children[0].fire('click');tap(710,365);el('quickSave').fire('click');
  gs=JSON.parse(store.get(importedKey)).state;assert.equal(gs.grid[1][4].hp,177);assert.equal(gs.grid[1][2].gardenStorage.length,0);

 }finally{
  for(const key of ['document','window','localStorage','requestAnimationFrame'])delete globalThis[key];
 }
});
