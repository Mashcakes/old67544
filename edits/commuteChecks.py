"""Follow a seeded local through street, vehicle, door and live service dialogue."""
from filmChecks import city,pl,browser,errors
import sys


def commute():
    a,q=city((386,830),True)
    a.set_default_timeout(4500)
    try:
        start=q('''const d=rng(464432);Math.random=()=>d(0,1);
        startWorld(newState(profile({name:'Ash Lane',age:27,hair:4}),'parole',opt.flags,false,464432));
        rate=0;closeAll();G.parole.free=true;G.h=8.35;
        G.flags.traffic=G.flags.biology=G.flags.motives=G.flags.approaches=G.flags.accidents=G.flags.streetLife=G.flags.socialEvents=false;
        visitAt(L.bus1);trafficTick(.05);G.weather='Clear';link134().time=34;link134().late={};clearFleet136();
        window.who253=()=>walkers.find(a=>a.wid===263);window.ownSeat253=()=>[...manifests253.values()].flat().filter(w=>w===who253()).length;
        const a=who253(),v=a.local250,cash=v.r.cash,phases=new Set();
        for(let j=0;j<1800;j++){simulate(.08);const t=v.r.trip253;if(t)phases.add(t.phase)}
        visitAt(L.bus10);const t=v.onboard;
        if(!saveGame('rider',true))throw Error('save failed');
        [a.f.name,v.work,Array.from(phases),t?.key,t?.from,t?.to,t?.unit,t?.seat,cash,v.r.cash,ownSeat253(),gl.getError()]''')
        assert start==['Victor Mercer','addr384',['walk','wait','ride'],'B3',11,10,0,0,133,127,1,0],start
        print('PASS · Civic Center 08:21 · B3 #301 · walked, waited and paid once',flush=True)
        runs=[]
        for saved in (False,True):
            if saved:
                # Deliberately do not advance a frame between decoding and comparing.
                assert q("endDialogue();loadGame('rider');rate=0;closeAll();[ownSeat253(),who253().local250.r.cash,gl.getError()]")==[1,127,0]
            data=q('''const a=who253(),v=a.local250,t=v.onboard,seat=t.seat,unit=token134(t),l=L.addr384;
            let steps=0,exits=0,taps=0,front=0,first,shift=0,drift=0,worst=0,walked=0,release=0,delays=0;
            for(let i=0;i<640&&v.at!==l.id;i++){
              const prev=coords(a),sitting=!!v.onboard;simulate(.08);
              if(v.onboard){
                if(!sitting)taps++;
                const b=last252.get(unit);drift=Math.max(drift,dist(a,b));
                if(manifests253.get(unit)?.[seat]!==a||!a.gone)throw Error('duplicate or missing rider');
                if(b.door>.72&&arrival134(t)<=sec134()){front++;if(front===3)drawWorld()}
              }else if(sitting){
                exits++;release=sec134();delays=delay134(t);const coach=last252.get(unit);
                first=[+dist(a,point136(coach,2.75,1.56)).toFixed(3),coach.door>.7,ownSeat253(),!a.gone];
              }else{steps++;walked+=dist(a,prev);worst=Math.max(worst,dist(a,prev))}
              if(v.r.cash!==127)throw Error('extra charge');
            }
            const last=v.r.last253||{};
            [exits,taps,front,first,steps,+walked.toFixed(2),+worst.toFixed(3),+drift.toFixed(3),v.at,v.r.shift250,last.key,last.from,last.to,last.fare,ownSeat253(),+release.toFixed(4),+delays.toFixed(4),gl.getError()]''')
            print('Reload' if saved else 'Continuous',data,flush=True)
            assert data[0:2]==[1,0] and data[2]>0 and data[3]==[0,True,0,True] and data[4]>45 and data[5]>=10 and data[6]<.36 and data[7]<.01,data
            assert data[8:15]==['addr384',1,'B3',11,10,6,0] and not data[-1],data
            runs.append(data)
            result=q('''visitAt(L.addr384);enterLot('addr384');closeAll();const a=who253();
            Object.assign(p,freeIndoor(a.x+.82,a.z,p.lot));let ready=tryDialogue('ambient',{indoor:true,i:guests.indexOf(a)});
            [ready,a.f.name,a.role,guests.filter(w=>w===a).length,dialogue?.busy,frame54(0)]''')
            assert result==[True,start[0],'Staff',1,True,0],result
            talk=a.locator('#dialogue')
            talk.get_by_text('How’s work?',exact=True).first.tap();q('frame54(44)')
            assert 'How’s the bus?' in talk.inner_text(),talk.inner_text()
            talk.get_by_text('How’s the bus?',exact=True).first.tap()
            line=q("frame54(44);[dialogue?.line,who253().local250.r.cash,G.cash,gl.getError()]")
            assert 'B3' in line[0] and 'Palm Junction' in line[0] and 'Cypress Ridge' in line[0] and line[1:]==[127,375,0],line
            if '--shots' in sys.argv and saved:a.screenshot(path='.tmp/onDuty253.jpg',quality=88)
        assert runs[0]==runs[1],runs
        print('PASS · same rear exit, walk, shift, timing, balance and conversation after load',flush=True)
    finally:a.close()


if __name__=='__main__':
    try:commute();assert not errors,errors
    finally:browser.close();pl.stop()
