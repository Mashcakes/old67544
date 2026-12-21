// Cache a tree *to* each recently requested destination instead of doing a
// whole city search for each moving GPS dot. Access from both ends of the
// current segment; keep private entrances and named pins as the last leg.
const trees143=new Map(),graph143=new Map();
function net143(){
 for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++){
  const key=i*64+j,edges=[];
  for(let d=0;d<4;d++){const e=roadLeg(i,j,d);if(e)edges.push(e)}
  graph143.set(key,edges.concat(meet143.get(key)||[]))
 }
}
function treeTo143(key){
 let memo=trees143.get(key);if(memo)return memo;
 if(!graph143.size)net143();
 const map=new Map([[key,{cost:0,next:0}]]),todo=[key];
 for(let i=0;i<todo.length;i++){
  const k=todo[i],v=map.get(k);
  for(const edge of graph143.get(k)||[]){
   const j=edge.I*64+edge.J,d=v.cost+(edge.cut143?span143+4:SPAN);
   if((map.get(j)?.cost??Infinity)<=d)continue;
   map.set(j,{cost:d,next:k,edge});todo.push(j)
  }
 }
 if(trees143.size>=16)trees143.delete(trees143.keys().next().value);
 trees143.set(key,map);return map
}
function snap143(q){
 const r=onPike143(q,6.45);
 if(r)return {edge:r.v.edges[0],t:r.t,length:span143};
 const u=street(q.x),v=street(q.z),h=abs(q.x-road(u))>=abs(q.z-road(v));
 const horizontal=()=>roadLeg(idx(q.x),v,1),vertical=()=>roadLeg(u,idx(q.z),2);
 const edge=h?horizontal():vertical()||horizontal();
 return {edge,t:cl(alongLeg(edge,q),0,SPAN),length:SPAN}
}
function shortcut143(a,b){
 if(a.lot||b.lot||a.deck88||b.deck88||!Number.isFinite(a.x+a.z+b.x+b.z)||dist(a,b)<37||Math.max(a.x,a.z,b.x,b.z)>lastStreet+23)return null;
 const l=snap143(a),r=snap143(b),path=[];
 const trace=(s,lo,hi)=>{
  const delta=hi-lo,n=s.edge.cut143?Math.ceil(abs(delta)/6.2):1;
  for(let i=0;i<=n;i++)path.push(lanePoint(s.edge,lo+delta*i/Math.max(1,n),0))
 };
 if(l.edge.key===r.edge.key){
  if(!l.edge.cut143)return null;trace(l,l.t,r.t);return path.concat(b)
 }
 const keys=e=>[e.i*64+e.j,e.I*64+e.J],start=keys(l.edge),end=keys(r.edge);
 let cost=Infinity,from,to,route;
 for(let j=0;j<2;j++){
  const nodes=treeTo143(end[j]);
  for(let i=0;i<2;i++){
   const d=(nodes.get(start[i])?.cost??Infinity)+(i?l.length-l.t:l.t)+(j?r.length-r.t:r.t);
   if(d<cost){cost=d;from=i;to=j;route=nodes}
  }
 }
 if(!route)return null;
 let used=l.edge.cut143||r.edge.cut143,key=start[from];const via=[];
 while(key!==end[to]){
  const row=route.get(key);if(!row||via.length>64)return null;
  via.push(row.edge);used||=row.edge.cut143;key=row.next
 }
 if(!used)return null;
 trace(l,l.t,from?l.length:0);
 for(const edge of via)if(edge.cut143)trace({edge},span143,0);else path.push({x:edge.x,z:edge.z});
 trace(r,to?r.length:0,r.t);
 const line=bendsOnMap94(path,a,b);line.push(b);return line.filter((v,i)=>dist(i?line[i-1]:a,v)>.47)
}
function addPike143(path,v){
 const a=point143(v,0);path.moveTo(a.x,a.z);
 for(let j=1;j<=26;j++){const a=point143(v,j*span143/26);path.lineTo(a.x,a.z)}
}
function mapPikes143(g,s,cx,cz,span){
 g.save();g.lineJoin='round';g.lineCap='round';g.beginPath();
 const inMap=r=>abs(r.x-cx)<span*.72+83&&abs(r.z-cz)<span*.72+83;
 for(const v of pikes143.values())if(inMap(v))addPike143(g,v);
 for(const [w,col] of [[13,'#323944'],[10.4,'#928875'],[5.51,'#f4d18b']]){g.strokeStyle=col;g.lineWidth=w;g.stroke()}
 if(s>1.65)for(const v of pikes143.values())if(inMap(v)){
  const q=point143(v,span143*.5,0);g.save();g.translate(q.x,q.z);g.rotate(v.a-PI/2);g.scale(1/s,1/s);
  g.textAlign='center';g.font='bold 13px Arial';g.fillStyle='#22283a';g.fillText(v.name,0,4);g.restore()
 }
 g.restore()
}
