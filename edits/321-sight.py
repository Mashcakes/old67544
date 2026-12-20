# Perception at the physical observer, never through the floor of the beltway.
before(1293,part('vision321.js'))
edit(1293,'if(!lot)return clearLine(a,q,.12);',"if(!lot)return (a.unit||a.type===8)?eyes321(a,q,range):samePlane321(a,q)&&clearLine(a,q,.12);")
edit(1293,'l.trail={...coords(point),lot,person:b.person', 'l.trail={...coords(point),lot,deck88:body321(point).deck88||0,person:b.person')
edit(1293,'lot:safePlace(t.lot),when:time-num(t.lost)', 'lot:safePlace(t.lot),deck88:int(t.deck88,0,0,belt88.length-1),when:time-num(t.lost)')
edit(1293,"if(opt.officialOnly&&!off||!aware(a,q,lot,direct?10:off?30:lot?13:17+level*2))return;", """if(opt.officialOnly&&!off)return;
  const subject=!lot&&carRef&&dist(q,carRef)<4.4?carRef:q;
  if(!aware(a,subject,lot,direct?10:off?zone297(subject)?36:30:lot?13:17+level*2))return;""")
edit(2412,"function patrolObserver(target){return G.cars.find(c=>onBeat(c)&&c!==target&&aware(c,target,'',zone297(target)?36:27))}","""function patrolObserver(target,reason=''){
 const radius=zone297(target)?36:27;let closest,r=radius+.001;
 for(const c of G.cars){
  if(!onBeat(c)||c===target||abs(c.x-target.x)>r||abs(c.z-target.z)>r)continue;
  const d=dist(c,target);if(d>=r||!eyes321(c,target,radius,reason))continue;
  closest=c;r=d
 }
 return closest
}""")
edit(2423,'const red=!sand&&crossedSignal(c)', 'const red=!sand&&!c.deck88&&crossedSignal(c)')
edit(2105,"if(!crossers.size)return '';", "if(c.deck88||!crossers.size)return '';")
edit(2423,' c.fast=cl((c.fast||0)', ' if(!fast)trackLog321.delete(c);\n c.fast=cl((c.fast||0)')
edit(2423," const unit=patrolObserver(c);if(!unit||unit===c)return;\n speedNotice(c,unit,red?stopAt(street(c.x),street(c.z))?'Stop sign':'Red light':wrong?'Wrong way':other||'Excess speed')", """ const reason=red?stopAt(street(c.x),street(c.z))?'Stop sign':'Red light':wrong?'Wrong way':other||'Excess speed';
 const unit=patrolObserver(c,reason);
 if(!track321(c,unit,reason,dt))return;
 speedNotice(c,unit,reason)""")
edit(2423,'const notes=observeCrime(c,1,{npc:mine?null:c,vehicle:c,officialOnly:true})',"if(!eyes321(unit,c,zone297(c)?36:27,reason))return;\n const notes=observeCrime(c,1,{npc:mine?null:c,vehicle:c,officialOnly:true})")
edit(2423,"if(u.removed||c.removed||u.hp<=0||s.mine&&", """if(u.deck88&&!c.deck88&&s.phase==='signal'&&carLevel88(u)<1.15&&dist(u,c)<18&&abs(ad(u.a,c.a))<.65)delete u.deck88;
  if(!samePlane321(u,c)||u.removed||c.removed||u.hp<=0||s.mine&&""")
edit(2423," if(s.phase==='signal'&&!s.assist)return false;", " if(!samePlane321(c,s.unit)||c.deck88||s.phase==='signal'&&!s.assist)return false;")
edit(2423,"if(s.phase==='signal'){\n   if(!s.mine)steerAside(s,dt);", """if(s.phase==='signal'){
   if(c.deck88){s.delay=0;s.quiet=0;s.assist=false;c.indicating=false;followDriver(s,dt);continue}
   if(!s.mine)steerAside(s,dt);""")
edit(2423,"if(s.phase==='signal'&&!s.assist)return [['e','Assisted pull-over'", "if(s.phase==='signal'&&s.driver.deck88)return [['e','Stop details',()=>toast('Continue to the next exit. Stop at a safe curb.')]];\n if(s.phase==='signal'&&!s.assist)return [['e','Assisted pull-over'")
edit(2930,"if(swimming()){o.motion=0;return false}let vehicleNow", "if(swimming()||!o.lot&&!samePlane321(o,p)){o.order=0;o.motion=0;return false}let vehicleNow")
edit(2930,"if(o.lot===p.lot&&!o.down)policeNear", "if(o.lot===p.lot&&!o.down&&(o.lot||samePlane321(o,p)))policeNear")
edit(2930,"unitTick(c,dt,target);policeNear=", "unitTick(c,dt,target);if(!p.lot&&!samePlane321(c,p))continue;policeNear=")
edit(2412,"if(seen){Object.assign(t,coords(outside()),{lot:p.lot,when:now(),lost:0})}","if(seen){Object.assign(t,coords(outside()),{lot:p.lot,deck88:car()?.deck88||0,when:now(),lost:0})}")
edit(2930,"if(c.duty==='deployed')return;", "if(c.duty==='deployed')return;\n if(target.deck88&&!c.deck88&&belt88[target.deck88])target=exit321(target);")
edit(1549,'Patrol cars can respond directly', 'Patrols need a clear view on the same road level. Speed readings take longer in rain or haze. If signaled on a raised highway, continue to the exit before pulling over. Patrol cars can respond directly')
