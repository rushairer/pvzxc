export const R97_EDITS={
  "src/classic.js": [
    [
      "normal:{name:'普通僵尸',hp:200,",
      "normal:{name:'普通僵尸',hp:270,"
    ],
    [
      "cone:{name:'路障僵尸',hp:400,speed:19,attack:100,period:1,armor:200}",
      "cone:{name:'路障僵尸',hp:640,speed:19,attack:100,period:1,armor:370}"
    ],
    [
      "bucket:{name:'铁桶僵尸',hp:600,speed:18,attack:100,period:1,armor:400,metal:true}",
      "bucket:{name:'铁桶僵尸',hp:1370,speed:18,attack:100,period:1,armor:1100,metal:true}"
    ],
    [
      "garg:{name:'巨人僵尸',hp:3000,",
      "garg:{name:'巨人僵尸',hp:3100,"
    ]
  ],
  "src/model.js": [
    [
      "f('cherry-fivepeater','樱桃五线射手',['fivepeater','cherry'],{icon:'cherry-pea',hp:300,damage:80,interval:1.5,cooldown:7.5,laneReach:2,xcOriginal:true,ultimate:false},'普通融合：每1.5秒五线发射80伤害樱桃子弹，单发效果同樱桃三线射手。')",
      "f('cherry-fivepeater','樱桃五线射手',['fivepeater','cherry'],{icon:'cherry-pea',hp:300,damage:60,interval:1.5,cooldown:7.5,laneReach:2,xcOriginal:true,ultimate:false},'普通融合：每1.5秒五线发射60伤害樱桃子弹，单发效果同樱桃三线射手。')"
    ],
    [
      "f('cherry-shooter','樱桃射手',['pea','cherry'],{icon:'cherry-pea',hp:300,damage:80,interval:1.5},'发射80伤害樱桃子弹。')",
      "f('cherry-shooter','樱桃射手',['pea','cherry'],{icon:'cherry-pea',hp:300,damage:60,interval:1.5},'发射60伤害樱桃子弹。')"
    ],
    [
      "icon:'super-cherry',hp:300,damage:200,interval:3,splash:{radius:1,damage:200},cherryRecharge:.85},'每3秒发射超级樱桃子弹，直击200、半径1格爆炸200；命中目标合计400。'",
      "icon:'super-cherry',hp:300,damage:300,interval:3,splash:{radius:1,damage:300},cherryRecharge:.85},'每3秒发射一颗300伤害的范围爆炸樱桃。'"
    ],
    [
      "icon:'super-cherry',hp:300,damage:500,interval:3,splash:{radius:1,damage:500},cherryRecharge:.85,xcOriginal:true,ultimate:true},'新刺版原创：超级樱桃射手与樱桃炸弹融合，直击与爆炸伤害均为原种的2.5倍（500）",
      "icon:'super-cherry',hp:300,damage:750,interval:3,splash:{radius:1,damage:750},cherryRecharge:.85,xcOriginal:true,ultimate:true},'新刺版原创：超级樱桃射手与樱桃炸弹融合，直击与爆炸伤害均为原种的2.5倍（750）"
    ],
    [
      "icon:'super-cherry',hp:300,damage:500,shots:4,interval:1.5,splash:{radius:1,damage:500},cooldown:16,xcOriginal:true,ultimate:true},'新刺版原创：每1.5秒逐发四颗直击500、爆炸500伤害的樱桃；",
      "icon:'super-cherry',hp:300,damage:750,shots:4,interval:1.5,splash:{radius:1,damage:750},cooldown:16,xcOriginal:true,ultimate:true},'新刺版原创：每1.5秒逐发四颗750伤害爆炸樱桃；"
    ],
    [
      "f('cherry-repeater','樱桃双发射手',['repeater','cherry'],{icon:'cherry-pea',hp:300,damage:80,interval:1.5,shots:2},'发射2颗樱桃子弹，每颗80伤害。')",
      "f('cherry-repeater','樱桃双发射手',['repeater','cherry'],{icon:'cherry-pea',hp:300,damage:60,interval:1.5,shots:2},'发射2颗樱桃子弹，每颗60伤害。')"
    ],
    [
      "f('cherry-split','樱桃裂荚射手',['split-pea','cherry'],{icon:'cherry-pea',hp:300,cost:450,cooldown:50,damage:80,",
      "f('cherry-split','樱桃裂荚射手',['split-pea','cherry'],{icon:'cherry-pea',hp:300,cost:450,cooldown:50,damage:40,"
    ],
    [
      "超级樱桃射手的200伤害爆炸",
      "超级樱桃射手的300伤害爆炸"
    ]
  ],
  "src/expansion.js": [
    [
      "f('cherry-three','樱桃三线射手',['threepeater','cherry'],{icon:'cherry-three',hp:300,damage:80,interval:1.5,triple:true},'三行发射80伤害樱桃子弹。')",
      "f('cherry-three','樱桃三线射手',['threepeater','cherry'],{icon:'cherry-three',hp:300,damage:60,interval:1.5,triple:true},'三行发射樱桃子弹。')"
    ]
  ],
  "src/fusions7.js": [
    [
      "'cherry-gun':{damage:80,shots:4",
      "'cherry-gun':{damage:40,shots:4"
    ],
    [
      "'ultimate-cherry':{damage:200,shots:4,interval:1.5,splash:{damage:200,radius:1}}",
      "'ultimate-cherry':{damage:300,shots:4,interval:1.5,splash:{damage:300,radius:1}}"
    ],
    [
      "新刺版平衡：每1.5秒逐发四颗80伤害樱桃子弹。",
      "每1.5秒逐发四颗40伤害樱桃子弹（社区数据表；旧图鉴为60）。"
    ],
    [
      "':id==='ultimate-cherry-shooter'?'新刺版平衡：每1.5秒逐发四颗超级樱桃子弹，直击200、半径1格范围伤害200。':id==='ultimate-flame-torch'\n   ?",
      "':id==='ultimate-cherry-shooter'||id==='ultimate-flame-torch'\n   ?"
    ]
  ]
};
