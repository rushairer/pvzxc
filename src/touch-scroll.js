// Allow only the game's explicitly scrollable dialogs to consume vertical swipes.
// This is separate from pointer-based planting, and never calls planting handlers.
const SCROLLABLE='.deck-library,.guide-card,.save-card,.menu-actions,.menu-card';
export function canScrollVertically(element,deltaY){
 if(!element||!Number.isFinite(deltaY)||deltaY===0)return false;
 const max=Math.max(0,element.scrollHeight-element.clientHeight);
 if(max<=1)return false;
 const top=Math.max(0,Math.min(max,element.scrollTop));
 return deltaY>0?top>0:top<max-1;
}
export function allowsPanelSwipe(target,deltaX,deltaY){
 if(!target||Math.abs(deltaX)>Math.abs(deltaY))return false;
 // A child inside a scrollable panel may itself be another scroll container.
 let node=target.closest?.(SCROLLABLE);
 while(node){
  if(canScrollVertically(node,deltaY))return true;
  node=node.parentElement?.closest?.(SCROLLABLE);
 }
 return false;
}
export function installTouchScrollGuard(doc){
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
  const allowed=same&&allowsPanelSwipe(last.target,t.clientX-last.x,t.clientY-last.y);
  if(same){last.x=t.clientX;last.y=t.clientY;}
  if(!allowed&&ev.cancelable)ev.preventDefault();
 },{passive:false,capture:true});
 doc.addEventListener('touchend',clear,{passive:true,capture:true});
 doc.addEventListener('touchcancel',clear,{passive:true,capture:true});
}
