// New eastern maps: explicitly mapped paths follow the painted roads and plaza.
// Points are percentages; each route has a walkable radius. The first 8 regions retain their original rules.
const EAST_ROADS={
 eastworld:{start:[40,44],spots:[[48,23],[26,29],[84,15],[18,70],[49,82],[84,65]],routes:[
 [5,[[15,18],[26,29],[40,32],[48,23],[65,29],[77,24],[84,15]]],
 [5,[[48,23],[41,32],[40,44],[29,53],[19,65],[18,70],[22,77],[34,79],[49,82],[60,85],[72,76],[84,65]]]]},
 ridgecamp:{start:[52,87],spots:[[34,31],[67,34],[39,53],[41,78],[53,18],[52,87]],routes:[
 [10,[[52,87],[43,76],[43,61],[51,50],[51,40],[47,28],[53,18]]],
 [9,[[34,31],[47,28],[67,34]]],[8,[[39,53],[51,50]]],[7,[[41,78],[43,76]]]]},
 ridge:{start:[48,88],spots:[[47,54],[67,40],[60,75],[48,88],[52,13]],routes:[
 [9,[[48,88],[59,75],[55,65],[42,57],[42,51],[57,43],[67,40],[60,30],[43,25],[43,19],[52,13]]]]},
 observatory:{start:[51,80],spots:[[50,51],[32,44],[50,19],[51,80],[64,70]],routes:[
 [12,[[51,80],[51,65],[50,51],[50,32],[50,19]]],[12,[[32,44],[50,51],[67,49]]],[10,[[51,65],[64,70]]]]},
 oasis:{start:[50,82],spots:[[37,23],[50,49],[31,40],[69,58],[50,82],[52,67]],routes:[
 [11,[[50,82],[51,65],[50,49],[43,37],[37,23]]],[10,[[31,40],[43,37],[50,49],[69,58]]]]},
 canyon:{start:[50,87],spots:[[44,55],[64,35],[60,72],[50,87],[40,14]],routes:[
 [9,[[50,87],[60,72],[48,65],[34,58],[44,55],[59,46],[64,35],[58,27],[40,24],[40,14]]]]},
 suntemple:{start:[50,82],spots:[[50,51],[36,37],[50,17],[50,82]],routes:[
 [11,[[50,82],[50,66],[50,51],[50,33],[50,17]]],[10,[[36,37],[50,33],[64,37]]]]}
};
for(const [key,r] of Object.entries(EAST_ROADS)){MAPS[key].start=r.start;MAPS[key].spots=r.spots;MAPS[key].routes=r.routes;MAPS[key].blocks=[]}
function segmentDistance(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}
function easternRoadContains(id,x,y){const roads=MAPS[id].routes;if(!roads)return true;return roads.some(([radius,points])=>points.slice(1).some((b,i)=>segmentDistance(x,y,points[i],b)<=radius))}
function routeLine(id,a,b){const n=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/1.2);for(let i=0;i<=n;i++){let t=n?i/n:0;if(!canWalk(id,a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t))return false}return true}
// Grid breadth-first search, then simplify to clear line segments. Route planning runs only on a direct tap.
function planEastRoute(id,start,goal){
 if(!canWalk(id,goal.x,goal.y))return [];
 if(routeLine(id,start,goal))return [goal];
 const step=2,N=51,dirs=[[2,0],[-2,0],[0,2],[0,-2],[2,2],[2,-2],[-2,2],[-2,-2]];
 const key=(x,y)=>y/step*N+x/step;
 const pos=k=>({x:(k%N)*step,y:Math.floor(k/N)*step});
 function nearest(p){let best=null,d=Infinity;for(let x=Math.max(0,Math.round(p.x/2)*2-6);x<=Math.min(100,Math.round(p.x/2)*2+6);x+=2)for(let y=Math.max(0,Math.round(p.y/2)*2-6);y<=Math.min(100,Math.round(p.y/2)*2+6);y+=2){let nd=Math.hypot(x-p.x,y-p.y);if(nd<d&&canWalk(id,x,y)&&routeLine(id,p,{x,y})){d=nd;best=key(x,y)}}return best}
 let a=nearest(start),b=nearest(goal);if(a===null||b===null)return [];
 let prev=new Map([[a,null]]),q=[a];
 for(let i=0;i<q.length&&!prev.has(b);i++){let k=q[i],p=pos(k);for(let [dx,dy] of dirs){let x=p.x+dx,y=p.y+dy;if(x<0||x>100||y<0||y>100)continue;let v=key(x,y);if(!prev.has(v)&&canWalk(id,x,y)&&routeLine(id,p,{x,y})){prev.set(v,k);q.push(v)}}}
 if(!prev.has(b))return [];let points=[goal],k=b;while(k!==null){points.unshift(pos(k));k=prev.get(k)}
 let out=[],from=start,i=0;while(i<points.length){let j=points.length-1;while(j>i&&!routeLine(id,from,points[j]))j--;out.push(points[j]);from=points[j];i=j+1}return out
}
