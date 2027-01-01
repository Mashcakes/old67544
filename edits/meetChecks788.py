"""Car-meet freeze and reload regression, in an isolated browser profile."""
from cityChecks349 import open_city, browser, pl, errors


def run():
    page, q = open_city()
    try:
        state = q('''const g=newState(profile({age:30,body:0}),'free',{...opt.flags,traffic:true},false,815);
        startWorld(g);closeAll();rate=0;G.flags.approaches=false;G.h=15.95;
        const c=G.cars.find(c=>c.own);sitIn(c);closeAll();
        const err=frame54(130),saved=saveGame('meet788',true);
        window.original788=store.get('meet788');
        window.player788=()=>[G.seed,G.day,G.cash,p.id,homeId(),car()?.id,car()?.type];
        [err,saved&&!!original788,open747(),G.cars.some(c=>c.show785),player788()]''')
        assert state[:4] == [0, True, True, True] and state[4][5], state
        for _ in range(2):
            after = q('''loadGame('meet788');closeAll();rate=0;const saved=player788(),h=G.h;
            [saved,frame54(65),G.h>h,walkers.some(a=>a.local250?.aim==='club747'),store.get('meet788')===original788]''')
            assert after == [state[4], 0, True, True, True], after
        print('PASS · live traffic through opening, occupied vehicle and unchanged slot on two loads')
        routes = q('''const tested=new Set(),bad=[];
        for(let day=1;day<=70&&tested.size<lots785.length;day++){
         G.day=day;const {l,start}=event785();G.h=start+.6;if(tested.has(l.id))continue;
         const a=walkers.find(w=>w.local250&&!w.local250.onboard&&agenda250(w).aim==='club747');if(!a)continue;
         const v=a.local250;interrupt250(a);delete v.stand747;a.gone=false;
         Object.assign(a,freeFoot({x:l.x,z:l.z+14}));plansLeft250=5;
         if(!target250(a,v)||!v.path?.length||v.to!==l.id){bad.push(l.id);continue}
         for(let i=0;i<180&&!v.stand747;i++){worldTime+=.05;step250(a,.05,a.s)}
         if(v.stand747?.day!==day||dist(a,v.stand747.aim)>.35||!canStand(a,.31)||dist(a,counter747())>4.4)bad.push(l.id);
         tested.add(l.id)
        }[tested.size,lots785.length,bad]''')
        assert routes[0] == routes[1] and not routes[2], routes
        bus = q('''const r={},bad={},t={key:'B2',from:12,to:20,phase:'walk',place:'hillsBays'};
        readRide253(r,{trip253:t,foot254:'pierBays'});readRide253(bad,{trip253:{...t,place:'missing'}});
        [r.trip253?.place,r.foot254,!!bad.trip253]''')
        assert bus == ['hillsBays', 'pierBays', False], bus
        print('PASS · all', routes[0], 'outdoor meet sites and transit destinations')
    finally:
        page.close()


if __name__ == '__main__':
    try:
        run()
        assert not errors, errors
    finally:
        browser.close()
        pl.stop()
