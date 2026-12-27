# Two finite budgets per driver: city time and distance through the grid.
# Keep the original planner, collision handling, gear logic and pace IDs.
edit(1061,'if(v.road90)a.road90={used:num(v.road90.used,0,0,1),at:num(v.road90.at,0,0,1e7)};', 'if(v.road90)a.road90=readWheel229(v.road90);')
for old,new in [('2380,skill:254','138,blocks:8.9'),('1380,skill:157','112,blocks:7.7'),('795,skill:94','88,blocks:6.45'),('388,skill:49','49,blocks:4.02'),('124,skill:26','23,blocks:1.98')]:
    edit(2423,'free:'+old,'minutes:'+new)
edit(2423,'Gentle starts and the longest break before fatigue.', 'Gentle starts and the most time before fatigue.')
section(2423,'const attentionDebt90=','const experience90=',part('wheel229.js'))
edit(2423,'const nightDrive=G.h<5.6||G.h>21.25,weather=', 'const debt=G.flags.biology?cl((p.bio.debt-3)*.029,0,.21):0;\n const nightDrive=solar85().height<-.05,weather=')
edit(2423,'const demands=1+stress90+tired+weather+', 'const demands=1+stress90+tired+debt+weather+')
section(2423,' // A city block takes seconds of simulation','function wheel90(c,g){',part('limits229.js'))
section(2423,'function freeFocus60(g){','function settleWheel90(c,g){',part('load229.js'))
section(2423,'function estimate90(g,cost){','function urgency60(c,g){',part('focusPanel229.js'))
edit(2892,'rideEffort(c,dt,fw);const fuel=', '''// Supervision and steering are not breaks. A parked driver who waits,
 // sleeps or leaves the vehicle can recharge normally on the city clock.
 if(p.road90&&!G.rideJob&&(abs(c.s)>.2||roadTrip())&&p.road90.at!==now())p.road90=wheelRecord229();
 rideEffort(c,dt,fw);const fuel=''')
edit(2423,'if(g.mode!==mode)g.used90=attentionDebt90();', '''if(mode==='focus'&&g.kind==='gps'){
   if(!g.approved229&&wheelRecord229().rest229)return toast('Take a break before starting a new focus drive.');
   g.approved229=true
  }
  if(g.mode!==mode)g.used90=attentionDebt90();''')
edit(2423,"const c=car(),g=o.route,why=driveRestriction(c,o.mode);if(why)return toast(why);", "const c=car(),g=o.route,why=driveRestriction(c,o.mode);if(why)return toast(why);\n if(o.mode==='focus'&&g?.kind==='gps'&&wheelRecord229().rest229)return toast('Take a break before starting a new focus drive.');")
edit(2423,"d.assist=Object.assign(g,{mode:o.mode,limit:o.limit,reason:'',strain:0,signal:0}", "d.assist=Object.assign(g,{mode:o.mode,limit:o.limit,reason:'',strain:0,signal:0,used90:attentionDebt90(),approved229:o.mode==='focus'}")
edit(2423,"if(why)body+=`<p class=\"gold\">${why}</p>`+(!live", "if(gps&&!auto)body+=restPanel229(live,c);\n if(why)body+=`<p class=\"gold\">${why}</p>`+(!live")
edit(2423,"const footer=live?btn('Take over'", "const limit229=gps&&!auto&&!live?.approved229&&wheelRecord229().rest229;\n const footer=live?btn('Take over'")
edit(2423,"btn('Resume',()=>commit215(g,o),'primary grow',!!why)", "btn('Resume',()=>commit215(g,o),'primary grow',!!why||limit229)")
edit(2423,"()=>startRoadTrip(o),'primary grow',!g||!!why,'arrow'", "()=>startRoadTrip(o),'primary grow',!g||!!why||limit229,'arrow'")
edit(2423,"const footer=live?btn('Take over'", "const footer=limit229&&!live&&canWaitHere()&&!checkCurb(c).reason?btn('Back',back)+breakButton229(c,'primary grow'):live?btn('Take over'")
edit(2423,"(cost&&G.flags.motives?'−'+cost+' Fun':g.length-g.at<=strain?'Easy drive':strain?usDistance44(strain)+' until fatigue':'Tiring drive')", "(wheelRecord229().rest229?'Break after parking':!strain?'Fatigued'+(cost&&G.flags.motives?' · −'+cost+' Fun':''):g.length-g.at<=strain?'Easy drive':usDistance44(strain)+' to fatigue')")
edit(1576,"if(id==='league141')return show('clubs141');", "if(id==='rest229'&&car()){if(offerRoadFocus(car()))openRoadFocus();return toast('Break complete · '+Math.round(100*Math.max(0,1-attentionDebt90()))+'% focus available')}\n if(id==='league141')return show('clubs141');")
edit(1551,'Attention tracks both moving time and distance. Stops are less tiring than driving. Take a break between drives to get attention back.', 'Attention tracks active city minutes and blocks driven, whichever runs out first. The preview estimates the time and distance left at this pace. Intersections, weather, night driving, lost sleep and wear have a cost. Stopped traffic takes less attention. Pushing on past fatigue can cost Fun and increase stress. If a break is due, finish the current leg, then park and use the 30-minute break or spend time off the road before another GPS focus drive. Steering and supervising Auto Drive are not breaks.')
edit(286,'</style>',part('focus229.css')+'\n</style>')
