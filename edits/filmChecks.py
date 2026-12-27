"""Regression checks for the original Palmera productions. Run after assembly.
Pass --release after npm run build to test both packaged versions as well.
The evaluation bridge is supplied only by the local check.py route.
"""
import sys
from pathlib import Path
from check import openGame, sim, errors, pl, browser


def city(size=(1170, 765), touch=False):
    page=openGame(size, touch, True)
    def q(script):
        return sim(page,script)
    q('''startWorld(newState(profile({name:'Rowan King',age:27,body:10,hair:4}),'parole',opt.flags));
    rate=0;closeAll();G.parole.free=true;G.h=11;G.cash=8500;
    G.flags.accidents=G.flags.approaches=G.flags.streetLife=G.flags.bias=false;
    window.atSet54=(hour=11)=>{closeAll();if(p.lot)exitLot();G.h=hour;Object.assign(p,freeFoot(L.backlot));syncNPCs(true);return sightHere(L.backlot)};
    window.frame54=(n=1)=>{for(let i=0;i<n&&!ui.length;i++)simulate(.05);updateHUD();drawWorld();return gl.getError()};
    window.load54=raw=>{const g=readState(raw);if(!g)throw Error('Unreadable save');startWorld(g,true);closeAll();rate=0;return frame54()};
    window.reload54=()=>{saveGame('testStudio',true);return load54(store.json('testStudio'))};
    window.second54=()=>{const a=G.people.nia;if(!G.house.includes('nia'))G.house.push('nia');Object.assign(a,{lot:'',x:p.x+.9,z:p.z});switchMember('nia')};
    window.play54=(key,device='phone')=>{closeAll();startFilm43({device},program43(key));let steps=0;while(p.q.length&&!isBroadcast43()&&steps++<250)simulate(.05);if(!isBroadcast43())throw Error('Playback failed: '+device);let glError=frame54(30);const m=isBroadcast43();let result=[m.actors.map(a=>a.name),m.actors[0].body,glError,m.at];handleKey('x');closeAll();return result};
    atSet54();frame54()''')
    return page,q


def credits():
    a,q=city()
    try:
        assert q("let f=program43('b0_0_0'),w=G.cash;fileRole54(f,49);[G.cash-w,!!fileRole54(f,49),G.cash-w,screenCount54(),G.studio.reel.length]")==[49,False,49,1,1]
        first=q("play54('b0_0_0')")
        assert first[0][0]=='Rowan King' and first[1:3]==[10,0]
        tv,desk=q("Object.assign(p,L.home.entry);enterLot('home');frame54();[play54('b0_0_0','tv'),play54('b0_0_0','pc')]")
        assert first[:3]==tv[:3]==desk[:3] and first[3]<tv[3]<desk[3]
        assert q('atSet54()')
        assert q("p.f.name='New name';p.f.body=2;p.f.hair=0;second54();[p.id,screenCount54(),reload54(),p.id]")==['nia',0,0,'nia']
        second=q("play54('b0_0_0')")
        assert first[:3]==second[:3] and second[3]>desk[3]
        assert q("[web43().progress.b0_0_0>0,addCredit54(),screenCount54(),G.studio.counts.me]")==[True,None,1,1]
        assert q('''saveGame('old54',true);const old=store.json('old54');delete old.studio;
        Object.assign(old.modern.web,{takes:['b0_0_0','b0_1_0','b0_1_0','b2_8_0','<bad>'],credits:9});
        const cash=G.cash;[load54(old),G.cash===cash,G.studio.counts.me,screenCount54(),G.studio.reel.map(r=>[r.key,r.owner,r.day,r.paid]),reload54(),G.studio.counts.me]''')==[0,True,9,0,[['b0_0_0','me',0,0],['b0_1_0','me',0,0]],0,9]
        assert q("let r=store.json('testStudio');r.studio.reel[0].faces={0:{name:'X'},1:{name:'Y'},length:2};[load54(r),production54('b0_0_0').faces.length]")==[0,2]
        assert q("let raw=store.json('testStudio');delete raw.studio;delete raw.modern;[load54(raw),screenCount54(),G.studio.reel.length]")==[0,0,0]
        print('PASS · film billing, household switch, playback, migration and duplicate guard',flush=True)
    finally:
        a.close()


