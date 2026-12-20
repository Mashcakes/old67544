"""Exercise stock and simulation transitions at real room fixtures."""
from filmChecks import city, pl, browser, errors, sys

setup='''G.flags.traffic=G.flags.socialEvents=G.flags.biology=G.flags.aging=G.flags.autonomy=false;G.weather='Clear';G.flags.weather=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();G.flags.rent=true;G.grid114.mode=0;p.need.food=15;p.skills.cooking=0;opt.cuts145=true;
 window.wait239=()=>{let i=0;while(!ui.length&&!liveQuestion()&&p.q.length&&i++<900)simulate(.05);for(let j=0;j<19;j++){realTime+=.052;drawWorld()}return [current()?.id,p.q.length,!!liveQuestion(),p.q[0]?.live?.choice,frame54()]};
 window.fit239=()=>{let r=$('panel');return [r.scrollWidth-r.clientWidth,Array.from(r.querySelectorAll('button')).filter(b=>b.clientWidth&&b.scrollWidth>b.clientWidth+2).map(b=>b.innerText.slice(0,32)),gl.getError()]};
 window.test239=()=>[G.pantry.grain,G.pantry.protein,G.pantry.veg,G.recipes,G.chilled239.length,Math.round(p.need.food),Math.round(G.grid114.w*10)/10,G.grid114.e];'''

def home():
 a,q=city((390,842),True);a.set_default_timeout(4850);p=a.locator('#panel')
 def tap(k):p.get_by_role('button',name=k,exact=True).first.tap()
 def shot(k):
  if '--shots' in sys.argv:
   a.wait_for_timeout(216);a.screenshot(path='.tmp/'+k+'239.jpg',quality=88)
 try:
  q(setup+"show('object',{i:6})");tap('Cook a meal')
  assert q("[!ui.length,!!p.q[0]?.touch315,wait239()[0],here315(roomFurniture()[6])]")==[True,True,'cook',True]
  tap('Add Grain');tap('Add Vegetables');tap('Add Protein');tap('+');shot('mix')
  assert q('fit239()')==[0,[],0];tap('Cook · 41 min');d=q('wait239()');assert d[1:3]==[1,True] and d[4]==0,d;shot('grains')
  assert q('''test239().slice(0,5)''')==[2,2,2,[],0];a.get_by_role('button',name='Rest off heat').first.tap()
  x=q('''let a=wait239();[a,test239(),G.chilled239[0]?.quality,p.skills.cooking]''');assert x[0][1]==0 and x[1][:5]==[0,0,0,[5],1] and x[1][5]>87 and x[1][6]==3 and x[2]==75 and x[3]>.45,x
  r=q("let ok=reload54();show('object',{i:5});[ok,test239().slice(0,5),G.chilled239[0]?.chef]");assert r==[0,[0,0,0,[5],1],'Rowan'],r
  p.get_by_role('button',name='Leftovers').first.tap()
  assert q("[wait239()[0],here315(roomFurniture()[5])]")==['cook',True]
  shot('chilled');tap('Discard');tap('Cancel');assert q('G.chilled239.length')==1
  r=q('''let a=G.people.nia;G.house.push('nia');a.lot=homeId();a.need.food=10;Object.assign(a,furnPos(G.room.fs[15]));redraw();$('panel').innerText.slice(-196)''');assert 'Serve Nia' in r,r
  tap('Serve Nia');d=q('''[wait239(),G.chilled239.length,G.people.nia.need.food,G.people.nia.lot]''');assert d[1]==0 and d[2]>60,d
  q("show('cook')");p.get_by_role('button',name='Recipes').first.tap();shot('book');p.get_by_role('button',name='Harbor chowder').first.tap();tap('Shopping list');assert 'Fish' in p.locator('#jotBody228').input_value();tap('Save note');assert q('G.paper228.cards.some(v=>v.list&&v.title===\'Harbor chowder\')')
  q("closeAll();G.pantry.grain=1;show('cook',{ingredients:recipes[2][1]});");tap('Save for later');tap('Prepare · 9 min');assert q('wait239()[2]');a.get_by_role('button',name='Mix it in now').tap();d=q('''let done=wait239(),m=G.chilled239[0];[done,m?.i,m?.quality,m?.until-m?.at,frame54()]''');assert d[1]==2 and d[2]<57 and abs(d[3]-24)<.001 and not d[-1],d
  d=q('''Object.assign(G.grid114,{mode:1,start:now(),end:now()+2.2});advance(2.17);let t=reload54();show('cook',{section:'fridge'});[t,G.chilled239.length,$('panel').innerText.slice(-130)]''');assert d[:2]==[0,1] and 'Expired' in d[-1] and 'Eat' not in d[-1],d
  tap('Discard');assert q('G.chilled239.length')==0
  print('PASS · home stock, live technique, meter, household portion, dated storage, shopping note, power cut and reload',flush=True)
 finally:a.close()

def cancel():
 a,q=city((320,707),True)
 try:
  q(setup+'''show('cook',{ingredients:recipes[5][1],keep:true});start239(current().arg)''');assert q('wait239()[2]');d=q('''let t=now();cancel159(0);let a=test239();show('cook',{ingredients:recipes[5][1],keep:true});start239(current().arg);let k=wait239();Object.assign(G.grid114,{mode:1,start:now()-.01,end:now()+1});queueTick(.05);[a.slice(0,5),k[2],p.q.length,test239().slice(0,5),G.grid114.e>a[7],frame54()]''');assert d==[[2,2,2,[],0],True,0,[2,2,2,[],0],True,0],d
  d=q('''G.grid114.mode=0;let t=G.room.fs.find(v=>v.k==='stove');t.condition=0;const first=selection239({ingredients:recipes[5][1]}),second=selection239({ingredients:recipes[2][1]});t.condition=100;G.pantry.fish=1;let bad=shortage239(['veg','veg','veg'],1);[!!first.issue,second.issue,bad,readMeals239([{i:900},{i:2,at:999}],G).length]''');assert d==[True,'',['Vegetables × 1'],0],d
  for w,h in [(320,680),(361,742),(678,325),(1040,735)]:
   a.set_viewport_size({'width':w,'height':h});a.wait_for_timeout(168)
   for section in ['prep','book','fridge']:
    r=q("closeAll();show('cook',{section:'"+section+"',ingredients:recipes[0][1]});fit239()")
    assert r==[0,[],0],(w,section,r)
  print('PASS · interrupted prep, failed power, broken stove, cold prep, duplicate portions, invalid rows and compact layouts',flush=True)
 finally:a.close()
if __name__=='__main__':
 try:
  if 'fit' not in sys.argv:home()
  if 'home' not in sys.argv:cancel()
  assert not errors,errors
 finally:browser.close();pl.stop()
