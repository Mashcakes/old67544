// Ease in orbit coordinates, never a chord between two eye positions. That
// keeps the subject in the frame even for a cut across the -pi / pi seam.
let shot95=null;
const calm95=matchMedia('(prefers-reduced-motion: reduce)');
function trackShot95(){
 chooseCamera();
 const goal=CAM,old=shot95,q=p.q[0],subject=exchange||(!dialogue?.phone&&dialogue)||washJob||surf.ride86||q?.elapsed&&q||playerStop()||null;
 const axis=goal.F,eye=goal.eye,n=goal.len;
 const frame={x:eye[0]+axis[0]*n,y:eye[1]+axis[1]*n,z:eye[2]+axis[2]*n,a:goal.a,b:goal.b,len:n,focal:goal.focal,at:realTime,id:p.id,lot:p.lot,mode:camMode,subject,ride:p.ride,tail:0};
 shot95=frame;
 if(!old||!opt.autocam||calm95.matches||old.id!==p.id||old.lot!==p.lot||camMode===2||old.mode!==camMode||dist(old,frame)>12||abs(old.y-frame.y)>6||realTime<old.at)return;
 const drag=camHold>.02||lookOn(),dt=cl(realTime-old.at,0,.075),same=old.subject===subject&&old.ride===p.ride;
 frame.tail=!same?.84:Math.max(0,old.tail-dt);
 // No camera lag during ordinary driving or mouse look. Linger only until
 // the previous moving shot has blended back to the player's perspective.
 if(!subject&&!frame.tail&&!(old.len<1.65&&frame.len>2&&!p.lot&&!p.ride))return;
 const manual=drag||q?.manualCam||dialogue?.manual;
 const ease=(base)=>1-Math.exp(-dt*base);
 const gain=ease(manual?15:frame.tail>.42?6.5:11.75);
 const yaw=ad(old.a,frame.a),rate=manual?8:3.27;
 const limit=Math.max(dt*rate,abs(yaw)*ease(1.9));
 frame.a=old.a+cl(yaw*gain,-limit,limit);
 frame.b=mix(old.b,frame.b,gain);frame.focal=mix(old.focal,frame.focal,gain);
 frame.len=mix(old.len,n,gain);
 const follow=camMode===1||p.ride&&!exchange?1:ease(p.lot?10.8:14.1);
 for(const k of ['x','y','z'])frame[k]=mix(old[k],frame[k],follow);
 if(!p.lot&&!car()?.deck88&&camMode===0&&frame.len>.45&&!surf.ride86){
  const clear=chaseClear87(frame,frame.a,frame.b,frame.len,car());
  if(clear<frame.len)frame.len=clear;
  if(frame.len<1&&!p.ride)frame.y=Math.max(frame.y,1.51*p.f.height)
 }
 camera(frame,frame.a,frame.b,frame.len,frame.focal)
}