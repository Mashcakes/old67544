"""Harbor Mutual: operate mobile, desktop and simulated web controls directly."""
from coverageChecks358 import BASE, open_city, browser, pl, errors
import sys


def touch():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(9000)
    def tap(label,exact=False):panel.get_by_role('button',name=label,exact=exact).first.tap()
    def shot(name):
        if '--shots' in sys.argv:page.wait_for_timeout(330);page.screenshot(path='.tmp/'+name+'.png')
    try:
        q(BASE);q("show('phone')");tap('Insurance',True);shot('hub359');tap('Get a quote');tap('Auto ·');tap('Plus',True);tap('Paid trips');tap('Renew automatically');tap('Save quote')
        a=q('''let total=draft359().total,r=reload54();open359();[r,draft359().total===total,draft359().work,G.cash,fit349(),frame54()]''');assert a==[0,True,True,8500,0,0],a
        tap('saved until');problem=q('issue358(unit358())');assert not problem,problem
        tap('Review agreement');assert panel.get_by_role('button',name='Sign & pay').is_disabled();tap('I agree');shot('signature359');tap('Sign & pay');shot('card359')
        a=q('''let h=harbor358(),a=h.policies[0],d=h.docs[0];[current().id,a.work,a.plus,a.auto,!!draft359(),G.cash===8500-a.premium-a.fee,d.method.includes('FruitOS'),fit349()]''');assert a==['card359',True,True,True,False,True,True,0],a
        tap('Turn off renewal');tap('Confirm',True);assert not q('harbor358().policies[0].auto')
        q('''closeAll();worldTime+=1;impact(unit358().car,31);open359()''');tap('claim to review');tap('Collision');assert panel.get_by_role('button',name='Report loss').is_disabled();tap('I confirm');tap('Report loss');assert not panel.get_by_role('button',name='Submit receipt').count()
        q('''let c=unit358().car,n=garagePrice((100-c.hp)*1.6);if(spend(n,'Repair'))repair290(c,100,n,'Tessa Respray');redraw()''');tap('Submit receipt');shot('submitted359');q('''let d=case358().due;closeAll();advance(d-now()+.02);open359('claims')''');tap('Collision');tap('to savings');a=q('''[G.bank===case358().payout,case358().state,unread359(),fit349(),frame54()]''');assert a==[True,'paid',0,0,0],a
        print('PASS · touch: launch, saved quote, explicit e-sign, work use, opt out, actual report, paid receipt and accepted offer')
        q("closeAll();show('contacts',{tab:'services'})");tap('Harbor Mutual');tap('Avery Park');tap('Request callback');tap('Cancel callback');tap('Request callback')
        a=q('''let a=harbor358().call,agenda=agenda227(G.day).some(t=>t.key==='coverCall'),x=reload54();advance(.5);[a.topic,agenda,x,!harbor358().call,frame54()]''');assert a==[0,True,0,True,0],a
        page.set_viewport_size({'width':320,'height':568});a=q('''let k=Object.keys(handsetModels).find(k=>handsetModels[k][2]==='droid');G.modern.phones[k]=loadMachine({apps:['Insurance']},false);G.modern.phone=k;closeAll();open359();let o=current().arg;window.fit359=()=>{let el=$('panel').querySelector('.scroll305');return fit349()===0&&!!el&&el.scrollWidth===el.clientWidth};let test=tabs359.map(([k])=>{switch359(o,k);return fit359()});select359('health');test.push(fit359());[test.every(Boolean),$('panel').classList.contains('droid305'),frame54()]''');assert a==[True,True,0],a
        tap('Plus',True);tap('Review Harbor Plus');tap('I agree');tap('Sign & pay');a=q("[medical358().tier,fit359(),harbor358().docs[0].method.includes(handUnit().model.line)]");assert a==[2,True,True],a
        a=q('''let u=handUnit();u.data.charge=0;closeAll();open359();let out=$('panel').innerText.toLowerCase().includes('charge required');u.data.charge=40;u.data.apps=u.data.apps.filter(k=>k!=='Insurance');closeAll();launchDownload('Insurance');[out,current().arg.want,$('panel').innerText.includes('Quotes, member cards'),fit349()]''');assert a==[True,'Insurance',True,0],a
        print('PASS · contacts, persistent callback, 320px second OS, health plan, zero battery, store fallback')
    finally:page.close()


def desktop():
    page,q=open_city();panel=page.locator('#panel');page.set_default_timeout(9500)
    def click(label):panel.get_by_role('button',name=label,exact=True).first.click()
    try:
        q(BASE);q("enter349('home');show('computer')");click('Applications');click('Insurance');click('Get a quote');panel.locator('.listing353').first.click();click('Minimize');click('Insurance');click('Maximize')
        a=q("[current().id,!!$('windowPane83')?.querySelector('.harbor359'),fit349()]");assert a==['quote359',True,0],a
        click('Close window');click('Internet')
        a=q('''let o=current().arg;let keys=['home',...pages266.insurance];let result=keys.map(k=>{netSearch43(o,address266('insurance',k));let t=here84(o);return t.site==='insurance'&&t.section===k&&!!$('panel').querySelector('.site84-insurance')});netSearch43(o,'harbor.cap/contents');[result.length,result.every(Boolean),fit349(),frame54()]''');assert a==[7,True,0,0],a
        panel.get_by_role('button',name='Sunset Apartments').first.click();click('Review agreement');panel.get_by_role('button',name='I agree').first.click();panel.get_by_role('button',name='Sign & pay').first.click()
        a=q('''let d=harbor358().docs[0];[d.method.includes('harbor.cap'),d.method.includes(handUnit(true).model.line),!!$('windowPane83').querySelector('.proof359'),fit349(),frame54()]''');assert a==[True,True,True,0,0],a
        print('PASS · desktop taskbar resume, maximize, seven Rover pages, contents agreement from simulated browser')
    finally:page.close()

if __name__=='__main__':
    try:touch();desktop();assert not errors,errors
    finally:browser.close();pl.stop()
