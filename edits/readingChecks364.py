"""Leafline — test actual devices, print circulation, generated stories and timing."""
from cityChecks349 import open_city,browser,pl,errors
import sys

def touch():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(7900)
    def tap(n,exact=False):panel.get_by_role('button',name=n,exact=exact).first.tap()
    def shot(k):
        if '--shots' in sys.argv:page.wait_for_timeout(240);page.screenshot(path='.tmp/leaf'+k+'.png')
    try:
        a=q('''rate=0;G.seed=204545;window.editions=()=>weekly364(0);let many=Array.from({length:800},(_,i)=>edition363('b'+i)),before=JSON.stringify(editions()),first=G.seed;show('phone');
        [many.length,many.every(b=>b.chapters.length===3&&b.chapters.every(d=>d.length>=3)&&b.words>=144&&b.review.answers[b.review.right]&&b.review.answers[0]!==b.review.answers[1]&&!/undefined|NaN/.test(JSON.stringify(b))&&L[b.place]),new Set(many.map(b=>b.chapters.flat().join(' '))).size>690,first===G.seed,JSON.stringify(editions())===before,valid363('b10'),fit349(),frame54()]''');assert a==[800,True,True,True,True,False,0,0],a
        tap('Books',True);shot('home');tap('Free story');tap('Save for later');tap('Start reading');tap('Reading settings');tap('Night',True);tap('XL',True);tap('Sans serif');tap('Bookmark page');shot('reader');tap('Quote in Jotpad')
        a=q("[current().id,current().arg.body.includes(edition363('b0').author),fit349()]");assert a==['jotWrite228',True,0],a
        tap('Save note');assert q("current().id==='page364'")
        a=q('''window.started364=now();window.cell364=handUnit().data.charge;window.before364=JSON.stringify(editions());item363('b0').page''');assert a==0,a
        tap('Next page');a=q('''let b=leaf363(),v=item363('b0'),t=now()-started364,less=handUnit().data.charge<cell364,r=reload54();openLeaf363('b0');[r,less,t>0,b.seconds>0,b.streak,b.plain,b.paper,b.font,v.star,v.mark,item363('b0').page,before364===JSON.stringify(editions()),fit349(),frame54()]''');assert a==[0,True,True,True,1,True,2,3,True,1,1,True,0,0],a
        tap('Resume');tap('Next page');tap('Finish');tap('On the loading dock');tap('5 stars');shot('done')
        a=q('''let e=item363('b0'),v=edition363('b0'),skill=p.skills.social,i=recall363(v,v.review.right),before=leaf363().seconds;settlePage363(v,2,25);[e.stars,e.page,e.answer===v.review.right,!i,p.skills.social===skill,leaf363().seconds===before+25,frame54()]''');assert a==[5,3,True,True,True,True,0],a
        q("closeAll();openLeaf363();0");tap('My books',True);tap('Finished',True);assert panel.locator('.bookRow364').count()==1
        tap('Search',True);page.locator('#filter317').fill('almanac');assert panel.locator('.bookRow364:visible').count()==1;panel.locator('.bookRow364:visible').first.tap();tap('Read sample');tap('End sample');assert q("!item363('b8')")
        tap('Buy e-book');tap('Cancel');assert q("G.cash===8500&&!item363('b8')");tap('Buy e-book');tap('Buy ·');a=q('''let b=edition363('b8'),ok=libraryAction363('b8','buy');[!ok,8500-G.cash===b.price,item363('b8').owned,fit349(),frame54()]''');assert a==[True,True,True,0,0],a
        print('PASS · 800 editions, phone, settings, bookmark, Jotpad, timed reading, save, recall, stars, filters, sample, double-spend guard')
        page.set_viewport_size({'width':320,'height':568});a=q('''let k=Object.keys(handsetModels).find(k=>handsetModels[k][2]==='droid');G.modern.phones[k]=loadMachine({},false);G.modern.phone=k;closeAll();openLeaf363('',false,'library');[item363('b0').page,item363('b8').owned,fit349()]''');assert a==[3,True,0],a
        tap('Find a library');assert q("mapTransform.stops.length>=35&&mapTransform.stops.every(l=>validDesk363(l))")
        page.locator('#places button').first.tap();tap('Book catalog');a=q('''let t=current().id;closeAll();handUnit().data.charge=0;openLeaf363();[t,!$('panel').querySelector('.leaf364'),fit349(),frame54()]''');assert a==['shelf364',True,0,0],a
        print('PASS · narrow second OS, shared shelf, Maps → library → catalog, charge required')
    finally:page.close()

