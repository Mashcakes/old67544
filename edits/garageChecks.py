"""Local regression: use the actual home menu and driveway interactions."""
from filmChecks import city,errors,pl,browser


def run():
    page,q=city((390,844),True)
    try:
        panel=page.locator('#panel')
        tap=lambda text:panel.get_by_role('button',name=text).first.tap()
        q('''G.flags.biology=G.flags.motives=G.flags.streetLife=false;
        window.park70=(inside=false,front=false)=>{
          closeAll();if(car()){car().s=0;leaveCar()}if(p.lot)exitLot();
          const b=homeLot().apron,c=G.cars.find(a=>a.own);Object.assign(c,{x:b.x,z:b.z,a:b.a,stored:true,removed:true,ai:false,s:0});
          Object.assign(p,{x:b.x,z:front?b.front+Math.sign(b.z-b.front)*1.04:b.z});
          for(const x of G.cars)if(x!==c&&homeBay(x))x.removed=true;
          if(inside){Object.assign(p,homeLot().entry);enterLot(homeId());show('objects',{})}else handleKey('e');return current()?.id};
        window.garageState70=()=>{const c=G.cars.find(a=>a.own);return [p.ride===c.id,!p.lot,!c.stored&&!c.removed,homeBay(c),!blockedAt(c,c.x,c.z,c.a),!current(),G.cash]};park70()''')
        for front in ['false','true']:
            assert q('park70(false,'+front+')')=='homeGarage'
            tap('Retrieve')
            status=q('garageState70()');assert status==[True]*6+[8500],status
            assert q('''[frame54(3),!!driving,!!atWheel(),Math.abs(car().s)<.04,reload54(),p.ride===car()?.id,gl.getError()]''')==[0,True,True,True,0,True,0]
        print('PASS · exterior garage, player in bay or at shutter, seated with ignition, save/load',flush=True)
        assert q('park70(true)')=='objects';tap('Home garage');tap('Leave in car')
        assert q('garageState70()')==[True]*6+[8500]
        assert q('''handleKey('e');[current()?.id,$('panel').scrollWidth===$('panel').clientWidth]''')==['homeGarage',True]
        tap('Store');assert q('''[!!p.ride,G.cars.find(c=>c.own).stored]''')==[False,True]
        q('''park70(true);const c=G.cars.find(a=>a.own);Object.assign(c,{removed:false,stored:false});show('homeGarage')''');tap('Leave in car')
        assert q('garageState70()')==[True]*6+[8500]
        print('PASS · indoor garage, store after retrieving, depart in a vehicle already on the driveway',flush=True)
        assert q('''park70(true);show('homeGarage');let b=homeLot().apron;const other=G.cars[1];Object.assign(other,{x:b.x,z:b.z,a:b.a,s:0,removed:false,ai:false});!!blockedAt(G.cars[0],b.x,b.z,b.a)''')
        tap('Leave in car');assert q('''[current().id,p.lot===homeId(),G.cars[0].stored,!p.ride,G.cash]''')==['homeGarage',True,True,True,8500]
        q('''G.cars[1].removed=true;let other=G.people.remy;Object.assign(other,{...homeLot().apron,lot:'',ride:0});show('homeGarage')''');tap('Leave in car')
        assert q('''p.lot===homeId()&&G.cars[0].stored&&!p.ride''')
        q('''Object.assign(G.people.remy,L.commons.entry);show('vehicles')''');tap('Leave in car');assert q('garageState70()')==[True]*6+[8500]
        q('''park70(true);show('homeGarage')''');tap('Retrieve only');assert q('garageState70()')==[False]+[True]*5+[8500]
        print('PASS · blocked car and pedestrian keep player indoors, Vehicles shortcut and retrieve only',flush=True)
        assert not errors,errors
    finally:page.close()

if __name__=='__main__':
    try:run()
    finally:browser.close();pl.stop()
