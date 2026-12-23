import {SUPERSEDED_MAGNET_RECIPES} from './r2-114-magnetic-series.js';
import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_CONTROL,TEMP_RECIPES,temporarySeed,nextTempSeed,tempSeedId,tempAtPoint} from './r2-20-temporary.js';
import {GIANT_RECIPES,fusionCardCount} from './r82-giants.js';
import {GARDENER_FLOWER} from './r2-116-candidates.js';
import {newSandbox,sandboxSetCard,spawn,ZOMBIE_TYPES} from './engine.js';
import {R96_TRAITS,statFor} from './r96-combat.js';
import {fusionGraph,allR96Plants} from './r96-fusion-tree.js';
import {XC_NUT,travelDisplay,travelTitle,adventureOriginalDeck} from './r52-data.js';
import {adventureCanChoose,adventureCardPool} from './r95-adventure-deck.js';
import {SURVIVAL_ID,CLASSIC_BRANCHES,classicConfig,classicSavePrefix,survivalLevel,survivalShop,refreshSurvival,selectSurvivalTrait,survivalPrice,classicCanContinue,skipSurvivalTrait,ENEMY_CHOICES,selectEnemyTrait} from './classic-travel.js';
import {nextSurvivalRound,survivalSceneRefund} from './engine.js';
import {snapBoardCell,visualPlantCell,seedDropCell,pickZombie} from './drag-geometry.js';
import {ADVENTURE_ONE,ADVENTURE_LEVELS,CLASSIC_LEVEL_COUNT,getAdventureLevel,canStartAdventure,rewardLabel,readAdventureProgress,recordAdventureVictory,adventureFertilizerAvailable,readTravelProgress,TRAVEL_LEVELS,TRAVEL_MENU_LEVELS,getTravelLevel,canStartTravel,travelCardPool,temporaryReplant} from './levels.js';
import {SEEDS,RECIPES,getPlant,recipeFor,costFor,temporaryQuote,canUsePlant} from './model.js';
import {TRAVEL_VARIANTS} from './travel-r21.js';
import {specialPotId} from './travel-r29.js';
import {BOARD,boardFor,ENDLESS,ZOMBIE_IDS,newGame,newAdventure,newTravel,plantHere,canPlantHere,fusionTargets,r83Targets,collectAt,tick,setTool,switchGloveMode,cancelTool,canDropGlove,dropGlove,applyFertilizer,activatePlant,activateTravelPlant,activateCherrySplit,fireGiantCannon,gloveMowerAction} from './engine.js';
import {DECK_SIZE,DEFAULT_DECK,ALL_CARDS,DECK_LAYOUT,deckFromIds,seedAtPoint,seedSelection,specialSeedId,specialSeedAtPoint,cycleSpecialSeed} from './deck.js';
import {drawScene} from './render.js?v=r119b';
import {plantPortrait,clearPortraits,setLevelPortraits} from './menu-portraits.js';
import {installTouchScrollGuard} from './touch-scroll.js?v=menu-r63';
import {installLandscapeLayout,canvasPoint} from './landscape.js';
import {saveGame,loadGame,listSaves,exportLegacySave,saveAdventure,loadAdventure,saveTravel,loadTravel,listCampaignSaves,exportCampaignSave} from './save.js';
import {collectBackupEntries,makeBackupZip,readBackupFile,inspectBackup,planBackupRecovery,applyBackup,verifyBackupRestored} from './save-backup.js';

