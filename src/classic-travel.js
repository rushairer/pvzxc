// Community 2026-12 survival metadata. Wave schedule, scene transitions and
// shop pricing are migration previews, not a verified 4.2 recording.
export const SURVIVAL_ID='classic-survival';
export const SURVIVAL_SCENES=Object.freeze(['白天','黑夜','泳池','迷雾','白天裸地','黄昏裸地','黑夜裸地']);
export const SURVIVAL_TRAITS=Object.freeze(['熠熠生辉','至极手速','全息制冷','极速战备','精准打击','致命一击']);
export const SURVIVAL_ROUNDS=Object.freeze(Array.from({length:21},(_,i)=>{
 const round=i+1,stage=Math.floor(i/3),map=['day','night','pool','fog','roof','roof','roof'][stage];
 return Object.freeze({id:round===1?SURVIVAL_ID:SURVIVAL_ID+'-'+round,number:round,classic:true,stage,map,night:stage===1||stage===3||stage===6,sceneName:SURVIVAL_SCENES[stage],name:'旅行：生存 · 第'+round+'/21轮 · '+SURVIVAL_SCENES[stage]+'（迁移预览）',sourceRows:stage<2?5:6,sourceCols:10,initialSun:500,initialCoins:3000,sunCap:50000,coinCap:99999,flags:2,tutorial:false,deckIds:Object.freeze(['sun','pea','wall','cherry','puff','lilypad','flowerpot','gatling-pea','melon','ice-shroom']),required:Object.freeze([]),enemies:Object.freeze(['normal','cone','bucket',...(stage>=2?['football','garg']:[]),...(stage===2||stage===3?['duck-cone','duck-bucket']:[])]),spawnCount:16+2*i,spawnInterval:Math.max(3.5,9-i*.25),flagTraits:Object.freeze([]),reward:null,source:'https://wiki.biligame.com/pvzrh/旅行：生存'});
}));
export const isSurvival=id=>SURVIVAL_ROUNDS.some(l=>l.id===id);
export const survivalLevel=id=>SURVIVAL_ROUNDS.find(l=>l.id===id)||null;
export const survivalHas=(s,trait)=>s.classic?.traits?.includes(trait)===true;
export const survivalState=()=>({points:500,traits:[],offers:[],refreshes:4,shopRefreshes:4,purchased:[],settled:false});
export function survivalOffers(s,random=Math.random){
 const pool=SURVIVAL_TRAITS.filter(t=>!survivalHas(s,t));const choices=[];
 while(pool.length&&choices.length<4)choices.push(pool.splice(Math.min(pool.length-1,Math.floor(random()*pool.length)),1)[0]);
 return choices;
}
export function survivalScore(s,z){if(s.classic&&z)s.classic.points=Math.round((s.classic.points+Math.min(1.5,z.maxHp/10000))*10000)/10000;}
export function settleSurvival(s){if(!s.classic||s.classic.settled)return false;s.classic.settled=true;s.classic.points+=1000;s.classic.offers=survivalOffers(s);return true;}
export function survivalShop(s){const l=survivalLevel(s.levelId);return !!l&&l.number%3===0&&l.number<21;}
// Use the published older shop price of 5000 for ordinary traits as an
// explicit preview. Strong ultimate recipes are not sold until migrated.
export const SURVIVAL_TRAIT_PRICE=5000;
export function refreshSurvival(s,random=Math.random){if(s.phase!=='won'||!s.classic?.settled)return false;const key=survivalShop(s)?'shopRefreshes':'refreshes';if(s.classic[key]<=0)return false;s.classic[key]--;s.classic.offers=survivalOffers(s,random);return true;}
export function selectSurvivalTrait(s,trait){if(s.phase!=='won'||!s.classic?.settled||!s.classic.offers.includes(trait)||survivalHas(s,trait))return false;if(survivalShop(s)){if(s.classic.points<SURVIVAL_TRAIT_PRICE)return false;s.classic.points-=SURVIVAL_TRAIT_PRICE;s.classic.purchased.push(trait);}else if(s.classic.purchased.length)return false;else s.classic.purchased.push(trait);s.classic.traits.push(trait);s.classic.offers=s.classic.offers.filter(t=>t!==trait);return true;}
export function restoreSurvival(raw){const safe=survivalState(),list=x=>Array.isArray(x)?[...new Set(x.filter(t=>SURVIVAL_TRAITS.includes(t)))]:[];if(!raw||typeof raw!=='object')return safe;const clamp=(x,d,max)=>Number.isFinite(x)?Math.max(0,Math.min(max,x)):d;return {points:clamp(raw.points,500,1e8),traits:list(raw.traits),offers:list(raw.offers).slice(0,4),refreshes:Math.floor(clamp(raw.refreshes,4,4)),shopRefreshes:Math.floor(clamp(raw.shopRefreshes,4,4)),purchased:list(raw.purchased),settled:raw.settled===true};}
