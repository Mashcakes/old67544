"""Test the shared city cameras, both device families, offline drafts and paper copies."""
from cityChecks349 import open_city,browser,pl,errors
import sys


def photos():
    pg,q=open_city(True);pg.set_default_timeout(9000);panel=pg.locator('#panel')
    def tap(n,role='button'):panel.get_by_role(role,name=n,exact=True).first.tap()
    def shot(n):
        if '--shots' in sys.argv:pg.wait_for_timeout(360);pg.screenshot(path='.tmp/'+n+'378.png')
        assert q('fit349()===0&&frame54()===0')
    try:
        q('''rate=0;G.flags.motives=G.flags.rent=false;enter349('home');show('phone');let m=G.modern;m.phones.lime=loadMachine(null,false);m.phones.moto=loadMachine(null,false);
        window.flip378=(id)=>{closeAll();G.modern.phone=id;let u=handUnit();show('myCloud',{tab:'photos'});return [roll378(u).length,waiting378(u).length,cameraRoll378(u).length,photoSpace378(u),fit349(),frame54()]};0''');tap('FruitCloud');tap('Photos');tap('Sync photos','switch');tap('Open Camera');tap('Take photo');tap('Exit camera');shot('local')
        a=q('''let t=net36().album[0];window.caption378=t.caption;[t.shot237.device,t.synced378,flip378('lime'),flip378('moto'),flip378('leaf')]''');assert a==['leaf',False,[0,0,0,4,0,0],[0,0,0,4,0,0],[1,1,1,4,0,0]],a
        q('handUnit().data.wifi170=false;0');tap('Sync photos','switch');assert panel.get_by_role('button',name='Sync now').is_disabled();tap('Allow cellular data');tap('Sync now');panel.locator('.grid378 button').tap();tap('Add to favorites');tap('Use as wallpaper');tap('Back');tap('Favorites');shot('favorite');panel.locator('.grid378 button').tap();tap('Save to Jotpad');tap('Save note')
        # Since 452, successfully hosted originals use zero camera slots,
        # even on the source phone. They are not additional offline copies.
        a=q('''let v=wall238(handUnit());let r=reload54(),t=net36().album[0];let a=flip378('lime');return378=[r,v.caption===t.caption,t.favorite378,!!G.paper228.cards.find(k=>k.photo===t.photo),a,flip378('moto'),flip378('leaf')]'''.replace('return378=',''));assert a==[0,True,True,True,[1,0,0,3,0,0],[0,0,0,4,0,0],[0,0,0,3,0,0]],a
        q('''handUnit().data.wifi170=true;net36().plan.vault.until=40;redraw();0''');panel.locator('.grid378 button').tap();tap('Send with Satchel');tap('Upload to Nimbus');panel.get_by_role('button',name='Download .bag').wait_for();tap('Back');assert q('current()?.arg?.image378?.caption===caption378')
        q('''G.paper228.cards=G.paper228.cards.filter(v=>!v.photo);flip378('moto');closeAll();show('myCloud',{tab:'nimbus'});0''');tap('Shared drive');panel.locator('.row261').first.tap();tap('Review & restore');panel.get_by_role('button',name='Add to Jotpad').wait_for();shot('print');tap('Add to Jotpad');assert q('G.paper228.cards[0].photo===net36().album[0].photo&&!roll378().length&&G.cash===8500')
        q('''flip378('moto');0''');tap('Open Camera');tap('Take photo');tap('Exit camera');assert q('roll378().length===1&&net36().album.length===2');q('''flip378('lime');0''');panel.locator('.grid378 button').tap();tap('Delete photo');tap('Cancel');assert q('net36().album.length===2');tap('Delete photo');tap('Delete');a=q('''let r=reload54();[r,roll378().length,net36().album.length,handUnit(false,'leaf').data.wall238,!!G.paper228.cards[0].photo,flip378('moto')]''');assert a==[0,0,1,'',True,[1,0,0,9,0,0]],a
        print('PASS · actual shutters, sync switch & data approval, same-OS library, wallpaper, favorites, cross-platform print-only share, scoped deletion, saves')
        a=q('''closeAll();let s=G.modern,u=handUnit(),v=net36().album[0];net36().plan.vault.until=0;for(let i=0;i<3;i++)capture378(u,v);s.phones.pixel=loadMachine(null,false);s.phone='pixel';let b=flip378('pixel');capture378(handUnit(),{...v,shot237:{...v.shot237,device:'pixel'}});let held=waiting378(handUnit()).length;closeAll();advance(.15);let once=waiting378(handUnit()).length;net36().plan.vault.until=3;advance(.15);let count=waiting378(handUnit()).length;wipePhone261('moto');delete s.phones.moto;let r=reload54();[b,held,once,count,r,flip378('pixel'),net36().album.filter(t=>t.wiped378).length]''');assert a==[[4,0,0,0,0,0],1,1,0,0,[5,0,0,5,0,0],4],a
        a=q('''const v=net36().album[0];const legacy=readLibrary378([{photo:v.photo,caption:'Early'},{photo:v.photo,caption:'Taken',shot237:v.shot237},null,{photo:'invalid'}],'leaf');[legacy.map(i=>[i.source378,i.synced378]),frame54()]''');assert a==[[['leaf',True],['pixel',True]],0],a
        print('PASS · full cloud vs local camera, retry after renewal, traded source, legacy attribution and malformed records')
    finally:pg.close()


