// R2-19: dedicated scalable vector portraits for small puff-shroom variants.
export const R2_19_PUFF_IDS=Object.freeze(['puff','puff-pea','puff-nut','puff-ice','puff-squash','doom-puff','puff-fume','v6-chomper-puff','v6-cherry-puff','v6-potato-puff','frost-gatling-puff','travel-gatling-puff','travel-frost-gatling','travel-iron-puff']);
const IDS=new Set(R2_19_PUFF_IDS);
export const isR2_19PuffArt=id=>IDS.has(id);
const palettes={
 puff:['#e9e1c8','#b8a7ce','#786b9d','#4c466d'],
 pea:['#d9edaa','#83b75a','#4f8d45','#315b38'],
 nut:['#ead1a0','#b88a54','#80532f','#543b2b'],
 ice:['#efffff','#a9e1ed','#5eabc5','#326e8c'],
 squash:['#e7f3a1','#9ac45e','#5f923f','#3c6938'],
 doom:['#d5d0dc','#797080','#3d354c','#282331'],
 fume:['#eee3f4','#bca2cb','#80658f','#554267'],
 chomp:['#e8d7f0','#a88cba','#6f587d','#42364d'],
 cherry:['#ffe3df','#e97970','#ae3d4b','#702c3a'],
 mine:['#e8d4a4','#b18b58','#7b5c36','#4a3d2b'],
 steel:['#e7f0ed','#94b9b1','#537d7b','#355354']
};
function oval(c,x,y,rx,ry,fill,stroke='#354b43',w=1.8){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
function path(c,pts,fill,stroke='#354b43',w=1.8){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
function leaf(c,side,y,color){c.save();c.translate(side*7,y);c.rotate(side*.45);path(c,[[0,0],[-side*18,-12],[-side*28,-3],[-side*19,7]],color,'#3e7045',1.3);c.restore();}
export function drawR2_19Puff(c,p,time=0,reduced=false){
 if(!isR2_19PuffArt(p?.id))return false;
 const id=p.id,key=id==='puff'?'puff':id==='puff-pea'?'pea':id==='puff-nut'?'nut':id==='puff-ice'||id==='frost-gatling-puff'||id==='travel-frost-gatling'?'ice':id==='puff-squash'?'squash':id==='doom-puff'?'doom':id==='puff-fume'?'fume':id==='v6-chomper-puff'?'chomp':id==='v6-cherry-puff'?'cherry':id==='v6-potato-puff'?'mine':id==='travel-iron-puff'?'steel':'pea';
 const [hi,mid,low,ink]=palettes[key],sway=reduced?0:Math.sin((p.age??time)*2.8)*1.5,attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24)),hurt=Math.max(0,Math.min(1,(p.hurtFx||0)/.26));
 c.save();oval(c,0,5,27,6,'rgba(25,54,42,.22)',null);c.translate(sway,-attack*2+hurt*2);
 leaf(c,-1,-2,'#74a95d');leaf(c,1,0,'#8bbd67');
 if(key==='mine'){oval(c,0,-16,24,16,mid,ink,2);for(let i=-2;i<=2;i++)oval(c,i*7,-23,3,3,hi,null);}
 else{
  path(c,[[-9,1],[-10,-22],[-6,-42],[7,-42],[12,-21],[9,1]],mid,ink,2);
  oval(c,0,-45,key==='nut'?22:24,key==='ice'?20:18,hi,ink,2);
  path(c,[[-22,-46],[-15,-60],[-2,-66],[14,-60],[23,-47],[13,-38],[-14,-38]],mid,ink,1.7);
  oval(c,-10,-49,6,3,'rgba(255,255,255,.42)',null);
 }
 if(key==='doom'){oval(c,0,-46,6,5,'#f2b45c','#6a4432',1.2);oval(c,0,-46,2,2,'#4b2830',null);}
 else if(key==='fume'){oval(c,0,-48,13,8,'#eadcf0',ink,1.2);for(let i=0;i<3;i++)oval(c,-7+i*7,-48,2,2,'#6d567c',null);}
 else if(key==='chomp'){path(c,[[-13,-48],[-7,-58],[0,-47],[7,-58],[14,-48],[9,-36],[-9,-36]],'#d4a8cb',ink,1.5);path(c,[[-8,-39],[0,-31],[8,-39]],'#fff0c8',ink,1);}
 else if(key==='cherry'){oval(c,-8,-48,6,5,'#c63e4a',ink,1);oval(c,8,-48,6,5,'#c63e4a',ink,1);line(c,[[0,-57],[4,-67]],'#54894d',2);}
 else{
  oval(c,-8,-47,4,5,'#fff9e8',ink,1);oval(c,8,-47,4,5,'#fff9e8',ink,1);
  oval(c,-7,-46,1.8,2.6,ink,null);oval(c,9,-46,1.8,2.6,ink,null);
  c.beginPath();c.moveTo(-4,-36);c.quadraticCurveTo(0,-32,5,-36);c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();
 }
 if(key==='ice'){path(c,[[-16,-60],[-8,-72],[0,-63],[8,-76],[17,-60]],'#c8f7ff','#5f9fb7',1.3);}
 if(key==='steel'){for(let i=0;i<4;i++)path(c,[[-18+i*12,-41],[-13+i*12,-49],[-8+i*12,-41]],'#d9e9df','#517d78',1);}
 if(hurt)oval(c,0,-43,28,24,'rgba(255,255,255,.2)',null);
 c.restore();return true;
}
function line(c,pts,color,w){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.strokeStyle=color;c.lineWidth=w;c.stroke();}
