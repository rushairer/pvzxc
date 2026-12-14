import assert from 'node:assert/strict';
import {R96_CORE_EDITS} from './r96-protected-edits-core.js';
import {R96_ENGINE_EDITS} from './r96-protected-edits-engine.js';
import {R96_UI_EDITS} from './r96-protected-edits-ui.js';
import {R96_FIX_EDITS} from './r96-protected-edits-fix.js';
import {R97_EDITS} from './r97-protected-edits.js';
import {R98_EDITS} from './r98-protected-edits.js';
import {R99_EDITS} from './r99-protected-edits.js';
import {R100_EDITS} from './r100-protected-edits.js';
import {R101_EDITS} from './r101-protected-edits.js';
import {R102_EDITS} from './r102-protected-edits.js';
import {R103_EDITS} from './r103-protected-edits.js';
import {R104_EDITS} from './r104-protected-edits.js';
import {R105_EDITS} from './r105-protected-edits.js';
import {R106_EDITS} from './r106-protected-edits.js';
import {R107_EDITS} from './r107-protected-edits.js';
import {R108_EDITS} from './r108-protected-edits.js';
export function normalizeR96(path,source){const edits=[...(R96_CORE_EDITS[path]||[]),...(R96_ENGINE_EDITS[path]||[]),...(R96_UI_EDITS[path]||[]),...(R96_FIX_EDITS[path]||[]),...(R97_EDITS[path]||[]),...(R98_EDITS[path]||[]),...(R99_EDITS[path]||[]),...(R100_EDITS[path]||[]),...(R101_EDITS[path]||[]),...(R102_EDITS[path]||[]),...(R103_EDITS[path]||[]),...(R104_EDITS[path]||[]),...(R105_EDITS[path]||[]),...(R106_EDITS[path]||[]),...(R107_EDITS[path]||[]),...(R108_EDITS[path]||[])];for(const [added,old] of edits.reverse()){assert.equal(source.split(added).length,2,path+' R96 exact scoped insertion');source=source.replace(added,old);}return source;}
