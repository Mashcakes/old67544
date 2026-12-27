"""Look through the real title reel, a seat, a TV and the controllable field."""
from check import browser,pl,errors,openGame,sim
from PIL import Image
from io import BytesIO
import sys
SET='''reel.hold=true;window.tv584=0;window.visit584=0;const production=feed568,observer=camera410;
 feed568=(...args)=>{tv584++;return production(...args)};camera410=(...args)=>{visit584++;return observer(...args)};
 window.movie584=(id,t,free=false)=>{
  if(id!==reel.shot){cutScene(id);cityFilm(performance.now())}
  reel.free=free;reel.clocks[reel.game.id]=t;reel.time=t;reel.dirty=true;cityFilm(performance.now());
  return [reel.game.id,!!reel.liveLens,gl.getError(),tv584,visit584,Number.isFinite(CAM.b+CAM.a+CAM.len+CAM.focal),CAM.focal]
 };0'''
POST='''startWorld(newState(profile({name:'Rowan King',age:27,hair:4}),'free',opt.flags));
 rate=0;closeAll();G.flags.accidents=G.flags.biology=G.flags.approaches=false;
 window.compare584=id=>{
  const f=dayFixture(id),v=boxScore(f).plays[0],s=phaseAt(f,(v.snap75?v.snap75+.7:7)/seconds63(f)),b=sportFrame(s).ball;
  const a=leagueCast(f,false),seen=m=>{const before=tv584,j=visit584;matchScreen({f,slice:s,actors:a,ux:0,uz:0,...m});return [tv584-before,visit584-j,gl.getError(),...CAM.eye]};
  const screen=seen({source369:'TV'}),player=seen({playing:true,source369:'Court'}),ground=seen({source369:'Venue'});
  const stand=stand409(id),seat=seat409(stand,1),row=seen({source369:'Venue',seat409:seat});
  return [id,screen[0],player[0],ground[0],row[0],row[1],Math.hypot(row[3]-seat.x,row[4]-seat.y,row[5]-seat.z),[screen,player,ground,row].every(v=>!v[2]&&v.slice(3).every(Number.isFinite)),sportFrame(s).ball===b]
 };0'''
def test(touch):
 size=(375,812) if touch else (1180,770);pg=openGame(size,touch,True);q=lambda s:sim(pg,s)
 try:
  q(SET);w,h=(292,632) if touch else (465,304);shots=Image.new('RGB',(3*w,2*h))
  ids=['diamonds','flagField','icePark','court','pitch','stadium']
  for i,id in enumerate(ids):
   for t in [0,3.4,8.29,47.14,15.5,5.3]:
    a=q(f'movie584({i+6},{t})');assert a[:6]==[id,True,0,0,0,True] and abs(a[6]-1.74)<.0001,a
   if '--shots' in sys.argv:
    pg.wait_for_timeout(79);img=Image.open(BytesIO(pg.screenshot(type='jpeg',quality=92)));img.thumbnail((w,h));shots.paste(img,(i%3*w,i//3*h))
   assert q(f'movie584({i+6},7,true)')[:6]==[id,True,0,0,0,True]
  if '--shots' in sys.argv:shots.save(f'.tmp/qa51/reel584-{touch}.jpg',quality=92)
  print('City reel',touch,'42 checks, no broadcast or spectator cuts')
  q(POST)
  for id in ids:
   a=q(f"compare584('{id}')");assert a[1:6]==[1,0,0,0,1] and a[6]<1e-5 and all(a[7:]),a
  print('PASS ·',touch,'six venues · TV mounts, field view, seat coordinates, shared ball')
 finally:pg.close()
if __name__=='__main__':
 try:test(False);test(True);assert not errors,errors
 finally:browser.close();pl.stop()
