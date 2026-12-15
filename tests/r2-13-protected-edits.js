export const R2_13_EDITS={
  "src/main.js": [
    [
      "import {drawScene} from './render.js?v=r57';\nimport {plantPortrait,clearPortraits,setLevelPortraits} from './menu-portraits.js';",
      "import {drawScene} from './render.js?v=r57';"
    ],
    [
      "adventureSelection=null,specialArmed",
      "adventureSelection=null,adventureXC=false,specialArmed"
    ],
    [
      " const chosen=$('deckSelected');clearPortraits(chosen);chosen.replaceChildren();",
      " const chosen=$('deckSelected');chosen.replaceChildren();"
    ],
    [
      "   btn.append(price,plantPortrait(item.id));\n   btn.setAttribute",
      "   btn.append(price);\n   btn.setAttribute"
    ],
    [
      " const root=$('deckLibrary');clearPortraits(root);root.replaceChildren();",
      " const root=$('deckLibrary');root.replaceChildren();"
    ],
    [
      "readTravelProgress(),true).map(getPlant)",
      "readTravelProgress(),adventureXC).map(getPlant)"
    ],
    [
      "  btn.append(title,price,detail,plantPortrait(item.id));",
      "  btn.append(title,price,detail);"
    ],
    [
      "adventureOriginalDeck(adventureSelection,false).filter(id=>adventureCardPool(adventureSelection,readAdventureProgress(),readTravelProgress(),true)",
      "adventureOriginalDeck(adventureSelection,adventureXC).filter(id=>adventureCardPool(adventureSelection,readAdventureProgress(),readTravelProgress(),adventureXC)"
    ],
    [
      " // Original plants are available through normal card selection.\n",
      " adventureXC=!!adventureSelection&&$('xcOriginalCard').checked===true;\n"
    ],
    [
      "newAdventure(adventureSelection.id,true,deckChoice,",
      "newAdventure(adventureSelection.id,adventureXC,deckChoice,"
    ],
    [
      "start(newAdventure(id,false));",
      "start(newAdventure(id,$('xcOriginalCard').checked===true));"
    ],
    [
      "function labelLevelButton(button,label,level){clearPortraits(button);button.replaceChildren();button.textContent=label;setLevelPortraits(button,level);}\nfunction refreshTravelControls(visible=true){const p=readTravelProgress();for(const [l,a,b] of MYSTERY_TRIAL_BUTTONS){$(a).hidden=$(b).hidden=!visible;labelLevelButton($(a),(p.completedLevels.includes(l.id)?'🏆 ':'▶ ')+l.name+'（'+l.flags+'旗）',l);labelLevelButton($(b),'继续 '+l.name,l);try{$(b).disabled=loadTravel(undefined,l.id)?.phase!=='playing';}catch{$(b).disabled=true;}}for(const [i,[a,b]] of travelControls.entries()){const l=TRAVEL_MENU_LEVELS[i],allowed=canStartTravel(l.id,p);$(a).hidden=$(b).hidden=!visible;$(a).disabled=!allowed;const d=travelDisplay(l.id);labelLevelButton($(a),(p.trophies.includes(l.id)?'🏆 ':'▶ ')+d.number+'. '+d.name,l);labelLevelButton($(b),'继续 '+d.number+'. '+d.name,l);try{$(b).disabled=loadTravel(undefined,l.id)?.phase!=='playing';}catch{$(b).disabled=true;}}}",
      "function refreshTravelControls(visible=true){const p=readTravelProgress();for(const [l,a,b] of MYSTERY_TRIAL_BUTTONS){$(a).hidden=$(b).hidden=!visible;$(a).textContent=(p.completedLevels.includes(l.id)?'🏆 ':'▶ ')+l.name+'（'+l.flags+'旗）';try{$(b).disabled=loadTravel(undefined,l.id)?.phase!=='playing';}catch{$(b).disabled=true;}}for(const [i,[a,b]] of travelControls.entries()){const l=TRAVEL_MENU_LEVELS[i],allowed=canStartTravel(l.id,p);$(a).hidden=$(b).hidden=!visible;$(a).disabled=!allowed;const d=travelDisplay(l.id);$(a).textContent=(p.trophies.includes(l.id)?'🏆 ':'▶ ')+d.number+'. '+d.name;$(b).textContent='继续 '+d.number+'. '+d.name;try{$(b).disabled=loadTravel(undefined,l.id)?.phase!=='playing';}catch{$(b).disabled=true;}}}"
    ],
    [
      "function refreshClassicResume(){for(const c of classicButtons){const first=survivalLevel(c.id);labelLevelButton($(c.start),'▶ '+c.name+'（'+c.rounds+'轮）',first);labelLevelButton($(c.resume),'继续 · 暂无存档',first);try{const s=loadTravel(undefined,c.id),p=JSON.parse(localStorage.getItem(classicSavePrefix(c.id)+'.progress.v1')||'{}');labelLevelButton($(c.start),(p.completed?'🏆 ':'▶ ')+c.name+'（'+c.rounds+'轮）',first);$(c.resume).disabled=!s||s.phase==='lost'||s.phase==='won'&&survivalLevel(s.levelId).number===c.rounds;if(s){const l=survivalLevel(s.levelId);labelLevelButton($(c.resume),'继续 · 第'+l.number+'轮',l);}}catch{$(c.resume).disabled=true;}}}",
      "function refreshClassicResume(){for(const c of classicButtons){try{const s=loadTravel(undefined,c.id),p=JSON.parse(localStorage.getItem(classicSavePrefix(c.id)+'.progress.v1')||'{}');$(c.start).textContent=(p.completed?'🏆 ':'▶ ')+c.name+'（'+c.rounds+'轮）';$(c.resume).disabled=!s||s.phase==='lost'||s.phase==='won'&&survivalLevel(s.levelId).number===c.rounds;$(c.resume).textContent=s?'继续 · 第'+survivalLevel(s.levelId).number+'轮':'继续 · 暂无存档';}catch{$(c.resume).disabled=true;}}}"
    ],
    [
      "b.hidden=!unlocked;labelPlantButton(b,getPlant(id).name+' ☀'+costFor(id),id);",
      "b.hidden=!unlocked;b.textContent=getPlant(id).name+' ☀'+costFor(id);"
    ],
    [
      "labelPlantButton(b,label,id);b.disabled=!ready;",
      "if(b.textContent!==label)b.textContent=label;b.disabled=!ready;"
    ],
    [
      "fusionListSignature=signature;clearPortraits(list);list.replaceChildren();",
      "fusionListSignature=signature;list.replaceChildren();"
    ],
    [
      "labelPlantButton(b,p.name+' ×'+n+' · 免费',id);b.disabled=!ready;",
      "b.textContent=p.name+' ×'+n+' · 免费';b.disabled=!ready;"
    ],
    [
      "function labelPlantButton(button,label,id){if(button.dataset.portraitLabel===label)return;clearPortraits(button);button.replaceChildren();button.textContent=label;button.append(plantPortrait(id));button.dataset.portraitLabel=label;}\nfunction labelLevelButton(button,label,level){",
      "function labelLevelButton(button,label,level){"
    ],
    [
      "price.textContent='☀ '+costFor(item.id)+' 阳光 · '+(item.cooldown??14)+'秒'+(travelSelection?.required.includes(id)?' · 必带':'');\n   btn.append(price,plantPortrait(item.id));",
      "price.textContent='☀ '+costFor(item.id)+' 阳光';\n   btn.append(price,plantPortrait(item.id));"
    ],
    [
      "detail.textContent=(item.ultimate?'究极':item.inputs?'融合':'基础')+' · 冷却 '+(travelSelection&&item.id==='doom-gatling'?50:item.cooldown??14)+'秒'+(travelSelection?.required.includes(item.id)?' · 必带':'')+' · '+(item.desc||'');",
      "detail.textContent=(item.ultimate?'究极':item.inputs?'融合':'基础')+' · '+(item.desc||'');"
    ],
    [
      "(travelSelection&&id==='doom-gatling'?50:item.cooldown??14)+'秒'+(travelSelection?.required.includes(id)?' · 必带':'');",
      "(item.cooldown??14)+'秒'+(travelSelection?.required.includes(id)?' · 必带':'');"
    ]
  ]
};
