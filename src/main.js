import {SEEDS,RECIPES,getPlant,recipeFor,costFor} from './model.js';
import {BOARD,ENDLESS,ZOMBIE_IDS,newGame,plantHere,canPlantHere,collectAt,tick,setTool,switchGloveMode,cancelTool,gloveAction} from './engine.js';
import {DECK_SIZE,DEFAULT_DECK,ALL_CARDS,DECK_LAYOUT,deckFromIds,seedAtPoint,seedSelection} from './deck.js';
import {drawScene} from './render.js';
import {installTouchScrollGuard} from './touch-scroll.js';
import {saveGame,loadGame,listSaves,deleteSave} from './save.js';

const $=id=>document.getElementById(id);
const canvas=$('game'),ctx=canvas.getContext('2d');
installTouchScrollGuard(document);
const LOGICAL_WIDTH=1440,LOGICAL_HEIGHT=820;
function configureResolution(){
 const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
 const width=Math.round(LOGICAL_WIDTH*dpr),height=Math.round(LOGICAL_HEIGHT*dpr);
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
 ctx.setTransform(canvas.width/LOGICAL_WIDTH,0,0,canvas.height/LOGICAL_HEIGHT,0,0);
}
configureResolution();
window.addEventListener('resize',configureResolution);
const overlay=$('mainOverlay'),guide=$('guideOverlay'),saveOverlay=$('saveOverlay'),deckOverlay=$('deckOverlay');
const primary=$('primaryAction'),secondary=$('secondaryAction'),free=$('freeAction');
const heading=$('overlayTitle'),description=$('overlayDescription'),recipeGrid=$('recipeGrid');
let game=null,scene='menu',last=performance.now(),autosaveElapsed=0,audio=null,saveReturnPause=false,deckChoice=[],drag=null;
let layerMode='auto';
function tone(freq=440,duration=.08){
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume();
  const oscillator=audio.createOscillator(),gain=audio.createGain();
  oscillator.frequency.setValueAtTime(freq,audio.currentTime);
  gain.gain.setValueAtTime(.022,audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);
  oscillator.connect(gain);gain.connect(audio.destination);
  oscillator.start();oscillator.stop(audio.currentTime+duration);
 }catch{}
}
function notify(text){
 $('saveIndicator').textContent=text;
}
function updateResume(){
 let entries=[];
 try{entries=listSaves();}catch{}
 const autosave=entries.find(e=>e.slot==='auto');
 free.disabled=!autosave?.exists;
 free.textContent=autosave?.exists?'↻ 继续自动存档 · 第 '+autosave.wave+' 波':'↻ 暂无自动存档';
}
function menu(){
 cancelDrag();
 if(game&&game.phase==='playing')try{saveGame(game,'auto');}catch{}
 scene='menu';game=null;
 heading.textContent='植物大战僵尸 新刺版';
 description.textContent='关卡系统重构中，当前保留旧战场作为过渡测试。按住卡牌拖到草坪，松手种植或融合。';
 primary.textContent='▶ 新建无尽战场';secondary.textContent='✦ 融合图鉴';
 free.hidden=false;$('loadAction').hidden=false;
 updateResume();overlay.classList.add('is-visible');
}
function start(g=null){
 cancelDrag();game=g||newGame(deckChoice);game.paused=false;game.selected=null;game.dragPreview=null;
 scene='playing';autosaveElapsed=0;
 overlay.classList.remove('is-visible');closeGuide();closeSave(false);closeDeck();
 free.hidden=true;$('loadAction').hidden=true;
 notify(g?'已恢复第 '+game.wave+' 波与原10张卡组':'新战场已建立 · 卡组10张已锁定');
 tone(g?740:610);
}
function endScreen(){
 cancelDrag();
 if(!game||scene!=='playing')return;
 scene='result';
 heading.textContent='第 '+game.wave+' 波 · 防线失守';
 description.textContent='你击败了 '+game.kills+' 个僵尸，累计收集 '+game.totalSuns+' 阳光，曾融合 '+game.solved.size+' 种植物。可以新开战场或读取以前的存档。';
 primary.textContent='↻ 重新开始无尽模式';
 free.hidden=true;$('loadAction').hidden=false;
 overlay.classList.add('is-visible');tone(190,.22);
}
function openGuide(){
 cancelDrag();
 guide.classList.add('is-visible');guide.setAttribute('aria-hidden','false');
 $('recipeSearch').focus({preventScroll:true});
}
function closeGuide(){
 guide.classList.remove('is-visible');guide.setAttribute('aria-hidden','true');
}
function saveMessage(message){$('saveMessage').textContent=message;notify(message);}
function writeSave(slot){
 if(!game||game.phase!=='playing'){saveMessage('需要先开始一局进行中的无尽游戏');return;}
 try{saveGame(game,slot);tone(810);saveMessage('已保存 '+slotName(slot)+'：第 '+game.wave+' 波');renderSlots();}
 catch(e){saveMessage('保存失败：'+e.message);}
}
function readSave(slot){
 try{
  const resumed=loadGame(slot);
  if(!resumed){saveMessage('此槽位没有存档');return;}
  if(resumed.phase==='lost'){saveMessage('此存档已经结束，无法继续');return;}
  start(resumed);
  notify('已载入 '+slotName(slot)+'，第 '+game.wave+' 波');
 }catch(e){saveMessage(e.message);}
}
function renderChosen(){
 const chosen=$('deckSelected');chosen.replaceChildren();
 for(let i=0;i<DECK_SIZE;i++){
  const id=deckChoice[i],item=id?getPlant(id):null;
  const btn=document.createElement('button');btn.type='button';btn.className='chosen-card';
  const name=document.createElement('span');name.className='chosen-name';
  name.textContent=item?(i+1)+'. '+item.name:(i+1)+'. 空槽位';
  btn.append(name);
  if(item){
   const price=document.createElement('span');price.className='chosen-price';
   price.textContent='☀ '+costFor(item.id)+' 阳光';
   btn.append(price);
   btn.setAttribute('aria-label','移除 '+item.name+'，费用 '+costFor(item.id)+' 阳光');
  }
  btn.disabled=!item;
  btn.addEventListener('click',()=>{
   deckChoice.splice(i,1);
   renderChosen();
   syncLibrarySelection();
  });
  chosen.append(btn);
 }
 $('deckConfirm').disabled=deckChoice.length!==DECK_SIZE;
 $('deckConfirm').textContent=deckChoice.length===DECK_SIZE?'▶ 开始无尽 · 10张已就绪':'选满 '+deckChoice.length+' / 10';
}
// Selecting a plant must not recreate the scrolling library: doing so would
// drop focus and jump players back to the first row on every click.
function syncLibrarySelection(){
 const selected=new Set(deckChoice),full=deckChoice.length>=DECK_SIZE;
 for(const btn of $('deckLibrary').children){
  const picked=selected.has(btn.dataset.plantId);
  if(picked)btn.classList.add('picked');
  else btn.classList.remove('picked');
  btn.disabled=full&&!picked;
  btn.setAttribute('aria-pressed',String(picked));
  btn.children[0].textContent=(picked?'✓ ':'')+btn.dataset.plantName;
 }
}
function renderLibrary(){
 const root=$('deckLibrary');root.replaceChildren();
 const matches=seedSelection($('deckSearch').value,$('deckCategory').value);
 for(const item of matches){
  const btn=document.createElement('button');btn.type='button';btn.className='library-card';
  btn.dataset.plantId=item.id;
  btn.dataset.plantName=item.name;
  const title=document.createElement('strong');title.textContent=item.name;
  const price=document.createElement('span');price.className='library-price';
  price.textContent='☀ '+costFor(item.id)+' 阳光';
  const detail=document.createElement('small');
  detail.textContent=(item.inputs?'融合':'基础')+' · '+(item.desc||'');
  btn.append(title,price,detail);
  btn.addEventListener('click',()=>{
   if(deckChoice.includes(item.id))deckChoice=deckChoice.filter(id=>id!==item.id);
   else if(deckChoice.length<DECK_SIZE)deckChoice.push(item.id);
   renderChosen();
   syncLibrarySelection();
  });
  root.append(btn);
 }
 syncLibrarySelection();
}
function openDeck(){
 deckChoice=[];scene='selecting';deckOverlay.classList.add('is-visible');
 deckOverlay.setAttribute('aria-hidden','false');
 $('deckSearch').value='';$('deckCategory').value='all';
 renderChosen();renderLibrary();overlay.classList.remove('is-visible');
}
function closeDeck(){
 deckOverlay.classList.remove('is-visible');deckOverlay.setAttribute('aria-hidden','true');
}
$('closeDeck').addEventListener('click',()=>{closeDeck();if(scene==='selecting')menu();});
$('deckSearch').addEventListener('input',renderLibrary);
$('deckCategory').addEventListener('change',renderLibrary);
$('deckCategory').addEventListener('input',renderLibrary);
$('deckDefault').addEventListener('click',()=>{deckChoice=DEFAULT_DECK.slice();renderChosen();syncLibrarySelection();});
$('deckConfirm').addEventListener('click',()=>{
 if(deckChoice.length!==DECK_SIZE)return;
 start();
});
function slotName(slot){return slot==='auto'?'自动存档':'手动存档 '+slot.replace('slot','');}
function renderSlots(){
 const wrapper=$('saveSlots');wrapper.replaceChildren();
 let slots;
 try{slots=listSaves();}
 catch(error){saveMessage('浏览器禁止了本地存储，请检查隐私设置：'+error.message);return;}
 for(const slot of slots){
  const item=document.createElement('div');item.className='save-slot';
  const details=document.createElement('div');details.className='save-slot-info';
  const label=document.createElement('strong');label.textContent=slotName(slot.slot);
  const meta=document.createElement('small');
  meta.textContent=slot.exists?'第 '+slot.wave+' 波 · '+slot.kills+' 击败 · '+new Date(slot.savedAt).toLocaleString('zh-CN'):(slot.invalid?'存档损坏':'空槽位');
  details.append(label,meta);
  const actions=document.createElement('div');actions.className='save-slot-actions';
  function action(text,fn,disabled=false){const b=document.createElement('button');b.type='button';b.textContent=text;b.disabled=disabled;b.addEventListener('click',fn);actions.append(b);}
  action('保存',()=>writeSave(slot.slot),!game||game.phase!=='playing');
  action('读取',()=>readSave(slot.slot),!slot.exists);
  action('删除',()=>{if(!window.confirm('确定删除 '+slotName(slot.slot)+' 吗？此操作不可撤销。'))return;
   try{deleteSave(slot.slot);renderSlots();saveMessage('已删除 '+slotName(slot.slot));updateResume();}catch(e){saveMessage(e.message);}},!slot.exists);
  item.append(details,actions);wrapper.append(item);
 }
}
function openSave(){
 cancelDrag();
 saveReturnPause=game?.paused||false;
 if(game)game.paused=true;
 saveOverlay.classList.add('is-visible');saveOverlay.setAttribute('aria-hidden','false');
 $('saveMessage').textContent='';renderSlots();
}
function closeSave(restorePause=true){
 saveOverlay.classList.remove('is-visible');saveOverlay.setAttribute('aria-hidden','true');
 if(restorePause&&game&&scene==='playing')game.paused=saveReturnPause;
}
$('headerHelp').addEventListener('click',openGuide);
$('closeGuide').addEventListener('click',closeGuide);
$('closeSave').addEventListener('click',()=>closeSave());
guide.addEventListener('click',ev=>{if(ev.target===guide)closeGuide();});
saveOverlay.addEventListener('click',ev=>{if(ev.target===saveOverlay)closeSave();});
primary.addEventListener('click',openDeck);
free.addEventListener('click',()=>readSave('auto'));
secondary.addEventListener('click',openGuide);
$('loadAction').addEventListener('click',openSave);
$('quickSave').addEventListener('click',()=>{if(scene==='playing')writeSave('slot1');else openSave();});
$('quickLoad').addEventListener('click',openSave);
$('toMenu').addEventListener('click',menu);
for(const recipe of RECIPES){
 const card=document.createElement('article');card.className='recipe';
 const label=document.createElement('strong');
 label.textContent=recipe.inputs.map(id=>getPlant(id)?.name||id).join(' + ')+' → '+recipe.name;
 const detail=document.createElement('small');detail.textContent=recipe.desc;
 if(recipe.approximate){const flag=document.createElement('span');flag.className='approx-flag';flag.textContent='近似';label.append(' ',flag);}
 card.dataset.search=[recipe.name,recipe.desc,...recipe.inputs.map(id=>getPlant(id)?.name||id)].join(' ').toLocaleLowerCase('zh-CN');
 card.append(label,detail);recipeGrid.append(card);
}
$('recipeCount').textContent=RECIPES.length+' 条';
$('recipeSearch').addEventListener('input',()=>{
 const term=$('recipeSearch').value.trim().toLocaleLowerCase('zh-CN');
 let count=0;
 for(const card of recipeGrid.children){card.hidden=!card.dataset.search.includes(term);if(!card.hidden)count++;}
 $('recipeCount').textContent=count+' / '+RECIPES.length+' 条';
});
function point(ev){
 const rect=canvas.getBoundingClientRect();
 return {x:(ev.clientX-rect.left)*LOGICAL_WIDTH/rect.width,y:(ev.clientY-rect.top)*LOGICAL_HEIGHT/rect.height};
}
function boardCell(x,y){
 const col=Math.floor((x-BOARD.x)/BOARD.cw),row=Math.floor((y-BOARD.y)/BOARD.ch);
 return row>=0&&row<BOARD.rows&&col>=0&&col<BOARD.cols?{row,col}:null;
}
function playable(){
 return !!(game&&scene==='playing'&&!game.paused&&game.phase==='playing'&&!guide.classList.contains('is-visible')&&!saveOverlay.classList.contains('is-visible')&&!deckOverlay.classList.contains('is-visible'));
}
function layerOptions(ev={}){
 return {forceFusion:ev.shiftKey===true||layerMode==='shell',forcePotFusion:ev.altKey===true||layerMode==='pot'};
}
$('fusionLayer').addEventListener('change',()=>{layerMode=$('fusionLayer').value;if(drag)refreshDrag();});
function cancelDrag(){
 if(!drag)return;
 const pointer=drag.pointerId;drag=null;
 if(game){game.dragPreview=null;game.selected=null;game.hover=null;}
 if(canvas.hasPointerCapture?.(pointer))canvas.releasePointerCapture?.(pointer);
}
function refreshDrag(){
 if(!drag)return;
 if(!playable()){cancelDrag();return;}
 const {x,y,id,options}=drag,cell=boardCell(x,y);
 game.dragPreview={x,y,id,valid:!!(cell&&canPlantHere(game,cell.row,cell.col,id,options))};
 game.hover=null;
}
function canvasAction(x,y,options={}){
 if(!game||scene!=='playing'||guide.classList.contains('is-visible')||saveOverlay.classList.contains('is-visible')||deckOverlay.classList.contains('is-visible'))return;
 if(y>=10&&y<=155&&x>=1096&&x<=1238){game.paused=!game.paused;tone(390);return;}
 if(!playable())return;
 if(collectAt(game,x,y)){tone(740);return;}
 if(y>=10&&y<=155){
  if(x>=847&&x<=973){
   if(x>913&&y>80)switchGloveMode(game);
   else setTool(game,'glove');
   tone(350);return;
  }
  if(x>=982&&x<=1087){setTool(game,'shovel');tone(330);return;}
 }
 const cell=boardCell(x,y);if(!cell)return;
 const {row,col}=cell;
 if(game.tool==='glove'){if(gloveAction(game,row,col,options))tone(760);return;}
 if(game.shovel&&plantHere(game,row,col,null,options))tone(540);
}
canvas.addEventListener('pointerdown',ev=>{
 if(ev.isPrimary===false||(ev.button??0)!==0||drag)return;
 ev.preventDefault();const {x,y}=point(ev);
 const index=seedAtPoint(x,y),seed=index>=0&&game?.decks[index];
 if(playable()&&seed){
  game.selected=seed.id;game.shovel=false;game.tool='seed';game.glovePickup=null;
  drag={pointerId:ev.pointerId??0,id:seed.id,x,y,options:layerOptions(ev)};
  canvas.setPointerCapture?.(drag.pointerId);refreshDrag();tone(430);return;
 }
 canvasAction(x,y,layerOptions(ev));
});
canvas.addEventListener('pointermove',ev=>{
 if(drag){
  if((ev.pointerId??0)!==drag.pointerId)return;
  ev.preventDefault();Object.assign(drag,point(ev),{options:layerOptions(ev)});refreshDrag();
 }else if(game&&ev.pointerType!=='touch')game.hover=point(ev);
});
canvas.addEventListener('pointerup',ev=>{
 if(!drag||(ev.pointerId??0)!==drag.pointerId)return;
 ev.preventDefault();const {x,y}=point(ev),cell=boardCell(x,y),id=drag.id,options=layerOptions(ev);
 if(playable()&&cell){const {row,col}=cell,before=game.grid[row][col];if(plantHere(game,row,col,id,options))tone(before?820:540);}
 cancelDrag();
});
canvas.addEventListener('pointercancel',ev=>{if(drag&&(ev.pointerId??0)===drag.pointerId)cancelDrag();});
canvas.addEventListener('lostpointercapture',ev=>{if(drag&&(ev.pointerId??0)===drag.pointerId)cancelDrag();});
canvas.addEventListener('pointerleave',()=>{if(game&&!drag)game.hover=null;});
canvas.addEventListener('contextmenu',ev=>{ev.preventDefault();cancelDrag();if(game)cancelTool(game);});
window.addEventListener('blur',cancelDrag);
document.addEventListener('keydown',ev=>{
 if((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==='s'){
  ev.preventDefault();if(game)writeSave('slot1');else openSave();return;
 }
 if(ev.key==='Escape'&&deckOverlay.classList.contains('is-visible')){closeDeck();menu();return;}
 if(ev.key==='Escape'&&guide.classList.contains('is-visible')){closeGuide();return;}
 if(ev.key==='Escape'&&saveOverlay.classList.contains('is-visible')){closeSave();return;}
 if(!game||scene!=='playing'||saveOverlay.classList.contains('is-visible')||guide.classList.contains('is-visible')||deckOverlay.classList.contains('is-visible'))return;
 if(ev.key.toLowerCase()==='x'){cancelDrag();setTool(game,'shovel');}
 if(ev.key.toLowerCase()==='g'){cancelDrag();setTool(game,'glove');}
 if(ev.key.toLowerCase()==='v'){cancelDrag();switchGloveMode(game);}
 if(ev.key==='Escape'){cancelDrag();cancelTool(game);}
 if(ev.code==='Space'){ev.preventDefault();cancelDrag();game.paused=!game.paused;}

});
function autosave(){
 if(!game||scene!=='playing'||game.phase!=='playing')return;
 try{saveGame(game,'auto');notify('自动存档已更新 · 第 '+game.wave+' 波');}catch(e){notify('自动存档失败：'+e.message);}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){cancelDrag();autosave();}});
window.addEventListener('pagehide',autosave);
function frame(now){
 const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
 if(game&&scene==='playing'){
  tick(game,dt);
  if(!game.paused){
   autosaveElapsed+=dt;if(autosaveElapsed>=15){autosaveElapsed=0;autosave();}
  }
  if(game.phase==='lost')endScreen();
 }
 refreshDrag();
 drawScene(ctx,game,{SEEDS,RECIPES,BOARD,ENDLESS,ZOMBIE_IDS,getPlant,recipeFor});
 requestAnimationFrame(frame);
}
menu();requestAnimationFrame(frame);