const $=id=>document.getElementById(id);
const SPEED_STEPS=[1,2,3];
let speedIndex=0;
try{const stored=Number(localStorage.getItem('pvzxc.speed.v1'));const at=SPEED_STEPS.indexOf(stored);if(at>=0)speedIndex=at;}catch{}
const speedButton=$('speedToggle');
function syncSpeed(){
 if(!speedButton)return;
 speedButton.textContent='速度 '+SPEED_STEPS[speedIndex]+'×';
 speedButton.setAttribute('aria-pressed',String(speedIndex>0));
 speedButton.title='点击切换 1× / 2× / 3×';
}
speedButton?.addEventListener('click',()=>{
 speedIndex=(speedIndex+1)%SPEED_STEPS.length;syncSpeed();
 try{localStorage.setItem('pvzxc.speed.v1',String(SPEED_STEPS[speedIndex]));}catch{}
 tone(390);
});
syncSpeed();
const canvas=$('game'),ctx=canvas.getContext('2d');
let landscapeLayout=null;
installTouchScrollGuard(document,()=>landscapeLayout?.rotation||0);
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
let game=null,scene='menu',last=performance.now(),autosaveElapsed=0,audio=null,saveReturnPause=false,deckChoice=[],drag=null,activeTouch=null;
import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE,FULL_LINE_MYSTERY_CHALLENGE,FULL_LINE_CANNON_MYSTERY_CHALLENGE,THUNDER_SHATTER_MYSTERY_CHALLENGE} from './levels.js';
import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,FULL_LINE_SHOOTER,FULL_LINE_CANNON,mergeMysteryPlants,mysteryAvailable} from './r88-mystery.js';
import {SHATTER,THUNDER_SHATTER} from './r2-3-combat.js';
import {WIND_EMPEROR} from './r2-6-wind-sun.js';
const MYSTERY_BUTTONS=[[THUNDER_SHATTER,'mysteryThunderShatter'],[FULL_LINE_CANNON,'mysteryFullLineCannon'],[FULL_LINE_SHOOTER,'mysteryFullLine'],[WIND_EMPEROR,'mysteryWindEmperor'],[MYSTERY_KING,'mysteryKing'],[MYSTERY_QUEEN,'mysteryQueen'],[CHERRY_EMPEROR,'mysteryCherryEmperor'],[CHERRY_SPIKE_EMPEROR,'mysterySpikeEmperor'],[SHATTER,'mysteryShatter']];
const MYSTERY_TRIAL_BUTTONS=[[MYSTERY_CHALLENGE,'mysteryChallengeStart','mysteryChallengeResume'],[CHERRY_MYSTERY_CHALLENGE,'cherryChallengeStart','cherryChallengeResume'],[SPIKE_MYSTERY_CHALLENGE,'spikeChallengeStart','spikeChallengeResume'],[SHATTER_MYSTERY_CHALLENGE,'shatterChallengeStart','shatterChallengeResume'],[WIND_MYSTERY_CHALLENGE,'windChallengeStart','windChallengeResume'],[FULL_LINE_MYSTERY_CHALLENGE,'fullLineChallengeStart','fullLineChallengeResume'],[FULL_LINE_CANNON_MYSTERY_CHALLENGE,'fullLineCannonChallengeStart','fullLineCannonChallengeResume'],[THUNDER_SHATTER_MYSTERY_CHALLENGE,'thunderShatterChallengeStart','thunderShatterChallengeResume']];
let tempArmed=false;
let layerMode='auto',travelSelection=null,adventureSelection=null,specialArmed=false,fusionArmed=null,mysteryArmed=null,fusionListSignature='',gardenArmed=null,gardenBody=null,gardenBodySignature='',gardenGeneratedSignature='',gardenPending=null;
const AUX_BUTTONS=[['flowerpot','auxFlowerpot','花盆'],['lilypad','auxLily','荷叶'],['umbrella','auxUmbrella','叶子保护伞'],['blover','auxBlover','三叶草'],['plantern','auxPlantern','路灯花'],['gravebuster','auxGravebuster','墓碑吞噬者'],['fusion-potato','auxFusionPotato','融合洋芋']];
const specialButton=$('specialSlotButton'),specialPanel=$('specialSlotPanel'),mysteryButton=$('mysterySlotButton'),mysteryPanel=$('mysterySlotPanel');
const temporaryButton=$('temporarySlotButton'),temporaryPanel=$('temporarySlotPanel');
const temporaryChoices=[[TEMP_CLIP,$('temporaryClip')],[LOAN_DOOM,$('temporaryLoan')],...TEMP_RECIPES.map(p=>[p.id,$(p.id)]),[TEMP_CONTROL,$('temp-control')],['diamond-shield',$('diamond-shield')]];
function closeTemporaryPanel(){
 temporaryPanel.hidden=true;temporaryButton.setAttribute('aria-expanded','false');
}
function syncTemporaryAim(){
 temporaryButton.setAttribute('aria-pressed',String(!!tempArmed));
 temporaryButton.textContent=tempArmed?'临时卡槽 · 选地':'临时卡槽';
}
function refreshTemporaryPanel(){
 const ready=playable(),current=tempSeedId(game),cd=game?.cooldowns?.[current]||0;
 const info=!ready?'进入或继续一局游戏后即可使用。':cd>1e-8?getPlant(current).name+' 冷却 '+Math.ceil(cd)+' 秒 · 切换不刷新':'选择临时植物，再点击草坪种植。';
 if($('temporarySlotInfo').textContent!==info)$('temporarySlotInfo').textContent=info;
 const {loan}=temporaryQuote(game,LOAN_DOOM);
 const note=loan?'贷款毁灭菇种下时不扣费，'+loan.seconds+' 秒后扣 '+loan.normal+' 阳光，到期余额不足 '+loan.normal+' 时扣 '+loan.shortfall+'。':'实验室内种植不扣阳光，贷款毁灭菇也不产生欠款。';
 if($('temporaryCostInfo').textContent!==note)$('temporaryCostInfo').textContent=note;
 for(const [id,b] of temporaryChoices){
  const {now,label}=temporaryQuote(game,id);
  labelPlantButton(b,getPlant(id).name+' '+label,id);
  b.disabled=!ready||(now>0&&game.sun<now)||(game?.cooldowns?.[id]||0)>1e-8;
  b.setAttribute('aria-pressed',String(current===id));
 }
}
temporaryButton.addEventListener('click',()=>{
 if(!temporaryPanel.hidden){closeTemporaryPanel();return;}
 cancelDrag();closeSpecialPanel();closeMysteryPanel();sandboxPanel.hidden=statsPanel.hidden=true;
 temporaryPanel.hidden=false;temporaryButton.setAttribute('aria-expanded','true');refreshTemporaryPanel();
});
$('temporarySlotClose').addEventListener('click',closeTemporaryPanel);
for(const [id,b] of temporaryChoices)b.addEventListener('click',()=>{
 if(!playable()||temporaryPanel.hidden)return;
 cancelDrag();game.tempSeed=id;tempArmed=id;game.selected=id;
 game.tool='seed';game.shovel=false;game.glovePickup=null;syncTemporaryAim();
 notify('已选 '+getPlant(id).name+'，点击目标格种植');closeTemporaryPanel();
});
closeTemporaryPanel();syncTemporaryAim();
function closeMysteryPanel(){mysteryPanel.hidden=true;mysteryButton.setAttribute('aria-expanded','false');}
function refreshMysterySlot(){
 const visible=!!(game&&scene==='playing'&&MYSTERY_BUTTONS.some(([id])=>mysteryAvailable(game,id)&&canUsePlant(game.mode,id))),cd=game?.mysteryCooldown||0;
 mysteryButton.hidden=!visible;
 const label=mysteryArmed?'神秘卡槽 · 选地':cd>0?'神秘卡槽 '+Math.ceil(cd)+'s':'神秘卡槽';
 if(mysteryButton.textContent!==label)mysteryButton.textContent=label;
 mysteryButton.setAttribute('aria-pressed',String(!!mysteryArmed));
 if(!visible)closeMysteryPanel();
 if(!mysteryPanel.hidden){$('mysterySlotInfo').textContent=cd>0?'共用冷却 '+Math.ceil(cd)+' 秒（切换不重置）':'选择神秘植物，再点击草坪种植 · 原价';
 for(const [id,key] of MYSTERY_BUTTONS){const b=$(key),unlocked=mysteryAvailable(game,id)&&canUsePlant(game.mode,id);b.hidden=!unlocked;labelPlantButton(b,getPlant(id).name+' ☀'+costFor(id),id);b.disabled=!unlocked||!playable()||cd>1e-8;b.setAttribute('aria-pressed',String(game?.mysterySeed===id));}}
}
mysteryButton.addEventListener('click',()=>{if(!game?.mysteryUnlocked||!playable())return;if(!mysteryPanel.hidden){closeMysteryPanel();return;}cancelDrag();mysteryPanel.hidden=false;mysteryButton.setAttribute('aria-expanded','true');refreshMysterySlot();});
$('mysterySlotClose').addEventListener('click',closeMysteryPanel);
for(const [id,key] of MYSTERY_BUTTONS)$(key).addEventListener('click',()=>{if(!playable()||!mysteryAvailable(game,id)||!canUsePlant(game.mode,id)||game.mysteryCooldown>1e-8)return;cancelDrag();game.mysterySeed=id;mysteryArmed=id;game.selected=id;game.tool='seed';game.shovel=false;game.glovePickup=null;refreshMysterySlot();notify('神秘卡槽：已选 '+getPlant(id).name+'，点击目标格');});
function syncSpecialAim(){const active=!!(specialArmed||fusionArmed||gardenArmed),n=fusionCardCount(game),generated=Object.values(game?.gardenCards||{}).reduce((a,b)=>a+b,0),label=gardenArmed?'生成卡片 · 选地':fusionArmed?'融合卡 · 选地':specialArmed?'特殊卡槽 · 选地':n||generated?'特殊卡槽 · 卡片×'+(n+generated):'特殊卡槽';specialButton.setAttribute('aria-pressed',String(active));if(specialButton.textContent!==label)specialButton.textContent=label;}
function closeSpecialPanel(){if(gardenBody)gardenBody.plant.gardenPanelOpen=false;gardenBody=null;gardenBodySignature='';specialPanel.hidden=true;specialButton.setAttribute('aria-expanded','false');}
function clearSpecialAim(){tempArmed=false;closeTemporaryPanel();syncTemporaryAim();specialArmed=false;fusionArmed=null;gardenArmed=null;mysteryArmed=null;closeMysteryPanel();refreshMysterySlot();syncSpecialAim();if(game){game.giantAim=null;if(!drag){game.specialSelected=false;game.selected=null;}}closeSpecialPanel();}
function updateSpecialPanel(){
 const body=gardenBody;
 if(body&&(!game||game.grid[body.row]?.[body.col]!==body.plant||body.plant.hp<=0)){closeSpecialPanel();return;}
 $('specialSlotTitle').textContent=body?'园丁花 · 体内特殊卡槽':'特殊卡槽 · 仅1张';
 $('specialSlotChoices').hidden=!!body;$('specialSlotInfo').hidden=!!body;$('specialSlotHint').hidden=!!body;
 $('gardenBodySection').hidden=!body;
 if(body){$('fusionCardSection').hidden=true;$('gardenGeneratedSection').hidden=true;updateGardenBody();return;}
 updateNormalSpecialPanel();
}
function updateGardenGenerated(ready){
 const list=$('gardenGeneratedList'),entries=Object.entries(game?.gardenCards||{}).filter(([,n])=>n>0),signature=JSON.stringify([ready,entries]);
 $('gardenGeneratedSection').hidden=!entries.length;
 if(signature===gardenGeneratedSignature)return;gardenGeneratedSignature=signature;clearPortraits(list);list.replaceChildren();
 for(const [id,n] of entries){
  const spec=getPlant(id);if(!spec)continue;
  const b=document.createElement('button');b.type='button';b.dataset.gardenCard=id;labelPlantButton(b,spec.name+' ×'+n+' · 免费',id);b.disabled=!ready;
  b.addEventListener('click',()=>{if(!playable()||!(game.gardenCards?.[id]>0))return;cancelDrag();gardenArmed=id;game.selected=id;game.shovel=false;game.tool='seed';game.glovePickup=null;syncSpecialAim();notify('已选 '+spec.name+'生成卡片，点击草坪免费种植');});
  list.append(b);
 }
}
function updateGardenBody(){
 const {row,col,plant}=gardenBody,entries=plant.gardenStorage||[],list=$('gardenBodyList'),ready=playable(),glove=game.tool==='glove'&&game.gloveMode==='plant',cd=game.gloveCooldown?.plant||0;
 const info='当前模式：'+(plant.gardenMode==='external'?'外部种植':'内部生成卡片')+' · '+entries.length+'株'+(glove?cd>0?' · 手套冷却 '+Math.ceil(cd)+'秒':' · 选择一株，再用手套放到目标格':' · 使用植物手套取出')+'；直接种入或手套存入，双击园丁花切换模式。';
 if($('gardenBodyInfo').textContent!==info)$('gardenBodyInfo').textContent=info;
 const signature=JSON.stringify([row,col,entries,ready,glove]);
 if(signature===gardenBodySignature)return;gardenBodySignature=signature;clearPortraits(list);list.replaceChildren();
 for(const [index,entry] of entries.entries()){
  const spec=getPlant(entry.id);if(!spec)continue;
  const b=document.createElement('button');b.type='button';b.dataset.gardenIndex=index;
  labelPlantButton(b,spec.name+' '+Math.ceil(entry.hp??spec.hp)+'/'+Math.ceil(entry.maxHp??spec.hp),entry.id);b.disabled=!ready;
  let press=null,skipClick=false;
  const valid=()=>playable()&&game.grid[row]?.[col]===plant&&plant.gardenStorage[index]===entry&&game.tool==='glove'&&game.gloveMode==='plant'&&!(game.gloveCooldown.plant>0);
  const pickup=()=>({kind:'plant',row,col,entity:plant,collective:false,gardenIndex:index});
  if(glove){
   b.style.touchAction='none';
   b.addEventListener('pointerdown',ev=>{if(!valid()||(ev.button??0)!==0)return;press={id:ev.pointerId,x:ev.clientX,y:ev.clientY};b.setPointerCapture?.(ev.pointerId);});
   b.addEventListener('pointercancel',()=>{press=null;});
   b.addEventListener('pointerup',ev=>{
    if(!press||press.id!==ev.pointerId)return;const moved=Math.hypot(ev.clientX-press.x,ev.clientY-press.y)>12;press=null;
    if(!moved)return;skipClick=true;
    if(valid()){const {x,y}=point(ev),cell=boardCell(x,y);if(cell&&dropGlove(game,pickup(),cell.row,cell.col)){closeSpecialPanel();tone(760);}}
    setTimeout(()=>{skipClick=false;},0);
   });
  }
  b.addEventListener('click',()=>{
   if(skipClick)return;
   if(!playable()||game.grid[row]?.[col]!==plant||plant.gardenStorage[index]!==entry)return;
   if(game.tool!=='glove'||game.gloveMode!=='plant'){notify('请先启用植物手套，再选择体内植物取出');return;}
   if(game.gloveCooldown.plant>0){notify('植物手套正在冷却');return;}
   game.glovePickup=pickup();
   closeSpecialPanel();notify('手套已抓起 '+spec.name+'，请选择目标格');
  });
  list.append(b);
 }
}
function updateNormalSpecialPanel(){const ready=playable(),current=specialSeedId(game?.specialSeed),cd=game?.specialCooldown||0;const info=ready?(cd>0?'共用冷却 '+Math.ceil(cd)+' 秒 · 切换不刷新':'选卡后点地块种植 · 双倍阳光'):'进入或继续一局游戏，即可使用这一个额外卡槽。';if($('specialSlotInfo').textContent!==info)$('specialSlotInfo').textContent=info;for(const [id,nodeId,name] of AUX_BUTTONS){const b=$(nodeId),price=costFor(id)*2*(game&&temporaryReplant(game,id,true)?2:1),label=name+' ☀'+price;labelPlantButton(b,label,id);b.disabled=!ready;b.setAttribute('aria-pressed',String(id===current));}updateFusionCards(ready);updateGardenGenerated(ready);}
function updateFusionCards(ready){const list=$('fusionCardList'),entries=Object.entries(game?.fusionCards||{}).filter(([,n])=>n>0),signature=JSON.stringify([ready,entries]);$('fusionCardSection').hidden=!entries.length;if(signature===fusionListSignature)return;fusionListSignature=signature;clearPortraits(list);list.replaceChildren();for(const [id,n] of entries){const p=getPlant(id);if(!p)continue;const b=document.createElement('button');b.type='button';labelPlantButton(b,p.name+' ×'+n+' · 免费',id);b.disabled=!ready;b.dataset.fusionProduct=id;b.addEventListener('click',()=>{if(!playable()||!(game.fusionCards?.[id]>0))return;cancelDrag();fusionArmed=id;game.selected=id;game.shovel=false;game.tool='seed';game.glovePickup=null;syncSpecialAim();notify('已选 '+p.name+'，点击左侧种植格（武装南瓜点击巨型植物）');});list.append(b);}}
specialButton.addEventListener('click',()=>{if(!specialPanel.hidden){closeSpecialPanel();return;}cancelDrag();closeTemporaryPanel();specialPanel.hidden=false;specialButton.setAttribute('aria-expanded','true');updateSpecialPanel();});
$('specialSlotClose').addEventListener('click',closeSpecialPanel);
for(const [id,nodeId] of AUX_BUTTONS)$(nodeId).addEventListener('click',()=>{if(!playable())return;cancelDrag();game.specialSeed=id;game.selected=id;game.specialSelected=true;game.shovel=false;game.tool='seed';game.glovePickup=null;specialArmed=true;syncSpecialAim();notify('已选 '+getPlant(id).name+'，点击地块种植');});
closeSpecialPanel();syncSpecialAim();
import {pickPuffMember} from './r87-dense.js';
function refreshCollectiveGlove(){const b=$('collectiveGloveToggle'),on=game?.gloveCollective===true;b.textContent='手套集体搬运：'+(on?'开':'关');b.setAttribute('aria-pressed',String(on));b.disabled=!game||scene!=='playing';}
$('collectiveGloveToggle').addEventListener('click',()=>{if(!game||scene!=='playing')return;cancelDrag();game.gloveCollective=!game.gloveCollective;refreshCollectiveGlove();notify(game.gloveCollective?'手套将搬运整格植物、底座和护甲':'手套每次只搬运一株植物');});
refreshCollectiveGlove();
const AUTO_SUN_SETTING='pvzxc.settings.autoSun.v1';
let autoSunEnabled=true;
try{autoSunEnabled=localStorage.getItem(AUTO_SUN_SETTING)!=='off';}catch{}
function refreshAutoSun(){const b=$('autoSunToggle');b.textContent='自动收光：'+(autoSunEnabled?'开':'关');b.setAttribute('aria-pressed',String(autoSunEnabled));if(game)game.autoCollectSun=autoSunEnabled;}
$('autoSunToggle').addEventListener('click',()=>{autoSunEnabled=!autoSunEnabled;try{localStorage.setItem(AUTO_SUN_SETTING,autoSunEnabled?'on':'off');}catch{}refreshAutoSun();notify(autoSunEnabled?'已开启自动阳光收取':'已关闭自动收光，可手动收取阳光');});
refreshAutoSun();
function refreshSleepPlanting(){const b=$('sleepPlantingToggle');b.textContent='沉睡种植：'+(game?.sleepPlanting?'开':'关');b.setAttribute('aria-pressed',String(game?.sleepPlanting===true));b.disabled=!game||scene!=='playing';}
$('sleepPlantingToggle').addEventListener('click',()=>{if(!playable())return;game.sleepPlanting=!game.sleepPlanting;refreshSleepPlanting();notify(game.sleepPlanting?'沉睡种植已开启，点击植物唤醒':'沉睡种植已关闭，已沉睡植物仍需点击唤醒');});
refreshSleepPlanting();
function refreshPremiumFusion(){const b=$('premiumFusionToggle'),on=game?.premiumFusion===true;b.textContent='高价融合：'+(on?'开':'关');b.setAttribute('aria-pressed',String(on));b.disabled=!game||scene!=='playing';}
$('premiumFusionToggle').addEventListener('click',()=>{if(!playable())return;game.premiumFusion=!game.premiumFusion;refreshPremiumFusion();notify(game.premiumFusion?'高价融合已开启：只能合成高价植物，普通融合暂不可用':'高价融合已关闭：火爆辣椒＋毁灭菇仍是毁灭辣椒');});
refreshPremiumFusion();
let campaignMode=new URLSearchParams(window.location?.search||'').get('mode')==='travel'?'travel':'adventure';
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
 free.disabled=true;free.hidden=true;
 free.textContent=autosave?.exists?'↻ 继续自动存档 · 第 '+autosave.wave+' 波':'↻ 暂无自动存档';
}
const levelControls=[['levelTwo','resumeTwo'],['levelThree','resumeThree'],['levelFour','resumeFour'],['levelFive','resumeFive'],['levelSix','resumeSix'],...Array.from({length:ADVENTURE_LEVELS.length-6},(_,i)=>['level'+(i+7),'resume'+(i+7)])];
function refreshLevelControls(visible=true){
 const progress=readAdventureProgress();
 primary.textContent=(progress.completedLevels.includes(ADVENTURE_ONE.id)?'🏆 ':'▶ ')+'冒险模式 第1关';
 for(const [i,[startId,resumeId]] of levelControls.entries()){
  const level=ADVENTURE_LEVELS[i+1],button=$(startId),resume=$(resumeId);
  button.hidden=resume.hidden=!visible;
  const allowed=canStartAdventure(level.id,progress);
  button.disabled=!allowed;
  button.textContent=allowed?(progress.completedLevels.includes(level.id)?'🏆 ':'▶ ')+level.name:'第'+level.number+'关 · 未解锁';
  try{resume.disabled=loadAdventure(undefined,level.id)?.phase!=='playing';}catch{resume.disabled=true;}
 }
}
const travelControls=[['travelAction','travelResume'],['travelTwo','travelResumeTwo'],['travelThree','travelResumeThree'],['travelFour','travelResumeFour'],['travelFive','travelResumeFive'],['travelSix','travelResumeSix'],['travelSeven','travelResumeSeven'],['travelEight','travelResumeEight'],['travelNine','travelResumeNine'],['travelTen','travelResumeTen'],['travelEleven','travelResumeEleven'],['travelTwelve','travelResumeTwelve'],['travelThirteen','travelResumeThirteen'],['travelFourteen','travelResumeFourteen'],['travelFifteen','travelResumeFifteen'],...Array.from({length:TRAVEL_LEVELS.length-15},(_,i)=>['travel'+(i+16),'travelResume'+(i+16)])];
function labelPlantButton(button,label,id){if(button.dataset.portraitLabel===label)return;clearPortraits(button);button.replaceChildren();button.textContent=label;button.append(plantPortrait(id));button.dataset.portraitLabel=label;}
function labelLevelButton(button,label,level){clearPortraits(button);button.replaceChildren();button.textContent=label;setLevelPortraits(button,level);}
function refreshTravelControls(visible=true){const p=readTravelProgress();for(const [l,a,b] of MYSTERY_TRIAL_BUTTONS){$(a).hidden=$(b).hidden=!visible;labelLevelButton($(a),(p.completedLevels.includes(l.id)?'🏆 ':'▶ ')+l.name+'（'+l.flags+'旗）',l);labelLevelButton($(b),'继续 '+l.name,l);try{$(b).disabled=loadTravel(undefined,l.id)?.phase!=='playing';}catch{$(b).disabled=true;}}for(const [i,[a,b]] of travelControls.entries()){const l=TRAVEL_MENU_LEVELS[i],allowed=canStartTravel(l.id,p);$(a).hidden=$(b).hidden=!visible;$(a).disabled=!allowed;const d=travelDisplay(l.id);labelLevelButton($(a),(p.trophies.includes(l.id)?'🏆 ':'▶ ')+d.number+'. '+d.name,l);labelLevelButton($(b),'继续 '+d.number+'. '+d.name,l);try{$(b).disabled=loadTravel(undefined,l.id)?.phase!=='playing';}catch{$(b).disabled=true;}}}

