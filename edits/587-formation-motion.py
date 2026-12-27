# Keep the call window on the assembly clock. A receiver can't redeploy
# across the formation in the last half second before the snap. In baseball
# keep the current change of sides intact, even on a long practice inning.
edit(2179,'v.lead75=local?Math.max(v.i?13:10.2,.052*sum+1):v.i?13:1.28;', 'v.lead75=v.i?13:local?10.2:1.28;')
edit(2179,'function easeCall75(m){', '''function window587(s){
 const v=s.play,span=v.to63-v.from63;
 const before=v.snap75?Math.max(span*.414,span-9.3-v.variation75*3.85)*.392:s.pitch?v.lead75-1.61:span;
 return s.f.mode==='public'?callBy(s.f):Math.min(callBy(s.f),before/span)
}
function easeCall75(m){''')
edit(2179,'callBy(m.f)&&frac*m.seconds', 'window587(prior)&&frac*m.seconds')
edit(2179,'prior.play.to63,callBy(m.f)', 'prior.play.to63,window587(prior)')
edit(2179,'s.u<callBy(m.f)', 's.u<window587(s)')
edit(2179,'open=u<callBy(f)', 'open=u<window587(s)')
edit(2179,'open?u/callBy(f)', 'open?u/window587(s)')
edit(2179,'s.u<callBy(s.f)', 's.u<window587(s)')
edit(2179,'m.turn75={at:m.slice.elapsed,frame:sportFrame(m.slice,m.ux,m.uz)}', 'm.turn75={at:m.slice.elapsed,frame:sportFrame(m.slice,m.ux,m.uz),index:m.slice.index}')
edit(2179,'m.slice.elapsed-m.turn75.at<.91', 'm.slice.elapsed-m.turn75.at<2.15&&m.slice.index===m.turn75.index')
edit(2179,' if(s.turn75)moveTeam63(frame,s.turn75.frame,easeBody(portion(s.elapsed-s.turn75.at,0,.91)),s.f.id);','')
edit(2179,' bind368(frame,s);return s.positions=', ''' if(s.turn75&&!s.pitch)moveTeam63(frame,s);
 bind368(frame,s);return s.positions=''')
section(2179,'function moveTeam63(frame,from,k,id,arc=0){','function flag63(v,t,ux,uz){',part('formation587.js'))
# Long changes of ends have distinct launch, run and braking phases. A
# stiffer centre portion used to slingshot the players through each other.
edit(2179,'const walk=easeBody(portion(pre,.005,.425+delta)),run=easeBody(portion(pre,prior?.423+delta:delta,.858+delta));', '''const walk=run585(portion(pre,.005,.425+delta),.19),run=run585(portion(pre,prior?.423+delta:delta,.858+delta),.22);''')
edit(2179,'const cross=easeBody(portion(pre,.01,.906+delta));','const cross=run585(portion(pre,.01,.906+delta),.194);')
edit(2179,'k=easeBody(portion(t,.012+trail*.024,.627+trail*.043))', 'k=run585(portion(t,.012+trail*.024,.647+trail*.039),.214)')
edit(2179,'laneZ,goal(i)?0:lane*.83','laneZ,goal(i)?0:lane*(hoop?.658:.787)')
edit(2179,'if(r>=2.56)continue;\n  const soft=1-r/2.56,weight=.53*soft*soft/Math.sqrt(.26+r),bias=((i+j)%2?1:-1)*.245*soft**4;', '''if(r>=4)continue;
  const soft=1-r*.25,weight=.49*soft*soft/Math.sqrt(.52+r),bias=((i+j)%2?1:-1)*.221*soft**3;''')
edit(2179,'join=easeBody(portion(t,0,.65*release))','join=run585(portion(t,0,.69*release),.179)')
