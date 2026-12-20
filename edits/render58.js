// Use each mesh's world-space extent, not its block's nominal center.
function meshBox58(a){
 const b=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
 for(let i=0;i<a.length;i+=7)for(let k=0;k<3;k++){
  const n=a[i+k];if(n<b[k])b[k]=n;if(n>b[k+3])b[k+3]=n
 }
 return b
}
function inFrame58(f){
 const b=f.m.bounds;if(!b)return visible(f,96);
 const {eye,F,R,U,focal}=CAM;
 if(!CAM.planes58){
  const planes=[[...F,1],[-F[0],-F[1],-F[2],farPlane+1]];
  for(const axis of [R,U])for(const sign of [-1,1]){
   const span=(axis===R?W/H:1)/focal;
   planes.push([...F.map((v,k)=>span*v+sign*axis[k]),2]);
  }
  CAM.planes58=planes
 }
 for(const n of CAM.planes58){
  const max=n[0]*(b[n[0]>0?3:0]-eye[0])+n[1]*(b[n[1]>0?4:1]-eye[1])+n[2]*(b[n[2]>0?5:2]-eye[2]);
  if(max+n[3]<0)return false
 }
 return true
}
// Prevent the same vehicle from oscillating between closed and open windows.
const detail58=new WeakMap();
function simple58(a,range){
 const old=detail58.get(a),far=dist(p,a)>range+(old?-2:2);
 if(old!==far)detail58.set(a,far);return far
}
const corners58=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
function lampBloom58(){
 const power=cl((night-.24)*2.8,0,1),data=[];
 for(const a of cityLamps){
  const d=Math.hypot(a.x-CAM.eye[0],a.z-CAM.eye[2]);if(d>90)continue;
  const q=project(a.x,5.59,a.z);
  if(!q||q.d<.5||q.x<-.15*H||q.x>W+.15*H||q.y<-.15*H||q.y>1.15*H)continue;
  const v=power*.52*cl((90-d)/22,0,1)*cl(q.d-.5,0,1);
  for(const [u,w] of corners58)data.push(a.x,5.59,a.z,u,w,v,-2)
 }
 if(!data.length)return;
 gl.bindBuffer(gl.ARRAY_BUFFER,dynamicBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STREAM_DRAW);
 gl.vertexAttribPointer(loc.pos,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(loc.col,3,gl.FLOAT,false,28,12);gl.vertexAttribPointer(loc.glow,1,gl.FLOAT,false,28,24);
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.depthMask(false);gl.uniform1i(loc.lampPass,1);gl.drawArrays(gl.TRIANGLES,0,data.length/7);
 gl.uniform1i(loc.lampPass,0);gl.depthMask(true);gl.disable(gl.BLEND)
}