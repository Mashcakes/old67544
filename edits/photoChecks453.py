"""Use the game shutter, transfer rules and save format, not a second album."""
from cityChecks349 import open_city,browser,pl,errors


def run(fruit=True):
    page,q=open_city(True);pane=page.locator('#panel');page.set_default_timeout(12000)
    def tap(name,role='button'):
        pane.get_by_role(role,name=name,exact=True).first.tap()
    def count():
        return q('''[collection378().length,roll378().length,cameraRoll378().length,waiting378(handUnit()).length,room121(),photoSpace378(handUnit()),fit349(),frame54(0)]''')
    try:
        if not fruit:
            page.set_viewport_size({'width':320,'height':568});q("G.modern.phones.moto=loadMachine(null,false);G.modern.phone='moto';0")
        q("enter349('home');handUnit().data.photoSync378=false;show('cityCamera');0")
        for _ in range(5):tap('Take photo')
        assert count()==[4,4,4,4,4,4,0,0], count()
        tap('Camera roll');tap('Photo sync');tap('Sync photos','switch')
        assert count()==[4,4,4,4,4,4,0,0]
        tap('Sync now');assert '4 phone slots freed' in pane.inner_text()
        assert count()==[4,4,0,0,4,0,0,0], count()
        tap('Open Camera');tap('Take photo');tap('Camera roll')
        assert count()==[5,5,1,1,4,0,0,0], count()
        pane.locator('.roll121 button').nth(2).tap();tap('Keep on phone')
        assert count()==[5,5,2,1,4,0,0,0]
        r=q('''window.offline453a=current().arg.pick452.caption;closeAll();const u=handUnit();u.data.wifi170=false;u.data.save=true;let before=collection378().map(v=>v.photo);const e=reload54();show('myCloud',{tab:'photos'});[e,collection378().every((v,i)=>v.photo===before[i]),roll378().some(v=>v.caption===offline453a)]''');assert r==[0,True,True],r
        assert count()==[5,2,2,1,4,0,0,0],count()
        pane.locator('.grid378 button').nth(1).tap();tap('Remove download');tap('Back')
        assert count()==[5,1,1,1,4,0,0,0],count()
        r=q('''const u=handUnit(),copy=collection378()[0];net36().plan.vault.until=42;let n=upload378(u);u.data.save=false;u.data.wifi170=true;redraw();[n,waiting378(u)[0]===copy]''');assert r==[0,True],r
        pane.locator('.grid378 button').first.tap();tap('Save to '+('FruitCloud' if fruit else 'Droid Link'))
        assert count()==[5,5,0,0,4,5,0,0],count()
        r=q('''closeAll();const u=handUnit(),src=collection378()[0];u.data.photoSync378=false;
        for(let i=0;i<4;i++)capture378(u,src);
        u.data.photoSync378=true;Object.assign(contract293(osOf43(u)),{tier:1,until:5});net36().plan.vault.until=0;
        let n=upload378(u),oldest=collection378().slice(0,4).map(v=>v.synced378),blocked=upload378(u);let e=reload54();[n,oldest,blocked,e]''')
        # Orchard+ holds six; Link One holds seven. The rest stay local.
        freed=1 if fruit else 2
        assert r==[freed,[False]*(4-freed)+[True]*freed,0,0],r
        assert count()==[9,9,4-freed,4-freed,4,0,0,0],count()
        print('PASS ·', 'FruitOS' if fruit else 'DroidOS','· full phone, offload, next shutter, cloud full, pin offline, remove, partial upload & reload',flush=True)
    finally:page.close()


if __name__=='__main__':
    try:run();run(False);assert not errors,errors
    finally:browser.close();pl.stop()