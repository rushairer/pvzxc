import {SEEDS,ADVENTURE_SEEDS,RECIPES} from './model.js';
import {PLANT_ATLAS_IDS,STARTER_ART_IDS} from './plant-sprites.js';
import {REFERENCE_FUSION_IDS} from './reference-fusion-art.js';
import {FUSION_SPRITE_IDS} from './fusion-sprites.js';
import {FUSION_V8_SPRITE_IDS} from './fusion-sprites8.js';
import {FUSION_V9_SPRITE_IDS} from './fusion-sprites9.js';
import {FUSION_V10_SPRITE_IDS} from './fusion-sprites10.js';
import {R13_ART_IDS} from './plant-art-r13.js';
import {R14_ART_IDS,R14_REFERENCE} from './plant-art-r14.js';
import {R15_IDS,R15_REFERENCE} from './plant-art-r15.js';
import {R19_REFERENCE,R20_REFERENCE} from './plant-art-r19.js';
const current=new Set(R15_IDS);
const previous=new Set([...STARTER_ART_IDS,...R13_ART_IDS,...R14_ART_IDS,'solar-pea','pea-nut']);
const dedicated=new Set([...REFERENCE_FUSION_IDS,...FUSION_SPRITE_IDS,...FUSION_V8_SPRITE_IDS,...FUSION_V9_SPRITE_IDS,...FUSION_V10_SPRITE_IDS]);
const base=new Set(PLANT_ATLAS_IDS);
export const ART_ROSTER=Object.freeze([...SEEDS,...ADVENTURE_SEEDS,...RECIPES]);
export function artStatus(id){
 if(current.has(id))return 'redrawn';
 if(previous.has(id)||dedicated.has(id))return 'dedicated';
 if(base.has(id))return 'base';
 return 'fallback';
}
export function artCounts(){const counts={redrawn:0,dedicated:0,base:0,fallback:0};for(const p of ART_ROSTER)counts[artStatus(p.id)]++;return counts;}

const starterReference=Object.fromEntries(STARTER_ART_IDS.map((id,i)=>[id,{url:'https://wiki.biligame.com/pvzrh/'+['豌豆射手','向日葵','樱桃炸弹','坚果','土豆雷','大嘴花'][i],note:'现有原创高清图集器官分层；对照旧版实机比例，4.2动作时长与70%相似度未验收'}]));
export const artReference=id=>R20_REFERENCE[id]||R19_REFERENCE[id]||starterReference[id]||R15_REFERENCE[id]||R14_REFERENCE[id]||null;
