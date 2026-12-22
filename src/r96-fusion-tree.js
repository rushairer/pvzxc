import {SUPERSEDED_MAGNET_RECIPES} from './r2-114-magnetic-series.js';
import {TEMP_PLANTS,TEMP_RECIPES} from './r2-20-temporary.js';
import {SEEDS,ADVENTURE_SEEDS,RECIPES,getPlant} from './model.js';
import {PVZ2_SEEDS} from './r53-plants.js';
import {PEA_FAMILY_SEEDS} from './r2-68-pea-family.js';
import {TRAVEL_VARIANTS} from './travel-r21.js';
import {GIANT_RECIPES,R82_PLANTS} from './r82-giants.js';
import {XC_NUT,XC_RECIPES} from './r52-data.js';
export function allR96Plants(){return [...new Map([...SEEDS,...ADVENTURE_SEEDS,...PVZ2_SEEDS,...PEA_FAMILY_SEEDS,...RECIPES,...TRAVEL_VARIANTS,...R82_PLANTS,...TEMP_PLANTS].map(p=>[p.id,p])).values()];}
const routes=[],seen=new Set();
function add(id,inputs,ordered=false,unavailable=false){if(!inputs?.length)return;const key=id+'>'+ (ordered?inputs:inputs.slice().sort()).join('+');if(seen.has(key))return;seen.add(key);routes.push({id,inputs:inputs.slice(),unavailable});}
for(const p of [...RECIPES,...TRAVEL_VARIANTS,...TEMP_RECIPES]){if(SUPERSEDED_MAGNET_RECIPES.has(p.id))continue;add(p.id,p.inputs,p.ordered);for(const pair of p.alternateInputs||[])add(p.id,pair,p.ordered);}
for(const p of GIANT_RECIPES)add(p.id,p.materials,true,!p.implemented);
for(const pair of XC_RECIPES)add(XC_NUT,pair);
for(const [id,...pair] of [['gatling-pea','split-pea','pea'],['cherry-split','cherry-repeater','pea'],['cherry-split','repeater','cherry-shooter'],['cherry-gatling','cherry-split','pea'],['travel-nuclear-cherry','travel-nuclear-squash','cherry'],['travel-solar-emperor','travel-fire-emperor','sun'],['travel-pharos','travel-ice-pharos','plantern']])add(id,pair);
export function fusionGraph(id){return {incoming:routes.filter(r=>r.id===id),outgoing:routes.filter(r=>r.inputs.includes(id))};}
