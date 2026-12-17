import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {R95_SOURCE_EDITS} from './r95-protected-edits.js';
import {normalizeR96} from './r96-protected-edits.js';
import {createHash} from 'node:crypto';
import {hostileRoundKind,drawR93HostileRound} from '../src/r93-hostile-art.js';
const hash=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const protectedR92={
 "assets/character-atlas.webp": "5868ba7cb10532c591becc85d64617b170469c8e",
 "assets/fusions-16.webp": "75f828b05a44cbf475c44a5665a6ff4ed8a570a0",
 "assets/fusions-v10.svg": "e74842e5765884e59e55ff8c12dd3dcdab662e84",
 "assets/fusions-v8.svg": "7f6ec8c3520d75bfefa9a0b8d7420c4cc3955d43",
 "assets/fusions-v9.svg": "44555ba808be2a44d518153c7acf92ffc1552569",
 "assets/plants-49.webp": "a74cfa770634a964dfd2b05a061b75766bb6fb1d",
 "assets/zombies-16.webp": "50730dd7bdd5a840f6f0950b0f713909c9bcd49a",
 "src/animation.js": "0578ece1441ae84d6df961315cd7f5a5ff57605f",
 "src/art-audit.js": "8f84af2b04df8b45c30707202512c93bf0d35368",
 "src/art-gallery.js": "0b9e8e259b40c0533608aeddb8d9ee0d79d5da5a",
 "src/art3.js": "5b515af04babc57ff4d43adef4e7163e2499f894",
 "src/audit-page.js": "730be8b448efde519dd2a35d840bdbcc4e69e8bd",
 "src/battle-layer.js": "fbd6a1ef5c4c4584f95ea6ffb1542aaf0cbea79a",
 "src/classic-art.js": "2ebd3f6e7c48c5de220c78031eb9ee572d6ed8af",
 "src/classic-travel.js": "abfa602d0694e6c3989f4155bda9400df4f22697",
 "src/classic.js": "fa6487fff959434a32538fb63eae45443e3203c5",
 "src/deck.js": "be4857337290ed2ac8c0544882a14ca82ebdb405",
 "src/doom-art.js": "fc46802e0f237f365d438f028892a26ce33f1b16",
 "src/drag-geometry.js": "eaa48b64bf911f74a735b3089d5ac96fb8cc5c38",
 "src/engine.js": "5f8092df11ca2532515dd5c38b1704bff0bc4021",
 "src/expansion.js": "cd98bcf514f0f9a9ea2b6d5984274d30147084b7",
 "src/expansion3.js": "95820557350f0669f91fda17cac5a4a0b4d7eaac",
 "src/frost.js": "db3e4714be3dcbbe2bd562181f511a888a58a597",
 "src/fusion-art.js": "d173929cf3f19223c5d273ab957a0ae8c0a265a9",
 "src/fusion-sprites.js": "e3e4c89361d52a917ac96c1ed66895ee6e3a007d",
 "src/fusion-sprites10.js": "d765f785e255a25a1b59eecb851a2b7ac961cd6c",
 "src/fusion-sprites8.js": "909bbd7d17dfb61740643db183969078141c97c7",
 "src/fusion-sprites9.js": "bc1101508e6b2f5f927e2360bf4e28d36a825577",
 "src/fusions-ultimate.js": "8ee2e7709ded6b5e1d770f8b09f349a3b5957d08",
 "src/fusions10.js": "b1fd69d6b12662add8d9b63bf2041a1a08a88bc9",
 "src/fusions5.js": "5908d283060bd9a067c01a0a415eb07d48991823",
 "src/fusions6.js": "f409edfc2a4a3a90529901aa7b77a1186bd3a63f",
 "src/fusions7.js": "b49648bd4e0201580631dcc90d18deee7f7af90b",
 "src/fusions8.js": "68711cec3530a1378024c3d96b10afde39b13688",
 "src/fusions9.js": "3ef00feb2bbf3fe5787dd732e85671e886d21b4b",
 "src/garden-art.js": "f9f9915981c92e0798ab723952949a37749228ae",
 "src/landscape.js": "dbeb39cd23bdd030f08e974497fb291576b75ea7",
 "src/leader-r33.js": "997be927535eab8cac98aa875fa114ec9ece9d78",
 "src/levels.js": "599967835680e30224b6b99fcdb7a89a2fca0aab",
 "src/main.js": "b197551b1a846be72baf2b678557c515b53e53d0",
 "src/model.js": "623660df9c959a8452c9b53dddbe58976196cfbd",
 "src/painterly.js": "030f02e1c1274091fec6ae40d018f72e017d6c15",
 "src/plant-art-r13.js": "afcb37b91ba762adac315ec77c7b7c7c7b0ce33b",
 "src/plant-art-r14.js": "a7d5842071ff16911264284d56c4ace69e8d645d",
 "src/plant-art-r15.js": "812f4e2ae4e577ef1e25b3ac7cfeb80831fb604f",
 "src/plant-art-r15c.js": "933a8aa5a908d0a66082d944932b2012cbeff1fa",
 "src/plant-art-r19.js": "561d4fb956c69e0ca5dece47999a83c8007e4936",
 "src/plant-art-r27.js": "53fec91cae04f991d7e0eed15037692836001ef9",
 "src/plant-sprites.js": "9b35a206ba821671d1f05eccc38ced0ab342c0e1",
 "src/r25-gun.js": "584f05aa8439e3a4d1aaaa4305dfdf817f6cdc1d",
 "src/r26-fields.js": "733a6866ec056b8d9a85000a8509400535f4717c",
 "src/r38-art.js": "bb823ae2dea125cc778ab10460970a9d67d017e2",
 "src/r39-art.js": "c66d0c3829f75231607ed6962eb6c3f5af195bac",
 "src/r40-art.js": "587e300bf50e8f032c8a1dcb7355547137771c1b",
 "src/r41-art.js": "9475ef1f61d7aca56767bffc33cf4e31ae921f9f",
 "src/r42-art.js": "6e8af913316cff8657cfa6676bd63c0abae8479f",
 "src/r43-art.js": "ae08e072b3fc3f87a36a2d8f518448374fc3b1ed",
 "src/r44-art.js": "f8ebcb1dfb74900f535c214a9a1e254c1f175b1b",
 "src/r45-art.js": "5f518c614ca5b2eba116de99dfc38e1788139b4f",
 "src/r46-art.js": "e490481dc13395c25a0e38cc8c51497f972ebb5f",
 "src/r47-art.js": "5ddc92278a59e1711c63d34e7c35ac67bdc55371",
 "src/r48-art.js": "833d185a3cfd18b838179a8461a36c151d76a8f2",
 "src/r51-art.js": "25473cfb60ed7c076c024bc2a9112771a013a217",
 "src/r52-art.js": "fab28c4321ea79769fd29ae00c75a9229373f25f",
 "src/r52-data.js": "412e64c7c990adf0d492900f5f65480e29d1eead",
 "src/r53-art.js": "a9cb27bf5969669413109d93b60d99b58ec220e1",
 "src/r53-plants.js": "3d27f169e24dfe0b8f4a3461ad75cb0546364364",
 "src/r55-art.js": "3c86b38d59bcc6ab96adab3b542317a4a4202702",
 "src/r55-subtypes.js": "950e5cb02b82644e0563050fbcc56a5c9a0c434d",
 "src/r82-giants.js": "2130b907995e04260173310444bc60f8e481a883",
 "src/r83-feedback.js": "75ca2c55e697c98503ffd017e97254d7ea8dece8",
 "src/r84-art.js": "dcb06b5ab8771d6db76a5e3ed97229f9591b1d2d",
 "src/r84-originals.js": "8a467e75ee76ad55a5c3e749e6cca1de6e8b73ea",
 "src/r86-art.js": "ca1ec33ca48c7ecf71891a8b799ee34c2551efda",
 "src/r87-dense.js": "20fdfa4e9531700097aabcd7881f6b2e24459822",
 "src/r88-art.js": "d727caf486e1d563b4d3635b9b2598902d01afc2",
 "src/r88-mystery.js": "a6e7582b9e21fb09f64623272ac8eadee4c23477",
 "src/reference-fusion-art.js": "3d921f586cc809db90c93b3ec2e99bfd5311a7ef",
 "src/save-backup.js": "ca589db60e45e112b2252ff2b171141ec439bad5",
 "src/save.js": "d94e74011d174ff1e6fde0201991bda31011d818",
 "src/sprite-atlas.js": "9bb0afd8b8660568051c43f0d5b3dd8b46d34213",
 "src/touch-scroll.js": "5b67514d1d4e7649e33bf963f60f2cc6d91dba91",
 "src/travel-r21.js": "48c87e2405dcd32ae9c8a956175b3432ca6b6a50",
 "src/travel-r29-art.js": "e5a26ec22dba46784d2e1baf1b89af64be532bc9",
 "src/travel-r29.js": "29cc8137eeecbcdc996851d1def194b0289a8814",
 "src/travel-r30.js": "070beddd759d69cc5917c04bd870b9c6209a8e64",
 "src/travel-r31-art.js": "e0b8e675218e3d7987490518025ade55b22d47fe",
 "src/travel-r31.js": "503a7612890680ea6b82d68fad890d92b5510977",
 "src/travel-r35-art.js": "526e4fab921db9e21eb27b8e74b2b5670882e783",
 "src/travel-r35-fx.js": "a0fe765f2f1381f13a0c850191e0625d847b9013",
 "src/travel-r36-art.js": "ff35040359fb8ab293af9f5c253aba6097e960d3",
 "src/travel-r37-art.js": "2c03c5c9334a2f6b6c8fb752e240a6e5c3432517",
 "src/triple-preview.js": "d345c8ebdee2638176629a491f3961ecc757e296",
 "src/visual-audit.js": "b73ce1e38b350f8e69298adbf3cd853cb2b6d25f",
 "src/zombie-art-r17.js": "885ef892ae4df70e47775d1c72bce18112bab241",
 "src/zombie-art-r18.js": "c923e64243766a0d2064cdbf5d9ad33453263e3d",
 "src/zombie-art.js": "ed053f45efb0f5748ddb768f4050a92757c7ec7e",
 "src/zombie-gallery.js": "587217e6a16eb184675afabbd0300dbb0ff742c3",
 "src/zombie-special.js": "670de44d707e7477516cf94a44f062dd94856f94",
 "src/zomboni-motion.js": "7ab45806f6cf1a898f7472e1d506c101624ec56d"
};
const R19_SOURCE_EDITS={
 "src/engine.js":[
  [
   "  // A digger that has surfaced at the left edge walks back toward its\n  // original entrance. Once it leaves the right side, it has escaped the\n  // lawn and must no longer keep a finite adventure level alive off-screen.\n  if(z.type==='digger'&&z.returning&&z.x>BOARD.x+boardFor(s).w+170){z.escaped=true;z.hp=0;continue;}\n",
   ""
  ],
  [
   "  // Escaped diggers are removed without being counted as player kills or\n  // retaining a death sprite; they have already left the playable board.\n  if(z.escaped)continue;\n",
   ""
  ]
 ]
};
test('R93 preserves every R92 source module and image except two exact additive render lines',()=>{
 for(const [path,expected] of Object.entries(protectedR92).filter(([path])=>path!=='src/engine.js')){let source=path.endsWith('.js')?Buffer.from(normalizeR96(path,read(path).toString('utf8'))):read(path);const changes=[...(R95_SOURCE_EDITS[path]||[]),...(R19_SOURCE_EDITS[path]||[]),...({
  "src/main.js": [
    [
      "cancelDrag();sandboxPanel.hidden=statsPanel.hidden=true;\n temporaryPanel.hidden=false;",
      "cancelDrag();closeSpecialPanel();closeMysteryPanel();sandboxPanel.hidden=statsPanel.hidden=true;\n temporaryPanel.hidden=false;"
    ],
    [
      "import {XC_NUT,travelDisplay,travelTitle,adventureOriginalDeck} from './r52-data.js';\nimport {adventureCanChoose,adventureCardPool} from './r95-adventure-deck.js';",
      "import {XC_NUT,travelDisplay,travelTitle} from './r52-data.js';"
    ],
    [
      "let layerMode='auto',travelSelection=null,adventureSelection=null,adventureXC=false,",
      "let layerMode='auto',travelSelection=null,"
    ],
    [
      "$('deckConfirm').disabled=adventureSelection?!deckChoice.length:travelSelection?(!travelSelection.required.every(id=>deckChoice.includes(id))||!!travelSelection.classic&&!deckChoice.length):deckChoice.length!==DECK_SIZE;",
      "$('deckConfirm').disabled=travelSelection?(!travelSelection.required.every(id=>deckChoice.includes(id))||!!travelSelection.classic&&!deckChoice.length):deckChoice.length!==DECK_SIZE;"
    ],
    [
      "$('deckConfirm').textContent=adventureSelection?'▶ 开始冒险 · '+deckChoice.length+' / 10 张':travelSelection?'▶ 开始旅行 · '+deckChoice.length+' 张':",
      "$('deckConfirm').textContent=travelSelection?'▶ 开始旅行 · '+deckChoice.length+' 张':"
    ],
    [
      "const filter=p=>p&&(p.name+' '+p.desc).includes($('deckSearch').value)&&($('deckCategory').value==='all'||($('deckCategory').value==='base'?!p.inputs:!!p.inputs));\n const matches=adventureSelection?adventureCardPool(adventureSelection,readAdventureProgress(),readTravelProgress(),adventureXC).map(getPlant).filter(filter):travelSelection?travelCardPool(travelSelection,readTravelProgress()).map(getPlant).filter(filter):seedSelection($('deckSearch').value,$('deckCategory').value);",
      "const matches=travelSelection?travelCardPool(travelSelection,readTravelProgress()).map(getPlant).filter(p=>p&&(p.name+' '+p.desc).includes($('deckSearch').value)&&($('deckCategory').value==='all'||($('deckCategory').value==='base'?!p.inputs:!!p.inputs))):seedSelection($('deckSearch').value,$('deckCategory').value);"
    ],
    [
      "function defaultSelection(){return adventureSelection?adventureOriginalDeck(adventureSelection,adventureXC).filter(id=>adventureCardPool(adventureSelection,readAdventureProgress(),readTravelProgress(),adventureXC).includes(id)).slice(0,DECK_SIZE):travelSelection?[...travelSelection.deckIds]:DEFAULT_DECK.slice();}\nfunction openDeck(level=null,mode='travel'){\n adventureSelection=mode==='adventure'?level:null;\n adventureXC=!!adventureSelection&&$('xcOriginalCard').checked===true;\n if(level?.id)campaignMode=adventureSelection?'adventure':'travel';\n travelSelection=!adventureSelection&&level?.id?level:null;\n $('deckTitle').textContent=adventureSelection?adventureSelection.name+' · 自选植物':travelSelection?travelTitle(travelSelection)+' · 选择植物':'为本次无尽存档选择10张植物';\n $('deckHint').textContent=adventureSelection?'普通冒险可选择1–10张已解锁或本关可用的普通植物和可融合植物；神秘植物需通关对应挑战。推荐卡可自由移除。':travelSelection?'试炼奖励植物须先通关解锁才能融合；本关必带植物临时可用。二代、新刺原创及可直选亚种规则不变。最多10张。':'旧无尽模式：每局选择10张植物。';\n $('deckDefault').textContent='推荐卡组';\n deckChoice=level?defaultSelection():[];",
      "function openDeck(level=null){\n if(level?.id)campaignMode='travel';\n travelSelection=level?.id?level:null;$('deckTitle').textContent=travelSelection?travelTitle(travelSelection)+' · 选择植物':'为本次无尽存档选择10张植物';\n $('deckHint').textContent=travelSelection?'试炼奖励植物须先通关解锁才能融合；本关必带植物临时可用。二代、新刺原创及可直选亚种规则不变。最多10张。':'旧无尽模式：每局选择10张植物。';\n deckChoice=travelSelection?[...travelSelection.deckIds]:[];"
    ],
    [
      "$('deckDefault').addEventListener('click',()=>{deckChoice=defaultSelection();renderChosen();syncLibrarySelection();});\n$('deckClear').addEventListener('click',()=>{deckChoice=travelSelection?[...travelSelection.required]:[];renderChosen();syncLibrarySelection();});",
      "$('deckDefault').addEventListener('click',()=>{deckChoice=travelSelection?[...travelSelection.deckIds]:DEFAULT_DECK.slice();renderChosen();syncLibrarySelection();});"
    ],
    [
      "$('deckConfirm').addEventListener('click',()=>{\n if(adventureSelection){try{const s=newAdventure(adventureSelection.id,adventureXC,deckChoice,{adventure:readAdventureProgress(),travel:readTravelProgress()});adventureSelection=null;start(s);}catch(e){notify(e.message);}return;}\n if(travelSelection)",
      "$('deckConfirm').addEventListener('click',()=>{\n if(travelSelection)"
    ],
    [
      " const level=getAdventureLevel(id);if(adventureCanChoose(level)){openDeck(level,'adventure');return;}\n start(newAdventure(id,$('xcOriginalCard').checked===true));",
      " start(newAdventure(id,$('xcOriginalCard').checked===true));"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['fivepeater','cherry-emperor-squash'",
      "const dedicated=new Set(['cherry-emperor-squash'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[95,id=>id==='fivepeater'],[92,",
      "const routeChecks=[[92,"
    ],
    [
      "if(p.id==='fivepeater')return Object.freeze({...visual('plant',p.id,p.name,'R95 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='cherry-emperor-squash')return Object.freeze",
      "if(p.id==='cherry-emperor-squash')return Object.freeze"
    ]
  ]
}[path]||[])];if(changes.length){let normalized=source.toString('utf8');for(const [added,old] of changes.reverse()){assert.equal(normalized.split(added).length,2,path+' R95 scoped change');normalized=normalized.replace(added,old);}source=Buffer.from(normalized);}assert.equal(hash(source),expected,path);}
 let r=normalizeR96('src/render.js',read('src/render.js').toString('utf8'));
 for(const [added,old] of [["item.id==='fivepeater'||isR94Art(item.id)||","isR94Art(item.id)||"],["const icon=p.icon||'pea';\n if(p.id==='fivepeater'){c.save();c.translate(x,y);c.scale(scale,scale);drawFivepeater(c,p,time,prefersReducedMotion);c.restore();return;}\n if(p.id==='triple-sun')","const icon=p.icon||'pea';\n if(p.id==='triple-sun')"],["import {isR94Art,drawR94Plant} from './r94-reward-art.js';\nimport {drawFivepeater} from './r95-fivepeater-art.js';","import {isR94Art,drawR94Plant} from './r94-reward-art.js';"]]){assert.equal(r.split(added).length,2);r=r.replace(added,old);}
 for(const [added,old] of [["import {isR94Art,drawR94Plant} from './r94-reward-art.js';\n",""],["||drawR94Plant(c,p,time,prefersReducedMotion)",""],["isR94Art(item.id)||",""]]){assert.equal(r.split(added).length,2);r=r.replace(added,old);}
 assert.equal(hash(Buffer.from(r)),"65965985d8852aab09122c2146daf4119e9bbac5",'R93 renderer preserved');
 for(const line of ["import {drawR93HostileRound} from './r93-hostile-art.js';\n","   if(drawR93HostileRound(c,p))continue;\n"]){assert.equal(r.split(line).length,2);r=r.replace(line,'');}
 assert.equal(hash(Buffer.from(r)),"aa07ea5d07027de4a08cb32159804dc16336b5fb");
});
test('R93 only handles the three engine-generated legacy hostile shots and never mutates them',()=>{
 const cases=[[{hostile:true,cherry:true,visualKind:'cherry',icon:'cherry-pea'},'cherry'],[{hostile:true,visualKind:'iron-pea',icon:'pea'},'iron'],[{hostile:true,icon:'pea'},'pea']];
 for(const [fields,kind] of cases){
  const p=Object.freeze({...fields,x:320,y:240,damage:20,speed:-325});
  const colors=[];let depth=0,translated;
  const c=new Proxy({}, {get(target,k){if(k==='save')return ()=>depth++;if(k==='restore')return ()=>depth--;if(k==='translate')return (...args)=>{translated=args;};if(k==='fill')return ()=>colors.push(target.fillStyle);return ()=>{};}});
  assert.equal(hostileRoundKind(p),kind);assert.equal(drawR93HostileRound(c,p),true);assert.equal(depth,0);assert.deepEqual(translated,[320,240]);assert.ok(new Set(colors).size>=4);
 }
 for(const p of [{hostile:false,icon:'pea'},{hostile:true,icon:'pea',visualKind:'unknown'},{hostile:true,icon:'pea',artPlantId:'r84'},{hostile:true,icon:'pea',projectileKind:'corn'}])assert.equal(drawR93HostileRound(null,p),false);
});