def calls():
    a,q=city((383,844),True)
    try:
        panel=a.locator('#panel')
        def tap(name):panel.get_by_role('button',name=name,exact=True).tap()
        def fits():return q("$('panel').clientWidth===$('panel').scrollWidth")
        q("show('beacon')")
        assert not panel.get_by_role('button',name='Casting calls').count()
        q("closeAll();handleKey('b')")
        assert q("[current().id,document.querySelectorAll('.pick55').length]")==['roles43',6] and fits()
        assert q("atSet54(10);frame54();handleKey('e');current().id")=='place'
        panel.get_by_text('Beacon casting calls').tap()
        assert q('current().id')=='roles43'
        q("closeAll();handleKey('j')")
        tap('Acting');panel.locator('.pick55').nth(1).tap()
        assert fits()
        panel.locator('.slots55 button').nth(1).tap()
        assert q("[current().id,myCall55().key,myCall55().hour,G.cash,screenCount54(),reload54(),myCall55().hour]")==['roles43','b0_1_0',11,8500,0,0,11]
        assert q("[skipRisks(2).some(s=>s.includes('Pier Nine')),skipRisks(2,'casting').length,skipRisks(.99).length]")==[True,0,0]
        q("handleKey('b')")
        assert q('current().id')=='roles43' and fits()
        tap('Calendar')
        panel.locator('.diary-row').filter(has_text='Call ·').get_by_role('button',name='Wait').tap()
        tap('Wait here')
        assert q("[!!p.q[0]?.live.waitingPlan,frame54(227),current().id,myCall55().reminded,ready55(program43(myCall55().key),myCall55())]")==[True,0,'roles43',True,'']
        tap('Cancel call');tap('Release role')
        assert q("[G.cash,G.studio.calls.length,dailySlots(1).some(t=>t.key==='casting'),screenCount54()]")==[8500,0,False,0]
        # Music has a fixed check-in, unlike a flexible four-hour shift.
        q("artist49().booking={day:1,venue:'airwave'};redraw()")
        panel.locator('.pick55').nth(0).tap();panel.locator('.slots55 button').last.tap()
        assert q("[current().id,!!myCall55(),$('panel').innerText.includes('Palm FM')]")==['confirm',False,True]
        tap('Cancel');assert not q('!!myCall55()')
        panel.locator('.slots55 button').last.tap();tap('Book anyway')
        assert q("[myCall55().hour,myCall55().owner]")==[16.5,'me']
        assert q('''artist49().booking=null;second54();let f=program43('b0_0_0');
        [p.id,!!myCall55(),blockedSlot55(f,1,13.5),blockedSlot55(program43('b0_1_0'),1,16.5),dailySlots(1).some(t=>t.key==='casting')]''')==['nia',False,'Cast','Set busy',False]
        assert q('''book55(program43('b0_2_0'),1,13.5);closeAll();
        [reload54(),G.studio.calls.length,myCall55().key,skipRisks(4).filter(v=>v.includes('Call')).length]''')==[0,2,'b0_2_0',1]
        # An inactive housemate can independently earn a wage during a wait.
        # Check the actual source of funds, not a frozen household balance.
        assert q('''switchMember('me');advance(13.75-now());advance(.01);
        [myCall55().hour,G.studio.calls.length,G.messages.filter(t=>t.t.includes('Missed call')).length,screenCount54(),G.ledger.some(t=>t.t==='Beacon cast fee')]''')==[16.5,1,1,0,False]
        assert q('''saveGame('save55',true);const r=store.json('save55');let c=r.studio.calls[0];
        r.studio.calls=[null,{...c,owner:'stranger'},{...c,key:'b2_0_0'},{...c,hour:15},{...c,hour:9},c,c];
        [load54(r),G.studio.calls.length,myCall55().key]''')==[0,1,'b0_0_0']
        assert q('''Object.assign(p,freeFoot(L.cafe.entry));window.stop55=[p.x,p.z];show('roles43');!!myCall55()''')
        tap('Wait for call');assert 'does not include travel' in panel.inner_text();tap('Simulate')
        assert q('''[p.x===stop55[0]&&p.z===stop55[1],G.h,!!ready55(program43(myCall55().key),myCall55()),current().id]''')==[True,16.5,True,'roles43']
        tap('Find set');assert q('[current().id,mapPick.id]')==['map','backlot']
        assert q('''closeAll();advance(.25);advance(.05);[!!myCall55(),G.messages.filter(t=>t.t.includes('Missed call')).length,screenCount54(),G.ledger.some(t=>t.t==='Beacon cast fee')]''')==[False,2,0,False]
        q("G.day=7;G.h=23.92;show('roles43')")
        panel.locator('.pick55').nth(1).tap();tap('See tomorrow’s calls')
        assert q('current().arg.key')=='b1_1_0' and fits()
        panel.locator('.slots55 button').first.tap()
        assert q('''closeAll();advance(.11);
        [G.day,reload54(),myCall55().key,dailySlots(8).filter(t=>t.key==='casting').map(t=>t.from)]''')==[8,0,'b1_1_0',[177]]
        print('PASS · all entry points, touch, waits, conflicts, cancellation, missed calls, imports, household and week rollover',flush=True)
    finally:
        a.close()