// A persistent mode switch, independent of the scrollable level list.
function selectCampaign(mode){
 campaignMode=mode==='travel'?'travel':'adventure';const travel=campaignMode==='travel';
 $('adventurePanel').hidden=travel;$('travelPanel').hidden=!travel;
 $('campaignAdventure').setAttribute('aria-pressed',String(!travel));$('campaignTravel').setAttribute('aria-pressed',String(travel));
 $('campaignScroll').scrollTop=0;
 if(scene==='menu'){
  const a=readAdventureProgress(),t=readTravelProgress(),levels=travel?TRAVEL_MENU_LEVELS:ADVENTURE_LEVELS,done=(travel?t:a).completedLevels.filter(id=>levels.some(l=>l.id===id)),canStart=travel?canStartTravel:canStartAdventure,progress=travel?t:a;
  const next=levels.find(l=>!done.includes(l.id)&&canStart(l.id,progress));
  description.textContent=(travel?'旅行冒险':'普通冒险')+' · 本机已通关 '+done.length+'/'+levels.length+'关 · '+(travel?'可自由选关 · 奖杯 '+t.trophies.filter(id=>levels.some(l=>l.id===id)).length+'/'+levels.length:'奖杯 '+done.length+'/'+levels.length+' · '+(next?'下一关：第'+next.number+'关':done.length===levels.length?'全部已通关':'查看已解锁关卡'))+'（仅本机记录）';
 }
}
$('campaignAdventure').addEventListener('click',()=>selectCampaign('adventure'));
$('campaignTravel').addEventListener('click',()=>selectCampaign('travel'));

