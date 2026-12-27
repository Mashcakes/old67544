"""Real click/tap, then single-step the same city. Run after assembly."""
from cityChecks349 import open_city, browser, pl, errors
import sys

BOOT = '''opt.captureLook=false;
window.scene515=(x=.6,z=1.1,mode=0,armed=true)=>{
 const rr=rng(771);Math.random=()=>rr(0,1);
 startWorld(newState(profile({name:'Lane',age:26}),'free',{...opt.flags,traffic:false,autonomy:false,approaches:false,weather:false,streetLife:false,rent:false,biology:false,motives:false},false,771));
 rate=0;G.h=13;G.weather='Clear';delete G.front72;trafficTick(.05);walkers=[];G.cars=[];near136.length=0;
 visitAt(L.library);closeAll();Object.assign(p,lanePoint(roadLeg(-6,2,1),40),{a:0,armed});
 // The visitor has a reason to stay here. An unassigned fixture gets sent
 // back to the next scheduled destination during the first city minute.
 const a=G.people.nia;Object.assign(a,localPoint(p,x,z),{hp:100,lot:'',ride:0,seated:false,down:false,ward:0,gone:false,where:'library',visit:now()+1,q:[],pause:worldTime+20,a:PI});
 camYaw=0;camMode=mode;camPitch=.204;camZoom=1;worldTime+=1;shoulderBlend=1;
 window.startP515=coords(p);window.startA515=coords(a);return frame54(0)
};
window.lock515=()=>{
 const a=G.people.nia;frame54(0);reticle48();const v=project(a.x,a.f.height*1.32,a.z);
 return [focusInView(2.4)?.a===a,$('crosshair').classList.contains('focused'),!!v&&nearestAhead(2.4,v)?.a===a,Math.round(v?.x||0),Math.round(v?.y||0),gl.getError()]
};
window.read515=()=>[G.people.nia.hp,G.local.log.length,!!strike515,strike515?.done??false,movePose(),socialPose(G.people.nia),gl.getError()];scene515()'''

def checks(touch):
 pg,q=open_city(touch)
 try:
  pg.set_viewport_size({'width':390,'height':844} if touch else {'width':1280,'height':768});pg.wait_for_timeout(135)
  if not touch:pg.mouse.move(640,384)
  assert q(BOOT)==0
  for x in [-.6,.6]:
   assert not q(f'scene515({x},1.1,0,false)');pg.keyboard.press('h');pg.wait_for_timeout(195)
   r=q('lock515()');assert r[:3]==[True]*3 and not r[-1],r
   if touch:pg.touchscreen.tap(r[3],r[4])
   else:pg.mouse.click(640,384)
   early=q('''const b=read515();frame54(3);[b,read515()]''');assert early==[[100,0,True,False,'strike515','',0]]*2,early
   hit=q('frame54(1);read515()');assert hit==[88,1,True,True,'strike515','recoil515',0],hit
   if '--shots' in sys.argv:pg.wait_for_timeout(195);pg.screenshot(path=f'.tmp/hit515-{touch}-{x}.png')
   after=q('''arcadeAction();const a=G.people.nia,r=recordOf(a),e=G.local.log.at(-1);
    frame54(9);let u=[!strike515,movePose()==='guard515',dist(startP515,p)<.216,dist(startA515,a)>.12,dist(startA515,a)<.19,
    a.hp===88,r.well===88,r.careDue>now(),a.bio.injury>0,relation(a.id).tension>0,e.kind==='Assault',e.pending,!e.reported,e.statements.some(s=>s.id===a.id&&s.call),!G.heat];
    frame54(134);u.concat(e.reported,!!G.heat,G.local.log.filter(e=>e.kind==='Assault').length===1,!gl.getError())''');assert all(after),after
  for case in ['behind','wide','far','retreat','cross','holster','yield','door','car','fainted','other']:
   v=q('''let kind='''+repr(case)+''';scene515(kind==='wide'?1.7:0,kind==='behind'?-1.1:kind==='far'?2.32:1.1);
    let a=G.people.nia;if(kind==='door'){
     if(enter349('library')!=='library')throw Error('Library unavailable');
     const f=roomFurniture().find(f=>f.k==='wall'),s=furnPos(f);
     Object.assign(p,{x:s.x+.87,z:s.z,a:-PI/4,armed:true});
     Object.assign(a,{lot:p.lot,x:s.x,z:s.z-.87,visit:now()+1});camMode=2;camYaw=p.a;frame54(0);
     if(indoorBlocked(p.x,p.z,.32)||indoorBlocked(a.x,a.z,.32)||!candidate515(a,'person')||lane515(a,a,false)||dist(p,a)>p.f.height*.905+.258*a.f.height+.215)throw Error('Need two clear stands on either side of a wall corner, in reach')
    }
    let seen=focusInView(2.4)?.a===a;arcadeAction();frame54(2);
    if(kind==='holster')toggleHolster();if(kind==='yield')G.surrender=true;
    if(kind==='retreat')a.z-=.86;if(kind==='cross')a.x+=.91;if(kind==='other'){let r=G.people.kai;if(r)Object.assign(r,coords(a),{lot:'',visit:now()+1});a.lot='home'}
    if(kind==='car'){const b=makeCar(nextCarId(),24,p.x,p.z-.52,PI/2,'#443722',true);G.cars.push(b)}
    if(kind==='fainted')a.down=true;
    frame54(12);[kind,seen,a.hp,!!strike515,G.local.log.some(e=>e.kind==='Assault'),gl.getError()]''');assert v==[case,case not in ['behind','wide','far','door'],100,False,False,0],v
  view=q('''[1,2].map(cam=>{scene515(0,1.1,cam);let before=lock515();arcadeAction();frame54(5);return [before[0],before[1],G.people.nia.hp,gl.getError()]})''');assert view==[[True,True,88,0]]*2,view
  police=q('''scene515();let u=makeCar(nextCarId(),8,p.x,p.z+5,0,'#283d62');Object.assign(u,{stand:true,patrol:true});G.cars.push(u);driverOf(u);
   let a=G.people.nia;arcadeAction();frame54(3);let b=[a.hp,G.heat];frame54(1);let e=G.local.log.find(r=>r.kind==='Assault');
   [b,a.hp,!!e?.statements.some(s=>s.unit&&s.filed),e?.reported,police.includes(u),gl.getError()]''');assert police==[[100,0],88,True,True,True,0],police
  assert q('''scene515();arcadeAction();frame54(2);[reload54(),!!strike515,frame54(8),G.people.nia.hp,G.local.log.length]''')==[0,False,0,100,0]
  print('PASS ·', 'tap' if touch else 'mouse', '· both sides, wind-up, single contact, separation, injury, caller, patrol, 11 non-contacts, 1P, top, reload',flush=True)
 finally:pg.close()

if __name__=='__main__':
 try:
  for touch in (False,True):checks(touch)
  assert not errors,errors
 finally:browser.close();pl.stop()
