"""Actual cruiser, direction of travel, curb, doorway and contact. No location update through walls."""
from statementChecks521 import BOOT, UNIT, open_city, pl, browser, errors

ROOM='''window.address522=(id='diner',side=1,cell=[5,3],facing=0,kind='Assault')=>{
 scene515();const lot=enter349(id,12);if(!lot)throw Error('No site: '+id);
 const e=L[lot].entry,r=streetAccess(e),u=unit521({x:r.x+(r.vertical?3.25*side:0),z:r.z+(r.vertical?0:3.25*side)},r.vertical?side>0?0:PI:side>0?PI/2:-PI/2);
 Object.assign(p,cellCenter(...cell),{a:facing,armed:false});const event=changeHeat(2,kind,{self:true});
 return [lot,event.id,u.id,!!admit522(lot),indoorBlocked(p.x,p.z,.31,lot),dist(u,e)]
};
window.follow522=(n=950,save='',detail=false,dt=.05)=>{
 let u=police[0],h=[],stage='',s=0,walk=0,stopped=0,entered=0,fast=0,through=0,ordered=false,ids=new Set(),fix=0,saveAt=0,orig=p.lot;
 while(s++<n&&G.heat&&!inFacility()){
  const prev=coords(u),o=G.officers[0],was=o?.lot,from=o&&coords(o);
  simulate(dt);ids.add(u.id);ordered||=!!G.officerOrdered;
  fast=Math.max(fast,dist(prev,u)/dt);
  if(!stopped&&u.duty==='deployed'){stopped=roadFrame(u).offset;fix=dist(u,L[orig].entry)}
  if(o?.lot===orig){entered++;if(was===orig&&(indoorBlocked(o.x,o.z,.30,orig)||!footSegment(from,o,orig,.28)))through++}
  if(o&&!o.emerging&&o.lot===was)walk+=dist(from,o);
  let ph=[u.duty,!!plans384.get(u),o?.lot,!!freshContact(),!!G.officerOrdered].join('.');
  if(detail&&(s%75===0||ph!==stage))h.push([s,ph,dist(u,L[orig].entry).toFixed(1),o&&o.x.toFixed(2),o&&o.z.toFixed(2),o&&dist(o,p).toFixed(1),G.search.toFixed(1)]);
  stage=ph;
  if(!saveAt&&save&&G.heat&&((save==='walk'&&o&&!o.lot&&o.emerging<=0)||(save==='room'&&entered===1)||(save==='turn'&&plans384.get(u)?.at>3))){
   saveAt=s;const id=u.id;if(reload54()!==0)throw Error('reload');u=police.find(v=>v.id===id);if(!u)throw Error('lost officer')
  }
 }
 const d=courtFor(p);return [s,G.stat.arrests,G.heat,ids.size,stopped.toFixed(2),fix.toFixed(1),entered,through,ordered,+fast.toFixed(2),+walk.toFixed(1),d?.ride,saveAt,gl.getError(),h.slice(-12)]
};0'''

def address():
 pg,q=open_city()
 try:
  q(BOOT);q(UNIT);q(ROOM)
  issues=[]
  for place in ('diner','dealer','library','clinic','bank','station'):
   for side in (1,-1):
    a,b=q(f"[address522('{place}',{side}),follow522(950,'',true)]")
    print(place,side,b[:14],flush=True)
    if not (a[3] and not a[4] and b[1:4]==[1,0,1] and float(b[4])>5.6 and b[6] and not b[7] and b[8] and b[9]<9 and b[10]>12 and b[11]==a[2] and not b[13]):issues.append((place,side,b[-1]))
  assert not issues,issues[:3]
  for way in ('turn','walk','room'):
   a,b=q(f"[address522('diner'),follow522(900,'{way}',true)]")
   assert b[1:4]==[1,0,1] and not b[7] and b[11]==a[2] and b[12]>0 and not b[13],(way,a,b)
  closed=q('''address522('diner');G.h=2;L.diner.hours=[8,18];const b=admit522('diner'),home=admit522(homeId());const r=follow522();[b,home,r[1],r[2],r[6],!!G.local.bolos.length,frame54(0)]''')
  assert closed==[False,False,0,0,0,True,0],closed
  print('PASS · both sides, 6 public addresses, reload turning, walking and inside; closed business and residential restriction')
 finally:pg.close()

if __name__=='__main__':
 try:address();assert not errors,errors
 finally:browser.close();pl.stop()
