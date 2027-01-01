"""Battery model: watt-hours must survive the exact same city clock as the grid."""
from cityChecks349 import open_city,pl,browser,errors


def run():
    pg,q=open_city(True)
    try:
        a=q('''rate=0;G.flags.rent=G.flags.motives=G.flags.biology=G.flags.weather=false;enter349('home');
        let bad=[],count=0;for(const id in handsetModels){const u={...handUnit(),id,data:loadMachine({charge:8},false)};
        for(const k of ['wall','boost'])for(const limit of [true,false])for(const start of [1,72,79.9,87,94.8,98]){
         const a=u.data;a.charge=start;a.limit225=limit;const x=balance397(u,k,1.35);let total=0;
         for(let n=0;n<135;n++){let r=balance397(u,k,.01);a.charge=r.level;total+=r.wh}
         if(!Number.isFinite(x.level)||x.level<start||x.level>Math.max(start,limit?80:100)||abs(a.charge-x.level)>.0001||abs(total-x.wh)>.0001||x.watts>cells397[id][1]||x.added*cells397[id][0]/100>x.wh*.87+.001)bad.push([id,k,limit,start]);count++
        }}[bad.length,bad[0],count,frame54()]''');assert a==[0,None,456,0],a
        print('PASS · 456 charge curves, 19 models, 2 adapters, taper, 80% hold, energy, skips vs 135 slices')
        a=q('''const u=handUnit(),a=u.data;Object.assign(a,{charge:8,night376:true});advance(.15);const walking=a.charge;
        G.flags.rent=true;Object.assign(G.grid114,{mode:1,start:now()+.1,end:now()+.4});const lost=phoneLoss225(.5),meter=G.grid114.e;advance(.5,p);
        const gain=a.charge-walking;G.h=2;advance(.15,p);const backup=a.last376;a.found121=now()+.2;const left=a.charge;advance(.1,p);
        [walking<8,abs(lost-.3)<.0001,abs(gain-(10*.87*.2-.148*.5)/.11)<.001,G.grid114.e>meter,backup,a.charge<left,!chargingHere(u),frame54()]''');assert a==[True]*4+[1,True,True,0],a
        print('PASS · no ambient home charging, partial power cut, household meter, sleep backup, lost phone')
        a=q('''closeAll();exitLot();G.flags.rent=false;G.h=23.8;const u=handUnit(),a=u.data;Object.assign(a,{power:true,charge:4,night376:false,limit225:true});connect397(u);let first=a.charge;advance(.35);const after=a.charge,bank=a.cell397.bank;let saved=reload54();const n=handUnit(),d=n.data,spare=d.cell397;const savedPort=spare.portable&&spare.bank<=bank&&abs(spare.bank-bank)<.03;advance(3);let used=d.charge;advance(24);let hours=spare.hrs;
        [first,after>first&&after<31,bank<10&&bank>5,saved,savedPort,!spare.portable,spare.bank,used<80&&used>65,d.charge<used,hours.length,hours.every((v,i)=>i===0||v[0]>hours[i-1][0]),frame54()]''');assert a==[4,True,True,0,True,True,0,True,True,24,True,0],a
        a=q('''const z=JSON.parse(encode147()),a=z.modern.phones.leaf;delete a.cell397;a.power=true;a.powerDay=z.day;let b=readState(z).modern.phones.leaf;const m=readCell397({bank:510,last:{t:2,k:'fake'},hrs:[{},null,[0,3,4,9,0,1,0],[0,2],[-1,4,3,2,1,0,0]]});[b.cell397.bank,m.bank,m.last,m.hrs.length,frame54()]''');assert a==[0,10,None,1,0],a
        print('PASS · finite pack, no free midnight refill, history, reload while connected, legacy daily-use and malformed import')
        a=q('''closeAll();const c=G.cars.find(c=>c.own);sitIn(c);closeAll();const u=handUnit(),a=u.data;a.charge=15;a.mount=true;let cold=!source397(u);cable672(c,a);let fuel=c.fuel;advance(.25);const full=a.charge,nav=a.cell397.last.k;driving.off=true;advance(.25);let off=!source397(u)&&!linked287();driving.off=false;c.fuel=0;let empty=source397(u);c.fuel=55;let type=c.type;c.type=23;let bike=source397(u);c.type=type;[cold,full>15,nav,fuel>0,off,full>a.charge,empty,bike,frame54()]''');assert a==[True,True,'car',True,True,True,'','',0],a
        print('PASS · mounted cable, power off, empty tank and open rides')
    finally:pg.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()
