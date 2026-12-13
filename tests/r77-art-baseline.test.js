import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
// R77 restores the approved R73 art baseline byte for byte. Change the
// relevant baseline only after a deliberate, visually reviewed art update.
const approved=[
  [
    "src/art-audit.js",
    "f671e282b9364582656abc6cf0eea8564fcc9c2d"
  ],
  [
    "src/art-gallery.js",
    "0b9e8e259b40c0533608aeddb8d9ee0d79d5da5a"
  ],
  [
    "src/r40-art.js",
    "587e300bf50e8f032c8a1dcb7355547137771c1b"
  ],
  [
    "src/r51-art.js",
    "25473cfb60ed7c076c024bc2a9112771a013a217"
  ],
  [
    "src/r52-art.js",
    "fab28c4321ea79769fd29ae00c75a9229373f25f"
  ],
  [
    "src/r53-art.js",
    "d57e8920542685231970e170cb68974c71343d1e"
  ],
  [
    "src/r55-art.js",
    "3c86b38d59bcc6ab96adab3b542317a4a4202702"
  ],
  [
    "src/render.js",
    "e726d36fc6fa65081ce6b5e680df80cf61148379"
  ],
  [
    "src/visual-audit.js",
    "d1a228b66c4f2bbd679181d1c7c81a9975af62ea"
  ]
];
// Explicit additive R79-only dispatch and catalog entries; everything else
// must still exactly match the approved R73 source.
const additions={
  "src/render.js": [
    [
      "import {drawR27Plant,isR27Art,drawR79Round}",
      "import {drawR27Plant,isR27Art}"
    ],
    [
      "   if(p.delay>0)continue;\n   if(drawR79Round(c,p))continue;\n   if(drawR55Round",
      "   if(p.delay>0)continue;\n   if(drawR55Round"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set([XC_NUT,'imitation-solar-emperor',",
      "const dedicated=new Set([XC_NUT,"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[79,id=>id==='imitation-solar-emperor'],[73,",
      "const routeChecks=[[73,"
    ],
    [
      "if(p.id==='imitation-solar-emperor')return Object.freeze({...visual('plant',p.id,p.name,'R79 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['second-cherry','third-cherry','blastlight-chomper'].includes(p.id))return",
      "if(['second-cherry','third-cherry','blastlight-chomper'].includes(p.id))return"
    ]
  ]
};
const additions80={
  "src/art-audit.js": [
    [
      "'second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper'",
      "'second-cherry','third-cherry','blastlight-chomper'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[80,id=>['fourth-cherry','fifth-cherry'].includes(id)],[79,",
      "const routeChecks=[[79,"
    ],
    [
      "if(['fourth-cherry','fifth-cherry'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R80 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='imitation-solar-emperor')return",
      "if(p.id==='imitation-solar-emperor')return"
    ]
  ]
};
test('R77 approved artwork retained outside the explicit R79/R80 additions',()=>{for(const [path,expected] of approved){let source=readFileSync(new URL('../'+path,import.meta.url),'utf8');for(const [added,old] of [...(additions80[path]||[]),...(additions[path]||[])]){assert.equal(source.split(added).length,2,path+' R79 insertion must exist once');source=source.replace(added,old);}const bytes=Buffer.from(source);const actual=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');assert.equal(actual,expected,path+' must preserve approved R73 artwork');}});
