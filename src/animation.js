/**
 * Character animation poses for the existing transparent illustration atlases.
 * Simulation data stays authoritative; poses are deterministic Canvas transforms.
 * All units share the same source art and remain stationary in the collision grid.
 */
const TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(x)?x:0));
const pulse=(remaining,duration)=>clamp((remaining||0)/duration);
function hash(value=''){
 let v=5381;
 for(const ch of String(value))v=((v*33)^ch.codePointAt(0))>>>0;
 return v%1024/1024*TAU;
}
export const ZOMBIE_DEATH_DURATION=.78;
export const ARTICULATED_LOBBERS=Object.freeze(['melon-kernel','corn-taco']);
// Launch is tied to the engine's .24-second attackFx; settle and reload are
// original approximate motion curves, not measured original game keyframes.
export function sunflowerPartsPose(p={},time=0){
 const t=p.age??time;
 return {stem:Math.sin(t*2.1)*2.5,head:Math.sin(t*2.1+.7)*.08,petals:1+Math.sin(t*2.1-.45)*.035};
}
export function lobberArmPose(p={}){
 const launch=pulse(p.attackFx,.24),t=1-launch;
 const swing=launch>0?Math.sin(t*Math.PI/2)*(1-t)*1.9:0;
 const reload=launch>0&&t<.82?0:1;
 return {angle:launch>0?-.26-1.03*launch+swing*.33:-.26,loaded:reload===1};
}

/** Origin is the planting cell foot, not the center of the image. */
export function plantPose(p={},time=0,reducedMotion=false){
 const phase=hash(p.id||p.icon)+(p.age??time)*2.25;
 const attack=pulse(p.attackFx,.30);
 const recoil=ARTICULATED_LOBBERS.includes(p.id)||['repeater','split-pea','gatling-pea'].includes(p.id)?0:attack;
 const hurt=pulse(p.hurtFx,.26);
 const low=!!(p.low||p.spike||/spike|potato|lilypad|tangle/.test(p.id||''));
 const sway=reducedMotion?0:(low?.009:.038)*Math.sin(phase);
 const breathe=reducedMotion?0:Math.sin(phase*.87);
 const shiver=reducedMotion?0:Math.sin(time*83);
 return {
  x:-14*recoil+hurt*7*shiver,
  y:(reducedMotion?0:(low?.5:2.5)*Math.sin(phase*.84))-2.6*recoil,
  angle:sway-.056*recoil+hurt*shiver*.035,
  scaleX:1+.016*breathe+.12*recoil,
  scaleY:1-.014*breathe-.10*recoil,
  attack,hurt
 };
}

/**
 * Zombie motion is driven by the entity clock rather than frame timing.
 * Frozen: no gait. Eating: forward lunge. Death: fall, shrink, then fade out.
 */
export function zombiePose(z={},time=0,reducedMotion=false){
 const phase=hash(z.type)+((z.anim||0)*5.2);
 const walking=!!(!z.eating&&!z.frozen&&!z.butter&&!(z.rageLeft>0));
 const weight=/garg|zomboss|football|zomboni/.test(z.type||'')?.62:1;
 const slow=z.slow>0?.56:1;
 const movement=(walking&&!reducedMotion?1:0)*weight*slow;
 const stride=Math.sin(phase),secondary=Math.sin(phase+Math.PI/2);
 const hit=pulse(z.hitFx,.26),bite=pulse(z.biteFx,.30);
 const isDying=Number.isFinite(z.deathElapsed);
 const death=isDying?clamp(z.deathElapsed/ZOMBIE_DEATH_DURATION):0;
 const ease=death*death*(3-2*death);
 const jump=z.jumpAnimation>0&&!reducedMotion?Math.sin((1-clamp(z.jumpAnimation/.65))*Math.PI)*22:0;
 const shiver=reducedMotion?0:Math.sin(time*88);
 return {
  x:movement*stride*2-17*bite+hit*7*shiver,
  y:movement*Math.abs(secondary)*-3-jump-2*bite+ease*7,
  angle:movement*stride*.05-bite*.17+hit*shiver*.06-ease*1.15,
  scaleX:1+movement*.025*stride+hit*.08,
  scaleY:1-movement*.035*Math.abs(secondary)+bite*.03-ease*.26,
  opacity:1-clamp((death-.45)/.55),
  bite,hit,death,
  walking
 };
}

// Original per-organ keyframes; not measured Fusion 4.2 animation data.
// The plant foot is fixed. Only the stem tip, head, leaves and muzzle move.
export function basePlantPartsPose(p={},time=0,reducedMotion=false){
 const t=Number.isFinite(p.age)?p.age:time;
 const phase=t*2.2;
 const recoil=p.id==='pea'?pulse(p.attackFx,.24):0;
 const idle=reducedMotion?0:Math.sin(phase);
 return {stemX:idle*2.8,headAngle:reducedMotion?0:Math.sin(phase+.58)*.065,
  leafLeft:reducedMotion?0:Math.sin(phase-1.1)*.075,
  leafRight:reducedMotion?0:Math.sin(phase+1.0)*.065,
  headX:-recoil*6,headScaleX:1+recoil*.055,headScaleY:1-recoil*.04,
  muzzleScale:1+recoil*.12,petalScale:1+(reducedMotion?0:Math.sin(phase-.35)*.035)};
}
