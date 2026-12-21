// The court shares its physical anchors with the broadcast and the on-foot view.
function backboard68(gx,z,s,white,navy){
 const rim=gx-s*1.19;
 propBounds(gx+s,z,.37,.45,3.94);box(gx+s,.06,z,.34,2.91,.39,navy);
 box(gx+s,.085,z,.46,1.47,.51,'#c86248');
 for(const k of [-1,1])link([gx+s,2.38,z+k*.16],[gx-.49*s,3.37,z+k*.74],.063,navy);
 box(gx-.5*s,2.94,z,.104,1.255,2.15,white);box(gx-.563*s,3.084,z,.04,.7,1.14,'#e37848');box(gx-.59*s,3.18,z,.043,.52,.95,white);
 box(gx-.71*s,3.048,z,.259,.091,.146,'#de5c38');ring(rim,3.12,z,.46,.069,'#ff7343',22,.5);
 // Three-point arc and straight corner marks.
 for(let j=0;j<35;j++){
  const a=-PI/2+PI*j/35,b=-PI/2+PI*(j+1)/35;
  const u=(v,r)=>pt(rim-s*r*cos(v),.067,z+r*sin(v));quad(u(a,6.53),u(a,6.638),u(b,6.638),u(b,6.53),white)
 }
 for(const k of [-1,1])flat(rim+s*.597,.067,z+6.59*k,1.2,.107,white);
 for(let j=0;j<4;j++)for(let k of [-1,1])flat(gx-s*(1.14+j*.91),.068,z+k*2.8,.093,.39,white)
}
function net68(s){
 const l=L.court,t=s.beat,v=s.play;tr();
 for(const side of [-1,1]){
  const x=l.x+side*12.81,z=l.z,k=v.points&&side===v.dir?sin(PI*portion(t,.889,.954))**2:0;
  for(let j=0;j<10;j++){
   const a=j*TAU/10,p=[x+cos(a)*.414,3.101,z+sin(a)*.414];
   for(const w of [-1,1])link(p,[x+cos(a+w*.32)*.249+side*k*.13,2.656-k*.18,z+sin(a+w*.32)*.249],.012,'#ffe7d3',.011,4)
  }
 }
}
function pitchLines68(gx,z,s,c){
 flat(gx-s*4.16,.068,z,.24,.22,c);flat(gx-s*1.07,.068,z+3.67,2.14,.11,c);flat(gx-s*1.07,.068,z-3.67,2.14,.11,c);flat(gx-s*2.14,.068,z,.11,7.34,c);
 for(let i=0;i<17;i++){
  const p=(n,r)=>{const a=(n-8.5)*.137;return pt(gx-s*(4.16+r*cos(a)),.068,z+sin(a)*r)};
  quad(p(i,2.27),p(i,2.369),p(i+1,2.369),p(i+1,2.27),c)
 }
 for(const k of [-1,1]){
  for(let j=1;j<=4;j++)link([gx+s*j*.295,2.51-j*.48,z+3*k],[gx+s*j*.295,2.51-j*.48,z-3*k],.015,c,.015,4);
  const x=gx+s*.13,Z=z+k*11.11;cylinder(x,.068,Z,.035,1.56,c,5);box(x-s*.17,1.28,Z,.39,.313,.034,'#eda544')
 }
}
// Reuse the full-frame game mesh. Previously every frame allocated hundreds
// of thousands of boxed array entries, then copied them to a fresh buffer.
let stream68=null,write68=0,pool68=null;
function triangle68(a,v,w,r,g,b,e){
 let i=write68;if(i+21>stream68.length){const next=new Float32Array(stream68.length*2);next.set(stream68);stream68=pool68=next}
 const t=stream68;
 t[i++]=a[0];t[i++]=a[1];t[i++]=a[2];t[i++]=r;t[i++]=g;t[i++]=b;t[i++]=e;
 t[i++]=v[0];t[i++]=v[1];t[i++]=v[2];t[i++]=r;t[i++]=g;t[i++]=b;t[i++]=e;
 t[i++]=w[0];t[i++]=w[1];t[i++]=w[2];t[i++]=r;t[i++]=g;t[i++]=b;t[i++]=e;write68=i
}
function inPlay68(a){
 const x=a.x-CAM.eye[0],y=1.12-CAM.eye[1],z=a.z-CAM.eye[2];
 const d=x*CAM.F[0]+y*CAM.F[1]+z*CAM.F[2];if(d< -2)return false;
 return abs(x*CAM.R[0]+z*CAM.R[2])*CAM.focal<d*W/H+5&&abs(x*CAM.U[0]+y*CAM.U[1]+z*CAM.U[2])*CAM.focal<d+5
}
function renderTeams68(s,cast,personal=false,x=0,z=0){
 if(glReady){stream68=pool68??=new Float32Array(700000);write68=0}
 try{
  drawLeagueTeams(s,cast,personal,x,z);
  if(!glReady)return finishMesh(true);
  gl.bindBuffer(gl.ARRAY_BUFFER,dynamicBuffer);gl.bufferData(gl.ARRAY_BUFFER,stream68.subarray(0,write68),gl.DYNAMIC_DRAW);
  return {buf:dynamicBuffer,count:write68/7}
 }finally{sportRig68=null;stream68=null;tr()}
}
function titleGame68(){
 const f=reel.game,s=reel.air68=broadcastSlice(f);townCamera();reel.air68=null;
 const state=lightState();gradeSky(state);markers=[];drawSky(state);
 const meshes=chunks.filter(q=>q.always||inFrame58(q)).map(q=>q.m);
 f.cast??=leagueCast(f,false);meshes.push(renderTeams68(s,f.cast));renderMeshes(meshes);lensLight(state)
}