def notes():
    pg,q=open_city(True);pg.set_default_timeout(8100);panel=pg.locator('#panel')
    def tap(n,role='button'):panel.get_by_role(role,name=n,exact=True).first.tap()
    def save(text):panel.get_by_label('Device note').fill(text);tap('Save note')
    def text():return panel.get_by_label('Device note').input_value()
    try:
        q('''rate=0;G.flags.motives=G.flags.rent=false;enter349('home');const m=G.modern;m.phones.air=loadMachine(null,false);m.phone='air';let pc=m.desks.air=loadMachine(null,true);pc.place300=carried300();m.pc='air';
        window.pc378=()=>{closeAll();show('computer');openApp83(workspace83().arg,'cloud');go376(handUnit(true),current().arg,'notes',{rail:true});return [current().id,!!$('windowPane83'),fit349(),frame54()]};show('myCloud',{tab:'notes'});0''');save('Map the ferry');tap('Sync notes','switch');assert text()=='';save('Private to phone');tap('Sync notes','switch');assert text()=='Map the ferry';tap('Upload from Jotpad');panel.get_by_role('checkbox').first.tap();tap('Upload to FruitCloud');assert q("web43().fruit.clips268.length===1&&current().arg.tab==='notes'")
        pg.set_viewport_size({'width':1100,'height':750});assert q('pc378()')==['myCloud',True,0,0];assert text()=='Map the ferry';tap('Sync notes','switch');assert text()=='';save('Private to notebook');tap('Sync notes','switch');tap('Use local text');assert text()=='Private to notebook';tap('Save note');panel.locator('.cloud268 .tile').first.tap()
        if '--shots' in sys.argv:pg.wait_for_timeout(360);pg.screenshot(path='.tmp/clip378.png')
        tap('Delete');tap('Delete');assert q("!web43().fruit.clips268.length&&G.paper228.cards.length===1&&!!$('windowPane83')")
        a=q('''let e=reload54(),a=web43().fruit;let p=pc378();closeAll();wipePhone261('air');[e,p,a.note,a.local.air,a.local['pc:air'],web43().droid.note,frame54()]''');assert a==[0,['myCloud',True,0,0],'Private to notebook',None,'Private to notebook','',0],a
        print('PASS · FruitPhone Air and FruitBook Air local notes, opt-in copy, upload, notebook sheet, delete, reload and wipe isolation')
    finally:pg.close()

if __name__=='__main__':
    try:photos();notes();assert not errors,errors
    finally:browser.close();pl.stop()
