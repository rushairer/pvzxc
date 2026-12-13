// Transient presentation only: does not persist, consume RNG or change combat.
// Existing plant artwork remains untouched. Use simulation clock, not wall time.
export const R83_FX_LIMIT=12;
export function r83Prune(s){
 if(s.r83Fx?.length)s.r83Fx=s.r83Fx.filter(e=>e.end>s.t);
}
export function r83Event(s,kind,row,start,width){
 r83Prune(s);
 const list=s.r83Fx??=[],life=kind==='fusion'?.78:.58;
 if(list.length>=R83_FX_LIMIT)list.splice(0,list.length-R83_FX_LIMIT+1);
 list.push({kind,row,start,width,born:s.t,end:s.t+life});
}
const TAU=Math.PI*2;
function ring(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();}
function corners(c,x,y,w,h){
 const k=12;c.beginPath();
 for(const [a,b,dx,dy] of [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]]){
  c.moveTo(a+dx*k,b);c.lineTo(a,b);c.lineTo(a,b+dy*k);
 }
 c.stroke();
}
export function drawR83Feedback(c,s,B,targets=[],reduced=false){
 if(!s)return;
 c.save();
 for(const q of targets||[]){
  const x=B.x+q.start*B.cw+4,y=B.y+q.row*B.ch+4,w=q.width*B.cw-8,h=B.ch-8;
  c.globalAlpha=.85;c.strokeStyle=q.width===3?'#ffe8a0':'#bcf4ac';c.lineWidth=2.5;
  corners(c,x,y,w,h);
  // Distinct central catalyst target or left anchor of the earned footprint.
  c.globalAlpha=.64;c.fillStyle=c.strokeStyle;
  const anchor=B.x+(q.col+.5)*B.cw;c.beginPath();c.moveTo(anchor,y+3);c.lineTo(anchor-7,y+12);c.lineTo(anchor+7,y+12);c.closePath();c.fill();
 }
 for(const e of s.r83Fx||[]){
  const t=(s.t-e.born)/(e.end-e.born);
  if(t<0||t>=1)continue;
  const x=B.x+(e.start+e.width/2)*B.cw,y=B.y+(e.row+.78)*B.ch,fade=1-t;
  c.strokeStyle=e.kind==='armor'?'#a9e5ff':'#ffdf82';c.lineWidth=3;
  c.globalAlpha=fade*.85;
  if(reduced){ring(c,x,y,e.width*B.cw*.37,10);continue;}
  if(e.kind==='fusion'){
   // Three separate golden streams gather at the catalyst, then burst upward.
   for(let i=-1;i<=1;i++){
    const u=Math.min(1,t*2),start=x+i*B.cw,px=start+(x-start)*u,py=y-15-42*Math.sin(u*Math.PI/2);
    c.beginPath();c.moveTo(start,y-8);c.quadraticCurveTo((start+px)/2,y-54,px,py);c.stroke();
    c.fillStyle='#fff7ce';c.beginPath();c.arc(px,py,4+3*fade,0,TAU);c.fill();
   }
   if(t>.36){c.lineWidth=2;ring(c,x,y-36,12+72*(t-.36),8+32*(t-.36));}
  }else{
   // Two-cell planting / armor lock: expand around both occupied cells, not one.
   const spread=.28+.20*t;
   ring(c,x,y,e.width*B.cw*spread,7+12*t);
   for(const sign of [-1,1]){
    const px=x+sign*B.cw*.55,py=y-8-46*t;
    c.beginPath();c.moveTo(px-5,py);c.lineTo(px,py-7);c.lineTo(px+5,py);c.lineTo(px,py+7);c.closePath();c.fillStyle=e.kind==='armor'?'#d9f8ff':'#fff4bf';c.fill();
   }
  }
 }
 c.restore();
}
