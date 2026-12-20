const tvId63=i=>['diamonds','flagField','icePark','court','pitch','stadium'][i-6];
function startFeed63(){
 const f=dayFixture(tvId63(reel.shot));reel.game=f;reel.finalWait=0;
 reel.clocks??={};if(reel.clocks[f.id]>=seconds63(f))reel.clocks[f.id]=0;
 stepFeed63(0)
}
function stepFeed63(dt){
 const f=reel.game,total=seconds63(f),next=(reel.clocks[f.id]||0)+dt;
 reel.clocks[f.id]=Math.min(total,next);if(next>=total)reel.finalWait+=dt;
 G.h=f.hour+Math.min(f.hours-.000018,f.hours*next/total)
}
function fieldReel(id,look,t,mobile){
 const f=reel.game,s=broadcastSlice(f),{ball,teams}=sportFrame(s),origin=worldField(f.id,0,0),bat=id===6,grid=id===7||id===11;
 const box=$('fixture63'),over=reel.finalWait>0,stamp=s.score.join(':')+'|'+s.timer+'|'+s.cue+'|'+s.done+'|'+s.pitchNo+'|'+over+'|'+f.id;
 box.hidden=false;
 if(box.last!==stamp){
  box.last=stamp;
  const name=x=>esc(f.names[x]);
  const detail=over?'Final':s.pitch?s.count+' · '+s.outs+' out':grid?s.play.summary:s.d.name;
  box.innerHTML=`<div><b>${name(0)}</b><strong>${s.score[0]} : ${s.score[1]}</strong><b>${name(1)}</b></div><small>${over?'Final':s.timer+' · '+detail}</small>`
 }
 const carrier=grid?teams[s.play.offense??s.play.side][0]:null;
 const x=grid?mix(carrier.x,ball.x,.61):mix(origin.x,ball.x,bat?.42:.733),z=grid?mix(carrier.z,ball.z,.726):mix(origin.z+(bat?7:0),ball.z,bat?.44:.49);
 const a=reel.liveLens??={x,z,at:worldTime};
 const k=1-Math.exp(-(bat?3.71:4.33)*Math.max(0,worldTime-a.at));a.x=mix(a.x,x,k);a.z=mix(a.z,z,k);a.at=worldTime;
 const r=W/H,l=(bat?22:id===11?24:id===9?14.7:18.7)*cl(1.33/r,1,1.91);
 look(a,(grid?PI/2:bat?-.22:.079)+.058*sin(t*.116),.942,bat?.55:grid?.534:.458,l,1.74,mobile?.515:.697)
}