// Keep the survey pins of all occupied lots and both gates fixed. Move the
// bend before Larkspur out of its parking bays and give the signs a verge.
function cutPoint760(d,v){
 const edge=v<264?0:528;
 const relief=7.2*easeBody((v-144)/44)*(1-easeBody((v-188)/25));
 return local553(d+relief,mix(edge,v,easeBody((d-18)/22)))
}
function approach760(a,b,west){
 const lane=west?4.48:4.2,shoulder=west?6.11:5.7;
 const depth=q=>road(EDGE)-(west?q.x:q.z);
 if(Math.max(depth(a),depth(b))<=7.46)return;
 const edge=(q,s,asphalt)=>{
  const u=Math.max(7.46,depth(q)),t=easeBody((u-7.46)/12.5);
  const width=asphalt?mix(7.48,lane,t):mix(7.82,shoulder,t);
  const p=off553(q,s*width);
  if(u===7.46)p[west?'x':'z']=road(EDGE)-u;
  return [p.x,asphalt?-.032:-.081,p.z]
 };
 const surface=blend('#414351','#464652',easeBody((Math.min(depth(a),depth(b))-7.46)/10));
 for(const k of [false,true])quad(edge(a,-1,k),edge(b,-1,k),edge(b,1,k),edge(a,1,k),k?surface:west?'#b49a72':'#a8946c')
}
function mouth760(b){
 const {x,z}=b.gate,i=spine553.indexOf(b.gate);
 const rail=spine553.slice(i-6,i+7).map(v=>off553(v,-4.48));
 // Split the apron at each vertex of the road edge so the two triangle
 // strips share even the short line segments inside a turn.
 const xAt=d=>{
  const j=rail.findIndex(v=>v.z>=z+d),a=rail[j-1],c=rail[j];
  return mix(a.x,c.x,(z+d-a.z)/(c.z-a.z))
 };
 const r=2.28,end=4.22+r,rows=[0,4.22,4.33,4.58,5.05,5.7,end];
 for(const s of [-1,1]){
  const edges=[...rows,...rail.map(q=>(q.z-z)*s).filter(t=>t>0&&t<end)].sort((a,b)=>a-b);
  const pair=t=>{
   const u=xAt(t*s),v=t<=4.22?x+10:u+(x+10-u)*(1-Math.sqrt(Math.max(0,1-((end-t)/r)**2)));
   return [[u-.018,-.014,z+s*t],[v,-.014,z+s*t]]
  };
  let a=pair(0);
  for(const t of edges.slice(1)){
   const c=pair(t);quad(a[0],a[1],c[1],c[0],'#5c5d62');a=c
  }
 }
}
function drive760(){
 const p=(u,v)=>{const q=at617(131+u,v);return [q.x,-.05,q.z]};
 // A recessed gravel entrance; the painted edge ends at the two radii.
 for(const s of [-1,1]){
  const a=p(0,197);let v=p(11*s,197);
  for(const [x,z] of [[11,199.6],[9,200.8],[8.24,201.7],[8,202.8],[8,205],[0,205]]){
   const w=p(s*x,z);polygon([a,v,w],'#a99a80');v=w
  }
 }
}
function plant760(x,z,s,i){
 for(const [dx,dz] of [[i%2?1.4:-1.4,7.94],[1.4,7.94],[1.21,6.86],[-.7,6.96]]){
  const q={x:x+dx,z:z+s*dz},lane=frame576(q);
  if((!lane.along||abs(lane.offset)>7.76)&&!solid(q.x,q.z,.6))return q
 }
}
