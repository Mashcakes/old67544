"""Keep paper, files, browser sessions, and desktop stickies consistent."""
from filmChecks import city,pl,browser,errors
from deviceChecks import setup
from profileChecks import extract,cloud_item
import io,sys,re
from PIL import Image


def run():
    a,q=city((350,772),True);p=a.locator('#panel');a.set_default_timeout(4800)
    def tap(n):p.get_by_role('button',name=n,exact=True).first.tap()
    def shot(n):
        assert q('fit235()')==[0,0,0]
        if '--shots' in sys.argv:a.wait_for_timeout(214);a.screenshot(path=f'.tmp/ex268{n}.jpg',quality=89)
    def go():return q('walk267()')
    def search(s):p.locator('#find43').fill(s);p.locator('#find43').press('Enter')
    def file(name,data,t='text/plain'):return {'name':name,'buffer':data,'mimeType':t}
    try:
        q(setup+'''visitAt(L.home);enterLot('home');closeAll();G.flags.rent=false;handUnit().data.apps.push('Satchel');visitNet43();
        window.walk267=()=>{let i=0;while(!ui.length&&p.q.length&&++i<700)simulate(.05);return [p.lot,current()?.id,gl.getError()]};
        window.paper267=name=>G.paper228.cards.find(t=>t.title===name);''')
        search('jobs.pcity');assert q("$('find43').value")=="workboard.job"
        search('transit.state/b3');tap('Save site');tap('New tab');search('https://www.parks.ass/pelican/?id=3');tap('Save to Jotpad');tap('Save note')
        assert q('''closeAll();let e=reload54();visitNet43();[e,web43().favorites,handUnit().data.tabs266]''')==[0,['transit/b3'],['transit/b3','parks/pelican']]
        p.get_by_text('Reopen last session',exact=False).tap();assert q("$('find43').value")=="parks.ass/pelican"
        p.locator('#find43').fill('coast.w');p.locator('#find43').press('ArrowDown');p.locator('#find43').press('Enter');assert q("$('find43').value")=="coast.war"
        check=q('''const page=current().arg,keys=[...Object.keys(hosts266),...Object.entries(pages266).flatMap(([key,paths])=>paths.map(a=>key+'/'+a))],issues=[];
        for(const k of keys){const t=page266(k),url=address266(t.site,t.section);netSearch43(page,url);
         if(token266(here84(page))!==k||$('find43').value!==url||/undefined|NaN|pcity/.test($('panel').innerText)||fit235().some(Boolean))issues.push(k)}
        [keys.length,issues,!!resolve266('city.state.evil'),gl.getError()]''')
        assert check[0]>=41 and check[1:]==[[],False,0],check
        print('PASS ·',check[0],'addresses, old link, bookmark, tab group, keyboard completion, clipping and reload',flush=True)
        q("closeAll();show('jots228')");tap('Import');picker=p.locator('#files268');picker.set_input_files(file('junk.txt',b'\0\x12\x04'));p.locator('[role=alert]').wait_for()
        stream=io.BytesIO();Image.new('RGBA',(1100,440),(132,183,122,153)).save(stream,format='PNG')
        picker.set_input_files([file('Travel.md',b'- [x] transit.state/b3\n- [ ] Cedar Run'),file('Local.png',stream.getvalue(),'image/png'),file('Report.txt',b'abc '*144)])
        p.get_by_text('Add to Jotpad',exact=True).wait_for();shot('preview');tap('Add to Jotpad')
        assert q("[paper267('Travel').checks,paper267('Local').photo.startsWith('data:image/jpeg'),G.paper228.cards.length]")==[[True,False],True,6]
        tap('Travel');tap('transit.state/b3');assert q("$('find43').value")=="transit.state/b3";q('back()');tap('Share');shot('share')
        p.get_by_text('Back up .bag',exact=True).tap()
        raw,parts=extract(cloud_item(a));sheet=parts['notes/01-Travel.identity'];assert 'board' not in sheet and sheet['checks']==[True,False] and len(parts)==2
        p.get_by_text('Upload to FruitCloud',exact=True).tap();assert q('web43().fruit.clips268.length')==1
        assert q("closeAll();let e=reload54();web43().fruit.sync=false;show('exchange268',{one:paper267('Travel').id,pick:true});[e,web43().fruit.clips268[0].body===paper267('Travel').body]")==[0,True]
        assert p.get_by_role('button',name='Upload to FruitCloud').is_disabled();q("web43().fruit.sync=true;closeAll();show('transfer',{import:true})")
        p.locator('#savefile').set_input_files(file('travel.bag',raw,'application/zip'));tap('Review import');p.get_by_text('Matching copy',exact=True).wait_for();assert p.get_by_role('button',name='Add to Jotpad').is_disabled();p.get_by_label('Travel',exact=True).tap();tap('Add to Jotpad')
        assert q("[G.paper228.cards.length,G.cash,paper267('Travel').board]")==[7,8500,0]
        print('PASS · invalid file, checklist & image, split text, shared copy, independent .bag, duplicate and note-only import',flush=True)
        a.set_viewport_size({'width':1102,'height':719});q("closeAll();handUnit(true).data.apps.push('Satchel');show('computer');openApp83(workspace83().arg,'jotpad')");tap('Travel');tap('Pin to desktop');tap('Minimize');shot('desk');tap('Open sticky · Travel');tap('Share');p.get_by_text('Pack in Satchel',exact=True).tap();tap('Compress');p.get_by_text('1 archive',exact=True).wait_for();p.locator('.row261').first.tap();tap('View contents');p.get_by_text('01-Travel.identity',exact=True).wait_for()
        assert q('''closeAll();let e=reload54();show('computer');[e,!!$('sticky268'),handUnit(true).data.pins268.length,web43().fruit.clips268.length,web43().droid.clips268.length]''')==[0,True,1,1,0]
        tap('Unpin from desktop');assert not p.locator('#sticky268').count()
        print('PASS · desktop sticky, Satchel file on PC, isolation, minimization and persistence',flush=True)
        q("closeAll();show('jots228',{surfaces:true})");p.locator('.install267 summary').tap();p.locator('.install267 button:enabled').first.tap();tap('Install · $12');assert go()==['home','jots228',0];tap('New sticky');p.locator('#jotTitle228').fill('Lunch');tap('Post note');shot('cork')
        assert q("closeAll();let e=reload54();[G.cash,e,board228(paper267('Lunch'))?.k,gl.getError()]")==[8488,0,'divider',0]
        q('''exitLot();closeAll();G.property.deeds.addr931='house';G.property.home='addr931';applyTitles();visitAt(L.addr931);enterLot('addr931');closeAll();visitBoard228(board228(paper267('Lunch')))''');go()
        def carry():
            tap('Lunch');tap('Move');p.get_by_role('button',name='Desk 1 · 4F').tap();tap('Empty spot 4')
        carry();assert q('''simulate(.05);cancel159(0);if(current()?.id==='confirm')current().arg.fn();closeAll();let c=paper267('Lunch');visitBoard228(board228(c));board228(c)?.k''')=='divider';go();carry();assert go()==['addr931F4','jots228',0]
        v=q("closeAll();let e=reload54(),c=paper267('Lunch');[e,c.slot,floor267(board228(c)),G.cash,gl.getError()]");assert v==[0,3,'addr931F4',8488,0],v
        print('PASS · hang pinboard, post, interrupt, carry to 4F, six-slot position and reload')
    finally:a.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()