"""Run with the city's normal save loader and a stopped game clock."""
from filmChecks import city,pl,browser,errors

def calendar():
 a,q=city((385,815),True)
 try:
  panel=a.locator('#panel');a.set_default_timeout(4500)
  def tap(title):panel.get_by_role('button',name=title,exact=True).first.tap()
  assert q('''G.flags.traffic=G.flags.biology=G.flags.motives=false;G.flags.aging=true;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();show('phone');[long227(1),$('panel').querySelector('[data-app="Calendar"]').innerText]''')[0]=='Monday, June 1, 2026'
  tap('Calendar');tap('Next month');assert q('current().arg.day')==31
  tap('Today');tap('Add event');assert panel.locator('#lead227').input_value()=='-1'
  panel.locator('#what227').fill('Coffee <date>');panel.locator('#hour227').fill('11:50');panel.locator('#lead227').select_option('10');panel.locator('#repeat227').select_option('2');panel.locator('#until227').fill('2026-07-30');tap('Save')
  if q("current().id==='entry227' && !$('overlap227').hidden"):tap('Save anyway')
  assert q('''closeAll();let t=G.diary227.events[0],x=[occurs227(t,5),occurs227(t,6),occurs227(t,61),skipRisks(2).some(s=>s.includes('Coffee'))];advance(.64);x.push(t.sent);advance(.04);x.push(t.sent,reload54());advance(.15);x.push(G.messages.filter(m=>m.from==='Calendar'&&m.t.includes('Coffee')).length);show('calendar');x''')==[True,False,False,True,0,1,0,1]
  panel.get_by_role('button',name='Coffee <date>').first.tap();tap('Skip this date');assert q('''let t=G.diary227.events[0];[occurs227(t,1),occurs227(t,2)]''')==[False,True]
  tap('Show week');assert panel.locator('.day227').count()==7
  tap('Calendar settings');panel.locator('#jump227').fill('2028-02-29');tap('Go to date');tap('Show month');assert 'February' in panel.inner_text()
  assert q('''let t=readDiary227({events:[{id:1,name:'rent',day:parse227('2028-01-31'),repeat:4}]}).events[0];[occurs227(t,parse227('2028-02-29')),occurs227(t,parse227('2028-03-31')),parse227('2027-02-29'),plannerClock227(13)]''')==[True,True,0,'1:00 PM']
  for w,h in [(320,714),(650,348),(1138,740)]:
   a.set_viewport_size({'width':w,'height':h});a.wait_for_timeout(162)
   assert q('''let v=$('panel'),b=v.querySelector('.bar227');[v.scrollWidth-v.clientWidth,b.scrollWidth-b.clientWidth,gl.getError()]''')==[0,0,0]
  result=q('''closeAll();G.day=parse227('2027-12-31');G.h=23.55;G.diary227.events.push({id:2,owner:'me',day:G.day+1,name:'New Year',memo:'',span:30,minute:10,omit:[],lead:30,repeat:5,sent:0});advance(.7);let v=G.messages.find(t=>t.t.startsWith('New Year'));[short227(G.day),short227(v.day),clock(v.hour),reload54(),frame54()]''');assert result==['Jan 1','Dec 31','23:40',0,0],result
  q("show('computer');openApp83(current().arg,'calendar')");a.locator('#windowPane83 .month227').wait_for();tap('Calendar settings');panel.get_by_role('button',name='Adult birthdays').first.tap()
  assert q('''closeAll();G.day=parse227('2028-05-31');G.h=23.8;p.bio.ageDays=365;const old=p.f.age;let ok=reload54();advance(.45);[ok,p.f.age-old,p.bio.ageDays,short227(nextBirthday227(),true),frame54()]''')==[0,1,0,'Jun 1, 2029',0]
  print('PASS · dock, desktop, leap month, repeats, skipped occurrence, alerts across midnight, save, birthdays and fit')
 finally:a.close()