function menu(){
 $('classicReward').hidden=true;cancelDrag();
 if(game&&!game.sandbox&&game.phase==='playing')try{if(game.mode==='adventure')saveAdventure(game);else if(game.mode==='travel')saveTravel(game);else saveGame(game,'auto');}catch{}
 scene='menu';game=null;refreshSandboxTools();refreshSleepPlanting();refreshPremiumFusion();refreshCollectiveGlove();refreshMysterySlot();
 heading.textContent='植物大战僵尸 新刺版';
 selectCampaign(campaignMode);
 refreshLevelControls();refreshTravelControls();refreshClassicResume();
 secondary.textContent='✦ 融合图鉴';
 $('legacyAction').hidden=true;$('adventureResume').hidden=false;
 try{$('adventureResume').disabled=loadAdventure()?.phase!=='playing';}catch{$('adventureResume').disabled=true;}

 free.hidden=true;$('loadAction').hidden=false;
 updateResume();refreshSaveSummary();overlay.classList.add('is-visible');
}
function start(g=null){
 $('classicReward').hidden=true;if(!g||g.mode==='endless')return;
 cancelDrag();game=g;mergeMysteryPlants(game,readTravelProgress());refreshAutoSun();campaignMode=g.mode==='travel'?'travel':'adventure';game.paused=false;game.selected=null;game.specialSelected=false;game.dragPreview=null;
 scene='playing';refreshSandboxTools();refreshSleepPlanting();refreshPremiumFusion();refreshCollectiveGlove();refreshMysterySlot();autosaveElapsed=0;if(typeof window.scrollTo==='function')window.scrollTo({top:0,behavior:'instant'});
 overlay.classList.remove('is-visible');closeGuide();closeSave(false);closeDeck();
 free.hidden=true;$('loadAction').hidden=true;$('legacyAction').hidden=true;$('adventureResume').hidden=true;refreshLevelControls(false);refreshTravelControls(false);
 notify(game.sandbox?game.sandbox.level.name+' · 不写入正式存档':game.mode==='adventure'?getAdventureLevel(game.levelId).name+' · 拖拽卡牌开始':game.mode==='travel'?travelTitle(getTravelLevel(game.levelId)):g?'已恢复第 '+game.wave+' 波与原10张卡组':'新战场已建立 · 卡组10张已锁定');
 tone(g?740:610);
}
function endScreen(){
 cancelDrag();
 if(!game||scene!=='playing')return;
 scene='result';refreshSandboxTools();refreshMysterySlot();game.shake=0;game.screenFlash=0;game.windLeft=0;selectCampaign(game.mode);refreshTravelControls();
 if(game.sandbox){heading.textContent=game.sandbox.level.name+(game.phase==='won'?' · 通关！':' · 防线失守');description.textContent='击败 '+game.kills+' 只僵尸。本次测试不写入正式存档。';overlay.classList.add('is-visible');return;}
 if(game.classic){try{saveTravel(game);}catch{}showClassicReward();return;}
 if(game.mode==='travel'){
  try{saveTravel(game);}catch{}
  refreshTravelControls();
  const won=game.phase==='won';
  const l=getTravelLevel(game.levelId),saved=readTravelProgress().completedLevels.includes(l.id);
  heading.textContent=travelTitle(l)+(won?' · 🏆 通关！':' · 防线失守');
  description.textContent=won?'🏆 奖杯 · 配方奖励：'+rewardLabel(l,getPlant)+'。'+(saved?'通关与奖杯记录已保存。':'通关纪录写入失败。')+' 可直接选择其他旅行关卡。':'可重新挑战本关，其他关卡存档不受影响。';
  free.hidden=true;$('legacyAction').hidden=true;$('loadAction').hidden=false;
  refreshLevelControls();overlay.classList.add('is-visible');tone(won?740:190,.22);return;
 }
 if(game.mode==='adventure'){
  const won=game.phase==='won';let saved=false;
  if(won)try{saved=recordAdventureVictory(game);saveAdventure(game);}catch{}
  else try{saveAdventure(game);}catch{}
  const level=getAdventureLevel(game.levelId);
  heading.textContent=level.name+(won?' · 🏆 通关！':' · 防线失守');
  description.textContent=won?'🏆 奖杯 · 获得'+rewardLabel(level,getPlant)+'。'+(saved?'通关与奖杯记录已保存。':'进度写入失败，请检查本地存储。'):'可以重新挑战本关。';
  free.hidden=true;$('legacyAction').hidden=true;$('adventureResume').hidden=true;$('loadAction').hidden=false;
  refreshLevelControls();refreshTravelControls();
  overlay.classList.add('is-visible');tone(won?740:190,.22);return;
 }
 heading.textContent='第 '+game.wave+' 波 · 防线失守';
 description.textContent='你击败了 '+game.kills+' 个僵尸，累计收集 '+game.totalSuns+' 阳光，曾融合 '+game.solved.size+' 种植物。可以新开战场或读取以前的存档。';
 $('legacyAction').hidden=true;
 free.hidden=true;$('loadAction').hidden=false;
 overlay.classList.add('is-visible');tone(190,.22);
}
const classicButtons=CLASSIC_BRANCHES.map(c=>({...c,start:c.id===SURVIVAL_ID?'classicStart':c.id+'-start',resume:c.id===SURVIVAL_ID?'classicResume':c.id+'-resume'}));
function refreshClassicResume(){for(const c of classicButtons){const first=survivalLevel(c.id);labelLevelButton($(c.start),'▶ '+c.name+'（'+c.rounds+'轮）',first);labelLevelButton($(c.resume),'继续 · 暂无存档',first);try{const s=loadTravel(undefined,c.id),p=JSON.parse(localStorage.getItem(classicSavePrefix(c.id)+'.progress.v1')||'{}');labelLevelButton($(c.start),(p.completed?'🏆 ':'▶ ')+c.name+'（'+c.rounds+'轮）',first);$(c.resume).disabled=!s||s.phase==='lost'||s.phase==='won'&&survivalLevel(s.levelId).number===c.rounds;if(s){const l=survivalLevel(s.levelId);labelLevelButton($(c.resume),'继续 · 第'+l.number+'轮',l);}}catch{$(c.resume).disabled=true;}}}
function showClassicReward(){
 const el=$('classicReward'),l=survivalLevel(game.levelId),cfg=classicConfig(l.id),won=game.phase==='won',shop=survivalShop(game),final=l.number===l.totalRounds,c=game.classic,picks=cfg.id==='classic-curse'?2:1;el.hidden=false;$('classicTitle').textContent=won?(final?'🏆 '+cfg.name+' · '+l.totalRounds+'轮完成！':'第'+l.number+'轮完成 · '+(c.enemyPending?'选择敌方领袖':shop?'积分商店':'选择词条 '+c.purchased.length+'/'+picks)):'防线失守';$('classicInfo').textContent='当前积分 '+Math.floor(c.points)+' · '+l.sceneName+(shop?' · 词条商店（迁移预览）':'');
 const offers=$('classicOffers');offers.replaceChildren();const add=(label,disabled,fn)=>{const b=document.createElement('button');b.type='button';b.className='action-button';b.textContent=label;b.disabled=disabled;b.addEventListener('click',()=>{if(fn()){saveTravel(game);showClassicReward();}});offers.append(b);};if(won&&!final){if(c.enemyPending){for(const id of c.enemyOffer)add(ENEMY_CHOICES.find(e=>e.id===id)?.label||id,false,()=>selectEnemyTrait(game,id));}else{for(const t of c.offers)add(t+(R96_TRAITS[t]?' · '+R96_TRAITS[t]:t==='临时补种'?' · 冷却中双倍阳光种植，冷却不变':'')+(shop?' · '+survivalPrice(game,t)+'积分':''),shop?c.points<survivalPrice(game,t):c.skipped||c.purchased.length>=picks,()=>selectSurvivalTrait(game,t));if(!shop&&!c.skipped&&c.purchased.length<picks)add('放弃剩余词条',false,()=>skipSurvivalTrait(game));}}
 $('classicReroll').hidden=!won||final||!!c.enemyPending;$('classicReroll').disabled=c[shop?'shopRefreshes':'refreshes']<=0||!shop&&(c.skipped||c.purchased.length>=picks);$('classicReroll').textContent='刷新 · 剩余 '+c[shop?'shopRefreshes':'refreshes'];$('classicNext').hidden=!won||final;$('classicNext').disabled=!classicCanContinue(game);const refund=survivalSceneRefund(game);$('classicNext').textContent=refund?'进入'+refund.scene+' · 返还 '+refund.sun+' 阳光':'进入下一轮';if(refund)$('classicInfo').textContent+=' · 换场植物全额返还 '+refund.sun+' 阳光';
}
for(const c of classicButtons){$(c.start).addEventListener('click',()=>{try{const old=loadTravel(undefined,c.id);if(old&&old.phase!=='lost'&&!window.confirm('已有本模式独立存档，重新开始？'))return;openDeck(survivalLevel(c.id));}catch(e){notify(e.message);}});$(c.resume).addEventListener('click',()=>{try{const s=loadTravel(undefined,c.id);if(s&&s.phase!=='lost'){start(s);if(s.phase==='won')endScreen();}}catch(e){notify(e.message);}});}
$('classicReroll').addEventListener('click',()=>{if(game?.classic&&refreshSurvival(game)){saveTravel(game);showClassicReward();}});
$('classicNext').addEventListener('click',()=>{const next=game&&nextSurvivalRound(game);if(next){const refund=survivalSceneRefund(game);saveTravel(next);start(next);if(refund)notify('进入'+refund.scene+' · 已返还 '+refund.sun+' 阳光');}});
$('classicBack').addEventListener('click',menu);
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
 if(game?.sandbox){notify('实验室和自定义关卡不写入正式存档');return;}
 if(!game||game.phase!=='playing'){saveMessage('需要先开始一局进行中的游戏');return;}
 try{if(game.mode==='adventure'){saveAdventure(game);tone(810);saveMessage('冒险战场已保存');return;}if(game.mode==='travel'){saveTravel(game);tone(810);saveMessage('旅行战场已保存');return;}saveGame(game,slot);tone(810);saveMessage('已保存 '+slotName(slot)+'：第 '+game.wave+' 波');renderSlots();}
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
 const chosen=$('deckSelected');clearPortraits(chosen);chosen.replaceChildren();
 for(let i=0;i<DECK_SIZE;i++){
  const id=deckChoice[i],item=id?getPlant(id):null;
  const btn=document.createElement('button');btn.type='button';btn.className='chosen-card';
  const name=document.createElement('span');name.className='chosen-name';
  name.textContent=item?(i+1)+'. '+item.name:(i+1)+'. 空槽位';
  btn.append(name);
  if(item){
   const price=document.createElement('span');price.className='chosen-price';
   price.textContent='☀ '+costFor(item.id)+' 阳光 · '+(travelSelection&&id==='doom-gatling'?50:item.cooldown??14)+'秒'+(travelSelection?.required.includes(id)?' · 必带':'');
   btn.append(price,plantPortrait(item.id));
   btn.setAttribute('aria-label','移除 '+item.name+'，费用 '+costFor(item.id)+' 阳光');
  }
  btn.disabled=!item||!!travelSelection?.required.includes(id);
  btn.addEventListener('click',()=>{
   if(travelSelection?.required.includes(id))return;deckChoice.splice(i,1);
   renderChosen();
   syncLibrarySelection();
  });
  chosen.append(btn);
 }
 $('deckConfirm').disabled=adventureSelection?!deckChoice.length:travelSelection?(!travelSelection.required.every(id=>deckChoice.includes(id))||!!travelSelection.classic&&!deckChoice.length):deckChoice.length!==DECK_SIZE;
 $('deckConfirm').textContent=adventureSelection?'▶ 开始冒险 · '+deckChoice.length+' / 10 张':travelSelection?'▶ 开始旅行 · '+deckChoice.length+' 张':deckChoice.length===DECK_SIZE?'▶ 开始无尽 · 10张已就绪':'选满 '+deckChoice.length+' / 10';
}
// Selecting a plant must not recreate the scrolling library: doing so would
// drop focus and jump players back to the first row on every click.
function syncLibrarySelection(){
 const selected=new Set(deckChoice),full=deckChoice.length>=DECK_SIZE;
 for(const btn of $('deckLibrary').children){
  const picked=selected.has(btn.dataset.plantId);
  if(picked)btn.classList.add('picked');
  else btn.classList.remove('picked');
  btn.disabled=!!travelSelection?.required.includes(btn.dataset.plantId)||(full&&!picked);
  btn.setAttribute('aria-pressed',String(picked));
  btn.children[0].textContent=(picked?'✓ ':'')+btn.dataset.plantName;
 }
}
function renderLibrary(){
 const root=$('deckLibrary');clearPortraits(root);root.replaceChildren();
 const filter=p=>p&&(p.name+' '+p.desc).includes($('deckSearch').value)&&($('deckCategory').value==='all'||($('deckCategory').value==='base'?!p.inputs:!!p.inputs));
 const matches=adventureSelection?adventureCardPool(adventureSelection,readAdventureProgress(),readTravelProgress(),true).map(getPlant).filter(filter):travelSelection?travelCardPool(travelSelection,readTravelProgress()).map(getPlant).filter(filter):seedSelection($('deckSearch').value,$('deckCategory').value);
 for(const item of matches){
  const btn=document.createElement('button');btn.type='button';btn.className='library-card';
  btn.dataset.plantId=item.id;
  btn.dataset.plantName=item.name;
  const title=document.createElement('strong');title.textContent=item.name;
  const price=document.createElement('span');price.className='library-price';
  price.textContent='☀ '+costFor(item.id)+' 阳光';
  const detail=document.createElement('small');
  detail.textContent=(item.ultimate?'究极':item.inputs?'融合':'基础')+' · 冷却 '+(travelSelection&&item.id==='doom-gatling'?50:item.cooldown??14)+'秒'+(travelSelection?.required.includes(item.id)?' · 必带':'')+' · '+(item.desc||'');
  btn.append(title,price,detail,plantPortrait(item.id));
  btn.addEventListener('click',()=>{
   if(travelSelection?.required.includes(item.id))return;if(deckChoice.includes(item.id))deckChoice=deckChoice.filter(id=>id!==item.id);
   else if(deckChoice.length<DECK_SIZE)deckChoice.push(item.id);
   renderChosen();
   syncLibrarySelection();
  });
  root.append(btn);
 }
 syncLibrarySelection();
}
function defaultSelection(){return adventureSelection?adventureOriginalDeck(adventureSelection,false).filter(id=>adventureCardPool(adventureSelection,readAdventureProgress(),readTravelProgress(),true).includes(id)).slice(0,DECK_SIZE):travelSelection?[...travelSelection.deckIds]:DEFAULT_DECK.slice();}
function openDeck(level=null,mode='travel'){
 adventureSelection=mode==='adventure'?level:null;
 // Original plants are available through normal card selection.
 if(level?.id)campaignMode=adventureSelection?'adventure':'travel';
 travelSelection=!adventureSelection&&level?.id?level:null;
 $('deckTitle').textContent=adventureSelection?adventureSelection.name+' · 自选植物':travelSelection?travelTitle(travelSelection)+' · 选择植物':'为本次无尽存档选择10张植物';
 $('deckHint').textContent=adventureSelection?'普通冒险可选择1–10张已解锁或本关可用的普通植物和可融合植物；神秘植物需通关对应挑战。推荐卡可自由移除。':travelSelection?'试炼奖励植物须先通关解锁才能融合；本关必带植物临时可用。二代、新刺原创及可直选亚种规则不变。最多10张。':'旧无尽模式：每局选择10张植物。';
 $('deckDefault').textContent='推荐卡组';
 deckChoice=level?defaultSelection():[];
 scene='selecting';deckOverlay.classList.add('is-visible');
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
$('deckDefault').addEventListener('click',()=>{deckChoice=defaultSelection();renderChosen();syncLibrarySelection();});
$('deckClear').addEventListener('click',()=>{deckChoice=travelSelection?[...travelSelection.required]:[];renderChosen();syncLibrarySelection();});
$('deckConfirm').addEventListener('click',()=>{
 if(adventureSelection){try{const s=newAdventure(adventureSelection.id,true,deckChoice,{adventure:readAdventureProgress(),travel:readTravelProgress()});adventureSelection=null;start(s);}catch(e){notify(e.message);}return;}
 if(travelSelection){try{const s=newTravel(travelSelection.id,deckChoice,readTravelProgress());travelSelection=null;start(s);}catch(e){notify(e.message);}return;}
 // No legacy endless start path.
});

function refreshSaveSummary(rows=null){
 try{
  const saves=rows??listCampaignSaves(),active=saves.filter(s=>s.resumable),legacy=listSaves().filter(s=>s.exists||s.invalid);
  $('loadAction').textContent='▣ 我的存档（'+(saves.length+legacy.length)+'）';
  $('localSaveSummary').textContent=active.length?'可继续 '+active.length+' 个战场 · 最近：'+active[0].label:(saves.length+legacy.length?'已找到 '+(saves.length+legacy.length)+' 个存档 · 无进行中战场':'此浏览器暂无战场存档');
 }catch{$('loadAction').textContent='▣ 我的存档';$('localSaveSummary').textContent='本地存储无法访问';}
}
function resumeCampaignSlot(slot){
 try{
  if(!slot.resumable)return;
  if(game&&scene==='playing'){
   const same=slot.mode==='adventure'?game.mode==='adventure'&&game.levelId===slot.id:slot.mode==='classic'?game.mode==='travel'&&game.classic&&survivalLevel(game.levelId)?.branch===slot.id:game.mode==='travel'&&game.levelId===slot.id;
   if(same){closeSave();return;}
   if(!window.confirm('先保存当前战场，再继续所选存档？'))return;
   if(game.mode==='adventure')saveAdventure(game);else if(game.mode==='travel')saveTravel(game);
  }
  const s=slot.mode==='adventure'?loadAdventure(undefined,slot.id):loadTravel(undefined,slot.id);
  if(!s){saveMessage('该存档已不存在，请刷新列表');renderSlots();return;}
  if(s.phase!=='playing'&&!(slot.mode==='classic'&&s.phase==='won'&&survivalLevel(s.levelId).number<survivalLevel(s.levelId).totalRounds)){saveMessage('该战场已结束，不能继续');return;}
  start(s);if(s.phase==='won')endScreen();
 }catch(e){saveMessage(e.message);}
}
function renderCampaignSlots(){
 const wrapper=$('saveCampaignSlots');wrapper.replaceChildren();
 let rows;
 try{rows=listCampaignSaves();refreshSaveSummary(rows);}catch(e){saveMessage('浏览器禁止了本地存储：'+e.message);return;}
 if(!rows.length){const empty=document.createElement('p');empty.className='save-empty';empty.textContent='此浏览器未找到普通冒险或旅行战场存档。请在原来游玩的浏览器打开游戏；本页不会创建或重置存档。';wrapper.append(empty);return;}
 for(const slot of rows){
  const item=document.createElement('div');item.className='save-slot';item.dataset.saveId=slot.id;item.dataset.saveMode=slot.mode;
  const info=document.createElement('div');info.className='save-slot-info';
  const label=document.createElement('strong');
  const l=slot.mode==='travel'?travelDisplay(slot.id):null;
  label.textContent=slot.mode==='classic'?slot.label+(slot.round?' · 第'+slot.round+'/'+slot.totalRounds+'轮':''):slot.mode==='travel'&&l?'旅行冒险 '+l.number+'. '+l.name:slot.label;
  const meta=document.createElement('small');
  const status=slot.invalid?'无法读取':slot.phase==='playing'?'进行中':slot.resumable?'待进入下一轮':slot.phase==='won'?'已通关':'已结束';
  meta.textContent=slot.invalid?slot.error:status+' · 第 '+slot.wave+' 波 · ☀ '+slot.sun+' 阳光 · '+slot.coins+' 金币 · '+slot.kills+' 击败 · '+slot.plants+' 株植物'+(slot.savedAt!==null?' · '+new Date(slot.savedAt).toLocaleString('zh-CN'):' · 时间未知');
  info.append(label,meta);
  if(!slot.invalid){const deck=document.createElement('small');deck.className='save-deck';deck.textContent='卡组：'+(slot.deckIds.map(id=>getPlant(id)?.name||id).join('、')||'暂无卡牌');info.append(deck);}
  const actions=document.createElement('div');actions.className='save-slot-actions';
  const resume=document.createElement('button');resume.type='button';resume.textContent='继续游戏';resume.disabled=!slot.resumable;resume.addEventListener('click',()=>resumeCampaignSlot(slot));actions.append(resume);
  const backup=document.createElement('button');backup.type='button';backup.textContent='导出原始存档';backup.addEventListener('click',()=>{try{const raw=exportCampaignSave(slot.mode,slot.id);if(raw===null){saveMessage('未找到该存档');return;}const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='pvzxc-'+slot.id+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);saveMessage('已导出 '+slot.label);}catch(e){saveMessage(e.message);}});actions.append(backup);
  item.append(info,actions);wrapper.append(item);
 }
}

