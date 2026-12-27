"""Isolated title-town checks. Feed changes go through the live scene selector.
Run with python3 -B edits/radioChecks425.py after assembly. No test inputs ship.
"""
from cityChecks349 import errors, pl, browser
from check import openGame, sim


def reel_page(size=(1250,798),mobile=False):
    page=openGame(size,mobile,True)
    sim(page,'reel.hold=true;reelControls();0')
    def town(body):
        return sim(page,"(()=>{G=reel.town;p=main();watching=true;try{"+body+"}finally{watching=false;G=null;p=null}})()")
    def cut(n):
        page.locator('#feed63').select_option(str(n))
        return sim(page,"reel.dirty=true;cityFilm(performance.now());[reel.shot,gl.getError(),!!G,!!p]")
    town('''window.j19=[roadLeg(-6,2,1),roadLeg(-6,4,1)];window.sus19=G.cars.filter(c=>c.ai&&c.type<8).slice(0,2);
    window.u19=G.cars.filter(onBeat).slice(0,4);G.cars=sus19.concat(G.cars.filter(c=>c.mercy557));
    window.place19=(c,j,at=8,s=2)=>{
     const pt=lanePoint(j19[j],at);
     if(blockedAt(c,pt.x,pt.z,pt.a))throw Error('Occupied test position for '+c.id);
     Object.assign(c,pt,{ix:-5,iz:j?4:2,s,d:1,cruise:s,turnTo:null,stopFor:0,plan:null});if(!G.cars.includes(c))G.cars.push(c)};
    window.crash19=(i,speed=15.5)=>{const c=sus19[i],a=walkers[414+2*i],b=walkers[415+2*i];place19(c,i,43,speed);
     Object.assign(a,localPoint(c,0,CAR[c.type].l*.5+.32),{hp:100,down:false,gone:false});Object.assign(b,localPoint(c,3.8,3.9),{role:'Staff'});
     a.prom.anchor=coords(a);b.prom.anchor=coords(b);Object.assign(p,localPoint(c,-6,-1));citizen(c).restraint=.7;citizen(b).temper=.8;
     if(!contactPeople(c,[a],speed))throw Error('fixture missed');return c.hold416};
    window.tick19=(time,hz=20)=>{let n=Math.round(hz*time);while(n--){const dt=1/hz;worldTime+=dt;if(sport196(reel.shot))stepFeed63(dt);else G.h+=dt/95;streetFilm416(dt)}};
    return 0''')
    return page,town,cut


