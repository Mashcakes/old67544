"""Build 96: test real controls, the city renderer and the assembled vehicle rigs.
CHECK_TIMEOUT=60000 python3 -B edits/motionChecks749.py
"""
from dialChecks644 import SET as DIAL, open_city, browser, pl, errors
from playChecks694 import SET as FIELD


def movement():
    page, q = open_city(True)
    page.set_default_timeout(40000)
    panel = page.locator('#panel')
    def tap(text):
        panel.get_by_role('button', name=text, exact=True).last.tap()
    try:
        page.set_viewport_size({'width':320,'height':568})
        q("closeAll();show('create',{tab:'look',styleTab:'clothes'});0")
        tap('Motion & voice')
        for w,h in [(320,568),(568,320),(844,390),(768,1024),(1180,770)]:
            page.set_viewport_size({'width':w,'height':h})
            page.wait_for_timeout(135)
            tap('Startled')
            r=q('''const el=$('panel'),rect=k=>el.querySelector(k).getBoundingClientRect();
            const list=rect('.create-cols>div:first-child'),view=rect('#preview');
            [current().arg.pose,fit349(),view.height>90,list.height>100,view.bottom<rect('.foot').top,
            [...el.querySelectorAll('button')].every(n=>n.scrollWidth<=n.clientWidth+2),frame54(0)]''')
            assert r == ['startle',0,True,True,True,True,0],(w,h,r)
        page.set_viewport_size({'width':320,'height':568})
        assert q('''closeAll();rate=0;enter349(homeId());p.q=[];p.armed=false;openLook();
        let n=0;while(!ui.length&&n++<230)simulate(.05);current()?.id''')=='bag'
        tap('Movement')
        for i,v in enumerate(['glide749','walk','warm749']):
            panel.locator('select').nth(i).select_option(v)
        for label in ('Tired','Greet','Listen','Startled'):
            tap(label)
        tap('Apply');tap('Movement')
        panel.locator('select').first.select_option('coast749');tap('Cancel')
        r=q("closeAll();[reload54(),p.f.walk,p.f.footPace749,p.f.gesture,frame54(0)]")
        assert r==[0,'glide749','walk','warm749',0],r
        print('PASS · movement preview at five sizes, wardrobe walk-up, Apply, Cancel, reload')
    finally:page.close()


def gait(q):
    q(FIELD)
    r=q('steps692()')
    assert all(n>30 and slip<.00001 for n,slip,high in r[0]) and r[1]==1 and all(r[5:]),r
    r=q('''resetKeys();const sizes=[];for(let mode of ['walk','jog','sprint']){
     Object.assign(p,worldField('court',-7,0),{a:PI/2});const pt=coords(p);camMode=0;camYaw=p.a;
     p.f.footPace749=mode==='jog'?'jog':'walk';key.w=true;key.shift=mode==='sprint';
     for(let i=0;i<20;i++)simulate(.04);sizes.push(dist(pt,p));resetKeys()
    }
    const f=careLook(p),sample=()=>carriage749(f,p.a,'',walkPhase,.61,walkProfile(f),'',false);
    const before=sample().lean;G.flags.biology=true;p.bio.stamina=8;const after=sample().lean;
    horn749(p,localPoint(p,1,2));worldTime+=.25;const reacted=sample().brace;worldTime+=3;
    const modes=['repair','team','courier','carer','maker'].map(background=>naturalWalk({...p.f,trait:'host',background,personality:[4,5,5,5,5]}));
    [sizes,before<after,reacted>0,sample().brace===0,new Set(modes).size,frame54(0)]''')
    assert 0<r[0][0]<r[0][1]<r[0][2] and r[1:]==[True,True,True,5,0],r
    print('PASS · walk, jog, sprint, planted soles, landing, background, fatigue and reaction recovery')


def rotation(q):
    r=q('''(()=>{const prev=worldTime;let count=0,limit=0,highest=0;
    try{
     for(let type=0;type<CAR.length;type++){
      if(isOpenRide({type})||type===18)continue;
      const c=makeCar(-750,type,0,0,0,'#789abc'),g=layout434(c),f={c,g};
      for(const design of (type===0?spokes750.map((_,n)=>n):[0])){
       c.build={look717:{wheel:design}};let h=poses434(f)[0];
       const n=design?spokes750[design]*([3,5,10].includes(design)?2:1):CAR[type].used?6:5;
       for(const hz of [24,30,60,120])for(const v of [.2,5,12,CAR[type].max,0,-8,-.4]){
        worldTime+=1/hz;c.s=v;c.z-=v/hz;const w=poses434(f)[0],repeat=poses434(f)[0],d=ad(h.image750,w.image750);
        if(Math.sign(v)!==Math.sign(d)||repeat.image750!==w.image750||!Number.isFinite(w.theta))throw Error('Direction or redraw '+[type,design,hz,v,d]);
        limit=Math.max(limit,abs(d)*n/TAU);highest=Math.max(highest,abs(ad(h.theta+v/hz/w.r,w.theta)));
        count++;h=w
       }
      }
     }
     const c=makeCar(-750,0,0,0,0,'#ee4821'),g=layout434(c),f={c,g};c.ai=true;c.s=4;
     poses434(f);const yaw=.038;Object.assign(c,{a:yaw,x:7*(1-cos(yaw)),z:-7*sin(yaw)});worldTime+=.05;
     const turn=poses434(f);return [count,limit,highest,turn[1].yaw>turn[0].yaw&&turn[0].yaw>0,turn[2].theta>turn[3].theta]
    }finally{worldTime=prev}})()''')
    assert r[0]>1400 and 0<r[1]<.4 and r[2]<1e-8 and all(r[3:]),r
    print('PASS · signed travel, rim periods, turns, same-frame redraw at 24–120 Hz', r)
    r=q('''const list=[];for(const t of [0,20,21,22,23,25,26,18]){
     const c=ride644(t);delete c.coach175;if(t===18)c.coach175={key:'B1',index:0,unit:0};
     roll434.delete(c);camMode=1;c.steer=.37;camYaw=c.a;frame54(0);
     const b=roll434.get(c),start=b.image[0],at=b.ds;
     Object.assign(c,localPoint(c,0,.085));worldTime+=.025;frame54(0);const step=ad(start,b.image[0]);
     camMode=0;Object.assign(c,localPoint(c,0,-.085));worldTime+=.025;const e=frame54(0);
     if(e||at!==0||!(step>0)||abs(ad(start,b.image[0]))>.00001||!(b.yaw[0]>0))list.push([t,e,at,step,b.yaw[0]]);
     delete c.coach175
    } list''')
    assert not r,r
    print('PASS · first-to-third person, reverse and steering for cars, coach and single-track rides')


