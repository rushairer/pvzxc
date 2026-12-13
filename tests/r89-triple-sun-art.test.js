import test from 'node:test';
import assert from 'node:assert/strict';
import {drawTripleSun} from '../src/r88-art.js';
import {paintPlant} from '../src/render.js';
import {createPlant,getPlant,recipeFor} from '../src/model.js';
function record(){
 const strokes=[],ellipses=[],translations=[];let depth=0,path=[];
 const c=new Proxy({save(){depth++;},restore(){depth--;},translate(...v){translations.push(v);},beginPath(){path=[];},moveTo(...v){path.push(['M',...v]);},quadraticCurveTo(...v){path.push(['Q',...v]);},bezierCurveTo(...v){path.push(['B',...v]);},lineTo(...v){path.push(['L',...v]);},ellipse(...v){ellipses.push(v);},stroke(){strokes.push({color:c.strokeStyle,path:[...path]});},createRadialGradient(){return {addColorStop(){}};}},{get(o,k){return k in o?o[k]:(()=>{});},set(o,k,v){o[k]=v;return true;}});
 return {c,strokes,ellipses,translations,depth:()=>depth};
}
test('R91 triple sunflower has one root stalk, two attached upper branches, one leaf pair and three connected heads',()=>{
 const p=createPlant('triple-sun'),copy=structuredClone(p);
 for(const render of [r=>drawTripleSun(r.c,p,0,true),r=>paintPlant(r.c,p,50,110,.9,0)]){
  const r=record();render(r);assert.equal(r.depth(),0);
  const stem=r.strokes.filter(s=>s.color==='#2c602a');
  assert.equal(stem.length,1,'one main stem');
  assert.ok(stem[0].path.at(-1).at(-1)<-90,'clearly elevated flower crown');
  const branches=r.strokes.filter(s=>s.color==='#356c2e');
  assert.equal(branches.length,2,'both side flowers have visible green branches');
  const [,cx,cy,tx,ty]=stem[0].path[1],t=.55,u=1-t;
  const jx=2*u*t*cx+t*t*tx,jy=u*u*2+2*u*t*cy+t*t*ty;
  const heads=r.translations.slice(-3);
  for(let i=0;i<2;i++){
   const [start,curve]=branches[i].path;
   assert.ok(Math.abs(start[1]-jx)<1e-8&&Math.abs(start[2]-jy)<1e-8,'branch starts exactly on main stalk');
   assert.deepEqual(curve.slice(-2),heads[i],'branch ends at flower center');
  }
  assert.deepEqual([tx,ty],heads[2],'central flower ends the main stalk');
  assert.equal(r.strokes.filter(s=>s.color==='#285629').length,2,'one basal leaf pair');
  assert.equal(r.ellipses.filter(e=>e[2]===22&&e[3]===21).length,3,'three flower faces');
 }
 assert.deepEqual(p,copy);assert.equal(drawTripleSun({},createPlant('sun')),false);
 const spec=getPlant('triple-sun');assert.equal(spec.sun,75);assert.equal(spec.sunInterval,20);assert.equal(spec.ultimate,false);assert.equal(recipeFor('twin-sun','sun').id,spec.id);
});
