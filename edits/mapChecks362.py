"""Real handset search, OS settings, transit route and paired desktop. No city movement during lookups."""
from cityChecks349 import open_city, browser, pl, errors

def handset():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(10000)
    def tap(label):panel.get_by_role('button',name=label,exact=True).first.tap()
    def search(words):
        page.locator('#query160').fill(words);page.locator('#query160').press('Enter')
    try:
        q("closeAll();visitAt(L.home);rate=0;show('phone');0");tap('Fruit Maps');tap('Groceries');tap('Open now')
        a=q('''[mapTransform.stops.length>=30,mapTransform.stops.every(l=>serviceOpen(l)&&match361(l,'food')&&l.desk!=='chemist'),fit349(),$('bigmap').clientWidth>180]''');assert a==[True,True,0,True],a
        search('Pennybasket');assert q("mapPick.retail357.name")== 'Pennybasket';tap('Close place');tap('Clear filters');search('165 Liberty Avenue')
        a=q('''[mapPick.id,mapOwner361().recent.length,!!$('panel').querySelector('.spotTitle361'),fit349()]''');assert a==['addr64',1,True,0],a
        tap('Save stop');tap('Close place');tap('Saved');assert q("bookOfTrips().saved.includes('addr64')&&$('places').innerText.includes('165')")
        tap('City');tap('Map settings');tap('Dark');tap('Done');tap('Libraries');search('Palmera Library');tap('Directions')
        page.locator('.itinerary362 nav button').nth(2).tap();tap('Check departures')
        assert q("current().id==='bus'&&current().arg.from!==current().arg.to");q("back();0");page.locator('.itinerary362 nav button').nth(1).tap()
        a=q('''let t=current().arg.route362;relation('nia').met=true;[t.mode,t.walk.cross>0,t.mins>t.choices[1][3],t.path===preview362(mapPick),now()===11,G.cash,fit349()]''');assert a==['walk',True,True,True,True,8500,0],a
        tap('Share place');panel.get_by_role('button',name=q('G.people.nia.f.name')).tap()
        a=q("let site=draft305(handUnit(),G.people.nia).site;back();back();[site,current().id,current().arg.route362.mode,fit349()]");assert a==['library','map','walk',0],a
        tap('Set GPS');a=q('''let s=reload54();[s,mapOwner361().palette,mapOwner361().mode,goal().walk362,course286().route.some(v=>!!v.cross),bookOfTrips().saved.length,frame54()]''');assert a==[0,2,'walk',True,True,1,0],a
        print('PASS · category + open now, public and private search, saved layer, timetable, unsent draft, walking course across reload')
        page.set_viewport_size({'width':320,'height':600})
        a=q('''let k=Object.keys(handsetModels).find(k=>handsetModels[k][2]==='droid');G.modern.phones[k]=loadMachine({},false);G.modern.phone=k;closeAll();openMap();[mapName160(),mapOwner361().palette,mapOwner361().recent.length,fit349(),$('bigmap').clientWidth]''');assert a[:4]==['Googie Maps',0,0,0] and a[4]>175,a
        assert q("mapPick===L.library");tap('Close place');tap('+');tap('Search this area');assert q("mapTransform.stops.length>0&&mapTransform.stops.every(l=>areaMatch361(l,current().arg.area361))&&fit349()===0")
        a=q('''let l=Object.values(L).filter((l,i)=>publicStop(l)&&l.entry&&i%23===0),paths=l.map(l=>itinerary362(l,'transit'));closeAll();handUnit().data.charge=0;openMap();[l.length,paths.every(t=>Number.isFinite(t.mins)&&t.path.every(p=>Number.isFinite(p.x+p.z))),!$('bigmap'),frame54()]''');assert a[0]>36 and a[1:]==[True,True,0],a
        print('PASS · narrow DroidOS, device-local history, visible region,',a[0],'sampled routes, battery guard')
    finally:page.close()

def computer():
    page,q=open_city();panel=page.locator('#panel')
    def hit(label):panel.get_by_role('button',name=label,exact=True).first.click()
    try:
        q("enter349('home');show('computer');0");hit('Applications');hit('Googie Maps');hit('Groceries');page.locator('#places button').first.click();hit('Directions')
        a=q("[mapPick.id,!!bridge305(unit361()),$('bigmap').clientWidth,fit349(),$('title83').innerText]");assert a[0]=='bodega' and a[1] and a[2]>255 and a[3:]==[0,'Googie Maps'],a
        hit('Link phone');hit('Cancel');assert q('!!bridge305(unit361())&&!G.pin');hit('Link phone');hit('Link phone');hit('Send to phone');hit('Minimize');hit('Googie Maps');hit('Maximize')
        a=q("[mapPick.id,current().arg.route362.mode,G.pin.id,bridge305(unit361()),fit349(),$('bigmap').clientWidth,frame54()]");assert a[:5]==['bodega','drive','bodega','',0] and a[5]>300 and not a[6],a
        print('PASS · desktop launch, paired relay with cancel, transfer, minimize, resume, maximize')
    finally:page.close()

if __name__=='__main__':
    try:handset();computer();assert not errors,errors
    finally:browser.close();pl.stop()