function slotName(slot){return slot==='auto'?'自动存档':'手动存档 '+slot.replace('slot','');}
function renderSlots(){
 renderCampaignSlots();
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
  action('导出原始存档',()=>{try{const raw=exportLegacySave(slot.slot);if(raw===null)return;
   const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='pvzxc-legacy-'+slot.slot+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);saveMessage('已导出 '+slotName(slot.slot));}catch(e){saveMessage(e.message);}},!slot.exists&&!slot.invalid);
  item.append(details,actions);wrapper.append(item);
 }
}
let backupUrl=null,backupFile=null,importingZip=false,pendingBackup=null,undoZipUrl=null,restoredRows=[];
const zipStatus=text=>{$('zipStatus').textContent=text;};
function refreshZipControls(){
 $('zipFile').disabled=importingZip;
 $('zipImportPolicy').disabled=importingZip;
 $('exportAllZip').disabled=importingZip;
 $('confirmZipRestore').disabled=importingZip||!pendingBackup;
 $('cancelZipRestore').disabled=importingZip;
}
function clearZipPreview(){pendingBackup=null;$('zipPreview').hidden=true;$('zipPreviewRows').replaceChildren();refreshZipControls();}
function clearZipResult(){restoredRows=[];$('zipResult').hidden=true;$('zipContinueRows').replaceChildren();}
function showBackupPreview(data,fileName){
 const plan=planBackupRecovery(data.entries),report=plan.report;
 pendingBackup={data:{...data,entries:plan.entries},fileName,excluded:plan.excluded};
 const rows=$('zipPreviewRows');rows.replaceChildren();
 $('zipPreviewTitle').textContent=fileName+' · '+new Date(data.exportedAt).toLocaleString('zh-CN');
 $('zipPreviewMeta').textContent=report.battles.length+' 个战场 · '+report.legacy.length+' 个历史槽位 · '+report.progressCount+' 项进度 · '+report.conflicts.length+' 项同名冲突';
 for(const row of report.battles){
  const line=document.createElement('div');line.className='zip-battle-preview';
  line.textContent=row.label+(row.round?' · 第 '+row.round+'/'+row.totalRounds+' 轮':' · 第 '+row.wave+' 波')+' · 阳光 '+row.sun+' · 金币 '+row.coins+' · '+row.plants+' 株植物'+(report.conflicts.includes(row.key)?' · 同名存档':'');
  rows.append(line);
 }
 if(!report.battles.length){const p=document.createElement('p');p.textContent='此文件没有可见的冒险或旅行战场，可能只包含进度、设置或历史无尽数据。';rows.append(p);}
 if(plan.excluded.length){const warning=document.createElement('p');warning.textContent='注意：'+plan.excluded.length+' 项无法读取，将跳过且不会覆盖本机对应存档：'+plan.excluded.join('；')+'。请保留原 ZIP。';rows.append(warning);}
 $('confirmZipRestore').textContent=plan.excluded.length?'恢复有效存档（跳过损坏项）':'恢复此备份';
 $('zipImportPolicy').value='replace';$('zipPreview').hidden=false;refreshZipControls();
 zipStatus('文件已读取，尚未修改存档。请核对备份内容后点击恢复。');
}
function setUndoZip(entries){
 if(!entries.length)return;
 const now=new Date(),bytes=makeBackupZip(entries,now),name='PVZXC-恢复前备份-'+now.toISOString().replace(/[:.]/g,'-')+'.zip';
 if(undoZipUrl)URL.revokeObjectURL(undoZipUrl);
 undoZipUrl=URL.createObjectURL(new Blob([bytes],{type:'application/zip'}));
 const link=$('undoZipDownload');link.href=undoZipUrl;link.download=name;$('undoZipReady').hidden=false;
}
$('exportAllZip').addEventListener('click',()=>{
 try{
  const entries=collectBackupEntries(localStorage,game&&scene==='playing'?game:null);
  if(!entries.length){zipStatus('此浏览器还没有游戏存档，先开始或继续一局。');return;}
  const now=new Date(),bytes=makeBackupZip(entries,now),name='PVZXC-存档-'+now.toISOString().replace(/[:.]/g,'-')+'.zip';
  const blob=new Blob([bytes],{type:'application/zip'});
  if(backupUrl)URL.revokeObjectURL(backupUrl);
  backupUrl=URL.createObjectURL(blob);backupFile=typeof File==='function'?new File([blob],name,{type:'application/zip'}):null;
  const link=$('zipDownload');link.href=backupUrl;link.download=name;$('zipReady').hidden=false;
  $('zipShare').hidden=!(backupFile&&globalThis.navigator?.canShare?.({files:[backupFile]}));
  zipStatus('ZIP已生成：'+entries.length+' 项游戏数据，'+Math.ceil(bytes.length/1024)+' KB。若未自动下载，可再次点击下载或分享。');
  link.click();
 }catch(e){zipStatus('导出失败：'+e.message);}
});
$('zipShare').addEventListener('click',async()=>{
 try{if(backupFile&&globalThis.navigator?.share)await navigator.share({files:[backupFile],title:'新刺版存档 ZIP'});}
 catch(e){if(e.name!=='AbortError')zipStatus('分享失败：'+e.message+'，可使用再次下载。');}
});
$('zipFile').addEventListener('change',async()=>{
 const input=$('zipFile'),file=input.files?.[0];if(!file||importingZip)return;
 clearZipPreview();clearZipResult();importingZip=true;refreshZipControls();zipStatus('正在读取 '+file.name+'…');
 try{
  // Some mobile WebViews invalidate their File when the input is cleared.
  const data=await readBackupFile(file);
  if(!saveOverlay.classList.contains('is-visible'))return;
  showBackupPreview(data,file.name);
 }catch(e){zipStatus('读取失败：'+e.message);}
 finally{input.value='';importingZip=false;refreshZipControls();}
});
$('cancelZipRestore').addEventListener('click',()=>{clearZipPreview();zipStatus('已取消，现有存档未修改。');});
$('confirmZipRestore').addEventListener('click',()=>{
 if(importingZip||!pendingBackup||!saveOverlay.classList.contains('is-visible'))return;
 const {data,excluded=[]}=pendingBackup,overwrite=$('zipImportPolicy').value!=='keep';
 importingZip=true;refreshZipControls();
 try{
  const report=inspectBackup(data.entries);
  if(report.invalid.length)throw Error(report.invalid.join('；'));
  // Keep a separate downloadable rollback snapshot, including a live battle.
  const current=game&&scene==='playing'?game:null;
  const previous=collectBackupEntries(localStorage,current);
  setUndoZip(previous);
  // Save an active battle before replacing it. Do not let its stale in-memory
  // state overwrite the imported archive on menu(), pagehide or autosave.
  if(current){if(current.mode==='adventure')saveAdventure(current);else if(current.mode==='travel')saveTravel(current);else saveGame(current,'auto');}
  const result=applyBackup(data.entries,localStorage,{overwrite});
  const verified=verifyBackupRestored(data.entries,localStorage,{overwrite});
  game=null;scene='menu';try{autoSunEnabled=localStorage.getItem(AUTO_SUN_SETTING)!=='off';}catch{}
  refreshAutoSun();menu();renderSlots();
  const matching=new Set(data.entries.filter(e=>localStorage.getItem(e.key)===e.value).map(e=>e.key));
  restoredRows=listCampaignSaves().filter(row=>matching.has(row.key)&&row.resumable);
  const list=$('zipContinueRows');list.replaceChildren();
  for(const row of restoredRows){
   const button=document.createElement('button');button.type='button';button.className='tool-button';button.textContent='继续 '+row.label+(row.round?' · 第 '+row.round+' 轮':' · 第 '+row.wave+' 波')+' · 阳光 '+row.sun;button.addEventListener('click',()=>resumeCampaignSlot(row));list.append(button);
  }
  $('zipResult').hidden=false;$('zipResultText').textContent=restoredRows.length?'已恢复的战场：点击下方按钮直接继续，无需重新开始。':'此备份没有可继续的战场；已恢复的数据请在存档列表和关卡进度中查看。';
  clearZipPreview();
  zipStatus('恢复完成：新增 '+result.added+' 项，覆盖 '+result.replaced+' 项，保留 '+result.skipped+' 项。已核对 '+verified.matched+'/'+data.entries.length+' 项与备份完全一致。'+(result.skipped?'保留的冲突项未恢复。':'')+(excluded.length?' 已跳过 '+excluded.length+' 项损坏数据，原备份文件未修改。':'')+(previous.length?' 可下载恢复前备份。':''));
 }catch(e){zipStatus('恢复失败：'+e.message+'；如已保存当前战场，其内容仍保留在恢复前备份中。');}
 finally{importingZip=false;refreshZipControls();}
});
function openSave(){
 if(game?.sandbox&&scene==='playing'){notify('请先返回主菜单再读取正式存档');return;}
 cancelDrag();
 saveReturnPause=game?.paused||false;
 if(game)game.paused=true;
 saveOverlay.classList.add('is-visible');saveOverlay.setAttribute('aria-hidden','false');
 $('saveMessage').textContent='';renderSlots();refreshZipControls();if(!pendingBackup)zipStatus('可下载 ZIP，也可直接选择 ZIP 或 JSON 预览并恢复。');
}
function closeSave(restorePause=true){
 clearZipPreview();
 saveOverlay.classList.remove('is-visible');saveOverlay.setAttribute('aria-hidden','true');
 if(restorePause&&game&&scene==='playing')game.paused=saveReturnPause;
}
$('headerHelp').addEventListener('click',openGuide);
$('closeGuide').addEventListener('click',closeGuide);
$('closeSave').addEventListener('click',()=>closeSave());
guide.addEventListener('click',ev=>{if(ev.target===guide)closeGuide();});
saveOverlay.addEventListener('click',ev=>{if(ev.target===saveOverlay)closeSave();});
function startLevel(id){
 if(!canStartAdventure(id,readAdventureProgress()))return;
 try{if(loadAdventure(undefined,id)?.phase==='playing'&&!window.confirm('本关已有存档，确定重新开始？其他关卡及旧无尽存档不受影响。'))return;}catch{notify('现有冒险存档无法读取，请先备份浏览器数据。');return;}
 const level=getAdventureLevel(id);if(adventureCanChoose(level)){openDeck(level,'adventure');return;}
 start(newAdventure(id,false));
}
primary.addEventListener('click',()=>startLevel(ADVENTURE_ONE.id));
for(const [l,a,b] of MYSTERY_TRIAL_BUTTONS){
 $(a).addEventListener('click',()=>{try{if(loadTravel(undefined,l.id)?.phase==='playing'&&!window.confirm('本神秘挑战已有存档，确定重新开始？'))return;openDeck(l);}catch(e){notify(e.message);}});
 $(b).addEventListener('click',()=>{try{const s=loadTravel(undefined,l.id);if(s?.phase==='playing')start(s);}catch(e){notify(e.message);}});
}
for(const [i,[a,b]] of travelControls.entries()){const l=TRAVEL_MENU_LEVELS[i];$(a).addEventListener('click',()=>{if(!canStartTravel(l.id,readTravelProgress()))return;try{if(loadTravel(undefined,l.id)?.phase==='playing'&&!window.confirm('本关已有存档，确定重新开始？'))return;}catch{notify('本关存档无法读取，请先备份。');return;}openDeck(l);});$(b).addEventListener('click',()=>{try{const s=loadTravel(undefined,l.id);if(s?.phase==='playing')start(s);}catch(e){notify(e.message);}});}
for(const [i,[startId,resumeId]] of levelControls.entries()){
 const id=ADVENTURE_LEVELS[i+1].id;
 $(startId).addEventListener('click',()=>startLevel(id));
 $(resumeId).addEventListener('click',()=>{try{const s=loadAdventure(undefined,id);if(s?.phase==='playing')start(s);}catch(e){notify(e.message);}});
}
 $('adventureResume').addEventListener('click',()=>{try{const s=loadAdventure();if(s?.phase==='playing')start(s);}catch(e){notify(e.message);}});
