"""Run on the assembled game. Physical contact, not a status menu or edited save."""
from statementChecks521 import UNIT, BOOT, open_city, pl, browser, errors
import sys

SETUP='''window.start531=(style='shove',range=-11,friend=false,room='',z=1.1)=>{
 scene515(.2,z,0,false);G.flags.streetLife=true;const a=G.people.nia,b=G.people.kai;
 if(room){enter349(room,9);closeAll();Object.assign(p,cellCenter(5,6),{a:0});Object.assign(a,localPoint(p,0,1.07),{lot:room})}
 if(range)unit521({x:p.x,z:p.z+range},range>0?0:PI);
 if(friend){Object.assign(b,localPoint(p,-1.75,1.14),{lot:room,down:false,where:'library',visit:now()+1,pause:worldTime+20,a:PI});Object.assign(relation(b.id),{trust:45,met:true,tension:0})}
 Object.assign(relation(a.id),{trust:44,met:true,tension:0});
 scene={actor:a,age:0,area:district(p.x,p.z),started:now(),stage:'approach',event:null,style,kind:personalTypes[style][0],target:p.id,goal:coords(p),indoor:room,loss:12};
 let n=0;while(!deciding()&&scene&&n++<200)simulate(.05);
 updateHUD();return [deciding(),prompts().some(t=>t[1]==='Defend yourself'),frame54(0)]
};window.wait531test=(dt=.05)=>{
 let n=0,ordered=0,danger=0;while(n++<49/dt&&!interview531&&scene){simulate(dt);ordered+=Number(!!heard523()||!!G.officerOrdered);danger+=G.heat;if(n>9&&p.armed)toggleHolster()}
 updateHUD();return [!!interview531,ordered,danger,gl.getError()]
};window.check531=()=>{const e=G.local.log[0],a=G.people.nia,r=relation(a.id),f=relation('kai');return [G.heat,G.local.bolos.length,G.local.log.length,G.stat.crimes,G.stat.arrests,G.fines.length,G.civic.cases.filter(d=>d.event===e.id&&d.key==='rnia').length,e.target,e.actorKey,e.victimKey,!!e.defended530,!!e.statement531,e.statements.filter(w=>w.id===p.id&&w.filed).length,r.trust,r.tension,!!r.saw,!!f.saw,!!f.reported,socialStatus(a,r),gl.getError()]};0'''

def run(touch):
 pg,q=open_city(touch)
 pg.set_default_timeout(5000)
 try:
  q(BOOT);q(UNIT);q(SETUP)
  def choose(k):
   if touch:pg.locator('#incoming button[data-key="'+k+'"]').tap()
   else:pg.keyboard.press(k)
  def shot(tag):
   if '--shots' in sys.argv:pg.screenshot(path=f'.tmp/qa43/{tag}-{touch}.png')
  expected=[0,0,1,0,0,0,1,'me','rnia','rme',True,True,1,44,0,False,False,False,'Keeping apart for safety',0]
  assert q('start531("shove",-11,true)')==[True,True,0]
  shot('decision');choose('e');assert q('''frame54(3);[movePose(),!!G.local.log[0].defended530]''')==['strike515',False]
  assert q('wait531test()')==[True,0,0,0];assert not q('frame54(0)');shot('interview');choose('e')
  state=q('''let a=check531(),e=G.local.log[0];priorIncident(e);[a,check531(),reload54(),check531(),personalReports().includes('Statement filed'),frame54(1)]''');assert state==[expected,expected,0,expected,True,0],state
  q('start531("grab",9)');choose('e');assert q('wait531test()')==[True,0,0,0];choose('8')
  answer=q('''let a=check531();for(let i=0;i<140;i++)simulate(.05);const e=G.local.log[0];let b=later531(e);priorIncident(e);[a[11],a[12],b,check531(),!!interview531,frame54(0)]''');assert answer==[False,0,True,expected,False,0],answer
  print('PASS ·', 'touch' if touch else 'keyboard','two incidents · no player search, statement now & later, refile guard, friend and reload')
  if touch:return
  tests=q('''[-22,-11,8,15].flatMap(d=>[.01667,.05,.08].map(dt=>{start531('shove',d,false,'',1.7);handleKey('e');let wait=wait531test(dt);handleKey('e');return [d,dt,wait,check531()]}))''');bad=[v for v in tests if v[2]!=[True,0,0,0] or v[3]!=expected];assert not bad,bad[:2]
  for k in ('grab','shove','cargo'):
   a=q('''start531("'''+k+'''");respondTarget('leave');toggleHolster();frame54(0);arcadeAction();let b=wait531test();handleKey('e');[b,G.people.nia.hp,check531()]''');assert a==[[True,0,0,0],88,expected],a
  control=q('''['other','cancel','retreat','crowd','clear','repeat','quiet','late'].map(kind=>{
   start531(kind==='other'?'scam':'shove',kind==='quiet'?0:-11);let a=G.people.nia,b=G.people.kai;const can=!!ready530(scene);
   if(kind==='other'||kind==='late'){respondTarget('leave');if(kind==='late')scene.contact530=false;toggleHolster();frame54(0);arcadeAction()}
   else {handleKey('e');simulate(.05);if(kind==='cancel')toggleHolster();if(kind==='retreat')p.z+=1;if(kind==='crowd')Object.assign(b,localPoint(p,0,.55),{lot:'',visit:now()+1,pause:worldTime+6});}
   for(let i=0;i<11;i++)simulate(.05);
   if(kind==='repeat'){
    // Allow the existing .62 s recovery before a distinct new input.
    for(let n=0;n<4;n++)simulate(.05);
    toggleHolster();camYaw=angle(p,a);frame54(0);arcadeAction();
    for(let n=0;n<7;n++)simulate(.05)
   }
   const e=G.local.log[0];return [kind,can,!!e?.defended530,!!e?.reported,G.local.log.some(v=>v.player===p.id&&v.kind==='Assault'),G.heat,a.hp,gl.getError()]
  })''');print('Contacts',control)
  for k,can,guard,report,charge,heat,hp,gl in control:
   assert can==(k!='other') and not gl and report==(k!='quiet'),k
   assert guard==(k in ('clear','quiet','repeat')) and charge==(k in ('other','late','repeat')) and bool(heat)==charge and hp==(88 if charge else 100),k
  print('PASS · 12 range/timestep runs, unarmed inputs, interruptions, no witness, no blanket immunity')
 finally:pg.close()

if __name__=='__main__':
 try:
  for touch in (True,False):run(touch)
  assert not errors,errors
 finally:browser.close();pl.stop()