def take():
    a,q=city()
    try:
        panel=a.locator('#panel')
        assert q('''atSet54(10);book55(program43('b0_0_0'),1,11);closeAll();advance(1);
        handleKey('b');[current().id,myCall55().key]''')==['roles43','b0_0_0']
        panel.get_by_role('button',name='Check in',exact=True).click()
        assert q('''key.w=true;const glError=frame54(60);key.w=false;
        [glError,isBroadcast43().waiting,now(),G.studio.calls.length,screenCount54()]''')==[0,True,11,0,0]
        a.keyboard.press('r')
        assert q("[frame54(28),isBroadcast43().picks,cue43(isBroadcast43()).line]")==[0,[1],'If it’s your suitcase, tell me what’s inside.']
        a.keyboard.press('v');a.keyboard.press('Escape')
        assert q('''[current().id,isBroadcast43().angle,!!document.querySelector('#broadcast43 [data-key="v"]')]''')==['pause',False,False]
        a.keyboard.press('Escape')
        assert q('[frame54(130),Math.round(now()*60),isBroadcast43().waiting]')==[0,680,True]
        a.keyboard.press('e')
        assert q("[frame54(150),Math.round(now()*60),$('broadcast43').innerText.includes('CHOOSE YOUR ENDING')]")==[0,700,True]
        a.keyboard.press('r')
        assert q('''[frame54(145),current().id,Math.abs(now()-12)<1e-7,screenCount54(),G.studio.reel[0].picks,
        G.ledger.filter(v=>v.t==='Beacon cast fee').map(v=>v.v),G.messages.some(m=>m.t.includes('Missed call'))]''')==[0,'program43',True,1,[1,0,1],[49],False]
        assert panel.locator('.wrap56').count()==1
        panel.get_by_role('button',name='Play',exact=True).click()
        assert q('''const t=now();frame54(52);const m=isBroadcast43(),before=m.alternate;
        for(const key of ['r','v','c','x'])handleKey(key);
        [before,m.alternate,m.angle,Math.abs(now()-t-m.at*82/60)<1e-7,reload54(),web43().endings[m.key],
         web43().progress[m.key]===m.at,production54(m.key).picks]''')==[True,True,False,True,0,None,True,[1,0,1]]
        # Load a bookmark from the viewer-override era. The negative wins,
        # but the actual playhead must survive migration and resume on PC.
        assert q('''const key='b0_0_0',w=web43(),at=w.progress[key];w.endings[key]=false;
        const code=reload54();Object.assign(p,L.home.entry);enterLot('home');closeAll();
        startFilm43({device:'pc'},program43(key));let n=0;while(!isBroadcast43()&&n++<300)simulate(.05);
        const m=isBroadcast43();frame54(19);for(const k of ['r','c','v','x'])handleKey(k);
        [code,m.device,m.start===at,m.at>at,m.alternate,m.angle,m.picks!==production54(key).picks,
         web43().endings[key],screenCount54(),gl.getError()]''')==[0,'pc',True,True,True,False,True,None,1,0]
        # A flat phone is not a power failure on the smart TV.
        q("closeAll();handUnit().data.charge=0;show('program43',{device:'tv',key:'b0_0_0',view:'info'})")
        assert 'Rowan King' in panel.inner_text() and 'Casting calls' not in panel.inner_text()
        panel.get_by_role('button',name='Resume',exact=True).click()
        assert q('''let n=0;while(!isBroadcast43()&&n++<300)simulate(.05);const m=isBroadcast43();
        handleKey(' ');[m.start>0,m.alternate,web43().progress[m.key],ending56(m,0),screenCount54(),gl.getError()]''')==[True,True,1,True,1,0]
        # The same release on broadcast has a station clock and a channel
        # switch on R, neither of which should touch the VOD bookmark.
        assert q('''closeAll();const key='b0_0_0';let t=0;
        while(t<12&&listing100(slot100(1,t)).key!==key)t+=2;
        G.h=t+.035;startLive100({index:roomFurniture().findIndex(f=>f.k==='tv'),channel:1});
        let i=0;while(!isBroadcast43()&&i++<300)simulate(.05);
        const m=isBroadcast43();frame54(5);handleKey('v');handleKey('r');let ch=isBroadcast43().air100.ch;
        handleKey('f');frame54(5);let back=isBroadcast43();handleKey('x');
        [m.key,m.angle,ch,back.key,back.alternate,web43().progress[key],reload54(),production54(key).picks,
         G.ledger.filter(v=>v.t==='Beacon cast fee').length]''')==['b0_0_0',False,2,'b0_0_0',True,1,0,[1,0,1],1]
        print('PASS · three cues, one fee, exact clock, migrated bookmark and locked cut on phone, desktop, TV & live',flush=True)
    finally:
        a.close()


