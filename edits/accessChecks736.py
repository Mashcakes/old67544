"""After assembly: CHECK_TIMEOUT=60000 python3 -B edits/accessChecks736.py"""
from cityChecks349 import browser, errors, open_city, pl

SET = '''rate=0;closeAll();if(p.lot)exitLot();G.flags.autonomy=false;
window.selected736=()=>G.cars.find(v=>v.id===testID736);
window.state736=()=>{
 const c=selected736(),keys=things652().objs.filter(k=>k.t==='car'&&k.ref===c.id);
 return [c.own,!!unlatched730(c),!!access700(c),has652('car',c.id),keys.length,keys[0]?.at===glove736(c),frame54(0)]
};0'''


def parked():
    page,q=open_city();page.set_default_timeout(55000)
    try:
        q('''startWorld(newState(profile({age:30}),'free',opt.flags,false,5768));0''');q(SET)
        r=q('''window.sample736=()=>{
         const opened=G.cars.filter(c=>c.sec730?.open736),keys=things652().objs.filter(k=>k.found&&k.t==='car');
         const bad=opened.filter(c=>!cab736(c)||c.own||c.ai||access700(c)||course730(c,true).stages.length);
         return [opened.map(c=>c.id),keys.map(k=>k.at),bad.length]
        };let a=sample736();seed736();let e=reload54();[a,e,sample736()]''')
        assert 0<len(r[0][0])<16 and 0<len(r[0][1])<8 and r[0][2]==r[1]==0 and r[0]==r[2],r
        r=q('''let c=G.cars.find(v=>v.sec730?.open736&&spare736(v));window.testID736=c.id;
        relock730(c);placeKey736(c,me652('pocket:0'));let a=state736();reload54();let b=state736();
        placeKey736(selected736(),'shelf');seed736();[a,b,state736()]''')
        assert r[0]==r[1]==[False,False,True,True,1,False,0] and r[2]==[False,False,False,False,1,False,0],r
        print('PASS · fixed city, rare independent locks and spares, no reroll, one matching key')
    finally:page.close()


def controls(touch=False):
    page,q=open_city(touch);page.set_default_timeout(38000);panel=page.locator('#panel')
    def hit(el):
        if touch:el.first.tap()
        else:el.first.click()
    def tap(label):hit(panel.get_by_role('button',name=label,exact=True))
    def go(name):
        if touch and panel.locator('.return371:visible').count():tap('All systems')
        box=panel.locator('#seek371');box.fill(name);box.press('Enter')
        assert not q('fit349()')
    try:
        q(SET)
        if touch:
            page.set_viewport_size({'width':320,'height':568});q("show('pause');0")
            panel.locator('h1').dispatch_event('pointerdown',{'pointerType':'touch'});page.wait_for_timeout(1100)
        else:page.keyboard.press('Shift+F12')
        assert q('royalGate.open&&royalGate.scrollWidth===royalGate.clientWidth')
        page.locator('#royal-answer').fill('I am here');hit(page.locator('#royal-gate [type=submit]'))
        go('Session cheats');tap('Enable all cheats')
        assert q("switches542.every(([k])=>cheats[k])&&getComputedStyle($('panel').querySelector('.mass542 .btn:disabled')).color==='rgb(173, 191, 205)'")
        tap('Disable all cheats');assert q('!Object.values(cheats).some(Boolean)')
        go('spawn unlocked');assert q("current().arg.tab==='spawn465'")
        model=panel.get_by_role('combobox',name='Model',exact=True)
        model.select_option('20');assert panel.get_by_role('button',name='Spawn unlocked').is_disabled()
        model.select_option('14');tap('Park one here')
        assert q('window.testID736=G.cars.at(-1).id;state736()')==[False,False,False,False,0,False,0]
        tap('Spawn unlocked');assert q('testID736=G.cars.at(-1).id;state736()')==[False,True,False,False,1,True,0]
        tap('Plates & keys');assert q("current().arg.title737===testID736&&!fit349()&&getComputedStyle($('panel').querySelector('.plate737 b')).color==='rgb(21, 52, 80)'")
        field=panel.locator('#number737');old=field.input_value()
        for value in ('abcd',q('plate62(G.cars[0]).slice(3)')):
            field.fill(value);tap('Apply plate');assert field.input_value()==old
        tap('Random plate');assert field.input_value()!=old
        value=q('''let c=selected736(),d=G.modern.phones[G.modern.phone];d.paired287=d.paused672=[key287(c)];nextPlate737(c).slice(3)''')
        field.fill(value);field.press('Enter');assert q('plate62(selected736())')=='PC '+value
        assert q('!selected736().own&&known672(G.modern.phones[G.modern.phone],selected736())')
        tap('Lock doors');tap('Give keys');assert q('state736()')==[False,False,True,True,1,False,0]
        tap('Key to glove box');tap('Unlock doors');assert q('state736()')==[False,True,False,False,1,True,0]
        tap('Register to me');assert q('state736()')==[True,False,True,True,1,False,0]
        tap('Key to glove box');tap('Unlock doors');tap('Spawners');tap('Remove placed · 1')
        r=q('''let e=reload54(),c=selected736(),d=G.modern.phones[G.modern.phone];
        [e,state736(),plate62(c),owner737(c)===p.f.name,vehicleTerm(c)>=G.day,known672(d,c),made465.size,!!tools108,c.removed]''')
        assert r==[0,[True,True,False,False,1,True,0],'PC '+value,True,True,True,0,False,False],r
        print('PASS ·', 'touch' if touch else 'keyboard','· access dialog, toggles, spawns, plate validation, keys, title, cleanup and reload')
    finally:page.close()


def cabin():
    page,q=open_city();page.set_default_timeout(38000)
    try:
        q(SET)
        r=q('''addCar465({model465:14},false,true);window.testID736=G.cars.at(-1).id;
        let c=selected736();Object.assign(p,sideSpot(c));G.cool[known722(c)]=1;enterCar(c);
        for(let i=0;i<240&&!car()&&!ui.length;i++)simulate(.05);
        let first=car()===c&&driving.off&&!ui.length,e=reload54();c=selected736();const still=car()===c&&driving.off;
        drive(c,.05,1,0);[first,e,still,current()?.id,course730(c).stages.map(s=>s.name),$('panel').querySelectorAll('.gear738').length,state736()]''')
        assert r==[True,0,True,'key700',['Start guard'],1,[False,True,False,False,1,True,0]],r
        page.locator('#panel button',has_text='Check glove box').first.click()
        assert q('current()?.arg.box===glove736(selected736())')
        page.locator('#panel .thing707[data-ref651^="obj:spare:"]').first.click()
        for name in ('Take','Back'):
            page.locator('#panel').get_by_role('button',name=name,exact=True).first.click()
        assert q('state736()')==[False,True,True,True,1,False,0]
        page.locator('#panel button',has_text='Start engine').first.click()
        r=q('''if(driving.off)throw Error('Engine stayed off');
         let a=state736(),e=reload54(),c=selected736();[a,e,state736(),car()===c,c.stolen,c.theft594?.by===p.id]''')
        assert r[0]==r[2]==[False,True,True,True,1,False,0] and r[1]==0 and all(r[3:]),r
        print('PASS · glove box to pocket to driver seat, owner report preserved through reload')
    finally:page.close()


if __name__=='__main__':
    try:parked();controls();controls(True);cabin();assert not errors,errors
    finally:browser.close();pl.stop()
