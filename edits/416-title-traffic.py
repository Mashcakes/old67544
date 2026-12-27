# This conversation was anchored on a through lane with the two actors in
# the path of the northbound traffic. Put all six on the promenade instead.
edit(3147,"['sunwheel',69.85,9.35,1.46,'Travel']", "['sunwheel',79.67,9.35,1.46,'Travel']")
# In the title town the camera cuts to different *lighting* times. Dispatch
# and hearings cannot follow those jumps. Never use a player's save for it.
edit(3147,'function frame(ts){',part('streets416.js')+'\nfunction frame(ts){')
edit(3147,'g.parole.free=true;', 'g.parole.free=true;g.clock416=screenings[0][2];g.responses416=new Map();')
edit(957,'const now=()=>G?(G.day-1)*24+G.h:0;', 'const now=()=>G?G.clock416??((G.day-1)*24+G.h):0;')
edit(1293,'const callTime=seconds=>seconds*(', 'const callTime=seconds=>seconds*(watching?1/95:')
edit(3147,'trafficTick(step);rideTick(step);walkerTick(step);roadsideTick(step);residentMotion(step)', 'streetFilm416(step)')
edit(3147,'const live=streetStops.find(s=>!s.mine', 'const live=activeUnit416()||streetStops.find(s=>!s.mine')
edit(3147,'const v=reel.follow,stop=v&&streetStops.find', 'const v=reel.follow,stop=v&&(v.detail416||v.booking||streetStops.find')
edit(3147,"s.unit===v&&s.phase!=='leave');", "s.unit===v&&s.phase!=='leave'));")
edit(3147,'stop?.driver.a??v.a', 'stop?.driver?.a??v.a')
edit(3147,'b=stop?.driver||v;', 'b=stop?.driver||v.detail416?.car||v;')
edit(3147,'const focus=stop?{x:mix(v.x,b.x,.68),z:mix(v.z,b.z,.68)}:v;', '''const lookAt=b===v?0:stop?.68:cl((20-dist(b,v))/21,0,.55);
  const focus={x:mix(v.x,b.x,lookAt),z:mix(v.z,b.z,lookAt)};''')
edit(3147,'g.fillStyle=sun;g.fillRect(0,0,W,H);g.globalAlpha=1\n }','g.fillStyle=sun;g.fillRect(0,0,W,H);g.globalAlpha=1\n }\n if(opt.bubbles&&!sport196(reel.shot))voice416(g);')
# Keep the responders inside their own city. All collision records, callers,
# ambulances, police units, transport and court dates use the existing ledgers.
edit(2899,'if(callerBusy(c)){c.braking=true;', 'if(watching&&c.hold416){c.s=0;c.braking=true;c.plan=null;continue}\n  if(callerBusy(c)){c.braking=true;')
edit(2899,'  const gap=crossingGap(c);','  const gap=watching?yield416(c):crossingGap(c);')
edit(2423,'const level=fatal?3:left||a.unit||v>18?2:1;', '''if(watching&&a!==p&&G.responses416)return report416(c,a,damage,serious,fatal,v,witnesses,left);
 const level=fatal?3:left||a.unit||v>18?2:1;''')
edit(2423,'  impactPerson(a,c,speed);','''  impactPerson(a,c,speed);
  if(watching&&c.hold416&&c.hold416.hurt===a){deflect416(c.hold416,r,f,sign);return true}''')
edit(2863,'contactPeople(c,agents,c.s);if(c===car()', 'if(contactPeople(c,agents,c.s))break;if(c===car()')
edit(2924,'if(callerBusy(a)||speakingWith(a)||incoming?.a===a||isSceneActor(a)||a.gone)', 'if(watching&&a.stay416>worldTime||callerBusy(a)||speakingWith(a)||incoming?.a===a||isSceneActor(a)||a.gone)')
edit(2776,'if(!watching&&runs201.size)rescueMesh201();','if(runs201.size)rescueMesh201();')
edit(2795,'drawStopOfficers();drawRadio384();', 'drawStopOfficers();drawRadio384();if(watching)drawScene416();')
edit(2930,'if(check)check.o=o;else if(c.reviewId', 'if(check)check.o=o;else if(c.detail416)c.detail416.officer=o;else if(c.reviewId')
edit(2412,'const o=G.officers?.find(o=>o.unit===c.id)||streetStops.find', 'const o=c.detail416?.officer||G.officers?.find(o=>o.unit===c.id)||streetStops.find')
edit(1293,'if(!e.player){if(e.citation&&e.actorKey)', 'if(watching&&G.responses416?.has(e.id)){e.status=\'Dispatch received · waiting for patrol\';return}\n if(!e.player){if(e.citation&&e.actorKey)')
edit(2432,'function caseResult(e,caught){','function caseResult(e,caught,contact416=null){')
edit(2432,'car=e===scene?.event?localUnit:null;\n  if(!car||!responseWalker||responseWalker.down||!site||dist(responseWalker,site)>3.5)', '''car=contact416?.unit||(e===scene?.event?localUnit:null),officer=contact416?.officer||responseWalker;
  if(!car||!officer||officer.down||!site||dist(officer,contact416?.driver||site)>3.5)''')