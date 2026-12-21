// Keep both arterial junctions straight. The slow bends avoid the old
// benches, open foot trail, curb lanes and forest parking stalls.
const drives127=[[-6,2,'Cedar Parkway','westBays'],[3,-4,'Laurel Parkway','laurelBays']].map(([i,j,name,lot])=>({x:center(i),z:center(j),name,lot}));
const woodsPath127=(z,u)=>z+.86*sin(u*.108)*(1-easeBody(portion(abs(u),30,48)));
function wood127(q,margin=0){
 if(!q||q.lot||q.deck88)return null;
 for(const d of drives127)if(abs(q.x-d.x)<50+margin&&abs(q.z-d.z)<5.7+margin&&abs(q.z-woodsPath127(d.z,q.x-d.x))<4.39+margin)return d;
 return null
}
function route127(a,b){
 if(a.deck88||b.deck88||a.lot||b.lot)return null;
 const cross=(d,x,y)=>{
  const n=Math.ceil(abs(y-x)/4),line=[];
  for(let i=1;i<=n;i++){const u=mix(x,y,i/n);line.push({x:u,z:woodsPath127(d.z,u-d.x)})}
  return line
 };
 for(const d of drives127){
  if(abs(b.x-d.x)>61||abs(b.z-d.z)>8||abs(a.x-d.x)>61||abs(a.z-d.z)>8)continue;
  return cross(d,a.x,b.x).concat(b)
 }
 // An arrival from the wider street grid belongs at one of the signed
 // junctions. Don't route a car up the walking trail.
 const from=wood127(a,1.5),to=wood127(b,1.5);if(!from&&!to)return null;
 const joins=(d,q)=>d?[-1,1].map(s=>({x:d.x+s*SPAN*.5,z:d.z})):[q];
 let best=null,cost=Infinity;
 for(const u of joins(from,a))for(const v of joins(to,b)){
  const line=gridRoute74(u,v);let len=dist(a,u)+dist(v,b),prev=u;
  for(const t of line){len+=dist(prev,t);prev=t}
  if(len>=cost)continue;
  const prefix=from?cross(from,a.x,u.x):[],tail=to?cross(to,v.x,b.x).concat(b):[];
  cost=len;best=prefix.concat(line,tail)
 }
 return best
}
function mapWoods127(g,x,z,s){
 g.save();g.beginPath();for(let u=-54;u<=54;u+=2)g.lineTo(x+u,woodsPath127(z,u));
 g.strokeStyle='#c3b993';g.lineWidth=8.93;g.stroke();g.strokeStyle='#555d62';g.lineWidth=6.34;g.stroke();
 if(s>.8){g.setLineDash([1.8,1.5]);g.strokeStyle='#eed59a';g.lineWidth=.39;g.stroke();g.fillStyle='#f9ebc0';for(const u of [-26,0,26])g.fillRect(x+u-1.03,woodsPath127(z,u)-3.23,2.06,6.44)}
 g.restore()
}
function parkway127(x,z,north){
 tr();const path=(u,w,h)=>[x+u,h,woodsPath127(z,u)+w],asphalt=north?'#5d6265':'#655f5a';
 for(let i=-25;i<25;i++){
  const a=i*2,b=a+2,paint=(w,v,h,c)=>quad(path(a,w,h),path(b,w,h),path(b,v,h),path(a,v,h),c);
  paint(-5.25,4.58,.051,'#bcac86');paint(-3.44,3.44,.059,asphalt);
  for(const side of [-1,1])paint(3.163*side,3.269*side,.064,'#e1daca');
  if(i%2===0&&abs(a)<44)paint(-.061,.061,.064,'#efbc65')
 }
 for(const u of [-27,0,27]){
  for(let j=-4;j<=4;j++)quad(path(u-1.048,j*.737-.18,.073),path(u+1.048,j*.737-.18,.073),path(u+1.048,j*.737+.18,.073),path(u-1.048,j*.737+.18,.073),'#f9ebcd');
  for(const side of [-1,1]){
   const a=u+side*2.65,b=a+side*.275;
   quad(path(a,.27*side,.072),path(b,.27*side,.072),path(b,3.03*side,.072),path(a,3.03*side,.072),'#e4d6ba')
  }
 }
 for(const side of [-1,1]){
  const mouth=x+side*49.93;
  driveMouth(mouth,z,false,'Parkway entrance',6.92);
  for(const s of [-1,1]){
   const edge=z+s*3.415;
   polygon([pt(mouth-side*2.21,.072,edge),pt(mouth,.072,edge+s*1.21),pt(mouth,.072,edge)],'#666562');
   flat(mouth-side*1.65,.079,edge+s*.19,.439,.217,'#f8c570')
  }
  // Yield bars at each exit, timber signs on the verges and short split
  // rails between crossings, never across the walkway itself.
  flat(x+side*45.86,.074,z+side*1.71,.331,2.874,'#eee0bf');
  for(const u of [18,37]){
   const X=x+side*u,Z=z+5.368;
   for(const h of [.39,.841])box(X,h,Z,6.01,.119,.115,'#8b6745');
   for(const k of [-1,0,1]){box(X+2.964*k,.024,Z,.166,1.014,.17,'#664733');propBounds(X+2.964*k,Z,.162,.167,1.03)}
  }
  tr(x+side*42.39,z-side*5.812,side*PI/2);
  for(const j of [-1,1]){box(j*1.19,.03,0,.132,2.1,.128,'#684d3d');propBounds(j*1.19,0,.14,.142,2.1)}
  box(0,1.25,0,3.23,1.18,.163,'#254a3e');box(0,1.265,.092,3.17,.052,.025,'#fbce75');
  for(const face of [-1,1]){
   tr(x+side*42.39,z-side*5.812,face*PI/2);
   facadeType(0,2.062,.094,north?'LAUREL':'CEDAR',2.69,.421,'#ffefc7',.11);facadeType(0,1.571,.094,'10 MPH',2.32,.26,'#ffd691',.14)
  }tr()
 }
}
