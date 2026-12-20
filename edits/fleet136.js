let near136=[],cast136=new Map();
function clearFleet136(){near136=[];cast136.clear()}
function shell136(q){return {x:q.x,z:q.z,cs:cos(q.a),sn:sin(q.a),w:1.225,l:4.665}}
function onCoach136(x,z,r){
 for(const v of near136){const b=v.shell,dx=x-b.x,dz=z-b.z;
  if(abs(dx)<6+r&&abs(dz)<6+r&&abs(dx*b.cs+dz*b.sn)<b.w+r&&abs(dx*b.sn-dz*b.cs)<b.l+r)return true
 }return false
}
function hitsCoach136(c,x,z,a){
 for(const t of near136){if(abs(t.x-x)>9||abs(t.z-z)>9)continue;
  if(overlap(boundsFor(c,x,z,a),t.shell)&&!overlap(boundsFor(c),t.shell))return true
 }return false
}
function followBus136(c,v){
 if(c.deck88||!near136.length)return v;
 const cs=cos(c.a),sn=sin(c.a);
 for(const b of near136){const dx=b.x-c.x,dz=b.z-c.z,f=dx*sn-dz*cs;
  if(f<=0||f>34||abs(dx*cs+dz*sn)>2.29)continue;
  v=Math.min(v,Math.max(0,(f-CAR[c.type].l*.5-b.shell.l-1.21)*1.05))
 }return v
}
function delayBus136(h,b,others,dt){
 const l=leg134(h);if(b.age<=0||b.age>=l.seconds-.23)return;
 const sn=sin(b.a),cs=cos(b.a),reach=Math.max(8,b.speed*b.speed*.205+5.8);
 let gap=Infinity;
 for(const e of l.path.events){const stop=e.stop-b.metres;
  if(stop<-.34||stop>reach||signalColor(e.i,e.j,e.axis)!==0)continue;
  if(stop>b.speed*.24||b.speed<3||b.held)gap=Math.min(gap,stop)
 }
 const scan=(v,r,half)=>{
  const dx=v.x-b.x,dz=v.z-b.z;if(abs(dx)>reach+7||abs(dz)>reach+7)return;
  const ft=dx*sn-dz*cs;if(ft<=0||abs(dx*cs+dz*sn)>r)return;
  gap=Math.min(gap,ft-5.29-half)
 };
 if(!p.ride&&!live134())scan(p,1.61,.3);
 if(G.flags.traffic||car())for(const c of G.cars){if(c.removed||c.deck88||!c.ai&&c!==car()&&!c.serviceRide&&!c.stolen&&!c.own)continue;scan(c,2.21,CAR[c.type].l*.51)}
 for(const c of others)if(c.unit!==b.unit||c.key!==b.key)scan(c,2.38,4.7);
 for(const a of crossers.keys())if(!a.down&&!a.ride)scan(a,1.67,.31);
 const v=Math.sqrt(Math.max(0,gap-.28)*4.57),speed=Math.min(b.speed,v);
 if(speed<b.speed){const lag=dt*(1-speed/Math.max(.001,b.speed));link134().late[token134(h)]=delay134(h)+lag;
  const q=pos134(h);Object.assign(b,q,{speed})
 }
}
function streetTick136(dt){
 if(watching||!lines134.B1||p.lot){near136=[];return}
 const fleet=[],s=live134(),line=s?.hops[s.i],onRail=line&&lines134[line.key].rail;
 for(const [id] of patterns134){
  const r=lines134[id];if(r.rail)continue;
  for(let j=0;j<r.count;j++){
   const h=onLine134(r,j,sec134());if(!h)continue;
   const b=pos134(h);if(dist(b,p)>184)continue;
   if(!onRail&&dist(b,p)<119)delayBus136(h,b,fleet,dt);
   b.shell=shell136(b);fleet.push(b)
  }
 }
 near136=fleet
}
function streetFleet136(omit=null){
 if(watching)return;
 for(const b of near136){
  if(!visible(b,5.1)||omit&&token134(b)===token134(omit))continue;
  coach136(b,dist(b,p)>32,false,null)
 }
}
function shelter136(l,side){
 const n=hubId134(l),list=patterns134.filter(([id,,,seq])=>seq.includes(n)),rail=list.filter(([id])=>id.length===1);
 box(0,2.071,.1,3.81,.379,.053,'#152b42');facadeType(0,2.227,.136,place134(n).toUpperCase(),3.6,.177,'#f4f8ed',.57);
 for(const [k,[name,,color]] of list.entries()){
  const x=-1.69+k*.51;box(x,1.626,-.813,.414,.334,.029,color);facadeType(x,1.788,-.791,name,.28,.201,'#152838',.17)
 }
 if(!rail.length)return;
 // A lift headhouse, not an open hole in a usable sidewalk. The call pad
 // stays on the same side as the shelter, clear of its boarding area.
 const x=-5.068,steel='#304455';box(x,.025,-.9,2.63,2.78,2.11,steel);propBounds(x,-.896,2.63,2.109,2.813);
 for(const s of [-1,1]){
  box(x+s*1.198,0,-.9,.252,2.87,2.285,'#738797');box(x+s*.442,.072,.191,.867,2.24,.069,'#8da6b0');
  box(x+s*.442,.886,.232,.653,1.255,.018,'#244153');box(x+s*.395,1.044,.252,.103,.39,.036,'#baccca');
  box(x+s*1.346,2.38,-.898,.092,.355,1.99,rail[0][2],.53)
 }
 box(x,2.785,-.73,3.021,.153,2.747,'#1a3044');box(x,2.662,.483,2.4,.046,.114,'#fff6bb',1);
 facadeType(x+.384,2.607,.198,'SUBWAY',1.393,.195,'#f9f8dd',1);
 for(const [j,[name,,col]] of rail.entries()){const u=x-1+.271*j;box(u,2.365,.163,.261,.266,.065,col,.41);facadeType(u,2.487,.211,name,.185,.188,'#192c46',.24)}
 box(x+1.027,.968,.222,.143,.337,.052,'#172e3e');box(x+1.027,1.136,.264,.087,.077,.016,'#78e265',1)
}