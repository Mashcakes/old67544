let silver207=null,panes207=null,silverDraw207=false;
function initSilver207(vs,fs,sh){
 if(!gl.getParameter(gl.STENCIL_BITS))return;
 // Only the reflected pass needs a discard plane. Keep the ordinary city
 // shader and its early depth test intact, even on low precision devices.
 const program=gl.createProgram();
 try{
  const vertex=vs.replace('void main(){',`uniform vec4 silverPlane;
   varying mediump float silverDistance;
   void main(){silverDistance=dot(silverPlane,vec4(pos,1.));`);
  const fragment=fs.replace('void main(){',`varying mediump float silverDistance;
   void main(){if(silverDistance<.002)discard;`);
  for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
   const s=sh(type,code);gl.attachShader(program,s);gl.deleteShader(s)
  }
  for(const [k,name] of [['pos','pos'],['col','rawC'],['glow','rawG']])gl.bindAttribLocation(program,loc[k],name);
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Mirror pass');
  const uniform=k=>gl.getUniformLocation(program,k);
  silver207={program,...Object.fromEntries([...Object.keys(loc).filter(k=>!['pos','col','glow'].includes(k)),'silverPlane'].map(k=>[k,uniform(k)]))}
 }catch{gl.deleteProgram(program);silver207=null}
}
function panels207(){
 const list=[];
 for(const f of roomFurniture())if(isGlass122(f)&&f.condition>0){
  for(const side of f.prop==='stylist'?[-.6,.6]:[0]){
   const m=pane122(f,CAM.eye,side);
   if(m.e[2]<.064)continue;
   const edge=(x,y)=>[m.x+m.c*x,y,m.z+m.s*x];
   m.corners=[edge(-m.w,m.lo),edge(m.w,m.lo),edge(m.w,m.hi),edge(-m.w,m.hi)];
   // Reject only when every corner is on the same outside half-plane.
   const pts=m.corners.map(v=>v.map((n,i)=>n-CAM.eye[i]));
   const dot=(v,u)=>v[0]*u[0]+v[1]*u[1]+v[2]*u[2];
   if(pts.every(v=>dot(v,CAM.F)<.08))continue;
   if([1,-1].some(s=>pts.every(v=>dot(v,CAM.R)*s*CAM.focal>dot(v,CAM.F)*W/H)||pts.every(v=>dot(v,CAM.U)*s*CAM.focal>dot(v,CAM.F))))continue;
   m.size=m.w*(m.hi-m.lo)*m.e[2]/Math.max(.001,Math.hypot(m.e[0],m.e[2],m.e[1]-(m.hi+m.lo)*.5)**3);
   list.push(m)
  }
 }
 return list.sort((a,b)=>b.size-a.size)
}
function roomGlass122(){
 const list=panels207();if(!list.length)return;
 if(glReady&&silver207){panes207=list.slice(0,8);return}
 for(const m of list.slice(0,4)){
  m.cut=[[0,1,m.w],[0,-1,m.w],[1,-1,-m.lo],[1,1,m.hi]];plane122=m;
  try{silverRoom207(m)}finally{plane122=null}
 }
}
function silverRoom207(m){
 const o=finder121(),old=camMode,n=markers.length;
 silverDraw207=true;
 try{
  camMode=1;room3();
  for(const a of people())if(a!==p&&a!==o?.other&&a.lot===p.lot&&!a.ride&&!a.ward&&!offStage102(a)&&(!m||visible197(m,a,1.8)||residentSteps.has(a)))person197(a);
  if(m?.f.k==='vanity'&&!m.f.prop){const x=furnPos(m.f);tr(x.x,x.z,m.f.r*PI/2);vanityTop122(FURN[m.f.k][2]*TILE-.16,m.f);tr()}
  for(const a of G.officers||[])if(!a.gone&&a.lot===p.lot)humanoid(a.f,a.x,a.z,a.a,a.ph,a.motion||0,0,1,a.down?'down':a.order?'reach':'');
  if(o?.mode==='mirror')humanoid(model121(p,o),p.x,p.z,o.heading+(o.pose==='Vogue'?.171:0),realTime*5.87,0,0,1,o.pose==='Sway'?'dance':'');
  else if(o&&o.mode!=='rear')portrait121(o);
  else if(p.q[0]?.elapsed)drawStep(p,p.q[0]);
  else if(!m||visible197(m,p,.95))humanoid(careLook(p),p.x,p.z,p.a,walkPhase,runAnim,jump,1,p.down?'down':p.seated?'seat':jump>0?'jump':routinePose()||(lower52>.006?'quiet52':p.bio.injury>5?'limp':''))
 }finally{silverDraw207=false;camMode=old;markers.length=n;tr()}
}
function reflect207(list){
 // One extra dynamic mesh serves all visible pieces of glass. The first
 // six vertices per pane form its stencil. Opaque geometry, including the
 // frame, a passing guest or a brush on the vanity, already has depth.
 panes207=null;
 for(const m of list)quad(...m.corners,'#708083');
 silverRoom207(null);const mesh=finishMesh(true),base=6*list.length;
 gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buf);
 for(const [k,len,offset] of [['pos',3,0],['col',3,12],['glow',1,24]])gl.vertexAttribPointer(loc[k],len,gl.FLOAT,false,28,offset);
 gl.enable(gl.STENCIL_TEST);
 try{
  gl.stencilMask(255);gl.clear(gl.STENCIL_BUFFER_BIT);gl.colorMask(false,false,false,false);
  gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);
  list.forEach((m,i)=>{gl.stencilFunc(gl.ALWAYS,i+1,255);gl.drawArrays(gl.TRIANGLES,i*6,6)});
  gl.colorMask(true,true,true,true);gl.stencilOp(gl.KEEP,gl.KEEP,gl.KEEP);
  const l=silver207;gl.useProgram(l.program);
  gl.uniform1f(l.units139,1);gl.uniform3fv(l.fogColor,fog);gl.uniform1f(l.focal,CAM.focal);gl.uniform1f(l.aspect,W/H);gl.uniform1f(l.dark,night);
  gl.uniform1f(l.nearD,.1);gl.uniform1f(l.farD,78);
  list.forEach((m,i)=>{
   const nx=-m.s,nz=m.c,h=m.x*nx+m.z*nz;
   const flip=([x,y,z],bias=0)=>{const d=2*(x*nx+z*nz-bias);return [x-nx*d,y,z-nz*d]};
   gl.stencilFunc(gl.EQUAL,i+1,255);gl.clear(gl.DEPTH_BUFFER_BIT);
   gl.uniform4f(l.silverPlane,nx,0,nz,-h);gl.uniform3fv(l.eye,flip(CAM.eye,h));
   for(const k of ['F','R','U'])gl.uniform3fv(l[k],flip(CAM[k]));
   const lamp=m.f.k==='vanity'&&!m.f.prop?light122(m.f):null;
   gl.uniform3fv(l.light,lit.map((v,k)=>v*m.gain*(lamp?1+lamp[2]*(rgb(lamp[1])[k]-.79)*.53:1)));
   gl.drawArrays(gl.TRIANGLES,base,mesh.count-base)
  })
 }finally{gl.colorMask(true,true,true,true);gl.disable(gl.STENCIL_TEST);gl.useProgram(shader)}
}
