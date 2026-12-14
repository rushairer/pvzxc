// Exact source changes authorized for R95 gameplay additions. This is used by
// historical hash guards to remove only the new, scoped gameplay additions.
export const R95_SOURCE_EDITS={
  "src/model.js": [
    [
      "const threepeaterStats=SEEDS.find(p=>p.id==='threepeater');\nexport const RECIPES = Object.freeze([",
      "export const RECIPES = Object.freeze(["
    ],
    [
      "  f('fivepeater','五线射手',['threepeater','threepeater'],{icon:'fivepeater',hp:threepeaterStats.hp,damage:threepeaterStats.damage,interval:threepeaterStats.interval,cooldown:threepeaterStats.cooldown,laneReach:2,xcOriginal:true,ultimate:false},'新刺版原创普通融合：三线射手＋三线射手，每1.5秒同时向本行及上下各两行发射20伤害豌豆，边界只射击草坪实际存在的行。'),\n  f('repeater','双发射手'",
      "  f('repeater','双发射手'"
    ]
  ],
  "src/engine.js": [
    [
      "import {ALL_TRAVEL_LEVELS} from './levels.js';\nimport {validateAdventureDeck} from './r95-adventure-deck.js';",
      "import {ALL_TRAVEL_LEVELS} from './levels.js';"
    ],
    [
      "export function newAdventure(id=ADVENTURE_ONE.id,xcOriginal=false,deckIds=null,progress=null){",
      "export function newAdventure(id=ADVENTURE_ONE.id,xcOriginal=false){"
    ],
    [
      " s.adventureDeckIds=deckIds===null?null:validateAdventureDeck(level,deckIds,s.xcOriginal,progress);\n s.decks=(s.adventureDeckIds||adventureOriginalDeck(level,s.xcOriginal)).map(id=>{const p=getPlant(id);if(!p)throw new Error('未注册卡牌 '+id);return p;});",
      " s.decks=adventureOriginalDeck(level,s.xcOriginal).map(id=>{const p=getPlant(id);if(!p)throw new Error('未注册卡牌 '+id);return p;});"
    ],
    [
      "const ids=s.adventureDeckIds||adventureOriginalDeck(getAdventureLevel(s.levelId),s.xcOriginal);s.decks=",
      "const ids=adventureOriginalDeck(getAdventureLevel(s.levelId),s.xcOriginal);s.decks="
    ],
    [
      "const reach=spec.laneReach??(spec.triple?1:0);\n const rows=Array.from({length:2*reach+1},(_,i)=>row-reach+i).filter(r=>r>=0&&r<boardFor(s).rows);",
      "const rows=spec.triple?[row-1,row,row+1].filter(r=>r>=0&&r<boardFor(s).rows):[row];"
    ],
    [
      "Math.abs(z.row-r)<=(spec.laneReach??(spec.triple?1:0))&&",
      "(spec.triple?Math.abs(z.row-r)<=1:z.row===r)&&"
    ]
  ],
  "src/levels.js": [
    [
      "'twin-sun','triple-sun','threepeater','fivepeater','scaredy'",
      "'twin-sun','triple-sun','scaredy'"
    ]
  ],
  "src/save.js": [
    [
      "...(getAdventureLevel(s.levelId)?.conveyor?{conveyorTimer:s.conveyorTimer}:{}),\n  ...(s.mode==='adventure'&&Array.isArray(s.adventureDeckIds)?{adventureDeckIds:s.adventureDeckIds.slice()}:{}),",
      "...(getAdventureLevel(s.levelId)?.conveyor?{conveyorTimer:s.conveyorTimer}:{}),"
    ],
    [
      "newAdventure(raw.levelId,raw.xcOriginal===true,Array.isArray(raw.adventureDeckIds)?raw.adventureDeckIds:null):travel?",
      "newAdventure(raw.levelId,raw.xcOriginal===true):travel?"
    ]
  ]
};
