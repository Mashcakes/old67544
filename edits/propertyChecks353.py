"""Check the portfolio through real in-game devices and transaction dialogs."""
from cityChecks349 import open_city, errors, pl, browser


def phone():
    page,q=open_city(True);panel=page.locator('#panel')
    def hit(name):panel.get_by_role('button',name=name).first.tap()
    try:
        assert q("enter349('bank');show('phone');[appOn('Property'),loanOffice(),fit349()]")==[True,True,0]
        hit('Properties');hit('Explore');assert panel.locator('.listing353').count()==279
        hit('Businesses');panel.locator('#filter317').fill('salon');assert panel.locator('.listing353:visible').count()==21
        panel.locator('.listing353:visible').first.tap();hit('Save location');hit('Back');hit('Saved');assert panel.locator('.listing353').count()==1
        hit('Explore');hit('Homes');hit('Within reach');hit('Nearest')
        x=q('''let doors=[...document.querySelectorAll('.listing353')].map(row=>L[row.dataset.lot353]);window.hh=doors[0];window.quote353=mortgageTerms(hh);[doors.length>0,doors.every((d,i)=>mortgageTerms(d).down<=G.cash&&(!i||d.parcel.price>=doors[i-1].parcel.price)),fit349()]''');assert x==[True,True,0],x
        panel.locator('.listing353').first.tap();hit('Purchase options');hit('Finance ·');hit('Cancel');assert q('G.cash===8500&&!G.town.loan&&!ownership(hh)')
        hit('Finance ·');hit('Sign & pay');assert q("[G.cash+quote353.down,G.town.loan.owed===quote353.owed,ownership(hh),reload54(),debt91(hh)===quote353.owed]")==[8500,True,'house',0,True]
        q("show('phone')");hit('Properties');panel.locator('.listing353').first.tap();hit('Manage property');hit('Rent out');hit('Rent out')
        x=q("[ownership(hh),rentalReturn(hh)>0,titleIncome()===rentalReturn(hh),nextPayment()===quote353.payment,reload54(),ownership(hh),bookOfTrips().saved.length]");assert x==['let',True,True,True,0,'let',1],x
        print('PASS · phone, explore, saved, region search, budget + sort, real mortgage cancellation / signing, ownership, rental and reload')
        x=q('''closeAll();const u=handUnit();u.data.charge=0;show('properties353');let stop=$('panel').innerText.toLowerCase().includes('charge required')&&!$('panel').querySelector('.prop353');closeAll();u.data.charge=60;u.data.apps=u.data.apps.filter(k=>k!=='Property');let r=reload54();open353();[stop,r,current().arg.store,current().arg.want,!appOn('Property')]''');assert x==[True,0,True,'Property',True],x
        page.set_viewport_size({'width':320,'height':568})
        x=q('''let k=Object.keys(handsetModels).find(k=>handsetModels[k][2]==='droid');G.modern.phones[k]=loadMachine({apps:['Property']},false);G.modern.phone=k;closeAll();open353();let o=current().arg;let rows=tabs353.map(([t])=>{switch353(o,t);let el=$('panel').querySelector('.scroll305');return [fit349(),el.scrollWidth-el.clientWidth]});[rows.every(a=>a[0]===0&&a[1]===0),!!$('panel').querySelector('.prop353'),$('panel').classList.contains('droid305')]''');assert x==[True,True,True],x
        print('PASS · alternate OS, narrow phone, low battery and removed app stays removed')
    finally:page.close()


def computer():
    page,q=open_city();panel=page.locator('#panel')
    def hit(n):panel.get_by_role('button',name=n,exact=True).first.click()
    try:
        assert q("enter349('home');show('computer');canOpenPC()")
        hit('Applications');hit('Properties');hit('Explore');hit('Businesses');panel.locator('.listing353').first.click();hit('Review lease')
        assert q("[current().id,!!$('windowPane83').querySelector('.office352'),fit349()]")==['office352',True,0]
        hit('Minimize');hit('Properties');assert q("current().id==='office352'")
        hit('Maximize');assert q("!!$('panel').querySelector('.zoom83')")
        hit('Close window');hit('Applications');hit('Workpad');assert q("current().id==='work'&&!!$('windowPane83').querySelector('.local350')")
        print('PASS · desktop window manager, nested desk, taskbar, resume, maximize, close and Workpad')
    finally:page.close()


if __name__=='__main__':
    try:phone();computer();assert not errors,errors
    finally:browser.close();pl.stop()
