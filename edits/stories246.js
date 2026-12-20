// Floor plans share the build grid, doorway and the real object footprints.
// Facing the house, reflect the service wing onto the driveway side.
const porches246=[
 {name:'Mission courtyard',room:'Rear suite, walk-through dining room, deep tub and a studio off the entry.',tone:[1,4],spec:'bed2@0,0 lamp@2,0 shelf@0,2,3 wall@3,0,1 wall@3,1,1 door@3,2,1 wall@3,3 wall@2,3 wall@1,3 wall@0,3 plant@4,0 table@5,2 fridge@6,0 stove@7,0 sink@8,0 washer@9,0 lamp@10,0 tv@0,4 sofa@0,7,2 rug@0,5 lamp@2,7 desk@3,4 shelf@6,7,2 wall@7,3,1 wall@7,4,1 door@7,5,1 wall@7,6,1 wall@7,7,1 wall@8,3 wall@9,3 wall@10,3 mirror@10,4,1 toilet@8,7,2 shower2@9,7,2 vanity@3,7,2'},
 {name:'Bayside row',room:'Front parlor, private study, enclosed bath and a guest bedroom off the hall.',tone:[3,0],spec:'bed@0,0 lamp@2,0 mirror@0,2,3 wall@3,0,1 wall@3,1,1 wall@3,2,1 wall@0,3 wall@1,3 door@2,3 wall@3,3 desk@4,0 shelf@6,0 wall@4,2 door@5,2 wall@6,2 wall@7,2 wall@7,0,1 wall@7,1,1 wall@8,2 door@9,2 wall@10,2 sink@8,0 toilet@9,0 shower@10,0 tv@0,4 sofa@0,7,2 rug@0,5 lamp@3,4 plant@3,7 piano@6,7,2 fridge@10,3,1 stove@10,4,1 sink@10,5,1 washer@10,7,1 table@7,4'}
];
const upper246=[
 ['Family floor','bed2@0,0 lamp@2,0 mirror@0,3,3 crib@1,3,2 wall@3,0,1 wall@3,1,1 door@3,2,1 wall@3,3,1 wall@3,4 wall@2,4 wall@1,4 wall@0,4 desk@4,0 plant@6,0 bed@9,0 shelf@8,0 wall@7,0,1 wall@7,1,1 wall@7,2,1 wall@7,3 door@8,3 wall@9,3 wall@10,3 wall@7,5 wall@8,5 door@9,5 wall@10,5 wall@7,6,1 wall@7,7,1 sink@8,7,2 toilet@9,7,2 shower@10,7,2 sofa@0,7,2 lamp@2,7 shelf@0,5,3 rug@4,2'],
 ['Primary suite','bed2@0,0 lamp@2,0 mirror@0,3,3 vanity@1,3,2 wall@3,0,1 wall@3,1,1 door@3,2,1 wall@3,3,1 wall@3,4 wall@2,4 wall@1,4 wall@0,4 plant@4,0 desk@5,0 wall@7,0,1 wall@7,1,1 door@7,2,1 wall@7,3 wall@8,3 wall@9,3 wall@10,3 sink@8,0 toilet@9,0 shower@10,0 lamp@0,7 shelf@0,5,3 piano@1,7,2 tv@9,4 rug@9,5 sofa@9,7,2 plant@8,7'],
 ['Listening room','piano@0,0 desk@3,0 shelf@5,0 wall@2,0,1 wall@2,1,1 door@2,2,1 wall@2,3,1 wall@0,4 wall@1,4 wall@2,4 stereo@0,2,3 lamp@0,3 wall@7,0,1 wall@7,1,1 wall@7,2,1 wall@7,3 door@8,3 wall@9,3 wall@10,3 sink@8,0 toilet@9,0 shower@10,0 tv@9,4 rug@9,5 sofa@9,7,2 shelf@8,7 plant@7,7 chess@4,3 lamp@0,7 sofa@1,7,2'],
 ['Loft studio','desk@0,0 lamp@2,0 shelf@0,3,3 rug@1,2 wall@3,0,1 door@3,1,1 wall@3,2,1 wall@3,3,1 wall@0,4 wall@1,4 wall@2,4 wall@3,4 desk@4,0 shelf@6,0 bed@9,0 lamp@8,0 wall@7,0,1 wall@7,1,1 wall@7,2,1 wall@7,3 door@8,3 wall@9,3 wall@10,3 sofa@0,7,2 lamp@2,7 mirror@10,4,1 yoga@7,6 plant@10,7'],
 ['Garden retreat','bed2@0,0 lamp@2,0 shelf@0,2,3 wall@3,0,1 wall@3,1,1 wall@3,2,1 wall@0,3 wall@1,3 door@2,3 wall@3,3 plant@4,0 desk@5,0 wall@7,0,1 wall@7,1,1 wall@7,2 wall@8,2 door@9,2 wall@10,2 sink@8,0 toilet@9,0 shower@10,0 piano@0,7,2 plant@2,7 mirror@10,3,1 yoga@8,5 lamp@10,6 sofa@7,7,2 rug@3,4']
];
function register246(l){
 const a=l.front185,b=l.bounds,old=!!l.up67,levels=l.villa?2:Math.max(1+a.rows,old?2:1);
 const garage=l.apron?Math.sign((l.apron.x-b.x)*a.face):-a.side,flip=garage<0;
 const ids=l.floors246=[l.id];l.level246=0;l.wing246=garage||1;
 if(!old){
  const slim=b.w<18.7||b.d<15,deep=b.d>20.5,spare=unit216(l).count>1;
  const options=[[4,9,6],[8,4,9],[9,5,4],[4,8,6],[7,9,8],[6,5,4]][a.type];
  const index=slim?options[0]:levels===1&&spare?options[1]:options[(a.v+Number(deep)+Number(spare))%3];
  const plan=plans186[index];l.match246=index;l.flip246=flip;l.layout67=plan.spec;l.room199=plan.tone;l.style73=plan.name
 }
 // A hidden room is reachable by its exact save key. Street registries,
 // careers and destinations should never enumerate it as another building.
 for(let i=1;i<levels;i++){
  const id=i===1?l.id+'Up':l.id+'F'+(i+1),prior=L[ids[i-1]];
  prior.up67=id;ids.push(id);
  let room=L[id];
  if(!room){
   const style=i===1?(b.d>19||a.type===5?0:a.type===3?4:1):i===3?3:levels===4?2:a.v%2?3:2;
   const [name,spec]=upper246[style],finish=[[3,0],[1,4],[6,1],[4,0],[2,3],[0,0]][a.type];
   room={id,parent67:l.id,up67:'',i:l.i,j:l.j,x:l.x,z:l.z,v:l.v,entry:l.entry,kind:'home',template:'loft',private:true,seq:l.seq,extra:true,front185:a,flip246:flip,layout67:spec,room199:finish,short:name,n:l.n+' · '+(i+1)+'F',col:l.col,hours:[0,24],desc:name};
   Object.defineProperty(L,id,{value:room,configurable:true})
  }
  room.level246=i;room.down246=prior.id;room.floors246=ids;room.wing246=l.wing246;room.front185=a
 }
}
const residing246=id=>!!id&&(id===homeId()||id!=='motorRoom212'&&L[id]?.parent67===homeId());
const house246=l=>l?.parent67?L[l.parent67]:l;
function furnish246(g,l){
 if(l.match246==null)return;
 const q=layout186(plans186[l.match246],l.flip246,true,g.room);
 Object.assign(g.room,{fs:q.fs,stock:q.stock},q.surface)
}
function readFixtures246(deeds,raw){
 const out={};if(!raw)return out;
 for(const id of Object.keys(raw)){
  const l=L[id];if(!l?.level246||deeds[l.parent67]!=='house')continue;
  const items={};for(const [k,v] of Object.entries(raw[id]||{}))if(/^\d{1,2}:\w{1,17}$/.test(k)&&Array.isArray(v))items[k]=[num(v[0],100,0,100),int(v[1],0,0,2)];
  out[id]=items
 }return out
}
const fixtureId246=f=>f.i+11*f.j+':'+f.k;
function keepFixture246(f){
 const rooms=G.property.fixtures246??={},spec=rooms[p.lot]??={};
 spec[fixtureId246(f)]=[f.condition,f.upgrade]
}
function restoreFixtures246(l,fs){
 const saved=G?.property?.fixtures246?.[l.id],tiles=l.tiles246??=[];
 for(const f of fs){
  const v=saved?.[fixtureId246(f)];if(v)[f.condition,f.upgrade]=v;
  if(f.k==='toilet')for(let j=0;j<8;j++)for(let i=0;i<11;i++)if(abs(j-f.j)<=1&&abs(i-f.i)<=1)tiles[i+j*11]=5
 }
}