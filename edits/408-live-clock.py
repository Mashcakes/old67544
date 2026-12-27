# The same public fixture supplies the street, the seat and the live broadcast.
# Only explicit time-consuming activities and scheduled journeys own other clocks.
section(2179,'function cityRate63(){', ' // An idle spectator courtside', '''function fixture408(ahead=0){
 if(!G?.league||!p||p.lot||watching)return null;
 for(const id of leagueIds){
  if(dist(p,L[id])>98||fieldStep()?.live.field===id)continue;
  const f=dayFixture(id);
  if(gamePhase(f)==='live'||ahead&&now()<f.start&&now()+ahead>=f.start)return f
 }
 return null
}
let arrived408=null;
function arrival408(){
 const f=fixture408();
 if(p.q.length||p.ride&&(G.rideJob||G.task?.partner351)){arrived408=null;return}
 if(f!==arrived408){
  arrived408=f;
  if(f&&rate>1){rate=1;hudTimer=0;toast(leagueDefs[f.id].name+' · Live at 1×')}
 }
}
function cityRate63(f=fixture408()){
 if(current()?.id==='orders'&&current().arg.follow214&&G.town.orders.some(v=>v.route214?.field356))return cityMinutes105(1)/60;
 // Calling a ride does not put the spectator in the car. The journey's
 // compressed clock must not take over while walking to the pickup point.
 if(f&&!p.ride)return f.hours/seconds63(f);
 if(G.task?.partner351&&p.ride===G.task.ride&&!G.heat&&now()<G.task.partner351.due+1)return cityMinutes105(1)/60;
 if(G.rideJob&&(G.rideJob.state!=='waiting'||exchange?.kind==='board'))return cityMinutes105(1)/60;''')
section(2179,' // An idle spectator courtside','// Add a legal count', ''' return f?f.hours/seconds63(f):opt.timeScale/120
}
function cityStep408(dt){
 // Split the very first tick at kickoff, even if the city was running fast.
 const ordinary=opt.timeScale/120,f=fixture408(dt*ordinary),pace=cityRate63(f);
 if(f&&now()<f.start&&pace<ordinary){const first=Math.min(dt,(f.start-now())/ordinary);return first*ordinary+(dt-first)*pace}
 return dt*pace
}''')
edit(2987,'advance(dt*cityRate63());','advance(cityStep408(dt));')
edit(1889,'const h=cheats.clock?0:dt*cityRate63();','const h=cheats.clock?0:cityStep408(dt);')
edit(3151,'const game=liveMatch(),times=game&&rate?', 'const game=liveMatch();if(!game&&rate)arrival408();const times=game&&rate?')
# Entering the visible zone or reaching the start can happen in the middle
# of a multi-step frame. Don't spend the leftover fast steps on live play.
edit(3151,'si++)simulate(dt)', 'si++){simulate(dt);if(times>1){arrival408();if(rate===1)break}}')
edit(2179,'m.slice=phaseAt(f,start);m.last=', 'if(rate>1)rate=1;m.slice=phaseAt(f,start);m.last=')
# Do not back up a fraction of a second when joining right before the horn.
edit(2179,'cl((now()-f.start)/f.hours,0,.9999),len=', 'cl((now()-f.start)/f.hours,0,1),len=')
edit(2179,'fromStart,speed:1,seconds:Math.max(.08,len)', 'fromStart,speed:1,seconds:Math.max(.001,len)')
# A live seat, the phone, and the pitch must agree at each frame, even if
# the user saves between the normal quarter-second batching thresholds.
edit(2179,'if(part>=.000125||frac===1&&part>0){v.passed=q.duration*frac;advance(part);if(m.remote)',
 'if(part>=.000125||part>.000001&&!m.playing&&!m.repeat&&!m.fromStart||frac===1&&part>0){v.passed=q.duration*frac;advance(part);if(m.remote)')
edit(2179,'const f=reel.game,s=reel.air68=broadcastSlice(f);','const f=reel.game,s=reel.air68=phaseAt(f,(reel.clocks[f.id]||0)/seconds63(f));')
