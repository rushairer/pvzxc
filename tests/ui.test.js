import test from 'node:test';
import assert from 'node:assert/strict';

test('browser entrypoint wiring supports adventure drag, isolated saves, legacy start, load and catalog search',async()=>{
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
  assert.equal(el('primaryAction').textContent,'▶ 冒险模式 第1关');
  assert.equal(el('levelTwo').disabled,true);assert.equal(el('levelThree').disabled,true);assert.equal(el('levelFour').disabled,true);
  el('primaryAction').fire('click');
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
  assert.equal(el('recipeGrid').children.length,422);
  el('legacyAction').fire('click');
  assert.equal(el('deckOverlay').classList.contains('is-visible'),true);
  assert.equal(el('deckSelected').children.length,10);
  assert.equal(el('deckConfirm').disabled,true);
  assert.equal(el('deckLibrary').children.length,471);
  // Picking or removing a card must preserve the same scrollable list and DOM nodes.
  const library=el('deckLibrary');
  library.scrollTop=1180;
  const farCard=library.children[140],firstCard=library.children[0];
  assert.match(farCard.children[1].textContent,/☀ .* 阳光/);
  farCard.fire('click');
  assert.equal(library.scrollTop,1180);
  assert.equal(library.children[140],farCard);
  assert.equal(library.children[0],firstCard);
  assert.equal(farCard.attributes['aria-pressed'],'true');
  assert.match(el('deckSelected').children[0].children[1].textContent,/☀ .* 阳光/);
  farCard.fire('click');
  assert.equal(library.scrollTop,1180);
  assert.equal(library.children[140],farCard);
  assert.equal(farCard.attributes['aria-pressed'],'false');
  el('deckDefault').fire('click');
  assert.equal(library.scrollTop,1180);
  assert.equal(library.children[140],farCard);
  assert.equal(el('deckConfirm').disabled,false);
  el('deckConfirm').fire('click');
  assert.equal(el('mainOverlay').classList.contains('is-visible'),false);
  assert.equal(el('deckOverlay').classList.contains('is-visible'),false);
  el('quickSave').fire('click');
  assert.ok(store.has('pvzxc.endless.v1.slot1'));
  el('quickLoad').fire('click');
  assert.equal(el('saveSlots').children.length,4);
  const slot3=el('saveSlots').children[3];
  slot3.children[1].children[0].fire('click');
  assert.ok(store.has('pvzxc.endless.v1.slot3'));
  el('closeSave').fire('click');
  el('toMenu').fire('click');
  assert.ok(store.has('pvzxc.endless.v1.auto'));
  assert.equal(el('freeAction').disabled,false);
  el('freeAction').fire('click');
  assert.equal(el('mainOverlay').classList.contains('is-visible'),false);
  assert.match(el('saveIndicator').textContent,/已载入/);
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
  const snapshot=()=>{el('quickSave').fire('click');return JSON.parse(store.get('pvzxc.endless.v1.slot1')).state;};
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
  const state=JSON.parse(store.get('pvzxc.endless.v1.slot1')).state;
  assert.equal(state.deckIds.length,10);
  assert.equal(state.grid[1][1].id,'sun');
  assert.equal(state.gloveCooldown.plant,10);
 }finally{
  for(const key of ['document','window','localStorage','requestAnimationFrame'])delete globalThis[key];
 }
});
