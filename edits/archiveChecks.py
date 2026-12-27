"""Satchel modules, old formats, storage failure, autosave race and retention checks."""
from filmChecks import city,pl,browser,errors
from profileChecks import extract,cloud_item
import io,json,zipfile,struct,sys


def archive(entries,stored=False):
    buf=io.BytesIO()
    with zipfile.ZipFile(buf,'w',compression=zipfile.ZIP_STORED if stored else zipfile.ZIP_DEFLATED) as z:
        for k,v in entries:z.writestr(k,v)
    return buf.getvalue()


def run():
    a,q=city((359,772),True);a.set_default_timeout(4610);panel=a.locator('#panel')
    def tap(label):panel.get_by_role('button',name=label,exact=True).first.tap()
    def select(files,bad=False):
        q("closeAll();show('transfer',{import:true})")
        panel.locator('#savefile').set_input_files([{'name':k,'mimeType':'application/octet-stream','buffer':v} for k,v in files])
        tap('Review import')
        if bad:
            a.wait_for_function("!!document.querySelector('#error181')?.textContent && !document.getElementById('savefile')?.disabled")
            assert q("[current().id,G.cash,store.json(AUTO).cash,gl.getError()]")==['transfer',5531,5531,0]
        else:
            panel.locator('.review181').wait_for();assert q("$('panel').scrollWidth-$('panel').clientWidth")==0
    try:
        raw,prefs,ratio=q('''closeAll();G.flags.traffic=false;G.cash=5531;saveGame(AUTO,true);const data=store.get(AUTO),size=localStorage.getItem(AUTO).length;
        store.set(profilesKey180,JSON.stringify([{name:'Violet',options:{...current180(),volume:.32}}]));show('transfer');[data,current180(),size/data.length]''')
        assert ratio<.6,ratio
        tap('Choose parts');tap('Clear selection');panel.get_by_label('Violet',exact=True).tap()
        tap('Back up selection')
        _,parts=extract(cloud_item(a));assert len(parts)==2
        identity=json.dumps(parts['profiles/01-Violet.identity']).encode()
        q('store.del(profilesKey180);opt.volume=.49');select([('named.identity',identity)]);tap('Import');tap('Import')
        assert q('[profiles180()[0]?.name,opt.volume]')==['Violet',.49]
        prefs['quality']=.86
        select([('custom.identity',json.dumps(prefs).encode())]);tap('Import');tap('Import');assert q('[opt.quality,profiles180().length]')==[.86,1]
        save=json.loads(raw);save['cash']=4321
        old=json.dumps({**save,'portable181':dict(format='palmera-profile',version=1,kind='save',settings=prefs,profiles=[])}).encode()
        game=json.dumps(save).encode()
        standard=archive([('backup/old.json',old)])
        legacy={'format':'palmera-palmzip','version':1,'kind':'save','entries':[{'path':'saves/Current.identity','role':'session'}]}
        previous=archive([('Index.identity',json.dumps(legacy)),('saves/Current.identity',game)])
        for name,body in [('yesterday.json',old),('test.zip',standard),('plain.idenity',game),('s.identity',game),('previous.palmzip',previous),('one.bag',archive([('renamed.identity',game)],True))]:
            select([(name,body)])
            assert q('[current().arg.single?.cash,!!current().arg.settings]')==[4321,body==old or body==standard]
        panel.locator('select').select_option(label='Slot 2 · empty');tap('Import');tap('Import');assert q('store.json(slots181[2][0]).cash')==4321
        print('PASS · profile-only, settings-only, old JSON, stored & compressed ZIP, loose identity/idenity and compressed slot',round(ratio,3))
        select([('Slot-1.identity',raw.encode()),('Slot-2.identity',game),('Violet.identity',identity)])
        panel.get_by_label('Slot 2',exact=True).tap();assert q('selected260(current().arg).rows.length')==1
        panel.locator('details summary').tap()
        panel.locator('details .tile').nth(1).tap()
        _,again=extract(cloud_item(a));assert len(again)==2 and again['saves/Slot-2.identity']['cash']==4321
        wrong=bytearray(standard);wrong[90]^=1
        fake=bytearray(standard);i=fake.index(b'PK\x01\x02');struct.pack_into('<I',fake,i+24,55*1024*1024);struct.pack_into('<I',fake,22,55*1024*1024)
        for body in [bytes(wrong),bytes(fake),standard[:-12],archive([('../old.json',old)]),archive([('a.json',b'{}')]),archive([('a.json',game),('A.json',game)]),b'{']:
            select([('invalid.zip',body)],True)
        print('PASS · split download, multi-select, CRC, inflated limit, truncation, unsafe path, duplicate and malformed input')
        q('''closeAll();lastWrite147=-Infinity;queueSave147();G.cash=2497;saveGame(AUTO,true);G.cash=44''');a.wait_for_timeout(1120)
        assert q('[store.json(AUTO).cash,!!pending147]')==[2497,False]
        q('''lastWrite147=-Infinity;queueSave147()''');a.wait_for_function('window.probe("!pending147")',timeout=4700)
        assert q("[store.json(AUTO).cash,localStorage.getItem(AUTO).startsWith(prefix260)]")==[44,True]
        assert q('''let v=store.get(AUTO);localStorage.setItem(slots181[3][0],v);loadGame(slots181[3][0]);rate=0;[G.cash,store.get(slots181[3][0])===v,gl.getError()]''')==[44,True,0]
        result=q('''let k=slots181[4][0],orig=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw Error('disabled')};G.cash=875;saveGame(k,true);const r=[memory.has(k),store.json(k)?.cash];Storage.prototype.setItem=orig;saveGame(k,true);[...r,memory.has(k),store.json(k)?.cash,gl.getError()]''');assert result==[True,875,False,875,0],result
        print('PASS · forced save wins, idle compression, prior uncompressed slot, quota fallback and recovery')
        client=a.context.new_cdp_session(a)
        def sample():
            client.send('HeapProfiler.collectGarbage');m=client.send('Runtime.getHeapUsage');d=client.send('Memory.getDOMCounters')
            return [round(m['usedSize']/1e6,2),round(m.get('backingStorageSize',0)/1e6,2),d['nodes'],d['jsEventListeners']]
        q('''window.cycle260=async count=>{for(let i=0;i<count;i++){
          G.cash=i;saveGame(AUTO,true);const a=packed260(offer260('save',AUTO),'save');const r=await openFiles260([a.blob]);if(r.single.cash!==i)throw Error('round trip');
          show('review181',r);closeAll();show('transfer');closeAll();
         }return [memory.size,slotBrief242.size,handlers.length,ui.length,!!pending147,gl.getError()]}''')
        q('cycle260(5)');a.wait_for_timeout(240);before=sample();measure=[]
        for i in range(3):
            result=q('cycle260(12)');a.wait_for_timeout(175);measure.append(sample());assert result[2:]==[0,0,False,0],result
        print('Heap MB / backing MB / nodes / listeners (warm, 12, 24, 36)',before,measure,flush=True)
        assert measure[-1][0]<before[0]+5 and measure[-1][1]<before[1]+2.5 and measure[-1][3]<before[3]+20
    finally:a.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()