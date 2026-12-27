"""One specialist schedule and one patient across the two handsets, desktop and reception."""
from cityChecks349 import open_city,pl,browser,errors

def check():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(6500)
    def hit(text):panel.get_by_role('button',name=text).first.tap()
    try:
        q("show('phone')");hit('Health');hit('Specialists');hit('Plastic surgery')
        panel.locator('.commands352 button').first.tap()
        a=q('''let q=visit367(),cost=G.cash;reserve367(current().arg,'mind',hours367('mind')[1]);let a=q.at;[agenda227(forDay(a)).find(t=>t.key==='mercy367')?.label,reload54(),a===visit367()?.at,G.cash===cost,frame54()]''');assert a==['Plastic surgery',0,True,True,0],a
        a=q('''enter349('clinic',visit367().at%24+.01);show('place',{id:'clinic'});let t=$('panel').innerText;[!t.includes('Voice'),t.indexOf('Specialist')>t.indexOf('Medical appointment'),fit349()]''');assert a==[True,True,0],a
        hit('Specialist care');hit('Check in');a=q('''let n=now(),before=G.cash;drain349();[current().id,Math.round(60*(now()-n)),!visit367(),before===G.cash,fit349()]''');assert a==['mercy367',20,True,True,0],a
        hit('Plastic surgeon');assert not panel.get_by_text('Laser course').count();hit('Plastic surgeon');assert q("current().id==='consult96'&&frame54()===0")
        assert q('''closeAll();specialists367('speech');file367().log.length===1''');hit('Voice clinic');assert q("current().id==='therapy132'&&fit349()===0")
        page.set_viewport_size({'width':320,'height':568})
        a=q('''let k=Object.keys(handsetModels).find(k=>handsetModels[k][2]==='droid');G.modern.phones[k]=loadMachine({},false);G.modern.phone=k;closeAll();show('phone',{app151:'Health',tab:'file'});[!!$('panel').querySelector('.mercy367'),$('panel').innerText.includes('Dr. Alicia Reed'),fit349(),frame54()]''');assert a==[True,True,0,0],a
        hit('Health insurance');assert q("current().id==='benefits359'")
        print('PASS · consultation scheduled, saved, protected from overwrite, calendar → reception → preview, speech clinic, record and benefits on second OS')
    finally:page.close()
    page,q=open_city();panel=page.locator('#panel');page.set_default_timeout(6200)
    try:
        q("enter349('home');show('computer')")
        for n in ['Applications','Health','Specialists','Counseling & wellness']:panel.get_by_role('button',name=n).first.click()
        panel.locator('.commands352 button').first.click();assert q('!!visit367()&&!!$("windowPane83").querySelector(".mercy367")')
        a=q('''let diff=visit367().at-now();closeAll();advance(diff+.55);let d=handUnit().data;d.charge=0;show('mercy367');[!visit367(),file367().log[0]?.note,$('panel').innerText.toLowerCase().includes('charge required'),fit349(),frame54()]''');assert a==[True,'Missed visit · no charge',True,0,0],a
        print('PASS · desktop scheduling, missed window, charge guard')
    finally:page.close()

if __name__=='__main__':
    try:check();assert not errors,errors
    finally:browser.close();pl.stop()
