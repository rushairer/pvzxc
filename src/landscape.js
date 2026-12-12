// R63: native landscape is automatic. A CSS-rotated fallback remains available
// in in-app browsers which keep their layout viewport locked to portrait.
export const GAME_WIDTH=1440,GAME_HEIGHT=820;
const positive=(n,fallback)=>Number.isFinite(n)&&n>0?n:fallback;
export function landscapeGeometry(width,height,force=false,coarse=false){
 const w=positive(width,GAME_WIDTH),h=positive(height,GAME_HEIGHT),native=w>h,rotation=force&&!native?90:0;
 return {width:w,height:h,native,rotation,active:rotation===90||native&&(coarse||h<=650),layoutWidth:rotation?h:w,layoutHeight:rotation?w:h};
}
export function canvasPoint(rect,clientX,clientY,rotation=0){
 const w=positive(rect.width,1),h=positive(rect.height,1),x=clientX-rect.left,y=clientY-rect.top;
 return rotation===90?{x:y*GAME_WIDTH/h,y:(w-x)*GAME_HEIGHT/w}:{x:x*GAME_WIDTH/w,y:y*GAME_HEIGHT/h};
}
export function layoutDelta(dx,dy,rotation=0){return rotation===90?{dx:dy,dy:-dx}:{dx,dy};}
export function installLandscapeLayout(win,doc,shell,button,onChange=()=>{},stage=null){
 let force=false,state=null,measuredHeight=0;
 const setLength=(key,value)=>{if(shell.style.setProperty)shell.style.setProperty(key,value+'px');else shell.style[key]=value+'px';};
 function measureStage(){if(!state?.active||!stage)return;const h=positive(stage.clientHeight,0);if(h&&h!==measuredHeight){measuredHeight=h;setLength('--pvz-stage-height',h);}}

 function refresh(){
  const vw=win.visualViewport,iw=positive(win.innerWidth,positive(doc.documentElement?.clientWidth,GAME_WIDTH)),ih=positive(win.innerHeight,positive(doc.documentElement?.clientHeight,GAME_HEIGHT));
  const scaled=vw&&Math.abs((vw.scale??1)-1)<.02;
  const w=scaled?positive(vw.width,iw):iw,h=scaled?positive(vw.height,ih):ih;
  const coarse=!!win.matchMedia?.('(any-pointer: coarse), (pointer: coarse)').matches;
  // Classify orientation using the layout viewport, not a transient keyboard.
  const geometry=landscapeGeometry(iw,ih,force,coarse),rotation=geometry.rotation,active=geometry.active;
  const next={...geometry,width:w,height:h,layoutWidth:rotation?h:w,layoutHeight:rotation?w:h};
  const changed=!state||['rotation','active','width','height'].some(k=>state[k]!==next[k]);
  state=next;
  const toggle=(el,name,value)=>{if(el)value?el.classList?.add(name):el.classList?.remove(name);};
  toggle(shell,'landscape-layout',active);toggle(shell,'landscape-rotated',rotation===90);toggle(doc.documentElement,'pvz-landscape',active);
  for(const [k,v] of Object.entries({'--pvz-viewport-width':w,'--pvz-viewport-height':h,'--pvz-layout-width':next.layoutWidth,'--pvz-layout-height':next.layoutHeight})){
   setLength(k,v);
  }
  button.hidden=geometry.native&&!active&&!force;button.disabled=geometry.native&&!force;
  button.textContent=force?'退出横屏':geometry.native?'横屏中':'横屏';
  button.setAttribute('aria-pressed',String(force||geometry.native));
  button.setAttribute('aria-label',force?'退出网页横屏布局':geometry.native?'设备已处于横屏':'切换网页横屏布局');
  measureStage();
  if(changed)onChange(next);
  return next;
 }
 button.addEventListener('click',()=>{if(state?.native&&!force)return;force=!force;refresh();});
 win.addEventListener('resize',refresh);
 win.addEventListener('orientationchange',()=>{onChange(state);refresh();win.requestAnimationFrame?.(refresh);});
 win.visualViewport?.addEventListener('resize',refresh);
 win.screen?.orientation?.addEventListener?.('change',refresh);
 refresh();
 // Measuring the grid cell avoids layout containment changing the containing
 // block of fixed-position dialogs (notably Safari/WebKit).
 if(stage&&typeof win.ResizeObserver==='function')new win.ResizeObserver(measureStage).observe(stage);
 return {get rotation(){return state?.rotation||0;},get state(){return state;},refresh};
}
