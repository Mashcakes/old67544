"""Real outfitter UI, draw/holster, on-clock reloads, capacity and fit."""
from cityChecks349 import open_city,pl,browser,errors
import sys

def run(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel')
 def tap(el):el.first.tap() if touch else el.first.click()
 def hit(n):tap(panel.get_by_role('button',name=n,exact=True))
 def shot(n):
  if '--shots' in sys.argv:pg.wait_for_timeout(216);pg.screenshot(path='.tmp/qa46/'+n+str(touch)+'.png')
 try:
  print(q('''enter349('outpost');closeAll();G.h=13;Object.assign(locker(),{tier:2,until:now()+240});show('gear',{tab:'shop'});[retailHere(),fit349()]'''))
  tap(panel.locator('.box').filter(has_text='Graylock').get_by_role('button',name='Buy '));hit('My kit');shot('kit')
  r=q('''closeAll();guests=[];walkers=[];for(const a of people())if(a!==p)a.lot='';Sound.init();opt.muted=false;toggleHolster();window.testGun=()=>{worldTime+=1.5;arcadeAction({x:-500,y:-500});return frame54(0)};let k='prism',t=item548(k),a=Array.from({length:3},testGun);[gearCount(k),t.left,t.reserve,p.armed,a,gl.getError()]''');print('Shot',r);assert r==[1,9,12,True,[0,0,0],0]
  r=q('''handleKey('r');let a=!!busy548();toggleHolster();tick548();[a,!!busy548(),item548('prism').reserve]''');assert r==[True,False,12],r
  q("show('gear');0");hit('Reload');r=q('''let a=!!busy548();for(let i=0;i<43;i++)simulate(.05);let t=item548('prism');[a,!!busy548(),t.left,t.reserve,frame54(0)]''');assert r==[True,False,12,9,0],r
  r=q('''toggleHolster();show('gear',{tab:'shop'});let cash=G.cash;[cash,gearCount('prism'),fit349()]''');tap(panel.locator('.kit548').get_by_role('button',name='+12 rounds'));b=q('''let t=item548('prism');[G.cash,t.left,t.reserve,gl.getError()]''');assert b[0]==r[0]-23 and b[1:]==[12,21,0],(r,b)
  z=q('''closeAll();let z=reload54(),b=[];Object.assign(locker(),{tier:2,until:now()+20});for(const k of ['halo','marl','ridge']){let f=locker();f.stock[k]=1;f.choice=k;p.armed=true;b.push([k,testGun(),item548(k).left]);p.armed=false}let t=item548('prism');locker().until=now()-1;[z,t.left,t.reserve,t.wear,b,loadoutKey()]''');print('Reload and expiration',z);assert z[0:3]==[0,12,21] and z[3]<100 and z[4]==[['halo',0,5],['marl',0,4],['ridge',0,4]] and z[5]=='fists',z
  data=q('''let list=Array.from({length:340},(_,i)=>{let f=randomProfile({gender:i%2?'woman':'man'});return [f.chest110,f.hipSpan,f.rib549,f.seat549]});let fits=[0,50,100].map(n=>{let f=profile({age:32,gender:'woman',hipSpan:n,rib549:n,seat549:n,chest110:n*.08});return [dimensions110(f),bodyForm48(f,0,true).seat]});[fits,[0,1,2,3].map(i=>new Set(list.map(v=>v[i])).size),gl.getError()]''');print('Size',data);assert data[1][0]>=7 and min(data[1][1:])>44 and data[0][0][0]['hips']<data[0][2][0]['hips'],data
  q("goTitle();draft=profile({gender:'woman',look:5});show('create',{tab:'look',styleTab:'shape'});0");assert panel.get_by_text('Rib cage',exact=False).count();panel.locator('select').filter(has_text='Very deep').select_option('8');panel.locator('#size549').scroll_into_view_if_needed();shot('shape');assert q('draft.chest110===8&&gl.getError()===0');print('PASS · kit, fit',touch)
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
