# Keep the same update order and swept collision checks. The sets below
# are workspaces for one synchronous pass, never part of a save or a route.
before(2842,part('neighborhood139.js'))
edit(960,'const car=()=>G?.cars.find(c=>c.id===p?.ride&&!c.removed)||null;', 'const car=()=>p?.ride&&G?.cars.find(c=>c.id===p.ride&&!c.removed)||null;')
edit(2899,'function trafficTick(dt){', '''function trafficTick(dt){
 if(!G.flags.traffic)return motorStep139(dt);
 try{index139(true);motorStep139(dt)}finally{clear139()}
}
function motorStep139(dt){''')
edit(2924,'function walkerTick(dt){', '''function walkerTick(dt){
 try{index139(false);walkStep139(dt)}finally{clear139()}
}
function walkStep139(dt){''')
edit(2842,' for(let cars of [G.cars,police])for(let c of cars)if(!c.removed&&!c.deck88', ''' if(indexed139&&r<3){
  for(const c of cars139.around(x,z,8))if(!c.removed&&!c.deck88&&c!==except&&inCarBounds(c,x,z,r))return c;
  return null
 }
 for(let cars of [G.cars,police])for(let c of cars)if(!c.removed&&!c.deck88''')
edit(2899,'for(let grp of [G.cars,police])for(let b of grp){if(b===c||b.removed||b.deck88', 'for(const b of cars139.around(c.x,c.z,24)){if(b===c||b.removed||b.deck88')
edit(2899,'for(const b of G.cars){\n  if(b===c||b.removed||abs(c.x-b.x)>view', 'for(const b of indexed139?cars139.around(c.x,c.z,view):G.cars){\n  if(b===c||b.removed||abs(c.x-b.x)>view')
edit(2899,'Object.assign(c,t,{d,ix,iz,a,turnTo:null,s:8,stall:0,stuckAt:null,stopFor:0,braking:false});break', 'const old=cell139(c);Object.assign(c,t,{d,ix,iz,a,turnTo:null,s:8,stall:0,stuckAt:null,stopFor:0,braking:false});if(indexed139)cars139.moved(c,old);break')
edit(2899,'c.removed=false;delete c.offShift61', 'c.removed=false;delete c.offShift61;if(indexed139)cars139.add(c)')
edit(2863,'function moveVehicle(c,dx,dz,da=0){', '''function moveVehicle(c,dx,dz,da=0){
 if(!indexed139)return swept139(c,dx,dz,da);
 const old=cell139(c),hit=swept139(c,dx,dz,da);cars139.moved(c,old);return hit
}
function swept139(c,dx,dz,da){''')
edit(2863,' for(let fleet of [G.cars,police])for(let b of fleet)if(!b.removed&&c!==b', ''' if(indexed139){
  for(const b of cars139.around(c.x,c.z,14))if(!b.removed&&c!==b&&abs(b.x-c.x)<14&&abs(b.z-c.z)<14)nearbyCars.push(b);
  if(abs(c.s)>.01)for(const a of crowd139.around(c.x,c.z,11))if(!a.lot&&!a.ride&&abs(a.x-c.x)<11&&abs(a.z-c.z)<11)(agents??=[]).push(a)
 }else{
 for(let fleet of [G.cars,police])for(let b of fleet)if(!b.removed&&c!==b''')
edit(2863,'<11)agents.push(a)}', '<11)agents.push(a)}\n }')
# Draw the base map only when the neighborhood changes. The compass,
# destinations, trip, residents and vehicle markers remain live overlays.
before(2200,part('radar139.js'))
edit(2200,'function mapDraw(canvas,big=false){', '''function mapDraw(canvas,big=false){
 if(!big&&canvas&&G){
  const now=performance.now();
  if(now<radar139.next&&radar139.owner===p&&radar139.pin===G.pin&&radar139.north===opt.mapNorthUp)return;
  radar139.next=now+39;radar139.pin=G.pin;radar139.north=opt.mapNorthUp
 }''')
roadBase139='\n'.join(src[2204:2210]);setlines(2205,2210,'''if(big)baseMap139(ctx,s,big,cx,cz,w);else radarBase139(ctx,s,cx,cz,w);''')
before(2200,'function baseMap139(ctx,s,big,cx,cz,w){\n'+roadBase139+'\n}')
edit(2200,'let k=zoneCode(i,j);mapBlock', '''if(!big&&(abs(center(i)-cx)>w*.739/s+SPAN||abs(center(j)-cz)>w*.739/s+SPAN))continue;
 let k=zoneCode(i,j);mapBlock''')
