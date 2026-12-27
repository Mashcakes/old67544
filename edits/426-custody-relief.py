# Relief after the officer has stepped out, or while delivering someone to
# Central. These are title-town objects; never serialize scene references.
before(3147,part('relief426.js'))
edit(3147,"e.review='';e.outcome=0;", "e.review='';e.outcome=0;e.road426=true;")
edit(3147,"if(s.unit||!s.e.reported||s.e.resolved||s.delay425>worldTime)", "if(s.unit||!s.e.reported||s.e.resolved&&!s.transfer426||s.delay425>worldTime)")
edit(3147,"const rank=(s.fatal?3:s.serious?2:0)", "const rank=(s.driver||s.transfer426?3:s.fatal?3:s.serious?2:0)")
edit(3147,"const direct=availableBeat425(v.radio),s=v.s;", "const s=v.s,direct=!s.transfer426&&availableBeat425(v.radio);")
edit(3147,"patrol384(s.e,v)", "patrol384(s.transfer426?s.car:s.e,v)")
edit(3147," if(u&&!o&&lost425(s)){standDown425(s);return}", """ if(u&&lost425(s)){disengage426(s,dt);return}
 if(s.guard426)cover426(s,dt);
 if(s.transfer426){relay426(s,dt);return}""")
edit(3147,"if(s.age>Math.max(125,s.deadline||0)||c.removed||u&&(u.removed||u.hp<=0)||o?.down)", "if(!s.driver&&s.age>Math.max(125,s.deadline||0)||c.removed||o?.down)")
edit(3147,"  if(!escort423(s,dt))return;", "  if(s.guard426&&!accept426(s,dt))return;\n  if(!escort423(s,dt))return;")
edit(3147,"e.status='Under arrest · walk to patrol car';", "e.status=s.transfer426?'Escorting to replacement car':'Under arrest · walk to patrol car';")
edit(3147,'Math.min(1,dt*6);a.motion=sin(k*PI)*.42;', 'Math.min(1,abs(dt)*6);a.motion=sin(k*PI)*.42;')
edit(3147," const {car:c,unit:u,e}=s;\n if(reason", " const {car:c,unit:u,e}=s;\n if(s.guard426)release426(s);\n if(reason")
edit(3147,'  c.door=swing71(t);c.vacant=s.exited>.13;', '  c.door=swing71(t);if(!s.transfer426)c.vacant=s.exited>.13;')
edit(3147,'const start=localPoint(c,c.doorSide*.48,.36);','const start=localPoint(c,c.doorSide*.48,s.transfer426?-.51:.36);')
edit(3147,'  const o=s.officer,d=s.driver;\n  if(o&&visible', '''  const o=s.officer,d=s.driver,guard=s.guard426?.o;
  if(guard&&visible(guard,2))humanoid(guard.f,guard.x,guard.z,guard.a,guard.ph,guard.motion,0,1,guard.react||'');
  if(o&&visible''')
edit(2412,'const o=c.detail416?.officer||G.officers?.find', 'const o=c.officer426||c.detail416?.officer||G.officers?.find')
edit(2432,' if(!e||e.resolved||e.player)return;e.outcome=0;', ''' if(!e||e.resolved||e.player)return;
 if(watching&&e.road426&&!contact426(e,contact416))return;
 e.outcome=0;''')
edit(2423,'  if(t.approach384&&embark384(t,a,dt))continue;', '''  if(watching&&(t.transfer426||disabled425(c))){hold426(t);continue}
  if(t.approach384&&embark384(t,a,dt))continue;''')
# A camera cut is not a reason for a traffic stop to end early.
edit(2423,'||!s.mine&&dist(p,c)>164){','||!watching&&!s.mine&&dist(p,c)>164){')