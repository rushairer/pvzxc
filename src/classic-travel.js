// Shared classic travel engine. Branch-specific mechanics from BWIKI; exact
// 4.2 schedules, route selection, strong recipe shop and opponent pool remain
// explicitly migration previews. The original survival save namespace is kept.
export const SURVIVAL_ID='classic-survival';
export const SURVIVAL_SCENES=Object.freeze(['白天','黑夜','泳池','迷雾','白天裸地','黄昏裸地','黑夜裸地']);
const common={rounds:21,initialSun:500,points:500,roundPoints:1000,spawnScore:1,shopRefreshes:4,source:'旅行：生存'};
export const CLASSIC_BRANCHES=Object.freeze([
 {id:SURVIVAL_ID,name:'旅行：生存',...common},
 {id:'classic-guard',name:'旅行：守护',...common,initialSun:5000,source:'旅行：守护',desc:'5000初始阳光；清完每旗补3000，其他阳光产出关闭。'},
 {id:'classic-speed',name:'旅行：极速版',...common,rounds:7,source:'旅行：极速版',desc:'7轮；每轮换图、商店价格为1/4。'},
 {id:'classic-inferno',name:'旅行：炼狱',...common,source:'旅行：炼狱',shopRefreshes:3,enemy:true,scale:.2,desc:'默认难度4：随轮次增加20%敌方韧性；选取植物词条后选择敌方领袖。'},
 {id:'classic-curse',name:'旅行：炼狱诅咒',...common,source:'旅行：炼狱',shopRefreshes:6,enemy:true,scale:.4,roundPoints:2000,spawnScore:2,desc:'每轮增加40%韧性，阳光×4、受伤×2、治疗×0.7、敌方承伤×0.5。'},
 {id:'classic-invest',name:'旅行：投资',...common,source:'3.4版本',points:10000,roundPoints:5000,spawnScore:0,desc:'不再按出怪给积分；每轮结算开放商店，固定理财、完美开局、延迟收益等投资词条（价格/初始积分为预览值）。'}
].map(Object.freeze));
export const SURVIVAL_TRAITS=Object.freeze(['熠熠生辉','至极手速','全息制冷','极速战备','精准打击','致命一击','核能射线','链式反应','无关痛痒','妙手回春','量子护盾','高能射线','双重收获','越战越勇','植物回收','融合治疗','冷却革命','极限挑战','临时补种']);
export const INVEST_TRAITS=Object.freeze(['完美开局','固定理财','延迟收益']);
export const ENEMY_CHOICES=Object.freeze([{id:'obsidian-garg',label:'究极黑曜石巨人'},{id:'football-general',label:'究极黑橄榄将军'},{id:'ultimate-mecha-nut',label:'究极机械保龄球'}].map(Object.freeze));
const DEFAULT_CARDS=Object.freeze(['sun','pea','wall','cherry','puff','lilypad','flowerpot','gatling-pea','melon','ice-shroom']);
function roundsFor(cfg){return Array.from({length:cfg.rounds},(_,i)=>{
 const round=i+1,stage=cfg.id==='classic-speed'?i:Math.floor(i/3),map=['day','night','pool','fog','roof','roof','roof'][stage];
 const six=cfg.enemy||cfg.id==='classic-invest'||stage>=2;
 return Object.freeze({id:round===1?cfg.id:cfg.id+'-'+round,number:round,classic:true,branch:cfg.id,totalRounds:cfg.rounds,stage,map,night:stage===1||stage===3||stage===6,sceneName:SURVIVAL_SCENES[stage],name:cfg.name+' · 第'+round+'/'+cfg.rounds+'轮 · '+SURVIVAL_SCENES[stage]+'（迁移预览）',sourceRows:six?6:5,sourceCols:10,initialSun:cfg.initialSun,initialCoins:3000,sunCap:50000,coinCap:99999,flags:2,tutorial:false,deckIds:DEFAULT_CARDS,required:Object.freeze([]),enemies:Object.freeze(['normal','cone','bucket',...(stage>=2?['football','garg']:[]),...(stage===2||stage===3?['duck-cone','duck-bucket']:[])]),spawnCount:16+2*i,spawnInterval:Math.max(3.5,9-i*.25),flagTraits:Object.freeze([]),reward:null,source:'https://wiki.biligame.com/pvzrh/'+cfg.source});
});}
export const CLASSIC_ROUNDS=Object.freeze(CLASSIC_BRANCHES.flatMap(roundsFor));
const levelMap=new Map(CLASSIC_ROUNDS.map(l=>[l.id,l]));
export const SURVIVAL_ROUNDS=Object.freeze(CLASSIC_ROUNDS.filter(l=>l.branch===SURVIVAL_ID));
export const survivalLevel=id=>levelMap.get(id)||null;
export const isSurvival=id=>levelMap.has(id);
export const classicConfig=id=>CLASSIC_BRANCHES.find(c=>c.id===(survivalLevel(id)?.branch||id))||CLASSIC_BRANCHES[0];
export const classicRoundList=id=>CLASSIC_ROUNDS.filter(l=>l.branch===classicConfig(id).id);
export const classicSavePrefix=id=>'pvzxc.'+classicConfig(id).id;
export const survivalHas=(s,trait)=>s.classic?.traits?.includes(trait)===true;
export const survivalState=(id=SURVIVAL_ID)=>{const cfg=classicConfig(id);return {points:cfg.points,traits:[],offers:[],refreshes:4,shopRefreshes:cfg.shopRefreshes,purchased:[],settled:false,skipped:false,guardPaid:0,enemies:[],enemyPending:0,enemyOffer:[],innateDifficulty:0,refundCeiling:0};};
export function survivalOffers(s,random=Math.random){
 const l=survivalLevel(s.levelId),pool=SURVIVAL_TRAITS.filter(t=>!survivalHas(s,t)),choices=[];
 // Investment strategies only appear on the second and third shops in a stage.
 if(l?.branch==='classic-invest'&&l.number%3!==1){const available=INVEST_TRAITS.filter(t=>!survivalHas(s,t));if(available.length)choices.push(available[Math.min(available.length-1,Math.floor(random()*available.length))]);}
 while(pool.length&&choices.length<4)choices.push(pool.splice(Math.min(pool.length-1,Math.floor(random()*pool.length)),1)[0]);
 return choices;
}
export function survivalScore(s,z){const cfg=classicConfig(s.levelId);if(!s.classic||!z)return;
 if(survivalHas(s,'极限挑战')){z.r96KillReward=2*(cfg.spawnScore?cfg.spawnScore*Math.min(1.5,z.maxHp/20000):1);return;}
 if(cfg.spawnScore)s.classic.points=Math.round((s.classic.points+cfg.spawnScore*Math.min(1.5,z.maxHp/10000))*10000)/10000;}
