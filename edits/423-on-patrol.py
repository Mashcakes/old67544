# A broadcast cut is not a cut in a witness call, an ambulance run, or
# custody. Keep the independent title-town clock moving during active work.
edit(3147,'function streetFilm416(dt){',part('escort423.js')+'\nfunction streetFilm416(dt){')
edit(3147,'if(sport196(reel.shot)){worldTime+=dt;stepFeed63(dt);dt=0}else townCamera();', '''if(sport196(reel.shot)){
   if(!active423()){worldTime+=dt;stepFeed63(dt);dt=0}
  }else townCamera();''')
edit(3147,'if((reel.sync=(reel.sync||0)-step)<=0)', 'if(!sport196(reel.shot)&&(reel.sync=(reel.sync||0)-step)<=0)')
edit(3147,'w.type==null&&!w.unit&&!w.down&&!w.gone&&!w.ward&&!w.lot);', 'w.type==null&&!w.unit&&!w.down&&!w.gone&&!w.ward&&!w.lot&&![...G.responses416.values()].some(v=>v.speaker===w));')
edit(3147,'const unit=onBeat(first)?first:patrol384(e);', 'const unit=onBeat(first)&&!streetStops.some(stop=>stop.unit===first||stop.driver===first)?first:patrol384(e);')
edit(3147,'if(s.unit&&!s.unit.removed)return s.unit\n}', '''if(s.unit&&!s.unit.removed)return s.unit;
 for(const t of tripsToStation.values())if(!t.c.removed&&t.c.booking===t.d.id)return t.c
}''')
# Do not let a broken cruiser monopolize dispatch. A statement alone is
# still not a booking. A replacement must reach the scene and investigate.
edit(3147,' speaker416(s,dt);\n if(s.age>', ''' speaker416(s,dt);
 if(u&&!o&&(u.removed||u.hp<=0||u.fuel<=0)){
  delete u.detail416;if(!u.removed)departUnit(u);s.unit=null;s.next=worldTime+.48;e.status='Replacement patrol requested';return
 }
 if(s.age>''')
edit(3147,'b=stop?.driver||v.detail416?.car||v;', 'b=stop?.driver||v.detail416?.driver||v.detail416?.car||v;')
edit(3147,'s.driver={...start,a:c.a,lot:', 's.step423=start;s.driver={...localPoint(c,side*.48,.36),a:c.a,lot:')
section(3147,'  const driver=s.driver;s.exited+=dt;', '\n }\n caseResult(e,true,s);', '  if(!escort423(s,dt))return;')
edit(3147,'caseResult(e,true,s);clear416(s)', '''caseResult(e,true,s);
 const trip=u.booking&&tripsToStation.get(u.booking);
 if(s.driver&&trip&&trip.d.event===e.id)trip.boarding=0;
 if(e.citation&&e.resolved){o.receipt423=e.status;o.until423=worldTime+3.1}
 clear416(s)''')
edit(3147,"if(o&&visible(o,2))humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion,0,1,o.react||'');", "if(o&&visible(o,2))humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion,o.step423||0,1,o.react||'');")
edit(3147,"if(d&&visible(d,2))humanoid(d.f,d.x,d.z,d.a,d.ph,d.motion,0,1,s.exited<1.1?'hands':'')", "if(d&&s.exited>.13&&visible(d,2))humanoid(d.f,d.x,d.z,d.a,d.ph,d.motion,d.step423||0,1,s.exited<1.1?'hands':s.board423?'reach':'')")
edit(3147,' for(const s of G.responses416.values()){\n  const {e,officer,car:c,speaker}=s;', ''' for(const o of returning384.values())if(o.until423>worldTime)say(o,2.35,o.receipt423,'#a4d9ff');
 for(const s of G.responses416.values()){
  const {e,officer,car:c,speaker}=s;''')