secondary.addEventListener('click',openGuide);
$('loadAction').addEventListener('click',openSave);
$('quickSave').addEventListener('click',()=>{if(scene==='playing')writeSave('slot1');else openSave();});
$('quickLoad').addEventListener('click',openSave);
$('toMenu').addEventListener('click',menu);

 // R96 isolated testing controls and fusion tree.
const sandboxPanel=$('sandboxPanel'),statsPanel=$('plantStatsPanel'),setupPanel=$('sandboxSetup');
const plantCatalog=allR96Plants(),sandboxDefaults=['sun','pea','wall','cherry','threepeater','fivepeater','puff','lilypad','flowerpot','ice-shroom'];
function option(select,value,label){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);return o;}
for(const item of plantCatalog){option($('labPlant'),item.id,item.name);option($('treePlant'),item.id,item.name);if(!item.giantProduct&&!item.mowerOnly)option($('customPlants'),item.id,item.name).selected=sandboxDefaults.includes(item.id);}
for(const [id,z] of Object.entries(ZOMBIE_TYPES)){option($('labZombie'),id,z.name);option($('customEnemies'),id,z.name).selected=['normal','cone','bucket','garg'].includes(id);}
for(let n=0;n<10;n++)option($('labCardSlot'),String(n),'卡槽 '+(n+1));
for(let n=0;n<6;n++)option($('labRow'),String(n),'第 '+(n+1)+' 行');
let sandboxKind='lab',statsRefresh=0;
function refreshSandboxTools(){
 const playing=!!game&&scene==='playing';$('labToolsButton').hidden=!(playing&&game.sandbox?.kind==='lab');
 $('plantStatsButton').hidden=!playing;
 if(!playing||!game?.sandbox)sandboxPanel.hidden=true;
 if(!playing)statsPanel.hidden=true;
}
function openSandbox(kind){
 sandboxKind=kind;setupPanel.hidden=false;$('sandboxSetupTitle').textContent=kind==='lab'?'实验室设置':'自定义关卡设置';
 $('customFields').hidden=kind==='lab';$('sandboxSetupInfo').textContent=kind==='lab'?'无限阳光、无卡牌冷却；进入后可更换任意卡牌与手动召唤僵尸。':'选择地图、旗帜、僵尸数量、初始阳光、出怪种类及1至10张植物；独立战场，不写入正式存档。';
}
$('labStart').addEventListener('click',()=>openSandbox('lab'));
$('customStart').addEventListener('click',()=>openSandbox('custom'));
$('sandboxSetupClose').addEventListener('click',()=>{setupPanel.hidden=true;});
$('sandboxBegin').addEventListener('click',()=>{
 const enemies=Array.from($('customEnemies').options||[]).filter(o=>o.selected).map(o=>o.value);
 const map=$('sandboxMap').value||'day';
 const deckIds=sandboxKind==='lab'?sandboxDefaults.slice():Array.from($('customPlants').options||[]).filter(o=>o.selected).map(o=>o.value);
 if(!deckIds.length||deckIds.length>10){$('sandboxSetupInfo').textContent='请选择1至10张植物卡牌后开始。';return;}
 const s=newSandbox(sandboxKind,{map,flags:Number($('customFlags').value),spawnCount:Number($('customCount').value),interval:Number($('customInterval').value),sun:Number($('customSun').value),enemies,deckIds});
 setupPanel.hidden=true;start(s);
 if(sandboxKind==='lab')sandboxPanel.hidden=false;
});
$('labToolsButton').addEventListener('click',()=>{cancelDrag();sandboxPanel.hidden=!sandboxPanel.hidden;statsPanel.hidden=true;});
$('labToolsClose').addEventListener('click',()=>{sandboxPanel.hidden=true;});
$('labPlantSearch').addEventListener('input',()=>{const q=$('labPlantSearch').value.trim();$('labPlant').replaceChildren();for(const p of plantCatalog)if((p.name+' '+p.id).includes(q))option($('labPlant'),p.id,p.name);});
$('labChangeCard').addEventListener('click',()=>{if(sandboxSetCard(game,$('labPlant').value,Number($('labCardSlot').value)))notify('实验室卡槽已更换：'+getPlant($('labPlant').value).name);});
$('labSpawn').addEventListener('click',()=>{if(game?.sandbox?.kind!=='lab'||scene!=='playing')return;const row=Math.min(boardFor(game).rows-1,Number($('labRow').value)||0),type=$('labZombie').value,n=Math.max(1,Math.min(20,Number($('labCount').value)||1));for(let i=0;i<n;i++)spawn(game,row,type,Math.min(1600,BOARD.x+boardFor(game).w+20+i*15));notify('实验室已召唤 '+n+' 只 '+ZOMBIE_TYPES[type]?.name);});
$('labClearZombies').addEventListener('click',()=>{if(game?.sandbox?.kind==='lab'){game.zombies=[];game.deadZombies=[];game.bullets=game.bullets.filter(b=>!b.hostile);}});
function renderStats(){
 if(!game||statsPanel.hidden)return;
 const root=$('plantStatsList'),live=[];
 const seen=new Set();
 for(let r=0;r<game.grid.length;r++)for(let c=0;c<game.grid[r].length;c++){const p=game.grid[r][c];if(!p||seen.has(p))continue;seen.add(p);const v=statFor(game,p);live.push('第'+(r+1)+'行 '+(c+1)+'列 · '+p.name+'：伤害 '+Math.round(v.damage)+' / 击杀 '+v.kills+' / 阳光 '+Math.round(v.sun));}
 const liveIds=new Set([...seen].map(p=>p.r96Id));for(const [id,v] of Object.entries(game.r96Stats||{}))if(!liveIds.has(Number(id))&&(v.damage||v.kills||v.sun))live.push('已离场 · '+(getPlant(v.plantId)?.name||v.plantId)+'：伤害 '+Math.round(v.damage)+' / 击杀 '+v.kills+' / 阳光 '+Math.round(v.sun));
 const content=live.length?live.join('\n'):'暂无植物';if(root.textContent!==content)root.textContent=content;
}
$('plantStatsButton').addEventListener('click',()=>{cancelDrag();statsPanel.hidden=!statsPanel.hidden;sandboxPanel.hidden=true;renderStats();});
$('plantStatsClose').addEventListener('click',()=>{statsPanel.hidden=true;});
function renderTree(id){
 const root=$('fusionTreeResults');root.replaceChildren();if(!getPlant(id))return;
 $('treePlant').value=id;const graph=fusionGraph(id);
 for(const [title,rows] of [['合成此植物的配方',graph.incoming],['使用此植物的后续融合',graph.outgoing]]){
  const label=document.createElement('strong');label.textContent=title+'（'+rows.length+'）';root.append(label);
  if(!rows.length){const a=document.createElement('p');a.textContent='无记录';root.append(a);}
  for(const row of rows){const entry=document.createElement('div');entry.className='tree-route';
   const part=(pid)=>{const b=document.createElement('button');b.type='button';b.className='tool-button';b.textContent=getPlant(pid)?.name||pid;b.disabled=!getPlant(pid);b.addEventListener('click',()=>renderTree(pid));return b;};
   row.inputs.forEach((pid,i)=>{if(i)entry.append(' + ');entry.append(part(pid));});entry.append(' → ',part(row.id));if(row.unavailable)entry.append('（尚未开放）');root.append(entry);
  }
 }
}
$('treePlant').addEventListener('change',()=>renderTree($('treePlant').value));
$('treeSearch').addEventListener('input',()=>{const q=$('treeSearch').value.trim();$('treePlant').replaceChildren();for(const p of plantCatalog)if((p.name+' '+p.id).includes(q))option($('treePlant'),p.id,p.name);renderTree($('treePlant').value);});
$('fusionTreeOpen').addEventListener('click',()=>{$('fusionTreePanel').hidden=!$('fusionTreePanel').hidden;if(!$('fusionTreePanel').hidden)renderTree($('treePlant').value||'pea');});

