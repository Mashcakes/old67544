"""Real HUD/home paths, reminder round trip, wish score and the shared rewards account."""
from cityChecks349 import open_city,browser,pl,errors
import sys
START='''startWorld(newState(profile({name:'Jordan Mercer',asp:'freedom'}),'free',opt.flags,false,8718));rate=0;G.h=9;Object.assign(G.flags,{motives:false,rent:false,traffic:false,autonomy:false,approaches:false,weather:false,streetLife:false,accidents:false});closeAll();
 if(DROID){G.modern.phones.moto=loadMachine({charge:90},false);G.modern.phone='moto'}
 window.fl677=()=>[current()?.id||'',!!$('panel').querySelector('.free677'),fit349(),G.score,p.xp,frame54(0)];hudTimer=0;frame54(1);[$('status').dataset.key,$('status').getAttribute('aria-label')]'''
def run(t,droid):
 pg,q=open_city(t);pg.set_default_timeout(44000);panel=pg.locator('#panel')
 def hit(b):
  if t:b.first.tap(timeout=9800)
  else:b.first.click(timeout=9800)
 def tap(s):hit(panel.get_by_role('button',name=s,exact=True))
 def shot(k):
  if '--shots' in sys.argv:pg.wait_for_timeout(177);pg.screenshot(path=f'.tmp/qa82/life-{int(t)}-{int(droid)}-{k}.jpg',quality=94)
 def test(k):
  assert q('''let a=$('panel').querySelector('.free677');!!a&&!/city records?|fines|case history/i.test(a.innerText)&&![...a.querySelectorAll('button')].some(b=>/city records?/i.test(b.title+' '+b.ariaLabel))'''),(k,'record action in Free Life')
  a=q('''[fl677(),[...$('panel').querySelectorAll('.free677 :is(button,b,strong,h2,em,small,.scroll305)')].filter(t=>t.clientWidth&&t.scrollWidth>t.clientWidth+1).map(t=>t.innerText.slice(0,45))]''');assert a[0][0:3]==['free677',True,0] and a[0][-1]==0 and not a[1],(k,a);shot(k)
 try:
  w,h=((320,568) if droid else (390,844)) if t else (1180,770);pg.set_viewport_size({'width':w,'height':h});assert q(START.replace('DROID',str(droid).lower()))==['@score677','Free Life score'];hit(pg.locator('#status'));test('today');tap('How scoring works');assert 'Skill' in panel.inner_text() or 'skill' in panel.inner_text();tap('How scoring works');tap('Goals');test('goals');title=q("$('panel').querySelector('.line677 b').innerText");hit(panel.locator('.line677'));assert q("[current().id,$('what227')?.value]")==['entry227',title];tap('Save');assert q('''[fl677(),tasks291().active.length]''')==[['free677',True,0,0,0,0],1];tap('Today');assert title in panel.inner_text();tap('Perks');test('locked');assert panel.locator('.line677:enabled').count()==0
  tap('Close');q("handleKey('p');0")
  find=panel.locator('#directory-query');find.fill('City records')
  assert panel.locator('[data-app="Free Life"]:visible').count()==0
  assert panel.locator('[data-download151="Fines & reports"]:visible').count()==1
  find.fill('Free Life');hit(panel.locator('[data-app="Free Life"]'));test('via-phone');tap('Back');assert q('current().id')=='phone'
  # Follow the store result through a real install, then search the home screen.
  find.fill('City record');hit(panel.locator('[data-download151="Fines & reports"]'))
  row=panel.locator('[data-sku230="Fines & reports"]');hit(row.get_by_role('button',name='Get',exact=True))
  row.get_by_role('button',name='Open',exact=True).wait_for(timeout=32000)
  assert q("appOn('Fines & reports')");q("closeAll();handleKey('p');0")
  find.fill('City fines');hit(panel.locator('[data-app="Fines & reports"]'))
  assert q("current().id")=='reports' and 'Fines' in panel.inner_text()
  tap('City record');assert q("current().id")=='file' and 'DRIVING POINTS' in panel.inner_text().upper()
  q("closeAll();handleKey('k');0");assert q("current().id")=='file'
  print('PASS',t,droid,'Free Life tabs and search separate from Fines & reports → City record and K')
  a=q('''closeAll();for(const w of p.wishes){if(!w.done)wish(WISHES[w.i][0],WISHES[w.i][2])}skill('art',2);[G.score,p.xp,hudTimer=0,frame54(0)]''');assert a[0]>=350 and a[1]>=250 and a[3]==0,a
  hit(pg.locator('#status'));test('earned');hit(panel.get_by_role('button',name='Free at',exact=False));assert q('current().id')=='fit308';q('back();0');tap('Perks');test('open');hit(panel.get_by_role('button',name='Week ahead',exact=False));test('week');hit(panel.locator('.line677').nth(2));assert q('[current().id,current().arg.day-G.day]')==['planning272',2];q('back();0');tap('Perks');hit(panel.get_by_role('button',name='Iron stomach',exact=False));tap('Cancel');assert q('[p.xp,perk("slow")]')==[a[1],False];hit(panel.get_by_role('button',name='Iron stomach',exact=False));tap('Redeem 250 pts');v=q('''let pre=[G.score,p.xp,perk('slow'),redeem677('slow')];closeAll();let n=reload54();[pre,n,perk('slow'),G.score,p.xp,tasks291().active.length]''');assert v==[[a[0],a[1]-250,True,False],0,True,a[0],a[1]-250,1],v
  assert q("appOn('Fines & reports')");q("G.score=1e10;hudTimer=0;frame54(0);0");hit(pg.locator('#status'));test('long')
  assert panel.locator('.view677 strong').inner_text()=='10,000,000,000';tap('Close')
  q('''mapUnit160().charge=0;hudTimer=0;frame54(0);0''');hit(pg.locator('#status'));assert q('''[current().id,!!$('panel').querySelector('.silence673'),$('status').innerText]''')==['phone',True,'Phone off'];q('closeAll();G.parole.free=false;G.mode="parole";hudTimer=0;frame54(0);0');hit(pg.locator('#status'));assert q('current().id')=='file';print('PASS',t,droid,'HUD, phone, wishes, saving reminders, both live tools, perk single charge, reload, flat & CaseLink')
 finally:pg.close()
if __name__=='__main__':
 try:
  for t,d in [(False,False),(True,True),(True,False)]:run(t,d)
  assert not errors,errors
 finally:browser.close();pl.stop()
