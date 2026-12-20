// City polygons arrive as triangle fans. Share their corners in one
// immutable index buffer per chunk. Keep world positions at full precision;
// fixed-point tint and emission use half the attribute bandwidth.
function mesh139(a){
 const n=a.length/7,bounds=meshBox58(a),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 if(n>65535){gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return {buf,count:n,bounds}}
 const mem=new ArrayBuffer(n*20),xyz=new Float32Array(mem),attr=new Int16Array(mem),map=new Uint16Array(n),draw=new Uint16Array(n);
 let next=0,large=0,medium=0;
 const lod=new Uint8Array(n/3);
 for(let j=0;j<n;j++){
  const i=j*7;
  let alias=-1;
  for(let k=j-1;k>=0&&k>=j-4;k--){
   const t=k*7;
   if(a[t]===a[i]&&a[t+1]===a[i+1]&&a[t+2]===a[i+2]&&a[t+3]===a[i+3]&&a[t+4]===a[i+4]&&a[t+5]===a[i+5]&&a[t+6]===a[i+6]){alias=map[k];break}
  }
  if(alias<0){
   const v=next*5;xyz[v]=a[i];xyz[v+1]=a[i+1];xyz[v+2]=a[i+2];
   for(let h=0;h<4;h++)attr[2*v+6+h]=Math.round(cl(a[i+3+h],-7.99,7.99)*4096);
   alias=next++
  }
  map[j]=alias;
  if(j%3===2){
   let size=0;
   for(let k=i;k<i+3;k++)size=Math.max(size,abs(a[k]-a[k-7]),abs(a[k]-a[k-14]),abs(a[k-7]-a[k-14]));
   const level=size>.73?0:size>.32?1:2;lod[(j-2)/3]=level;
   if(!level)large+=3;else if(level===1)medium+=3
  }
 }
 const offsets=[0,large,large+medium];
 for(let i=0;i<lod.length;i++){
  const l=lod[i],at=offsets[l],j=i*3;draw[at]=map[j];draw[at+1]=map[j+1];draw[at+2]=map[j+2];offsets[l]+=3
 }
 gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(mem,0,next*20),gl.STATIC_DRAW);
 const index=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,draw,gl.STATIC_DRAW);
 return {bounds,buf,index,count:n,large,mid:large+medium,bytes:next*20+draw.byteLength}
}
function range139(m){
 const b=m.bounds,x=CAM.eye[0],z=CAM.eye[2],dx=Math.max(0,b[0]-x,x-b[3]),dz=Math.max(0,b[2]-z,z-b[5]);
 const d=dx*dx+dz*dz,unit=cl(CAM.scale/660,.7,1.92)**2;
 return d>38809*unit?m.large:d>10404*unit?m.mid:m.count
}
// Adapt the far fog edge, never time, character detail, HUD resolution or
// interaction radii. Ignore pauses, tab changes and individual slow frames.
let cadence139=17,rangeLimit139=336;
function pace139(ms){
 if(!glReady||!playing||!G||!p||document.hidden||ui.length||p.lot||ms<2||ms>550)return;
 if(live128()||liveMatch()||isBroadcast43()||live134())return;
 cadence139+=.083*(Math.min(83,ms)-cadence139);
 if(opt.autoRange139!==false)rangeLimit139=cl(rangeLimit139+(cadence139>25?-Math.min(6,(cadence139-24)*.33):cadence139<18.5?.77:0),158,355)
}
function horizon139(){return opt.autoRange139===false||watching||!playing||finder121()||liveMatch()||live128()?355:rangeLimit139}
