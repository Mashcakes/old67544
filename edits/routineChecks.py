"""Touch & keyboard paths through seated actions, clothing copies and a bathroom."""
from filmChecks import city,pl,browser,errors
import sys
init="""G.flags.traffic=G.flags.biology=G.flags.motives=G.flags.socialEvents=G.flags.autonomy=G.flags.streetLife=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();
window.find245=k=>G.room.fs.findIndex(t=>t.k===k);
window.run245=(u=1)=>{let q=p.q[0],n=0;while(q&&q===p.q[0]&&q.elapsed/q.total<u&&n++<850)simulate(.045);updateHUD();drawWorld();return [p.q[0]?.kind,n<850,gl.getError()]};
window.record245=()=>[worn96(p),p.f.look,!!piece97(p,78),p.bio.wet,+G.cash,gl.getError()];
window.fits245=()=>{let t=$('panel'),v=t.querySelector('.content')||t;return [t.scrollWidth-t.clientWidth,v.scrollWidth-v.clientWidth,gl.getError()]};"""
def seated():
 a,q=city((393,830),True);a.set_default_timeout(4300)
 try:
  tap=lambda label:a.get_by_role('button',name=label,exact=True).first.tap()
  q(init+'''window.seatTest=()=>{let q=p.q[0];return [p.q.length,!!seat244(),!!q?.seat244,q?.station===closestFixture(['sofa']),p.x,p.z,gl.getError()]};show('object',{i:find245('sofa')})''');tap('Sit')
  one=q('''frame54(79);seatTest()''');assert one[:4]==[1,True,False,True] and not one[-1],one
  for w,h in [(320,703),(702,344),(398,860)]:
   a.set_viewport_size(dict(width=w,height=h));a.wait_for_timeout(183)
   layout=q('''let el=$('queue');[...el.children].every(n=>{let r=n.getBoundingClientRect();return r.width>16&&r.x>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})''');assert layout,w
  tap('Seat options');tap('Sandwich × 2');assert q('[G.inv.snack,seatTest()]')==[1,one];tap('Stay seated')
  xy=q('''drawWorld();let f=closestFixture(['tv']),q=fixturePoint(f,0,.02),v=project(q.x,1.13,q.z);[v.x,v.y]''');a.touchscreen.tap(*xy)
  assert q('current()?.id')=='screen82';tap('Play');state=q('''frame54(22);let m=stream191(),s=seatTest();let t=now();steer191(m,.36);let a=now();steer191(m,.56);let b=now();[s,m?.device,m?.set244===G.room.fs[14],a>=t,b===a]''');assert state==[[1,False,True,*one[3:]],'tv',True,True,True],state
  x=q("frame54(13);handleKey('x');let s=seatTest();closeAll();let a=saveGame(AUTO,true);loadGame(AUTO);rate=0;[s,a,seatTest(),viewer189().progress.b0_1_0]");assert x[:3]==[one,True,one] and x[3]>.56,x
  q('frame54(3)');tap('TV remote');x=q("startLive100({index:14,channel:0});frame54(12);let v=seatTest();handleKey('x');closeAll();[v,seatTest()]");assert x==[[1,False,True,*one[3:]],one],x
  for act in ('book','breathe','journal','nap'):
   x=q("startSeat198(p.q[0].station,'"+act+"');let z=seatTest();run245();[z,seatTest()]");assert x==[[1,False,True,*one[3:]],one],x
  x=q("G.room.fs[14].r=2;let b=screens244().length;G.room.fs[14].r=0;handleKey('e');[b,p.q.length]");assert x==[0,0],x
  print('PASS · touch TV, seek, stop, seat reload, food, live, book, rest and wrong-facing screen',flush=True)
 finally:a.close()

def clothing():
 a,q=city((393,821),True);a.set_default_timeout(4200);panel=a.locator('#panel')
 try:
  tap=lambda label:panel.get_by_role('button',name=label,exact=True).first.tap()
  q(init+'''for(let t of rack96().look)linen79(p).pieces[t.id]={use:28,odor183:64};p.bio.wet=37;show('object',{i:find245('mirror')});''');tap('Change clothes')
  assert 'No clean' in panel.inner_text();old=q('record245()');assert q('fits245()')==[0,0,0]
  if '--shots' in sys.argv:a.wait_for_timeout(181);a.screenshot(path='.tmp/layersAfter245.jpg',quality=89)
  tap('Wear Cotton robe & lounge set');assert q('''run245(.5);cancel159(0);show('linen79');record245()''')==old
  tap('Change clothes');tap('Wear Cotton robe & lounge set');r=q('''run245();const s=record245(),k=saveGame(AUTO,true);loadGame(AUTO);rate=0;show('layers245');[s,k,record245(),rack96().look.length,washPiece79(p,0).track183]''');assert r==[[78,78,True,0,old[4],0],True,[78,78,True,0,old[4],0],3,'rack'],r
  assert panel.get_by_role('button',name='Rewear Palmera varsity jacket').is_disabled()
  tap('Rewear Pocket tee & straight jeans');r=q('''run245();show('object',{i:find245('shower')});[record245(),p.freshLookUntil,linen79(p).pieces[1].use]''');assert r[0][:2]==[1,1] and not r[1] and r[2]==28,r
  tap('Lay out clothes for afterward');tap('Lay out Cotton robe & lounge set');r=q('''run245(.63);let o=record245();run245();let n=record245();show('object',{i:find245('toilet')});[o,n,rack96().look.length]''');assert r[0][:2]==[1,1] and r[1][:2]==[78,78] and r[2]==3,r
  tap('Use only · wash hands separately');assert q('run245()')==[None,True,0]
  x=q('''paintItem96(p.f,'look',piece97(p,1));p.f.bathroom='sit';const f=JSON.stringify(p.f);queueFurn(find245('toilet'));run245(.51);let s={...p.f},t=p.q[0];dress123(p,s,routinePoseAt(p,t),t);let r=run245();let w=run245();[s.cuff245?.k,r,w,f===JSON.stringify(p.f),gl.getError()]''');assert x==[1,['sink',True,0],[None,True,0],True,0],x
  print('PASS · no clean pair, interrupted change, drying rack, one robe, rewear, shower, manual and automatic handwashing',flush=True)
 finally:a.close()
if __name__=='__main__':
 try:
  if 'clothes' not in sys.argv:seated()
  if 'seat' not in sys.argv:clothing()
  assert not errors,errors
 finally:browser.close();pl.stop()