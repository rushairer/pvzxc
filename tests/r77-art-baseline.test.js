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
test('R77 restores the complete R73 active plant render and audit paths',()=>{for(const [path,expected] of approved){const bytes=readFileSync(new URL('../'+path,import.meta.url));const actual=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');assert.equal(actual,expected,path+' must match the approved R73 artwork');}});
