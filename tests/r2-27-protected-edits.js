// Reversible source edits introduced by R2-27.
export const R2_27_EDITS={
 "src/render.js":[
  [
   "}else if(!isPvz2(p.id)&&drawR25Plant(c,p,time)){\n  // R2-25 dedicated first-generation vector artwork for selected legacy plants.\n }else if(PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite(c,p,time,prefersReducedMotion))){\n  // Fusion-style original atlas replaces only generic legacy silhouettes; dedicated HD art above remains untouched.\n }else if(!isPvz2(p.id)&&(drawClassicPlant(c,p.id,bob,p.age||time)||drawClassicPlant(c,icon,bob,p.age||time))){\n  // Procedural classic art remains a fallback when no matching original atlas tile exists.\n }else if(drawThirdWavePlant",
   "}else if(!isPvz2(p.id)&&drawR25Plant(c,p,time)){\n  // R2-25 dedicated first-generation vector artwork for selected legacy plants.\n }else if(!isPvz2(p.id)&&(drawClassicPlant(c,p.id,bob,p.age||time)||drawClassicPlant(c,icon,bob,p.age||time))){\n  // First-generation silhouettes take priority over generic raster atlases.\n }else if(PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite(c,p,time))){\n  // Raster atlas is only a fallback where no first-generation renderer exists.\n }else if(drawThirdWavePlant"
  ]
 ]
};