def midnight(pc):
 # A reminder delivered in December opens January's instance, even after
 # a save and device switch. Link a real sticky, not an invented card ID.
 a,q=city((1144,762) if pc else (360,795),not pc)
 try:
  panel=a.locator('#panel');a.set_default_timeout(4800)
  def press(x):x.first.click() if pc else x.first.tap()
  def hit(name,exact=True):press(panel.get_by_role('button',name=name,exact=exact))
  q('''G.flags.traffic=G.flags.biology=G.flags.motives=G.flags.socialEvents=G.flags.rent=false;
    trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();G.day=parse227('2026-12-31');G.h=23.5;
    handUnit(true).data.clock170=true;handUnit().data.clock170=false;show('%s')'''%('computer' if pc else 'phone'))
  if pc:hit('Applications')
  hit('Calendar');hit('Friday, January 1, 2027',False);hit('Add event')
  panel.locator('#what227').fill('Call Aunt Mei');panel.locator('#hour227').fill('00:10')
  panel.locator('#repeat227').select_option('3');panel.locator('#lead227').select_option('30');hit('Save')
  assert ('00:10' if pc else '12:10 AM') in panel.inner_text()
  hit('Call Aunt Mei',False);hit('Copy to Jotpad');hit('Save note');hit('Open note · Call Aunt Mei')
  press(panel.get_by_role('button',name='Desk').last);hit('Empty spot 5')
  assert q('''let i=0;while(!ui.length&&p.q.length&&i++<420)simulate(.05);
    const c=jot228(G.diary227.events[0].clip);[board228(c)?.k,c.slot,G.h<23.6,frame54()]''')==['desk',4,True,0]
  q('closeAll();waitForTime(12/60)');hit('Simulate')
  data=q('''closeAll();let err=reload54();advance(.06);const m=G.messages.filter(t=>t.entry227);
    [err,m.length,iso227(m[0].day),clock(m[0].hour),iso227(m[0].date227),G.h<24,frame54()]''')
  assert data==[0,1,'2026-12-31','23:40','2027-01-01',True,0],data
  if pc:q("show('computer')");hit('Loop');hit('Inbox')
  else:q("show('messages')")
  press(panel.locator('.thread-row').filter(has_text='Calendar'))
  assert ('23:40' if pc else '11:40 PM') in panel.inner_text()
  hit('View event · Jan 1');assert q('iso227(current().arg.day)')=='2027-01-01'
  panel.locator('#what227').fill('Draft only');panel.locator('#info227').fill('Remember the photo')
  hit('Open note · Call Aunt Mei');assert 'Read-only' in panel.inner_text();hit('Back')
  assert q('''[$('what227').value,$('info227').value,$('hour227').value,$('lead227').value]''')==['Draft only','Remember the photo','00:10','30']
  hit('Skip this date');hit('Calendar · Jan 1')
  data=q('''const n=current().arg.day;closeAll();let err=reload54(),t=G.diary227.events[0];
    advance(.55);[err,t.name,iso227(n),occurs227(t,n),occurs227(t,n+7),G.messages.filter(v=>v.entry227).length,board228(jot228(t.clip)).k,frame54()]''')
  assert data==[0,'Call Aunt Mei','2027-01-01',False,True,1,'desk',0],data
  print('PASS ·', 'PC' if pc else 'phone','Dec 31 → Jan 1, desk sticky, one alert, draft, skip, reload',flush=True)
 finally:a.close()

def change():
 a,q=city((355,774),True)
 try:
  panel=a.locator('#panel');a.set_default_timeout(4100)
  def hit(key,exact=True):panel.get_by_role('button',name=key,exact=exact).first.tap()
  q('''G.flags.traffic=G.flags.biology=G.flags.motives=G.flags.socialEvents=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();
   G.day=parse227('2027-01-04');G.h=6.5;p.job={id:'gym',level:1,last:0,perf:50,days:0,vac:5,miss:0};show('calendar')''')
  hit('Add event');panel.locator('#what227').fill('Morning study');panel.locator('#hour227').fill('09:30');panel.locator('#lead227').select_option('30');panel.locator('#repeat227').select_option('3')
  hit('Add location');panel.locator('#directory-query').fill('Library');hit('Palmera Library',False);hit('Save')
  if q("current().id==='entry227'"):hit('Save anyway')
  hit('Pass time');hit('Morning study',False);hit('15m early');hit('Simulate')
  assert q('''[current()?.id,mapPick.id,G.h,G.messages.at(-1).hour,G.diary227.events[0].place232]''')==['map','library',9.25,9,'library']
  q("closeAll();show('thread',{from:'Calendar'})");hit('View event · Jan 4');hit('Just Jan 4');hit('Cancel')
  assert q('G.diary227.events[0].omit')==[]
  hit('View event · Jan 4');hit('Just Jan 4');panel.locator('#what227').fill('Study group');panel.locator('#hour227').fill('10:45');hit('Save')
  if q("current().id==='entry227'"):hit('Save anyway')
  assert 'Updated' in panel.inner_text()
  result=q('''closeAll();let e=reload54();advance(1.1);show('thread',{from:'Calendar'});let [series,single]=G.diary227.events;
   [e,G.messages.filter(t=>t.entry227).map(t=>t.hour),occurs227(series,218),occurs227(series,225),occurs227(single,225),single.place232,gl.getError()]''')
  assert result==[0,[9,10.25],False,True,False,'library',0],result
  hit('View event · Jan 4');assert panel.locator('#what227').input_value()=='Study group'
  q("closeAll();G.h=17.5;show('calendar')");hit('Add event');panel.locator('#what227').fill('Dinner');panel.locator('#hour227').fill('19:30');hit('Save')
  assert 'Class assistant' in panel.inner_text();hit('Save anyway');hit('Pass time');hit('Dinner',False)
  assert 'by 7:00 PM' in panel.inner_text();hit('Simulate');hit('Cancel');assert q('G.h')==17.5
  hit('Simulate');hit('Continue');assert q('''const near=abs(G.h-19.5)<.001;closeAll();advance(4.6);[near,p.job.miss,p.job.perf,G.day,frame54()]''')==[True,1,38,219,0]
  print('PASS · location, early stop, rescheduled occurrence, alert history, work conflict, cancellation and missed shift')
 finally:a.close()

if __name__=='__main__':
 try:calendar();midnight(False);midnight(True);change();assert not errors,errors
 finally:browser.close();pl.stop()