edit(2200,'coastMap(ctx,s,big);drawTownDetails', '''if(big||Math.max(cx,cz)+w/s>lastStreet||Math.min(cx,cz)-w/s<WORLD_MIN+9)coastMap(ctx,s,big);drawTownDetails''')
edit(3159,"if(!ui.length&&!live134()&&!live128()&&!liveMatch())mapDraw($('radar'));if(hudTimer<=0&&!ui.length)updateHUD()", "if(!ui.length){if(hudTimer<=0)updateHUD();else if(!live134()&&!live128()&&!liveMatch()&&!isBroadcast43())mapDraw($('radar'))}")
# Reuse the sport triangle stream in the city, interiors and transit too.
# Keep character preview, still shots and software fallback compatible.
edit(2764,'function drawWorld(){','''function drawWorld(){
 if(!glReady||stream68)return drawScene139();
 stream68=pool68??=new Float32Array(700000);write68=0;
 try{return drawScene139()}finally{stream68=null;write68=0}
}
function drawScene139(){''')
edit(3147,' const start=verts.length;humanoid(careLook(a)', ' const start=stream68?write68:verts.length;humanoid(careLook(a)')
edit(3147,'function warmEdges(start){', 'function warmEdges(start,verts=stream68,end=write68){')
edit(3147,'for(let i=start;i<verts.length;i+=21){','for(let i=start;i<end;i+=21){')
line(2338,'''if(dynamic){
 const data=stream68?stream68.subarray(0,write68):new Float32Array(verts);
 if(!stream68)verts=[];write68=0;
 gl.bindBuffer(gl.ARRAY_BUFFER,dynamicBuffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STREAM_DRAW);
 return {buf:dynamicBuffer,count:data.length/7}
}
const a=new Float32Array(verts);verts=[];return mesh139(a)''')
before(2336,part('mesh139.js'))
# 24-bit native depth permits early-Z on phones and integrated graphics.
# Leave the previous logarithmic path intact for low-precision buffers.
edit(2273,"if(gl.getShaderPrecisionFormat", "if(gl.getParameter(gl.DEPTH_BITS)<24&&gl.getShaderPrecisionFormat")
before(2274,"""if(!vs.includes('relief'))vs=vs.replace('if(glow < -1.5){',`gl_Position.z-=(fract(dot(col,vec3(1.47,2.38,4.71)))*0.00000054+clamp(glow,0.,1.)*0.00000034)*gl_Position.w;
if(glow < -1.5){`);
vs=vs.replace('attribute vec3 col;attribute float glow;', 'attribute vec3 rawC;attribute float rawG;uniform float units139;').replace('void main(){', 'void main(){vec3 col=rawC*units139;float glow=rawG*units139;');""")
edit(2275,'gl.getAttribLocation(shader,k)', "gl.getAttribLocation(shader,k==='col'?'rawC':k==='glow'?'rawG':k)")
edit(2276,"'wet72','lampPass'", "'wet72','lampPass','units139'")
edit(2356,'farPlane>125&&CAM.len>2?.32:.08','farPlane>125&&CAM.len>2?.43:.08')
line(2357,'''let packed=false;gl.uniform1f(loc.units139,1);
 for(const m of meshes){
  if(!m?.count)continue;
  const stat=!!m.index;
  if(packed!==stat){packed=stat;gl.uniform1f(loc.units139,stat?1/4096:1)}
  gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);
  const step=stat?20:28,type=stat?gl.SHORT:gl.FLOAT;
  gl.vertexAttribPointer(loc.pos,3,gl.FLOAT,false,step,0);gl.vertexAttribPointer(loc.col,3,type,false,step,12);gl.vertexAttribPointer(loc.glow,1,type,false,step,stat?18:24);
  if(stat){
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.index);
   gl.drawElements(gl.TRIANGLES,range139(m),gl.UNSIGNED_SHORT,0)
  }else gl.drawArrays(gl.TRIANGLES,0,m.count)
 }
 if(packed)gl.uniform1f(loc.units139,1);''')
edit(1539,"+toggle('Follow vehicle automatically'", "+toggle('Adaptive view distance',opt.autoRange139!==false,v=>set('autoRange139',v))+toggle('Follow vehicle automatically'")
edit(2719,'farPlane=glReady?cl(362-mist*147-cloud*24-109*shower,179,355):128;', 'farPlane=glReady?Math.min(cl(362-mist*147-cloud*24-109*shower,179,355),horizon139()):128;')
before(3148,'pace139(ts-lastFrame);')
