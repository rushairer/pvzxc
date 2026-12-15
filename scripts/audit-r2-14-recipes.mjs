// Source: BWIKI 缠绕水草/融合配方, updated 2026-12-08; checked 2026-12-16.
import {getPlant,recipeFor,recipeForMode} from '../src/model.js';
import {GIANT_RECIPES} from '../src/r82-giants.js';
const cases=[
 ['tangle','wall','水草坚果'],['tangle','potato','缠绕水雷'],['potato','tangle','缠绕地雷'],['tangle','puff','水草苗'],['tangle','fume','水草大蘑菇'],['tangle','doom','毁灭水草'],['tangle','squash','窝瓜水草'],['tangle','threepeater','三线水草射手'],['tangle','jalapeno','火爆水草'],['tangle','v10-three-squash','超级水草'],['tangle','spikeweed','缠绕水刺'],['spikeweed','tangle','缠绕地刺'],['tangle','cactus','仙人掌水草'],['tangle','torch','火炬水草']
];
const list=cases.map(([a,b,name])=>{const p=recipeFor(a,b),t=recipeForMode('travel',a,b);return {materials:[a,b],expected:name,ordinary:p?.id??null,travel:t?.id??null,reverse:recipeFor(b,a)?.id??null,status:!p&&!t?'not-found':p?.ordered&&p.name===name&&t?.id===p.id?'matched':'rule-conflict'};});
console.log(JSON.stringify({source:'https://wiki.biligame.com/pvzrh/缠绕水草/融合配方',sourceUpdated:'2026-12-08',checked:'2026-12-16',orderedWaterRecipes:list,tripleRecipe:GIANT_RECIPES.find(p=>p.id==='giant-sea-shroom'),giants:GIANT_RECIPES.map(p=>({id:p.id,materials:p.materials,implemented:p.implemented}))},null,2));
