"""Account drives: real IndexedDB listings, payment sheets and desktop state."""
from cityChecks349 import open_city,pl,browser,errors
import sys


def drives():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(8000)
    def tap(name):panel.get_by_role('button',name=name,exact=True).first.tap()
    def rows(n):
        page.wait_for_function('n=>window.probe("!current().arg.job261&&!current().arg.loading261&&current().arg.rows261?.length==="+n)',arg=n)
        assert q('fit349()===0&&frame54()===0')
    def shot(name):
        if '--shots' in sys.argv:page.wait_for_timeout(360);page.screenshot(path='.tmp/'+name+'377.png')
    try:
        q('''G.flags.motives=G.flags.rent=false;enter349('home');saveGame(AUTO,true);show('myCloud');0''');tap('Drive');rows(0);tap('Device files');rows(0)
        for i,n in enumerate(('Apple 11','Late Shift','Apple 3'),1):
            tap('New archive');panel.get_by_label('Archive name').fill(n);tap('Compress');rows(i)
        panel.get_by_label('Sort files').select_option('name');tap('Grid view');shot('filegrid')
        assert panel.locator('.files377 b').all_text_contents()==['Apple-3.bag','Apple-11.bag','Late-Shift.bag']
        find=panel.get_by_label('Find a file');find.fill('MoOn');panel.get_by_text('No matching archives.').wait_for();find.fill('shIFt');assert panel.locator('.row261:visible').count()==1
        panel.locator('.row261:visible').first.tap();tap('Back');assert find.input_value()=='shIFt';panel.locator('.row261:visible').first.tap();tap('Upload to FruitCloud');rows(1);tap('All files');assert not find.input_value();tap('Storage plans')
        panel.get_by_text('1 of 24 files',exact=False).first.wait_for();tap('Subscribe');tap('Cancel');assert q('G.cash===8500&&!tier293("fruit")');tap('Subscribe');tap('Pay $3');shot('annual')
        a=q('''let f=contract293('fruit');[G.cash,tier293('fruit'),tier293('droid'),f.bills.length,f.until,fit349(),frame54()]''');assert a==[8497,1,0,1,31,0,0],a
        tap('Cancel plan');tap('End plan');tap('Keep plan');tap('Confirm change');tap('Yearly · 2 months free');tap('Change plan');tap('Confirm change');a=q('''let r=reload54(),f=contract293('fruit');let scheduled=[f.nextYear,f.year,f.next,G.cash];G.day=f.until;renew293();renew293();let paid=[G.cash,f.year,f.until];G.day=f.until;G.cash=0;renew293();renew293();[r,scheduled,paid,tier293('fruit'),f.bills.length,frame54()]''');assert a==[0,[True,False,1,8497],[8467,True,396],0,6,0],a
        assert q("listing261(path261(handUnit(),'cloud')).then(a=>a.length)")==1
        print('PASS · local game archives, list/grid, numeric sort, search, return, upload, quota, canceled, monthly, yearly & lapsed plan with file preservation')
    finally:page.close()


def desktop():
    page,q=open_city();panel=page.locator('#panel')
    try:
        a=q('''enter349('home');G.flags.rent=false;show('computer');openApp83(workspace83().arg,'cloud');let depth=ui.length;for(let i=0;i<4;i++)for(let tab of ['drive','backups','storage','photos','notes','devices','nimbus','sync'])go376(handUnit(true),current().arg,tab,{rail:true});[ui.length-depth,!!$('windowPane83'),fit349(),frame54()]''');assert a==[1,True,0,0],a
        panel.locator('.rail376').get_by_role('button',name='Storage').click();panel.get_by_role('button',name='Subscribe',exact=True).first.click()
        assert q("!!$('windowPane83')&&!!current().arg.decision377")
        panel.get_by_role('button',name='Pay $4').click();assert q("tier293('droid')===1&&tier293('fruit')===0&&G.cash===8496")
        a=q('''let u=handUnit(true);choose293(u,2,false);u.data.off370=true;current().arg.fn();let denied=!$('panel').querySelector('.suite376');closeAll();show('myCloud',{pc:true});[denied,tier293('droid'),G.cash,!$('panel').querySelector('.suite376'),frame54()]''');assert a==[True,1,8496,True,0],a
        a=q('''closeAll();let d=G.modern.desks.trail=loadMachine({},true);d.place300=carried300();G.modern.pc='trail';exitLot();visitAt(L.bus1);closeAll();show('computer');openApp83(workspace83().arg,'cloud');let e=$('panel').innerText;[e.includes('Local files'),e.includes('Offline'),!$('panel').querySelector('.tiles376')]''');assert all(a),a
        panel.get_by_role('button',name='Local files',exact=True).click();a=q('''[current().arg.shelf261,!!$('windowPane83'),net269(handUnit(true)),frame54()]''');assert a==['local',True,'Offline',0],a
        print('PASS · bounded desktop rail navigation, in-window payment, active OS only, power loss at confirmation and offline local files')
    finally:page.close()

if __name__=='__main__':
    try:drives();desktop();assert not errors,errors
    finally:browser.close();pl.stop()