def lighting(q):
    r=q('''const faults=[],panel=$('speed');camMode=0;
    for(let type=0;type<CAR.length;type++){
     const c=ride644(type);const shape=face644(c);let icon;
     for(const hour of [12,23,12]){
      G.h=hour;c.fuel=hour===23?8:79;c.hp=hour===23?13:100;hudTimer=0;updateHUD();
      const lit=hour===23,digital=electric(c)||['power','bar'].includes(shape);
      const get=k=>panel.querySelector(k),power=get('.store751'),name=power?.dataset.power;
      const verify=(ok,why)=>{if(!ok)faults.push([type,hour,why])};
      verify(shape===face644(c)&&get('.read644 span').textContent===gearText(c),'gear');
      verify($('hud').hasAttribute('data-lit751')===lit,'light');
      if(footPowered(c)){verify(!power&&get('.fuel645').innerText.includes('Energy'),'pedal');continue}
      verify(name===(electric(c)?'battery':'fuel'),'icon');
      const css=k=>getComputedStyle(get(k));
      verify((css('.store751 svg').filter.includes('saturate'))===lit,'icon glow');
      verify(!!css('.read644 span').getPropertyValue('--beam751')===lit,'gear glow');
      verify((css('.fuel645>i>i').boxShadow!=='none')===(lit&&digital),'gauge');
      if(lit){verify(icon!==css('.store751').color,'reserve');if(get('.lamp671'))verify(css('.lamp671').filter.includes('saturate'),'warnings')}
      else icon=css('.store751').color
     }
    }[faults.slice(0,10),frame54(0)]''')
    assert r==[[],0],r
    print('PASS · all faces, day-night-day, lamps, low reserve, battery vs fuel vs rider stamina')


def custody(q):
    r=q('''closeAll();if(car()){car().s=0;p.ride=0}G.h=10;G.heat=0;const debts=trust732().cars;
    const c=G.cars.find(c=>!c.own&&cab736(c)&&civil722(c)&&clearSite732(c)&&!debts.some(n=>n.id===c.id));
    const id=c.id;placeKey736(c,me652('pocket:0'));const held=access700(c);
    second54();const other=access700(c);switchMember('me');let k=spare736(c);k.at='shelf';switchMember('nia');
    k.at=me652('pocket:0');const carried=access700(c);c.sec730={open736:true};
    const note={id,owner:'me',local:'d'+id,owed:9000,initial:10000,term:36,rate:6,missed:320,since:G.day-24};
    debts.push(note);const done=recover732(note);const err=reload54(),found=G.cars.find(c=>c.id===id);
    [held,other,carried,done,err,!!spare736(found),access700(found),frame54(0)]''')
    assert r==[True,False,True,True,0,False,False,0],r
    print('PASS · found key, household handoff, lender return and reload')
    r=q('''const c=G.cars.find(c=>!c.own&&cab736(c)&&civil722(c)&&clearSite732(c)&&!c.record722);
    const id=c.id;placeKey736(c,me652('pocket:0'));c.stolen=true;c.theft594={by:p.id,told:true};
    const risk=exposure722(c),plate=Array.from({length:256},(_,i)=>'PC '+(35916+i)).find(n=>
      hash652([c.id,n,G.seed,p.id].join('/'))%100>=risk&&!G.cars.some(v=>plate62(v)===n));
    c.record722={plate,status:'disputed',by:p.id,due:now()};review722(c);
    const state=v=>[v.own,v.record722?.holder===p.id,access700(v),!!spare736(v),things652().objs.filter(k=>k.t==='car'&&k.ref===v.id).length];
    [state(c),reload54(),state(G.cars.find(v=>v.id===id)),frame54(0)]''')
    assert r[0]==r[2]==[True,True,True,False,1] and not r[1] and not r[3],r
    print('PASS · an accepted title has one working key and the right holder after reload')


if __name__=='__main__':
    try:
        page,q=open_city();page.set_default_timeout(56000)
        try:
            gait(q);q(DIAL);rotation(q);lighting(q);custody(q)
        finally:page.close()
        movement();assert not errors,errors
    finally:browser.close();pl.stop()
