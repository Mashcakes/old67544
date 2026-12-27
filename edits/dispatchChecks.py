"""Additional 253b checks: full coach, interrupted service and a late-night departure board."""
from filmChecks import city,pl,browser,errors
import sys


def run():
    page,q=city((320,712),True);page.set_default_timeout(3800)
    try:
        p=page.locator('#panel');tap=lambda n:p.get_by_role('button',name=n,exact=True).first.tap()
        q('''closeAll();G.flags.biology=G.flags.traffic=G.flags.motives=G.flags.socialEvents=false;
        trafficTick(.05);visitAt(L.bus11);G.day=214;G.h=23.97;G.weather='Clear';handUnit().data.clock170=true;
        link134().late={};link134().time=61;clearFleet136();streetTick136(.01);busRide(11)''')
        tap('Lines');tap('B3 North local');p.locator('.dispatch252 button').first.tap()
        layout=q('''let el=$('panel'),u=current().arg,b=fleet252(lines134[u.key])[0],s=el.querySelectorAll('.stops254 button'),d=leg134(b);
        [current().id,el.scrollWidth-el.clientWidth,s.length,el.innerText.includes('+1d · '),s[0].innerText.includes(place134(d.to)),s[0].querySelector('time').textContent===clock134(arrival134(b)),gl.getError()]''')
        assert layout==['unit254',0,9,True,True,True,0],layout
        if '--shots' in sys.argv:page.wait_for_timeout(180);page.screenshot(path='.tmp/night254.jpg',quality=89)
        expected=p.locator('.stops254 strong').first.inner_text();p.locator('.stops254 button').first.tap()
        assert q("[current().id,place134(current().arg.from)]")==['bus',expected]
        print('PASS · night board · 320 px, B3, date rollover and connection to',expected,flush=True)
        capacity=q('''closeAll();G.h=9;let r=lines134.B3,h=next134(r,11,35),id=token134(h);
        link134().time=h.dep-6.71;clearFleet136();streetTick136(.01);
        const cohort=walkers.filter(a=>a.local250&&!a.dead&&!a.down&&!a.atRest&&!a.gone&&a.local250.r.cash>12).slice(0,6);
        const before=cohort.map(w=>w.local250.r.cash),set=()=>cohort.map((a,i)=>{let v=a.local250;
          unlist253(a);const t={key:'B3',from:11,to:10,place:'addr384',phase:'walk',since:sec134()};v.r.trip253=t;v.to=t.place;Object.assign(a,waitSpot253(a,t));
          if(i<3){const from=r.links[h.index-1],entry={...h,index:h.index-1,dep:h.dep-r.dwell-from.seconds};
            if(!list253(a,v,{...t,from:from.from,...entry,gate:6.48,phase:'ride',fare:6,seat:i,alight254:i,delay254:0,until254:now()+2}))throw Error('previous stop');
          }else board253(a,v)
        });set();link134().time+=3.96;streetTick136(.05);
        for(const a of cohort)board253(a,a.local250);
        const b=last252.get(id),base=background254(b);G.h=0;const steady=background254(b)===base;G.h=9;
        window.riders254=cohort.map(a=>a.wid);window.trip254=h;window.cash254=before;
        const snapshot=encode147();window.test254=()=>JSON.parse(snapshot);
        [load253(b),cohort.map(a=>a.local250.r.trip253.phase),cohort.slice(3).map((a,i)=>before[i+3]-a.local250.r.cash),new Set(manifests253.get(id)).size,steady,gl.getError()]''')
        assert capacity==['Busy',['ride']*5+['wait'],[6,6,0],5,True,0],capacity
        release=q('''const h=trip254,id=token134(h),passengers=manifests253.get(id).slice();
        const exits=[];for(let i=0;i<5;i++){
          link134().time=arrival134(h)+2.831+i*.88;streetTick136(.01);const b=last252.get(id);
          for(const a of passengers)if(a.local250.onboard)carry253(a);
          const w=passengers[i];exits.push([b.door>.7,dist(w,point136(b,2.75,1.56))<.025,(manifests253.get(id)||[]).filter(Boolean).length,canStand(w,.27)])
        }
        const rr=passengers[3].local250.r,until=rr.last253.until254-(G.day-1)*24,G0=G.h;G.h=until-.01;const free=fare253(rr);G.h=until+.01;const full=fare253(rr);G.h=G0;
        [exits,free,full,gl.getError()]''')
        assert release==[[[True,True,4-i,True] for i in range(5)],0,6,0],release
        print('PASS · 5 seats, no charge at capacity, 5 staggered rear exits and transfer deadline',flush=True)
        cut=q('''const h=trip254,id=token134(h);startWorld(readState(test254()),true);closeAll();rate=0;
        const seats=manifests253.get(id)?.filter(Boolean)||[],w=walkers.find(a=>a.wid===riders254[3]);
        link134().out175[id]=sec134()+lines134[h.key].loop-6;streetTick136(.04);
        for(const a of seats)carry253(a);
        let rec=w.local250.r;let first=[seats.length,manifests253.has(id),rec.last253?.cut254,rec.last253?.to,fare253(rec),cash254[3]-rec.cash];
        startWorld(readState(JSON.parse(encode147())),true);closeAll();rate=0;
        const v=walkers.find(a=>a.wid===riders254[3])?.local250;
        [first,!!v?.onboard,v?.r.last253?.cut254,fare253(v.r),cash254[3]-v.r.cash,!fleet252(lines134.B3).some(b=>token134(b)===id),gl.getError()]''')
        assert cut==[[5,False,True,11,0,6],False,True,0,6,True,0],cut
        print('PASS · same-stop interruption, emptied coach, one fare, transfer and reload',flush=True)
    finally:page.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()
