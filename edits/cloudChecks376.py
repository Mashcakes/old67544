"""Touch and window tests for native phone backups, including interruption."""
from cityChecks349 import open_city,pl,browser,errors
import sys


def handoff():
    pg,q=open_city(True);pg.set_default_timeout(7400);panel=pg.locator('#panel')
    def tap(n,role='button'):panel.get_by_role(role,name=n,exact=True).first.tap()
    def wait(text):panel.get_by_text(text,exact=True).first.wait_for()
    def check(n):
        if '--shots' in sys.argv:pg.wait_for_timeout(180);pg.screenshot(path='.tmp/'+n+'376.png')
        a=q('''let el=$('panel').querySelector('.scroll305');[fit349(),el.scrollWidth-el.clientWidth,frame54()]''');assert a==[0,0,0],(n,a)
    try:
        q('''G.flags.motives=G.flags.rent=false;enter349('home');let d=handUnit().data;d.apps.push('Tally','Playbay');d.light170=84;d.wifi170=false;show('phone');0''');tap('FruitCloud');wait('Allow cellular data');check('data');assert panel.get_by_role('button',name='Back up now').is_disabled()
        tap('Allow cellular data');tap('Back up now');tap('Cancel backup');assert q('!web43().fruit.copy&&!current().arg.saving376')
        tap('Back up now');q('handUnit().data.save=true;0');wait('Backup interrupted. Check your connection and try again.');assert q('!web43().fruit.copy')
        q('handUnit().data.save=false;redraw();0');tap('Back up now');wait('Backup complete.');check('saved');tap('Phone backup');tap('Nightly backup','switch');tap('Back up before switching','switch');tap('Back');tap('Nimbus');tap('Nimbus plan');tap('Subscribe');tap('Save app list');wait('App list saved to Nimbus.');check('savedList')
        a=q('''closeAll();let m=G.modern;m.phones.moto=loadMachine({apps:['Satchel']},false);m.phone='moto';let e=reload54();show('phone');[e,G.cash,handUnit().model.os,web43().fruit.auto,G.modern.phones.leaf.night376]''');assert a==[0,8495,'droid',False,True],a
        tap('Droid Link');tap('Nimbus');check('isolated');assert 'only available on FruitOS' in panel.inner_text() and 'FruitPhone SE' not in panel.inner_text();tap('Shared drive');assert q("current().arg.shelf261")=="nimbus";tap('Back');tap('Save app list');wait('App list saved to Nimbus.')
        q('''closeAll();let m=G.modern;m.phones.pixel=loadMachine({apps:[],paper:1,transfer230:{key:'Tally',paused:true,pct:.32}},false);m.phone='pixel';show('myCloud',{tab:'nimbus'});0''');tap('Motorolla Road G');tap('Continue');tap('Restore');check('queued');tap('Open Play Market');assert q("JSON.stringify(pending235(handUnit()))==='[\"Tally\",\"Satchel\"]'&&handUnit().data.transfer230.pct===.32&&handUnit().data.paper===1")
        q('''closeAll();let m=G.modern;m.phones.lime=loadMachine({apps:['Playbay'],paper:3,transfer230:{key:'Soundwave',paused:true,pct:.23},light170:96},false);m.phone='lime';show('myCloud');0''');tap('Phone backup');tap('FruitPhone SE');check('select');tap('Clear all');tap('Tally','checkbox');tap('Wallpaper & preferences','switch');tap('Continue');tap('Cancel');tap('Continue');tap('Restore');tap('Done');tap('FruitPhone SE');tap('Clear all');tap('Continue');tap('Restore');tap('Done')
        a=q('''let d=handUnit().data;[d.apps,d.transfer230.wait235,d.light170,d.wifi170,d.paper,!d.night376,frame54()]''');assert a==[['Playbay'],['Tally'],84,False,0,True,0],a
        tap('Allow cellular data');tap('FruitPhone SE');tap('Delete backup');tap('Delete');a=q('''let c=web43().fruit.copy,r=reload54(),d=handUnit().data;[!c,r,d.transfer230.pct,d.transfer230.wait235,net36().lists375.fruit.length,net36().lists375.droid.length]''');assert a==[True,0,.23,['Tally'],1,1],a
        print('PASS · store icons, data permission, cancel, saver, bill, mixed-OS Nimbus, subset & preferences, queues, source deletion, reload')
        a=q('''let m=G.modern;m.phone='leaf';let d=handUnit().data;G.h=23.94;advance(.28,p);let wait=!web43().fruit.copy;d.wifi170=true;advance(.17);let unplugged=!web43().fruit.copy;advance(.17,p);let c=web43().fruit.copy;d.apps.push('Soundwave');advance(2.5,p);let once=c===web43().fruit.copy;let e=reload54();advance(.21,p);let b=web43().fruit.copy;[wait,unplugged,once,!!c,e,G.day,d.last376,b?.day,b?.apps.includes('Soundwave'),frame54()]''');assert a==[True,True,True,True,0,2,2,2,False,0],a
        print('PASS · nightly backup waits for Wi-Fi, runs while charging, once per night through reload')
    finally:pg.close()


def screens():
    pg,q=open_city(True)
    try:
        q('''G.flags.rent=false;enter349('home');net36().plan.vault.until=20;G.modern.phones.flip=loadMachine({apps:['Tally','Playbay','Vylo']},false);
        window.scan376=(id,pc=false)=>{closeAll();let m=G.modern;if(!pc)m.phone=id;else{m.pc=id;let d=m.desks[id]??=loadMachine({},true);d.place300='desk:home:0';show('computer');if(!workspace83())return ['desktop',current()?.id];openApp83(current().arg,'cloud')}
        let u=handUnit(pc),issues=[];if(!pc){save375(u,true);backupMobile43(true)}
        for(const tab of ['sync','backups','notes','photos','nimbus','devices','restore']){const source=web43()[osOf43(u)].copy;show('myCloud',{tab,pc,source});let panel=$('panel'),el=panel.querySelector('.scroll305');if(!el||el.clientHeight<75||fit349()>0||el.clientWidth<el.scrollWidth||/undefined|NaN/.test(panel.innerText))issues.push([tab,el?.clientHeight,el?.scrollWidth,el?.clientWidth,fit349()]);back()}return issues};0''')
        for size in [(320,568),(812,375),(375,812),(1200,800)]:
            pg.set_viewport_size({'width':size[0],'height':size[1]});pg.wait_for_timeout(100)
            for k in ['leaf','flip','harbor','miniM','grove']:
                a=q('scan376("'+k+'",'+('false' if k in ['leaf','flip'] else 'true')+')');assert not a,(size,k,a)
        print('PASS · 140 layouts: 7 account screens × 4 viewport sizes × FruitOS, DroidOS, WinBox, MacFruit and Fernix')
    finally:pg.close()

if __name__=='__main__':
    try:handoff();screens();assert not errors,errors
    finally:browser.close();pl.stop()