def interruptions():
    a,q=city((390,844),True)
    try:
        panel=a.locator('#panel');screen=a.locator('#broadcast43')
        def tap(k):screen.locator('button[data-key="'+k+'"]').tap()
        q("atSet54(11);handleKey('b')")
        panel.locator('.pick55').nth(1).tap()
        panel.get_by_role('button',name='Walk in now',exact=True).tap()
        assert q("[frame54(4),$('broadcast43').clientWidth===$('broadcast43').scrollWidth]")==[0,True]
        tap('r');q('frame54(36)');tap('x')
        panel.get_by_role('button',name='Leave set',exact=True).tap()
        assert q("[current().id,G.h>11,G.h<11.1,screenCount54(),G.cash,p.q.length]")==['roles43',True,True,0,8500,0]
        # Saving an unfinished take stores time spent, not transient actors,
        # a finished credit, or a replayable callback. Saving twice is safe.
        assert q('''atSet54(12);startShoot55(program43('b0_1_0'));handleKey('e');frame54(14);
        const t=12+isBroadcast43().at;saveGame('mid',true);saveGame('mid',true);let raw=store.json('mid');
        [Math.abs(raw.h-t)<1e-7,raw.people.me.q.length,load54(raw),screenCount54(),G.cash,!!isBroadcast43()]''')==[True,0,0,0,8500,False]
        assert q('''startShoot55(program43('b0_1_0'));handleKey('e');frame54(28);G.accident={x:p.x,z:p.z};
        handleKey(' ');G.accident=null;[!!isBroadcast43(),screenCount54(),G.cash]''')==[False,0,8500]
        # Exercise each original set with a direction and simulated remainder.
        for i in range(6):
            got=q('''G.day=%d;atSet54(17);const f=program43(takeKey43(%d));startShoot55(f);
            frame54(2);handleKey('r');const glError=frame54(20);handleKey(' ');const t=production54(f.key);
            [glError,current().id,Math.abs(G.h-18)<1e-7,t.picks.length,t.picks[0],!!ready55(f),screenCount54()]'''%(i+1,i))
            assert got==[0,'program43',True,3,1,True,i+1],got
        assert q('''const f=program43('b0_5_0');startFilm43({},f);const blocked=!p.q.length;closeAll();
        net36().plan.beacon.until=10;startFilm43({},f);frame54(15);[blocked,isBroadcast43().key,gl.getError()]''')==[True,'b0_5_0',0]
        tap('x')
        assert q('''closeAll();saveGame('old56',true);let raw=store.json('old56');raw.studio.reel[0].picks=[1,2,3];
        raw.modern.web.progress['b0_0_1']=.8;raw.modern.web.watch.push('b-1_4_99');
        [load54(raw),G.studio.reel[0].picks,'b0_0_1' in web43().progress,web43().watch.includes('b-1_4_99'),screenCount54()]''')==[0,None,False,False,6]
        print('PASS · touch, exit, interrupted save, six sets, simulation, subscription and invalid data',flush=True)
    finally:
        a.close()


