// Reversible source edits introduced by R2-25.
export const R2_25_EDITS={
 "src/main.js":[
  ["b.disabled=!ready;","b.disabled=!ready||(game?.cooldowns?.[id]||0)>1e-8;"]
 ],
 "src/render.js":[
  ["import {drawR25Plant} from './r2-25-basic-plant-art.js';\n",""],
  ["}else if(!isPvz2(p.id)&&drawR25Plant(c,p,time)){\n  // R2-25 dedicated first-generation vector artwork for selected legacy plants.\n }else if(!isPvz2(p.id)&&(drawClassicPlant(c,p.id,bob,p.age||time)||drawClassicPlant(c,icon,bob,p.age||time))){\n  // First-generation silhouettes take priority over generic raster atlases.\n }else if(PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite(c,p,time))){\n  // Raster atlas is only a fallback where no first-generation renderer exists.\n }else if(drawThirdWavePlant","}else if(PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite(c,p,time))){\n  // Transparent character illustration replaces the base form when loaded.\n }else if(drawClassicPlant(c,p.id,bob,p.age||time)||drawClassicPlant(c,icon,bob,p.age||time)){\n  // Fully distinct portraits for classic seed types.\n }else if(drawThirdWavePlant"]
 ],
 "src/engine.js":[
  ["const value=fromTempSlot?5:travelCardCooldown(s,seconds);","const value=travelCardCooldown(s,seconds);"],
  ["s.cooldowns[id]=5;",""]
 ]
};