def contention():
    page,town,cut=reel_page()
    try:
        assert cut(1)==[1,0,False,False]
        first=town('''place19(u19[0],0,1,1);window.s19=[crash19(0),crash19(1)];tick19(6.6);
        const u=u19[0];window.still19=coords(u);window.old19=u.detail416;u.hp=0;
        return [s19.filter(s=>s.unit).length,!old19.officer,s19.map(s=>s.e.statements.filter(v=>v.filed).map(v=>v.id)),G.civic.cases.length]''')
        assert first==[1,True,[['ped415'],['ped417']],0],first
        assert cut(9)==[9,0,False,False]
        off=town('''const t=reel.clocks.court;tick19(2.4);const u=u19[0];
        return [!u.detail416,s19.every(s=>!s.unit),old19.e.status,dist(u,still19)<.001,reel.clocks.court>t+2.3,!!runs201.size,!G.civic.cases.length]''')
        assert off==[True,True,'Awaiting replacement patrol',True,True,True,True],off
        a=town('''place19(u19[1],1,17,3);tick19(.8);let u=u19[1];
        return [s19[1].unit===u,u.detail416===s19[1],!s19[0].unit,!G.civic.cases.length,!onBeat(u),dist(u,s19[1].car)>17]''')
        assert all(a),a
        assert cut(1)==[1,0,False,False]
        a=town('''let follow=reel.follow===u19[1],walk=false,contact=false,board=false,steps=0;
        const s=s19[1];while(!u19[1].booking&&steps++<920){tick19(.05);contact||=!!(s.officer&&dist(s.officer,s.car)<3.5);walk||=!!s.driver;board||=!!s.board423}
        return [follow,walk,contact,board,!!u19[1].booking,G.civic.cases.length===1,!s19[0].unit,s19[0].e.reported,!s19[0].e.resolved,dist(u19[0],still19)<.001]''')
        assert all(a),a
        assert cut(9)==[9,0,False,False]
        # The first cruiser stops near metre 16; start the next in a clear lane.
        a=town('''tick19(2);const held=!s19[0].unit&&!!u19[1].booking;place19(u19[2],0,28,4);tick19(1.1);
        return [held,s19[0].unit===u19[2],u19[1].booking===G.civic.cases[0].id,!onBeat(u19[1]),G.civic.cases.length===1]''')
        assert all(a),a
        assert cut(1)==[1,0,False,False]
        b=town('''tick19(39);const cases=G.civic.cases;
         return [cases.length,tripsToStation.size,G.responses416.size,s19.every((s,i)=>cases.filter(d=>d.event===s.e.id&&d.key===s.e.actorKey&&d.ride===u19[2-i].id).length===1),dist(u19[0],still19)<.001,gl.getError()]''')
        assert b==[2,2,0,True,True,0],b
        print('PASS · two streets, one patrol, disabled before contact, two sports cuts, separate callers, replacement, contact and custody')
        assert cut(9)==[9,0,False,False]
        b=town('''const trips=[...tripsToStation.values()];let steps=0,peak=0,good=true;
        const marks=new Set(),entered=new Set(),gap=dist(trips[0].dock,trips[1].dock),keys=trips.map(t=>t.d.key);
        while(tripsToStation.size&&steps++<4700){
         const at=trips.map(t=>coords(t.c));tick19(.05);
         for(const [i,t] of trips.entries()){
          const c=t.c,d=t.d,w=t.walk427;
          if(entered.has(d.id))continue;
          peak=Math.max(peak,dist(c,at[i]));
          if(w?.passenger.out&&w.officer.out){marks.add(d.id);good&&=dist(c,t.dock)<2&&c.vacant}
          if(d.stage==='transit')good&&=!d.booked&&!d.hearing&&!d.decision;
          else{
           entered.add(d.id);good&&=d.stage==='holding'&&d.hearing>d.booked&&d.ride===0&&returning384.has(c)&&
            dist(w.passenger,L.station.entry)<=.75&&dist(w.officer,L.station.entry)<=2.6
          }
         }
        }
        return [marks.size,entered.size,good,gap>7.39,peak<.94,dist(u19[0],still19)<.001,keys.every(k=>recordOf(k).arrests===1),gl.getError()]''')
        assert b==[2,2,True,True,True,True,True,0],b
        assert cut(1)==[1,0,False,False]
        b=town('''const cases=G.civic.cases;
         if(cases.length!==2||cases.some(d=>d.stage!=='holding'||d.basis!==2))return false;
         // Force opposite draws in the harness, not the live simulation.
         cases[0].roll=.01;cases[1].roll=.98;
         G.clock416=Math.min(...cases.map(d=>d.hearing))-.01;justiceClock(false);
         const waiting=cases.every(d=>!d.decision&&d.stage==='holding');
         G.clock416=Math.max(...cases.map(d=>d.hearing))+.001;justiceClock(false);
         const heard=cases.every(d=>d.stage==='court'&&d.advocate&&d.decision>now()&&!d.fee);
         G.clock416=Math.max(...cases.map(d=>d.decision))+.001;justiceClock(false);
         const sig=()=>cases.map(d=>[d.key,d.released,d.fee,recordOf(d.key).cash,recordOf(d.key).convictions||0]);
         const before=JSON.stringify(sig());
         for(let i=0;i<4;i++){for(const s of s19)caseResult(s.e,true,s);justiceClock(false)}
         return [waiting,heard,cases[0].result.startsWith('Dismissed')&&!cases[0].fee,cases[1].result.startsWith('Convicted')&&cases[1].fee>0,
          cases.every((d,i)=>d.stage==='closed'&&(recordOf(d.key).convictions||0)===i&&recordOf(d.key).arrests===1),
          cases.length===2&&!detainees.size&&!tripsToStation.size&&before===JSON.stringify(sig()),gl.getError()]''')
        assert b==[True,True,True,True,True,True,0],b
        print('PASS · uninterrupted travel, separate curbs, doors, escorts, station entry, two hearings, dismissal and fine with no duplicate charge')
    finally:page.close()


if __name__=='__main__':
    try:contention();assert not errors,errors
    finally:browser.close();pl.stop()