export function settleSurvival(s){if(!s.classic||s.classic.settled)return false;s.classic.settled=true;s.classic.points+=classicConfig(s.levelId).roundPoints;s.classic.offers=survivalOffers(s);return true;}
export function survivalShop(s){const l=survivalLevel(s.levelId);return !!l&&l.number<l.totalRounds&&(l.branch==='classic-speed'||l.branch==='classic-invest'||l.number%3===0);}
export const SURVIVAL_TRAIT_PRICE=5000;
export function survivalPrice(s,trait){const l=survivalLevel(s.levelId);if(l?.branch==='classic-speed')return SURVIVAL_TRAIT_PRICE/4;if(l?.branch==='classic-invest'){if(INVEST_TRAITS.includes(trait))return 3000;return ['核能射线','链式反应','无关痛痒','妙手回春','量子护盾','高能射线'].includes(trait)?3000:SURVIVAL_TRAIT_PRICE;}return SURVIVAL_TRAIT_PRICE;}
const picksAllowed=s=>classicConfig(s.levelId).id==='classic-curse'?2:1;
export function refreshSurvival(s,random=Math.random){if(s.phase!=='won'||!s.classic?.settled||s.classic.enemyPending)return false;const key=survivalShop(s)?'shopRefreshes':'refreshes';if(s.classic[key]<=0||!survivalShop(s)&&(s.classic.skipped||s.classic.purchased.length>=picksAllowed(s)))return false;s.classic[key]--;s.classic.offers=survivalOffers(s,random);return true;}
export function selectSurvivalTrait(s,trait){
 const c=s.classic,shop=survivalShop(s),cfg=classicConfig(s.levelId);if(s.phase!=='won'||!c?.settled||!c.offers.includes(trait)||survivalHas(s,trait)||c.enemyPending||c.skipped)return false;
 if(shop){const price=survivalPrice(s,trait);if(c.points<price)return false;c.points-=price;}
 else if(c.purchased.length>=picksAllowed(s))return false;
 c.purchased.push(trait);c.traits.push(trait);c.offers=c.offers.filter(t=>t!==trait);
 if(cfg.enemy&&!shop){c.enemyPending=1;c.enemyOffer=ENEMY_CHOICES.map(e=>e.id);}
 if(cfg.id==='classic-invest'&&INVEST_TRAITS.includes(trait)){if(trait==='固定理财'){c.points+=1500;c.shopRefreshes++;}if(trait!=='完美开局')c.innateDifficulty++;}
 return true;
}
// Free picks may be declined; curse only awards the score bonus for declining both.
export function skipSurvivalTrait(s){const c=s.classic;if(s.phase!=='won'||!c?.settled||survivalShop(s)||c.enemyPending||c.skipped||c.purchased.length>=picksAllowed(s))return false;if(!c.purchased.length)c.points+=classicConfig(s.levelId).roundPoints;c.skipped=true;c.offers=[];return true;}
export function selectEnemyTrait(s,id){const c=s.classic;if(s.phase!=='won'||!c?.enemyPending||!c.enemyOffer.includes(id))return false;c.enemies.push(id);c.enemies=c.enemies.slice(-6);c.enemyPending=0;c.enemyOffer=[];return true;}
export function classicCanContinue(s){const l=survivalLevel(s.levelId),c=s.classic;return !!l&&s.phase==='won'&&l.number<l.totalRounds&&!!c?.settled&&!c.enemyPending&&(survivalShop(s)||c.skipped||!c.offers.length||c.purchased.length>=picksAllowed(s));}
export function classicNextState(s){const c=s.classic;const n={...c,traits:[...c.traits],enemies:[...c.enemies],offers:[],purchased:[],settled:false,skipped:false,guardPaid:0,enemyPending:0,enemyOffer:[]};if(survivalHas(s,'固定理财')){n.points+=1500;n.shopRefreshes++;}return n;}
export function classicZombieScale(s){const l=survivalLevel(s.levelId),c=s.classic;if(!l||!c)return 1;const cfg=classicConfig(l.id);return (1+(cfg.scale||0)*l.number)*(cfg.id==='classic-invest'?1+.1*c.innateDifficulty:1);}
export function classicIncoming(s,damage){return damage*(survivalLevel(s.levelId)?.branch==='classic-curse'?2:1);}
export function classicHealing(s,amount){return amount*(survivalLevel(s.levelId)?.branch==='classic-curse'?.7:1);}
export function classicOutgoing(s,damage){const l=survivalLevel(s.levelId);if(!l||!s.classic)return damage;if(l.branch==='classic-curse')return damage*.5;if(l.branch==='classic-invest'){const progress=s.spawnCount/l.spawnCount;return damage*(survivalHas(s,'完美开局')&&progress<.5?1.4:1)*(survivalHas(s,'延迟收益')&&progress>=.5?2.2:1)*Math.pow(.95,s.classic.innateDifficulty);}return damage;}
// Cache the branch/trait lookup during a consecutive projectile run. Keep
// the same multiplication order rather than multiplying factors together.
export function prepareClassicOutgoing(s){
 const l=survivalLevel(s.levelId);
 if(!l||!s.classic)return damage=>damage;
 if(l.branch==='classic-curse')return damage=>damage*.5;
 if(l.branch==='classic-invest'){
  const progress=s.spawnCount/l.spawnCount,early=survivalHas(s,'完美开局')&&progress<.5?1.4:1,late=survivalHas(s,'延迟收益')&&progress>=.5?2.2:1,difficulty=Math.pow(.95,s.classic.innateDifficulty);
  return damage=>damage*early*late*difficulty;
 }
 return damage=>damage;
}
export function classicFlagAward(s){const c=s.classic;if(survivalLevel(s.levelId)?.branch!=='classic-guard'||!c||s.flags<=c.guardPaid||s.zombies.some(z=>z.hp>0&&!z.dead&&!z.charmed))return 0;const award=3000*(s.flags-c.guardPaid);c.guardPaid=s.flags;s.sun+=award;return award;}
export function restoreSurvival(raw,id=SURVIVAL_ID){const safe=survivalState(id),valid=[...SURVIVAL_TRAITS,...(classicConfig(id).id==='classic-invest'?INVEST_TRAITS:[])],list=x=>Array.isArray(x)?[...new Set(x.filter(t=>valid.includes(t)))]:[],enemyList=x=>Array.isArray(x)?x.filter(t=>ENEMY_CHOICES.some(e=>e.id===t)).slice(-6):[];if(!raw||typeof raw!=='object')return safe;const clamp=(x,d,max)=>Number.isFinite(x)?Math.max(0,Math.min(max,x)):d;return {...safe,points:clamp(raw.points,safe.points,1e8),traits:list(raw.traits),offers:list(raw.offers).slice(0,4),refreshes:Math.floor(clamp(raw.refreshes,4,30)),shopRefreshes:Math.floor(clamp(raw.shopRefreshes,safe.shopRefreshes,30)),purchased:list(raw.purchased),settled:raw.settled===true,skipped:raw.skipped===true,guardPaid:Math.floor(clamp(raw.guardPaid,0,2)),enemies:enemyList(raw.enemies),enemyPending:raw.enemyPending===1?1:0,enemyOffer:enemyList(raw.enemyOffer),innateDifficulty:Math.floor(clamp(raw.innateDifficulty,0,100)),refundCeiling:clamp(raw.refundCeiling,0,1e9)};}
