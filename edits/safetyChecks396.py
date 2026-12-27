"""A written 311 submission, a witnessed call and a 911 conversation are distinct."""
from cityChecks349 import open_city,pl,browser,errors


def reports():
    pg,q=open_city(True);panel=pg.locator('#panel');pg.set_default_timeout(8300)
    def hit(s,exact=False):panel.get_by_role('button',name=s,exact=exact).first.tap()
    try:
        q("rate=0;G.flags.motives=G.flags.rent=G.flags.biology=G.flags.streetLife=false;handUnit().data.apps.push('Government');follow266('city/police');0")
        hit('Report a crime');pg.get_by_label('Incident type').select_option('lost');pg.get_by_label('Approximate time').select_option('10')
        pg.get_by_label('What happened?').fill('Missing red bag left on the bleachers.')
        hit('Open City Hall');assert q("current().id==='hall393'&&current().arg.civic393.draft.note.includes('red bag')")
        hit('Review report');assert 'Confirm' in panel.get_by_role('alert').inner_text();panel.get_by_role('checkbox').tap();hit('Review report');hit('File report')
        a=q('''const r=mine395()[0];[r.topic,r.occur,r.via,id395(r),pins395().length,marks396().length,G.local.reported,G.local.log.length,fit349(),frame54()]''');assert a==['lost',10,'City Hall mobile','PD-00001',0,0,0,0,0,0],a
        panel.locator('.row393').filter(has_text='Map').first.tap();assert 'red bag' not in panel.inner_text()
        a=q('''closeAll();advance(5.6);const a=mine395()[0],e=logDispatch('Theft',outside(),{target:p.id,local:true,statements:[]});open393('police');[state395(a),pending396().length,marks396().length,fit349(),frame54()]''');assert a==['Recorded',1,0,0,0],a
        hit('Theft');pg.get_by_label('What happened?').fill('Cash missing after the crowds left.');panel.get_by_role('checkbox').tap();hit('Review report');hit('File report')
        a=q('''let e=G.local.log[0],r=mine395()[0];[e.playerReport,e.reported,e.statements.length,r.event===e.id,G.local.reported,!!duplicate395(r),pending396().length,marks396().length,pins395().length,fit349(),frame54()]''');assert a==[True,True,1,True,1,True,0,1,0,0,0],a
        panel.locator('.row393').filter(has_text='Map').first.tap();assert 'Cash missing' not in panel.inner_text() and 'Theft' in panel.inner_text()
        a=q('''closeAll();let n=reload54(),e=logDispatch('Vandalism',outside(),{witnessed:true,local:true,actorKey:'citizen',statements:[]});const t=pending396().length,s=reload54();second54();[n,t,s,p.id,G.local.log.at(-1).saw396,pending396().length,mine395().length,marks396().length,G.heat,G.local.reported,frame54()]''');assert a==[0,1,0,'nia','me',0,0,1,0,1,0],a
        print('PASS · mobile browser → app draft, validation, private intake, actual statement, public block, resident isolation and reload')
    finally:pg.close()


def dispatch():
    pg,q=open_city();panel=pg.locator('#panel')
    def hit(s):panel.get_by_role('button',name=s).first.click()
    try:
        q('''rate=0;G.flags.motives=G.flags.rent=false;enter349('civicHall');handUnit().data.charge=0;window.witness396=logDispatch('Vehicle damage',outside(),{local:true,witnessed:true,actorKey:'guest',statements:[]});open393('police');0''')
        hit('911 · Help phone');hit('Call 911');assert q('current().arg.dial219&&handUnit().data.charge===0&&fit349()===0')
        hit('End call');hit('End session');hit('Vehicle damage');pg.get_by_label('What happened?').fill('One car was backing into a parked van.');panel.get_by_role('checkbox').click();hit('Review report');hit('File report')
        a=q('''const e=witness396;[e.playerReport,e.reported,!!e.statements[0].person,handUnit().data.charge,mine395()[0].via,G.heat,G.fines.length,frame54(),fit349()]''');assert a==[True,True,False,0,'Service terminal',0,0,0,0],a
        print('PASS · counter help phone with dead battery, witness without identification, no automatic penalty')
    finally:pg.close()

if __name__=='__main__':
    try:reports();dispatch();assert not errors,errors
    finally:browser.close();pl.stop()
