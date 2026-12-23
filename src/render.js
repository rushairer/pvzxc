import {drawMagneticSeriesPlant,isMagneticSeriesArt,drawMagneticFields} from './r2-114-magnetic-art.js';
import {drawRecentPlant,isRecentArt} from './r2-113-recent-art.js';
import {drawR2_116Plant,isR2_116Art} from './r2-116-art.js';
import {isShadowFamilyArt,drawShadowFamilyPlant,drawShadowFamilyRound,drawShadowFamilyAura,drawShadowFamilyEffects,drawShadowFamilySummons,drawShadowFamilyCooldownBars} from './r2-119-shadow-art.js?v=r119b';
import {drawR25Plant} from './r2-25-basic-plant-art.js';
import {tempSeedId,tempAtPoint,LOAN_DOOM} from './r2-20-temporary.js';
import {temporaryLabel,drawTemporary,drawTempMelons} from './r2-20-temporary-art.js';
import {isWindSun} from './r2-6-wind-sun.js';
import {drawWindSun,drawWindPetal} from './r2-6-wind-art.js';
import {isR2_5SquashArt,drawR2_5SquashPlant} from './r2-5-squash-art.js';
import {isR2_3Art,drawR2_3Plant,drawR2_3Round} from './r2-3-art.js?v=r39';
import {isR94Art,drawR94Plant} from './r94-reward-art.js';
import {isR2_67Art,drawR2_67Plant} from './r2-67-premium-art.js';
import {isR2_68Art,drawR2_68Plant,drawR2_68Round} from './r2-68-pea-art.js';
import {drawDageRound} from './r2-73-dage-art.js';
import {isR110Art,drawR110Plant,drawR110Round} from './r2-110-sniper-art.js';
import {drawFivepeater} from './r95-fivepeater-art.js';
import {isR96Art,drawR96Plant} from './r96-plant-art.js';
import {drawR104Plant} from './r104-fivepeater-art.js';
import {drawR105Plant,drawR105Spore,isR105Art} from './r105-mystery-art.js';
import {drawR106Plant,isR106Art,drawR106Fumes} from './r106-art.js';
import {zombieHealthLayers,plantCoverMax} from './r106-health.js';
import {drawR107Machine} from './r107-machine-art.js';
import {drawR108Leader} from './r108-leader-art.js';
import {drawR2_1Zombie} from './r2-1-zombie-art.js';
import {drawR2_2Plant,isR2_2Art} from './r2-2-classic-art.js';
import {drawR93HostileRound} from './r93-hostile-art.js';
import {drawR83Feedback} from './r83-feedback.js';
import {isR84Art,drawR84Plant,drawR84Round,drawR84Aura} from './r84-art.js';
import {isR86FusionArt,drawR86FusionPlant} from './r86-art.js';
import {costFor,getPlant,temporaryQuote} from './model.js';
import {drawR55Plant,drawR55Round} from './r55-art.js?v=r55';
import {isR55Art} from './r55-subtypes.js';
import {drawPvz2Plant,drawPvz2Round,drawPvz2Effects,drawPvz2Aura,drawPvz2ZombieStatus} from './r53-art.js?v=r56';
import {drawFullLineCannon} from './r53-art.js';
import {isPvz2,shadowPowered} from './r53-plants.js?v=r55';
import {drawR52Plant,isR52Art,drawR52Round} from './r52-art.js';
import {travelDisplay} from './r52-data.js';
import {drawR51Plant,isR51Art,drawR51Round,drawR51Drone} from './r51-art.js';
import {HUD_BOTTOM,battleZombieLayout,rowZombieLayers,fitCardName} from './battle-layer.js';
import {drawR48Plant,isR48Art} from './r48-art.js';
import {drawR47Plant,isR47Art,drawR47Round} from './r47-art.js';
import {drawR46Plant,isR46Art,drawR46Round} from './r46-art.js';
import {drawR45Plant,isR45Art,drawR45Round} from './r45-art.js';
import {drawR44Plant,isR44Art,drawR44Round} from './r44-art.js';
import {drawR43Plant,isR43Art,drawR43Round,drawR43GarlicShell} from './r43-art.js';
import {drawR42Plant,isR42Art} from './r42-art.js';
import {drawR41Plant,isR41Art,drawR41Round} from './r41-art.js';
import {drawR40Plant,isR40Art,drawR40Round} from './r40-art.js?v=r57';
import {drawR39Plant,isR39Art,drawR39Round} from './r39-art.js';
import {drawR38Zombie,R38_ZOMBIE_HEIGHT,drawR38Plant,isR38Art,drawR38Round} from './r38-art.js';
import {drawLeader,LEADER_ZOMBIES} from './leader-r33.js';
import {ADVENTURE_ONE,getAdventureLevel,adventureGloveAvailable,tutorialHint,battleLevel,adventureFertilizerAvailable,travelTraits,temporaryReplant} from './levels.js';
import {DECK_LAYOUT,seedAtPoint,SPECIAL_SLOT,specialSeedId,specialSeedAtPoint} from './deck.js';
import {drawThirdWavePlant,drawPumpkinCover} from './art3.js';
import {drawClassicPlant} from './classic-art.js';
import {drawReferenceFusion,drawArticulatedBase,REFERENCE_FUSION_IDS} from './reference-fusion-art.js';
import {renderZombieAccessories} from './zombie-art.js';
import {drawR17Zombie,isR17Zombie,R17_ZOMBIE_HEIGHT} from './zombie-art-r17.js';
import {drawR18Zombie,isR18Zombie,R18_ZOMBIE_HEIGHT} from './zombie-art-r18.js';
import {finishPlantArt,plantContactShadow,paintZombieSurface,paintWorldAtmosphere} from './painterly.js';
import {drawZombieSprite} from './sprite-atlas.js';
import {drawPlantSprite,PLANT_ATLAS_IDS,isPlantAtlasReady,drawStarterPlant,STARTER_ART_IDS} from './plant-sprites.js';
import {isBwikiPortrait,drawBwikiPortrait} from './bwiki-portraits.js';
import {gardenBackground} from './garden-art.js';
import {fogVisible,magneticShell} from './r26-fields.js';
import {drawFusionPlantSprite} from './fusion-sprites.js';
import {drawDoomGatling,drawDoomShell} from './doom-art.js';
import {drawR13Plant,isR13Art,isR13DensePlant} from './plant-art-r13.js';
import {drawR14Plant,isR14Art} from './plant-art-r14.js';
import {isR31Art} from './travel-r31.js';
import {drawR31Plant,drawR31Effects} from './travel-r31-art.js';
import {drawR37Plant,isR37Art,drawR37Round} from './travel-r37-art.js';
import {drawR36Plant,isR36Art,drawR36Shell,drawR36Drone,drawR36Round} from './travel-r36-art.js';
import {drawR35Plant,drawR35Round,drawR35Effects} from './travel-r35-art.js';
import {drawR29Plant,isR29Art} from './travel-r29-art.js';
import {specialPot} from './travel-r29.js';
import {drawR27Plant,isR27Art,drawR79Round} from './plant-art-r27.js';
import {drawR19Plant,isR19Art,r19ShotPosition,drawR20Plant,isR20Art} from './plant-art-r19.js';
import {drawR15Plant,drawR15Payload,r15PayloadPosition,isR15Art} from './plant-art-r15.js';
import {drawFusionV8Sprite} from './fusion-sprites8.js';
import {drawFusionV9Sprite} from './fusion-sprites9.js';
import {drawFusionV10Sprite} from './fusion-sprites10.js';
import {plantPose,zombiePose,plantRootPose,zombieLimbPose} from './animation.js';
import {drawR257Legacy} from './r2-57-legacy-art.js';
const prefersReducedMotion=typeof window!=='undefined'&&
 typeof window.matchMedia==='function'&&
 window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU=Math.PI*2;
