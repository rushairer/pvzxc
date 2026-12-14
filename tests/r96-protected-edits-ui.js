export const R96_UI_EDITS={
  "src/main.js": [
    [
      "import {GIANT_RECIPES,fusionCardCount} from './r82-giants.js';\nimport {newSandbox,sandboxSetCard,spawn,ZOMBIE_TYPES} from './engine.js';\nimport {R96_TRAITS,statFor} from './r96-combat.js';\nimport {fusionGraph,allR96Plants} from './r96-fusion-tree.js';",
      "import {GIANT_RECIPES,fusionCardCount} from './r82-giants.js';"
    ],
    [
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE}",
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE}"
    ],
    [
      "MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,mergeMysteryPlants",
      "MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,mergeMysteryPlants"
    ],
    [
      "[CHERRY_EMPEROR,'mysteryCherryEmperor'],[CHERRY_SPIKE_EMPEROR,'mysterySpikeEmperor']];",
      "[CHERRY_EMPEROR,'mysteryCherryEmperor']];"
    ],
    [
      "[CHERRY_MYSTERY_CHALLENGE,'cherryChallengeStart','cherryChallengeResume'],[SPIKE_MYSTERY_CHALLENGE,'spikeChallengeStart','spikeChallengeResume']];",
      "[CHERRY_MYSTERY_CHALLENGE,'cherryChallengeStart','cherryChallengeResume']];"
    ],
    [
      "if(game&&!game.sandbox&&game.phase==='playing')try{if(game.mode==='adventure')",
      "if(game&&game.phase==='playing')try{if(game.mode==='adventure')"
    ],
    [
      "scene='menu';game=null;refreshSandboxTools();refreshSleepPlanting();",
      "scene='menu';game=null;refreshSleepPlanting();"
    ],
    [
      "scene='playing';refreshSandboxTools();refreshSleepPlanting();",
      "scene='playing';refreshSleepPlanting();"
    ],
    [
      "notify(game.sandbox?game.sandbox.level.name+' · 不写入正式存档':game.mode==='adventure'?getAdventureLevel(game.levelId).name",
      "notify(game.mode==='adventure'?getAdventureLevel(game.levelId).name"
    ],
    [
      "scene='result';refreshSandboxTools();refreshMysterySlot();game.shake=0;",
      "scene='result';refreshMysterySlot();game.shake=0;"
    ],
    [
      " if(game.sandbox){heading.textContent=game.sandbox.level.name+(game.phase==='won'?' · 通关！':' · 防线失守');description.textContent='击败 '+game.kills+' 只僵尸。本次测试不写入正式存档。';overlay.classList.add('is-visible');return;}\n if(game.classic){try{saveTravel(game);}catch{}showClassicReward();return;}",
      " if(game.classic){try{saveTravel(game);}catch{}showClassicReward();return;}"
    ],
    [
      "t+(R96_TRAITS[t]?' · '+R96_TRAITS[t]:t==='临时补种'?' · 冷却中双倍阳光种植，冷却不变':'')",
      "t+(t==='临时补种'?' · 冷却中双倍阳光种植，冷却不变':'')"
    ],
    [
      "function writeSave(slot){\n if(game?.sandbox){notify('实验室和自定义关卡不写入正式存档');return;}\n",
      "function writeSave(slot){\n"
    ],
    [
      "function openSave(){\n if(game?.sandbox&&scene==='playing'){notify('请先返回主菜单再读取正式存档');return;}\n cancelDrag();",
      "function openSave(){\n cancelDrag();"
    ],
    [
      "function autosave(){\n if(!game||game.sandbox||scene!=='playing'||game.phase!=='playing')return;",
      "function autosave(){\n if(!game||scene!=='playing'||game.phase!=='playing')return;"
    ],
    [
      "$('toMenu').addEventListener('click',menu);\n\n // R96 isolated testing controls and fusion tree.\nconst sandboxPanel=$('sandboxPanel'),statsPanel=$('plantStatsPanel'),setupPanel=$('sandboxSetup');\nconst plantCatalog=allR96Plants();\nfunction option(select,value,label){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);}\nfor(const item of plantCatalog){option($('labPlant'),item.id,item.name);option($('treePlant'),item.id,item.name);}\nfor(const [id,z] of Object.entries(ZOMBIE_TYPES)){option($('labZombie'),id,z.name);option($('customEnemies'),id,z.name);}\nfor(let n=0;n<10;n++)option($('labCardSlot'),String(n),'卡槽 '+(n+1));\nfor(let n=0;n<6;n++)option($('labRow'),String(n),'第 '+(n+1)+' 行');\nlet sandboxKind='lab',statsRefresh=0;\nfunction refreshSandboxTools(){\n const playing=!!game&&scene==='playing';$('labToolsButton').hidden=!(playing&&game.sandbox?.kind==='lab');\n $('plantStatsButton').hidden=!playing;\n if(!playing||!game?.sandbox)sandboxPanel.hidden=true;\n if(!playing)statsPanel.hidden=true;\n}\nfunction openSandbox(kind){\n sandboxKind=kind;setupPanel.hidden=false;$('sandboxSetupTitle').textContent=kind==='lab'?'实验室设置':'自定义关卡设置';\n $('customFields').hidden=kind==='lab';$('sandboxSetupInfo').textContent=kind==='lab'?'无限阳光、无卡牌冷却；进入后可更换任意卡牌与手动召唤僵尸。':'选择地图、旗帜、僵尸数量、初始阳光与出怪种类；独立战场，不写入正式存档。';\n}\n$('labStart').addEventListener('click',()=>openSandbox('lab'));\n$('customStart').addEventListener('click',()=>openSandbox('custom'));\n$('sandboxSetupClose').addEventListener('click',()=>{setupPanel.hidden=true;});\n$('sandboxBegin').addEventListener('click',()=>{\n const enemies=Array.from($('customEnemies').options||[]).filter(o=>o.selected).map(o=>o.value);\n const map=$('sandboxMap').value||'day';\n const deckIds=['sun','pea','wall','cherry','threepeater','fivepeater','puff','lilypad','flowerpot','ice-shroom'];\n const s=newSandbox(sandboxKind,{map,flags:Number($('customFlags').value),spawnCount:Number($('customCount').value),interval:Number($('customInterval').value),sun:Number($('customSun').value),enemies,deckIds});\n setupPanel.hidden=true;start(s);\n if(sandboxKind==='lab')sandboxPanel.hidden=false;\n});\n$('labToolsButton').addEventListener('click',()=>{sandboxPanel.hidden=!sandboxPanel.hidden;statsPanel.hidden=true;});\n$('labToolsClose').addEventListener('click',()=>{sandboxPanel.hidden=true;});\n$('labPlantSearch').addEventListener('input',()=>{const q=$('labPlantSearch').value.trim();$('labPlant').replaceChildren();for(const p of plantCatalog)if((p.name+' '+p.id).includes(q))option($('labPlant'),p.id,p.name);});\n$('labChangeCard').addEventListener('click',()=>{if(sandboxSetCard(game,$('labPlant').value,Number($('labCardSlot').value)))notify('实验室卡槽已更换：'+getPlant($('labPlant').value).name);});\n$('labSpawn').addEventListener('click',()=>{if(game?.sandbox?.kind!=='lab'||scene!=='playing')return;const row=Math.min(boardFor(game).rows-1,Number($('labRow').value)||0),type=$('labZombie').value,n=Math.max(1,Math.min(20,Number($('labCount').value)||1));for(let i=0;i<n;i++)spawn(game,row,type,Math.min(1600,BOARD.x+boardFor(game).w+20+i*15));notify('实验室已召唤 '+n+' 只 '+ZOMBIE_TYPES[type]?.name);});\n$('labClearZombies').addEventListener('click',()=>{if(game?.sandbox?.kind==='lab'){game.zombies=[];game.deadZombies=[];game.bullets=game.bullets.filter(b=>!b.hostile);}});\nfunction renderStats(){\n if(!game||statsPanel.hidden)return;\n const root=$('plantStatsList'),live=[];\n const seen=new Set();\n for(let r=0;r<game.grid.length;r++)for(let c=0;c<game.grid[r].length;c++){const p=game.grid[r][c];if(!p||seen.has(p))continue;seen.add(p);const v=statFor(game,p);live.push('第'+(r+1)+'行 '+(c+1)+'列 · '+p.name+'：伤害 '+Math.round(v.damage)+' / 击杀 '+v.kills+' / 阳光 '+Math.round(v.sun));}\n const liveIds=new Set([...seen].map(p=>p.r96Id));for(const [id,v] of Object.entries(game.r96Stats||{}))if(!liveIds.has(Number(id))&&(v.damage||v.kills||v.sun))live.push('已离场 · '+(getPlant(v.plantId)?.name||v.plantId)+'：伤害 '+Math.round(v.damage)+' / 击杀 '+v.kills+' / 阳光 '+Math.round(v.sun));\n const content=live.length?live.join('\\n'):'暂无植物';if(root.textContent!==content)root.textContent=content;\n}\n$('plantStatsButton').addEventListener('click',()=>{statsPanel.hidden=!statsPanel.hidden;sandboxPanel.hidden=true;renderStats();});\n$('plantStatsClose').addEventListener('click',()=>{statsPanel.hidden=true;});\nfunction renderTree(id){\n const root=$('fusionTreeResults');root.replaceChildren();if(!getPlant(id))return;\n $('treePlant').value=id;const graph=fusionGraph(id);\n for(const [title,rows] of [['合成此植物的配方',graph.incoming],['使用此植物的后续融合',graph.outgoing]]){\n  const label=document.createElement('strong');label.textContent=title+'（'+rows.length+'）';root.append(label);\n  if(!rows.length){const a=document.createElement('p');a.textContent='无记录';root.append(a);}\n  for(const row of rows){const entry=document.createElement('div');entry.className='tree-route';\n   const part=(pid)=>{const b=document.createElement('button');b.type='button';b.className='tool-button';b.textContent=getPlant(pid)?.name||pid;b.disabled=!getPlant(pid);b.addEventListener('click',()=>renderTree(pid));return b;};\n   row.inputs.forEach((pid,i)=>{if(i)entry.append(' + ');entry.append(part(pid));});entry.append(' → ',part(row.id));if(row.unavailable)entry.append('（尚未开放）');root.append(entry);\n  }\n }\n}\n$('treePlant').addEventListener('change',()=>renderTree($('treePlant').value));\n$('treeSearch').addEventListener('input',()=>{const q=$('treeSearch').value.trim();$('treePlant').replaceChildren();for(const p of plantCatalog)if((p.name+' '+p.id).includes(q))option($('treePlant'),p.id,p.name);renderTree($('treePlant').value);});\n$('fusionTreeOpen').addEventListener('click',()=>{$('fusionTreePanel').hidden=!$('fusionTreePanel').hidden;if(!$('fusionTreePanel').hidden)renderTree($('treePlant').value||'pea');});\n",
      "$('toMenu').addEventListener('click',menu);"
    ],
    [
      "if(game&&scene==='playing'){syncSpecialAim();refreshMysterySlot();if(!statsPanel.hidden&&now-statsRefresh>=500){statsRefresh=now;renderStats();}}",
      "if(game&&scene==='playing'){syncSpecialAim();refreshMysterySlot();}"
    ]
  ],
  "index.html": [
    [
      "WEB · 0.3 正式版 · R96",
      "WEB · 0.3 正式版 · R95"
    ],
    [
      "<button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\"",
      "<button class=\"plain-button\" id=\"headerHelp\""
    ],
    [
      "<button id=\"mysteryCherryEmperor\" type=\"button\" hidden>樱桃帝瓜</button><button id=\"mysterySpikeEmperor\" type=\"button\" hidden>樱桃帝刺</button>",
      "<button id=\"mysteryCherryEmperor\" type=\"button\" hidden>樱桃帝瓜</button>"
    ],
    [
      "   </section>\n   <section class=\"aux-panel\" id=\"sandboxPanel\" hidden aria-label=\"实验室工具\"><div class=\"aux-panel-head\"><strong>实验室 · 自由测试</strong><button id=\"labToolsClose\" type=\"button\">×</button></div><div class=\"r96-controls\"><label>搜索植物 <input id=\"labPlantSearch\" type=\"search\" placeholder=\"植物名称\"></label><label>植物 <select id=\"labPlant\"></select></label><label>卡槽 <select id=\"labCardSlot\"></select></label><button id=\"labChangeCard\" type=\"button\">更换卡牌</button><label>僵尸 <select id=\"labZombie\"></select></label><label>行 <select id=\"labRow\"></select></label><label>数量 <input id=\"labCount\" type=\"number\" min=\"1\" max=\"20\" value=\"1\"></label><button id=\"labSpawn\" type=\"button\">召唤僵尸</button><button id=\"labClearZombies\" type=\"button\">清除僵尸</button></div></section>\n   <section class=\"aux-panel\" id=\"plantStatsPanel\" hidden aria-label=\"单株植物统计\"><div class=\"aux-panel-head\"><strong>植物统计 · 每株独立记录</strong><button id=\"plantStatsClose\" type=\"button\">×</button></div><pre id=\"plantStatsList\" style=\"white-space:pre-wrap;font:inherit;max-height:45vh;overflow:auto\"></pre></section>\n  </header>",
      "   </section>\n  </header>"
    ],
    [
      "72只主波僵尸 · 樱桃帝瓜、樱桃窝瓜必带 · 推荐樱桃炸弹、窝瓜、二级樱桃炸弹 · 通关解锁樱桃帝瓜。</p><div class=\"mode-grid\"><button class=\"action-button primary\" id=\"spikeChallengeStart\" type=\"button\">▶ 神秘挑战 · 樱桃帝刺（3旗）</button><button class=\"action-button\" id=\"spikeChallengeResume\" type=\"button\">继续樱桃帝刺挑战</button></div><p>72只主波僵尸 · 樱桃帝刺、樱桃地刺必带 · 通关解锁樱桃帝刺。</p></details>",
      "72只主波僵尸 · 樱桃帝瓜、樱桃窝瓜必带 · 推荐樱桃炸弹、窝瓜、二级樱桃炸弹 · 通关解锁樱桃帝瓜。</p></details>"
    ],
    [
      "<button class=\"action-button secondary\" id=\"secondaryAction\" type=\"button\">✦ 融合图鉴</button><button class=\"action-button secondary\" id=\"labStart\" type=\"button\">实验室模式</button><button class=\"action-button secondary\" id=\"customStart\" type=\"button\">自定义关卡</button>",
      "<button class=\"action-button secondary\" id=\"secondaryAction\" type=\"button\">✦ 融合图鉴</button>"
    ],
    [
      "    <div class=\"classic-reward\" id=\"sandboxSetup\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"sandboxSetupTitle\"><div><h2 id=\"sandboxSetupTitle\">实验室设置</h2><p id=\"sandboxSetupInfo\"></p><div class=\"r96-controls\"><label>地图 <select id=\"sandboxMap\"><option value=\"day\">白天</option><option value=\"night\">黑夜</option><option value=\"pool\">泳池</option><option value=\"fog\">迷雾</option><option value=\"roof\">屋顶</option></select></label><div id=\"customFields\" class=\"r96-controls\"><label>旗帜 <input id=\"customFlags\" type=\"number\" min=\"1\" max=\"10\" value=\"3\"></label><label>初始阳光 <input id=\"customSun\" type=\"number\" min=\"0\" max=\"999999\" value=\"1000\"></label><label>僵尸总数 <input id=\"customCount\" type=\"number\" min=\"1\" max=\"300\" value=\"60\"></label><label>出怪间隔（秒） <input id=\"customInterval\" type=\"number\" min=\"1\" max=\"60\" value=\"6\"></label><label>出现的僵尸（可多选）<select id=\"customEnemies\" multiple size=\"5\"></select></label></div><button class=\"action-button primary\" id=\"sandboxBegin\" type=\"button\">进入战场</button><button class=\"action-button\" id=\"sandboxSetupClose\" type=\"button\">取消</button></div></div></div>\n    <div class=\"classic-reward\" id=\"classicReward\"",
      "    <div class=\"classic-reward\" id=\"classicReward\""
    ],
    [
      "<button class=\"tool-button\" id=\"fusionTreeOpen\" type=\"button\">展开融合图鉴树</button><section id=\"fusionTreePanel\" hidden><div class=\"r96-controls\"><label>搜索植物 <input id=\"treeSearch\" type=\"search\"></label><label>选择植物 <select id=\"treePlant\"></select></label></div><div id=\"fusionTreeResults\" class=\"r96-tree\"></div></section><div class=\"guide-section-title\">融合配方检索</div>",
      "<div class=\"guide-section-title\">融合配方检索</div>"
    ],
    [
      "<style>.r96-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.r96-controls label{display:flex;gap:5px;align-items:center;max-width:100%;flex-wrap:wrap}.r96-controls select,.r96-controls input{max-width:100%;min-width:0;padding:5px}.r96-controls input[type=number]{width:85px}.r96-controls button{padding:6px 10px}.r96-tree{display:grid;gap:7px;max-height:320px;overflow:auto;padding:8px 0}.tree-route{display:flex;flex-wrap:wrap;align-items:center;gap:4px}.tree-route button{font-size:12px;min-height:28px;padding:4px 7px}#sandboxSetup>div{max-height:86%;overflow:auto}#sandboxPanel{max-height:55vh;overflow:auto}#customFields[hidden]{display:none}</style>\n</head>",
      "</head>"
    ]
  ],
  "src/render.js": [
    [
      "import {drawFivepeater} from './r95-fivepeater-art.js';\nimport {isR96Art,drawR96Plant} from './r96-plant-art.js';",
      "import {drawFivepeater} from './r95-fivepeater-art.js';"
    ],
    [
      "if(isR96Art(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR96Plant(c,p,time,prefersReducedMotion);c.restore();return;}\n if(p.id==='fivepeater'){c.save();",
      "if(p.id==='fivepeater'){c.save();"
    ],
    [
      "(isR96Art(item.id)||item.id==='fivepeater'||isR94Art(item.id)||",
      "(item.id==='fivepeater'||isR94Art(item.id)||"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike','fivepeater'",
      "const dedicated=new Set(['fivepeater'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[96,id=>['ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike'].includes(id)],[95,",
      "const routeChecks=[[95,"
    ],
    [
      "if(['ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R96 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='fivepeater')return Object.freeze",
      "if(p.id==='fivepeater')return Object.freeze"
    ]
  ]
};
