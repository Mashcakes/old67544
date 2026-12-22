"""City Hall: install path, real government visits, counter and both browsers."""
from cityChecks349 import open_city,pl,browser,errors


def run(touch):
    pg,q=open_city(touch);pg.set_default_timeout(8600);panel=pg.locator('#panel')
    def hit(label,exact=True):
        el=panel.get_by_role('button',name=label,exact=exact).first
        if touch:el.tap()
        else:el.click()
    try:
        q('''rate=0;G.flags.motives=G.flags.rent=false;0''')
        if touch:
            assert q("launchDownload('Government');[current().arg.store,current().arg.want]")==[True,'Government']
            q("closeAll();handUnit().data.apps.push('Government');show('phone');launchDownload('Government');0")
        else:
            q("enter349('home');show('computer');0");hit('Applications');hit('City Hall')
        assert q("[current().id,fit349(),frame54()]")==['hall393',0,0]
        hit('Book a visit',False);panel.get_by_label('Find an office').fill('IDs')
        assert q("$('count393').innerText").startswith('1 of 17')
        hit('Palmera City Hall',False);hit('12:00 PM');hit('Book ·',False)
        a=q('''[visit393()?.id,visit393()?.at,!!dailySlots(G.day).find(t=>t.key==='hall393'&&t.from===12),options393(L.civicHall,G.day).includes(12),fit349(),frame54()]''');assert a==['civicHall',12,True,False,0,0],a
        if touch:q("closeAll();follow266('city/resident');0")
        else:
            hit('Minimize');hit('Internet');q("netSearch43(current().arg,'city.state/resident');0")
        hit('Reschedule');hit('1:00 PM');hit('Move to',False);hit('Cancel visit');hit('Keep visit')
        assert q("[here84(current().arg).section,visit393()?.at,fit349(),frame54()]")==['resident',13,0,0]
        if touch:
            hit('Cancel visit');hit('Confirm cancellation');assert q('!visit393()');hit('Offices');hit('Motor Vehicles',False);hit('11:30 AM');hit('Book ·',False)
            a=q("closeAll();advance(.09);let n=G.messages.at(-1)?.t;advance(1);[n.includes('Check in'),!visit393(),frame54()]");assert a==[True,True,0],a
        else:
            a=q("closeAll();let r=reload54();enter349('civicHall',12.8);show('municipal',{id:p.lot});[r,visit393().at,inGovernment(p.lot),frame54()]");assert a==[0,13,True,0],a
            hit('Check in ·',False);hit('Resident services · 311',False);assert q("visit393().checked&&current().arg.kiosk393&&fit349()===0")
            q("handUnit().data.charge=0;redraw();0");hit('Offices');assert q("!!$('list393')&&fit349()===0")
        print('PASS ·', 'handset' if touch else 'desktop & terminal','directory, appointment, Calendar, website, changes, check-in rules')
    finally:pg.close()

if __name__=='__main__':
    try:run(True);run(False);assert not errors,errors
    finally:browser.close();pl.stop()