function box(c,x,y,w,h,r=10,fill='#ffffff',stroke=null,lineWidth=1){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=lineWidth;c.stroke();}
}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
function oval(c,x,y,rx,ry,color,rotation=0){c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,TAU);c.fillStyle=color;c.fill();}
function circle(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill();}
function line(c,pts,color,width=2){
 c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function text(c,t,x,y,size=18,color='#f8eccb',weight='700',align='left'){
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.font=weight+' '+size+'px system-ui,"Microsoft YaHei",sans-serif';c.fillText(t,x,y);
}
function leaf(c,x,y,a,scale=1){
 c.save();c.translate(x,y);c.rotate(a);oval(c,15*scale,0,19*scale,9*scale,'#3e852b');
 oval(c,15*scale,-2*scale,12*scale,5*scale,'#7ab54a');c.restore();
}
function eyes(c,y,wide=1){
 oval(c,-11,y,6*wide,8,'#f6f1d7');oval(c,10,y,6*wide,8,'#f6f1d7');
 circle(c,-9,y,3,'#243627');circle(c,11,y,3,'#243627');
}
function peaHead(c,element,t){
 const cold=element==='ice',fire=element==='fire',potato=element==='potato';
 const base=cold?'#79c9d2':fire?'#dcb058':potato?'#c89a5d':'#82bd46';
 const dark=cold?'#3a9aaa':fire?'#c87b33':potato?'#996b40':'#4e8d32';
 oval(c,-9,-50+t,29,28,dark);
 oval(c,-13,-57+t,25,25,base);
 oval(c,19,-51+t,26,18,base);
 oval(c,36,-49+t,16,13,dark);
 oval(c,42,-51+t,10,8,base);
 circle(c,-16,-65+t,4.5,'#2e442b');
 circle(c,-14,-67+t,1.4,'#faffda');
 if(cold)for(let i=0;i<3;i++)line(c,[[-24+i*17,-80+t],[-20+i*17,-93+t],[-13+i*17,-82+t]],'#c6f7ff',4);
 if(fire)for(let i=0;i<3;i++)oval(c,-20+i*18,-89+t,6,12,i%2?'#ffea6d':'#f0783b');
}
function sunflower(c,x,y,small=false,bright=false){
 c.save();c.translate(x,y);const r=small?16:27;
 for(let k=0;k<11;k++){const a=k*TAU/11;oval(c,Math.cos(a)*r,Math.sin(a)*r,small?7:10,small?12:17,bright?'#f4d05b':'#e8ae45',a);}
 circle(c,0,0,r*.93,bright?'#ffdf73':'#e5a344');circle(c,0,0,r*.7,'#d89539');
 circle(c,-r*.3,-r*.12,2.8,'#5a3c25');circle(c,r*.32,-r*.12,2.8,'#5a3c25');
 line(c,[[-r*.24,r*.28],[0,r*.43],[r*.24,r*.28]],'#754d25',2);
 c.restore();
}
function nut(c,y,giant=false){
 c.save();c.translate(0,y);
 oval(c,0,-35,giant?42:35,giant?52:44,'#b78956');
 oval(c,-15,-52,13,8,'#d4a870');oval(c,20,-22,9,12,'#a97843');
 eyes(c,-43);
 line(c,[[-7,-24],[2,-28],[10,-23]],'#5e492f',3);
 c.restore();
}
function potato(c,t,ready){
 oval(c,0,-23+t,31,24,'#b99153');oval(c,7,-28+t,15,17,'#d5ae70');
 circle(c,-11,-30+t,3,'#4e3b29');circle(c,8,-30+t,3,'#4e3b29');
 oval(c,-15,-15+t,4,3,'#977045');oval(c,12,-11+t,4,3,'#977045');
 if(ready){for(let i=0;i<6;i++){const a=i*TAU/6;line(c,[[Math.cos(a)*33,-25+t+Math.sin(a)*24],[Math.cos(a)*42,-25+t+Math.sin(a)*34]],'#ffd66b',4);}}
}
function chomper(c,t){
 oval(c,-4,-56+t,38,35,'#6e4b96');oval(c,3,-44+t,34,23,'#714da5');
 oval(c,-7,-76+t,31,18,'#915fba');
 for(let i=0;i<5;i++){
  const xx=-34+i*15;
  line(c,[[xx,-62+t],[xx+6,-50+t]],'#fff1c7',5);
 }
 oval(c,20,-56+t,9,7,'#eb64a1');
 circle(c,-13,-87+t,6,'#fff6d8');circle(c,-11,-87+t,3,'#222c29');
}
function cherry(c,t){
 line(c,[[-15,-55+t],[-2,-78+t],[18,-58+t]],'#4d8637',5);
 circle(c,-17,-44+t,22,'#e95745');circle(c,17,-39+t,22,'#ba2a38');
 circle(c,-24,-51+t,6,'#ffac86');circle(c,10,-47+t,5,'#f97e75');
 circle(c,-19,-41+t,3,'#3b3029');circle(c,13,-38+t,3,'#3b3029');
}
function gradientOval(c,x,y,rx,ry,base,shine){
 c.save();
 const g=c.createRadialGradient(x-rx*.35,y-ry*.44,3,x,y,Math.max(rx,ry)*1.5);
 g.addColorStop(0,shine);g.addColorStop(.62,base);g.addColorStop(1,'#243b21');
 oval(c,x,y,rx,ry,g);c.restore();
}
function mushroom(c,icon,bob,age=20){
 const puff=icon.includes('puff')||icon.includes('shroom')||icon==='sun-shroom';
 const frozen=icon.includes('ice')||icon==='ice-shroom';
 const base=frozen?'#addbec':puff?'#aa9cd5':'#aa7bd0';
 const shade=frozen?'#65a7c9':puff?'#7668ae':'#755298';
 line(c,[[0,1],[0,-31+bob]],'#d7d3ad',puff?13:18);
 gradientOval(c,0,-43+bob,puff?28:39,puff?22:30,shade,base);
 oval(c,-10,-51+bob,puff?11:17,puff?7:10,'#ffffff65');
 oval(c,12,-44+bob,6,4,'#e9e1fc77');
 eyes(c,-21+bob,puff?.7:.9);
 if(icon.includes('ice'))for(let k=-1;k<=1;k++)line(c,[[k*16,-64+bob],[k*16+4,-82+bob]],'#d5fbff',4);
 if(icon.includes('sun'))sunflower(c,20,-60+bob,true,true);
 if(icon.includes('nut')||icon.includes('wall'))oval(c,-15,-26+bob,21,21,'#b78d57');
}
function pepper(c,bob){
 line(c,[[3,-78+bob],[11,-90+bob],[22,-88+bob]],'#3b8135',7);
 c.save();c.translate(0,-45+bob);c.rotate(-.17);
 gradientOval(c,0,0,24,43,'#d23d28','#ffb052');
 oval(c,-8,-15,5,12,'#ffc77b66');
 eyes(c,-9);line(c,[[-8,8],[0,12],[8,7]],'#793a26',3);
 c.restore();
 for(let i=0;i<3;i++)oval(c,22+i*5,-66-i*11+bob,4,7,'#f8b54b');
}
function squash(c,bob){
 gradientOval(c,0,-42+bob,37,39,'#75b349','#c7e17e');
 gradientOval(c,-22,-68+bob,18,21,'#75b349','#b9d977');
 oval(c,13,-72+bob,9,10,'#48843d');
 line(c,[[0,-77+bob],[5,-94+bob]],'#447a32',7);
 eyes(c,-49+bob);line(c,[[-12,-37+bob],[0,-35+bob],[12,-38+bob]],'#547e39',3);
}
function cabbage(c,bob,melon=false){
 line(c,[[-12,0],[-6,-44+bob]],'#4a8235',10);
 leaf(c,-14,-17,-2.4);
 gradientOval(c,0,-56+bob,melon?37:31,melon?35:28,melon?'#4a982c':'#6ab747',melon?'#b9ed6e':'#d2f08b');
 for(let i=-2;i<=2;i++){
  const dx=i*11;
  line(c,[[dx,-71+bob],[dx*1.2,-57+bob],[dx,-41+bob]],melon?'#43793266':'#5b983866',2.5);
 }
 eyes(c,-53+bob,.8);
 if(melon){for(let i=-1;i<=1;i++)circle(c,i*12,-79+bob,3,'#f8e8a0');}
}
function spikes(c,glow=false){
 for(let i=0;i<6;i++){
  const x=-36+i*14;
  c.beginPath();c.moveTo(x-8,-1);c.lineTo(x+1,-25-(i%2)*7);c.lineTo(x+10,-1);c.closePath();
  c.fillStyle=glow?'#d0c75a':'#9aa16c';c.fill();
  line(c,[[x+1,-20],[x+4,-8]],'#ffffff66',2);
 }
 if(glow)sunflower(c,0,-27,true,true);
}
function torch(c,bob,icy=false){
 oval(c,0,-38+bob,27,45,'#a47147');
 for(let i=-1;i<=1;i++)line(c,[[i*13,-65+bob],[i*10,-13+bob]],'#76462d',4);
 eyes(c,-41+bob);
 const g=c.createRadialGradient(0,-96+bob,2,0,-81+bob,45);
 g.addColorStop(0,'#fff3a0');g.addColorStop(.4,icy?'#bcf6ff':'#ffca57');g.addColorStop(1,'#ed6d3200');
 circle(c,0,-77+bob,44,g);
 for(let k=0;k<4;k++){
  const xx=(k-1.5)*12;
  oval(c,xx,-84+bob-(k%2)*12,9,23,icy?'#a9e7ff':'#ef812e');
 }
 oval(c,0,-78+bob,13,20,'#ffe2a2');
}
function highlightPlant(c,icon,bob){
 if(icon.includes('ice')){
  circle(c,22,-88+bob,13,'#b0eeff66');
  for(let i=0;i<4;i++){const a=i*TAU/4;line(c,[[22+Math.cos(a)*12,-88+bob+Math.sin(a)*12],[22+Math.cos(a)*20,-88+bob+Math.sin(a)*20]],'#daffff99',3);}
 }
 if(icon.includes('blaze')||icon.includes('fire')||icon.includes('torch')){
  oval(c,22,-89+bob,8,14,'#ffb34a');
  oval(c,23,-92+bob,4,8,'#ffe59c');
 }
}

export function drawCornPayload(c,kind){
 if(!['corn-kernel','butter','corn-cob','butter-cob','corn-roll','butter-roll'].includes(kind))return false;
 c.save();
 if(kind==='corn-roll'||kind==='butter-roll'){
  // A compact wrapped payload, not a generic glowing sphere.
  c.rotate(-.25);
  c.beginPath();c.moveTo(-14,-9);c.quadraticCurveTo(-2,-15,11,-9);c.quadraticCurveTo(19,1,10,10);c.quadraticCurveTo(-3,16,-14,9);c.closePath();
  c.fillStyle=kind==='butter-roll'?'#e9cb65':'#e8b93a';c.fill();c.strokeStyle='#8b702b';c.lineWidth=1.6;c.stroke();
  for(let i=-1;i<=1;i++)oval(c,i*6,-4,3.5,4.5,kind==='butter-roll'?'#fff0a3':'#ffdf6c',.2);
  c.beginPath();c.moveTo(-14,-9);c.quadraticCurveTo(-10,6,1,10);c.quadraticCurveTo(-12,15,-17,5);c.closePath();c.fillStyle='#70a33d';c.fill();c.strokeStyle='#426b2a';c.stroke();
  c.beginPath();c.moveTo(11,-9);c.quadraticCurveTo(9,5,1,10);c.quadraticCurveTo(16,13,18,1);c.closePath();c.fillStyle='#91bd4d';c.fill();c.stroke();
  if(kind==='butter-roll'){c.save();c.translate(1,-8);c.scale(.65,.5);drawCornPayload(c,'butter');c.restore();}
 }else if(kind==='butter'){
  c.beginPath();c.moveTo(-14,-6);c.lineTo(5,-12);c.lineTo(15,-5);c.lineTo(15,5);c.lineTo(-3,12);c.lineTo(-14,5);c.closePath();
  c.fillStyle='#e3b849';c.fill();c.strokeStyle='#946c28';c.lineWidth=1.5;c.stroke();
  c.beginPath();c.moveTo(-14,-6);c.lineTo(5,-12);c.lineTo(15,-5);c.lineTo(-3,1);c.closePath();c.fillStyle='#fff0a3';c.fill();c.stroke();
  c.beginPath();c.moveTo(-3,1);c.lineTo(-3,12);c.stroke();
 }else if(kind==='corn-kernel'){
  c.beginPath();c.moveTo(-7,-7);c.quadraticCurveTo(-10,-14,1,-13);c.quadraticCurveTo(12,-11,8,-2);c.quadraticCurveTo(4,8,0,11);c.quadraticCurveTo(-6,6,-7,-7);c.closePath();
  c.fillStyle='#f5bd36';c.fill();c.strokeStyle='#9d6f1d';c.lineWidth=1.4;c.stroke();
  oval(c,-2,-7,4,5,'#ffe99a',-.35);
 }else{
  c.rotate(-.4);
  oval(c,0,0,21,11,'#9d7527');
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){
   const x=-15+i*5,y=-6+j*6;
   if(Math.abs(x)>12&&j===2)continue;
   box(c,x-2.5,y-2.6,5.4,5.8,2.1,(i+j)%3===0?'#ffdf69':'#f4bc35','#b3822c',.7);
  }
  if(kind==='butter-cob'){
   c.save();c.translate(1,-7);c.scale(.78,.65);drawCornPayload(c,'butter');c.restore();
  }
 }
 c.restore();return true;
}
function getPlantForArt(p){return p.spec||p;}
import {puffCount,puffMembers,singlePuff,puffOffsets,puffBodyScale,isDensePuff} from './r87-dense.js';
import {drawMysteryPlant,drawMysteryRound,drawTripleSun} from './r88-art.js';
import {isFullLineArt,drawFullLinePlant,drawFullLineRound} from './r2-11-full-line-art.js';
import {isMysteryPlant} from './r88-mystery.js';
import {drawDoomKelp,DOOM_KELP} from './r2-14-kelp-art.js';
import {drawSpicyKelp,SPICY_KELP} from './r2-15-kelp-art.js';
import {drawSquashKelp,SQUASH_KELP} from './r2-16-kelp-art.js';
import {isR2_17MelonArt,drawR2_17Melon} from './r2-17-melon-art.js';
import {isR2_18GarlicArt,drawR2_18Garlic} from './r2-18-garlic-art.js';
import {isR2_19PuffArt,drawR2_19Puff} from './r2-19-puff-art.js';
import {isR2_30SplitPea,drawR2_30SplitPea} from './r2-30-splitpea-art.js';
import {drawFoldbackShooter} from './r2-31-foldback-art.js';
import {COLONY,colonyPopulation,COLONY_MAX} from './r2-51-colony.js';
import {plainColonyRound} from './r2-52-colony-perf.js';
import {drawR2_42Plant,drawR2_42Round,R2_42_IDS,drawUltimateDartWave} from './r2-42-art.js';
export function paintPlant(c,p,x,y,scale=1,time=0){
 // The dense dispatcher calls this per individual. Never bend the whole group.
 // These two HD rigs already articulate their own stems/caps and have
 // an exact-pixel direct-render invariant; do not double-transform them.
 if(p.id==='puff'||p.id==='puff-squash'||typeof c.transform!=='function'||(isDensePuff(p.id)&&puffCount(p)>1))return paintPlantBody(c,p,x,y,scale,time);
 const q=plantRootPose(p,time,prefersReducedMotion,x);
 if(q.shear===0&&q.stretch===1)return paintPlantBody(c,p,x,y,scale,time);
 c.save();c.translate(x,y);c.transform(1,0,q.shear,q.stretch,0,0);
 try{return paintPlantBody(c,p,0,0,scale,time);}finally{c.restore();}
}
function paintPlantBody(c,p,x,y,scale=1,time=0){
 if(isShadowFamilyArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawShadowFamilyPlant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isMagneticSeriesArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawMagneticSeriesPlant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_116Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_116Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isRecentArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawRecentPlant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(R2_42_IDS.includes(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_42Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id?.startsWith('temp-')){drawTemporary(c,p,x,y,scale,prefersReducedMotion?0:time);return;}
 if(isR2_67Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_67Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR110Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR110Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_68Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_68Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id==='full-line-cannon'){c.save();c.translate(x,y);c.scale(scale,scale);drawFullLineCannon(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_30SplitPea(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_30SplitPea(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id==='foldback-shooter'){c.save();c.translate(x,y);c.scale(scale,scale);drawFoldbackShooter(c,p,time,prefersReducedMotion);c.restore();return;}
 // Render every dense puff body independently; denseCount is not the projectile stack count.
 if(isDensePuff(p.id)&&puffCount(p)>1){
  const offsets=puffOffsets(puffCount(p)),unit=scale*puffBodyScale(p.id);
  puffMembers(p).forEach((m,i)=>{
   const [dx,dy]=offsets[i];
   paintPlant(c,{...p,...m,stacks:1,denseCount:1,denseExtras:[]},x+dx*scale,y+dy*scale,unit,time);
  });
  return;
 }
 if(isR2_19PuffArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_19Puff(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_18GarlicArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_18Garlic(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_17MelonArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_17Melon(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id===SQUASH_KELP){c.save();c.translate(x,y);c.scale(scale,scale);drawSquashKelp(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id===SPICY_KELP){c.save();c.translate(x,y);c.scale(scale,scale);drawSpicyKelp(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id===DOOM_KELP){c.save();c.translate(x,y);c.scale(scale,scale);drawDoomKelp(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isFullLineArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawFullLinePlant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isWindSun(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawWindSun(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_5SquashArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_5SquashPlant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_3Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_3Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 const icon=p.icon||'pea';
 if(isR96Art(p.id)||p.id==='fivepeater'){c.save();c.translate(x,y);c.scale(scale,scale);const handled=drawR104Plant(c,p,time,prefersReducedMotion);c.restore();if(handled)return;}
 if(isR96Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR96Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id==='fivepeater'){c.save();c.translate(x,y);c.scale(scale,scale);drawFivepeater(c,p,time,prefersReducedMotion);c.restore();return;}
 if(p.id==='triple-sun'){c.save();c.translate(x,y);c.scale(scale,scale);drawTripleSun(c,p,time,prefersReducedMotion);if(p.sleeping){text(c,'Z',29,-92,20,'#dcf5ff','900','center');text(c,'z',43,-113,14,'#dcf5ff','900','center');}c.restore();return;}
 if(isR105Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR105Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isMysteryPlant(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawMysteryPlant(c,p,time,prefersReducedMotion);c.restore();return;}

 if(isR106Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR106Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 if(isR2_2Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_2Plant(c,p,time,prefersReducedMotion);c.restore();return;}
 c.save();
 const pose=plantPose(p,time,prefersReducedMotion);
 const attack=pose.attack,hurt=pose.hurt,articulatedBase=p.id==='small-spore-shroom'||p.id==='wind-dart-shooter'||isR86FusionArt(p.id)||isR84Art(p.id)||isR55Art(p.id)||isPvz2(p.id)||isR52Art(p.id)||isR51Art(p.id)||isR48Art(p.id)||isR47Art(p.id)||isR46Art(p.id)||isR45Art(p.id)||isR44Art(p.id)||isR43Art(p.id)||isR42Art(p.id)||isR41Art(p.id)||isR40Art(p.id)||isR39Art(p.id)||isR38Art(p.id)||isR37Art(p.id)||isR36Art(p.id)||isR31Art(p.id)||isR29Art(p.id)||isR27Art(p.id)||isR20Art(p.id)||isR19Art(p.id)||STARTER_ART_IDS.includes(p.id)||PLANT_ATLAS_IDS.includes(p.id)||isR15Art(p.id)||isR14Art(p.id)||isR13Art(p.id)||['pea','sun','pea-nut','cherry-nut','pea-chomper','solar-nut','cherry-shooter','pea-mine','potato-nut','doom-gatling'].includes(p.id);
 c.translate(x+(articulatedBase?0:pose.x),y+(articulatedBase?0:pose.y));
 c.rotate(articulatedBase?0:pose.angle);
 c.scale(scale*(articulatedBase?1:pose.scaleX),scale*(articulatedBase?1:pose.scaleY));
 const bob=Math.sin(time*2.4+x*.025)*2;
 oval(c,0,5,35,11,'#385c29bb');
 const low=p.low||icon.includes('spike')||icon==='puff'||icon==='potato';
 const isNut=icon.includes('wall')||icon.includes('nut');
 const isSun=icon==='sun'||icon==='twin'||icon==='pea-sun'||icon==='sun-cherry'||icon==='sun-wall'||icon==='sun-potato'||icon==='sun-chomper';
 const isChomper=icon.includes('chomper');
 const isCherry=icon.includes('cherry')&&!isChomper;
 let raster=false;
 const dedicated=drawR86FusionPlant(c,p,time,prefersReducedMotion)||drawR84Plant(c,p,time,prefersReducedMotion)||drawPvz2Plant(c,p,time,prefersReducedMotion)||drawR52Plant(c,p,time,prefersReducedMotion)||drawR51Plant(c,p,time,prefersReducedMotion)||drawR48Plant(c,p,time,prefersReducedMotion)||drawR47Plant(c,p,time,prefersReducedMotion)||drawR46Plant(c,p,time,prefersReducedMotion)||drawR45Plant(c,p,time,prefersReducedMotion)||drawR44Plant(c,p,time,prefersReducedMotion)||drawR43Plant(c,p,time,prefersReducedMotion)||drawR42Plant(c,p,time,prefersReducedMotion)||drawR41Plant(c,p,time,prefersReducedMotion)||drawR40Plant(c,p,time,prefersReducedMotion)||drawR39Plant(c,p,time,prefersReducedMotion)||drawR38Plant(c,p,time,prefersReducedMotion)||drawR37Plant(c,p,time,prefersReducedMotion)||drawR36Plant(c,p,time,prefersReducedMotion)||drawR31Plant(c,p,time,prefersReducedMotion)||drawR35Plant(c,p,time,prefersReducedMotion)||drawR29Plant(c,p,time,prefersReducedMotion)||drawR27Plant(c,p,time,prefersReducedMotion)||drawR20Plant(c,p,time,prefersReducedMotion)||drawR19Plant(c,p,time,prefersReducedMotion)||drawStarterPlant(c,p,time,prefersReducedMotion)||drawDoomGatling(c,p,time,prefersReducedMotion)||drawR15Plant(c,p,time,prefersReducedMotion)||drawR14Plant(c,p,time,prefersReducedMotion)||drawReferenceFusion(c,p,time)||drawR13Plant(c,p,time,prefersReducedMotion)||drawR55Plant(c,p,time,prefersReducedMotion)||drawFusionV10Sprite(c,p,time)||drawFusionV9Sprite(c,p,time)||drawFusionV8Sprite(c,p,time)||drawFusionPlantSprite(c,p,time)||(articulatedBase&&(drawPlantSprite(c,p,time,prefersReducedMotion)||drawArticulatedBase(c,p,time,prefersReducedMotion)))||drawR94Plant(c,p,time,prefersReducedMotion);
 if(dedicated){
  // A named high-tier fusion uses its own transparent illustration.
 }else if(!isPvz2(p.id)&&drawR25Plant(c,p,time)){
  // R2-25 dedicated first-generation vector artwork for selected legacy plants.
 }else if(PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite(c,p,time,prefersReducedMotion))){
  // Fusion-style original atlas replaces only generic legacy silhouettes; dedicated HD art above remains untouched.
 }else if(isBwikiPortrait(p.id)&&(raster=drawBwikiPortrait(c,p,time,prefersReducedMotion))){
  // Original BWIKI portrait replaces only the lowest generic fallback; dedicated HD art above still wins.
 }else if(!isPvz2(p.id)&&drawR257Legacy(c,p,time,prefersReducedMotion)){
  // Only upgrade the low-detail fallback; every dedicated or loaded HD tile above wins.
 }else if(!isPvz2(p.id)&&(drawClassicPlant(c,p.id,bob,p.age||time)||drawClassicPlant(c,icon,bob,p.age||time))){
  // Procedural classic art remains a fallback when no matching original atlas tile exists.
 }else if(drawThirdWavePlant(c,icon,bob,p.age||time)){
  // Third-wave plants have individual procedural high-resolution artwork.
 }else if(icon.includes('spike')||icon==='spikeweed'){
  spikes(c,icon.includes('solar'));
 }else if(icon.includes('puff')||icon==='fume'||icon==='ice-shroom'||icon==='sun-shroom'||icon.includes('shroom')){
  mushroom(c,icon,bob,p.age);
 }else if(icon==='jalapeno'||icon==='solar-jalapeno'){
  pepper(c,bob);if(icon==='solar-jalapeno')sunflower(c,-17,-91+bob,true,true);
 }else if(icon.includes('squash')){
  squash(c,bob);if(icon.includes('solar'))sunflower(c,24,-81+bob,true,true);
 }else if(icon.includes('torch')){
  torch(c,bob);
 }else if(icon.includes('cabbage')||icon==='melon'){
  cabbage(c,bob,icon==='melon');
 }else if(icon==='threepeater'||icon.includes('three')){
  line(c,[[0,3],[3,-48+bob]],'#3e852e',9);
  leaf(c,-20,-18,-2.4);leaf(c,12,-20,-.7);
  for(let k=-1;k<=1;k++){
   c.save();c.translate(k*4,k*24);c.scale(.76,.76);
   peaHead(c,icon.includes('ice')?'ice':icon.includes('charred')?'fire':'pea',bob);
   c.restore();
  }
 }else if(icon==='potato'||icon==='sun-potato'||icon==='cherry-potato'||icon==='pea-potato'||icon==='potato-chomper'){
  potato(c,bob,p.age>15);
 }else if(isNut){
  nut(c,bob,icon==='giant-wall');
 }else{
  line(c,[[0,4],[1,-23],[3,-52+bob]],'#31742e',9);
  leaf(c,-19,-10,-2.65);leaf(c,11,-17,-.5);
  if(icon==='sun'||icon==='twin'){
   const xs=icon==='twin'?[-19,20]:[0];
   xs.forEach(v=>sunflower(c,v,-61+bob,icon==='twin'));
  }else if(isChomper){
   chomper(c,bob);
  }else if(isCherry&&icon==='cherry'){
   cherry(c,bob);
  }else{
   peaHead(c,icon.includes('ice')?'ice':icon.includes('blaze')||icon==='cherry-pea'||icon==='super-cherry'?'fire':'pea',bob);
  }
 }
 if(!dedicated&&!raster){
 if(icon==='sun-cherry'){circle(c,24,-80+bob,18,'#df4142');sunflower(c,-9,-68+bob,true);}
 else if(icon==='pea-sun'){sunflower(c,-27,-88+bob,true,true);}
 else if(icon==='sun-wall'){sunflower(c,0,-76+bob,true);}
 else if(icon==='sun-potato'){sunflower(c,0,-47+bob,true);}
 else if(icon==='sun-chomper'){sunflower(c,30,-79+bob,true);}
 else if(icon==='cherry-pea'||icon==='super-cherry'){circle(c,23,-88+bob,12,'#da4242');}
 else if(icon==='cherry-wall'){circle(c,0,-79+bob,12,'#d6463c');}
 else if(icon==='cherry-potato'){circle(c,19,-48+bob,11,'#d94036');}
 else if(icon==='pea-wall'){circle(c,24,-71+bob,14,'#7fbc44');}
 else if(icon==='pea-potato'){circle(c,0,-57+bob,11,'#70b549');}
 else if(icon==='pea-chomper'){circle(c,21,-83+bob,13,'#74bf48');}
 else if(icon==='cherry-chomper'){circle(c,24,-81+bob,10,'#e45d4a');}
 else if(icon==='potato-wall'){circle(c,24,-74+bob,10,'#ab7a48');}
 else if(icon==='wall-chomper'){circle(c,18,-78+bob,12,'#865baa');}
 else if(icon==='potato-chomper'){circle(c,-13,-65+bob,15,'#8a5ca4');}
 highlightPlant(c,icon,bob);
 }
 if(isDensePuff(p.id)&&puffCount(p)>1)text(c,'×'+puffCount(p),28,-16,22,'#fbf4b4','900','center');else if(p.stacks>1&&!isR13DensePlant(p.id)&&p.id!=='puff-pea'&&!['travel-iron-puff','travel-gatling-puff','travel-frost-gatling'].includes(p.id))text(c,'×'+p.stacks,28,-16,22,'#fbf4b4','900','center');
 if(p.sleeping){text(c,'Z',29,-92,20,'#dcf5ff','900','center');text(c,'z',43,-113,14,'#dcf5ff','900','center');}
 // Art completion status belongs in the catalog/documentation, never on the character.
 if(!raster&&!dedicated)finishPlantArt(c,{...p,...(getPlantForArt(p)||{})},time);
 if(hurt>0){
  c.save();c.globalCompositeOperation='screen';
  oval(c,0,-63,43,51,'rgba(255,137,108,'+Math.min(.46,hurt*1.7)+')');
  c.restore();
 }
 if(attack>0&&!dedicated&&!['melon-kernel','corn-taco','repeater','split-pea','gatling-pea'].includes(p.id)){
  c.save();c.globalCompositeOperation='screen';
  oval(c,31,-71,9+attack*15,11+attack*15,'rgba(255,245,168,'+Math.min(.45,attack*1.55)+')');
  c.restore();
 }
 c.restore();
}
export function paintZombie(c,z,t,topLimit=0,rowHeight=108){
 const pose=zombiePose(z,t,prefersReducedMotion);
 if(pose.opacity<=0)return;
 c.save();
 const articulated=!!LEADER_ZOMBIES[z.type]||isR17Zombie(z.type)||isR18Zombie(z.type);
 const flight=z.type==='imp'&&z.impFlight>0?1-z.impFlight/.65:0;
 const layout=battleZombieLayout(z,topLimit,rowHeight);
 c.translate(z.x+(articulated?0:pose.x),layout.y+(articulated?pose.death*7:pose.y)-Math.sin(Math.PI*flight)*85);
 if(flight>0){c.translate(0,-47);c.rotate(-flight*Math.PI*2);c.translate(0,47);}else c.rotate(articulated?-pose.death*.85:pose.angle);
 const fit=layout.scale;
 c.scale(fit*(articulated?1:pose.scaleX),fit*(articulated?1-pose.death*.20:pose.scaleY));
 c.globalAlpha*=pose.opacity;
 const hasIllustration=drawR2_1Zombie(c,z,prefersReducedMotion)||drawR108Leader(c,z,prefersReducedMotion)||drawR107Machine(c,z,prefersReducedMotion)||drawR38Zombie(c,z,prefersReducedMotion)||drawLeader(c,z,prefersReducedMotion)||drawR18Zombie(c,z,prefersReducedMotion)||drawR17Zombie(c,z,prefersReducedMotion)||drawZombieSprite(c,z,t,prefersReducedMotion);
 if(!hasIllustration){
 const limbs=zombieLimbPose(z,prefersReducedMotion),step=limbs.step*6;
 oval(c,0,7,32,9,'#30492aa3');
 line(c,[[-11,-31],[-12-step*.5,-16-limbs.liftLeft*3],[-14+step,-limbs.liftLeft*7]],'#464955',14);
 line(c,[[14,-31],[13+step*.5,-16-limbs.liftRight*3],[12-step,-limbs.liftRight*7]],'#464955',14);
 oval(c,-16+step,-limbs.liftLeft*7,14,7,'#2f3033');oval(c,17-step,1-limbs.liftRight*7,14,7,'#2f3033');
 box(c,-26,-99,54,69,9,'#574c43');
 line(c,[[-23,-83],[-29-limbs.arm*6,-69],[-39-limbs.arm*9-limbs.bite*9,-52-limbs.bite*7]],'#879883',12);
 line(c,[[23,-83],[31+limbs.arm*5,-76],[38+limbs.arm*9-limbs.bite*12,-66-limbs.bite*6]],'#8d9a85',12);
 if(z.type==='pea-zombie'){
  // Independent hollow pea head, facing the plants; not a pasted plant sprite.
  const recoil=z.biteFx>0?Math.min(1,z.biteFx/.24):0;
  c.save();c.translate(recoil*5,0);oval(c,4,-132,31,33,'#569c3c');oval(c,8,-141,24,23,'#8fc858');
  oval(c,-23,-126,19,18,'#74b94c');oval(c,-36,-126,9,18,'#316b32');oval(c,-39,-126,5,12,'#20462b');
  oval(c,3,-143,5,8,'#f4f2cd');circle(c,1,-143,2.5,'#2d3628');
  oval(c,23,-156,8,16,'#508534',-.6);c.restore();
 }else{
 oval(c,-2,-128,29,35,'#8c9a7e');oval(c,7,-130,24,29,'#a9b79c');
 oval(c,-12,-137,8,10,'#f0efda');oval(c,10,-134,8,10,'#f0efda');
 circle(c,-9,-136,3,'#30322b');circle(c,13,-135,3,'#30322b');
 oval(c,8,-111+limbs.bite*2,15,8+limbs.bite*4,'#514535');
 for(let i=0;i<4;i++)box(c,1+i*7,-118,5,9,1,'#efe6ca');
 }
 if(['diamond-box','gold-box','silver-box'].includes(z.type)){
  const diamond=z.type==='diamond-box',gold=z.type==='gold-box';
  const g=c.createLinearGradient(-32,-195,29,-139);g.addColorStop(0,diamond?'#e5fcff':gold?'#fff2a0':'#f5f8fa');g.addColorStop(.5,diamond?'#76cfe4':gold?'#d5a33c':'#a6b5be');g.addColorStop(1,diamond?'#337eab':gold?'#895018':'#526575');
  c.beginPath();c.moveTo(-35,-145);
  if(diamond){c.lineTo(-42,-178);c.lineTo(-22,-201);c.lineTo(24,-201);c.lineTo(41,-177);c.lineTo(32,-145);}
  else if(gold){c.lineTo(-39,-181);c.quadraticCurveTo(0,-210,39,-181);c.lineTo(33,-145);}
  else{c.lineTo(-30,-188);c.quadraticCurveTo(0,-195,30,-188);c.lineTo(35,-145);}
  c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#45535a';c.lineWidth=3;c.stroke();
  if(diamond){line(c,[[-42,-178],[0,-192],[41,-177],[0,-150],[-42,-178]],'#d7f7ff',2);line(c,[[0,-192],[0,-150]],'#419bbf',2);}
  else{line(c,[[-28,-181],[28,-181]],gold?'#fff5b8':'#e9f0f2',3);box(c,-10,-176,20,23,4,gold?'#9b6e25':'#6e808b');text(c,'!',0,-165,18,'#f5f1d8','900','center');}
  box(c,-36,-150,72,9,3,diamond?'#489bb8':gold?'#aa7927':'#7f939e');
  if(z.armor<z.maxHp*.2)line(c,[[-29,-180],[-12,-169],[-20,-156],[-4,-151]],'#41545e',2);
 }
 if(z.type==='cone'||z.type==='runner'){
  c.beginPath();c.moveTo(-30,-146);c.lineTo(0,-205);c.lineTo(30,-146);c.closePath();c.fillStyle='#e68d36';c.fill();
  box(c,-35,-151,70,10,4,'#d57d2f');line(c,[[-13,-178],[15,-178]],'#f5ecd0',6);
 }
 if(z.type==='bucket'){
  box(c,-29,-184,60,47,4,'#8fa1a5');box(c,-35,-184,70,11,4,'#c7d5cf');
  line(c,[[-21,-161],[21,-161]],'#5d7378',3);
 }
 if(z.type==='runner'){box(c,-27,-150,56,10,4,'#d34d3e');}
 if(z.type==='cherry-newspaper'){
  // Original articulated paper and mouth states; not original animation frames.
  if(z.armor>0){
   c.save();c.translate(-15,-76);c.rotate(Math.sin((z.anim||0)*4)*.045);
   box(c,-39,-27,78,55,3,'#f2d6bb','#713e3a',2);line(c,[[0,-26],[0,26]],'#a45d55',2);
   text(c,'CHERRY',0,-14,11,'#963f43','900','center');
   for(const y of [-4,4,12]){line(c,[[-31,y],[-6,y]],'#a87969',2);line(c,[[6,y],[31,y]],'#a87969',2);}
   c.restore();
  }else{
   const mouth=z.rageLeft>0?12+4*Math.sin(z.rageLeft*14):6+Math.max(0,z.biteFx||0)*27;
   line(c,[[-22,-146],[-6,-139]],'#5d2826',4);line(c,[[4,-139],[19,-146]],'#5d2826',4);
   oval(c,-12,-112,15,mouth,'#542a2e');oval(c,-16,-116,6,4,'#eb8871');
   if(z.rageLeft>0)oval(c,1,-126,29,30,'#ee55442b');
  }
 }
 if(z.type==='newspaper'){
  box(c,-35,-93,66,47,3,'#e3dbc3','#777e78',2);
  text(c,'NEWS',-2,-78,14,'#6a5c43','900','center');
  line(c,[[-27,-64],[22,-64]],'#6a5d49',2);
  line(c,[[-27,-56],[19,-56]],'#6a5d49',2);
 }
 if(z.airborne){
  line(c,[[0,-166],[5,-236]],'#e5ecdc',2);
  oval(c,8,-260,29,35,'#f1accc');
  oval(c,-1,-270,12,17,'#ffd7e6aa');
  circle(c,8,-224,5,'#d974a9');
 }
 }
 if(z.charmed){
  oval(c,0,-117,39,46,'#e7a8fe48');
  circle(c,-12,-140,3,'#fa96ef');circle(c,12,-140,3,'#fa96ef');
 }
 if(z.butter>0&&!z.butterSilent){
  c.save();c.translate(0,-150);c.scale(1.5,1.05);drawCornPayload(c,'butter');c.restore();
 }
 if(z.poison>0||z.garlicPoisonLeft>0){
  for(let k=0;k<5;k++)circle(c,Math.sin(t*2+k)*24,-115-k*12,3,'#baff73aa');
 }
 if(z.frozen>0){
  oval(c,0,-117,38,48,'#8deaff60');
  for(let k=0;k<5;k++){
   const a=k*TAU/5+Math.sin(t)*.18,x=Math.cos(a)*38,y=-116+Math.sin(a)*47;
   line(c,[[x,y-8],[x,y+8]],'#defbff',3);
   line(c,[[x-6,y],[x+6,y]],'#defbff',2);
  }
 }
 if(z.burn>0||z.redHeat){
  for(let k=0;k<4;k++)oval(c,(k-1.5)*17,-95-k%2*19,7,17,k%2?'#ffc64a99':'#f3823688');
 }
 if(z.xcMetalLeft>0){oval(c,0,-91,35,61,'#b9dce033','#c2e9fa88',2);oval(c,0,-140,16,7,'#b8d4df88','#edfaff',1.5);}
 drawPvz2ZombieStatus(c,z,t);
 if(!hasIllustration)renderZombieAccessories(c,z,t);
 if(!hasIllustration)paintZombieSurface(c,z,t);
 if(pose.bite>0&&!articulated){
  c.save();c.globalAlpha*=Math.min(.55,pose.bite*.9);
  oval(c,-24,-102,27+pose.bite*12,22+pose.bite*9,'#f4d0a858');
  c.restore();
 }
 if(pose.hit>0){
  c.save();c.globalCompositeOperation='screen';
  oval(c,0,-111,37,67,'rgba(255,172,137,'+Math.min(.58,pose.hit*.6)+')');
  c.restore();
 }
 const barY=-(R38_ZOMBIE_HEIGHT[z.type]||R18_ZOMBIE_HEIGHT[z.type]||R17_ZOMBIE_HEIGHT[z.type]||202)-10;
 if(z.frost>0&&!(z.frozen>0)){box(c,-23,barY-10,46,5,2,'#18364d');box(c,-22,barY-9,44*Math.min(1,z.frost/(z.frostMax||100)),3,1,'#9deaff');}
 const health=zombieHealthLayers(z);
 if(z.hp>0&&(health.armorMax>0||z.hp<z.maxHp)){
  if(health.armorMax>0){
   box(c,-29,barY,58,7,3,'#233747');
   if(health.armorRatio>0)box(c,-28,barY+1,56*health.armorRatio,5,2,'#6ed2ed');
  }
  const bodyY=barY+(health.armorMax>0?8:0);
  box(c,-29,bodyY,58,7,3,'#3a2b2a');
  if(health.bodyRatio>0)box(c,-28,bodyY+1,56*health.bodyRatio,5,2,'#9bce5b');
 }
 c.restore();
}
function paintSun(c,s){
 c.save();c.translate(s.x,s.y+Math.sin(s.phase)*3);
 for(let k=0;k<12;k++){const a=k*TAU/12;oval(c,Math.cos(a)*29,Math.sin(a)*29,6,11,'#f7cb53',a);}
 circle(c,0,0,26,'#ffe27a');circle(c,0,0,19,'#f9b847');
 text(c,'☀',0,0,26,'#fff7bb','900','center');c.restore();
}
// Keep a bounded background cache for the legacy and adventure board geometries.
const cachedLawns=new Map();
function drawMower(c,x,y){
 c.save();c.translate(x,y);
 oval(c,0,10,39,11,'#23322675');
 // Handle behind the engine, with bent steel rails and rubber grip.
 line(c,[[-18,-13],[-27,-43],[-45,-53]],'#343d3b',6);
 line(c,[[-17,-15],[-25,-42],[-44,-51]],'#9ea9a3',2);
 line(c,[[-47,-54],[-38,-61]],'#272f2b',8);
 for(const [xx,yy] of [[-23,9],[24,9],[-17,-12],[22,-12]]){
  oval(c,xx,yy,12,13,'#252a29');oval(c,xx,yy,7,8,'#505958');oval(c,xx,yy,3,3,'#9caca2');
 }
 c.beginPath();c.moveTo(-35,3);c.lineTo(-28,-11);c.quadraticCurveTo(-5,-21,29,-11);c.lineTo(37,2);c.quadraticCurveTo(35,13,-29,12);c.closePath();
 const deck=c.createLinearGradient(0,-13,0,13);deck.addColorStop(0,'#ef6250');deck.addColorStop(.5,'#b53e34');deck.addColorStop(1,'#732b2d');
 c.fillStyle=deck;c.fill();c.strokeStyle='#542e2e';c.lineWidth=2;c.stroke();
 box(c,-17,-30,34,26,5,'#444a46','#232a28',2);box(c,-13,-35,25,9,3,'#b84b3a','#73342e',1.5);
 for(let i=0;i<4;i++)line(c,[[-9+i*6,-25],[-9+i*6,-12]],'#78827a',1.5);
 oval(c,11,-36,6,4,'#323b36');line(c,[[-27,2],[-13,0],[21,0]],'#f6a380',2);
 c.restore();
}
let mowerSprite;
function mower(c,x,y){
 if(typeof document==='undefined'||typeof c.drawImage!=='function'){drawMower(c,x,y);return;}
 if(!mowerSprite){const sprite=document.createElement('canvas');sprite.width=224;sprite.height=176;const g=sprite.getContext('2d');g.scale(2,2);drawMower(g,56,66);mowerSprite=sprite;}
 c.drawImage(mowerSprite,x-56,y-66,112,88);
}
const cardNames=new Map();
function cardName(c,name,x,y){
 const font='850 11px system-ui,"Microsoft YaHei",sans-serif';c.font=font;
 let lines=cardNames.get(name);
 if(!lines){lines=fitCardName(name,t=>typeof c.measureText==='function'?c.measureText(t).width:Array.from(t).length*11);if(cardNames.size>=600)cardNames.clear();cardNames.set(name,lines);}
 for(let i=0;i<lines.length;i++)text(c,lines[i],x,y+(lines.length===1?0:-4+i*12),11,'#443b25','850');
}
const cardPortraits=new Map();
function cardPortrait(c,item,x,y){
 const model={...item,parts:item.inputs||[item.id],age:22};
 const cacheable=typeof document!=='undefined'&&(R2_42_IDS.includes(item.id)||isFullLineArt(item.id)||isR2_5SquashArt(item.id)||isR2_3Art(item.id)||isR2_2Art(item.id)||isR106Art(item.id)||isR105Art(item.id)||isR96Art(item.id)||item.id==='fivepeater'||isR94Art(item.id)||isR86FusionArt(item.id)||(isPvz2(item.id)||item.id==='small-spore-shroom')||isR84Art(item.id)||isR52Art(item.id)||isR51Art(item.id)||isR48Art(item.id)||isR47Art(item.id)||isR46Art(item.id)||isR45Art(item.id)||isR44Art(item.id)||isR43Art(item.id)||isR42Art(item.id)||isR41Art(item.id)||isR40Art(item.id)||isR39Art(item.id)||isR38Art(item.id)||isR37Art(item.id)||isR36Art(item.id)||isR31Art(item.id)||isR29Art(item.id)||isR27Art(item.id)||isR20Art(item.id)||isR15Art(item.id)||isR14Art(item.id)||isR13Art(item.id)||item.id==='doom-gatling'||REFERENCE_FUSION_IDS.includes(item.id)||(isPlantAtlasReady()&&PLANT_ATLAS_IDS.includes(item.id)));
 if(!cacheable){paintPlant(c,model,x,y,.34,0);return;}
 let sprite=cardPortraits.get(item.id);
 if(!sprite){
  sprite=document.createElement('canvas');sprite.width=192;sprite.height=192;
  const g=sprite.getContext('2d');if(!g){paintPlant(c,model,x,y,.34,0);return;}
  g.scale(3,3);paintPlant(g,model,32,55,.34,0);if(cardPortraits.size>=80)cardPortraits.delete(cardPortraits.keys().next().value);cardPortraits.set(item.id,sprite);
 }
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(sprite,x-32,y-55,64,64);c.restore();
}
function card(c,item,index,x,y,s){
 const bonus=s?.mode==='adventure'&&item.id==='pea'&&s.tutorialStep===2&&s.bonusPeas>0;
 const W=DECK_LAYOUT.width,H=DECK_LAYOUT.height,cd=bonus||s?.finalRefunds?.[item.id]>0||battleLevel(s)?.conveyor?0:s?.cooldowns[item.id]||0;
 const replant=temporaryReplant(s,item.id),baseCost=costFor(item.id==='imitater'?(s?.lastPlanted||item.id):item.id),price=baseCost*(replant?2:1);
 const selected=s?.selected===item.id&&!s?.specialSelected;
 c.save();c.shadowColor='#10231577';c.shadowBlur=5;c.shadowOffsetY=2;
 box(c,x,y,W,H,5,selected?'#ffdf83':'#ede3bc',selected?'#fff2ab':'#876b43',selected?3:1.5);
 box(c,x+4,y+4,45,H-8,4,'#b9d99c');
 cardPortrait(c,item,x+28,y+48);
 cardName(c,item.name,x+54,y+16);
 text(c,battleLevel(s)?.conveyor?'传送带':bonus?'赠卡 ×'+s.bonusPeas:s?.finalRefunds?.[item.id]>0?'赠卡 ×'+s.finalRefunds[item.id]:'☀'+price,x+54,y+36,11,'#79521f','800');
 text(c,String(index+1),x+12,y+11,10,'#294021','900','center');
 if(cd>0){
  box(c,x+1,y+1,W-2,H-2,7,replant&&s.sun>=price?'#5a3a1077':'#102217cc');
  if(replant){text(c,'×2 ☀'+price,x+W/2,y+H/2-6,14,'#ffe4a1','900','center');text(c,cd.toFixed(1)+'秒 · 补种',x+W/2,y+H/2+12,10,'#fff3d2','800','center');}else text(c,cd.toFixed(1)+'秒',x+W/2,y+H/2,17,'#fff3d2','900','center');
 }
 c.restore();
}
function optionsCost(item){return typeof item.cost==='number'?item.cost:'融合';}
function gloveSymbol(c,x,y,active=false){
 c.save();c.translate(x,y);
 const palm=active?'#f4d88a':'#e4d2a8';
 for(let i=0;i<4;i++){
  box(c,-18+i*10,-26-(i%2)*5,9,30,4,palm,'#997c5a',1.2);
 }
 c.save();c.rotate(-.55);
 box(c,-33,-8,15,29,7,palm,'#997c5a',1.2);c.restore();
 box(c,-22,-10,42,34,10,palm,'#977a57',1.5);
 box(c,-20,17,38,14,3,active?'#58a9a0':'#6cba7e','#315f49',1);
 c.restore();
}
function specialCard(c,s){
 const {x,y,width:W,height:H}=SPECIAL_SLOT,item=getPlant(specialSeedId(s?.specialSeed));
 const cd=s?.specialCooldown||0,replant=temporaryReplant(s,item.id,true),price=costFor(item.id)*2*(replant?2:1),active=!!s?.specialSelected,afford=(s?.sun??500)>=price;
 box(c,x,y,W,H,7,active?'#ffe4a3':afford?'#d7dfb4':'#a4ae91',active?'#fff1b5':'#c9bb70',active?3:1.6);
 box(c,x+5,y+5,48,H-10,5,'#a7c68a');cardPortrait(c,item,x+29,y+53);
 text(c,item.id==='lilypad'?'荷叶（睡莲）':item.name,x+60,y+14,13,'#2d402b','900');
 text(c,'特殊卡槽 ☀'+price,x+60,y+32,12,'#76521f','850');
 text(c,cd>0?(cd.toFixed(1)+'秒'+(replant?' · 可补种':' · 冷却')):'点按切换 · 拖种',x+60,y+51,11,'#304b32','800');
 if(cd>0&&!replant){box(c,x+1,y+1,51,H-2,6,'#122d2466');text(c,cd.toFixed(1),x+27,y+33,15,'#fff4c7','900','center');}
}
function hud(c,s,options){
 const grad=c.createLinearGradient(0,0,0,158);
 grad.addColorStop(0,'#8e5a35');grad.addColorStop(.5,'#ae7847');grad.addColorStop(1,'#65402d');
 c.save();c.shadowColor='#091a11';c.shadowBlur=19;c.shadowOffsetY=6;
 box(c,10,8,1420,150,10,grad,'#d0a36c',3);c.restore();
 box(c,25,18,178,55,9,'#345337','#a2bc73',2);
 circle(c,49,43,17,'#f4cb61');text(c,'☀',49,44,21,'#ffefae','900','center');
 text(c,String(s?.sun??500),128,37,25,s?.sun<0?'#ffafa0':'#f9e29d','900','center');
 text(c,battleLevel(s)?.conveyor?'传送带免费 · 特殊付费':s?.autoCollectSun?'阳光 · 自动':'阳光',128,59,10,'#d9e6c7','800','center');
 specialCard(c,s);
 const cards=s?.decks??options.SEEDS.slice(0,10),L=DECK_LAYOUT;
 for(let i=0;i<10;i++){
  const x=L.x+(i%5)*L.columnStep,y=L.y+Math.floor(i/5)*L.rowStep;
  if(cards[i])card(c,cards[i],i,x,y,s);
  else box(c,x,y,L.width,L.height,5,'#744b32','#ba8a55',1);
 }
 const gloveLocked=!adventureGloveAvailable(s),gloveActive=s?.tool==='glove'&&!gloveLocked;
 box(c,847,23,126,115,10,gloveLocked?'#303b33':gloveActive?'#b79a57':'#456443',gloveActive?'#fce3a0':'#98b18a',2);
 gloveSymbol(c,884,83,gloveActive);
 text(c,gloveLocked?'未解锁':s?.gloveMode==='zombie'?'僵尸手套':s?.gloveCollective?'整格手套':'单株手套',937,52,13,'#f8efcd','900','center');
 text(c,gloveLocked?'第4关开放':s?.gloveCooldown?.[s?.gloveMode||'plant']>0?(s.gloveCooldown[s.gloveMode].toFixed(1)+'s'):'2 / V切换',937,104,12,'#f7e4ba','800','center');
 box(c,982,30,105,100,10,s?.tool==='shovel'?'#c99c5f':'#4b6743','#a8b58a',2);
 text(c,'⚒',1034,66,32,'#f5e4be','900','center');text(c,'铲子 1',1034,107,14,'#f5e8c5','900','center');
 box(c,1096,30,142,100,10,'#496847','#a6b785',2);
 text(c,s?.paused?'▶ 继续':'Ⅱ 暂停',1166,68,21,'#f8ebc8','900','center');
 text(c,'SPACE',1166,105,12,'#e0eac8','800','center');
 const fertilizer=adventureFertilizerAvailable(s);
 box(c,1252,14,157,36,8,fertilizer&&s.tool==='fertilizer'?'#ad8949':'#304d37','#a8b58a',2);
 const top=fertilizer?'肥料 ×'+(s.fertilizerCount||0)+(s.tutorialStep<3?' · 点植物':' · '+Math.ceil(s.fertilizerTimer||0)+'s')
  :s?.bonusPeas>0?'赠送豌豆 ×'+s.bonusPeas:'已带 '+cards.length+' 张';
 text(c,top,1330,32,14,'#fff1c5','900','center');
 const temp=getPlant(tempSeedId(s)),quote=temporaryQuote(s,temp.id),armed=s?.selected===temp.id,cd=s?.cooldowns?.[temp.id]||0;
 const ready=cd<=1e-8&&(!quote.now||(s?.sun||0)>=quote.now);
 box(c,1252,56,157,90,8,armed?'#ffe4a3':ready?'#d7dfb4':'#a4ae91',armed?'#fff8bb':'#a0ba84',2);
 paintPlant(c,{id:temp.id},1283,119,.71,s?.t||0);
 text(c,temp.name,1356,79,temp.name.length>5?12:15,'#293e26','900','center');
 text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':quote.label,1356,103,quote.loan?11:14,ready?'#704719':'#832c24','900','center');
 text(c,armed?'临时卡槽 · 点地种植':'临时卡槽 · 点按切换 / 拖放',1330,132,11,'#35472b','800','center');
 if(s?.doomLoans?.length){
  box(c,20,162,212,32,9,'#3c214aef','#ffd895',1.5);
  text(c,'待扣 '+s.doomLoans.length+' 笔 · 下一笔 '+s.doomLoans[0].toFixed(1)+'s',126,178,15,'#fff1b4','900','center');
 }
}
function status(c,s){
 box(c,176,754,1076,54,10,'#182d1ee6','#87a666',2);
 const level=battleLevel(s),adventure=!!level;
 const wave=s?.wave||1,duration=34,progress=adventure?Math.min(1,s.spawnCount/level.spawnCount):s?Math.min(1,(s.t%duration)/duration):0;
 text(c,s?.classic?level.name.split(' · ')[0]+' '+level.number+'/'+level.totalRounds:adventure?(s.mode==='travel'?(level.mystery?'神秘挑战':'旅行 第'+(travelDisplay(level.id)?.number??level.number)+'关'):'冒险 第'+level.number+'关'):'无尽 '+wave+' 波',193,781,18,'#ffda82','900');
 box(c,333,775,547,16,7,'#0f2217');
 box(c,336,778,Math.max(0,541*progress),10,4,'#eebd59');
 for(let k=1;k<=(adventure?level.flags:5);k++){
  let x=333+547*k/(adventure?level.flags:5);
  text(c,'✦',x,767,14,k===(adventure?level.flags:5)?'#f9cf7b':'#abc383','850','center');
 }
 text(c,adventure?'旗帜 '+s.flags+'/'+level.flags:'第 '+wave+' 波',909,781,18,'#f8ebc8','900');
 text(c,'击败 '+(s?.kills||0),1060,781,15,'#d5e8bd','800');
 if(s?.mode==='travel'){text(c,travelTraits(s).join(' · '),606,744,13,'#fff1ae','800','center');}
 text(c,s?.classic?'积分 '+Math.floor(s.classic.points):'金币 '+(s?.coins||0),1164,781,14,'#ffe8a0','800');
 if(s?.messageLeft>0){
  box(c,475,161,490,36,13,'#213c25e9','#a8c175',1);
  text(c,s.message,720,178,18,'#fff4c7','850','center');
 }
 if(s?.paused){
  rect(c,0,157,1440,596,'#0716079c');
  text(c,'游戏暂停',720,429,62,'#fff2c5','900','center');
  text(c,'空格或右上角继续',720,488,22,'#e2efc7','700','center');
 }
}
function L_DECK_X(index){return DECK_LAYOUT.x+(index%5)*DECK_LAYOUT.columnStep;}
// Ordinary pea bodies are immutable gradients in local coordinates. Cache
// them at 3x rather than constructing a fresh gradient for every bullet.
// Fire and rolling-nut bodies keep their original specialized drawing path.
const familyRoundSprites=new Map(),FAMILY_DENSITY=3;
function familyRound(c,key,x,y,width,height,time,painter,b,extra=0){
 if(typeof document==='undefined'||typeof c.drawImage!=='function'||typeof c.globalAlpha==='number'&&c.globalAlpha!==1||typeof c.globalCompositeOperation==='string'&&c.globalCompositeOperation!=='source-over')return false;
 let frame=familyRoundSprites.get(key);
 if(!frame){const sprite=document.createElement('canvas');sprite.width=width*FAMILY_DENSITY;sprite.height=height*FAMILY_DENSITY;
  const g=sprite.getContext?.('2d');if(!g)return false;
  frame={sprite,g,time:Symbol('new')};
  if(familyRoundSprites.size>=64)familyRoundSprites.delete(familyRoundSprites.keys().next().value);
  familyRoundSprites.set(key,frame);
 }
 if(frame.time!==time){
  const g=frame.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,frame.sprite.width,frame.sprite.height);
  g.setTransform(FAMILY_DENSITY,0,0,FAMILY_DENSITY,frame.sprite.width/2,frame.sprite.height/2);
  g.save();const drawn=painter(g,{...b,x:0,y:0,originX:0,originY:0,r54Dx:0,r54Dy:0},extra);g.restore();
  if(!drawn){familyRoundSprites.delete(key);return false;}frame.time=time;
 }
 c.drawImage(frame.sprite,x-width/2,y-height/2,width,height);return true;
}
// Only the two spore painters benefited from this cache in the mixed
// projectile benchmark. Keep simpler vector painters uncached.
function sharedPvz2Round(c,b,time){
 const id=b.artPlantId;if(id!=='spore-shroom'&&id!=='small-spore-shroom')return drawPvz2Round(c,b,time);
 const offset=id==='small-spore-shroom'?0:Math.max(0,Math.min(1,1-Math.abs(b.x-(b.originX??b.x))/100));
 const x=b.x+(b.r54Dx||0)*offset,y=b.y+(b.r54Dy||0)*offset;
 return familyRound(c,'spore:'+id,x,y,28,28,0,drawPvz2Round,b,time)||drawPvz2Round(c,b,time);
}
const plainRoundSprites=new Map();
function plainRoundSprite(c,col,ice,sun){
 if(typeof document==='undefined'||typeof c.drawImage!=='function')return null;
 const key=[col,!!ice,!!sun].join(':');let sprite=plainRoundSprites.get(key);
 if(!sprite){sprite=document.createElement('canvas');sprite.width=sprite.height=72;
  const g=sprite.getContext?.('2d');if(!g)return false;g.scale(3,3);g.translate(12,12);
  const grad=g.createRadialGradient(-3,-4,1,0,0,10);
  grad.addColorStop(0,ice?'#e1fbff':sun?'#fff5a1':'#dfff9d');grad.addColorStop(.5,col);grad.addColorStop(1,ice?'#367caf':sun?'#a87621':'#386b24');
  g.beginPath();g.ellipse(0,0,8.5,8,0,0,TAU);g.fillStyle=grad;g.fill();g.strokeStyle=ice?'#255f8d':sun?'#9c691c':'#305f21';g.lineWidth=1.1;g.stroke();
  if(plainRoundSprites.size>=32)plainRoundSprites.delete(plainRoundSprites.keys().next().value);plainRoundSprites.set(key,sprite);
 }
 return sprite;
}
// Both walnut shooters use the very same ordinary walnut projectile geometry.
export function drawRollingNutRound(c,p){
 const giant=p.visualKind==='dage-giant-nut',scale=giant?3.4:1;
 c.save();c.translate(p.x,p.y-(giant?36:0)-52*Math.max(0,1-Math.abs(p.x-(p.originX??p.x))/85));c.rotate(p.x*.075/scale);if(giant)c.scale(scale,scale);
 oval(c,0,0,13,15,'#744c2a');oval(c,-1,-1,11,13,'#d1a16a');oval(c,-4,-5,5,6,'#f4d59b');line(c,[[-4,-12],[2,-6],[-2,1],[4,11]],'#926236',2);c.restore();
}
// Reuse the ordinary cherry painter without modifying its protected art
// or allocating a copy of the full projectile for every frame.
const ordinaryCherryVisual={artPlantId:'cherry-shooter'};
function drawDageOrdinaryCherry(c,p,t){
 if(p.artPlantId!=='cherry-super-gatling'||p.icon!=='cherry-pea')return false;
 Object.assign(ordinaryCherryVisual,{x:p.x,y:p.y,originX:p.originX,visualLaunchX:p.visualLaunchX,visualLaunchY:p.visualLaunchY,speed:p.speed,icon:p.icon,hostile:p.hostile,reflectedPea:p.reflectedPea,moneyCoin:p.moneyCoin,projectileKind:p.projectileKind});
 return drawR40Round(c,ordinaryCherryVisual,t);
}
function drawCachedPlainRound(c,x,y,col,ice,sun){const sprite=plainRoundSprite(c,col,ice,sun);if(!sprite)return false;c.drawImage(sprite,x-12,y-12,24,24);return true;}
// R2-65: stars use identical vector coordinates at every angle. Construct the
// path once rather than evaluating 20 trigonometric functions per projectile.
const starVertices=Array.from({length:10},(_,k)=>{const a=k*Math.PI/5-Math.PI/2,r=k%2?7:14;return [Math.cos(a)*r,Math.sin(a)*r];});
const starPath=typeof Path2D==='function'?new Path2D():null;
function traceStar(path){for(let k=0;k<starVertices.length;k++){const [x,y]=starVertices[k];if(k===0)path.moveTo(x,y);else path.lineTo(x,y);}path.closePath();}
if(starPath)traceStar(starPath);
export function drawR265Star(c,x,y,angle,col){
 c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=col;
 if(starPath)c.fill(starPath);else{c.beginPath();traceStar(c);c.fill();}
 c.restore();
}
export function drawScene(c,s,options){
 const B=options.BOARD;c.clearRect(0,0,1440,820);
 c.save();
 if(s?.phase==='playing'&&!s.paused&&!prefersReducedMotion&&s.shake)c.translate((Math.random()-.5)*s.shake,(Math.random()-.5)*s.shake);
 if(typeof document!=='undefined'&&typeof c.drawImage==='function'){
  const night=!!battleLevel(s)?.night||['night','fog'].includes(battleLevel(s)?.map);
  const density=Math.max(1,Math.min(2,(c.canvas?.width||1440)/1440));
  const dusk=s?.classic&&battleLevel(s)?.stage===5;const key=[B.x,B.y,B.rows,B.cols,B.cw,B.ch,night?'night':dusk?'dusk':'day',B.terrain||'',density].join(':');
  if(!cachedLawns.has(key)){
   const layer=document.createElement('canvas');layer.width=Math.round(1440*density);layer.height=Math.round(820*density);
   const buffer=layer.getContext('2d');buffer.setTransform(density,0,0,density,0,0);
   gardenBackground(buffer,B,night);if(dusk){buffer.fillStyle='#c9703622';buffer.fillRect(0,0,1440,820);}if(cachedLawns.size>=6)cachedLawns.delete(cachedLawns.keys().next().value);cachedLawns.set(key,layer);
  }
  c.drawImage(cachedLawns.get(key),0,0,1440,820);
 }else gardenBackground(c,B,!!battleLevel(s)?.night||['night','fog'].includes(battleLevel(s)?.map));
 for(let r=0;r<B.rows;r++)if(!s||s.mowers[r])mower(c,B.x-45,B.y+(r+.72)*B.ch);
 if(s){
  drawPvz2Aura(c,s,B);
  drawShadowFamilyAura(c,s,B);
  for(const grave of s.graves||[]){
   const x=B.x+(grave.col+.5)*B.cw,y=B.y+(grave.row+.5)*B.ch;
   box(c,x-25,y-33,50,68,14,'#8b9184','#4c5a51',3);
   line(c,[[x-13,y-14],[x+13,y-14]],'#d9ddd2',3);
   text(c,'RIP',x,y+7,16,'#ece9d5','900','center');
  }
  for(const trail of s.iceTrails||[]){
   const y=B.y+(trail.row+.5)*B.ch;
   oval(c,trail.x,y+23,54,18,'#c3ebf675');
  }
  if(s.glovePickup){
   const pick=s.glovePickup;
   if(pick.kind==='plant'){
    const px=B.x+(pick.col+.5)*B.cw,py=B.y+(pick.row+.5)*B.ch;
    box(c,px-55,py-50,110,104,10,'#fff1ba28','#f3e3a1',3);
    gloveSymbol(c,px,py-16,true);
   }else{
    const z=s.zombies.find(z=>z.id===pick.id);
    if(z){const layout=battleZombieLayout(z,HUD_BOTTOM,B.ch);gloveSymbol(c,z.x,layout.y-102*layout.scale,true);}
   }
  }
  for(const crater of s.craters||[]){
   const x=B.x+(crater.col+.5)*B.cw,y=B.y+(crater.row+.52)*B.ch;
   oval(c,x,y+20,46,26,'#302e2bcb');
   oval(c,x,y+21,39,18,'#4a4038');
   oval(c,x,y+22,26,10,'#251f1d');
   if(crater.life<25)oval(c,x,y+20,39,19,'#73ac4a55');
  }
  if(s.hover&&s.shovel){
   const col=Math.floor((s.hover.x-B.x)/B.cw),r=Math.floor((s.hover.y-B.y)/B.ch);
   if(r>=0&&r<B.rows&&col>=0&&col<B.cols){
    rect(c,B.x+col*B.cw,B.y+r*B.ch,B.cw,B.ch,s.shovel?'#ffbd6d55':'#f4f1c050');

   }
  }
  drawR84Aura(c,s,B,prefersReducedMotion);
  const zombieLayers=rowZombieLayers(s,B.rows);
  for(let row=0;row<B.rows;row++){
  for(let col=0;col<B.cols;col++){
   const p=s.grid[row][col];if(!p)continue;
   const giant=options.getPlant(p.id)?.giant===true;if(giant&&p.giantCol!==col)continue;
   const x=B.x+(col+(giant?1:.5))*B.cw,y=B.y+(row+.78)*B.ch;
   const plantScale=B.rows===6?.80:.90;
   // One inexpensive contact shadow; avoid allocating a radial gradient per plant per frame.
   oval(c,x,y+9,giant?76:32,9,'#233b2850');
   const spec=options.getPlant(p.id);
   const support=!spec?.platform&&options.getPlant(p.platform==='roof'?((p.platformPlantId==='v6-wall-flowerpot'||specialPot(p.platformPlantId))?p.platformPlantId:'flowerpot'):p.platform==='water'?'lilypad':null);
   if(giant){for(let i=0;i<2;i++){const base=p.giantBases?.[i];if(base)paintPlant(c,base,x+(i-.5)*B.cw,y+12,.91,s.t);}}
   if(support){
    // Draw the existing original-art platform below its passenger.
    paintPlant(c,{...support,parts:[support.id],age:p.age},x,y+12,.91,s.t);
   }
   c.save();if(s.dragPreview?.pickup?.kind==='plant'&&s.dragPreview.pickup.entity===p)c.globalAlpha*=.42;
   paintPlant(c,{...p,spec,...(p.id==='shadow-pea'?{r53Powered:shadowPowered(s,row,col)}:{})},x,y-(support||giant&&p.giantBases?.some(Boolean)?8:0),plantScale,s.t);c.restore();
   if(spec?.temporaryPlant){
    const label=temporaryLabel(p);
    if(label){box(c,x-34,y-11,68,20,9,'#153e34ed','#ffde80',1);text(c,label,x,y-1,13,'#fff2ae','900','center');}
   }
   if(p.cover>0){
    c.save();c.globalAlpha=.56;
    if(giant&&p.giantArmor){c.globalAlpha=.94;paintPlant(c,{id:'armed-pumpkin',icon:'pumpkin',hp:p.cover,maxHp:12000,age:p.age},x,y,plantScale,s.t);}else if(magneticShell(p.shellPlantId)){c.globalAlpha=1;drawR36Shell(c,p.shellPlantId,x,y,p.cover,p.shellPlantId==='travel-omni-pumpkin'?8000:4000,s.t,p.attackFx);}else if(p.shellPlantId==='garlic-pumpkin'){c.globalAlpha=1;drawR43GarlicShell(c,x,y,p.cover,4000,plantScale);}else drawPumpkinCover(c,x,y,p.cover);c.restore();
    if(p.shellPlantId!=='garlic-pumpkin')text(c,'🛡',x+35,y-30,18,'#fff3ca','900','center');
   }
   if(p.id==='cobcannon')text(c,p.cannonTimer>1e-8?Math.ceil(p.cannonTimer)+'s':'可发射',x,y-107,12,'#fff4ba','900','center');
   if(giant&&p.id==='giant-melon-cannon')text(c,p.giantReload>0?Math.ceil(p.giantReload)+'s':'可发射',x,y-107,12,'#fff4ba','900','center');
   if(p.cover>0){
    const half=giant?70:31,coverMax=plantCoverMax(p,spec,options.getPlant);
    box(c,x-half,y+2,half*2,6,3,'#233747');
    box(c,x-half+1,y+3,(half*2-2)*Math.min(1,p.cover/coverMax),4,2,'#6ed2ed');
   }
   if(isDensePuff(p.id)&&puffCount(p)>1){
    // Each member keeps its own HP; a shared shell has its own blue bar.
    // Bars follow the same left-to-right order as the visible bodies.
    const members=puffMembers(p),offsets=puffOffsets(members.length);
    members.forEach((m,index)=>{const [dx,dy]=offsets[index],bx=x+dx*plantScale,by=y+dy*plantScale+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});
   }else if(p.id!==COLONY&&(p.cover>0||p.hp<p.maxHp)){
    const half=giant?70:31;box(c,x-half,y+10,half*2,6,3,'#30352a');
    box(c,x-half+1,y+11,(half*2-2)*Math.max(0,Math.min(1,p.hp/p.maxHp)),4,2,'#b5db76');
   }
  }
   for(const {z,dead} of zombieLayers[row]){c.save();if(!dead&&z.r31Soul)c.globalAlpha*=.48;if(!dead&&s.dragPreview?.pickup?.entity===z)c.globalAlpha*=.42;paintZombie(c,z,s.t,HUD_BOTTOM,B.ch);c.restore();}
  }
  if(s.giantAim){const q=s.giantAim;box(c,B.x+q.col*B.cw+3,B.y+q.row*B.ch+3,B.cw*(q.kind==='cob'?1:2)-6,B.ch-6,7,'#ffef7330','#ffe586',3);text(c,'点击目标格发射',B.x+B.w/2,B.y-11,17,'#fff1a5','900','center');}
  drawR83Feedback(c,s,B,options.r83Aim,prefersReducedMotion);
  // Attack FX is emitted only by actual battle events (not the last target list).
  drawR35Effects(c,s,prefersReducedMotion);
  drawR106Fumes(c,s.r106Fumes);
  drawTempMelons(c,s);
  if(s.dragPreview){
   for(const target of s.dragPreview.fusionTargets||[]){const x=B.x+target.col*B.cw,y=B.y+target.row*B.ch;rect(c,x+3,y+3,B.cw-6,B.ch-6,'#ffef7350');c.save();c.strokeStyle='#fff4a8';c.lineWidth=3;c.strokeRect(x+3,y+3,B.cw-6,B.ch-6);c.restore();}
   const d=s.dragPreview,cell=d.cell;
   if(cell){const {row,col}=cell,x=B.x+col*B.cw,y=B.y+row*B.ch;rect(c,x+2,y+2,B.cw-4,B.ch-4,d.valid?'#c4ff8250':'#ff5c6245');c.save();c.strokeStyle=d.valid?'#eaffb0':'#ff7777';c.lineWidth=3;c.strokeRect(x+2,y+2,B.cw-4,B.ch-4);c.restore();}
  }
  drawR31Effects(c,s,B,options.getPlant);
  drawMagneticFields(c,s,B,prefersReducedMotion);
  let colonySprite=null;
  for(const p of s.bullets){
   if(p.delay>0)continue;
   // Use the already existing full-resolution purple puff sprite. Render
   // every single round, in list order, at its exact position.
   if(plainColonyRound(p)&&!Number.isFinite(p.visualLaunchX)&&!Number.isFinite(p.visualLaunchY)){
    colonySprite??=plainRoundSprite(c,'#bb9dea',false,false);
    if(colonySprite){c.drawImage(colonySprite,p.x-12,p.y-12,24,24);continue;}
   }
    if(p.tempThorn){
     c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(p.visualVY||0,p.visualVX||325));
     oval(c,-5,0,15,3,'#faffb370');oval(c,0,0,11,4,'#934431');oval(c,1,-1,10,2.3,'#ffd786');c.restore();continue;
    }
    if(p.fullLineWave){c.save();c.translate(p.x,p.y);const pulse=.75+.25*Math.sin(s.t*9);c.globalAlpha=.38*pulse;c.fillStyle='#d9f6a0';c.fillRect(-18,-B.h*.52,38,B.h*1.04);c.globalAlpha=.9;c.strokeStyle='#efffc0';c.lineWidth=5;c.beginPath();c.moveTo(0,-B.h*.52);c.lineTo(0,B.h*.52);c.stroke();c.strokeStyle='#8fcf64';c.lineWidth=2;c.beginPath();c.moveTo(-9,-B.h*.52);c.lineTo(-9,B.h*.52);c.moveTo(9,-B.h*.52);c.lineTo(9,B.h*.52);c.stroke();c.restore();continue;}
    if(p.goldBall){c.save();c.translate(p.x,p.y);oval(c,0,0,13,13,'#8a5b1f','#4e381f',2);oval(c,-2,-2,10,10,'#f5ce54','#986c24',1.5);oval(c,-5,-5,4,3,'#fff5ba',null);c.restore();continue;}
    if(drawUltimateDartWave(c,p,B,s.t,prefersReducedMotion)||drawR2_42Round(c,p,s.t)||drawFullLineRound(c,p))continue;
    if(drawWindPetal(c,p,s.t))continue;
     if(drawR2_3Round(c,p))continue;
     if(drawShadowFamilyRound(c,p,s.t))continue;
     if(drawR110Round(c,p,s.t))continue;
     if(drawDageRound(c,p,s.t))continue;
     if(drawDageOrdinaryCherry(c,p,s.t))continue;
     if(drawR2_68Round(c,p,s.t))continue;
    if(drawR105Spore(c,p,s.t,prefersReducedMotion)||drawMysteryRound(c,p,s.t)||drawR84Round(c,p)||drawR79Round(c,p))continue;
   if(drawR55Round(c,p)||sharedPvz2Round(c,p,s.t)||drawR52Round(c,p,s.t)||drawR51Round(c,p)||drawR47Round(c,p)||drawR46Round(c,p)||drawR45Round(c,p)||drawR44Round(c,p,s.t)||drawR43Round(c,p,s.t)||drawR41Round(c,p,s.t)||drawR40Round(c,p,s.t)||drawR39Round(c,p)||drawR38Round(c,p,s.t)||drawR37Round(c,p,s.t)||drawR36Round(c,p)||drawR35Round(c,p,s.t))continue;
   if(p.moneyCoin){const gold=p.moneyCoin==='gold';c.save();c.translate(p.x,p.y);oval(c,0,0,10,12,gold?'#a77824':'#667780');oval(c,-1,-1,8,10,gold?'#f9d666':'#dce9ef');oval(c,-3,-5,3,3,'#fff6d0');c.restore();continue;}
   if(p.visualKind==='solar-emperor-roll'){c.save();c.translate(p.x,p.y);c.rotate(p.x*.04);const r=25+Math.min(5,p.charge||1)*3;oval(c,0,0,r,r,'#885f23');oval(c,-2,-2,r-3,r-3,'#e7b63c');oval(c,-r*.32,-r*.38,r*.31,r*.22,'#fff2a0');line(c,[[-9,-r+5],[2,-5],[-6,6],[4,r-3]],'#9d742b',3);c.restore();continue;}
   if(p.visualKind==='rolling-nut'||p.visualKind==='dage-giant-nut'){
    drawRollingNutRound(c,p);continue;
   }
   if(p.visualKind==='doom'||p.visualKind==='doom-large'){drawDoomShell(c,{...p,...r19ShotPosition(p)});continue;}
   if(drawR93HostileRound(c,p))continue;
   if(p.hostile){
    c.save();c.translate(p.x,p.y);
    if(p.cherry){oval(c,0,0,13,12,'#692c31');oval(c,0,-1,11,10,'#d44342');oval(c,-4,-4,4,3,'#ffb59a');line(c,[[0,-10],[4,-17],[9,-18]],'#52733c',3);}
    else if(p.visualKind==='iron-pea'){oval(c,0,0,11,10,'#45535c');oval(c,0,0,9,8,'#a3b4bc');oval(c,-3,-3,4,3,'#edf6f7');}
    else{oval(c,0,0,10,9,'#315f2d');oval(c,0,0,8,7,'#7db649');oval(c,-2,-3,3,2,'#d6f79a');}
    c.restore();continue;
   }
   if(p.projectileKind==='corpse-roll'){
    c.save();c.translate(p.x,p.y);c.rotate(p.x*.075);oval(c,0,0,13,12,'#4e6550');oval(c,-3,-3,10,8,'#9aaa83');line(c,[[-8,3],[0,-5],[7,2]],'#d1d5b7',3);c.restore();continue;
   }
   if(p.projectileKind){
    const pos=r15PayloadPosition(p);c.save();c.translate(pos.x,pos.y);c.rotate((p.lobElapsed||0)*3.4);
    const drawn=drawCornPayload(c,p.projectileKind);c.restore();
    if(drawn)continue;
   }
   if(p.artPlantId==='puff-ice'||p.artPlantId==='travel-frost-gatling'){
    c.save();c.translate(p.x,p.y);c.scale(p.speed<0?-1:1,1);
    c.beginPath();c.moveTo(-13,-4);c.lineTo(-5,-10);c.lineTo(15,0);c.lineTo(-5,8);c.closePath();c.fillStyle='#9be8f7';c.fill();c.strokeStyle='#417caa';c.lineWidth=1.4;c.stroke();
    line(c,[[-5,-10],[-1,0],[15,0]],'#effdff',1.6);line(c,[[-1,0],[-5,8]],'#619ec8',1.2);c.restore();continue;
   }
   if(p.artPlantId==='v10-ice-fume'){
    c.save();c.translate(p.x,p.y);for(let i=0;i<4;i++){const a=s.t*5+i;oval(c,-i*9,Math.sin(a)*5,12-i*1.4,9-i*.8,'#b9e9f080');}c.restore();continue;
   }
   if(drawR15Payload(c,p))continue;
   // Legacy payload fallback for old saves and other plants.
   if(p.lob&&['cabbage','kernel','melon','wintermelon'].includes(p.icon)){
    c.save();c.translate(p.x,p.y);c.rotate((p.lobElapsed||0)*5);
    const oval=(x,y,rx,ry,fill)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();};
    if(p.icon==='kernel'){
     oval(0,0,7,10,'#e6a92c');oval(-2,-2,4,7,'#ffe28a');
    }else if(p.icon==='cabbage'){
     oval(0,0,12,11,'#397b36');oval(-3,-2,8,8,'#8fc75a');oval(4,2,6,8,'#5ca348');
     c.strokeStyle='#d0e9a0';c.lineWidth=1.5;c.beginPath();c.moveTo(-8,-5);c.quadraticCurveTo(2,0,6,8);c.stroke();
    }else{
     const ice=p.icon==='wintermelon';
     oval(0,0,15,12,ice?'#4487a6':'#347b38');
     for(const x of [-7,0,7]){c.beginPath();c.moveTo(x,-10);c.quadraticCurveTo(x+5,0,x,10);c.strokeStyle=ice?'#a6e8f2':'#91c953';c.lineWidth=2.5;c.stroke();}
     oval(-5,-5,4,2,ice?'#d9faff':'#c3e69b');
    }
    c.restore();continue;
   }
   const shotPos=r19ShotPosition(p);
   if(p.icon==='cherry-pea'||p.icon==='super-cherry'){
    c.save();c.translate(shotPos.x,shotPos.y);oval(c,0,0,11,10,'#702532');const cherryColor=c.createRadialGradient(-3,-4,1,0,0,10);cherryColor.addColorStop(0,'#ffe0df');cherryColor.addColorStop(.45,'#ef7993');cherryColor.addColorStop(1,'#a8344d');oval(c,0,-1,9,8,p.icon==='super-cherry'?'#c83632':cherryColor);oval(c,-3,-4,3.6,2.4,'#fff1da');
    line(c,[[0,-8],[3,-13],[7,-15]],'#526c30',2);c.restore();continue;
   }
   let col=p.freezeHit?'#a5efff':p.butterChance?'#f9d477':p.icon.includes('ice')?'#a4eeff':p.icon.includes('blaze')||p.icon.includes('fire')?'#ff9d4e':p.icon.includes('cherry')?'#f39b54':p.icon.includes('sun')?'#f7d75a':p.icon.includes('nut')?'#b79d62':p.icon.includes('puff')||p.icon.includes('fume')?'#bb9dea':'#8bbf4c';
   if(p.star){
    drawR265Star(c,p.x,p.y,s.t*3,col);

   }else{
    const icon=String(p.icon||''),fire=icon.includes('fire')||icon.includes('blaze')||p.burn,ice=p.freezeHit||icon.includes('ice');
    const nut=icon.includes('nut')||icon.includes('wall'),sun=icon.includes('sun');
    if(!fire&&!nut&&drawCachedPlainRound(c,shotPos.x,shotPos.y,col,ice,sun))continue;
    c.save();c.translate(shotPos.x,shotPos.y);
    if(fire&&!ice){c.scale(p.speed<0?-1:1,1);c.beginPath();c.moveTo(-17,5);c.quadraticCurveTo(-8,-2,-16,-10);c.quadraticCurveTo(8,-14,11,0);c.quadraticCurveTo(11,12,-17,5);c.fillStyle='#ef7929';c.fill();}
    const g=c.createRadialGradient(-3,-4,1,0,0,10);
    g.addColorStop(0,ice?'#e1fbff':fire?'#fff5ad':sun?'#fff5a1':nut?'#f6d39b':'#dfff9d');
    g.addColorStop(.5,col);g.addColorStop(1,ice?'#367caf':fire?'#c3541c':sun?'#a87621':nut?'#76512d':'#386b24');
    if(nut)c.rotate(s.t*5+p.x*.06);
    c.beginPath();c.ellipse(0,0,nut?10:8.5,nut?12:8,0,0,TAU);c.fillStyle=g;c.fill();c.strokeStyle=ice?'#255f8d':fire?'#b84d20':nut?'#694427':sun?'#9c691c':'#305f21';c.lineWidth=1.1;c.stroke();c.restore();
   }
  }
  if(battleLevel(s)?.map==='fog'&&!(s.fogClear>0)){c.save();c.beginPath();for(let r=0;r<B.rows;r++)for(let k=5;k<B.cols;k++)if(!fogVisible(s,r,k,options.getPlant))c.rect(B.x+k*B.cw,B.y+r*B.ch,B.cw,B.ch);c.clip();const fog=c.createLinearGradient(B.x+5*B.cw,0,B.x+B.w,0);fog.addColorStop(0,'#bdced150');fog.addColorStop(.5,'#b8cbcfaa');fog.addColorStop(1,'#c3d5daee');c.fillStyle=fog;c.fillRect(B.x,B.y,B.w,B.h);c.restore();}
  for(const d of s.magicDrones||[]){const x=B.x+(d.col+.5)*B.cw-32,y=B.y+(d.row+.55)*B.ch-34;drawR51Drone(c,x,y,s.t,d.remaining,prefersReducedMotion);}
  for(const u of s.suns)paintSun(c,u);
  // Day/night lighting is baked into the static garden, no full-field blend each frame.
  drawPvz2Effects(c,s,prefersReducedMotion);
  drawShadowFamilyEffects(c,s,prefersReducedMotion);
  drawShadowFamilySummons(c,s,B,s.t,prefersReducedMotion);
  drawShadowFamilyCooldownBars(c,s,B,s.t);
  for(const p of s.effects){
   c.globalAlpha=Math.min(1,p.life/.32);
   circle(c,p.x,p.y,p.size*2,p.color+'33');
   circle(c,p.x,p.y,p.size,p.color);
  }
  c.globalAlpha=1;
  if(s.phase==='playing'&&s.windLeft>0){
   c.save();c.globalAlpha=Math.min(.6,s.windLeft/3);
   for(let j=0;j<12;j++){
    const y=190+j*45+(s.t*31)%42,x=((s.t*420+j*213)%1700)-150;
    line(c,[[x-95,y],[x+45,y-7],[x+125,y-7]],'#e5ffff',4);
   }c.restore();
  }
  if(s.phase==='playing'&&!s.paused&&!prefersReducedMotion&&s.screenFlash>0)rect(c,0,165,1440,587,'#fff3b6'+Math.round(Math.min(1,s.screenFlash)*150).toString(16).padStart(2,'0'));
 }
 c.restore();
 hud(c,s,options);status(c,s);
 if(s?.colonyInspect){
  const {row,col,plant}=s.colonyInspect;
  if(s.grid[row]?.[col]===plant&&plant.id===COLONY&&plant.hp>0){
   const count=colonyPopulation(plant),cx=B.x+(col+.5)*B.cw,cy=B.y+(row+.5)*B.ch;
   const px=Math.max(18,Math.min(1205,cx+44)),py=Math.max(166,Math.min(682,cy-100));
   box(c,px,py,215,126,14,'#243b31f5','#c5b3ed',2);
   text(c,'小蘑菇菌群',px+108,py+21,16,'#f2e6ff','900','center');
   paintPlant(c,{...plant,attackFx:0},px+48,py+106,.68,s.t);
   text(c,String(count),px+146,py+62,32,'#f5e7ff','900','center');
   text(c,'存活菌体',px+146,py+88,13,'#d2e9c1','700','center');
   box(c,px+91,py+105,108,7,3,'#354a42');
   box(c,px+91,py+105,108*count/COLONY_MAX,7,3,'#b6e68f');
  }else s.colonyInspect=null;
 }
 if(s?.dragPreview){
  const d=s.dragPreview,entity=d.pickup?.entity,seed=d.kind==='glove'?(isDensePuff(entity?.id)&&!d.pickup.collective?singlePuff(entity,d.pickup.memberIndex):entity):options.getPlant(d.id);
  if(seed){c.save();c.globalAlpha=d.valid?.90:.60;
   if(d.pickup?.kind==='zombie')paintZombie(c,{...entity,x:d.x,y:d.y+70},s.t);
   else{
    if(d.pickup?.collective&&seed.platform&&!getPlant(seed.id)?.platform){const base=getPlant(seed.platform==='water'?'lilypad':seed.platformPlantId||'flowerpot');if(base)paintPlant(c,base,d.x,d.y+48,.82,s.t);}
    paintPlant(c,{...seed,parts:seed.parts||seed.inputs||[seed.id],age:seed.age||0},d.x,d.y+36,.82,s.t);
    if(d.pickup?.collective&&seed.cover>0)drawPumpkinCover(c,d.x,d.y+36,seed.cover);
   }
   c.restore();}
 }
 if(s?.hover&&!s.dragPreview){
  const index=seedAtPoint(s.hover.x,s.hover.y);
  const special=specialSeedAtPoint(s.hover.x,s.hover.y),temp=tempAtPoint(s.hover.x,s.hover.y,s),seed=temp?getPlant(temp):special?getPlant(specialSeedId(s.specialSeed)):index>=0?s.decks[index]:null;
  if(seed){
   const x=temp?1030:special?25:Math.max(220,Math.min(1030,L_DECK_X(index)));
   box(c,x,162,386,79,12,'#233b2df5','#c9bd76',2);
   text(c,seed.name,x+15,182,16,'#ffe5a5','900');
   text(c,'冷却 '+(seed.cooldown??14)+'秒',x+364,182,13,'#f1e1bc','750','right');
   const desc=temp&&s.sandbox?.kind==='lab'&&temp===LOAN_DOOM?'种下立刻爆炸，实验室不扣阳光。':special?'特殊卡槽：点按切换，拖种双倍阳光。':seed.desc||'按住卡牌拖至草坪种植';
   text(c,desc.length>28?desc.slice(0,27)+'…':desc,x+15,219,13,'#e5f1d3','650');
  }
 }
}

