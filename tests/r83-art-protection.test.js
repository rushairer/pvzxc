import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
// R82 original artwork, newer than the existing R73 exact-source guard.
const protectedBlobs={
 // R2-73 deliberately excludes the official-portrait Super Gatling fusions from the vector painter.
 'src/plant-art-r27.js':'0d6572dfed76fd14080f0e38d769ce144043b3e1',
 // R2-55 deliberately updates pose curves and adds shared limb/root motion.
 // The dedicated art and every original bitmap/SVG hash remain unchanged.
 'src/animation.js':'34df2f157ca98951eaacabbfd3348cf1122fc212',
 'assets/character-atlas.webp':'5868ba7cb10532c591becc85d64617b170469c8e',
 'assets/plants-49.webp':'a74cfa770634a964dfd2b05a061b75766bb6fb1d',
 'assets/zombies-16.webp':'50730dd7bdd5a840f6f0950b0f713909c9bcd49a',
 'assets/fusions-16.webp':'75f828b05a44cbf475c44a5665a6ff4ed8a570a0',
 'assets/fusions-v10.svg':'e74842e5765884e59e55ff8c12dd3dcdab662e84',
 'assets/fusions-v9.svg':'44555ba808be2a44d518153c7acf92ffc1552569',
 'assets/fusions-v8.svg':'7f6ec8c3520d75bfefa9a0b8d7420c4cc3955d43'
};
test('R83 preserves R82 dedicated portraits and all original image assets byte-for-byte',()=>{
 for(const [path,hash] of Object.entries(protectedBlobs)){const b=readFileSync(new URL('../'+path,import.meta.url));assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),hash,path);}
});
