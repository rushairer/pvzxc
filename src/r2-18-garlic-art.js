// R2-18: exact-ID art for three previously inspected generic garlic hybrids.
// Visual-only, no simulation mutation or changes to existing atlas images.
export const R2_18_GARLIC_IDS=Object.freeze(['garlic-pea','garlic-snow','garlic-gloom']);
const ids=new Set(R2_18_GARLIC_IDS),TAU=Math.PI*2;
export const isR2_18GarlicArt=id=>ids.has(id);
export function drawR2_18Garlic(c,p,time=0,reduced=false){
 if(!isR2_18GarlicArt(p?.id))return false;
 const ice=p.id==='garlic-snow',gloom=p.id==='garlic-gloom';
 const attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24)),hurt=Math.max(0,Math.min(1,(p.hurtFx||0)/.26));
 const sway=reduced?0:Math.sin((p.age??time)*3)*1.6;
 const edge=ice?'#39657a':gloom?'#624b70':'#65724a',ink='#303a36';
 function gradient(x1,y1,x2,y2,stops){const g=c.createLinearGradient(x1,y1,x2,y2);for(const [at,color] of stops)g.addColorStop(at,color);return g;}
 function path(fn,fill,stroke=edge,w=1.7){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
 function oval(x,y,rx,ry,fill,stroke,w=1.5){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
 c.save();oval(0,3,43,9,'rgba(38,69,43,.27)');
 // Leaves and short curved neck, distinct from the generic pea stem.
 for(const side of [-1,1]){path(q=>{q.moveTo(0,2);q.bezierCurveTo(side*17,-24,side*43,-17,side*46,-5);q.quadraticCurveTo(side*25,8,0,2);},gradient(0,-22,0,6,[[0,'#bbdf7a'],[.5,'#79a850'],[1,'#3e713e']]),'#42693d');c.beginPath();c.moveTo(side*5,0);c.quadraticCurveTo(side*24,-12,side*40,-5);c.lineWidth=1;c.strokeStyle='#c9de88';c.stroke();}
 c.save();c.translate(sway-attack*3,-25);c.scale(1+attack*.055,1-attack*.04);
 const colors=ice?['#efffff','#b7e0eb','#69a8b9']:gloom?['#f2e7df','#d6bcd9','#a182ae']:['#fffbe6','#e4dfb8','#b5b87c'];
 // Each clove is separately shaded, with the central clove in front.
 for(const side of [-1,1]){path(q=>{q.moveTo(0,-40);q.bezierCurveTo(side*26,-35,side*41,-15,side*39,5);q.bezierCurveTo(side*37,20,side*16,24,0,13);q.quadraticCurveTo(side*13,-8,0,-40);},gradient(side*8,-28,side*35,18,[[0,colors[0]],[.55,colors[1]],[1,colors[2]]]));}
 path(q=>{q.moveTo(0,-43);q.bezierCurveTo(-12,-30,-24,-10,-23,5);q.bezierCurveTo(-22,23,22,23,23,5);q.bezierCurveTo(24,-10,12,-30,0,-43);},gradient(-20,-30,24,19,[[0,colors[0]],[.52,colors[1]],[1,colors[2]]]),edge,2);
 oval(-12,-8,6,3,'rgba(255,255,255,.48)');
 if(gloom){
  // Broad mushroom cap and six vent apertures visibly inherit the gloom family.
  const cap=gradient(-32,-63,35,-27,[[0,'#dec5fa'],[.42,'#a482ce'],[1,'#634781']]);
  path(q=>{q.moveTo(-44,-31);q.bezierCurveTo(-47,-81,44,-81,44,-31);q.quadraticCurveTo(0,-19,-44,-31);},cap,'#54416f',2.4);
  for(const [x,y,r] of [[-31,-47,7],[-17,-61,6],[0,-65,6],[18,-61,6],[32,-47,7],[0,-42,8]]){oval(x,y,r+2,r+1,'#b9a0d9','#614a80');oval(x,y,r-1,r-1,'#3e345b');oval(x-1,y-2,2,1.3,'#8d79b7');if(attack>0)oval(x,y-r*1.7,r*attack+2,r*attack+1,`rgba(140,191,80,${attack*.52})`);}
 }else{
  // Recessed, flared muzzle with garlic collar; ice form has a faceted crown.
  path(q=>{q.moveTo(-6,-34);q.bezierCurveTo(-14,-58,17,-67,33,-51);q.quadraticCurveTo(47,-47,52,-29);q.quadraticCurveTo(45,-13,21,-20);q.quadraticCurveTo(2,-16,-6,-34);},gradient(-5,-59,48,-19,ice?[[0,'#e4fbff'],[.5,'#90cedf'],[1,'#4c9caf']]:[[0,'#eaf5b0'],[.5,'#a9c96e'],[1,'#70944e']]),edge,2.1);
  oval(50+attack*5,-32,11,13,ice?'#78b8ca':'#719651',edge,2.2);oval(51+attack*5,-32,6,8,ice?'#295c76':'#385736');oval(47+attack*5,-35,2,3,'rgba(255,255,255,.45)');
  if(ice){for(const [x,y] of [[-2,-54],[9,-63],[22,-58]])path(q=>{q.moveTo(x-5,y+8);q.lineTo(x,y-13);q.lineTo(x+7,y+7);},gradient(x,y-13,x,y+8,[[0,'#f7ffff'],[1,'#83cde8']]),'#528ba7',1.1);}
  else{path(q=>{q.moveTo(-15,-39);q.quadraticCurveTo(-30,-63,-19,-69);q.quadraticCurveTo(-13,-49,-5,-39);},'#83a550','#5b7843');}
 }
 for(const x of [-10,7]){oval(x,-3,6.7,8.8,'#fffdf0',edge);oval(x+2,-2,3.1,5.1,ink);oval(x+3,-4,1.2,1.6,'#fff');}
 c.beginPath();c.moveTo(-8,10);c.quadraticCurveTo(0,14,10,8);c.strokeStyle=ink;c.lineWidth=1.8;c.stroke();
 if(hurt)oval(0,4,29,15,`rgba(241,95,69,${hurt*.29})`);
 c.restore();if(p.sleeping){c.fillStyle='#def5fd';c.font='bold 17px sans-serif';c.fillText('Z',40,-87);c.font='bold 12px sans-serif';c.fillText('z',51,-99);}c.restore();return true;
}
