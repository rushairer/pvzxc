import {R38_ZOMBIE_HEIGHT,r38ZombieScale} from './r38-art.js';
import {R17_ZOMBIE_HEIGHT} from './zombie-art-r17.js';
import {R18_ZOMBIE_HEIGHT} from './zombie-art-r18.js';
// Rendering bounds only; never change entity position, collision, damage or saved state.
export const HUD_BOTTOM=163;
const movingTypes=new Set(['zomboni','bobsled','catapult','bungee','balloon','pogo','dolphin','pole']);
export function zombieArtHeight(z){return R38_ZOMBIE_HEIGHT[z.type]||R18_ZOMBIE_HEIGHT[z.type]||R17_ZOMBIE_HEIGHT[z.type]||202;}
export function battleZombieLayout(z,top=0,rowHeight=108){
 if(!(top>0)||!Number.isFinite(z.y))return {scale:1,y:z.y};
 if(z.airborne||z.impFlight>0||movingTypes.has(z.type))return {scale:r38ZombieScale(z,top),y:z.y};
 const height=zombieArtHeight(z)+24;
 // Plant feet sit at .78 of a lane, while zombie physics uses .55. Align the art feet,
 // then cap the giant silhouettes to 1.55 lanes and ordinary bodies to 1.30 lanes.
 const y=z.y+rowHeight*.23;
 const tall=z.type==='garg'||z.type==='zomboss'||z.type==='obsidian-garg';
 const visible=Math.min(rowHeight*(tall?1.55:1.30),y-top);
 return {scale:Math.min(1,Math.max(.25,visible/height)),y};
}
export function battleZombieScale(z,top=0,rowHeight=108){return battleZombieLayout(z,top,rowHeight).scale;}
// Sort copies, never reorder the simulation arrays. Foreground rows paint last.
export function rowZombieLayers(s,rows){
 const layers=Array.from({length:rows},()=>[]);
 for(const z of s.deadZombies||[])layers[z.row]?.push({z,dead:true});
 for(const z of s.zombies||[])layers[z.row]?.push({z,dead:false});
 for(const row of layers)row.sort((a,b)=>Number(b.dead)-Number(a.dead)||b.z.x-a.z.x);
 return layers;
}
export function fitCardName(name,measure,width=52){
 const chars=Array.from(String(name));if(measure(chars.join(''))<=width)return [chars.join('')];
 const lines=['',''];let i=0;
 for(const ch of chars){if(measure(lines[i]+ch)>width&&lines[i]){if(i===1){while(lines[i]&&measure(lines[i]+'…')>width)lines[i]=Array.from(lines[i]).slice(0,-1).join('');lines[i]+='…';break;}i=1;}lines[i]+=ch;}
 return lines;
}
