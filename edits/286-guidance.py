# Independent opt-ins; defaults are also the profile and Satchel whitelist.
edit(674,'mapNorthUp:false,','mapNorthUp:false,roadLine286:false,quest286:false,overlay286:false,')
edit(1536,"'Otherwise the map turns with your view.']]],", """'Otherwise the map turns with your view.']],['Navigation',
  ['roadLine286','In-world route & marker','Draw GPS guidance on the road, with arrows and a destination marker.'],
  ['quest286','Quest destinations','Show the next active assignment on the map and in the world. A GPS pin takes priority.'],
  ['overlay286','Waypoint overlay','Show a compact turn, distance and destination above the action buttons.']]],""")
edit(1327,'if(!G.pin||!mapAvailable160())return null;', '''if(!mapAvailable160())return null;
if(!G.pin){
 const s=opt.quest286&&stepGoal();if(!s)return null;
 const l=L[s.id];return {...s,...(l?coords(doorMark76(l)):{}),n:s.label||G.task.n,quest286:true,col:'#ffb46e'}
}''')
edit(517,'<div id="nav">','<div id="nav"><button id="directions286" data-key="m" aria-label="Waypoint · Open map" hidden></button>')
before(2398,part('navigation286.js'))
edit(2211,"preview160?roadRoute(base,g):roadTrip()?guideLine():motorRun||laps?[g]:G.rideJob?.state==='riding'?[...G.rideJob.route,g]:roadRoute(base,g)","preview160&&(!G.pin||G.pin.id!==mapPick.id||dist(G.pin,mapPick)>.25||roadTrip()||G.rideJob)?roadRoute(base,g):course286(g).route")
edit(2211,'[(big?6:5)/s,preview160?', '[(big?6:7)/s,preview160?')
edit(2211,"ctx.lineJoin='round';", "ctx.lineJoin=ctx.lineCap='round';")
edit(2225,"ctx.beginPath();ctx.arc(tx,ty,big?17:11,0,TAU);ctx.lineWidth=4;ctx.strokeStyle=G.pin?'#72defd':'#ffaa57';ctx.stroke();", 'radarPin286(ctx,tx,ty,big,dd>w*.44,Math.atan2(dy,dx),g);')
edit(2777,"let target=lessonFor(car())||laps||motorRun||G.task?.type==='race'?goal():null;", """const courseGate286=lessonFor(car())||laps||motorRun||G.task?.type==='race';
let target=courseGate286?goal():worldGoal286();
if(target&&!courseGate286&&opt.roadLine286)roadPaint286(target);""")
edit(2812,'drawTripLabels();','drawTripLabels();if(!watching&&!myCall201())destination286();')
edit(3034,"mapDraw($('radar'));", "cue286();mapDraw($('radar'));")
edit(1549,'The map only follows a route you choose.', 'The map follows a route you choose. In Settings → Play &amp; HUD, turn on road guidance, quest destinations or the waypoint overlay separately. All three start off. A pin overrides a quest until cleared.')
edit(286,'</style>',part('navigation286.css')+'\n</style>')
