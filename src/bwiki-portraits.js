// Original BWIKI portraits for plants that previously fell through to the
// generic vector fallback. Separate atlas: the protected base plant atlas is
// never touched, and already dedicated/redrawn plants keep their own routes.
export const BWIKI_PORTRAIT_IDS=Object.freeze([
 'three-special','cherry-three','melon-nut','melon-three','super-cherry',
 'solar-spike','charred-three','doom-chomper','doom-cherry','blaze-pea',
 'ice-blade-snow-lotus','frozen-pear','passion-double-cannon','small-pine-stove','blaze-repeater',
 'solar-jalapeno','blaze-torch','solar-fume','pea-scared','solar-scared',
 'hypno-scared','doom-scared','star-scared','garlic-nut','garlic-pumpkin',
 'solar-pumpkin','melon-fume','melon-hypno','melon-doom','v10-ice-fume',
 'brave-shroom','spikerock-upgrade','melon-spike','melon-blover','melon-marigold',
 'sun-lilypad','cactus-nut'
]);
export const BWIKI_PORTRAIT_SOURCES=Object.freeze({
 'three-special':{name:'特种三线射手',page:'https://wiki.biligame.com/pvzrh/特种三线射手',asset:'https://patchwiki.biligame.com/images/pvzrh/4/43/1u21eomxmb2fd3cs8rwgapmjj3plmum.png'},
 'cherry-three':{name:'樱桃三线射手',page:'https://wiki.biligame.com/pvzrh/樱桃三线射手',asset:'https://patchwiki.biligame.com/images/pvzrh/e/e1/tq2r1zn0soqrwdf9fzsfw6iallusdxa.png'},
 'melon-nut':{name:'西瓜坚果',page:'https://wiki.biligame.com/pvzrh/西瓜坚果',asset:'https://patchwiki.biligame.com/images/pvzrh/7/71/kllbf2o7eidjgscosxhgj3r4seo6sou.png'},
 'melon-three':{name:'三线西瓜炮手',page:'https://wiki.biligame.com/pvzrh/三线西瓜炮手',asset:'https://patchwiki.biligame.com/images/pvzrh/f/f0/de6g0aqyl1lyi0zb5pp1zdg62ki4x1e.png'},
 'super-cherry':{name:'超级樱桃射手',page:'https://wiki.biligame.com/pvzrh/超级樱桃射手',asset:'https://patchwiki.biligame.com/images/pvzrh/7/70/ntfizddvr6sm1ierob5tag9lqp748uq.png'},
 'solar-spike':{name:'阳光地刺',page:'https://wiki.biligame.com/pvzrh/阳光地刺',asset:'https://patchwiki.biligame.com/images/pvzrh/8/8e/hrw7ideey3jjvz4yzzolxxjk5zk2zho.png'},
 'charred-three':{name:'焦黑三线射手',page:'https://wiki.biligame.com/pvzrh/焦黑三线射手',asset:'https://patchwiki.biligame.com/images/pvzrh/7/78/huh5wp6u37qi6s4desoeru8pmq26wmu.png'},
 'doom-chomper':{name:'毁灭大嘴花',page:'https://wiki.biligame.com/pvzrh/毁灭大嘴花',asset:'https://patchwiki.biligame.com/images/pvzrh/6/67/od38jvtp085iwb5h3fj23lg0zlscrjz.png'},
 'doom-cherry':{name:'毁灭樱桃',page:'https://wiki.biligame.com/pvzrh/毁灭樱桃',asset:'https://patchwiki.biligame.com/images/pvzrh/a/a5/18we53017c30uru2v6kj746jwu9bdym.png'},
 'blaze-pea':{name:'火辣豌豆射手',page:'https://wiki.biligame.com/pvzrh/火辣豌豆射手',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cd/k8zfttiawt0ar7c31qm7zzxiup6iclc.png'},
 'ice-blade-snow-lotus':{name:'冰刃雪莲',page:'https://wiki.biligame.com/pvzrh/冰刃雪莲',asset:'https://patchwiki.biligame.com/images/pvzrh/9/99/3hy36atq5nn65g6nbqvcpkbq0jsqskf.png'},
 'frozen-pear':{name:'冻梨',page:'https://wiki.biligame.com/pvzrh/冻梨',asset:'https://patchwiki.biligame.com/images/pvzrh/1/1e/5ia0doqv6imvf90uv02x5i4v3dep754.png'},
 'passion-double-cannon':{name:'百香双响炮',page:'https://wiki.biligame.com/pvzrh/百香双响炮',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d6/nf0lcotb2lvflsaylg76d5t2pkyrejg.png'},
 'small-pine-stove':{name:'小松炉',page:'https://wiki.biligame.com/pvzrh/小松炉',asset:'https://patchwiki.biligame.com/images/pvzrh/e/eb/n18bhhjc9omohb3n53tdbthqkbeyn7z.png'},
 'blaze-repeater':{name:'火辣双发射手',page:'https://wiki.biligame.com/pvzrh/火辣双发射手',asset:'https://patchwiki.biligame.com/images/pvzrh/f/f1/juzl18zdy5aocuxd9weptbg7jbr4d1s.png'},
 'solar-jalapeno':{name:'阳光辣椒',page:'https://wiki.biligame.com/pvzrh/阳光辣椒',asset:'https://patchwiki.biligame.com/images/pvzrh/3/39/otq5ixsm10u5bz73ecccj6d1xmue7b6.png'},
 'blaze-torch':{name:'火爆树桩',page:'https://wiki.biligame.com/pvzrh/火爆树桩',asset:'https://patchwiki.biligame.com/images/pvzrh/5/5b/b7hvl1fhyp62cgoxbtucu0b0qcfc7m6.png'},
 'solar-fume':{name:'阳光大蘑菇',page:'https://wiki.biligame.com/pvzrh/阳光大蘑菇',asset:'https://patchwiki.biligame.com/images/pvzrh/2/20/2444torkgp8fohd8uta0o5yir0stean.png'},
 'pea-scared':{name:'豌豆胆小菇',page:'https://wiki.biligame.com/pvzrh/豌豆胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/9/96/3bt2b7t51v885p23rzjq803y8hinell.png'},
 'solar-scared':{name:'阳光胆小菇',page:'https://wiki.biligame.com/pvzrh/阳光胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/3/39/9q3lxu5wwi8kpcbiozma1epmu2xuscz.png'},
 'hypno-scared':{name:'魅惑胆小菇',page:'https://wiki.biligame.com/pvzrh/魅惑胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/2/28/mwehihc58a078p3zxe7x1m6hfctr1ek.png'},
 'doom-scared':{name:'毁灭胆小菇',page:'https://wiki.biligame.com/pvzrh/毁灭胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/5/54/ee7hdnxhwgq7uuv6n8n105ncuj78303.png'},
 'star-scared':{name:'杨桃胆小菇',page:'https://wiki.biligame.com/pvzrh/杨桃胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/5/57/00ijxglgyyf0uudzccgl4xxhnel6lm1.png'},
 'garlic-nut':{name:'大蒜坚果',page:'https://wiki.biligame.com/pvzrh/大蒜坚果',asset:'https://patchwiki.biligame.com/images/pvzrh/7/77/1iplqcyk3hpwoeezy0j9xmwpbcugw2u.png'},
 'garlic-pumpkin':{name:'大蒜南瓜',page:'https://wiki.biligame.com/pvzrh/大蒜南瓜',asset:'https://patchwiki.biligame.com/images/pvzrh/4/49/2fxckjyp2k0vkgih0awcz7ynio0bqk7.png'},
 'solar-pumpkin':{name:'阳光南瓜',page:'https://wiki.biligame.com/pvzrh/阳光南瓜',asset:'https://patchwiki.biligame.com/images/pvzrh/1/19/axxdzm738ysat8jt6m1crbmzpomyl4a.png'},
 'melon-fume':{name:'西瓜弹弹菇',page:'https://wiki.biligame.com/pvzrh/西瓜弹弹菇',asset:'https://patchwiki.biligame.com/images/pvzrh/3/33/00gb87lirn2iqo26hh2roc22xijrmwa.png'},
 'melon-hypno':{name:'魅惑西瓜投手',page:'https://wiki.biligame.com/pvzrh/魅惑西瓜投手',asset:'https://patchwiki.biligame.com/images/pvzrh/9/96/1qfhmmwfv8x8j9rgdgttmp8gix5mn3o.png'},
 'melon-doom':{name:'毁灭西瓜投手',page:'https://wiki.biligame.com/pvzrh/毁灭西瓜投手',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d9/be7hb0hdyvpih8nh1ydzl4cxotc3ehj.png'},
 'v10-ice-fume':{name:'寒冰大喷菇',page:'https://wiki.biligame.com/pvzrh/寒冰大喷菇',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cc/3i63n37gz3xdw7i8h6tm2dkq468uens.png'},
 'brave-shroom':{name:'胆大菇',page:'https://wiki.biligame.com/pvzrh/胆大菇',asset:'https://patchwiki.biligame.com/images/pvzrh/7/76/6kq5r3inzgx86t8fd1yk5umtrqf5tl3.png'},
 'spikerock-upgrade':{name:'地刺王',page:'https://wiki.biligame.com/pvzrh/地刺王',asset:'https://patchwiki.biligame.com/images/pvzrh/3/36/lju85evg2p0pw14jwr2ye658fmn06fb.png'},
 'melon-spike':{name:'西瓜地刺',page:'https://wiki.biligame.com/pvzrh/西瓜地刺',asset:'https://patchwiki.biligame.com/images/pvzrh/b/b3/5e33fgvbuk1dpkidey0e091hgxu4x6f.png'},
 'melon-blover':{name:'西瓜浮艇',page:'https://wiki.biligame.com/pvzrh/西瓜浮艇',asset:'https://patchwiki.biligame.com/images/pvzrh/a/a6/dykjd5w151mr33gopvpa8ykynjsws94.png'},
 'melon-marigold':{name:'银西瓜投手',page:'https://wiki.biligame.com/pvzrh/银西瓜投手',asset:'https://patchwiki.biligame.com/images/pvzrh/4/41/jkza5rw5catptgnqwk0xju914k84re6.png'},
 'sun-lilypad':{name:'阳光睡莲',page:'https://wiki.biligame.com/pvzrh/阳光睡莲',asset:'https://patchwiki.biligame.com/images/pvzrh/7/73/3zvhb2pxl18hchaaqbtf417m7xeblox.png'},
 'cactus-nut':{name:'仙人掌坚果',page:'https://wiki.biligame.com/pvzrh/仙人掌坚果',asset:'https://patchwiki.biligame.com/images/pvzrh/7/7f/be05kv351uz7ip4jwic3xr0dkgwbu5i.png'}
});
const index=new Map(BWIKI_PORTRAIT_IDS.map((id,i)=>[id,i]));
const tile=256,columns=4;
// Measured from the trimmed, centered tiles in assets/fusion-portraits.webp.
const CONTENT_BOUNDS=Object.freeze([
 [0,5,256,245],[11,0,233,256],[23,0,210,256],[0,0,255,256],
 [0,15,256,226],[0,50,256,155],[12,0,232,256],[6,0,244,256],
 [0,6,256,244],[0,7,256,241],
 [0,28,256,199],[18,0,220,256],[0,2,256,251],[0,14,256,227],
 [0,3,256,249],[41,0,174,256],[8,0,239,256],[1,0,252,256],
 [29,0,197,256],[37,0,181,256],[37,0,181,255],[41,0,173,256],
 [16,0,224,256],[35,0,185,256],[0,42,256,171],[0,47,256,161],
 [24,0,208,256],[0,10,256,236],[0,11,256,234],[0,4,256,247],
 [22,0,211,256],[0,62,256,132],[0,50,256,156],[0,28,256,200],
 [0,11,256,233],[0,34,256,187],[23,0,209,256]
]);
const WIDE=new Set(['solar-spike','ice-blade-snow-lotus','small-pine-stove','garlic-pumpkin','solar-pumpkin',
 'spikerock-upgrade','melon-spike','melon-blover','sun-lilypad']);
const TALL=new Set(['melon-nut','cherry-three','charred-three','doom-chomper','doom-cherry',
 'frozen-pear','solar-jalapeno','pea-scared','solar-scared','hypno-scared','doom-scared',
 'star-scared','garlic-nut','melon-fume','brave-shroom','cactus-nut']);
// These tiles are retained for provenance, but their plants already have a
// higher-priority dedicated artwork hook in render.js. Never override HD art.
const DEDICATED_OVERRIDES=new Set([
 'three-special','cherry-three','melon-nut','melon-three','super-cherry',
 'solar-spike','charred-three','doom-chomper','doom-cherry','blaze-pea',
 'ice-blade-snow-lotus','blaze-repeater','solar-jalapeno','blaze-torch','solar-fume',
 'pea-scared','solar-scared','hypno-scared','doom-scared','star-scared',
 'garlic-nut','garlic-pumpkin','solar-pumpkin','melon-fume','melon-hypno',
 'melon-doom','v10-ice-fume'
]);
export const BWIKI_ACTIVE_IDS=Object.freeze(BWIKI_PORTRAIT_IDS.filter(id=>!DEDICATED_OVERRIDES.has(id)));
const ACTIVE=new Set(BWIKI_ACTIVE_IDS);
let loaded=false,failed=false;
const atlas=typeof Image==='undefined'?null:new Image();
if(atlas){
 atlas.decoding='async';
 atlas.onload=()=>{loaded=atlas.naturalWidth===1024&&atlas.naturalHeight===2560;failed=!loaded;};
 atlas.onerror=()=>{failed=true;loaded=false;};
 atlas.src=new URL('../assets/fusion-portraits.webp',import.meta.url).href;
}
export const isBwikiPortraitReady=()=>loaded&&!failed;
export const bwikiPortraitStatus=()=>({loaded:isBwikiPortraitReady(),failed,tiles:BWIKI_PORTRAIT_IDS.length,active:BWIKI_ACTIVE_IDS.length,width:1024,height:2560});
export const isBwikiPortrait=id=>ACTIVE.has(id);
export const BWIKI_VISUAL_ROUTE='R2-69 原版立绘';
export const bwikiArtStatus=id=>ACTIVE.has(id)?'原版立绘':DEDICATED_OVERRIDES.has(id)?'专属优先':'未登记';
export function bwikiPortraitRect(id){
 const i=index.get(id);if(i===undefined)return null;
 const [x,y,w,h]=CONTENT_BOUNDS[i];
 return [(i%columns)*tile+x,Math.floor(i/columns)*tile+y,w,h];
}
function sizeFor(id){
 if(WIDE.has(id))return {width:144,height:87};
 if(TALL.has(id))return {width:104,height:126};
 return {width:112,height:116};
}
const clamp01=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export function drawBwikiPortrait(c,p={},time=0,reducedMotion=false){
 const id=p?.id,rect=bwikiPortraitRect(id);
 if(!rect||!isBwikiPortraitReady()||typeof c.drawImage!=='function')return false;
 const {width,height}=sizeFor(id),scale=Math.min(width/rect[2],height/rect[3]);
 const w=rect[2]*scale,h=rect[3]*scale;
 const t=Number.isFinite(p.age)?p.age:time,phase=index.get(id)*.71;
 const idle=reducedMotion?0:Math.sin(t*2.2+phase)*1.5;
 const attack=clamp01((p.attackFx||0)/.24),hurt=clamp01((p.hurtFx||0)/.26);
 const angle=(reducedMotion?0:idle*.016)-attack*.018+(hurt?Math.sin(t*38)*.02*hurt:0);
 const sx=1+(reducedMotion?0:idle*.008)+attack*.02;
 const sy=1-(reducedMotion?0:idle*.006)-attack*.014;
 if(!['save','restore','translate','rotate','scale'].every(k=>typeof c[k]==='function')){
  c.drawImage(atlas,...rect,-w/2,3-h,w,h);return true;
 }
 c.save();
 c.translate(idle*.6,3-h+idle*.35-hurt*1.5);
 c.rotate(angle);c.scale(sx,sy);
 c.drawImage(atlas,...rect,-w/2,0,w,h);
 c.restore();
 return true;
}