def pier():
    a,q=city()
    try:
        for end in [0,1]:
            # Record both cuts in independent weeks. Viewing episode 1 does
            # not rewrite the story that episode 2 follows.
            data=q('''closeAll();switchMember('me');G.day=1+7*%d;atSet54(10);net36().plan.beacon.until=30;
            const f=program43(takeKey43(1));startShoot55(f);handleKey('e');frame54(154);handleKey('r');frame54(154);
            handleKey(%s);handleKey(' ');const role=production54(f.key);closeAll();startFilm43({},f);frame54(30);
            handleKey('r');handleKey(' ');const k=current().arg.key,ep=program43(k);closeAll();startFilm43({},ep);frame54(20);
            const m=isBroadcast43(),test=[m.actors.map(x=>x.name),role.faces.map(x=>x.name),m.key,cue43(m,0).line,role.picks,gl.getError()];
            handleKey('x');closeAll();second54();reload54();Object.assign(p,L.home.entry);enterLot('home');
            test.push(play54(k,'tv'),G.studio.reel.length,G.ledger.filter(t=>t.t==='Beacon cast fee').length,screenCount54(),G.studio.counts.me);
            test'''%(end,"'r'" if end else "'e'"))
            assert data[0]==data[1]==data[6][0] and data[0][0]=='Rowan King',data
            assert data[2]==f'b{end}_1_1' and ('photo' if end else 'radio') in data[3].lower(),data
            assert data[4]==[0,1,end] and data[5]==0 and data[6][2]==0 and data[6][3]>20/480,data
            assert data[7:]==[end+1,end+1,0,end+1],data
        assert q("[cast54(program43('b2_1_1'))[0].name!=='Rowan King',!!production54('b1_1_1')]")==[True,False]
        print('PASS · Pier Nine continuation, both filmed endings, TV, another household member and reload',flush=True)
    finally:
        a.close()


def release():
    # The shipped game receives a normal save, not a debug script. Standalone
    # and hosted copies must both be playable and keep the download name.
    b,q=city()
    try:
        seed=q("atSet54(11);saveGame(AUTO,true);store.get(AUTO)")
    finally:
        b.close()
    for solo,size in [(False,(1220,745)),(True,(384,832))]:
        a=openGame(size,touch=solo,standalone=solo);a.set_default_timeout(15000)
        try:
            assert a.evaluate('typeof window.probe')=='undefined'
            with a.expect_download() as info:
                a.get_by_role('button',name='Download game',exact=True).click()
            item=info.value;data=item.path().read_bytes()
            assert item.suggested_filename=='out-on-parole.html' and b'filmography56' in data
            if not solo:assert data==Path('dist/out-on-parole.html').read_bytes()
            a.evaluate("s=>localStorage.setItem('oop_save_v7',s)",seed);a.reload()
            panel=a.locator('#panel');screen=a.locator('#broadcast43')
            a.get_by_role('button',name='Continue',exact=True).click();a.locator('#hud').wait_for()
            a.keyboard.press('j');panel.get_by_role('button',name='Acting',exact=True).click()
            panel.locator('.pick55').first.click();panel.get_by_role('button',name='Walk in now',exact=True).click()
            screen.wait_for()
            if solo:
                screen.locator('button[data-key="e"]').tap();screen.locator('button[data-key=" "]').tap()
            else:
                a.keyboard.press('r');a.keyboard.press('Space')
            panel.locator('.wrap56').wait_for()
            assert 'Rowan King' in panel.inner_text() and '+$49' in panel.inner_text()
            panel.get_by_role('button',name='Play',exact=True).click();screen.wait_for()
            line='The last route leaves' if solo else 'If it’s your suitcase'
            assert line in screen.inner_text()
            screen.locator('button[data-key="x"]').click()
            panel.get_by_role('button',name='Resume',exact=True).wait_for()
            print('PASS · download, continue, walk-in, billing and replay · '+('standalone' if solo else 'hosted'),flush=True)
        finally:
            a.close()


def run():
    credits()
    calls()
    take()
    interruptions()
    pier()
    if '--release' in sys.argv:release()
    assert not errors,errors


if __name__=='__main__':
    try:run()
    finally:browser.close();pl.stop()
