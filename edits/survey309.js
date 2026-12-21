// Local collectors follow pre-subdivision rights of way. The short blocks
// at either end join the existing street graph rather than dead-ending in it.
const corridors309=[
 ['Alameda Drive',0,2,1,20,[-3.12,2.9]],
 ['Highland Road',-4,-8,1,25,[-3.39,1.95]],
 ['Skyview Drive',5,-6,-1,20,[-3.1,2.48,-2.82]],
 ['Buena Vista Rd',-7,-1,-1,20,[2.92,-2.22]],
 ['Botanic Way',0,-4,1,20,[-3.6,2.41]],
 ['Exchange Road',5,3,-1,20,[3.72]],
 ['Marina Cut',7,1,-1,20,[2.52]],
 ['Granite Street',4,5,1,20,[-4.16]],
 ['Timber Road',-8,6,1,25,[3.54,-2.66]]
];
function setback309(i,j,d){
 const arms=meet143.get(i*64+j);
 return arms?.some(e=>mod(e.d-d,4)===.5)?9.53:0
}
function survey309(){
 // Stagger narrow plots and long residential curves away from ramps.
 // A signed fourth term on a span is a second, reversed bend.
 for(const [name,v,axis,runs] of [
  ['Seacrest St',0,3,[[0,-3.19,.49],[1,2.65,.29,-2.05]]],
  ['Mission St',0,4,[[0,3.74,.58],[1,-2.68,.46]]],
  ['Liberty Ave',0,2,[[0,-3.67,.42],[7,3.31,.58]]],
  ['Garden St',0,-1,[[-7,-2.97,.51],[-6,4.23,.39],[-5,-3.61,.57],[-4,3.76,.32,-1.9]]],
  ['Sunrise Rd',0,-7,[[5,-3.04,.61],[6,3.44,.56],[7,-2.14,.37,2.62]]],
  ['Heights Dr',0,-8,[[-7,2.72,.34,-2.33],[-6,-4.4,.46],[-5,3.75,.52],[-4,-2.55,.4],[-3,3.22,.54]]],
  ['Orchard Row',0,-6,[[5,-3.8,.53],[6,3.84,.62]]],
  ['Coral Rise',1,7,[[-5,2.61,.54]]],
  ['Seabreeze Dr',1,8,[[1,-5.18,.61],[2,5.75,.42],[6,-6.17,.49],[7,7.34,.51]]],
  ['Cottonwood Dr',1,-4,[[5,-5.08,.45],[7,3.76,.37,-2.69]]],
  ['Acacia Ave',1,-2,[[4,-4.18,.54],[5,5.7,.52]]],
  ['Northgate Place',1,3,[[-7,3.81,.53],[-6,-4.41,.46],[-5,3.02,.3,-2.68]]],
  ['Vineyard Dr',1,-5,[[5,4.81,.53],[7,-4.29,.4]]],
  ['Sunset Dr',0,8,[[-8,-3.54,.61],[-7,4.39,.47],[-6,-3.27,.37,2.32]]]
 ])for(const [k,offset,apex,return152] of runs){
  const i=v?axis:k,j=v?k:axis,key=key94(i,j,v);
  if(runs94.has(key)||v&&malls94.has(i*32+j)||frontage88.has(i+':'+j+':'+(v?2:1)))continue;
  const main=!!(v?avenues89.x[i]:avenues89.z[j]);
  runs94.set(key,{name,v,i,j,main,x:road(i),z:road(j),offset,apex,return152,new309:true})
 }
 // Permeable for people on foot, not through routes for cars. Leave a
 // turning head only where there are homes at the open end of the street.
 for(const [i,j,name,end152] of [[-6,-8,'Citrus Court',1],[-6,7,'Gentry Place',-1],[4,-7,'Slate Walk',0],[5,-4,'Ibis Park',0],[7,5,'Mariner Steps',0],[3,5,'The Arcade',0],[-2,6,'Forge Plaza',0]]){
  if(!run94(i,j,true))malls94.set(i*32+j,{i,j,name,x:road(i),z:center(j),end152})
 }
 for(const [name,i,j,v] of [['Sunset Row',1,4,1],['Union Lane',3,3,1],['Produce Alley',5,5,0],['Glassworks',5,4,1],['Otis Row',-4,-5,0],['Depot Lane',-3,-8,1],['Rose Alley',7,-4,1],['Pacific Mews',7,4,0],['Walnut Lane',-6,-5,0]]){
  courts94.set(i*32+j,{name,i,j,v,x:center(i),z:center(j)})
 }
}
function infill309(l,r,face,sign,outer){
 const b=l.bounds,old=coords(l.entry),offset=(b.x<r.x?1:-1)*Math.min(7.12,b.w*.278);
 const count=r.urban?0:plan216(l,b.x+offset).count;
 l.prev309={...old,count,bay:{x:b.x+offset,z:old.z+face*3.69}};
 const lot=mod(l.seq*17+r.i*3+r.j,5);
 // Keep the original garage class and the two houses on each frontage.
 const width=count===3?29.1:count===2?21.8:outer?20.8-lot*.59:15.8+lot*.55;
 const x=r.x+sign*(outer?count===3?28.4:26.7+.28*lot:count===3?1.89:.5+.25*lot);
 const limit=outer?30.25+lot*1.12:count===3?39.93:38.68+lot*.27;
 const run=run94(l.i,l.j+Number(face>0),false),cut=x-sign*Math.min(7.12,width*.278);
 const front=count?Math.min(limit,SPAN*.5-17.86+face*shift94(run,cut-road(l.i))):limit;
 const depth=(count===3?17.24:count===2?16.54:outer?18.45-lot*.73:14.46+lot*.32)-(limit-front);
 const z=r.z+face*(front-depth*.5);
 l.bounds={x,z,w:width,d:depth};l.entry={x,z:r.z+face*(front+1.68)};
 l.cross143=r.name;Object.assign(l,l.entry);
 return l.bounds
}
function restore309(){
 if(G.survey309)return;
 const homes=entrances.filter(l=>l.prev309);
 for(const c of G.cars){
  if(c.deck88||c.removed||c.stored)continue;
  if(!c.ai&&abs(c.s)<.4){
   const l=homes.find(l=>l.apron&&dist(l.prev309.bay,c)<2.7);
   if(l){Object.assign(c,coords(l.apron));continue}
  }
  const d=mod(Math.round(c.a*2/PI),4),e=legAt(c,d),r=e&&roadRun94(e);
  if(!r?.new309||abs(acrossLeg(e,c))>7.15)continue;
  const t=alongLeg(e,c);if(t<=12||t>=SPAN-12)continue;
  const q=lanePoint(e,t,c.ai?travelLane:acrossLeg(e,c));Object.assign(c,coords(q),{a:c.a+ad(e.a,q.a)})
 }
 for(const a of people())if(!a.lot&&!a.ride){
  const l=homes.find(l=>dist(a,l.prev309)<2.02);if(l)Object.assign(a,coords(l.entry))
 }
 const goal=G.pin&&homes.find(l=>l.id===G.pin.id&&dist(G.pin,l.prev309)<2.02);
 if(goal)Object.assign(G.pin,coords(goal.entry));
 G.survey309=true
}