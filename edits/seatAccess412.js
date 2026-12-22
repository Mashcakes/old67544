// Local +Z faces the arriving spectator. All panels sit flush on the
// concrete risers so they do not obstruct a seated view or an aisle.
function arrows412(at,y,z,h,col){
 for(const side of [-1,1])for(const slope of [-1,1]){
  const x=side*at,dx=side*h*.62,dy=slope*h*.52;
  quad(pt(x,y,z),pt(x-dx,y+dy,z),pt(x-dx-side*h*.26,y+dy,z),pt(x-side*h*.26,y,z),col,1,.61)
 }
}
function way412(width,height,name,accent){
 const navy='#17314a',paper='#f5f1da',y=height*.5;
 box(0,.12,.015,width-.12,height-.22,.046,navy);
 for(const side of [-1,1]){
  box(0,y+side*(y-.19),.043,width-.16,.094,.028,accent);
  for(let i=4.24;i<width*.5-.7;i+=1.27)box(i*side,.27,.053,1.03,height-.54,.041,'#25455e')
 }
 facadeType(0,y+.267,.047,name,5.4,.323,accent,.92);
 facadeType(0,y-.188,.049,'SEATING',5.2,.377,paper,.89);
 arrows412(3.22,y,.057,.62,accent)
}
function unionWall412(gate){
 const ink='#152d47',pearl='#fff3d7',sun='#ffb441',z=-4.58;
 box(0,.088,z,20.93,4.41,.114,ink);
 for(const side of [-1,1]){
  box(0,2.246+side*2.074,z+.066,20.9,.135,.024,sun);
  for(let j=0;j<4;j++){
   const x=side*(6.2+1.19*j);
   box(x,.43,z+.071,1.024,3.57,.04,'#28435b');
   for(let i=0;i<5;i++)box(x,.78+i*.19,z+.104,.751,.064,.038,ink)
  }
  box(5.35*side,.39,z+.078,.13,3.73,.055,'#6c8193')
 }
 box(-3.55,.824,z+.079,2.44,2.924,.068,sun);
 facadeType(-3.55,3.278,z+.119,'GATE',1.86,.351,ink,.56);
 facadeType(-3.55,1.977,z+.121,gate,1.594,1.538,ink,.48);
 facadeType(1.332,3.318,z+.082,'UNION STADIUM',5.617,.398,'#a5d6d7',.91);
 facadeType(1.338,2.294,z+.084,'SEATING',5.811,.869,pearl,.92);
 box(1.32,1.114,z+.068,4.971,.087,.044,sun);
 for(const side of [-1,1])arrows412(3.04+side*.31,1.163,z+.103,.497,sun)
}
// A tap on the steps or rear panel should select a row, not drop a
// waypoint behind the stands. Intersect the ray with the existing risers.
function hitBank412(x,y){
 if(!ready409()||walkTarget?.aisle409)return false;
 const id=local409();if(!id||inside409(id,p))return false;
 const s=stand409(id);if(s.gap>18)return false;
 const [vertical,start,pitch,base,rise,count,half]=banks409[id],{eye,F,R,U,scale}=CAM;
 const ray=F.map((d,i)=>d+(R[i]*(x-W*.5)+U[i]*(H*.5-y))/scale);
 let hit=-1,best=32;
 for(let i=0;i<count;i++){
  const center=s.point(start+pitch*i,s.mid),h=base+rise*i;
  const mid=[center.x,h/2,center.z],size=vertical?[pitch/2,h/2,half]:[half,h/2,pitch/2];
  let lo=0,hi=best;
  for(let j=0;j<3;j++){
   const a=(mid[j]-size[j]-eye[j])/(ray[j]||1e-10),b=(mid[j]+size[j]-eye[j])/(ray[j]||1e-10);
   lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))
  }
  if(lo<hi&&lo>.08){best=lo;hit=i}
 }
 if(hit<0)return false;
 for(let t=.28;t<best-.17;t+=.24)if(solid(eye[0]+ray[0]*t,eye[2]+ray[2]*t,0,eye[1]+ray[1]*t))return false;
 show('seats409',{id,level:hit<count*.25?0:hit>=count*.75?2:1});return true
}