const guideRecipes=[...RECIPES.filter(p=>!SUPERSEDED_MAGNET_RECIPES.has(p.id)),...TEMP_RECIPES];
for(const recipe of guideRecipes){
 const card=document.createElement('article');card.className='recipe';
 const label=document.createElement('strong');
 label.textContent=recipe.inputs?recipe.inputs.map((id,i)=>(getPlant(id)?.name||id)+(recipe.ingredientCounts?'密植×'+recipe.ingredientCounts[i]:'')).join(' + ')+' → '+recipe.name:recipe.name+'（关卡专用卡）';
 if(recipe.id===XC_NUT)label.textContent='【新刺原创】'+label.textContent+' / 樱桃射手 + 坚果 / 坚果射手 + 樱桃炸弹';
 if(recipe.id==='gatling-pea')label.textContent+=' / 裂荚射手 + 豌豆射手';
 const detail=document.createElement('small');detail.textContent=(recipe.ultimate?'【究极】 ':'')+(recipe.xcOriginal&&!recipe.temporaryPlant?'【新刺版原创】 ':recipe.subtype?'【旅行可直选；未携带时需词条：'+recipe.requiresTrait+'】 ':recipe.requiresTrait?'【需要词条：'+recipe.requiresTrait+'】 ':'')+recipe.desc+(recipe.alternateInputs?' 其他配方：'+recipe.alternateInputs.map(pair=>pair.map(id=>getPlant(id)?.name||id).join(' + ')).join('；'):'');
 if(recipe.approximate){const flag=document.createElement('span');flag.className='approx-flag';flag.textContent='近似';label.append(' ',flag);}
 card.dataset.search=[label.textContent,recipe.name,detail.textContent,...recipe.inputs.map(id=>getPlant(id)?.name||id)].join(' ').toLocaleLowerCase('zh-CN');
 card.append(label,detail);recipeGrid.append(card);
}
for(const recipe of TRAVEL_VARIANTS){const card=document.createElement('article'),label=document.createElement('strong'),detail=document.createElement('small');card.className='recipe';label.textContent=recipe.inputs?recipe.inputs.map(id=>getPlant(id)?.name||id).join(' + ')+' → '+recipe.name:recipe.name+'（关卡专用卡）';detail.textContent=(recipe.ultimate?'【究极】 ':'')+(recipe.xcOriginal?'【新刺版原创】 ':recipe.subtype?'【旅行可直选；未携带时需词条：'+recipe.requiresTrait+'】 ':recipe.requiresTrait?'【需要词条：'+recipe.requiresTrait+'】 ':'')+recipe.desc+(recipe.alternateInputs?' 其他配方：'+recipe.alternateInputs.map(pair=>pair.map(id=>getPlant(id)?.name||id).join(' + ')).join('；'):'');card.dataset.search=(label.textContent+' '+detail.textContent).toLocaleLowerCase('zh-CN');card.append(label,detail);$('travelRecipeGrid').append(card);}
for(const recipe of GIANT_RECIPES){const card=document.createElement('article'),label=document.createElement('strong'),detail=document.createElement('small');card.className='recipe';label.textContent=(recipe.materialNames||recipe.materials.map(id=>getPlant(id)?.name||id)).join(' ∞ ')+' → '+recipe.name;detail.textContent=recipe.implemented?'融合洋芋 · 有序左中右 · 成功获得一次性融合卡。'+getPlant(recipe.id).desc:'【尚未开放】'+recipe.desc;card.dataset.search=(label.textContent+' '+detail.textContent).toLocaleLowerCase('zh-CN');card.append(label,detail);$('giantRecipeGrid').append(card);}
$('recipeCount').textContent=guideRecipes.length+' 条（另有 '+TRAVEL_VARIANTS.length+' 条旅行专项、'+GIANT_RECIPES.length+' 条三株配方）';
$('recipeSearch').addEventListener('input',()=>{
 const term=$('recipeSearch').value.trim().toLocaleLowerCase('zh-CN');
 let count=0;
 for(const card of recipeGrid.children){card.hidden=!card.dataset.search.includes(term);if(!card.hidden)count++;}
 for(const card of [...$('travelRecipeGrid').children,...$('giantRecipeGrid').children])card.hidden=!card.dataset.search.includes(term);
 $('recipeCount').textContent=count+' / '+guideRecipes.length+' 条';
});
function point(ev){
 const rect=canvas.getBoundingClientRect();
 return canvasPoint(rect,ev.clientX,ev.clientY,landscapeLayout?.rotation||0);
}
function boardCell(x,y){
 const B=boardFor(game),col=Math.floor((x-B.x)/B.cw),row=Math.floor((y-B.y)/B.ch);
 return row>=0&&row<B.rows&&col>=0&&col<B.cols?{row,col}:null;
}
function playable(){
 return !!(game&&scene==='playing'&&!game.paused&&game.phase==='playing'&&!guide.classList.contains('is-visible')&&!saveOverlay.classList.contains('is-visible')&&!deckOverlay.classList.contains('is-visible'));
}
function layerOptions(ev={}){
 return {forceFusion:ev.shiftKey===true||layerMode==='shell',forcePotFusion:ev.altKey===true||layerMode==='pot'};
}
$('fusionLayer').addEventListener('change',()=>{layerMode=$('fusionLayer').value;if(drag)refreshDrag();});
function cancelDrag(){
 activeTouch=null;clearSpecialAim();
 if(!drag)return;
 const pointer=drag.pointerId,source=drag.source;drag=null;
 if(game){game.dragPreview=null;game.selected=null;game.specialSelected=false;game.hover=null;game.glovePickup=null;}
 if(source==='pointer'&&canvas.hasPointerCapture?.(pointer))canvas.releasePointerCapture?.(pointer);
}
function dragCell(d,x=d.x,y=d.y){
 const B=boardFor(game);
 // A catalyst always targets its middle cell: do not silently select an
 // adjacent row's tall plant when the pointed ground is empty.
 if(d.kind==='seed'&&d.id==='fusion-potato')return snapBoardCell(B,x,y,0);
 return d.kind==='glove'?snapBoardCell(B,x,y,0):seedDropCell(game,B,x,y,(p,row,col)=>canPlantHere(game,row,col,d.id,d.options));
}
function refreshDrag(){
 if(!drag)return;
 if(!playable()){cancelDrag();return;}
 const {x,y,id,options,pickup,kind}=drag,cell=dragCell(drag);
 const valid=!!cell&&(kind==='glove'?(pickup?.kind==='mower'?true:canDropGlove(game,pickup,cell.row,cell.col,options)):canPlantHere(game,cell.row,cell.col,id,options));
 game.dragPreview={x,y,id,kind,cell,valid,pickup,fusionTargets:kind==='seed'?fusionTargets(game,id,options):[]};
 game.hover=null;
}
// Capture the transaction before the next frame collects sun or settles pending loans.
function placeSeed(row,col,id,options){
 const before=game.sun;
 if(!plantHere(game,row,col,id,options))return false;
 if(temporarySeed(id,game)){
  const {loan}=temporaryQuote(game,id);
  const detail=loan?'本次扣 0，'+loan.seconds+' 秒后扣 '+loan.normal+' 或 '+loan.shortfall:'实扣 '+(before-game.sun)+' 阳光（'+before+' → '+game.sun+'）';
  notify(getPlant(id).name+' · '+detail);
 }
 return true;
}
// Resolve single/double taps identically for pointer and touch without toggling the panel on a double tap.
function gardenTap(row,col){
 const plant=game.grid[row]?.[col],g=game;if(plant?.id!==GARDENER_FLOWER)return false;
 if(gardenPending&&gardenPending.game===g&&gardenPending.plant===plant){
  clearTimeout(gardenPending.timer);gardenPending=null;
  activatePlant(g,row,col,{doubleClick:true});if(gardenBody)updateSpecialPanel();tone(620);return true;
 }
 if(gardenPending)clearTimeout(gardenPending.timer);
 const timer=setTimeout(()=>{
  gardenPending=null;
  if(!playable()||game!==g||g.grid[row]?.[col]!==plant)return;
  if(gardenBody?.plant===plant&&!specialPanel.hidden){closeSpecialPanel();tone(620);return;}
  closeSpecialPanel();closeTemporaryPanel();closeMysteryPanel();
  plant.gardenPanelOpen=false;
  if(activatePlant(g,row,col)&&plant.gardenPanelOpen){
   gardenBody={row,col,plant};specialPanel.hidden=false;specialButton.setAttribute('aria-expanded','true');updateSpecialPanel();
  }
  tone(620);
 },280);
 gardenPending={game:g,plant,timer};return true;
}
function canvasAction(x,y,options={}){
 if(!game||scene!=='playing'||guide.classList.contains('is-visible')||saveOverlay.classList.contains('is-visible')||deckOverlay.classList.contains('is-visible'))return;
 if(y>=10&&y<=155&&x>=1096&&x<=1238){clearSpecialAim();game.paused=!game.paused;tone(390);return;}
 if(!playable())return;
 if(game.giantAim){const cell=boardCell(x,y);if(cell){if(fireGiantCannon(game,cell.row,cell.col))tone(620);return;}}
 if(collectAt(game,x,y)){tone(740);return;}
 if(y>=10&&y<=155){
  if(x>=847)clearSpecialAim();
  if(x>=847&&x<=973){
   if(x>913&&y>80)switchGloveMode(game);
   else setTool(game,'glove');
   tone(350);return;
  }
  if(x>=982&&x<=1087){setTool(game,'shovel');tone(330);return;}
  if(x>=1252&&x<=1409&&y<56&&adventureFertilizerAvailable(game)){setTool(game,'fertilizer');tone(420);return;}
 }
 const B=boardFor(game);
 if(game.tool==='glove'&&game.gloveMode!=='zombie'){
  const pickup=game.glovePickup;
  if(pickup?.kind==='mower'){
   const cell=boardCell(x,y);gloveMowerAction(game,pickup.row,cell?.row===pickup.row?cell.col:null);tone(520);return;
  }
  if(x>=B.x-105&&x<B.x-10){
   const row=Math.floor((y-B.y)/B.ch);
   if(row>=0&&row<B.rows&&game.mowers[row]){gloveMowerAction(game,row);tone(520);return;}
  }
 }
 const cell=game.tool==='fertilizer'?(visualPlantCell(game,boardFor(game),x,y)||boardCell(x,y)):boardCell(x,y);if(!cell)return;
 const {row,col}=cell;
 if(tempArmed){
  const target=seedDropCell(game,boardFor(game),x,y,(p,r,c)=>canPlantHere(game,r,c,tempArmed,options))||cell;
  if(placeSeed(target.row,target.col,tempArmed,options)){tone(540);clearSpecialAim();}
  return;
 }
 if(mysteryArmed){const id=mysteryArmed;if(plantHere(game,row,col,id,{mystery:true})){tone(540);clearSpecialAim();}return;}
 if(gardenArmed){if(plantHere(game,row,col,gardenArmed,{gardenCard:true})){tone(540);clearSpecialAim();}return;}
 if(game.tool==='glove'&&Number.isInteger(game.glovePickup?.gardenIndex)){
  if(dropGlove(game,game.glovePickup,row,col,options)){tone(760);clearSpecialAim();}return;
 }
 if(fusionArmed){if(plantHere(game,row,col,fusionArmed,{fusionCard:true})){tone(540);clearSpecialAim();}else notify('请选择两个可用相邻格，武装南瓜需套在巨型植物上');return;}
 if(specialArmed){const id=specialSeedId(game.specialSeed);const target=id==='fusion-potato'?cell:seedDropCell(game,boardFor(game),x,y,(p,r,c)=>canPlantHere(game,r,c,id,{...options,special:true}))||cell;if(plantHere(game,target.row,target.col,id,{...options,special:true})){tone(540);clearSpecialAim();}return;}
 if(game.tool==='fertilizer'){if(applyFertilizer(game,row,col))tone(790);return;}
 const gardener=visualPlantCell(game,B,x,y,p=>p.id===GARDENER_FLOWER);
 if(gardener&&(game.tool==='seed'||game.tool==='glove'&&game.gloveMode==='plant')&&!game.shovel&&gardenTap(gardener.row,gardener.col))return;
 if(game.tool==='glove')return;
 if(game.shovel&&plantHere(game,row,col,null,options))tone(540);else if(game.tool==='seed'){const target=visualPlantCell(game,boardFor(game),x,y,p=>p.sleeping||specialPotId(p)==='travel-silver-pot'||[TEMP_CLIP,TEMP_SUN,'pot-emperor','metal-shroom','xc-blastlight-emperor','xc-nuclear-nut','giant-melon-cannon','cobcannon','doom-thunder','thunder-mushroom','thunderstorm-mushroom','coconut-cannon',WIND_EMPEROR,'imitation-solar-emperor','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','cherry-split','travel-grim-chomper','travel-solar-emperor','blastlight-nut-shooter','travel-fire-emperor','travel-super-umbrella','travel-emerald-umbrella','beam-moonflower','super-moonflower','summoner-moonflower','shadow-squash'].includes(p.id))||cell;if(activatePlant(game,target.row,target.col)||activateCherrySplit(game,target.row,target.col)||activateTravelPlant(game,target.row,target.col))tone(620);}
}
// Mouse and pen use Pointer Events; fingers use native non-passive Touch
// Events. WebKit can begin browser scrolling before pointermove fires,
// so a touch must be claimed at touchstart, not only during its motion.
function beginSeedDrag(ev,source,id){
 if(drag)return false;
 const {x,y}=point(ev);
 if(game?.tool==='glove'&&Number.isInteger(game.glovePickup?.gardenIndex)&&boardCell(x,y))return false;
 const special=specialSeedAtPoint(x,y),index=seedAtPoint(x,y),temp=tempAtPoint(x,y,game),seed=temp?getPlant(temp):special?getPlant(specialSeedId(game?.specialSeed)):index>=0&&game?.decks[index];
 if(!playable())return false;
 const options={...layerOptions(ev),special};
 if(seed){
  clearSpecialAim();game.selected=seed.id;game.specialSelected=special;game.shovel=false;game.tool='seed';game.glovePickup=null;
  drag={kind:'seed',source,pointerId:id,id:seed.id,x,y,startX:x,startY:y,special,moved:false,options};
 }else if(game.tool==='glove'&&(game.gloveCooldown[game.gloveMode]||0)<=0){
  const B=boardFor(game);let pickup;
  if(game.gloveMode==='plant'){
   const hit=visualPlantCell(game,B,x,y);
   if(hit){const entity=game.grid[hit.row][hit.col];pickup={kind:'plant',...hit,entity,collective:game.gloveCollective===true,memberIndex:pickPuffMember(entity,B,hit.row,hit.col,x,y)};}
   else if(!pickup&&x>=B.x-105&&x<B.x-10){
    const row=Math.floor((y-B.y)/B.ch);
    if(row>=0&&row<B.rows&&game.mowers[row])pickup={kind:'mower',row,entity:{id:'lawnmower',name:'小推车'}};
   }
  }else{
   const z=pickZombie(game,B,x,y);if(z)pickup={kind:'zombie',id:z.id,entity:z};
  }
  if(!pickup)return false;
  drag={kind:'glove',source,pointerId:id,id:pickup.entity.id,x,y,startX:x,startY:y,options,pickup};
 }else return false;
 if(source==='pointer')canvas.setPointerCapture?.(id);
 refreshDrag();tone(430);return true;
}
function moveSeedDrag(ev,source,id){
 if(!drag||drag.source!==source||drag.pointerId!==id)return false;
 const pos=point(ev);if(Math.hypot(pos.x-drag.startX,pos.y-drag.startY)>=12)drag.moved=true;
 Object.assign(drag,pos,{options:{...layerOptions(ev),special:!!drag.special}});refreshDrag();return true;
}
function finishSeedDrag(ev,source,pointerId){
 if(!drag||drag.source!==source||drag.pointerId!==pointerId)return false;
 const {x,y}=point(ev),id=drag.id,options={...layerOptions(ev),special:!!drag.special};
 if(drag.kind==='seed'&&!drag.moved&&tempAtPoint(x,y,game)===id&&playable()){
  cancelDrag();game.tempSeed=nextTempSeed(game);
  notify('临时卡槽 · '+getPlant(game.tempSeed).name+' · 拖放种植');return true;
 }
 if(drag.special&&!drag.moved&&Math.hypot(x-drag.startX,y-drag.startY)<12&&specialSeedAtPoint(x,y)&&playable()){const next=getPlant(cycleSpecialSeed(game));notify('特殊卡槽：'+next.name+' · '+costFor(next.id)*2+' 阳光');cancelDrag();return true;}
 if(drag.kind==='glove'&&drag.pickup?.entity?.id===GARDENER_FLOWER&&Math.hypot(x-drag.startX,y-drag.startY)<12&&playable()){
  const {row,col}=drag.pickup;drag=null;game.dragPreview=null;game.hover=null;
  if(source==='pointer'&&canvas.hasPointerCapture?.(pointerId))canvas.releasePointerCapture?.(pointerId);
  gardenTap(row,col);return true;
 }
 const cell=playable()?dragCell({...drag,options},x,y):null;
 if(cell&&Math.hypot(x-drag.startX,y-drag.startY)>=12){
  const {row,col}=cell;
  if(drag.kind==='glove'){if(drag.pickup?.kind==='mower'?gloveMowerAction(game,drag.pickup.row,row===drag.pickup.row?col:null):dropGlove(game,drag.pickup,row,col,options))tone(760);}
  else{const before=game.grid[row][col];if(placeSeed(row,col,id,options))tone(before?820:540);}
 }
 cancelDrag();return true;
}
canvas.addEventListener('pointerdown',ev=>{
 if(ev.pointerType==='touch'||ev.isPrimary===false||(ev.button??0)!==0||drag||activeTouch)return;
 ev.preventDefault();
 if(!beginSeedDrag(ev,'pointer',ev.pointerId??0)){const {x,y}=point(ev);canvasAction(x,y,layerOptions(ev));}
});
canvas.addEventListener('pointermove',ev=>{
 if(ev.pointerType==='touch')return;
 if(moveSeedDrag(ev,'pointer',ev.pointerId??0))ev.preventDefault();
 else if(game&&!drag&&!activeTouch)game.hover=point(ev);
});
canvas.addEventListener('pointerup',ev=>{
 if(ev.pointerType!=='touch'&&finishSeedDrag(ev,'pointer',ev.pointerId??0))ev.preventDefault();
});
function pointerCancelled(ev){if(drag?.source==='pointer'&&(ev.pointerId??0)===drag.pointerId)cancelDrag();}
canvas.addEventListener('pointercancel',pointerCancelled);
canvas.addEventListener('lostpointercapture',pointerCancelled);
const prevent=ev=>{if(ev.cancelable!==false)ev.preventDefault();};
canvas.addEventListener('touchstart',ev=>{
 prevent(ev);
 if(ev.touches.length!==1||drag||activeTouch){cancelDrag();return;}
 const t=ev.changedTouches[0];if(!t)return;
 activeTouch={id:t.identifier,x:t.clientX,y:t.clientY,moved:false};
 beginSeedDrag(t,'touch',t.identifier);
},{passive:false});
canvas.addEventListener('touchmove',ev=>{
 prevent(ev);
 if(ev.touches.length!==1){cancelDrag();return;}
 if(!activeTouch)return;
 const t=Array.from(ev.touches).find(v=>v.identifier===activeTouch.id);if(!t)return;
 if(Math.hypot(t.clientX-activeTouch.x,t.clientY-activeTouch.y)>12)activeTouch.moved=true;
 moveSeedDrag(t,'touch',t.identifier);
},{passive:false});
canvas.addEventListener('touchend',ev=>{
 prevent(ev);
 if(!activeTouch)return;
 const t=Array.from(ev.changedTouches).find(v=>v.identifier===activeTouch.id);if(!t)return;
 const tap=!activeTouch.moved&&Math.hypot(t.clientX-activeTouch.x,t.clientY-activeTouch.y)<=12;
 activeTouch=null;
 if(!finishSeedDrag(t,'touch',t.identifier)&&tap){const {x,y}=point(t);canvasAction(x,y,layerOptions(t));}
},{passive:false});
canvas.addEventListener('touchcancel',ev=>{prevent(ev);cancelDrag();},{passive:false});
canvas.addEventListener('gesturestart',prevent,{passive:false});
canvas.addEventListener('gesturechange',prevent,{passive:false});
canvas.addEventListener('pointerleave',()=>{if(game&&!drag)game.hover=null;});
canvas.addEventListener('contextmenu',ev=>{ev.preventDefault();cancelDrag();if(game)cancelTool(game);});
window.addEventListener('blur',cancelDrag);
document.addEventListener('keydown',ev=>{
 if((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==='s'){
  ev.preventDefault();if(game)writeSave('slot1');else openSave();return;
 }
 if(ev.key==='Escape'&&!temporaryPanel.hidden){closeTemporaryPanel();temporaryButton.focus();return;}
 if(ev.key==='Escape'&&!specialPanel.hidden){closeSpecialPanel();return;}
 if(ev.key==='Escape'&&deckOverlay.classList.contains('is-visible')){closeDeck();menu();return;}
 if(ev.key==='Escape'&&guide.classList.contains('is-visible')){closeGuide();return;}
 if(ev.key==='Escape'&&saveOverlay.classList.contains('is-visible')){closeSave();return;}
 if(!game||scene!=='playing'||saveOverlay.classList.contains('is-visible')||guide.classList.contains('is-visible')||deckOverlay.classList.contains('is-visible'))return;
 if(ev.key.toLowerCase()==='c'&&playable()){cancelDrag();const next=getPlant(cycleSpecialSeed(game));notify('特殊卡槽：'+next.name+' · '+costFor(next.id)*2+' 阳光');}
 if(ev.key.toLowerCase()==='x'){cancelDrag();setTool(game,'shovel');}
 if(ev.key.toLowerCase()==='g'){cancelDrag();setTool(game,'glove');}
 if(ev.key.toLowerCase()==='v'){cancelDrag();switchGloveMode(game);}
 if(ev.key==='Escape'){cancelDrag();cancelTool(game);}
 if(ev.code==='Space'){ev.preventDefault();cancelDrag();game.paused=!game.paused;}

});
function autosave(){
 if(!game||game.sandbox||scene!=='playing'||game.phase!=='playing')return;
 try{if(game.mode==='adventure'){saveAdventure(game);notify('冒险战场自动存档已更新');}else if(game.mode==='travel'){saveTravel(game);notify('旅行战场自动存档已更新');}else{saveGame(game,'auto');notify('自动存档已更新 · 第 '+game.wave+' 波');}}catch(e){notify('自动存档失败：'+e.message);}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){cancelDrag();autosave();}});