def library():
    page,q=open_city();panel=page.locator('#panel');page.set_default_timeout(8500)
    def click(n,exact=False):panel.get_by_role('button',name=n,exact=exact).first.click()
    try:
        q('''rate=0;G.seed=5248;G.flags.motives=false;G.flags.biology=false;G.flags.lifeSimSchedules=false;window.weight=usedSpace(G.inv);enter349('library');show('place',{id:'library'});0''')
        click('Library desk');click('Get a card');click('Get free card');panel.locator('[data-title364="b2"]').click();click('Borrow print');click('Check out');click('Start reading');click('Settle in');a=q('''let d=drain349(),s=leaf363().seconds,minutes=(now()-11)*60,r=reload54();show('bag');[d[0],s,Math.round(minutes),r,usedSpace(G.inv)-weight,printLoad363(),item363('b2').mark,frame54()]''');assert a==[0,900,15,0,1,1,2,0],a
        click('Library books');assert q("current().arg.physical&&current().arg.tab==='library'")
        a=q('''let desk={physical:true};let full=G.inv.water||0;G.inv.water=40;let next=libraryAction363('b1','print',desk);G.inv.water=full;let a=libraryAction363('b1','print',desk),b=libraryAction363('b6','print',desk),d=libraryAction363('b9','print',desk);enter349('home');let blocked=libraryAction363('b6','return',desk);let r=reload54();[next,a,b,d,blocked,r,printLoad363(),agenda227(14).some(t=>t.key==='books:b2'),fit349(),frame54()]''');assert a==[False,True,True,False,False,0,3,True,0,0],a
        q("closeAll();show('computer');0");click('Applications');click('Books',True);click('Keep reading');click('Resume');click('Minimize');click('Books',True);click('Maximize');assert q("current().id==='page364'&&!!$('windowPane83').querySelector('.leaf364')&&fit349()===0")
        a=q('''let desk={physical:true};closeAll();enter349('libertyBranch');let k='b2';item363(k).loan.due=G.day+1;advance(24);let pause=bookState363(edition363(k)).block.startsWith('Return overdue');let r=['b1','b2','b6'].map(k=>libraryAction363(k,'return',desk));[pause,r,usedSpace(G.inv)===weight,printLoad363(),item363(k).page,frame54()]''');assert a==[True,[True,True,True],True,0,1,0],a
        print('PASS · physical sign-up, bag volume, reading activity, full pack, 3-loan cap, calendar, PC window, overdue and cross-branch return')
        a=q('''enter349('home');let b=weekly364(0).find(t=>t.price&&bookState363(t).wait);window.holdTitle=b.key;let s=bookState363(b),h=libraryAction363(b.key,'hold'),early=libraryAction363(b.key,'borrow');advance(24*s.wait);let r=reload54(),claim=libraryAction363(b.key,'borrow');let e=item363(b.key);e.page=1;e.mark=2;let due=e.loan.due,valid=bookState363(b).renew,once=libraryAction363(b.key,'renew'),twice=libraryAction363(b.key,'renew');advance(24*(e.loan.due-G.day));let expired=!e.loan;openLeaf363(b.key);[h,early,r,claim,valid===once,!twice,due>1,expired,e.page,e.mark,fit349(),frame54()]''');assert a==[True,False,0,True,True,True,True,True,1,2,0,0],a
        click('Read sample');assert q("current().arg.index===0");click('End sample');a=q('''let k=holdTitle,r=reload54();let bad=readLeaf363(G,{me:{card:1,entries:{bad:{},b9999999:{},b0:{page:4,loan:{due:-1}}}}});[r,item363(k).page,item363(k).mark,!!item363(k).loan,Object.keys(bad.me.entries),!!bad.me.entries.b0.loan,frame54()]''');assert a==[0,1,2,False,['b0'],False,0],a
        print('PASS · hold, no early claim, digital return through midnight, sample after expiry, retained bookmark and malformed import')
    finally:page.close()
if __name__=='__main__':
    try:touch();library();assert not errors,errors
    finally:browser.close();pl.stop()
