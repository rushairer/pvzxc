export const R2_25_EDITS={
 "src/main.js":[
  ["b.disabled=!ready||(game.cooldowns?.[id]||0)>1e-8;","b.disabled=!ready||(now>0&&game.sun<now)||(game.cooldowns?.[id]||0)>1e-8;"],
  ["notify('已选 '+getPlant(id).name+'，点击目标格种植');closeTemporaryPanel();","notify('已选 '+getPlant(id).name+'，点击目标格种植');"]
 ],
 "src/render.js":[
  ["import {drawR25Plant} from './r2-25-basic-plant-art.js';\n",""],
  ["}else if(!isPvz2(p.id)&&drawR25Plant(c,p,time)){\n  // R2-25 dedicated first-generation vector artwork for selected legacy plants.\n }else if(!isPvz2(p.id)&&(drawClassicPlant(c,p.id,bob,p.age||time)||drawClassicPlant(c,icon,bob,p.age||time))){\n  // First-generation silhouettes take priority over generic raster atlases.\n }else if(PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite(c,p,time))){\n  // Raster atlas is only a fallback where no first-generation renderer exists.\n }else if(drawThirdWavePlant","}else if(PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite(c,p,time))){\n  // Transparent character illustration replaces the base form when loaded.\n }else if(drawClassicPlant(c,p.id,bob,p.age||time)||drawClassicPlant(c,icon,bob,p.age||time)){\n  // Fully distinct portraits for classic seed types.\n }else if(drawThirdWavePlant"]
 ],
 "src/engine.js":[
  ["s.screenFlash=1;s.shake=20;resetCooldown(item.cooldown);","s.screenFlash=1;s.shake=20;s.cooldowns[id]=item.cooldown;"],
  ["s.grid[row][col]=createPlant(item);s.temporaryCards[id]--;syncTutorialDeck(s);s.lastPlanted=id;resetCooldown(item.cooldown);return true;","s.grid[row][col]=createPlant(item);s.temporaryCards[id]--;syncTutorialDeck(s);s.lastPlanted=id;return true;"]
 ]
};
