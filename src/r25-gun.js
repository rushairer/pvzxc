// Four-barrel cluster, shared by the actual painter and visual projectile launch.
export const GUN_PORTS=Object.freeze([[59,-14],[51,0],[66,0],[59,14]].map(Object.freeze));
export const isClusterGun=id=>['gatling-pea','gatling-base','doom-gatling','cherry-gatling','ultimate-cherry-shooter','xc-ultimate-cherry-gatling','xc-final-cherry-gatling','xc-end-cherry-gatling'].includes(id);
export function gunLaunchOffset(p,index,board,origin,y,cellX,cellY){
 if(!isClusterGun(p.id))return {};
 const scale=board.rows===6?.8:.9,angle=Math.sin((p.age||0)*2.45)*.025;
 const [px,py]=GUN_PORTS[index%4],x=px-3,yy=py;
 const support=p.platform?8:0;
 return {visualLaunchX:cellX+scale*(-7+x*Math.cos(angle)-yy*Math.sin(angle))-origin,
 visualLaunchY:cellY+.23*board.ch-support+scale*(-58+Math.sin((p.age||0)*2.45)*1.2+x*Math.sin(angle)+yy*Math.cos(angle))-y};
}
