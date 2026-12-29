"""The desk grid and actual window manager, on a mouse and a touch screen."""
from cityChecks349 import open_city,pl,browser,errors
import sys

def check(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel');pg.set_default_timeout(17000)
 def press(el):el.first.tap() if touch else el.first.click()
 def hit(label):press(panel.get_by_role('button',name=label,exact=True))
 def item(k):return panel.locator('.icons83 [data-item546="'+k+'"]')
 def center(e):
  b=e.bounding_box();return [b['x']+b['width']/2,b['y']+b['height']/2]
 def drag(el,x,y):
  a,b=center(el)
  if touch:
   client=pg.context.new_cdp_session(pg)
   for t,pts in [('touchStart',[(a,b)]),('touchMove',[(a+19,b+11)]),('touchMove',[(x,y)]),('touchEnd',[])]:client.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':u,'y':v} for u,v in pts]})
   client.detach()
  else:pg.mouse.move(a,b);pg.mouse.down();pg.mouse.move(x,y,steps=6);pg.mouse.up()
 def shot(name):
  if '--shots' in sys.argv:pg.wait_for_timeout(220);pg.screenshot(path='.tmp/qa45/'+name+str(touch)+'.png')
 try:
  q('''enter349('home');let u=handUnit(true);if(!u.data.apps.includes('soundcut'))u.data.apps.push('soundcut');show('computer');window.layoutCheck=()=>{let a=$('desktop83').querySelector('.workarea83').getBoundingClientRect(),items=[...document.querySelectorAll('.icons83 button')].map(v=>v.getBoundingClientRect());return [items.length,items.filter(b=>b.left<a.left||b.right>a.right||b.top<a.top||b.bottom>a.bottom).length,items.filter(b=>items.some(c=>b!==c&&b.left<c.right&&b.right>c.left&&b.top<c.bottom&&b.bottom>c.top)).length,fit349(),gl.getError()]};0''');pg.wait_for_timeout(320)
  panel.evaluate('async el=>Promise.allSettled(el.getAnimations().map(t=>t.finished)).then(()=>true)')
  print('Desk',touch,q('layoutCheck()'));a=center(item('files'));b=center(item('jotpad'));drag(item('files'),*b);r=center(item('files'));assert all(abs(x-y)<4 for x,y in zip(b,r)) and q('current().id')=='computer',(a,b,r)
  rect=panel.locator('.workarea83').bounding_box();target=[rect['x']+rect['width']*.61,rect['y']+rect['height']*.49];drag(item('cloud'),*target)
  if not touch:drag(panel.locator('.weather83'),rect['x']+rect['width']*.76,rect['y']+rect['height']*.7)
  shot('desk');before=q('handUnit(true).data.layout546');assert q('layoutCheck()')==[5,0,0,0,0]
  press(item('files'))
  # After an injected touch drag the browser sometimes sends no click at all.
  pg.wait_for_timeout(300)
  if touch and not q("!!$('windowPane83')"):press(item('files'));pg.wait_for_timeout(300)
  assert q("!!$('windowPane83')")
  if not touch:
   frame=panel.locator('.window83');grip=panel.locator('.grip546');b=frame.bounding_box();x,y=center(grip);drag(grip,x+95,y+66);n=frame.bounding_box();print('Resize',n);assert n['width']>b['width']+80 and n['height']>b['height']+50
   drag(panel.locator('.cap83'),rect['x']+rect['width']-6,rect['y']+140);n=frame.bounding_box();assert n['width']<rect['width']*.51 and n['x']>=rect['x']+rect['width']*.49,n
   shot('window');hit('Maximize');assert frame.bounding_box()['width']>rect['width']*.98;hit('Restore');hit('Minimize');press(item('files'));assert abs(frame.bounding_box()['width']-n['width'])<2
  hit('Close window');assert q('reload54()')==0
  assert q('handUnit(true).data.layout546')==before
  q("show('computer');0");press(item('system'));hit('Reset positions');assert not q('!!handUnit(true).data.layout546');hit('Close window');assert abs(center(item('files'))[1]-a[1])<4
  s=q('''let v=G.modern,rows=[];closeAll();v.desks.harbor.place300='shelf';for(let k of ['trail','pro','grove','dash']){v.pc=k;let d=v.desks[k]=loadMachine({apps:Object.keys(pcTitles),layout546:{unknown:[0,1],system:[-1,2],files:[null,55]}},true);d.place300='desk:home:0';show('computer');rows.push([k,handUnit(true).model.line,layoutCheck(),Object.keys(d.layout546)]);closeAll();d.place300='shelf'}rows''');print('Systems',s);assert all(not any(r[2][1:]) and r[3]==['system'] for r in s),s
  print('PASS · drag, swap, reopen, save & reset, real installed apps, OS families')
 finally:pg.close()

if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()
