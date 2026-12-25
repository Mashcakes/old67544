// A dented car is drawn from the same strain field every frame until it is
// hit or repaired again, but each of about 11,000 body points was pushed
// through the fold equations on every frame. Keep the folded position of
// each point beside its inputs and reuse it while the field is unchanged.
// Every lookup still compares the inputs, so a different level of detail, an
// open door or a new dent recomputes exactly as before. Nothing is skipped
// or simplified; the picture is the same picture.
const memos474=new Map(),out474=[0,0,0];
function open474(f){
 // While the metal is still springing the field changes every frame; fold it directly.
 if(!f.strain||f.simple||soft435.has(f.c))return f;
 let sum=0;
 for(const row of f.strain)for(let i=0;i<row.length;i++)sum=sum*1.0000003+row[i]*(i+1.37);
 let m=memos474.get(f.c);
 if(!m){
  // The few cars close enough for full detail. Oldest first out.
  if(memos474.size>=6)memos474.delete(memos474.keys().next().value);
  m={a:new Float64Array(4096),sum:NaN,g:null};memos474.set(f.c,m)
 }
 m.stale=m.sum!==sum||m.g!==f.g;m.sum=sum;m.g=f.g;m.i=0;f.memo474=m;return f
}
function bent474(f,x,y,z){
 const m=f.memo474;if(!m)return bend436(f,x,y,z);
 let a=m.a;const i=m.i,flip=f.flip?1:0;m.i=i+10;
 if(i+10>a.length){
  if(a.length>=400000)return bend436(f,x,y,z);
  const wider=new Float64Array(a.length*2);wider.set(a);m.a=a=wider
 }
 if(!m.stale&&a[i]===x&&a[i+1]===y&&a[i+2]===z&&a[i+3]===f.dx&&a[i+4]===f.dz&&a[i+5]===flip){
  if(!a[i+6])return;
  out474[0]=a[i+7];out474[1]=a[i+8];out474[2]=a[i+9];return out474
 }
 const q=bend436(f,x,y,z);
 a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=f.dx;a[i+4]=f.dz;a[i+5]=flip;
 if(q){a[i+6]=1;a[i+7]=q[0];a[i+8]=q[1];a[i+9]=q[2]}else a[i+6]=0;
 return q
}
// The first dent on a model cuts its panels into fold lines once. Several
// models hit in the same frame used to do all of that in one frame. Spend at
// most six milliseconds a frame on it; a panel waiting its turn is drawn
// uncut for a frame or two and cut when its turn comes.
const cutting474={spent:0};
function cut474(g,mesh){
 if(cutting474.spent>6)return null;
 const start=performance.now(),made=divide436(g,mesh);cutting474.spent+=performance.now()-start;return made
}
