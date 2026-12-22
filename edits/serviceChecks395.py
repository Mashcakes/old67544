"""Physical supply districts, address picker and work orders. No network calls."""
from cityChecks349 import open_city,pl,browser,errors


def service():
    pg,q=open_city(True);panel=pg.locator('#panel');pg.set_default_timeout(8500)
    def hit(t,exact=False):panel.get_by_role('button',name=t,exact=exact).first.tap()
    try:
        a=q('''rate=0;G.flags.motives=G.flags.biology=G.flags.rent=false;handUnit().data.apps.push('Government');openMap('home');const ctx=document.createElement('canvas').getContext('2d');let n=0,bad=[];
        for(let q of Object.values(L))if(pin395(q)&&!q.parent67)for(let w of [false,true]){n++;const y=supply164(q,w);if(!ctx.isPointInPath(cell394(y),q.x,q.z))bad.push(q.id)}[n,bad,frame54()]''');assert a[0]>1400 and a[1:]==[[],0],a
        hit('Service map');hit('Water',True);hit('Zoom in');hit('Zoom in');pg.locator('#drawing394').tap(position={'x':131,'y':88})
        a=q('''const s=current().arg.civic393;[s.zoom>4,s.layer,s.loc.n.startsWith('Pin'),!!$('city393').querySelector('.blue394'),fit349(),frame54()]''');assert a==[True,'water',True,True,0,0],a
        hit('Show entire city');pg.locator('#lookup394').fill('750 Orange Ave');hit('Palmera City Hall');assert q("current().arg.civic393.loc.id")== 'civicHall'
        hit('Report water issue');hit('Review request');hit('Submit request')
        a=q('''let t=mine395()[0];[t.kind,t.source,t.loc.id,!!ticket372(supply164(L.civicHall,true)),fit349(),frame54()]''');assert a==['water','check','civicHall',False,0,0],a
        hit('Add a note');pg.get_by_label('Additional information').fill('Only the ground floor.');hit('Send note')
        a=q('''closeAll();advance(.43);[reload54(),mine395()[0].stage,mine395()[0].extra[0].note,frame54()]''');assert a==[0,3,'Only the ground floor.',0],a
        print('PASS · district polygon parity, Atlas → 311, tap/zoom/address, check without cutting service, reply & reload')
        a=q('''window.z395=supply164(homeLot(),false);const gate=L[z395.id];visitAt(gate);break372(z395);window.end395=ticket372(z395).end;open393();[outage114(),fit349(),frame54()]''');assert a==[1,0,0],a
        hit('Service map');hit('Report power outage');hit('Review request');hit('Submit request');
        a=q('''let r=mine395()[0],e=ticket372(z395),t=e.end;report372(z395,e);[e.filed,t<end395,e.end===t,r.end===t,r.source,r.station===z395.id,!!duplicate395({kind:'power',loc:homeLot()}),fit349(),frame54()]''');assert a==[True,True,True,True,'grid',True,True,0,0],a
        a=q('''closeAll();let snap=reload54(),end=ticket372(z395).end;advance(end-now()+.03);let z=mine395()[0];[snap,z.stage,z.out.includes('restored'),outage114(),reload54(),mine395().length,frame54()]''');assert a==[0,3,True,0,0,2,0],a
        q('''G.flags.rent=true;Object.assign(G.grid114,{mode:2,start:now()-.1,end:now()+1.6,reported:false});open372();0''');hit('Report interruption')
        a=q('''let t=G.grid114.end;closeAll();let v=mine395()[0];advance(.8);[v.source,t===v.end,v.stage,frame54()]''');assert a==['meter',True,3,0],a
        print('PASS · real district report and planned household work, single repair time, no duplicate on restore')
    finally:pg.close()


def streets():
    pg,q=open_city();panel=pg.locator('#panel');pg.set_default_timeout(7800)
    def hit(t,exact=False):panel.get_by_role('button',name=t,exact=exact).first.click()
    try:
        q("rate=0;G.flags.rent=G.flags.motives=false;show('cityCamera');0");hit('Take photo');q("closeAll();follow266('city');0");hit('Report a problem');hit('Pothole');hit('Change');pg.locator('#lookup394').fill('City Hall');hit('Palmera City Hall');hit('Use selected location');hit('Review request');assert panel.get_by_role('alert').is_visible()
        pg.get_by_label('Description',exact=True).fill('Near the <east> door & by the hydrant.');hit('Attach photo');panel.locator('.photos395 button').first.click();hit('Review request');hit('Submit request');
        a=q('''let r=mine395()[0];[r.loc.id,r.copy.length>1200,r.note.includes('<east>'),r.via,r.stage,here84(current().arg).section,fit349(),frame54()]''');assert a==['civicHall',True,True,'city.state',0,'ticket',0,0],a
        hit('Withdraw');hit('Keep request');hit('Withdraw');hit('Confirm withdrawal');hit('Home',True);hit('Report a problem');hit('Streetlight out');pg.get_by_label('Description',exact=True).fill('No light on the corner.');hit('Review request');hit('Submit request')
        a=q('''closeAll();let snap=reload54(),[r,v]=mine395();advance(.28);let f=r.stage;advance(r.end-now()+.008);let last=G.messages.filter(t=>t.from==='Public lighting');[snap,f,r.stage,v.stage,pins395().length,!!v.copy,last.length>=1,frame54()]''');assert a==[0,1,3,4,1,True,True,0],a
        a=q('''let m=read395(G,{items:[null,{owner:p.id},...mine395(),...mine395()]});[nextWork395(4*24+17.25,2),m.items.length,frame54()]''');assert a==[175,2,0],a
        print('PASS · browser, input review, original photo, note, cancellation, weekends, timed completion, malformed import')
    finally:pg.close()

if __name__=='__main__':
    try:service();streets();assert not errors,errors
    finally:browser.close();pl.stop()
