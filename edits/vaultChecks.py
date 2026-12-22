"""Phone / PC stores, Satchel volumes and in-game plan restrictions."""
from filmChecks import city,pl,browser,errors
from profileChecks import extract
from deviceChecks import setup
import sys


def run():
    page,q=city((374,800),True);page.set_default_timeout(6100);panel=page.locator('#panel')
    def tap(name):panel.get_by_role('button',name=name,exact=True).first.tap()
    def row():panel.locator('.row261').first.tap()
    def wait(n):
        page.wait_for_function('n=>window.probe("!!current()&&!current().arg.job261&&!current().arg.loading261&&current().arg.rows261?.length==="+n)',arg=n)
        assert q('fit235()')==[0,0,0]
    def shot(name):
        if '--shots' in sys.argv:page.wait_for_timeout(210);page.screenshot(path='.tmp/vault261'+name+'.jpg',quality=91)
    try:
        q(setup+'''visitAt(L.home);enterLot('home');closeAll();saveGame(AUTO,true);show('myCloud',{pc:false});
        window.set261=(pc,k,s)=>{closeAll();let m=G.modern,a=pc?m.desks:m.phones;const d=a[k]??=loadMachine({charge:40},pc);if(!d.apps.includes('Satchel'))d.apps.push('Satchel');if(pc){if(computerModels[k][2]==='book'){for(const u of units300())if(book300(u)&&u.data.place300===carried300())u.data.place300='shelf';if(!atShelf()||!fits300(k))throw Error('Pack the test notebook at home');d.place300=carried300()}m.pc=k}else m.phone=k;openPalm261(pc,s)};
        window.count261=(s='local',pc=false)=>listing261(path261(handUnit(pc),s)).then(a=>a.length);''')
        panel.get_by_text('Get Satchel',exact=True).tap();sku=panel.locator('[data-sku230="Satchel"]');sku.get_by_role('button',name='Get',exact=True).tap();sku.get_by_role('button',name='Open',exact=True).tap();wait(0)
        tap('New archive');panel.get_by_label('Archive name').fill('June 1');tap('Compress');tap('Cancel transfer');wait(0)
        assert q('count261()')==0
        tap('Compress');wait(1);shot('local');row();tap('Rename');panel.get_by_label('Archive name').fill('Shift 1');tap('Save name');wait(1);row()
        assert not panel.get_by_role('button',name='Download .bag').count()
        tap('Upload to FruitCloud');tap('Cancel transfer');assert q("count261('cloud')")==0
        tap('Upload to FruitCloud');wait(1)
        with page.expect_download() as d:tap('Download .bag')
        raw,files=extract(d.value);session=files['saves/Current.identity'];assert session['cash']==8500 and session['disk261']==q('G.disk261')==q('store.json(AUTO).disk261') and len(raw)<90000
        assert panel.get_by_role('button',name='Review & restore').count()==0
        tap('Save to device');wait(2);assert set(q('current().arg.rows261.map(t=>t.name)'))=={'Shift-1.bag','Shift-1-2.bag'}
        row();tap('Delete');tap('Delete');wait(1);row();tap('Review & restore');panel.locator('select').select_option(label='Slot 2 · empty');tap('Import');tap('Import');wait(1)
        assert q('store.json(slots181[2][0]).cash')==8500
        tap('All files');panel.locator('#open261').set_input_files({'name':'Exchange.zip','mimeType':'application/zip','buffer':raw});wait(2)
        key=q('G.disk261');b=q('let h=handUnit();closeAll();let e=reload54();[e,G.disk261,handUnit().data.apps.includes("Satchel")]');assert b==[0,key,True],b
        q("openPalm261(false)");wait(2);assert q('[diskUnits261(handUnit().data),handUnit().used]')==[.001,.871]
        print('PASS · store, cancel, create, rename, download, FruitCloud, duplicate copy, delete, restore, ZIP intake & reload',flush=True)
        q("handUnit().data.wifi170=false");row();btn=panel.get_by_role('button',name='Upload to FruitCloud',exact=True);assert btn.is_disabled();tap('Allow cellular data');assert btn.is_enabled()
        q('handUnit().data.save=true;redraw(true)');assert btn.is_disabled()
        q('handUnit().data.save=false;handUnit().data.charge=1;redraw(true)');assert btn.is_disabled()
        q('handUnit().data.charge=42;redraw(true)');tap('Nimbus');wait(0);panel.get_by_role('button',name='Nimbus ·',exact=False).tap();tap('Subscribe');assert q('planOn("vault")&&G.cash===8495')
        tap('Device');wait(2);row();tap('Upload to Nimbus');wait(1)
        q("set261(false,'moto','cloud')");wait(0);tap('Nimbus');wait(1);shot('nimbus');row();assert panel.get_by_role('button',name='Review & restore').count()==1;tap('Save to device');wait(1)
        q('net36().plan.vault.until=G.day;redraw(true)');row();assert panel.get_by_role('button',name='Upload to Nimbus').count()==0
        tap('Upload to Droid Link');wait(1);q("set261(false,'leaf','local');");wait(2)
        print('PASS · cellular opt-in, low power, expired subscription, Nimbus handoff, Droid Link and phone isolation',flush=True)
        page.set_viewport_size({'width':1098,'height':692});q("set261(true,'harbor','cloud')")
        assert q('''let a=!!p.q[0]?.touch315;frame54(8);cancel159(0);let e=frame54(15);
            [a,!!workspace83(),!!current(),p.q.length,here315(placed300(handUnit(true))),e]''')==[True,False,False,0,False,0]
        q("set261(true,'harbor','cloud')")
        # The stationary computer must be reached before its store is available.
        assert q('''let i=0;while(p.q[0]?.touch315&&!ui.length&&i++<260)simulate(.05);
            [!!workspace83(),here315(placed300(handUnit(true))),gl.getError()]''')==[True,True,0]
        wait(1);row();tap('Save to device');wait(1);shot('pc');row();tap('Upload to Droid Link');wait(2)
        q("set261(true,'pear','cloud')");wait(1);row();tap('Save to device');wait(1);q("set261(true,'trail','cloud')");wait(2)
        q('''closeAll();if(p.lot)exitLot();closeAll();visitAt(L.bus1);closeAll();openPalm261(true,'cloud')''')
        assert '5G+' in panel.inner_text() and q("!current().arg.rows261&&!current().arg.loading261&&link261(handUnit(true),'cloud')==='Offline'")
        q("net36().plan.plus.until=G.day+4;redraw(true)");tap('Use phone hotspot');wait(2)
        assert q("handUnit(true).data.share269&&net269(handUnit(true))==='Hotspot'")
        row();tap('Save to device');wait(1)
        print('PASS · WinBox, MacFruit OS and Chroma folders, no connection, laptop hotspot and storage',flush=True)
        tap('New archive');tap('Select all');tap('Compress');wait(2);row();tap('View contents');tap('Deselect all');panel.get_by_label('Slot-2.identity',exact=True).tap()
        assert q('current().arg.members261.every(t=>t.raw>0&&t.path.endsWith(".identity")&&t.bytes>0&&!t.data)')
        tap('Review selection');panel.locator('select').wait_for();assert q('[current().arg.parts.length,current().arg.single.cash]')==[1,8500]
        tap('Back');tap('Save selection');wait(3);row()
        assert not panel.get_by_role('button',name='Download .bag').count()
        tap('Upload to Droid Link');wait(3)
        with page.expect_download() as d:tap('Download .bag')
        _,split=extract(d.value);assert len(split)==2 and split['saves/Slot-2.identity']['cash']==8500
        print('PASS · desktop file directory, partial review and a new compressed selection, original intact',flush=True)
        assert q('''(async()=>{const u=handUnit(true),s='cloud',rows=await listing261(path261(u,s)),r=await file261(rows[0]);let ok=false;try{await writeDisk261(u,s,'copy',{...r,bytes:capacity261(u,s)},r.name,()=>true)}catch(e){ok=e.message.includes('space')}return [ok,await count261(s,true)]})()''')==[True,3]
        assert q('''(async()=>{closeAll();const old=G.disk261;wipePhone261('leaf');const n=await count261(),c=await count261('cloud');delete G.disk261;const m=await count261('cloud');return [n,c,m,old!==G.disk261,gl.getError()]})()''')==[0,1,0,True,0]
        print('PASS · quota abort, phone wipe leaves cloud intact, identical map seeds with independent volumes')
    finally:page.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()