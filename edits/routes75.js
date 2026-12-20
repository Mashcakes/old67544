function downClock75(s){
 const {play:v,at}=s,x=at-v.snap75,toss=v.release75,flight=v.kick?2.39:v.style?1.08+v.variation75*.7:.455;
 const stop=Math.max(toss+flight+.77,v.seconds75-v.snap75-1.6),caught=toss+flight;
 const catchBeat=v.kick?.846:v.style?.69:.458;
 s.beat=x<0?.15*at/v.snap75:x<.41?.15+.095*x/.41:x<toss?.245+.084*portion(x,.41,toss):x<caught?.329+(catchBeat-.329)*portion(x,toss,caught):x<stop?mix(catchBeat,.886,portion(x,caught,stop)):.886+.114*portion(x,stop,v.seconds75-v.snap75);
 s.done=x>=stop;
 const countdown=Math.ceil(-x),motion=v.style?'Receiver in motion':'Back in motion';
 s.cue=x<0?(at<v.snap75*.37&&s.index?'In the huddle':x< -2.6?(v.guard?'Deep coverage':'Stacking the line'):v.kick?'Special teams':motion)+' · '+countdown+'s':x<.41?'Snap':v.kick?x<toss?'Setting up the kick':v.kick==='punt'?'Punt away':'Field goal attempt':v.loss?'Pressure in the backfield':x<toss?v.style?'Looking downfield':'Handoff':x<caught?v.style?'Pass in the air':'Going wide':v.pick?'Picked off':!v.complete?'Broken up':v.style?'After the catch':'Running outside'
}
function downs63(s,ux,uz){
 const id=s.f.id,grid=id==='stadium',prev=s.box.plays[s.index-1],v=s.play,side=v.offense??v.side;
 const raw=(v,b,x,z)=>grid?gridironFrame({play:v,beat:b},x,z):flag63(v,b,x,z);
 const frame=raw(v,s.beat,ux,uz),pre=s.at/v.snap75,quarter=v.period!==prev?.period;
 if(pre>=1){
  const qb=frame.teams[side][1],receiver=frame.teams[v.pick?1-side:side][0];
  qb.release68=sin(PI*portion(s.beat,.26,.386));
  if(!v.kick&&v.style&&!v.loss)receiver.catch68=sin(PI*portion(s.beat,.617,.757));
  return frame
 }
 // Huddles break at staggered times. On a change of ends allow the
 // athletes the entire regroup to cross instead of sliding the formation.
 const prior=prev?(prev.end75??=raw(prev,1,0,0)):null,spot=(v.at-(grid?50:40))*(grid?.7:.834)*v.dir;
 const maxX=grid?41.21:37.45,sideways=v.wide*(grid?5.2:3.4),open=quarter&&!!prior;
 for(const [team,row] of frame.teams.entries())for(const [i,to] of row.entries()){
  const off=team===side,ang=(i+.45)*TAU/row.length,delta=mod(i*3+team,5)*.023;
  const hx=cl(spot+(off?-1:1)*v.dir*(6.75+cos(ang)*(grid?2.37:1.65)),1-maxX,maxX-1),hz=(off?sideways:-sideways)+sin(ang)*(grid?2.45:1.66);
  const last=prior?.teams[team][i];
  const walk=easeBody(portion(pre,.005,.425+delta)),run=easeBody(portion(pre,prior?.423+delta:delta,.858+delta));
  const cross=easeBody(portion(pre,.01,.906+delta));
  const drift=sin(PI*pre)*sin(s.at*2.3+i)*.107;
  let x=open?mix(last.fx,to.fx,cross):mix(last?mix(last.fx,hx,walk):mix(to.fx,hx,.26),to.fx,run);
  let z=open?mix(last.fz,to.fz,cross):mix(last?mix(last.fz,hz,walk):mix(to.fz,hz,.26),to.fz,run);
  const shift=sin(PI*portion(pre,.644,1))**2;
  if(!i){z-=v.wide*shift*(off?3.27:2.07);x-=shift*v.dir*(off?.49:1.09)}
  if(i===1&&off)x+=v.dir*.48*shift;
  row[i]=point63(id,cl(x+drift,-maxX,maxX),cl(z,-18.81,18.81),to.y,Math.max(sin(PI*run),sin(PI*walk)),off&&i===1&&pre>.31&&pre<.52?'talk':'',to.yaw)
 }
 // The return is a low toss to the line of scrimmage, not a long replay
 // of the last pass. Keep the ball on the mark until the snap.
 const ready=frame.ball,from=prior?.ball||ready;
 const k=prior?easeBody(portion(pre,.046,open?.84:.475)):1;
 frame.ball=pass63(from,ready,k,Math.min(1.29,dist(from,ready)*.095));
 if(prior)frame.ball.y-=.51*sin(PI*portion(pre,.46,1))**2;
 return frame
}