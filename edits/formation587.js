// Continue along the running play. Blend only the offset introduced by
// the new assignment at the instant play was called. Freezing a whole
// team on its last frame made even unchanged runners stop, then sprint.
function moveTeam63(frame,s){
 const c=s.turn75,dt=s.elapsed-c.at;
 if(c.index!==s.index||dt<0||dt>=2.15)return;
 if(!c.origin587){
  const at=phaseAt(s.f,c.at/seconds63(s.f));
  c.origin587=sportFrame(at,c.frame.ux,c.frame.uz);c.span587=.56;
  for(const [side,row] of c.frame.teams.entries())for(const [i,a] of row.entries()){
   const d=dist(a,c.origin587.teams[side][i]);
   c.span587=Math.max(c.span587,Math.min(2.15,.39+d*.19))
  }
 }
 if(dt>=c.span587)return;
 const k=1-easeBody(dt/c.span587),old=c.frame,origin=c.origin587;
 for(const [side,row] of frame.teams.entries())for(const [i,a] of row.entries()){
  const b=old.teams[side][i],p=origin.teams[side][i];
  a.x+=k*(b.x-p.x);a.z+=k*(b.z-p.z);a.fx+=k*(b.fx-p.fx);a.fz+=k*(b.fz-p.fz)
 }
 for(const axis of ['x','z','y'])frame.ball[axis]+=k*(old.ball[axis]-origin.ball[axis]);
 frame.ball.y=Math.max(frame.ball.y,s.f.id==='court'?.26:s.f.id==='pitch'?.258:s.f.id==='icePark'?.12:yard368(s.f.id)+.112)
}
