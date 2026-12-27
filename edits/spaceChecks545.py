"""Check fixtures from the entry, then use the same fixtures in live play."""
from cityChecks349 import open_city,pl,browser,errors
import sys

SURVEY='''window.survey545=()=>{
 const spots=[...new Set(Object.values(L).filter(l=>l.entry&&roomFurniture(l.id).length))],bad=[];
 let targets=0,n=0,tables=0;
 for(let l of spots){
  let fs=roomFurniture(l.id),actor={lot:l.id,...door},path=pathProblems(fs);
  if(path.cut||path.bad.length)bad.push([l.id,'blocked']);
  for(const [i,f] of fs.entries()){
   if(!canPlace(fs,f,i))bad.push([l.id,'overlap',f.k]);
   if((['county','station'].includes(l.id)&&f.i>=7)||structure257(f))continue;
   n++;if(!roomPath(actor,f))bad.push([l.id,'unreachable',f.k]);
   if(!wet329(f)&&!controls380(f)&&!service545(f)&&!f.wait380)continue;
   targets++;
   if(!face329(fs,f))bad.push([l.id,'backward',f.k,f.i,f.j]);
   if(f.k==='table'&&!f.prop){tables++;if(['residence','loft'].includes(l.template))for(const x of [-.65,.65]){
    const u=fixturePoint(f,x,TILE);if(indoorBlocked(u.x,u.z,.28,l.id))bad.push([l.id,'chair',f.i,f.j])
   }}
   if(!routeStep(actor,{kind:f.k,station:f}))bad.push([l.id,'no interaction',f.k])
  }
 }return [spots.length,n,targets,tables,bad.length,bad.slice(0,12),frame54(0)]
};0'''

def run():
 pg,q=open_city()
 try:
  q(SURVEY);r=q('survey545()');print('Survey',r);assert r[0]>1040 and r[2]>3500 and not r[-1] and not r[4],r
  m=q('''G.flags.motives=G.flags.autonomy=G.flags.biology=G.flags.rent=false;
  window.pose545=(lot,k,n=0)=>{p.q=[];enter349(lot);const fs=roomFurniture(),f=fs.filter(v=>v.k===k&&!v.prop)[n];if(!f)return [p.lot,lot,k,'missing'];
   Object.assign(p,door);perform(k,'Exercise',.42,0,()=>{},f);let step=p.q[0],t=0,hit=0;
   while(p.q[0]&&step.elapsed<1.4&&t++<260){simulate(.05);if(indoorBlocked(p.x,p.z,.286,p.lot))hit++}
   camMode=0;camPitch=.34;camZoom=1;$('banner').style.opacity=0;
   const pose=step?.elapsed&&routinePoseAt(p,step);
   return [p.lot,k,!!p.q.length,hit,t,pose?.kind,Math.round(100*dist(furnPos(f),p)),pose&&dist(furnPos(f),pose),frame54(0)]};pose545('gym','weights',2)''');print('Use',m);assert m[2] and not m[3] and m[7]<1.1 and not m[-1],m
  if '--shots' in sys.argv:pg.screenshot(path='.tmp/qa45/gym.png')
  m=q("pose545('fieldhouse','bike')");print('Use',m);assert m[2] and not m[3] and m[7]<.4 and not m[-1],m
  if '--shots' in sys.argv:pg.screenshot(path='.tmp/qa45/bike.png')
  n=q('''p.q=[];enter349('home');let start=roomFurniture().map(v=>[v.k,v.i,v.j,v.r]);show('debug',{tab:'access545',menu371:false});[fit349(),$('panel').querySelectorAll('.plan545 button').length,$('panel').querySelectorAll('.issue545').length,JSON.stringify(start)===JSON.stringify(roomFurniture().map(v=>[v.k,v.i,v.j,v.r]))]''');print('Inspector',n);assert n[1]>6 and n[0]==n[2]==0 and n[3],n
  pg.locator('#panel .plan545 button').first.click()
  if '--shots' in sys.argv:pg.screenshot(path='.tmp/qa45/interior.png')
  pg.get_by_role('button',name='View object',exact=True).click();assert q("current().id==='object'&&gl.getError()===0")
  exits=q('''const trial=(seed,dt)=>{
   const r=rng(seed);Math.random=()=>r(0,1);startWorld(newState(profile({name:'Casey',age:29}),'free',{...opt.flags,traffic:false,streetLife:false,motives:false,biology:false},false,seed));rate=0;closeAll();
   G.h=11.2;visitAt(L.college);enterLot('college');closeAll();
   const group=people().filter(v=>v!==p&&v.lot===p.lot),done=new Set();let n=0,min=100;
   while(n++<24/dt&&done.size!==group.length){simulate(dt);for(let a of group){
    if(!a.lot)done.add(a);else if(n*dt>4.7)for(let b of [p,...group])if(a!==b&&b.lot===a.lot)min=Math.min(min,dist(a,b))
   }}return [seed,dt,+min.toFixed(4),group.length,done.size,+dist(p,door).toFixed(2)]
  };[.033,.05,.08].flatMap(dt=>[55,56,1236].map(s=>trial(s,dt)))''');print('Exit queue',exits);assert all(e[2]>=.6319 and e[3]==e[4]==6 and e[5]==0 for e in exits)
  print('PASS · generated interiors, entry routes, exercise, personal rooms and object actions')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
