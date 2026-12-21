// A camera-space safe area for two-shots, singles and over-the-shoulder
// coverage. Fit the nearer and farther faces at their own depths, leaving
// room for the station bug and captions. This does not move an actor.
function frameCast276(m,marks,place={},single=-1){
 const cam=CAM,aspect=W/H,side=aspect*.93;
 const top=m.art209?.9:H<480?.714:.79,bottom=m.art209?.63:m.news100&&H<480?.086:H<480?.215:.33;
 const heads=marks.map((a,i)=>{
  const f=m.actors[i],h=f.height,p=rotate200(place,a.x,a.z);
  const eye=.034+(place.y||0)+(a.sit200?1.2*h:1.59*h+heelGain(f)*.01);
  const dx=p.x-cam.eye[0],dy=eye-cam.eye[1],dz=p.z-cam.eye[2];
  const dot=v=>v[0]*dx+v[1]*dy+v[2]*dz;
  const X=dot(cam.R),Y=dot(cam.U),Z=dot(cam.F),r=.236*h;
  return {x:X,y:Y,d:Math.max(.18,Z-.19*h),r,high:Y+h*(hairRise(f)+.055),low:Y-.213*h,back:Z+.218*h}
 });
 function fit(rows){
  let span=1/cam.focal;
  for(const a of rows)for(const b of rows){
   span=Math.max(span,(a.x+a.r-b.x+b.r)/(side*(a.d+b.d)),(a.high-b.low)/(a.d*top+b.d*bottom))
  }
  let left=-Infinity,right=Infinity,down=-Infinity,up=Infinity;
  for(const a of rows){
   left=Math.max(left,a.x+a.r-side*span*a.d);right=Math.min(right,a.x-a.r+side*span*a.d);
   down=Math.max(down,a.high-top*span*a.d);up=Math.min(up,a.low+bottom*span*a.d)
  }
  // Keep a single clean. If the other actor can't be fully excluded,
  // compose for both rather than cutting a face at the edge of the shot.
  if(rows.length===1){
   const b=heads[1-single],padding=b.r+side/.93*span*b.back;
   if(b.x<rows[0].x)left=Math.max(left,b.x+padding);else right=Math.min(right,b.x-padding);
   if(left>right+.00001&&b.back>.18)return fit(heads)
  }
  const x=cl(0,left,right),y=cl(0,down,up);
  for(let k=0;k<3;k++)cam.eye[k]+=x*cam.R[k]+y*cam.U[k];
  cam.focal=1/span;cam.scale=H*.5*cam.focal
 }
 fit(single===0||single===1?[heads[single]]:heads)
}
