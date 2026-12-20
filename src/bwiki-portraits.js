// Original BWIKI portraits for plants that previously fell through to the
// generic vector fallback. Separate atlas: the protected base plant atlas is
// never touched, and already dedicated/redrawn plants keep their own routes.
export const BWIKI_PORTRAIT_IDS=Object.freeze([
 'three-special','cherry-three','melon-nut','melon-three','super-cherry',
 'solar-spike','charred-three','doom-chomper','doom-cherry','blaze-pea'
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
 'blaze-pea':{name:'火辣豌豆射手',page:'https://wiki.biligame.com/pvzrh/火辣豌豆射手',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cd/k8zfttiawt0ar7c31qm7zzxiup6iclc.png'}
});
const index=new Map(BWIKI_PORTRAIT_IDS.map((id,i)=>[id,i]));
const tile=256,columns=4;
// Measured from the trimmed, centered tiles in assets/fusion-portraits.webp.
const CONTENT_BOUNDS=Object.freeze([
 [0,5,256,245],[11,0,233,256],[23,0,210,256],[0,0,255,256],
 [0,15,256,226],[0,50,256,155],[12,0,232,256],[6,0,244,256],
 [0,6,256,244],[0,7,256,241]
]);
const WIDE=new Set(['solar-spike']);
const TALL=new Set(['melon-nut','cherry-three','charred-three','doom-chomper','doom-cherry']);
let loaded=false,failed=false;
const atlas=typeof Image==='undefined'?null:new Image();
if(atlas){
 atlas.decoding='async';
 atlas.onload=()=>{loaded=atlas.naturalWidth===1024&&atlas.naturalHeight===768;failed=!loaded;};
 atlas.onerror=()=>{failed=true;loaded=false;};
 atlas.src=new URL('../assets/fusion-portraits.webp',import.meta.url).href;
}
export const isBwikiPortraitReady=()=>loaded&&!failed;
export const bwikiPortraitStatus=()=>({loaded:isBwikiPortraitReady(),failed,tiles:BWIKI_PORTRAIT_IDS.length,width:1024,height:768});
export const isBwikiPortrait=id=>index.has(id);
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
