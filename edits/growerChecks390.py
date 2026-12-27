"""Use the real walk, plot, inventory and receiving jobs, including failure paths."""
from cityChecks349 import open_city,pl,browser,errors


def run():
    pg,q=open_city(True);panel=pg.locator('#panel')
    def tap(text):panel.get_by_role('button',name=text).first.tap()
    try:
        q('''rate=0;G.flags.rent=G.flags.weather=G.flags.biology=G.flags.motives=false;visitAt(L.orchard);closeAll();G.inv.seed=3;show('place',{id:'orchard'});
        window.arrive390=()=>{let n=0;while(walkTarget&&n++<345)simulate(.05);return !walkTarget&&p.q.length===1};0''')
        tap('Growers');tap('Sow seeds');assert q('arrive390()');assert q('cancel159(0);[G.inv.seed,grow390().rows[0],frame54()]')==[3,None,0]
        for i in [0,2,1]:
            a=q(f'''closeAll();approach390({i},'sow',null);let done=arrive390();let d=dist(p,stand390({i}));drain349();[done,d<.48,grow390().rows[{i}]?.wet,fit349(),frame54()]''');assert a==[True,True,56,0,0],a
        a=q('''trash373().compost=1;redraw(true);G.inv.seed''');assert a==0,a
        tap('Add compost');q('drain349();0');tap('Water');a=q('''drain349();const b=grow390().rows[1];[b.wet,b.mulch,trash373().compost,reason390(1,'drink',b),reload54(),grow390().rows[1].mulch,frame54()]''');assert a==[98,True,0,'Watered today.',0,True,0],a
        print('PASS · approach all three beds, interrupted planting, sow, compost, water, daily lock & save')
        a=q('''closeAll();const g=grow390();g.rows[0].wet=g.rows[2].wet=0;G.weather='Clear';for(let i=0;i<3;i++){G.day++;dawn390();dawn390()}const dead=dead390(g.rows[2],2);G.weather='Rain';G.day++;dawn390();G.h=11;const b=g.rows[1];[b.age,dead,ready390(b,1),frame54()]''');assert a==[4,True,True,0],a
        a=q('''G.inv.water=110;let issue=reason390(1,'pick',grow390().rows[1]);G.inv.water=0;show('field390',{i:1});[issue,fit349()]''');assert a==['Free 4 L in your bag.',0],a
        tap('Pack a case');a=q('''arrive390();drain349();[G.inv.case390,grow390().rows[1],reload54(),G.inv.case390,frame54()]''');assert a==[1,None,0,1,0],a
        a=q('''enter349('cannery');G.freight374.cold=220;sell390();const queued=p.q.length;G.freight374.cold=58;show('dock374',{id:'cannery'});[queued,G.inv.case390,offer390(),G.cash]''');assert a[:2]==[0,1],a
        tap('Sell one case');b=q('''drain349();sell390();let cases=G.freight374.cold;[p.q.length,cases,G.cash,G.inv.case390,reload54(),grow390().earned,grow390().sold,fit349(),frame54()]''');assert b==[0,59,a[3]+a[2],0,0,a[2],1,0,0],b
        print('PASS · dry/wet days, no double aging, lost crop, full bag, harvest, full dock hold, single paid delivery and reload')
    finally:pg.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()
