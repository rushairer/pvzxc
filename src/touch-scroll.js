// Allow only the game's explicitly scrollable dialogs to consume vertical swipes.
// This is separate from pointer-based planting, and never calls planting handlers.
import {layoutDelta} from './landscape.js';
const SCROLLABLE='.deck-library,.guide-card,.save-card,.menu-actions,.menu-card,.classic-reward>div';
export function canScrollVertically(element,deltaY){
 if(!element||!Number.isFinite(deltaY)||deltaY===0)return false;
 const max=Math.max(0,element.scrollHeight-element.clientHeight);
 if(max<=1)return false;
 const top=Math.max(0,Math.min(max,element.scrollTop));
 return deltaY>0?top>0:top<max-1;
}
function scrollablePanel(target,deltaX,deltaY){
 if(!target||Math.abs(deltaX)>Math.abs(deltaY))return null;
 // A child inside a scrollable panel may itself be another scroll container.
 let node=target.closest?.(SCROLLABLE);
 while(node){
  if(canScrollVertically(node,deltaY))return node;
  node=node.parentElement?.closest?.(SCROLLABLE);
 }
 return null;
}
export function allowsPanelSwipe(target,deltaX,deltaY){return !!scrollablePanel(target,deltaX,deltaY);}
export function installTouchScrollGuard(doc,getRotation=()=>0){
 let last=null;
 const clear=()=>{last=null;};
 doc.addEventListener('touchstart',ev=>{
  const t=ev.touches.length===1?ev.touches[0]:null;
  last=t?{id:t.identifier,x:t.clientX,y:t.clientY,target:ev.target}:null;
 },{passive:true,capture:true});
 doc.addEventListener('touchmove',ev=>{
  // Preserve normal desktop scrolling. Touch events, including stylus/touch
  // on hybrid computers, are handled without changing mouse pointer behavior.
  const t=ev.touches.length===1?ev.touches[0]:null;
  const same=t&&last&&last.id===t.identifier;
  const rotation=getRotation(),d=same?layoutDelta(t.clientX-last.x,t.clientY-last.y,rotation):null;
  const panel=d&&scrollablePanel(last.target,d.dx,d.dy);
  if(same){last.x=t.clientX;last.y=t.clientY;}
  // The transform rotates screen gestures too. Scroll the actual panel in local
  // coordinates ourselves, rather than depending on WebKit's native pan axis.
  if(rotation===90&&panel){panel.scrollTop=Math.max(0,Math.min(panel.scrollHeight-panel.clientHeight,panel.scrollTop-d.dy));}
  if((rotation===90||!panel)&&ev.cancelable)ev.preventDefault();
 },{passive:false,capture:true});
 doc.addEventListener('touchend',clear,{passive:true,capture:true});
 doc.addEventListener('touchcancel',clear,{passive:true,capture:true});
}
