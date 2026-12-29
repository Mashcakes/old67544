// 634 · Roadside posts you can hit. Marker posts, road signs and speed limits
// along the county roads used to be part of the ground mesh: a car drove
// through the wooden ones as if they were painted on. They are objects now.
// Each 160 m block keeps its own small mesh, so distant ones still use the
// cheaper detail levels, and a block is rebuilt only when a post goes down.
const posts634=[],cells634=new Map(),blocks634=new Map();let owner634=null,check634=0;
const kinds634={marker:{legs:[0],pad:.1,h:.95,min:2.6,loss:.05},limit:{legs:[0],pad:.1,h:2.7,min:3.4,loss:.1},sign:{legs:[-1.51,1.51],pad:.1,h:3.4,min:4.2,loss:.22}};
function post634(kind,q,a,data={}){
 const o={kind,x:q.x,z:q.z,a,data,key:Math.round(q.x*2)+':'+Math.round(q.z*2),down:null,solids:[]},k=kinds634[kind];
 o.legs=k.legs.map(u=>({x:q.x+u*cos(a),z:q.z+u*sin(a)}));
 for(const l of o.legs){const s=addSolid(l.x,l.z,k.pad*1.3,k.pad*1.3,k.h,'scenery');o.solids.push([s,s.x])}
 posts634.push(o);const c=Math.floor(q.x/32)+':'+Math.floor(q.z/32);if(!cells634.has(c))cells634.set(c,[]);cells634.get(c).push(o);
 const b=Math.floor(q.x/160)+':'+Math.floor(q.z/160);if(!blocks634.has(b))blocks634.set(b,{x:(Math.floor(q.x/160)+.5)*160,z:(Math.floor(q.z/160)+.5)*160,posts:[],m:null});
 o.block=blocks634.get(b);o.block.posts.push(o);return o
}
// Pressure-treated timber: square, a little weathered, the top cut to shed
// water, with a reflector for each direction of travel.
function shape634(o){
 const d=o.data;
 if(o.kind==='marker'){
  const wood=['#7b5f46','#6f553f','#846850'][d.n%3];
  flat(0,-.05,0,.34,.31,'#8d7a5c');box(0,-.1,0,.135,.98,.12,wood);tapered(0,.88,0,.135,.055,.12,.05,.11,'#a58e70');
  for(const s of [-1,1]){quad(pt(-.052,.655,s*.07),pt(.052,.655,s*.07),pt(.052,.825,s*.07),pt(-.052,.825,s*.07),'#39332f');quad(pt(-.038,.675,s*.08),pt(.038,.675,s*.08),pt(.038,.805,s*.08),pt(-.038,.805,s*.08),s===d.front?'#fbf6e4':'#f2b43c',1,.7)}
 }else if(o.kind==='limit'){
  box(0,-.16,-.02,.075,2.9,.05,'#8d9493');box(0,1.47,.03,.98,1.463,.03,'#aeb5b4');
  panel185(0,1.485,.07,.955,1.433,'#f6f1df',.32);
  const ink='#23252b',edge=(x,y,w,h)=>quad(pt(x-w/2,y-h/2,.098),pt(x+w/2,y-h/2,.098),pt(x+w/2,y+h/2,.098),pt(x-w/2,y+h/2,.098),ink,1,.2);
  edge(0,2.87,.87,.022);edge(0,1.533,.87,.022);edge(-.435,2.2,.022,1.36);edge(.435,2.2,.022,1.36);
  facadeType(0,2.658,.125,'SPEED',.7,.17,ink,.25,true);facadeType(0,2.437,.125,'LIMIT',.66,.17,ink,.25,true);facadeType(0,1.961,.125,d.text,.66,.54,ink,.25,true)
 }else{
  // Bare aluminium behind, sheeting in front. The layers stand well clear of
  // each other: 2 mm apart, they flickered into white from down the road.
  const face=(w,h,y,z,c,e)=>quad(pt(-w/2,y,z),pt(w/2,y,z),pt(w/2,y+h,z),pt(-w/2,y+h,z),c,1,e);
  for(const x of [-1.51,1.51]){tapered(x,-.1,-.09,.34,.1,.3,.2,.18,'#8f8570');box(x,-.145,-.09,.1,3.5,.07,'#9aa3a5')}
  for(const y of [2.2,3.05])box(0,y,-.055,3.7,.07,.05,'#878f91');box(0,1.96,0,4.04,1.43,.055,'#a7afb0');
  face(4.04,1.43,1.96,.055,'#f3ead6',.3);face(3.93,1.32,2.015,.09,'#1b5a4b',.26);
  facadeType(0,3.02,.125,d.text,3.4,.41,'#fffbeb',.42,true);facadeType(0,2.4,.125,d.sub,3.3,.33,'#fee6a7',.46,true)
 }
}
function draw634(o,k=0){
 if(!k){tr(o.x,o.z,o.a);shape634(o);return}
 const d=o.down,post=o.kind==='marker',back=post||cos(ad(o.a,d.dir))>=0?1:-1,slide=d.slide*k;
 tr(o.x+sin(d.dir)*slide,o.z-cos(d.dir)*slide,post?d.dir:o.a,.13*k);joint565=.001;leanPose=back*1.51*k;shape634(o)
}
function mesh634(b){
 tr();for(const o of b.posts)if(!o.down)draw634(o);tr();
 const old=b.m;b.m=finishMesh();if(b.m.count===0&&old)b.m.bounds=old.bounds;
 if(old&&glReady){for(const k of ['buf','index'])if(old[k])gl.deleteBuffer(old[k]);if(old.va243&&arrays243)arrays243.deleteVertexArrayOES(old.va243)}
}
function raise634(){for(const b of blocks634.values()){mesh634(b);chunks.push(b)}}
function set634(o,down){o.down=down;for(const [s,x] of o.solids)s.x=down?1e7:x;o.block.dirty=true}
function near634(x,z){
 const out=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const l=cells634.get((Math.floor(x/32)+i)+':'+(Math.floor(z/32)+j));if(l)out.push(...l)}return out
}
function knock634(o,c){
 const v=abs(c.s),dir=c.a+(c.s<0?PI:0),k=kinds634[o.kind];
 set634(o,{day:G.day,dir,at:worldTime,slide:Math.min(2.4,v*.07)});(G.posts634??={})[o.key]=[G.day,+dir.toFixed(2)];saveTimer=Math.max(saveTimer,30);
 c.s*=1-k.loss;puff(o.x,o.z,o.kind==='marker'?'#a58e70':'#9aa3a5',5);
 if(o.kind==='marker'){c.hp=cl(c.hp-Math.min(2,v*.09),0,100);if(dist(c,p)<60)Sound.cue440('impact',c,{hit:null,other:false,speed:Math.min(5,v*.35)});if(c===car())shake=opt.shake?.18:0}
 else{
  impact(c,Math.min(7.4,2.9+v*.17));
  // Signs are public property. Somebody has to have seen it, as always.
  if(c===car()&&!G.rideJob&&worldTime>(G.lastCitation??-1)){G.lastCitation=worldTime+6.8;settleImpact(c,null,'Damaged road sign',o.kind==='sign'?260:130,1);toast('Road sign down · '+(o.kind==='sign'?o.data.text:'speed limit'))}
 }
}
// Cars take posts with them. Two wheels do not: the rider comes off (632).
function sweep634(c,dx,dz){
 if(c.deck88||isOpenRide(c)||abs(c.s)<2.6)return;
 const list=cells634.size?near634(c.x,c.z):[];if(!list.length)return;
 const at={x:c.x+dx,z:c.z+dz,a:c.a,type:c.type,coach175:c.coach175};
 for(const o of list)if(!o.down&&abs(c.s)>=kinds634[o.kind].min&&abs(o.x-c.x)<9&&abs(o.z-c.z)<9&&o.legs.some(l=>inCarBounds(at,l.x,l.z,.16)))knock634(o,c)
}
// Road crews replace them two days later, when nobody is standing there.
function tick634(){
 if(owner634!==G){
  owner634=G;for(const o of posts634){const v=G.posts634?.[o.key];if(!!v!==!!o.down||v&&o.down?.day!==v[0])set634(o,v?{day:v[0],dir:v[1],at:-9,slide:.8}:null)}
 }else if(worldTime>=check634){
  check634=worldTime+2;const at=outside();
  for(const o of posts634)if(o.down&&G.day>=o.down.day+2&&dist(o,at)>130){delete G.posts634?.[o.key];set634(o,null)}
 }
 for(const b of blocks634.values())if(b.dirty&&!stream68){b.dirty=false;mesh634(b)}
}
function fallen634(){
 if(!G?.posts634)return;
 for(const o of posts634)if(o.down&&dist(o,p)<(o.kind==='marker'?110:190)&&visible(o,4))draw634(o,easeBody(cl((worldTime-o.down.at)/(o.kind==='sign'?.62:.34),.02,1)));
 tr()
}
const read634=v=>v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k,r])=>/^-?\d{1,5}:-?\d{1,5}$/.test(k)&&Array.isArray(r)).slice(0,400).map(([k,r])=>[k,[int(r[0],1,1,1e6),num(r[1],0,-20,20)]])):{};