window.addEventListener('pagehide',autosave);
let lastPaint=-Infinity,lastPaintScene='',lastPaintWidth=0;
function frame(now){
 const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
 if(game&&scene==='playing'){
  // Speed is implemented as fixed-step sub-ticks so fast-forward never skips collision windows.
  for(let i=0;i<SPEED_STEPS[speedIndex];i++)tick(game,dt);
  if(!game.paused){
   autosaveElapsed+=dt;if(autosaveElapsed>=15){autosaveElapsed=0;autosave();}
  }
  if(game.phase==='lost'||game.phase==='won')endScreen();
 }
 if(game&&scene==='playing'){syncSpecialAim();refreshMysterySlot();if(!statsPanel.hidden&&now-statsRefresh>=500){statsRefresh=now;renderStats();}}
 if(!temporaryPanel.hidden)refreshTemporaryPanel();
 if(!specialPanel.hidden)updateSpecialPanel();
 refreshDrag();
 // Menus/results do not need 60 redraws per second; preserve full-rate active battle and drag preview.
 if(scene==='playing'||scene!==lastPaintScene||canvas.width!==lastPaintWidth||now-lastPaint>=250){
  const r83Aim=game&&(fusionArmed?r83Targets(game,fusionArmed,{fusionCard:true}):specialArmed&&specialSeedId(game.specialSeed)==='fusion-potato'?r83Targets(game,'fusion-potato',{special:true}):drag?.kind==='seed'&&drag.id==='fusion-potato'?r83Targets(game,drag.id,drag.options):[]);
  drawScene(ctx,game,{SEEDS,RECIPES,BOARD:boardFor(game),ENDLESS,ZOMBIE_IDS,getPlant,recipeFor,r83Aim});lastPaint=now;lastPaintScene=scene;lastPaintWidth=canvas.width;
 }
 requestAnimationFrame(frame);
}
landscapeLayout=installLandscapeLayout(window,document,$('appShell'),$('landscapeToggle'),()=>{cancelDrag();configureResolution();},$('battleStage'));
menu();
if(new URLSearchParams(window.location?.search||'').get('saves')==='1')openSave();
requestAnimationFrame(frame);

