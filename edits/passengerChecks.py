"""Fleet reload and live traffic regression. --sweep exercises three city seeds."""
import sys
from filmChecks import city, browser, pl, errors


def local():
    page,q=city((960,650))
    try:
        # The old gym fixture now offers a stop across the arterial and a
        # 762 m approach. At the library the cab's turn sweeps across
        # the door target. The rider waits back until the driver stops.
        result=q('''const rng71=rng(464432);Math.random=()=>rng71(0,1);worldTime=0;
          startWorld(newState(profile({name:'Rowan King',age:27,body:10,hair:4}),'parole',opt.flags,false,464432));
          rate=0;closeAll();G.parole.free=true;G.h=11;G.cash=8500;
          G.flags.accidents=G.flags.approaches=G.flags.streetLife=G.flags.bias=false;
          G.flags.motives=G.flags.biology=false;visitAt(L.library);syncNPCs(true);
          const a=G.people.kai,c=G.cars[1],near=L.library.entry,e=roadLeg(4,2,2);
          Object.assign(c,lanePoint(e,22),{d:2,ix:4,iz:3,stand:false,ai:true,s:6.6,turnTo:null,returnNav:null,removed:false});
          Object.assign(a,near,{where:'library',lot:''});a.purse=127;travelInstead65(a,DEF.kai,'studio',false,false,false);
          window.run71=(n)=>{const a=G.people.kai,v=journeys65.get(a);let k=0,seen=false;
           while(k++<n&&v?.car71){
             worldTime+=.09;G.link134.time+=.09;streetTick136(.09);G.h+=.09/95;
             trafficTick(.09);walkerTick(.09);rideTick(.09);commutes70(.09);
             if(v.exchange71&&!seen){updateHUD();drawWorld();seen=true}
             if(a.ride&&!v.exchange71&&v.guide71?.at>42&&n===900)break
           }return [seen,a.ride,a.purse,v?.to,G.cash,G.stat.fares,gl.getError(),!!G.rideJob]};run71(900)''')
        assert result==[True,2,115,'studio',8500,0,0,False],result
        out=q('''let t=coords(G.people.kai);let code=reload54();const a=G.people.kai;
         [code,dist(t,a),a.ride,run71(3200),dist(a,L.studio.entry),!!G.cars.find(c=>c.hire71)]''')
        assert out[0]==0 and out[1]<.16 and out[2]==2 and out[3]==[True,0,115,'studio',8500,0,0,False] and out[4]<56 and not out[5],out
        print('PASS · independent cab, resident reload en route, door handoff and private fare',flush=True)
    finally:page.close()


def run(seed=464432):
    a,q=city((1024,680))
    try:
        q('''const r=rng(%d);Math.random=()=>r(0,1);worldTime=0;
        startWorld(newState(profile({name:'Rowan King',age:27,body:10,hair:4}),'parole',opt.flags,false,%d));
        rate=0;closeAll();G.parole.free=true;G.h=11;G.cash=8500;
        G.flags.accidents=G.flags.approaches=G.flags.streetLife=G.flags.bias=false'''%(seed,seed))
        # Patrols remain on duty even with background traffic switched off.
        rows=q('''G.flags.traffic=false;G.flags.motives=G.flags.biology=false;G.weather='Clear';trafficTick(.05);
        const state=()=>[G.cars.length,new Set(G.cars.map(c=>c.id)).size,G.cars.filter(c=>c.patrol&&!c.removed&&!c.offShift61).map(c=>c.id)];
        let states=[state()];for(let i=0;i<3;i++){reload54();states.push(state())}states''')
        assert all(r==rows[0] and r[0]==r[1] and len(r[2])>0 for r in rows),rows
        print('PASS · three reloads, stable fleet',rows[0][:2],flush=True)
        # Advancing only taxi/car physics froze a real coach at the curb for
        # the entire drive. Use the same transit and walker clocks as gameplay.
        q('''G.flags.traffic=true;trafficTick(.05);G.h=13;visitAt(L.library);G.cash=8500;syncNPCs(true);closeAll();
        window.walk234=[];
        window.runCab64=()=>{let j=G.rideJob;for(let k=0;k<3600&&G.rideJob&&j.state!=='waiting';k++){
          simulate(.09);
          if(k%56===0&&G.rideJob){const c=tripCar(),g=ridePaths61.get(j),o=g&&laneClearance(c,g,12),bus=near136.find(v=>dist(v,c)<18);
            walk234.push([j.state,Math.round(sec134()),Math.floor(g?.at||0),g?.notice,o?.what,o?.other?.id,bus&&token134(bus)])}
        }};requestTrip({l:L.market,type:'taxi',source:{}});''')
        data=q('''let j=G.rideJob,fee=j.fare,id=j.carId,origin=dist(tripCar(),p),t=sec134();runCab64();const pickup=j.state==='waiting'&&halt61(tripCar());
        if(pickup){reload54();j=G.rideJob;startExchange(tripCar(),'board');for(let i=0;exchange&&i<620;i++)simulate(.09);runCab64()}
        let c=G.cars.find(b=>b.id===id);[pickup,!G.rideJob,curbOK61(checkCurb(c)),8500-G.cash===fee,G.stat.fares,origin,dist(p,L.market.entry),gl.getError(),sec134()-t]''')
        assert data[:5]==[True,True,True,True,1] and data[5]>60 and data[6]<85 and data[7]==0 and data[8]>60,(seed,data,q('walk234.slice(-5)'))
        print('PASS ·',seed,'traffic re-enabled, dispatched cab, boarding after reload, legal curb, one payment',flush=True)
        assert not errors,errors
    finally:a.close()

if __name__=='__main__':
    try:
        for seed in ([464432,435564,2116] if '--sweep' in sys.argv else [464432]):run(seed)
        local()
    finally:browser.close();pl.stop()