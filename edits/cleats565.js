// Hinged pose only while emitting a sports torso. tr() resets the pivot.
let joint565=0;
function stance565(r,side,knee,foot){
 const k=r.squat565;
 if(k){
  foot[0]+=side*.081*k;foot[2]=mix(foot[2],.103+side*.107,k);
  foot[1]=mix(foot[1],.11,k);
  knee[0]+=side*.085*k;knee[2]=mix(knee[2],-.212+side*.042,k);knee[1]=mix(knee[1],.327,k)
 }
 // Opposite cleat supports the pitch or kick. Actual jumps live in lift68.
 if(side===1&&r.wind75||side===-1&&r.kick)foot[1]=.11
}
function stanceLine565(s,frame){
 const v=s.play,row=frame.teams[v.offense??v.side],center=row[2];
 const ready=1-easeBody(portion(s.beat,.15,.234)),line=ready*easeBody(portion(s.beat,.118,.142));
 center.z-=v.dir*(s.f.id==='stadium'?.38:.21)*line;center.fx=center.z-L[s.f.id].z;
 if(s.f.id==='stadium')for(const team of frame.teams)for(let i=2;i<=6;i++)team[i].line565=line
}
function kitMount565(a,f,r){
 const scale=f.height||1;
 tr(a.x,a.z,r.yaw,a.y+(a.lift68||0)+r.bob565*scale,scale);
 joint565=.86;leanPose=r.lean565;roll=r.roll565
}