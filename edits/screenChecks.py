from filmChecks import city,errors,pl,browser


def run():
    page,q=city((375,792),True)
    try:
        initial=q('''Object.assign(p,L.home.entry);enterLot('home');window.pickTV82=(k,channel)=>{closeAll();let f=roomFurniture().find(f=>screenKeys82.includes(f.k));f.k=k;drawWorld();openTV82(f,channel);
        for(let i=0;i<350&&p.q[0]?.touch315&&!ui.length;i++)simulate(.05);
        return [current()?.id,$('panel').scrollWidth-$('panel').clientWidth,gl.getError()]};pickTV82('tv')''')
        assert initial==['screen82',0,0],initial
        page.get_by_role('button',name='Soundwave',exact=True).tap()
        assert q('''handUnit().data.charge=0;Sound.listen(4);[Sound.station(),Sound.output().out]''')==[4,'tv']
        r=q('''let bad=[];for(const k of screenKeys82)for(const i of [0,1,2,3,4]){let [v,w,g]=pickTV82(k,i);if(w||g||v!=='screen82'||smart82.includes(k)===!!playRestriction43({device:'tv'}))bad.push([k,i,w,g])}bad''')
        assert not r,r
        print('PASS · four sets, five channels, smart-only restrictions, radio output, mobile fit')
        # No ambient charging at home since 397. An unplugged flat phone stays flat.
        assert q("pickTV82('tube82',2);handUnit().data.charge")==0
        # Single-listing mode still returns to the guide, unlike the default.
        page.get_by_role('button',name='Keep watching',exact=True).tap()
        page.get_by_role('button',name='Watch live',exact=True).tap()
        state=q('''let i=0;while(!isBroadcast43()&&p.q.length&&i++<180)simulate(.05);const t=isBroadcast43();let code=frame54(21);while(p.q.length&&i++<910)simulate(.068);[code,t?.device,t?.premium,current()?.id,current()?.arg.channel,handUnit().data.charge>0]''')
        assert state==[0,'tv',False,'screen82',2,False] and q('handUnit().data.charge')==0,state
        flow=q('''G.h=13.42;pickTV82('tube82',0);startLive100(current().arg);let last,changes=0;
          for(let i=0;i<1480&&changes<2&&p.q.length;i++){
            simulate(.068);const t=isBroadcast43();if(!t)continue;
            if(last&&last!==t){if(last.air100.to!==t.air100.from)throw Error('air clock gap');changes++}last=t
          }const n=p.q.length;handleKey(' ');[changes,n,current()?.id,current()?.arg.channel,gl.getError()]''')
        assert flow==[2,1,'screen82',0,0],flow
        print('PASS · two consecutive news handoffs without a queue break, Finish returns to the guide')
        assert q('''G.h=23.62;pickTV82('tube82',4);web43().progress.b0_0_0=.27;startLive100(current().arg);
        let i=0;while(p.q.length&&!isBroadcast43()&&i++<250)simulate(.05);frame54(9);handleKey('r');let m=isBroadcast43();frame54(16);handleKey('f');handleKey(' ');
        [m.news100,G.day,G.h<.001,current()?.arg.channel,reload54(),lastStation100(closestFixture(screenKeys82)),web43().progress]''')==[True,2,True,4,0,4,{'b0_0_0':.27}]
        print('PASS · channel change to news, midnight turnover, last station and separate Beacon resume position')
        r=q('''G.h=18;pickTV82('panel82',3);watchLeague(dayFixture('court'));let v=liveMatch();[v?.remote,v?.slice.index>0,frame54()]''')
        assert r==[False,True,0],r
        assert q('''handleKey('x');const k=closestFixture(screenKeys82).k;[k,reload54(),closestFixture(screenKeys82).k,gl.getError()]''')==['panel82',0,'panel82',0]
        print('PASS · OTA movie with a flat phone → same channel, live game, set retained across reload')
        assert not errors,errors
    finally:page.close()

if __name__=='__main__':
    try:run()
    finally:browser.close();pl.stop()
