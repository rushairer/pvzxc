import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {canScrollVertically,allowsPanelSwipe,installTouchScrollGuard} from '../src/touch-scroll.js';
function panel(top=0,scrollHeight=900,clientHeight=300,parent=null){
 return {scrollTop:top,scrollHeight,clientHeight,parentElement:parent,closest:()=>null};
}
function childOf(p){return {closest:()=>p};}
test('only internal panel movement in a valid direction is permitted',()=>{
 assert.equal(canScrollVertically(panel(0),20),false);
 assert.equal(canScrollVertically(panel(0),-20),true);
 assert.equal(canScrollVertically(panel(300),20),true);
 assert.equal(canScrollVertically(panel(600),-20),false);
 assert.equal(canScrollVertically(panel(600),20),true);
 assert.equal(canScrollVertically(panel(0,300,300),-20),false);
 assert.equal(allowsPanelSwipe(childOf(panel(30)),60,10),false);
 assert.equal(allowsPanelSwipe({closest:()=>null},0,20),false);
});
test('non-passive touch guard blocks battle/background and overscroll, not catalog scrolling',()=>{
 const listeners=new Map();
 installTouchScrollGuard({addEventListener(type,fn,opts){listeners.set(type,{fn,opts});}});
 assert.equal(listeners.get('touchmove').opts.passive,false);
 assert.equal(listeners.get('touchmove').opts.capture,true);
 function swipe(target,dy,dx=0){
  const initial={identifier:7,clientX:50,clientY:100};
  listeners.get('touchstart').fn({target,touches:[initial]});
  let prevented=0;
  listeners.get('touchmove').fn({cancelable:true,touches:[{...initial,clientX:50+dx,clientY:100+dy}],preventDefault(){prevented++;}});
  listeners.get('touchend').fn({});
  return prevented;
 }
 const grass={closest:()=>null};
 assert.equal(swipe(grass,40),1);
 assert.equal(swipe(grass,-40),1);
 assert.equal(swipe(childOf(panel(0)),40),1);
 assert.equal(swipe(childOf(panel(600)),-40),1);
 assert.equal(swipe(childOf(panel(40)),40),0);
 assert.equal(swipe(childOf(panel(40)),-40),0);
 assert.equal(swipe(childOf(panel(40)),3,40),1);
});
test('touch cancellation clears the gesture and does not affect pointer planting',()=>{
 const listeners=new Map();
 installTouchScrollGuard({addEventListener(type,fn){listeners.set(type,fn);}});
 assert.equal(listeners.has('pointerdown'),false);
 listeners.get('touchstart')({target:childOf(panel(40)),touches:[{identifier:2,clientX:20,clientY:30}]});
 listeners.get('touchcancel')({});
 let prevented=false;
 listeners.get('touchmove')({cancelable:true,touches:[{identifier:2,clientX:20,clientY:10}],preventDefault(){prevented=true;}});
 assert.ok(prevented);
});
test('actual stylesheet locks mobile root and retains independently scrollable dialogs',()=>{
 const css=readFileSync(new URL('../styles.css',import.meta.url),'utf8');
 const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
 assert.ok(css.includes('@media (any-pointer:coarse), (pointer:coarse), (max-width:820px), (max-height:520px)'));
 assert.ok(css.includes('html,body{width:100%;height:100%;margin:0;overflow:hidden;overscroll-behavior:none}'));
 assert.ok(css.includes('body{position:fixed;inset:0;min-height:0}'));
 assert.ok(css.includes('.menu-card,.guide-card,.save-card,.deck-library{overscroll-behavior:none;touch-action:pan-y'));
 assert.ok(css.includes('height:100svh'));
 assert.ok(main.includes('installTouchScrollGuard(document,()=>landscapeLayout?.rotation||0);'));
});

test('the actual entrypoint claims native canvas gestures at touchstart, not after pointer cancellation',()=>{
 const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(main,/canvas\.addEventListener\('touchstart',ev=>\{\s*prevent\(ev\)/);
 assert.ok(main.includes("beginSeedDrag(t,'touch',t.identifier)"));
 assert.ok(main.includes("finishSeedDrag(t,'touch',t.identifier)"));
 assert.match(html,/styles\.css\?v=[a-z0-9-]+/);
 assert.match(html,/main\.js\?v=[a-z0-9-]+/);
});
